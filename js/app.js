/* Vasanicola: motore del gioco (stato, cura, lezioni, schermate). */
/* =========================================================
   Stato salvato sul dispositivo
   ========================================================= */
const KEY = "vasanicola.v1";
// Strumenti per il test (salto dei giorni, emergenza forzata): nascosti sul sito pubblico,
// visibili aggiungendo ?test all'indirizzo, e sempre visibili fuori da vercel.app (artifact, file locale)
const DEV = new URLSearchParams(location.search).has("test") || !/vercel\.app$/.test(location.hostname);
const fresh = () => ({ ver:2, onboarded:false, gocce:0, xp:0, done:[], prog:{}, expert:{}, pots:[], slots:1, balcSlots:0, garden:[], mine:[], knowledge:{}, named:{}, discovered:[], offset:0, tutorialPlanted:false, recent:[], terms:{}, streak:{ n:0, last:null, best:0, lids:0 } });
let S = hydrate((() => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } })());
// Un salvataggio (del telefono o dell'account online) con tutto quello che serve, portato alla versione di adesso.
// Fino alla 1 una pianta si conosceva in 3 risposte e una casella aveva una lezione per tema: nessuno perde niente, chi conosceva
// una pianta la conosce ancora, e fasi e temi già fatti contano come finiti.
function hydrate(raw){
  const s = { ...fresh(), ver: 1, ...raw };
  if (s.ver < 2) {
    for (const p in s.knowledge) s.knowledge[p] = s.knowledge[p] >= 3 ? RULES.knowledgeMax : s.knowledge[p] * RULES.phase;
    for (const id in s.prog) if (!s.done.includes(id)) s.prog[id] *= RULES.rounds;
    s.ver = 2;
  }
  return s;
}
S.garden.forEach(g => { if (!g.area) g.area = "casa"; if (!g.bornAt) g.bornAt = Date.now() + S.offset; });
// Prima dei livelli l'esperienza si spendeva: la restituiamo (posti comprati, vasi, piante in serra)
if (!S.lv) { const cost = (arr, n) => arr.slice(0, n).reduce((a, b) => a + b, 0);
  S.xp += cost(RULES.slotCosts.casa, S.slots) + cost(RULES.slotCosts.balcone, S.balcSlots)
    + S.pots.reduce((a, mo) => a + (({ coprivaso:80, appeso:110, balconiera:120, terracotta:150, autoirrigante:180 })[mo] || 0), 0)
    + S.garden.reduce((a, g) => a + (PLANTS[g.plant]?.cost || 0), 0); }
