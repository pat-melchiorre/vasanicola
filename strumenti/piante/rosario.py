"""Rosario nei suoi tre stadi (piantina, adulta, rigogliosa).
   python3 strumenti/piante/rosario.py <immagine di Pat>      scrive i dati in js/flora.js, tra i segni ROS
Le palline sono cerchi: non serve ricalcarne il contorno. Di ognuna si leggono centro e raggio sui ritagli ingranditi
(stesso numero, stessa posizione, stesse sovrapposizioni), i due toni si misurano sull'immagine. I fili continuano anche
sotto le palline, fino alla base comune. Niente riflessi."""
import sys; sys.path.insert(0, 'strumenti')
import numpy as np, cv2
from stadi import scrivi

IMG = cv2.imread(sys.argv[1]); HW = IMG.shape[:2]
K, SUL_BORDO = .09, 86          # scala e altezza del disegno a cui sta la base del cuscino (il bordo del vaso)
FILO, PETALO, COPPA, STAME = "#8CAB55", "#F0E6CF", "#E7DBC0", "#99445A"
PIA, ADU, ALTO, BASSO = (70, 420, 3), (450, 320, 2), (960, 30, 2), (960, 430, 2)   # ritagli: (x, y, ingrandimento)

def px(r, q): return (r[0] + q[0] / r[2], r[1] + q[1] / r[2])
def n(v): return ("%.1f" % v).rstrip("0").rstrip(".")
def cerchio(x, y, r):
    k = .5523 * r
    return (f"M{n(x-r)} {n(y)}C{n(x-r)} {n(y-k)} {n(x-k)} {n(y-r)} {n(x)} {n(y-r)}C{n(x+k)} {n(y-r)} {n(x+r)} {n(y-k)} {n(x+r)} {n(y)}"
            f"C{n(x+r)} {n(y+k)} {n(x+k)} {n(y+r)} {n(x)} {n(y+r)}C{n(x-k)} {n(y+r)} {n(x-r)} {n(y+k)} {n(x-r)} {n(y)}z")
def luce(x, y, r):
    """la parte in luce: tutta la pallina meno una mezzaluna in basso"""
    k = .5523 * r; a = y + .18 * r
    return (f"M{n(x-r*.985)} {n(a)}C{n(x-r*1.06)} {n(y-k)} {n(x-k)} {n(y-r)} {n(x)} {n(y-r)}C{n(x+k)} {n(y-r)} {n(x+r*1.06)} {n(y-k)} {n(x+r*.985)} {n(a)}"
            f"C{n(x+r*.55)} {n(y+r*.62)} {n(x-r*.55)} {n(y+r*.62)} {n(x-r*.985)} {n(a)}z")
def path(d, c): return f'<path fill="{c}" d="{d}"/>'

def curva(P):
    """la linea morbida che passa per i punti"""
    P = [np.array(p, float) for p in P]; d = f"M{n(P[0][0])} {n(P[0][1])}"
    for i in range(len(P) - 1):
        p0, p1, p2, p3 = P[max(i - 1, 0)], P[i], P[i + 1], P[min(i + 2, len(P) - 1)]
        a, b = p1 + (p2 - p0) / 6, p2 - (p3 - p1) / 6
        d += f"C{n(a[0])} {n(a[1])} {n(b[0])} {n(b[1])} {n(p2[0])} {n(p2[1])}"
    return d

def liscia(P, passate=2):
    """toglie il tremolio ai punti letti a mano: sul filo nudo (da secco) si vedrebbe"""
    P = np.array(P, float)
    for _ in range(passate): P[1:-1] = (P[:-2] + 2 * P[1:-1] + P[2:]) / 4
    return P

def colori(P):
    """i due toni di ogni pallina, misurati dove resta in vista"""
    chi = np.full(HW, -1)
    yy, xx = np.mgrid[:HW[0], :HW[1]]
    for i, p in enumerate(P): chi[(xx - p["x"]) ** 2 + (yy - p["y"]) ** 2 <= (p["r"] * .88) ** 2] = i
    verde = IMG.sum(2) < 640
    hexa = lambda v: "#%02x%02x%02x" % tuple(int(round(c)) for c in v[::-1])
    for i, p in enumerate(P):
        m = (chi == i) & verde
        su = m & (yy < p["y"] + .2 * p["r"]); giu = m & (yy > p["y"] + .55 * p["r"])
        a = np.median(IMG[su if su.sum() > 12 else m if m.sum() > 5 else verde & ((xx - p["x"]) ** 2 + (yy - p["y"]) ** 2 <= p["r"] ** 2)], 0)
        b = np.median(IMG[giu], 0) if giu.sum() > 12 else a * .93
        if b.sum() > a.sum() * .96: b = a * .93
        p["c"] = (hexa(a), hexa(b))

