/* ===================== FIORI SUL PERCORSO =====================
   Fiorellini e piantine colorate tra una casella e l'altra. Sono "buoni": non si toccano, non si estirpano,
   non danno premi. Servono solo a far sembrare il percorso un prato e non una pista.
   Non c'è niente da salvare: ogni casella ha sempre gli stessi fiori, scelti da un numero fisso (la sua posizione).
   Occupano uno dei posti delle erbacce (vedi flowerSide), che resta chiuso alle erbacce: così non si coprono mai. */

// Tre fiori per zona, tutti diversi e legati al tema della zona. look = come si disegna (flowerSVG), c/d = colori.
const FLOWERS = {
  z1:[ { name:"Viola del pensiero", look:"pansy",  c:"#8E6AD8", d:"#F2C230" },     // Casa tua: il davanzale
       { name:"Margherita",         look:"daisy",  c:"#FFFFFF", d:"#F2C230" },
       { name:"Germoglio",          look:"sprout", c:"#7DBB55", d:"#5E9A3C" } ],
  z2:[ { name:"Papavero",           look:"poppy",  c:"#E4483E", d:"#3B2A2A" },     // Mediterraneo
       { name:"Lavanda",            look:"spike",  c:"#A988D8", d:"#8A68BE" },
       { name:"Borragine",          look:"star",   c:"#5B8FE0", d:"#3B3B5C" } ],
  z3:[ { name:"Felce che si srotola", look:"fiddle", c:"#6FAE4E", d:"#4E8A35" },   // Giungla in salotto
       { name:"Anthurium",          look:"anthur", c:"#E2384A", d:"#F2D15C" },
       { name:"Monstera bambina",   look:"monst",  c:"#3E9A5A", d:"#2E7A45" } ],
  z4:[ { name:"Geranio",            look:"geran",  c:"#E8505B", d:"#C23A45" },     // Fiori da balcone
       { name:"Petunia",            look:"petun",  c:"#B95BC8", d:"#F7E3F7" },
       { name:"Tulipano",           look:"tulip",  c:"#F2A93B", d:"#D88A1F" } ],
  z5:[ { name:"Drosera",            look:"drose",  c:"#C9454F", d:"#F6F2E4" },     // Piante carnivore
       { name:"Dionea",             look:"dion",   c:"#86B84A", d:"#D9474F" },
       { name:"Sarracenia",         look:"sarra",  c:"#9DBF4E", d:"#B23A4A" } ],
  z6:[ { name:"Orchidea",           look:"orch",   c:"#F3A6CF", d:"#C2407F" },     // Le dive di casa
       { name:"Calla",              look:"calla",  c:"#FFFFFF", d:"#F2C230" },
       { name:"Begonia",            look:"bego",   c:"#F07A8E", d:"#F2C230" } ],
  z7:[ { name:"Cactus in fiore",    look:"cact",   c:"#6FA65A", d:"#F06C9B" },     // Sassi viventi e grasse
       { name:"Echeveria",          look:"echev",  c:"#9CC6B5", d:"#E9A0A8" },
       { name:"Lithops",            look:"lith",   c:"#C9B48A", d:"#F2E2A8" } ],
  z8:[ { name:"Stella alpina",      look:"edel",   c:"#F4F1E8", d:"#E2D69A" },     // Collezione rara
       { name:"Papavero blu",       look:"poppy",  c:"#5E9BE0", d:"#F2C230" },
       { name:"Campanula",          look:"bell",   c:"#9B7FE0", d:"#7C61C4" } ]
};
const FLOWERS_ALL = Object.values(FLOWERS).flat();

// I fiori prendono il posto di un'erbaccia: la fila bassa (row 1) da un lato della casella. Lì le erbacce non spuntano,
// così non si sovrappongono mai. Se in quel posto c'è già un'erbaccia (salvataggi vecchi), vince l'erbaccia e i fiori aspettano.
// Numero "casuale" ma sempre uguale per lo stesso seme
const fseed = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// Da che lato della casella i stanno i fiori (-1 sinistra, 1 destra), oppure null se lì non ce ne sono.
// Lato a caso (non sempre lo stesso rispetto al sentiero), purché ci sia posto.
function flowerSide(i){
  if (fseed(i) < .4) return null;   // circa 4 caselle su 10 senza fiori: il prato non è una moquette
  const off = offOf(i), pref = fseed(i + .5) < .5 ? -1 : 1;
  return [pref, -pref].find(side => slotX(off, side, 7) !== null) ?? null;
}

