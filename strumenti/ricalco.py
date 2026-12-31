"""Ricalco guidato: da un'immagine a colori piatti a un SVG diviso in pezzi.

Come funziona, per ogni forma:
  1. si scrivono pochi punti a occhio lungo il contorno, in ordine;
  2. il programma ci fa passare una linea morbida e sposta ogni suo punto sul bordo vero, cercandolo ai due lati;
  3. i tratti coperti da altri pezzi restano come sono stati disegnati (non c'è un bordo da cercare);
  4. la linea diventa curve di Bézier, il minor numero possibile entro TOL pixel dal contorno.

Come si scrive una forma: una stringa di punti "x,y", con un segno davanti quando serve
  *x,y   spigolo (punta di una foglia, attacco)
  ~x,y   il tratto che ARRIVA a questo punto è coperto
  *~x,y  tutti e due
La forma si chiude da sola tornando al primo punto; "~" da solo in fondo vuol dire che anche la chiusura è coperta.
"""
import re, cv2, numpy as np

TOL = .5          # quanto può scostarsi la curva dal contorno misurato, in pixel
LISCIO = 4        # quanti campioni vicini (uno ogni 3 pixel) decidono insieme dove sta il bordo: di più = più liscio
FINESTRA = 5      # fin dove cerca il bordo, in pixel, da ogni lato della linea disegnata a occhio

def _punti(testo):
    P, chiusura = [], False
    for t in testo.split():
        if t == "~": chiusura = True; continue
        s = re.match(r"([*~]*)(-?[\d.]+),(-?[\d.]+)$", t)
        P.append((float(s[2]), float(s[3]), "*" in s[1], "~" in s[1]))
    return P, chiusura

def _morbida(P, passo=3):
    """linea morbida per i punti (Catmull-Rom centripeta), campionata ogni `passo` pixel"""
    P = np.array(P, float)
    if len(P) == 2:
        n = max(2, int(np.hypot(*(P[1] - P[0])) / passo)); t = np.linspace(0, 1, n + 1)[:, None]; return P[0] + (P[1] - P[0]) * t, np.minimum((t[:, 0] * 1).astype(int), 0)
    Q = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); out, idx = [], []
    for i in range(1, len(Q) - 2):
        a, b, c, d = Q[i - 1:i + 3]; T = [0]
        for u, v in ((a, b), (b, c), (c, d)): T.append(T[-1] + max(np.hypot(*(v - u)), 1e-3) ** .5)
        n = max(2, int(np.hypot(*(c - b)) / passo)); t = np.linspace(T[1], T[2], n + 1)[:-1, None]
        L = lambda p, q, i0, i1: (T[i1] - t) / (T[i1] - T[i0]) * p + (t - T[i0]) / (T[i1] - T[i0]) * q
        A1, A2, A3 = L(a, b, 0, 1), L(b, c, 1, 2), L(c, d, 2, 3); B1, B2 = L(A1, A2, 0, 2), L(A2, A3, 1, 3)
        out.append(L(B1, B2, 1, 2)); idx += [i - 1] * n
    out.append(P[-1:]); idx.append(len(P) - 2)
    return np.vstack(out), np.array(idx)

def _normali(C):
    d = np.gradient(C, axis=0); d /= np.maximum(np.linalg.norm(d, axis=1, keepdims=True), 1e-6); return np.stack([-d[:, 1], d[:, 0]], 1)

