/* ===================== ERBACCE SUL PERCORSO =====================
   Col passare del tempo spuntano erbacce accanto alle caselle vicine a quella in corso.
   Crescono in tre stadi (germoglio, ciuffo, cespuglio). Tenendo premuto su un'erbaccia la estirpi
   e a volte ricevi una goccia (raramente due). Nessuna punizione: solo il premio e il piacere di tenere pulito.
   Stato salvato: S.weeds = [{ at, step, sp, dy, dx }], S.weedNext = quando spunta la prossima. */

const WEED = { MAX: 12, MIN_H: 8, MAX_H: 12, STAGE_H: [12, 36], HOLD: 550 };
// Premio per erbaccia, uguale per ogni stadio: 0 gocce nel 45% dei casi, 1 nel 45%, 2 nel 10% (in media 0,65)
const WEED_PRIZE = [[.45, 0], [.9, 1], [1, 2]];
// Zig-zag delle caselle (spostamento orizzontale in px, ripetuto dentro ogni zona): lo usa anche renderPath
const PATH_OFFSETS = [0, 52, 70, 30, -40, -64, -20];
// Posti per le erbacce intorno a una casella: due per lato (row 0 all'altezza della casella, row 1 più in basso).
// LIM = quanto lontano dal centro del percorso può stare un'erbaccia senza uscire da uno schermo di 360 punti;
// MIN = distanza minima dal centro della casella, così non la tocca mai.
const WSLOT = { DIST: 98, LIM: 136, MIN: 82, ROWS: [-12, 50] };   // le due file distano 62 px: più del cespuglio più grande (52)
// Erbacce vere. f = nome femminile (per "estirpata/estirpato"). look = come si disegna.
const WEEDS = [
  { name:"Acetosella", f:true,  look:"clover", c:"#8DBA4A", d:"#6E9A35", flower:"#F2C230" },
  { name:"Trifoglio",  f:false, look:"clover", c:"#5E9E45", d:"#4A8236", flower:"#F4F0E6" },
  { name:"Tarassaco",  f:false, look:"rosette", c:"#7FA843", d:"#638A30", flower:"#F2C230" },
  { name:"Gramigna",   f:true,  look:"grass",  c:"#9AB552", d:"#7A9638", flower:"#C9B77A" }
];
const HOUR = 3600000;
const weedStage = w => { const h = (now() - w.at) / HOUR; return h < WEED.STAGE_H[0] ? 0 : h < WEED.STAGE_H[1] ? 1 : 2; };

// Fa spuntare le erbacce maturate dall'ultima visita (anche più d'una, ognuna con la sua età)
function tickWeeds(){
  if (!S.onboarded) return;
  const rnd = () => (WEED.MIN_H + Math.random() * (WEED.MAX_H - WEED.MIN_H)) * HOUR;
  if (!Array.isArray(S.weeds)) S.weeds = [];
  if (!S.weedNext) { S.weedNext = now() + rnd(); save(); return; }
  let changed = false;
  while (S.weedNext <= now()) {
    if (S.weeds.length < WEED.MAX) { const w = spawnWeed(S.weedNext); if (w) S.weeds.push(w); }
    S.weedNext += rnd(); changed = true;
  }
  if (changed) save();
}
// Spostamento nello zig-zag della casella i (dipende dalla sua posizione dentro la zona)
const offOf = i => PATH_OFFSETS[STEPS.filter(s => s.zone === STEPS[i].zone).indexOf(STEPS[i]) % PATH_OFFSETS.length];
// Posizione orizzontale dell'erbaccia rispetto alla casella: tenuta dentro lo schermo; null se lì non c'è spazio
function slotX(off, side, dx){
  const abs = Math.max(-WSLOT.LIM, Math.min(WSLOT.LIM, off + side * (WSLOT.DIST + dx)));
  return Math.abs(abs - off) >= WSLOT.MIN ? abs - off : null;
}
// Vecchi salvataggi: le erbacce senza lato stavano dal lato opposto allo zig-zag
const sideOf = (w, off) => w.side || (off > 0 ? -1 : off < 0 ? 1 : (w.sp % 2 ? 1 : -1));
// Dove: in un posto libero accanto alle caselle vicine a quella in corso (le 4 prima e quella dopo)
function spawnWeed(at){
  const cur = STEPS.findIndex(s => !S.done.includes(s.id)), last = cur === -1 ? STEPS.length - 1 : cur;
  const free = [], dx = Math.round(Math.random() * 14);
  for (let i = Math.max(0, last - 4); i <= Math.min(STEPS.length - 1, last + 1); i++) {
    const off = offOf(i);
    [-1, 1].forEach(side => [0, 1].forEach(row => {
      if (slotX(off, side, dx) === null) return;
      if (S.weeds.some(w => w.step === i && sideOf(w, off) === side && (w.row || 0) === row)) return;
      free.push({ step: i, side, row });
    }));
  }
  if (!free.length) return null;
  const f = free[Math.floor(Math.random() * free.length)];
  return { at, ...f, sp: Math.floor(Math.random() * WEEDS.length), dx, dy: 0 };
}

