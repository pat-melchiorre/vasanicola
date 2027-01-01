"""Il balcone, ricalcato dall'illustrazione (1024x1536). Gli strumenti stanno in scena.py.
Rispetto all'originale: niente tenda a destra, il tetto sale fino in cima, e panchetta e tavolino tengono la forma
che avevano già nell'app (due gradini; piede centrale), ridisegnata in questo stile.

  python3 strumenti/balcone.py immagine.png uscita.svg pezzi.json
"""
import sys, json, numpy as np
sys.path.insert(0, "strumenti")
from scena import *
import scena

# di quanto si sposta ogni pezzo nell'app, in unità della stanza (larga 360): [x, y]
SPOSTA = dict(tetti=(0, 13), muretto=(0, 13), pavimento=(0, 0), tappeto=(0, 4), panchetta=(0, 0), tavolino=(0, 0), sedia=(2, -10),
              pergola=(0, 10), lucine=(0, 10), lanterna=(0, 10), gancio1=(-18.9, 10), gancio2=(4.8, 10), gancio3=(33.3, 10))
apri(sys.argv[1])
q = lambda *v: tuple(np.array(v[i:i + 2], float) for i in range(0, len(v), 2))
def linea(colore, spesso, *punti, **altro): metti(colore, [q(*a, *b) for a, b in zip(punti, punti[1:])], spesso=spesso, **altro)
def specchia(f, asse):
    """la stessa forma allo specchio: così quello che continua ai lati si attacca senza giunte"""
    return dict(f, lati=[tuple(np.array((2 * asse - p[0], p[1]), float) for p in c) for c in f["lati"]])
def continua(nome, sinistra=0, destra=1024):
    """ripete il pezzo ai due lati, a specchio: riempie gli schermi larghi"""
    base = list(scena.PEZZI[nome])
    scena.PEZZI[nome] += [specchia(f, sinistra) for f in base] + [specchia(f, destra) for f in base]

# ---------- il cielo: un colore solo (le nuvole, il sole e le stelle li disegna l'app) ----------
pezzo("cielo"); metti("#B3D9E9", [q(-LARGO / K, -2000, 1024 + LARGO / K, -2000), q(1024 + LARGO / K, -2000, 1024 + LARGO / K, 900),
                                  q(1024 + LARGO / K, 900, -LARGO / K, 900), q(-LARGO / K, 900, -LARGO / K, -2000)], tipo="cielo")

# ---------- i tetti e i cespugli ----------
pezzo("tetti")
V = "#9DB37D"; S = "#8FA976"; C = "#AEC087"
def ciuffo(colore, *tondi):
    for x, y, r in tondi: ellisse(colore, x, y, r, r, tipo="albero")
def finestrella(x0, y0, x1, y1): tavola("#9DB186", f"{x0},{y0},4 {x1},{y0},4 {x1},{y1},4 {x0},{y1},4"); rett("#88A078", (x0 + x1) / 2 - 1, y0 + 3, (x0 + x1) / 2 + 1, y1 - 3)
def casa(x0, x1, y0, tetto, finestre=()):
    rett("#F9E2B8", x0, y0, x1, 770); tavola("#EFD3A6", f"{x1 - 16},{y0} {x1},{y0} {x1},770 {x1 - 16},770")
    tavola("#F0A864", tetto); 
    for f in finestre: finestrella(*f)