class Stadio:
    def __init__(s, nome, base): s.nome, s.base, s.palline, s.fili, s.fiori = nome, base, [], [], []
    def filo(s, *tratti, largo=7):
        """tratti: (ritaglio, punti); il filo è uno solo anche se è letto su due ritagli"""
        s.fili.append(f'<path fill="none" stroke="{FILO}" stroke-width="{largo}" stroke-linecap="round" d="{curva(liscia([px(r, q) for r, Q in tratti for q in Q]))}"/>')
    def perle(s, r, lista, dietro=False, appese=False, punta=()):
        for i, (x, y, R) in enumerate(lista):
            X, Y = px(r, (x, y)); s.palline.append(dict(x=X, y=Y, r=R / r[2], dietro=dietro, appesa=appese, punta=(x, y, R) in punta))
    def fiore(s, r, stelo, stami, petali):
        """petali: (cx, cy, mezzo largo, mezzo alto, gradi, colore); stami: le capocchie"""
        S = [px(r, q) for q in stelo]; cima = S[-1]
        testa = ""
        cuore = px(r, petali[-1][:2])
        for q in stami:
            X, Y = px(r, q)
            testa += f'<path fill="none" stroke="{STAME}" stroke-width="3" stroke-linecap="round" d="{curva([cuore, (X, Y)])}"/>' + path(cerchio(X, Y, 6 / r[2] * 1.1), STAME)
        for cx, cy, a, b, g, c in petali:
            X, Y = px(r, (cx, cy)); a, b = a / r[2], b / r[2]; t = np.radians(g)
            u = np.array([np.cos(t), np.sin(t)]) * a; v = np.array([-np.sin(t), np.cos(t)]) * b; O = np.array([X, Y]); k = .5523
            p = lambda w: f"{n(w[0])} {n(w[1])}"
            testa += path(f"M{p(O-u)}C{p(O-u-v*k)} {p(O-u*k-v)} {p(O-v)}C{p(O+u*k-v)} {p(O+u-v*k)} {p(O+u)}C{p(O+u+v*k)} {p(O+u*k+v)} {p(O+v)}C{p(O-u*k+v)} {p(O-u+v*k)} {p(O-u)}z", c)
        M = np.array(S); l = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(M, axis=0).T))]); x = np.linspace(0, l[-1], 10)
        M = [[round(float(a), 1), round(float(b), 1)] for a, b in zip(np.interp(x, l, M[:, 0]), np.interp(x, l, M[:, 1]))]
        s.fiori.append(dict(m=M, s=f'<path fill="none" stroke="#9DBA66" stroke-width="5" stroke-linecap="round" d="{curva(S)}"/>', testa=testa))
    def dati(s):
        colori(s.palline); bx, by = s.base
        foglie = []
        for p in s.palline:
            x, y, r = p["x"], p["y"], p["r"]; a, b = p["c"]
            svg = path(cerchio(x, y, r), b) + path(luce(x, y, r), a)
            if p["punta"]: svg = path(cerchio(x - r * .45, y - r * .86, r * .17), a) + svg
            foglie.append(dict(c=[round(x, 1), round(y, 1)], m=[[round(x, 1), round(y, 1)]], g="", lama=svg,
                               **({"dietro": 1} if p["dietro"] else {}), **({"appesa": 1} if p["appesa"] else {})))
        basso = max(p["y"] + p["r"] for p in s.palline)
        print(s.nome, "palline", len(foglie), "fili", len(s.fili), "in fondo a", round(SUL_BORDO + (basso - by) * K, 1))
        return dict(t=f"translate({60 - bx * K:.2f} {SUL_BORDO - by * K:.2f}) scale({K})", base=[bx, by], collana=1,
                    fili="".join(s.fili), foglie=foglie, fiori=s.fiori)