delete S.sound;   // il vecchio interruttore dei suoni non c'è più: chi li aveva spenti li ritrova accesi
// Quando nasce questo giardiniere (per "Coltivi da..." nel Profilo): per chi giocava già, il giorno della pianta più vecchia
if (!S.since) S.since = Math.min(Date.now(), ...S.garden.map(g => g.bornAt || Date.now()));
// Vasi contati (dal 17/12): prima un vaso comprato si usava su tutte le piante, ora ogni vaso è un oggetto.
// Chi aveva già dei vasi ne riceve tanti quante le piante che li usano adesso, più uno libero: nessuno perde niente.
ensurePotInv();
// Salvataggio: scrive sul telefono solo se qualcosa è cambiato davvero, e in quel caso segna l'ora (S._t)
// e avvisa l'account online (js/cloud.js), che invia con un piccolo ritardo.
const DIRTY_AT_BOOT = (S._t || 0) > (S._sync || 0);   // modifiche mai inviate all'account, da prima di aprire l'app
const stamp = () => JSON.stringify({ ...S, _t: 0, _sync: 0 });
let lastSaved = stamp();
const writeLocal = () => { try { lastSaved = stamp(); localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const save = () => { const j = stamp(); if (j === lastSaved) return; S._t = Math.max(Date.now(), (S._sync || 0) + 1); writeLocal(); if (typeof cloudSoon === "function") cloudSoon(); };
const now = () => Date.now() + S.offset;
let tab = "path";

/* =========================================================
   Caselle a più lezioni: come si scelgono le domande
   ========================================================= */
const authored = st => [{ title: st.tema || "Le basi", items: st.items }, ...(EXTRA[st.id] || [])];
// Ogni tema scritto si fa in RULES.rounds lezioni, con domande diverse (pick prende prima le mai viste); alla fine c'è l'allenamento, che mescola
// tutta la casella. Con due temi sono 5 lezioni, nel ripasso di zona 3; Turno di notte e Sfratto sono una partita sola
const lessonCount = st => st.night || st.bugs ? 1 : authored(st).length * RULES.rounds + 1;
const themeOf = li => Math.floor(li / RULES.rounds);   // il tema (posto in authored) della lezione li; dopo l'ultimo c'è l'allenamento
const lessonTitle = (st, li) => { const t = authored(st)[themeOf(li)];
  return t ? t.title + (li % RULES.rounds ? " bis" : "") : st.icon === "star" ? "Ripasso a sorpresa" : "Allenamento"; };
// Chiave di una domanda, per ricordare quelle viste: il testo, o key se il testo da solo non basta (genOdd in js/esercizi.js)
const qKey = it => it.key || it.q || it.title || "";
// Storico delle domande viste: sta in una chiave a parte, così "Ricomincia da zero" non lo cancella
// e chi riparte da capo trova prima le domande che non ha mai visto.
const SEEN_KEY = "vasanicola.seen";
let SEEN = (() => { try { return JSON.parse(localStorage.getItem(SEEN_KEY) || "null"); } catch (e) { return null; } })();
if (!SEEN) { SEEN = { n:0, q:{} }; (S.recent || []).slice().reverse().forEach(k => SEEN.q[k] = ++SEEN.n); }   // eredita il vecchio elenco
const saveSeen = () => { try { localStorage.setItem(SEEN_KEY, JSON.stringify(SEEN)); } catch (e) {} };
function markSeen(it){ const k = qKey(it); if (!k) return; SEEN.q[k] = ++SEEN.n; saveSeen(); }
// Quante domande fa hai visto questa. Una mai vista vale più di tutte
const agoOf = it => { const t = SEEN.q[qKey(it)]; return t ? SEEN.n - t : 1e6; };
// Sceglie n domande dal mazzo: prima le mai viste (in ordine casuale), poi le viste da più tempo.
// Un pizzico di caso evita che due giri con lo stesso storico escano identici. first: le domande che passano davanti a tutte.
function pick(pool, n, first = () => false){
  const uniq = [...new Map(pool.map(it => [qKey(it), it])).values()];
  const best = (x, y) => y[1] - x[1];
  const list = uniq.map(it => [it, (first(it) ? 2e6 : 0) + agoOf(it) + Math.random() * 6]).sort(best);
  // dal terzo in poi i vero/falso vanno in coda a tutto, sennò la lezione è un interrogatorio
  let tf = 0; list.forEach(x => { if (x[0].t === "tf" && ++tf > 2) x[1] -= 4e6; });
  return list.sort(best).slice(0, n).map(x => x[0]);
}
// Il mazzo di una lezione: le domande scritte per il suo tema più quelle della banca (js/domande.js) dello stesso livello.
// Il ripasso di zona (stella) pesca da tutti i temi delle caselle della sua zona.
const bankOf = (st, li) => ((typeof BANK !== "undefined" && BANK[st.id]) || [])[li] || [];
const poolOf = (st, k) => [...authored(st)[k].items, ...bankOf(st, k)];
const writtenOf = st => authored(st).flatMap((l, k) => poolOf(st, k));   // tutte le domande scritte di una casella
const nodesOf = st => st.icon === "star" ? STEPS.filter(x => x.zone === st.zone) : [st];   // le caselle da cui pesca
const lessonPool = (st, k) => st.icon === "star" ? nodesOf(st).flatMap(writtenOf) : poolOf(st, k);
// Nel ripasso di zona passano davanti le piante che non conosci ancora davvero: così a fine zona di solito le hai scoperte tutte
const weakFirst = st => st.icon === "star" ? it => it.plant && kOf(it.plant) < RULES.knowledgeMax : undefined;
function practiceItems(st){
  const pool = nodesOf(st).flatMap(x => [...writtenOf(x), ...(PRACTICE[x.id] || [])]).filter(it => it.t !== "card");
  return mixLesson(st, pick(pool, 6, weakFirst(st)));   // mescola con le domande nuove (js/esercizi.js)
}
// Ogni lezione scritta ora pesca dal suo mazzo lo stesso numero di domande che aveva prima
const lessonItems = (st, li) => { const k = themeOf(li), t = authored(st)[k]; return t ? mixLesson(st, pick(lessonPool(st, k), t.items.length, weakFirst(st))) : practiceItems(st); };
// Una casella finita resta finita anche se poi le lezioni aumentano
const progOf = st => S.done.includes(st.id) ? lessonCount(st) : S.prog[st.id] || 0;
const stepDone = st => progOf(st) >= lessonCount(st);
// La casella in corso (indice in STEPS, -1 se il percorso è finito): la prima da fare dopo l'ultima toccata. Così, quando si
// aggiunge una casella in mezzo al percorso, chi l'ha già superata non torna indietro: la trova aperta, da giocare se vuole.
const curStep = () => { const reach = STEPS.reduce((r, s, i) => S.done.includes(s.id) || S.prog[s.id] > 0 ? i : r, 0);
  return STEPS.findIndex((s, i) => i >= reach && !S.done.includes(s.id)); };

/* =========================================================
   Logica del giardino
   ========================================================= */
const daysSince = t => Math.floor((now() - t) / DAY);
// wet = quante volte di fila è stata annaffiata con la terra ancora umida.
// Si asciuga di un livello ogni "soak" giorni senza acqua.
// "soak" = per quanti giorni la terra resta bagnata dopo un'annaffiatura (dipende dalla pianta).
// Catalogo del negozio. "fits" = piante adatte, con informazioni vere; "why" = perché non va bene per le altre.
/* Inventario dei vasi: S.potInv[mo] = quanti ne hai. "In uso" si conta dalla serra: le piante che lo usano (anche morte,
   finché non liberi il posto). Quando una pianta lascia il vaso, se ne va o muore e la togli, il vaso torna libero da solo.
   La balconiera conta una volta per muretto: ci stanno due piante. */
function potsUsed(mo){
  const users = S.garden.filter(g => g.pot === mo);
  if (mo !== "balconiera") return users.length;
  return new Set(users.map(g => Number.isInteger(g.spot) && ROOMS.balcone.spots[g.spot]?.box !== undefined ? "b" + ROOMS.balcone.spots[g.spot].box : "p" + S.garden.indexOf(g))).size;
}
// (anche per i salvataggi che arrivano dall'account online, che possono essere di prima dei vasi contati)
function ensurePotInv(){ if (!S.potInv) { S.potInv = {}; (S.pots || []).forEach(mo => { S.potInv[mo] = potsUsed(mo) + 1; }); } }
const potsOwned = mo => { ensurePotInv(); return S.potInv[mo] || 0; };
const potsFree = mo => potsOwned(mo) - potsUsed(mo);
const POT_SHOP = {
  coprivaso:{ name:"Coprivaso della nonna", cost:80, show:"spatifillo", effect:"Solo estetico.", tag:"Solo bellezza",
    desc:"Ceramica a fiorellini sopra il solito vaso col foro. La nonna approva.",
    fits: id => PLANTS[id].indoor, why:"È un vaso da interno: fuori si riempie di pioggia e diventa una piscina." },
  coprivasoex:{ name:"Coprivaso dell’ex", cost:80, show:"sansevieria", showState:"secca", effect:"Solo estetico.", tag:"Solo bellezza",
    desc:"L’unica cosa buona che ti ha lasciato.",
    fits: id => PLANTS[id].indoor, why:"È un coprivaso da interno: fuori si riempie di pioggia, e non è il caso di aggiungere altre lacrime." },
  appeso:{ name:"Vaso appeso", cost:110, show:"pothos", effect:"Solo estetico.", tag:"Solo bellezza",
    desc:"Per le piante che ricadono. Foglie libere, mensole pure.",
    fits: id => ["pothos","petunia","felce","nepenthes","rosario","platicerio"].includes(id), why:"È per le piante ricadenti: questa cresce dritta, o è troppo pesante per stare appesa." },
  balconiera:{ name:"Balconiera di legno", cost:250, show:"geranio", effect:"Si appoggia sul muretto del balcone e ci stanno due piante: la seconda non occupa un posto in più.", tag:"Un posto in più",
    desc:"Due piante, un posto solo: la seconda entra gratis. Il piccione l’ha già collaudata.",
    fits: id => ["geranio","petunia","basilico","menta","salvia","lavanda","rosmarino","ciclamino","viola"].includes(id), why:"È da balcone, per fiori e aromatiche: questa sta meglio in un vaso suo." },
  terracotta:{ name:"Vaso di terracotta", cost:150, show:"lavanda", effect:"Asciuga prima: la terra resta bagnata meno a lungo e un’annaffiatura di troppo fa meno danni. In cambio, ha sete un po’ prima.", tag:"Asciuga prima",
    desc:"Porosa: l’acqua in più esce dalle pareti. Perdona chi annaffia troppo.",
    fits: id => ["olivo","rosmarino","lavanda","ficodindia","salvia","limone","kumquat","sansevieria","zamioculcas","geranio","bouganville","echeveria","haworthia","mammillaria","lithops","giada","rosario","fenestraria","pleiospilos","conophytum","lithopsrossa"].includes(id),
    why:"Asciuga in fretta: per una pianta che vuole la terra sempre umida è un piccolo deserto." },
  autoirrigante:{ name:"Vaso Oblò", cost:180, show:"basilico", effect:"È un autoirrigante: riserva d’acqua sul fondo, la pianta resta senza sete molto più a lungo.", tag:"Riserva a vista",
    desc:"Dall’oblò vedi quanta acqua gli resta. Lui beve da solo, tu controlli ogni tanto. Si spera.",
    fits: id => ["basilico","menta","felce","spatifillo","ortensia","calathea","maranta","fittonia","petunia"].includes(id),
    why:"Tiene la terra sempre umida: per una pianta che teme i ristagni è una condanna." }
};
// Piante che non cambiano mai vaso, con il motivo (vale per qualsiasi modello)
function potBlock(id){
  if (id === "tillandsia") return "Vive senza terra: niente vaso, solo un pezzo di legno.";
  if (id === "vanda") return "Vive a radice nuda nel suo vaso di vetro vuoto: nella terra soffoca.";
  if (id === "orchidea") return "Ha bisogno del vaso trasparente: le sue radici fanno la fotosintesi.";
  if (PLANTS[id].care.bog || PLANTS[id].torba) return "Le carnivore vogliono plastica e torba: la ceramica e la terracotta rilasciano minerali che le avvelenano.";
  return "";
}
const potFits = (model, id) => !potBlock(id) && POT_SHOP[model].fits(id);
// Effetto del vaso sui tempi dell'acqua (solo dove è vero): terracotta asciuga prima, autoirrigante fa durare l'acqua
function potCare(c, model){
  if (model === "terracotta") { const soak = Math.max(1, Math.round(c.soak * .7)), thirsty = Math.max(soak + 1, Math.round(c.thirsty * .8)), wilt = Math.max(thirsty + 1, Math.round(c.wilt * .85));
    return { ...c, soak, thirsty, wilt, dead: Math.max(wilt + 1, Math.round(c.dead * .9)), rot: c.rot + 1 }; }
  if (model === "autoirrigante") return { ...c, thirsty: Math.round(c.thirsty * 1.5), wilt: Math.round(c.wilt * 1.4), dead: Math.round(c.dead * 1.3) };
  return c;
}
const care = g => potCare(PLANTS[g.plant].care, g.pot);
const wetLevel = g => Math.max(0, (g.wet || 0) - Math.floor(daysSince(g.wateredAt) / care(g).soak));
// il seme misterioso non dice cosa sia finché non germoglia
const nameOf = g => g.nick || (PLANTS[g.plant].mystery && stageOf(g) === "seme" ? "Seme misterioso" : PLANTS[g.plant].name);
// Accordo maschile/femminile in base alla pianta (il basilico, la menta...)
const gen = (id, m, f) => PLANTS[id].g === "m" ? m : f;
function plantState(g){ if (g.dead) return g.cause === "marcita" ? "marcita" : "secca";
  const w = care(g).bog ? 0 : wetLevel(g); if (w >= 2) return "fradicia"; if (w === 1) return "zuppa";
  const d = daysSince(g.wateredAt), c = care(g);
  if (d >= c.dead) return "secca"; if (d >= c.wilt) return "appassita"; if (d >= c.thirsty) return "assetata"; return "sana"; }
const STATE_LINE = {
  sana:["Sta bene, e nessuno sa bene perché.","Sta benone: goditela finché dura.","Viva e vegeta, nel senso letterale."],
  assetata:["Ha sete, e comincia a portarti rancore.","Ti fissa da stamattina perché ha sete.","Gradirebbe un bicchiere d’acqua, magari due."],
  appassita:["Respira ancora, a fatica, e sa di chi è la colpa.","Fa un po’ di scena, però ha ragione lei."],
  secca:["Ci ha lasciati, ma ha lasciato un seme e un certo risentimento."],
  zuppa:["Ha bevuto, anche troppo.","Sta facendo il bagno, e nessuno gliel’aveva chiesto."],
  fradicia:["Le radici stanno soffocando e chiedono aria.","Basta un altro sorso e marcisce."],
  marcita:["Annegata d’affetto, ma ha lasciato un seme."]
};
const pickLine = (k, i) => STATE_LINE[k][i % STATE_LINE[k].length];
// Quando una pianta muore, il soprannome se ne va con lei (resta solo il ricordo, in g.rip)
// Giorni di vita: dalla semina a oggi (o al giorno della morte). Primo giorno = 1.
const ageOf = g => Math.floor(((g.dead ? g.diedAt : now()) - g.bornAt) / DAY) + 1;
const ageText = g => { const a = ageOf(g); return a === 1 ? "Primo giorno di vita" : `${a} giorni di vita`; };
// Traguardi da festeggiare: una settimana, un mese, cento giorni, un anno
const MILESTONES = [[7,"Una settimana insieme: per te potrebbe essere un record."],[30,"Un mese insieme, ormai fa parte della famiglia."],[100,"Cento giorni: questa pianta si fida di te, non deluderla."],[365,"Un anno insieme. Nessuno ci avrebbe scommesso, tu per primo."]];
let cheers = [];
function settleMilestones(){
  S.garden.forEach(g => { if (g.dead) return;
    const m = MILESTONES.filter(([d]) => ageOf(g) >= d).pop();
    if (m && (g.mile || 0) < m[0]) { if (g.mile !== undefined || ageOf(g) - m[0] < 7) cheers.push(`${nameOf(g)}: ${m[1]}`); g.mile = m[0]; } });
}
// Dopo la risemina la pianta ricresce: giorni di gioco per tornare adulta, in proporzione alla realtà
const GROW_DAYS = { basilico:6, menta:6, petunia:8, felce:12, spatifillo:10, calathea:12, salvia:10, geranio:10, rosmarino:14, lavanda:14,
  pothos:10, ortensia:14, zamioculcas:20, sansevieria:21, ficus:18, monstera:18, bouganville:25, ficodindia:25, tillandsia:25, orchidea:30, limone:35, olivo:40, drosera:14, dionea:30, sarracenia:30, nepenthes:30,
  alocasia:20, fittonia:10, maranta:14, begonia:14, echeveria:20, haworthia:22, mammillaria:30, lithops:40, fenestraria:30, pleiospilos:40, conophytum:35, lithopsrossa:40, gardenia:30, kumquat:35, cephalotus:40, vanda:40,
  ciclamino:25, viola:8, pinguicula:20, utricularia:14, anthurium:25, stella:20, giada:30, rosario:18, platicerio:35, olmo:45 };
const STAGES = [[.15, "seme", "Seme"], [.45, "germoglio", "Germoglio"], [1, "piantina", "Piantina"]];
// Rigogliosa: solo per chi ha il disegno apposta (FLORA.stages). Serve una settimana da adulta senza mai sete né troppa acqua;
// alla prima trascuratezza torna adulta e il conto riparte
const RICH_DAYS = 7;
const drawStage = g => g.rich ? "rigogliosa" : stageOf(g);
function settleRich(){
  S.garden.forEach(g => {
    if (!FLORA[g.plant]?.stages) return;
    if (g.dead || g.growAt || g.em || plantState(g) !== "sana") { delete g.goodSince; if (!g.dead) delete g.rich; return; }
    g.goodSince ||= now();
    if (!g.rich && daysSince(g.goodSince) >= RICH_DAYS) { g.rich = true; cheers.push(`${nameOf(g)} è rigogliosa: una settimana senza un solo errore. Sospetto.`); }
  });
}
const growDays = g => GROW_DAYS[g.plant] || 10;
const growFrac = g => g.growAt ? (now() - g.growAt) / (growDays(g) * DAY) : 1;
// Stadio attuale: "adulta" se non sta crescendo, altrimenti il primo stadio la cui soglia non è ancora superata
function stageOf(g){ const f = growFrac(g); const st = STAGES.find(([t]) => f < t); return st ? st[1] : "adulta"; }
// la tillandsia non passa da seme e germoglio: parte già pianta, piccolissima
const STAGE_NAMES = { tillandsia: { seme:"Piccolissima", germoglio:"Piccola" } };
const stageLabel = g => g.rich ? "Rigogliosa" : (STAGE_NAMES[g.plant] || {})[stageOf(g)] || (STAGES.find(([, k]) => k === stageOf(g)) || [,, "Adulta"])[2];
function settleGrowth(){
  S.garden.forEach(g => { if (!g.dead && g.growAt && growFrac(g) >= 1) { delete g.growAt; cheers.push(g.again ? `${nameOf(g)} è di nuovo una pianta adulta: il ciclo della vita ricomincia, in vaso.` : `${nameOf(g)} è una pianta adulta, cresciuta da seme senza nemmeno un tutorial su YouTube.`); delete g.again; } });
}
function kill(g, cause, note, at){ if (FLORA[g.plant]?.stages) g.diedAs = drawStage(g); delete g.rich; delete g.goodSince; delete g.growAt; g.diedAt = Math.min(at || now(), now()); g.dead = true; g.cause = cause; g.note = note || null; delete g.em; if (g.nick) { g.rip = g.nick; delete g.nick; } }
// Ogni giorno passato, ogni pianta sana senza emergenze ha una probabilità di averne una.
// Si scelgono solo problemi di cui hai già fatto la casella, così la cura la conosci (o dovresti).
const EM = { chance:.1, maxActive:2, deadline:7, calm:4, cureGocce:3, cureXp:5 };
function rollEmergency(g, at){
  const pool = Object.keys(EMERG).filter(id => EMERG[id].plant === g.plant && S.done.includes(EMERG[id].step) && id !== g.lastEm);
  if (!pool.length) return;
  const id = pool[Math.floor(Math.random() * pool.length)];
  g.em = { id, at, retryAt:0 }; g.lastEm = id;
}
function settleEmergencies(){
  const today = Math.floor(now() / DAY);
  if (S.emDay == null) S.emDay = today;
  while (S.emDay < today) {
    S.emDay++;
    const at = S.emDay * DAY;
    S.garden.forEach(g => {
      if (g.dead || g.em || g.growAt || (g.calmUntil || 0) > at || S.garden.filter(x => x.em).length >= EM.maxActive) return;
      if (Math.random() < EM.chance) rollEmergency(g, at);
    });
  }
  // Un’emergenza ignorata troppo a lungo uccide la pianta
  S.garden.forEach(g => { if (!g.dead && g.em && now() - g.em.at >= EM.deadline * DAY) kill(g, "emergenza", `Nessuno se n’è occupato. ${EMERG[g.em.id].why}`, g.em.at + EM.deadline * DAY); });
}
function settleDeaths(){ S.garden.forEach(g => { if (!g.dead && daysSince(g.wateredAt) >= care(g).dead) kill(g, "secca", null, g.wateredAt + care(g).dead * DAY); }); }
// Piante su cui hai appena fatto la prova del dito (vale finché non annaffi o passa il tempo)
// Prova del dito: per ogni pianta, fino a quando mostrare il risultato (tempo reale, non tempo di gioco)
const FEEL_MS = 6000;
let felt = new WeakMap();
const feltNow = g => (felt.get(g) || 0) > Date.now();
function soilFeel(g){
  const c = care(g), d = daysSince(g.wateredAt), st = plantState(g);
  if (wetLevel(g) > 0) return c.feelWet || "È fango, ti sporca le dita: niente acqua per un po’.";
  if (d < c.soak) return c.feelDamp || "È ancora umida e fresca sotto il dito, quindi niente acqua.";
  if (st === "assetata" || st === "appassita") return c.feelDry || "È secca e dura anche più in fondo: serve acqua, subito.";
  return c.feelReady || "È asciutta nei primi centimetri: è il momento giusto per annaffiare.";
}
/* --- Prova del dito: scena a tutto schermo (per le piante ridisegnate, quelle in FINGER_AT) ---
   1. compare il vaso della pianta in grande; 2. un dito col guanto da giardinaggio scende e affonda nel terriccio;
   3. risale (sporco di terra se è bagnata); 4. al suo posto il verdetto in grande, il tempo di leggerlo, poi sparisce tutto.
   Il guanto evita di scegliere un colore di pelle e sta bene col tema. */
// pianta -> punto (x) dove entra il dito: dove le foglie lasciano scoperta la terra (il centro della pianta è 100;
// la bocca del vaso nuovo è più stretta, quindi i punti stanno più vicini al centro)
// per ogni pianta: dove entra il dito (x, dove le foglie lasciano scoperta la terra) e a che altezza "sparisce" (cut):
// per le piante con la chioma che arriva fino alla terra (menta) il taglio è più alto, così non si vede il dito sotto le foglie
const FINGER_AT = { basilico: { x: 98 }, menta: { x: 128 }, spatifillo: { x: 115 }, pothos: { x: 128 },
  sansevieria: { x: 127 }, monstera: { x: 125 }, lavanda: { x: 122 }, olivo: { x: 125 }, alocasia: { x: 127 },
  // ridisegnate da Pat: il dito entra a destra dello stelo, dove la terra è libera (l'orchidea nella corteccia, la tillandsia niente: non ha terra)
  rosmarino: { x: 125 }, salvia: { x: 124 }, limone: { x: 122 }, ficodindia: { x: 127 }, orchidea: { x: 121 },
  zamioculcas: { x: 132 }, calathea: { x: 132 }, felce: { x: 132 }, ficus: { x: 128 }, geranio: { x: 125 }, petunia: { x: 124 }, dionea: { x: 120 }, nepenthes: { x: 122 },
  haworthia: { x: 128 }, ortensia: { x: 113 }, bouganville: { x: 128 }, sarracenia: { x: 128 }, drosera: { x: 128 }, fittonia: { x: 100 }, maranta: { x: 100 }, begonia: { x: 128 }, echeveria: { x: 128 }, mammillaria: { x: 128 }, lithops: { x: 128 }, gardenia: { x: 108 }, kumquat: { x: 128 }, cephalotus: { x: 104 }, vanda: { x: 121, y: 106, gradi: -63 }, pleiospilos: { x: 128 }, conophytum: { x: 128 }, lithopsrossa: { x: 128 }, fenestraria: { x: 128 } }, FINGER_PLANTS = new Set(Object.keys(FINGER_AT));
function feelKind(g){
  const c = care(g), st = plantState(g);
  if (wetLevel(g) > 0) return "fango";
  if (daysSince(g.wateredAt) < c.soak) return "umida";
  if (st === "assetata" || st === "appassita") return "secca";
  return "asciutta";
}
const FEEL_HEAD = { fango:"Fango.", umida:"Umida.", asciutta:"Asciutta.", secca:"Secca." };
// chi non ha terra nel vaso (vanda): il dito tocca le radici, e si parla di loro
const NUDE_HEAD = { fango:"Fradicie.", umida:"Bagnate.", asciutta:"Argentate.", secca:"Secche." };
// Prova del dito, vasi speciali: larghezza del vaso disegnato (coordinate normali) e colori della terra da ricolorare.
// La balconiera manca apposta: resta ingrandita come il vaso di base ed esce dallo schermo.
const FX_POTW = { terracotta:58.7, "terracotta:lucertola":58.7, autoirrigante:58, appeso:41.5, "appeso:ragno":41.5, coprivaso:60.2, coprivasoex:55.9 };
// [colore della terra, quanto è più chiara o scura della terra principale]; la balconiera ha anche le zolle (path che partono da y 5xx)
const FX_SOIL = { terracotta:[["#733826",1]], "terracotta:lucertola":[["#733826",1]], autoirrigante:[["#6D4025",1],["#5F3923",.88]],
  appeso:[["#5E371F",1]], "appeso:ragno":[["#5E371F",1]], coprivaso:[["#593420",1],["#6A412B",1.18]], coprivasoex:[["#553322",1],["#6B412C",1.25]], balconiera:[["#684026",1]] };
const soilTint = (svg, model, soil) => {
  for (const [c, k] of FX_SOIL[model] || []) svg = svg.replace(new RegExp(c, "gi"), k === 1 ? soil : shade(soil, k));
  return model === "balconiera" ? svg.replace(/fill="#744826"( d="M\d+ 5\d\d)/g, `fill="${shade(soil, 1.12)}"$1`) : svg;
};
function fingerScene(g){
  const kind = feelKind(g), text = soilFeel(g), ex = (FINGER_AT[g.plant] || {}).x || 97, nude = (FLORA[g.plant] || {}).roots, ey = nude ? FINGER_AT[g.plant].y : 75, cut = nude ? 400 : (FINGER_AT[g.plant] || {}).cut || 75.5, head = (nude ? NUDE_HEAD : FEEL_HEAD)[kind];
  // Inquadratura sul solo vaso: è il vaso vero della pianta (base, terracotta, appeso, coprivasi, balconiera...), ingrandito,
  // con tutto quello che ha nella serra: macchie, lumachina, ragnetto, lucertola. Il colore della terra anticipa già il risultato.
  const soil = { fango:"#3a2617", umida:"#5b3d26", asciutta:"#8a6a48", secca:"#a9845a" }[kind];
  const model = potOf(g), pd = potDrawing(g.plant, model, POTS[g.plant], kind === "fango", soil, nude ? plantState(g) : undefined);
  if (model === "base:lumaca") pd.over = BASE_SNAIL;
  // Il vaso è disegnato nelle coordinate normali (viewBox 120x132). Lo ingrandiamo con un'unica trasformazione T:
  // il punto dove nasce la pianta (60, terriccio del vaso) finisce in (100, 74.5), dove entra il dito, e il vaso diventa
  // largo circa 130. La balconiera è lunga: la ingrandiamo come il vaso di base e lasciamo che esca dallo schermo.
  // Pianta e pezzi davanti (over) usano la stessa T, così tutto combacia.
  const sy = pd.soil || 85, s = 130 / ((model && FX_POTW[model]) || 56.8), T = `translate(${r1(100 - 60 * s)} ${r1(74.5 - sy * s)}) scale(${s.toFixed(4)})`;
  // a radice nuda: prima fondo e radici, poi il dito, poi il vetro
  const pot = nude ? `<g transform="${T}">${pd.back}<g transform="translate(0 ${r1(sy - 86)})">${nude(plantState(g), drawStage(g))}</g></g>` : `<g transform="${T}">${soilTint(pd.back + pd.front, model, soil)}</g>` +
    (kind === "secca" ? `<path d="M70 72l6 2-3 2M120 71l-5 3 4 2" stroke="#7d5f3d" stroke-width="1.2" fill="none" stroke-linecap="round"/>` : "");
  // i pezzi del vaso che stanno davanti a pianta e dito: le due corde davanti del vaso appeso (il dito passa dietro),
  // la lucertola, la lumachina
  const front = pd.over ? `<g transform="${T}">${pd.over}</g>` : "";
  // Il dito: entra in diagonale dall'alto a destra (asse a 40°). È ritagliato sulla superficie della terra,
  // quindi la punta "sparisce" quando affonda. Pelle rosata, unghia sul lato in vista.
  const finger = `<g clip-path="url(#fxSoil)"><g transform="translate(${ex} ${ey}) rotate(${(FINGER_AT[g.plant] || {}).gradi || -40})"><g class="fx-finger">
    <path d="M0-16H230V16H0A16 16 0 0 1 0-16z" fill="#e3a18c"/><path d="M0 6H230V16H0A16 16 0 0 1-10.6 12z" fill="#c9836f"/>
    <path d="M4-13.5H22Q26-8 22-3H6Q1-3 0.5-8Q1-13 4-13.5z" fill="#f3cabd"/><path d="M22-13.5Q26-8 22-3" stroke="#d99b88" stroke-width="1.4" fill="none"/>
    ${nude ? "" : kind === "fango" ? `<path class="fx-dirt" d="M26-16H0A16 16 0 0 0 0 16H26Q20 8 28 2Q22-6 26-16z" fill="${soil}"/>` : kind === "umida" ? `<path class="fx-dirt" d="M9-14H0A16 16 0 0 0 0 14H9Q5 0 9-14z" fill="${soil}" opacity=".45"/>` : ""}
    <path d="M62-6q4 3 0 6M66-6q4 3 0 6M112-7q4 3 0 6" stroke="#c9836f" stroke-width="1.6" fill="none" stroke-linecap="round"/></g></g></g>`;
  // gobbe di terra che si sollevano dove entra il dito
  const bumps = nude ? `<g transform="${T}">${pd.front}</g>` : [[9,6.5],[21,5],[30.5,4],[-9,4.5],[-16.5,3]].map(([x, r]) => [ex + x, r]).filter(([x, r]) => x + r < 156 && x - r > 44).map(([x, r], k) => `<path class="fx-crumb" style="--k:${k}" d="M${x - r} 75.5a${r} ${r} 0 0 1 ${2 * r} 0z" fill="${soil}"/>`).join("");
  const clip = `<clipPath id="fxSoil"><path d="M-200-300H400V${cut}H-200z"/></clipPath>`;
  // La pianta c'è, davanti al dito (il dito passa tra le foglie e affonda nella terra): è il suo disegno senza vaso,
  // con la stessa T del vaso (plantSVG la mette già sul terriccio di quel vaso, rimpicciolita nel vaso appeso).
  const plant = plantSVG(g.plant, 100, plantState(g), drawStage(g), model, true)
    .replace(new RegExp(`<svg [^>]*?viewBox="${PLANT_VB}"`), `<svg x="${r1(100 - 60 * s)}" y="${r1(74.5 - sy * s)}" width="${r1(120 * s)}" height="${r1(132 * s)}" viewBox="0 0 120 132" overflow="visible"`);
  const art = `<svg viewBox="0 0 200 190" overflow="visible" aria-hidden="true">${clip}${pot}${finger}${bumps}${plant}${front}</svg>`;
  const fx = document.createElement("div");
  fx.className = `fx-feel k-${kind}`; fx.setAttribute("role", "dialog"); fx.setAttribute("aria-label", `Prova del dito: ${head} ${text}`);
  fx.innerHTML = `<div class="fx-scene">${art}</div><div class="fx-result"><span>Prova del dito</span><h2>${head}</h2><p>${esc(text)}</p></div>`;
  document.body.append(fx); document.documentElement.classList.add("locked");
  // tempo di lettura: ~70 ms a carattere, minimo 2,4 secondi
  const read = Math.max(2400, text.length * 70), timers = [];
  const close = () => { timers.forEach(clearTimeout); fx.classList.add("out"); document.documentElement.classList.remove("locked"); setTimeout(() => fx.remove(), 260); };
  timers.push(setTimeout(() => fx.classList.add("show-result"), 2100), setTimeout(close, 2100 + read));
}

/* --- Scuotila: la prova al posto del dito per le piante senza terra (la tillandsia vive appesa e beve dall'aria) ---
   Si capisce dal peso e da cosa cade: se gocciola è ancora fradicia, se è pesante ha bevuto da poco, se è leggera
   è ora del bagno, se è leggerissima e frusciante ha sete da troppo. Stessa scena a tutto schermo del dito. */
const NOSOIL = new Set(["tillandsia"]);
const SHAKE_HEAD = { fango:"Gocciola.", umida:"Pesante.", asciutta:"Leggera.", secca:"Leggerissima." };
function shakeScene(g){
  const kind = feelKind(g), text = soilFeel(g);
  // cosa cade mentre la scuoti: gocce se è bagnata, pezzetti secchi se ha sete da troppo, niente se è leggera e basta
  const drops = { fango: 7, umida: 2, asciutta: 0, secca: 0 }[kind], flakes = kind === "secca" ? 3 : 0;
  const fall = [...Array(drops)].map((_, k) => { const dx = (k % 2 ? 1 : -1) * (14 + 9 * (k >> 1)), x = 100 + (k % 2 ? 1 : -1) * (6 + 3 * k);
      return `<path class="fx-drop" style="--d:${(.35 + k * .13).toFixed(2)}s;--dx:${dx}px" d="M${x} 84c3.5 6 6 9.5 6 13a6 6 0 0 1-12 0c0-3.5 2.5-7 6-13z" fill="#8fcaff"/>`; }).join("")
    + [...Array(flakes)].map((_, k) => `<path class="fx-drop flake" style="--d:${(.5 + k * .25).toFixed(2)}s;--dx:${(k - 1) * 22}px" d="M${88 + k * 12} 92l11-5-3 10z" fill="#b89a63"/>`).join("");
  // righette del movimento ai lati
  const swish = `<g class="fx-swish" fill="none" stroke="var(--ink-2)" stroke-width="2.4" stroke-linecap="round" opacity=".5"><path d="M40 70q-8 16 0 32M30 76q-5 10 0 20"/><path d="M160 70q8 16 0 32M170 76q5 10 0 20"/></g>`;
  // la pianta senza il suo <svg> esterno, dentro un <g>: un <svg> annidato non si lascia ruotare dalle animazioni CSS.
  // Con il suo supporto (la corteccia della tillandsia): è il suo vaso, e si scuote tutto insieme
  const raw = plantSVG(g.plant, 100, plantState(g), drawStage(g), null, false);
  const plant = `<g transform="translate(10 -40) scale(1.5)">${raw.slice(raw.indexOf(">") + 1, raw.lastIndexOf("</svg>"))}</g>`;
  const art = `<svg viewBox="0 0 200 190" overflow="visible" aria-hidden="true">${swish}<g class="fx-shake">${plant}</g>${fall}</svg>`;
  const fx = document.createElement("div");
  fx.className = `fx-feel k-${kind}`; fx.setAttribute("role", "dialog"); fx.setAttribute("aria-label", `Scuotila: ${SHAKE_HEAD[kind]} ${text}`);
  fx.innerHTML = `<div class="fx-scene">${art}</div><div class="fx-result"><span>Scuotila</span><h2>${SHAKE_HEAD[kind]}</h2><p>${esc(text)}</p></div>`;
  document.body.append(fx); document.documentElement.classList.add("locked");
  const read = Math.max(2400, text.length * 70), timers = [];
  const close = () => { timers.forEach(clearTimeout); fx.classList.add("out"); document.documentElement.classList.remove("locked"); setTimeout(() => fx.remove(), 260); };
  timers.push(setTimeout(() => fx.classList.add("show-result"), 2100), setTimeout(close, 2100 + read));
}

const kOf = id => S.knowledge[id] || 0;
const isReady = id => kOf(id) >= RULES.knowledgeMax;
const inGarden = id => S.garden.some(g => g.plant === id);
// Due aree: in casa solo piante da casa, sul balcone tutte. Il balcone si apre finendo la zona 1.
const AREAS = { casa:{ title:"Casa", lead:"Il davanzale, dove stanno solo le piante da interni, come te d’inverno." }, balcone:{ title:"Balcone", lead:"Sole, vento e piccioni. Qui sta bene tutto, anche le piante da casa." } };
const slotsOf = a => a === "casa" ? S.slots : S.balcSlots;
// Piante che occupano un posto: in una balconiera con due piante, la seconda non conta (due piante, un posto solo)
const inArea = a => { const n = S.garden.filter(g => g.area === a).length; if (a !== "balcone") return n;
  const R = ROOMS.balcone, held = new Set(S.garden.filter(g => g.area === "balcone" && Number.isInteger(g.spot) && R.spots[g.spot]?.box !== undefined).map(g => g.spot));
  return n - R.spots.filter((sp, k) => { const h = halvesOf(R, k); return h.length && h.every(j => held.has(j)); }).length; };
const freeSlots = a => slotsOf(a) - inArea(a);
const balconyOpen = () => STEPS[curStep()]?.zone !== "z1";
const fitsIn = (id, a) => a === "balcone" || PLANTS[id].indoor;
const thirstyCount = () => S.garden.filter(g => g.em || ["assetata","appassita","secca","marcita"].includes(plantState(g))).length;

/* =========================================================
   Render
   ========================================================= */
const app = document.getElementById("app");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));
// Colore delle fasce di sistema: guarda cosa c'è appena sotto la barra di stato e appena sopra la barra home e usa quel
// colore (e lo stesso per il theme-color della barra di Safari). Salta toast, barra in alto e navbar, che galleggiano sopra
// la schermata e non sono il suo fondo.
const SAFE = (() => { const p = document.createElement("div"); p.style.cssText = "position:fixed;visibility:hidden;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)"; document.documentElement.appendChild(p); const s = getComputedStyle(p); const r = { t: parseFloat(s.paddingTop) || 0, b: parseFloat(s.paddingBottom) || 0 }; p.remove(); return r; })();
// Due usi diversi:
// - fasce (html::before/after, sotto modali e splash): solo la pagina. Se la pagina arriva già da sola sotto la barra
//   la fascia resta trasparente, così il contenuto che scorre si vede e non viene tagliato.
// - colore della barra di stato (theme-color, che su iPhone colora la barra in alto): tutta la pila, modali, prova del dito
//   e splash compresi. Parte dal primo fondo pieno e ci sovrappone i velini trasparenti sopra (lo sfondo scuro delle modali).
// Un fondo a sfumatura (la stanza della serra) conta col suo primo colore in alto e con l'ultimo in basso.
function edgeColor(y, side, over){
  const skip = ".toasts, .toast, .top, .shead, .tabs, .zfix, .hint, .update";
  const veils = [], rgb = s => s.match(/[\d.]+/g).map(Number);
  for (const el of document.elementsFromPoint(innerWidth / 2, y)) {
    if (el === document.documentElement || el === document.body || el === app || el.closest(skip)) continue;
    if (!over && !app.contains(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.width < innerWidth * .9) continue;   // una casella, una card: contenuto, non il fondo
    const cs = getComputedStyle(el); let v;
    if (cs.backgroundImage !== "none") {
      const cols = /gradient/.test(cs.backgroundImage) && cs.backgroundImage.match(/rgba?\([^)]+\)/g);
      if (!cols) { if (veils.length) continue; return ""; }   // un'immagine vera: non si sa che colore ha
      v = rgb(side === "t" ? cols[0] : cols[cols.length - 1]).slice(0, 3);
    } else {
      const m = cs.backgroundColor.match(/rgba?\([^)]+\)/); if (!m) continue;
      v = rgb(m[0]); const al = v.length > 3 ? v[3] : 1;
      if (!al) continue;
      if (al < 1) { veils.push(v); continue; }
    }
    if (!over && (side === "t" ? r.top <= .5 : r.bottom >= innerHeight - .5)) return "";
    return blend(v, veils);
  }
  if (!over) return "";
  // nessun fondo pieno: sotto c'è il colore della pagina (body cambia colore con la sezione, es. l'erbario)
  const m = getComputedStyle(document.body).backgroundColor.match(/rgba?\([^)]+\)/);
  return m ? blend(rgb(m[0]), veils) : "";
}
// il fondo pieno con sopra i velini trasparenti, dal più basso al più alto
function blend([r, g, b], veils){
  for (const [vr, vg, vb, va] of [...veils].reverse()) { r = r * (1 - va) + vr * va; g = g * (1 - va) + vg * va; b = b * (1 - va) + vb * va; }
  return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
}
let edgeRaf = 0;
function syncEdges(){
  cancelAnimationFrame(edgeRaf);
  edgeRaf = requestAnimationFrame(() => {
    // una schermata a tutto colore (data-edge) decide da sola, senza cercare cosa c'è sotto le barre:
    // su iPhone la ricerca per punti a volte non la trovava (fasce bianche sulla schermata del fagiolo)
    const own = app.querySelector(":scope > [data-edge]")?.dataset.edge;
    const yt = SAFE.t + 2, yb = innerHeight - SAFE.b - 2, root = document.documentElement.style;
    const t = own || edgeColor(yt, "t"), b = own || edgeColor(yb, "b"), bar = edgeColor(yt, "t", true) || t;
    t ? root.setProperty("--edge-t", t) : root.removeProperty("--edge-t");
    b ? root.setProperty("--edge-b", b) : root.removeProperty("--edge-b");
    document.querySelectorAll('meta[name="theme-color"]').forEach(mt => { mt.dataset.def ??= mt.content; mt.content = bar || mt.dataset.def; });
  });
}
// cambia la schermata, o si apre/chiude qualcosa sopra (modali, prova del dito, splash): si ricalcola
new MutationObserver(syncEdges).observe(app, { childList: true });
new MutationObserver(syncEdges).observe(document.body, { childList: true });
addEventListener("resize", syncEdges);
// Toast in pila: se arrivano più eventi insieme compaiono uno sotto l'altro (al massimo TOAST_MAX, i più vecchi lasciano posto)
// e se ne vanno in ordine dal primo, a TOAST_GAP l'uno dall'altro. Ognuno resta almeno il tempo per leggerlo.
const TOAST_MAX = 4, TOAST_GAP = 600;
let toastLast = 0;   // quando se ne va l'ultimo della pila: il prossimo non può andarsene prima
function toastStack(){ let s = document.querySelector(".toasts"); if (!s) { s = document.createElement("div"); s.className = "toasts"; s.setAttribute("role", "status"); s.setAttribute("aria-live", "polite"); document.body.appendChild(s); } return s; }
// Le variabili del CSS lette dal JavaScript, così tempi e curve stanno in un posto solo (:root in app.css)
const cssVar = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const cssMs = n => parseFloat(cssVar(n)) * (cssVar(n).endsWith("ms") ? 1 : 1000);
function toastOut(t){
  if (!t.isConnected || t.classList.contains("out")) return;
  t.classList.add("out");   // sfuma sul posto, senza schiacciarsi
  setTimeout(() => {
    if (!t.isConnected) return;
    // quelli sotto salgono morbidi al posto lasciato libero (FLIP: misuro prima e dopo, poi animo la differenza)
    const rest = [...t.parentNode.children].filter(n => n !== t), y0 = rest.map(n => n.getBoundingClientRect().top);
    t.remove();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    rest.forEach((n, k) => { const dy = y0[k] - n.getBoundingClientRect().top;
      if (dy) n.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], { duration: cssMs("--t-base"), easing: cssVar("--ease-out") }); });
  }, cssMs("--t-base"));
}
function toast(msg, html){
  const s = toastStack(), t = document.createElement("div"); t.className = "toast";
  if (html) t.innerHTML = msg; else t.textContent = msg; msg = t.textContent;
  if ([...s.children].some(x => !x.classList.contains("out") && x.textContent === msg)) return;   // lo stesso messaggio due volte no
  const live = [...s.querySelectorAll(".toast:not(.out)")]; if (live.length >= TOAST_MAX) toastOut(live[0]);
  s.appendChild(t);
  const now = Date.now(), at = Math.max(now + Math.min(7000, 2000 + msg.length * 45), toastLast + TOAST_GAP);
  toastLast = at; setTimeout(() => toastOut(t), at - now);
}
function bump(sel){ const el = document.querySelector(sel); if (el) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); } }

