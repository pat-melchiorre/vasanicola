/* ===================== FUMETTI DELLA PRIMA VOLTA =====================
   Al posto di spiegare tutto all'inizio, Vasanicola spiega una cosa nel momento in cui la incontri,
   una volta sola. Il resto dello schermo si scurisce e resta acceso solo quello di cui parla.
   Quelli già visti si ricordano in S.tips; negli strumenti di test "Rivedi i fumetti" li azzera.
   Si carica prima di app.js: le cose di app.js qui si usano solo quando un fumetto parte. */

const TIPS = {
  termini: "Le parole sottolineate puoi toccarle. Si apre una breve spiegazione e poi tornerai alla domanda.",
  gocce:   "Le gocce servono ad annaffiare e a comprare semi e vasi.",
  esperienza: "L’esperienza ti fa salire di livello, e ogni livello apre un posto nuovo in serra.",
  serra:   "Questa è la tua serra. Quando conosci davvero una pianta la puoi seminare qui, e il primo basilico te lo regalo io.",
  // la prova del trascinamento: non si chiude con Ok, finisce quando sposti davvero un vaso
  sposta:  "Prova a spostarlo: tieni premuto il vaso finché non si solleva, poi trascinalo su un altro posto.",
  spostato:"Ecco fatto. Se lo lasci su un posto già occupato, le due piante si scambiano.",
  erbario: "Ogni pianta che incontri finisce in questo quaderno. Più la conosci, più la sua scheda si riempie di appunti.",
  allena:  "Qui ritrovi le domande che hai sbagliato in questa zona, con le spiegazioni. Dentro c’è anche Mito o verità, un minuto di vero o falso.",
  sfida:   "Eccola qui: la Sfida è lo stesso turno di notte di prima. Puoi rifarlo quando vuoi e mandarlo agli amici, così vediamo chi salva più piante.",
  // parte appena finisci la zona 1, quando le lezioni smettono di essere gratis (js/pollice.js)
  pollice: "La zona 1 era in regalo. Da qui ogni lezione rende il triplo, ma usa una tacca di pollice verde, e ne hai tre. Si ricarica da solo, più in fretta se le piante stanno bene, e ogni cura in serra lo riempie un po’.",
  missioni:"I post-it sul frigo: tre cose da fare oggi per le tue piante, ognuna vale qualche goccia. Domani ce ne sono di nuove."
};
const tipSeen = k => (S.tips || {})[k];

// Mostra il fumetto k accanto all'elemento el (se c'è, se è visibile e se il fumetto non è già stato visto)
// live: il fumetto non blocca lo schermo (si può toccare quello che c'è sotto) e non si segna come visto da solo
// Il fumetto di Vasanicola con lo spot su un elemento: lo usano i consigli (coach) e il tutorial del Turno di notte.
// opts: btn (testo del bottone), ghost (bottone secondario), live (classe per la prova della serra), onClose (dopo la chiusura)
function coachBubble(text, el, { btn = "Ok", ghost = false, live = false, onClose } = {}){
  const r = el ? el.getBoundingClientRect() : { left: 20, top: innerHeight / 2, width: innerWidth - 40, height: 1, bottom: innerHeight / 2 };
  const pad = 6, M = 16, spBelow = innerHeight - r.bottom, spAbove = r.top;
  const c = document.createElement("div");
  c.className = "coach" + (live ? " live" : ""); c.setAttribute("role", "dialog"); c.setAttribute("aria-live", "polite");
  // lo spot viene ritagliato dentro lo schermo: un elemento più alto dello schermo (la stanza) resta comunque leggibile
  const top = Math.max(r.top - pad, 4), bot = Math.min(r.bottom + pad, innerHeight - 4);
  c.innerHTML = `<div class="coachspot" style="left:${r.left - pad}px;top:${top}px;width:${r.width + pad * 2}px;height:${bot - top}px"></div>
    <div class="coachbub" tabindex="-1"><div class="coachm">${mascot(54, "happy")}</div><p>${text}</p><button class="btn small${ghost ? " outline" : ""}" id="coachOk">${btn}</button></div>`;
  document.body.appendChild(c);
  // Il fumetto va dove c'è più spazio; se non ci sta né sopra né sotto, si appoggia in basso sopra l'elemento
  const b = c.querySelector(".coachbub"), h = b.offsetHeight;
  let y = spBelow >= h + 2 * M ? r.bottom + 14 : spAbove >= h + 2 * M ? r.top - 14 - h : innerHeight - h - M - 70;
  b.style.top = Math.max(M, Math.min(y, innerHeight - h - M)) + "px";
  const close = () => { if (c.classList.contains("out")) return; c.classList.add("out"); setTimeout(() => c.remove(), 200); onClose && onClose(); };
  c.querySelector("#coachOk").onclick = close;
  c.addEventListener("click", e => { if (e.target === c || e.target.classList.contains("coachspot")) close(); });
  // il fuoco va al fumetto (per chi usa il lettore di schermo), non al bottone: su iPhone il bottone si prendeva l'anello blu
  setTimeout(() => b.focus(), 50);
  return c;
}
function coach(k, el, live){
  if (!S.onboarded || tipSeen(k) || !el || document.querySelector(".coach")) return false;
  const r = el.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return false;
  if (!live) { (S.tips = S.tips || {})[k] = true; save(); }
  // "Più tardi" sulla prova: la salti per adesso, torna la prossima volta che apri la serra
  coachBubble(TIPS[k], el, { btn: live ? "Più tardi" : "Ok", ghost: live, live, onClose: () => {
    if (live) tutSkip = true;
    if (k === "serra") setTimeout(tipMove, 350);   // dopo la spiegazione della serra, la prova di spostare un vaso
    if (k === "gocce") setTimeout(() => coach("esperienza", app.querySelector(".lres .lvres")), 350);   // poi l'esperienza, sul suo riquadro
  } });
  return true;
}

