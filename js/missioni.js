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
    const p = document.getElementById("pMiss"); if (p) p.outerHTML = missPill();
    bump("#pMiss"); bump("#pGocce");
    toast(`Missione compiuta: <b>+${tot}</b> ${ILL.drop}`, true);
  }, 400);
}

const MISS_ICON = `<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="7" y="5" width="18" height="23" rx="3" fill="#F6CF6E" stroke="#B58220" stroke-width="2"/><rect x="12" y="3" width="8" height="5" rx="1.5" fill="#B58220"/><path d="M11 14l2 2 4-4M11 22h10" stroke="#8a5d12" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function missPill(){
  if (!missOn()) return "";
  const M = missState(), D = M.list.filter(m => m.n >= MISS[m.id].n).length, all = D === M.list.length;
  return `<button class="pill miss${all ? " all" : ""}" id="pMiss" data-miss="1" aria-label="Missioni di oggi: ${D} su ${M.list.length} fatte">${MISS_ICON}${D}/${M.list.length}</button>`;
}

function missRow(m, D){
  const done = m.n >= D.n, pct = Math.round(Math.min(m.n, D.n) / D.n * 100);
  return `<div class="mrow${done ? " done" : ""}"><div class="mt"><b>${esc(D.t)}</b>
    <div class="mbar"><i style="width:${pct}%"></i><span>${done ? "Fatta" : `${Math.min(m.n, D.n)} su ${D.n}`}</span></div></div>
    <div class="mg">+${D.g}${ILL.drop}</div></div>`;
}
function openMissions(){
  const M = missState(), h = 23 - new Date().getHours();
  modal(`<h2 style="margin-bottom:2px">Missioni</h2>
    <p style="color:var(--ink-2);margin:0 0 14px;font-size:14px">Premiano chi cura bene, non chi clicca tanto. Quelle non finite scadono e basta.</p>
    <div class="kind" style="margin:0 0 8px">Oggi <span style="float:right;text-transform:none;letter-spacing:0;color:var(--ink-2)">${h ? `nuove tra ${h} ${h === 1 ? "ora" : "ore"}` : "nuove tra meno di un’ora"}</span></div>
    <div class="mlist">${M.list.map(x => missRow(x, MISS[x.id])).join("")}</div>
    ${ricSection()}
    <button class="btn" data-close="1" style="margin-top:18px">Ok</button>`);
}
document.addEventListener("click", e => { if (e.target.closest("[data-miss]")) { e.stopPropagation(); openMissions(); } }, true);