function topbar(){
  const n = S.streak.n, lv = levelInfo(S.xp).n;
  // per ora al posto della mascotte c'è il pollice verde (js/pollice.js); se il pollice è spento torna la mascotte
  // ordine delle pillole: esperienza, fagiolo, pollice verde, gocce (se il pollice è spento a sinistra torna la mascotte)
  return `<header class="top">${window.polPill ? "" : `<button class="brand${emPlants().length ? " worried" : ""}" data-welcome="1" aria-label="Vasanicola: il tuo personaggio di oggi${emPlants().length ? ", ci sono emergenze" : ""}">${mascot(34, emPlants().length ? "sad" : "happy")}</button>`}<div class="tstats">
    <button class="pill sun" id="pXp" data-level="1" aria-label="Livello ${lv}">${ILL.sun}${lv}</button>
    <button class="pill streak${streakToday() ? "" : " off"}" data-streak="1" aria-label="${n} giorni di fila${streakToday() ? "" : ", oggi ancora da fare"}">${beanIcon(24)}${n}</button>
    ${window.polPill ? polPill() : ""}
    <span class="pill water" id="pGocce" role="img" aria-label="${S.gocce} gocce">${ILL.drop}${S.gocce}</span></div></header>`;
}
// Navbar in basso, stile Finch: una pillola bianca che galleggia, solo icone, e un riquadro chiaro dietro la sezione attiva
// che scivola da una voce all'altra quando cambi sezione.
const TABS = ["path", "serra", "erbario", "negozio", "mie", "profilo"];
const tabsNow = () => TABS.filter(x => x !== "mie" || mieReady());   // "Le mie piante" arriva dopo il tutorial
let navFrom = null;   // sezione da cui arrivi: serve per far scivolare il riquadro e la pagina dal lato giusto
// Gli scarti dell'effetto elastico (in px) e la durata. La durata cresce poco con la distanza (da .24s per la voce
// accanto a .33s per quella in fondo): così più la voce è lontana, più il riquadro corre veloce.
function navVars(cur, from){
  const s = Math.abs(cur - from) + 1, r = cur > from, px = v => v + "px";
  const [l1, x1, l2, x2, l3, x3] = r ? [8, -1, 5, -5, -1, 1] : [-7, -1, 0, -5, -1, 2];
  return `--l1:${px(l1)};--x1:${px(x1)};--l2:${px(l2)};--x2:${px(x2)};--l3:${px(l3)};--x3:${px(x3)};--dur:${(.24 + .03 * (s - 2)).toFixed(2)}s`;
}
function tabbar(){
  const tabs = tabsNow(), cur = tabs.indexOf(tab), from = navFrom === null ? cur : tabs.indexOf(navFrom);
  const t = (id, label, icon, dot) => `<button data-tab="${id}" aria-label="${label}${dot ? ", ci sono piante che hanno bisogno di te" : ""}" ${tab === id ? 'aria-current="page"' : ""}>${dot ? '<span class="dot"></span>' : ""}${adesivo(icon)}</button>`;
  return `<nav class="tabs${from !== cur ? " moved" : ""}" aria-label="Sezioni" style="--n:${tabs.length};--i:${cur};--f:${from};--m:${Math.min(cur, from)};--s:${Math.abs(cur - from) + 1};${navVars(cur, from)}"><span class="tabhl" aria-hidden="true"></span>${t("path","Percorso",ILL.path)}${t("serra","Serra",ILL.serra, thirstyCount() > 0)}${t("erbario","Erbario",ILL.book)}${t("negozio","Negozio",ILL.shop)}${mieReady() ? t("mie","Le mie piante",ILL.mine, mieList().some(mieDue)) : ""}${t("profilo","Profilo",ILL.me)}</nav>`;
}
function render(){
  settleDeaths(); settleGrowth(); settleEmergencies(); settleRich(); settleMilestones(); settleStreak(); levelCheers(settleLevel()); ricTick(); save();
  // un toast per evento: escono in pila uno dopo l'altro
  if (cheers.length && S.onboarded) { const list = cheers; cheers = []; list.forEach((m, k) => setTimeout(() => toast(m), 300 + k * 150)); }
  if (lvToast && S.onboarded) { const msg = lvToast; lvToast = ""; setTimeout(() => toast(msg, true), 300); }
  if (!S.onboarded) return renderOnboarding();
  if (wiz) return;   // mentre inserisci una pianta vera niente ridisegni sotto i piedi (js/mie.js)
  setTimeout(() => missSplash(), cssMs("--t-slow"));   // una missione finita mentre eri in lezione o in sfida: la festa arriva adesso (js/missioni.js)
  // All'apertura la schermata di Vasanicola compare solo se c'è un'emergenza
  if (!welcomed) { welcomed = true; if (emPlants().length) return renderWelcome(true); }
  // finché il tutorial del primo basilico non è finito si torna in serra (js/consigli.js)
  if (needsBasil() || (S.tut && S.tutorialPlanted)) { tab = "serra"; S.serraView = "stanza";
    const pot = S.garden.find(g => g.plant === "basilico"); roomArea = pot ? pot.area : placeSpots(roomArea, "basilico").length ? roomArea : basilHome(); }
  // Ambiente sonoro: solo in serra, e cambia con stanza, meteo e ora (js/suoni.js)
  ambience(tab === "serra" ? { area: roomArea, weather: weatherNow(), night: nightNow() > .5 } : null);
  const body = tab === "path" ? renderPath() : tab === "serra" ? renderSerra() : tab === "negozio" ? renderNegozio() : tab === "mie" ? renderMie() : tab === "profilo" ? renderProfilo() : renderErbario();
  // La barra in alto (fagiolo, gocce, livello) c'è solo nel Percorso, attaccata all'intestazione della zona
  // cambio di sezione: la pagina nuova entra con una dissolvenza e un piccolo scivolamento dal lato da cui arrivi
  const dir = navFrom && navFrom !== tab ? Math.sign(TABS.indexOf(tab) - TABS.indexOf(navFrom)) : 0;
  // (in Serra la stanza è fissa a tutto schermo: solo dissolvenza, uno scivolamento la farebbe saltare)
  app.innerHTML = (tab === "path" ? topbar() : "") + `<main class="${tab === "path" ? "" : "notop"}${tab === "serra" ? " serram" : ""}${dir ? ` pagein${dir > 0 && tab !== "serra" ? " fromr" : dir < 0 && tab !== "serra" ? " froml" : ""}` : ""}">${body}</main>` + tabbar();
  navFrom = tab;
  streakNotice();
  // il menu prende il colore subito, prima di qualunque misura (altrimenti passa per il grigio e si vede un lampo);
  // il menu prende il colore della pagina; in serra quello del pavimento
  const nav = tab === "serra" ? roomNavColor(roomArea) : null;
  if (nav) document.documentElement.style.setProperty("--navbg", nav); else document.documentElement.style.removeProperty("--navbg");
  // l'Erbario è marrone come la copertina di un quaderno da campo: tutta la pagina, e il menu un filo più scuro
  document.body.classList.toggle("erb", tab === "erbario");
  if (tab === "erbario") document.documentElement.style.setProperty("--navbg", "#6b452a");
  const bar = app.querySelector(".top"); if (bar) document.documentElement.style.setProperty("--toph", bar.offsetHeight + "px");
  if (tab === "serra") fitRoom();
  // il disegno dell'avatar si stringe nel cerchio prima che lo schermo si ridisegni: prima lo faceva un attimo dopo e si vedeva un sussulto
  if (tab === "profilo" && typeof fitAvatars === "function") fitAvatars(app);
  if (tab === "path") requestAnimationFrame(updatePathSide);   // Sfida e Allenati sotto il banner giusto (js/allena.js)
  tipForTab();   // fumetto della prima volta in serra ed erbario (js/consigli.js)
}

/* --- Bentornato: si vede una volta a ogni apertura, dopo l’onboarding --- */
let welcomed = false;
// Il "personaggio" del giorno dipende dallo stato della serra: il primo che corrisponde vince
// Il personaggio di oggi: titolo, sottotitolo e cosa dice Vasanicola nella nuvoletta (una a caso tra tre)
function todayCharacter(st){
  if (!S.garden.length) return ["Erborista da Divano", "Sa tutto sulle piante e non ne ha nemmeno una.",
    ["Tanta teoria e nemmeno un vaso: il davanzale ti aspetta.", "Sai già più cose di metà dei fiorai, ora prova a tenerne viva una.", "Le piante finte non contano, te lo dico per il tuo bene."]];
  if (st.em) return ["Custode in Allarme Rosso", st.em === 1 ? "Una pianta ha un problema e tu stai leggendo questa frase." : `${["", "", "Due", "Tre", "Quattro"][st.em] || st.em} piante hanno un problema e tu stai leggendo questa frase.`,
    ["C’è un’emergenza in serra, e non è un’esercitazione.", "Sono un vaso parlante e sono preoccupato, quindi fai tu.", "In serra c’è chi ha bisogno di te adesso, non dopo la lezione."]];
  if (st.dead > st.alive) return ["Negromante del Davanzale", "Di piante ne ha, vive è un altro discorso.",
    ["Il davanzale sembra un campo di battaglia, e lo dico con affetto.", "Qui ne ho viste di cose secche.", "Chi ripianta ha ancora speranza, e qualche goccia da parte."]];
  if (st.thirsty) return ["Custode della Siccità", st.thirsty === 1 ? "Una pianta ha sete e tu, evidentemente, hai altro da fare." : "Le piante hanno sete e tu, evidentemente, hai altro da fare.",
    ["Senti questo rumore? Sono foglie che si accartocciano.", "Chiedono solo un bicchiere d’acqua, almeno per ora.", "Il dito nella terra non morde, provare per credere."]];
  if (st.wet) return ["Alluvione Ambulante", "Ama le piante, solo un po’ troppo.",
    ["L’acqua è vita, ma troppa acqua fa una palude.", "Le radici non sanno nuotare, nemmeno un po’.", "Posa l’annaffiatoio piano piano, e tieni le mani dove posso vederle."]];
  if (st.alive >= 4) return ["Entità del Pollice Verde", "Tutte vive e nessuna emergenza, il che è quasi inquietante.",
    ["Sto controllando se è un bug.", "Mi fai quasi paura, continua così.", "Il davanzale ti applaude in silenzio, per fotosintesi."]];
  return ["Apprendista del Davanzale", "Poche piante, ma vive: si parte da qui.",
    ["Poche ma buone, come le amicizie vere.", "Si comincia così, e un giorno ti ritrovi una giungla in salotto.", "Oggi ce la facciamo, me lo sento nelle radici."]];
}
// Schermata di Vasanicola. Si apre in due modi:
// - toccando la mascotte (alert = false): solo il personaggio di oggi e un bottone, niente riepiloghi;
// - all'apertura dell'app, ma solo se ci sono emergenze (alert = true): mostra soltanto le piante
//   in emergenza, e toccandone una si va dritti in serra con l'emergenza aperta.
const emPlants = () => S.garden.map((g, i) => ({ g, i })).filter(({ g }) => !g.dead && g.em);
function renderWelcome(alert = false){
  const alive = S.garden.filter(g => !g.dead), states = alive.map(plantState);
  const st = { alive: alive.length, dead: S.garden.length - alive.length, em: alive.filter(g => g.em).length,
    thirsty: states.filter(x => x === "assetata" || x === "appassita").length, wet: states.filter(x => x === "zuppa" || x === "fradicia").length };
  const [title, sub, says] = todayCharacter(st);
  // la più in pericolo (meno giorni rimasti) per prima
  const emLeft = g => Math.max(1, EM.deadline - Math.floor((now() - g.em.at) / DAY));
  const ems = alert ? emPlants().sort((x, y) => emLeft(x.g) - emLeft(y.g)) : [];
  const rows = ems.length ? `<div class="wems">${ems.map(({ g, i }) => {
    const left = emLeft(g);
    return `<button class="wem" data-wem="${i}">${plantSVG(g.plant, 48, plantState(g), drawStage(g), potOf(g))}<span><b>${esc(nameOf(g))}</b>${esc(EMERG[g.em.id].title)}<small>${left === 1 ? "Ultimo giorno" : `Ancora ${left} giorni`}</small></span>${IC("alert")}</button>`;
  }).join("")}</div>` : "";
  app.innerHTML = `<section class="welcome"><div class="wbody">
    <div class="wsay">${esc(says[Math.floor(Math.random() * says.length)])}</div>
    ${mascot(150, ems.length ? "sad" : "happy")}
    <h1>${title}</h1><p class="wsub">${sub}</p>
    ${rows}</div>
    <div class="wacts"><button class="btn ${ems.length ? "bad" : ""}" data-go="${ems.length ? "serra" : "path"}">${ems.length ? "Corri in serra" : "Continua il percorso"}</button></div></section>`;
  // "Corri in serra": dritti alla pianta più in pericolo, nella sua stanza, con la sua scheda aperta
  app.querySelectorAll("[data-go]").forEach(b => b.onclick = () => { if (ems.length) return goToPlant(ems[0].i); tab = b.dataset.go; render(); scrollTo(0, 0); });
  app.querySelectorAll("[data-wem]").forEach(b => b.onclick = () => goToPlant(+b.dataset.wem));
}

// Apre la serra nella stanza della pianta i, con la sua scheda di dettaglio già aperta
function goToPlant(i){
  const g = S.garden[i]; if (!g) return;
  tab = "serra"; S.serraView = "stanza"; roomArea = g.area; listOpen = false; sheetPlant = i; sheetFresh = true;
  render(); scrollTo(0, 0);
}

