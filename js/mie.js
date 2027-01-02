/* ===================== LE MIE PIANTE =====================
   L'album delle piante vere: niente gocce, niente morte. La serra è il gioco, qui è l'agenda.
   L'elenco delle piante sta in data/piante.json (contenuto, non codice). Quello che inserisci sta in S.mine,
   quindi si salva e si sincronizza come il resto. */
const MIE_MAX = 30;
const MIE_V = (document.currentScript?.src.split("?v=")[1]) || "";
let mieDB = null, mieView = "main", wiz = null;

// Le scelte: [chiave, etichetta, quanto allunga o accorcia l'attesa]
const MIE = {
  stage: [["seme","Seme",.6],["germoglio","Germoglio",.7],["giovane","Giovane",.9],["adulta","Adulta",1]],
  mat:   [["terracotta","Terracotta",.85],["plastica","Plastica",1.1],["ceramica","Ceramica",1.1],["autoirrigante","Autoirrigante",1.6]],
  size:  [["s","Meno di 12 cm",.7],["m","12–20 cm",1],["l","Più di 20 cm",1.3]],
  hole:  [["si","Sì",1],["no","No",1.2]],
  soil:  [["universale","Universale",1],["grasse","Per grasse",.9],["aromatiche","Per aromatiche",1],["orchidee","Per orchidee",.8],["boh","Non lo so",1]],
  place: [["dentro","Dentro",1],["fuori","Fuori",.85]],
  light: [["sole","Sole diretto",.75],["tanta","Tanta luce",1],["poca","Poca luce",1.3]],
  last:  [["0","Oggi"],["1","Ieri"],["3","Qualche giorno fa"],["8","Una settimana o più"],["?","Non ricordo"]],
  kind:  [["14","Grassa"],["7","Tropicale"],["3","Aromatica"],["4","Da fiore"],["6","Non lo so"]],
};
// Età di partenza stimata per stadio, in giorni: da lì in poi si contano quelli passati nel Ricordatorio
const MIE_AGE = { seme: 0, germoglio: 15, giovane: 90, adulta: 365 };
const mieAdded = m => m.added ?? localDay(parseInt(m.id.slice(1), 36));   // le prime inserite hanno la data solo dentro l'id
const mieAge = m => mieToday() - (m.born ?? mieAdded(m) - MIE_AGE[m.stage]);
const mieLife = m => { const n = mieAge(m); return n < 1 ? "Appena nata" : n === 1 ? "Circa 1 giorno di vita" : `Circa ${n} giorni di vita`; };
// Quando l'età stimata arriva allo stadio dopo, si chiede: lo stadio lo cambi solo tu
function mieGrown(m){
  const next = MIE.stage[MIE.stage.findIndex(o => o[0] === m.stage) + 1];
  return next && mieAge(m) >= MIE_AGE[next[0]] ? `<p class="pnote">Ormai potrebbe essere nello stadio «${next[1]}». Se è così, aggiornalo da Modifica.</p>` : "";
}
const mieF = (k, v) => (MIE[k].find(o => o[0] === v) || [])[2] ?? 1;
const mieLabel = (k, v) => (MIE[k].find(o => o[0] === v) || [])[1] || "";

// Ogni quanti giorni controllare la terra: la base della pianta, corretta da vaso, posto, stagione
// e da quello che hai risposto le volte prima (f)
function mieDays(m){
  const month = new Date(now()).getMonth(), season = month >= 5 && month <= 7 ? .75 : month === 11 || month <= 1 ? 1.3 : 1;
  const d = m.base * ["stage","mat","size","hole","soil","place","light"].reduce((a, k) => a * mieF(k, m[k]), 1) * season * (m.f || 1);
  return Math.max(1, Math.min(60, Math.round(d)));
}
const mieToday = () => localDay(now());
const mieList = (arch = false) => (S.mine || []).filter(m => !!m.archived === arch);
const mieDue = m => !m.archived && m.next <= mieToday();
const mieName = m => m.nick || m.name;

