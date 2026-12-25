/* --- La giornata: il tempo libero per le lezioni nuove ---
   Ogni giorno hai GIORNO_LEZ lezioni nuove di tempo libero; il resto della giornata se lo prende la vita
   (lavatrice, spesa, bollette). Ripassi, Ripasso degli errori, sfide, serra ed erbario non lo consumano.
   Conta solo una lezione nuova FINITA (se esci a metà non la perdi). Si azzera a mezzanotte, ora locale.
   Il tempo libero si conta in tazzine di caffè. Se ne può fare un altro con le gocce, ma il prezzo sale in fretta: dalla terza non conviene più.
   Stato salvato in S.giorno = { day, used, extra }. */
const GIORNO_LEZ = 3;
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

// Il tempo libero si conta in tazzine di caffè: piene quelle ancora da bere (con il fumo), vuote quelle già bevute
function cupSVG(full){
  return `<svg class="cup${full ? " full" : ""}" viewBox="0 0 36 34" aria-hidden="true">
    ${full ? `<path class="fumo" d="M14 9c-2-2 2-3 0-6M20 9c-2-2 2-3 0-6" fill="none" stroke="#C9BBAD" stroke-width="1.8" stroke-linecap="round"/>` : ""}
    <ellipse cx="17" cy="29.5" rx="14" ry="3.6" fill="#D9CCBD"/><ellipse cx="17" cy="28.6" rx="14" ry="3.4" fill="#EFE6DB"/>
    <path d="M26 16.5h2a3.6 3.6 0 0 1 0 7.2h-3" fill="none" stroke="#E4D8CA" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M7.5 13.5h19v4.5a9.5 9.5 0 0 1-9.5 9.5 9.5 9.5 0 0 1-9.5-9.5z" fill="#FFFDF9"/>
    <path d="M22 13.5h4.5v4.5a9.5 9.5 0 0 1-9.5 9.5c4.5-1.6 5-6 5-14z" fill="#EDE3D7"/>
    <ellipse cx="17" cy="13.5" rx="9.5" ry="2.6" fill="#E4D8CA"/>
    ${full ? `<ellipse cx="17" cy="13.7" rx="8" ry="1.9" fill="#6B4226"/><ellipse cx="15.2" cy="13.3" rx="3" ry=".7" fill="#A9744A"/>`
      : `<ellipse cx="17" cy="13.8" rx="8" ry="1.9" fill="#D6C7B6"/><ellipse cx="18.5" cy="14.1" rx="2.4" ry=".6" fill="#9B6B48" opacity=".55"/>`}
  </svg>`;
}
function giornoDots(){
  const tot = giornoTot(), left = giornoLeft();
  return `<div class="gday" role="img" aria-label="Tempo libero di oggi: ${left} caffè su ${tot}, cioè ${left} ${left === 1 ? "lezione" : "lezioni"}">
    <span class="gcups">${Array.from({ length: tot }, (_, k) => cupSVG(k < left)).join("")}</span>
    <span class="gtxt">${left ? `Tempo libero: <b>${left} caffè</b>, una lezione l’uno` : "Caffè finiti"}</span></div>`;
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
    <div style="display:flex;flex-direction:column;gap:var(--s-3)">
      ${cost === undefined ? `<p class="gnote">Tre caffè e due extra: per oggi il cuore ha detto basta.</p>`
        : `<button class="btn outline" id="gBuy"${can ? "" : " disabled"}>${can ? `${g.extra ? "Un altro?" : "Faccio un altro caffè"} · ${cost} ${ILL.drop}` : `Un altro caffè costa ${cost} ${ILL.drop}`}</button>`}
      <button class="btn" data-close="1">Va bene, a domani</button></div></div>`);
  const buy = m.querySelector("#gBuy"); if (buy) buy.onclick = () => {
    if (!can) return;
    S.gocce -= cost; g.extra++; save(); m.remove(); bump("#pGocce");
    toast(g.extra >= 2 ? "Secondo caffè extra. Stanotte si conteranno le pecore, ma va bene così." : "Caffè fatto. La lavatrice può aspettare ancora un po’.");
    startLesson(i);
  };
}

// L'interfaccia comune a js/pollice.js: app.js chiama solo queste. Per riaccendere la giornata basta caricare questo
// file al posto di pollice.js in index.html (e polCare, chiamata dalla serra, diventa una funzione vuota)
const limFree = giornoFree, limLeft = giornoLeft, limUse = giornoUse, limStop = openGiornoFinito, limInfo = giornoDots, limEmpty = "Domani";
function polCare(){}
