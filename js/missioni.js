/* --- Missioni giornaliere ---
   Tre al giorno. Premiano la cura giusta, non il fare tanto: "annaffia quando la terra è asciutta"
   sì, "annaffia 5 volte" no. Quelle non finite scadono e basta, nessuna penale.
   Stato in S.miss: { day, list:[{id, n, keys?}] }. (Cambio missione e settimanali tolti di proposito, 17/12.)
   Le altre parti dell'app avvisano con missEv("evento", chiave?) e qui si decide cosa conta. */

// ev: l'evento che le fa avanzare. uniq: conta una volta per chiave (piante diverse). reset: evento che azzera il conteggio.
// ok(): se oggi ha senso proporla (niente "strappa erbacce" senza erbacce).
const living = () => S.garden.filter(g => !g.dead).length;
const MISS = {
  asciutta: { t:"Annaffia 2 piante quando la terra è asciutta", n:2, ev:"waterOk", g:20, care:1, ok:() => living() >= 1 },
  dito:     { t:"Senti la terra con il dito a 2 piante diverse", n:2, ev:"feel", uniq:1, g:15, care:1, ok:() => living() >= 2 },
  difila:   { t:"Annaffia 3 volte di fila senza inzuppare la terra", n:3, ev:"waterOk", reset:"waterWet", g:25, care:1, ok:() => living() >= 2 },
  emergenza:{ t:"Cura una pianta in emergenza", n:1, ev:"cure", g:30, care:1, ok:() => S.garden.some(g => g.em && !g.dead) },
  perfetta: { t:"Finisci una lezione senza errori", n:1, ev:"perfect", g:20, ok:() => true },
  lezioni:  { t:"Completa 2 lezioni", n:2, ev:"lesson", g:20, ok:() => true },
  ripasso:  { t:"Fai un ripasso o un allenamento", n:1, ev:"review", g:15, ok:() => S.done.length > 0 },
  erbacce:  { t:"Strappa 3 erbacce dal percorso", n:3, ev:"weed", g:15, ok:() => (S.weeds || []).length >= 2 },
  turno:    { t:"Gioca un Turno di notte", n:1, ev:"sfida", g:20, ok:() => typeof sfidaOpen === "function" && sfidaOpen() },
};
const missOn = () => S.done.length > 0;   // dopo la prima lezione: prima c'è già abbastanza da capire
const pickOne = arr => arr[Math.floor(Math.random() * arr.length)];

// Missioni di oggi: se è cambiato il giorno se ne pescano di nuove
function missState(){
  const today = localDay(now());
  let M = S.miss;
  if (!M || M.day !== today) {
    const avail = Object.keys(MISS).filter(id => MISS[id].ok()), out = [];
    // almeno una di cura e una di studio, se ci sono: poi la terza a caso tra le restanti
    const care = avail.filter(id => MISS[id].care), study = avail.filter(id => !MISS[id].care);
    if (care.length) out.push(pickOne(care));
    if (study.length) out.push(pickOne(study));
    while (out.length < 3 && avail.some(id => !out.includes(id))) out.push(pickOne(avail.filter(id => !out.includes(id))));
    // la ricompensa resta una sorpresa: di solito gocce, ogni tanto (1 su 3) esperienza; mai tutte e tre esperienza
    const list = out.map(id => ({ id, n: 0, ...(Math.random() < 1 / 3 ? { xp: 1 } : {}) }));
    if (list.length && list.every(m => m.xp)) delete list[0].xp;
    M = S.miss = { day: today, list };
  }
  return M;
}

