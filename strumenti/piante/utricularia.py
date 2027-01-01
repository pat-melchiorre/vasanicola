"""Utricularia nei suoi tre stadi (piantina, adulta, rigogliosa).
   python3 strumenti/piante/utricularia.py <immagine di Pat>      scrive i dati in js/flora.js, tra i segni UTR
Come la pinguicola è una rosetta: ogni foglia va intera dal centro alla punta. Del fiore si scrivono il punto in cima
al giallo, le punte delle due orecchie e quanto è grande e girato; il petalo dietro e il labbro restano interi."""
import sys; sys.path.insert(0, 'strumenti')
import numpy as np
from stadi import Stadio, Ritaglio, sagoma, foglia, fiore, costruisci, scrivi, FOGLIA, PETALO

SRC = sys.argv[1]
K = .108
# colori presi dall'immagine: (foglia, spessore sotto)
TONI = dict(chiara=("#BED96D", "#A6C25A"), media=("#ABC85A", "#93B04C"), ombra=("#96B450", "#829F45"), scura=("#84A450", "#729045"))
STELO = "#8BA855"
ORECCHIE = [("#D5B4E4", "#DCBFE9"), ("#CEABE0", "#D7B8E6"), ("#DBBCE8", "#D2B0E2")]   # le due orecchie di un fiore non sono mai uguali
LABBRA = [("#ECDAEF", "#E2CBE8"), ("#E8D4EE", "#DDC4E6"), ("#F0E0F2", "#E6D1EB")]     # (labbro, piega in basso)
GIALLI = [("#FDDF6A", "#F4C94A"), ("#FCE27C", "#F2CD55"), ("#FBD85C", "#EFC040")]     # (pistilli, la loro ombra)
RETRO, BOCCIOLO, LUCE, CALICE = "#BD98C2", "#C595C9", "#D6AEDA", "#86A452"

# forme del fiore in pixel dell'immagine, col punto zero in cima al giallo
LABBRO = [(-18, 4), (3, -1), (30, 2), (57, 15), (73, 35), (68, 53), (41, 67), (30, 73), (-3, 79), (-33, 75), (-53, 58), (-55, 43), (-47, 27), (-33, 13)]
PIEGA = [(68, 53), (41, 67), (30, 73), (-3, 79), (-33, 75), (-53, 58), (-28, 62), (2, 65), (26, 59), (42, 53), (60, 44)]
GIALLO = [(-16, 2), (-5, -1), (8, -1), (18, 7), (26, 18), (23, 25), (14, 24), (13, 32), (6, 33), (-2, 28), (-8, 33), (-15, 30), (-18, 20)]
OMBRA_GIALLO = [(26, 18), (23, 25), (14, 24), (13, 32), (6, 33), (-2, 28), (-8, 33), (-15, 30), (-18, 20), (-9, 24), (-1, 20), (7, 24), (16, 17)]
ORECCHIO = [(0, .3), (.2, .62), (.42, .94), (.62, 1), (.8, .88), (.93, .6), (1, 0)]   # lungo, più largo poco oltre la metà
CALICE_FORMA = [(-26, -5), (-13, 11), (1, 15), (15, 9), (26, -8), (25, 19), (12, 37), (0, 44), (-15, 39), (-26, 20)]

def colora(R, cosa, testo, colore):
    R.forma(cosa, "", testo); R.forme[-1][1] = colore; R.fissi.add(id(R.forme[-1][2]))

def punti(forma, dove, giro, k):
    """i punti "~x,y" di una forma spostata nel punto dove, girata (gradi, in senso orario) e ingrandita k volte"""
    a = np.radians(giro); M = np.array([[np.cos(a), -np.sin(a)], [np.sin(a), np.cos(a)]])
    return " ".join("~%.1f,%.1f" % tuple(dove + M @ np.array(q, float) * k) for q in forma)

def segni_foglia(s, f, vista, piena, nascosta):
    R = s.R; sopra, sotto = TONI[f["tono"]]
    R.forme[-1][1] = sotto; R.fissi.add(id(R.forme[-1][2]))   # il fianco della foglia, che spunta appena sotto
    colora(R, "f", f["sopra"], sopra)

def testa(s, f):
    for testo, colore in f["petali"] + f["sopra"]: colora(s.R, "p", testo, colore)

def nuovo(nome, r): s = Stadio(SRC, nome); s.r = r; return s

