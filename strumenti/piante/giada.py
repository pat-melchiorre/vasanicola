"""Giada nei suoi tre stadi (piantina, adulta, rigogliosa).
   python3 strumenti/piante/giada.py <immagine di Pat>      scrive i dati in js/flora.js, tra i segni GIA
Ogni foglia va dall'attacco sul ramo alla punta, quindi è intera anche dove è coperta. Tronco e rami restano fermi.
Negli ultimi due stadi ci sono più foglie che nell'immagine (richiesta di Pat: il fusto quasi non si vede)."""
import sys; sys.path.insert(0, 'strumenti')
import numpy as np
from stadi import Stadio, foglia, fiore, costruisci, scrivi, sagoma

SRC = sys.argv[1]
K = .108
# (foglia, metà in ombra): due toni vicini e nessun riflesso, la pianta deve restare opaca
VERDI = dict(c=("#9BB548", "#8DA944"), m=("#82A042", "#769640"), s=("#6C8B3D", "#63823B"))
ROSSO, LEGNO, STELO = "#B97C4C", "#998B47", "#9DBA50"
OVALE = [(0, .24), (.09, .6), (.28, .92), (.52, 1), (.75, .93), (.9, .68), (.975, .38), (1, 0)]

def testo(P): return " ".join("~%.1f,%.1f" % tuple(p) for p in P)
def striscia(P, larga, fine):
    """un ramo: largo dove nasce, sottile e tondo in punta"""
    P = np.array(P, float); t = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(P, axis=0).T))]); x = np.linspace(0, t[-1], 12)
    P = np.stack([np.interp(x, t, P[:, 0]), np.interp(x, t, P[:, 1])], 1)
    D = np.gradient(P, axis=0); D /= np.linalg.norm(D, axis=1)[:, None]; N = np.stack([-D[:, 1], D[:, 0]], 1)
    w = np.linspace(larga, fine, len(P))[:, None] / 2
    return testo([*(P + N * w), P[-1] + D[-1] * fine / 2, *(P - N * w)[::-1]])

def segni_foglia(s, f, vista, piena, nascosta):
    s.R.forme[-1][1] = VERDI[f["tono"]][0]; s.R.fissi.add(id(s.R.forme[-1][2]))
    for forma, colore in f["segni"]:
        s.R.forma("f", "", forma); s.R.forme[-1][1] = colore; s.R.fissi.add(id(s.R.forme[-1][2]))
def testa(s, f):
    for forma, colore in f["petali"]:
        s.R.forma("p", "", forma); s.R.forme[-1][1] = colore; s.R.fissi.add(id(s.R.forme[-1][2]))

def legno_vicino(assi, a):
    """il punto più vicino a un attacco sull'asse del tronco o di un ramo"""
    migliori = []
    for P in assi:
        for p, q in zip(np.array(P, float)[:-1], np.array(P, float)[1:]):
            t = np.clip((a - p) @ (q - p) / ((q - p) @ (q - p)), 0, 1); c = p + t * (q - p); migliori.append(c)
    return min(migliori, key=lambda c: np.linalg.norm(a - c))

def foglie(s, elenco):
    """(attacco, punta, mezza larghezza, tono[, "r" orlo rosso]) dalla più nascosta"""
    for attacco, punta, mezza, tono, *segni in elenco:
        a, b = np.array(attacco, float), np.array(punta, float); v = b - a; n = np.array([-v[1], v[0]]) / np.linalg.norm(v)
        lato = 1 if n[1] > 0 else -1   # la metà in ombra è quella che guarda in basso
        P = lambda t, w: a + v * t + n * mezza * w
        # mezza foglia netta, dall'attacco alla punta lungo la nervatura
        extra = [(testo([P(t, w * lato * .97) for t, w in OVALE] + [P(.75, lato * .08), P(.5, lato * .12), P(.25, lato * .08), P(.04, 0)]), VERDI[tono][1])]
        if segni and "r" in segni[0]:   # un filo rosso intorno alla punta
            fuori = [P(t, w) for t, w in [(.72, .95), (.88, .74), (.975, .4), (1, 0), (.975, -.4), (.88, -.74), (.72, -.95)]]
            dentro = [P(t, w) for t, w in [(.72, -.9), (.84, -.68), (.925, -.36), (.945, 0), (.925, .36), (.84, .68), (.72, .9)]]
            extra.append((testo(fuori + dentro), ROSSO))
        # il picciolo parte dal punto di legno più vicino: nessuna foglia sospesa, nessun moncone che sporge
        w = legno_vicino(s.assi, a)
        via = [w, a, a + v * .25] if np.linalg.norm(a - w) > 6 else [a, a + v * .12, a + v * .25]
        foglia(s, sagoma(a, b, mezza, OVALE), " ".join("%.1f,%.1f" % tuple(q) for q in via), True, tono=tono, segni=extra)

