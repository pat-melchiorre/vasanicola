/* ===================== FIORI SUL PERCORSO =====================
   Fiorellini e piantine colorate tra una casella e l'altra. Sono "buoni": non si toccano, non si estirpano,
   non danno premi. Servono solo a far sembrare il percorso un prato e non una pista.
   Non c'è niente da salvare: ogni casella ha sempre gli stessi fiori, scelti da un numero fisso (la sua posizione).
   Occupano uno dei posti delle erbacce (vedi flowerSide), che resta chiuso alle erbacce: così non si coprono mai. */

// look = come si disegna; c = colore dei petali, d = colore del centro o del dettaglio
const FLOWERS = [
  { look:"daisy",  c:"#FFFFFF", d:"#F2C230" },   // 0 margherita
  { look:"tulip",  c:"#E8505B", d:"#C23A45" },   // 1 tulipano rosso
  { look:"tulip",  c:"#F2A93B", d:"#D88A1F" },   // 2 tulipano arancio
  { look:"poppy",  c:"#E4483E", d:"#3B2A2A" },   // 3 papavero
  { look:"forget", c:"#6FA8E8", d:"#F7E07A" },   // 4 nontiscordardimé
  { look:"bell",   c:"#9B7FE0", d:"#7C61C4" },   // 5 campanula
  { look:"spike",  c:"#A988D8", d:"#8A68BE" },   // 6 lavanda
  { look:"daisy",  c:"#F7A8C4", d:"#F2C230" },   // 7 margherita rosa
  { look:"sprout", c:"#7DBB55", d:"#5E9A3C" }    // 8 germoglio
];
// Fiori tipici di ogni zona (indici in FLOWERS), come per le erbacce
const ZONE_FLOWERS = {
  z1:[0, 4, 8, 1],   // Casa tua
  z2:[3, 6, 0, 2],   // Mediterraneo
  z3:[8, 5, 4, 0],   // Giungla in salotto
  z4:[1, 2, 7, 3],   // Fiori da balcone
  z5:[5, 4, 8, 0],   // Piante carnivore
  z6:[7, 1, 5, 0],   // Le dive di casa
  z7:[3, 2, 6, 8],   // Sassi viventi e grasse
  z8:[5, 4, 7, 1]    // Collezione rara
};
// I fiori prendono il posto di un'erbaccia: la fila bassa (row 1) da un lato della casella. Lì le erbacce non spuntano,
// così non si sovrappongono mai. Se in quel posto c'è già un'erbaccia (salvataggi vecchi), vince l'erbaccia e i fiori aspettano.
const FSLOT = { SIZE: [32, 42], SPREAD: 20 };
// Numero "casuale" ma sempre uguale per lo stesso seme
const fseed = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// Da che lato della casella i stanno i fiori (-1 sinistra, 1 destra), oppure null se lì non ce ne sono
function flowerSide(i){
  if (fseed(i) < .25) return null;   // una casella su quattro senza fiori: il prato non è una moquette
  const off = offOf(i), nx = STEPS[i + 1] && STEPS[i + 1].zone === STEPS[i].zone ? offOf(i + 1) : off;
  // il percorso va verso la casella dopo: i fiori stanno dalla parte opposta, così non sembrano sulla strada
  const pref = nx > off ? -1 : nx < off ? 1 : (fseed(i + .5) < .5 ? -1 : 1);
  return [pref, -pref].find(side => slotX(off, side, 7) !== null) ?? null;
}

// I fiori accanto alla casella i (off = suo spostamento nello zig-zag)
function flowersAt(i, off){
  const side = flowerSide(i); if (side === null) return "";
  if ((S.weeds || []).some(w => w.step === i && w.row === 1 && sideOf(w, off) === side)) return "";
  const pool = ZONE_FLOWERS[STEPS[i].zone] || FLOWERS.map((_, k) => k);
  const n = 1 + Math.floor(fseed(i + .3) * 3), cx = slotX(off, side, 7), y = 35 + WSLOT.ROWS[1] + 22;   // da 1 a 3 fiori, base allineata alle erbacce
  let out = "";
  for (let k = 0; k < n; k++) {
    const r = fseed(i * 10 + k), sp = FLOWERS[pool[Math.floor(r * pool.length)]];
    const dx = n === 1 ? 0 : (k / (n - 1) - .5) * 2 * FSLOT.SPREAD;
    const x = Math.max(-158 - off, Math.min(158 - off, cx + dx)), size = FSLOT.SIZE[0] + fseed(i * 10 + k + .2) * (FSLOT.SIZE[1] - FSLOT.SIZE[0]);
    out += `<span class="flower" style="left:calc(50% + ${x.toFixed(0)}px);top:${y + (k % 2 ? 4 : 0)}px;width:${size.toFixed(0)}px;height:${size.toFixed(0)}px;animation-delay:-${(r * 3).toFixed(2)}s" aria-hidden="true">${flowerSVG(sp)}</span>`;
  }
  return out;
}

