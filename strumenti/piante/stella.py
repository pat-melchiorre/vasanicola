"""Stella di Natale nei suoi tre stadi (piantina, adulta, rigogliosa).
   python3 strumenti/piante/stella.py <immagine di Pat>      scrive i dati in js/flora.js, tra i segni STE
Le misure sono lette sui ritagli ingranditi. Ogni brattea va dal centro della stella alla punta e ogni foglia
è scritta intera, così le parti coperte ci sono già."""
import sys; sys.path.insert(0, 'strumenti')
import numpy as np
from stadi import Stadio, Ritaglio, foglia, fiore, costruisci, scrivi, sagoma

SRC = sys.argv[1]
K = .108
VERDI = dict(media=("#5E9035", "#457833"), chiara=("#8DAA37", "#5C8E35"), scura=("#4B7D35", "#407132"),
             sotto=("#457833", "#8DAA37"), lampo=("#5E9035", "#8DAA37"))   # (foglia, metà di un altro verde)
ROSSI = dict(chiaro=("#FA503A", "#E23A2B", "#D23024"), medio=("#EC3F2F", "#D22C23", "#BC251F"),
             scuro=("#CE2B23", "#B8231F", "#A81E1C"), verde=("#5E9035", "#4B7D35", "#437432"))   # (brattea, metà in ombra, nervatura)
GIALLO, GIALLO2, FONDO = "#D5DD33", "#BFCB2C", "#8F3A22"
BRATTEA = [(0, .2), (.18, .58), (.36, .93), (.52, 1), (.68, .8), (.83, .43), (.93, .18), (.975, .07), (1, 0)]

def testo(P, morbidi=True):
    return " ".join(("~" if morbidi else "") + "%.1f,%.1f" % tuple(p) for p in P)

def striscia(P, larga, fine):
    P = np.array(P, float); D = np.gradient(P, axis=0); D /= np.linalg.norm(D, axis=1)[:, None]; N = np.stack([-D[:, 1], D[:, 0]], 1)
    w = np.linspace(larga, fine, len(P))[:, None] / 2
    return testo([*(P + N * w), P[-1] + D[-1] * fine / 2, *(P - N * w)[::-1], P[0] - D[0] * larga / 2])

def colora(R, cosa, forma, colore):
    R.forma(cosa, "", forma); R.forme[-1][1] = colore; R.fissi.add(id(R.forme[-1][2]))

def segni_foglia(s, f, vista, piena, nascosta):
    base, altra = VERDI[f["tono"]]
    s.R.forme[-1][1] = base; s.R.fissi.add(id(s.R.forme[-1][2]))
    colora(s.R, "f", f["meta"], altra)

def testa(s, f):
    for forma, colore in f["petali"]: colora(s.R, "p", forma, colore)

def nuovo(nome, ox, oy, k, piede):
    s = Stadio(SRC, nome); s.r = Ritaglio(ox, oy, piede, k); s.piede = piede; return s

def via(s, punti):
    return s.r.linea([s.piede] + punti)

def lama(s, tono, punta, sopra, sotto, mezzo, gambo, dietro=False, meta=None):
    """sopra: il bordo dall'attacco alla punta; sotto: il bordo dalla punta all'attacco; mezzo: la nervatura, dall'attacco alla punta"""
    P = s.r.p; T = np.array(punta, float)
    verso = lambda q, d=16: T + (np.array(q, float) - T) / np.linalg.norm(np.array(q, float) - T) * d
    a, b = verso(sopra[-1]), verso(sotto[0])   # la punta è un archetto, non uno spigolo
    arco = [(1 - t) ** 2 * a + 2 * t * (1 - t) * T + t * t * b for t in (0, .25, .5, .75, 1)]
    contorno = testo([P(q) for q in arco], False) + " " + testo([P(q) for q in sotto + sopra])
    meta = testo([P(q) for q in (meta or [verso(mezzo[-1], 30)] + sotto + mezzo)])
    foglia(s, contorno, via(s, gambo), dietro, tono=tono, meta=meta)

