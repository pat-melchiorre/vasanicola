/* --- Il pollice verde: cosa serve per andare avanti nel percorso ---
   Tre tacche; ogni lezione nuova finita ne usa una (la zona 1 è libera). Si ricarica in due modi:
   - da solo, piano: una tacca ogni 6 ore, più in fretta se in serra hai piante sane (fotosintesi: -10% del tempo
     per ogni pianta sana, fino a -40%);
   - con la cura giusta in serra: prova del dito +10% (una volta al giorno per pianta), annaffiare una pianta che ha
     sete +25%. La serra dà al massimo il 150% al giorno, così non conviene riempirla di piante solo per fare punti.
   Si può anche comprare una tacca con le gocce: 150, poi 300, poi basta fino a domani.
   Stato in S.pol = { v (0..300, percento), t (ultimo conto della ricarica), day, care (dato oggi dalla serra),
   felt (piante già "sentite" oggi), bought (tacche comprate oggi) }.
   Espone la stessa interfaccia di js/giornata.js (lim*), così app.js non sa quale dei due sistemi è acceso. */
const POL_MAX = 300, POL_BASE_H = 6, POL_CARE_MAX = 150, POL_FEEL = 10, POL_WATER = 25, POL_COSTI = [150, 300];

const polHealthy = () => S.garden.filter(g => !g.dead && plantState(g) === "sana").length;
const polPeriod = () => POL_BASE_H * 3600e3 * (1 - .1 * Math.min(4, polHealthy()));   // ms per una tacca
function pol(){
  const t = now(), today = localDay(t);
  if (!S.pol) S.pol = { v: POL_MAX, t, day: today, care: 0, felt: [], bought: 0 };
  const P = S.pol;
  if (P.day !== today) Object.assign(P, { day: today, care: 0, felt: [], bought: 0 });
  if (P.v < POL_MAX) P.v = Math.min(POL_MAX, P.v + (t - P.t) / polPeriod() * 100);
  P.t = t;
  return P;
}
const polTacche = () => Math.floor(pol().v / 100);

// --- la stessa interfaccia della giornata ---
const limFree = step => step && step.zone === ZONES[0].id;   // zona 1 libera
const limLeft = () => polTacche();
function limUse(step){ if (!limFree(step)) { const P = pol(); P.v = Math.max(0, P.v - 100); } }
const limEmpty = "Ricarica";   // il fumetto sopra la casella quando il pollice è scarico

// Ricarica dalla serra (chiamate da app.js): mostra quanto è salito il pollice
// Le cure in serra ricaricano il pollice, ma rifare sempre la stessa cosa rende un po' meno ogni volta (POL_TIRE):
// la "stanchezza" di ogni tipo di cura si smaltisce piano piano e sparisce del tutto nel tempo di una ricarica completa.
const POL_TIRE = .8;
const polFull = () => 3 * polPeriod();   // ms per ricaricare da zero a pieno
function polGain(kind, base){
  const P = pol(), f = (P.fat = P.fat || {})[kind] || [0, now()];
  const k = f[0] * Math.max(0, 1 - (now() - f[1]) / polFull());   // quanto pesa ancora la stanchezza di prima
  P.fat[kind] = [k + 1, now()];
  return base * POL_TIRE ** k;
}
// Il toast non dà numeri: dice a parole quanto ha aiutato
const polSay = add => add >= 20 ? "Le piante gradiscono: il pollice verde fa un bel salto"
  : add >= 10 ? "Il pollice si colora un po’. Le piante annuiscono"
  : "Un pizzico di verde. Sempre la stessa cura? Le piante se ne accorgono";
function polCare(kind, g){
  const P = pol(); if (P.care >= POL_CARE_MAX || g.dead) return;
  let base = 0;
  if (kind === "feel") { const k = S.garden.indexOf(g); if (P.felt.includes(k)) return; P.felt.push(k); base = POL_FEEL; }
  if (kind === "water") base = POL_WATER;
  let add = polGain(kind, base);
  add = Math.min(add, POL_CARE_MAX - P.care, POL_MAX - P.v); if (add <= 0) return;
  const before = Math.floor(P.v / 100);
  P.care += add; P.v += add; save();
  const full = Math.floor(P.v / 100) > before;
  setTimeout(() => { bump("#pPol"); const p = document.getElementById("pPol"); if (p) p.outerHTML = polPill();
    toast(`${thumbSVG(1, 18)} ${polSay(add)}${full ? ". Tacca piena: c’è una lezione che ti aspetta, niente scuse." : "."}`, true); }, 700);
}

