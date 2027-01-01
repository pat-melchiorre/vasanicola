"""Pinguicola nei suoi tre stadi (piantina, adulta, rigogliosa).
   python3 strumenti/piante/pinguicola.py <immagine di Pat>      scrive i dati in js/flora.js, tra i segni PIN
È una rosetta: ogni foglia va intera dal centro alla punta, quindi il pezzo che sta sotto alle altre c'è già.
Foglie e petali si scrivono con pochi numeri (dove arriva la punta e quanto sono larghi), letti sui ritagli ingranditi;
la forma la fa un profilo solo, e da quello escono bordo chiaro, interno, ombra e spessore."""
import sys; sys.path.insert(0, 'strumenti')
import numpy as np
from stadi import Stadio, foglia, fiore, costruisci, scrivi

SRC = sys.argv[1]
K = .145
# colori presi dall'immagine; foglie e petali hanno tre toni a testa, così i pezzi vicini si distinguono
TONI = dict(luce=("#EAEC7E", "#CDD95A", "#ABBE56"), media=("#DFE573", "#BFCE55", "#A0B44F"), ombra=("#CFDB68", "#A9BD53", "#91A849"),
            sotto=("#B6C85C", "#ABBE56", "#9BB04C"))   # le foglie in fondo, senza bordo chiaro
SPESSORE, STELO, SEPALO, SEPALO2 = "#A9BC50", "#8EA744", "#A6BC50", "#93AB48"
PETALI = ("#D986BD", "#CE77B1", "#E093C6"); GOLA, LUCIDO = "#FBEFE6", "#E3A6D0"

FOGLIA = [(0, .16), (.16, .32), (.34, .58), (.52, .84), (.7, 1), (.84, .93), (.94, .66), (.985, .36), (1, 0)]   # (quanto lontano dal centro, mezza larghezza)
PETALO = [(0, .22), (.25, .55), (.5, .85), (.7, 1), (.85, .9), (.95, .62), (1, 0)]

def sagoma(da, a, mezza, profilo, inizio=0, fine=1, lato=0):
    """il contorno (punti "~x,y", tutti morbidi) di una foglia o un petalo dal punto da alla punta a.
    inizio e fine: quale tratto dell'asse occupa; lato: di quanto è spostato di fianco, in mezze larghezze"""
    da, a = np.array(da, float), np.array(a, float); v = a - da; L = np.hypot(*v); u = v / L; n = np.array([-u[1], u[0]])
    P = lambda t, w: da + u * L * (inizio + t * (fine - inizio)) + n * mezza * (w + lato)
    giro = [P(t, w) for t, w in profilo] + [P(t, -w) for t, w in profilo[-2::-1]]
    return " ".join("~%.1f,%.1f" % tuple(p) for p in giro)

def segni_foglia(s, f, vista, piena, nascosta):
    R = s.R; chiaro, dentro, ombra = TONI[f["tono"]]
    def colora(testo, colore):
        R.forma("f", "", testo); R.forme[-1][1] = colore; R.fissi.add(id(R.forme[-1][2]))
    R.forme[-1][1] = SPESSORE; R.fissi.add(id(R.forme[-1][2]))   # il primo disegno è il fianco della foglia, che spunta sotto
    colora(f["sopra"], chiaro)
    colora(sagoma(f["da"], f["punta"], f["mezza"] * .7, FOGLIA, .1, .93), dentro)
    if f["macchia"]: colora(sagoma(f["da"], f["punta"], f["mezza"] * .4, FOGLIA, .06, .56, f["macchia"]), ombra)

def testa(s, f):
    R = s.R
    def colora(testo, colore):
        R.forma("p", "", testo); R.forme[-1][1] = colore; R.fissi.add(id(R.forme[-1][2]))
    for testo, colore in f["petali"]: colora(testo, colore)
    for testo, colore in f["sopra"]: colora(testo, colore)

class Ritaglio:
    """le misure lette su un ritaglio ingrandito tre volte -> punti dell'immagine"""
    def __init__(r, ox, oy, centro): r.o = np.array([ox, oy], float); r.centro = r.p(centro)
    def p(r, q): return r.o + np.array(q, float) / 3
    def linea(r, q): return " ".join("%.1f,%.1f" % tuple(r.p(t)) for t in q)