// Agganci: ognuno lo chiama app.js (o allena.js) nel momento giusto
const tipAfterItem = () => setTimeout(() => coach("termini", app.querySelector(".qbody .term")), 450);
const tipAfterResult = () => setTimeout(() => coach("gocce", app.querySelector(".lres .dropbox")), 900);
/* --- Prova del trascinamento in serra ---
   Dopo il fumetto della serra (o appena c'è un vaso, se la prima volta la serra era vuota) Vasanicola ti fa spostare
   un vaso per davvero: il fumetto resta finché non lo sposti. Quando lo sollevi sparisce; se lo appoggi su un altro
   posto arriva il "fatto", se lo riappoggi dov'era il fumetto torna. "Più tardi" la rimanda alla prossima apertura della serra. */
let tutSkip = false, tutDragging = false;
function tipMove(){
  if (tab !== "serra" || tutSkip || tipSeen("sposta") || !tipSeen("serra") || document.querySelector(".coach, .rsheet, .modal")) return;   // mai sopra una scheda aperta
  const pots = document.querySelectorAll("#room .rpot");
  if (!pots.length || typeof ROOMS !== "object" || pots.length >= ROOMS[roomArea].spots.length) return;   // niente vasi, o nessun posto libero
  if (coach("sposta", pots[0], true)) pots[0].classList.add("tut");
}
// Il fumetto della prova lascia passare i tocchi, sennò il vaso non si potrebbe trascinare. Qui si decide quali:
// solo il trascinamento del vaso illuminato. Schede, porta, menu, swipe e altri vasi aspettano che la prova finisca (o "Più tardi").
["click", "pointerdown", "touchstart"].forEach(ev => document.addEventListener(ev, e => {
  const c = document.querySelector(".coach.live"); if (!c || c.contains(e.target)) return;
  if (ev === "pointerdown" && e.target.closest(".rpot.tut")) return;
  e.stopPropagation(); if (ev !== "click") return;
  e.preventDefault();   // un tocco secco: il fumetto si scuote, per ricordare che il vaso va tenuto premuto
  c.querySelector(".coachbub").animate([0, -6, 6, -4, 4, 0].map(x => ({ translate: x + "px" })), { duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 320 });
}, { capture: true, passive: ev === "touchstart" }));
function tutLift(){ const c = document.querySelector(".coach.live"); if (!c) return; tutDragging = true; c.remove(); }
function tutDrop(moved){
  if (!tutDragging) return; tutDragging = false;
  if (!moved) return;   // rimesso al suo posto: al prossimo disegno della serra il fumetto torna
  (S.tips = S.tips || {}).sposta = true; save();
  setTimeout(() => coach("spostato", document.querySelector("#room .rpot.settle") || document.getElementById("room")), 450);
}
function tipForTab(){
  if (tab !== "serra") tutSkip = false;   // la prova saltata torna la prossima volta che entri in serra
  setTimeout(() => {
    if (tab === "serra") coach("serra", document.getElementById("room") || app.querySelector(".sec")) || tipMove();
    if (tab === "erbario") coach("erbario", app.querySelector(".nbpage"));
  }, 450);
}
function firstTimeSide(head){
  if (document.querySelector(".coach")) return;
  // il pollice verde prima di tutto, ma solo quando il limite è davvero partito (zona 1 finita)
  const cur = STEPS[curStep()];
  if (cur && typeof limFree === "function" && !limFree(cur) && coach("pollice", document.getElementById("pPol"))) return;
  // la Sfida appena comparsa: il fumetto aspetta la fine del saltello, così lo spot la inquadra ferma
  const sf = head.querySelector(".sfart.appear");
  if (sf && !tipSeen("sfida") && getComputedStyle(sf).animationName !== "none") { sf.addEventListener("animationend", () => coach("sfida", sf), { once:true }); return; }
  coach("sfida", head.querySelector(".sfart")) || coach("missioni", head.querySelector(".msbox")) || coach("allena", head.querySelector(".albox"));
}
