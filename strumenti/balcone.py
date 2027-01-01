"""Lo sfondo e la struttura del balcone: cielo, tetti e cespugli ricalcati dall'illustrazione (1024x1536), poi muretto,
pavimento, tappeto e tettoia. Strumenti in scena.py, colori presi dalla stanza di casa.
Mobili, lucine, ganci e lanterna non passano da qui: stanno già in js/room.js.

  python3 strumenti/balcone.py immagine.png uscita.svg pezzi.json
"""
import sys, json, numpy as np
sys.path.insert(0, "strumenti")
from scena import *
import scena

# di quanto si sposta ogni pezzo nell'app, in unità della stanza (larga 360): [x, y]
SPOSTA = dict(tetti=(0, 13), muretto=(0, 13), pavimento=(0, 0), tappeto=(0, 4), pergola=(0, 0))
apri(sys.argv[1])
q = lambda *v: tuple(np.array(v[i:i + 2], float) for i in range(0, len(v), 2))
def specchia(f, asse):
    """la stessa forma allo specchio: così quello che continua ai lati si attacca senza giunte"""
    return dict(f, lati=[tuple(np.array((2 * asse - p[0], p[1]), float) for p in c) for c in f["lati"]])
def continua(nome, sinistra=0, destra=1024):
    """ripete il pezzo ai due lati, a specchio: riempie gli schermi larghi"""
    base = list(scena.PEZZI[nome])
    scena.PEZZI[nome] += [specchia(f, sinistra) for f in base] + [specchia(f, destra) for f in base]

# ---------- il cielo: un colore solo (le nuvole, il sole e le stelle li disegna l'app) ----------
pezzo("cielo"); metti("#D5E6E5", [q(-LARGO / K, -2000, 1024 + LARGO / K, -2000), q(1024 + LARGO / K, -2000, 1024 + LARGO / K, 900),
                                  q(1024 + LARGO / K, 900, -LARGO / K, 900), q(-LARGO / K, 900, -LARGO / K, -2000)], tipo="cielo")

# ---------- i tetti e i cespugli ----------
pezzo("tetti")
V = "#A4C486"; S = "#8AAA73"; C = "#C0D492"
def ciuffo(colore, *tondi):
    for x, y, r in tondi: ellisse(colore, x, y, r, r, tipo="albero")
def finestrella(x0, y0, x1, y1): tavola("#9FC083", f"{x0},{y0},4 {x1},{y0},4 {x1},{y1},4 {x0},{y1},4"); rett("#8AAA73", (x0 + x1) / 2 - 1, y0 + 3, (x0 + x1) / 2 + 1, y1 - 3)
def casa(x0, x1, y0, tetto, finestre=()):
    rett("#FCE8C3", x0, y0, x1, 770); tavola("#F1D29C", f"{x1 - 16},{y0} {x1},{y0} {x1},770 {x1 - 16},770")
    tavola("#D98F57", tetto); 
    for f in finestre: finestrella(*f)
ciuffo(C, (475, 636, 34), (452, 660, 40))
rett("#FCE8C3", 965, 505, 995, 545); tavola("#D98F57", "963,500,5 997,500,5 997,512 963,512")
rett("#FCE8C3", 838, 552, 861, 590); rett("#D98F57", 836, 548, 863, 557)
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
striscia("#F7DAAC", 760, 1200); striscia("#EFC690", 789, 815); striscia("#EFC690", 747, 763); striscia("#DD9C5C", 761, 790); striscia("#C27B45", 784, 790)

# ---------- battiscopa, pavimento e le ombre dei mobili ----------
pezzo("pavimento")
tavola("#EFC690", "352,960 440,1180 352,1180")
striscia("#E2A161", 1180, 1189); striscia("#D99253", 1189, 1216); striscia("#EEB06A", 1215, 6000); righe("#E4A15D", 1248, 40)
for x, y, rx, ry in ((228, 1215, 215, 20), (760, 1236, 190, 20), (905, 1255, 110, 16)): ellisse("#B86428", x, y, rx, ry, opacity=.25)