// --- disegni ---
// Il pollice alzato: si riempie di verde dal basso in base a quanto è carico (f da 0 a 1)
let polId = 0;
// Il pollice in duotone come le icone dell'app: la mano piena, il polsino nello stesso colore più chiaro (opacità .4).
// Si riempie dal basso man mano che il pollice si ricarica; la parte vuota è lo stesso pollice in grigioverde chiaro.
// Il pollice disegnato da Pat (polsino e mano). Si riempie di verde dal basso man mano che il pollice si ricarica;
// la parte vuota è la stessa icona in grigioverde chiaro.
const THUMB = { vb:"100 -1128 879 879", top:-1087, h:799, full:`<path fill="#64AD64" d="M252-289h-74c-33,0-60-27-60-60V-716c0-33,27-60,60-60h74c33,0,60,27,60,60 v368C312-315,285-289,252-289z"/><path fill="#4E8C4F" d="M397-752v404c0,33,27,60,60,60h336c45,0,85-32,95-76l73-329 c13-61-33-118-95-118H632l42-154c17-62-30-122-94-122H560L408-797 C400-783,397-768,397-752z"/>`, empty:`<path fill="#DCE6D8" d="M252-289h-74c-33,0-60-27-60-60V-716c0-33,27-60,60-60h74c33,0,60,27,60,60 v368C312-315,285-289,252-289z"/><path fill="#C5D4C0" d="M397-752v404c0,33,27,60,60,60h336c45,0,85-32,95-76l73-329 c13-61-33-118-95-118H632l42-154c17-62-30-122-94-122H560L408-797 C400-783,397-768,397-752z"/>` };
function thumbSVG(f, s = 24){
  const id = "pth" + (++polId), y = Math.round(THUMB.top + THUMB.h * (1 - Math.max(0, Math.min(1, f))));
  return `<svg class="thumb" width="${s}" height="${s}" viewBox="${THUMB.vb}" aria-hidden="true"><defs><clipPath id="${id}"><rect x="-9999" y="${y}" width="99999" height="99999"/></clipPath></defs>${THUMB.empty}<g clip-path="url(#${id})">${THUMB.full}</g></svg>`;
}
function polBar(){
  const v = pol().v;
  return `<span class="polbar">${[0, 1, 2].map(k => `<i><b style="width:${r1(Math.max(0, Math.min(100, v - k * 100)))}%"></b></i>`).join("")}</span>`;
}
// In alto a sinistra, al posto della mascotte (per ora)
function polPill(){
  const P = pol(), n = Math.floor(P.v / 100);
  return `<button class="pill pol" id="pPol" data-pol="1" aria-label="Pollice verde: ${n} ${n === 1 ? "tacca" : "tacche"} su 3">${thumbSVG(P.v / POL_MAX, 24)}${n}</button>`;
}
const polWhen = () => { const P = pol(); if (P.v >= POL_MAX) return "";
  const min = Math.ceil((100 - P.v % 100) / 100 * polPeriod() / 60e3), h = Math.floor(min / 60), m = min % 60;   // prima i minuti interi, poi ore e minuti: niente "5 ore e 60 min"
  return h ? `${h} or${h === 1 ? "a" : "e"}${m ? ` e ${m} min` : ""}` : `${m} min`; };
// Nella scheda della casella
function limInfo(){
  const n = polTacche();
  return `<div class="gday polday" role="img" aria-label="Pollice verde: ${n} ${n === 1 ? "tacca" : "tacche"} su 3">${thumbSVG(pol().v / POL_MAX, 30)}${polBar()}
    <span class="gtxt">${n ? `Pollice verde: <b>${n} ${n === 1 ? "lezione" : "lezioni"}</b>` : `Prossima tacca tra <b>${polWhen()}</b>`}</span></div>`;
}

