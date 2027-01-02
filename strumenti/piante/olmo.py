"""Bonsai di olmo nei suoi tre stadi (piantina, adulta, rigogliosa).
   python3 strumenti/piante/olmo.py <immagine di Pat>      scrive i dati in js/flora.js, tra i segni OLM
Foglie lette una per una sui ritagli ingranditi: attaccatura, punta e mezza larghezza, dal fondo verso davanti. Le parti
coperte sono la stessa foglia intera. Tronco e rami visibili si ricavano dal colore del disegno; i tratti di ramo nascosti
dalle chiome sono ridisegnati. Niente vaso."""
import sys; sys.path.insert(0, 'strumenti')
import numpy as np, cv2
from stadi import Stadio, foglia, costruisci, scrivi, sagoma

SRC = sys.argv[1]
K = .108
LEGNO, OMBRA = "#AA7350", "#8D5B3B"
# lettera -> (foglia, la metà in ombra, vena chiara, vena scura)
VERDI = {"C": ("#A3BC3F", "#93AE3A", "#CBD870", "#7C9C36"), "M": ("#7F9E39", "#76953A", "#A6BC4C", "#678530"),
         "S": ("#638537", "#5C7D35", "#8CAA42", "#527030")}
OVALE = [(0, .12), (.12, .52), (.3, .86), (.5, 1), (.7, .91), (.85, .66), (.95, .34), (1, 0)]

def testo(P): return " ".join("~%.1f,%.1f" % tuple(p) for p in P)

def segni_foglia(s, f, vista, piena, nascosta):
    s.R.forme[-1][1] = f["colore"]; s.R.fissi.add(id(s.R.forme[-1][2]))
    for forma, colore in f["segni"]:
        s.R.forma("f", "", forma); s.R.forme[-1][1] = colore; s.R.fissi.add(id(s.R.forme[-1][2]))

def ciuffo(s, ritaglio, nodo, dati, folto=True):
    """una chioma: ritaglio (x, y, ingrandimento), il punto in cui le foglie si incontrano, e una riga per foglia:
    'bx,by tx,ty larghezza colore' con + vena chiara, - vena scura"""
    x, y, k = ritaglio; px = lambda q: np.array(q, float) / k + (x, y); n = px(nodo)
    righe = dati.strip().split("\n")
    if folto:   # il cuore scuro della chioma: le foglie più dietro, che nel disegno si vedono solo a pezzi tra le altre
        fondo = []
        for riga in righe[::2]:
            t, w = np.array([float(v) for v in riga.split()[1].split(",")]), float(riga.split()[2])
            m = np.array(nodo, float); punta = m + (t - m) * .68
            fondo.append("%d,%d %d,%d %d S" % (*(m - (punta - m) * .12), *punta, w * 1.08))
        righe = fondo + righe
    for riga in righe:
        b, t, w, tipo = riga.split()
        b, t, w = px([float(v) for v in b.split(",")]), px([float(v) for v in t.split(",")]), float(w) / k
        foglia_, ombra, chiara, scura = VERDI[tipo[0]]
        segni = []
        if tipo[0] != "S":   # le foglie chiare e medie hanno una metà un filo più scura
            u = t - b; u = u / np.linalg.norm(u); N = np.array([-u[1], u[0]]) * (1 if -u[0] > 0 else -1)
            meta = [b + (t - b) * a + N * w * m for a, m in OVALE]
            segni.append((testo([*meta, *[b + (t - b) * a for a in (.8, .55, .3)]]), ombra))
        if tipo[1:]:
            u = t - b; L = np.linalg.norm(u); N = np.array([-u[1], u[0]]) / L
            c = lambda a, m: b + u * a + N * w * m
            segni.append((testo([c(.12, 0), c(.3, .13), c(.5, .14), c(.7, .02), c(.5, .03), c(.3, .04)]), chiara if tipo[1] == "+" else scura))
        # il picciolo parte dal legno (il nodo della chioma) e finisce dentro la lama: il perno è il penultimo punto
        via = [n, b + (t - b) * .12, b + (t - b) * .4]
        foglia(s, testo(sagoma_punti(b, t, w)), " ".join("%.1f,%.1f" % tuple(q) for q in via), colore=foglia_, segni=segni)

def sagoma_punti(b, t, w):
    return [tuple(map(float, q[1:].split(","))) for q in sagoma(b, t, w, OVALE).split()]