ciuffo(C, (475, 636, 34), (452, 660, 40))
rett("#F9E2B8", 965, 505, 995, 545); tavola("#F0A864", "963,500,5 997,500,5 997,512 963,512")
rett("#F9E2B8", 838, 552, 861, 590); rett("#F0A864", 836, 548, 863, 557)
casa(-6, 198, 578, "-20,578 100,547,6 168,547,8 216,577,4 214,582 -20,582", [(139, 609, 169, 657)])
casa(510, 680, 572, "501,574,4 595,538,8 688,572,4 686,578 503,578", [(540, 593, 564, 632), (633, 593, 657, 632)])
casa(680, 864, 668, "676,636 816,636,6 869,669,4 867,674 676,674", [(786, 700, 815, 743)])
casa(378, 586, 670, "371,670,4 440,637,8 521,637,8 587,669,4 585,675 373,675", [(428, 701, 456, 745), (495, 701, 523, 745)])
casa(821, 1030, 590, "809,593,4 918,537,8 1030,537 1030,599 811,599,4", [(902, 615, 935, 667), (978, 615, 1010, 667)])
ciuffo(C, (255, 655, 47), (318, 690, 44), (668, 703, 44), (915, 724, 40))
ciuffo(V, (207, 715, 55), (282, 718, 66), (345, 737, 36), (625, 720, 42), (700, 735, 42), (885, 732, 28), (962, 736, 30))
ciuffo(S, (150, 744, 36), (243, 752, 44), (330, 760, 34), (575, 748, 28), (665, 756, 38), (930, 760, 34))
continua("tetti")

# ---------- il muretto col davanzale, fino ai bordi dello schermo ----------
pezzo("muretto")
striscia("#FBDFAF", 760, 1200); striscia("#F1D29C", 789, 815); striscia("#EDA95C", 747, 763); striscia("#D5904E", 761, 790); striscia("#C7834A", 786, 790)

# ---------- battiscopa e pavimento ----------
pezzo("pavimento")
striscia("#DC9D5C", 1180, 1216); striscia("#EDAE67", 1215, 6000); righe("#E09F5B", 1248, 40)
for x, y, rx, ry in ((228, 1215, 215, 20), (760, 1236, 190, 20)): ellisse("#C98A50", x, y, rx, ry, opacity=.3)

# ---------- tappeto ----------
pezzo("tappeto")
tavola("#C35D3F", "100,1292,24 922,1292,24 1012,1477,20 2,1477,20"); tavola("#D86A47", "100,1292,24 922,1292,24 1009,1471,20 5,1471,20")
tavola("#F3C191", "136,1307,13 888,1307,13 958,1450,13 60,1450,13"); tavola("#D86A47", "150,1316,11 875,1316,11 938,1439,11 81,1439,11")

# ---------- panchetta a due gradini ----------
pezzo("panchetta")
tavola("#F1D29C", "352,960 440,1180 352,1180", opacity=.75)
tavola("#A9672F", "126,960 152,960 136,1196,10 112,1196,10"); tavola("#A9672F", "284,960 310,960 324,1196,10 300,1196,10")
tavola("#C27B3D", "104,955 138,955 102,1230,10 70,1230,10"); tavola("#D48C48", "104,955 128,955 92,1230,10 70,1230,10")
tavola("#C27B3D", "298,955 332,955 366,1230,10 334,1230,10"); tavola("#D48C48", "298,955 322,955 356,1230,10 334,1230,10")
for x0, x1, y in ((74, 362, 944), (86, 350, 1092)):
    tavola("#BE783A", f"{x0},{y - 2},10 {x1},{y - 2},10 {x1},{y + 30},10 {x0},{y + 30},10")
    tavola("#E39D55", f"{x0 + 7},{y - 13},9 {x1 - 7},{y - 13},9 {x1},{y + 7},8 {x0},{y + 7},8")

# ---------- tavolino tondo col piede centrale ----------
pezzo("tavolino")
ellisse("#6F8052", 740, 1214, 112, 24); ellisse("#8A9C66", 740, 1206, 112, 24)
tavola("#6F8052", "718,915 762,915 762,1206,6 718,1206,6"); tavola("#87995F", "718,915 734,915 734,1206 718,1206")
ellisse("#738656", 740, 919, 145, 27); rett("#738656", 595, 900, 885, 919); ellisse("#93A66C", 740, 900, 145, 27)

