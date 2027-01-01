"""Il balcone: cielo, tetti e cespugli ricalcati dall'illustrazione (1024x1536), poi muretto, pavimento, tappeto,
tettoia, mobili e ganci. Strumenti in scena.py, colori presi dalla stanza di casa.
Lucine e lanterna non passano da qui: stanno già in js/room.js.

  python3 strumenti/balcone.py immagine.png uscita.svg pezzi.json [js/room.js]
"""
import sys, json, re, numpy as np
sys.path.insert(0, "strumenti")
from scena import *
import scena

AVANTI = 11     # tavolino e sedia stanno più in primo piano: lo stesso valore va al posto del tavolino in js/room.js
# di quanto si sposta ogni pezzo nell'app, in unità della stanza (larga 360): [x, y]
SPOSTA = dict(tetti=(0, 13), muretto=(0, 13), pavimento=(0, 0), tappeto=(0, 4), pergola=(0, 0),
              panchetta=(0, 0), tavolino=(0, AVANTI), sedia=(0, AVANTI), ganci=(0, 0))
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
striscia("#E2A161", 1180, 1189); striscia("#D99253", 1189, 1216); striscia("#EEB06A", 1215, 6000); righe("#E4A15D", 1248, 40)
ellisse("#B86428", 214, 1213, 178, 18, opacity=.25)      # sotto lo sgabello; le ombre di tavolino e sedia stanno nei loro pezzi e si muovono con loro

# ---------- tappeto: azzurro, per staccare dal legno e dal bottone verde ----------
pezzo("tappeto")
tavola("#6F9AB5", "100,1292,24 922,1292,24 1012,1477,20 2,1477,20"); tavola("#8FBACF", "100,1292,24 922,1292,24 1009,1471,20 5,1471,20")
tavola("#F7DAAC", "136,1307,13 888,1307,13 958,1450,13 60,1450,13"); tavola("#8FBACF", "150,1316,11 875,1316,11 938,1439,11 81,1439,11")

# ---------- la tettoia: la trave, il cui colore arriva fino in cima allo schermo, due pali ai lati fino al davanzale ----------
pezzo("pergola")
striscia("#CA7E45", -LARGO, 44)
CAMPATA = 976          # distanza tra un palo e l'altro: i primi due stanno ai bordi, gli altri si vedono sugli schermi larghi
FINE = 786             # il davanzale: i pali ci si appoggiano
for k in range(-3, 5):
    x = -8 + k * CAMPATA; verso = 1 if k % 2 == 0 else -1; dentro = x + 31 + 31 * verso      # i puntoni si guardano
    tavola("#CA7E45", f"{x},84 {x + 62},84 {x + 62},{FINE} {x},{FINE}"); rett("#B4703E", x + 44, 84, x + 62, FINE)
    tavola("#CA7E45", f"{dentro},160 {dentro + 76 * verso},84 {dentro + 106 * verso},84 {dentro},190")
striscia("#CA7E45", 40, 90); striscia("#B4703E", 72, 90)

# ---------- i mobili ----------
# Misure prese su uno screenshot largo 786 (telefono da 393), riportate nelle coordinate del disegno
def P(x, y): return x * 1.303, (y - 167.5) * 1.303
def sagoma(colore, *punti, **altro):
    """punti (x, y) o (x, y, raggio dell'angolo), in coordinate dello screenshot"""
    tavola(colore, " ".join(",".join(f"{v:.1f}" for v in (*P(*p[:2]), *(r * 1.303 for r in p[2:]))) for p in punti), **altro)
def asta(colore, alto, basso, largo):
    """una gamba: larga uguale, con le estremità orizzontali"""
    (x0, y0), (x1, y1) = alto, basso; h = largo / 2
    sagoma(colore, (x0 - h, y0, 2), (x0 + h, y0, 2), (x1 + h, y1, 3), (x1 - h, y1, 3))