# ---------- tappeto: verde salvia, come la sedia, per staccare dal legno ----------
pezzo("tappeto")
tavola("#6F8C5C", "100,1292,24 922,1292,24 1012,1477,20 2,1477,20"); tavola("#86A26E", "100,1292,24 922,1292,24 1009,1471,20 5,1471,20")
tavola("#F7DAAC", "136,1307,13 888,1307,13 958,1450,13 60,1450,13"); tavola("#86A26E", "150,1316,11 875,1316,11 938,1439,11 81,1439,11")

# ---------- la tettoia: copertura di tavole fino in cima allo schermo, due sole assi ai lati, trave e pali ----------
pezzo("pergola")
striscia("#E2A161", -LARGO, 44)
for y in range(-2400, 40, 46): striscia("#D99253", y, y + 5)
CAMPATA = 976          # distanza tra un palo e l'altro: i primi due stanno ai bordi, gli altri si vedono sugli schermi larghi
for k in range(-3, 5):
        x = -8 + k * CAMPATA; verso = 1 if k % 2 == 0 else -1; dentro = x + 31 + 31 * verso      # i puntoni si guardano
        tavola("#CA7E45", f"{x + 9},-3000 {x + 53},-3000 {x + 53},44 {x + 9},44"); rett("#B4703E", x + 39, -3000, x + 53, 44)
        tavola("#CA7E45", f"{x},84 {x + 62},84 {x + 62},772 {x},772"); rett("#B4703E", x + 44, 84, x + 62, 772)
        tavola("#CA7E45", f"{dentro},160 {dentro + 76 * verso},84 {dentro + 106 * verso},84 {dentro},190")
striscia("#CA7E45", 40, 90); striscia("#B4703E", 72, 90)

# ---------- uscita ----------
ORDINE = ("cielo", "tetti", "muretto", "pavimento", "tappeto", "pergola")
svg(sys.argv[2], ORDINE)
def g(nome): return gruppo(nome, SPOSTA.get(nome, (0, 0)))
# le stelle e la luna: sparse anche ai lati, per gli schermi larghi
STELLE = [(260, 520, 9), (520, 380, 11), (830, 610, 9), (1120, 430, 11), (1460, 560, 9), (1790, 360, 11), (2080, 520, 9), (2430, 420, 11), (2790, 600, 9), (3120, 450, 11),
          (3380, 700, 9), (380, 980, 11), (980, 1080, 9), (1650, 1000, 11), (2250, 950, 9), (2950, 1060, 11), (600, 1500, 9), (1300, 1600, 11), (2000, 1450, 9), (2700, 1560, 11), (3300, 1350, 9)]
stelle = "".join(f'<circle class="rstar{" tw" if i % 3 == 0 else ""}" cx="{x + d}" cy="{y}" r="{r}"/>' for d in (0, -3700, 3700) for i, (x, y, r) in enumerate(STELLE))
notte = f'<g class="rnight" opacity="%NIGHT%" fill="#F6EED6">{stelle}<circle cx="2560" cy="820" r="100"/><circle class="rsky" cx="2602" cy="788" r="84" fill="%SKY%"/></g>'
X0, W = -LARGO, 3559 + 2 * LARGO
app = dict(
    cielo=f'<clipPath id="rbalclip"><rect x="{X0}" y="0" width="{W}" height="2768"/></clipPath>' + g("cielo") + f'<g clip-path="url(#rbalclip)">{notte}%CLOUDS%</g>',
    tetti=g("tetti"),
    meteo=f'<rect class="rdusk" x="{X0}" y="1800" width="{W}" height="968" fill="%SKY%" opacity="%DUSK%"/><g clip-path="url(#rbalclip)">%WEATHER%</g>',
    muretto=g("muretto"), pavimento=g("pavimento"), tappeto=g("tappeto"), pergola=g("pergola"))
json.dump(dict(parti=app), open(sys.argv[3], "w"))
print({k: len(v) for k, v in app.items()})