// Il disegno: quello dell'app se la pianta ce l'ha, altrimenti vaso, terra e una piantina qualunque
const MIE_STAGE = { seme:"seme", germoglio:"germoglio", giovane:"piantina", adulta:"adulta" };
const mieModel = m => m.mat === "terracotta" || m.mat === "autoirrigante" ? m.mat : null;
function mieArt(m, size){
  if (m.draw && PLANTS[m.draw]) return plantSVG(m.draw, size, "sana", MIE_STAGE[m.stage] || "adulta", mieModel(m));
  const pd = potDrawing("generica", mieModel(m), "#e0773a", false), leaf = (x, y, r, c) => `<ellipse cx="${x}" cy="${y}" rx="13" ry="7" transform="rotate(${r} ${x} ${y})" fill="${c}"/>`;
  const plant = m.stage === "seme" ? `<ellipse cx="60" cy="83" rx="5" ry="3.6" fill="#8a5a2b"/>`
    : `<path d="M60 86V40" stroke="#2e8b48" stroke-width="4" stroke-linecap="round"/>${leaf(48,68,25,"#43b05c")}${leaf(72,60,-25,"#5cc875")}${leaf(49,50,30,"#5cc875")}${leaf(70,42,-35,"#43b05c")}<ellipse cx="60" cy="34" rx="6.5" ry="11" fill="#5cc875"/>`;
  return `<svg width="${size}" height="${size * 1.1}" viewBox="${PLANT_VB}" aria-hidden="true">${pd.back}${pd.front}${plant}${pd.over || ""}</svg>`;
}

/* --- L'album --- */
function mieWhen(m){
  if (mieDue(m)) return `<span class="tag ready">Controlla</span>`;
  const d = m.next - mieToday();
  return `<span class="tag study">${d === 1 ? "Domani" : `Tra ${d} giorni`}</span>`;
}
const mieRow = m => `<button class="krow mrow" data-mie="open" data-id="${m.id}">${mieArt(m, 56)}<span class="t"><b>${esc(mieName(m))}</b><span class="knote">${esc(m.nick ? m.name + ", " : "")}${m.nick ? (m.place === "fuori" ? "fuori" : "in casa") : (m.place === "fuori" ? "Fuori" : "In casa")}</span><span class="knote">${mieLife(m)}</span></span>${mieWhen(m)}</button>`;
function renderMie(){
  const all = mieList(), arch = mieList(true);
  const group = (title, list) => list.length ? `<div class="kind mgroup">${title}</div><div class="mcol">${list.map(mieRow).join("")}</div>` : "";
  if (mieView === "arch" && arch.length) return `<section class="sec"><div class="sechead"><h1>Archiviate</h1></div><div class="mcol mgroup">${arch.map(m => `<div class="krow">${mieArt(m, 56)}<div class="t"><b>${esc(mieName(m))}</b><span class="knote">${esc(m.name)}</span><div class="macts"><button class="btn small outline" data-mie="restore" data-id="${m.id}">Ripristina</button><button class="btn small ghost" data-mie="delete" data-id="${m.id}">Elimina</button></div></div></div>`).join("")}</div><button class="btn outline mfootbtn" data-mie="main">Torna indietro</button></section>`;
  mieView = "main";
  const due = all.filter(mieDue), ok = all.filter(m => !mieDue(m)).sort((a, b) => a.next - b.next);
  const addBtn = `<button class="btn mfootbtn" data-mie="add">${ICON.plus}Aggiungi una pianta</button>`, archBtn = arch.length ? `<button class="btn ghost" data-mie="arch">Archiviate (${arch.length})</button>` : "";
  return `<section class="sec${all.length ? "" : " mempty"}"><div class="sechead"><h1>Ricordatorio</h1>${all.length ? `<span class="pill leafp" aria-label="${all.length} piante">${all.length}${ILL.sprout}</span>` : ""}</div>
    ${all.length ? group("Da controllare oggi", due) + group("A posto", ok)
      : `<div class="mdrop">${ILL.vuoto}<p>Ancora nessuna pianta. O non ne hai, o le stai nascondendo.</p>${addBtn}</div>`}
    ${all.length ? addBtn : ""}
    ${archBtn}</section>`;
}