pezzo("panchetta")
for s in (-1, 1):                                                    # le due gambe dietro, poi le due davanti
    asta("#A96A3A", (164 + s * 66, 918), (164 + s * 86, 1088), 15)
for s in (-1, 1):
    asta("#C27B45", (164 + s * 85, 918), (164 + s * 112, 1105), 22)
sagoma("#DD9C5C", (68, 891, 4), (260, 891, 4), (272, 905), (56, 905))                  # ripiano alto
sagoma("#C27B45", (56, 904), (272, 904), (272, 920, 4), (56, 920, 4))
sagoma("#DD9C5C", (84, 1004, 4), (244, 1004, 4), (262, 1019), (66, 1019))              # ripiano basso
sagoma("#C27B45", (66, 1018), (262, 1018), (262, 1034, 4), (66, 1034, 4))

pezzo("tavolino")
ellisse("#B86428", *P(569, 1100), 70 * 1.303, 12 * 1.303, opacity=.25)
sagoma("#7F9E68", (561, 880), (577, 880), (577, 1084), (561, 1084))
sagoma("#6F8C5C", (561, 880), (577, 880), (577, 920), (561, 911))
ellisse("#6F8C5C", *P(569, 1097), 59 * 1.303, 10 * 1.303); ellisse("#7F9E68", *P(569, 1092), 59 * 1.303, 10 * 1.303)          # la base
ellisse("#7F9E68", *P(569, 1086), 24 * 1.303, 7 * 1.303)
ellisse("#B4703E", *P(568, 870), 111 * 1.303, 16 * 1.303); rett("#B4703E", *P(457, 860), *P(679, 870))
ellisse("#DD9C5C", *P(568, 860), 111 * 1.303, 14 * 1.303)

pezzo("sedia")   # pieghevole, girata verso il tavolino. Prima le gambe e lo schienale, poi il sedile che ne copre gli attacchi
A, B, C, D = (612, 950), (690, 940), (756, 958), (678, 975)                   # il sedile: davanti A e D, dietro B e C
ALTA = 138                                                                    # quanto scende ogni gamba sotto il suo angolo
tra = lambda p, q, t: (p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t)
piede = lambda p: (p[0], p[1] + ALTA)                                         # il pavimento è il sedile spostato in giù: stessa prospettiva
for davanti, dietro, colore in ((A, B, "#6F8C5C"), (D, C, "#7F9E68")):        # prima il fianco lontano, poi quello vicino
    a, b = tra(davanti, dietro, .12), tra(dietro, davanti, .12)
    for alto, basso in ((b, piede(a)), (a, piede(b))):                        # la X del fianco
        asta(colore, alto, basso, 9)
# l'ombra a terra, disegnata per prima: una forma sola. È il contorno che racchiude un ovale in prospettiva (il cerchio
# stretchato sui quattro piedi) e un piccolo appoggio sotto ciascun piede, così l'ombra arriva esattamente dove toccano
piedi = [np.array(P(*piede(tra(p, q, .12)))) for p, q in ((A, B), (B, A), (C, D), (D, C))]     # sinistra davanti e dietro, destra dietro e davanti
sd, sr, dr, dd = piedi
centro = sum(piedi) / 4; lato = (dr + dd - sd - sr) / 4; fondo = (sr + dr - sd - dd) / 4          # mezzo lato e mezza profondità
giro = [np.array((np.cos(a), np.sin(a))) for a in np.linspace(0, 2 * np.pi, 48, endpoint=False)]
punti = [centro + (lato * v[0] + fondo * v[1]) * 1.4 for v in giro] + [p + v * (14, 7) for p in piedi for v in giro]
def contorno(punti):
    """il contorno convesso dei punti (catena monotona)"""
    punti = sorted(map(tuple, punti)); giunta = []
    for serie in (punti, punti[::-1]):
        lato = []
        for p in serie:
            while len(lato) > 1 and (lato[-1][0] - lato[-2][0]) * (p[1] - lato[-2][1]) - (lato[-1][1] - lato[-2][1]) * (p[0] - lato[-2][0]) <= 0: lato.pop()
            lato.append(p)
        giunta += lato[:-1]
    return giunta
