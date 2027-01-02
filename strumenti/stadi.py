"""Le parti comuni delle piante a stadi (piantina, adulta, rigogliosa): ogni pianta ha il suo script in strumenti/piante/
con i punti e i suoi segni (pieghe, venature, macchie); qui c'è tutto il resto.
I punti sono letti su ritagli ingranditi dell'immagine: si scrivono come si leggono lì e ritaglio() li riporta sull'immagine.
Ogni foglia ha lama e gambo, ogni fiore stelo e corolla, così nell'app si piegano e cadono."""
import re, json
import numpy as np, cv2
from ricalco import Ricalco, _morbida

def ritaglio(ox, oy, k):
    """punti letti su un ritaglio -> punti dell'immagine (i segni * e ~ restano)"""
    def f(testo): return " ".join(re.sub(r"(-?\d+),(-?\d+)", lambda m: "%.1f,%.1f" % (ox + int(m[1]) / k, oy + int(m[2]) / k), t) for t in testo.split())
    return f
def linea(testo, n=9):
    """la linea di mezzo di un gambo: la si ripassa morbida e la si ridivide in tratti uguali (serve a piegarla)"""
    C, _ = _morbida([tuple(map(float, t.split(","))) for t in testo.split()], 2); l = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(C, axis=0).T))]); x = np.linspace(0, l[-1], n)
    return np.stack([np.interp(x, l, C[:, 0]), np.interp(x, l, C[:, 1])], 1)
def punti(testo):
    return np.array([t.strip("*~").split(",") for t in testo.split() if t != "~"], float)

def liscia(P, passi=8):
    """il contorno chiuso che passa per i punti, fitto: l'ombra e l'orlo ne seguono il bordo esatto"""
    n = len(P); out = []
    for i in range(n):
        p0, p1, p2, p3 = (P[(i + d) % n] for d in (-1, 0, 1, 2))
        for t in np.arange(passi) / passi:
            out.append(.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3))
    return np.array(out)

def curva(P):
    """il contorno chiuso che passa per i punti, fatto di curve vere (niente trattini): Catmull-Rom centripeta,
    che non fa riccioli anche se i punti sono a distanze diverse. Un punto scritto due volte fa spigolo"""
    n = len(P); passo = [np.hypot(*(P[(i + 1) % n] - P[i])) ** .5 for i in range(n)]
    d = ["M%.1f %.1f" % tuple(P[0])]
    for i in range(n):
        p0, p1, p2, p3 = (P[(i + k) % n] for k in (-1, 0, 1, 2)); a, b, c = passo[i - 1], passo[i], passo[(i + 1) % n]
        if not b: continue
        c1 = (a * a * p2 - b * b * p0 + (2 * a * a + 3 * a * b + b * b) * p1) / (3 * a * (a + b)) if a else p1
        c2 = (c * c * p1 - b * b * p3 + (2 * c * c + 3 * c * b + b * b) * p2) / (3 * c * (c + b)) if c else p2
        d.append("C%.1f %.1f %.1f %.1f %.1f %.1f" % (*c1, *c2, *p2))
    return "".join(d) + "z"

def forma(colore, punti):
    """una forma ripassata a mano: curva chiusa per i punti "x,y"; un punto scritto due volte fa spigolo"""
    return f'<path fill="{colore}" d="{curva(np.array([t.split(",") for t in punti.split()], float))}"/>'

def ramo(colore, punti, largo, fine):
    """un ramo o uno stelo: la sua linea di mezzo, largo dove nasce, sottile in cima e con la punta tonda"""
    P = linea(punti, 10); D = np.gradient(P, axis=0); D /= np.linalg.norm(D, axis=1)[:, None]; N = np.stack([-D[:, 1], D[:, 0]], 1)
    w = np.linspace(largo, fine, len(P))[:, None] / 2
    A, B = P + N * w, (P - N * w)[::-1]
    Q = np.array([A[0], *A, P[-1] + D[-1] * w[-1], *B, B[-1]])    # ai due capi della base: spigolo
    return f'<path fill="{colore}" d="{curva(Q)}"/>'

class Stadio:
    def __init__(s, immagine, nome):
        s.nome = nome; s.R = Ricalco(immagine); s.foglie = []; s.fiori = []
        s.hsv = cv2.cvtColor(s.R.img, cv2.COLOR_BGR2HSV).astype(int)
    def forme(s, fa):
        """esegue fa() e restituisce le forme aggiunte"""
        n = len(s.R.forme); fa(); return s.R.forme[n:]

FOGLIA = [(0, .16), (.16, .32), (.34, .58), (.52, .84), (.7, 1), (.84, .93), (.94, .66), (.985, .36), (1, 0)]   # (quanto lontano dal centro, mezza larghezza)
PETALO = [(0, .22), (.25, .55), (.5, .85), (.7, 1), (.85, .9), (.95, .62), (1, 0)]

def sagoma(da, a, mezza, profilo, inizio=0, fine=1, lato=0, piega=0):
    """il contorno (punti "~x,y", tutti morbidi) di una foglia o un petalo dal punto da alla punta a.
    inizio e fine: quale tratto dell'asse occupa; lato: di quanto è spostato di fianco, in mezze larghezze;
    piega: quanto si incurva l'asse a metà, sempre in mezze larghezze"""
    da, a = np.array(da, float), np.array(a, float); v = a - da; L = np.hypot(*v); u = v / L; n = np.array([-u[1], u[0]])
    P = lambda t, w: da + u * L * (inizio + t * (fine - inizio)) + n * mezza * (w + lato + piega * np.sin(np.pi * (inizio + t * (fine - inizio))))
    giro = [P(t, w) for t, w in profilo] + [P(t, -w) for t, w in profilo[-2::-1]]
    return " ".join("~%.1f,%.1f" % tuple(p) for p in giro)

