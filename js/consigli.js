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
  // il primo basilico non si salta: tre fumetti senza bottone, si va avanti solo toccando quello che indicano
  basilico:"Questa è la tua serra, e il primo basilico te lo regalo io. Tocca «Nuova pianta».",
  gratis:  "Eccolo. Offro io, non abituarti.",
  posto:   "Ora scegli dove metterlo: tocca uno dei posti accesi.",
  erbario: "Qui dentro finiscono le piante che conosci davvero. Le altre restano un’ombra, finché non le studi.",
  allena:  "Qui ritrovi le domande che hai sbagliato, di tutte le zone. Dentro c’è anche Mito o verità, un minuto di vero o falso.",
  sfida:   "Eccola qui: la Sfida è lo stesso turno di notte di prima. Puoi rifarlo quando vuoi e mandarlo agli amici, così vediamo chi salva più piante.",
  // parte appena finisci la zona 1, quando le lezioni smettono di essere gratis (js/pollice.js)
  pollice: "Casa tua era in regalo. Da qui ogni lezione rende il triplo, ma usa una tacca di pollice verde, e ne hai tre. Si ricarica da solo, più in fretta se le piante stanno bene, e ogni cura in serra lo riempie un po’.",
  missioni:"I post-it sul frigo: tre cose da fare oggi per le tue piante, ognuna vale qualche goccia. Domani ce ne sono di nuove.",
  // tre fumetti in fila la prima volta che apri il Ricordatorio (js/mie.js)
  mie:     "Qui ci vanno le piante vere, quelle di casa tua. Niente gocce e niente seconde possibilità.",
  mie2:    "Aggiungine una: mi dici che vaso ha, dove sta e quando l’hai annaffiata. Ai conti ci penso io.",
  mie3:    "Quando è ora di controllare la terra, qui compare un pallino rosso. Il dito nel vaso però ce lo metti tu."
};
const tipSeen = k => (S.tips || {})[k];

// Mostra il fumetto k accanto all'elemento el (se c'è, se è visibile e se il fumetto non è già stato visto)
// live: il fumetto non blocca lo schermo (si può toccare quello che c'è sotto) e non si segna come visto da solo
// Il fumetto di Vasanicola con lo spot su un elemento: lo usano i consigli (coach) e il tutorial del Turno di notte.
// opts: btn (testo del bottone), ghost (bottone secondario), live (classe per la prova della serra), onClose (dopo la chiusura),
// must (selettore: passo obbligato, niente bottone e passa solo il tocco lì sopra). Senza el il fumetto sta in alto, senza velo.
function coachBubble(text, el, { btn = "Ok", ghost = false, live = false, must, onClose } = {}){
  const r = el ? el.getBoundingClientRect() : { left: 20, top: innerHeight / 2, width: innerWidth - 40, height: 1, bottom: innerHeight / 2 };
  const pad = 6, M = 16, spBelow = innerHeight - r.bottom, spAbove = r.top;
  const c = document.createElement("div");
  c.className = "coach" + (live || must ? " live" : "") + (must && !el ? " noveil" : ""); if (must) c.dataset.must = must; c.setAttribute("role", "dialog"); c.setAttribute("aria-live", "polite");
  // lo spot viene ritagliato dentro lo schermo: un elemento più alto dello schermo (la stanza) resta comunque leggibile
  const top = Math.max(r.top - pad, 4), bot = Math.min(r.bottom + pad, innerHeight - 4);
  c.innerHTML = `<div class="coachspot" style="left:${r.left - pad}px;top:${top}px;width:${r.width + pad * 2}px;height:${bot - top}px"></div>
    <div class="coachbub" tabindex="-1"><div class="coachm">${mascot(54, "happy")}</div><p>${text}</p>${must ? "" : `<button class="btn small${ghost ? " outline" : ""}" id="coachOk">${btn}</button>`}</div>`;
  document.body.appendChild(c);
  // Il fumetto va dove c'è più spazio; se non ci sta né sopra né sotto, si appoggia in basso sopra l'elemento
  const b = c.querySelector(".coachbub"), h = b.offsetHeight;
  let y = spBelow >= h + 2 * M ? r.bottom + 14 : spAbove >= h + 2 * M ? r.top - 14 - h : innerHeight - h - M - 70;
  b.style.top = must && !el ? "calc(env(safe-area-inset-top) + var(--s-4))" : Math.max(M, Math.min(y, innerHeight - h - M)) + "px";
  const close = () => { if (c.classList.contains("out")) return; c.classList.add("out"); setTimeout(() => c.remove(), 200); onClose && onClose(); };
  c.querySelector("#coachOk")?.addEventListener("click", close);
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
    if (live || k === "spostato") tutEnd();   // "Più tardi" o prova finita: il tutorial è concluso
    if (k === "serra") setTimeout(tipMove, 350);   // dopo la spiegazione della serra, la prova di spostare un vaso
    if (k === "mie" || k === "mie2") setTimeout(tipMie, 350);
    if (k === "gocce") setTimeout(() => coach("esperienza", app.querySelector(".lres .lvres")), 350);   // poi l'esperienza, sul suo riquadro
  } });
  return true;
}