// Cosa si può fare adesso in serra per ricaricare (per il pollice scarico)
function polTodo(){
  const P = pol(); if (P.care >= POL_CARE_MAX) return "";
  const alive = S.garden.filter(g => !g.dead);
  const thirsty = alive.filter(g => ["assetata", "appassita"].includes(plantState(g)));
  const feel = alive.filter(g => !P.felt.includes(S.garden.indexOf(g)));
  const li = [];
  if (thirsty.length) li.push(`${esc(nameOf(thirsty[0]))}${thirsty.length > 1 ? ` e altre ${thirsty.length - 1}` : ""} ${thirsty.length > 1 ? "hanno" : "ha"} sete: annaffiarle <b>ricarica</b> il pollice`);
  if (feel.length) li.push(`Prova del dito su ${feel.length} ${feel.length === 1 ? "pianta" : "piante"}: <b>aiuta</b> anche quella`);
  return li.length ? `<ul class="poltodo">${li.map(x => `<li>${x}</li>`).join("")}</ul>` : "";
}
const POL_FINE = [
  "Pollice verde scarico. Torna in serra a sporcarti le mani.",
  "Troppa teoria e zero terra sotto le unghie: la serra ti aspetta.",
  "Le piante non si curano leggendo. Più o meno.",
  "Il pollice è diventato beige. Una visita in serra e torna verde."
];
// Al posto della scheda della casella, quando il pollice è scarico
function limStop(i){
  const P = pol(), cost = POL_COSTI[P.bought], can = cost !== undefined && S.gocce >= cost, todo = polTodo();
  const m = modal(`<div class="nodecard gend"><div class="kind" style="margin:0">Pollice verde</div><h2>Pollice scarico</h2>${limInfo()}
    <p>${POL_FINE[P.day % POL_FINE.length]}</p>${todo}
    <div style="display:flex;flex-direction:column;gap:var(--s-3)">
      ${todo ? `<button class="btn" id="polSerra">Vai in serra</button>` : ""}
      ${cost === undefined ? `<p class="gnote">Due ricariche con le gocce per oggi bastano: il resto lo fa la serra.</p>`
        : `<button class="btn ghost" id="polBuy"${can ? "" : " disabled"}>${can ? `Ricarica una tacca · ${cost} ${ILL.drop}` : `Una tacca costa ${cost} ${ILL.drop}`}</button>`}
      ${todo ? "" : `<button class="btn" data-close="1">Va bene, aspetto</button>`}</div></div>`);
  m.querySelector("#polSerra")?.addEventListener("click", () => { m.remove(); tab = "serra"; render(); scrollTo(0, 0); });
  const buy = m.querySelector("#polBuy"); if (buy) buy.onclick = () => {
    if (!can) return;
    S.gocce -= cost; P.bought++; P.v = Math.min(POL_MAX, P.v + 100); save(); m.remove(); bump("#pGocce");
    toast("Pollice ricaricato. Non lo diciamo alle piante.");
    startLesson(i);
  };
}
// Toccando il pollice in alto: cos'è e come si ricarica
// La finestra del pollice: l'essenziale, da guardare più che da leggere. Icona grande, tacche, una battuta, tre regole.
const POL_INFO = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 10.8v6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="7.4" r="1.4" fill="currentColor"/></svg>`;
const POL_SAY = ["Lui riposa, le tue piante no.", "Ultima tacca: usala con saggezza, o almeno con una lezione.",
  "Due tacche, ancora un bel pollice.", "Pollice carico. Le piante tremano, ma di gioia."];
function polExplain(){
  const n = polTacche(), when = polWhen().replace(/ or[ae] e /, " h ").replace(/ or[ae]$/, " h");   // corto
  // il tempo di ricarica scritto come la scadenza dei post-it nelle Missioni: testo e sveglia
  // tre gruppi ben staccati: chi sei (icona, ricarica, battuta), cosa puoi fare, il bottone
  const m = modal(`<div class="pm"><div class="pmtop"><div class="pmhero">${thumbSVG(pol().v / POL_MAX, 96)}</div>
    <h2 class="pmtime">${when ? `Si ricarica tra ${when}${MI_CLOCK}` : "Pollice carico"}</h2>
    <p class="pmsub">${POL_SAY[n]}</p></div>
    <div class="pmrow">${ILL.serra}<p><b>Se ti prendi cura delle piante,</b>le piante ricambieranno</p>
      <button class="pminfo" aria-expanded="false" aria-label="Come funziona">${POL_INFO}</button>
      <span class="pmtip" role="tooltip" hidden>Annaffia chi ha sete e fai la prova del dito. Sempre la stessa cura? Rende meno: anche le piante si annoiano.</span></div>
    <button class="btn" data-close="1">Ok</button></div>`);
  const b = m.querySelector(".pminfo");
  // la "i" apre un fumetto sopra il box; si chiude toccandola di nuovo o toccando altrove
  const tip = m.querySelector(".pmtip");
  if (b) b.onclick = e => { e.stopPropagation(); const open = tip.hidden; tip.hidden = !open; b.setAttribute("aria-expanded", open); };
  m.addEventListener("click", e => { if (!tip.hidden && !e.target.closest(".pminfo")) { tip.hidden = true; b.setAttribute("aria-expanded", false); } });
}
document.addEventListener("click", e => { if (e.target.closest("[data-pol]")) { e.stopPropagation(); polExplain(); } }, true);
