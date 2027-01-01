"""La stanza di casa, ricalcata dall'illustrazione (1024x1536).

Due modi di disegnare:
  - quello che è dritto (mobili, tappeto, muro) è un poligono con gli angoli tondi: tavola("x,y,raggio ...");
  - quello che è organico (alberi, macchie di luce) è una forma di Ricalco, agganciata al bordo vero dell'immagine.
Ogni pezzo d'arredo è un gruppo a sé, intero anche dove è coperto. Nell'app ogni pezzo si sposta di poco (SPOSTA),
così il suo piano d'appoggio cade esattamente sotto i posti dei vasi, che non si muovono.

  python3 strumenti/stanza.py immagine.png uscita.svg pezzi.json
"""
import sys, json, numpy as np
sys.path.insert(0, "strumenti")
from ricalco import Ricalco

K = 3559 / 1024          # le scene dell'app sono disegnate larghe 3559
LARGO = 9000             # muro e pavimento continuano di tanto oltre il disegno, a destra e a sinistra: riempiono gli schermi larghi
# di quanto si sposta ogni pezzo nell'app, in unità della stanza (larga 360): [x, y]
SPOSTA = dict(base=(0, -20.4), finestra=(0, -8.8), mensola1=(0, -20.1), mensola2=(0, -15.8), gancio1=(-4.6, -16), gancio2=(5, -15), sgabello=(-3, -19.3), tappeto=(0, -21))

R = Ricalco(sys.argv[1]); PEZZI = {}; qui = None
def pezzo(nome): global qui; qui = PEZZI.setdefault(nome, [])
def metti(colore, lati, **altro): qui.append(dict(fill=colore, lati=lati, **altro))

def tavola(colore, testo, **altro):
    """poligono con gli angoli tondi: "x,y" spigolo, "x,y,r" angolo arrotondato di raggio r"""
    P = [list(map(float, t.split(","))) for t in testo.split()]; n = len(P); q = []
    for i, p in enumerate(P):
        v = np.array(p[:2]); r = p[2] if len(p) > 2 else 0
        if not r: q.append((v, None, v)); continue
        a, b = np.array(P[i - 1][:2]) - v, np.array(P[(i + 1) % n][:2]) - v; la, lb = np.hypot(*a), np.hypot(*b); a, b = a / la, b / lb
        ang = np.arccos(np.clip(a @ b, -1, 1)); t = min(r / np.tan(ang / 2), la * .5, lb * .5); q.append((v + a * t, (v + a * t * .45, v + b * t * .45), v + b * t))
    lati = []
    for i, (u, m, w) in enumerate(q):
        if m: lati.append((u, *m, w))
        lati.append((w, q[(i + 1) % n][0]))
    metti(colore, lati, **altro)
def forma(colore, testo, tipo="", tol=.7, **altro):
    """organica: i punti a occhio si agganciano al bordo dell'immagine"""
    metti(colore, R.forma("", colore or "#000", testo, tol, altro.pop("finestra", None)), tipo=tipo, **altro)
def rett(colore, x0, y0, x1, y1, **altro): tavola(colore, f"{x0},{y0} {x1},{y0} {x1},{y1} {x0},{y1}", **altro)
def striscia(colore, y0, y1): rett(colore, -LARGO / K, y0, 1024 + LARGO / K, y1)
def ellisse(colore, x, y, rx, ry, **altro): metti(colore, [tuple((np.array(p) - (x, y)) * (1, ry / rx) + (x, y) for p in c) for c in R.cerchio(x, y, rx)], **altro)

# ---------- muro, trave, battiscopa, pavimento: strisce lunghissime ----------
pezzo("base")
striscia("#F7DAAC", -3000, 1126); striscia("#CA7E45", 58, 117); striscia("#B4703E", 117, 138.5)
striscia("#E2A161", 1126, 1135); striscia("#D99253", 1135, 1171); striscia("#EEB06A", 1171, 6000)
y, passo = 1206, 46                       # le righe tra le assi: sempre più distanti e più spesse, anche sotto il bordo del disegno
while y < 5200: striscia("#E4A15D", y, y + 5.5 + (y - 1206) / 110); y += passo; passo = min(passo * 1.09, 400)

