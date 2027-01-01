/* --- Ricerche: una storia a tappe, raccontata in chat, che porta ai semi di piante rare ---
   Le piante rare arrivano SOLO da qui, mai dal vivaio. Ogni ricerca appartiene a una famiglia di piante vicine e ha un personaggio
   che ti scrive: ogni tappa sono i suoi messaggi più i compiti sui post-it, e la tappa dopo si apre il giorno dopo.
   La storia si vive una volta sola. Poi il personaggio riscrive ogni tanto (R.back) con due compiti veloci e un altro sacchetto.
   Nel sacchetto c'è un seme a caso della famiglia, con probabilità diverse per rarità (comune 60, rara 30, rarissima 10).
   La rarissima diventa più probabile (+4 punti) a ogni sacchetto in cui non esce (pity), e quando esce si riparte da capo.
   I doppioni si tengono: sono semi di scorta (una rara morta non si ricompra) e alzano il livello di conoscenza della pianta,
   che sblocca più curiosità. Famiglia completa: badge e un seme misterioso, che si svela solo quando germoglia.
   Stato: S.ric[id] = { s: tappa, runs: sacchetti aperti, day: giorno da cui si apre la tappa, m: compiti [{id, n, keys}], from: quando è
   iniziata, news: messaggio non letto, bag: sacchetto da aprire, k: quale messaggio di ritorno }, S.seeds[pianta] = semi,
   S.rare[pianta] = livello (1-4), S.pity[famiglia], S.fams[famiglia] = quando l'hai completata.
   Si carica dopo content.js (aggiunge le piante a PLANTS) e prima di app.js: le funzioni girano solo quando servono. */