/* --- Onboarding --- */
// Primo avvio: due schermate, poi subito la prima lezione (come Duolingo: si impara facendo).
// È sempre la stessa mascotte: nella prima schermata sta piccola al centro, con "Avanti" si ingrandisce finché il
// faccione riempie lo schermo e il suo vaso diventa il fondo arancione su cui sta il testo della seconda.
// Gocce, esperienza, serra ed erbario si spiegano con un fumetto la prima volta che li incontri (js/consigli.js).
let onbBig = !!S.onbBig;   // si ricorda a che schermata eri
function renderOnboarding(){
  // ogni schermata ha un bottone e un'azione sotto ("Ho già un account" / "Indietro"): titoli e bottoni stanno alla stessa altezza
  const foot = (n, title, text, btns) => `<div class="onbfoot onbp${n}"${(n === 2) !== onbBig ? " hidden" : ""}>
    <div class="onbtext"><h1>${title}</h1><p>${text}</p></div>${btns}</div>`;
  app.innerHTML = `<section class="onb${onbBig ? " big" : ""}"><div class="onbfill"></div><div class="onbm">${mascot(120, "happy")}</div>
    ${foot(1, "Ciao, sono Vasanicola.", "Il basilico, come quello del supermercato che ti è morto sul davanzale dopo due settimane.", `<button class="btn" id="onbNext">Avanti</button><button class="plink onbacc" id="onbLogin">Ho già un account</button>`)}
    ${foot(2, "Tranquillo, capita a tutti.", "Da qui in poi le piante le teniamo vive insieme, una domanda alla volta.", `<button class="btn light" id="onbGo">Stavolta è la volta buona</button><button class="btn ghost" id="onbBack">Indietro</button>`)}</section>`;
  const sec = app.querySelector(".onb");
  onbPlace(sec); onbMouth(sec, onbBig);
  // Come Duolingo: chi ha già giocato su un altro telefono entra subito, senza rifare l'introduzione
  document.getElementById("onbLogin").onclick = () => typeof openSignIn === "function" && openSignIn();
  document.getElementById("onbGo").onclick = () => { S.onboarded = true; welcomed = true; onbBig = false; delete S.onbBig; save(); startLesson(0, 0); };
  // Avanti e Indietro: la stessa mascotte va dalla posizione piccola a quella grande, o il contrario.
  // Il testo di partenza sparisce subito, quello d'arrivo compare alla fine.
  const go = big => {
    const m = sec.querySelector(".onbm"), from = m.style.transform, out = sec.querySelector(big ? ".onbp1" : ".onbp2"), inn = sec.querySelector(big ? ".onbp2" : ".onbp1");
    onbBig = S.onbBig = big; save(); sec.classList.toggle("big", big);
    inn.hidden = false; onbPlace(sec);   // prima si mostra il testo d'arrivo: serve a misurare dove sta il titolo
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !m.animate) { out.hidden = true; onbMouth(sec, big); return; }
    onbMouth(sec, big, cssMs("--t-xlong"));
    m.animate([{ transform: from }, { transform: m.style.transform }], { duration: cssMs("--t-xlong"), easing: cssVar("--ease-inout") });
    inn.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }],
      { duration: cssMs("--t-slow"), delay: cssMs("--t-xlong") - cssMs("--t-fast"), easing: cssVar("--ease-out"), fill: "backwards" });
    out.animate([{ opacity: 1 }, { opacity: 0 }], { duration: cssMs("--t-fast") }).finished.then(() => { out.hidden = true; });
  };
  document.getElementById("onbNext").onclick = () => go(true);
  document.getElementById("onbBack").onclick = () => go(false);
}
// La bocca della mascotte: aperta in piccolo, sorriso chiuso in grande. Con ms anima il passaggio: prima si chiude in
// una linea (e il pieno sparisce), poi la linea si inarca e si accorcia fino al sorriso.
// Tornando indietro, lo stesso al contrario. Senza ms mette subito la bocca giusta.
function onbMouth(sec, big, ms = 0){
  const el = sec.querySelector(".mouth"), set = (v, fill) => { el.setAttribute("d", mouthD(v)); el.style.fillOpacity = fill; };
  const [a, b] = big ? [MOUTH.open, MOUTH.smile] : [MOUTH.smile, MOUTH.open];
  if (!ms) return set(b, big ? 0 : 1);
  const mix = (p, q, t) => p.map((x, i) => x + (q[i] - x) * t);
  const t0 = el._t0 = performance.now();   // un nuovo passaggio ferma quello in corso
  const step = now => { if (el._t0 !== t0) return;
    // la linea dura un attimo: ci si arriva accelerando (primo 35%) e se ne riparte subito verso il sorriso
    const t = Math.min(1, (now - t0) / ms), cut = .35, h1 = Math.min(1, t / cut) ** 2, h2 = 1 - (1 - Math.max(0, (t - cut) / (1 - cut))) ** 2;
    set(t < cut ? mix(a, MOUTH.line, h1) : mix(MOUTH.line, b, h2), big ? 1 - h1 : h2);
    if (t < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
// Dove sta la mascotte (e da dove parte il fondo arancione) nella schermata attuale. Proporzioni prese dal disegno di Pat:
// - piccola: testa al 37% dell'altezza, larga circa 2 volte la sua misura base ogni 400px di schermo;
// - grande: occhi al 29% dell'altezza e il bordo del vaso al 60% (e comunque un po' sopra il titolo), la testa esce dai lati.
function onbPlace(sec){
  const W = sec.clientWidth, H = sec.clientHeight, m = sec.querySelector(".onbm");
  let k, x, y;
  if (onbBig) {
    // il bordo del vaso va al 60% dell'altezza, ma sempre almeno --s-10 sopra il titolo (sugli schermi bassi il testo sale)
    const f = sec.querySelector(".onbp2"), title = f.offsetTop + f.querySelector("h1").offsetTop, rim = Math.min(H * .6, title - parseFloat(cssVar("--s-10")));   // il taglio del vaso sta un po' sopra il titolo
    k = Math.max((rim - H * .29) / 34, W / 76);   // 34: dagli occhi al bordo del vaso; 76: larghezza della testa (unità del disegno)
    x = W / 2 - 60 * k; y = H * .29 - 56 * k;
    sec.style.setProperty("--rim", `${Math.round(y + 90 * k)}px`);   // il fondo arancione parte dal bordo del vaso
  } else {
    const top = sec.querySelector(".onbp1").offsetTop;
    k = Math.min(W * .0049, H * .0026); x = W / 2 - 60 * k; y = Math.min(H * .37 - 62 * k, top - 16 - 132 * k);
  }
  m.style.transform = `translate(${r1(x)}px, ${r1(y)}px) scale(${k.toFixed(3)})`;
}
addEventListener("resize", () => { const sec = document.querySelector(".onb"); if (sec) onbPlace(sec); });

/* --- Percorso --- */
function renderPath(){
  tickWeeds();   // erbacce spuntate dall'ultima visita (js/weeds.js)
  const cur = curStep();
  const offsets = PATH_OFFSETS;   // zig-zag delle caselle (definito in js/weeds.js, serve anche alle erbacce)
  return `<div class="zspacer" aria-hidden="true"></div>` + ZONES.map((z, zi) => {
    const steps = STEPS.map((s, i) => [s, i]).filter(([s]) => s.zone === z.id);
    const first = steps[0][1], open = cur === -1 || first <= cur;
    const nodes = steps.map(([s, i], k) => {
      const done = S.done.includes(s.id), current = i === cur, locked = cur !== -1 && i > cur;
      const pr = progOf(s), n = lessonCount(s), partial = !done && pr > 0;
      const cls = (done ? "done" : current ? "current" : locked ? "locked" : "open") + ((current || partial) ? " ringed" : "") + (s.night ? " night" : "");
      // Turno di notte e Sfratto tengono la loro icona anche da completati, così si distinguono dalle lezioni; il colore lo dà la casella
      const ico = locked ? NODE_IC("lock") : done && !s.night && !s.bugs ? NODE_IC("check") : NODE_IC(s.icon);
      // Il fumetto: sulla casella in corso, e su quelle aggiunte dopo in una zona che hai già passato
      const say = current ? (!limLeft() && !limFree(s) ? limEmpty : partial ? "Continua" : S.done.length ? "Avanti" : "Inizia da qui") : cls.startsWith("open") && !partial ? "Nuova" : "";
      // Lo stepper è una barra ad anello attaccata al bordo della casella in corso: si riempie di una sezione per lezione fatta
      const ring = (current || partial) ? ringSVG(pr / n) : "";
      return `<div class="nodewrap" style="transform:translateX(${offsets[k % offsets.length]}px)">
        <button class="node ${cls}" data-step="${i}" aria-label="${esc(s.title)}${done ? ", completato" : locked ? ", bloccato" : `, lezione ${pr + 1} di ${n}`}" ${locked ? "aria-disabled=\"true\"" : ""}>${ring}${say ? `<span class="bubble">${say}</span>` : ""}${ico}</button>
        <div class="nodelabel">${esc(s.title)}</div>${weedsAt(i, offsets[k % offsets.length])}${flowersAt(i, offsets[k % offsets.length])}${k < steps.length - 1 ? tilesAt(i, offsets[k % offsets.length], k === 0) : ""}</div>`;
    }).join("");
    // Come Duolingo: in mappa ogni zona inizia con un'etichetta tra due linee; il banner vero è UNO solo, fisso in alto
    // (zoneBanner), e cambia zona quando l'etichetta gli passa sotto. La prima zona non ha etichetta: c'è il banner.
    const label = zi ? `<div class="zdiv${open ? "" : " locked"}"><span>${open ? "" : IC("lock").replace("<svg", '<svg width="16" height="16"')}${esc(z.title)}</span></div>` : "";
    return `<section class="zsec" data-zone="${z.id}" data-zi="${zi}" style="--z:${z.color};--zs:${z.shade}">${label}
      <div class="path">${nodes}</div></section>`;
  }).join("") + zoneBanner(cur) + testTools() + `<div class="teaser">${storyNext(cur === -1)}</div>`;
}

// Barra ad anello attorno alla casella in corso: un rettangolo arrotondato che passa a metà della barra, misurato sulle
// variabili del CSS (casella, spessore, raggio), quindi si adatta da solo. Il riempimento è lo stesso percorso tratteggiato
// (pathLength 100: la percentuale è direttamente la lunghezza) con le estremità tonde. Parte dal centro in alto, senso orario.
function ringSVG(frac){
  const px = n => parseFloat(cssVar(n));
  const sw = px("--ringw"), w = px("--nw") + 2 * sw, h = px("--nh") + px("--depth-l") + 2 * sw, r = px("--r-l") + sw / 2, e = sw / 2;
  const d = `M${w / 2} ${e}H${w - e - r}A${r} ${r} 0 0 1 ${w - e} ${e + r}V${h - e - r}A${r} ${r} 0 0 1 ${w - e - r} ${h - e}H${e + r}A${r} ${r} 0 0 1 ${e} ${h - e - r}V${e + r}A${r} ${r} 0 0 1 ${e + r} ${e}Z`;
  const fill = frac > 0 ? `<path class="on" d="${d}" pathLength="100" stroke-dasharray="${(frac * 100).toFixed(1)} 100" stroke-linecap="round"/>` : "";
  return `<svg class="ring" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true" stroke-width="${sw + 1}"><path class="off" d="${d}"/>${fill}</svg>`;
}
// Toccando la casella la lezione parte subito, con un attimo di schermata di caricamento nel colore della zona.
// Si va avanti in ordine; a casella finita, ripasso a sorpresa.
function openNode(i){
  if (STEPS[i].night) return nightIntro(i);   // casella del Turno di notte (js/sfida.js)
  if (STEPS[i].bugs) return bugIntro(i);      // casella dello Sfratto (js/sfratto.js)
  const st = STEPS[i], pr = progOf(st), n = lessonCount(st), done = pr >= n;
  if (!done && !limFree(st) && !limLeft()) return limStop(i);   // tempo libero finito: al posto della casella, la fine della giornata
  if (storyOpens(st)) return openStory(st, () => openNode(i));   // prima casella di una zona nuova: la storia, poi la lezione (js/storia.js)
  const z = zoneOf(st);
  const sub = done ? "Ripasso a sorpresa" : `Lezione ${pr + 1} di ${n}: ${pr === n - 1 ? (st.icon === "star" ? "ripasso della zona" : "allenamento a sorpresa") : esc(lessonTitle(st, pr))}`;
  splashOver(`<div class="splash-in lsplash-in"><div class="lsico">${NODE_IC(st.icon)}</div><div class="kind">${esc(z.title)}</div><h2>${esc(st.title)}</h2><p>${sub}</p><div class="sdots" aria-hidden="true"><i></i><i></i><i></i></div></div>`,
    { cls:"lsplash", style:`--z:${z.color};--zs:${z.shade}`, label:"Lezione in caricamento", ms:cssMs("--t-xlong") });
  startLesson(i, done ? "review" : undefined);   // si prepara sotto la schermata, che poi sparisce in dissolvenza
}

/* --- Lezione --- */
let L = null;
function startLesson(i, li){
  ambience(null);
  const step = STEPS[i];
  // "review" = ripasso di una casella finita: domande pescate a caso da tutta la casella
  const review = li === "review";
  if (review || li === undefined) li = Math.min(progOf(step), lessonCount(step) - 1);   // di default: la prossima da fare
  if (!review && li >= progOf(step) && !limFree(step) && !limLeft()) return limStop(i);   // da qualunque ingresso: niente lezioni nuove oltre il tempo libero
  const replay = review || li < progOf(step);
  // first: la prima lezione in assoluto, quella che ti regala il basilico (feedback e finishLesson)
  L = { i, li, step, items: addNames(step, review ? practiceItems(step) : withNewPlants(lessonItems(step, li))), idx: 0, mistakes: 0, gained:{}, before:{}, seen:[],
    replay, first: !replay && !i && !li, title: review ? "Ripasso a sorpresa" : lessonTitle(step, li) };
  showItem();
}
// Opzioni in ordine casuale: la risposta giusta non sta sempre nello stesso posto (data-k resta l'indice vero)
const mixOpts = o => shuffle(o.map((x, k) => [x, k])).map(([x, k]) => `<button class="opt" data-k="${k}" aria-pressed="false">${esc(x)}</button>`).join("");
function shuffle(a){ const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
/* --- Parole colorate: i termini del glossario si colorano le prime volte e, toccati, si spiegano --- */
const TERM_SHOWS = 3;   // dopo 3 volte che l'hai vista colorata, la parola torna normale
const reEsc = x => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const TERMS = (() => {
  const list = [];
  Object.keys(PLANT_HINT).forEach(id => (PLANT_FORMS[id] || [PLANTS[id].name]).forEach(f => list.push({ key:"p:" + id, f })));
  Object.entries(GLOSS).forEach(([k, g]) => g.forms.forEach(f => list.push({ key:"g:" + k, f })));
  // Le forme più lunghe vincono ("luce indiretta" prima di "luce")
  return list.sort((a, b) => b.f.length - a.f.length).map(t => ({ key:t.key,
    re: new RegExp(`(?<!\\p{L})${reEsc(t.f.replace(/\*$/, "")).replace(/’/g, "['’]")}${t.f.endsWith("*") ? "\\p{L}*" : ""}(?!\\p{L})`, "giu") }));
})();
// Colora al massimo 3 parole per frase, ognuna una volta sola; "force" colora comunque quella chiave
function hl(text, force){
  const hits = [], used = new Set();
  TERMS.forEach(t => { if (used.has(t.key) || ((S.terms[t.key] || 0) >= TERM_SHOWS && t.key !== force)) return;
    t.re.lastIndex = 0; let m;
    while ((m = t.re.exec(text))) { const a = m.index, b = a + m[0].length;
      if (!hits.some(h => a < h.b && b > h.a)) { hits.push({ a, b, key:t.key }); used.add(t.key); break; } } });
  const pick = hits.filter(h => h.key === force).concat(hits.filter(h => h.key !== force)).slice(0, 3).sort((x, y) => x.a - y.a);
  let out = "", at = 0;
  pick.forEach(h => { out += text.slice(at, h.a) + `<span class="term${h.key === force ? " new" : ""}" role="button" tabindex="0" data-term="${h.key}">${text.slice(h.a, h.b)}</span>`; at = h.b; });
  return out + text.slice(at);
}
const qText = (it, force) => hl(esc(it.q), force);
function countTerms(){ app.querySelectorAll(".qbody .term").forEach(b => S.terms[b.dataset.term] = (S.terms[b.dataset.term] || 0) + 1); }
function openHint(btn){
  document.querySelector(".hint")?.remove();
  const [kind, k] = btn.dataset.term.split(":"), plant = kind === "p";
  const h = document.createElement("div"); h.className = "hint"; h.setAttribute("role", "tooltip");
  h.innerHTML = `${plant ? `<div class="hart">${plantSVG(k, 56)}</div>` : ""}<div><b>${plant ? PLANTS[k].name : esc(btn.textContent)}</b><p>${esc(plant ? PLANT_HINT[k] : GLOSS[k].text)}</p></div>`;
  document.body.appendChild(h);
  // Sotto la parola, dentro lo schermo; se sotto non c'è spazio, sopra
  const r = btn.getBoundingClientRect(), w = Math.min(320, innerWidth - 24);
  h.style.width = w + "px"; h.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2)) + "px";
  const below = r.bottom + 10 + h.offsetHeight < innerHeight;
  h.style.top = (below ? r.bottom + 10 : r.top - 10 - h.offsetHeight) + "px";
  h.classList.add(below ? "down" : "up");
  btn.classList.add("open");
  const close = e => { if (e && h.contains(e.target)) return; h.remove(); btn.classList.remove("open"); document.removeEventListener("pointerdown", close, true); removeEventListener("scroll", close, true); };
  setTimeout(() => { document.addEventListener("pointerdown", close, true); addEventListener("scroll", close, true); });
}
// Prima volta che una pianta compare in una lezione: prima di tutto, una domanda "Pianta nuova".
// Se la lezione ha già "Quale è la ...?" la sposta davanti; altrimenti ne crea una con due piante già note.
// Articolo davanti al nome ("il basilico", "l’olivo", "lo spatifillo"): lo ricava da delOf
const artOf = id => { const d = delOf(id); return d.startsWith("dell’") ? "l’" : d.startsWith("della") ? "la " : d.startsWith("dello") ? "lo " : "il "; };
function withNewPlants(items){
  const out = items.slice(), seen = new Set(S.discovered);
  items.forEach(it => { const p = it.plant; if (!p || seen.has(p)) return; seen.add(p);
    const at = out.findIndex(x => x.plant === p), idq = out.findIndex(x => x.t === "id" && x.a === p);
    let nw;
    if (idq >= 0) { nw = { ...out[idq], isNew:true }; out.splice(idq, 1); }
    else { const pool = Object.keys(PLANTS).filter(x => x !== p && !isRare(x) && S.discovered.includes(x));
      const others = shuffle(pool.length >= 2 ? pool : Object.keys(PLANTS).filter(x => x !== p && !isRare(x))).slice(0, 2);
      nw = { t:"id", plant:p, isNew:true, q:`Quale è ${artOf(p)}${PLANTS[p].name[0].toLowerCase() + PLANTS[p].name.slice(1)}?`, o:shuffle([p, ...others]), a:p, why:PLANT_HINT[p] }; }
    out.splice(at, 0, nw); });
  return out;
}
function showItem(){
  // la prima lezione fa parte del tutorial: se chiudi l'app si riprende dalla stessa domanda (in fondo al file)
  if (L.first) { S.lesson = { ...L, step: undefined }; save(); }
  const it = L.items[L.idx];
  const pct = Math.round(L.idx / L.items.length * 100);
  let inner = "", kind = "";
  if (it.t === "mc") { kind = "Scegli la risposta"; inner = `<div class="q">${qText(it)}</div><div class="opts">${mixOpts(it.o)}</div>`; }
  if (it.t === "tf") { kind = "Vero o falso?"; inner = `<div class="q">${qText(it)}</div><div class="tf"><button class="opt" data-k="true" aria-pressed="false">Vero</button><button class="opt" data-k="false" aria-pressed="false">Falso</button></div>`; }
  if (it.t === "id") { kind = it.isNew ? "Pianta nuova" : "Riconosci la pianta"; inner = `<div class="q">${qText(it, it.isNew ? "p:" + it.a : null)}</div><div class="ids">${it.o.map(p => `<button class="opt" data-k="${p}" aria-pressed="false" aria-label="Pianta ${["A","B","C","D"][it.o.indexOf(p)]}">${plantSVG(p, 92)}</button>`).join("")}</div>`; }
  if (it.t === "err") { kind = "Trova l’errore"; inner = `<div class="q">${qText(it)}</div><div class="opts">${mixOpts(it.o)}</div>`; }
  if (it.t === "order") { kind = "Metti in ordine"; let mix; do { mix = shuffle(it.steps.map((_, k) => k)); } while (mix.every((v, k) => v === k));
    inner = `<div class="q">${qText(it)}</div><ol class="ordans" aria-label="La tua sequenza"></ol><div class="opts ordpool">${mix.map(k => `<button class="opt" data-o="${k}">${esc(it.steps[k])}</button>`).join("")}</div>`; }
  if (EXTYPES[it.t]) { const X = EXTYPES[it.t]; kind = X.kind; inner = `<div class="q">${X.q(it)}</div>${X.body(it)}`; }
  markSeen(it);
  if (it.t === "match") { kind = "Abbina le coppie"; const L1 = shuffle(it.pairs.map(p => p[0])), R1 = shuffle(it.pairs.map(p => p[1]));
    inner = `<div class="q">${esc(it.q)}</div><div class="match">${L1.map((l, k) => `<button class="opt" data-side="l" data-v="${esc(l)}">${esc(l)}</button><button class="opt" data-side="r" data-v="${esc(R1[k])}">${esc(R1[k])}</button>`).join("")}</div>`; }
  // Impaginazione: Vasanicola fa la domanda dal fumetto; in mezzo la pianta di cui si parla (se non svela la risposta);
  // le risposte stanno in basso, dove arriva il pollice. I colori sono quelli della zona.
  const qm = inner.match(/^<div class="q">([\s\S]*?)<\/div>/), qhtml = qm ? qm[1] : "", rest = qm ? inner.slice(qm[0].length) : inner;
  const z = zoneOf(L.step);
  const spoil = it.t !== "name" && it.plant && PLANTS[it.plant] && JSON.stringify(it.o || "").toLowerCase().includes(PLANTS[it.plant].name.toLowerCase());
  const stage = /qfill/.test(rest) ? "" : ["mc", "tf", "err", "cloze", "name"].includes(it.t) && it.plant && PLANTS[it.plant] && !spoil && !it.isNew
    ? plantScene(it.plant, it.q, L.step.zone) : `<div class="qspace"></div>`;
  // In alto: quante risposte giuste di fila; da 3 in su accanto compare "x2" (le gocce invece si scoprono a fine lezione)
  const streak = streakPill();

  app.innerHTML = `<section class="lesson t-${it.t}" style="--z:${z.color};--zs:${z.shade}"><div class="lhead"><button id="quit" aria-label="Esci dalla lezione">${ICON.x}</button><div class="prog" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div><span class="lchips">${streak}</span></div>
    <div class="qbody"><div class="qhead"><div class="qmascot">${mascot(64, "happy")}</div><div class="qbub"><div class="kind${it.isNew ? " isnew" : ""}">${kind}${it.lv === 3 ? '<span class="lvtag">Difficile</span>' : ""}</div><div class="q">${qhtml}</div></div></div>${stage}${rest}</div>
    <div class="lfoot"><button class="btn" id="check" disabled>Controlla</button></div></section>
    <div class="sheet" id="sheet" role="status" aria-live="polite"></div>`;
  requestAnimationFrame(() => { const bar = app.querySelector(".prog i"); if (bar) bar.style.width = pct + "%"; });
  dressScene(app);
  document.getElementById("quit").onclick = () => ask("Mollare adesso?", "Vasanicola ci resterà male, e non è bravo a nasconderlo. Perdi i progressi di questa lezione, ma quello che hai scoperto sulle piante resta.", "Esci lo stesso", () => { const from = L.i; L = null; delete S.lesson; save(); toNode(from); }, "Resto, dai");
  const check = document.getElementById("check");
  countTerms(); save();
  tipAfterItem();   // la prima volta che c'è un termine sottolineato: fumetto (js/consigli.js)
  // I termini sono <span> e non <button>: un bottone non va a capo a metà, e "sopra una coppia di foglie" finiva su una riga sua
  app.querySelectorAll(".qbody .term").forEach(b => { b.onclick = e => { e.stopPropagation(); openHint(b); }; b.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); b.click(); } }; });
  if (it.t === "match") return setupMatch(it, check);
  if (it.t === "order") return setupOrder(it, check);
  if (it.t === "slider") return setupSlider(it, check);
  if (it.t === "place") return setupPlace(it, check);
  if (EXTYPES[it.t]?.setup?.(it, check)) return;
  let sel = null;
  // Vero/falso, scelta multipla, trova l'errore, riconosci: il tocco sulla risposta è già la risposta (niente "Controlla")
  check.closest(".lfoot").hidden = true;
  app.querySelectorAll(".qbody .opt").forEach(b => b.onclick = () => { if (sel !== null) return; b.setAttribute("aria-pressed", "true"); sel = b.dataset.k;
    const blank = app.querySelector(".qbody .blank"); if (blank) { blank.textContent = b.textContent; blank.classList.add("filled"); }   // completa la frase: la parola entra nel buco
    check.onclick(); });
  check.onclick = () => {
    const num = it.t === "mc" || it.t === "err" || it.t === "cloze";
    const ok = num ? +sel === it.a : it.t === "tf" ? (sel === "true") === it.a : sel === it.a;
    app.querySelectorAll(".qbody .opt").forEach(x => { x.disabled = true; const k = x.dataset.k;
      const right = num ? +k === it.a : it.t === "tf" ? (k === "true") === it.a : k === it.a;
      if (right) x.classList.add("ok"); else if (k === sel) x.classList.add("ko"); });
    app.querySelector(".qbody .blank")?.classList.add(ok ? "ok" : "ko");
    feedback(ok, it.t === "odd" ? `${it.why} ${ok ? it.rest : it.miss[sel]}` : it.why, it.plant, it.lv || 1);
  };
}
// Metti in ordine: tocchi i passaggi nell'ordine giusto; toccandone uno già messo, torna giù
function setupOrder(it, check){
  const ans = app.querySelector(".ordans"), pool = app.querySelector(".ordpool");
  const sync = () => { check.disabled = ans.children.length !== it.steps.length;
    [...ans.children].forEach((li, n) => li.querySelector("b").textContent = n + 1); };
  pool.querySelectorAll(".opt").forEach(b => b.onclick = () => {
    const li = document.createElement("li"); li.innerHTML = `<button class="opt" data-o="${b.dataset.o}"><b></b>${b.innerHTML}</button>`;
    li.firstChild.onclick = () => { li.remove(); b.hidden = false; sync(); };
    ans.appendChild(li); b.hidden = true; sync(); });
  check.onclick = () => {
    const got = [...ans.querySelectorAll(".opt")].map(x => +x.dataset.o), ok = got.every((v, k) => v === k);
    // Dopo il controllo si vede sempre la sequenza giusta: verde dove avevi indovinato il posto, rosso dove no
    ans.innerHTML = it.steps.map((t, k) => `<li><button class="opt ${got[k] === k ? "ok" : "ko"}" disabled><b>${k + 1}</b>${esc(t)}</button></li>`).join("");
    pool.remove();
    feedback(ok, it.why, it.plant, it.lv || 1);
  };
}
function setupMatch(it, check){
  let pick = null, left = it.pairs.length, errors = 0;
  const map = Object.fromEntries(it.pairs);
  app.querySelectorAll(".match .opt").forEach(b => b.onclick = () => {
    if (!pick || pick.dataset.side === b.dataset.side) { app.querySelectorAll(".match .opt").forEach(x => x.setAttribute("aria-pressed", "false")); b.setAttribute("aria-pressed", "true"); pick = b; return; }
    const l = pick.dataset.side === "l" ? pick : b, r = pick.dataset.side === "l" ? b : pick;
    if (map[l.dataset.v] === r.dataset.v) { [l, r].forEach(x => { x.classList.add("ok"); x.disabled = true; }); left--; if (!left) { check.disabled = false; check.textContent = "Continua"; } }
    else { errors++; [l, r].forEach(x => { x.classList.add("ko"); setTimeout(() => x.classList.remove("ko"), 500); }); }
    app.querySelectorAll(".match .opt").forEach(x => x.setAttribute("aria-pressed", "false")); pick = null;
  });
  check.onclick = () => feedback(errors === 0, errors === 0 ? "Tutte giuste al primo colpo." : `Fatte, con ${errors} ${errors === 1 ? "errore" : "errori"} per strada: l’importante è arrivarci.`, null);
}
// Conoscere una pianta: le fasi in mezzo si riempiono con RULES.phase risposte giuste l'una. Finite tutte (RULES.knowledgeMax
// risposte) la conosci davvero: si può piantare e la sua pagina dell'erbario si apre.
const PHASES = ["Mai vista", "Ti ricordi la faccia", "Sai come si chiama", "Sai cosa beve", "Sai dove vuole stare", "La conosci davvero"];
// Titoli di esperto: dopo "La conosci davvero" si sale di grado rispondendo giusto a domande di livello 2-3 su quella pianta:
// TITLE_NEED risposte per ogni titolo.
const EXPERT = ["", "Custode", "Guru", "Leggenda"];
const TITLE_NEED = [4, 6, 8];   // risposte giuste medie o difficili per diventare Custode, Guru, Leggenda
const expertOf = id => (S.expert[id] || {}).g || 0;
// I nomi si scoprono coi titoli: il soprannome da Custode, il nome latino da Guru. Le rare salgono coi semi, dal secondo in poi
const NAMES = [["aka", 1, "Soprannome"], ["sci", 2, "Nome latino"]];
const nameKnown = (id, k) => (isRare(id) ? (S.rare[id] || 1) - 1 : expertOf(id)) >= NAMES.find(n => n[0] === k)[1];
const nameText = (id, k) => { const t = PLANTS[id][k]; return t[0].toUpperCase() + t.slice(1); };
// Articolo giusto davanti al nome: del Basilico, dello Spatifillo, dell’Olivo, della Menta, dell’Orchidea
function delOf(id){ const n = PLANTS[id].name, v = /^h?[aeiou]/i.test(n);
  if (PLANTS[id].g === "f") return (v ? "dell’" : "della ") + n;
  return v ? "dell’" + n : /^(s[^aeiou]|z|gn|ps|x|y)/i.test(n) ? "dello " + n : "del " + n; }
const titleOf = (id, g = expertOf(id)) => g ? `${EXPERT[g]} ${delOf(id)}` : "";
// Piante difficili (gate): per piantarle serve un titolo su una pianta più facile
const gateOk = id => !PLANTS[id].gate || expertOf(PLANTS[id].gate.plant) >= PLANTS[id].gate.grade;
const gateText = id => { const gt = PLANTS[id].gate; return `Serve: ${EXPERT[gt.grade]} ${delOf(gt.plant)}`; };
const canPlant = id => isRare(id) ? seedsOf(id) > 0 : isReady(id) && gateOk(id);   // le rare: basta avere il seme
const OK_TITLES = ["Giusto!","Esatto, chi te l’ha insegnato?","Pollice verde, in prova.","Corretto, e Vasanicola annuisce."];
const KO_TITLES = ["Ehm, no.","Ci sei quasi, ma no.","La pianta ha visto tutto.","No, ma detto con convinzione."];
/* Gocce durante la lezione: ogni risposta giusta +1, dalla terza giusta di fila +2; ogni errore -1 (mai sotto zero).
   Una lezione di 8 domande tutte giuste fa 14 gocce, come prima con il bonus "zero errori". */
const STREAK_X2 = 3, GOCCE_MIN = 8;   // GOCCE_MIN: il minimo di gocce per una lezione finita, anche piena di errori
function dropsFor(ok){
  L.drops = L.drops || 0; L.dPlus = L.dPlus || 0; L.dBonus = L.dBonus || 0; L.dMinus = L.dMinus || 0;
  if (ok) { const b = L.streak >= STREAK_X2 ? 1 : 0; L.dPlus++; L.dBonus += b; L.drops += 1 + b; return 1 + b; }
  if (!L.drops) return 0;
  L.dMinus++; L.drops--; return -1;
}
// due chip separate: "N di fila" e, dalla terza, "x2"
const streakPill = () => L.streak >= 2 ? `<span class="lstreak${L.streak >= STREAK_X2 ? " hot" : ""}" aria-label="${L.streak} risposte giuste di fila">${L.streak} di fila</span>`
  + (L.streak >= STREAK_X2 ? `<span class="lx2" aria-label="ogni risposta giusta vale doppio">x2</span>` : "") : "";
// le chip in alto si aggiornano subito alla risposta (spariscono se sbagli)
// la barra conta le domande chiuse: si muove appena rispondi, così all’ultima si riempie prima dei risultati
function fillProg(){
  const bar = app.querySelector(".lhead .prog"); if (!bar) return;
  const pct = Math.round((L.idx + 1) / L.items.length * 100);
  bar.setAttribute("aria-valuenow", pct); bar.firstElementChild.style.width = pct + "%";
}
function showStreak2(){ const c = app.querySelector(".lhead .lchips"); if (c) c.innerHTML = streakPill(); }
// La festa al centro, come Duolingo: alla terza giusta di fila (da lì valgono doppio) e poi ogni 5
function comboFx(){
  const n = L.streak; if (!(n === STREAK_X2 || (n >= 5 && n % 5 === 0))) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const z = zoneOf(L.step);
  const el = document.createElement("div"); el.className = "combo"; el.setAttribute("aria-hidden", "true");
  el.style.setProperty("--z", z.color); el.style.setProperty("--zs", z.shade);
  el.innerHTML = `<div class="cbin"><b>${n}</b><span>di fila!</span></div>${Array.from({ length: 10 }, (_, k) => `<i style="--a:${k * 36}deg"></i>`).join("")}`;
  document.body.appendChild(el); setTimeout(() => el.remove(), 1300);
}
// La risposta giusta scritta nel riquadro di chi ha sbagliato: il riquadro copre le risposte in basso, e la spiegazione da sola
// non dice quale andava scelta. Abbinamenti, ordine e giorni no: lì la soluzione si vede già sullo schermo.
function rightAnswer(it){
  const pic = ["odd", "id", "name"].includes(it.t), txt = pic ? PLANTS[it.a].name
    : it.t === "mc" || it.t === "err" || it.t === "cloze" ? it.o[it.a]
    : it.t === "tf" ? (it.a ? "Vero" : "Falso")
    : it.t === "water" ? (it.a === "annaffia" ? "Annaffio" : "Aspetto")
    : it.t === "place" ? it.a.map(k => spotsOf(it)[k].t).join(" oppure ") : "";
  return txt && `<div class="sright">${pic ? plantSVG(it.a, 46) : ""}<div><span>${it.t === "err" ? "L’errore era" : "Risposta giusta"}</span><b>${esc(txt)}</b></div></div>`;
}
function feedback(ok, why, plant, lvl = 1){
  if (!ok) L.mistakes++;
  L.streak = ok ? (L.streak || 0) + 1 : 0;   // risposte giuste di fila in questa lezione
  if (ok && L.items[L.idx]?.t === "name") countName(plant);
  dropsFor(ok); showStreak2(); fillProg(); if (ok) comboFx();
  sfx(ok ? "ok" : "ko", { streak: L.streak - 1 });   // con le giuste di fila la melodia sale (js/suoni.js)
  if (typeof noteAnswer === "function") noteAnswer(ok, L.items[L.idx], !!L.rev);   // errori da ripassare (js/allena.js)
  // Conoscenza: subito, e solo se la risposta è giusta e la domanda è su una pianta
  let discovery = "";
  if (ok && plant) {
    const k0 = kOf(plant);
    if (!(plant in L.before)) { L.before[plant] = k0; (L.beforeX = L.beforeX || {})[plant] = { ...(S.expert[plant] || {}) }; }   // com'era prima della lezione
    L.gained[plant] = (L.gained[plant] || 0) + 1;
    S.knowledge[plant] = Math.min(RULES.knowledgeMax, k0 + (L.first ? RULES.phase : 1)); save();   // nella prima lezione una risposta vale una fase intera
    const max = RULES.knowledgeMax, e0 = { ...(S.expert[plant] || {}) };   // il titolo com'era prima di questa risposta
    // Titolo di esperto: pianta già conosciuta del tutto e domanda media o difficile. Ogni risposta giusta
    // riempie la barra del titolo; a TITLE_NEED si sale di grado e la barra riparte da zero
    const e = S.expert[plant] || { g:0, n:0 };
    if (k0 >= max && lvl >= 2 && e.g < 3) {
      const n = (e.n || 0) + 1, up = n >= TITLE_NEED[e.g];
      S.expert[plant] = up ? { g: e.g + 1, n: 0 } : { g: e.g, n }; save();
    }
    // Lo stesso riquadro della fine lezione; se il livello non è cresciuto non si mostra, sarebbe solo rumore
    const card = levelCard(plant, levelOf(plant, k0, e0));
    if (card.grew) discovery = card.html;
    const nuovo = expertOf(plant) > (e0.g || 0) && NAMES.find(n => n[1] === expertOf(plant));   // titolo nuovo: si scopre un nome
    if (nuovo) discovery += `<p class="newname">${nuovo[2]} scoperto: <b>${esc(nameText(plant, nuovo[0]))}</b></p>`;
  }
  // La pianta incontrata si segna solo per questa lezione: diventa "scoperta" a lezione finita
  if (plant && !L.seen.includes(plant)) L.seen.push(plant);
  const sh = document.getElementById("sheet");
  sh.className = "sheet " + (ok ? "ok" : "ko");
  const hot = ok && L.streak >= 5 && L.streak % 5 === 0;   // ogni 5 di fila, una piccola festa
  const title = hot ? `${L.streak} di fila!` : (ok ? OK_TITLES : KO_TITLES)[Math.floor(Math.random() * 4)];
  if (hot) sh.classList.add("hot");
  // Nel riquadro c'è la pianta della domanda: sana e contenta se hai risposto giusto, morta se hai sbagliato.
  // (disegni "fradicia" e "appassita": la pianta morta del tutto è solo un vaso col seme, qui non si capirebbe)
  // Marcita o secca a seconda dell'errore (se hai annaffiato o stimato troppo spesso: marcita), altrimenti a caso ma sempre uguale per quella domanda.
  const cur = L.items[L.idx] || {};
  const dead = cur.t === "water" ? (cur.a === "aspetta" ? "marcita" : "secca") : cur.t === "slider" && cur._v !== undefined ? (cur._v < cur.a ? "marcita" : "secca")
    : [...qKey(cur)].reduce((h, ch) => h + ch.charCodeAt(0), 0) % 2 ? "marcita" : "secca";
  const face = plant && PLANTS[plant] ? `<div class="splant ${ok ? "yay" : "nay"}">${plantSVG(plant, 64, ok ? "sana" : dead === "marcita" ? "fradicia" : "appassita")}</div>` : `<div class="smascot">${mascot(52, ok ? "happy" : "sad")}</div>`;
  sh.innerHTML = `<div class="shead">${face}<h3>${title}</h3></div>${ok ? "" : rightAnswer(cur)}<p>${esc(why || "")}</p>${discovery}<button class="btn ${ok ? "" : "bad"}" id="cont">Continua</button>`;
  requestAnimationFrame(() => sh.classList.add("show"));
  setTimeout(() => fillBars(sh), cssMs("--t-slow"));
  document.getElementById("check").style.visibility = "hidden";
  document.getElementById("cont").onclick = next;
}
function next(){ L.idx++; if (L.idx >= L.items.length) finishLesson(); else showItem(); }