class Ritaglio:
    """le misure lette su un ritaglio ingrandito (k volte) -> punti dell'immagine"""
    def __init__(r, ox, oy, centro, k=3): r.o = np.array([ox, oy], float); r.k = k; r.centro = r.p(centro)
    def p(r, q): return r.o + np.array(q, float) / r.k
    def linea(r, q): return " ".join("%.1f,%.1f" % tuple(r.p(t)) for t in q)

def foglia(s, contorno, gambo, dietro=False, **altro):   # ferma=1: non ruota, si schiaccia soltanto (una massa di foglie alla base)
    s.foglie.append(dict(contorno=contorno, gambo=linea(gambo), dietro=dietro, **altro))
def fiore(s, stelo, petali, **altro):
    s.fiori.append(dict(stelo=linea(stelo, 10), petali=petali, **altro))

def piatta(s, forma, colore):
    """una forma con il colore già deciso: la misura automatica non la tocca"""
    s.R.forma("f", "", forma); s.R.forme[-1][1] = colore; s.R.fissi.add(id(s.R.forme[-1][2]))

def costruisci(s, base, scala, segni_foglia, testa, gambo, stelo, dopo=None, **altro):
    """segni_foglia(s, foglia, vista, piena, nascosta): i disegni sulla lama (vista: dove si vede; piena: tutta la lama); testa(s, fiore): la corolla; gambo e stelo: (spessore, colore di partenza);
    dopo(s): ritocchi ai colori già misurati; altro: dati in più che l'app legge (es. davanti)"""
    R = s.R
    # prima tutti i contorni, per sapere quanto di ogni foglia resta in vista
    masc = [R._maschera(R._prova(f["contorno"])) > 128 for f in s.foglie]
    for i, f in enumerate(s.foglie):
        vista = masc[i] & ~np.any(masc[i + 1:], 0) if i + 1 < len(masc) else masc[i]
        piena = masc[i].astype(np.uint8); vista = cv2.erode(vista.astype(np.uint8), np.ones((9, 9)))
        nascosta = vista.sum() < .6 * piena.sum()   # quasi tutta sotto ad altro: il disegno va ricreato, non c’è da ricalcarlo
        def lama(f=f, vista=vista, piena=piena, nascosta=nascosta):
            R.forma("f", "", f["contorno"])
            segni_foglia(s, f, vista, piena, nascosta)
            fuori = (piena > 0) & R.fondo
            if fuori.sum() > .06 * piena.sum(): print("  attenzione:", s.nome, "foglia", s.foglie.index(f), "sborda sul bianco per il %d%%" % (100 * fuori.sum() / piena.sum()))
        f["lama"] = s.forme(lama); f["g"] = s.forme(lambda: R.tubo("g", f["gambo"], *gambo))
    for f in s.fiori:
        f["s"] = s.forme(lambda: R.tubo("s", f["stelo"], *stelo))
        f["t"] = s.forme(lambda f=f: testa(s, f))
    def legno():   # s.tronco: le forme legnose che restano ferme, [(contorno, colore)]
        for forma, colore in s.tronco:
            R.forma("t", "", forma); R.forme[-1][1] = colore; R.fissi.add(id(R.forme[-1][2]))
    tronco = s.forme(legno) if getattr(s, "tronco", None) else None
    R.colori(11, False)
    if dopo: dopo(s)
    svg = lambda F: "".join(f'<path fill="{c}" d="{R.d(C)}"/>' for _, c, C in F)
    bx, by = base; cima = min(float(np.array(c)[:, 1].min()) for _, _, C in R.forme for c in C)
    scala = round(min(scala, 83 / (by - cima)), 4)   # la più alta non deve uscire dal disegno: dal terriccio più basso (73.7, terracotta) al bordo ci sono 83 unità
    lista = lambda P: [[round(float(x), 1), round(float(y), 1)] for x, y in P]
    dati = dict(t=f"translate({60 - bx * scala:.2f} {86 - by * scala:.2f}) scale({scala})", base=[bx, by], **altro,
        foglie=[dict(m=lista(f["gambo"]), g=svg(f["g"]), lama=svg(f["lama"]), **({"dietro": 1} if f["dietro"] else {}), **({"ferma": 1} if f.get("ferma") else {})) for f in s.foglie],
        fiori=[dict(m=lista(f["stelo"]), s=svg(f["s"]), testa=svg(f["t"]), **({"boccio": 1} if f.get("boccio") else {})) for f in s.fiori])
    if tronco: dati["tronco"] = svg(tronco)
    print(s.nome, "punti", R.nodi, "forme", len(R.forme)); return dati

def scrivi(nome, script, **stadi):
    """mette i dati in js/flora.js tra i segni /* nome: ... */ e /* fine nome */"""
    dati = json.dumps(stadi, separators=(",", ":"))
    js = open("js/flora.js").read(); blocco = f"/* {nome}: dati generati da {script} */\nconst {nome} = {dati};\n/* fine {nome} */"
    if f"/* {nome}:" in js: js = re.sub(rf"/\* {nome}:.*?/\* fine {nome} \*/", lambda m: blocco, js, flags=re.S)
    else: js = js.replace("const MORTA = {", blocco + "\n\nconst MORTA = {", 1)
    open("js/flora.js", "w").write(js); print(len(dati), "byte")