def legno(img, x0, x1):
    """tronco e rami visibili di uno stadio: la zona marrone, e dentro la sua parte in ombra, come path SVG"""
    b, g, r = [img[:, :, i].astype(int) for i in range(3)]
    marrone = ((r - g > 22) & (g - b > 4) & (r < 215)).astype(np.uint8)
    marrone[:, :x0] = 0; marrone[:, x1:] = 0
    marrone = cv2.morphologyEx(marrone, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    scuro = marrone & (r < 152).astype(np.uint8)
    scuro = cv2.morphologyEx(scuro, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    def path(m, minimo, colore):
        m = (cv2.GaussianBlur(m * 255, (0, 0), 1.6) > 127).astype(np.uint8)
        d = ""
        for c in cv2.findContours(m, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_SIMPLE)[0]:
            if cv2.contourArea(c) < minimo: continue
            P = cv2.approxPolyDP(c, 1.6, True)[:, 0].astype(float)
            M = (P + np.roll(P, -1, 0)) / 2   # curve morbide da un punto di mezzo all'altro: niente spigoli
            d += "M%g %g" % tuple(M[-1]) + "".join("Q%g %g %g %g" % (*p, *q) for p, q in zip(P, M)) + "z"
        return f'<path fill="{colore}" d="{d}"/>'
    return path(marrone, 60, LEGNO) + path(scuro, 150, OMBRA)

def ramo(P, largo, fine):
    """il tratto di ramo nascosto sotto una chioma"""
    P = np.array(P, float); D = np.gradient(P, axis=0); D /= np.linalg.norm(D, axis=1)[:, None]; N = np.stack([-D[:, 1], D[:, 0]], 1)
    w = np.linspace(largo, fine, len(P))[:, None] / 2
    Q = [*(P + N * w), *(P - N * w)[::-1]]
    return f'<path fill="{LEGNO}" d="M' + "L".join("%.1f %.1f" % tuple(q) for q in Q) + 'z"/>'

def finisci(s, base, x0, x1, rami):
    dati = costruisci(s, base, K, segni_foglia, None, (6, "#6C8438"), (9, LEGNO), davanti=1, primaFoglie=1, sparse=1)
    # i rami nascosti stanno sotto al legno che si vede
    dati["tronco"] = "".join(ramo(*r) for r in rami) + legno(s.R.img, x0, x1)
    return dati

# ---------- piantina ----------
s = Stadio(SRC, "piantina"); P = (50, 440, 4)
ciuffo(s, P, (600, 360), folto=False, dati="""
590,320 465,112 66 C-
598,300 738,55 66 C-
588,400 278,335 68 M+
615,385 882,180 82 S+
""")
ciuffo(s, P, (725, 402), folto=False, dati="""
795,350 1018,430 54 C-
718,392 938,522 56 C-
""")
ciuffo(s, P, (315, 665), folto=False, dati="""
325,650 335,425 60 M-
292,620 46,590 58 M-
292,662 62,805 68 M+
""")
ciuffo(s, P, (900, 1040), folto=False, dati="""
865,1045 680,890 60 M-
915,985 822,760 62 M-
928,965 1122,790 70 C-
912,1035 1210,1055 66 M-
912,1105 1125,1262 60 C-
""")
piantina = finisci(s, (200, 884), 60, 390, [])

# ---------- adulta ----------
s = Stadio(SRC, "adulta"); A, B, C, D = (420, 300, 4), (630, 440, 5), (400, 535, 5), (685, 640, 5)
ciuffo(s, A, (720, 420), """
640,430 265,385 66 S
640,390 482,305 62 S
735,390 692,126 78 S-
830,320 1072,158 74 S-
900,400 1300,495 66 S-
560,380 180,295 88 S+
960,340 1240,315 56 C-
395,455 42,515 64 C-
400,470 125,645 66 M-
520,470 305,690 80 S+
660,320 448,110 86 C+
780,300 912,64 72 C+
780,340 965,275 55 M+
560,385 310,470 70 M+
700,400 525,590 88 M+
740,400 885,545 82 S+
890,390 1120,550 80 M+
780,420 628,325 52 M+
""")
ciuffo(s, B, (540, 420), """
500,380 515,118 60 S
520,400 80,405 58 S
500,420 150,605 72 S
520,430 355,635 72 S
560,300 740,255 40 S
600,440 830,660 70 S+
700,430 1152,560 80 S+
350,340 55,245 70 M+
730,310 1068,298 66 M-
560,480 778,850 80 M+
450,350 280,80 78 C-
575,300 835,52 90 C-
530,380 855,440 72 M+
815,505 1015,778 76 C-
565,520 478,810 80 M+
525,400 272,510 70 C+
""")
ciuffo(s, C, (635, 450), """
640,450 933,405 66 S
480,470 58,668 78 S+
600,400 362,190 72 C-
650,340 668,55 76 M-
520,420 180,405 66 M-
655,415 962,140 78 M+
560,510 300,828 86 M+
600,505 555,782 72 M+
642,455 410,572 60 C+
""")
ciuffo(s, D, (270, 340), """
235,360 42,215 54 S-
245,300 150,48 66 M-
275,325 450,92 78 M-
340,400 360,532 52 S
300,340 695,322 66 M-
470,400 780,570 68 S-
310,340 620,630 82 M+
""")
adulta = finisci(s, (642, 884), 500, 890, [
    ([(545, 455), (560, 425), (600, 405)], 14, 7), ([(628, 440), (612, 418), (600, 405)], 12, 7),
    ([(690, 585), (715, 560), (738, 524)], 12, 7), ([(545, 650), (527, 625)], 12, 7), ([(716, 735), (739, 708)], 11, 7)])

# ---------- rigogliosa ----------
s = Stadio(SRC, "rigogliosa"); A, B, C, D, E, F = (905, 135, 3), (1220, 290, 4), (915, 395, 4), (1265, 505, 4), (895, 575, 4), (1260, 705, 4)
ciuffo(s, A, (715, 270), """
640,270 290,215 66 S+
640,300 350,320 58 S
700,260 620,72 70 S-
760,240 968,95 70 M-
760,265 950,205 48 S
800,300 1200,265 50 S
820,320 1250,420 60 S-
790,330 1135,462 64 S-
660,260 500,222 44 S
780,250 925,170 52 M+
880,240 1125,195 54 M-
690,250 465,68 82 C+
710,230 820,15 66 C+
640,280 420,310 58 M+
740,340 890,572 72 S+
790,320 1030,528 76 M+
700,310 750,280 30 M
""")
ciuffo(s, A, (420, 480), """
380,440 135,385 55 S
420,500 250,690 66 S+
460,460 580,535 52 S
420,480 170,635 60 M+
360,500 40,650 66 M+
220,485 20,480 45 C-
470,415 272,455 55 C+
""")
ciuffo(s, A, (700, 320), """
720,310 585,365 40 C+
620,370 487,455 62 M+
440,480 462,682 55 C-
720,340 628,508 55 C+
880,255 1082,345 58 C+
""")
ciuffo(s, B, (430, 330), """
420,260 390,95 45 M
380,300 20,240 68 M-
330,340 28,432 66 S
520,260 765,275 78 S+
440,420 335,535 80 S
640,620 760,800 85 S+
780,520 1042,620 72 M-
560,450 590,625 50 M+
640,380 920,400 62 M-
370,275 202,72 82 C-
440,215 710,40 85 C-
340,325 150,540 85 M+
770,620 945,828 80 M+
550,480 438,745 78 M+
362,290 598,405 70 C+
630,420 805,630 75 C+
""")
ciuffo(s, C, (610, 330), """
620,300 615,45 60 S
560,300 250,350 55 S
480,430 268,610 75 S+
740,330 1025,325 62 M-
700,350 990,495 45 M-
680,380 908,522 50 S
690,280 885,165 40 S
470,300 122,298 62 M-
290,420 22,502 65 C-
300,440 108,595 58 M+
680,280 868,48 75 M+
430,265 215,140 65 C-
580,245 375,20 85 C+
510,285 655,305 45 M
520,350 292,448 65 C+
600,385 512,615 70 M+
648,358 850,495 70 C+
""")
ciuffo(s, D, (420, 300), """
260,200 52,222 45 S
260,300 122,440 62 S
180,310 40,370 40 S
440,330 320,455 70 S+
580,420 805,690 80 S+
340,190 172,20 70 M-
240,180 35,95 55 C+
400,320 465,665 85 M+
430,300 630,560 60 M-
720,440 968,628 70 M-
650,340 898,398 55 M-
490,270 750,180 65 M+
355,250 550,70 75 C-
355,265 128,335 65 C+
570,345 792,465 60 C+
""")
ciuffo(s, E, (575, 240), """
545,240 680,50 65 S+
420,300 220,300 45 S
540,320 520,620 70 S+
450,380 390,690 65 S+
420,300 25,500 85 S+
700,270 955,420 70 S+
720,220 825,195 45 S
450,350 190,670 75 M+
480,400 498,508 25 M
840,270 1132,375 60 M-
660,210 875,22 72 M+
440,240 155,222 62 M-
840,180 1075,190 50 M-
550,215 312,28 82 C-
680,215 895,170 38 C
755,200 960,278 45 C+
570,290 320,450 80 C+
600,270 778,440 75 M+
""")
ciuffo(s, F, (400, 240), """
230,200 28,268 55 S
420,220 702,220 45 S
470,300 805,395 70 S+
380,310 300,462 60 S+
330,230 200,55 62 M-
230,170 20,145 55 M-
480,340 708,528 65 M+
420,350 420,570 75 M+
380,240 505,20 78 C-
470,200 675,108 58 C-
345,238 125,305 62 C+
372,242 590,360 62 C+
""")
rigogliosa = finisci(s, (1227, 884), 890, 1520, [
    ([(1142, 292), (1143, 250), (1143, 225)], 16, 9), ([(1075, 315), (1055, 300), (1045, 295)], 13, 8),
    ([(1143, 310), (1145, 250)], 14, 9), ([(1305, 440), (1327, 415), (1328, 373)], 13, 8),
    ([(1090, 520), (1060, 490), (1068, 478)], 13, 8), ([(1358, 640), (1370, 615), (1370, 580)], 11, 7),
    ([(1088, 685), (1055, 655), (1039, 635)], 13, 8), ([(1308, 810), (1345, 785), (1360, 765)], 11, 7)])

scrivi("OLM", "strumenti/piante/olmo.py", piantina=piantina, adulta=adulta, rigogliosa=rigogliosa)
