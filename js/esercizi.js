/* ===================== ESERCIZI NUOVI DEL PERCORSO =====================
   Quattro tipi di domanda in più, per non vivere solo di scelta multipla e vero/falso:
   - cloze  "Completa la frase": una frase con un buco e 3 parole tra cui scegliere (scritte a mano, qui sotto).
   - water  "Annaffio o aspetto?": la pianta, la terra e da quanti giorni non beve. Decidi tu.     (generato)
   - slider "Quanti giorni?": stimi ogni quanti giorni ha sete. Più ti avvicini, meglio è.       (generato)
   - odd    "Trova l'intrusa": quattro piante, una non c'entra.                                  (generato)
   I tre generati nascono dai dati di cura delle piante (content.js → care): non vanno scritti e non finiscono mai.
   Ogni lezione ne prende 1 o 2 al posto di domande normali (prima i vero/falso: più di uno per lezione stanca).
   Si carica prima di app.js: qui dentro le cose di app.js si usano solo quando parte una lezione. */

// --- Completa la frase: scritte a mano, per le prime due zone (le vedono tutti). o[a] è la risposta giusta. ---
const CLOZE = {
  s1: [
    { plant:"basilico", q:"Quando il basilico fiorisce, le foglie diventano più ___.", o:["dure e amare", "dolci", "grandi"], a:0, why:"Fiorire gli toglie energia: le foglie peggiorano. Togli i fiori appena spuntano." },
    { plant:"basilico", q:"Nel vaso del supermercato ci sono ___ piantine strette insieme.", o:["decine di", "due", "tre"], a:0, why:"Sono decine di piantine che si rubano spazio: dividile in gruppetti e rinvasale." }
  ],
  s2: [
    { q:"Una pianta lontana dalla luce diventa lunga e ___.", o:["sottile", "robusta", "fiorita"], a:0, why:"Si chiama filatura: la pianta si allunga per cercare la luce e diventa debole." },
    { plant:"pothos", q:"Il pothos sopporta poca luce, ma con più luce fa foglie più ___.", o:["grandi e variegate", "piccole e scure", "spinose"], a:0, why:"Con poca luce sopravvive, ma le foglie restano piccole e perdono le striature chiare." },
    { q:"In Italia, la finestra esposta a ___ è quella con più sole diretto.", o:["sud", "nord", "est"], a:0, why:"A sud il sole arriva per quasi tutto il giorno. A nord, quasi mai diretto." },
    { plant:"sansevieria", q:"La sansevieria tollera la penombra, ma cresce più in fretta con ___.", o:["più luce", "più acqua", "un vaso più piccolo"], a:0, why:"Sopravvive anche in un angolo, ma con più luce, senza sole cocente, cresce molto meglio." }
  ],
  s3: [
    { q:"Prima di annaffiare, infila un ___ nella terra per sentire se è asciutta.", o:["dito", "cucchiaio", "termometro"], a:0, why:"La prova del dito: se i primi centimetri sono asciutti, per molte piante è il momento." },
    { plant:"sansevieria", q:"La sansevieria si annaffia solo quando la terra è ___.", o:["del tutto asciutta", "appena umida", "sempre bagnata"], a:0, why:"Accumula acqua nelle foglie: con la terra umida marcisce in fretta." },
    { q:"L’acqua che resta nel ___ va buttata, o le radici marciscono.", o:["sottovaso", "vaso", "annaffiatoio"], a:0, why:"Le radici a mollo non respirano: dopo un quarto d’ora svuota il sottovaso." },
    { plant:"spatifillo", q:"Lo spatifillo, quando ha sete, ___ le foglie in modo vistoso.", o:["abbassa", "colora di rosso", "perde tutte"], a:0, why:"Si affloscia tutto, poi dopo l’acqua si rialza in poche ore. Meglio non arrivarci ogni volta." }
  ],
  s4: [
    { q:"Un vaso senza ___ sul fondo trattiene l’acqua e fa marcire le radici.", o:["fori", "colori", "manici"], a:0, why:"L’acqua in più deve poter uscire. Senza fori resta lì sotto, e le radici affogano." },
    { q:"Si rinvasa quando le ___ escono dai fori del vaso.", o:["radici", "foglie", "formiche"], a:0, why:"Radici dai fori o che girano intorno al vaso: la pianta ha finito lo spazio." },
    { q:"Il vaso nuovo deve essere solo un po’ più ___ del vecchio.", o:["grande", "piccolo", "stretto"], a:0, why:"Due centimetri in più, quattro al massimo. Un vaso enorme tiene troppa terra bagnata." },
    { plant:"menta", q:"La menta tende a ___ il vaso: meglio darle un vaso tutto suo.", o:["invadere", "abbandonare", "colorare"], a:0, why:"Le sue radici corrono e soffocano le vicine. Da sola, invece, è quasi indistruttibile." }
  ],
  m1: [
    { plant:"olivo", q:"L’olivo in vaso vuole stare ___.", o:["in pieno sole", "all’ombra", "in bagno"], a:0, why:"Pianta mediterranea: più sole prende, meglio sta." },
    { plant:"lavanda", q:"La lavanda dà il meglio con sole pieno e terra ___.", o:["povera e drenante", "ricca e bagnata", "sempre umida"], a:0, why:"Nella terra grassa e umida marcisce. Le piace magra, sassosa, asciutta." }
  ],
  m2: [
    { plant:"rosmarino", q:"Il rosmarino teme più ___ che la siccità.", o:["l’acqua in eccesso", "il sole", "il vento"], a:0, why:"Regge settimane all’asciutto, ma con le radici bagnate muore." },
    { plant:"ficodindia", q:"Il fico d’India accumula acqua nei suoi fusti piatti, chiamati ___.", o:["pale", "foglie", "bulbi"], a:0, why:"Le pale sono fusti: le vere foglie sono minuscole e cadono presto." }
  ],
  m3: [
    { plant:"rosmarino", q:"Per moltiplicare il rosmarino si fa una ___: un rametto che mette radici.", o:["talea", "semina", "potatura"], a:0, why:"Un rametto di 10 cm, tolte le foglie in basso, in terra leggera: in qualche settimana radica." },
    { plant:"lavanda", q:"La lavanda si pota dopo la fioritura, senza tagliare nel ___.", o:["legno vecchio", "verde", "fiore"], a:0, why:"Dal legno vecchio e spoglio spesso non ributta: si accorcia solo la parte verde." }
  ],
  m4: [
    { plant:"olivo", q:"L’olivo in vaso soffre il gelo più di quello in terra, perché il freddo raggiunge facilmente le ___.", o:["radici", "olive", "foglie"], a:0, why:"In terra le radici sono protette. In vaso no: d’inverno conviene avvolgerlo o avvicinarlo al muro." },
    { q:"D’inverno le piante mediterranee in vaso si annaffiano ___.", o:["molto meno", "di più", "ogni giorno"], a:0, why:"Al freddo crescono poco e bevono poco: la terra bagnata e fredda fa marcire le radici." }
  ]
};
// Le frasi entrano nel mazzo della prima lezione della loro casella
Object.entries(CLOZE).forEach(([id, items]) => { if (typeof BANK === "undefined") return; (BANK[id] = BANK[id] || []); (BANK[id][0] = BANK[id][0] || []).push(...items.map(x => ({ t:"cloze", ...x }))); });
// Adesso la banca è completa: le sue domande sono quelle in più, che vanno oltre le basi scritte in content.js. Dove non c'è un livello
// (zone 1-5) valgono come medie, così fanno salire di titolo (Custode, Guru) anche le piante delle prime zone
Object.values(BANK).flat(2).forEach(it => { if (!it.lv) it.lv = 2; });