# ---------- la luce del sole su muro e pavimento (nell'app c'è solo quando fuori c'è il sole) ----------
pezzo("luce"); L = "#FEEAB4"; P = "#FED281"
for t in ("*620,255 640,259 680,278 715,305 735,335 *740,356 725,355 690,340 655,312 630,280",
          "*605,507 622,512 637,523 *642,536 630,536 612,524",
          "*576,569 605,581 625,593 ~640,612 ~628,628 608,622 592,610 582,595",
          "*598,728 630,742 670,772 700,810 *714,843 690,838 650,815 620,785 606,760",
          "328,852 345,847 380,860 403,885 *411,907 395,905 360,890 336,868",
          "~-14,930 20,952 50,975 80,1012 98,1040 *103,1054 80,1047 45,1025 15,1000 ~-14,980",
          "*688,977 715,985 745,1008 770,1038 *780,1060 760,1058 725,1035 700,1005"): forma(L, t, tol=1)
for t in ("97,1176 112,1171 160,1172 *196,1185 180,1192 140,1192 108,1185", "~-22,1196 ~-10,1187 30,1186 62,1193 79,1205 62,1210 20,1209 ~-10,1207",
          "153,1206 175,1201 240,1203 280,1210 297,1220 270,1225 210,1222 168,1214",
          "~-26,1255 ~-10,1232 40,1234 80,1242 150,1246 *207,1252 ~180,1275 ~115,1289 90,1288 40,1284 ~-10,1279"): forma(P, t, tol=1)

# ---------- finestra: fuori (cielo, sole, alberi: interi anche dietro al telaio) ----------
pezzo("fuori")
rett("#D5E6E5", 74, 266, 532, 712, tipo="cielo")
ellisse("#F6EDA8", 121, 326, 84, 84, tipo="sole", opacity=.35); ellisse("#F6EDA8", 121, 326, 70, 70, tipo="sole", opacity=.75); ellisse("#FFF1AA", 119, 325, 41, 41, tipo="sole")
V = lambda c, t: forma(c, t, tipo="albero", tol=1)
# in alto, i rami che pendono
V("#C4D37D", "*~240,250 *~228,266 220,277 222,287 *229,293 216,296 207,311 211,327 223,333 *~232,331 ~252,320 ~262,290 ~262,250")
V("#A1C18F", "*~262,250 ~252,273 243,284 *242,297 229,305 224,317 *229,326 228,334 238,340 252,338 *262,331 260,345 260,358 267,366 279,368 ~292,364 ~305,368 318,373 332,367 *348,348 353,361 367,370 385,367 *399,349 ~430,340 ~440,300 ~440,250")
V("#BCCE7E", "*~420,250 411,279 *410,298 392,301 381,315 386,328 *412,326 ~422,335 *~404,346 401,358 406,369 *415,372 ~440,360 ~500,330 ~500,250")
V("#9DBC85", "*~440,360 412,371 391,376 374,393 372,410 381,421 394,423 *415,414 413,430 421,443 436,446 454,439 464,425 *465,410 473,416 486,416 *496,409 *500,418 488,427 485,443 494,457 508,459 *518,452 524,458 ~545,466 ~560,440 ~560,360")
V("#B9CC7C", "*393,375 380,384 372,400 375,416 388,424 *~391,423 384,408 394,393 390,382")
V("#92B58A", "*~486,250 475,276 *474,289 461,285 447,292 443,304 *446,308 430,312 415,324 411,337 *417,343 *432,346 425,358 429,374 441,384 454,386 *467,381 467,392 477,403 491,403 503,394 *505,385 514,390 ~527,391 ~545,386 ~560,360 ~560,250")
V("#B5CA78", "*449,346 451,330 464,319 *490,316 490,327 480,340 463,349")
# in basso, i cespugli dal più lontano al più vicino
V("#C0D492", "*~140,500 ~180,480 ~215,486 243,501 256,513 257,530 *249,547 263,548 277,559 *279,570 ~291,568 ~306,562 317,563 *323,565 328,552 348,543 370,549 383,568 *383,584 394,583 405,589 *410,596 ~440,640 ~440,720 ~140,720")
V("#CBD67C", "*~150,470 ~180,430 *199,423 212,428 223,443 221,460 *213,468 218,475 ~222,492 ~200,512 *~168,530 ~150,520")
V("#AFC97D", "*~60,360 ~78,356 97,351 120,358 133,377 *131,401 *144,411 156,400 172,397 191,405 199,420 193,436 180,441 *~166,449 ~172,475 174,499 176,513 *167,529 183,524 200,529 210,543 207,559 *192,567 204,578 205,590 *196,602 212,610 ~235,660 ~235,720 ~60,720")
V("#BFD07E", "*~60,360 ~78,356 97,351 120,358 133,377 *131,401 ~112,398 ~95,388 ~60,394")
V("#CBD67C", "*~118,412 120,407 133,401 *144,411 ~145,414 ~130,415")
V("#A4C486", "*~60,460 ~78,448 93,445 *106,451 112,439 129,433 146,440 *154,456 170,459 ~184,478 ~190,495 ~60,495")
V("#CFD87A", "*196,602 205,588 217,574 230,572 244,581 252,594 270,606 ~290,621 ~306,640 ~306,690 ~230,690 *~220,625 212,610")
V("#9FC083", "*~410,620 413,598 419,578 434,569 *448,570 444,554 452,541 466,538 *476,540 478,526 489,515 504,513 *518,520 ~527,517 ~545,522 ~560,560 ~560,690 ~430,690")
V("#CFD87A", "*~336,690 351,670 364,660 380,657 *389,655 388,638 396,621 412,613 429,612 443,620 *448,624 *458,621 462,606 474,597 *490,599 497,588 511,584 ~526,588 ~560,600 ~560,690")
V("#97B578", "*~184,652 *193,642 194,630 203,618 *218,616 224,604 238,598 254,603 263,617 262,630 *256,638 ~270,660 ~270,700 ~184,700")
V("#8AAA73", "*~60,612 ~78,604 *90,604 89,589 98,576 114,571 *131,580 142,576 158,576 171,591 172,608 *160,629 173,632 182,641 *185,648 *190,661 204,655 220,655 234,662 *240,671 251,664 *255,656 262,641 277,636 ~290,641 ~300,655 ~300,720 ~60,720")
V("#8AAA73", "*~326,720 336,698 342,680 358,674 371,679 *377,684 386,672 *401,667 399,653 407,641 425,635 441,641 *448,650 457,643 *467,642 464,628 471,617 485,612 *496,616 502,605 513,599 ~526,603 ~545,612 ~560,640 ~560,720")

