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
function polCare(kind, g){
  const P = pol(); if (P.care >= POL_CARE_MAX || g.dead) return;
  let add = 0;
  if (kind === "feel") { const k = S.garden.indexOf(g); if (P.felt.includes(k)) return; P.felt.push(k); add = POL_FEEL; }
  if (kind === "water") add = POL_WATER;
  add = Math.min(add, POL_CARE_MAX - P.care, POL_MAX - P.v); if (add <= 0) return;
  const before = Math.floor(P.v / 100);
  P.care += add; P.v += add; save();
  const full = Math.floor(P.v / 100) > before;
  setTimeout(() => { bump("#pPol"); const p = document.getElementById("pPol"); if (p) p.outerHTML = polPill();
    toast(`${thumbSVG(1, 18)} <b>+${Math.round(add)}%</b> pollice verde${full ? ". Una tacca piena: c’è una lezione che ti aspetta." : ""}`, true); }, 700);
}

// --- disegni ---
// Il pollice alzato: si riempie di verde dal basso in base a quanto è carico (f da 0 a 1)
let polId = 0;
// Il pollice in alto, disegnato come le altre icone della barra (gocce, sole, seme): colore pieno, una fascia
// più scura in basso, un riflesso bianco. Si riempie di verde dal basso man mano che il pollice si ricarica;
// la parte vuota è lo stesso pollice in grigioverde chiaro.
function thumbSVG(f, s = 24){
  const id = "pth" + (++polId), y = r1(30 - 27 * Math.max(0, Math.min(1, f)));
  // pollice tondo, palmo, tre dita a cuscinetto (ognuno con il suo bordino scuro sotto, come i bottoni) e il polsino
  const art = (h, sh, cuff, cuffSh) =>
    `<path d="M10.4 16C11.6 11 13 7.6 14.4 4.6c.9-2 4.6-1.8 4.7 1 .1 2.4-.6 4.6-1.4 7z" fill="${h}"/>` +
    `<rect x="10" y="11.4" width="13" height="17.6" rx="3.4" fill="${h}"/><path d="M10 24.6h13v1a3.4 3.4 0 0 1-3.4 3.4h-6.2a3.4 3.4 0 0 1-3.4-3.4z" fill="${sh}"/>` +
    [[11.4, 28.6], [16.2, 28], [20.8, 27]].map(([y, x], k) =>
      `<rect x="16" y="${y + 1}" width="${x - 16}" height="${k === 2 ? 4.4 : 4.8}" rx="2.3" fill="${sh}"/><rect x="16" y="${y}" width="${x - 16}" height="${k === 2 ? 4.4 : 4.8}" rx="2.3" fill="${h}"/>`).join("") +
    `<rect x="3" y="13.4" width="6.2" height="15.6" rx="2.4" fill="${cuff}"/><path d="M3 24.6h6.2v2a2.4 2.4 0 0 1-2.4 2.4H5.4A2.4 2.4 0 0 1 3 26.6z" fill="${cuffSh}"/>`;
  return `<svg class="thumb" width="${s}" height="${s}" viewBox="0 0 32 32" aria-hidden="true"><defs><clipPath id="${id}"><rect x="0" y="${y}" width="32" height="32"/></clipPath></defs>
    ${art("#DDE8D6", "#C8D9BE", "#C8D9BE", "#B5CAA9")}<g clip-path="url(#${id})">${art("#5CC875", "#3FA85A", "#2E8B48", "#23703A")}</g>
    <ellipse cx="15.6" cy="8" rx="1.1" ry="2.3" transform="rotate(24 15.6 8)" fill="#fff" opacity=".7"/></svg>`;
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
  if (thirsty.length) li.push(`${esc(nameOf(thirsty[0]))}${thirsty.length > 1 ? ` e altre ${thirsty.length - 1}` : ""} ${thirsty.length > 1 ? "hanno" : "ha"} sete: <b>+${POL_WATER}%</b> a pianta`);
  if (feel.length) li.push(`Prova del dito su ${feel.length} ${feel.length === 1 ? "pianta" : "piante"}: <b>+${POL_FEEL}%</b> l’una`);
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
    <div style="display:flex;flex-direction:column;gap:12px">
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
function polExplain(){
  const n = polTacche();
  modal(`<div class="nodecard gend"><div class="kind" style="margin:0">Pollice verde</div><h2>${n} ${n === 1 ? "tacca" : "tacche"} su 3</h2>${limInfo()}
    <p>Ogni lezione nuova usa una tacca. Si ricarica da solo${pol().v < POL_MAX ? `, la prossima tra ${polWhen()}` : ""}, e più in fretta se in serra hai piante sane.</p>
    <p class="gnote">Cura giusta in serra: prova del dito +${POL_FEEL}%, annaffiare chi ha sete +${POL_WATER}%. Fino a ${POL_CARE_MAX}% al giorno.</p>
    ${polTodo()}<button class="btn" data-close="1">Ok</button></div>`);
}
document.addEventListener("click", e => { if (e.target.closest("[data-pol]")) { e.stopPropagation(); polExplain(); } }, true);