def nodo(P, t):
    """punto e direzione (gradi, 90 = in su) a una frazione t di un ramo"""
    P = np.array(P, float); l = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(P, axis=0).T))])
    q = lambda u: np.array([np.interp(u * l[-1], l, P[:, 0]), np.interp(u * l[-1], l, P[:, 1])])
    d = q(min(1, t + .06)) - q(max(0, t - .06))
    return q(t), np.degrees(np.arctan2(-d[1], d[0]))

def verso(a, gradi, lunga):
    gradi = (gradi + 180) % 360 - 180
    if gradi < -90: gradi = max(180, gradi + 360)   # le foglie non puntano mai verso terra
    gradi = max(-8, min(188, gradi))
    return a + lunga * np.array([np.cos(np.radians(gradi)), -np.sin(np.radians(gradi))])

SOTTO = dict(c="m", m="s", s="s")   # il tono di chi sta un passo più indietro

def chioma(s, rami, lunga):
    """La giada cresce a coppie opposte: una coppia a ogni nodo, sempre più piccola salendo, e un ciuffo in punta.
    rami: (punti, tono, nodi). Prima i rametti dietro, poi i rami, per ultimi i ciuffi."""
    coppie, ciuffi = [], []
    for punti, tono, nodi in rami:
        for i, t in enumerate(nodi):
            a, g = nodo(punti, t); l = lunga * (1.06 - .16 * t); apre = 74 if i % 2 == 0 else 52
            for verso_lato in (1, -1):
                coppie.append((tono != "s", -a[1], (tuple(a), tuple(verso(a, g + apre * verso_lato, l)), l * .32, tono if i % 2 else SOTTO[tono])))
        a, g = nodo(punti, 1)
        alto = "c" if tono != "s" else "m"
        for apre, quanto, segno, t_ in [(82, .86, "", SOTTO[alto]), (-82, .86, "", SOTTO[alto]), (28, .92, "r", alto), (-28, .92, "r", alto)]:
            ciuffi.append((tono != "s", -a[1], (tuple(a), tuple(verso(a, g + apre, lunga * quanto)), lunga * quanto * .31, t_) + ((segno,) if segno else ())))
    foglie(s, [f for *_, f in sorted(coppie, key=lambda c: c[:2])] + [f for *_, f in sorted(ciuffi, key=lambda c: c[:2])])

def fiori(s, stelo, corolle, raggio=34):
    petali = []
    for cx, cy in corolle:
        c = np.array([cx, cy], float)
        for i in range(5):
            u = np.array([np.cos(np.radians(-90 + 72 * i)), np.sin(np.radians(-90 + 72 * i))])
            petali.append((sagoma(c, c + u * raggio, raggio * .36, OVALE), "#F8E6DE" if i % 2 else "#F3DCD3"))
        petali.append((testo([c + 10 * np.array([np.cos(q), np.sin(q)]) for q in np.linspace(0, 2 * np.pi, 9)[:-1]]), "#E98096"))
    # un rametto per ogni fiore, dallo stelo alla corolla
    nodo = np.array(stelo[-1], float)
    petali = [(striscia([nodo + (0, 22), (nodo + c) / 2 + (0, 10), c], 8, 6), STELO) for c in corolle] + petali
    fiore(s, " ".join("%.1f,%.1f" % p for p in stelo), petali)

