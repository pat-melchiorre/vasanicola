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
    M = S.miss = { day: today, list: out.map(id => ({ id, n: 0 })) };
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
  M.list.forEach(m => step(m, MISS[m.id]));
  ricEv(ev, key); won.forEach(() => ricEv("daily"));   // le ricerche ascoltano gli stessi eventi, più le missioni finite
  if (!won.length) { save(); return; }
  won.forEach(D => { S.gocce += D.g; });
  save();
  const tot = won.reduce((a, D) => a + D.g, 0);
  setTimeout(() => {
    const p = document.getElementById("missBox"); if (p) p.outerHTML = missBox();
    bump("#missBox"); bump("#pGocce");
    toast(`Missione compiuta: <b>+${tot}</b> ${ILL.drop}`, true);
  }, 400);
}

// Le missioni sono post-it attaccati al frigo. Si aprono da una casella sul percorso, a destra, gemella di quella
// della Sfida a sinistra: un blocchetto di post-it che sporge dal bordo in alto, e il conto di quelle fatte.
const MISS_ART = `<svg viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(9 50 55)"><path d="M22 18h60v52l-14 14H22z" fill="#FFC9D6"/></g>
<g transform="rotate(-6 50 55)"><path d="M18 20h62v50l-14 14H18z" fill="#FFE58A"/><path d="M80 70H66v14z" fill="#E9C65A"/>
<rect x="38" y="13" width="24" height="12" fill="#fff" opacity=".7"/><path d="M28 38h40M28 50h30M28 62h22" stroke="#B8932C" stroke-width="5" stroke-linecap="round"/>
<path d="M52 63l6 6 12-14" stroke="#2e8b48" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`;
function missBox(){
  if (!missOn()) return "";
  const M = missState(), D = M.list.filter(m => m.n >= MISS[m.id].n).length, all = D === M.list.length;
  return `<button class="sfbox msbox${all ? " all" : ""}" id="missBox" data-miss="1" aria-label="Missioni di oggi: ${D} su ${M.list.length} fatte">
    <span class="sfill">${MISS_ART}</span><span class="mscount">${all ? "✓" : `${D}/${M.list.length}`}</span><span>Missioni</span></button>`;
}

// Icone disegnate per i post-it, nello stile delle altre illustrate dell'app (pieni, ombra in basso, un riflesso bianco)
// e nei toni del giallo/ambra del post-it: orologio = in corso, coccarda con la spunta = fatta, goccia ambra per il premio.
const MI_CLOCK = `<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path d="M7.5 6.5 4 10M24.5 6.5 28 10" stroke="#A8770C" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="17" r="11.5" fill="#D99A1B"/><path d="M4.6 18.5a11.5 11.5 0 0 0 22.8 0 11.5 11.5 0 0 1-22.8 0z" fill="#A8770C"/><circle cx="16" cy="17" r="8.2" fill="#FFF8DA"/><path d="M16 12v5.4l3.4 2.4" stroke="#6B4E0A" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="11" cy="10.5" rx="2.2" ry="1.2" transform="rotate(-35 11 10.5)" fill="#fff" opacity=".7"/></svg>`;
const MI_DONE = `<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><circle cx="16" cy="16" r="12.5" fill="#E0A526"/><path d="M3.6 17.6a12.5 12.5 0 0 0 24.8 0 12.5 12.5 0 0 1-24.8 0z" fill="#B8820F"/><circle cx="16" cy="16" r="9" fill="#F2C443"/><path d="M11.2 16.4l3.4 3.4 6.4-7" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="10.4" cy="9.4" rx="2.6" ry="1.3" transform="rotate(-35 10.4 9.4)" fill="#fff" opacity=".6"/></svg>`;
const MI_DROP = `<svg viewBox="0 0 32 32" width="18" height="18" aria-hidden="true"><path d="M16 2.5c5.4 6.4 9.6 11.4 9.6 16.6a9.6 9.6 0 0 1-19.2 0C6.4 13.9 10.6 8.9 16 2.5z" fill="#E0A526"/><path d="M6.6 21a9.6 9.6 0 0 0 18.8 0c-.9 4.4-4.7 7.4-9.4 7.4S7.5 25.4 6.6 21z" fill="#B8820F"/><ellipse cx="11.8" cy="17.5" rx="2.2" ry="4.2" transform="rotate(18 11.8 17.5)" fill="#fff" opacity=".75"/></svg>`;
// Barra di avanzamento come quella delle lezioni (.prog), con il conto scritto dentro
const mbar = (n, max) => `<div class="mbar" role="img" aria-label="${Math.min(n, max)} su ${max}"><i style="width:${Math.round(Math.min(n, max) / max * 100)}%"></i><span>${Math.min(n, max)} / ${max}</span></div>`;
// Il post-it: giallo, con la striscia in alto più scura (la parte adesiva, attaccata al frigo) separata da una linea netta:
// è la piega dove il foglio si stacca. Non ha lo spessore sotto delle card cliccabili: non si tocca. Ognuno storto a modo suo.
const PI_ROT = [-1.2, 1, .8, -.9];
function postIt(m, D, i){
  const done = m.n >= D.n;
  return `<div class="pit${done ? " done" : ""}" style="--pr:${PI_ROT[i % PI_ROT.length]}deg">
    <div class="ptop"><span>To do list:</span><span class="pg">+${D.g}${MI_DROP}</span></div>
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