Object.assign(PLANTS, {
  fenestraria:{ name:"Fenestraria", g:"f", indoor:true, sci:"Fenestraria rhopalophylla", aka:"le dita di bambino", cost:0, fam:"sassi", rar:0,
    care:{ soak:10, thirsty:18, wilt:35, dead:60, rot:2, rule:"Poca e di rado: la terra si asciuga del tutto tra un’annaffiatura e l’altra",
      feelReady:"Asciutta in fondo: ora un po’ d’acqua le fa bene.",
      dryTip:"Le dita si raggrinziscono: ha aspettato troppo anche per lei.", wetTip:"Troppa acqua: le foglie si gonfiano, si spaccano e marciscono." }, facts:[
    "Foglie a forma di dito, con in cima una finestrella trasparente.",
    "In natura sta quasi tutta sotto la sabbia: dalla finestrella la luce entra e scende dentro la foglia.",
    "In inglese la chiamano baby toes, dita di bambino.",
    "Fa fiori a margherita, bianchi o gialli, più grandi delle foglie."] },
  pleiospilos:{ name:"Pleiospilos", g:"m", indoor:true, sci:"Pleiospilos nelii", aka:"il sasso spaccato", cost:0, fam:"sassi", rar:1,
    care:{ soak:14, thirsty:25, wilt:45, dead:70, rot:2, rule:"Pochissima: mai mentre fa le foglie nuove, che si nutrono delle vecchie",
      feelReady:"Asciutto da tanto. Se le foglie vecchie non si stanno svuotando, un po’ d’acqua.",
      dryTip:"Il pleiospilos si svuota e si raggrinzisce: è rimasto a secco troppo a lungo.", wetTip:"Troppa acqua: si gonfia, si spacca e marcisce come il lithops." }, facts:[
    "Due foglie grosse e piene di puntini: sembra un sasso spaccato a metà.",
    "Come il lithops, la coppia di foglie nuova cresce svuotando quella vecchia.",
    "Il fiore, giallo o arancio, può essere più largo di tutta la pianta.",
    "Viene dal Karoo, in Sudafrica, tra sassi che gli somigliano parecchio."] },
  conophytum:{ name:"Conophytum", g:"m", indoor:true, sci:"Conophytum", aka:"il bottone vivente", cost:0, fam:"sassi", rar:2,
    care:{ soak:12, thirsty:22, wilt:40, dead:65, rot:2, rule:"D’estate riposa e non beve. In autunno e inverno cresce: un po’ d’acqua quando la terra è asciutta",
      feelReady:"Asciutto. Se non è estate e non è chiuso nella sua buccia secca, un po’ d’acqua.",
      dryTip:"Il conophytum si affloscia: anche un sasso ha bisogno di bere, ogni tanto.", wetTip:"Acqua d’estate, mentre dorme: le radici marciscono." }, facts:[
    "Piccoli bottoni di foglie che fanno cuscini fitti, come ciottoli in un torrente.",
    "D’estate dorme avvolto in una buccia secca: quella è la foglia vecchia, che lo protegge dal sole.",
    "Ne esistono più di cento specie, tra Sudafrica e Namibia.",
    "Alcuni fanno fiori che si aprono solo di notte, e profumano."] },
  titanopsis:{ name:"Titanopsis", g:"f", indoor:true, sci:"Titanopsis calcarea", aka:"la foglia di cemento", cost:0, fam:"sassi", rar:1,
    care:{ soak:12, thirsty:22, wilt:40, dead:65, rot:2, rule:"Poca: d’estate quasi niente, in autunno e primavera quando la terra è asciutta",
      feelReady:"Asciutta fino in fondo. Se non è piena estate, un po’ d’acqua.",
      dryTip:"Le foglie si raggrinziscono e la rosetta si stringe: ha sete anche lei.", wetTip:"Troppa acqua: le foglie si gonfiano e le radici marciscono." }, facts:[
    "Foglie a spatola con la punta coperta di verruche chiare, che sembrano calcare.",
    "In Sudafrica cresce tra le rocce calcaree, dove quasi scompare.",
    "Fa rosette basse che col tempo diventano un piccolo tappeto.",
    "Tra autunno e inverno fa fiori gialli o arancio, simili a margherite."] },
  lithopsrossa:{ name:"Lithops rosso", g:"m", indoor:true, sci:"Lithops optica ‘Rubra’", aka:"il sasso rosso", cost:0, fam:"sassi", mystery:true,
    care:{ soak:14, thirsty:25, wilt:45, dead:70, rot:2, rule:"Come il lithops: pochissima, e mai mentre fa le foglie nuove",
      feelReady:"Asciutto da tanto. Solo se non sta facendo foglie nuove, un po’ d’acqua.",
      dryTip:"Dopo mesi di secco totale anche il lithops rosso si accartoccia.", wetTip:"Troppa acqua: si gonfia, si spacca e marcisce." }, facts:[
    "È una forma rossa del Lithops optica, che in natura è grigio chiaro.",
    "In cima ha finestrelle quasi trasparenti, da cui la luce entra nelle foglie.",
    "Viene dalla costa del Namib, dove le nebbie dall’oceano portano un po’ d’umidità.",
    "Cresce piano: gli servono anni per diventare un cuscinetto."] },
});
const isRare = id => !!(PLANTS[id] && PLANTS[id].fam);
const seedsOf = id => (S.seeds || {})[id] || 0;
const famPlants = fam => Object.keys(PLANTS).filter(id => PLANTS[id].fam === fam && !PLANTS[id].mystery);
const FAMS = { sassi: { name:"Sassi viventi", mystery:"lithopsrossa" } };
const RAR = ["Comune", "Rara", "Rarissima"], RARE_MAX = 4, PITY_STEP = 4;

// --- I compiti ---
// ev: l'evento che li fa avanzare (gli stessi delle missioni, più "right" = risposta giusta, "soaked" = riconosciuta troppa acqua, "stone" = la foto, "sfratto" = uno Sfratto vinto).
// only: per quali piante vale. days: conta un giorno diverso alla volta, sulla stessa pianta.
// live(r): al posto degli eventi, guarda com'è la serra adesso. Un compito finito resta finito.
const GRASSE = ["sansevieria", "zamioculcas", "ficodindia", "echeveria", "haworthia", "mammillaria", "lithops", "giada", "rosario"];
const isGrassa = id => GRASSE.includes(id) || isRare(id);
const aliveNow = () => S.garden.filter(g => !g.dead);
const RIC_TASKS = {
  grassa:  { t:"Tieni in serra una pianta grassa", n:1, live: () => aliveNow().some(g => isGrassa(g.plant)) ? 1 : 0 },
  grasse5: { t:"Rispondi bene a 5 domande sulle piante grasse", n:5, ev:"right", only:isGrassa },
  // i giorni si contano dall'ultima annaffiatura, ma mai da prima che lui te lo chieda
  secco:   { t:"Lascia una pianta grassa 3 giorni senz’acqua, e che resti sana", n:3,
    live: r => Math.max(0, ...aliveNow().filter(g => isGrassa(g.plant) && plantState(g) === "sana").map(g => Math.floor(daysSince(Math.max(g.wateredAt, g.bornAt, r.from))))) },
  dito2:   { t:"Senti la terra della stessa pianta grassa in 2 giorni diversi", n:2, ev:"feel", only:isGrassa, days:1 },
  foto:    { t:"Trova i 3 sassi vivi nella foto", n:3, ev:"stone" },
  acqua3:  { t:"Nel Turno di notte riconosci 3 piante con troppa acqua", n:3, ev:"soaked" },
  sfratto: { t:"Vinci uno Sfratto, anche uno che hai già fatto", n:1, ev:"sfratto" },
  lithops5:{ t:"Rispondi bene a 5 domande sui lithops", n:5, ev:"right", only: id => id === "lithops" },
  asciutta:{ t:"Annaffia 2 volte solo con la terra asciutta", n:2, ev:"waterOk" },
  grasse3: { t:"Rispondi bene a 3 domande sulle piante grasse", n:3, ev:"right", only:isGrassa },
};