/* --- Inserimento: quattro passi a tutta pagina --- */
const MIE_STEPS = ["Che pianta è?", "Parlami di lei", "Il suo vaso", "Dove sta"];
const mieChips = (label, k) => `<div><div class="kind" id="k-${k}">${label}</div><div class="mchips" role="group" aria-labelledby="k-${k}">${MIE[k].map(([v, t]) => `<button class="btn small${wiz.d[k] === v ? "" : " outline"}" data-mie="chip" data-k="${k}" data-v="${v}" aria-pressed="${wiz.d[k] === v}">${t}</button>`).join("")}</div></div>`;
function mieStart(m){
  wiz = m ? { id: m.id, step: 2, d: { ...m, last: null } } : { step: 1, q: "", d: { stage:"adulta", mat:"plastica", size:"m", hole:"si", soil:"universale", place:"dentro", light:"tanta", last:"?" } };
  if (!mieDB) fetch("data/piante.json?v=" + MIE_V).then(r => r.json()).then(j => { mieDB = j.piante; if (wiz?.step === 1) mieResults(); })
    .catch(() => toast("L’elenco delle piante non si carica: controlla la connessione e riprova."));
  mieWizard();
}
function mieMatches(){
  const q = plainName(wiz.q || "");
  // A ricerca vuota prima le più comuni. Cercando: nome esatto, nome che comincia così, altro nome che comincia così, il resto
  const rank = p => !q ? p.comune || 99 : plainName(p.nome) === q ? 0 : plainName(p.nome).startsWith(q) ? 1 : p.alias.some(x => plainName(x).startsWith(q)) ? 2 : 3;
  return (mieDB || []).filter(p => !q || [p.nome, p.sci, ...p.alias].some(x => plainName(x).includes(q))).sort((a, b) => rank(a) - rank(b));
}
function mieResults(){
  const box = document.getElementById("mres"); if (!box) return;
  if (!mieDB) { box.innerHTML = `<p class="sub">Sfoglio il catalogo…</p>`; return; }
  const all = mieMatches(), rest = all.length - MIE_MAX;   // con 200 piante non si disegnano tutte: per le altre c'è la ricerca
  box.innerHTML = all.slice(0, MIE_MAX).map(p => `<button class="krow mrow" data-mie="pick" data-p="${p.id}">${mieArt({ draw: p.disegno, stage: "adulta" }, 46)}<span class="t"><b>${esc(p.nome)}</b><span class="knote">${esc(p.sci)}</span></span></button>`).join("")
    + (rest > 0 ? `<p class="sub">${rest === 1 ? "Ce n’è un’altra" : `Ce ne sono altre ${rest}`}: scrivi il nome.</p>` : "")
    || `<p class="sub">Non la trovo. Usa il bottone qui sotto.</p>`;
}
function mieWizard(){
  const { step, d } = wiz, next = `<button class="btn" data-mie="next">Avanti</button>`;
  let title = MIE_STEPS[step - 1], body = "", foot = next;
  if (step === 1 && !wiz.other) {
    body = `<input class="field" id="mq" type="search" placeholder="Nome della pianta" aria-label="Cerca la pianta" autocomplete="off" value="${esc(wiz.q)}"><div class="mcol" id="mres"></div>`;
    foot = `<button class="btn outline" data-mie="other">La mia non c’è</button>`;
  } else if (step === 1) {
    body = `<div><label class="kind" for="mo">Come si chiama?</label><input class="field" id="mo" maxlength="30" autocomplete="off" value="${esc(d.name || "")}"></div>${mieChips("Che tipo è?", "kind")}`;
  } else if (step === 2) {
    body = `<div class="mart">${mieArt(d, 130)}<p class="knote">${esc(d.name)}</p></div><div><label class="kind" for="mnick">Soprannome (facoltativo)</label><input class="field" id="mnick" maxlength="20" autocomplete="off" value="${esc(d.nick || "")}"></div>${mieChips("Stadio", "stage")}`;
  } else if (step === 3) {
    body = mieChips("Materiale", "mat") + mieChips("Diametro", "size") + mieChips("Foro sotto", "hole") + mieChips("Terriccio", "soil");
  } else {
    body = mieChips("Posizione", "place") + mieChips("Luce", "light") + (wiz.id ? "" : mieChips("Ultima annaffiatura", "last"));
    foot = `<button class="btn" data-mie="save">${wiz.id ? "Salva" : "Aggiungi pianta"}</button>`;
  }
  const back = step > 1 || wiz.other ? `<button class="btn ghost mback" data-mie="back">Indietro</button>` : "";
  app.innerHTML = `<section class="lesson mwiz"><div class="lhead"><h1>${title}</h1><button data-mie="close" aria-label="Chiudi">${ICON.x}</button></div>
    <div class="mstep" role="progressbar" aria-label="Passo ${step} di 4" aria-valuemin="1" aria-valuemax="4" aria-valuenow="${step}">${MIE_STEPS.map((_, k) => `<span class="prog"><i style="width:${k < step ? 100 : 0}%"></i></span>`).join("")}</div>
    <div class="mbodyw">${body}</div><div class="lfoot mfoot-w">${foot}${back}</div></section>`;
  if (step === 1 && !wiz.other) { mieResults(); document.getElementById("mq").oninput = e => { wiz.q = e.target.value; mieResults(); }; }
}
// Quello che è scritto nei campi finisce nella bozza prima di ridisegnare
function mieRead(){
  const v = id => document.getElementById(id)?.value.trim().replace(/\s+/g, " ");
  if (document.getElementById("mnick")) wiz.d.nick = v("mnick") || undefined;
  if (document.getElementById("mo")) wiz.d.name = v("mo");
}
function mieClose(){ wiz = null; tab = "mie"; render(); window.scrollTo(0, 0); }
function mieSave(){
  const { last, kind, ...d } = wiz.d, today = mieToday();
  if (wiz.id) {
    const m = S.mine.find(x => x.id === wiz.id), before = mieDays(m), age = mieAge(m), was = m.stage; Object.assign(m, d);
    // cambiato lo stadio: se è cresciuta l'età non scende sotto quella del nuovo; se ti eri sbagliato, si riparte da quello giusto
    m.born = was === m.stage ? today - age : MIE_AGE[m.stage] > MIE_AGE[was] ? today - Math.max(age, MIE_AGE[m.stage]) : mieAdded(m) - MIE_AGE[m.stage];
    if (mieDays(m) !== before) m.next = Math.max(today, (m.water ?? today) + mieDays(m));   // cambiare solo il soprannome non sposta il controllo
  } else {
    const water = last === "?" ? null : today - +last, m = { ...d, id: "m" + Date.now().toString(36), f: 1, water, added: today, born: today - MIE_AGE[d.stage] };
    m.next = water === null ? today : Math.max(today, water + mieDays(m));
    (S.mine = S.mine || []).push(m);
  }
  save(); mieClose();
}