# ---------- finestra: telaio (quattro vetri in un telaio solo: le luci stanno sopra) ----------
pezzo("finestra")
tavola("#EFC690", "24,752 585,735 605,772,10 605,798,12 58,798,14")
metti("#DD9C5C", None, vetri=[(80.5, 273.5, 289, 475), (313.5, 273.5, 525, 475), (80.5, 500.5, 289, 704.5), (314, 500.5, 525, 704.5)], fuori=(34.5, 227, 566, 726, 7))
tavola("#CF8A4E", "68,261 532,261 525,273.5 80.5,273.5"); tavola("#CF8A4E", "68,261 80.5,273.5 78,708 68,722")
tavola("#F9C270", "525,273.5 531,280,4 531,475 525,475"); tavola("#F9C270", "525,500.5 531,507,4 531,710 525,704.5")
for y0, y1 in ((273.5, 475), (500.5, 704.5)):
    tavola("#F9C270", f"289,{y0} 294,{y0 + 9},4 294,{y1 + 5},3 289,{y1}")
    for x0, x1 in ((80.5, 293), (314, 531)): tavola("#FCC46E", f"{x0},{y1} {x1},{y1} {x1},{y1 + 5.3} {x0 + 1},{y1 + 5.3},4")
tavola("#C27B45", "17,722,10 585,722,10 585,763.5,14 17,763.5,14"); tavola("#D78F51", "17,722,10 585,722,10 585,754 17,754"); tavola("#EFB36D", "19,722,8 583,722,8 581,728 21,728")

