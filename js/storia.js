/* ===================== LA STORIA DEL PERCORSO =====================
   Ogni zona è un episodio: Vasanicola lo apre quando tocchi la sua prima casella e lo chiude quando finisci il ripasso.
   I testi stanno in ZONES (content.js), qui c'è solo quando e come si vedono. Una zona senza inizio o senza fine va bene lo stesso.
   Si carica prima di app.js: le cose di app.js qui si usano solo dopo un tocco. */

const zoneOf = st => ZONES.find(z => z.id === st.zone) || ZONES[0];
// Il nome di una casella quando se ne parla da fuori (emergenze): "Ripasso" da solo non dice di quale zona
const stepName = st => st.icon === "star" ? `${st.title}: ${zoneOf(st).title}` : st.title;

// L'inizio si vede una volta sola (S.tips, come i fumetti), e mai a chi la zona l'ha già cominciata
const storyOpens = st => !!zoneOf(st).inizio && !tipSeen("inizio-" + st.zone) && STEPS.filter(s => s.zone === st.zone).every(s => !progOf(s));
// La fine arriva col ripasso di zona: chi trova caselle nuove in una zona già chiusa non la rivede
const storyEnds = st => st.icon === "star" && !!zoneOf(st).fine;

// Schermata a tutto colore (la stessa dei giorni di fila), nel colore della zona. part: "inizio" o "fine"
function storyScreen(z, part, btn, done){
  const [title, text] = z[part], n = ZONES.indexOf(z) + 1;
  app.innerHTML = `<section class="sscreen story" data-edge="${z.color}" style="--sg:${z.color};--sgd:${z.shade}">
    <div class="sstage"><div class="srays" aria-hidden="true"></div><div class="snew">${mascot(150)}</div></div>
    <div class="kind">Zona ${n}${part === "fine" ? " finita" : `, ${esc(z.title)}`}</div>
    <h1 class="slabel" tabindex="-1">${esc(title)}</h1>
    <p class="ssub">${esc(text)}</p>
    <button class="btn sgo" id="sgo">${btn}</button></section>`;
  scrollTo(0, 0);
  app.querySelector(".slabel").focus({ preventScroll: true });   // il lettore di schermo parte dal titolo
  if (part === "fine") { sfx("level"); celebrate(true); }
  document.getElementById("sgo").onclick = done;
}
function openStory(st, done){
  (S.tips = S.tips || {})["inizio-" + st.zone] = true; save();
  storyScreen(zoneOf(st), "inizio", "Andiamo", done);
}

// Il riquadro in fondo al percorso: la storia non finisce, aspetta la zona dopo
const storyNext = over => over
  ? "Sei in pari con la storia. Il prossimo episodio lo sto ancora scrivendo: intanto passa dalla serra, qualcuno avrà sete."
  : `Dopo ${esc(ZONES[ZONES.length - 1].title)} la storia va avanti: le prossime zone arrivano con gli aggiornamenti.`;
