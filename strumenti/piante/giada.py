"""Giada nei suoi tre stadi (piantina, adulta, rigogliosa).
   python3 strumenti/piante/giada.py <immagine di Pat>      scrive i dati in js/flora.js, tra i segni GIA
Ogni foglia va dall'attacco sul ramo alla punta, quindi è intera anche dove è coperta. Tronco e rami restano fermi.
Negli ultimi due stadi ci sono più foglie che nell'immagine (richiesta di Pat: il fusto quasi non si vede)."""
import sys; sys.path.insert(0, 'strumenti')
import numpy as np
from stadi import Stadio, foglia, fiore, costruisci, scrivi, sagoma

SRC = sys.argv[1]
K = .108
VERDI = dict(c=("#9FBB45", "#83A23F"), m=("#86A93F", "#6F9140"), s=("#72923F", "#647F3B"))   # (foglia, metà in ombra)
LUCE, ROSSO, LEGNO, STELO = "#ACC751", "#C4764A", "#998B47", "#9DBA50"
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
    """(attacco, punta, mezza larghezza, tono[, segni]) dalla più nascosta; segni: "r" orlo rosso, "l" riflesso"""
    for attacco, punta, mezza, tono, *segni in elenco:
        a, b = np.array(attacco, float), np.array(punta, float); v = b - a; n = np.array([-v[1], v[0]]) / np.linalg.norm(v)
        lato = 1 if n[1] > 0 else -1   # la metà in ombra è quella che guarda in basso
        P = lambda t, w: a + v * t + n * mezza * w
        segno = segni[0] if segni else ""
        extra = [(testo([P(t, w * lato * .98) for t, w in OVALE[:-1]] + [P(.93, lato * .1), P(.7, lato * .16), P(.45, lato * .2), P(.2, lato * .14), P(.04, 0)]), VERDI[tono][1])]
        if "r" in segno:   # un filo rosso intorno alla punta
            fuori = [P(t, w) for t, w in [(.72, .95), (.88, .74), (.975, .4), (1, 0), (.975, -.4), (.88, -.74), (.72, -.95)]]
            dentro = [P(t, w) for t, w in [(.72, -.9), (.84, -.66), (.915, -.34), (.93, 0), (.915, .34), (.84, .66), (.72, .9)]]
            extra.append((testo(fuori + dentro), ROSSO))
        if "l" in segno:
            c = (.6, -lato * .45)
            extra.append((testo([P(c[0] + .17 * np.cos(q), c[1] + .22 * np.sin(q)) for q in np.linspace(0, 2 * np.pi, 9)[:-1]]), LUCE))
        # il picciolo parte dal punto di legno più vicino: nessuna foglia sospesa, nessun moncone che sporge
        w = legno_vicino(s.assi, a)
        via = [w, a, a + v * .25] if np.linalg.norm(a - w) > 6 else [a, a + v * .12, a + v * .25]
        foglia(s, sagoma(a, b, mezza, OVALE), " ".join("%.1f,%.1f" % tuple(q) for q in via), True, tono=tono, segni=extra)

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

# ---------- piantina ----------
s = stadio("piantina", [(268, 500), (270, 770)], [(259, 506), (268, 492), (278, 506), (286, 590), (292, 690), (305, 750), (298, 771), (270, 774), (242, 771), (236, 750), (248, 695), (254, 590)], [])
foglie(s, [((262, 672), (95, 650), 47, "s"), ((280, 672), (457, 640), 50, "c", "l"), ((262, 560), (103, 518), 47, "c", "l"), ((276, 570), (422, 515), 47, "s"),
           ((268, 496), (163, 388), 42, "m", "r"), ((268, 496), (374, 383), 44, "m", "rl")])
piantina = finisci(s, (270, 771))

# ---------- adulta ----------
s = stadio("adulta", [(882, 590), (875, 771)], [(828, 750), (844, 695), (840, 640), (856, 600), (905, 600), (918, 645), (912, 695), (925, 752), (914, 771), (875, 774), (836, 771)],
           [([(872, 650), (800, 570), (720, 525), (650, 478)], 58, 26), ([(868, 640), (815, 540), (806, 440), (830, 340), (824, 295)], 56, 26),
            ([(880, 645), (962, 570), (1018, 505), (1055, 445)], 52, 24)])