// --- Le storie --- say: i messaggi della tappa. me: la tua risposta. end: cosa scrive quando hai finito. btn: il bottone che chiude la chat.
const RICERCHE = {
  sassi: { title:"Sassi che respirano", who:"Tizio dei sassi", fam:"sassi",
    lock:"Studia per bene il Lithops, c’è il rischio di fare danni altrimenti.",
    open: () => kOf("lithops") >= RULES.knowledgeMax,
    steps: [
      { t:"Il banchetto", tasks:["grassa", "grasse5"], btn:"Ci provo",
        say:["Ciao, sono quello del banchetto sotto casa tua. Domenica hai fissato i miei sassi per dieci minuti e poi hai comprato un calzino spaiato.",
          "Non sono sassi, sono piante. Però non le do a chiunque, l’ultimo le ha messe nell’acquario."],
        me:"Il calzino era in offerta", end:"Va bene, sai di cosa parli. Ti scrivo domani, adesso devo spiegare una cosa a un vigile." },
      { t:"La prova", tasks:["secco", "dito2"], btn:"Non tocco niente",
        say:["Di teoria ci siamo. Adesso prendi la tua pianta grassa e non fare niente.",
          "Dico sul serio. La gente non ci riesce, dopo un giorno è lì con l’annaffiatoio che le chiede scusa."],
        me:"Niente niente?", end:"Tre giorni senza annaffiare. Mia moglie al secondo aveva già ceduto. Domani ti dico come andiamo avanti." },
      { t:"La foto", tasks:["foto", "acqua3"], btn:"Ci penso io",
        say:["Problema. Mi si è rovesciata la cassetta nella ghiaia del cortile e non trovo più la merce.",
          "Ti mando una foto, tu che hai gli occhi buoni. L’amministratore mi sta guardando dalla finestra."],
        photo:true, me:"Ma sei nel MIO cortile?", end:"Trovati tutti, sei un fenomeno. Domani ti devo dire una cosa." },
      { t:"Il sacchetto", tasks:["sfratto", "lithops5"], btn:"Li caccio io",
        say:["Domenica non ci sono. L’amministratore mi ha sfrattato il banchetto, dice che gli ho riempito il cortile di afidi.",
          "Tu fai sparire gli afidi e io ti lascio un sacchetto nella buca delle lettere. Cosa c’è dentro non lo so neanch’io, le etichette erano nell’acquario."],
        me:"Quindi gli afidi sono tuoi?", end:"È nella buca. Se qualcuno chiede, noi due non ci conosciamo." },
    ],
    // dopo la storia: ogni pause giorni un messaggio nuovo e two compiti presi a caso
    back: { pause:2, two:2, tasks:["grasse3", "asciutta", "sfratto", "foto", "acqua3"], btn:"Ci sto", end:"Il sacchetto è nella buca, come l’altra volta.",
      say:["Ho trovato un altro sacchetto nel cappotto. Ti interessa?",
        "Un cliente mi ha riportato dei semi, dice che non gli facevano compagnia. Li vuoi tu?",
        "Ho fatto pace con l’amministratore. Per festeggiare ti metto da parte un sacchetto.",
        "Sto svuotando la cantina e c’è roba che non so più cosa sia. Direi che fa per te."] },
  },
};
const ricOf = id => { S.ric = S.ric || {}; return S.ric[id] = S.ric[id] || { s: 0, runs: 0 }; };
// La tappa in corso: una della storia, o il messaggio di ritorno se la storia l'hai già vissuta
const ricStep = (R, r) => r.runs ? { t:"Un altro sacchetto", say:[R.back.say[(r.k || 0) % R.back.say.length]], btn:R.back.btn, end:R.back.end, photo: r.m && r.m.some(m => m.id === "foto") } : R.steps[r.s];
const ricDone = m => m.n >= RIC_TASKS[m.id].n;

