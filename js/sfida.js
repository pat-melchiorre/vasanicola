/* ===================== SFIDA: TURNO DI NOTTE (prototipo) =====================
   Pronto soccorso delle piante, versione arcade. Hai 90 secondi e i pazienti arrivano uno dopo l'altro.
   Di ogni paziente vedi un sintomo; puoi chiederne altri (fino a 3). Poi scegli la causa.
   - Giusta: 3 punti al 1° sintomo, 2 al 2°, 1 al 3°, moltiplicati per la serie.
   - Serie: dopo 3 salvataggi di fila i punti valgono doppio, dopo 6 triplo. Un errore la azzera.
   - Sbagliata: −5 secondi (il tempo è la vera moneta: tirare a indovinare costa).
   Niente spiegazioni: qui si misura, a imparare ci pensano il Percorso e le emergenze.

   I casi NON sono scritti uno per uno: li genera un modello (cause × sintomi × piante), così non si imparano a memoria.
   Tutto dipende da un numero, il "seme": stesso seme = stessi pazienti, stessi sintomi, stesso ordine delle risposte.
   Il link per sfidare un amico contiene il seme, il tuo nome e QUANDO hai risolto ogni paziente: mentre l'amico gioca
   vede il tuo "fantasma" (quanti punti avevi tu a quel secondo). Nessun server.
   Si carica PRIMA di app.js (che al primo disegno usa sfidaFab): le cose di app.js qui si usano solo dopo un tocco. */

// --- Il modello -------------------------------------------------------------------------------
// Le cause possibili, con il nome che compare sul bottone
const CAUSES = {
  acqua: "Troppa acqua", sete: "Ha sete", luce: "Poca luce",
  scotto: "Scottatura", secca: "Aria secca", ragno: "Ragnetto rosso"
};
// Sintomi vaghi: ognuno va bene per più cause. Il primo sintomo di ogni paziente è sempre uno di questi,
// così da solo non basta e rispondere subito è un rischio vero.
const VAGUE = [
  ["Alcune foglie stanno ingiallendo.", ["acqua", "sete", "luce"]],
  ["Le foglie pendono, sembrano stanche.", ["acqua", "sete"]],
  ["Le foglie hanno delle parti marroni.", ["sete", "secca", "scotto"]],
  ["Le foglie hanno perso colore, sembrano sbiadite.", ["luce", "ragno", "scotto"]],
  ["Da settimane non fa foglie nuove.", ["luce", "acqua", "ragno"]],
  ["Ha perso qualche foglia.", ["acqua", "sete", "luce", "secca"]]
];
// Sintomi medi (restringono) e decisivi (non lasciano dubbi), due per tipo: si pesca a caso
const MID = {
  acqua: ["Le foglie gialle sono molli, non secche.", "La terra è ancora bagnata dopo una settimana."],
  sete:  ["Le foglie sono secche e accartocciate.", "Il vaso è leggerissimo quando lo sollevi."],
  luce:  ["I fusti sono diventati lunghi e sottili.", "Le foglie nuove sono piccole e pallide."],
  scotto:["Le macchie sono beige e piatte, come carta.", "Le macchie ci sono solo sulle foglie di un lato."],
  secca: ["I bordi marroni sono secchi e croccanti.", "Alcune foglie si arrotolano su sé stesse."],
  ragno: ["Da vicino le foglie sono piene di puntini chiari.", "Sotto le foglie c’è una polverina che si muove."]
};
const DECISIVE = {
  acqua: ["Nel coprivaso ristagnano due dita d’acqua.", "Il fusto, alla base, è scuro e molle."],
  sete:  ["La terra si è staccata dai bordi del vaso, dura come un mattone.", "L’ultima volta l’hai annaffiata tre settimane fa."],
  luce:  ["Si piega tutta verso la finestra.", "Sta in un angolo, a tre metri dalla finestra."],
  scotto:["Pochi giorni fa l’hai spostata in pieno sole.", "Le macchie sono comparse dopo il primo giorno sul balcone."],
  secca: ["Sta sopra il termosifone acceso.", "È inverno e in casa l’aria è caldissima e secca."],
  ragno: ["Tra foglie e fusti ci sono ragnatele sottilissime.", "Scuotendo la pianta su un foglio bianco, cadono puntini che camminano."]
};
// Chi può avere cosa: solo combinazioni vere. Fuori dal gioco: tillandsia (non ha terra), fico d'India,
// mammillaria e lithops (i sintomi "da foglia" per loro non hanno senso).
const GROUPS = [
  [["pothos","monstera","calathea","maranta","fittonia","felce","alocasia","spatifillo","begonia","ficus","gardenia","orchidea","vanda"], ["acqua","sete","luce","scotto","secca","ragno"]],
  [["sansevieria","zamioculcas"], ["acqua","luce"]],
  [["basilico","menta","rosmarino","salvia","lavanda","olivo","limone","kumquat","geranio","petunia","bouganville","ortensia"], ["acqua","sete","luce","ragno"]],
  [["echeveria","haworthia"], ["acqua","luce","scotto"]],
  [["dionea","sarracenia","drosera","cephalotus"], ["sete","luce"]],
  [["nepenthes"], ["sete","luce","secca"]]
];
// Una riga per pianta, così ogni pianta esce con la stessa probabilità (non conta quanto è grande il suo gruppo)
const PATIENTS = GROUPS.flatMap(([plants, causes]) => plants.map(p => [p, causes]));
const SF = { TIME: 90, WRONG_S: 5, QUEUE: 60 };