def nuovo(nome, r): s = Stadio(SRC, nome); s.r = r; s.gocce = []; return s

def lama(s, punta, mezza, tono="luce", macchia=0, gocce=(), dietro=False):
    """una foglia: punta e mezza larghezza; macchia: da che lato sta l'ombra vicino al centro (0: nessuna); gocce: (x, y, raggio)"""
    r = s.r; da, a, m = r.centro, r.p(punta), mezza / 3; giu = np.array([0, m * .14])
    foglia(s, sagoma(da, a + giu, m, FOGLIA), "%.1f,%.1f %.1f,%.1f" % (*da, *(da + (a - da) * .75)), dietro,
           sopra=sagoma(da, a, m, FOGLIA), da=da, punta=a, mezza=m, tono=tono, macchia=macchia)
    s.gocce.append("".join('<ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="#EDF1B4"/><ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="#FDFEF0"/>'
        % (*r.p((x, y)), R / 3, R * .78 / 3, *r.p((x - R * .42, y - R * .34)), R * .2 / 3, R * .16 / 3) for x, y, R in gocce))

GOLA_FORMA = [(-2, -62), (44, -52), (52, -18), (84, 14), (66, 44), (-2, 54), (-68, 42), (-78, 16), (-46, -14), (-44, -50)]

def corolla(s, cuore, punte, stelo, giro=0, primo=0):
    """un fiore aperto: la gola (cuore), la punta e la mezza larghezza dei cinque petali, i punti dello stelo"""
    r = s.r; c = r.p(cuore); a = np.radians(giro); M = np.array([[np.cos(a), -np.sin(a)], [np.sin(a), np.cos(a)]])
    petali = [(sagoma(c, r.p((x, y)), m / 3, PETALO), PETALI[(i + primo) % 3]) for i, (x, y, m) in enumerate(punte)]
    gola = " ".join("~%.1f,%.1f" % tuple(c + M @ np.array(q) / 3) for q in GOLA_FORMA)
    fiore(s, r.linea(stelo), petali, sopra=[(gola, GOLA)])

def boccio(s, centro, stelo, k=1, giro=0):
    r = s.r; c = r.p(centro); a = np.radians(giro); M = np.array([[np.cos(a), -np.sin(a)], [np.sin(a), np.cos(a)]])
    q = lambda x, y: c + M @ np.array([x, y]) * k / 3
    petali = [(sagoma(q(0, 75), q(2, -112), 72 * k / 3, PETALO), PETALI[0])]
    sopra = [(sagoma(q(24, -96), q(52, -28), 12 * k / 3, PETALO), LUCIDO), (sagoma(q(0, 128), q(-82, -22), 38 * k / 3, PETALO), SEPALO),
             (sagoma(q(0, 128), q(80, -28), 40 * k / 3, PETALO), SEPALO2)]
    fiore(s, r.linea(stelo), petali, sopra=sopra, boccio=True)

def finisci(s):
    dati = costruisci(s, (s.r.centro[0], s.r.centro[1] + 62), K, segni_foglia, testa, (4, SPESSORE), (9, STELO), davanti=1,
                      rosetta=[round(float(v), 1) for v in s.r.centro])
    for f, g in zip(dati["foglie"], s.gocce):
        f["g"] = ""
        if g: f["gocce"] = g
    return dati

# ---------- piantina ----------
s = nuovo("piantina", Ritaglio(60, 410, (645, 785)))
lama(s, (338, 1062), 92, "sotto", dietro=True)
lama(s, (962, 1028), 88, "sotto", dietro=True)
lama(s, (36, 818), 122, "media", -.5, [(207, 780, 37)], True)
lama(s, (1254, 808), 122, "media", .5, [(1105, 786, 37)], True)
lama(s, (250, 486), 108, "luce", -.35, [(392, 541, 31)], True)
lama(s, (1000, 490), 108, "luce", .35, [(836, 536, 31)], True)
lama(s, (645, 1072), 150, "luce", 0, [(635, 920, 41)])
boccio(s, (643, 150), [(645, 785), (643, 500), (645, 280)])
piantina = finisci(s)