# ---------- le due mensole ----------
for nome, dy in (("mensola1", 0), ("mensola2", 175)):
    pezzo(nome); f = lambda c, t: tavola(c, " ".join(",".join([p.split(",")[0], str(float(p.split(",")[1]) + dy), *p.split(",")[2:]]) for p in t.split()))
    f("#EFC690", "630,470 995,452 1013,486,10 1013,522.5,12 672,522.5,10")
    f("#BC743E", "617.5,455 995,455 995,464,10 982,474,10 966,474,4 951,518,9 929.5,518,9 929,474,2 685,474,2 685,519,9 665,519,9 649,474,4 634,474,8 617.5,463,5")
    f("#DC9454", "617.5,433,11 995,433,11 995,461.5 617.5,461.5"); f("#EAA761", "617.5,433,11 995,433,11 994,439.3 622.5,439.3,5 622.5,461.5 617.5,461.5")

# ---------- i due ganci: una linea sola, spessa e con le estremità tonde ----------
for nome, x in (("gancio1", 0), ("gancio2", 280)):
    pezzo(nome); p = lambda a, b: np.array((a + x, b), float)
    metti("#754C2C", [(p(188, 103), p(188.3, 167)), (p(188.3, 167), p(188.3, 187), p(166.3, 187), p(166.3, 168))], spesso=14.6)

# ---------- sgabello: gambe dietro, traversa, gambe davanti, seduta ----------
pezzo("sgabello")
ellisse("#B86428", 553, 1196.5, 140, 23.5, opacity=.38)
tavola("#A16335", "466,975 489,975 456,1182,14 430,1182"); tavola("#A16335", "564,975 590,975 616,1182 596,1182,14")
tavola("#A66535", "448,1103 600,1103 606,1130 444,1130"); tavola("#BF773F", "466,1103 583,1103 584,1109 463,1108")
tavola("#A96A3A", "438.5,975 470,975 434,1212,12 398,1212,14"); tavola("#D18749", "438.5,975 468.5,975 429,1212,14 398,1212,14"); tavola("#BA733C", "438.5,975 468.5,975 463,1010 434,1001")
tavola("#A96A3A", "577,975 606,975 648,1212,14 615,1212,12"); tavola("#C37940", "581,975 606,975 648,1212,14 620,1212,12"); tavola("#AF6D3B", "578,975 606,975 610.5,1002 582.5,1014")
q = lambda *v: tuple(np.array(v[i:i + 2], float) for i in range(0, len(v), 2))
metti("#C57C42", [q(416.5, 946, 416.5, 967), q(416.5, 967, 416.5, 986, 462, 991.5, 523, 991.5), q(523, 991.5, 585, 991.5, 630, 986, 630, 967), q(630, 967, 630, 946), q(630, 946, 416.5, 946)])
ellisse("#EBAA63", 523, 949, 106.7, 16); metti("#E39F5D", [q(421, 943, 440, 925, 612, 929, 628.5, 946), q(628.5, 946, 628, 971, 440, 965, 421, 943)])

# ---------- tappeto ----------
pezzo("tappeto")
tavola("#C35D3F", "135,1252,26 920,1252,26 1031,1477,20 -8,1477,20"); tavola("#CD6346", "135,1252,26 920,1252,26 1028.5,1472,20 -5,1472,20")
tavola("#EFBE91", "164,1270.5,13 886,1270.5,13 973,1447.5,13 56,1447.5,13"); tavola("#CD6346", "178,1278.5,11 873,1278.5,11 947,1436,11 83,1436,11")