// Agganci: ognuno lo chiama app.js (o allena.js) nel momento giusto
const tipAfterItem = () => setTimeout(() => coach("termini", app.querySelector(".qbody .term")), 450);
const tipAfterResult = () => setTimeout(() => coach("gocce", app.querySelector(".lres .dropbox")), 900);
/* --- Il primo basilico ---
   Finita la prima lezione va piantato per forza: la serra si apre da sola (render in app.js) e i fumetti accompagnano
   i tre tocchi. Poi il tutorial prosegue come sempre con la prova del trascinamento. */
const basilHome = () => Object.keys(AREAS).find(a => fitsIn("basilico", a) && placeSpots(a, "basilico").length);
const needsBasil = () => S.onboarded && !S.tutorialPlanted && !inGarden("basilico") && canPlant("basilico") && !!basilHome();
// S.tut resta finché il tutorial non è finito e ricorda il passo, così riaprendo l'app si riparte da lì
function tutPlant(){
  if (tab !== "serra" || !needsBasil() || document.querySelector(".coach")) return;
  if (document.querySelector(".lvfx")) return setTimeout(tutPlant, 400);   // prima la festa del livello
  const step = (k, el, must) => { (S.tut = S.tut || {}).step = k; save(); coachBubble(TIPS[k], el, { must }); };
  const m = document.querySelector(".modal");
  if (m) { const b = m.querySelector('[data-sow="basilico"]'); if (b) step("gratis", m.querySelector(".panel"), '[data-sow="basilico"]');
    return whenClosed(m, () => { document.querySelector(".coach.live")?.remove(); setTimeout(tutPlant, 450); }); }
  if (placeMode) return step("posto", null, ".rghost.pick");
  // riapertura a metà: si rimette la schermata del passo a cui eri arrivato
  if (S.tut?.step === "gratis") return openPicker(roomArea, true);
  if (S.tut?.step === "posto") { placeMode = true; placePlant = "basilico"; return render(); }
  const cta = document.querySelector(".rcta"); if (!cta) return;
  (S.tips = S.tips || {}).serra = true; save();
  step("basilico", cta, ".rcta");
}

// Dopo la semina restano la prova del trascinamento e il "fatto"
function tutAfter(){
  if (tab !== "serra" || document.querySelector(".coach")) return;
  if (!tipSeen("sposta")) { tipMove(); if (!document.querySelector(".coach")) tutEnd(); return; }
  if (S.tips) delete S.tips.spostato;   // chiuso a metà: si rivede
  coach("spostato", document.querySelector("#room .rpot") || document.getElementById("room"));
}
// Fine del tutorial: adesso il primo giorno di fila
function tutEnd(){
  if (!S.tut) return;
  const { day } = S.tut; delete S.tut; save();
  if (day) setTimeout(() => showStreak(day, () => { render(); scrollTo(0, 0); }), 250);
}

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
  if (c.dataset.must && e.target.closest(c.dataset.must)) { if (ev === "click") c.remove(); return; }   // il tocco richiesto passa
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
  setTimeout(() => coach("spostato", document.querySelector("#room .rpot.settle") || document.getElementById("room")), 450);   // se sei nel tutorial, al suo Ok finisce
}
// Il giro del Ricordatorio: il primo fumetto non ancora visto (se chiudi a metà, riprende da lì)
function tipMie(){
  if (tab !== "mie" || mieView !== "main" || wiz) return;
  coach("mie", app.querySelector(".sechead h1")) || coach("mie2", app.querySelector('[data-mie="add"]')) || coach("mie3", document.querySelector('.tabs [data-tab="mie"]'));
}
function tipForTab(){
  if (tab !== "serra") tutSkip = false;   // la prova saltata torna la prossima volta che entri in serra
  setTimeout(() => {
    if (tab === "serra" && needsBasil()) return tutPlant();
    if (tab === "serra" && S.tut && S.tutorialPlanted) return tutAfter();
    if (tab === "serra") coach("serra", document.getElementById("room") || app.querySelector(".sec")) || tipMove();
    if (tab === "mie") tipMie();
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
