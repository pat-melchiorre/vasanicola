/* ===================== GLI OSPITI DELLE PIANTE =====================
   Il catalogo degli animaletti dello Sfratto (js/sfratto.js): come sono fatti, come si mandano via, cosa c'è di vero.
   I disegni sono in codice, su un foglio 64x64, guardati dall'alto con la testa in su (il gioco li gira verso dove
   vanno). Quelli con side:1 sono di profilo, rivolti a destra (il gioco li specchia).
   Dentro i disegni: "lg" sono le zampe e "wg" le ali, che il CSS muove a scatti (due soli fotogrammi).
   I cattivi hanno le palpebre storte, i buoni sorridono: è l'indizio per riconoscerli, non c'è altro segno. */

// Occhi. mad: colore della palpebra, uno spicchio dell'occhio che scende verso il naso (solo i cattivi). iris: colore dell'iride
const oEyes = (x1, x2, y, r, { mad, iris = "#2b221d" } = {}) => [x1, x2].map((x, k) => { const s = k ? -1 : 1, R = r + .6, dx = R * .8;
  const out = [r1(x - s * dx), r1(y - R * .6)], inn = [r1(x + s * R), r1(y + .2)], [a, b] = k ? [inn, out] : [out, inn];
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${r1(x + s * r * .15)}" cy="${r1(y + (mad ? r * .15 : -r * .1))}" r="${r1(r * .52)}" fill="${iris}"/>` +
    (mad ? `<path d="M${a.join(" ")}A${r1(R)} ${r1(R)} 0 0 1 ${b.join(" ")}Z" fill="${mad}"/>` : ""); }).join("");