// --- Domande generate dai dati di cura ---
const exPick = a => a[Math.floor(Math.random() * a.length)];
const exInt = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const ruleOf = id => (PLANTS[id].care.rule || "").replace(/\.$/, "");
// Piante che non hanno senso qui: niente terra (tillandsia, vanda) o sempre nell'acqua (carnivore da torbiera)
const exSoil = id => PLANTS[id] && id !== "tillandsia" && !PLANTS[id].noPot && !PLANTS[id].bog;
// Le piante di cui parla una casella (le prende dalle sue domande)
const stepPlants = st => [...new Set(nodesOf(st).flatMap(writtenOf).map(it => it.plant).filter(p => p && PLANTS[p]))];
// Le piante già incontrate fino a questa casella (per "trova l'intrusa" servono più piante)
const knownPlants = st => [...new Set(STEPS.slice(0, STEPS.indexOf(st) + 1).flatMap(stepPlants))];

function genWater(st){
  const pool = stepPlants(st).filter(exSoil); if (!pool.length) return null;
  const id = exPick(pool), c = PLANTS[id].care, n = PLANTS[id].name;
  // Tre situazioni: terra ancora umida (aspetta), terra asciutta ma non ha ancora sete (aspetta: la più insidiosa),
  // ha sete davvero (annaffia). La seconda esiste solo se tra "si asciuga" e "ha sete" passano almeno 2 giorni.
  const kinds = ["umida", "sete", "sete"]; if (c.thirsty - c.soak >= 2) kinds.push("trappola", "trappola");
  const k = exPick(kinds);
  const d = k === "umida" ? exInt(Math.max(0, c.soak - 2), c.soak - 1) : k === "trappola" ? exInt(c.soak, c.thirsty - 1) : exInt(c.thirsty, Math.min(c.wilt - 1, c.thirsty + 3));
  const wet = d < c.soak, a = d >= c.thirsty ? "annaffia" : "aspetta";
  const why = a === "annaffia" ? `Dopo ${d} giorni ha sete: è il momento. Regola: ${ruleOf(id).toLowerCase()}.`
    : wet ? `La terra è ancora umida: annaffiare adesso la farebbe marcire. Regola: ${ruleOf(id).toLowerCase()}.`
    : `In superficie è asciutta, ma ${n.toLowerCase()} non ha ancora sete. Regola: ${ruleOf(id).toLowerCase()}.`;
  return { t:"water", plant:id, d, wet, a, q:`${n}: l’ultima annaffiatura è di ${d === 0 ? "oggi" : d === 1 ? "ieri" : d + " giorni fa"}. Che fai?`, why, gen:true };
}