# ---------- sedia pieghevole ----------
pezzo("sedia")
G, Gs = "#8A9F66", "#768956"
ellisse("#C98A50", 870, 1268, 120, 16, opacity=.3)
linea(Gs, 13, (797, 1067), (905, 1216)); linea(Gs, 13, (880, 1078), (982, 1243))
linea(Gs, 14, (912, 877), (871, 1022)); linea(Gs, 14, (999, 902), (955, 1045))
tavola(Gs, "766,1030,7 855,1022 975,1051,8 973,1068,6 862,1085,6 768,1048,6")
tavola("#99AD74", "766,1030,7 855,1021,6 975,1051,8 862,1066,6")
linea(Gs, 3, (798, 1028), (900, 1060)); linea(Gs, 3, (835, 1024), (940, 1055))
linea(G, 15, (862, 1082), (765, 1267)); linea(G, 15, (956, 1060), (862, 1270))
tavola(Gs, "905,847,8 1021,868,9 1012,898,8 898,876,8"); tavola(G, "904,848,8 1016,868,9 1009,892,8 899,871,8")
tavola(Gs, "892,889,8 1011,913,9 1003,943,8 888,917,8"); tavola(G, "891,890,8 1006,913,9 999,937,8 888,912,8")

# ---------- il tetto sopra, fino in cima allo schermo, e la pergola ----------
pezzo("pergola")
striscia("#EDB578", -LARGO, 40)
for k in range(-14, 19):
    x = 250 + k * 232; rett("#DFA062", x, -6000, x + 34, 40); rett("#CE8D52", x + 24, -6000, x + 34, 40)
striscia("#E09C55", 24, 82); striscia("#C8843F", 63, 82)
def palo(x):
    tavola("#E39F59", f"{x},82 {x + 72},82 {x + 72},772 {x},772"); rett("#CB873F", x + 50, 82, x + 72, 772)
    tavola("#E39F59", f"{x + 72},168 {x + 160},82 {x + 190},82 {x + 72},198"); tavola("#CB873F", f"{x + 72},186 {x + 177},82 {x + 190},82 {x + 72},198")
for x in (20, -1120, -2240, 1132, 2272): palo(x)

# ---------- le lucine, tre tratti: quello di mezzo e uno per parte ----------
pezzo("lucine")
def festone():
    metti("#6B6A52", [q(70, 122, 255, 172, 400, 196, 525, 196), q(525, 196, 660, 196, 815, 152, 940, 82)], spesso=6)
    for x, y in ((197, 165), (368, 192), (524, 197), (703, 176), (845, 134)):
        rett("#6E553A", x - 13, y - 6, x + 13, y + 18); ellisse("#FCE7AA", x, y + 37, 25, 25, lamp=1); ellisse("#FFF3CC", x - 7, y + 30, 8, 8)
festone(); base = list(scena.PEZZI["lucine"])
scena.PEZZI["lucine"] += [specchia(f, 70) for f in base] + [specchia(f, 940) for f in base]

# ---------- i tre ganci ----------
for nome, x in (("gancio1", 0), ("gancio2", 227), ("gancio3", 442)):
    pezzo(nome)
    rett("#6B4A2E", 269 + x, 48, 283 + x, 84)
    metti("#765232", [q(276 + x, 52, 278 + x, 117), q(278 + x, 117, 278 + x, 138, 254 + x, 138, 255 + x, 116)], spesso=13)

# ---------- la lanterna ----------
pezzo("lanterna")
linea("#5F5A4A", 5, (84, 196), (84, 244))
ellisse("#5F5A4A", 84, 250, 17, 13); tavola("#67624F", "68,258,6 100,258,6 133,296,6 133,305 34,305 34,296,6")
tavola("#5F5A4A", "44,302 124,302 114,380,5 54,380,5"); tavola("#F6C75F", "52,306 82,306 82,374 62,374"); tavola("#F6C75F", "88,306 118,306 106,374 88,374")
ellisse("#FCE39A", 85, 350, 14, 20, fiamma=1); tavola("#67624F", "46,378,5 122,378,5 118,394,6 50,394,6")