// Apre la tappa quando è arrivato il suo giorno e aggiorna i compiti che guardano la serra. La chiama render() a ogni giro.
function ricTick(){
  Object.entries(RICERCHE).forEach(([rid, R]) => {
    if (!R.open()) return;
    const r = ricOf(rid);
    if (r.m && r.m.some(m => !RIC_TASKS[m.id])) r.m = null;   // un compito che non esiste più: la tappa riparte coi compiti nuovi
    if (!r.m && (r.day || 0) <= localDay(now())) {
      const ids = r.runs ? [...R.back.tasks].sort(() => Math.random() - .5).slice(0, R.back.two) : R.steps[r.s].tasks;
      r.m = ids.map(id => ({ id, n: 0 })); r.from = now(); r.news = true; delete r.found;
    }
    if (!r.m || r.bag) return;
    r.m.forEach(m => { const T = RIC_TASKS[m.id]; if (T.live && !ricDone(m)) m.n = Math.min(T.n, T.live(r)); });
    ricCheck(R, r);
  });
}
function ricEv(ev, key){
  Object.entries(RICERCHE).forEach(([rid, R]) => {
    const r = R.open() && ricOf(rid);
    if (!r || !r.m || r.bag) return;
    r.m.forEach(m => { const T = RIC_TASKS[m.id];
      if (T.ev !== ev || ricDone(m) || (T.only && !T.only(key))) return;
      if (T.days) { const K = m.keys = m.keys || {}, d = localDay(now()); K[key] = K[key] || []; if (!K[key].includes(d)) K[key].push(d); m.n = Math.max(...Object.values(K).map(x => x.length)); }
      else m.n++;
    });
    ricCheck(R, r);
  });
}
// Tutti i compiti fatti: la tappa dopo si apre domani. All'ultima (o a un ritorno) c'è il sacchetto, che si apre dalla chat:
// così non salta fuori in mezzo a una lezione
function ricCheck(R, r){
  if (!r.m.every(ricDone)) return;
  if (r.runs || r.s === R.steps.length - 1) r.bag = true;
  else { r.s++; r.m = null; r.day = localDay(now()) + 1; }
  r.news = true; save();
  if (!document.querySelector(".modal .rlog")) setTimeout(() => toast(`${R.who} ti ha scritto: lo trovi nelle Missioni.`), 1200);
}
function openBag(rid){
  const R = RICERCHE[rid], r = ricOf(rid);
  if (!r.bag) return;
  if (r.runs) r.k = (r.k || 0) + 1;
  r.runs++; r.bag = false; r.news = false; r.m = null; r.day = localDay(now()) + R.back.pause;
  const got = ricReward(R.fam);
  save(); refreshMissBox(); sfx("done"); showFind(R, got);
}

// Il seme a caso: prima la rarità (con la rarissima che sale a ogni sacchetto a vuoto), poi la pianta di quella rarità
function rollSeed(fam){
  S.pity = S.pity || {};
  const pity = S.pity[fam] || 0, top = Math.min(60, 10 + PITY_STEP * pity), rest = 100 - top;
  const w = [rest * 2 / 3, rest / 3, top], r = Math.random() * 100;
  let rar = r < w[0] ? 0 : r < w[0] + w[1] ? 1 : 2;
  const pool = famPlants(fam);
  if (!pool.some(id => PLANTS[id].rar === rar)) rar = Math.min(...pool.map(id => PLANTS[id].rar));
  S.pity[fam] = rar === 2 ? 0 : pity + 1;
  return pickOne(pool.filter(id => PLANTS[id].rar === rar));
}
function gainSeed(id){
  S.seeds = S.seeds || {}; S.rare = S.rare || {};
  S.seeds[id] = seedsOf(id) + 1;
  const first = !S.rare[id];
  S.rare[id] = Math.min(RARE_MAX, (S.rare[id] || 0) + 1);
  S.knowledge[id] = RULES.knowledgeMax;   // si pianta subito: il seme raro non chiede di studiarla prima
  if (!S.discovered.includes(id)) { S.discovered.push(id); (S.discAt = S.discAt || {})[id] = now(); }
  return first;
}
function ricReward(fam){
  const id = rollSeed(fam), first = gainSeed(id);
  S.fams = S.fams || {};
  const full = !S.fams[fam] && famPlants(fam).every(p => S.rare && S.rare[p]);
  if (full) { S.fams[fam] = now(); S.seeds[FAMS[fam].mystery] = seedsOf(FAMS[fam].mystery) + 1; }
  return { id, first, full };
}