function genSlider(st){
  const pool = stepPlants(st).filter(exSoil); if (!pool.length) return null;
  const id = exPick(pool), c = PLANTS[id].care;
  const max = c.thirsty <= 4 ? 10 : c.thirsty <= 8 ? 20 : c.thirsty <= 16 ? 30 : 60;
  return { t:"slider", plant:id, a:c.thirsty, min:1, max, tol: Math.max(1, Math.round(c.thirsty * .3)),
    q:`${PLANTS[id].name}: dopo quanti giorni dall’ultima annaffiatura ha di nuovo sete?`, why:`Circa ${c.thirsty} giorni. ${ruleOf(id)}.`, gen:true };
}

// Per "chi vuole vivere fuori?" servono piante senza dubbi, da una parte e dall'altra. Non basta PLANTS[id].indoor: dice dove
// una pianta PUÒ stare in serra, e basilico o menta in casa ci stanno, ma fuori stanno meglio. Restano escluse anche
// grasse, carnivore, vanda e gardenia, che dipendono dal clima e dalla finestra.
const OUTDOOR = ["olivo", "rosmarino", "lavanda", "limone", "salvia", "geranio", "petunia", "ortensia", "bouganville", "kumquat", "viola", "olmo"];
const HOUSE = ["pothos", "sansevieria", "monstera", "calathea", "orchidea", "felce", "zamioculcas", "spatifillo", "ficus", "alocasia", "fittonia", "maranta", "begonia", "haworthia", "anthurium", "stella", "platicerio"];
function genOdd(st){
  const known = knownPlants(st).filter(p => p !== "tillandsia");
  const shuffleArr = a => a.map(x => [x, Math.random()]).sort((x, y) => x[1] - y[1]).map(x => x[0]);
  const variants = [];
  // why: perché l'intrusa è lei. rest: si aggiunge se hai indovinato. miss: se hai sbagliato, parla della pianta che hai toccato
  const la = id => { const x = artOf(id) + PLANTS[id].name[0].toLowerCase() + PLANTS[id].name.slice(1); return x[0].toUpperCase() + x.slice(1); };
  const miss = (o, odd, f) => Object.fromEntries(o.filter(p => p !== odd).map(p => [p, `${la(p)} invece ${f(PLANTS[p].care.thirsty)}, come le altre.`]));
  const giorni = n => n === 1 ? "ogni giorno" : `ogni ${n} giorni circa`;
  const inn = known.filter(p => HOUSE.includes(p)), out = known.filter(p => OUTDOOR.includes(p));
  if (inn.length >= 3 && out.length) variants.push(() => { const odd = exPick(out), o = [...shuffleArr(inn).slice(0, 3), odd];
    return { o, a:odd, q:"Tre stanno bene in casa. Quale vuole vivere fuori?", why:`${la(odd)} sta meglio all’aria aperta.`, rest:"Le altre sono piante da appartamento.", miss:miss(o, odd, () => "è da appartamento") }; });
  const often = known.filter(p => exSoil(p) && PLANTS[p].care.thirsty <= 3), rare = known.filter(p => exSoil(p) && PLANTS[p].care.thirsty >= 12);
  if (often.length >= 3 && rare.length) variants.push(() => { const odd = exPick(rare), o = [...shuffleArr(often).slice(0, 3), odd];
    return { o, a:odd, q:"Tre bevono spesso. Quale si annaffia di rado?", why:`${la(odd)} ha sete ${giorni(PLANTS[odd].care.thirsty)}.`, rest:"Le altre ogni 2-3 giorni.", miss:miss(o, odd, n => `beve spesso, ${giorni(n)}`) }; });
  if (rare.length >= 3 && often.length) variants.push(() => { const odd = exPick(often), o = [...shuffleArr(rare).slice(0, 3), odd];
    return { o, a:odd, q:"Tre reggono settimane senz’acqua. Quale beve spesso?", why:`${la(odd)} ha sete ${giorni(PLANTS[odd].care.thirsty)}.`, rest:"Le altre reggono anche due settimane.", miss:miss(o, odd, () => "regge anche due settimane") }; });
  if (!variants.length) return null;
  const v = exPick(variants)();
  return { t:"odd", ...v, key: v.q + v.a, o: shuffleArr(v.o), gen:true };   // stesso testo ma un'altra intrusa: è un'altra domanda
}