/* --- Controllo della terra e acqua: pannelli dal basso --- */
function mieOpen(m){
  modal(`<div class="mart">${mieArt(m, 110)}<h2>${esc(mieName(m))}</h2><p class="pnote">${esc(m.name)}, ${m.place === "fuori" ? "fuori" : "in casa"}. ${mieLabel("mat", m.mat)}, ${mieLabel("size", m.size).toLowerCase()}.<br>${mieLife(m)}.</p>${mieGrown(m)}<p><b>Infila un dito nella terra. Com’è?</b></p></div>
    <button class="btn water" data-mie="dry" data-id="${m.id}">Asciutta, annaffio</button><button class="btn outline" data-mie="damp" data-id="${m.id}">Ancora umida</button>
    <div class="macts"><button class="btn small ghost" data-mie="edit" data-id="${m.id}">Modifica</button><button class="btn small ghost" data-mie="archive" data-id="${m.id}">Archivia</button></div>`);
}
const mieAsk = m => modal(`<h2>Quanta acqua?</h2><p class="pnote">Sii sincero, ${esc(mieName(m))} non può smentirti.</p>${[["poca","Poca"],["giusta","Giusta: esce un filo dal foro"],["troppa","Troppa: l’acqua ristagna"]].map(([v, t]) => `<button class="btn outline" data-mie="water" data-v="${v}" data-id="${m.id}">${t}</button>`).join("")}`);
const mieIn = n => n === 1 ? "domani" : `tra ${n} giorni`;
function mieWater(m, amount){
  const today = mieToday(), d = mieDays(m), wait = amount === "poca" ? Math.ceil(d / 2) : amount === "troppa" ? Math.ceil(d * 1.5) : d;
  m.water = today; m.next = today + wait; save(); render();
  toast(amount === "troppa" ? `Svuota il sottovaso. Ricontrolliamo ${mieIn(wait)}, senza fretta.` : `Segnato. Ricontrolliamo ${mieIn(wait)}.`);
}
// Risposte sulla terra: insegnano quanto aspetta davvero il tuo vaso
function mieSoil(m, dry){
  const today = mieToday();
  if (dry) { if (m.water != null && today - m.water < mieDays(m)) m.f = Math.max(.4, (m.f || 1) * .85); save(); return mieAsk(m); }
  if (mieDue(m)) m.f = Math.min(2.5, (m.f || 1) * 1.2);
  const wait = Math.max(1, Math.round(mieDays(m) / 3)); m.next = Math.max(m.next, today + wait); save(); render();
  toast(`Lasciala stare. Ricontrolliamo ${mieIn(m.next - today)}.`);
}