function showFind(R, { id, first, full }){
  const P = PLANTS[id], lv = S.rare[id];
  const line = first ? "Nuova pianta: la trovi nell’erbario, e il seme è pronto da piantare in serra."
    : `Ce l’avevi già: il seme in più è una scorta, se una muore la ripianti. E ne sai di più: conoscenza ${lv} su ${RARE_MAX}.`;
  modal(`<div style="text-align:center"><div class="kind" style="margin:0">Nel sacchetto c’era</div>
    <div class="rfind">${plantSVG(id, 120)}</div>
    <h2 style="margin:var(--s-1) 0">${esc(P.name)}</h2><span class="tag rar r${P.rar}">${RAR[P.rar]}</span>
    <p style="color:var(--ink-2);margin:var(--s-3) 0 0">${line}</p>
    ${full ? `<div class="rfam"><b>Famiglia completa: ${esc(FAMS[R.fam].name)}</b><span>Hai trovato tutte le sue piante. In regalo un seme misterioso: cosa sia, lo scopri quando germoglia.</span></div>` : ""}
    </div><button class="btn" data-close="1" style="margin-top:var(--s-4)">Evviva</button>`);
}

// --- La chat ---
const MI_MAP = `<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path d="M3 8l8-3 10 3 8-3v19l-8 3-10-3-8 3z" fill="#F3E3B5"/><path d="M11 5v19l10 3V8z" fill="#E6CF8E"/><path d="M3 24l8-3 10 3 8-3v3l-8 3-10-3-8 3z" fill="#CDB06A"/><path d="M6 19c3-1 4-5 8-5s5 3 9 1" stroke="#C0563B" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-dasharray="2.2 2.6"/><path d="M22.5 9.5l3 3m0-3l-3 3" stroke="#C0563B" stroke-width="2" stroke-linecap="round"/></svg>`;
const RIC_AV = `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="var(--sun-bg)"/><path d="M8 33c-1-11 6-20 16-20s18 8 17 19c-.6 6-8 8-17 8s-15.5-1-16-7z" fill="#C2AB84"/><path d="M8.1 33.5C9 39 16 40 24 40s16.4-2 17-8c-4 3.5-10 4.5-17 4.5s-13-.6-15.9-3z" fill="#A08A64"/><path d="M15 19c2.5-2.3 5-3 8-3" stroke="#fff" stroke-opacity=".5" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="19" cy="26" r="2.3" fill="#2D3142"/><circle cx="30" cy="26" r="2.3" fill="#2D3142"/><path d="M17.5 32c2.3-2.6 5-2.3 7-.6 2-1.7 4.7-2 7 .6" stroke="#5A4630" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const ricNews = () => Object.keys(RICERCHE).some(id => S.ric && S.ric[id] && S.ric[id].news);

// Nella finestra delle missioni, sotto i post-it: un riquadro tratteggiato (ancora da conquistare) o la chat, da toccare
function ricSection(){
  return Object.entries(RICERCHE).map(([rid, R]) => {
    if (!R.open()) return `<div class="rcard lock"><span class="rkind">${MI_MAP}Ricerca</span><b>${esc(R.title)}</b><p>${esc(R.lock)}</p></div>`;
    const r = ricOf(rid), st = ricStep(R, r), prev = r.runs ? null : R.steps[r.s - 1];
    const last = r.bag ? st.end : r.m ? st.say[st.say.length - 1] : prev ? prev.end : "Ti riscrive quando trova qualcosa.";
    return `<button class="rchat" data-ric="${rid}" aria-label="Ricerca: ${esc(R.title)}. Apri la chat${r.news ? ", c’è un messaggio nuovo" : ""}">
      <span class="rav">${RIC_AV}</span><span class="rlast"><small>Ricerca${r.runs ? "" : ` · tappa ${r.s + 1} di ${R.steps.length}`}</small><b>${esc(R.who)}</b><span>${esc(last)}</span></span>${r.news ? `<i class="dot"></i>` : ""}</button>`;
  }).join("");
}
const bub = (t, me) => `<p class="bub${me ? " me" : ""}">${esc(t)}</p>`;
function openChat(rid){
  ricTick();
  const R = RICERCHE[rid], r = ricOf(rid), fresh = r.news;
  const st = ricStep(R, r), photo = r.m && r.m.find(m => m.id === "foto"), toFind = photo && !ricDone(photo);
  const stepHTML = (x, done, k) => `<div class="rstep">Tappa ${k + 1} · ${esc(x.t)}</div>${x.say.map(t => bub(t)).join("")}${x.photo ? photoBub(rid, !done && toFind) : ""}${bub(x.me, 1)}${done ? bub(x.end) : ""}`;
  // la storia si rilegge scorrendo in su; ai ritorni resta solo il messaggio nuovo
  let log = r.runs ? "" : R.steps.slice(0, r.s).map((x, k) => stepHTML(x, true, k)).join("");
  const story = !r.runs && r.m;
  let cur = story ? stepHTML(st, false, r.s) : r.m ? st.say.map(t => bub(t)).join("") + (photo ? photoBub(rid, toFind) : "") : "";
  if (r.bag) cur += bub(st.end);
  const wait = r.m ? "" : `<p class="rwait">${r.runs ? `${esc(R.who)} ti riscrive quando trova qualcosa.` : "La prossima tappa si apre domani."}</p>`;
  const m = modal(`<div class="rtop"><span class="rav">${RIC_AV}</span><div><h2>${esc(R.who)}</h2><span>${r.bag || r.m ? "Online, purtroppo" : "Ultimo accesso alle 3:12"}</span></div></div>
    <div class="rlog${fresh ? " fresh" : ""}">${log}<div class="rcur">${cur}</div>${wait}</div>
    ${r.m && !r.bag ? `<div class="pits">${r.m.map((x, i) => postIt(x, RIC_TASKS[x.id], i)).join("")}</div>` : ""}
    ${r.bag ? `<button class="btn" data-ricbag="${rid}">Apri il sacchetto</button>` : `${toFind ? `<button class="btn" data-ricfoto="${rid}">Guarda la foto</button>` : ""}<button class="btn${toFind ? " outline" : ""}" data-close="1">${r.m ? st.btn : r.runs ? "A presto" : "A domani"}</button>`}`);
  r.news = false; save();
  // si apre sull'ultimo messaggio, come una chat vera
  const body = m.querySelector(".mbody"), from = m.querySelector(".rcur");
  if (body) { const tops = from.children.length ? from : m.querySelector(".rwait"); body.scrollTop = r.m && !r.bag ? tops.getBoundingClientRect().top - m.querySelector(".rtop").getBoundingClientRect().bottom : body.scrollHeight; }
  refreshMissBox();
}

// --- La foto: tre lithops nascosti nella ghiaia ---
// Sassi e lithops hanno la stessa forma e gli stessi colori: li distingue la fessura che li taglia da parte a parte e il disegno in cima.
// Alcuni sassi hanno una crepa che si ferma a metà, o lo stesso disegno in cima ma nessuna fessura.
const STONES = { cols: 5, rows: 6, live: 3 };
const STONE_COL = [["#c2ab84", "#a08a64"], ["#b7a99a", "#94877a"], ["#a9a79f", "#87857d"], ["#c4a58d", "#a2836b"], ["#b5ad92", "#928a70"]];
function stoneSVG(kind, c, rot){
  const [a, b] = STONE_COL[c], body = `<path d="M9 34C8 19 18 9 31 9s24 9 23 24c-.7 13-11 20-23 20S9.8 47 9 34z" fill="${b}"/><path d="M9 31C8 17 18 7 31 7s24 9 23 23c-.7 12-11 18-23 18S9.8 43 9 31z" fill="${a}"/>`;
  const top = kind >= 2 ? `${kind === 2 ? `<path d="M32 7.5c-3 8 2 12 0 20s1 14-1 20.3" stroke="${b}" stroke-width="2.8" fill="none" stroke-linecap="round"/>` : ""}<path d="M16 24c3-3 6 1 9-3M15 33c4-2 6 2 10-1M38 20c3 3 6-1 9 3M39 31c3-2 6 2 9-1" stroke="${b}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>`
    : kind === 1 ? `<path d="M34 8c-2 6 3 9 0 16l3 6" stroke="${b}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="30" r="1.8" fill="${b}"/><circle cx="24" cy="38" r="1.3" fill="${b}"/>`
    : `<circle cx="22" cy="20" r="1.8" fill="${b}"/><circle cx="41" cy="28" r="2.2" fill="${b}"/><circle cx="29" cy="37" r="1.5" fill="${b}"/>`;
  return `<svg viewBox="0 0 62 60" aria-hidden="true" style="rotate:${rot}deg">${body}${top}</svg>`;
}
// stessa foto finché la tappa non cambia: il seme è l'ora in cui è iniziata
function stonesOf(r){
  const rnd = seededRng(Math.floor(r.from / 1000)), n = STONES.cols * STONES.rows, live = new Set();
  while (live.size < STONES.live) live.add(Math.floor(rnd() * n));
  return Array.from({ length: n }, (_, i) => ({ live: live.has(i), svg: stoneSVG(live.has(i) ? 2 : [0, 0, 1, 1, 3][Math.floor(rnd() * 5)], Math.floor(rnd() * STONE_COL.length), Math.round(rnd() * 100 - 50)), dx: Math.round(rnd() * 16 - 8), dy: Math.round(rnd() * 16 - 8), k: (.85 + rnd() * .3).toFixed(2) }));
}
const photoBub = (rid, todo) => { const inner = `<span class="rmini" aria-hidden="true">${[0, 1, 2, 0, 1, 0, 0, 1].map((k, i) => stoneSVG(k === 2 ? 0 : k, i % STONE_COL.length, i * 37 - 60)).join("")}</span>`;
  return todo ? `<button class="bub pic" data-ricfoto="${rid}" aria-label="Apri la foto della ghiaia">${inner}<span>Tocca per ingrandire</span></button>` : `<div class="bub pic">${inner}</div>`; };