def stadio(nome, asse, tronco, rami):
    s = Stadio(SRC, nome); s.assi = [asse] + [r[0] for r in rami]; s.tronco = [(testo(tronco), LEGNO)] + [(striscia(*r), LEGNO) for r in rami]; return s
def finisci(s, base):
    return costruisci(s, base, K, segni_foglia, testa, (9, LEGNO), (9, STELO), davanti=1, primaFoglie=1)

# ---------- piantina: le tre coppie dell'immagine ----------
s = stadio("piantina", [(268, 500), (270, 770)], [(259, 506), (268, 492), (278, 506), (286, 590), (292, 690), (305, 750), (298, 771), (270, 774), (242, 771), (236, 750), (248, 695), (254, 590)], [])
foglie(s, [((262, 672), (95, 650), 47, "s"), ((280, 672), (457, 640), 50, "c"), ((262, 560), (103, 518), 47, "c"), ((276, 570), (422, 515), 47, "m"),
           ((268, 496), (163, 388), 42, "m", "r"), ((268, 496), (374, 383), 44, "c", "r")])
piantina = finisci(s, (270, 771))

# ---------- adulta ----------
sx, mezzo, dx = [(872, 650), (800, 570), (720, 525), (662, 482)], [(868, 640), (815, 540), (806, 440), (828, 335)], [(880, 645), (962, 570), (1018, 505), (1048, 452)]
ssx, sdx = [(808, 500), (752, 425), (735, 365)], [(812, 490), (885, 430), (935, 370)]   # due rametti dietro, per chiudere i vuoti
s = stadio("adulta", [(882, 590), (875, 771)], [(828, 750), (844, 695), (840, 640), (856, 600), (905, 600), (918, 645), (912, 695), (925, 752), (914, 771), (875, 774), (836, 771)],
           [(sx, 58, 26), (mezzo, 56, 26), (dx, 52, 24), (ssx, 30, 16), (sdx, 30, 16)])
chioma(s, [(ssx, "s", [.55]), (sdx, "s", [.55]), (sx, "m", [.22, .58]), (dx, "m", [.22, .58]), (mezzo, "c", [.3, .64])], 138)
adulta = finisci(s, (875, 771))

# ---------- rigogliosa ----------
sx, mezzo, dx = [(1555, 650), (1470, 565), (1398, 500), (1360, 372)], [(1566, 640), (1558, 450), (1550, 250)], [(1580, 645), (1662, 545), (1700, 455), (1714, 350)]
ssx, sdx = [(1556, 480), (1480, 390), (1455, 300)], [(1558, 470), (1625, 385), (1650, 300)]
bsx, bdx = [(1470, 565), (1390, 545), (1335, 510)], [(1662, 545), (1735, 535), (1785, 500)]
s = stadio("rigogliosa", [(1562, 560), (1565, 771)], [(1508, 750), (1524, 695), (1518, 640), (1505, 590), (1625, 585), (1604, 645), (1606, 695), (1626, 752), (1614, 771), (1565, 774), (1516, 771)],
           [(sx, 70, 24), (mezzo, 62, 26), (dx, 66, 24), (ssx, 34, 16), (sdx, 34, 16), (bsx, 30, 16), (bdx, 30, 16)])
chioma(s, [(ssx, "s", [.4, .74]), (sdx, "s", [.4, .74]), (bsx, "s", [.5]), (bdx, "s", [.5]), (sx, "m", [.18, .46, .74]), (dx, "m", [.18, .46, .74]), (mezzo, "c", [.2, .48, .74])], 150)
fiori(s, [(1360, 374), (1328, 285), (1312, 245)], [(1308, 198), (1275, 232), (1348, 226)])
fiori(s, [(1550, 252), (1553, 170), (1545, 125)], [(1522, 58), (1498, 102), (1590, 98)], 37)
fiori(s, [(1714, 352), (1728, 262), (1730, 235)], [(1722, 174), (1701, 207), (1764, 198)])
fiori(s, [(1560, 470), (1556, 440), (1558, 425)], [(1546, 392), (1572, 418)], 36)
rigogliosa = finisci(s, (1565, 771))

scrivi("GIA", "strumenti/piante/giada.py", piantina=piantina, adulta=adulta, rigogliosa=rigogliosa)