const oSmile = (x, y, w, c) => `<path d="M${x - w} ${y}q${w} ${r1(w * 1.1)} ${w * 2} 0" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/>`;
// Zampe: n paia attaccate ai fianchi (hw = mezza larghezza del corpo) attorno a (cx, cy), lunghe L. Quelle davanti puntano
// avanti, quelle dietro indietro. Si muovono a due gruppi alternati, come negli insetti veri.
function oLegs(cx, cy, { hw = 6, gap = 5, L = 12, c = "#333", w = 2.4, n = 3 } = {}){
  const g = ["", ""];
  for (let i = 0; i < n; i++) for (const s of [-1, 1]) {
    const f = (i / (n - 1)) * 2 - 1, y = cy + f * gap * (n - 1) / 2, x0 = cx + s * hw, ax = 1 - Math.abs(f) * .28;
    g[(i + (s > 0)) % 2] += `M${r1(x0)} ${r1(y)}L${r1(x0 + s * L * .55 * ax)} ${r1(y + f * L * .2 - 1.2)}L${r1(x0 + s * L * ax)} ${r1(y + f * L * .85)}`;
  }
  return g.map((d, k) => `<path class="lg${k ? " b" : ""}" d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join("");
}
// La stessa forma a destra e a sinistra
const oPair = s => `${s}<g transform="translate(64 0) scale(-1 1)">${s}</g>`;
const oAnt = (d, c, w = 2) => oPair(`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`);
const oShine = (x, y, rx = 3, ry = 5, a = 20) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${a} ${x} ${y})" fill="#fff" opacity=".45"/>`;

// --- I disegni ---
const OART = {
  afide: () => oLegs(32, 32, { hw: 8, gap: 7, L: 13, c: "#6d962b" }) + oAnt("M28 16C27 9 22 6 16 8", "#6d962b") + oAnt("M24 45L20 53", "#6d962b", 3)
    + `<path d="M32 13c7 0 10 6 12.5 14 2.8 9 2.5 25-12.5 25S16.7 36 19.5 27C22 19 25 13 32 13z" fill="#a9d455"/><path d="M18.3 35c-.5 9 3.5 17 13.7 17s14.2-8 13.7-17c-2.5 6-7.5 9-13.7 9s-11.2-3-13.7-9z" fill="#88b83d"/>`
    + oShine(26, 31, 2.6, 4.6, 14) + oEyes(27, 37, 20, 4, { mad: "#7fae38" }),

  formica: () => oAnt("M28 11C27 5 22 3 17 6L15 9", "#5b3524") + oLegs(32, 29, { hw: 4, gap: 5, L: 16, c: "#5b3524" })
    + `<ellipse cx="32" cy="48" rx="10" ry="12" fill="#7a4630"/><path d="M22.5 45c5 4 14 4 19 0M23 52c5 3.5 13 3.5 18 0" stroke="#5b3524" stroke-width="2" fill="none"/><circle cx="32" cy="35.5" r="3.2" fill="#5b3524"/><ellipse cx="32" cy="27.5" rx="6" ry="7.5" fill="#93583c"/><ellipse cx="32" cy="15" rx="11" ry="9.5" fill="#93583c"/><path d="M29 6.5l1.8-3M35 6.5l-1.8-3" stroke="#5b3524" stroke-width="2.2" stroke-linecap="round"/>`
    + oShine(28.5, 45, 2, 4) + oEyes(27, 37, 14.5, 4.2, { mad: "#74422c" }),

  ragnetto: () => oLegs(32, 32, { hw: 10, gap: 6.5, L: 12, c: "#b3362a", n: 4 })
    + `<path d="M32 13c9 0 16.5 9 16.5 21S41 53 32 53s-16.5-7-16.5-19S23 13 32 13z" fill="#e8574a"/><path d="M15.7 37c.8 9.5 7.5 16 16.3 16s15.5-6.5 16.3-16c-3.3 5.5-9.3 8-16.3 8s-13-2.5-16.3-8z" fill="#c43d32"/><ellipse cx="24" cy="36" rx="3.4" ry="5.4" fill="#8f251d"/><ellipse cx="40" cy="36" rx="3.4" ry="5.4" fill="#8f251d"/>`
    + oEyes(27, 37, 21.5, 4.2, { mad: "#c43d32" }),

  tripide: () => oLegs(32, 28, { hw: 5, gap: 6, L: 10, c: "#7b5a1c", w: 2.2 }) + oAnt("M29 9L24 2", "#7b5a1c")
    + oPair(`<path class="wg" d="M29 25C18 34 17 48 23 59 28 50 30 38 29 25z" fill="#efe3bd"/><path d="M27 30C21 38 20 48 23 57" stroke="#cdb981" stroke-width="1.4" fill="none"/>`)
    + `<path d="M32 21c5.5 0 7.5 5 7.5 13 0 11-3.5 21-7.5 26-4-5-7.5-15-7.5-26 0-8 2-13 7.5-13z" fill="#dfae3e"/><path d="M25 33h14M25 39h14M26 45h12M28 51h8" stroke="#ab7e24" stroke-width="2.4"/><ellipse cx="32" cy="14.5" rx="8" ry="8.5" fill="#a87a28"/>`
    + oEyes(28, 36, 13.5, 3.6, { mad: "#855f1c" }),

  // tone: [corpo, pieghe]. Il batuffolo non è bianco puro: si deve vedere sul bianco. Tre cocciniglie vere: cotonosa, del carminio (fico d'India), mezzo grano di pepe (olivo)
  cocciniglia: ([a, b] = ["#f3ddd2", "#d9b9aa"]) => { const c = "#cdc8b8", d = "#efece1", n = 12, ring = (k, f) => Array.from({ length: n }, (_, i) => { const t = i / n * 2 * Math.PI;
      return `<circle cx="${r1(32 + Math.cos(t) * 17)}" cy="${r1(35 + Math.sin(t) * 19 + k)}" r="${i % 2 ? 7.5 : 6}" fill="${f}"/>`; }).join("");
    return `${ring(2, c)}${ring(0, d)}<ellipse cx="32" cy="35" rx="16" ry="19" fill="${d}"/><ellipse cx="32" cy="36" rx="12.5" ry="16" fill="${a}"/><path d="M21 34c6 4 16 4 22 0M20.5 41c7 4 16 4 23 0M23 48c5 3 13 3 18 0" stroke="${b}" stroke-width="2.2" fill="none" stroke-linecap="round"/>${oEyes(27, 37, 26, 4, { mad: b })}`; },
  pepe: () => `<ellipse cx="32" cy="37" rx="21" ry="20" fill="#4a3226"/><path d="M12 34C12 22 21 14 32 14s20 8 20 20-9 17-20 17-20-5-20-17z" fill="#6e4a37"/><path d="M23 34v13M41 34v13M23 41h18" stroke="#8e6650" stroke-width="4" stroke-linecap="round" fill="none"/>` + oShine(21, 27, 2.6, 5, 35) + oEyes(27, 37, 23.5, 4, { mad: "#4a3226" }),

  // schiuma: prima si buca (un tocco), poi resta lei (secondo tocco)
  sputacchina: () => { const B = [[18,40,10],[46,40,10],[25,50,9],[39,50,9],[23,29,10],[41,29,10],[32,40,14]];
    return `<g fill="#bfd9e3">${B.map(([x, y, r]) => `<circle cx="${x}" cy="${y + 2}" r="${r}"/>`).join("")}</g><g fill="#eef7fa">${B.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g><g fill="none" stroke="#bfd9e3" stroke-width="1.6" stroke-linecap="round"><path d="M13 36a6 6 0 0 1 5-3M41 52a5 5 0 0 1-4 3M46 34a6 6 0 0 1 5 4M20 24a5 5 0 0 1 5-1"/></g><g fill="#fff"><circle cx="17" cy="42" r="2.6"/><circle cx="45" cy="46" r="2"/><circle cx="29" cy="52" r="2.2"/></g>${oEyes(27.5, 37.5, 37, 4.2, { mad: "#bfd9e3" })}`; },
  sputacchina2: () => oLegs(32, 34, { hw: 9, gap: 8, L: 10, c: "#6e4e2c" }) + `<path d="M32 12c9 0 15 7 15 15 0 12-8 24-15 31-7-7-15-19-15-31 0-8 6-15 15-15z" fill="#c69a63"/><path d="M17.8 33c5 4.5 23.4 4.5 28.4 0C44 43 38 52 32 58c-6-6-12-15-14.2-25z" fill="#a97d49"/><path d="M32 30v26M23 40l5 2M41 40l-5 2M26.5 47l3 1.5M37.5 47l-3 1.5" stroke="#7d5930" stroke-width="2" fill="none" stroke-linecap="round"/>` + oEyes(26, 38, 21, 4.6, { mad: "#a97d49" }),

  cimice: () => oAnt("M28 12L20 7 18 1", "#4d7a24") + oLegs(32, 34, { hw: 13, gap: 9, L: 12, c: "#4d7a24" })
    + `<path d="M32 13l17 9c4 2 3.5 7 2 10-1.5 12-9 22-19 27-10-5-17.5-15-19-27-1.5-3-2-8 2-10z" fill="#82ba46"/><path d="M12.7 28c10 5 28.6 5 38.6 0 0 1.5-.3 3-.8 4C40 37 24 37 13.5 32c-.5-1-.8-2.5-.8-4z" fill="#68a033"/><path d="M22 33h20L32 50z" fill="#9ccc5e"/><path d="M25 50h14c-2 4-4.5 7-7 9-2.5-2-5-5-7-9z" fill="#c4ab6c"/><ellipse cx="32" cy="14" rx="9" ry="7" fill="#82ba46"/>` + oEyes(27.5, 36.5, 13, 3.8, { mad: "#5c9029" }),

  // tone: [elitre, righe, petto]. Del rosmarino (verde a righe viola) e della menta (verde smeraldo)
  crisolina: (tone = ["#35ab72", "#8d43ad", "#24785a"]) => { const [a, b, c] = tone;
    return oAnt("M28 10L21 4", "#1f4d3c") + oLegs(32, 34, { hw: 13, gap: 9, L: 10, c: "#1f4d3c" }) + `<ellipse cx="32" cy="39" rx="17.5" ry="19.5" fill="${a}"/><g fill="none" stroke="${b}" stroke-width="3.4" stroke-linecap="round"><path d="M21 27c-3.5 8-2.5 18 3 26M27 24c-2 10-1.5 21 2 32"/><path d="M43 27c3.5 8 2.5 18-3 26M37 24c2 10 1.5 21-2 32"/></g><path d="M32 22v36" stroke="${c}" stroke-width="2"/>${oShine(22, 34, 2.6, 6, 14)}<path d="M18.5 24C18 13 24 9 32 9s14 4 13.5 15c-8 3.5-19 3.5-27 0z" fill="${c}"/>${oEyes(27, 37, 15.5, 4, { mad: "#1f4d3c" })}`; },

  oziorrinco: () => oAnt("M31 8L21 11 18 5", "#2f2925") + oLegs(32, 36, { hw: 10, gap: 9, L: 14, c: "#2f2925", w: 3 })
    + `<ellipse cx="32" cy="43" rx="15" ry="17.5" fill="#51473f"/><path d="M26 27c-2.5 10-2 21 1.5 31M38 27c2.5 10 2 21-1.5 31M32 26v34" stroke="#3a322c" stroke-width="2" fill="none"/><g fill="#c9a45a"><circle cx="22.5" cy="40" r="1.5"/><circle cx="29" cy="47" r="1.5"/><circle cx="41" cy="38" r="1.5"/><circle cx="36" cy="53" r="1.5"/><circle cx="24" cy="51" r="1.3"/></g><ellipse cx="32" cy="25" rx="10" ry="7.5" fill="#443b34"/><path d="M26 21l2.5-14c.6-3 6.4-3 7 0L38 21z" fill="#5d5249"/>` + oEyes(26.5, 37.5, 17.5, 4, { mad: "#3a322c" }),

  blatta: () => oAnt("M28 10C24 0 14-1 6 5", "#7e3b1c") + oLegs(32, 32, { hw: 9, gap: 10, L: 15, c: "#7e3b1c", w: 2.6 })
    + `<path d="M32 16c9 0 13 8 13 20S39 60 32 60 19 48 19 36s4-20 13-20z" fill="#b5602f"/><path d="M32 24v36M22 30c3 10 6 20 10 28M42 30c-3 10-6 20-10 28" stroke="#93481f" stroke-width="1.8" fill="none"/><path d="M19 22c0-9 6-14 13-14s13 5 13 14c-8 4-18 4-26 0z" fill="#8a4120"/><path d="M19 22c0-1.5.2-3 .6-4.3 7.5 3.3 17.3 3.3 24.8 0 .4 1.3.6 2.8.6 4.3-8 4-18 4-26 0z" fill="#d79a62"/>` + oEyes(27, 37, 13.5, 4, { mad: "#6d3016" }),

  // --- che volano ---
  moscerino: () => oPair(`<ellipse class="wg" cx="18" cy="36" rx="7" ry="15" transform="rotate(38 18 36)" fill="#c6dbe7"/>`) + oLegs(32, 34, { hw: 4, gap: 7, L: 15, c: "#3a3532", w: 1.8 }) + oAnt("M29 12C27 6 23 4 19 5", "#3a3532", 1.8)
    + `<ellipse cx="32" cy="41" rx="6" ry="14" fill="#5a524c"/><path d="M26.5 38h11M26.3 44h11.4M27.5 50h9" stroke="#3a3532" stroke-width="2"/><circle cx="32" cy="26" r="7" fill="#463f3a"/><circle cx="32" cy="17" r="8" fill="#5a524c"/>` + oEyes(28, 36, 16, 3.7, { mad: "#3a3532" }),

  moscabianca: () => oPair(`<g class="wg"><path d="M31 25C20 12 6 18 6 30c0 9 12 13 25 8z" fill="#b3c3b6"/><path d="M31 25C21 14.5 8.5 19.5 8.5 29.5c0 7.5 10.5 11 22.5 6.5z" fill="#eef3ee"/><path d="M31 35c-12-1-19 6-16 14 3 7 13 5 16-6z" fill="#b3c3b6"/><path d="M31 36.5c-10-.5-16 5-13.5 11.5C20 53.5 28.5 51.5 31 42z" fill="#eef3ee"/></g>`)
    + `<ellipse cx="32" cy="36" rx="5.5" ry="13" fill="#f2d873"/><path d="M27.5 35h9M27.5 41h9" stroke="#d6b745" stroke-width="2"/><circle cx="32" cy="19" r="8" fill="#f2d873"/>` + oEyes(28, 36, 18, 3.7, { mad: "#d6b745" }),

  farfallina: () => oPair(`<g class="wg"><path d="M31 31C28 14 14 5 5 9 0 22 13 36 31 35z" fill="#f4e9da"/><path d="M31 30C28 16 16 8.5 7.5 11.5 4 22 15 33.5 31 33z" fill="#a4714b"/><path d="M31 34c-13-1-22 8-18 18 4 7 15 3 18-10z" fill="#f4e9da"/><path d="M30.5 35.5c-11 0-18 7-15 14.5 3 5 12 2 15-9z" fill="#8b5c3b"/><circle cx="19" cy="47" r="3" fill="#3f2a1c"/><circle cx="19" cy="47" r="1.2" fill="#7fb7d6"/><path d="M15 52l-3 6" stroke="#8b5c3b" stroke-width="2" stroke-linecap="round"/></g>`)
    + oAnt("M30 15C28 8 24 4 20 3", "#4a3324") + `<ellipse cx="32" cy="36" rx="4.5" ry="14" fill="#4a3324"/><circle cx="32" cy="19.5" r="7.5" fill="#6b4a33"/>` + oEyes(28.2, 35.8, 18.5, 3.5, { mad: "#4a3324" }),

  // tone: [petto, addome, fasce delle ali]. Dell'olivo e della frutta (che ha le ali macchiate d'arancio)
  moscaolivo: (tone = ["#c98f3f", "#a8562c", "#8a7a5c"]) => { const [a, b, c] = tone;
    return oPair(`<g class="wg"><g transform="rotate(42 15 38)"><ellipse cx="15" cy="38" rx="8" ry="17" fill="#d6e6ee"/><path d="M8.5 47.5c1.5 4.5 4 7.5 6.5 7.5s5-3 6.5-7.5c-4-2-9-2-13 0z" fill="${c}"/><path d="M7.5 36c4.5-1.5 10.5-1.5 15 0" stroke="${c}" stroke-width="3" fill="none"/></g></g>`) + oLegs(32, 33, { hw: 6, gap: 7, L: 13, c: "#6e4318", w: 2 })
      + `<path d="M32 33c7 0 9 6 8 13-1 6-4 10-8 13-4-3-7-7-8-13-1-7 1-13 8-13z" fill="${b}"/><path d="M24.5 41c4 2 11 2 15 0M25 47.5c4 2 10 2 14 0" stroke="#4a2614" stroke-width="2.4" fill="none"/><ellipse cx="32" cy="28" rx="9" ry="8.5" fill="${a}"/><path d="M28.5 22v10M32 21v11M35.5 22v10" stroke="#6e4318" stroke-width="1.6"/><circle cx="32" cy="35.5" r="2.4" fill="#f7efd8"/><ellipse cx="32" cy="16" rx="10" ry="8" fill="#e0ad4e"/>${oEyes(26.5, 37.5, 15.5, 4.6, { mad: "#a87328", iris: "#a8322a" })}`; },

  // tone: [ali, segni, frangia]. Tignola dell'olivo (grigia) e minatrice degli agrumi (argentata, con un puntino nero)
  tignola: (tone = ["#b7b3a5", "#8b8677", "#d8d4c6"]) => { const [a, b, c] = tone;
    return oAnt("M29 13C26 6 20 4 14 7", b) + oPair(`<g class="wg"><path d="M32 17C22 24 11 41 11 55c7 4 16 2 21-4z" fill="${c}"/><path d="M32 17C22 24 13 39 12.5 51.5 19 54 27.5 52.5 32 47z" fill="${a}"/><path d="M25 32l4 3M19 42l6 3M23 47l3 2" stroke="${b}" stroke-width="2.6" stroke-linecap="round"/><circle cx="16" cy="50" r="2" fill="${b}"/></g>`)
      + `<ellipse cx="32" cy="34" rx="4.5" ry="13" fill="${b}"/><circle cx="32" cy="18" r="8" fill="${c}"/>${oEyes(28, 36, 17, 3.7, { mad: b })}`; },

  // --- di profilo, rivolti a destra ---
  lumaca: () => `<path d="M5 53c0-6 7-8 14-8h22c6 0 8-5 8-11 0-7 12-7 12 1 0 11-5 20-16 20H9c-2 0-4-.6-4-2z" fill="#f0d8b0"/><path d="M5 53c0-1.6.5-2.9 1.4-4 2 1.5 5 2 9 2h29c6 0 11-3 14-10-1.5 8-6 14-13.4 14H9c-2 0-4-.6-4-2z" fill="#d3b485"/>
    <circle cx="24" cy="30" r="19" fill="#b9702f"/><circle cx="24" cy="28.5" r="17.5" fill="#d18a45"/><path d="M39 31c0 8-6.5 13-14 13S11.5 38 11.5 31 17 19.5 24 19.5s10.5 5 10.5 10S30.5 38 25.5 38 18 35 18 31s2.8-6 6-6 5 2.3 5 5" fill="none" stroke="#9a5a26" stroke-width="3.4" stroke-linecap="round"/>${oShine(14, 21, 2.6, 5, 40)}
    <path d="M52 31l-3-14M57 31l2-14" stroke="#f0d8b0" stroke-width="3.6" stroke-linecap="round"/>${oEyes(48.5, 59.5, 15, 4.4, { mad: "#d3b485" })}<path d="M55 42q2.5-2 5-.5" stroke="#9a7a4c" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
  // tone: [chiaro, scuro, macchie]. Verde per tutti; quello del geranio ha le righe rosa
  bruco: (tone = ["#97cd55", "#7ab33d", "#e4ee7c"]) => { const [a, b, c] = tone, seg = (x, k) => `<g class="lg${k ? " b" : ""}"><path d="M${x - 3} 50v5M${x + 3} 50v5" stroke="#4f7d22" stroke-width="3" stroke-linecap="round"/><circle cx="${x}" cy="42" r="9.5" fill="${k ? a : b}"/><circle cx="${x}" cy="37" r="2.4" fill="${c}"/></g>`;
    return seg(11, 1) + seg(21, 0) + seg(31, 1) + seg(41, 0) + `<path d="M48 25l-4-7M55 25l3-7" stroke="#4f7d22" stroke-width="2.6" stroke-linecap="round"/><circle cx="51" cy="36" r="12.5" fill="${a}"/><path d="M39.5 41c2 5 6.5 7.5 11.5 7.5s9.5-2.5 11.5-7.5c-3 2.5-7 3.5-11.5 3.5s-8.5-1-11.5-3.5z" fill="${b}"/>${oEyes(47.5, 57, 34, 4.4, { mad: b })}`; },

  // --- i buoni ---
  coccinella: () => oAnt("M28 9C27 4 23 2 19 3", "#33211e") + oLegs(32, 36, { hw: 14, gap: 9, L: 10, c: "#33211e" })
    + `<circle cx="32" cy="38" r="19.5" fill="#e8453a"/><path d="M12.7 41c1.4 9.5 9.5 16.5 19.3 16.5S49.9 50.5 51.3 41c-4.3 6-11.3 9-19.3 9s-15-3-19.3-9z" fill="#c4322a"/><path d="M32 19v38.5" stroke="#33211e" stroke-width="2.2"/><g fill="#33211e"><circle cx="22" cy="32" r="3.8"/><circle cx="42" cy="32" r="3.8"/><circle cx="19.5" cy="43.5" r="3.4"/><circle cx="44.5" cy="43.5" r="3.4"/><circle cx="26.5" cy="50" r="3"/><circle cx="37.5" cy="50" r="3"/></g><path d="M19 24C18 12 24 6 32 6s14 6 13 18c-7 3.5-19 3.5-26 0z" fill="#33211e"/>`
    + oEyes(27, 37, 14, 4.4) + oSmile(32, 20, 3.2, "#fff"),
  ape: () => oPair(`<g class="wg"><ellipse cx="15" cy="31" rx="14" ry="8" transform="rotate(24 15 31)" fill="#d8e9f2"/><ellipse cx="18" cy="42" rx="10" ry="6" transform="rotate(-14 18 42)" fill="#c3dae6"/></g>`) + oAnt("M28 9C27 3 22 2 18 4", "#4a3222")
    + `<path d="M32 55v6" stroke="#4a3222" stroke-width="3" stroke-linecap="round"/><ellipse cx="32" cy="43" rx="12.5" ry="15" fill="#f7c039"/><path d="M20 38.5c7 3.5 17 3.5 24 0l.4 5c-7.5 3.5-17.3 3.5-24.8 0zM20.6 48.5c6.5 3.3 16.3 3.3 22.8 0-.7 2-1.6 3.8-2.7 5.3-5 2-12.4 2-17.4 0-1.1-1.5-2-3.3-2.7-5.3z" fill="#4a3222"/><circle cx="32" cy="27" r="10" fill="#e6a527"/><circle cx="32" cy="15.5" r="10" fill="#f7c039"/>`
    + oEyes(27.5, 36.5, 14.5, 4.2) + oSmile(32, 20.5, 2.8, "#4a3222"),
  lombrico: () => { const d = "M32 12C43 20 21 27 32 36s2 14 0 21", p = (c, w, x = "") => `<path d="${d}" pathLength="100" fill="none" stroke="${c}" stroke-width="${w}"${x}/>`;
    return `<g class="wm"><g transform="translate(1.5 1)">${p("#d57f76", 12, ' stroke-linecap="round"')}</g>${p("#f0a298", 11, ' stroke-linecap="round"')}${p("#e08d83", 11, ' stroke-dasharray="1.6 6"')}${p("#f9cbc3", 11.5, ' stroke-dasharray="0 34 16 100"')}<circle cx="32" cy="12.5" r="9.5" fill="#f0a298"/>${oEyes(27.5, 36.5, 11, 4.2)}${oSmile(32, 17, 2.6, "#a8524a")}</g>`; },
  ragno: () => { const legs = k => [[-9, -14, -23, -20], [-13, -7, -28, -5], [-13, 3, -28, 8], [-9, 9, -21, 24]].map(([a, b, x, y], i) => (i % 2 === k) ? `M27 26L${32 + a} ${26 + b}L${32 + x} ${26 + y}` : "").join(""), leg = (k, s) => `<path class="lg${(k + s) % 2 ? " b" : ""}" d="${legs(k)}"/>`;
    return `<g fill="none" stroke="#5f4636" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">${leg(0, 0)}${leg(1, 0)}<g transform="translate(64 0) scale(-1 1)">${leg(0, 1)}${leg(1, 1)}</g></g><ellipse cx="32" cy="45" rx="13" ry="14" fill="#96735a"/><path d="M19.5 48c1.5 7 6.5 11 12.5 11s11-4 12.5-11c-3.5 3.5-7.5 5-12.5 5s-9-1.5-12.5-5z" fill="#785944"/><path d="M27 38l5 4 5-4M26.5 45l5.5 4 5.5-4" stroke="#c9a98c" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="24" r="11" fill="#85634c"/>${oEyes(27, 37, 21.5, 4.6)}<circle cx="28.5" cy="14.5" r="1.7" fill="#fff"/><circle cx="35.5" cy="14.5" r="1.7" fill="#fff"/>${oSmile(32, 28.5, 3, "#fff")}`; },
  crisopa: () => oAnt("M30 12C27 2 17-1 8 4", "#7fae3c", 1.8) + oPair(`<g class="wg"><path d="M31 24C22 10 6 14 3 26c4 10 18 13 28 7z" fill="#d6ecd0"/><path d="M31 33C19 30 8 38 9 50c7 5 18 0 22-12z" fill="#c1e0ba"/><path d="M29 27C20 21 12 21 6 25M28 31C20 31 13 33 8 30M28 37C21 38 15 43 13 49" stroke="#8fc07f" stroke-width="1.4" fill="none"/></g>`)
    + `<path d="M32 22c4 0 5 5 5 13s-2 18-5 24c-3-6-5-16-5-24s1-13 5-13z" fill="#a8d566"/><path d="M27.5 36h9M27.8 42h8.4M29 48h6" stroke="#83b142" stroke-width="1.8"/><circle cx="32" cy="17" r="8.5" fill="#a8d566"/>` + oEyes(27, 37, 15, 4.6, { iris: "#d69a1c" }) + oSmile(32, 21, 2.4, "#5c8a24"),
  sirfide: () => oPair(`<g class="wg"><ellipse cx="14" cy="35" rx="15" ry="7" transform="rotate(26 14 35)" fill="#d8e9f2"/></g>`) + oLegs(32, 30, { hw: 7, gap: 6, L: 9, c: "#5c4326", w: 2 })
    + `<path d="M32 34c9 0 13 6 12 13-1 8-6 13-12 13s-11-5-12-13c-1-7 3-13 12-13z" fill="#fbd04b"/><path d="M20 44c8 3 16 3 24 0M21 51c7 3 15 3 22 0" stroke="#33261c" stroke-width="4" fill="none"/><path d="M22.5 37.5c6 2.5 13 2.5 19 0" stroke="#33261c" stroke-width="2.4" fill="none"/><ellipse cx="32" cy="28" rx="9.5" ry="8.5" fill="#7d6a35"/><ellipse cx="32" cy="16" rx="12" ry="9.5" fill="#fbd04b"/>`
    + oEyes(25, 39, 14.5, 6, { iris: "#8a3a24" }) + oSmile(32, 21, 2.6, "#5c4326"),
  geco: () => { const leg = d => `<path d="${d}" stroke="#c7a673" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, foot = (x, y) => [[-3.5, -2], [0, -4], [3.5, -2]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="2.3" fill="#c7a673"/>`).join("");
    return `<path d="M32 42c1 9 13 7 12 14-.6 4-6 4-8 2" stroke="#c7a673" stroke-width="6" fill="none" stroke-linecap="round"/><g class="lg">${leg("M28 26L17 24 13 18")}${foot(13, 17)}${leg("M37 40L47 42 51 37")}${foot(51, 36)}</g><g class="lg b">${leg("M36 26L47 24 51 18")}${foot(51, 17)}${leg("M27 40L17 42 13 37")}${foot(13, 36)}</g>
      <path d="M32 18c8 0 10 7 9 15-.7 7-4 13-9 13s-8.3-6-9-13c-1-8 1-15 9-15z" fill="#dcbf8c"/><g fill="#b28c55"><circle cx="28" cy="29" r="2"/><circle cx="36" cy="32" r="2.2"/><circle cx="30" cy="37" r="1.8"/><circle cx="35" cy="40" r="1.5"/></g><path d="M32 3c8 0 11.5 6 10.5 12-1 5-5 7.5-10.5 7.5S22.5 20 21.5 15C20.5 9 24 3 32 3z" fill="#e6cc9c"/>${oEyes(24.5, 39.5, 10, 4.6)}${oSmile(32, 16.5, 4.5, "#8a6a3a")}`; },
  farfalla: () => oPair(`<g class="wg"><path d="M31 32C30 14 16 3 4 6 0 22 12 36 31 36z" fill="#3d2a22"/><path d="M30 31C28 18 19 10 10 10 8 22 16 32 30 33z" fill="#f5892f"/><circle cx="8.5" cy="12" r="2" fill="#fff"/><circle cx="6.5" cy="18.5" r="1.7" fill="#fff"/><path d="M31 35C16 34 7 44 12 54c6 7 17 1 19-13z" fill="#3d2a22"/><path d="M30 37C19 36.5 12 44 15 51c5 4 13 0 15-10z" fill="#f9a94d"/><circle cx="19" cy="47" r="2.4" fill="#3d2a22"/></g>`)
    + oAnt("M30 14C28 6 23 3 18 3", "#3d2a22") + `<ellipse cx="32" cy="37" rx="4.5" ry="15" fill="#3d2a22"/><circle cx="32" cy="19" r="8.5" fill="#5d4335"/>` + oEyes(27.8, 36.2, 17.5, 4) + oSmile(32, 23, 2.4, "#fff"),
  mosca: () => oPair(`<g class="wg"><ellipse cx="16" cy="39" rx="9" ry="17" transform="rotate(38 16 39)" fill="#d3e3ec"/><path d="M22 30C14 34 9 41 8 49" stroke="#a9c2d0" stroke-width="1.6" fill="none"/></g>`) + oLegs(32, 32, { hw: 7, gap: 8, L: 13, c: "#2f3338", w: 2.2 })
    + `<ellipse cx="32" cy="45" rx="10.5" ry="13" fill="#4a5a68"/><path d="M22 43c6 3 14 3 20 0M23 50c6 2.5 12 2.5 18 0" stroke="#33404b" stroke-width="2.2" fill="none"/><ellipse cx="32" cy="29" rx="10" ry="9" fill="#5e6a74"/><path d="M28 22v13M32 21v15M36 22v13" stroke="#3f4850" stroke-width="1.8"/><ellipse cx="32" cy="15.5" rx="12" ry="9.5" fill="#4c555d"/>` + oEyes(25.5, 38.5, 14, 6, { iris: "#c13a2c" }) + oSmile(32, 21, 2.8, "#fff"),
  sfinge: () => `<path d="M32 8V-4c0-3 4-4 5-1.5" stroke="#4d4036" stroke-width="1.8" fill="none" stroke-linecap="round"/>` + oAnt("M28 9C26 3 21 0 16 0", "#4d4036", 2.4) + oPair(`<g class="wg"><path d="M29 31C17 26 8 33 9 44c9 4 18-1 21-8z" fill="#f08c35"/><path d="M12 43c6 .5 12-2 16-6" stroke="#c96a1e" stroke-width="1.8" fill="none"/><path d="M30 23C20 14 7 11-2 15c4 11 17 18 32 16z" fill="#8b7a69"/><path d="M25 25C18 19 10 17 4 18M25 28.5C18 26 12 24.5 7 23" stroke="#5f5145" stroke-width="1.8" fill="none"/></g>`)
    + `<path d="M32 18c7 0 9 7 9 15 0 10-3 18-9 23-6-5-9-13-9-23 0-8 2-15 9-15z" fill="#a08d79"/><path d="M24.5 43c4.5 2 10.5 2 15 0-1.3 5-3.8 9.5-7.5 13-3.7-3.5-6.2-8-7.5-13z" fill="#3f342c"/><path d="M25 42.5l4.5 1.5M39 42.5l-4.5 1.5" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M28 53l-3 8M32 55v8M36 53l3 8" stroke="#3f342c" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="16.5" r="9.5" fill="#b5a28d"/>` + oEyes(27, 37, 14.5, 4.6) + oSmile(32, 21, 2.6, "#5f5145"),

  // --- i due guai grossi: arrivano nell'ultima ondata. Hanno un foglio loro (box) ---
  // gatto: entra di lato con la zampa tesa, il muso si vede solo quando è quasi arrivato al vaso
  // more: quanto è più lungo del disegno, per arrivare al bordo degli schermi larghi
  gatto: (more = 0) => `<path d="M${-more} 60H176c18 0 32 11 32 25s-14 25-32 25H${-more}z" fill="#ee9a4d"/><path d="M${-more} 97H202c-6 8-15 13-26 13H${-more}z" fill="#d27e34"/><path d="M106 60v18M126 60v22M146 60v18" stroke="#c96f2a" stroke-width="7" stroke-linecap="round"/><path d="M164 60h12c18 0 32 11 32 25s-14 25-32 25h-12c6-8 8-16 8-25s-2-17-8-25z" fill="#fbe3c4"/><g fill="#fff" stroke="#d9b48c" stroke-width="1.5" stroke-linejoin="round"><path d="M202 69l10 2-7 5z"/><path d="M206 81l11 3-11 4z"/><path d="M204 95l9 4-11 1z"/></g><path d="M200 77q-9 1-15 0M200 92q-9-1-15 0" stroke="#d9b48c" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <path d="M18 30L12-4 44 12zM86 30L92-4 60 12z" fill="#ee9a4d"/><path d="M22 20L19 5 33 12zM82 20L85 5 71 12z" fill="#f4b6a6"/><ellipse cx="52" cy="50" rx="43" ry="39" fill="#f2a65a"/><path d="M10 58c4 18 21 31 42 31s38-13 42-31c-9 11-24 17-42 17S19 69 10 58z" fill="#ee9a4d"/><path d="M52 13v13M40 15l3 11M64 15l-3 11" stroke="#c96f2a" stroke-width="5.5" stroke-linecap="round"/><ellipse cx="52" cy="66" rx="23" ry="15" fill="#fbe3c4"/><path d="M46 58h12l-6 6z" fill="#d9707a" stroke="#d9707a" stroke-width="2" stroke-linejoin="round"/><path d="M42 69q5 5 10 0 5 5 10 0" stroke="#7a4a2a" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M26 64l-17-3M26 70l-16 3M78 64l17-3M78 70l16 3" stroke="#fff" stroke-width="2" stroke-linecap="round"/>${oEyes(34, 70, 45, 10.5, { mad: "#d98a3f", iris: "#5f8f2c" })}<path d="M35.5 41v11M68.5 41v11" stroke="#1f1a16" stroke-width="3.6" stroke-linecap="round"/>`,
  piccione: () => `<g stroke="#e2707a" stroke-width="4" stroke-linecap="round" fill="none"><g class="lg"><path d="M54 78v16M54 94l8 2M54 94l-6 2"/></g><g class="lg b"><path d="M68 76v18M68 94l8 2M68 94l-6 2"/></g></g><path d="M32 46L2 58l4 14 32-8z" fill="#6f8193"/><path d="M4.5 66.5L6 72l32-8-1-5z" fill="#4f6071"/><path d="M92 24c8 20 4 48-26 56-24 5-42-8-40-26 10-10 28-6 42-20 6-6 16-12 24-10z" fill="#8fa3b5"/><path d="M92 24c8 20 4 42-18 52-8-12-10-26-4-40 5-7 13-13 22-12z" fill="#5f9f8b"/><path d="M96 44c1 13-6 25-22 32-3-5-5-9-6-14 12 0 22-6 28-18z" fill="#8a76b5"/><g class="wg2"><path d="M30 50c12-9 32-7 44 4-8 15-30 21-50 15 0-7 2-14 6-19z" fill="#a9b9c8"/><path d="M38 66c3-6 4-12 3-19M50 67c4-6 6-12 5-19" stroke="#4f6071" stroke-width="5" fill="none" stroke-linecap="round"/></g><circle cx="86" cy="19" r="15" fill="#7f93a6"/><path d="M99 15c7 0 13 3 14 7-4 2-10 3-15 2z" fill="#4a4340"/><path d="M98 14c4-2 8 0 8 3-3 2-6 2-9 1z" fill="#f4efe6"/><circle cx="89" cy="16" r="6" fill="#f08a2e"/><circle cx="90.5" cy="17" r="3" fill="#1f1a16"/><path d="M82.5 12.5A6.6 6.6 0 0 1 95.6 16z" fill="#66798b"/>`
};

/* --- Chi sono ---
   come: il gesto per mandarli via (vedi COME). s: quanto sono grandi sullo schermo. t: in quanti secondi arrivano alla pianta.
   m: quanto la rovinano, al secondo, quando ci sono sopra (la pianta parte da 100). many: quanti ne arrivano insieme.
   va: come si muovono (fila, salti, scatti, volo). hp: quanti gesti servono, se più di uno.
   I buoni: mangia = chi mangiano quando arrivano; cura = quanto fanno bene alla pianta; un = il nome con l'articolo.
   vero: la curiosità mostrata a fine partita. Devono essere fatti veri, controllati. */
const COME = {
  tap:    { t: "Schiaccia",    s: "un tocco",             l: "schiaccia",     h: "Si schiaccia con un tocco." },
  lancia: { t: "Lancia via",   s: "prendi e trascina",    l: "lancia via",    h: "Si prende e si trascina via." },
  scaccia:{ t: "Scaccia",      s: "passa il dito",        l: "passa il dito", h: "Si scaccia passandoci sopra il dito." },
  stacca: { t: "Stacca",       s: "tieni premuto",        l: "tieni premuto", h: "Si stacca tenendo premuto." },
  buono:  { t: "Lascia stare", s: "o perdi gocce",        l: "lascia stare" }
};
const VOLANTI = ["moscerino", "moscabianca", "farfallina", "moscaolivo", "moscafrutta", "tignola", "minatrice"];
const OSPITI = {
  afide:       { n: "Afide", come: "tap", s: 40, t: 7.5, m: 1.1, many: 3, vero: "Una femmina di afide nasce già incinta: per questo da tre diventano trecento." },
  formica:     { n: "Formica", come: "tap", s: 38, t: 6.5, m: .9, many: 4, va: "fila", vero: "Le formiche proteggono gli afidi per farsi dare la melata: un allevamento, con tanto di buttafuori." },
  ragnetto:    { n: "Ragnetto rosso", come: "tap", s: 34, t: 4.6, m: 1.5, many: 2, vero: "Il ragnetto rosso non è un insetto: è un acaro, parente dei ragni, e adora l’aria secca dei termosifoni." },
  tripide:     { n: "Tripide", come: "tap", s: 38, t: 6, m: 1.5, many: 2, va: "salti", vero: "Il tripide è lungo un millimetro e gratta le foglie, che diventano argentate." },
  sputacchina: { n: "Sputacchina", come: "tap", s: 50, t: 8, m: 1.8, hp: 2, h: "Si schiaccia in due tocchi.", vero: "La schiuma è la casa della sputacchina giovane: resta nascosta lì dentro finché non cresce." },
  blatta:      { n: "Blatta", come: "tap", s: 52, t: 4.4, m: 2.6, va: "scatti", vero: "Le blatte rosicchiano davvero le orchidee, di notte: radici, boccioli e fiori." },
  cocciniglia: { n: "Cocciniglia", come: "stacca", s: 46, t: 9, m: 1.9, vero: "La cocciniglia si stacca davvero a mano: cotton fioc, alcol e pazienza." },
  carminio:    { n: "Cocciniglia del carminio", come: "stacca", s: 46, t: 9, m: 1.9, art: () => OART.cocciniglia(["#c22a4a", "#8f1a34"]), vero: "Questa cocciniglia, schiacciata, è rosso vivo: è il carminio, il colorante E120 di caramelle e rossetti." },
  pepe:        { n: "Mezzo grano di pepe", come: "stacca", s: 44, t: 9, m: 1.9, vero: "La cocciniglia dell’olivo si chiama mezzo grano di pepe perché è identica. Meglio non verificare sulla carbonara." },
  lumaca:      { n: "Lumaca", come: "lancia", s: 62, t: 10, m: 3.4, side: 1, vero: "La lumaca ha migliaia di dentini sulla lingua. Va con calma, ma li usa tutti." },
  bruco:       { n: "Bruco", come: "lancia", s: 58, t: 8.5, m: 3.6, side: 1, vero: "Molti bruchi di giorno si nascondono nella terra e di notte mangiano. Più o meno come te col frigo." },
  brucogeranio:{ n: "Bruco dei gerani", come: "lancia", s: 56, t: 8.5, m: 3.6, side: 1, art: () => OART.bruco(["#a9cf6a", "#89b548", "#ee86ae"]), vero: "Il bruco dei gerani si infila nei boccioli e li mangia da dentro: il fiore non si apre più." },
  cimice:      { n: "Cimice", come: "lancia", s: 52, t: 7.5, m: 2.6, vero: "La cimice, se la schiacci, si vendica con la puzza. Per questo si accompagna fuori." },
  crisolina:   { n: "Crisolina del rosmarino", come: "lancia", s: 46, t: 7.5, m: 2.6, vero: "Si chiama Chrysolina americana ma è mediterranea: in America non l’hanno mai vista." },
  crisomenta:  { n: "Crisolina della menta", come: "lancia", s: 46, t: 7.5, m: 2.6, art: () => OART.crisolina(["#1fa38f", "#27b8a0", "#14685c"]), vero: "Questa crisolina mangia quasi solo menta e simili, e la trova dal profumo." },
  oziorrinco:  { n: "Oziorrinco", come: "lancia", s: 50, t: 8.5, m: 2.8, vero: "L’oziorrinco lavora di notte e non sa volare: al mattino trovi solo i bordi delle foglie smangiati." },
  moscerino:   { n: "Moscerino del terriccio", come: "scaccia", s: 36, t: 7, m: 1, many: 3, va: "volo", vero: "I moscerini del terriccio nascono nella terra sempre bagnata: se ci sono, stai annaffiando troppo." },
  moscabianca: { n: "Mosca bianca", come: "scaccia", s: 38, t: 7, m: 1, many: 4, va: "volo", vero: "La mosca bianca non è una mosca: è parente degli afidi, e vive sotto le foglie." },
  farfallina:  { n: "Farfallina dei gerani", come: "scaccia", s: 48, t: 7, m: 2.4, va: "volo", vero: "È l’unica farfalla diurna straniera d’Italia: è arrivata dal Sudafrica insieme ai gerani." },
  moscaolivo:  { n: "Mosca dell’olivo", come: "scaccia", s: 44, t: 6, m: 2.2, many: 2, va: "volo", vero: "La mosca dell’olivo mette un uovo per oliva: poi ci pensa la larva, da dentro." },
  moscafrutta: { n: "Mosca della frutta", come: "scaccia", s: 44, t: 6, m: 2.2, many: 2, va: "volo", art: () => OART.moscaolivo(["#d9d2bd", "#e6b04a", "#e08a3a"]), vero: "La mosca della frutta buca il fico d’India per metterci le uova. Le spine non la fermano." },
  tignola:     { n: "Tignola dell’olivo", come: "scaccia", s: 44, t: 7, m: 2, many: 2, va: "volo", vero: "La tignola fa tre generazioni l’anno: una mangia i fiori dell’olivo, una le olive, una le foglie." },
  minatrice:   { n: "Minatrice degli agrumi", come: "scaccia", s: 40, t: 7, m: 1.6, many: 3, va: "volo", art: () => OART.tignola(["#eef1ee", "#4c4a44", "#cfd8d2"]), vero: "La minatrice scava gallerie argentate dentro le foglie del limone. In Italia c’è dagli anni Novanta." },

  coccinella:  { n: "Coccinella", un: "una coccinella", come: "buono", s: 46, t: 7.5, mangia: ["afide", "cocciniglia", "carminio", "pepe", "moscabianca"], vero: "Una coccinella mangia anche 50 o 70 afidi al giorno. Gratis." },
  crisopa:     { n: "Crisopa", un: "una crisopa", come: "buono", s: 52, t: 7.5, va: "volo", mangia: ["afide", "cocciniglia", "carminio", "pepe", "tripide", "ragnetto", "moscabianca", "minatrice"], vero: "Da piccola una crisopa mangia più di 200 afidi. Poi cresce e passa al nettare." },
  sirfide:     { n: "Sirfide", un: "un sirfide", come: "buono", s: 46, t: 7, va: "volo", mangia: ["afide"], cura: 4, vero: "Il sirfide si traveste da vespa ma non punge, e le sue larve mangiano afidi." },
  ragno:       { n: "Ragno di casa", un: "un ragno di casa", come: "buono", s: 56, t: 8, mangia: [...VOLANTI, "formica"], vero: "Il ragno di casa mangia moscerini e zanzare: è l’unico coinquilino che pulisce." },
  geco:        { n: "Geco", un: "un geco", come: "buono", s: 74, t: 6.5, va: "scatti", mangia: "tutti", vero: "Il geco sta attaccato ai muri grazie a milioni di peli minuscoli sotto le dita." },
  ape:         { n: "Ape", un: "un’ape", come: "buono", s: 46, t: 7, va: "volo", cura: 9, vero: "In un solo viaggio un’ape visita decine di fiori, e rientra carica come dopo la spesa." },
  farfalla:    { n: "Farfalla", un: "una farfalla", come: "buono", s: 54, t: 8, va: "volo", cura: 8, vero: "Le farfalle sentono i sapori con le zampe: assaggiano il fiore atterrandoci sopra." },
  sfinge:      { n: "Sfinge colibrì", un: "una sfinge colibrì", come: "buono", s: 54, t: 6, va: "volo", cura: 9, vero: "La sfinge colibrì batte le ali circa 85 volte al secondo e beve il nettare senza posarsi." },
  lombrico:    { n: "Lombrico", un: "un lombrico", come: "buono", s: 52, t: 9.5, cura: 10, terra: 1, vero: "Il lombrico respira con la pelle, e le sue gallerie fanno respirare la terra." },
  // per le carnivore: qui l'ospite è il pranzo
  mosca:       { n: "Mosca", un: "il pranzo", come: "buono", s: 44, t: 6.5, va: "volo", pranzo: 10, vero: "La trappola della dionea scatta solo se la tocchi due volte in una ventina di secondi." },
  formicapranzo:{ n: "Formica", un: "il pranzo", come: "buono", s: 38, t: 6.5, many: 2, va: "fila", pranzo: 5, art: () => OART.formica(), vero: "Le carnivore mangiano più formiche che mosche: camminano, e nella trappola ci entrano da sole." },
  ragnopranzo: { n: "Ragno", un: "un aiutante", come: "buono", s: 54, t: 8, mangia: VOLANTI, cura: 5, art: () => OART.ragno(), vero: "Certi ragni vivono dentro gli ascidi della nepenthes e la aiutano a prendere le mosche." },

  // i guai grossi, uno per partita, nell'ultima ondata
  gatto:       { n: "Gatto", come: "tap", boss: 1, hp: 5, box: [222, 118], s: 214, m: 12, l: "respingi la zampa", h: "Si respinge toccando la zampa.", vero: "Per un gatto la terra del vaso è una lettiera. Qualche sasso sopra e cambia idea." },
  piccione:    { n: "Piccione", come: "scaccia", boss: 1, hp: 3, box: [118, 100], s: 112, m: 4, l: "passa il dito", h: "Si scaccia col dito, più volte.", vero: "I piccioni cercano semi nella terra e rametti per il nido. Il tuo vaso è un supermercato." }
};
const ospiteArt = (id, art) => { const o = OSPITI[id], [w, h] = o.box || [64, 64];   // art: un altro disegno al posto del suo
  return `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${(art || o.art || OART[id])()}</svg>`; };

/* --- Chi va da chi ---
   Prima i cattivi, poi (dopo la barra) i buoni. Solo abbinamenti veri: il parassita è un parassita di quella pianta.
   Le piante che non sono in elenco (quelle nuove, appena disegnate) prendono la lista di casa o quella da balcone. */
const OSPITI_DI = {
  basilico:     "afide lumaca moscabianca bruco cimice formica ragnetto | coccinella ape lombrico crisopa",
  pothos:       "moscerino cocciniglia ragnetto tripide formica afide | ragno coccinella crisopa",
  sansevieria:  "cocciniglia moscerino ragnetto tripide formica | ragno coccinella crisopa",
  menta:        "afide crisomenta moscabianca lumaca ragnetto bruco sputacchina | coccinella ape sirfide lombrico",
  zamioculcas:  "cocciniglia moscerino ragnetto afide formica | ragno coccinella crisopa",
  spatifillo:   "moscerino afide cocciniglia ragnetto tripide formica | ragno coccinella crisopa",
  olivo:        "moscaolivo pepe formica oziorrinco tignola sputacchina cimice | geco crisopa coccinella ape",
  lavanda:      "sputacchina afide crisolina formica moscabianca lumaca | ape farfalla sfinge coccinella",
  rosmarino:    "crisolina ragnetto sputacchina cocciniglia afide moscabianca | ape geco sfinge coccinella",
  ficodindia:   "carminio moscafrutta formica lumaca tripide cimice | ape geco coccinella",
  limone:       "minatrice afide cocciniglia formica oziorrinco lumaca ragnetto | ape coccinella crisopa geco",
  salvia:       "afide crisolina moscabianca lumaca ragnetto sputacchina | ape sfinge sirfide coccinella lombrico",
  monstera:     "tripide moscerino cocciniglia ragnetto afide formica | ragno coccinella crisopa",
  calathea:     "ragnetto moscerino tripide cocciniglia afide formica | ragno coccinella crisopa",
  orchidea:     "cocciniglia blatta tripide afide lumaca ragnetto moscerino formica | ragno coccinella crisopa",
  felce:        "cocciniglia moscerino afide lumaca tripide formica | ragno coccinella crisopa lombrico",
  tillandsia:   "cocciniglia formica afide ragnetto tripide | ragno coccinella crisopa",
  ficus:        "tripide cocciniglia ragnetto moscerino formica afide | ragno coccinella crisopa",
  geranio:      "farfallina brucogeranio afide moscabianca lumaca ragnetto formica | sfinge coccinella sirfide lombrico",
  petunia:      "afide moscabianca bruco tripide lumaca cimice | sfinge coccinella ape sirfide",
  dionea:       "afide lumaca ragnetto cocciniglia tripide | mosca formicapranzo coccinella crisopa",
  nepenthes:    "cocciniglia afide tripide ragnetto lumaca | mosca formicapranzo ragnopranzo coccinella",
  alocasia:     "ragnetto tripide moscerino cocciniglia afide formica | ragno coccinella crisopa",
  ciclamino:    "tripide afide oziorrinco ragnetto lumaca moscerino | coccinella lombrico crisopa",
  viola:        "afide lumaca bruco ragnetto cimice moscabianca | ape coccinella sirfide farfalla",
  pinguicula:   "afide cocciniglia lumaca tripide ragnetto | ragno coccinella crisopa",
  utricularia:  "afide lumaca tripide formica cocciniglia | ragno coccinella crisopa",
  anthurium:    "cocciniglia ragnetto tripide afide moscerino formica | ragno coccinella crisopa",
  stella:       "moscabianca moscerino cocciniglia ragnetto afide tripide | ragno coccinella crisopa",
  giada:        "cocciniglia formica ragnetto moscerino afide | ragno coccinella crisopa",
  rosario:      "cocciniglia afide moscerino formica ragnetto | ragno coccinella crisopa",
  platicerio:   "cocciniglia formica moscerino ragnetto tripide | ragno coccinella crisopa",
  olmo:         "afide cocciniglia ragnetto formica bruco lumaca | coccinella crisopa geco lombrico",
  _casa:        "cocciniglia moscerino ragnetto afide tripide formica | ragno coccinella crisopa",
  _balcone:     "afide lumaca formica cimice moscabianca bruco | coccinella ape lombrico geco"
};
function ospitiDi(plant){
  const [bad, good] = (OSPITI_DI[plant] || OSPITI_DI[PLANTS[plant].indoor ? "_casa" : "_balcone"]).split(" | ").map(x => x.split(" "));
  return { bad, good, boss: PLANTS[plant].indoor ? "gatto" : "piccione" };
}