tavola("#B86428", " ".join(f"{x:.1f},{y:.1f}" for x, y in contorno(punti)), opacity=.25)
ombra = scena.PEZZI["sedia"]; ombra.insert(0, ombra.pop())
# il traverso che unisce i due fianchi, vicino ai piedi davanti
def lungo(davanti, dietro): a, b = tra(davanti, dietro, .12), tra(dietro, davanti, .12); return tra(b, piede(a), .84)
(x0, y0), (x1, y1) = lungo(A, B), lungo(D, C)
sagoma("#6F8C5C", (x0, y0 - 3), (x1, y1 - 3), (x1, y1 + 3), (x0, y0 + 3))
for alto, basso in (((730, 842), (706, 956)), ((772, 856), (749, 964))):        # i montanti dello schienale, paralleli
    asta("#7F9E68", alto, basso, 9)
sagoma("#9FB683", (722, 828, 5), (781, 843, 5), (776, 866, 5), (717, 851, 5))   # le due stecche
sagoma("#9FB683", (716, 857, 5), (775, 872, 5), (770, 895, 5), (711, 880, 5))
giu = lambda p: (p[0], p[1] + 11)
sagoma("#8AAA73", A, D, giu(D), (*giu(A), 4))                                   # spessore del sedile: stessi spigoli del piano
sagoma("#7F9E68", D, C, (*giu(C), 4), giu(D))
sagoma("#9FB683", A, B, C, D)
for t in (.34, .66):                                                            # le fessure tra le doghe, dentro il piano
    p0, p1 = tra(A, B, t), tra(D, C, t)
    sagoma("#8AAA73", tra(p0, p1, .05), tra(tra(A, B, t + .04), tra(D, C, t + .04), .05), tra(tra(A, B, t + .04), tra(D, C, t + .04), .95), tra(p0, p1, .95))

# ---------- i ganci a S sotto la trave, uno per ogni posto appeso (x in unità della stanza) ----------
def gancio(x):
    u = 3559 / 360; n = lambda *v: " ".join(str(round(a * u)) for a in v)
    return (f'<path fill="none" stroke="#754C2C" stroke-width="{n(3.6)}" stroke-linecap="round" d="M{n(x + 1, 21)}V{n(36)}'
            f'C{n(x + 1, 42, x + 5.5, 46, x + 5.5, 51)}C{n(x + 5.5, 55, x + 3.2, 57, x + .4, 57)}C{n(x - 2.6, 57, x - 4.6, 54, x - 4.6, 50)}"/>')

# ---------- uscita ----------
ORDINE = ("cielo", "tetti", "muretto", "pavimento", "tappeto", "pergola", "panchetta", "tavolino", "sedia")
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
    muretto=g("muretto"), pavimento=g("pavimento"), tappeto=g("tappeto"), pergola=g("pergola"),
    panchetta=g("panchetta"), tavolino=g("tavolino"), sedia=g("sedia"), ganci="".join(gancio(x) for x in (75, 178.5, 282.6)))
json.dump(dict(parti=app), open(sys.argv[3], "w"))
if len(sys.argv) > 4:          # con js/room.js come ultimo argomento, i pezzi finiscono direttamente nell'app
    t = open(sys.argv[4]).read(); i = t.index("  balcone: {", t.index("const ROOMS")); j = t.index("\n  }\n};", i); blocco = t[i:j]
    for k, v in app.items():
        blocco, n = re.subn(r"(\n      %s: \{ standard: `)[^`]*`" % k, lambda m: m.group(1) + v + "`", blocco)
        assert n == 1, k
    open(sys.argv[4], "w").write(t[:i] + blocco + t[j:])
print({k: len(v) for k, v in app.items()})