def brattea(s, centro, punta, largo, tono, piega=.12, ombra=1):
    r = s.r; c, p = r.p(centro), r.p(punta); mezza = largo / r.k; colore, scuro, vena = ROSSI[tono]
    v = p - c; n = np.array([-v[1], v[0]]) / np.linalg.norm(v)
    asse = lambda t: c + v * t + n * mezza * piega * np.sin(np.pi * t)
    out = [(sagoma(c, p, mezza, BRATTEA, piega=piega), colore)]
    if ombra:   # mezza brattea in ombra: il bordo da un lato e ritorno lungo la nervatura
        lato = [asse(t) + n * mezza * w * ombra * .97 for t, w in BRATTEA[:-1]]
        out.append((testo(lato + [asse(t) for t in (.93, .75, .55, .35, .15, 0)]), scuro))
    out.append((striscia([asse(t) for t in (.16, .34, .52, .72)], 11 / r.k, 2 / r.k), vena))
    return out

def ciazi(s, centro, raggio):
    """il gruppetto di fiorellini: sei intorno a uno, ognuno con la sua ombra"""
    r = s.r; c = np.array(centro, float)
    tondo = lambda q, d: testo([r.p(q + d * np.array([np.cos(a), np.sin(a)])) for a in np.linspace(0, 2 * np.pi, 9)[:-1]])
    posti = [c + raggio * 2.3 * np.array([np.cos(a), np.sin(a)]) for a in np.radians([-108, -50, 3, 55, 112, 165, 215])] + [c + [0, 2]]
    return [(tondo(c, raggio * 2.9), FONDO)] + [(tondo(q, raggio * .88), GIALLO if i % 3 else GIALLO2) for i, q in enumerate(posti)]

def stella(s, centro, stelo, brattee, raggio, calice=None):
    """un capolino: il calice verde, le brattee (punta, mezza larghezza, rosso[, ombra]) dalla più nascosta, i ciazi"""
    c = np.array(centro, float); petali = []
    if calice:
        q = np.array(calice, float); v = c - q; n = np.array([-v[1], v[0]]) / np.linalg.norm(v)
        petali.append((testo([s.r.p(p) for p in (q, q + v * .25 + n * 40, q + v * .6 + n * 64, q + v, q + v * .6 - n * 64, q + v * .25 - n * 40)]), "#55882F"))
    for i, (punta, largo, tono, *o) in enumerate(brattee):
        petali += brattea(s, centro, punta, largo, tono, piega=(.16, -.12, .08)[i % 3], ombra=o[0] if o else 0)
    fiore(s, via(s, stelo + [centro]), petali + ciazi(s, centro, raggio))

def finisci(s, verde):
    dati = costruisci(s, tuple(s.r.centro), K, segni_foglia, testa, (9, verde), (12, verde), davanti=1, primaFoglie=1)
    for f in dati["foglie"]: f["g"] = f.get("g", "")
    return dati

# ---------- piantina ----------
s = nuovo("piantina", 0, 500, 3.5, (566, 1436))
lama(s, "media", (46, 1096), [(528, 968), (470, 860), (390, 785), (298, 767), (200, 790), (112, 858), (76, 945)],
     [(120, 1068), (205, 1063), (300, 1065), (385, 1033), (447, 962), (478, 947), (512, 985)],
     [(525, 962), (470, 900), (385, 878), (275, 893), (180, 945), (105, 1040)], [(550, 1250), (545, 1060), (512, 965)])
lama(s, "lampo", (973, 1001), [(563, 915), (605, 822), (665, 748), (742, 729), (830, 750), (905, 815), (950, 900)],
     [(880, 977), (790, 973), (700, 945), (645, 893), (612, 885), (590, 915)],
     [(575, 900), (700, 840), (860, 870)], [(550, 1200), (550, 1000), (585, 910)],
     meta=[(722, 832), (790, 795), (870, 780), (935, 868), (962, 985), (880, 935), (800, 873)])
lama(s, "scura", (270, 1369), [(536, 1250), (495, 1150), (425, 1104), (345, 1112), (290, 1180), (270, 1285)],
     [(342, 1332), (420, 1293), (478, 1256), (510, 1262), (535, 1310)],
     [(528, 1245), (445, 1210), (375, 1240), (300, 1330)], [(552, 1360), (530, 1265)])
lama(s, "media", (948, 1364), [(570, 1195), (620, 1125), (702, 1074), (790, 1073), (858, 1115), (910, 1215)],
     [(862, 1332), (765, 1315), (690, 1270), (640, 1200), (608, 1190), (585, 1222)],
     [(585, 1180), (665, 1150), (760, 1200), (850, 1275), (920, 1335)], [(564, 1310), (585, 1215)])