// --- Dove la metto? Quattro posti della casa; per ogni pianta quelli dove sta bene (anche più d'uno) ---
const SPOTS = {
  sole:  { t:"Al sole", s:"Davanzale a sud, balcone", ic:`<circle cx="16" cy="16" r="6" fill="#F2C230"/><path d="M16 3v4M16 25v4M3 16h4M25 16h4M7 7l3 3M22 22l3 3M25 7l-3 3M10 22l-3 3" stroke="#F2C230" stroke-width="2.6" stroke-linecap="round"/>` },
  luce:  { t:"Luce senza sole", s:"Vicino a una finestra a est", ic:`<rect x="5" y="4" width="22" height="24" rx="3" fill="#BFE3F5" stroke="#8A6A48" stroke-width="2.4"/><path d="M16 4v24M5 16h22" stroke="#8A6A48" stroke-width="2.4"/><circle cx="23" cy="9" r="3" fill="#fff"/>` },
  bagno: { t:"Bagno luminoso", s:"Caldo e umido, con finestra", ic:`<path d="M5 17h22v3a7 7 0 0 1-7 7h-8a7 7 0 0 1-7-7z" fill="#8FC9EA"/><path d="M8 17V8a3 3 0 0 1 6 0" fill="none" stroke="#7A8A96" stroke-width="2.4" stroke-linecap="round"/><path d="M19 6q2 3 0 6M23 5q2 3 0 6" stroke="#8FC9EA" stroke-width="2" fill="none" stroke-linecap="round"/>` },
  ombra: { t:"Angolo in penombra", s:"Lontano dalle finestre", ic:`<path d="M6 27V6l10 5v16z" fill="#9A8C7A"/><path d="M16 11l10-5v21H16z" fill="#7C705F"/><circle cx="24" cy="9" r="3.5" fill="#5C6A7A"/>` }
};
// Sul balcone i posti sono diversi: conta quanto sole prende quel lato (domande con area:"balcone")
const SPOTS_BALC = {
  pieno:   { t:"Pieno sole", s:"Lato sud, sole tutto il giorno", ic: SPOTS.sole.ic },
  mattino: { t:"Sole del mattino", s:"Lato est, ombra il pomeriggio", ic:`<path d="M5 22a11 11 0 0 1 22 0z" fill="#F2C230"/><path d="M16 5v4M6.5 9.5l2.6 2.6M25.5 9.5l-2.6 2.6" stroke="#F2C230" stroke-width="2.6" stroke-linecap="round"/><path d="M3 24h26" stroke="#8A6A48" stroke-width="2.6" stroke-linecap="round"/>` },
  ombra:   { t:"All’ombra", s:"Lato nord, il sole non arriva", ic:`<path d="M9 23a5 5 0 0 1-.6-10A7 7 0 0 1 22 11.5 5.8 5.8 0 0 1 23 23z" fill="#A9B4BE"/><path d="M9 23h14a5.8 5.8 0 0 0 4.4-2" fill="none" stroke="#8A96A1" stroke-width="2.2" stroke-linecap="round"/>` },
  dentro:  { t:"Dentro casa", s:"Vicino alla finestra", ic: SPOTS.luce.ic }
};
const spotsOf = it => it.area === "balcone" ? SPOTS_BALC : SPOTS;
// Le prime parole sono i posti di casa (SPOTS); "mattino" è del balcone: chi sta lì ha la domanda coi posti del balcone.
const spotOf = k => SPOTS[k] || SPOTS_BALC[k];
const placeArea = id => SPOTS[PLACE[id][0]] ? undefined : "balcone";
const PLACE = {
  basilico:["sole"], menta:["sole","luce"], rosmarino:["sole"], lavanda:["sole"], olivo:["sole"], limone:["sole"], salvia:["sole"], kumquat:["sole"],
  geranio:["sole"], petunia:["sole"], bouganville:["sole"], ficodindia:["sole"], echeveria:["sole"], dionea:["sole"], sarracenia:["sole"],
  pothos:["luce","ombra"], monstera:["luce"], ficus:["luce"], spatifillo:["luce","bagno"], alocasia:["luce"], begonia:["luce"], haworthia:["luce"],
  zamioculcas:["luce","ombra"], sansevieria:["luce","ombra"], gardenia:["mattino"], ortensia:["mattino"], orchidea:["luce","bagno"],
  calathea:["bagno","luce"], maranta:["bagno","luce"], fittonia:["bagno","luce"], felce:["bagno","luce"], nepenthes:["bagno","luce"], tillandsia:["bagno","luce"],
  ciclamino:["mattino"], viola:["sole"], pinguicula:["luce"], utricularia:["luce"], anthurium:["luce","bagno"], stella:["luce"], giada:["sole","luce"], rosario:["luce"],
  platicerio:["luce","bagno"], olmo:["mattino"]
};
function genPlace(st){
  // chi ha già una domanda scritta sul suo posto in casa resta fuori: sarebbe la stessa due volte
  const has = nodesOf(st).flatMap(writtenOf).filter(it => it.t === "place" && PLACE[it.plant] && it.area === placeArea(it.plant)).map(it => it.plant);
  const pool = stepPlants(st).filter(p => PLACE[p] && !has.includes(p)); if (!pool.length) return null;
  const id = exPick(pool), ok = PLACE[id], n = artOf(id) + PLANTS[id].name[0].toLowerCase() + PLANTS[id].name.slice(1);
  const where = ok.map(k => ({ sole:"al sole", luce:"vicino a una finestra, senza sole diretto", bagno:"in un bagno luminoso e umido", ombra:"anche in un angolo in penombra", mattino:"al sole del mattino, con l’ombra nel pomeriggio" })[k]).join(", oppure ");
  return { t:"place", plant:id, a:ok, area: placeArea(id), q:`${PLANTS[id].name}: dove ${gen(id, "lo", "la")} metti?`, why:`${n[0].toUpperCase() + n.slice(1)} sta bene ${where}.`, gen:true };
}