// Numeri "casuali" che dipendono solo dal seme (mulberry32): stesso seme, stessa sequenza su qualunque telefono
function seededRng(seed){ let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const rPick = (a, rnd) => a[Math.floor(rnd() * a.length)];
function rShuffle(a, rnd){ const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }

// Un paziente: pianta, causa, 3 sintomi (vago → medio → decisivo), 4 risposte in ordine
function makePatient(rnd, prev){
  let plant, cause;
  do { const [p, causes] = rPick(PATIENTS, rnd); plant = p; cause = rPick(causes, rnd); }
  while (prev && (plant === prev.plant || cause === prev.cause));   // mai due di fila uguali
  const vague = rPick(VAGUE.filter(([, cs]) => cs.includes(cause)), rnd);
  // Risposte sbagliate: prima le cause che il primo sintomo NON esclude (le più insidiose), poi le altre
  const tricky = rShuffle(vague[1].filter(c => c !== cause), rnd), rest = rShuffle(Object.keys(CAUSES).filter(c => c !== cause && !tricky.includes(c)), rnd);
  return { plant, cause, clues: [vague[0], rPick(MID[cause], rnd), rPick(DECISIVE[cause], rnd)], opts: rShuffle([cause, ...tricky.concat(rest).slice(0, 3)], rnd) };
}
function makeQueue(seed){ const rnd = seededRng(seed), q = []; for (let i = 0; i < SF.QUEUE; i++) q.push(makePatient(rnd, q[i - 1])); return q; }

// Punteggio da una lista di eventi [decimi di secondo, r] (r = sintomi usati; positivo salvato, negativo perso).
// Serve sia per te sia per il fantasma: i punti si ricalcolano sempre allo stesso modo.
const mult = combo => combo >= 6 ? 3 : combo >= 3 ? 2 : 1;
function scoreOf(ev, upTo = Infinity){
  let sc = 0, combo = 0, saved = 0, best = 0;
  for (const [t, r] of ev) { if (t > upTo) break;
    if (r > 0) { combo++; saved++; best = Math.max(best, combo); sc += (4 - r) * mult(combo); } else combo = 0; }
  return { sc, saved, best, combo };
}
const chState = () => (S.ch = S.ch || { name:"", played:{} });

// Link: tutto nell'#, così funziona anche senza server. JSON → base64 "da URL" (niente + / =)
const enc = o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const dec = s => { try { return JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/"))))); } catch (e) { return null; } };
const chLink = (seed, ev) => location.origin + location.pathname + "#sfida=" + enc({ s: seed, n: chState().name || "Un amico", e: ev });

// --- Ingresso ------------------------------------------------------------------------------------
const SF_IC = `<svg viewBox="0 0 32 32" width="30" height="30"><rect x="4" y="8" width="24" height="18" rx="5" fill="#fff"/><rect x="11" y="4" width="10" height="6" rx="2" fill="none" stroke="#fff" stroke-width="2.4"/><path d="M16 12v10M11 17h10" stroke="#E4483E" stroke-width="3.4" stroke-linecap="round"/></svg>`;
// La sfida riguarda tutto il percorso, non una zona: è un bottone fluttuante fisso in basso a destra (come i bottoni
// fluttuanti di Duolingo), fuori dai banner delle zone.
const sfidaFab = () => `<button class="sffab" data-sfida="1" aria-label="Sfida un amico: Turno di notte"><span class="sfico" aria-hidden="true">${SF_IC}</span><span>Sfida</span></button>`;

let G = null;   // la partita in corso

function openSfida(from){
  const st = chState();
  if (from && st.played[from.s]) return showResult(from.s, st.played[from.s], from);   // già giocata: solo il confronto
  const seed = from ? from.s : 1 + Math.floor(Math.random() * 999999);
  const intro = from ? `<p class="sfwho"><b>${esc(from.n)}</b> ti sfida: ha fatto <b>${scoreOf(from.e).sc} punti</b>. Mentre giochi vedi il suo fantasma.</p>` : "";
  const m = modal(`<div class="sfintro"><div class="sfbadge">${SF_IC.replace('width="30" height="30"', 'width="48" height="48"')}</div><h2>Turno di notte</h2>${intro}
    <ol class="sfrules"><li>Hai <b>${SF.TIME} secondi</b>. Le piante malate arrivano una dopo l’altra.</li>
    <li>Leggi il sintomo e <b>scegli la causa</b>. Se non sei sicuro, chiedi un altro sintomo.</li>
    <li>Prima rispondi, più punti: <b>3, 2 o 1</b>. Salvane 3 di fila e valgono <b>doppio</b>, 6 di fila <b>triplo</b>.</li>
    <li>Risposta sbagliata: <b>−${SF.WRONG_S} secondi</b> e la serie riparte da zero.</li></ol></div>
    <button class="btn" id="sfGo">${from ? "Accetta la sfida" : "Inizia il turno"}</button>`);
  m.querySelector("#sfGo").onclick = () => { m.remove(); startGame(seed, from); };
}

// --- Partita -------------------------------------------------------------------------------------
function startGame(seed, from){
  G = { seed, from, q: makeQueue(seed), i: 0, shown: 1, ev: [], penalty: 0, t0: 0, busy: false, over: false };
  app.innerHTML = `<section class="lesson sfgame"><div class="sfcount" aria-live="assertive">3</div></section>`;
  const el = app.querySelector(".sfcount"), quick = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let n = 3; const tick = () => { if (!G || G.seed !== seed) return; if (--n > 0) { el.textContent = n; el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop"); setTimeout(tick, 650); } else { G.t0 = performance.now(); drawPatient(); loop(); } };
  el.classList.add("pop"); setTimeout(tick, quick ? 300 : 650);
}
const elapsed = () => (performance.now() - G.t0) / 1000 + G.penalty;   // secondi "consumati", penalità comprese
const tenths = () => Math.round(elapsed() * 10);

function loop(){
  if (!G || G.over) return;
  const left = Math.max(0, SF.TIME - elapsed());
  const bar = app.querySelector(".sftime i"), txt = app.querySelector(".sftime b");
  if (bar) { bar.style.width = (left / SF.TIME * 100) + "%"; bar.parentElement.classList.toggle("low", left < 15); }
  if (txt) txt.textContent = Math.ceil(left);
  // Fantasma: i punti che l'amico aveva a questo stesso secondo
  if (G.from) { const gh = scoreOf(G.from.e, tenths()), me = scoreOf(G.ev).sc, el = app.querySelector(".sfghost");
    if (el) el.innerHTML = `${esc(G.from.n)}: <b>${gh.sc}</b> <span class="${me > gh.sc ? "up" : me < gh.sc ? "down" : ""}">${me > gh.sc ? "sei davanti" : me < gh.sc ? "sei dietro" : "pari"}</span>`; }
  if (left <= 0) return endGame();
  requestAnimationFrame(loop);
}

function drawPatient(){
  const p = G.q[G.i], s = scoreOf(G.ev), m = mult(s.combo + 1);
  const val = (4 - G.shown) * m;
  app.innerHTML = `<section class="lesson sfgame"><div class="sfhud"><button id="quit" aria-label="Esci dal turno">${ICON.x}</button>
      <div class="sftime" aria-hidden="true"><i></i><b></b></div><div class="sfsc"><b>${s.sc}</b><small>punti</small></div></div>
    <div class="sfmeta"><span class="sfcombo${s.combo >= 3 ? " hot" : ""}">${s.combo ? `Serie ${s.combo}${m > 1 ? ` · ×${m}` : ""}` : "Nessuna serie"}</span>${G.from ? `<span class="sfghost"></span>` : ""}</div>
    <div class="sfpat"><div class="sfpic">${plantSVG(p.plant, 64)}</div><div><small>Paziente ${G.i + 1}</small><b>${PLANTS[p.plant].name}</b></div><div class="sfval" aria-label="Vale ${val} punti">+${val}</div></div>
    <ol class="sfclues">${p.clues.slice(0, G.shown).map((t, k) => `<li class="sfclue${k === G.shown - 1 && k ? " new" : ""}"><span class="sfn">${k + 1}</span>${esc(t)}</li>`).join("")}</ol>
    ${G.shown < 3 ? `<button class="sfmore" id="sfMore">${ICON_LENS}<span>Altro sintomo<small>Vale 1 punto in meno</small></span></button>` : ""}
    <div class="sfopts">${p.opts.map(c => `<button class="opt" data-c="${c}">${CAUSES[c]}</button>`).join("")}</div>
    <div class="sffx" aria-live="polite"></div></section>`;
  // Uscire mette in pausa il turno solo finché decidi: se resti, il tempo riparte da dove era
  document.getElementById("quit").onclick = () => { const pausedAt = performance.now(); G.over = true;
    ask("Abbandoni il turno?", "Le piante restano in sala d’attesa. Il punteggio non conta.", "Esci", () => { G = null; render(); }, "Continuo");
    // "Esci" azzera G prima che l'osservatore se ne accorga, quindi riprende solo se hai scelto di restare
    const m = document.querySelector(".modal"), resume = () => { if (!G || !G.over) return; G.t0 += performance.now() - pausedAt; G.over = false; loop(); };
    const obs = new MutationObserver(() => { if (!m.isConnected) { obs.disconnect(); setTimeout(resume, 0); } }); obs.observe(document.body, { childList: true }); };
  document.getElementById("sfMore")?.addEventListener("click", () => { if (G.busy) return; G.shown++; drawPatient(); });
  app.querySelectorAll(".sfopts .opt").forEach(b => b.onclick = () => answer(b));
}
const ICON_LENS = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M16 16l5 5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg>`;

function answer(b){
  if (G.busy || G.over) return; G.busy = true;
  const p = G.q[G.i], ok = b.dataset.c === p.cause;
  if (!ok) G.penalty += SF.WRONG_S;
  G.ev.push([tenths(), ok ? G.shown : -G.shown]);
  const s = scoreOf(G.ev), fx = app.querySelector(".sffx");
  b.classList.add(ok ? "ok" : "ko");
  if (!ok) app.querySelector(`.sfopts .opt[data-c="${p.cause}"]`)?.classList.add("ok");
  app.querySelectorAll(".sfopts .opt, #sfMore").forEach(x => x.disabled = true);
  fx.className = "sffx show " + (ok ? "ok" : "ko");
  fx.textContent = ok ? `+${(4 - G.shown) * mult(s.combo)}${mult(s.combo) > 1 ? ` ×${mult(s.combo)}` : ""}` : `−${SF.WRONG_S} s`;
  navigator.vibrate?.(ok ? 10 : [20, 40, 20]);
  setTimeout(() => { if (!G || G.over) return; G.busy = false; G.i++; G.shown = 1; if (G.i >= G.q.length) return endGame(); drawPatient(); }, ok ? 450 : 900);
}

function endGame(){
  if (!G) return; G.over = true;
  const { seed, ev, from } = G; chState().played[seed] = ev; save();
  G = null; showResult(seed, ev, from);
}

// --- Fine turno ----------------------------------------------------------------------------------
function showResult(seed, ev, from){
  const me = scoreOf(ev), q = makeQueue(seed), lost = ev.filter(([, r]) => r < 0).length;
  let vs = "";
  if (from) { const him = scoreOf(from.e).sc;
    vs = `<div class="sfvs"><div><small>Tu</small><b>${me.sc}</b></div><span>${me.sc > him ? "Hai vinto" : me.sc < him ? "Ha vinto " + esc(from.n) : "Pareggio"}</span><div><small>${esc(from.n)}</small><b>${him}</b></div></div>`; }
  // Riepilogo: le piante viste; per quelle perse solo il nome della causa giusta (niente spiegazioni)
  const rows = ev.map(([, r], k) => { const p = q[k]; return `<li class="${r > 0 ? "ok" : "ko"}">${plantSVG(p.plant, 30)}<span>${PLANTS[p.plant].name}${r < 0 ? `<small>Era: ${CAUSES[p.cause].toLowerCase()}</small>` : ""}</span><b>${r > 0 ? "✅" : "💀"}</b></li>`; }).join("");
  app.innerHTML = `<section class="lesson sfres"><div class="lhead"><button id="quit" aria-label="Chiudi">${ICON.x}</button></div>
    <h2>Fine turno</h2><p class="sfscore"><b>${me.sc}</b> punti</p>
    <p class="sfline">${me.saved} ${me.saved === 1 ? "salvata" : "salvate"} · ${lost} ${lost === 1 ? "persa" : "perse"} · serie migliore ${me.best}</p>
    ${vs}<ul class="sflist">${rows || `<li><span>Nessun paziente visitato. Il primario non è contento.</span></li>`}</ul>
    <div class="lfoot sfacts"><button class="btn" id="sfShare">${from ? "Rimanda il risultato a " + esc(from.n) : "Sfida un amico"}</button><button class="btn ghost" id="sfNew">Nuovo turno</button></div></section>`;
  scrollTo(0, 0);
  document.getElementById("quit").onclick = () => render();
  document.getElementById("sfNew").onclick = () => openSfida();
  document.getElementById("sfShare").onclick = () => withName(() => share(seed, ev));
}

function withName(then){
  if (chState().name) return then();
  const m = modal(`<h2>Come ti chiami?</h2><p style="color:var(--ink-2);margin:6px 0 14px">Così il tuo amico sa chi lo sta sfidando.</p><input class="sfname" id="sfName" maxlength="20" autocomplete="nickname" placeholder="Il tuo nome"><button class="btn" id="sfOk">Continua</button>`);
  const inp = m.querySelector("#sfName"); setTimeout(() => inp.focus(), 50);
  m.querySelector("#sfOk").onclick = () => { const v = inp.value.trim(); if (!v) return inp.focus(); chState().name = v; save(); m.remove(); then(); };
}
async function share(seed, ev){
  const s = scoreOf(ev), url = chLink(seed, ev);
  const text = `🚑 Turno di notte\n${chState().name}: ${s.sc} punti, ${s.saved} piante salvate, serie migliore ${s.best}\n${ev.map(([, r]) => r > 0 ? "🌱" : "🥀").join("")}\nRiesci a fare meglio?`;
  try { if (navigator.share) { await navigator.share({ title: "Turno di notte", text, url }); return; } } catch (e) { if (e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(text + "\n" + url); toast("Link copiato. Incollalo nella chat con chi vuoi umiliare."); }
  catch (e) { modal(`<h2>Copia il link</h2><textarea class="sfname" rows="5" readonly>${esc(text + "\n" + url)}</textarea>`); }
}

document.addEventListener("click", e => { if (e.target.closest("[data-sfida]")) { e.stopPropagation(); openSfida(); } }, true);
// Arrivo da un link di sfida: si apre dopo lo splash, e l'indirizzo si ripulisce (ricaricando non riparte)
(function fromLink(){
  const h = location.hash.match(/^#sfida=(.+)$/); if (!h) return;
  const d = dec(h[1]); history.replaceState(null, "", location.pathname + location.search);
  if (!d || !Number.isFinite(d.s) || !Array.isArray(d.e) || d.e.length > SF.QUEUE || !d.e.every(x => Array.isArray(x) && Number.isFinite(x[0]) && Number.isInteger(x[1]) && Math.abs(x[1]) >= 1 && Math.abs(x[1]) <= 3)) return;
  d.n = String(d.n || "Un amico").slice(0, 20);
  setTimeout(() => openSfida(d), 1800);
})();
