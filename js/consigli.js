/* ===================== FUMETTI DELLA PRIMA VOLTA =====================
   Al posto di spiegare tutto all'inizio, Vasanicola spiega una cosa nel momento in cui la incontri,
   una volta sola. Il resto dello schermo si scurisce e resta acceso solo quello di cui parla.
   Quelli già visti si ricordano in S.tips; negli strumenti di test "Rivedi i fumetti" li azzera.
   Si carica prima di app.js: le cose di app.js qui si usano solo quando un fumetto parte. */

const TIPS = {
  termini: "Le parole sottolineate si toccano: si apre una spiegazione breve, poi torni alla domanda.",
  gocce:   "Le gocce servono ad annaffiare e a comprare semi e vasi. L’esperienza ti fa salire di livello, e ogni livello apre un posto nuovo in serra.",
  serra:   "Questa è la tua serra. Quando conosci una pianta fino alla terza barretta la puoi seminare qui, e il primo basilico te lo regalo io. Per spostare un vaso tienilo premuto finché non si solleva, poi trascinalo su un posto libero.",
  erbario: "Ogni pianta che incontri finisce in questo quaderno. All’inizio è uno schizzo a matita e si colora man mano che la conosci.",
  allena:  "Qui ritrovi le domande che hai sbagliato in questa zona, con le spiegazioni. Dentro c’è anche Mito o verità, un minuto di vero o falso.",
  sfida:   "Con la Sfida mandi un link a un amico: gioca i tuoi stessi pazienti e vince chi ne salva di più.",
  missioni:"I post-it sul frigo: tre cose da fare oggi per le tue piante, ognuna vale qualche goccia. Domani ce ne sono di nuove."
};
const tipSeen = k => (S.tips || {})[k];

// Mostra il fumetto k accanto all'elemento el (se c'è, se è visibile e se il fumetto non è già stato visto)
function coach(k, el){
  if (!S.onboarded || tipSeen(k) || !el || document.querySelector(".coach")) return false;
  const r = el.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return false;
  (S.tips = S.tips || {})[k] = true; save();
  const pad = 6, M = 16, spBelow = innerHeight - r.bottom, spAbove = r.top;
  const c = document.createElement("div");
  c.className = "coach"; c.setAttribute("role", "dialog"); c.setAttribute("aria-live", "polite");
  // lo spot viene ritagliato dentro lo schermo: un elemento più alto dello schermo (la stanza) resta comunque leggibile
  const top = Math.max(r.top - pad, 4), bot = Math.min(r.bottom + pad, innerHeight - 4);
  c.innerHTML = `<div class="coachspot" style="left:${r.left - pad}px;top:${top}px;width:${r.width + pad * 2}px;height:${bot - top}px"></div>
    <div class="coachbub" tabindex="-1"><div class="coachm">${mascot(54, "happy")}</div><p>${TIPS[k]}</p><button class="btn small" id="coachOk">Ok</button></div>`;
  document.body.appendChild(c);
  // Il fumetto va dove c'è più spazio; se non ci sta né sopra né sotto, si appoggia in basso sopra l'elemento
  const b = c.querySelector(".coachbub"), h = b.offsetHeight;
  let y = spBelow >= h + 2 * M ? r.bottom + 14 : spAbove >= h + 2 * M ? r.top - 14 - h : innerHeight - h - M - 70;
  y = Math.max(M, Math.min(y, innerHeight - h - M));
  b.style.top = y + "px";
  const close = () => { c.classList.add("out"); setTimeout(() => c.remove(), 200); };
  c.querySelector("#coachOk").onclick = close;
  c.addEventListener("click", e => { if (e.target === c || e.target.classList.contains("coachspot")) close(); });
  // il fuoco va al fumetto (per chi usa il lettore di schermo), non al bottone: su iPhone il bottone si prendeva l'anello blu
  setTimeout(() => c.querySelector(".coachbub").focus(), 50);
  return true;
}

// Agganci: ognuno lo chiama app.js (o allena.js) nel momento giusto
const tipAfterItem = () => setTimeout(() => coach("termini", app.querySelector(".qbody .term")), 450);
const tipAfterResult = () => setTimeout(() => coach("gocce", app.querySelector(".lres .dropbox")), 900);
function tipForTab(){
  setTimeout(() => {
    if (tab === "serra") coach("serra", document.getElementById("room") || app.querySelector(".sec"));
    if (tab === "erbario") coach("erbario", app.querySelector(".nbpage"));
  }, 450);
}
function firstTimeSide(head){
  if (document.querySelector(".coach")) return;
  coach("missioni", head.querySelector(".msbox")) || coach("sfida", head.querySelector(".sfart")) || coach("allena", head.querySelector(".albox"));
}