stella(s, (553, 364), [(550, 1200), (548, 900), (548, 665)],
       [((178, 347), 78, "verde", -1), ((708, 662), 78, "verde", 1), ((708, 150), 70, "scuro", 1), ((358, 82), 88, "chiaro"),
        ((942, 299), 70, "chiaro"), ((890, 553), 82, "medio", -1), ((292, 657), 90, "chiaro")], 25, calice=(549, 694))
piantina = finisci(s, "#5F8F37")

# ---------- adulta ----------
s = nuovo("adulta", 320, 320, 2.5, (636, 1470))
lama(s, "chiara", (119, 929), [(478, 728), (400, 665), (305, 640), (220, 678), (150, 770), (121, 862)],
     [(205, 892), (300, 886), (390, 852), (445, 772), (466, 755), (490, 775)],
     [(470, 728), (370, 723), (270, 775), (180, 865), (135, 915)], [(590, 1300), (535, 980), (480, 745)])
lama(s, "media", (175, 1260), [(525, 988), (450, 932), (375, 917), (280, 945), (210, 1030), (172, 1132)],
     [(262, 1212), (375, 1185), (468, 1122), (503, 1030), (515, 1005), (542, 1035)],
     [(505, 982), (420, 1000), (330, 1062), (250, 1160), (197, 1232)], [(590, 1260), (548, 1040), (510, 993)])
lama(s, "chiara", (291, 1427), [(598, 1345), (522, 1246), (445, 1224), (372, 1260), (316, 1340)],
     [(372, 1412), (450, 1412), (528, 1364), (562, 1337), (598, 1355)],
     [(590, 1325), (500, 1288), (420, 1310), (355, 1372), (310, 1415)], [(608, 1375), (580, 1330)])
lama(s, "chiara", (1029, 1098), [(645, 955), (702, 890), (792, 857), (882, 868), (952, 930), (1000, 1012)],
     [(920, 1078), (802, 1089), (722, 1060), (672, 978), (650, 975), (628, 1010)],
     [(658, 945), (760, 937), (870, 975), (952, 1033), (1008, 1082)], [(605, 1200), (622, 1010), (652, 962)])
lama(s, "media", (930, 1437), [(648, 1232), (692, 1150), (778, 1124), (862, 1158), (915, 1250), (941, 1360)],
     [(872, 1394), (782, 1352), (712, 1282), (682, 1230), (662, 1232), (645, 1285)],
     [(662, 1202), (722, 1187), (800, 1232), (875, 1322), (920, 1414)], [(633, 1340), (652, 1235)])
stella(s, (393, 272), [(590, 1250), (540, 960), (495, 760), (450, 520)],
       [((152, 154), 70, "chiaro"), ((368, 36), 86, "medio", -1), ((642, 100), 76, "scuro"), ((43, 393), 90, "scuro", 1),
        ((742, 283), 72, "chiaro"), ((650, 478), 88, "chiaro", -1), ((170, 580), 95, "chiaro")], 27, calice=(450, 528))
stella(s, (782, 550), [(622, 1300), (603, 1100), (625, 940), (668, 790), (722, 690)],
       [((668, 392), 70, "scuro"), ((532, 790), 84, "scuro", 1), ((930, 810), 75, "scuro"), ((872, 298), 82, "chiaro", 1),
        ((1063, 453), 80, "scuro", -1), ((480, 585), 66, "chiaro"), ((1062, 746), 80, "chiaro", -1), ((752, 848), 78, "chiaro")], 25)
adulta = finisci(s, "#5F8F37")

# ---------- rigogliosa ----------
s = nuovo("rigogliosa", 760, 320, 2.5, (622, 1478))
lama(s, "scura", (690, 757), [(300, 555), (372, 468), (500, 402), (600, 440), (692, 548), (708, 650)],
     [(600, 732), (500, 694), (420, 640), (340, 620)],
     [(340, 580), (470, 545), (590, 610), (668, 722)], [(560, 1200), (430, 900), (350, 600)], True)
lama(s, "media", (44, 661), [(395, 660), (300, 602), (200, 590), (110, 614)],
     [(118, 690), (185, 780), (300, 822), (390, 780), (405, 705)],
     [(385, 672), (280, 645), (160, 640), (75, 658)], [(520, 1150), (430, 850), (400, 675)], True)
lama(s, "media", (1199, 928), [(690, 882), (725, 795), (850, 750), (1000, 757), (1100, 815), (1170, 890)],
     [(1100, 950), (955, 962), (850, 915), (760, 905)],
     [(720, 880), (860, 855), (1010, 868), (1160, 915)], [(665, 1250), (700, 895)], True)