// Mescola una lezione: 1-2 domande generate, di tipi diversi, al posto dei vero/falso di troppo e poi delle scelte multiple.
// I generatori tirano a caso: di ogni tipo si prende la più fresca tra 8 prove (pick), e se l'hai già vista non toglie
// il posto a una domanda più fresca di lei. Così la stessa non torna a ogni lezione della casella
function mixLesson(st, items){
  const out = items.slice(), fresh1 = mk => pick(Array.from({ length: 8 }, () => mk(st)).filter(Boolean), 1);
  const gens = pick([genWater, genSlider, genOdd, genPlace].flatMap(fresh1), items.length >= 4 ? 2 : 1).map(it => ({ ...it, lv: 2 }));   // medie: qui si ragiona, non basta ricordare
  // posti da liberare: prima i vero/falso oltre il primo, poi altri vero/falso, poi scelte multiple
  const tf = out.map((it, k) => it.t === "tf" ? k : -1).filter(k => k >= 0), mc = out.map((it, k) => it.t === "mc" ? k : -1).filter(k => k >= 0);
  const slots = [...tf.slice(1), ...tf.slice(0, 1), ...mc.reverse()];
  gens.forEach((g, k) => { const s = slots[k]; if (s !== undefined && agoOf(g) >= agoOf(out[s])) out[s] = g; });
  return out.sort(() => Math.random() - .5);
}