foglie(s, [
    # dietro: le foglie aggiunte per riempire la chioma
    ((810, 420), (712, 335), 46, "s"), ((815, 425), (935, 345), 46, "s"), ((765, 535), (700, 640), 48, "s"), ((955, 565), (940, 665), 44, "s"), ((800, 380), (760, 285), 40, "s"),
    # quelle dell'immagine
    ((825, 500), (950, 498), 56, "s"), ((645, 475), (505, 462), 45, "s"), ((655, 515), (578, 590), 52, "s"), ((668, 470), (662, 362), 46, "s"), ((660, 490), (790, 422), 44, "m"),
    ((840, 668), (700, 648), 50, "m", "l"), ((950, 612), (1072, 668), 44, "m"), ((1030, 495), (1158, 552), 48, "s"),
    ((812, 500), (695, 415), 46, "m"), ((815, 505), (940, 430), 44, "m"), ((790, 560), (668, 555), 44, "m"),
    ((860, 610), (752, 575), 48, "m"), ((880, 605), (995, 560), 46, "m"), ((855, 600), (770, 665), 42, "s"),
    ((645, 462), (546, 352), 40, "m", "r"), ((680, 470), (580, 530), 35, "c"),
    ((825, 318), (670, 262), 48, "m", "r"), ((838, 300), (958, 236), 42, "m", "r"), ((832, 340), (985, 322), 40, "c"), ((835, 335), (788, 207), 42, "c", "rl"),
    ((1035, 470), (905, 405), 50, "m"), ((1040, 455), (1090, 335), 43, "c", "rl"), ((1030, 482), (1163, 408), 40, "c", "r"),
    # davanti: coprono il tronco
    ((815, 465), (895, 385), 44, "c", "l"), ((835, 560), (745, 480), 46, "c"), ((868, 575), (975, 495), 48, "c", "l"), ((845, 540), (872, 425), 44, "m"),
    ((855, 625), (780, 535), 44, "m"), ((880, 640), (978, 598), 44, "c")])
adulta = finisci(s, (875, 771))

# ---------- rigogliosa ----------
s = stadio("rigogliosa", [(1562, 560), (1565, 771)], [(1508, 750), (1524, 695), (1518, 640), (1505, 590), (1625, 585), (1604, 645), (1606, 695), (1626, 752), (1614, 771), (1565, 774), (1516, 771)],
           [([(1555, 650), (1470, 565), (1398, 500), (1362, 360)], 70, 24), ([(1566, 640), (1558, 450), (1550, 245)], 62, 26), ([(1580, 645), (1662, 545), (1700, 455), (1714, 345)], 66, 24)])
foglie(s, [
    ((1455, 345), (1420, 228), 50, "s"), ((1480, 450), (1355, 400), 52, "s"), ((1610, 355), (1560, 262), 48, "s"), ((1595, 400), (1665, 268), 55, "s"), ((1500, 400), (1500, 285), 55, "s"),
    ((1660, 500), (1600, 380), 52, "s"), ((1480, 540), (1370, 595), 50, "s"),
    ((1355, 360), (1232, 305), 42, "m"), ((1370, 440), (1218, 445), 56, "s"), ((1440, 600), (1372, 668), 48, "s"), ((1720, 350), (1882, 352), 44, "s"), ((1725, 465), (1886, 468), 46, "s"),
    ((1678, 540), (1822, 570), 48, "s"), ((1385, 500), (1250, 605), 50, "m", "l"), ((1645, 580), (1750, 668), 46, "m", "l"),
    ((1350, 340), (1425, 222), 38, "c"), ((1392, 420), (1262, 390), 38, "c", "l"), ((1710, 345), (1640, 232), 38, "c", "r"), ((1715, 338), (1836, 265), 37, "c", "rl"),
    ((1550, 250), (1418, 150), 48, "m", "r"), ((1552, 250), (1662, 160), 46, "m", "rl"),
    ((1410, 372), (1518, 285), 43, "c", "l"), ((1550, 392), (1440, 325), 46, "m"), ((1700, 400), (1575, 335), 46, "m"), ((1620, 450), (1690, 360), 46, "m"),
    ((1545, 500), (1405, 452), 56, "m"), ((1520, 600), (1418, 585), 46, "m"), ((1650, 575), (1742, 520), 44, "m"),
    ((1700, 455), (1828, 422), 52, "c", "l"), ((1480, 520), (1385, 505), 42, "c"),
    # davanti: coprono il tronco
    ((1545, 575), (1440, 500), 52, "c", "l"), ((1590, 585), (1690, 500), 52, "m"), ((1575, 545), (1585, 415), 54, "m"), ((1550, 470), (1480, 380), 46, "c"),
    ((1625, 485), (1700, 425), 40, "c"), ((1560, 640), (1478, 572), 44, "m"), ((1575, 640), (1662, 580), 44, "c"), ((1565, 600), (1565, 500), 46, "c", "l")])
fiori(s, [(1350, 345), (1328, 285), (1312, 245)], [(1308, 198), (1275, 232), (1348, 226)])
fiori(s, [(1550, 240), (1553, 170), (1545, 125)], [(1522, 58), (1498, 102), (1590, 98)], 37)
fiori(s, [(1718, 325), (1728, 262), (1730, 235)], [(1722, 174), (1701, 207), (1764, 198)])
fiori(s, [(1560, 470), (1556, 440), (1558, 425)], [(1546, 392), (1572, 418)], 36)
rigogliosa = finisci(s, (1565, 771))

scrivi("GIA", "strumenti/piante/giada.py", piantina=piantina, adulta=adulta, rigogliosa=rigogliosa)
