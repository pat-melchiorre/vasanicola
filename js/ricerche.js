/* --- Ricerche: catene di tappe a tema che danno semi di piante rare ---
   Le piante rare arrivano SOLO da qui, mai dal vivaio. Ogni ricerca appartiene a una famiglia di piante vicine:
   a fine ricerca esce un seme a caso della famiglia, con probabilità diverse per rarità (comune 60, rara 30, rarissima 10).
   La rarissima diventa più probabile (+4 punti) a ogni ricerca in cui non esce (pity), e quando esce si riparte da capo.
   I doppioni si tengono: sono semi di scorta (una rara morta non si ricompra) e alzano il livello di conoscenza della pianta,
   che sblocca più curiosità. Famiglia completa: badge e un seme misterioso, che si svela solo quando germoglia.
   Stato: S.ric[id] = { s: tappa, n: avanzamento, keys, runs }, S.seeds[pianta] = semi, S.rare[pianta] = livello (1-4),
   S.pity[famiglia], S.fams[famiglia] = quando l'hai completata.
   Si carica dopo content.js (aggiunge le piante a PLANTS) e prima di app.js: le funzioni girano solo quando servono. */

// like/tones: disegno provvisorio (il sasso del lithops ricolorato) finché non arrivano quelli veri
Object.assign(PLANTS, {
  fenestraria:{ name:"Fenestraria", g:"f", indoor:true, sci:"Fenestraria rhopalophylla, le dita di bambino", cost:0, fam:"sassi", rar:0, like:"lithops", tones:["#a9c48f", "#94b37c"],
    care:{ soak:10, thirsty:18, wilt:35, dead:60, rot:2, rule:"Poca e di rado: la terra si asciuga del tutto tra un’annaffiatura e l’altra",
      feelReady:"Asciutta in fondo: ora un po’ d’acqua le fa bene.",
      dryTip:"Le dita si raggrinziscono: ha aspettato troppo anche per lei.", wetTip:"Troppa acqua: le foglie si gonfiano, si spaccano e marciscono." }, facts:[
    "Foglie a forma di dito, con in cima una finestrella trasparente.",
    "In natura sta quasi tutta sotto la sabbia: dalla finestrella la luce entra e scende dentro la foglia.",
    "In inglese la chiamano baby toes, dita di bambino.",
    "Fa fiori a margherita, bianchi o gialli, più grandi delle foglie."] },
  pleiospilos:{ name:"Pleiospilos", g:"m", indoor:true, sci:"Pleiospilos nelii, il sasso spaccato", cost:0, fam:"sassi", rar:1, like:"lithops", tones:["#98a291", "#86907f"],
    care:{ soak:14, thirsty:25, wilt:45, dead:70, rot:2, rule:"Pochissima: mai mentre fa le foglie nuove, che si nutrono delle vecchie",
      feelReady:"Asciutto da tanto. Se le foglie vecchie non si stanno svuotando, un po’ d’acqua.",
      dryTip:"Il pleiospilos si svuota e si raggrinzisce: è rimasto a secco troppo a lungo.", wetTip:"Troppa acqua: si gonfia, si spacca e marcisce come il lithops." }, facts:[
    "Due foglie grosse e piene di puntini: sembra un sasso spaccato a metà.",
    "Come il lithops, la coppia di foglie nuova cresce svuotando quella vecchia.",
    "Il fiore, giallo o arancio, può essere più largo di tutta la pianta.",
    "Viene dal Karoo, in Sudafrica, tra sassi che gli somigliano parecchio."] },
  conophytum:{ name:"Conophytum", g:"m", indoor:true, sci:"Conophytum, il bottone vivente", cost:0, fam:"sassi", rar:2, like:"lithops", tones:["#8dbb72", "#79a85f"],
    care:{ soak:12, thirsty:22, wilt:40, dead:65, rot:2, rule:"D’estate riposa e non beve. In autunno e inverno cresce: un po’ d’acqua quando la terra è asciutta",
      feelReady:"Asciutto. Se non è estate e non è chiuso nella sua buccia secca, un po’ d’acqua.",
      dryTip:"Il conophytum si affloscia: anche un sasso ha bisogno di bere, ogni tanto.", wetTip:"Acqua d’estate, mentre dorme: le radici marciscono." }, facts:[
    "Piccoli bottoni di foglie che fanno cuscini fitti, come ciottoli in un torrente.",
    "D’estate dorme avvolto in una buccia secca: quella è la foglia vecchia, che lo protegge dal sole.",
    "Ne esistono più di cento specie, tra Sudafrica e Namibia.",
    "Alcuni fanno fiori che si aprono solo di notte, e profumano."] },
  lithopsrossa:{ name:"Lithops rosso", g:"m", indoor:true, sci:"Lithops optica ‘Rubra’, il sasso rosso", cost:0, fam:"sassi", mystery:true, like:"lithops", tones:["#c9776e", "#b5645c"],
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

const RICERCHE = {
  namib: { title:"Spedizione nel Namib", fam:"sassi",
    lock:"Studia per bene il Lithops, c’è il rischio di fare danni altrimenti.",
    open: () => kOf("lithops") >= RULES.knowledgeMax,
    steps: [
      { t:"Prima di partire: finisci 2 lezioni senza errori", ev:"perfect", n:2 },
      { t:"Nel deserto l’acqua non si spreca: annaffia 3 volte solo con la terra asciutta", ev:"waterOk", n:3 },
      { t:"Guarda prima di toccare: senti la terra a 3 piante diverse", ev:"feel", n:3, uniq:1 },
      { t:"Ultimo tratto: completa 3 missioni giornaliere", ev:"daily", n:3 },
    ] },
};
const ricOf = id => { S.ric = S.ric || {}; return S.ric[id] = S.ric[id] || { s: 0, n: 0, runs: 0 }; };

function ricEv(ev, key){
  Object.entries(RICERCHE).forEach(([rid, R]) => {
    if (!R.open()) return;
    const r = ricOf(rid), T = R.steps[r.s];
    if (!T || T.ev !== ev) return;
    if (T.uniq) { r.keys = r.keys || []; if (key === undefined || r.keys.includes(key)) return; r.keys.push(key); }
    r.n++;
    if (r.n < T.n) return;
    r.s++; r.n = 0; r.keys = [];
    if (r.s < R.steps.length) { setTimeout(() => toast(`${R.title}: tappa ${r.s} di ${R.steps.length} fatta.`), 1200); return; }
    r.s = 0; r.runs++;
    const got = ricReward(R.fam);
    save();
    setTimeout(() => showFind(R, got), 900);
  });
}

// Il seme a caso: prima la rarità (con la rarissima che sale a ogni giro a vuoto), poi la pianta di quella rarità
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
  modal(`<div style="text-align:center"><div class="kind" style="margin:0">${esc(R.title)}: ricerca finita</div>
    <div class="rfind">${plantSVG(id, 120)}</div>
    <h2 style="margin:var(--s-1) 0">${esc(P.name)}</h2><span class="tag rar r${P.rar}">${RAR[P.rar]}</span>
    <p style="color:var(--ink-2);margin:var(--s-3) 0 0">${line}</p>
    ${full ? `<div class="rfam"><b>Famiglia completa: ${esc(FAMS[R.fam].name)}</b><span>Hai trovato tutte le sue piante. In regalo un seme misterioso: cosa sia, lo scopri quando germoglia.</span></div>` : ""}
    </div><button class="btn" data-close="1" style="margin-top:var(--s-4)">Evviva</button>`);
}

// Nella finestra delle missioni, sotto i post-it: un riquadro tratteggiato (ancora da conquistare) o pieno (in corso)
const MI_MAP = `<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path d="M3 8l8-3 10 3 8-3v19l-8 3-10-3-8 3z" fill="#F3E3B5"/><path d="M11 5v19l10 3V8z" fill="#E6CF8E"/><path d="M3 24l8-3 10 3 8-3v3l-8 3-10-3-8 3z" fill="#CDB06A"/><path d="M6 19c3-1 4-5 8-5s5 3 9 1" stroke="#C0563B" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-dasharray="2.2 2.6"/><path d="M22.5 9.5l3 3m0-3l-3 3" stroke="#C0563B" stroke-width="2" stroke-linecap="round"/></svg>`;
function ricSection(){
  return Object.entries(RICERCHE).map(([rid, R]) => {
    const kind = s => `<span class="rkind">${MI_MAP}${s}</span>`;
    if (!R.open()) return `<div class="rcard lock">${kind("Ricerca")}<b>${esc(R.title)}</b><p>${esc(R.lock)}</p></div>`;
    const r = ricOf(rid), T = R.steps[r.s];
    return `<div class="rcard">${kind(`Ricerca · tappa ${r.s + 1} di ${R.steps.length}`)}<b>${esc(R.title)}</b>
      <p>${esc(T.t)}</p>${mbar(r.n, T.n)}</div>`;   // cosa si trova alla fine è una sorpresa: non lo diciamo
  }).join("");
}