// Un evento dall'app: fa avanzare le missioni che lo aspettano e paga quelle finite
function missEv(ev, key){
  if (!missOn()) return;
  const M = missState(), won = [];
  const step = (m, D) => {
    if (m.n >= D.n) return;
    if (D.reset === ev) { m.n = 0; return; }
    if (D.ev !== ev) return;
    if (D.uniq) { m.keys = m.keys || []; if (key === undefined || m.keys.includes(key)) return; m.keys.push(key); }
    m.n++;
    if (m.n >= D.n) won.push(D);
  };
  const wonM = [];   // le missioni finite adesso (servono per sapere se pagano in gocce o in esperienza)
  M.list.forEach(m => { const before = won.length; step(m, MISS[m.id]); if (won.length > before) wonM.push(m); });
  ricEv(ev, key); won.forEach(() => ricEv("daily"));   // le ricerche ascoltano gli stessi eventi, più le missioni finite
  if (!won.length) { save(); return; }
  // esperienza: stesso numero delle gocce che avrebbe dato (20 XP sono circa una lezione)
  let g = 0, x = 0;
  wonM.forEach(m => { const D = MISS[m.id]; if (m.xp) x += D.g; else g += D.g; });
  S.gocce += g; S.xp += x;
  const ups = x ? settleLevel() : [];
  save();
  setTimeout(() => {
    const p = document.getElementById("missBox"); if (p) p.outerHTML = missBox();
    bump("#missBox"); if (g) bump("#pGocce"); if (x) bump("#pXp");
    toast(`Missione compiuta: ${[g && `<b>+${g}</b> ${ILL.drop}`, x && `<b>+${x}</b> ${ILL.sun}`].filter(Boolean).join(" ")}`, true);
    // se l'esperienza della missione fa salire di livello: la stessa festa di fine lezione
    if (ups.length) { const n = ups[ups.length - 1]; setTimeout(() => { levelUpFx(n, ups.map(levelReward).map(rewardText).filter(Boolean).join(" ")); const px = document.getElementById("pXp"); if (px) px.innerHTML = ILL.sun + levelInfo(S.xp).n; }, 1200); }
  }, 400);
}

// Le missioni sono post-it attaccati al frigo. Si aprono da una casella sul percorso, a destra, gemella di quella
// della Sfida a sinistra: un blocchetto di post-it che sporge dal bordo in alto, e il conto di quelle fatte.
// Il blocchetto di post-it della casella (disegnato da Pat)
const MISS_ART = `<svg viewBox="0 0 155 145" fill="none" aria-hidden="true"><g clip-path="url(#clip0_ms)"><g clip-path="url(#clip1_ms)"><rect x="27.4678" width="128" height="128" rx="16" transform="rotate(8 27.4678 0)" fill="#F8DD74"/><rect x="12.1455" y="9.17725" width="128" height="128" rx="16" transform="rotate(1 12.1455 9.17725)" fill="#99823A" fill-opacity="0.1"/></g><rect y="15.7744" width="128" height="128" rx="16" transform="rotate(-4 0 15.7744)" fill="#FFF1A8"/><rect x="17.3564" y="34.6094" width="64" height="8" rx="4" transform="rotate(-4 17.3564 34.6094)" fill="#99823A"/><rect x="17.3564" y="34.6094" width="16" height="8" rx="4" transform="rotate(-4 17.3564 34.6094)" fill="#5A470F"/><rect x="20.1465" y="74.5117" width="48" height="8" rx="4" transform="rotate(-4 20.1465 74.5117)" fill="#99823A"/><rect x="20.1465" y="74.5117" width="24" height="8" rx="4" transform="rotate(-4 20.1465 74.5117)" fill="#5A470F"/><rect x="18.751" y="54.5605" width="96" height="8" rx="4" transform="rotate(-4 18.751 54.5605)" fill="#99823A"/><rect x="18.751" y="54.5605" width="64" height="8" rx="4" transform="rotate(-4 18.751 54.5605)" fill="#5A470F"/><g clip-path="url(#clip2_ms)"><path d="M98.2386 119.737C109.257 118.967 117.565 109.41 116.795 98.391C116.024 87.3722 106.467 79.0643 95.4484 79.8349C84.4296 80.6054 76.1217 90.1625 76.8922 101.181C77.6627 112.2 87.2198 120.508 98.2386 119.737Z" fill="#EDBA3A"/><path d="M88.9097 101.009L94.9579 106.266L104.785 93.8841" stroke-width="5.33333" stroke-linecap="round" stroke-linejoin="round" stroke="white"/><path opacity="0.6" d="M88.1289 91.1474C89.9888 89.6413 90.886 87.6665 90.133 86.7365C89.3799 85.8066 87.2617 86.2737 85.4018 87.7798C83.5419 89.2859 82.6447 91.2607 83.3977 92.1907C84.1508 93.1206 86.269 92.6535 88.1289 91.1474Z" fill="white"/></g></g><defs><clipPath id="clip0_ms"><rect width="155" height="145" fill="white"/></clipPath><clipPath id="clip1_ms"><rect x="27.4678" width="128" height="128" rx="16" transform="rotate(8 27.4678 0)" fill="white"/></clipPath><clipPath id="clip2_ms"><rect width="40" height="40.0902" fill="white" transform="translate(75.4971 81.23) rotate(-4)"/></clipPath></defs></svg>`;
// tutte fatte: pillola bianca con il doppio check verde
const MS_ALLDONE = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M2.5 12.6l4.4 4.4L16 7.4M11.6 16.4l.6.6 9.3-9.6" fill="none" stroke="#2E8B48" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function missBox(){
  if (!missOn()) return "";
  const M = missState(), D = M.list.filter(m => m.n >= MISS[m.id].n).length, all = D === M.list.length;
  return `<button class="sfbox msbox${all ? " all" : ""}" id="missBox" data-miss="1" aria-label="Missioni di oggi: ${D} su ${M.list.length} fatte">
    <span class="sfill">${MISS_ART}</span><span class="mscount">${all ? MS_ALLDONE : `${D} / ${M.list.length}`}</span><span>Missioni</span></button>`;
}