/* =========================================================
   Livelli: l'esperienza non si spende, sale e basta.
   Ogni livello apre qualcosa (un posto in serra o un premio in gocce).
   ========================================================= */
const LEVELS = [
  { xp:0,    name:"Seme",                  line:"Tutto da scrivere, e da annaffiare." },
  { xp:40,   name:"Germoglio",             line:"Qualcosa spunta, speriamo non sia muffa.",     casa:1 },
  { xp:100,  name:"Piantina",              line:"Fragile, ma ci siamo.",                        casa:1 },
  { xp:180,  name:"Talea con le radici",   line:"Hai messo radici, nel senso letterale.",             gocce:30 },
  { xp:280,  name:"Pollice verdino",       line:"Le piante iniziano a fidarsi.",                balcone:1 },
  { xp:380,  name:"Pollice verde",         line:"Ti chiedono consigli al bar.",                 balcone:1 },
  { xp:500,  name:"Mani da vivaio",        line:"Terra sotto le unghie, con orgoglio.",         casa:1 },
  { xp:640,  name:"Sussurro alle felci",   line:"Loro rispondono e tu fai finta di niente.",     balcone:1 },
  { xp:800,  name:"Terrore dei parassiti", line:"Le cocciniglie si passano la voce.",           casa:1 },
  { xp:980,  name:"Botanica da divano",    line:"Sai i nomi latini e li usi alle cene.",         balcone:1 },
  { xp:1180, name:"Magia del sottovaso",   line:"Mai più acqua ferma, o quasi mai.",              casa:1 },
  { xp:1400, name:"Domatura di carnivore", line:"La dionea ti saluta, con prudenza.",           balcone:1 },
  { xp:1650, name:"Serra da rivista",      line:"I vicini fotografano il tuo balcone.",         balcone:1 },
  { xp:1950, name:"Giungla domestica",     line:"Il divano ormai è un supporto per il pothos.", gocce:60 },
  { xp:2300, name:"Mito del davanzale",    line:"Ne parleranno i basilici del futuro.",         gocce:100 },
  { xp:2700, name:"Pronto soccorso foglie", line:"Ti scrivono a mezzanotte per una foglia gialla.", gocce:100 },
  { xp:3100, name:"Chiavi del palazzo",    line:"Ad agosto annaffi le piante di sei piani.",    gocce:100 },
  { xp:3500, name:"Orto botanico in affitto", line:"Il padrone di casa vuole mettere il biglietto.", gocce:100 },
  { xp:3900, name:"Linfa nelle vene",      line:"Al prelievo è uscita verde, e nessuno si è stupito.", gocce:200 }
];
const LEVEL_STEP = 400;   // dopo l'ultimo, un livello ogni 400 XP, con 60 gocce di premio
function levelInfo(xp){
  const last = LEVELS.length - 1;
  if (xp >= LEVELS[last].xp) { const extra = Math.floor((xp - LEVELS[last].xp) / LEVEL_STEP);
    return { n:last + 1 + extra, L:{ ...LEVELS[last], name: extra ? `${LEVELS[last].name} +${extra}` : LEVELS[last].name }, from:LEVELS[last].xp + extra * LEVEL_STEP, to:LEVELS[last].xp + (extra + 1) * LEVEL_STEP }; }
  const i = LEVELS.findIndex((l, k) => xp < (LEVELS[k + 1] || { xp:Infinity }).xp);
  return { n:i + 1, L:LEVELS[i], from:LEVELS[i].xp, to:LEVELS[i + 1].xp };
}
// "Livello 7" sempre seguito dal sole, così si capisce che viene dall’esperienza
const lvTxt = n => `Livello ${n}<i class="lvsun">${ICON.sun}</i>`;
const levelReward = n => n <= LEVELS.length ? LEVELS[n - 1] : { gocce:60 };
const rewardText = r => r.casa ? "Si apre un posto in casa." : r.balcone ? "Si apre un posto sul balcone." : r.gocce ? `+${r.gocce} gocce.` : "";
// Posti in serra dovuti al livello n (la casa ne ha 1 di partenza)
const slotsAt = n => LEVELS.slice(0, n).reduce((a, l) => ({ casa:a.casa + (l.casa || 0), balcone:a.balcone + (l.balcone || 0) }), { casa:1, balcone:0 });
// Prossimo livello che apre un posto in quell'area (per il posto bloccato in serra)
const nextSlotLevel = a => { const k = LEVELS.findIndex((l, i) => l[a] && i + 1 > S.lv); return k < 0 ? null : { n:k + 1, L:LEVELS[k] }; };
function settleLevel(){
  const n = levelInfo(S.xp).n;
  if (!S.lv) {   // salvataggi di prima: niente premi arretrati in gocce, ma i posti dovuti sì
    S.lv = n; const sl = slotsAt(Math.min(n, LEVELS.length)); S.slots = Math.max(S.slots, sl.casa); S.balcSlots = Math.max(S.balcSlots, sl.balcone); return [];
  }
  const ups = [];
  while (S.lv < n) { S.lv++; const r = levelReward(S.lv);
    if (r.casa) S.slots++; if (r.balcone) S.balcSlots++; if (r.gocce) S.gocce += r.gocce;
    ups.push(S.lv); }
  return ups;
}
// Più livelli insieme (es. dopo "Finisci tutto"): un avviso solo, riassunto
function levelCheers(ups){
  if (!ups.length) return;
  const r = ups.map(levelReward), sum = k => r.reduce((a, x) => a + (x[k] || 0), 0), n = ups[ups.length - 1];
  const parts = [sum("casa") && `${sum("casa") === 1 ? "un posto" : sum("casa") + " posti"} in casa`, sum("balcone") && `${sum("balcone") === 1 ? "un posto" : sum("balcone") + " posti"} sul balcone`].filter(Boolean);
  lvToast = `${lvTxt(n)}: ${esc(levelInfo(S.xp).L.name)}. ${parts.length ? (sum("casa") + sum("balcone") > 1 ? "Si aprono " : "Si apre ") + parts.join(" e ") + "." : ""}${sum("gocce") ? ` +${sum("gocce")} gocce.` : ""}`;
}
let lvToast = "";
function openLevel(){
  const { n, L, from, to } = levelInfo(S.xp), nx = levelReward(n + 1);
  // stessi colori della card del livello a fine lezione e della festa del livello: i gialli dei post-it
  modal(`<div class="pm lvpm"><div class="pmtop"><div class="pmhero lvhero">${levelBadge(n, 132)}</div>
      <div class="kind">${lvTxt(n)}</div><h2>${L.name}</h2><p class="pmsub">${L.line}</p></div>
    <div class="lvres"><div class="lvhead"><b>Ancora ${to - S.xp} XP</b></div>
      <div class="bar"><i style="width:${Math.round((S.xp - from) / (to - from) * 100)}%"></i></div>
      ${rewardText(nx) ? `<p class="lvnext">Prossimo livello: ${rewardText(nx).toLowerCase()}</p>` : ""}</div>
    <button class="btn" data-close="1">Ok</button></div>`);
}
/* =========================================================
   Giorni di fila: il fagiolo nel cotone. Cresce a ogni giorno con almeno un quiz finito.
   ========================================================= */