# ---------- uscita ----------
def num(v, dec): t = f"{v:.{dec}f}"; return (t.rstrip("0").rstrip(".") if dec else t) or "0"
def disegno(f, k=1, sx=0, sy=0, dec=1):
    """una forma come testo SVG, spostata e ingrandita. Linee dove è dritto, curve dove gira"""
    X = lambda p: np.round(np.array(p, float) * k + (sx, sy), dec); N = lambda *v: "".join((" " if i and not t.startswith("-") else "") + t for i, t in enumerate(num(x + 0., dec) for x in v))
    if f.get("vetri"):   # il telaio: un rettangolo tondo con quattro buchi
        x0, y0, x1, y1, r = f["fuori"]; a, b = X((x0, y0)), X((x1, y1)); r = round(r * k, dec); w, h = b - a
        d = f"M{N(a[0] + r, a[1])}h{N(w - 2 * r)}q{N(r, 0, r, r)}v{N(h - r)}h{N(-w)}v{N(r - h)}q{N(0, -r, r, -r)}z"
        for v in f["vetri"]: a, b = X(v[:2]), X(v[2:]); d += f"M{N(*a)}v{N(b[1] - a[1])}h{N(b[0] - a[0])}v{N(a[1] - b[1])}z"
        return d
    cur = X(f["lati"][0][0]); d = f"M{N(*cur)}"; ultimo = len(f["lati"]) - 1
    for i, c in enumerate(f["lati"]):
        e = X(c[-1])
        if len(c) == 2:
            if (e != cur).any() and not (i == ultimo and not f.get("spesso")): d += (f"h{N(e[0] - cur[0])}" if e[1] == cur[1] else f"v{N(e[1] - cur[1])}" if e[0] == cur[0] else f"l{N(*(e - cur))}")
        else: d += "c" + N(*np.concatenate([X(c[1]) - cur, X(c[2]) - cur, e - cur]))
        cur = e
    return d + ("" if f.get("spesso") else "z")
def segno(f, **m):
    k = m.get("k", 1); app = "k" in m; t = f.get("tipo"); d = disegno(f, **m); o = f' opacity="{f["opacity"]}"' if f.get("opacity") else ""
    if f.get("spesso"): return f'<path fill="none" stroke="{f["fill"]}" stroke-width="{num(f["spesso"] * k, 0 if app else 1)}" stroke-linecap="round" d="{d}"/>'
    if app and t == "cielo": return f'<path class="rsky" fill="%SKY%" d="{d}"/>'
    if app and t == "albero": return f'<path class="rtree" data-c="{f["fill"]}" fill="%TREE{f["fill"]}%" d="{d}"/>'
    return f'<path fill="{f["fill"]}"{o} d="{d}"/>'
def gruppo(nome, filtro=lambda f: True, chiave=None):
    x, y = SPOSTA[chiave or nome]; c = 3559 / 360; return "".join(segno(f, k=K, sx=x * c, sy=y * c, dec=0) for f in PEZZI[nome] if filtro(f))

vetro = '<clipPath id="vetro"><path d="M74 266H532V712H74z"/></clipPath>'
righe = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {R.W} {R.H}">', f"<defs>{vetro}</defs>"]
for n in ("base", "luce", "fuori", "finestra", "mensola1", "mensola2", "gancio1", "gancio2", "sgabello", "tappeto"):
    righe += [f'<g id="{n}"' + (' clip-path="url(#vetro)"' if n == "fuori" else "") + ">", *("  " + segno(f) for f in PEZZI[n]), "</g>"]
open(sys.argv[2], "w").write("\n".join(righe + ["</svg>\n"]))
x, y = SPOSTA["finestra"]; c = 3559 / 360; a = [round(v) for v in (74 * K + x * c, 266 * K + y * c, 532 * K + x * c, 712 * K + y * c)]
tipo = lambda t: lambda f: f.get("tipo") == t
app = dict(base=gruppo("base") + f'<g class="rsun" opacity="%SUN%">{gruppo("luce", chiave="base")}</g>',
    finestra=f'<clipPath id="rwinclip"><path d="M{a[0]} {a[1]}H{a[2]}V{a[3]}H{a[0]}z"/></clipPath><g clip-path="url(#rwinclip)">' + gruppo("fuori", tipo("cielo"), "finestra") + "%STARS%" + f'<g class="rsun" opacity="%SUN%">{gruppo("fuori", tipo("sole"), "finestra")}</g>%CLOUDS%' + gruppo("fuori", tipo("albero"), "finestra") + "%WEATHER%</g>" + gruppo("finestra"),
    mensole=gruppo("mensola1") + gruppo("mensola2"), ganci=gruppo("gancio1") + gruppo("gancio2"), sgabello=gruppo("sgabello"), tappeto=gruppo("tappeto"))
json.dump(dict(parti=app, cielo=a), open(sys.argv[3], "w"))
print({k: len(v) for k, v in app.items()}, "forme", sum(map(len, PEZZI.values())), "cielo", a)