// Icone disegnate per i post-it, nello stile delle altre illustrate dell'app (pieni, ombra in basso, un riflesso bianco)
// e nei toni del giallo/ambra del post-it: orologio = in corso, coccarda con la spunta = fatta, goccia ambra per il premio.
const MI_CLOCK = `<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path d="M7.5 6.5 4 10M24.5 6.5 28 10" stroke="#A8770C" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="17" r="11.5" fill="#D99A1B"/><path d="M4.6 18.5a11.5 11.5 0 0 0 22.8 0 11.5 11.5 0 0 1-22.8 0z" fill="#A8770C"/><circle cx="16" cy="17" r="8.2" fill="#FFF8DA"/><path d="M16 12v5.4l3.4 2.4" stroke="#6B4E0A" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="11" cy="10.5" rx="2.2" ry="1.2" transform="rotate(-35 11 10.5)" fill="#fff" opacity=".7"/></svg>`;
const MI_DONE = `<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><circle cx="16" cy="16" r="12" fill="#EDBA3A"/><path d="M4.1 17.6a12 12 0 0 0 23.8 0 12 12 0 0 1-23.8 0z" fill="#C9921A"/><path d="M11.2 16.4l3.4 3.4 6.4-7" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="10.4" cy="9.4" rx="2.6" ry="1.3" transform="rotate(-35 10.4 9.4)" fill="#fff" opacity=".6"/></svg>`;
// Barra di avanzamento come quella delle lezioni (.prog), con il conto scritto dentro
const mbar = (n, max) => `<div class="mbar" role="img" aria-label="${Math.min(n, max)} su ${max}"><i style="width:${Math.round(Math.min(n, max) / max * 100)}%"></i><span>${Math.min(n, max)} / ${max}</span></div>`;
// Il post-it: giallo, con la striscia in alto più scura (la parte adesiva, attaccata al frigo) separata da una linea netta:
// è la piega dove il foglio si stacca. Non ha lo spessore sotto delle card cliccabili: non si tocca. Ognuno storto a modo suo.
const PI_ROT = [-1.2, 1, .8, -.9];
function postIt(m, D, i){
  const done = m.n >= D.n;
  return `<div class="pit${done ? " done" : ""}" style="--pr:${PI_ROT[i % PI_ROT.length]}deg">
    <div class="ptop"><span>To do list:</span></div>
    <div class="pbody"><p>${esc(D.t)}</p><div class="pfoot">${mbar(m.n, D.n)}<span class="pico" aria-label="${done ? "Fatta" : "In corso"}">${done ? MI_DONE : MI_CLOCK}</span></div></div></div>`;
}
function openMissions(){
  const M = missState(), h = 23 - new Date().getHours();
  modal(`<div class="mhead"><h2>Missioni</h2><span>${h ? `Scadono tra ${h} ${h === 1 ? "ora" : "ore"}` : "Scadono tra poco"}${MI_CLOCK}</span></div>
    <div class="pits">${M.list.map((x, i) => postIt(x, MISS[x.id], i)).join("")}</div>
    ${ricSection()}
    <button class="btn" data-close="1">Meno male che ho i post-it</button>`);
}
document.addEventListener("click", e => { if (e.target.closest("[data-miss]")) { e.stopPropagation(); openMissions(); } }, true);