// Disegno: viewBox 40x40, base a y 38
function flowerSVG(sp){
  const { c, d } = sp, stem = (h, bend = 0) => `<path d="M20 38Q${20 + bend} ${38 - h / 2} 20 ${38 - h}" stroke="#5E9A3C" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
  const leaf = (x, y, a, col = "#7DBB55") => `<path d="M0 0C-3 -3 -3 -8 0 -10C3 -8 3 -3 0 0Z" transform="translate(${x} ${y}) rotate(${a})" fill="${col}"/>`;
  let g = `<ellipse cx="20" cy="38.5" rx="7" ry="1.6" fill="#6b4a2e" opacity=".18"/>`;
  if (sp.look === "daisy") {
    g += stem(20, 2) + leaf(20, 34, -55) + leaf(20, 33, 50, "#6CAA48");
    g += [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<ellipse cx="20" cy="12" rx="2.3" ry="5" transform="rotate(${a} 20 17)" fill="${c}" stroke="#E7E1D3" stroke-width=".5"/>`).join("");
    g += `<circle cx="20" cy="17" r="3.4" fill="${d}"/>`;
  } else if (sp.look === "tulip") {
    g += stem(22, -1) + leaf(20, 37, -28) + leaf(20, 36, 30, "#6CAA48");
    g += `<path d="M13 12C13 20 15 23 20 23C25 23 27 20 27 12L23.5 15L20 10L16.5 15Z" fill="${c}"/><path d="M20 10L23.5 15L20 23C17 21 17 15 20 10Z" fill="${d}" opacity=".5"/>`;
  } else if (sp.look === "poppy") {
    g += stem(21, 3) + leaf(20, 35, -60);
    g += [0, 90, 180, 270].map(a => `<circle cx="20" cy="11.5" r="5.4" transform="rotate(${a + 45} 20 17)" fill="${c}"/>`).join("");
    g += `<circle cx="20" cy="17" r="2.6" fill="${d}"/>`;
  } else if (sp.look === "forget") {
    g += stem(14, -2) + `<path d="M20 30Q14 26 12 20M20 28Q26 25 28 19" stroke="#5E9A3C" stroke-width="1.4" fill="none"/>` + leaf(20, 36, -50) + leaf(20, 36, 50);
    [[20, 22], [12, 18], [28, 17]].forEach(([x, y]) => { g += [0, 72, 144, 216, 288].map(a => `<circle cx="${x}" cy="${y - 2.6}" r="2.2" transform="rotate(${a} ${x} ${y})" fill="${c}"/>`).join("") + `<circle cx="${x}" cy="${y}" r="1.3" fill="${d}"/>`; });
  } else if (sp.look === "bell") {
    g += `<path d="M20 38Q19 22 24 12Q28 9 30 12" stroke="#5E9A3C" stroke-width="1.6" fill="none" stroke-linecap="round"/>` + leaf(20, 36, -40) + leaf(20, 35, 45, "#6CAA48");
    [[30, 13, 10], [22, 18, -12]].forEach(([x, y, r]) => g += `<path d="M-4 0C-4 -4 -2 -6 0 -6C2 -6 4 -4 4 0L5 3L2 1.6L0 3.4L-2 1.6L-5 3Z" transform="translate(${x} ${y + 5}) rotate(${r})" fill="${c}"/><path d="M0 -6C2 -6 4 -4 4 0L5 3L2 1.6Z" transform="translate(${x} ${y + 5}) rotate(${r})" fill="${d}"/>`);
  } else if (sp.look === "spike") {
    [-14, 0, 14].forEach((a, k) => { const tx = 20 + Math.sin(a * Math.PI / 180) * 26, ty = 38 - Math.cos(a * Math.PI / 180) * 26;
      g += `<path d="M20 38L${tx.toFixed(1)} ${ty.toFixed(1)}" stroke="#7E9A6A" stroke-width="1.4"/>`;
      for (let j = 0; j < 4; j++) { const t = .62 + j * .12, x = 20 + (tx - 20) * t, y = 38 + (ty - 38) * t; g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="2" ry="2.8" fill="${(j + k) % 2 ? c : d}"/>`; } });
  } else {
    // germoglio: due foglie tonde e una terza che spunta
    g += stem(14) + `<path d="M20 26C14 26 9 22 9 16C15 16 20 20 20 26Z" fill="${c}"/><path d="M20 24C26 24 31 20 31 14C25 14 20 18 20 24Z" fill="${d}"/><path d="M20 24C18 20 19 16 21 14C22 17 22 21 20 24Z" fill="#9BD26B"/>`;
  }
  // i disegni occupano poco del riquadro: li ingrandisco tenendoli appoggiati alla base
  return `<svg viewBox="0 0 40 40"><g transform="translate(20 38) scale(1.45) translate(-20 -38)">${g}</g></svg>`;
}
