"""Quello che serve a tutte le scene (stanza, balcone) ricalcate da un'illustrazione 1024x1536.

Due modi di disegnare:
  - quello che è dritto (mobili, tappeto, muro) è un poligono con gli angoli tondi: tavola("x,y,raggio ...");
  - quello che è organico (alberi, macchie di luce) è una forma di Ricalco, agganciata al bordo vero dell'immagine.
Ogni pezzo è un gruppo a sé, intero anche dove è coperto. Nell'app ogni pezzo si sposta di poco (le tabelle SPOSTA),
così il suo piano d'appoggio cade esattamente sotto i posti dei vasi.
"""
import sys, numpy as np
sys.path.insert(0, "strumenti")
from ricalco import Ricalco

K = 3559 / 1024          # le scene dell'app sono disegnate larghe 3559
LARGO = 9000             # muro e pavimento continuano di tanto oltre il disegno, a destra e a sinistra: riempiono gli schermi larghi
PEZZI = {}; qui = None; R = None

def apri(immagine):
    global R; R = Ricalco(immagine); return R
def pezzo(nome):
    global qui; qui = PEZZI.setdefault(nome, [])
def metti(colore, lati, **altro): qui.append(dict(fill=colore, lati=lati, **altro))

def tavola(colore, testo, **altro):
    """poligono con gli angoli tondi: "x,y" spigolo, "x,y,r" angolo arrotondato di raggio r"""
    P = [list(map(float, t.split(","))) for t in testo.split()]; n = len(P); q = []
    for i, p in enumerate(P):
        v = np.array(p[:2]); r = p[2] if len(p) > 2 else 0
        if not r: q.append((v, None, v)); continue
        a, b = np.array(P[i - 1][:2]) - v, np.array(P[(i + 1) % n][:2]) - v; la, lb = np.hypot(*a), np.hypot(*b); a, b = a / la, b / lb
        ang = np.arccos(np.clip(a @ b, -1, 1)); t = min(r / np.tan(ang / 2), la * .5, lb * .5); q.append((v + a * t, (v + a * t * .45, v + b * t * .45), v + b * t))
    lati = []
    for i, (u, m, w) in enumerate(q):
        if m: lati.append((u, *m, w))
        lati.append((w, q[(i + 1) % n][0]))
    metti(colore, lati, **altro)
def forma(colore, testo, tipo="", tol=.7, **altro):
    """organica: i punti a occhio si agganciano al bordo dell'immagine"""
    metti(colore, R.forma("", colore or "#000", testo, tol, altro.pop("finestra", None)), tipo=tipo, **altro)
def rett(colore, x0, y0, x1, y1, **altro): tavola(colore, f"{x0},{y0} {x1},{y0} {x1},{y1} {x0},{y1}", **altro)
def striscia(colore, y0, y1): rett(colore, -LARGO / K, y0, 1024 + LARGO / K, y1)
def ellisse(colore, x, y, rx, ry, **altro): metti(colore, [tuple((np.array(p) - (x, y)) * (1, ry / rx) + (x, y) for p in c) for c in R.cerchio(x, y, rx)], **altro)


def righe(colore, y0=1206, passo=46):
    """le righe tra le assi del pavimento: sempre più distanti e più spesse, anche sotto il bordo del disegno"""
    y = y0
    while y < 5200: striscia(colore, y, y + 5.5 + (y - y0) / 110); y += passo; passo = min(passo * 1.09, 400)
def num(v, dec): t = f"{v:.{dec}f}"; return (t.rstrip("0").rstrip(".") if dec else t) or "0"
def disegno(f, k=1, sx=0, sy=0, dec=1):
    """una forma come testo SVG, spostata e ingrandita. Linee dove è dritto, curve dove gira"""
    X = lambda p: np.round(np.array(p, float) * k + (sx, sy), dec); N = lambda *v: "".join((" " if i and not t.startswith("-") else "") + t for i, t in enumerate(num(x + 0., dec) for x in v))
    if f.get("vetri"):   # il telaio: un rettangolo tondo con quattro buchi
        x0, y0, x1, y1, r = f["fuori"]; a, b = X((x0, y0)), X((x1, y1)); r = round(r * k, dec); w, h = b - a
        d = f"M{N(a[0] + r, a[1])}h{N(w - 2 * r)}q{N(r, 0, r, r)}v{N(h - r)}h{N(-w)}v{N(r - h)}q{N(0, -r, r, -r)}z"
        for v in f["vetri"]: a, b = X(v[:2]), X(v[2:]); d += f"M{N(*a)}v{N(b[1] - a[1])}h{N(b[0] - a[0])}v{N(a[1] - b[1])}z"
        return d
    cur = X(f["lati"][0][0]); d = f"M{N(*cur)}"; ultimo = len(f["lati"]) - 1
    for i, c in enumerate(f["lati"]):
        e = X(c[-1])
        if len(c) == 2:
            if (e != cur).any() and not (i == ultimo and not f.get("spesso")): d += (f"h{N(e[0] - cur[0])}" if e[1] == cur[1] else f"v{N(e[1] - cur[1])}" if e[0] == cur[0] else f"l{N(*(e - cur))}")
        else: d += "c" + N(*np.concatenate([X(c[1]) - cur, X(c[2]) - cur, e - cur]))
        cur = e
    return d + ("" if f.get("spesso") else "z")
def segno(f, **m):
    k = m.get("k", 1); app = "k" in m; t = f.get("tipo"); d = disegno(f, **m); o = f' opacity="{f["opacity"]}"' if f.get("opacity") else ""
    if f.get("spesso"): return f'<path fill="none" stroke="{f["fill"]}" stroke-width="{num(f["spesso"] * k, 0 if app else 1)}" stroke-linecap="round" d="{d}"/>'
    if app and t == "cielo": return f'<path class="rsky" fill="%SKY%" d="{d}"/>'
    if app and t == "albero": return f'<path class="rtree" data-c="{f["fill"]}" fill="%TREE{f["fill"]}%" d="{d}"/>'
    classe = ' class="rbulb"' if f.get("lamp") else ' class="rflame"' if f.get("fiamma") else ""
    return f'<path{classe} fill="{f["fill"]}"{o} d="{d}"/>'
def gruppo(nome, sposta=(0, 0), filtro=lambda f: True):
    x, y = sposta; c = 3559 / 360; return "".join(segno(f, k=K, sx=x * c, sy=y * c, dec=0) for f in PEZZI[nome] if filtro(f))

def svg(file, ordine, defs="", ritaglio={}):
    """il disegno intero, un gruppo per pezzo: serve a guardarlo e a confrontarlo con l'originale"""
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {R.W} {R.H}">', f"<defs>{defs}</defs>"]
    for n in ordine: out += [f'<g id="{n}"' + ritaglio.get(n, "") + ">", *("  " + segno(f) for f in PEZZI[n]), "</g>"]
    open(file, "w").write("\n".join(out + ["</svg>\n"]))