// Le erbacce accanto alla casella i. off = spostamento orizzontale della casella nello zig-zag:
// l'erbaccia va dal lato opposto, così non copre mai la casella né la sua etichetta.
function weedsAt(i, off){
  if (!Array.isArray(S.weeds)) return "";
  return S.weeds.map((w, k) => [w, k]).filter(([w]) => w.step === i).map(([w, k]) => {
    const st = weedStage(w), sp = WEEDS[w.sp] || WEEDS[0];
    const x = slotX(off, sideOf(w, off), w.dx) ?? sideOf(w, off) * WSLOT.MIN, y = 35 + (w.row === undefined ? w.dy : WSLOT.ROWS[w.row] + (w.dy || 0));
    return `<button class="weed st${st}" data-weed="${k}" style="left:calc(50% + ${x}px);top:${y}px" aria-label="Erbaccia: ${sp.name.toLowerCase()}. Tieni premuto per estirparla">${weedSVG(sp, st)}</button>`;
  }).join("");
}

// Disegno: viewBox 40x40, base a y 36. Lo stadio decide quanti elementi e se c'è il fiore.
function weedSVG(sp, st){
  const { c, d } = sp, n = st + 1;
  let g = `<ellipse cx="20" cy="36.5" rx="${6 + st * 3}" ry="2" fill="#6b4a2e" opacity=".22"/>`;
  if (sp.look === "clover") {
    const tufts = [[20, 22, 0], [13, 26, -18], [27, 25, 18]].slice(0, n);
    tufts.forEach(([x, y, r]) => {
      g += `<path d="M20 36Q${(20 + x) / 2} ${(36 + y) / 2 + 2} ${x} ${y}" stroke="${d}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
      g += `<g transform="translate(${x} ${y}) rotate(${r})">${[0, 120, 240].map(a => `<path d="M0 0C-4.5 -3 -4.5 -8 0 -6.4C4.5 -8 4.5 -3 0 0Z" transform="rotate(${a})" fill="${a ? c : d}"/>`).join("")}</g>`;
    });
    if (st === 2) g += sp.flower === "#F4F0E6"
      ? `<path d="M20 36Q22 22 24 13" stroke="${d}" stroke-width="1.4" fill="none"/><circle cx="24" cy="12" r="4.2" fill="${sp.flower}"/><circle cx="23" cy="11" r="1.6" fill="#fff"/>`
      : `<path d="M20 36Q23 24 25 16" stroke="${d}" stroke-width="1.3" fill="none"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="25" cy="13.2" rx="1.4" ry="2.4" transform="rotate(${a} 25 15.5)" fill="${sp.flower}"/>`).join("")}`;
  } else if (sp.look === "rosette") {
    const ang = [-60, 60, -25, 25, -90, 90].slice(0, 2 + st * 2), len = 9 + st * 3;
    ang.forEach((a, k) => {
      g += `<path d="M0 0C${-2.5} ${-len * .3} ${-3.5} ${-len * .6} 0 ${-len}C1.5 ${-len * .8} 3 ${-len * .7} 2 ${-len * .55}C3.6 ${-len * .45} 3.4 ${-len * .3} 0 0Z" transform="translate(20 35) rotate(${a})" fill="${k % 2 ? c : d}"/>`;
    });
    if (st === 2) g += `<path d="M20 35V14" stroke="${d}" stroke-width="1.6"/><circle cx="20" cy="12" r="5.2" fill="${sp.flower}"/><circle cx="20" cy="12" r="2.2" fill="#E0A820"/>`;
  } else {
    const blades = [[20, 0], [16, -14], [24, 14], [13, -26], [27, 26]].slice(0, 1 + st * 2), h = 14 + st * 6;
    blades.forEach(([x, a], k) => {
      const tx = x + Math.sin(a * Math.PI / 180) * h, ty = 36 - Math.cos(a * Math.PI / 180) * h;
      g += `<path d="M${x - 1.6} 36Q${(x + tx) / 2 - 1} ${(36 + ty) / 2} ${tx} ${ty}Q${(x + tx) / 2 + 1.2} ${(36 + ty) / 2 + 2} ${x + 1.6} 36Z" fill="${k % 2 ? c : d}"/>`;
    });
    if (st === 2) g += `<path d="M20 36Q21 22 22 10" stroke="${d}" stroke-width="1.3" fill="none"/>${[0, 1, 2, 3].map(k => `<ellipse cx="${22.3 + (k % 2 ? 1.6 : -1.6) * 0.6}" cy="${11 + k * 2.6}" rx="1.2" ry="2.2" transform="rotate(${k % 2 ? 25 : -25} 22 ${11 + k * 2.6})" fill="${sp.flower}"/>`).join("")}`;
  }
  // gli stadi giovani hanno pochi elementi: li ingrandisco tenendoli appoggiati alla base, così si vedono anche da germogli
  const k = [1.7, 1.3, 1][st];
  return `<svg viewBox="0 0 40 40" aria-hidden="true"><g transform="translate(20 36) scale(${k}) translate(-20 -36)">${g}</g></svg>`;
}

// Estirpa: premio, piccola animazione, etichetta breve
function pullWeed(k, el){
  const w = S.weeds[k]; if (!w) return;
  const st = weedStage(w), sp = WEEDS[w.sp] || WEEDS[0], r = Math.random(), gain = WEED_PRIZE.find(([p]) => r < p)[1], o = sp.f ? "a" : "o";
  S.weeds.splice(k, 1); S.gocce += gain; save();
  const line = st === 0 ? `${sp.name} estirpat${o} sul nascere.` : st === 1 ? `${sp.name} estirpat${o}, appena in tempo!` : `${sp.name} estirpat${o}. Era diventat${o} un cespuglio!`;
  el?.classList.add("gone");
  navigator.vibrate?.(15);
  setTimeout(() => { render(); toast(gain ? `${line} <b>+${gain}</b> ${ILL.drop}` : line, !!gain); }, el ? 320 : 0);
}

/* Tieni premuto per estirpare. Se il dito si muove è uno scorrimento del percorso, e la presa si annulla. */
let weedHold = null;
document.addEventListener("pointerdown", e => {
  const b = e.target.closest(".weed"); if (!b || e.button > 0) return;
  weedHold = { b, x: e.clientX, y: e.clientY, t: setTimeout(() => { const h = weedHold; weedHold = null; h.b.classList.remove("pulling"); pullWeed(+h.b.dataset.weed, h.b); }, WEED.HOLD) };
  b.classList.add("pulling");
});
const stopWeed = hint => { if (!weedHold) return; clearTimeout(weedHold.t); weedHold.b.classList.remove("pulling"); weedHold = null;
  if (hint) toast("Tieni premuto sull’erbaccia per estirparla."); };
document.addEventListener("pointerup", () => stopWeed(true));
document.addEventListener("pointercancel", () => stopWeed(false));
document.addEventListener("pointermove", e => { if (weedHold && Math.hypot(e.clientX - weedHold.x, e.clientY - weedHold.y) > 10) stopWeed(false); });
document.addEventListener("contextmenu", e => { if (e.target.closest(".weed")) e.preventDefault(); });
// Da tastiera (Invio o spazio) non c'è pressione lunga: la estirpa subito
document.addEventListener("click", e => { const b = e.target.closest(".weed"); if (b && e.detail === 0) pullWeed(+b.dataset.weed, b); });