class Ricalco:
    def __init__(s, immagine):
        s.img = cv2.imread(immagine)[:, :, :3]; s.H, s.W = s.img.shape[:2]
        lab = cv2.cvtColor(cv2.bilateralFilter(s.img, 5, 15, 3).astype(np.float32) / 255, cv2.COLOR_BGR2LAB); s.lab = cv2.GaussianBlur(lab, (0, 0), .8)
        s.forme = []; s.nodi = 0

    def _aggancia(s, C, visibile, finestra):
        """sposta ogni campione visibile sul bordo più netto vicino; poi liscia gli spostamenti, così un errore isolato non fa bitorzoli"""
        N = _normali(C); o = np.arange(-FINESTRA - 1, FINESTRA + 1.01, .25); X = C[:, None] + N[:, None] * o[None, :, None]
        V = cv2.remap(s.lab, X[..., 0].astype(np.float32), X[..., 1].astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
        G = np.linalg.norm(V[:, 6:] - V[:, :-6], axis=2); om = (o[6:] + o[:-6]) / 2
        G *= np.exp(-(om / 3.2) ** 2) * (np.abs(om)[None] <= finestra[:, None]); k = G.argmax(1); w = G[np.arange(len(k)), k] * visibile; w = np.where(w > 2.5, w, 0) ; d = om[k]
        if w.max() <= 0: return C, 0
        w = np.minimum(w, 12)
        for giro in range(3):   # media pesata sui vicini; chi è lontano dai vicini conta meno
            i = np.arange(len(d))[:, None] - np.arange(len(d))[None]; K = np.exp(-(i / LISCIO) ** 2) * w[None]; m = (K * d[None]).sum(1) / np.maximum(K.sum(1), 1e-9)
            if giro < 2: w = w * np.exp(-((d - m) / 1.2) ** 2)
        m = np.where(visibile & (np.exp(-(i / LISCIO) ** 2) @ (w > 0) > .3), m, 0)
        return C + N * m[:, None], m

    def traccia(s, testo):
        """dal testo ai lati della forma: un elenco di linee fitte, una per ogni tratto tra due spigoli"""
        P, chiusura = _punti(testo); k0 = next((i for i, p in enumerate(P) if p[2]), 0)
        cop = [p[3] for p in P]; cop[0] = cop[0] or chiusura; P = P[k0:] + P[:k0]; cop = cop[k0:] + cop[:k0]; P = P + [P[0]]; cop = cop + [cop[0]]
        tagli = [i for i, p in enumerate(P) if p[2]]
        if len(tagli) < 2: tagli = [0, len(P) - 1]
        liscia = not P[0][2]; lati = []
        for a, b in zip(tagli, tagli[1:]):
            C, idx = _morbida([p[:2] for p in P[a:b + 1]]); vis = np.array([not cop[a + 1 + i] for i in idx]); lati.append([C, vis])
        # dove la forma è stretta (una nervatura, una punta) si cerca meno lontano, se no i due bordi si aggancerebbero alla stessa riga
        T = np.vstack([L[0] for L in lati]); n = len(T); i = np.abs(np.arange(n)[:, None] - np.arange(n)[None]); D = np.hypot(*(T[:, None] - T[None]).transpose(2, 0, 1)); D[np.minimum(i, n - i) < 10] = 99
        fin = np.clip(D.min(1) * .42, .5, FINESTRA); k = 0
        for L in lati: m = len(L[0]); L[0], L[1] = s._aggancia(L[0], L[1], fin[k:k + m]); k += m
        # gli spigoli: dove si incontrano i due lati prolungati, se è vicino a quello disegnato
        for i in range(len(lati)):
            A, B = lati[i - 1][0], lati[i][0]
            if len(lati) == 1 and liscia: q = (A[-1] + A[0]) / 2
            else:
                n = lambda Z: min(3, len(Z) // 3); u, v = A[-1 - n(A)] - A[-1 - 2 * n(A)], B[n(B)] - B[2 * n(B)]; M = np.stack([u, -v], 1); q0 = (A[-1] + B[0]) / 2; q = q0
                if n(A) and n(B) and abs(np.linalg.det(M)) > .12 * np.hypot(*u) * np.hypot(*v):
                    z = A[-1 - n(A)] + u * np.linalg.solve(M, B[n(B)] - A[-1 - n(A)])[0]
                    if np.hypot(*(z - q0)) < 3: q = z
            for Z, r in ((A, slice(None, None, -1)), (B, slice(None))):
                Z = Z[r]; e = q - Z[0]; n = min(4, len(Z)); Z[:n] += e * (1 - np.arange(n) / n)[:, None]
        return [L[0] for L in lati], liscia

    @staticmethod
    def _bezier(P, ta, tb):
        u = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(P, axis=0).T))]); L = max(u[-1], 1e-6); u = u / L; a, b = P[0], P[-1]; uu = np.linspace(0, 1, 120)[:, None]
        for _ in range(7):
            B0, B1, B2, B3 = (1 - u) ** 3, 3 * u * (1 - u) ** 2, 3 * u * u * (1 - u), u ** 3
            M = np.stack([(B1[:, None] * ta).ravel(), (B2[:, None] * tb).ravel()], 1); al = np.clip(np.linalg.lstsq(M, (P - (B0 + B1)[:, None] * a - (B2 + B3)[:, None] * b).ravel(), rcond=None)[0], L * .04, L * .75)
            c, d = a + ta * al[0], b + tb * al[1]; Q = (1 - uu) ** 3 * a + 3 * uu * (1 - uu) ** 2 * c + 3 * uu ** 2 * (1 - uu) * d + uu ** 3 * b
            D = np.hypot(P[:, None, 0] - Q[None, :, 0], P[:, None, 1] - Q[None, :, 1]); u = uu[D.argmin(1), 0]; u[0], u[-1] = 0, 1
        return (a, c, d, b), D.min(1).max()

    def curve(s, P, chiusa=False, tol=None):
        """il minor numero di curve entro tol: si provano tutti i tagli possibili e si tiene la strada più corta"""
        tol = tol or TOL; l = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(P, axis=0).T))]); n = max(8, min(140, int(l[-1] / 2.5))); x = np.linspace(0, l[-1], n); P = np.stack([np.interp(x, l, P[:, 0]), np.interp(x, l, P[:, 1])], 1)
        def tg(i):
            if chiusa and i in (0, n - 1): v = P[2] - P[n - 3]
            else: a, b = max(0, i - 2), min(n - 1, i + 2); v = P[b] - P[a]
            return v / max(np.hypot(*v), 1e-6)
        passo = max(1, n // 26); T = sorted(set(range(0, n, passo)) | {n - 1}); T = [t for t in T if t in (0, n - 1) or 3 < t < n - 4]; costo, da = {0: 0}, {}
        for j, b in enumerate(T[1:], 1):
            best = None
            for a in T[:j]:
                if a not in costo: continue
                if best and costo[a] + 1 > best[0] + .3: continue
                c, e = s._bezier(P[a:b + 1], tg(a), -tg(b)); v = costo[a] + 1 + .25 * min(e / tol, 1) + (50 * (e / tol - 1) if e > tol else 0)
                if best is None or v < best[0]: best = (v, a, c)
            costo[b], da[b] = best[0], best[1:]
        out, b = [], n - 1
        while b: a, c = da[b]; out.append(c); b = a
        return out[::-1]

    def forma(s, gruppo, colore, testo, tol=None):
        """colore: '#RRGGBB', oppure "" = lo misura colori() sulla parte che si vede"""
        lati, liscia = s.traccia(testo); C = [c for L in lati for c in s.curve(L, liscia and len(lati) == 1, tol)]
        s.forme.append([gruppo, colore, C]); s.nodi += len(C); return C

    def macchia(s, gruppo, colore, maschera, tol=1.0):
        """contorno preso direttamente da una maschera: per i bordi fitti di gobbe (uno spadice, un cavolfiore)"""
        K = cv2.GaussianBlur(cv2.resize(maschera.astype(np.float32), None, fx=4, fy=4, interpolation=cv2.INTER_CUBIC), (0, 0), 3); c = max(cv2.findContours((K > .5).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea)[:, 0] / 4 - .375
        c = np.vstack([c[::6], c[:1]]); C = s.curve_lunga(c, tol); s.forme.append([gruppo, colore, C]); s.nodi += len(C); return C

    def curve_lunga(s, c, tol):
        """un contorno chiuso lungo: spezzato nelle conche tra una gobba e l'altra"""
        n = len(c) - 1; v = lambda i: c[i % n]; a = []
        for i in range(n): p, q = v(i) - v(i - 4), v(i + 4) - v(i); a.append(np.arctan2(p[0] * q[1] - p[1] * q[0], p @ q))
        a = np.array(a); segno = np.sign(a.sum()); conche = [i for i in range(n) if a[i] * segno < -.22 and a[i] * segno == min(a[(i + k) % n] * segno for k in range(-5, 6))]
        if len(conche) < 3: return s.curve(c, True, tol)
        out = []
        for i, j in zip(conche, conche[1:] + [conche[0] + n]): out += s.curve(np.array([v(k) for k in range(i, j + 1)]), False, tol)
        return out

    def _maschera(s, C):
        t = np.linspace(0, 1, 30)[:, None]; P = np.vstack([(1 - t) ** 3 * a + 3 * t * (1 - t) ** 2 * b + 3 * t * t * (1 - t) * c + t ** 3 * d for a, b, c, d in C]); m = np.zeros((s.H * 3, s.W * 3), np.uint8)
        cv2.fillPoly(m, [np.round((P * 3 + .5) * 16).astype(np.int32)], 255, cv2.LINE_8, 4); return cv2.resize(m, (s.W, s.H), interpolation=cv2.INTER_AREA)

    def colori(s, vicini=9):
        """misura il colore di ogni forma dove si vede, poi unisce le tinte quasi uguali (distanza < vicini): meno colori da gestire negli stati"""
        sopra = np.zeros((s.H, s.W), np.uint8); peso = {}
        for f in s.forme[::-1]:
            m = s._maschera(f[2]); v = cv2.erode(((m > 250) & (sopra == 0)).astype(np.uint8), np.ones((3, 3))); sopra |= (m > 0).astype(np.uint8)
            if not f[1]:
                if v.sum() < 12: v = (m > 250).astype(np.uint8)
                f[1] = tuple(np.median(s.img[v > 0], 0)[::-1]); peso[id(f)] = int(v.sum())
        F = sorted([f for f in s.forme if not isinstance(f[1], str)], key=lambda f: -peso[id(f)]); gruppi = []
        for f in F:
            g = next((g for g in gruppi if np.linalg.norm(np.array(g) - f[1]) < vicini), None)
            if g is None: g = f[1]; gruppi.append(g)
            f[1] = "#%02X%02X%02X" % tuple(int(round(v)) for v in g)

    @staticmethod
    def _num(v):
        v = round(float(v), 1); t = ("%.1f" % abs(v)).rstrip("0").rstrip("."); t = t[1:] if t.startswith("0.") else t; return ("-" if v < 0 and t not in ("", "0") else "") + (t or "0")
    def d(s, C):
        cur = np.round(C[0][0], 1); t = f"M{s._num(cur[0])},{s._num(cur[1])}"
        for c in C:
            e = np.round(c[3], 1); q = [s._num(v) for p in (c[1], c[2], e) for v in (p - cur)]; t += "c" + q[0] + "".join(v if v[0] == "-" else "," + v for v in q[1:]); cur = e
        return t + "z"
    def svg(s, percorso):
        """un gruppo per ogni nome; 'a/b' fa un gruppo dentro l'altro"""
        righe, aperti = [], []
        for g, col, C in s.forme + [["", None, None]]:
            nomi = g.split("/") if g else []; k = 0
            while k < min(len(nomi), len(aperti)) and nomi[k] == aperti[k]: k += 1
            while len(aperti) > k: aperti.pop(); righe.append("  " * len(aperti) + "</g>")
            for n in nomi[k:]: righe.append("  " * len(aperti) + f'<g id="{n}">'); aperti.append(n)
            if C: righe.append("  " * len(aperti) + f'<path fill="{col}" d="{s.d(C)}"/>')
        t = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {s.W} {s.H}">\n' + "\n".join(righe) + "\n</svg>\n"; open(percorso, "w").write(t)
        print(f"{len(t)} byte, {len(s.forme)} forme, {s.nodi} punti, {len({c for _, c, _ in s.forme})} colori")
    def confronto(s, percorso, sfondo):
        """originale, ricalco e differenze uno accanto all'altro"""
        o = np.full_like(s.img, sfondo[::-1]).astype(np.float32)
        for _, col, C in s.forme: o += (np.array([int(col[i:i + 2], 16) for i in (5, 3, 1)]) - o) * (s._maschera(C)[..., None] / 255)
        D = np.abs(o - s.img).max(2); piena = np.abs(s.img.astype(int) - np.array(sfondo[::-1])).max(2) > 18; print("coincide il %.1f%% della pianta" % (100 - 100 * (D > 28).sum() / piena.sum()))
        cv2.imwrite(percorso, np.hstack([s.img, o, cv2.merge([np.clip(255 - D * 3, 0, 255)] * 3)]).astype(np.uint8))