def lama(s, punta, mezza, tono="media", piega=0, dietro=False):
    r = s.r; da, a, m = r.centro, r.p(punta), mezza / r.k
    foglia(s, sagoma(da, a + np.array([0, m * .09]), m, FOGLIA, piega=piega), "%.1f,%.1f %.1f,%.1f" % (*da, *(da + (a - da) * .75)), dietro,
           sopra=sagoma(da, a, m, FOGLIA, piega=piega), tono=tono)

def coniglio(s, cima, orecchie, stelo, giro=0, k=1.0, retro=0, tono=0):
    """un fiore aperto. orecchie: (x, y, mezza larghezza) delle due punte; retro: da che lato spunta il petalo dietro"""
    r = s.r; c = r.p(cima); petali = []
    if retro: petali.append((punti([(-26, 14), (-16, -10), (8, -16), (28, -4), (36, 16), (10, 22)], c + np.array([retro * 24 * k, 12 * k]), retro * 24 + giro, k), RETRO))
    for i, (x, y, m) in enumerate(orecchie):
        base = c + np.array([-4 if i == 0 else 4, 7]) * k
        petali.append((sagoma(base, r.p((x, y)), m / r.k, ORECCHIO), ORECCHIE[tono][i]))
    sopra = [(punti(LABBRO, c, giro, k), LABBRA[tono][0]), (punti(PIEGA, c, giro, k), LABBRA[tono][1]),
             (punti(GIALLO, c, giro, k), GIALLI[tono][0]), (punti(OMBRA_GIALLO, c, giro, k), GIALLI[tono][1])]
    fiore(s, r.linea(stelo), petali, sopra=sopra)

def boccio(s, centro, stelo, giro, k=1.0):
    c = s.r.p(centro); a = np.radians(giro); M = np.array([[np.cos(a), -np.sin(a)], [np.sin(a), np.cos(a)]])
    q = lambda x, y: c + M @ np.array([x, y], float) * k
    petali = [(sagoma(q(0, 28), q(0, -43), 24 * k, [(0, .5), (.2, .85), (.5, 1), (.75, .9), (.92, .6), (1, 0)]), BOCCIOLO)]
    sopra = [(sagoma(q(13, -4), q(8, -36), 5 * k, PETALO), LUCE), (punti(CALICE_FORMA, c, giro, k), CALICE)]
    fiore(s, s.r.linea(stelo), petali, sopra=sopra, boccio=True)

def finisci(s):
    dati = costruisci(s, (s.r.centro[0], s.r.centro[1] + 52), K, segni_foglia, testa, (4, STELO), (13, STELO), davanti=1,
                      rosetta=[round(float(v), 1) for v in s.r.centro])
    for f in dati["foglie"]: f["g"] = ""
    return dati

# ---------- piantina ----------
s = nuovo("piantina", Ritaglio(40, 370, (636, 1188)))
lama(s, (940, 990), 92, "scura", -.15, True)
lama(s, (48, 1225), 120, "ombra", .12, True)
lama(s, (176, 945), 100, "media", -.2, True)
lama(s, (862, 1290), 78, "scura", .1, True)
lama(s, (1140, 1220), 112, "media", -.12)
lama(s, (385, 1392), 132, "chiara", .1)
coniglio(s, (592, 300), [(385, 108, 60), (645, 64, 56)], [(636, 1188), (600, 1120), (602, 1010), (642, 850), (662, 700), (640, 560), (610, 460)])
boccio(s, (994, 562), [(636, 1188), (668, 1050), (745, 925), (835, 805), (895, 690), (935, 635)], 40)
piantina = finisci(s)