lama(s, "scura", (602, 1442), [(455, 960), (560, 930), (700, 975), (838, 1085), (842, 1205), (760, 1330)],
     [(520, 1352), (452, 1210), (420, 1060)],
     [(455, 985), (560, 1100), (610, 1250), (606, 1415)], [(625, 1300), (560, 1050), (470, 975)], True)
lama(s, "sotto", (57, 1208), [(425, 962), (300, 920), (180, 926), (92, 1000), (53, 1100)],
     [(160, 1170), (285, 1170), (385, 1112), (425, 1030)],
     [(410, 1000), (280, 1035), (160, 1100), (80, 1185)], [(520, 1260), (440, 1040)], True)
lama(s, "lampo", (1171, 1393), [(835, 1240), (872, 1150), (960, 1122), (1062, 1180), (1135, 1275), (1170, 1355)],
     [(1085, 1370), (975, 1352), (900, 1265), (862, 1248)],
     [(860, 1215), (960, 1195), (1060, 1250), (1150, 1360)], [(690, 1390), (790, 1275), (845, 1240)])
lama(s, "sotto", (291, 1478), [(515, 1235), (440, 1163), (335, 1172), (240, 1225), (220, 1295), (250, 1380)],
     [(355, 1415), (455, 1365), (515, 1295), (525, 1262)],
     [(495, 1205), (420, 1215), (350, 1300), (298, 1440)], [(575, 1380), (515, 1255)])
lama(s, "media", (904, 1491), [(692, 1386), (742, 1300), (818, 1290), (882, 1340), (906, 1420)],
     [(820, 1462), (748, 1442), (712, 1394)],
     [(700, 1380), (780, 1350), (850, 1395), (894, 1468)], [(650, 1430), (698, 1385)])
lama(s, "chiara", (693, 1269), [(515, 1070), (560, 1040), (640, 1082), (692, 1175)],
     [(610, 1214), (540, 1170), (505, 1120)],
     [(525, 1065), (590, 1105), (650, 1185), (686, 1255)], [(600, 1350), (548, 1180), (522, 1085)])
stella(s, (800, 174), [(645, 1150), (700, 800), (770, 590), (808, 420)],
       [((793, 38), 66, "chiaro"), ((598, 40), 84, "medio", -1), ((979, 75), 72, "scuro"), ((555, 290), 85, "scuro", 1),
        ((950, 398), 88, "scuro"), ((692, 356), 80, "chiaro"), ((1083, 286), 76, "chiaro", -1)], 22, calice=(806, 420))
stella(s, (345, 306), [(560, 1250), (450, 1030), (392, 750)],
       [((265, 174), 55, "chiaro"), ((399, 97), 70, "chiaro", 1), ((92, 266), 80, "scuro"), ((556, 148), 72, "chiaro"),
        ((265, 616), 88, "scuro"), ((76, 521), 85, "chiaro"), ((666, 401), 90, "medio", -1), ((505, 578), 92, "chiaro")], 25)
stella(s, (912, 570), [(690, 1050), (715, 720), (820, 630)],
       [((892, 431), 48, "scuro"), ((1038, 406), 76, "chiaro"), ((690, 406), 84, "chiaro", 1), ((1167, 556), 72, "medio", -1),
        ((926, 828), 80, "scuro"), ((715, 778), 82, "chiaro"), ((607, 652), 70, "chiaro"), ((1137, 760), 82, "chiaro", -1)], 23)
stella(s, (362, 815), [(575, 1310), (470, 1060)],
       [((325, 645), 58, "scuro"), ((463, 610), 76, "chiaro"), ((231, 698), 68, "chiaro", 1), ((668, 749), 82, "medio", -1),
        ((441, 1035), 72, "scuro"), ((88, 917), 88, "chiaro"), ((621, 970), 82, "medio", -1), ((248, 1072), 78, "chiaro")], 23)
stella(s, (930, 984), [(690, 1370), (825, 1245), (875, 1110)],
       [((808, 836), 68, "scuro"), ((976, 813), 62, "chiaro"), ((1117, 944), 62, "scuro"), ((690, 970), 64, "medio", -1),
        ((958, 1180), 66, "scuro"), ((757, 1170), 78, "chiaro"), ((1142, 1147), 70, "medio", -1)], 20)
rigogliosa = finisci(s, "#7B9F37")

scrivi("STE", "strumenti/piante/stella.py", piantina=piantina, adulta=adulta, rigogliosa=rigogliosa)
