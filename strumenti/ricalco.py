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

RAGGIO = 4        # arrotondamento degli spigoli sporgenti (le punte vere, più strette di 55 gradi, restano appuntite)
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
        s.originale = s.img; s._leggi()
        s.forme = []; s.nodi = 0; s.cerchi = {}; s.sfumature = {}; s.mosaici = {}; s.buchi = {}; s.fissi = set()   # fissi: le forme con un colore scelto a mano, che colori() non tocca
        s.fondo = cv2.erode((np.abs(s.img.astype(int) - np.median(s.img[:12].reshape(-1, 3), 0)).max(2) < 14).astype(np.uint8), np.ones((3, 3))) > 0

    def _leggi(s): s.lab = cv2.GaussianBlur(cv2.cvtColor(cv2.bilateralFilter(s.img, 5, 15, 3).astype(np.float32) / 255, cv2.COLOR_BGR2LAB), (0, 0), .8)

    def togli(s, maschera, margine=2):
        """cancella un disegno sovrapposto (venature, macchie) e ricostruisce quello che c'è sotto: così le forme sotto si ricalcano intere. rimetti() torna all'originale"""
        s.img = cv2.inpaint(s.img, cv2.dilate(maschera.astype(np.uint8), np.ones((2 * margine + 1,) * 2, np.uint8)), 4, cv2.INPAINT_TELEA); s._leggi()
    def rimetti(s): s.img = s.originale; s._leggi()

    def disegni(s, gruppo, colore, maschera, dentro, minimo=40, tol=.6, liscio=2, punte=True):
        """tutti i segni di un colore dentro una zona (venature, righe, macchie), ognuno una forma sola col suo contorno"""
        n, l, st, _ = cv2.connectedComponentsWithStats((maschera & (dentro > 0)).astype(np.uint8))
        for q in range(1, n):
            if st[q, 4] >= minimo: s.fissi.add(id(s.macchia(gruppo, colore, (l == q).astype(np.uint8), tol, liscio, punte)))

    def _aggancia(s, C, visibile, finestra):
        """sposta ogni campione visibile sul bordo più netto vicino; poi liscia gli spostamenti, così un errore isolato non fa bitorzoli"""
        N = _normali(C); o = np.arange(-9, 9.01, .25); X = C[:, None] + N[:, None] * o[None, :, None]
        V = cv2.remap(s.lab, X[..., 0].astype(np.float32), X[..., 1].astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
        G = np.linalg.norm(V[:, 6:] - V[:, :-6], axis=2); om = (o[6:] + o[:-6]) / 2
        G *= np.exp(-(om / (.64 * finestra.max())) ** 2) * (np.abs(om)[None] <= finestra[:, None]); k = G.argmax(1); w = G[np.arange(len(k)), k] * visibile; w = np.where(w > 2.5, w, 0) ; d = om[k]
        if w.max() <= 0: return C, 0
        w = np.minimum(w, 12)
        for giro in range(3):   # media pesata sui vicini; chi è lontano dai vicini conta meno
            i = np.arange(len(d))[:, None] - np.arange(len(d))[None]; K = np.exp(-(i / LISCIO) ** 2) * w[None]; m = (K * d[None]).sum(1) / np.maximum(K.sum(1), 1e-9)
            if giro < 2: w = w * np.exp(-((d - m) / 1.2) ** 2)
        m = np.where(visibile & (np.exp(-(i / LISCIO) ** 2) @ (w > 0) > .3), m, 0)
        return C + N * m[:, None], m

    def traccia(s, testo, finestra=None):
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
        fin = np.clip(D.min(1) * .42, .5, finestra or FINESTRA); k = 0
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
        lati = [L[0] for L in lati]
        return (s._arrotonda(lati) if len(lati) > 1 else lati), liscia

    @staticmethod
    def _arrotonda(lati):
        """toglie lo spigolo vivo: accorcia i due lati e li unisce con una curvetta"""
        T = np.vstack(lati); verso = np.sign(np.sum(T[:, 0] * np.roll(T[:, 1], -1) - np.roll(T[:, 0], -1) * T[:, 1])); lung = [np.hypot(*np.diff(L, axis=0).T).sum() for L in lati]; out = []; n = len(lati); taglio = []
        for i in range(n):
            A, B = lati[i - 1], lati[i]; u, v = A[-1] - A[-min(4, len(A))], B[min(3, len(B) - 1)] - B[0]; g = np.degrees(np.arctan2(u[0] * v[1] - u[1] * v[0], u @ v)) * verso; taglio.append(min(RAGGIO, .3 * min(lung[i - 1], lung[i])) if 30 < g < 125 else 0)
        def acc(L, a, b):
            l = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(L, axis=0).T))]); x = np.unique(np.concatenate([[a], l[(l > a) & (l < l[-1] - b)], [l[-1] - b]])); return np.stack([np.interp(x, l, L[:, 0]), np.interp(x, l, L[:, 1])], 1)
        cor = [acc(lati[i], taglio[i], taglio[(i + 1) % n]) for i in range(n)]
        for i in range(n):
            if taglio[i]: a, k, b = cor[i - 1][-1], lati[i][0], cor[i][0]; t = np.linspace(0, 1, 7)[:, None]; out.append((1 - t) ** 2 * a + 2 * t * (1 - t) * k + t * t * b)
            out.append(cor[i])
        return out

    @staticmethod
    def _cresci(lati, q):
        """sposta tutto il giro verso l'esterno di q pixel; negli spigoli lo spostamento segue la punta, senza allungarla troppo"""
        T = np.vstack(lati); verso = np.sign(np.sum(T[:, 0] * np.roll(T[:, 1], -1) - np.roll(T[:, 0], -1) * T[:, 1])); N = [-_normali(L) * verso for L in lati]; n = len(lati); out = [L + M * q for L, M in zip(lati, N)]
        for i in range(n): u, v = N[i - 1][-1], N[i][0]; p = lati[i][0] + (u + v) * q / max(1 + u @ v, .5); out[i - 1][-1] = p; out[i][0] = p
        return out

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
        passo = max(1, n // 26); w = np.arange(4, n - 4); u, z = P[w] - P[w - 3], P[w + 3] - P[w]; giro = np.abs(np.arctan2(u[:, 0] * z[:, 1] - u[:, 1] * z[:, 0], (u * z).sum(1)))
        T = sorted(set(range(0, n, passo)) | {n - 1} | set(w[giro > .5].tolist()));   # più scelta di tagli dove la linea gira stretta (le estremità tonde delle venature)
        T = [t for t in T if t in (0, n - 1) or 3 < t < n - 4]; costo, da = {0: 0}, {}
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

    def mira(s, testo, lontano=16):
        """corregge i punti scritti a occhio prima di tracciare: ognuno scivola di lato fino al bordo più netto entro `lontano` pixel. Coperti e spigoli restano fermi"""
        P, _ = _punti(testo); T = testo.split(); Q = np.array([p[:2] for p in P]); d = np.roll(Q, -1, 0) - np.roll(Q, 1, 0); d /= np.maximum(np.linalg.norm(d, axis=1, keepdims=True), 1e-6); N = np.stack([-d[:, 1], d[:, 0]], 1); o = np.arange(-lontano - 1, lontano + 1.1, .5); out = []
        for t, p, q, n in zip(T, P, Q, N):
            if not (p[2] or p[3]):
                X = (q + n * o[:, None]).astype(np.float32); V = cv2.remap(s.lab, X[None, :, 0], X[None, :, 1], cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)[0]; G = np.minimum(np.linalg.norm(V[4:] - V[:-4], axis=1), 14); om = (o[4:] + o[:-4]) / 2; G *= np.exp(-(om / lontano) ** 2); k = G.argmax()
                if G[k] > 4: t = "%.1f,%.1f" % tuple(q + n * om[k])
            out.append(t)
        return " ".join(out + T[len(P):])

    def isole(s, apri=27, minimo=1500, soglia=205, anche=None, via=None):
        """trova da sola le foglie staccate: toglie tutto ciò che è più stretto di `apri` pixel (gli steli) e dà una maschera per foglia, dall'alto in basso. anche: altri pixel che sono foglia pur essendo chiari (le venature).
        via: gli steli, se hanno un colore loro; così basta un `apri` piccolo e le punte delle foglie restano intere"""
        m = ((s.originale.min(2) < soglia) | (False if anche is None else anche)).astype(np.uint8) & (1 if via is None else (~via).astype(np.uint8)); m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((3, 3))); k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (apri, apri)); q = cv2.morphologyEx(m, cv2.MORPH_OPEN, k); n, l, st, ce = cv2.connectedComponentsWithStats(q)
        return [(l == i).astype(np.uint8) for i in sorted(range(1, n), key=lambda i: ce[i][1]) if st[i, 4] >= minimo]

    def tinte(s, **campioni):
        """divide l'immagine per colore: ogni pixel va al campione più simile. Dà {nome: maschera}"""
        lab = cv2.cvtColor(cv2.bilateralFilter(s.originale, 5, 25, 3).astype(np.float32) / 255, cv2.COLOR_BGR2LAB); nomi = list(campioni); C = np.array([[[int(campioni[n][i:i + 2], 16) for i in (5, 3, 1)] for n in nomi]], np.float32) / 255; C = cv2.cvtColor(C, cv2.COLOR_BGR2LAB)[0]
        k = np.linalg.norm(lab[:, :, None] - C[None, None], axis=3).argmin(2); return {n: k == i for i, n in enumerate(nomi)}

    @staticmethod
    def sotto(m, coperto, quanto):
        """fa continuare una zona sotto quello che la copre, per `quanto` pixel: così spostando il pezzo di sopra non resta il vuoto"""
        m = m.astype(np.uint8); return m | (cv2.dilate(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * quanto + 1,) * 2)) & coperto.astype(np.uint8))

    def forma(s, gruppo, colore, testo, tol=None, finestra=None, cresci=0):
        """colore: '#RRGGBB', oppure "" = lo misura colori() sulla parte che si vede.
        cresci: allarga la forma di qualche decimo di pixel; serve ai toni affiancati, che così si sovrappongono appena e non lasciano un filo di sfondo in mezzo"""
        lati, liscia = s.traccia(testo, finestra); lati = s._cresci(lati, cresci) if cresci else lati; C = [c for L in lati for c in s.curve(L, liscia and len(lati) == 1, tol)]
        s.forme.append([gruppo, colore, C]); s.nodi += len(C)
        if colore: s.fissi.add(id(s.forme[-1][2]))
        return C

    def _prova(s, testo, finestra=None):
        """le curve di una forma senza aggiungerla al disegno: serve a sapere prima chi copre chi"""
        n = s.nodi; C = s.forma("", "", testo, None, finestra); s.forme.pop(); s.nodi = n; return C

    def macchia(s, gruppo, colore, maschera, tol=1.0, liscio=3, punte=True):
        """contorno preso direttamente da una maschera: per i bordi fitti di gobbe o di denti (uno spadice, una foglia seghettata)"""
        K = cv2.GaussianBlur(cv2.resize(maschera.astype(np.float32), None, fx=4, fy=4, interpolation=cv2.INTER_CUBIC), (0, 0), liscio); c = max(cv2.findContours((K > .5).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea)[:, 0] / 4 - .375
        c = np.vstack([c[::6], c[:1]]); C = s.curve_lunga(c, tol, punte); s.forme.append([gruppo, colore, C]); s.nodi += len(C); return C

    def curve_lunga(s, c, tol, punte=True):
        """un contorno chiuso lungo: spezzato nelle conche tra una gobba e l'altra e nelle punte vere (punte=False: le estremità sono tonde, come nelle venature; punte=None: è tonda tutta, anche nelle conche, come le macchie dei lithops)"""
        if punte is None: return s.curve(c, True, tol)
        n = len(c) - 1; v = lambda i: c[i % n]; a = []
        for i in range(n): p, q = v(i) - v(i - 4), v(i + 4) - v(i); a.append(np.arctan2(p[0] * q[1] - p[1] * q[0], p @ q))
        a = np.array(a); segno = np.sign(a.sum()); b = a * segno; picco = lambda i, f: b[i] == f(b[(i + k) % n] for k in range(-5, 6))
        tagli = [i for i in range(n) if (b[i] < -.3 and picco(i, min)) or (punte and b[i] > 1.35 and picco(i, max))]
        if len(tagli) < 2: return s.curve(c, True, tol)
        out = []
        for i, j in zip(tagli, tagli[1:] + [tagli[0] + n]): out += s.curve(np.array([v(k) for k in range(i, j + 1)]), False, tol)
        return out

    def area(s, testo, allarga=0):
        """maschera del poligono morbido disegnato a occhio"""
        P, _ = _punti(testo); C, _ = _morbida([p[:2] for p in P + P[:1]]); m = np.zeros((s.H, s.W), np.uint8); cv2.fillPoly(m, [np.round(C).astype(np.int32)], 1)
        return cv2.dilate(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * allarga + 1,) * 2)) if allarga else m

    def pezzo(s, gruppo, tinta, testo, tol=.6, coperto=None):
        """forma riconosciuta dal colore: dentro al disegno a occhio tiene i pixel della sua tinta (maschera `tinta`) e completa quelli coperti
        da altri pezzi (tutto ciò che nel disegno a occhio non è né sua tinta né fondo). Il disegno può sbagliare di qualche pixel."""
        dentro = s.area(testo); vicino = s.area(testo, 7); sotto = coperto if coperto is not None else ~s.fondo
        m = ((vicino > 0) & tinta) | ((dentro > 0) & sotto); m = cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3))); m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((5, 5)))
        k, l, st, _ = cv2.connectedComponentsWithStats(m); m = (l == 1 + st[1:, 4].argmax()).astype(np.uint8); s.macchia(gruppo, "", m, tol, 2); return m

    def toni(s, gruppo, m, visibile, k=3, minimo=.012, tol=1.0, apri=3):
        """le zone più chiare e più scure dentro un pezzo (luci, ombre, nervature): il pezzo prende il tono più esteso, gli altri diventano forme sopra"""
        v = (m > 0) & visibile; lab = cv2.cvtColor(cv2.bilateralFilter(s.img, 7, 20, 5).astype(np.float32) / 255, cv2.COLOR_BGR2LAB); X = lab[v]
        _, lb, ce = cv2.kmeans(X, k, None, (3, 40, .2), 4, cv2.KMEANS_PP_CENTERS); L = np.full(m.shape, -1); L[v] = lb[:, 0]; tot = v.sum(); ordine = sorted(range(k), key=lambda i: -(L == i).sum())
        s.forme[-1][1] = s._hex(np.median(s.img[L == ordine[0]], 0))
        # i toni si impilano: quello più scuro sta sopra a quello un po' meno scuro, che continua sotto; così tra l'uno e l'altro non restano crepe
        luce = ce[:, 0]; base = ordine[0]; scuri = sorted([i for i in range(k) if luce[i] < luce[base]], key=lambda i: -luce[i]); chiari = sorted([i for i in range(k) if luce[i] > luce[base]], key=lambda i: luce[i])
        for fila in (scuri, chiari):
            for n0, i in enumerate(fila):
                z = cv2.morphologyEx(np.isin(L, fila[n0:]).astype(np.uint8), cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (apri, apri))); z = cv2.morphologyEx(z, cv2.MORPH_CLOSE, np.ones((5, 5))); n, l, st, _ = cv2.connectedComponentsWithStats(z)
                for q in range(1, n):
                    suo = (l == q) & (L == i)
                    if st[q, 4] > minimo * tot and suo.sum() > .35 * minimo * tot: s.macchia(gruppo, s._hex(np.median(s.img[suo], 0)), s._fino_al_bordo((l == q).astype(np.uint8), m), tol, 6)

    def toni_pieni(s, gruppo, m, k=3, minimo=.05, tol=1.2, apri=11, bordo=9):
        """come toni(), ma per foglie coi bordi a denti: vicino al contorno l'immagine è sfumata e darebbe tante scaglie, quindi lì ogni pixel prende il colore del punto interno più vicino e i toni arrivano fino al bordo"""
        dentro = cv2.erode(m, np.ones((bordo, bordo), np.uint8)); _, l = cv2.distanceTransformWithLabels(1 - dentro, cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); y, x = np.nonzero(dentro); T = np.zeros((l.max() + 1, 2), int); T[l[y, x]] = np.stack([y, x], 1)
        prima = s.img; vicino = cv2.dilate(m, np.ones((15, 15), np.uint8)) > 0; s.img = prima.copy(); s.img[vicino] = prima[T[l[vicino]][:, 0], T[l[vicino]][:, 1]]; s.toni(gruppo, m, m > 0, k, minimo, tol, apri); s.img = prima

    def ombra(s, gruppo, m, testo, colore="", tol=.6):
        """una zona d'ombra tonda dentro una foglia m: si segna solo il confine, il resto del giro si fa largo, fuori dalla foglia, e lo taglia il bordo della foglia"""
        s.macchia(gruppo, colore, s.area(testo) & m, tol, 4)

    def fascia(s, gruppo, m, testo, colore="", tol=.6, finestra=None):
        """un tono che attraversa un pezzo da parte a parte (un bordo chiaro, una cima, un'ombra): si segna solo il confine, che si aggancia all'immagine; il resto del giro si fa largo
        con punti nascosti e lo taglia la maschera m del pezzo. A differenza di ombra() il confine è preciso. Dà la maschera della fascia"""
        dentro = s._maschera(s._prova(testo, finestra)) > 128; z = (dentro & (m > 0)).astype(np.uint8)
        assert z.any(), f'{gruppo}: questa fascia cade tutta fuori dal pezzo: {testo}'
        C = s.macchia(gruppo, colore, dentro & (cv2.dilate(m.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0), tol, 2)   # un pixel oltre il bordo del pezzo: così lungo il contorno non spunta il colore di sotto
        if colore: s.fissi.add(id(C))
        return z

    def strati(s, gruppo, contorno, *toni, colore="", finestra=None, tol=.6):
        """un pezzo intero con i suoi toni: prima il contorno, poi una fascia() per ogni tono, dal fondo verso davanti. Basta per una foglia o un petalo.
        ogni tono: il testo del suo confine, oppure (testo, colore), oppure (testo, colore, finestra): una nervatura è sottile, e con una finestra di 2-3 pixel non si aggancia al suo lato sbagliato. Dà la maschera del pezzo"""
        s.forma(gruppo, colore, contorno, tol, finestra); m = s._maschera(s.forme[-1][2]) > 128
        for t in toni: testo, tinta, f = ((t,) if isinstance(t, str) else t) + ("", None)[len(t) - 1 if not isinstance(t, str) else 0:]; s.fascia(gruppo, m, testo, tinta, tol, f)
        return m

    @staticmethod
    def _fino_al_bordo(z, m):
        """una zona di tono che arriva quasi al bordo del pezzo ci arriva del tutto: niente filo di un altro colore lungo il contorno"""
        m = (m > 0).astype(np.uint8); return cv2.dilate(z, cv2.getStructuringElement(cv2.MORPH_CROSS, (3, 3))) & m | cv2.dilate(z, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7))) & m & (1 - cv2.erode(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))))

    @staticmethod
    def _petali(c, R, gradi, forma, largo=.5):
        """maschera di un fiorellino a quattro petali"""
        m = np.zeros(forma, np.uint8)
        for k in range(4): a = np.radians(gradi + 90 * k); cv2.ellipse(m, (int(round((c[0] + .61 * R * np.cos(a)) * 8)), int(round((c[1] + .61 * R * np.sin(a)) * 8))), (int(.39 * R * 8), int(largo * R * 8)), gradi + 90 * k, 0, 360, 1, -1, cv2.LINE_8, 3)
        return m

    def tappeto(s, m, misure=(42, 48, 54), fuori=1.6, basta=.003, massimo=25):
        """riempie una sagoma di fiorellini interi, uno alla volta: ogni volta quello che copre più sagoma scoperta sporgendo meno.
        Dà [(x, y, raggio, gradi)], dal più in alto nella pila al più in basso. I buchi nel mezzo contano il triplo: dal bordo può mancare un'unghia, dal centro no"""
        y0, x0 = [int(v.min()) - 70 for v in np.nonzero(m)]; y1, x1 = [int(v.max()) + 70 for v in np.nonzero(m)]; M = m[y0:y1, x0:x1].astype(np.uint8); peso = M * (1 + 2 * (cv2.distanceTransform(M, cv2.DIST_L2, 5) > 12)).astype(np.float32); resta = peso.copy(); out = []; tot = peso.sum(); K = []
        for R in misure:
            for g in range(0, 90, 15): q = 2 * R + 9; K.append((R, g, s._petali((q // 2, q // 2), R, g, (q, q)).astype(np.float32)))
        FK = [cv2.filter2D(1 - M.astype(np.float32), -1, k, borderType=cv2.BORDER_CONSTANT) for _, _, k in K]
        while resta.sum() > basta * tot and len(out) < massimo:
            best = None
            for (R, g, k), F in zip(K, FK):
                _, v, _, (x, y) = cv2.minMaxLoc(cv2.filter2D(resta, -1, k, borderType=cv2.BORDER_CONSTANT) - fuori * F)
                if best is None or v > best[0]: best = (v, R, g, x, y)
            v, R, g, x, y = best
            if v < 30: break
            resta *= 1 - s._petali((x, y), R, g, M.shape); out.append((x + x0, y + y0, R, g))
        print("tappeto:", len(out), "fiori, scoperto %.1f%%" % (100 * resta.sum() / tot)); return out

    def modello(s, raggio=50):
        """il fiorellino da ripetere, centrato in 0,0: contorno e bottone. Chi lo usa lo sposta, lo gira e lo scala"""
        m = s._petali((100, 100), raggio, 0, (200, 200)); prima = len(s.forme), s.nodi; C = s.macchia("", "#000", m, .9, 5); s.forme.pop(); s.nodi = prima[1]; a = .5523 * 6
        return [[tuple(np.array(p) - 100 for p in c) for c in C], [tuple(np.array(p, float) for p in c) for c in (((6, 0), (6, a), (a, 6), (0, 6)), ((0, 6), (-a, 6), (-6, a), (-6, 0)), ((-6, 0), (-6, -a), (-a, -6), (0, -6)), ((0, -6), (a, -6), (6, -a), (6, 0)))]]

    def copia(s, gruppo, colore, C, x, y, scala, gradi):
        a = np.radians(gradi); M = scala * np.array([[np.cos(a), -np.sin(a)], [np.sin(a), np.cos(a)]]); D = [tuple(M @ p + (x, y) for p in c) for c in C]; s.forme.append([gruppo, colore, D]); s.nodi += len(D); s.fissi.add(id(D))

    def rametti(s, gruppo, colore, base, centri, grosso=9, fine=5, rami=5):
        """l'ossatura di un'infiorescenza: dal ramo (base) partono pochi rami, e da ognuno un gambetto per ogni fiore"""
        C = np.array(centri, np.float32); b = np.array(base, float); _, lb, ce = cv2.kmeans(C, rami, None, (3, 60, .1), 5, cv2.KMEANS_PP_CENTERS); m = np.zeros((s.H, s.W), np.uint8); P = lambda v: tuple(int(round(k * 8)) for k in v)
        for i in range(rami):
            n = b + (ce[i] - b) * .62; cv2.line(m, P(b), P(n), 1, grosso, cv2.LINE_8, 3)
            for c in C[lb[:, 0] == i]: cv2.line(m, P(n), P(c), 1, fine, cv2.LINE_8, 3)
        s.macchia(gruppo, colore, cv2.morphologyEx(m, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))), .8)

    def fiorellino(s, gruppo, centro, punte, largo=.39, bottone=7, colore=""):
        """un fiore a petali tondi: il centro e la punta di ogni petalo; il contorno poi si aggancia all'immagine"""
        c = np.array(centro, float); P = sorted([np.array(p, float) - c for p in punte], key=lambda p: np.arctan2(p[1], p[0])); n = len(P); t = []
        for i, p in enumerate(P):
            q = P[(i + 1) % n]; R = np.hypot(*p); u = p / R; w = np.array([-u[1], u[0]]) * R * largo
            for g in range(-115, 116, 23): t.append("%.1f,%.1f" % tuple(c + p * (.61 + .39 * np.cos(np.radians(g))) + w * np.sin(np.radians(g))))   # petalo = ovale
            a0, a1 = np.arctan2(p[1], p[0]), np.arctan2(q[1], q[0]); a1 += 2 * np.pi * (a1 <= a0); am = (a0 + a1) / 2; r = .5 * (R + np.hypot(*q)) * (.42 if a1 - a0 < 2 else .3); t.append("*%.1f,%.1f" % (c[0] + r * np.cos(am), c[1] + r * np.sin(am)))
        s.forma(gruppo, colore, " ".join(t), .7, 8)
        if bottone: k = 2 * np.pi / 8; s.forma(gruppo, "", " ".join("%.1f,%.1f" % (c[0] + bottone * 1.1 * np.cos(i * k), c[1] + bottone * .95 * np.sin(i * k)) for i in range(8)), .5)

    def ramo(s, gruppo, testo, colore="", finestra=7):
        """un ramo: i punti della linea di mezzo con lo spessore, "x,y,w". "~" = tratto coperto (l'attacco sul ramo padre, la cima sotto un fiore)"""
        P = [(t[0] == "~", *map(float, t.lstrip("~").split(","))) for t in testo.split()]; A = np.array([p[1:3] for p in P]); d = np.gradient(A, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True); n = np.stack([-d[:, 1], d[:, 0]], 1) * np.array([p[3] for p in P])[:, None] / 2; c = [p[0] for p in P]; k = len(P); t = []
        for i in range(k): t.append(("*" if i in (0, k - 1) else "") + ("~" if i == 0 or c[i] or c[i - 1] else "") + "%.1f,%.1f" % tuple(A[i] + n[i]))
        for i in range(k - 1, -1, -1): t.append(("*" if i in (0, k - 1) else "") + ("~" if i == k - 1 or c[i] or c[i + 1] else "") + "%.1f,%.1f" % tuple(A[i] - n[i]))
        return s.forma(gruppo, colore, " ".join(t) + " ~", None, finestra)

    @staticmethod
    def cerchio(x, y, r):
        a = .5523 * r; q = [(r, 0), (r, a), (a, r), (0, r), (-a, r), (-r, a), (-r, 0), (-r, -a), (-a, -r), (0, -r), (a, -r), (r, -a), (r, 0)]; q = [np.array(v, float) + (x, y) for v in q]; return [tuple(q[i:i + 4]) for i in (0, 3, 6, 9)]

    def anello(s, gruppo, colore, x, y, r, spesso=2.6):
        """un cerchio vuoto. Nell'SVG è un cerchio con il contorno (4 punti, si modifica bene in Figma); le curve servono solo per il confronto"""
        C = s.cerchio(x, y, r + spesso / 2) + [c[::-1] for c in s.cerchio(x, y, r - spesso / 2)[::-1]]; s.forme.append([gruppo, colore, C]); s.nodi += 4; s.fissi.add(id(C)); s.cerchi[id(C)] = (x, y, r, spesso); return C

    def punta(s, gruppo, testo, colore):
        """la fine tonda di un tubo (la punta verde di una radice): stessa linea di mezzo "x,y,larghezza ..." di ramo(), ma l'ultimo punto è il centro di un mezzo cerchio, in un contorno solo e senza gradini"""
        A = np.array([list(map(float, t.split(","))) for t in testo.split()]); d = np.gradient(A[:, :2], axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True); q = np.stack([-d[:, 1], d[:, 0]], 1); w = A[:, 2:] / 2
        arco = [A[-1, :2] + w[-1] * (q[-1] * np.cos(t) + d[-1] * np.sin(t)) for t in np.radians([30, 60, 90, 120, 150])]; P = [*(A[:, :2] + q * w), *arco, *(A[:, :2] - q * w)[::-1]]
        s.forma(gruppo, colore, " ".join(("*" if i in (0, len(P) - 1) else "") + "~%.1f,%.1f" % tuple(p) for i, p in enumerate(P)))

    def pelo(s, gruppo, colore, testa, base, maschera, largo=(10, 5.4), capo=4.3, dentro=8):
        """un tentacolo, un pelo, una spina: bastano la testa e l'attacco. La curva la trova da sola cercando a metà strada il centro del colore (maschera);
        l'attacco continua `dentro` pixel sotto la foglia. Una forma sola: gambo che si assottiglia più testa tonda"""
        A, B = np.array(testa, float), np.array(base, float); u = (B - A) / np.hypot(*(B - A)); n = np.array([-u[1], u[0]]); m = (A + B) / 2; o = np.arange(-9, 9.1, .5)
        v = np.array([maschera[tuple(np.clip(np.round(m + n * k).astype(int)[::-1], 0, s.H - 1))] for k in o]) > 0; vicini = o[v]; f = 0
        if len(vicini) and np.hypot(*(B - A)) > 16: c = vicini[np.abs(vicini).argmin()]; f = np.median([k for k in vicini if abs(k - c) < 5]); f = float(np.clip(f, -.22 * np.hypot(*(B - A)), .22 * np.hypot(*(B - A))))
        q = m + 2 * n * f; tb = (B - q) / np.hypot(*(B - q)); ta = (q - A) / np.hypot(*(q - A)); B = B + tb * dentro; nb, na = np.array([-tb[1], tb[0]]) * largo[0] / 2, np.array([-ta[1], ta[0]]) * largo[1] / 2; k = A + ta * capo * .8
        lato = lambda P, Q, w: (P, P + (q + w - P) * 2 / 3, Q + (q + w - Q) * 2 / 3, Q); w = (na + nb) / 2; g = na / np.hypot(*na) * capo * 1.33; z = A - ta * capo
        C = [lato(B + nb, k + na, w), (k + na, A + g * .75 + ta * capo * .5, A + g * .75 - ta * capo, z), (z, A - g * .75 - ta * capo, A - g * .75 + ta * capo * .5, k - na), lato(k - na, B - nb, -w), (B - nb, B - nb * .4, B + nb * .4, B + nb)]
        s.forme.append([gruppo, colore, C]); s.nodi += 5; s.fissi.add(id(C)); return C

    def goccia(s, testa, r=(8, 11.6), raggio=14):
        """la goccia attorno a una testa: il cerchio grigio che combacia meglio, cercato lì vicino. Dà (x, y, r)"""
        g = 255 - s.img.min(2).astype(np.float32); g[g > 70] = 0; g = cv2.GaussianBlur(g, (0, 0), .7); a = np.linspace(0, 2 * np.pi, 28, endpoint=False); best = (0, *testa, r[1])
        for R in np.arange(r[0], r[1], .6):
            for x in np.arange(-raggio, raggio + 1):
                for y in np.arange(-raggio, raggio + 1):
                    if x * x + y * y > raggio * raggio: continue
                    v = g[np.clip(np.round(testa[1] + y + R * np.sin(a)).astype(int), 0, s.H - 1), np.clip(np.round(testa[0] + x + R * np.cos(a)).astype(int), 0, s.W - 1)].mean()
                    if v > best[0]: best = (v, testa[0] + x, testa[1] + y, R)
        return best[1:]

    def stelo(s, gruppo, testo, colore=""):
        """uno stelo di spessore regolare: come ramo(), ma i punti visibili si centrano da soli misurando i due bordi, e lo spessore è uno solo (la mediana).
        Niente aggancio al bordo punto per punto: così la linea resta liscia anche dove lo stelo si interrompe o ne tocca un altro"""
        P = [[t[0] == "~", *map(float, t.lstrip("~").split(","))] for t in testo.split()]; A = np.array([p[1:3] for p in P]); d = np.gradient(A, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True); m = s.originale.min(2) < 170; o = np.arange(-24, 24.1, .5); larghi = []
        for p, a, n in zip(P, A, np.stack([-d[:, 1], d[:, 0]], 1)):
            if p[0]: continue
            q = np.round(a + n * o[:, None]).astype(int); v = m[np.clip(q[:, 1], 0, s.H - 1), np.clip(q[:, 0], 0, s.W - 1)]; z = np.nonzero(v & (np.abs(o) < 7))[0]
            if not len(z): continue
            i = j = z[np.abs(o[z]).argmin()]
            while i > 0 and v[i - 1]: i -= 1
            while j < len(o) - 1 and v[j + 1]: j += 1
            w = o[j] - o[i]
            if w < 1.5 * p[3]: p[1:3] = a + n * (o[i] + o[j]) / 2; larghi.append(w)
        A = np.array([p[1:3] for p in P]); s.tubo(gruppo, A, np.median(larghi) if larghi else np.median([p[3] for p in P]), colore)

    def tubo(s, gruppo, punti, largo, colore="", morbido=3.5):
        """una linea morbida di spessore costante. La linea di mezzo diventa il minor numero di curve che passa entro `morbido` pixel dai punti:
        così le piccole imprecisioni dei punti presi a occhio non diventano ondine. I due fianchi sono quella linea spostata di lato, le estremità tonde"""
        C = s.curve(_morbida(punti)[0], False, morbido); t = np.linspace(0, 1, 40)[:, None]
        M = np.vstack([((1 - t) ** 3 * a + 3 * t * (1 - t) ** 2 * b + 3 * t * t * (1 - t) * c + t ** 3 * d)[:-1] for a, b, c, d in C] + [C[-1][3][None]])
        N = _normali(M) * largo / 2; giro = lambda a, b, v: (a, a + v * largo * .67, b + v * largo * .67, b)
        v = lambda p, q: (p - q) / np.hypot(*(p - q))
        F = s.curve(M + N, False, .5) + [giro(M[-1] + N[-1], M[-1] - N[-1], v(M[-1], M[-2]))] + s.curve((M - N)[::-1], False, .5) + [giro(M[0] - N[0], M[0] + N[0], v(M[0], M[1]))]
        s.forme.append([gruppo, colore, F]); s.nodi += len(F)
        if colore: s.fissi.add(id(F))
        return F

    @staticmethod
    def _verso(C):
        """in che senso gira un contorno chiuso"""
        P = np.array([p for c in C for p in c[:3]], float); return bool(np.sum(P[:, 0] * np.roll(P[:, 1], -1) - np.roll(P[:, 0], -1) * P[:, 1]) > 0)

    def sposta(s, gruppo, da, a, gradi):
        """gira tutto un gruppo di forme di `gradi` e porta il punto `da` in `a`: per rimontare una foglia che l'illustrazione attacca dalla parte sbagliata"""
        g = np.radians(gradi); M = np.array([[np.cos(g), -np.sin(g)], [np.sin(g), np.cos(g)]])
        for f in s.forme:
            if f[0] != gruppo: continue
            for C in [f[2], *s.buchi.get(id(f[2]), [])]: C[:] = [tuple(M @ (np.array(p) - da) + a for p in c) for c in C]

    def bucare(s, gruppo, minimo=200):
        """i fori di una foglia (monstera) si trovano da soli: sono le chiazze di fondo chiuse dentro al suo contorno, la prima forma del gruppo.
        Ogni foro si ritaglia da tutte le forme del gruppo: intero se la forma lo contiene, a morso se il confine di un tono ci passa in mezzo. Va chiamato dopo i toni"""
        F = [f for f in s.forme if f[0] == gruppo]; foglia = s._maschera(F[0][2]) > 128; n, l, st, _ = cv2.connectedComponentsWithStats((s.fondo).astype(np.uint8)); trovati = 0
        for q in range(1, n):
            foro = l == q
            if st[q, 4] < minimo or (foro & foglia).sum() < .98 * st[q, 4]: continue
            largo = cv2.dilate(foro.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0; prima = s.nodi
            C = s.macchia("", "", largo.astype(np.uint8), .7, 2); s.forme.pop(); trovati += 1; s.nodi = prima
            for f in F:
                m = s._maschera(f[2]) > 128; quota = (m & foro).sum() / foro.sum()
                if quota > .97: s.buchi.setdefault(id(f[2]), []).append(C if s._verso(C) != s._verso(f[2]) else [c[::-1] for c in C[::-1]]); s.nodi += len(C)   # un foro è tale solo se gira al contrario del contorno
                elif quota > .03:
                    nuova = s.macchia("", "", (m & ~largo).astype(np.uint8), .7, 2); s.forme.pop(); s.buchi[id(nuova)] = s.buchi.pop(id(f[2]), [])
                    if id(f[2]) in s.fissi: s.fissi.add(id(nuova))
                    f[2] = nuova
        return trovati

    def ovale(s, gruppo, colore, testo):
        """un ovale perfetto (una bolla di luce, un riflesso) dai punti presi a occhio lungo il suo giro: quattro punti e nessuno spigolo"""
        P = np.array([t.split(",") for t in testo.split()], np.float32); (x, y), (w, h), g = cv2.fitEllipse(P); a = np.radians(g); M = np.array([[np.cos(a), -np.sin(a)], [np.sin(a), np.cos(a)]]) @ np.diag([w / 2, h / 2])
        C = [tuple(M @ p + (x, y) for p in k) for k in s.cerchio(0, 0, 1)]; s.forme.append([gruppo, colore, C]); s.nodi += 4; s.fissi.add(id(C)); return C

    @staticmethod
    def allarga(testo, centro, q=8):
        """allarga i tratti coperti di un petalo, via dal suo asse (dal centro del fiore alla punta): così il petalo continua sotto ai vicini e tra uno e l'altro non resta un filo vuoto. Gli spigoli alla base restano fermi"""
        T = testo.split(); P = [np.array(t.strip("*~").split(","), float) - centro for t in T]; v = np.mean([p for t, p in zip(T, P) if "~" not in t], 0); n = np.array([-v[1], v[0]]) / np.hypot(*v)
        return " ".join("~%.1f,%.1f" % tuple(p + centro + n * q * (1 if p @ n > 0 else -1)) if t[0] == "~" else t for t, p in zip(T, P))

    def ovali(s, gruppo, colore, maschera, minimo=60):
        """macchie tonde (pois, lenticelle): ognuna diventa un ovale perfetto di quattro punti, che copre da solo eventuali sbavature dell'immagine"""
        n, l, st, _ = cv2.connectedComponentsWithStats(cv2.morphologyEx(maschera.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))); fatti = 0
        for q in range(1, n):
            if st[q, 4] < minimo: continue
            c = max(cv2.findContours((l == q).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea); (x, y), (w, h), g = cv2.fitEllipse(c); a = np.radians(g); M = np.array([[np.cos(a), -np.sin(a)], [np.sin(a), np.cos(a)]]) @ np.diag([(w + 1) / 2, (h + 1) / 2])
            C = [tuple(M @ p + (x, y) for p in k) for k in s.cerchio(0, 0, 1)]; s.forme.append([gruppo, colore, C]); s.nodi += 4; s.fissi.add(id(C)); fatti += 1
        return fatti

    def petali(s, gruppo, colore, ombra, fiore, scuro, centro, punte):
        """un fiore a petali ovali: bastano il centro e la punta di ogni petalo, in ordine dal più nascosto a quello davanti. Ogni petalo diventa un ovale intero di quattro punti,
        misurato sul pezzo di bordo che si vede, quindi continua da solo sotto ai vicini. fiore, scuro: maschere di tutto il fiore e delle sue ombre"""
        c = np.array(centro, float); P = np.array([p[:2] for p in punte], float) - c; ang = np.arctan2(P[:, 1], P[:, 0]); lung = np.hypot(*P.T); K = []
        bordo = np.argwhere((fiore > 0) & (cv2.erode(fiore, np.ones((3, 3), np.uint8)) == 0))[:, ::-1].astype(float); d = bordo - c; r = np.hypot(*d.T); a = np.arctan2(d[:, 1], d[:, 0]); D = np.abs((a[:, None] - ang[None] + np.pi) % (2 * np.pi) - np.pi); chi = D.argmin(1)
        for i in range(len(P)):
            if len(punte[i]) > 2:   # terzo numero: mezza larghezza. Serve quando il petalo tocca un altro fiore e il suo bordo non si può misurare
                u = P[i] / lung[i]; M = np.stack([u, [-u[1], u[0]]], 1); K.append([tuple(M @ (np.array(p) * (.45 * lung[i], punte[i][2])) + c + P[i] * .55 for p in k) for k in s.cerchio(0, 0, 1)]); continue
            Q = bordo[(chi == i) & (r > .58 * lung[i]) & (r < 1.12 * lung[i]) & (D[:, i] < .62)]; best = None
            for giro in range(3):   # si rifà la misura senza i punti che non stanno sull'ovale (un vicino, uno stelo)
                (x, y), (w, h), g = cv2.fitEllipse(Q.astype(np.float32)); t = np.radians(g); M = np.array([[np.cos(t), -np.sin(t)], [np.sin(t), np.cos(t)]]); e = np.abs(np.hypot(*(((Q - (x, y)) @ M) / (w / 2, h / 2)).T) - 1); best = (x, y, w, h, M)
                if (e < .06).sum() < 12: break
                Q = Q[e < .06]
            x, y, w, h, M = best; C = [tuple(M @ (np.array(p) * ((w + 1) / 2, (h + 1) / 2)) + (x, y) for p in k) for k in s.cerchio(0, 0, 1)]; K.append(C)
        masc = [s._maschera(C) > 128 for C in K]; tondo = s.cerchio(*c, float(lung.min()) * (.34 if len(P) < 6 else .46)); s.forme.append([gruppo, colore, tondo]); s.nodi += 4; s.fissi.add(id(tondo))
        for i, C in enumerate(K):
            s.forme.append([gruppo, colore, C]); s.nodi += 4; s.fissi.add(id(C)); davanti = np.any(masc[i + 1:], 0) if i + 1 < len(K) else np.zeros_like(masc[0])
            z = s.sotto(cv2.morphologyEx((masc[i] & ~davanti & scuro).astype(np.uint8), cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))), davanti & masc[i], 4); z = s._fino_al_bordo(z, masc[i]); n, l, st, _ = cv2.connectedComponentsWithStats(z)
            for q in range(1, n):
                if st[q, 4] > 90: s.fissi.add(id(s.macchia(gruppo, ombra, (l == q).astype(np.uint8), .8, 4)))
        return K

    def frutto(s, gruppo, x, y, pelle, luce, riflesso, raggio=70):
        """un frutto liscio: basta il centro. Il contorno è un ovale di quattro punti misurato sull'immagine, la parte in luce una macchia sola, il riflesso un altro ovale. Colori: ombra, luce e riflesso"""
        vero = s._hex(np.median(s.originale[y - 4:y + 5, x - 4:x + 5].reshape(-1, 3), 0)); T = s.tinte(ombra=pelle, luce=vero, riflesso=riflesso, foglia="#357B29", chiara="#67A22D", bianco="#FEFEFE", bottone="#FEBD10"); Y, X = np.mgrid[:s.H, :s.W]; vicino = np.hypot(X - x, Y - y) < raggio
        def pezzo(m): n, l, st, _ = cv2.connectedComponentsWithStats(cv2.morphologyEx((m & vicino).astype(np.uint8), cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))); return (l == 1 + st[1:, 4].argmax()).astype(np.uint8)
        tutto = cv2.morphologyEx(pezzo(T["ombra"] | T["luce"] | T["riflesso"]), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15))); s.ovali(gruppo, pelle, tutto); m = s._maschera(s.forme[-1][2]) > 128
        chiaro = cv2.morphologyEx(pezzo(T["luce"] | T["riflesso"]), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15)))
        s.fissi.add(id(s.macchia(gruppo, luce, s._fino_al_bordo(chiaro, m), .8, 6))); s.ovali(gruppo, riflesso, pezzo(T["riflesso"] & (chiaro > 0)))

    def tessere(s, gruppo, colore, maschera, dentro, minimo=26, tol=2.4, tondo=6):
        """tante macchioline con gli angoli tondi (il reticolo dei petali della vanda): ognuna è un poligono di pochi vertici, ristretto, più un contorno dello stesso colore che arrotonda gli angoli.
        Tutte in un tracciato solo: pesa un quarto di altrettante forme con le curve"""
        z = cv2.morphologyEx((maschera & (dentro > 0)).astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); n, l, st, _ = cv2.connectedComponentsWithStats(z, connectivity=4); T = []
        for q in range(1, n):
            if st[q, 4] < minimo: continue
            k = cv2.erode(cv2.resize((l == q).astype(np.uint8), None, fx=4, fy=4), np.ones((2 * tondo + 1,) * 2, np.uint8))   # tondo/2 pixel per lato, a scala 4
            C = cv2.findContours(k, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0]
            if not C: continue
            p = cv2.approxPolyDP(max(C, key=cv2.contourArea), tol * 4, True)[:, 0] / 4 - .375
            if len(p) > 2: T.append(np.round(p).astype(int))
        if not T: return 0
        C = [(p, p, p, p) for t in T for p in [tuple(map(float, t[0]))]]; s.forme.append([gruppo, colore, C]); s.mosaici[id(C)] = (T, tondo * .5); s.fissi.add(id(C)); s.nodi += sum(map(len, T)); return len(T)

    def corolla(s, raggio=16, lobi=7, onda=.07):
        """un fiorellino smerlato visto di fronte, centrato in 0,0: il disegno da ripetere con copia()"""
        a = np.linspace(0, 2 * np.pi, 400); r = raggio * (1 - onda + onda * np.abs(np.cos(lobi * a / 2)) * 1.6); C = np.stack([r * np.cos(a), r * np.sin(a)], 1); out = []; passo = 2 * np.pi / lobi
        for k in range(lobi): z = (a >= (k + .5) * passo - 1e-9) & (a <= (k + 1.5) * passo + 1e-9) if k < lobi - 1 else None; P = C[z] if z is not None else np.vstack([C[a >= (k + .5) * passo], C[a <= .5 * passo][1:]]); out.append(P)
        J = [(out[i - 1][-1] + out[i][0]) / 2 for i in range(lobi)]
        for i in range(lobi): out[i][0], out[i][-1] = J[i], J[(i + 1) % lobi]
        return [c for P in out for c in s.curve(P, False, .6)]

    def attacco(s, nome, figlio, padre, perno, gradi=(0,), minimo=25):
        """controlla un innesto: quello che del figlio esce dal padre dev'essere un pezzo solo (il ramo). Un secondo pezzo è una base che spunta dall'altra parte.
        Se il perno non sta dentro il padre, il figlio finisce per aria. figlio e padre: curve; gradi: le rotazioni che farà nell'app"""
        f, p = [s._maschera(c) for c in (figlio, padre)]; ok = True; dentro = p[int(perno[1]), int(perno[0])] > 128 and f[int(perno[1]), int(perno[0])] > 60
        if not dentro: print("ATTACCO", nome, "perno fuori"); ok = False
        for g in gradi:
            q = cv2.warpAffine(f, cv2.getRotationMatrix2D(tuple(map(float, perno)), -g, 1), (s.W, s.H)); n, _, st, _ = cv2.connectedComponentsWithStats(((q > 128) & (p < 100)).astype(np.uint8)); pezzi = sorted([int(a) for a in st[1:, 4] if a >= minimo], reverse=True)
            if len(pezzi) > 1: print("ATTACCO", nome, "a", g, "gradi: pezzi", pezzi); ok = False
        return ok

    @staticmethod
    def _hex(c): return "#%02X%02X%02X" % tuple(int(round(v)) for v in c[::-1])

    def _maschera(s, C):
        if id(C) in s.mosaici:
            T, w = s.mosaici[id(C)]; m = np.zeros((s.H * 3, s.W * 3), np.uint8)
            for t in T: q = np.round(t * 3 + 1.5).astype(np.int32); cv2.fillPoly(m, [q], 255); cv2.polylines(m, [q], True, 255, int(round(w * 3)))
            return cv2.resize(m, (s.W, s.H), interpolation=cv2.INTER_AREA)
        t = np.linspace(0, 1, 30)[:, None]; m = np.zeros((s.H * 3, s.W * 3), np.uint8)
        for K, pieno in [(C, 255)] + [(foro, 0) for foro in s.buchi.get(id(C), [])]:
            P = np.vstack([(1 - t) ** 3 * a + 3 * t * (1 - t) ** 2 * b + 3 * t * t * (1 - t) * c + t ** 3 * d for a, b, c, d in K]); cv2.fillPoly(m, [np.round((P * 3 + .5) * 16).astype(np.int32)], pieno, cv2.LINE_8, 4)
        return cv2.resize(m, (s.W, s.H), interpolation=cv2.INTER_AREA)

    def colori(s, vicini=9, tutti=True):
        """misura il colore di ogni forma dove si vede, poi unisce le tinte quasi uguali (distanza < vicini): meno colori da gestire negli stati"""
        sopra = np.zeros((s.H, s.W), np.uint8); peso = {}
        for f in s.forme[::-1]:
            m = s._maschera(f[2]); v = cv2.erode(((m > 250) & (sopra == 0)).astype(np.uint8), np.ones((3, 3))); sopra |= (m > 0).astype(np.uint8); v[s.fondo] = 0
            if not f[1] or tutti and id(f[2]) not in s.fissi:
                if v.sum() < 12:
                    if f[1]: f[1] = tuple(int(f[1][i:i + 2], 16) for i in (1, 3, 5)); peso[id(f)] = 0; continue
                    v = (m > 250).astype(np.uint8)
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
            if C and id(C) in s.cerchi: x, y, r, w = map(s._num, s.cerchi[id(C)]); righe.append("  " * len(aperti) + f'<circle fill="none" stroke="{col}" stroke-width="{w}" cx="{x}" cy="{y}" r="{r}"/>')
            elif C and id(C) in s.mosaici:
                T, w = s.mosaici[id(C)]; d, cur = "", (0, 0)
                for t in T:
                    q = [t[0] - cur] + [b - a for a, b in zip(t, t[1:])]; d += f"m{q[0][0]},{q[0][1]}l" + " ".join(f"{x},{y}" for x, y in q[1:]) + "z"; cur = t[0]
                righe.append("  " * len(aperti) + f'<path fill="{col}" stroke="{col}" stroke-width="{s._num(w)}" stroke-linejoin="round" d="{d.replace(" -", "-").replace(",-", "-")}"/>')
            elif C: righe.append("  " * len(aperti) + f'<path fill="{col}" d="{s.d(C)}{"".join(map(s.d, s.buchi.get(id(C), [])))}"/>')
        defs = "".join(f'<radialGradient id="{n}" cx=".5" cy="0" r="1">' + "".join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in toni) + "</radialGradient>\n" for n, toni in s.sfumature.items())
        t = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {s.W} {s.H}">\n' + (f"<defs>{defs}</defs>\n" if defs else "") + "\n".join(righe) + "\n</svg>\n"; open(percorso, "w").write(t)
        print(f"{len(t)} byte, {len(s.forme)} forme, {s.nodi} punti, {len({c for _, c, _ in s.forme})} colori")
    def sfumatura(s, nome, toni):
        """un colore che cambia piano: dà il colore da passare a forma() o strati(). Parte dal centro del lato alto del pezzo e si allarga con lui, seguendo le sue proporzioni.
        toni: [(quanto lontano, da 0 a 1, colore), ...]. Una sola forma al posto di tante strisce"""
        s.sfumature[nome] = toni; return f"url(#{nome})"
    def _sfuma(s, C, toni, rgb):
        P = np.vstack([np.array(c, float) for c in C]); a, b = P.min(0), P.max(0); Y, X = np.mgrid[:s.H, :s.W]; r = np.hypot((X - (a[0] + b[0]) / 2) / (b[0] - a[0]), (Y - a[1]) / (b[1] - a[1]))
        return np.stack([np.interp(r, [t[0] for t in toni], [rgb(t[1])[k] for t in toni]) for k in range(3)], -1)
    def confronto(s, percorso, sfondo):
        """originale, ricalco e differenze uno accanto all'altro"""
        s.rimetti()
        o = np.full_like(s.img, sfondo[::-1]).astype(np.float32)
        rgb = lambda c: [int(c[i:i + 2], 16) for i in (5, 3, 1)]
        for _, col, C in s.forme: o += ((s._sfuma(C, s.sfumature[col[5:-1]], rgb) if col[0] == "u" else np.array(rgb(col))) - o) * (s._maschera(C)[..., None] / 255)
        D = np.abs(o - s.img).max(2); piena = np.abs(s.img.astype(int) - np.array(sfondo[::-1])).max(2) > 18; piena &= ~s.fondo; D[s.fondo & (D > 90)] = 0; print("coincide il %.1f%% della pianta" % (100 - 100 * (D > 28).sum() / piena.sum()))
        cv2.imwrite(percorso, np.hstack([s.img, o, cv2.merge([np.clip(255 - D * 3, 0, 255)] * 3)]).astype(np.uint8))
