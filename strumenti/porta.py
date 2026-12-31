"""Porta un ricalco nell'app: legge l'SVG diviso in gruppi e prepara i dati per js/flora.js."""
import re, colorsys, json, cv2, numpy as np, xml.etree.ElementTree as ET
J = lambda o: json.dumps(o, separators=(",", ":"), ensure_ascii=False)
tag = lambda p: "<path" + "".join(f' {k}="{p.get(k)}"' for k in ("fill", "stroke", "stroke-width", "stroke-linejoin", "d") if p.get(k)) + "/>"
def gruppi(svg):
    """{nome: [path, ...]} per ogni gruppo che contiene disegni"""
    out = {}
    for g in ET.parse(svg).getroot().iter():
        P = [p for p in g if p.tag.endswith("path")]
        if g.get("id") and P: assert g.get("id") not in out, f'gruppo doppio: {g.get("id")}'; out[g.get("id")] = P   # due gruppi con lo stesso nome: il secondo cancellerebbe il primo
    return out
def punti(d):
    n = re.findall(r"[Mmclz]|-?(?:\d+\.?\d*|\.\d+)", d); i = 0; cur = inizio = np.zeros(2); P = []; c = None; t = np.linspace(0, 1, 12)[:, None]
    while i < len(n):
        if n[i] in "Mmclz": c = n[i]; cur = inizio if c == "z" else cur; i += 1; continue
        k = {"M": 2, "m": 2, "l": 2, "c": 6}[c]; q = np.array(n[i:i + k], float).reshape(-1, 2) + (0 if c == "M" else cur); i += k
        if c in "Mm": inizio = q[-1]; c = "l"   # le coppie dopo m sono righe; z torna qui (i mosaici sono tanti pezzi in un percorso solo)
        P.append(q if c != "c" else (1 - t) ** 3 * cur + 3 * t * (1 - t) ** 2 * q[0] + 3 * t * t * (1 - t) * q[1] + t ** 3 * q[2]); cur = q[-1]
    return np.vstack(P)
def centro(*paths): P = np.vstack([punti(p.get("d")) for p in paths]); return [round(float(v)) for v in (P.min(0) + P.max(0)) / 2]
def linea(path, base, cima, n=10):
    """la linea di mezzo di uno stelo, dalla base alla cima, ad altezze regolari: quella che serve ad arcoStelo"""
    P = punti(path.get("d")); m = np.zeros((2000, 2000), np.uint8); cv2.fillPoly(m, [np.round(P).astype(np.int32)], 1); out = []
    for y in np.linspace(base, cima, n): x = np.nonzero(m[int(round(y))])[0]; out.append([round(float(x.mean()), 1), round(float(y), 1)])
    return out
def mezzo(path, base, punta, n=9):
    """la linea di mezzo di una foglia che va in qualunque direzione: il contorno si divide in due lati, tra base e punta, e si fa la media"""
    P = punti(path.get("d")); a, b = [int(np.hypot(*(P - q).T).argmin()) for q in (base, punta)]; P = np.roll(P, -a, 0); b = (b - a) % len(P)
    def passi(L): l = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(L, axis=0).T))]); x = np.linspace(0, l[-1], n); return np.stack([np.interp(x, l, L[:, 0]), np.interp(x, l, L[:, 1])], 1)
    return [[round(float(v), 1) for v in p] for p in (passi(P[:b + 1]) + passi(np.vstack([P[b:], P[:1]])[::-1])) / 2]
# --- colori degli stati: ogni colore scivola verso una tinta, tenendo quanto è chiaro o scuro
STATI = {   # tinta di foglie e steli, quanto ci va vicino (0-1), luce · poi lo stesso per i fiori chiari
    "assetata": (("#A3A67C", .45, 1), ("#EDE3C4", .35, 1)), "appassita": (("#A89A66", .82, 1.02), ("#D9C49A", .8, .94)),
    "zuppa": (("#8FA46A", .4, .97), ("#E6E6C8", .35, .98)), "fradicia": (("#A89F55", .75, 1), ("#CDBE8C", .75, .9)),
    "secca": (("#B39B70", .95, 1.22), ("#C2A477", .95, .8)), "marcita": (("#6F6843", .95, .66), ("#7D6A4C", .95, .5)) }
PETALI = {  # fiori colorati (rosa, rossi, viola): si spengono verso il bruno
    "assetata": ("#D99AA8", .4, 1), "appassita": ("#B98A86", .72, .97), "zuppa": ("#D98FA6", .3, .97), "fradicia": ("#A9807A", .66, .94), "secca": ("#B79880", .88, 1), "marcita": ("#6B5650", .92, .6) }
rgb = lambda h: [int(h[i:i + 2], 16) for i in (1, 3, 5)]; lum = lambda c: .3 * c[0] + .59 * c[1] + .11 * c[2]
def tinta(h, t):
    c, b = rgb(h), rgb(t[0]); k = min(lum(c) * t[2] / lum(b), 255 / max(b)); return "#%02X%02X%02X" % tuple(max(0, min(255, round(c[i] * (1 - t[1]) * t[2] ** .5 + b[i] * k * t[1]))) for i in range(3))
TETTO = {"secca": 190, "marcita": 120}   # quanto può essere chiaro al massimo il colore di foglie e steli (non dei fiori): un verde lime, seccando, non deve diventare giallo acceso
PAVIMENTO = {"appassita": 82, "secca": 112}   # e quanto può essere scuro al minimo: una foglia verde bottiglia, seccando, diventa marrone chiaro e non quasi nera
def spento(h, stato):
    c = rgb(h); l = lum(c); m = TETTO.get(stato, 999); p = PAVIMENTO.get(stato, 0); k = (m - 30 + 30 * (l - m + 30) / (285 - m)) / l if l > m - 30 else (p - (p - l) * .45) / l if l < p else 1; return "#%02X%02X%02X" % tuple(min(255, round(v * k)) for v in c)
def chiaro(h): r, g, b = rgb(h); return min(r, g, b) > 180 or (r > 220 and g > 190)   # petali bianchi e spadici, non foglie
def petalo(h): r, g, b = rgb(h); return b > g + 60 or r > g + 25 and (b > .85 * g or r > 235)   # anche i viola e i blu, il rosso corallo delle venature e i fiori arancioni
FRUTTI = {  # frutti arancioni o gialli: si spengono restando caldi, verso il cuoio e poi il marrone
    "assetata": ("#E0A050", .3, 1), "appassita": ("#C08A48", .65, .93), "zuppa": ("#E8A840", .2, .97), "fradicia": ("#B98A3E", .6, .88), "secca": ("#A07444", .85, .8), "marcita": ("#5E4632", .92, .5) }
def tabella(nome, svg, altri=(), frutti=()):
    cs = sorted(set(re.findall(r'fill="(#[0-9A-F]{6})"', open(svg).read())) | set(altri))
    return f"const {nome}_C = {{\n" + ",\n".join("  %s: { %s }" % (s, ", ".join(f'"{c}":"{tinta(c, FRUTTI[s]) if c in frutti else tinta(c, F) if chiaro(c) else tinta(c, PETALI[s]) if petalo(c) else spento(tinta(c, V), s)}"' for c in cs)) for s, (V, F) in STATI.items()) + " };"
