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
  // foglia a goccia lunga l e larga w
  const goccia = (l, w, c, d) => p(`M0 0C${-w} ${-l * .3} ${-w} ${-l * .75} 0 ${-l}C${w} ${-l * .75} ${w} ${-l * .3} 0 0z`, c) + p(`M0 0C${w} ${-l * .3} ${w} ${-l * .75} 0 ${-l}z`, d);

  const titanopsis = (() => {
    // foglia a spatola: stretta alla base, larga e piena di verruche in punta
    const verruche = [[-4, -22], [0, -25], [4, -22], [-2, -19], [2.5, -18], [0, -21.5], [-5, -18.5], [5, -19]].map(([x, y], i) => el(x, y, 1.5, 1.5, i % 2 ? "#D8CCB2" : "#C4B292")).join("");
    const fo = k => `<g transform="scale(${k})">${p("M-2 0C-3 -10 -9 -15 -8 -22C-7 -28 7 -28 8 -22C9 -15 3 -10 2 0z", "#8DA597")}${p("M0 0V-26.5C4 -26.5 7.5 -25 8 -22C9 -15 3 -10 2 0z", "#77917F")}${verruche}</g>`;
    const petali = giro(12, r => `<g transform="rotate(${r})">${p("M0 0C-1.8 -3 -1.8 -8 0 -9.5C1.8 -8 1.8 -3 0 0z", r % 60 ? "#F2B134" : "#F7C948")}</g>`) + el(0, 0, 2.4, 2.4, "#E08A1E");
    return [[60, 85, -80, fo(1), .2], [60, 85, 80, fo(1), .2], [60, 85, -45, fo(1.05), .4], [60, 85, 45, fo(1.05), .4], [60, 85, -14, fo(1), .6], [60, 85, 16, fo(.95), .6], [60, 74, 0, petali, 0]];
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
  return { titanopsis, giada, rosario, platicerio, olmo };
})();
Object.entries(PROVV).forEach(([id, pezzi]) => { FLORA[id] = { draw: droop => pezzi.map(([x, y, a, html, cede = 1]) => {
  const giu = Math.max(-112, Math.min(112, a + (a < 0 ? -1 : 1) * 46 * droop * cede));   // mai oltre il bordo del vaso
  return `<g transform="translate(${x} ${y}) rotate(${r1(cede ? giu : a)})">${html}</g>`; }).join("") }; });