// Il giorno lo decide il calendario del telefono (mezzanotte locale), non "24 ore dall'ultima volta"
const localDay = t => { const d = new Date(t); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY); };
// Fasi del fagiolo: da quale giorno di fila, e il premio quando ci arrivi (le prime due non ne hanno)
const BEAN = [
  { n:1,   name:"Seme",               msg:"Primo giorno: un fagiolo nel cotone bagnato, come alle elementari. Domani torna a vedere se si muove." },
  { n:3,   name:"Radichetta",         msg:"Spunta la radichetta. Il fagiolo è vivo, e adesso dipende da te." },
  { n:7,   name:"Germoglio",          msg:"Germoglio! Una settimana di fila, e il fagiolo ti ringrazia a modo suo.", g:20, x:30 },
  { n:14,  name:"Prime foglie",       msg:"Prime foglie vere dopo due settimane: la maestra delle elementari sarebbe fiera.", g:30, x:50 },
  { n:30,  name:"Col bastoncino",     msg:"Un mese! È così alto che serve un bastoncino, di quelli del gelato.", g:50, x:100 },
  { n:60,  name:"Sulla finestra",     msg:"Due mesi: si arrampica sulla finestra e i vicini cominciano a preoccuparsi.", g:80, x:150 },
  { n:100, name:"In fiore",           msg:"Cento giorni e il fagiolo fiorisce, anche se nessuno ci credeva, lui per primo.", g:120, x:200 },
  { n:365, name:"Oltre le nuvole",    msg:"Un anno: il fagiolo ha bucato le nuvole, e lassù c’è un gigante che chiede di te.", g:300, x:500 }
];
const SPRAY = { cost:100, max:2 };
const beanStage = n => Math.max(0, BEAN.reduce((k, b, i) => n >= b.n ? i : k, 0));
const nextBean = n => BEAN.find(b => b.n > n) || null;
const streakToday = () => S.streak.last === localDay(now());
// All'apertura: se hai saltato dei giorni li copre lo spruzzino; se non basta, il cotone si secca
function settleStreak(){
  const st = S.streak, today = localDay(now());
  if (!st.n || st.last === null || today - st.last <= 1) return;
  const missed = today - st.last - 1;
  if (st.lids >= missed) { st.lids -= missed; st.wet = [...(st.wet || []), ...Array.from({ length:missed }, (_, k) => st.last + 1 + k)].slice(-14); st.last = today - 1; st.saved = (st.saved || 0) + missed; }
  else { st.lost = st.n; st.n = 0; st.last = null; st.hist = []; st.wet = []; }
}
function streakNotice(){
  const st = S.streak;
  if (st.saved) { const k = st.saved; st.saved = 0; save(); toast(`${k === 1 ? "Lo spruzzino ha" : `${k} spruzzini hanno`} tenuto umido il cotone: il fagiolo è salvo, ${st.n} giorni di fila.`); }
  else if (st.lost) { const k = st.lost; st.lost = 0; save();
    modal(`<div style="text-align:center">${beanSVG(Math.min(3, beanStage(k)), 110, true)}<h2>Il cotone si è seccato</h2><p style="color:var(--ink-2)">Il fagiolo aveva ${k} ${k === 1 ? "giorno" : "giorni"} di fila. Si riparte da un seme nuovo: cresce dal primo quiz di oggi.</p>
      <p class="pnote">Uno spruzzino del Negozio l’avrebbe salvato, lo diciamo con affetto.</p></div><button class="btn" data-close="1">Nuovo seme</button>`); }
}
// Al primo quiz finito della giornata: il fagiolo cresce (ed eventuale premio). Torna null se oggi era già fatto.
function bumpStreak(){
  const st = S.streak, today = localDay(now());
  if (st.last === today) return null;
  const before = st.n && st.last === today - 1 ? st.n : 0;
  st.n = before + 1; st.last = today; st.best = Math.max(st.best || 0, st.n);
  st.hist = [...(st.hist || []).filter(d => d > today - 14), today];
  const b = BEAN.find(x => x.n === st.n) || (st.n > 365 && st.n % 365 === 0 ? BEAN[BEAN.length - 1] : null);
  if (b && b.g) { S.gocce += b.g; S.xp += b.x; }
  save();
  return { n:st.n, b, grew: beanStage(st.n) > beanStage(before) || st.n === 1 };
}
// Ultimi 7 giorni: annaffiato (quiz), spruzzato (salvato) o vuoto
function weekRow(){
  const st = S.streak, today = localDay(now()), names = ["D","L","M","M","G","V","S"];
  return `<div class="bweek">${Array.from({ length:7 }, (_, k) => { const d = today - 6 + k, wd = new Date((d * DAY) + 12 * 3600e3).getUTCDay();
    const on = (st.hist || []).includes(d), wet = (st.wet || []).includes(d);
    return `<div class="${on ? "on" : wet ? "wet" : ""}${d === today ? " today" : ""}"><i></i><span>${names[wd]}</span></div>`; }).join("")}</div>`;
}
// La settimana della schermata dei giorni di fila (stile Finch): parte da ieri e guarda avanti.
// Giorni fatti = cerchio bianco con la spunta; oggi = spunta che arriva con un'animazione;
// il giorno della prossima tappa del fagiolo = cerchio luccicante; gli altri = pallino vuoto.
function streakWeek(n){
  // Come Duolingo: i giorni fatti di fila (oggi compreso) sono un'unica pillola verde con le spunte; gli altri sono cerchi grigi;
  // il giorno della prossima tappa del fagiolo ha l'anello tratteggiato con le scintille.
  const st = S.streak, today = localDay(now()), names = ["D","L","M","M","G","V","S"], nx = nextBean(n);
  const goal = nx ? today + (nx.n - n) : null;
  const check = `<svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9" stroke="currentColor" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const spark = `<svg class="spk" viewBox="0 0 24 24"><path d="M12 2l2 7 7 3-7 3-2 7-2-7-7-3 7-3z"/></svg>`;
  const days = Array.from({ length:7 }, (_, k) => today - 1 + k);
  const on = days.map(d => d === today || (d < today && ((st.hist || []).includes(d) || (st.wet || []).includes(d))));
  const letters = days.map(d => `<span${d === today ? ' class="now"' : ""}>${names[new Date((d * DAY) + 12 * 3600e3).getUTCDay()]}</span>`).join("");
  // pillole: tratti di giorni fatti consecutivi; quella che finisce oggi si allunga fino a oggi quando compare la spunta
  const cells = []; let k = 0;
  while (k < 7) {
    if (on[k]) { let e = k; while (e + 1 < 7 && on[e + 1]) e++;
      const len = e - k + 1, grows = days[e] === today && len > 1;
      cells.push(`<div class="spill${grows ? " grows" : ""}" style="grid-column:${k + 1}/span ${len};--n:${len}">${days.slice(k, e + 1).map(d => `<i${d === today ? ' class="t"' : ""}>${check}</i>`).join("")}</div>`);
      k = e + 1; }
    else { cells.push(`<div class="sdot${days[k] === goal ? " goal" : ""}" style="grid-column:${k + 1}">${days[k] === goal ? spark + spark : ""}</div>`); k++; }
  }
  return `<div class="sweek"><div class="swl">${letters}</div><div class="swc">${cells.join("")}</div></div>`;
}
function showStreak(info, done){
  const { n, b, grew } = info, st = beanStage(n), nx = nextBean(n);
  const sub = b ? b.msg : nx ? `Prossima tappa: ${nx.name.toLowerCase()}, tra ${nx.n - n} ${nx.n - n === 1 ? "giorno" : "giorni"}. Torna domani e il fagiolo cresce ancora.` : `Ormai il fagiolo vive tra le nuvole. Torna domani a trovarlo.`;
  // Metà Finch e metà Duolingo: fondo verde pieno, il fagiolo con una piccola raggiera dietro, numero grande bianco,
  // la settimana con la pillola dei giorni di fila. Il fagiolo cresce, il numero scatta in avanti, la spunta di oggi arriva
  app.innerHTML = `<section class="sscreen" data-edge="#3aab5c">
    <div class="srays" aria-hidden="true"></div>
    <div class="sstage${grew ? " grow" : ""}">${grew && st > 0 ? `<div class="sold">${beanSVG(st - 1, 220)}</div>` : ""}<div class="snew">${beanSVG(st, 220)}</div></div>
    <div class="snumber" aria-label="${n} ${n === 1 ? "giorno" : "giorni"} di fila"><span class="sprev">${n - 1}</span><span class="scur">${n}</span></div>
    <h1 class="slabel">${n === 1 ? "giorno di fila!" : "giorni di fila!"}</h1>
    ${b ? `<div class="sstagename">${b.name}</div>` : ""}
    ${streakWeek(n)}
    <p class="ssub">${sub}</p>
    ${b && b.g ? `<div class="sprize">${ILL.drop}<b>+${b.g}</b> gocce in regalo</div>` : ""}
    <button class="btn sgo" id="sgo">Continua</button></section>`;
  // il numero che cambia e la spunta di oggi fanno il loro suono quando compaiono
  setTimeout(() => sfx("grow"), 1150);
  setTimeout(() => sfx("ok", { streak: 2 }), 1700);
  document.getElementById("sgo").onclick = done;
}
// Tocco sul fagiolo in alto: come la fiamma di Duolingo, ti dice a che punto sei
// La finestra del fagiolo: l'essenziale, da guardare più che da leggere.
function openStreak(){
  const st = S.streak, n = st.n, today = streakToday(), cur = BEAN[beanStage(n)], best = Math.max(st.best || 0, n);
  const say = !n ? "Cotone pronto, fagiolo pronto. Manchi solo tu."
    : today ? "Annaffiato per oggi. Lui cresce, tu riposa."
    : "Oggi ancora a secco. Una lezione e lo salvi.";
  modal(`<div class="pm"><div class="pmtop"><div class="pmhero${today || !n ? "" : " thirsty"}">${beanSVG(beanStage(n), 120)}</div>
    <h2>${n} ${n === 1 ? "giorno" : "giorni"} di fila</h2><span class="pmchip">${n ? cur.name : "Da piantare"}</span>
    <p class="pmsub">${say}</p></div>
    ${weekRow()}
    <div class="pmrow${st.lids ? "" : " off"}">${sprayerSVG(36)}<p><b>Spruzzini ${st.lids}/${SPRAY.max}</b>${st.lids ? "Salvano un giorno saltato." : "Li trovi nel Negozio."}</p>${st.lids ? "" : `<button class="btn small outline" data-gotab="negozio">Vai</button>`}</div>
    <button class="btn" data-close="1">Ok</button></div>`);
}
// Riquadro delle gocce guadagnate: goccia grande, totale e da dove arrivano
const dropBox = (g, parts) => `<div class="dropbox"><div class="dbicon">${ILL.drop}</div><div class="dbt"><b>+${g}</b><span>Gocce</span></div>
  <ul class="dbparts">${parts.map(([t, v]) => `<li${v < 0 ? ' class="neg"' : ""}><span>${t}</span><b>${v < 0 ? "−" + -v : "+" + v}</b></li>`).join("")}</ul></div>`;
// Fine lezione: il numero delle gocce conta da 0, e con zero errori piovono foglie
/* --- Livello nuovo: la festa a tutto schermo ---
   Sfondo che si scurisce, raggi che girano piano dietro al badge nuovo che entra con un rimbalzo, coriandoli,
   il nome del livello e cosa si apre. Si chiude col bottone (o toccando fuori). Il toast del livello a quel punto non serve. */
function levelUpFx(n, rewardTxt, done){
  if (document.querySelector(".coach, .lvfx")) return setTimeout(() => levelUpFx(n, rewardTxt, done), 400);   // aspetta il fumetto, se c'è
  lvToast = "";
  sfx("level"); navigator.vibrate?.([20, 60, 30]);
  const L0 = levelInfo(S.xp).n === n ? levelInfo(S.xp).L : (LEVELS[n - 1] || levelInfo(S.xp).L);
  const cols = ["#43b05c", "#5cc875", "#f2c230", "#3da5ec", "#f28bb5"];
  const c = document.createElement("div"); c.className = "lvfx"; c.setAttribute("role", "dialog"); c.setAttribute("aria-label", `Livello ${n}: ${L0.name}`);
  c.innerHTML = `<div class="confetti" aria-hidden="true">${Array.from({ length:28 }, (_, k) => `<i style="left:${Math.random() * 100}%;color:${cols[k % cols.length]};animation-delay:${.3 + Math.random() * .7}s;animation-duration:${1.8 + Math.random() * 1.2}s;--r:${Math.round(Math.random() * 720 - 360)}deg"></i>`).join("")}</div>
    <div class="lvfxin" tabindex="-1"><div class="lvfxrays" aria-hidden="true"></div><div class="lvfxbadge">${levelBadge(n, 150)}</div>
    <div class="kind">Livello nuovo</div><h2>${lvTxt(n)}</h2><p class="lvfxname">${esc(L0.name)}</p>${rewardTxt ? `<p class="lvfxrew">${rewardTxt}</p>` : ""}
    <button class="btn" id="lvfxOk">Evviva</button></div>`;
  document.body.appendChild(c);
  const close = () => { if (c.classList.contains("out")) return; c.classList.add("out"); setTimeout(() => { c.remove(); done && done(); }, 250); };
  c.querySelector("#lvfxOk").onclick = close;
  c.addEventListener("click", e => { if (e.target === c) close(); });
  // il fuoco va alla card (per il lettore di schermo), non al bottone: niente anello blu sul bottone
  setTimeout(() => c.querySelector(".lvfxin").focus({ preventScroll:true }), 600);
}
function celebrate(leaves){
  const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches, num = app.querySelector(".dbt b");
  if (num && !quiet) { const to = +num.textContent.replace(/\D/g, ""), t0 = performance.now() + 200;
    const tick = t => { const k = Math.min(1, Math.max(0, (t - t0) / 700)); num.textContent = "+" + Math.round(to * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(tick); };
    num.textContent = "+0"; requestAnimationFrame(tick); }
  if (!leaves || quiet) return;
  const box = document.createElement("div"); box.className = "confetti"; box.setAttribute("aria-hidden", "true");
  const cols = ["#43b05c", "#5cc875", "#f2c230", "#3da5ec", "#f28bb5"];
  box.innerHTML = Array.from({ length:22 }, (_, k) => `<i style="left:${Math.random() * 100}%;color:${cols[k % cols.length]};animation-delay:${Math.random() * .6}s;animation-duration:${1.8 + Math.random() * 1.2}s;--r:${Math.round(Math.random() * 720 - 360)}deg;--x:${Math.round(Math.random() * 80 - 40)}px">${ICON.leaf}</i>`).join("");
  app.appendChild(box); setTimeout(() => box.remove(), 3600);
}
// Le schermate di chiusura (.lres) devono stare tutte nello schermo, se no il fondo delle card finisce sotto i bottoni.
// Se avanza qualcosa prima si rimpiccioliscono i dettagli (.snug), poi si stringe lo spazio fra i blocchi, un pixel alla volta fino a 8
function fitResult(){
  const el = app.querySelector(".lres"), over = () => document.documentElement.scrollHeight > innerHeight; if (!el || !over()) return;
  el.classList.add("snug");
  for (let a = Math.floor(parseFloat(getComputedStyle(el).rowGap)); a >= 8 && over(); a--) el.style.setProperty("--air", a + "px");
}
function finishLesson(){
  const perfect = L.mistakes === 0;
  // Ricompense: l'Allenamento (domande già viste) vale metà esperienza; le zone difficili (hard in ZONES) valgono di più
  const practice = !L.replay && themeOf(L.li) >= authored(L.step).length, hardZone = !!zoneOf(L.step).hard;
  // le gocce le hai già viste salire domanda per domanda; le zone difficili aggiungono 2 a lezione finita
  // ma una lezione finita non vale mai meno di GOCCE_MIN: se gli errori hanno mangiato troppo, la differenza è un bonus
  // Quello che non costa tacche (la zona 1 e le caselle rigiocate) rende molto meno. Il Ripasso degli errori no: torna solo su quello che hai sbagliato
  const free = !L.rev && (L.replay || limFree(L.step)), cut = n => free ? Math.round(n * RULES.freeK) : n;
  const zoneB = hardZone && !L.replay ? 2 : 0, floorB = Math.max(0, (L.dMin ?? GOCCE_MIN) - (L.drops || 0)), g = cut((L.drops || 0) + floorB + zoneB);
  const x = cut(L.replay ? RULES.replayXp : Math.round((RULES.stepXp + (perfect ? RULES.perfectBonusXp : 0)) / (practice ? 2 : 1)) + (hardZone ? 5 : 0));
  // quando rende meno, i conti stanno in una riga sola; nei giochi resta a parte quello che hai perso o guadagnato (Sfratto)
  const base = L.dLabel ? cut(L.dPlus) : g, freeRows = [[L.dLabel || "Risposte giuste", base], g !== base && [g > base ? L.bLabel : L.mLabel, g - base]].filter(Boolean);
  S.gocce += g; S.xp += x;
  const xpBefore = S.xp - x, day = L.test ? null : bumpStreak(), ups = settleLevel();   // L.test: partita di prova (js/sfratto.js), i giorni di fila e le missioni non si muovono
  // dopo la prima lezione il tutorial va avanti in serra: il primo giorno di fila si festeggia alla fine (tutEnd, js/consigli.js)
  if (L.first) { delete S.lesson; S.tut = { day }; }
  sfx("done");   // il suono del livello nuovo arriva con la sua festa
  // Esperienza: niente numeri, solo la barra del livello che avanza (i punti sono nella finestra del livello)
  const lb = levelInfo(xpBefore), la = levelInfo(S.xp), frac = (v, l) => Math.round((v - l.from) / (l.to - l.from) * 100);
  const up = ups.length ? ups.map(levelReward).map(rewardText).filter(Boolean).join(" ") : "";
  // Card del livello: a sinistra il badge del livello, come la goccia nella card delle gocce.
  // Se sali di livello la card parte dal livello vecchio, la barra si riempie fino in fondo, poi arriva la festa (levelUpFx)
  const lvUp = ups.length > 0, lv0 = lvUp ? lb : la;
  const lvBar = `<div class="lvres"><div class="lvbadgebox">${levelBadge(lv0.n, 58)}</div><div class="lvmain"><div class="lvhead"><b>${lvTxt(lv0.n)}</b><em>${esc(lv0.L.name)}</em></div><div class="bar"><i data-to="${lvUp ? 100 : frac(S.xp, la)}" style="width:${frac(xpBefore, lb)}%"></i></div></div></div>`;
  const before = L.before;
  // Finita la prima lezione il basilico lo conosci comunque, anche con qualche errore: così lo pianti subito
  if (L.first) { const p = L.step.items[0].plant; if (!(p in before)) before[p] = kOf(p); L.gained[p] = L.gained[p] || 0; S.knowledge[p] = RULES.knowledgeMax; }
  L.seen.forEach(p => { if (!S.discovered.includes(p)) { S.discovered.push(p); (S.discAt = S.discAt || {})[p] = now(); } });   // discAt: il timbro sulla pagina dell'erbario
  if (!L.replay) { S.prog[L.step.id] = L.li + 1; limUse(L.step); }   // una lezione nuova finita usa una tacca del pollice verde (js/pollice.js; la giornata in js/giornata.js è spenta)
  const nodeDone = stepDone(L.step) && !S.done.includes(L.step.id);
  if (nodeDone) S.done.push(L.step.id);
  const unblocked = S.garden.filter(x => x.em && x.em.retryAt > now() && EMERG[x.em.id].step === L.step.id);
  unblocked.forEach(x => x.em.retryAt = 0);
  if (!L.test) {
    if (L.replay || practice) missEv("review"); else { missEv("lesson"); if (perfect) missEv("perfect"); }
  }
  save();
  // Card delle piante incontrate: stesso sistema dell'erbario, cioè nome del livello e barra di quel livello
  const rows = Object.keys(L.gained).map(p => {
    const tag = canPlant(p) ? (inGarden(p) ? '<span class="tag planted">In serra</span>' : '<span class="tag ready">Pronta!</span>') : "";
    return levelCard(p, levelOf(p, before[p], (L.beforeX || {})[p]), tag).html; }).join("");
  // "Vai a piantarla" solo se una delle piante pronte ha dove stare: roomFor è la zona col posto libero (prima la casa), e il bottone porta lì
  const roomFor = Object.keys(L.gained).filter(p => canPlant(p) && !inGarden(p)).map(p => Object.keys(AREAS).find(a => fitsIn(p, a) && placeSpots(a, p).length)).find(Boolean);
  const lines = perfect ? ["Zero errori: hai studiato botanica di nascosto, ammettilo.","Perfetto. Vasanicola si è commosso, credo di gioia."] : ["Fatto, con qualche foglia persa per strada.","Completato. Gli errori fanno da concime, o almeno così diciamo per consolarti."];
  app.innerHTML = `<section class="result lres">${mascot(72)}<div class="kind" style="margin:0">${esc(L.step.icon === "star" ? stepName(L.step) : `${L.step.title}: ${L.title}`)}</div><h1>${L.replay ? (L.dLabel ? "Partita vinta!" : "Ripasso fatto!") : nodeDone ? "Casella completata!" : "Lezione completata!"}</h1><p class="sub">${L.line || lines[Math.floor(Math.random() * 2)]}</p>
    ${dropBox(g, free ? freeRows : [(L.dPlus || !floorB) && [L.dLabel || "Risposte giuste", L.dPlus || 0], L.dBonus && [L.bLabel || "Di fila", L.dBonus], L.dMinus && [L.mLabel || "Errori", -L.dMinus], floorB && [L.dLabel ? "Partita finita" : "Lezione finita", floorB], zoneB && ["Zona difficile", zoneB]].filter(Boolean))}
    ${lvBar}
    ${rows ? `<div class="kl"><div class="kind" style="margin:0">Conoscenza</div><div class="kcar">${rows}</div></div>` : ""}
    <div class="lresbtns">
      ${unblocked.length ? `<p class="sub" style="margin:0">Ora sai cosa fare: puoi riprovare a curare ${unblocked.map(x => esc(nameOf(x))).join(" e ")}.</p><button class="btn bad" id="toSerra">Torna a curarla</button>` : roomFor ? `<button class="btn sun" id="toSerra">Vai a piantarla</button>` : ""}
      ${needsBasil() ? "" : `<button class="btn ${roomFor || unblocked.length ? "outline" : ""}" id="toPath">Continua</button>`}</div></section>`;
  fitResult();
  tipAfterResult();   // a fine prima lezione: a cosa servono gocce ed esperienza (js/consigli.js)
  setTimeout(() => fillBars(app), 250);
  if (lvUp) setTimeout(() => levelUpFx(la.n, up, () => {
    // dopo la festa la card passa al livello nuovo: badge che salta dentro, barra che riparte da zero
    const card = app.querySelector(".lres .lvres"); if (!card) return;
    card.querySelector(".lvbadgebox").innerHTML = levelBadge(la.n, 58); card.querySelector(".lvbadgebox").classList.add("pop");
    card.querySelector(".lvhead").innerHTML = `<b>${lvTxt(la.n)}</b><em>${esc(la.L.name)}</em>`;
    const i = card.querySelector(".bar i"); i.style.transition = "none"; i.style.width = "0%"; void i.offsetWidth; i.style.transition = ""; i.style.width = frac(S.xp, la) + "%";
  }), 1250);
  celebrate(perfect && !L.replay);
  const back = L.from || "path";
  // Prima di tornare: se è il primo quiz di oggi, la schermata della goccia
  // tornando al percorso si riparte dalla casella da cui era partita la lezione (come quando esci a metà)
  const from = L.i, test = L.test, ended = nodeDone && storyEnds(L.step) && zoneOf(L.step), land = dest => { if (dest === "path") toNode(from); else { tab = dest; render(); window.scrollTo(0, 0); } if (test) toast(DRY_SAY); };
  // ultima casella della zona: prima si chiude l'episodio, e tornando al percorso ci si trova davanti alla zona dopo
  const close = dest => ended ? storyScreen(ended, "fine", "Continua", () => dest === "path" && curStep() > from ? toZone(ZONES.indexOf(zoneOf(STEPS[curStep()]))) : land(dest)) : land(dest);
  const go = dest => { L = null; if (day && !S.tut) showStreak(day, () => close(dest)); else close(dest); };
  document.getElementById("toPath")?.addEventListener("click", () => go(back));
  const ts = document.getElementById("toSerra"); if (ts) ts.onclick = () => { if (!unblocked.length) roomArea = roomFor; go("serra"); };
}

/* --- Serra --- */
// Riga di default di una pianta (quando non c'è la prova del dito in corso)
const restLine = (g, i) => g.em ? "" : pickLine(plantState(g), i);
function slotCard(g, i){
  const st = plantState(g), p = PLANTS[g.plant], c = care(g);
  const line = g.dead ? `${g.rip ? `Addio, ${esc(g.rip)}. ` : ""}Ha vissuto ${ageOf(g)} ${ageOf(g) === 1 ? "giorno" : "giorni"}. ${g.note || (g.cause === "marcita" ? c.wetTip : c.dryTip)}`
    : feltNow(g) ? `<b class="feel">${NOSOIL.has(g.plant) ? "Scuotila" : "Prova del dito"}:</b> ${soilFeel(g)}` : restLine(g, i);
  // emergenza: un bottone "Aiutala" sopra le azioni; il problema lo scopri aprendola
  const em = !g.dead && g.em ? `<button class="btn small bad emcta" data-em="${i}">Aiutala</button>` : "";
  const action = g.dead
    ? `<button class="btn small" data-replant="${i}" ${S.gocce < RULES.replantCost ? "disabled" : ""}>Ripianta il seme ${RULES.replantCost}${ICON.drop.replace("<svg", '<svg width="16" height="16"')}</button>`
    : `<div class="acts"><button class="btn small outline" data-feel="${i}">${NOSOIL.has(g.plant) ? "Scuotila" : "Dito nella terra"}</button><button class="btn small water" data-water="${i}" ${S.gocce < waterCostOf(g) ? "disabled" : ""}>Annaffia ${waterCostOf(g)}${ICON.drop.replace("<svg", '<svg width="16" height="16"')}</button></div>`;
  const growing = !g.dead && g.growAt;
  const grow = growing ? `<span class="tag study">${stageLabel(g)}</span>` : "";
  // lo stato si scrive solo quando c'è qualcosa da fare: una pianta sana lo dice già la frase
  const badges = (st === "sana" ? "" : `<span class="state st-${st}">${st[0].toUpperCase() + st.slice(1)}</span>`) + grow;
  // Layout: in alto a destra l'icona per regalare/liberare; a sinistra disegno + vaso; a destra nome, stato, frase;
  // sotto, a tutta larghezza: emergenza, regola d'acqua, azioni
  return `<div class="slot plant${em ? " alarm" : ""}">
    ${!g.dead && !potBlock(g.plant) ? `<button class="corner left" data-pot="${i}" aria-label="Cambia vaso">${IC("pot")}</button>` : ""}
    <button class="corner" data-gift="${i}" aria-label="${g.dead ? "Libera il posto" : `Regala ${esc(nameOf(g))}`}">${g.dead ? IC("trash") : IC("gift")}</button>
    <div class="sart">${plantSVG(g.plant, 92, st, g.dead ? g.diedAs || "adulta" : drawStage(g), potOf(g))}</div>
    <div class="sinfo">
      <div class="namerow"><h3>${esc(nameOf(g))}</h3>${g.dead ? "" : `<button class="nick" data-nick="${i}" aria-label="Dai un soprannome a ${esc(nameOf(g))}">${IC("pencil")}</button>`}</div>
      ${g.nick ? `<span class="species">${p.name}</span>` : ""}
      ${badges && `<div class="badges">${badges}</div>`}
      ${g.dead ? "" : `<span class="age">${ageText(g)}</span>`}
      <div class="line" id="line-${i}">${line}</div>
    </div>
    <div class="sfull"><div class="care">${ICON.drop}<span>${c.rule}${g.pot === "terracotta" ? " (in terracotta asciuga prima)" : g.pot === "autoirrigante" ? " (con la riserva d’acqua dura di più)" : ""}</span></div>${em}${action}</div>
  </div>`;
}
function renderArea(a){
  const A = AREAS[a];
  if (a === "balcone" && !balconyOpen()) return `<div class="area"><h2>${A.title}</h2><p class="lead">${A.lead}</p>${BUILDING}</div>`;
  const slots = [];
  S.garden.forEach((g, i) => { if (g.area === a) slots.push(slotCard(g, i)); });
  // un solo "Posto libero" anche se ce ne sono di più: quando ci pianti, se ne resta un altro ricompare
  if (inArea(a) < slotsOf(a)) slots.push(`<button class="slot empty" data-plant-here="${a}"><span class="plus">+</span><b>Posto libero</b><span class="line">${a === "casa" ? "Una pianta da casa che conosci bene." : "Qualsiasi pianta che conosci bene."}</span></button>`);
  const nx = nextSlotLevel(a);
  if (nx) slots.push(`<div class="slot locked">${IC("lock").replace("<svg", '<svg width="34" height="34"')}<b>Posto bloccato</b><span class="line">Si apre al livello ${nx.n}<i class="lvsun">${ICON.sun}</i>, ${esc(nx.L.name)}.</span></div>`);
  return `<div class="area"><h2>${A.title}</h2><p class="lead">${A.lead}</p><div class="grid">${slots.join("")}</div></div>`;
}
function testTools(){
  if (!DEV) return "";
  const b = (attr, label) => `<button class="btn small outline" ${attr}>${label}</button>`;
  return `<div class="test"><b>Strumenti per il test</b>Salta il tempo, sblocca le zone, fai cassa. Solo per te: i tester non li vedono.
    <div class="row" style="margin-top:var(--s-2)">${b('data-skip="3"', "+3 giorni")}${b('data-skip="7"', "+7 giorni")}${b('data-skip="14"', "+14 giorni")}${b('id="forceEm"', "Emergenza ora")}${b('id="forceWeed"', "Erbaccia ora")}</div>
    <div class="row" style="margin-top:var(--s-2)">${["auto", ...Object.keys(WEATHER)].map(w => b(`data-weather="${w}"`, w === "auto" ? "Meteo del giorno" : w[0].toUpperCase() + w.slice(1))).join("")}</div>
    <div class="row" style="margin-top:var(--s-2)">${ZONES.slice(1).map((z, k) => b(`data-unlock="${z.id}"`, `Apri zona ${k + 2}`)).join("")}${b('data-unlock="all"', "Finisci tutto")}</div>
    <div class="row" style="margin-top:var(--s-2)">${ZONES.flatMap((z, k) => ["inizio", "fine"].filter(p => z[p]).map(p => b(`data-trystory="${z.id} ${p}"`, `${p === "fine" ? "Fine" : "Inizio"} zona ${k + 1}`))).join("")}</div>
    <div class="row" style="margin-top:var(--s-2)">${ZONES.map((z, k) => b(`data-trybugs="${z.id}"`, `Sfratto zona ${k + 1}`)).join("")}</div>
    <div class="row" style="margin-top:var(--s-2)">${ZONES.map((z, k) => b(`data-trynight="${z.id}"`, `Turno di notte zona ${k + 1}`)).join("")}</div>
    <div class="row" style="margin-top:var(--s-2)">${b('id="addRes"', "+200 gocce ed esperienza")}${b('id="tipsAgain"', "Rivedi i fumetti")}${b('id="reset"', "Ricomincia da zero")}</div>
    <div class="row" style="margin-top:var(--s-2);flex-wrap:wrap">${SND.names.map(n => b(`data-try="${n}"`, "♪ " + n)).join("")}</div>
    <div class="row" style="margin-top:var(--s-2);flex-wrap:wrap">${[["casa|sereno|d", "casa, giorno"], ["balcone|sereno|d", "balcone, giorno"], ["casa|sereno|n", "casa, notte"], ["balcone|sereno|n", "balcone, notte"], ["balcone|pioggia|d", "pioggia"], ["balcone|temporale|n", "temporale"], ["", "■ stop"]].map(([k, l]) => b(`data-amb="${k}"`, "♪ " + l)).join("")}</div></div>`;
}
// Sblocca una zona: completa tutte le caselle delle zone prima, e rende piantabili le loro piante.
// "all" completa tutto il percorso.
function unlockZone(zid){
  const upto = zid === "all" ? ZONES.length : ZONES.findIndex(z => z.id === zid);
  const zonesDone = ZONES.slice(0, upto).map(z => z.id);
  STEPS.filter(st => zonesDone.includes(st.zone)).forEach(st => {
    S.prog[st.id] = lessonCount(st);
    if (!S.done.includes(st.id)) S.done.push(st.id);
    authored(st).flatMap(l => l.items).forEach(it => { if (it.plant) {
      S.knowledge[it.plant] = RULES.knowledgeMax;
      if (!S.discovered.includes(it.plant)) { S.discovered.push(it.plant); (S.discAt = S.discAt || {})[it.plant] = now(); } } });
  });
}
function renderNegozio(){
  const cards = Object.entries(POT_SHOP).map(([mo, P]) => {
    const owned = potsOwned(mo) > 0;
    const ok = Object.keys(PLANTS).filter(id => !isRare(id) && potFits(mo, id)), known = ok.filter(id => S.discovered.includes(id));
    // Solo i nomi delle piante già incontrate (massimo 3), il resto è un numero: niente liste chilometriche
    return `<div class="shopcard"><div class="sart">${plantSVG(P.show, 96, P.showState || "sana", "adulta", mo)}</div><div class="t"><h3>${P.name}</h3><span class="tag ptag ${P.tag === "Solo bellezza" ? "study" : "planted"}">${P.tag}</span><p>${P.desc}</p>
      ${owned ? `<span class="tag have">Ne hai ${potsOwned(mo)}</span>` : ""}</div><button class="btn water buy" data-buypot="${mo}" ${S.gocce < P.cost ? "disabled" : ""}>${owned ? "Un altro" : "Compra"} ${P.cost}${ICON.drop.replace("<svg", '<svg width="18" height="18"')}</button></div>`;
  }).join("");
  const lids = S.streak.lids, full = lids >= SPRAY.max;
  const lid = `<div class="shopcard${full ? " owned" : ""}"><div class="sart">${sprayerSVG(80)}</div><div class="t"><h3>Spruzzino</h3><span class="tag ptag study">Salva il fagiolo</span><p>Se salti un giorno, tiene umido il cotone e i giorni di fila non si perdono. Si usa da solo.</p>
    ${lids ? `<span class="tag have">Ne hai ${lids}</span>` : ""}${full ? ' <span class="tag planted">Scorta piena</span>' : ""}</div>${full ? "" : `<button class="btn water buy" data-buylid="1" ${S.gocce < SPRAY.cost ? "disabled" : ""}>Compra ${SPRAY.cost}${ICON.drop.replace("<svg", '<svg width="18" height="18"')}</button>`}</div>`;
  return `<section class="sec"><div class="sechead"><h1>Negozio</h1><span class="pill water" id="pGocce" role="img" aria-label="${S.gocce} gocce">${ILL.drop}${S.gocce}</span></div>
    <h2 class="shoph">Extra</h2><div class="shop">${lid}</div>
    <hr class="nbsep secsep"><h2 class="shoph">Vasi</h2><div class="shop">${cards}</div></section>`;
}
// Serra: due viste. "stanza" è la prova nuova (js/room.js), "elenco" quella di sempre. Si cambia con l'interruttore.
const serraView = () => S.serraView === "elenco" ? "elenco" : "stanza";
function renderSerra(){
  const empty = !S.garden.length;
  // La stanza (o il balcone) occupa tutto lo schermo; in alto un riquadro bianco con titolo e gocce, sotto il taccuino
  return `<section class="sec serrafull"><div class="shead"><div class="hbox"><h1>La tua serra</h1><span class="pill water" id="pGocce" role="img" aria-label="${S.gocce} gocce">${ILL.drop}${S.gocce}</span></div><button class="hbook" data-openlist="1" aria-label="Elenco delle piante">${NOTEBOOK}</button></div>
    ${renderRoom()}</section>`;
}
let pickArea = "casa";
// fromRoom: arrivi dal bottone "Nuova pianta" della stanza. Scegli la pianta, poi il posto (solo quelli dove lei può stare),
// e le gocce si pagano solo quando scegli il posto. Dall'elenco invece la pianta prende il primo posto libero.
let pickFromRoom = false;
function openPicker(a, fromRoom = false){
  pickArea = a; pickFromRoom = fromRoom;
  // stai piantando nella metà libera di una balconiera: vanno bene solo le piante che ci stanno
  const box = a === "balcone" && pickSpot !== null && ROOMS.balcone.spots[pickSpot]?.box !== undefined;
  // tutte le piante scoperte, anche quelle già piantate: la stessa pianta si può mettere più volte. Le rare finché hai semi
  const list = needsBasil() ? ["basilico"] : Object.keys(PLANTS).filter(id => isRare(id) ? seedsOf(id) > 0 : S.discovered.includes(id));
  const rows = list.map(id => { const k = kOf(id), ready = k >= RULES.knowledgeMax, cost = (id === "basilico" && !S.tutorialPlanted) ? 0 : PLANTS[id].cost;
    if (box && !potFits("balconiera", id)) return `<div class="krow">${plantSVG(id, 46)}<div class="t"><b>${PLANTS[id].name}</b><span class="knote">${esc(potBlock(id) || POT_SHOP.balconiera.why)}</span></div><span class="tag study">Non in balconiera</span></div>`;
    if (!fitsIn(id, a)) return `<div class="krow">${plantSVG(id, 46)}<div class="t"><b>${PLANTS[id].name}</b><span class="knote">Vuole pieno sole: in casa non ce la fa.</span></div><span class="tag study">Solo balcone</span></div>`;
    // dalla stanza: se per questa pianta non c'è nessun posto (serra piena e lei in balconiera non ci va), lo diciamo subito
    if (fromRoom && ready && gateOk(id) && !placeSpots(a, id).length) return `<div class="krow">${plantSVG(id, 46)}<div class="t"><b>${PLANTS[id].name}</b><span class="knote">Per lei non c’è posto: quello libero è in balconiera, e lei lì non ci sta.</span></div><span class="tag study">Niente posto</span></div>`;
    if (isRare(id)) { const mys = PLANTS[id].mystery, n = seedsOf(id);
      return `<div class="krow">${mys ? plantSVG(id, 46, "sana", "seme") : plantSVG(id, 46)}<div class="t"><b>${mys ? "Seme misterioso" : PLANTS[id].name}</b><span class="knote">${mys ? "Cosa sia lo scopri quando germoglia." : `${RAR[PLANTS[id].rar]}. ${n === 1 ? "Hai un seme" : `Hai ${n} semi`}.`}</span></div>
      <button class="btn small water" style="width:auto" data-sow="${id}">Semina</button></div>`; }
    if (ready && !gateOk(id)) return `<div class="krow">${plantSVG(id, 46)}<div class="t"><b>${PLANTS[id].name}</b><span class="knote">È difficile: prima fai pratica con una più facile.</span></div><span class="tag study">${gateText(id)}</span></div>`;
    return `<div class="krow">${plantSVG(id, 46)}<div class="t"><b>${PLANTS[id].name}</b><div class="bar ${ready ? "full" : ""}"><i style="width:${k / RULES.knowledgeMax * 100}%"></i></div></div>
    ${ready ? `<button class="btn small water" style="width:auto" data-sow="${id}" ${S.gocce < cost ? "disabled" : ""}>${cost ? `Pianta ${cost}${ICON.drop.replace("<svg", '<svg width="14" height="14"')}` : "Gratis"}</button>` : `<span class="tag study">Studiala ancora</span>`}</div>`; }).join("");
  // il primo basilico: nella lista c'è solo lui e non si chiude
  const first = needsBasil(); if (first) setTimeout(tutPlant, 450);
  modal(`<h2>Cosa piantiamo ${box ? "nella balconiera" : a === "casa" ? "in casa" : "sul balcone"}?</h2><p class="pnote">Puoi piantare solo le piante con la barra della conoscenza piena. Niente scorciatoie: qui si studia.</p>
    <div class="pick">${rows || `<p style="color:var(--ink-2)">Non hai ancora scoperto piante da piantare. Fai la prima casella del percorso.</p>`}</div>${first ? "" : '<button class="btn outline" data-close="1">Chiudi</button>'}`);
}
function ask(title, text, okLabel, onOk, cancelLabel){
  const m = modal(`<h2>${title}</h2><p class="pnote" style="margin-bottom:var(--s-4)">${text}</p><div style="display:flex;flex-direction:column;gap:var(--s-3)"><button class="btn bad" id="askOk">${okLabel}</button><button class="btn outline" data-close="1">${cancelLabel}</button></div>`, { back: true });
  m.querySelector("#askOk").onclick = () => { m.remove(); onOk(); };
  return m;
}
// Avvisa quando una finestra non c'è più, comunque sia stata chiusa (bottone, tocco fuori, trascinata giù).
// Il bottone di conferma fa prima la sua azione, quindi chi ascolta trova già le cose cambiate.
function whenClosed(m, fn){ const o = new MutationObserver(() => { if (m.isConnected) return; o.disconnect(); setTimeout(fn, 0); }); o.observe(document.body, { childList: true }); }
const lessMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;   // chi ha chiesto al telefono meno animazioni
// La "i" con il fumetto di spiegazione: dentro un riquadro con position:relative, il fumetto si apre sopra.
// Si chiude toccandola di nuovo o toccando altrove (lo gestisce modal()). Al posto della "i" ci può stare un altro disegno (ic):
// lo fanno gli ospiti dello Sfratto, che toccati dicono come si chiamano.
const INFO_IC = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 10.8v6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="7.4" r="1.4" fill="currentColor"/></svg>`;
// Il punto di domanda, gemello della "i" (stesso cerchio, stesso tratto)
const ASK_IC = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M9.3 9.4a2.8 2.8 0 1 1 3.9 2.6c-.8.4-1.2 1-1.2 1.8v.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="17.2" r="1.4" fill="currentColor"/></svg>`;
const TIP_MS = 4000;   // quanto resta aperto il fumetto di una "i"
const infoTip = (text, label = "Come funziona", ic = INFO_IC) => `<button class="pminfo" aria-expanded="false" aria-label="${label}">${ic}</button><span class="pmtip" role="tooltip" hidden>${text}</span>`;
function modal(html, opt = {}){
  // Regola: mai due finestre una sopra l'altra. Quella nuova prende il posto di quella che c'era:
  // chiude le altre modali, la scheda della pianta nella stanza (che ha un suo sistema) e i fumetti dei termini.
  const prevM = document.querySelector(".modal"), prevSheet = sheetPlant, prevList = listOpen;
  document.querySelectorAll(".modal, .hint").forEach(x => (x._kill || x.remove).call(x));   // una modale che ne sostituisce un'altra: cambio secco, niente discesa
  if (sheetPlant !== null || listOpen) { sheetPlant = null; listOpen = false; document.querySelectorAll(".rsheet, .rsheet-bg").forEach(x => x.remove()); }
  // ...però si ricorda da dove arrivi: se chiudi senza fare niente (Annulla, Ci penso dopo, tocco fuori, trascini giù)
  // torni lì. La scheda della pianta si ridisegna da capo, quindi è sempre aggiornata. Una modale precedente invece
  // torna così com'era, quindi lo fanno solo le conferme (ask), che sono una domanda "in mezzo" e non un passo avanti.
  let back = null;
  if (prevM && opt.back) back = () => { document.body.appendChild(prevM); prevM._fit?.(); };
  else if (prevSheet !== null) back = () => { sheetPlant = prevSheet; sheetFresh = true; render(); };
  else if (prevList) back = () => { listOpen = true; listFresh = true; render(); };
  const m = document.createElement("div"); m.className = "modal";
  // Chiudendo, il pannello scende veloce invece di sparire. La modale vera esce subito dalla pagina (così il resto del codice,
  // che controlla se c'è una ".modal", vede subito che è chiusa) e al suo posto resta una copia finta che scivola giù e se ne va.
  m._kill = () => Element.prototype.remove.call(m);
  m.remove = () => { if (!m.isConnected) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !m.animate) return m._kill();
    const g = m.cloneNode(true), gp = g.querySelector(".panel"), from = m.querySelector(".panel")?.style.transform || "translateY(0)";
    g.className = "mghost"; g.setAttribute("aria-hidden", "true"); m.replaceWith(g);
    g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: "ease-in", fill: "forwards" });
    (gp ? gp.animate([{ transform: from }, { transform: "translateY(105%)" }], { duration: 220, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" }).finished : Promise.resolve()).then(() => g.remove(), () => g.remove()); };
  // Chiusura "indietro". Chi va avanti (es. il tasto Conferma) usa m.remove() e non torna da nessuna parte.
  m.cancel = () => { m.remove(); if (back && !document.querySelector(".modal")) back(); };
  // Su iPhone, toccando un bottone mentre scrivi, il primo tocco chiude la tastiera: il pannello scende e il tocco
  // finisce nel vuoto, così il bottone sembra spento (succedeva a "Salva" del soprannome). Tenendo il fuoco nel campo
  // il pannello resta fermo e il tocco arriva al bottone.
  m.addEventListener("pointerdown", e => { const b = e.target.closest("button"), f = document.activeElement;
    if (b && f && m.contains(f) && /^(INPUT|TEXTAREA)$/.test(f.tagName)) e.preventDefault(); });
  // Su iPhone la tastiera copre la pagina senza rimpicciolirla: con visualViewport la finestra
  // si adatta allo spazio che resta sopra la tastiera
  const vv = window.visualViewport;
  // La modale (con il velo scuro) copre SEMPRE tutto lo schermo: si sposta solo il pannello, che appoggia sulla tastiera.
  // Prima spostavamo e accorciavamo tutta la modale: se iOS mandava le misure in ritardo (succede alla prima apertura)
  // restava una striscia scoperta tra pannello e tastiera, da cui si vedeva la serra.
  m._fit = () => { if (!vv) return; const fit = () => { if (!m.isConnected) { vv.removeEventListener("resize", fit); vv.removeEventListener("scroll", fit); return; }
      // quanto copre la tastiera, in fondo allo schermo. Conta SOLO se stai davvero scrivendo in questa modale:
      // all'avvio o col cambio delle barre di Safari le misure possono essere sballate anche senza tastiera.
      const typing = m.contains(document.activeElement) && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName);
      const kb = typing ? Math.min(Math.max(0, innerHeight - vv.offsetTop - vv.height), innerHeight * .6) : 0;
      m.style.paddingBottom = kb + "px";
      // La tastiera di iOS è semitrasparente (vetro): dietro si vedrebbe il velo scuro. Come nelle app native,
      // il bianco del pannello continua sotto la tastiera (un'ombra piena, spostata in giù di quanto è alta la tastiera).
      const p = m.querySelector(".panel"); if (p) { p.style.maxHeight = (vv.height * .92) + "px"; p.style.boxShadow = kb ? `0 ${kb}px 0 ${Math.max(0, kb - 30)}px var(--bg)` : ""; } };   /* ombra allargata: copre anche quando la tastiera è più alta del pannello */
    vv.addEventListener("resize", fit); vv.addEventListener("scroll", fit); requestAnimationFrame(fit);
    // la prima volta iOS a volte non manda l'ultimo "resize" a tastiera aperta: ricontrolliamo anche noi
    m.addEventListener("focusin", () => [80, 250, 500, 900].forEach(t => setTimeout(fit, t)));
    m.addEventListener("focusout", () => [80, 400].forEach(t => setTimeout(fit, t))); };
  m._fit(); m.innerHTML = `<div class="panel" role="dialog" aria-modal="true"><button class="grab" data-close="1" aria-label="Chiudi"></button><div class="mbody">${html}</div><div class="mfoot"></div></div>`;
  // Regola: i bottoni finali (le CTA) stanno sempre visibili in fondo, fuori dalla parte che scorre
  const body = m.querySelector(".mbody"), foot = m.querySelector(".mfoot"), isCta = el => el.matches?.("button.btn") || (el.children?.length && [...el.children].every(c => c.matches("button.btn")));
  const ctas = []; for (let el = body.lastElementChild; el && isCta(el); el = el.previousElementSibling) ctas.unshift(el);
  ctas.forEach(el => foot.appendChild(el)); if (!ctas.length) foot.remove(); document.body.appendChild(m); m.addEventListener("click", e => {
    if (e.target === m || e.target.closest("[data-close]")) return m.cancel();
    // fumetti delle "i": tocchi la i e si apre (o si chiude) il suo, tocchi altrove e si chiudono tutti
    const ib = e.target.closest(".pminfo");
    m.querySelectorAll(".pminfo").forEach(b => { const tip = b.nextElementSibling, open = b === ib && tip.hidden;
      tip.hidden = !open; b.setAttribute("aria-expanded", open);
      if (open) { const right = () => tip.getBoundingClientRect().right, r = b.getBoundingClientRect(), set = (k, v) => tip.style.setProperty(k, `${v}px`);
        set("--dx", 0); set("--dx", Math.min(0, document.documentElement.clientWidth - 8 - right()));   // se sfora a destra dello schermo, rientra
        set("--ax", right() - (r.left + r.width / 2)); }   // la punta va sopra il centro di quello che hai toccato (--ax: distanza dal bordo destro del fumetto)
      // aperto, si richiude da solo dopo un po'
      clearTimeout(b._t); if (open) b._t = setTimeout(() => { tip.hidden = true; b.setAttribute("aria-expanded", false); }, TIP_MS); });
    if (ib) return;
    // data-gotab="negozio" (o serra, erbario…): chiude la finestra e porta a quella sezione
    const go = e.target.closest("[data-gotab]"); if (go) { m.remove(); tab = go.dataset.gotab; profView = "main"; render(); scrollTo(0, 0); }
  });
  // Trascina giù per chiudere: vale solo se il pannello è già in cima, altrimenti scorre normalmente
  const p = m.querySelector(".panel"); let y0 = null, x0 = 0, dy = 0;
  p.addEventListener("touchstart", e => { y0 = (p.querySelector(".mbody")?.scrollTop || 0) <= 0 ? e.touches[0].clientY : null; x0 = e.touches[0].clientX; dy = 0; }, { passive: true });
  p.addEventListener("touchmove", e => { if (y0 === null) return; dy = e.touches[0].clientY - y0;
    if (!p.classList.contains("drag") && Math.abs(e.touches[0].clientX - x0) > Math.abs(dy)) { y0 = null; return; }
    if (dy > 0) { e.preventDefault(); p.classList.add("drag"); p.style.transform = `translateY(${dy}px)`; } else y0 = null; }, { passive: false });
  p.addEventListener("touchend", () => { if (!p.classList.contains("drag")) { y0 = null; return; } y0 = null; p.classList.remove("drag");
    if (dy > 90) { m.cancel(); return; } p.classList.add("back"); p.style.transform = ""; setTimeout(() => p.classList.remove("back"), 220); });
  return m; }
// Finché c'è una finestra aperta, la pagina dietro non scorre
new MutationObserver(() => document.documentElement.classList.toggle("locked", !!document.querySelector(".modal"))).observe(document.body, { childList: true });

/* --- Erbario --- */
// renderErbario e openCard (il quaderno) stanno in js/erbario.js
// Riquadro del titolo nella scheda dell'erbario. Un livello alla volta: prima le fasi della conoscenza (PHASES),
// poi i titoli (Custode, Guru, Leggenda).
// Le fasi sono grigie, i titoli prendono il colore del loro badge. La spiegazione sta nel fumetto della "i".
// Barra del livello attuale: si riempie con le risposte giuste che servono per finirlo e poi riparte da zero.
// Fasi: RULES.phase risposte. Titoli: TITLE_NEED. Rare: un seme in più. Al massimo resta piena.
// levelOf: a che livello sei con una pianta (lv: il posto in PHASES della fase in corso, oltre ci sono i titoli), quanto è piena la
// sua barra (part, 0-1) e il grado di titolo (g, per il colore). k ed e servono per sapere com'era prima (a fine lezione).
function levelOf(id, k = kOf(id), e = S.expert[id] || {}){
  if (isRare(id)) return { lv: 0, g: 0, part: (S.rare[id] || 1) >= RARE_MAX ? 1 : 0 };
  if (k < RULES.knowledgeMax) { const lv = Math.ceil(k / RULES.phase); return { lv, g: 0, part: k ? k / RULES.phase - (lv - 1) : 0 }; }
  const g = e.g || 0; return { lv: PHASES.length - 1 + g, g, part: g >= 3 ? 1 : (e.n || 0) / TITLE_NEED[g] };
}
// Nome del livello: fase della conoscenza, titolo o rarità
// lv: un livello di levelOf, di default quello di adesso (la card dopo un livello completato mostra ancora quello di prima)
const levelName = (id, lv = levelOf(id)) => isRare(id) ? RAR[PLANTS[id].rar] || "Misteriosa" : lv.g ? titleOf(id, lv.g) : PHASES[lv.lv];
// La barra del livello. from: da quanto parte (fillBars la riempie animata fino a to, di default il valore vero)
function levelBar(id, from, to = levelOf(id).part){
  const pc = v => Math.round(v * 100);
  return `<div class="bar" role="img" aria-label="Avanzamento del livello: ${pc(to)}%"><i style="width:${pc(from ?? to)}%" data-to="${pc(to)}"></i></div>`;
}
// Card di una pianta col suo livello: nome, nome del livello e barra, che si vede solo se il livello è cresciuto
// rispetto ad a (com'era prima). Se hai appena finito un livello e la barra di quello nuovo sarebbe vuota (done), la card
// mostra il livello finito con la barra piena: il nuovo si vedrà la prossima volta. Un livello iniziato adesso parte da zero.
// La usano la fine lezione e il riquadro dopo una risposta giusta.
function levelCard(p, a, extra = ""){
  const b = levelOf(p), up = b.lv > a.lv, grew = up || b.part > a.part, done = up && !b.part;
  const lv = done ? { lv: b.lv - 1, g: Math.max(0, b.g - 1) } : b;
  const bar = grew ? levelBar(p, lv.lv > a.lv ? 0 : a.part, done ? 1 : b.part) : "";
  return { grew, html: `<div class="kcard${lv.g ? " t" + lv.g : ""}">${plantSVG(p, 56)}<div class="t"><b>${PLANTS[p].name}</b><small>${esc(levelName(p, lv))}</small>${bar}</div>${extra}</div>` };
}
// Riempie, animate, le barre preparate da levelBar/levelCard. Una barra che arriva in fondo fa una piccola festa
// (classe "barfull" sulla sua card) e un suono. Se le barre che si riempiono sono più di una (fine lezione) vanno
// una dopo l'altra, ognuna con la sua festa ma più leggera (classe "soft"), e la card che tocca viene portata in vista.
function fillBars(root){
  const bars = [...root.querySelectorAll(".bar i[data-to]")], step = cssMs("--t-xlong");
  const full = bars.filter(i => i.dataset.to === "100" && i.style.width !== "100%"), soft = full.length > 1;
  bars.filter(i => !full.includes(i)).forEach(i => i.style.width = i.dataset.to + "%");
  full.forEach((i, n) => setTimeout(() => {
    const card = i.closest(".kcard") || i.parentNode.parentNode;
    if (soft) card.scrollIntoView?.({ behavior: "smooth", block: "nearest", inline: "nearest" });
    i.style.width = "100%";
    setTimeout(() => { card.classList.add("barfull"); card.classList.toggle("soft", soft);
      sfx("full", { soft }); if (!soft) navigator.vibrate?.(30); }, step);
  }, n * step));
}
function titleBox(id){
  const k = kOf(id), max = RULES.knowledgeMax, rare = isRare(id), g = rare || k < max ? 0 : expertOf(id);
  const name = levelName(id);
  const why = rare ? (S.rare[id] || 1) < RARE_MAX ? "Trova un altro seme di questa pianta per conoscerla meglio." : "La conosci fino in fondo."
    : g >= 3 ? "Grado massimo: oltre c’è solo la pensione."
    : "Continua a studiare questa pianta per capire più cose su di lei.";
  const gate = PLANTS[id].gate ? `<p>${gateOk(id) ? "Pianta difficile: sbloccata." : `Pianta difficile. ${gateText(id)}.`}</p>` : "";
  return `<div class="nbtitle${g ? " t" + g : ""}"><div><b>${name}</b>${levelBar(id)}${gate}</div>${infoTip(why, "Come si sale")}</div>`;
}

/* =========================================================
   Eventi
   ========================================================= */
app.addEventListener("click", e => {
  const t = e.target.closest("button, [data-ztop], [data-sheetclose]"); if (!t) return;
  // Percorso: ti porta sempre alla casella da fare. Da un'altra sezione ci arrivi già lì; se sei già nel percorso ci scorre piano
  if (t.dataset.tab === "path") { if (tab === "path") return centerCurrent(true);
    tab = "path"; profView = "main"; render(); updatePathSide(); centerCurrent(); return; }
  if (t.dataset.tab) { if (tab === t.dataset.tab) { if (tab === "profilo" && profView !== "main") { profView = "main"; render(); } window.scrollTo({ top: 0, behavior: "smooth" }); return; } tab = t.dataset.tab; profView = "main"; render(); window.scrollTo(0, 0); return; }
  if (t.dataset.prof !== undefined) return profClick(t.dataset.prof);   // Profilo e impostazioni (js/profilo.js)
  if (t.dataset.step !== undefined) { if (t.getAttribute("aria-disabled")) { toast("Prima finisci la casella precedente: le piante non saltano le tappe, e neanche tu."); return; } openNode(+t.dataset.step); return; }
  // Col dito si annaffia tenendo premuto (vedi sotto). Il click "vero" arriva solo da tastiera (Invio/Spazio):
  // lì il gesto è già intenzionale, quindi annaffia subito.
  if (roomClick(t)) return;
  if (t.dataset.water !== undefined) { if (e.detail === 0) tryWater(+t.dataset.water); return; }
  if (t.dataset.nick !== undefined) return openNick(S.garden[+t.dataset.nick]);
  if (t.dataset.pot !== undefined) return openPotPicker(+t.dataset.pot);
  if (t.dataset.gift !== undefined) { const g = S.garden[+t.dataset.gift];
    return ask(g.dead ? "Liberare il posto?" : `Regalare ${esc(nameOf(g))}?`, g.dead ? "Il seme va nel compost e il posto torna libero." : "Va a vivere da qualcuno che speriamo sia più attento. Il posto torna libero, mentre soprannome e giorni di vita se ne vanno con lei.", g.dead ? "Libera il posto" : "Regala", () => {
      S.garden.splice(S.garden.indexOf(g), 1); render(); toast(g.dead ? "Il posto è libero, si ricomincia." : "Regalata, e chi l’ha ricevuta non sa cosa l’aspetta."); }, "Tienila"); }
  if ((t.dataset.buylid || t.dataset.buypot) && !t.classList.contains("giu")) return premi(t);
  if (t.dataset.buylid) { if (S.gocce < SPRAY.cost || S.streak.lids >= SPRAY.max) return;
    S.gocce -= SPRAY.cost; S.streak.lids++; render(); bump("#pGocce"); toast("Spruzzino in scorta: ora puoi permetterti di dimenticarci per un giorno, uno solo."); return; }
  if (t.dataset.buypot) { const mo = t.dataset.buypot, c = POT_SHOP[mo].cost; if (S.gocce < c) return; sfx("buy");
    S.gocce -= c; S.potInv[mo] = potsOwned(mo) + 1; if (!S.pots.includes(mo)) S.pots.push(mo); render(); bump("#pGocce");
    toast(potsOwned(mo) === 1 ? `${POT_SHOP[mo].name}: è tuo, vai in serra a sfoggiarlo.` : `${POT_SHOP[mo].name}: ora ne hai ${potsOwned(mo)}.`); return; }
  if (t.dataset.em !== undefined) return openEmergency(S.garden[+t.dataset.em]);
  if (t.dataset.unlock) { unlockZone(t.dataset.unlock); tab = "path"; render(); window.scrollTo(0, 0); toast(t.dataset.unlock === "all" ? "Percorso fatto fin qui. Tutte le piante sono piantabili." : "Zone precedenti completate: si parte da qui."); return; }
  if (t.dataset.try) { sfx(t.dataset.try, { streak: 3 }); return; }
  if (t.dataset.trystory) { const [id, p] = t.dataset.trystory.split(" "); return storyScreen(ZONES.find(z => z.id === id), p, "Continua", () => render()); }
  if (t.dataset.trynight) return nightIntro(STEPS.findIndex(s => s.night && s.zone === t.dataset.trynight), true);
  if (t.dataset.trybugs) return bugIntro(STEPS.findIndex(s => s.bugs && s.zone === t.dataset.trybugs), true);   // prova: non tocca progressi, gocce e pollice
  if (t.dataset.amb !== undefined) { const [area, weather, n] = t.dataset.amb.split("|"); ambience(area ? { area, weather, night: n === "n" } : null); return; }
  if (t.id === "tipsAgain") { S.tips = {}; save(); toast("Fumetti azzerati: ricompaiono la prossima volta che incontri ogni cosa."); return; }
  if (t.id === "addRes") { S.gocce += 200; S.xp += 200; render(); bump("#pGocce"); bump("#pXp"); return; }
  if (t.id === "forceEm") { const g = S.garden.find(x => !x.dead && !x.em); if (!g) return toast("Nessuna pianta viva senza emergenze."); rollEmergency(g, now()); if (!g.em) return toast("Prima fai la casella dove si impara a curarla."); render(); return; }
  if (t.dataset.feel !== undefined) {
    const i = +t.dataset.feel, g = S.garden[i]; sfx("feel"); missEv("feel", g.plant); polCare("feel", g);
    // Con la scena a tutto schermo il risultato si legge lì: niente riga "Prova del dito" sulla card
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (NOSOIL.has(g.plant)) return shakeScene(g);
      if (FINGER_PLANTS.has(g.plant)) return fingerScene(g);
    }
    felt.set(g, Date.now() + FEEL_MS); render();
    // allo scadere, sfuma la riga e rimette la frase normale (solo se la riga è ancora a schermo)
    setTimeout(() => { const el = document.getElementById("line-" + i); if (!el || feltNow(g)) return;
      el.classList.add("fade"); setTimeout(() => { el.innerHTML = restLine(g, i); el.classList.remove("fade"); }, 300); }, FEEL_MS + 50);
    return;
  }
  if (t.dataset.replant !== undefined) { const g = S.garden[+t.dataset.replant]; S.gocce -= RULES.replantCost; g.dead = false; delete g.diedAs; g.cause = null; g.note = null; g.rip = null; g.bornAt = now(); g.growAt = now(); g.again = true; g.mile = 0; g.diedAt = null; g.wet = 0; g.wateredAt = now(); render(); toast(`Il seme è a terra. Ci vorranno circa ${growDays(g)} giorni per tornare adulta. Seconda vita, stessa persona responsabile.`); return; }
  if (t.dataset.ztop !== undefined) return zoneTop(t);
  if (t.dataset.level) return openLevel();
  if (t.dataset.streak) return openStreak();
  if (t.dataset.welcome) { scrollTo(0, 0); return renderWelcome(emPlants().length > 0); }
  if (t.dataset.buy) { return; if (a === "casa") S.slots++; else S.balcSlots++; render(); bump("#pXp"); toast("Un posto in più in serra, e quindi un’occasione in più per fallire."); return; }
  if (t.dataset.plantHere) { pickSpot = null; return openPicker(t.dataset.plantHere); }
  if (t.dataset.skip) { felt = new WeakMap(); S.offset += +t.dataset.skip * DAY; render(); toast(`Sono passati ${t.dataset.skip} giorni, e le piante hanno preso appunti.`); return; }
  if (t.dataset.weather) { S.weatherForce = t.dataset.weather === "auto" ? null : t.dataset.weather; save(); toast(`Meteo: ${weatherNow()}.`); render(); return; }
  if (t.id === "forceWeed") { S.weedNext = now(); render(); return; }
  if (t.id === "reset") return ask("Ricominciare da zero?", "Si perde tutto: piante, gocce, esperienza e un po’ di dignità.", "Ricomincia", () => { S = fresh(); tab = "path"; render(); }, "Annulla");
  if (t.dataset.card) return openCard(t.dataset.card);
});
// Goccioline che cadono sul disegno; se la pianta aveva sete, si raddrizza
function splashWater(i, perk){
  const art = document.querySelector(`[data-gift="${i}"]`)?.closest(".slot")?.querySelector(".sart");
  if (!art || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (perk) art.classList.add("perk");
  const box = document.createElement("div"); box.className = "rain"; box.setAttribute("aria-hidden", "true");
  box.innerHTML = Array.from({ length:7 }, (_, k) => `<i style="left:${18 + k * 10 + Math.random() * 6}%;animation-delay:${(k % 4) * .08 + Math.random() * .1}s">${ICON.drop}</i>`).join("");
  art.appendChild(box); setTimeout(() => box.remove(), 1200);
}
// Dove scorrere per avere la zona zi in cima: il banner è fisso, quindi la sua etichetta va appena sotto il banner (la prima zona: in cima alla pagina)
function zoneY(zi){
  const sec = document.querySelectorAll(".zsec")[zi], head = document.getElementById("zfix");
  return sec && head && zi ? Math.max(0, sec.getBoundingClientRect().top + scrollY - head.getBoundingClientRect().bottom + 2) : 0;
}
// Apre il percorso con la zona zi in cima (dopo la fine di un episodio, js/storia.js)
function toZone(zi){ tab = "path"; render(); updatePathSide(); scrollTo(0, zoneY(zi)); updatePathSide(); }
// Tocco sull'intestazione della zona: torna all'inizio di quella zona; se ci sei già, all'inizio del percorso
function zoneTop(el){
  const y = zoneY(+el.dataset.ztop), smooth = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  scrollTo({ top: Math.abs(scrollY - y) < 8 ? 0 : y, behavior: smooth });
}
document.addEventListener("keydown", e => { const z = e.target.closest?.("[data-ztop]"); if (z && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); zoneTop(z); } });
// Comprare ridisegna subito il Negozio: con un tocco veloce il bottone sparirebbe prima di essersi abbassato.
// Lo si tiene giù un attimo (classe "giu") e poi si rifà il click, che a quel punto compra davvero.
function premi(b){
  if (b.dataset.premuto) return;
  b.dataset.premuto = "1"; b.classList.add("giu"); setTimeout(() => b.click(), 140);
}
// iOS accende :active (l'effetto "schiacciato" dei bottoni) solo se la pagina ascolta i tocchi
document.addEventListener("touchstart", () => {}, { passive: true });

/* --- Annaffiare tenendo premuto ---
   Un tocco veloce non annaffia (evita le annaffiature per sbaglio mentre scorri): bisogna tenere premuto
   per HOLD_MS. Intanto il bottone si riempie da sinistra; se lasci prima, si svuota e compare un suggerimento. */
const HOLD_MS = 550;
let hold = null;
app.addEventListener("pointerdown", e => {
  const b = e.target.closest(".btn.water[data-water]"); if (!b || b.disabled || e.button > 0) return;
  hold = { b, x: e.clientX, y: e.clientY, t: setTimeout(() => { hold = null; b.classList.remove("holding"); navigator.vibrate?.(15); tryWater(+b.dataset.water); }, HOLD_MS) };
  b.classList.add("holding");
});
const stopHold = (e, hint) => { if (!hold) return; clearTimeout(hold.t); hold.b.classList.remove("holding");
  if (hint) toast("Tieni premuto per annaffiare, così non lo fai per sbaglio."); hold = null; };
app.addEventListener("pointerup", e => stopHold(e, true));
app.addEventListener("pointercancel", e => stopHold(e, false));
// se il dito scivola (stai scorrendo la pagina) l'annaffiatura si annulla senza suggerimenti
app.addEventListener("pointermove", e => { if (hold && Math.hypot(e.clientX - hold.x, e.clientY - hold.y) > 12) stopHold(e, false); });
app.addEventListener("contextmenu", e => { if (e.target.closest(".btn.water")) e.preventDefault(); });

function tryWater(i){
  const g = S.garden[i]; if (S.gocce < waterCostOf(g)) return toast("Le gocce non bastano: fai qualche lezione e torna, la pianta ti aspetta ma non per molto.");
  // Annaffiare con la terra ancora umida alza il livello di "zuppo"; con la terra asciutta lo azzera
  const level = !care(g).bog && daysSince(g.wateredAt) < care(g).soak ? wetLevel(g) + 1 : 0;   // le piante di palude non si "inzuppano"
  if (level >= care(g).rot) return ask("Ancora acqua?", `${esc(nameOf(g))} ha la terra ancora bagnata: con un altro sorso le radici marciscono${g.nick ? " e il soprannome se ne va con lei" : ""}. ${care(g).wetTip}`, "Annaffia lo stesso", () => water(g, level), "Aspetto");
  return water(g, level);
}
function water(g, level){
  settleRich(); S.gocce -= waterCostOf(g); g.wateredAt = now(); g.wet = level; felt.delete(g); settleRich();   // prima: se aveva sete il conto riparte; dopo: se l’hai affogata pure
  sfx(level ? "slosh" : "water");
  const c = care(g), dead = level >= c.rot, n = nameOf(g);
  const wasDry = ["assetata", "appassita"].includes(plantState(g));
  if (dead) kill(g, "marcita");
  missEv(level ? "waterWet" : "waterOk");
  if (!level && !dead) polCare("water", g);   // annaffiata giusta (terra asciutta): ricarica il pollice verde
  render(); bump("#pGocce");
  if (!dead) splashWater(S.garden.indexOf(g), wasDry && !level);
  toast(!level ? `${n} ha bevuto e ti perdona, per ora.`
    : dead ? `${n} ha le radici marcite. ${c.wetTip}`
    : level >= c.rot - 1 ? `${n} ha la terra fradicia: un altro sorso e le radici marciscono. ${c.wetTip}`
    : `${n} ha la terra zuppa: era ancora umida. ${c.wetTip}`);
}
// La lezione dove si impara la cura: la prima del tema giusto (e.lesson) nella sua casella
const cureLesson = e => (e.lesson || 0) * RULES.rounds;
function openEmergency(g){
  const e = EMERG[g.em.id], stepIdx = STEPS.findIndex(s => s.id === e.step), step = STEPS[stepIdx];
  const left = Math.max(1, EM.deadline - Math.floor((now() - g.em.at) / DAY));
  const head = `<div style="display:flex;gap:var(--s-3);align-items:center">${plantSVG(g.plant, 70)}<div><div class="kind" style="color:var(--bad);margin:0">Emergenza</div><h2>${esc(e.title)}</h2></div></div>
    <p class="pnote">${esc(nameOf(g))} resiste ancora ${left} ${left === 1 ? "giorno" : "giorni"}. Poi è finita.</p>`;
  if (g.em.retryAt > now()) {
    const m = modal(`${head}<p class="pnote" style="margin:var(--s-3) 0">Hai già provato una cura, e non era quella giusta. Riprova domani, oppure ripassa “${esc(stepName(step))}”: la risposta è lì, e dopo puoi riprovare subito.</p>
      <div style="display:flex;flex-direction:column;gap:var(--s-3)"><button class="btn" id="goStep">Ripassa “${esc(stepName(step))}”</button><button class="btn outline" data-close="1">Chiudi</button></div>`);
    m.querySelector("#goStep").onclick = () => { m.remove(); startLesson(stepIdx, cureLesson(e)); };
    return;
  }
  // Scegli una risposta (si può cambiare idea), poi "Scegli": la scheda lascia il posto al risultato, a tutto schermo
  const m = modal(`${head}<div class="q" style="margin:var(--s-4) 0 var(--s-3)">${esc(e.q)}</div><div class="opts">${shuffle(e.o.map((o, k) => [o, k])).map(([o, k]) => `<button class="opt" data-cure="${k}" aria-pressed="false">${esc(o)}</button>`).join("")}</div>
    <div style="display:flex;flex-direction:column;gap:var(--s-3);margin-top:var(--s-4)"><button class="btn" id="emPick" disabled>Scegli</button><button class="btn outline" data-close="1">Ci penso un attimo</button></div>`);
  let pick = null;
  m.querySelectorAll("[data-cure]").forEach(b => b.onclick = () => {
    pick = +b.dataset.cure; m.querySelectorAll("[data-cure]").forEach(x => x.setAttribute("aria-pressed", x === b));
    m.querySelector("#emPick").disabled = false; sfx("tap");
  });
  m.querySelector("#emPick").onclick = () => {
    if (pick === null) return;
    const ok = pick === e.a;
    if (ok) { delete g.em; g.calmUntil = now() + EM.calm * DAY; S.gocce += EM.cureGocce; S.xp += EM.cureXp; missEv("cure"); }
    else g.em.retryAt = now() + DAY;
    save(); m._kill ? m._kill() : m.remove();
    emResult(g, ok, e, step, stepIdx);
  };
}
// Il risultato della cura, a tutto schermo come il livello nuovo: festa se l'hai salvata, ma anche il colpo se no
function emResult(g, ok, e, step, stepIdx){
  sfx(ok ? "level" : "ko"); navigator.vibrate?.(ok ? [20, 60, 30] : [60]);
  const cols = ["#43b05c", "#5cc875", "#f2c230", "#3da5ec", "#f28bb5"];
  const c = document.createElement("div"); c.className = "lvfx emfx" + (ok ? " ok" : " ko"); c.setAttribute("role", "dialog");
  c.setAttribute("aria-label", ok ? `${nameOf(g)} è salva` : "Non era la cura giusta");
  c.innerHTML = `${ok ? `<div class="confetti" aria-hidden="true">${Array.from({ length:28 }, (_, k) => `<i style="left:${Math.random() * 100}%;color:${cols[k % cols.length]};animation-delay:${.3 + Math.random() * .7}s;animation-duration:${1.8 + Math.random() * 1.2}s;--r:${Math.round(Math.random() * 720 - 360)}deg"></i>`).join("")}</div>` : ""}
    <div class="lvfxin" tabindex="-1">${ok ? `<div class="lvfxrays" aria-hidden="true"></div>` : `<svg class="emko" viewBox="0 0 24 24" aria-hidden="true"><path d="M10.3 3.6a2 2 0 0 1 3.4 0l8 13.8a2 2 0 0 1-1.7 3H4a2 2 0 0 1-1.7-3z" fill="var(--bad)"/><path d="M10.8 8.5h2.4v5.5h-2.4zM12 15.4a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8z" fill="#fff"/></svg>`}<div class="lvfxbadge emplant">${plantSVG(g.plant, 150, ok ? "sana" : plantState(g), drawStage(g), potOf(g))}</div>
    <div class="kind">${ok ? "Emergenza risolta" : "Emergenza"}</div><h2>${ok ? `${esc(nameOf(g))} è salva` : "Non era la cura giusta"}</h2>
    <p class="lvfxname">${ok ? esc(e.why) : `${esc(nameOf(g))} resiste ancora, ma non per sempre. Riprova domani, oppure ripassa “${esc(stepName(step))}” e riprova subito.`}</p>
    ${ok ? `<p class="lvfxrew">+${EM.cureGocce} gocce e un po’ di esperienza</p>` : ""}
    ${ok ? "" : `<button class="btn bad" id="emStep">Ripassa “${esc(stepName(step))}”</button>`}
    <button class="btn${ok ? "" : " outline"}" id="emOk">Torna alla serra</button></div>`;
  document.body.appendChild(c);
  const close = then => { if (c.classList.contains("out")) return; c.classList.add("out"); setTimeout(() => { c.remove(); (then || render)(); }, 250); };
  c.querySelector("#emOk").onclick = () => close();
  c.querySelector("#emStep")?.addEventListener("click", () => close(() => startLesson(stepIdx, cureLesson(e))));
  setTimeout(() => c.querySelector(".lvfxin").focus({ preventScroll:true }), 600);
}
// Anteprima del vaso nella scelta: il vaso appeso è disegnato più piccolo (in serra pende dal gancio, scala .7),
// qui lo ingrandiamo stringendo l'inquadratura attorno a vaso e pianta, così ha la stessa proporzione degli altri.
function potThumb(plant, size, mo){
  const svg = plantSVG(plant, size, "sana", "adulta", mo);
  if (mo !== "appeso") return svg;
  const k = .7, w = 120 * k, h = 132 * k, x = 63 - w / 2, y = 75.5 - 86 * k;   // la terra (75.5) finisce dove sta negli altri vasi (86)
  return svg.replace(`viewBox="${PLANT_VB}"`, `viewBox="${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}"`);
}
function openPotPicker(i){
  const g = S.garden[i], bought = Object.keys(POT_SHOP).filter(mo => potsOwned(mo) > 0);
  // c'è già una balconiera sul muretto con una metà libera? Allora per entrarci non serve un'altra balconiera
  const R = ROOMS.balcone, halfFree = S.garden.some(o => o !== g && o.pot === "balconiera" && Number.isInteger(o.spot) && R.spots[o.spot]?.box !== undefined
    && halvesOf(R, R.spots[o.spot].box).some(j => !S.garden.some(x => x !== g && x.area === "balcone" && x.spot === j)));
  // In lista: il vaso di base, quello che ha addosso e quelli liberi. Non comprati o tutti occupati non compaiono.
  const models = [null, ...bought.filter(mo => g.pot === mo || potsFree(mo) > 0 || (mo === "balconiera" && halfFree))];
  const rows = models.map(mo => {
    const name = mo ? POT_SHOP[mo].name : "Vaso di base", using = (g.pot || null) === mo;
    // la balconiera, oltre a piacere alla pianta, va appesa: solo sul balcone e solo se sul muretto c'è ancora posto
    const where = mo === "balconiera" && !using ? (g.area !== "balcone" ? "Va sul muretto del balcone: in casa non c’è dove metterla." : !boxRoomFor(g) ? "Sul muretto non c’è più posto per un’altra balconiera." : "") : "";
    const fits = !mo || (potFits(mo, g.plant) && !where);
    const right = using ? '<span class="tag planted">In uso</span>' : fits ? `<button class="btn small" style="width:auto" data-usepot="${mo || ""}">Usa</button>` : "";
    // quanti ne restano liberi lo dice la pillola (x1) accanto al nome; il vaso di base non finisce mai, quindi niente pillola
    const note = !mo ? "Plastica con il foro: non sbaglia mai." : !fits && !using ? (!potFits(mo, g.plant) ? POT_SHOP[mo].why : where) : POT_SHOP[mo].tag + (!using && mo === "balconiera" && halfFree && potsFree(mo) <= 0 ? " · c’è posto accanto a un’altra." : ".");
    const qty = mo && potsFree(mo) > 0 ? `<span class="potqty" aria-label="${potsFree(mo)} liberi">x${potsFree(mo)}</span>` : "";
    // usabili (o già in uso): card bianca; non usabili: tutta nei grigi
    return `<div class="krow potrow${!fits && !using ? " off" : ""}">${potThumb(g.plant, 54, mo)}<div class="t"><b>${name}${qty}</b><span class="pnote">${note}</span></div>${right}</div>`;
  }).join("");
  // Niente da scegliere: al posto della lista, un invito al negozio
  const body = models.length === 1
    ? `<div class="potempty">${plantSVG(g.plant, 72, "sana", "adulta")}<p><b>Per ora c’è solo il vaso di base.</b> ${bought.length ? "I tuoi altri vasi sono già occupati. Nel negozio ne trovi altri." : "Nel negozio ce ne sono altri: alcuni sono solo belli, altri cambiano davvero come beve la pianta."}</p><button class="btn sun" data-gotab="negozio">Vai al Negozio</button></div>`
    : `<div class="pick">${rows}</div>`;
  const m = modal(`<h2>Che vaso le diamo?</h2><p class="pnote">${esc(nameOf(g))}. Il vaso giusto lo decide la pianta, mica il divano.</p>${body}<button class="btn outline" data-close="1">Chiudi</button>`);
  m.querySelectorAll("[data-usepot]").forEach(b => b.onclick = () => { g.pot = b.dataset.usepot || null; g.spider = g.pot === "appeso" && Math.random() < .35; g.lizard = g.pot === "terracotta" && Math.random() < .35; g.snail = !g.pot && Math.random() < .25;   // ragnetto e lucertola: uno su tre, a sorte
    m.remove(); render(); toast(g.pot ? `${nameOf(g)} ha un vaso nuovo: ${POT_SHOP[g.pot].name.toLowerCase()}.` : `${nameOf(g)} torna nel vaso di base.`); });
}
function openNick(g){
  const m = modal(`<form id="nickForm"><h2>Come ${gen(g.plant, "lo", "la")} chiami?</h2><p class="pnote">Che nome diamo al tuo futuro figlioccio?</p>
    <label for="nickIn" class="kind" style="display:block;margin-top:var(--s-4)">Soprannome</label><input id="nickIn" class="field" style="margin-top:var(--s-1)" maxlength="20" autocomplete="off" value="${esc(nameOf(g))}" placeholder="${PLANTS[g.plant].name}">
    <div style="display:flex;flex-direction:column;gap:var(--s-3)"><button class="btn" type="submit" disabled>Salva</button>${g.nick ? '<button class="btn outline" type="button" id="nickOff">Togli il soprannome</button>' : ""}</div></form>`);
  // Il campo parte con il nome che ha adesso (il soprannome, o il nome della pianta): Salva si accende solo quando lo cambi
  const input = m.querySelector("#nickIn"), save = m.querySelector("[type=submit]"), clean = v => v.trim().replace(/\s+/g, " ");
  input.oninput = () => { const v = clean(input.value); save.disabled = !v || v === nameOf(g); };
  input.focus(); input.setSelectionRange(input.value.length, input.value.length);   // cursore in fondo al nome
  const done = v => { if (!v || v === nameOf(g)) return;
    apply(v === PLANTS[g.plant].name ? "" : v); };   // rimetterle il nome della pianta = togliere il soprannome
  const apply = v => { g.nick = v || undefined; m.remove(); render();
    toast(v ? `Da oggi si chiama ${v}, quindi se muore è un lutto vero.` : `Torna a chiamarsi ${PLANTS[g.plant].name}, come un estraneo.`); };
  m.querySelector("#nickForm").onsubmit = e => { e.preventDefault(); done(clean(input.value)); };
  m.querySelector("#nickOff")?.addEventListener("click", () => apply(""));
}
document.addEventListener("click", e => {
  const t = e.target.closest("[data-sow]"); if (!t) return;
  const id = t.dataset.sow, cost = id === "basilico" && !S.tutorialPlanted ? 0 : PLANTS[id].cost;
  // dalla stanza: scelta la pianta, si torna nella stanza a scegliere il posto (si paga lì)
  if (pickFromRoom) {
    if (!fitsIn(id, pickArea) || !canPlant(id) || S.gocce < cost || !placeSpots(pickArea, id).length) return;
    pickFromRoom = false; document.querySelector(".modal")?.remove(); placePlant = id; placeMode = true; render(); return;
  }
  document.querySelector(".modal")?.remove(); sowAt(id, pickArea, pickSpot); pickSpot = null;
});
// Pianta id nella zona area, nel posto spot (null = il primo libero). Paga, mette il seme, festeggia.
function sowAt(id, area, spot){
  const free = id === "basilico" && !S.tutorialPlanted, cost = free ? 0 : PLANTS[id].cost;
  if (!fitsIn(id, area) || !canPlant(id)) return false;
  // nella metà di una balconiera: nasce già in balconiera; se accanto c'è già una pianta, non le serve un posto suo
  const R = ROOMS[area], sp = spot !== null && spot !== undefined ? R.spots[spot] : null, inBalc = area === "balcone" && sp?.box !== undefined;
  const pairs = inBalc && halvesOf(R, sp.box).some(j => S.garden.some(g => g.area === area && g.spot === j));
  if (freeSlots(area) <= 0 && !pairs) { toast("Non c’è posto: la serra è piena come un monolocale in sei."); render(); return false; }
  if (S.gocce < cost || (inBalc && !potFits("balconiera", id))) { render(); return false; }
  S.gocce -= cost; if (free) S.tutorialPlanted = true;
  if (isRare(id)) S.seeds[id]--;   // ogni seme raro si usa una volta
  // Ogni pianta nuova parte dal seme, anche quella "presa dal fioraio": la crescita la vedi tu, fase per fase
  sfx("plant");
  S.garden.push({ plant:id, area, wateredAt: now(), bornAt: now(), growAt: now(), mile: 0, dead:false, spot: sp ? spot : null, snail: !inBalc && Math.random() < .25, ...(inBalc ? { pot: "balconiera" } : {}) });
  render(); bump("#pGocce");
  toast(id === "basilico" ? "Seme di basilico piantato. Stavolta andrà diversamente, o almeno così diciamo ogni volta."
    : id === "tillandsia" ? "Tillandsia sistemata sulla corteccia. È piccolissima: niente terra, e niente fretta."
    : `${PLANTS[id].name}: seme piantato. ${gen(id, "Benvenuto", "Benvenuta")} nella tua famiglia disfunzionale.`);
  return true;
}
if (S.lesson) { welcomed = true; L = { ...S.lesson, step: STEPS[S.lesson.i] }; showItem(); } else render();
/* --- All'apertura il percorso parte dalla casella in corso, non dall'inizio della prima zona ---
   Il browser di suo prova a rimettere la pagina dove l'avevi lasciata (e lo fa male): lo spegniamo e decidiamo noi.
   Succede sotto lo splash, quindi lo scorrimento non si vede: quando lo splash sparisce sei già lì. */
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
// "step": centra quella casella invece di quella in corso (uscendo da una lezione si torna da dove eri partito)
function centerCurrent(smooth, step){
  if (tab !== "path") return;
  const nodes = document.querySelectorAll(".node"), el = (step !== undefined && document.querySelector(`.node[data-step="${step}"]`)) || document.querySelector(".node.current") || nodes[nodes.length - 1];
  if (!el) return;
  const bar = parseFloat(cssVar("--toph")) || 62;
  const nav = document.querySelector("nav.tabs")?.getBoundingClientRect().height || 0;
  const r = el.getBoundingClientRect(), mid = bar + (innerHeight - bar - nav) / 2;   // centro dello spazio tra barra in alto e menu in basso
  const top = Math.max(0, r.top + scrollY + r.height / 2 - mid);
  scrollTo({ top, behavior: smooth && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto" });
}
requestAnimationFrame(() => requestAnimationFrame(centerCurrent));
// Torna al percorso, sulla casella da cui eri partito
function toNode(i){ tab = "path"; render(); centerCurrent(false, i); }
/* --- Aggiornamenti: quando l'app torna in primo piano, controlla se online c'è una versione nuova ---
   L'app installata sulla Home a volte resta "congelata" in memoria e non ricarica la pagina:
   così se ne accorge da sola e propone di aggiornare (senza interrompere una lezione a metà). */
async function checkUpdate(){
  if (!/vercel\.app$/.test(location.hostname) || document.visibilityState !== "visible") return;
  try {
    const html = await (await fetch(location.pathname + "?v=" + Date.now(), { cache: "no-store" })).text();
    const online = (html.match(/const VERSION = "([^"]+)"/) || [])[1];
    if (!online || online === VERSION || document.querySelector(".update")) return;
    const bar = document.createElement("div");
    bar.className = "update"; bar.setAttribute("role", "status");
    bar.innerHTML = `<span>C’è una versione nuova di Vasanicola.</span><button class="btn small sun">Aggiorna</button>`;
    bar.querySelector("button").onclick = () => location.reload();
    document.body.appendChild(bar);
  } catch (e) {}
}
document.addEventListener("visibilitychange", checkUpdate);
setTimeout(checkUpdate, 3000);
/* --- Splash --- */
const SPLASH_LINES = ["Impara a non uccidere le piante, più o meno.", "Stavolta il basilico sopravvive, forse.", "Caricamento sensi di colpa in corso...", "Le piante ti stavano aspettando, con una certa ansia."];
// Schermata a tutto schermo che copre l'app mentre si prepara, poi sparisce da sola (o con un tocco). La usano l'avvio e le lezioni.
// manual: niente chiusura a tempo né col tocco, la chiude chi la apre (con la funzione che restituisce)
function splashOver(html, { cls = "", style = "", label, ms, manual }){
  const el = document.createElement("div");
  el.className = `splash ${cls}`; el.setAttribute("role", "status"); el.setAttribute("aria-label", label);
  if (style) el.setAttribute("style", style);
  el.innerHTML = html;
  document.body.appendChild(el);
  const quick = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let gone = false;
  const close = () => { if (gone) return; gone = true; el.classList.add("out"); setTimeout(() => el.remove(), quick ? 0 : cssMs("--t-slow")); };
  if (manual) return { el, close };
  el.addEventListener("click", close);
  setTimeout(close, quick ? ms / 2 : ms);
}
splashOver(`<div class="splash-in">${mascot(160)}<h1>Vasanicola</h1><p>${SPLASH_LINES[Math.floor(Math.random() * SPLASH_LINES.length)]}</p><div class="sdots" aria-hidden="true"><i></i><i></i><i></i></div></div>`,
  { label:"Vasanicola si sta caricando", ms:1600 });