# ---------- adulta ----------
s = nuovo("adulta", Ritaglio(590, 200, (703, 1395)))
lama(s, (718, 1698), 165, "sotto", dietro=True)
lama(s, (382, 985), 140, "media", -.35, dietro=True)
lama(s, (1074, 1000), 118, "luce", .35, [(937, 1062, 31)], True)
lama(s, (40, 1240), 118, "media", -.5, [(176, 1207, 28)], True)
lama(s, (1374, 1276), 118, "media", .5, [(1170, 1255, 36)], True)
lama(s, (186, 1648), 142, "luce", 0, [(363, 1525, 48)])
lama(s, (1236, 1628), 136, "luce", 0, [(1056, 1511, 47)])
corolla(s, (622, 260), [(606, 52, 78), (828, 168, 82), (780, 400, 86), (505, 405, 88), (400, 202, 82)], [(700, 1395), (648, 1000), (628, 600), (628, 300)])
corolla(s, (285, 598), [(205, 422, 78), (425, 440, 78), (475, 660, 82), (248, 786, 82), (66, 626, 76)], [(696, 1395), (560, 1040), (470, 830), (340, 650)], -18, 1)
corolla(s, (1072, 578), [(1092, 396, 76), (1272, 548, 78), (1205, 748, 80), (925, 712, 80), (900, 476, 80)], [(712, 1395), (870, 1000), (960, 790), (1050, 610)], 20, 2)
boccio(s, (776, 756), [(706, 1395), (706, 1090), (728, 920), (752, 840)], .82, 18)
adulta = finisci(s)

# ---------- rigogliosa ----------
s = nuovo("rigogliosa", Ritaglio(1180, 110, (800, 1585)))
lama(s, (1085, 1985), 140, "ombra", dietro=True)
lama(s, (700, 1078), 112, "media", dietro=True)
lama(s, (975, 1130), 108, "ombra", .35, dietro=True)
lama(s, (178, 1290), 118, "media", -.4, dietro=True)
lama(s, (1326, 1252), 88, "luce", .3, dietro=True)
lama(s, (366, 1068), 134, "luce", -.35, dietro=True)
lama(s, (214, 1862), 136, "ombra", 0, [(360, 1758, 50)], True)
lama(s, (55, 1612), 128, "luce", -.5, [(214, 1545, 36)], True)
lama(s, (1555, 1505), 134, "media", .5, [(1368, 1487, 40)], True)
lama(s, (1428, 1862), 138, "luce", .4, [(1260, 1762, 35)])
lama(s, (662, 2022), 190, "luce", 0, [(655, 1863, 41)])
alto = [(800, 1585), (778, 1100), (772, 700), (772, 405)]
corolla(s, (760, 262), [(742, 58, 80), (956, 148, 82), (920, 372, 82), (668, 408, 82), (545, 204, 80)], alto)
corolla(s, (405, 546), [(358, 402, 76), (550, 418, 74), (578, 592, 74), (340, 710, 78), (202, 572, 74)], [(795, 1585), (640, 1130), (540, 850), (440, 620)], -14, 1)
corolla(s, (200, 908), [(192, 716, 76), (372, 812, 74), (268, 1066, 78), (22, 1030, 78), (16, 838, 76)], [(790, 1585), (520, 1130), (330, 975), (235, 915)], -24, 2)
corolla(s, (1262, 516), [(1216, 320, 78), (1402, 418, 74), (1446, 590, 74), (1232, 690, 80), (1064, 482, 78)], [(806, 1585), (965, 1140), (1090, 850), (1220, 600)], 22, 1)
corolla(s, (1420, 940), [(1430, 764, 76), (1606, 884, 74), (1574, 1086, 76), (1330, 1076, 80), (1240, 858, 76)], [(810, 1585), (1100, 1270), (1260, 1110), (1390, 970)], 18, 2)
boccio(s, (925, 662), [(815, 1585), (822, 1140), (850, 930), (896, 752)], .95, 20)
boccio(s, (1128, 1062), [(806, 1585), (940, 1330), (1020, 1200), (1092, 1118)], .78, 28)
rigogliosa = finisci(s)

scrivi("PIN", "strumenti/piante/pinguicola.py", piantina=piantina, adulta=adulta, rigogliosa=rigogliosa)