# ---------- piantina: 3 fili ----------
s = Stadio("piantina", (215, 500))
s.filo((PIA, [(400,230),(285,245),(215,300),(175,340),(140,430),(107,515),(128,600),(132,698),(150,780),(170,835),(150,885),(130,910)]))
s.filo((PIA, [(420,220),(450,290),(468,400),(492,480),(506,566),(515,660),(527,744),(522,840),(510,918),(545,985),(581,1045)]))
s.filo((PIA, [(450,220),(650,280),(700,360),(754,408),(738,470),(752,540),(793,598),(755,660),(730,722),(765,780),(793,840),(825,895),(865,938)]))
s.perle(PIA, [(525,240,78)], dietro=True)
s.perle(PIA, [(177,337,72),(105,517,68),(172,670,45),(128,698,65),(171,835,45),(130,910,31),
              (468,402,63),(505,566,71),(527,744,69),(509,918,58),(581,1045,37),
              (703,525,48),(754,408,60),(793,598,58),(729,723,53),(793,840,52),(865,938,38)], appese=True, punta=((177,337,72),))
s.perle(PIA, [(285,182,78),(430,128,73),(563,180,74),(386,243,83),(650,276,73)], punta=((285,182,78),(430,128,73),(563,180,74),(650,276,73)))
piantina = s.dati()

# ---------- adulta: 6 fili ----------
s = Stadio("adulta", (668, 420))
s.filo((ADU, [(440,215),(330,135),(255,162),(196,191),(150,230),(125,270),(95,320),(80,386),(86,450),(96,503),(80,555),(64,587),(40,637)]))
s.filo((ADU, [(430,220),(318,215),(280,260),(244,323),(230,390),(221,447),(232,510),(234,555),(212,610),(198,654),(215,710),(220,757),(195,805),(164,828),(137,881)]))
s.filo((ADU, [(440,230),(385,265),(358,310),(352,390),(354,466),(358,540),(349,607),(362,670),(354,706),(350,755)]))
s.filo((ADU, [(450,200),(455,243),(452,320),(461,382),(465,450),(473,512),(474,575),(476,632),(492,690),(508,742),(500,810),(486,863),(505,925),(523,966),(506,1030),(502,1063),(456,1120)]))
s.filo((ADU, [(470,215),(535,222),(605,310),(625,370),(634,455),(640,520),(632,566),(640,620),(649,662),(682,700),(714,718),(733,762)]))
s.filo((ADU, [(470,170),(610,150),(691,209),(725,255),(745,295),(777,327),(772,380),(769,420),(790,460),(808,481),(798,546),(832,579)]))
s.perle(ADU, [(365,165,70),(420,150,60),(380,215,55),(580,195,52),(520,160,50),(562,148,32)], dietro=True)
s.perle(ADU, [(196,191,47),(125,270,41),(80,386,46),(96,503,37),(64,587,32),(40,637,21),
              (244,323,49),(221,447,46),(234,555,43),(198,654,45),(220,757,36),(164,828,32),(137,881,22),
              (377,673,22),(358,310,52),(354,466,44),(349,607,40),(354,706,27),(350,755,20),
              (461,382,51),(473,512,50),(476,632,46),(508,742,48),(486,863,46),(523,966,41),(502,1063,31),(456,1120,23),
              (605,310,45),(634,455,44),(632,566,41),(649,662,34),(714,718,30),(733,762,21),
              (703,301,32),(691,209,49),(777,327,39),(769,420,33),(808,481,31),(798,546,27),(832,579,20)], appese=True, punta=((196,191,47),(125,270,41)))
s.perle(ADU, [(298,103,50),(408,86,49),(519,82,47),(610,125,45),(318,200,60),(455,243,58),(456,144,50),(535,218,47)],
        punta=((298,103,50),(408,86,49),(519,82,47),(610,125,45)))
adulta = s.dati()

