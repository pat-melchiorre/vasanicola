/* --- La giornata: il tempo libero per le lezioni nuove ---
   Ogni giorno hai GIORNO_LEZ lezioni nuove di tempo libero; il resto della giornata se lo prende la vita
   (lavatrice, spesa, bollette). Ripassi, Ripasso degli errori, sfide, serra ed erbario non lo consumano.
   Conta solo una lezione nuova FINITA (se esci a metà non la perdi). Si azzera a mezzanotte, ora locale.
   Si può comprare un po' di tempo in più con le gocce, ma il prezzo sale in fretta: dalla terza non conviene più.
   Stato salvato in S.giorno = { day, used, extra }. */
const GIORNO_LEZ = 5;
const GIORNO_COSTI = [150, 300];   // la prima e la seconda lezione comprata nello stesso giorno; dopo, basta fino a domani
const giornoCost = k => GIORNO_COSTI[k];   // undefined = per oggi non se ne comprano più
// La zona 1 è libera: serve a innamorarsi dell'app. Le sue lezioni non consumano tempo libero e non vengono mai fermate
const giornoFree = step => step && step.zone === ZONES[0].id;

function giorno(){
  const today = localDay(now());
  if (!S.giorno || S.giorno.day !== today) S.giorno = { day: today, used: 0, extra: 0 };
  return S.giorno;
}
const giornoTot = () => GIORNO_LEZ + giorno().extra;
const giornoLeft = () => Math.max(0, giornoTot() - giorno().used);
// chiamata da finishLesson per ogni lezione nuova finita (fuori dalla zona 1)
function giornoUse(step){ if (!giornoFree(step)) giorno().used++; }

// I pallini della giornata: pieni quelli usati, vuoti quelli ancora liberi
function giornoDots(){
  const g = giorno(), tot = giornoTot();
  return `<div class="gday" role="img" aria-label="Tempo libero di oggi: ${giornoLeft()} ${giornoLeft() === 1 ? "lezione" : "lezioni"} su ${tot}">
    <span class="gdots">${Array.from({ length: tot }, (_, k) => `<i class="${k < g.used ? "on" : ""}"></i>`).join("")}</span>
    <span class="gtxt">${giornoLeft() ? `Tempo libero di oggi: <b>${giornoLeft()} ${giornoLeft() === 1 ? "lezione" : "lezioni"}</b>` : "Tempo libero finito"}</span></div>`;
}

// Le frasi di fine giornata: una al giorno, sempre la stessa per tutto il giorno
const GIORNO_FINE = [
  "Per oggi basta. Vai a toccare l’erba. Letteralmente: la terra di una pianta vera.",
  "Tempo libero finito. La lavatrice ti aspetta da martedì.",
  "Hai studiato più tu oggi che il tuo basilico in tutta la sua vita. Riposati.",
  "La giornata è piena: spesa, bollette, e quella pianta vera che non annaffi da giorni.",
  "Il cervello è come il terriccio: tra un’annaffiata e l’altra va lasciato asciugare.",
  "Fine del tempo libero. Domani si ricomincia. Il bucato invece resta lì, ad aspettarti."
];

// Al posto della scheda della casella, quando il tempo libero è finito
function openGiornoFinito(i){
  const g = giorno(), cost = giornoCost(g.extra), can = cost !== undefined && S.gocce >= cost;
  const m = modal(`<div class="nodecard gend"><div class="kind" style="margin:0">La tua giornata</div><h2>Per oggi hai dato</h2>${giornoDots()}
    <p>${GIORNO_FINE[g.day % GIORNO_FINE.length]}</p>
    <p class="gnote">Ripassi, sfide e serra restano aperti. Le lezioni nuove tornano domani.</p>
    <div style="display:flex;flex-direction:column;gap:12px">
      ${cost === undefined ? `<p class="gnote">Hai già rubato due ore alla giornata: per oggi la lavatrice non ne cede altre.</p>`
        : `<button class="btn ghost" id="gBuy"${can ? "" : " disabled"}>${can ? `Rubo un’altra ora · ${cost} ${ILL.drop}` : `Un’altra ora costa ${cost} ${ILL.drop}`}</button>`}
      <button class="btn" data-close="1">Va bene, a domani</button></div></div>`);
  const buy = m.querySelector("#gBuy"); if (buy) buy.onclick = () => {
    if (!can) return;
    S.gocce -= cost; g.extra++; save(); m.remove(); bump("#pGocce");
    toast(g.extra >= 2 ? "Ora rubata. Il bucato non si piega da solo, ma va bene così." : "Ora rubata alla lavatrice.");
    startLesson(i);
  };
}