# ---------- adulta ----------
s = nuovo("adulta", Ritaglio(570, 170, (642, 1776)))
lama(s, (862, 1400), 112, "media", -.1, True)
lama(s, (500, 1470), 90, "scura", 0, True)
lama(s, (122, 1570), 118, "ombra", -.18, True)
lama(s, (1374, 1560), 140, "media", -.14, True)
lama(s, (76, 1860), 132, "media", .16, True)
lama(s, (1220, 1850), 128, "ombra", .14, True)
lama(s, (394, 1905), 94, "scura", -.1)
lama(s, (905, 1990), 152, "chiara", -.08)
coniglio(s, (640, 318), [(430, 108, 68), (702, 78, 62)], [(642, 1776), (600, 1620), (530, 1430), (476, 1210), (490, 1060), (560, 900), (628, 730), (640, 560), (640, 470)], 0, 1.03, 0, 0)
coniglio(s, (228, 690), [(30, 545, 62), (252, 452, 60)], [(636, 1770), (590, 1600), (520, 1400), (470, 1190), (420, 1040), (345, 915), (270, 830)], -17, 1.0, 0, 1)
coniglio(s, (1030, 668), [(1004, 455, 58), (1232, 520, 66)], [(705, 1765), (830, 1550), (928, 1340), (978, 1180), (962, 1000), (972, 880), (1000, 790)], 14, 1.0, 0, 2)
coniglio(s, (766, 1108), [(668, 902, 58), (902, 920, 58)], [(674, 1770), (680, 1600), (690, 1450), (720, 1350), (752, 1230)], 0, 1.0, 1, 0)
boccio(s, (252, 1172), [(650, 1776), (560, 1650), (470, 1500), (390, 1320), (318, 1245)], -48)
boccio(s, (1190, 1070), [(698, 1772), (880, 1550), (1020, 1390), (1100, 1210), (1142, 1132)], 34)
adulta = finisci(s)

# ---------- rigogliosa (misure lette sul ritaglio ingrandito 2,85 volte) ----------
s = nuovo("rigogliosa", Ritaglio(1150, 70, (764, 1928), 2.848))
lama(s, (438, 1392), 128, "media", -.2, True)
lama(s, (1068, 1430), 110, "ombra", .15, True)
lama(s, (385, 1672), 62, "chiara", 0, True)
lama(s, (492, 1690), 100, "scura", -.1, True)
lama(s, (1505, 1840), 118, "media", -.14, True)
lama(s, (62, 1905), 138, "media", .16, True)
lama(s, (1435, 2035), 128, "ombra", .12, True)
lama(s, (256, 2090), 126, "ombra", .14, True)
lama(s, (975, 2140), 108, "scura", .1)
lama(s, (1205, 1728), 132, "chiara", -.2)
lama(s, (1172, 2140), 128, "chiara", -.14)
lama(s, (540, 2195), 145, "chiara", .1)
base = (764, 1928)
coniglio(s, (866, 272), [(682, 82, 72), (950, 58, 66)], [base, (760, 1750), (790, 1520), (850, 1310), (940, 1080), (990, 870), (975, 740), (892, 620), (860, 500), (865, 420)], 4, 1.1, -1, 0)
coniglio(s, (262, 630), [(96, 434, 70), (342, 402, 62)], [(742, 1920), (720, 1700), (660, 1420), (560, 1210), (430, 1060), (362, 900), (325, 780)], -15, 1.07, 1, 1)
coniglio(s, (690, 858), [(600, 652, 62), (826, 652, 66)], [(752, 1925), (752, 1600), (736, 1350), (700, 1170), (695, 1000)], 0, 1.0, 0, 2)
coniglio(s, (1305, 658), [(1262, 448, 56), (1500, 496, 68)], [(780, 1930), (830, 1800), (900, 1650), (990, 1420), (1080, 1260), (1215, 1080), (1262, 900), (1290, 780)], 15, 1.05, 0, 0)
coniglio(s, (250, 1196), [(108, 1068, 58), (272, 998, 52)], [(740, 1925), (600, 1850), (482, 1700), (400, 1520), (330, 1390), (290, 1300)], -20, .93, 0, 2)
coniglio(s, (1085, 1188), [(1086, 986, 54), (1232, 1046, 56)], [(766, 1925), (790, 1700), (842, 1540), (920, 1390), (1000, 1300), (1060, 1265)], 19, .93, -1, 1)
coniglio(s, (1447, 1158), [(1378, 992, 52), (1570, 1022, 62)], [(792, 1935), (950, 1900), (1080, 1700), (1180, 1540), (1320, 1390), (1400, 1270)], 15, .88, -1, 0)
boccio(s, (140, 1568), [(722, 1925), (520, 1850), (405, 1750), (325, 1645), (240, 1595)], -68, 1.05)
boccio(s, (1432, 1465), [(800, 1940), (1110, 1870), (1228, 1742), (1295, 1600), (1370, 1520)], 50, 1.05)
rigogliosa = finisci(s)

scrivi("UTR", "strumenti/piante/utricularia.py", piantina=piantina, adulta=adulta, rigogliosa=rigogliosa)
