/* ===================== DISEGNI PROVVISORI =====================
   Le piante di content2.js, disegnate con poche forme finché non arrivano le illustrazioni ricalcate. Per sostituirne una:
   si aggiunge la sua FLORA in flora.js e si toglie la riga da qui (se restano tutte e due vince questa).
   Ogni pezzo è [x, y, gradi, disegno, cede]: nasce in (x, y), sale di "gradi" dalla verticale e con la sete si piega verso terra
   di cede volte il normale (0: resta fermo). I colori di chi ha sete o marcisce li mettono il CSS e spenta(), come per i disegni semplici. */
const PROVV = (() => {
  const el = (cx, cy, rx, ry, c, r = 0) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c}"${r ? ` transform="rotate(${r} ${cx} ${cy})"` : ""}/>`;
  const p = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const filo = (d, c, w = 2) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const giro = (n, f, da = 0) => Array.from({ length: n }, (_, k) => f(da + k * 360 / n, k)).join("");
  const at = (x, y, html, r = 0, k = 1) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ""}${k !== 1 ? ` scale(${k})` : ""}">${html}</g>`;
  // foglia a cuore col gambo, alta h; foglia a goccia lunga l e larga w
  const cuore = (h, k, c, d, segno = "") => filo(`M0 0V${-h}`, d, 2) + at(0, -h, p("M0 5C-5 9 -14 6 -14 -3C-14 -12 -5 -18 0 -23C5 -18 14 -12 14 -3C14 6 5 9 0 5z", c) + p("M0 5C5 9 14 6 14 -3C14 -12 5 -18 0 -23z", d) + segno, 0, k);
  const goccia = (l, w, c, d) => p(`M0 0C${-w} ${-l * .3} ${-w} ${-l * .75} 0 ${-l}C${w} ${-l * .75} ${w} ${-l * .3} 0 0z`, c) + p(`M0 0C${w} ${-l * .3} ${w} ${-l * .75} 0 ${-l}z`, d);

  const ciclamino = (() => {
    const arg = filo("M-8 -3C-8 -9 -4 -13 0 -16C4 -13 8 -9 8 -3", "#A9CDB0", 2.4), f = (h, k) => cuore(h, k, "#3C8A57", "#2F7448", arg);
    const fiore = h => filo(`M0 0V${-h}`, "#B5566F", 2) + at(0, -h, [[-7, -34], [7, 34], [-4, -14], [4, 14]].map(([x, r]) => `<g transform="translate(${x * .5} 0) rotate(${r})">${goccia(17, 5.5, "#EE6FA3", "#DB4F8B")}</g>`).join("") + el(0, 1, 4, 3, "#A82E66"));
    return [[60, 86, -4, fiore(52), .5], [57, 86, -24, fiore(44), .7], [63, 86, 20, fiore(47), .7], [56, 86, -42, fiore(33), .8], [64, 86, 40, fiore(34), .8],
      [58, 86, -62, f(20, .8)], [62, 86, 62, f(20, .8)], [57, 86, -34, f(17, .85)], [63, 86, 34, f(17, .85)], [60, 86, 2, f(13, .85)], [54, 86, -84, f(13, .7), .4], [66, 86, 84, f(13, .7), .4]];
  })();
  const viola = (() => {
    const f = l => goccia(l, 7, "#57A75F", "#468F50");
    const faccia = (h, a, b) => filo(`M0 0V${-h}`, "#468F50", 2) + at(0, -h, el(-5.5, -6, 7, 7, a) + el(5.5, -6, 7, 7, a) + el(-7, 2, 6.6, 6, b) + el(7, 2, 6.6, 6, b) + el(0, 5, 7.4, 6.6, b) + el(-4, 1.5, 2.6, 2, "#43245E", 24) + el(4, 1.5, 2.6, 2, "#43245E", -24) + el(0, 5, 2.8, 3.4, "#43245E") + el(0, 1, 1.8, 1.6, "#FFF2B0"));
    return [[58, 86, -70, f(26), .4], [62, 86, 70, f(26), .4], [58, 86, -44, f(28)], [62, 86, 44, f(28)], [60, 86, -16, f(28)], [60, 86, 16, f(28)],
      [60, 86, 0, faccia(44, "#7E57C2", "#F6C945")], [57, 86, -30, faccia(38, "#8E6AD8", "#FFD95A")], [63, 86, 30, faccia(38, "#6B45B0", "#F6C945")], [56, 86, -58, faccia(28, "#7E57C2", "#FFD95A"), .6], [64, 86, 58, faccia(28, "#8E6AD8", "#F6C945"), .6], [60, 86, 4, faccia(20, "#6B45B0", "#FFD95A"), .5]];
  })();
  const pinguicula = (() => {
    const f = (l, w) => goccia(l, w, "#C5DE82", "#AECB67") + el(-w * .2, -l * .62, w * .18, l * .16, "#EAF5C4");
    const fiore = h => filo(`M0 0C-2 ${-h * .5} 2 ${-h * .8} 0 ${-h}`, "#8C9F55", 1.8) + at(0, -h, giro(5, r => `<g transform="rotate(${r})">${goccia(10, 4.6, "#B58BE0", "#9E70D0")}</g>`) + el(0, 0, 2.2, 2.2, "#fff"));
    return [[60, 84, -8, fiore(50), .8], [61, 84, 16, fiore(38), .8], [58, 85, -88, f(31, 8), .2], [62, 85, 88, f(31, 8), .2], [58, 85, -64, f(30, 8.6), .5], [62, 85, 64, f(30, 8.6), .5], [59, 86, -38, f(25, 8.6), .6], [61, 86, 38, f(25, 8.6), .6], [60, 87, 0, f(19, 8.4), .6]];
  })();
  const utricularia = (() => {
    const coniglio = h => filo(`M0 0C${h * .06} ${-h * .5} ${-h * .05} ${-h * .8} 0 ${-h}`, "#8AA860", 1.5) + at(0, -h, el(-2.2, -6, 1.8, 4.6, "#D8CCF4", -12) + el(2.2, -6, 1.8, 4.6, "#D8CCF4", 12) + el(0, 1.4, 5.8, 4.6, "#E6DEFA") + el(0, .2, 2, 1.5, "#F2C230") + el(0, 4.4, 3.6, 1.2, "#B39BE3"));
    const tappeto = Array.from({ length: 30 }, (_, k) => el(34 + (k * 37 % 53), 83 + (k * 13 % 5), 3.4, 2.2, k % 3 ? "#7DB84F" : "#99CC66", k * 47 % 60 - 30)).join("");
    return [[0, 0, 0, tappeto, 0], ...[[60, -2, 47], [50, -9, 40], [70, 9, 42], [43, -18, 31], [77, 18, 32], [55, -4, 29], [66, 5, 27], [38, -24, 21], [82, 24, 21]].map(([x, r, h]) => [x, 86, r, coniglio(h), 1.1])];
  })();
  const anthurium = (() => {
    const f = (h, k) => cuore(h, k, "#3A9458", "#2C7C48");
    const spata = h => filo(`M0 0V${-h}`, "#4E8F4A", 2.2) + at(0, -h, p("M0 5C-5 9 -13 6 -13 -3C-13 -11 -5 -16 0 -21C5 -16 13 -11 13 -3C13 6 5 9 0 5z", "#E8404A") + p("M0 5C5 9 13 6 13 -3C13 -11 5 -16 0 -21z", "#D02F3C") + el(1.5, -4, 2.2, 7.5, "#F8D766", 14));
    return [[59, 86, -12, f(38, .95)], [61, 86, 22, f(40, .95)], [60, 86, 4, spata(52)], [57, 86, -36, spata(45)], [63, 86, 42, spata(42)], [57, 86, -62, f(30, .95)], [63, 86, 64, f(28, .95)], [58, 86, -30, f(20, .9)], [62, 86, 30, f(18, .9)]];
  })();
  const stella = (() => {
    const ramo = (h, k) => filo(`M0 0V${-h}`, "#7C6A48", 3) + at(0, -h * .55, `<g transform="rotate(-74)">${goccia(20, 6.5, "#3F9455", "#327C45")}</g><g transform="rotate(74)">${goccia(20, 6.5, "#3F9455", "#327C45")}</g>`) +
      at(0, -h, giro(6, r => `<g transform="rotate(${r})">${goccia(21, 6.6, "#3F9455", "#327C45")}</g>`, 30) + giro(7, r => `<g transform="rotate(${r})">${goccia(19, 6, "#EA4335", "#CE2F28")}</g>`) + giro(5, r => `<g transform="rotate(${r})">${goccia(11, 4, "#F4604F", "#E0463A")}</g>`, 20) + [[-2.4, 0], [2.4, .6], [0, -2.6], [0, 2.8]].map(([x, y]) => el(x, y, 1.7, 1.7, "#F7D34C")).join(""), 0, k);
    return [[60, 86, 0, ramo(50, 1), .3], [57, 86, -38, ramo(37, .9), .5], [63, 86, 38, ramo(37, .9), .5]];
  })();
  const giada = (() => {
    const fo = (r, k = 1) => `<g transform="rotate(${r}) scale(${k})">${p("M0 1C-7 -3 -8 -13 0 -17C8 -13 7 -3 0 1z", "#D9705A")}${p("M0 0C-6 -3.4 -7 -12.4 0 -15.6C7 -12.4 6 -3.4 0 0z", "#6DB36A")}${p("M0 0C6 -3.4 7 -12.4 0 -15.6z", "#579C58")}</g>`;
    const ciuffo = k => giro(3, (_, i) => fo([-78, 78, 0][i], .9), 0) + fo(-38, 1) + fo(38, 1);
    const ramo = (h, k) => filo(`M0 2V${-h}`, "#9A7B58", 6 * k) + at(0, -h * .58, fo(-82, .85) + fo(82, .85)) + at(0, -h, ciuffo(), 0, k);
    return [[0, 0, 0, filo("M60 88C60 78 59 72 60 62", "#8A6C4B", 11), 0], [60, 66, -44, ramo(24, .95), .5], [60, 66, 44, ramo(24, .95), .5], [60, 64, -4, ramo(32, 1), .3], [59, 74, -82, ramo(20, .8), .4], [61, 74, 82, ramo(20, .8), .4]];
  })();
  const rosario = (() => {
    const perla = (x, y, r = 3.6, k = 0) => el(x, y, r, r, k % 2 ? "#6FB257" : "#82C267") + el(x - r * .3, y - r * .35, r * .3, r * .3, "#CDEBB4");
    const filoDi = (x, l, piega) => { const n = Math.round(l / 6.2); let s = filo(`M0 0C${piega} 3 ${piega} 8 ${piega} 12V${l}`, "#6E9A52", 1.3);
      for (let k = 1; k <= n; k++) { const y = k * l / n; s += perla(piega * Math.min(1, y / 12) + (k % 2 ? -2.4 : 2.4), y, 3.5, k); } return [x, 84, 0, s, 0]; };
    const cima = Array.from({ length: 34 }, (_, k) => { const a = k * 2.4, r = Math.sqrt(k / 34); return perla(60 + Math.cos(a) * r * 27, 82 - (1 - r * r) * 9 + Math.sin(a) * r * 3.5, 3.9, k); }).join("");
    return [filoDi(38, 30, -7), filoDi(46, 41, -6), filoDi(53, 27, -2), filoDi(60, 36, 1), filoDi(67, 43, 3), filoDi(75, 33, 6), filoDi(82, 25, 7), [0, 0, 0, cima, 0]];
  })();
  const platicerio = (() => {
    const corno = (k, s = 1) => `<g transform="scale(${s * k} ${k})">${p("M0 0C-4 -12 -7 -22 -5 -32C-9 -40 -17 -44 -21 -55C-14 -52 -9 -48 -5 -44C-5 -50 -8 -57 -6 -64C-1 -58 0 -51 1 -46C5 -51 11 -56 17 -60C16 -51 10 -43 6 -35C8 -24 6 -12 4 0z", "#7FAE84")}${p("M0 0C2 -14 3 -26 1 -46C5 -51 11 -56 17 -60C16 -51 10 -43 6 -35C8 -24 6 -12 4 0z", "#6A9A71")}</g>`;
    return [[59, 84, -14, corno(1)], [61, 84, 20, corno(.96, -1)], [57, 84, -54, corno(.84)], [63, 84, 58, corno(.84, -1)], [56, 85, -92, corno(.62), .3], [64, 85, 92, corno(.62, -1), .3],
      [0, 0, 0, p("M40 88C36 74 46 64 60 64C74 64 84 74 80 88C68 92 52 92 40 88z", "#A87B4C") + p("M60 64C74 64 84 74 80 88C74 90 67 91 60 91z", "#936839") + filo("M60 86V70M60 86C54 82 50 77 49 71M60 86C66 82 70 77 71 71", "#C29A6A", 1.6), 0]];
  })();
  const olmo = (() => {
    const nuvola = (w, h) => el(0, 0, w, h, "#3E8A4C") + Array.from({ length: Math.round(w * 1.5) }, (_, k) => { const a = k * 2.4, r = Math.sqrt(k / (w * 1.5)); return el(Math.cos(a) * r * w, Math.sin(a) * r * h - 1, 2.7, 1.9, ["#58A85F", "#6DBB6E", "#4A9855"][k % 3], k * 53 % 90 - 45); }).join("");
    return [[0, 0, 0, filo("M58 88C52 76 72 70 66 58C61 49 54 46 58 32", "#84654A", 9) + filo("M66 62C76 60 82 56 86 52M62 52C52 52 44 50 38 46M58 88C50 88 46 89 42 90M60 88C68 87 74 89 78 90", "#84654A", 4.6) + filo("M56 84C53 76 68 70 64 60", "#9C7C5C", 2.4), 0],
      [58, 30, 0, at(0, -4, nuvola(21, 12)), .2], [36, 44, 0, nuvola(17, 9), .2], [87, 50, 0, nuvola(17, 9), .2], [70, 42, 0, nuvola(13, 7), .2]];
  })();
  return { ciclamino, viola, pinguicula, utricularia, anthurium, stella, giada, rosario, platicerio, olmo };
})();
Object.entries(PROVV).forEach(([id, pezzi]) => { FLORA[id] = { draw: droop => pezzi.map(([x, y, a, html, cede = 1]) => {
  const giu = Math.max(-112, Math.min(112, a + (a < 0 ? -1 : 1) * 46 * droop * cede));   // mai oltre il bordo del vaso
  return `<g transform="translate(${x} ${y}) rotate(${r1(cede ? giu : a)})">${html}</g>`; }).join("") }; });