document.addEventListener("click", e => {
  const t = e.target.closest("[data-mie]"); if (!t) return;
  const a = t.dataset.mie, m = (S.mine || []).find(x => x.id === t.dataset.id), shut = () => document.querySelector(".modal")?.remove();
  if (a === "add") return mieStart();
  if (a === "main" || a === "arch") { mieView = a; render(); return window.scrollTo(0, 0); }
  if (a === "open") return mieOpen(m);
  if (a === "dry" || a === "damp") { shut(); return mieSoil(m, a === "dry"); }
  if (a === "water") { shut(); return mieWater(m, t.dataset.v); }
  if (a === "edit") { shut(); return mieStart(m); }
  if (a === "archive") { shut(); m.archived = true; save(); render(); return toast(`${mieName(m)} è in archivio.`); }
  if (a === "restore") { delete m.archived; m.next = mieToday(); if (!mieList(true).length) mieView = "main"; save(); return render(); }
  if (a === "delete") return ask("Eliminare per sempre?", `${esc(mieName(m))} sparisce anche dall’archivio, e non si torna indietro.`, "Elimina", () => { S.mine = S.mine.filter(x => x !== m); save(); render(); }, "Annulla");
  if (!wiz) return;
  mieRead();
  if (a === "close") return wiz.d.name ? ask("Lasci perdere?", "Quello che hai scritto non viene salvato.", "Esci", mieClose, "Resto") : mieClose();
  if (a === "other") { wiz.other = true; wiz.d.name = wiz.q.trim(); wiz.d.kind = wiz.d.kind || "6"; return mieWizard(); }
  if (a === "pick") { const p = mieDB.find(x => x.id === t.dataset.p); Object.assign(wiz.d, { pid: p.id, name: p.nome, base: p.giorni, draw: p.disegno }); wiz.step = 2; return mieWizard(); }
  if (a === "chip") { wiz.d[t.dataset.k] = t.dataset.v; const y = window.scrollY; mieWizard(); window.scrollTo(0, y); return document.querySelector(`[data-k="${t.dataset.k}"][data-v="${t.dataset.v}"]`)?.focus({ preventScroll: true }); }
  if (a === "back") { if (wiz.step === 1) wiz.other = false; else wiz.step--; return mieWizard(); }
  if (a === "next") {
    if (wiz.step === 1) { if (!wiz.d.name) return toast("Dammi almeno un nome, anche inventato."); Object.assign(wiz.d, { pid: null, draw: null, base: +wiz.d.kind }); }
    wiz.step++; mieWizard(); return window.scrollTo(0, 0);
  }
  if (a === "save") mieSave();
});