// --- Disegno delle domande nuove (lo usa showItem in app.js) ---
// Ogni tipo dà: kind (l'etichetta sopra la domanda), q (la domanda) e body (scena e risposte)
const EX_SOIL = { umida:"#5b3d26", asciutta:"#a9845a" };
const EXTYPES = {
  cloze: { kind:"Completa la frase",
    q: it => qText(it).replace("___", `<span class="blank" aria-label="spazio vuoto"></span>`),
    body: it => `<div class="chips">${shuffle(it.o.map((x, k) => [x, k])).map(([x, k]) => `<button class="opt" data-k="${k}" aria-pressed="false">${esc(x)}</button>`).join("")}</div>` },
  water: { kind:"Annaffio o aspetto?",
    q: it => qText(it),
    body: it => `<div class="qfill wscene"><div class="wplant">${plantSVG(it.plant, 132)}</div><div class="wsoil" style="--soil:${EX_SOIL[it.wet ? "umida" : "asciutta"]}"><i></i><span>Terra in superficie</span><b>${it.wet ? "Umida" : "Asciutta"}</b></div></div>
      <div class="tf wbtns"><button class="opt" data-k="annaffia" aria-pressed="false">${ILL.drop}Annaffio</button><button class="opt" data-k="aspetta" aria-pressed="false">${ILL.clock}Aspetto</button></div>` },
  slider: { kind:"Quanti giorni?", check:true,
    q: it => qText(it),
    body: it => {
      // si parte da un punto lontano dalla risposta, sennò basterebbe premere "Controlla"
      let v = it.min + Math.round((it.max - it.min) * (Math.random() < .5 ? .2 : .8)); if (Math.abs(v - it.a) <= it.tol * 2) v = it.a > (it.min + it.max) / 2 ? it.min + 1 : it.max - 1;
      return `<div class="qfill sl"><div class="slnum"><b id="slv">${v}</b><span>giorni</span></div><div class="slwrap"><div class="slband" hidden></div><input type="range" id="slr" min="${it.min}" max="${it.max}" value="${v}" aria-label="Giorni"><div class="slticks"><span>${it.min}</span><span>${Math.round((it.min + it.max) / 2)}</span><span>${it.max}</span></div></div></div>`; } },
  place: { kind:"Dove la metto?", custom:true,
    q: it => qText(it),
    body: it => `<div class="qfill plwrap"><div class="plroom">${Object.entries(spotsOf(it)).map(([k, sp]) => `<button class="opt plspot" data-k="${k}" aria-pressed="false"><svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">${sp.ic}</svg><b>${sp.t}</b><small>${sp.s}</small></button>`).join("")}</div>
      <div class="pltoken" aria-hidden="true">${plantSVG(it.plant, 84)}<span>Trascinala, o tocca un posto</span></div></div>` },
  odd: { kind:"Trova l’intrusa",
    q: it => esc(it.q),
    body: it => `<div class="ids odd">${it.o.map(p => `<button class="opt" data-k="${p}" aria-pressed="false">${plantSVG(p, 80)}<span>${PLANTS[p].name}</span></button>`).join("")}</div>` }
};

// Slider: si muove liberamente, "Controlla" conferma. Dopo, compare la fascia giusta sulla barra.
function setupSlider(it, check){
  const r = document.getElementById("slr"), out = document.getElementById("slv");
  check.disabled = false;
  const paint = () => { out.textContent = r.value; r.style.setProperty("--p", ((r.value - it.min) / (it.max - it.min) * 100) + "%"); };
  r.oninput = paint; paint();
  check.onclick = () => {
    const v = +r.value, ok = Math.abs(v - it.a) <= it.tol; it._v = v;
    r.disabled = true; check.disabled = true;
    const band = app.querySelector(".slband"), pos = x => ((x - it.min) / (it.max - it.min) * 100);
    band.style.left = pos(Math.max(it.min, it.a - it.tol)) + "%"; band.style.right = (100 - pos(Math.min(it.max, it.a + it.tol))) + "%"; band.hidden = false;
    app.querySelector(".slnum").classList.add(ok ? "ok" : "ko");
    feedback(ok, `${ok ? "" : `Hai detto ${v}. `}${it.why}`, it.plant, it.lv || 1);
  };
}

// Dove la metto: si trascina la pianta su un posto, oppure si tocca il posto (più comodo e accessibile)
function setupPlace(it, check){
  check.closest(".lfoot").hidden = true;
  let done = false;
  const spots = [...app.querySelectorAll(".plspot")], tok = app.querySelector(".pltoken");
  const choose = k => { if (done) return; done = true;
    const ok = it.a.includes(k);
    spots.forEach(b => { b.disabled = true; if (it.a.includes(b.dataset.k)) b.classList.add("ok"); else if (b.dataset.k === k) b.classList.add("ko"); });
    const target = spots.find(b => b.dataset.k === k);
    if (target) { const r = target.getBoundingClientRect(), t = tok.getBoundingClientRect(); tok.classList.add("placed");
      tok.style.transform = `translate(${r.left + r.width / 2 - (t.left + t.width / 2)}px, ${r.top + r.height / 2 - (t.top + t.height / 2)}px) scale(.55)`; }
    feedback(ok, it.why, it.plant, it.lv || 1);
  };
  spots.forEach(b => b.onclick = () => choose(b.dataset.k));
  // trascinamento
  let d = null;
  const under = (x, y) => spots.find(b => { const r = b.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; });
  tok.addEventListener("pointerdown", e => { if (done) return; d = { x: e.clientX, y: e.clientY }; tok.setPointerCapture(e.pointerId); tok.classList.add("drag"); });
  tok.addEventListener("pointermove", e => { if (!d) return; tok.style.transform = `translate(${e.clientX - d.x}px, ${e.clientY - d.y}px) rotate(${Math.max(-12, Math.min(12, (e.clientX - d.x) / 8))}deg)`;
    const u = under(e.clientX, e.clientY); spots.forEach(b => b.classList.toggle("over", b === u)); });
  const up = e => { if (!d) return; d = null; tok.classList.remove("drag"); const u = under(e.clientX, e.clientY); spots.forEach(b => b.classList.remove("over"));
    if (u) choose(u.dataset.k); else tok.style.transform = ""; };
  tok.addEventListener("pointerup", up); tok.addEventListener("pointercancel", up);
}