const NOT_ALIVE = ["Quello è un sasso.", "Sasso anche questo.", "Bello, ma non respira.", "Ghiaia, purissima ghiaia."];
function openStones(rid){
  const r = ricOf(rid), found = r.found = r.found || []; let miss = 0;
  const m = modal(`<div class="kind" style="margin:0">La foto</div><h2>Quali sono vivi?</h2>
    <p class="stsay" aria-live="polite">Cerca la fessura che li taglia in due da parte a parte.</p>
    <div class="stones" style="--cols:${STONES.cols}">${stonesOf(r).map((x, i) => `<button data-st="${i}" data-live="${x.live ? 1 : ""}" class="${found.includes(i) ? "found" : ""}" style="translate:${x.dx}px ${x.dy}px;scale:${x.k}" aria-label="Sasso ${i + 1}">${x.svg}</button>`).join("")}</div>
    <button class="btn outline" data-ric="${rid}">Torna alla chat</button>`);
  const say = m.querySelector(".stsay");
  m.querySelector(".stones").addEventListener("click", e => {
    const b = e.target.closest("[data-st]"), i = b && +b.dataset.st;
    if (!b || found.includes(i) || found.length >= STONES.live) return;
    if (!b.dataset.live) { sfx("ko"); b.classList.remove("nope"); void b.offsetWidth; b.classList.add("nope"); say.textContent = NOT_ALIVE[miss++ % NOT_ALIVE.length]; return; }
    found.push(i); b.classList.add("found"); sfx("ok"); navigator.vibrate?.(12);
    const left = STONES.live - found.length;
    say.textContent = left ? `Vivo! Ne ${left === 1 ? "manca uno" : `mancano ${left}`}.` : "Trovati tutti.";
    ricEv("stone"); save();
    if (!left) setTimeout(() => { if (m.isConnected) openChat(rid); }, 1100);
  });
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-ric],[data-ricfoto],[data-ricbag]"); if (!b) return;
  e.stopPropagation();
  if (b.dataset.ric) openChat(b.dataset.ric); else if (b.dataset.ricfoto) openStones(b.dataset.ricfoto); else openBag(b.dataset.ricbag);
}, true);