// Quale fiore (indice nella zona) per la casella i: mai lo stesso della casella prima, così non si ripetono in fila
function flowerPick(i, k){
  const n = (FLOWERS[STEPS[i].zone] || FLOWERS.z1).length;
  let p = Math.floor(fseed(i * 10 + k) * n);
  if (k === 0 && i > 0 && STEPS[i - 1].zone === STEPS[i].zone && flowerSide(i - 1) !== null && flowerPick(i - 1, 0) === p) p = (p + 1) % n;
  return p;
}

// I fiori accanto alla casella i (off = suo spostamento nello zig-zag)
function flowersAt(i, off){
  const side = flowerSide(i); if (side === null) return "";
  if ((S.weeds || []).some(w => w.step === STEPS[i].id && w.row === 1 && sideOf(w, off) === side)) return "";
  const pool = FLOWERS[STEPS[i].zone] || FLOWERS.z1;
  const n = fseed(i + .3) < .65 ? 1 : 2;   // quasi sempre uno solo, ogni tanto una coppia di fiori diversi
  const first = flowerPick(i, 0), cx = slotX(off, side, 7) + (fseed(i + .9) - .5) * 16;
  let out = "";
  for (let k = 0; k < n; k++) {
    const sp = pool[k ? (first + 1 + Math.floor(fseed(i + 2.1) * (pool.length - 1))) % pool.length : first];
    const r = fseed(i * 10 + k + .4), size = (k ? 24 : 32) + r * 12;   // il secondo è più piccolo: sembra nato dopo
    const dx = k ? side * (16 + fseed(i + 3.3) * 10) * (fseed(i + 4.4) < .5 ? -1 : 1) : 0;
    const x = Math.max(-158 - off, Math.min(158 - off, cx + dx)), y = 35 + WSLOT.ROWS[1] + 20 + (k ? 4 + r * 6 : fseed(i + 5.5) * 6);
    const flip = fseed(i * 3 + k) < .5 ? -1 : 1, tilt = ((fseed(i * 7 + k) - .5) * 12).toFixed(1);
    out += `<span class="flower" style="left:calc(50% + ${x.toFixed(0)}px);top:${y.toFixed(0)}px;width:${size.toFixed(0)}px;height:${size.toFixed(0)}px;--fl:${flip};--tilt:${tilt}deg;animation-delay:-${(r * 3).toFixed(2)}s" aria-hidden="true">${flowerSVG(sp)}</span>`;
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
  } else if (sp.look === "pansy") {
    g += stem(15, 1) + leaf(20, 36, -60) + leaf(20, 35, 55, "#6CAA48");
    g += `<circle cx="16" cy="14" r="5" fill="${c}"/><circle cx="24" cy="14" r="5" fill="${c}"/>`;
    g += `<circle cx="14.2" cy="20" r="4.2" fill="${d}"/><circle cx="25.8" cy="20" r="4.2" fill="${d}"/><circle cx="20" cy="22.5" r="4.6" fill="${d}"/>`;
    g += `<path d="M20 19.5L20 24M18 19.5L15.5 22M22 19.5L24.5 22" stroke="#4A3566" stroke-width=".9" stroke-linecap="round"/><circle cx="20" cy="18.8" r="1.6" fill="#4A3566"/>`;
  } else if (sp.look === "star") {
    g += stem(20, -3) + leaf(20, 35, -50, "#7EA35E") + leaf(20, 34, 45, "#6E9452");
    g += [0, 72, 144, 216, 288].map(a => `<path d="M20 15L17.4 8.6L20 5L22.6 8.6Z" transform="rotate(${a} 20 15)" fill="${c}"/>`).join("");
    g += `<path d="M18.4 15L20 10.5L21.6 15Z" fill="${d}"/><circle cx="20" cy="15" r="1.4" fill="${d}"/>`;
  } else if (sp.look === "fiddle") {
    g += `<path d="M20 38C20 29 21 21 25 16C29 11 27 6.5 23 7.5C20 8.5 21 12.5 24 11.5" stroke="${c}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    g += `<path d="M14 38C14 32 12 28 9.5 26C7 24 8 20.5 11 21.5C13 22.3 12.2 25 10.5 24.6" stroke="${d}" stroke-width="2.1" fill="none" stroke-linecap="round"/>`;
    g += [[20.3, 31, -1], [21, 26, 1], [22.5, 21, -1]].map(([x, y, sd]) => `<ellipse cx="${x + sd * 2.6}" cy="${y}" rx="2.6" ry="1.2" transform="rotate(${sd * -25} ${x} ${y})" fill="${c}"/>`).join("");
  } else if (sp.look === "anthur") {
    g += `<path d="M20 38Q19 30 20 22" stroke="#4E8A35" stroke-width="1.6" fill="none"/>` + `<path d="M0 0C-5 -3 -6 -11 0 -15C6 -11 5 -3 0 0Z" transform="translate(16 38) rotate(-38)" fill="#3E8A48"/>`;
    g += `<path d="M20 23C12.5 19 11 10.5 15 8C17.5 6.6 19.4 8 20 10C20.6 8 22.5 6.6 25 8C29 10.5 27.5 19 20 23Z" fill="${c}"/><path d="M15.5 10C17 9 18.5 10 19 11.5" stroke="#FFFFFF" stroke-width="1" fill="none" opacity=".5" stroke-linecap="round"/>`;
    g += `<path d="M20 15.5Q22 11 24.5 7.5" stroke="${d}" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
  } else if (sp.look === "monst") {
    g += `<path d="M20 38Q21 34 20 29" stroke="${d}" stroke-width="1.8" fill="none"/>`;
    g += `<path fill-rule="evenodd" fill="${c}" d="M20 30C10 28.5 6.5 19 11.5 11.5C14.5 7.5 19.5 8 20 12C20.5 8 25.5 7.5 28.5 11.5C33.5 19 30 28.5 20 30Z M15 17m-.9 0a.9 2.3 -40 1 0 1.8 0a.9 2.3 -40 1 0 -1.8 0Z M16.5 23.4m-.9 0a.9 2.3 -55 1 0 1.8 0a.9 2.3 -55 1 0 -1.8 0Z M25 17m-.9 0a.9 2.3 40 1 0 1.8 0a.9 2.3 40 1 0 -1.8 0Z M23.5 23.4m-.9 0a.9 2.3 55 1 0 1.8 0a.9 2.3 55 1 0 -1.8 0Z"/>`;
    g += `<path d="M20 12V29" stroke="${d}" stroke-width="1.1"/>`;
  } else if (sp.look === "geran") {
    g += stem(20, 2) + `<circle cx="13.5" cy="34" r="4.4" fill="#6CA348"/><circle cx="13.5" cy="34" r="2.4" fill="none" stroke="#4E7F33" stroke-width=".8"/><circle cx="26.5" cy="33" r="4" fill="#79B04F"/><circle cx="26.5" cy="33" r="2.2" fill="none" stroke="#4E7F33" stroke-width=".8"/>`;
    g += [[20, 14], [15.5, 16], [24.5, 16], [17, 11], [23, 11], [20, 18.6], [20, 9.4]].map(([x, y], k) => `<circle cx="${x}" cy="${y}" r="3.3" fill="${k % 2 ? d : c}"/><circle cx="${x}" cy="${y}" r=".9" fill="#FFE1A8"/>`).join("");
  } else if (sp.look === "petun") {
    g += stem(19, -2) + leaf(20, 35, -62, "#6CAA48") + leaf(20, 33, 58);
    g += [0, 72, 144, 216, 288].map(a => `<circle cx="20" cy="11.4" r="4.3" transform="rotate(${a} 20 15.5)" fill="${c}"/>`).join("");
    g += `<circle cx="20" cy="15.5" r="2.6" fill="${d}"/>` + [0, 72, 144, 216, 288].map(a => `<path d="M20 15.5V10.5" transform="rotate(${a} 20 15.5)" stroke="#7E2F8E" stroke-width=".7"/>`).join("") + `<circle cx="20" cy="15.5" r="1" fill="#F2C230"/>`;
  } else if (sp.look === "drose") {
    g += `<path d="M20 38Q21 24 19 10" stroke="#7E9A55" stroke-width=".9" fill="none"/><circle cx="19" cy="9.4" r="1.9" fill="${d}"/><circle cx="19" cy="9.4" r=".7" fill="#F2C230"/>`;
    g += [-62, -32, -8, 22, 52].map((a, k) => { const L = 11 + (k % 2) * 3, x = 20 + Math.sin(a * Math.PI / 180) * L, y = 37 - Math.cos(a * Math.PI / 180) * L;
      return `<path d="M20 37L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#A9B861" stroke-width="1.2"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="${c}"/>` + [0, 60, 120, 180, 240, 300].map(b => `<circle cx="${(x + Math.sin(b * Math.PI / 180) * 3.6).toFixed(1)}" cy="${(y - Math.cos(b * Math.PI / 180) * 3.6).toFixed(1)}" r=".75" fill="${d}"/>`).join(""); }).join("");
  } else if (sp.look === "dion") {
    const trap = (x, y, a, s) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M-6.5 0Q0 6.5 6.5 0Z" fill="${c}"/><path d="M-6 0Q0 4.6 6 0Z" fill="${d}"/><path d="M-6.5 -1Q0 -7.5 6.5 -1Z" fill="${c}"/><path d="M-6 -1Q0 -5.2 6 -1Z" fill="${d}" opacity=".85"/><path d="M-6.5 -1.4l-1 -1.4M-3.5 -4.6l-.6 -1.6M0 -5.6v-1.6M3.5 -4.6l.6 -1.6M6.5 -1.4l1 -1.4M-6.5 .4l-1 1.2M-3.5 3l-.5 1.4M0 3.6v1.4M3.5 3l.5 1.4M6.5 .4l1 1.2" stroke="${c}" stroke-width=".8" stroke-linecap="round"/></g>`;
    g += `<path d="M20 38Q16 32 13 26M20 38Q24 30 27 22" stroke="#7BA645" stroke-width="1.6" fill="none"/>` + trap(13, 24, -22, 1) + trap(27, 20, 18, 1.1);
  } else if (sp.look === "sarra") {
    g += [[14, 18, -6], [26, 14, 5], [20, 27, 0]].map(([x, h, a]) => `<g transform="rotate(${a} ${x} 38)"><path d="M${x - 1.3} 38L${x - 3.4} ${38 - h}L${x + 3.4} ${38 - h}L${x + 1.3} 38Z" fill="${c}"/><path d="M${x - 3.4} ${38 - h}L${x + 3.4} ${38 - h}L${x + 3} ${38 - h + 6}L${x - 3} ${38 - h + 6}Z" fill="${d}" opacity=".75"/><ellipse cx="${x + 1}" cy="${38 - h - 1.4}" rx="4.4" ry="2.4" fill="${d}"/></g>`).join("");
  } else if (sp.look === "orch") {
    g += `<ellipse cx="15" cy="36" rx="8" ry="2.8" fill="#3E7D45" transform="rotate(-12 15 36)"/><ellipse cx="25" cy="35.5" rx="7" ry="2.6" fill="#4E8F52" transform="rotate(14 25 35.5)"/>`;
    g += `<path d="M18 36Q16 20 23 12Q27 9 31 11" stroke="#6E8F4A" stroke-width="1.3" fill="none"/>`;
    g += [[22.5, 13.5, 1], [29.5, 13, .82], [17.5, 21, .9]].map(([x, y, sc]) => `<g transform="translate(${x} ${y}) scale(${sc})"><ellipse cx="-3.4" cy=".4" rx="3.4" ry="2.8" fill="${c}"/><ellipse cx="3.4" cy=".4" rx="3.4" ry="2.8" fill="${c}"/><ellipse cx="0" cy="-3" rx="2.2" ry="2.8" fill="${c}"/><ellipse cx="0" cy="2.6" rx="1.8" ry="1.6" fill="${d}"/><circle cx="0" cy="0" r=".9" fill="#F2C230"/></g>`).join("");
  } else if (sp.look === "calla") {
    g += stem(17, 1) + `<path d="M0 0C-5 -4 -5 -12 0 -16C5 -12 5 -4 0 0Z" transform="translate(18 38) rotate(-30)" fill="#4E9A55"/>`;
    g += `<path d="M13 10.5C17 8 25 7.5 28 10.5C25 13 23 18 20.5 22.5C19.6 18 16.5 13.5 13 10.5Z" fill="${c}" stroke="#DCD5C2" stroke-width=".6"/><path d="M20.5 21L21.6 13" stroke="${d}" stroke-width="2" stroke-linecap="round"/>`;
  } else if (sp.look === "bego") {
    g += `<path d="M20 38Q18 26 16 16M20 38Q22 28 24 14M20 38Q21 30 21 21" stroke="#8A4A4A" stroke-width="1" fill="none"/>`;
    g += `<path d="M20 37C13 37 9 33 11 29C13 26 18 28 20 32Z" fill="#5E9446"/><path d="M20 37C27 36 31 32 29 28.5C27 26 22 28 20 32Z" fill="#6CA352"/>`;
    g += [[16, 15], [24, 13], [21, 20.5]].map(([x, y]) => `<circle cx="${x - 1.8}" cy="${y}" r="2.8" fill="${c}"/><circle cx="${x + 1.8}" cy="${y}" r="2.8" fill="${c}"/><circle cx="${x}" cy="${y}" r="1" fill="${d}"/>`).join("");
  } else if (sp.look === "cact") {
    g += `<rect x="13" y="17" width="14" height="21" rx="7" fill="${c}"/><path d="M16.5 19V37M20 17.5V38M23.5 19V37" stroke="#4F8A42" stroke-width=".9"/>`;
    g += [[15, 23], [15, 30], [25, 22], [25, 29], [20, 26], [20, 33]].map(([x, y]) => `<path d="M${x - 1} ${y}h2M${x} ${y - 1}v2" stroke="#F4EBD0" stroke-width=".6"/>`).join("");
    g += [0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="20" cy="12.6" rx="1.7" ry="3.2" transform="rotate(${a} 20 15.5)" fill="${d}"/>`).join("") + `<circle cx="20" cy="15.5" r="1.5" fill="#F2C230"/>`;
  } else if (sp.look === "echev") {
    const lf = (a, L, col) => `<path d="M0 0C-3.4 -3 -3.8 -${L - 3} 0 -${L}C3.8 -${L - 3} 3.4 -3 0 0Z" transform="translate(20 36) rotate(${a})" fill="${col}"/><circle cx="${(20 + Math.sin(a * Math.PI / 180) * (L - .8)).toFixed(1)}" cy="${(36 - Math.cos(a * Math.PI / 180) * (L - .8)).toFixed(1)}" r=".9" fill="${d}"/>`;
    g += `<path d="M22 33Q27 20 31 15" stroke="#C98A8F" stroke-width="1" fill="none"/>` + [[31, 14.5], [29.3, 17.6], [27.6, 21]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.4" ry="1.9" fill="${d}"/>`).join("");
    g += [-78, 78, -52, 52].map(a => lf(a, 11, "#8DB8A6")).join("") + [-26, 26, 0].map(a => lf(a, 12, c)).join("");
  } else if (sp.look === "lith") {
    g += `<path d="M10.5 38C10.5 29 13.5 25 19.4 25L19.4 38Z" fill="${c}"/><path d="M20.6 38L20.6 25C26.5 25 29.5 29 29.5 38Z" fill="${c}"/>`;
    g += `<path d="M12.5 28C13.5 26.4 15.5 25.8 18.6 25.8L18.6 29C16 29 14 28.8 12.5 28Z" fill="${d}" opacity=".8"/><path d="M27.5 28C26.5 26.4 24.5 25.8 21.4 25.8L21.4 29C24 29 26 28.8 27.5 28Z" fill="${d}" opacity=".8"/>`;
    g += `<circle cx="14.5" cy="27.4" r=".5" fill="#8F7A55"/><circle cx="16.5" cy="27" r=".5" fill="#8F7A55"/><circle cx="24" cy="27.2" r=".5" fill="#8F7A55"/><circle cx="25.8" cy="27.6" r=".5" fill="#8F7A55"/>`;
    g += [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<ellipse cx="20" cy="19.6" rx="1.1" ry="2.6" transform="rotate(${a} 20 22)" fill="#F4D24A"/>`).join("") + `<circle cx="20" cy="22" r="1.2" fill="#E8B020"/>`;
  } else if (sp.look === "edel") {
    g += `<path d="M20 38Q19 28 20 19" stroke="#9DB08A" stroke-width="1.8" fill="none"/>` + leaf(20, 36, -58, "#A9B89A") + leaf(20, 34, 52, "#B7C4A8");
    g += [0, 51, 103, 154, 206, 257, 309].map(a => `<path d="M20 15L17.8 8.8Q20 5.5 22.2 8.8Z" transform="rotate(${a} 20 15)" fill="${c}" stroke="#D6D0BE" stroke-width=".6"/>`).join("");
    g += [[20, 15], [18.4, 14], [21.6, 14], [19, 16.5], [21, 16.5]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.25" fill="${d}"/>`).join("");
  } else {
    // germoglio: due foglie tonde e una terza che spunta
    g += stem(14) + `<path d="M20 26C14 26 9 22 9 16C15 16 20 20 20 26Z" fill="${c}"/><path d="M20 24C26 24 31 20 31 14C25 14 20 18 20 24Z" fill="${d}"/><path d="M20 24C18 20 19 16 21 14C22 17 22 21 20 24Z" fill="#9BD26B"/>`;
  }
  // i disegni occupano poco del riquadro: li ingrandisco tenendoli appoggiati alla base
  // l'ombra (la prima ellisse) sta ferma per terra; ondeggia solo la piantina (.fsw)
  const sh = g.indexOf("/>") + 2;
  return `<svg viewBox="0 0 40 40"><g transform="translate(20 38) scale(1.45) translate(-20 -38)">${g.slice(0, sh)}<g class="fsw">${g.slice(sh)}</g></g></svg>`;
}