# ---------- rigogliosa: 9 fili e 4 fiori ----------
s = Stadio("rigogliosa", (1232, 400))
s.filo((ALTO, [(420,640),(300,690),(230,712),(140,727),(110,800),(98,862)]), (BASSO, [(92,118),(100,180),(84,230),(103,319),(75,370),(60,403),(38,478)]))
s.filo((ALTO, [(450,660),(320,700),(245,778),(232,860)]), (BASSO, [(225,115),(214,253),(205,345),(192,421),(218,523),(215,585),(196,642),(204,736),(193,796)]))
s.filo((ALTO, [(460,660),(392,710),(330,788),(308,868)]), (BASSO, [(308,70),(326,145),(321,225),(327,300)]), largo=5)
s.filo((ALTO, [(500,660),(470,780),(445,870)]), (BASSO, [(435,90),(465,193),(450,260),(441,310),(446,380),(442,415),(430,495)]))
s.filo((ALTO, [(540,640),(545,720)]), (BASSO, [(571,66),(592,205),(600,356),(583,487),(570,545),(517,589),(511,660),(513,700),(498,760),(493,821),(515,872),(538,920),(575,975),(593,1010),(580,1075)]))
s.filo((BASSO, [(570,545),(584,595),(600,630),(590,700),(596,765),(615,810),(630,842),(651,881)]), largo=5)
s.filo((ALTO, [(580,660),(640,700),(720,790)]), (BASSO, [(718,58),(697,128),(767,188),(730,260),(752,310),(745,360),(723,456),(726,533)]))
s.filo((ALTO, [(600,640),(770,690),(812,780),(845,840)]), (BASSO, [(857,92),(860,180),(868,251),(902,359),(895,430),(908,486),(912,603),(890,665),(898,722),(900,788)]))
s.filo((ALTO, [(620,630),(840,646),(910,740),(950,795)]), (BASSO, [(974,47),(977,150),(990,240),(986,305)]))
s.perle(ALTO, [(228,670,48),(320,700,48),(360,660,55),(455,640,60),(565,575,42),(520,680,80),(580,760,85),(700,730,55),(600,820,70)], dietro=True)
s.perle(ALTO, [(140,727,42),(98,862,48)], appese=True)
s.perle(BASSO, [(92,118,39),(127,194,29),(84,230,36),(103,319,35),(60,403,36),(38,478,24),
                (225,115,49),(214,253,50),(228,378,30),(192,421,45),(218,523,40),(243,604,31),(196,642,37),(204,736,29),(193,796,22),
                (308,70,36),(326,145,31),(321,225,32),(327,300,23)], appese=True)
s.perle(ALTO, [(330,788,34),(308,868,36),(225,905,48)], appese=True)
s.perle(BASSO, [(435,90,42),(465,193,47),(441,310,42),(442,415,38),(430,495,25),
                (592,205,55),(600,356,53),(583,487,48),(517,589,45),(513,700,45),(493,821,46),(538,920,44),(593,1010,32),(580,1075,22),
                (600,630,40),(596,765,40),(630,842,27),(651,881,20),
                (770,330,20),(718,58,37),(697,128,47),(767,188,39),(730,260,39),(745,360,39),(723,456,34),(726,533,24),
                (872,397,31),(857,92,48),(868,251,50),(902,359,43),(908,486,46),(881,668,27),(912,603,37),(898,722,33),(900,788,22),
                (974,47,44),(977,150,42),(990,240,30),(986,305,22),(571,66,58)], appese=True)
sopra = ((296,560,48),(762,553,47),(198,625,45))
s.perle(ALTO, [(296,560,48),(762,553,47),(380,596,52),(663,562,55),(840,646,52),(475,552,53),(650,638,55),(540,710,60),
               (245,778,55),(467,780,62),(812,780,53),(198,625,45),(293,642,53),(910,740,44),(757,650,50),(533,628,54),(392,710,52),(629,747,53)], punta=sopra)
s.fiore(ALTO, [(392,590),(390,540),(383,450),(362,390),(332,345)], [(246,257),(261,230),(289,224)],
        [(268,305,44,27,-10,PETALO),(342,268,25,40,25,PETALO),(318,326,42,29,-25,COPPA),(301,297,36,36,0,PETALO)])
s.fiore(ALTO, [(486,560),(486,505),(484,430),(492,330),(515,250),(521,180)], [(491,57),(520,44),(552,57)],
        [(466,112,40,25,35,PETALO),(576,112,40,25,-35,PETALO),(521,155,48,30,0,COPPA),(520,126,40,38,0,PETALO)])
s.fiore(ALTO, [(558,620),(562,580),(576,520),(582,440)], [(560,355),(582,343),(605,355)],
        [(549,398,29,18,38,PETALO),(615,398,29,18,-38,PETALO),(582,428,34,24,0,COPPA),(582,408,28,26,0,PETALO)])
s.fiore(ALTO, [(648,570),(665,515),(692,440),(708,360),(714,320)], [(707,235),(735,227),(761,246)],
        [(676,285,44,26,48,PETALO),(768,298,36,23,-30,PETALO),(722,328,48,30,10,COPPA),(722,298,38,36,0,PETALO)])
rigogliosa = s.dati()

scrivi("ROS", "strumenti/piante/rosario.py", piantina=piantina, adulta=adulta, rigogliosa=rigogliosa)