# ---------- uscita ----------
ORDINE = ("cielo", "tetti", "muretto", "pavimento", "tappeto", "panchetta", "tavolino", "sedia", "pergola", "lucine", "gancio1", "gancio2", "gancio3", "lanterna")
svg(sys.argv[2], ORDINE)
c = 3559 / 360
def g(nome, filtro=lambda f: True): return gruppo(nome, SPOSTA.get(nome, (0, 0)), filtro)
def luce(nome, x, y, rx, ry, opacita):
    """un alone che si vede solo la sera"""
    dx, dy = SPOSTA[nome]; return f'<ellipse cx="{round(x * K + dx * c)}" cy="{round(y * K + dy * c)}" rx="{round(rx * K)}" ry="{round(ry * K)}" fill="#FFE39B" opacity="{opacita}"/>'
aloni = "".join(luce("lucine", x, y + 37, r, r, o) for X in (lambda x: x, lambda x: 140 - x, lambda x: 1880 - x)
                for x, y in ((X(a), b) for a, b in ((197, 165), (368, 192), (524, 197), (703, 176), (845, 134))) for r, o in ((55, .22), (28, .55)))
# le stelle e la luna: sparse anche ai lati, per gli schermi larghi
stelle = [(260, 520, 9), (520, 380, 11), (830, 610, 9), (1120, 430, 11), (1460, 560, 9), (1790, 360, 11), (2080, 520, 9), (2430, 420, 11), (2790, 600, 9), (3120, 450, 11),
          (3380, 700, 9), (380, 980, 11), (980, 1080, 9), (1650, 1000, 11), (2250, 950, 9), (2950, 1060, 11), (600, 1500, 9), (1300, 1600, 11), (2000, 1450, 9), (2700, 1560, 11), (3300, 1350, 9)]
S_ = "".join(f'<circle class="rstar{" tw" if i % 3 == 0 else ""}" cx="{x + d}" cy="{y}" r="{r}"/>' for d in (0, -3700, 3700) for i, (x, y, r) in enumerate(stelle))
notte = f'<g class="rnight" opacity="%NIGHT%" fill="#F6EED6">{S_}<circle cx="2560" cy="820" r="100"/><circle class="rsky" cx="2602" cy="788" r="84" fill="%SKY%"/></g>'
X0, W = -LARGO, 3559 + 2 * LARGO
ritaglio = f'<clipPath id="rbalclip"><rect x="{X0}" y="0" width="{W}" height="2768"/></clipPath>'
app = dict(
    cielo=ritaglio + g("cielo") + f'<g clip-path="url(#rbalclip)">{notte}%CLOUDS%</g>',
    tetti=g("tetti"),
    meteo=f'<rect class="rdusk" x="{X0}" y="1800" width="{W}" height="968" fill="%SKY%" opacity="%DUSK%"/><g clip-path="url(#rbalclip)">%WEATHER%</g>',
    muretto=g("muretto"), pavimento=g("pavimento"), tappeto=g("tappeto"), panchetta=g("panchetta"), tavolino=g("tavolino"), sedia=g("sedia"), pergola=g("pergola"),
    lucine=f'<g class="rlamp" opacity="%LAMP%">{aloni}</g>' + g("lucine"),
    ganci="".join(g(f"gancio{i}") for i in (1, 2, 3)),
    lanterna=f'<g class="rlamp" opacity="%LAMP%">{luce("lanterna", 85, 342, 110, 110, .18)}{luce("lanterna", 85, 342, 62, 62, .3)}</g>' + g("lanterna"))
json.dump(dict(parti=app), open(sys.argv[3], "w"))
print({k: len(v) for k, v in app.items()})