/* ----- Quadratini del sentiero -----
   Tra una casella e l'altra, nello spazio vuoto sotto la casella, qualche quadratino grigio chiaro: a coppie
   (uno grande e uno piccolo in diagonale) o da solo. Fanno da "lastricato" del percorso, come le pietre
   sparse di un vialetto. Sempre gli stessi per la stessa casella (fseed), dal lato libero dello zig-zag.
   Non si toccano e non coprono niente: se la casella dopo ha un'erbaccia in alto proprio da quel lato, si saltano. */
const TILE_SHAPES = [
  [[0, 0, 24], [30, 28, 13]],    // grande, e piccolo in basso a destra
  [[0, 0, 24], [-28, 30, 13]],   // grande, e piccolo in basso a sinistra
  [[0, 0, 13]],                  // uno piccolo da solo
  [[0, 0, 20]]                   // uno medio da solo
];
function tilesAt(i, off, first){
  const fside = flowerSide(i), out = [];
  // lato libero: opposto ai fiori di questa casella se ci sono, sennò opposto allo zig-zag; la prima della zona va a destra (a sinistra c'è la Sfida)
  const main = first ? 1 : fside !== null ? -fside : off > 8 ? -1 : off < -8 ? 1 : (fseed(i + .7) < .5 ? -1 : 1);
  const blocked = side => (S.weeds || []).some(w => w.step === STEPS[i + 1]?.id && w.row === 0 && sideOf(w, offOf(i + 1)) === side);
  const cluster = (side, k, far) => {
    if (blocked(side)) return;
    const shape = TILE_SHAPES[Math.floor(fseed(i + k * .37 + .41) * TILE_SHAPES.length)];
    const ax = far ? 125 + fseed(i + k + .9) * 40 : 55 + fseed(i + k + .9) * 70;
    const x = Math.max(-170, Math.min(170, side * ax)) - off, y = (far ? 26 : 2) + Math.round(fseed(i + k + .13) * 16);
    shape.forEach(([dx, dy, s]) => out.push(`<span class="ptsq" style="left:calc(50% + ${Math.round(x + dx - s / 2)}px);top:calc(100% + ${y + dy}px);width:${s}px;height:${s}px;border-radius:${Math.round(s * .3)}px" aria-hidden="true"></span>`));
  };
  if (fseed(i + .23) > .15) cluster(main, 0, false);                        // quasi sempre uno vicino al sentiero
  if (!first && fseed(i + .57) > .5) cluster(-main, 1, true);               // a volte un altro più in là, dall'altro lato
  return out.join("");
}
