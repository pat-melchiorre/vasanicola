/* ===================== ALLENATI: RIPASSO DEGLI ERRORI e MITO O VERITÀ =====================
   Un bottone sotto "Sfida", in alto a sinistra sotto il banner della zona in cui sei. Riguarda SOLO quella zona:
   i suoi errori e le sue domande (la Sfida invece è di tutto il percorso). Due modi di allenarsi:

   1. Ripasso degli errori. Ogni domanda sbagliata (nel percorso o in Mito o verità) finisce in una lista.
      Torna da ripassare il giorno dopo. Se la indovini, torna dopo 3 giorni; se la indovini di nuovo, esce dalla lista.
      Se la sbagli, riparte da capo (domani). È il "ripasso a intervalli": si ricorda meglio ciò che si recupera
      proprio quando lo si sta per dimenticare.
   2. Mito o verità. 60 secondi di carte vero/falso prese dalle caselle già aperte: le fai scorrere a destra (vero)
      o a sinistra (falso), oppure usi i bottoni. Niente spiegazioni (quelle sono nel ripasso): solo ritmo e record.
   Si carica prima di app.js: le cose di app.js qui si usano solo dopo un tocco. */

const DAYMS = 864e5;
const wrongs = () => (S.wrong = S.wrong || []);
// La zona di una domanda: quella della casella in cui si trova (cercata una volta sola, poi ricordata)
const ZONE_OF = {};
function zoneOfItem(it){
  const k = qKey(it); if (ZONE_OF[k]) return ZONE_OF[k];
  for (const st of STEPS) { const all = [...st.items, ...((typeof BANK !== "undefined" && BANK[st.id]) || []).flat()];
    if (all.some(x => qKey(x) === k)) return (ZONE_OF[k] = st.zone); }
  return null;
}
const wZone = w => w.z || (w.z = zoneOfItem(w.item)) || (L && L.step && L.step.zone) || null;
const dueWrongs = zone => wrongs().filter(w => w.due <= now() && (!zone || wZone(w) === zone));

// Chiamata da feedback() a ogni risposta. rev = siamo nel ripasso degli errori.
function noteAnswer(ok, it, rev){
  if (!it || it.isNew || it.t === "card") return;
  const k = qKey(it), list = wrongs(), w = list.find(x => x.k === k);
  if (rev && w) {
    if (ok) { w.box++; if (w.box >= 2) list.splice(list.indexOf(w), 1); else w.due = now() + 3 * DAYMS; }
    else { w.box = 0; w.due = now() + DAYMS; }
  } else if (!ok) {
    if (w) { w.box = 0; w.due = now() + DAYMS; }
    else { const { _v, ...item } = it; list.push({ k, item, box: 0, due: now() + DAYMS, z: (L && L.step && L.step.zone !== "rev" && L.step.zone) || (LM && LM.zone) || zoneOfItem(it) }); if (list.length > 60) list.shift(); }
  }
  save();
}

const AL_IC = `<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><path d="M5 22a11 11 0 0 1 22 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M16 22l6-7" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="22" r="2.6" fill="#fff"/></svg>`;
const allenaBox = zone => { const n = typeof S === "object" && S.wrong ? dueWrongs(zone).length : 0;
  return `<button class="sfbox albox" data-allena="${zone}" aria-label="Allenati su questa zona${n ? `: ${n} errori da ripassare` : ""}">${n ? `<span class="albadge">${n}</span>` : ""}<span class="sfico">${AL_IC}</span><span>Allenati</span></button>`; };

const curZone = () => { const cur = STEPS.findIndex(s => !S.done.includes(s.id)); return (STEPS[cur === -1 ? STEPS.length - 1 : cur] || STEPS[0]).zone; };

function openAllena(zone){
  const z = ZONES.find(x => x.id === zone) || ZONES[0];
  const due = dueWrongs(zone).length, later = wrongs().filter(w => wZone(w) === zone).length - due, rec = (S.lampoBestZ || {})[zone] || 0;
  const m = modal(`<h2>Allenati</h2><p class="alsub">${esc(z.title)}</p>
    <button class="alcard" id="alRev" ${due ? "" : "disabled"}><span class="alic rev">${ICON.x.replace("<svg", '<svg width="26" height="26"')}</span><span><b>Ripassa gli errori</b>
      <small>${due ? `${due} ${due === 1 ? "domanda sbagliata ti aspetta" : "domande sbagliate ti aspettano"}.` : later ? `Niente per oggi. ${later} ${later === 1 ? "torna" : "tornano"} nei prossimi giorni.` : "Nessun errore da ripassare."}</small></span></button>
    <button class="alcard" id="alLampo"><span class="alic lampo">${AL_LAMPO}</span><span><b>Mito o verità</b><small>60 secondi di vero o falso a raffica.${rec ? ` Record: ${rec}.` : ""}</small></span></button>
    <button class="btn ghost" data-close="1">Chiudi</button>`);
  m.querySelector("#alRev").onclick = () => { m.remove(); startReview(zone); };
  m.querySelector("#alLampo").onclick = () => { m.remove(); startLampo(zone); };
}
const AL_LAMPO = `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="#fff"/></svg>`;

function startReview(zone){
  const items = dueWrongs(zone).sort((a, b) => a.due - b.due).slice(0, 8).map(w => w.item);
  if (!items.length) return;
  L = { i:-1, li:0, step:{ id:"rev", title:"Ripasso", zone: zone || curZone(), items:[] }, items, idx:0, mistakes:0, gained:{}, before:{}, seen:[], replay:true, title:"I tuoi errori", rev:true };
  showItem();
}

/* --- Mito o verità --- */
const LAMPO_S = 60;
let LM = null;
// Solo le caselle già aperte di questa zona
function lampoPool(zone){
  const cur = STEPS.findIndex(s => !S.done.includes(s.id)), open = STEPS.slice(0, cur === -1 ? STEPS.length : cur + 1).filter(s => !zone || s.zone === zone);
  return open.flatMap(st => authored(st).flatMap((l, k) => [...l.items, ...bankOf(st, k)])).filter(it => it.t === "tf");
}
function startLampo(zone){
  const pool = shuffle(lampoPool(zone));
  if (pool.length < 5) { toast("In questa zona servono più caselle aperte per giocare. Studia ancora un po’."); return; }
  LM = { pool, zone, i: 0, score: 0, wrong: 0, t0: performance.now(), busy: false, over: false };
  const z = ZONES.find(x => x.id === (zone || curZone())) || ZONES[0];
  app.innerHTML = `<section class="lesson lampo" style="--z:${z.color};--zs:${z.shade}"><div class="sfhud"><button id="quit" aria-label="Esci">${ICON.x}</button><div class="sftime" aria-hidden="true"><i></i><b></b></div><div class="sfsc"><b id="lmSc">0</b><small>giuste</small></div></div>
    <div class="lmdeck"></div>
    <div class="lmbtns"><button class="opt lmno" data-v="false">${ICON.x.replace("<svg", '<svg width="22" height="22"')}Falso</button><button class="opt lmyes" data-v="true">${ICON.check.replace("<svg", '<svg width="22" height="22"')}Vero</button></div>
    <p class="lmhint">Scorri a destra se è vero, a sinistra se è falso</p></section>`;
  document.getElementById("quit").onclick = () => { LM.over = true; LM = null; render(); };
  app.querySelectorAll(".lmbtns .opt").forEach(b => b.onclick = () => lampoAnswer(b.dataset.v === "true"));
  lampoCard(); lampoLoop();
}
function lampoLoop(){
  if (!LM || LM.over) return;
  const left = Math.max(0, LAMPO_S - (performance.now() - LM.t0) / 1000), bar = app.querySelector(".sftime i"), txt = app.querySelector(".sftime b");
  if (bar) { bar.style.width = (left / LAMPO_S * 100) + "%"; bar.parentElement.classList.toggle("low", left < 10); }
  if (txt) txt.textContent = Math.ceil(left);
  if (left <= 0) return lampoEnd();
  requestAnimationFrame(lampoLoop);
}
function lampoCard(){
  const it = LM.pool[LM.i % LM.pool.length], deck = app.querySelector(".lmdeck");
  deck.innerHTML = `<div class="lmcard" tabindex="-1"><span class="lmstamp yes">Vero</span><span class="lmstamp no">Falso</span><p>${esc(it.q)}</p></div>`;
  const card = deck.firstElementChild;
  // Trascina la carta: oltre 90 px a destra = vero, a sinistra = falso. Mentre la sposti compare il timbro.
  let d = null;
  card.addEventListener("pointerdown", e => { if (LM.busy) return; d = { x: e.clientX }; card.setPointerCapture(e.pointerId); card.classList.add("drag"); });
  card.addEventListener("pointermove", e => { if (!d) return; const dx = e.clientX - d.x; card.style.transform = `translateX(${dx}px) rotate(${dx / 14}deg)`; card.style.setProperty("--yes", Math.max(0, Math.min(1, dx / 90))); card.style.setProperty("--no", Math.max(0, Math.min(1, -dx / 90))); });
  const up = e => { if (!d) return; const dx = e.clientX - d.x; d = null; card.classList.remove("drag");
    if (Math.abs(dx) > 90) lampoAnswer(dx > 0); else { card.style.transform = ""; card.style.setProperty("--yes", 0); card.style.setProperty("--no", 0); } };
  card.addEventListener("pointerup", up); card.addEventListener("pointercancel", up);
}
function lampoAnswer(v){
  if (!LM || LM.busy || LM.over) return; LM.busy = true;
  const it = LM.pool[LM.i % LM.pool.length], ok = v === it.a, card = app.querySelector(".lmcard");
  if (ok) LM.score++; else LM.wrong++;
  noteAnswer(ok, it, false);
  document.getElementById("lmSc").textContent = LM.score;
  card.classList.add(ok ? "ok" : "ko");
  card.style.transform = `translateX(${v ? 420 : -420}px) rotate(${v ? 24 : -24}deg)`;
  if (!ok) card.insertAdjacentHTML("beforeend", `<span class="lmwas">Era ${it.a ? "vero" : "falso"}</span>`);
  navigator.vibrate?.(ok ? 8 : [20, 40, 20]);
  setTimeout(() => { if (!LM || LM.over) return; LM.busy = false; LM.i++; lampoCard(); }, ok ? 260 : 750);
}
function lampoEnd(){
  LM.over = true;
  const zone = LM.zone, rb = (S.lampoBestZ = S.lampoBestZ || {}), sc = LM.score, wr = LM.wrong, best = rb[zone] || 0, rec = sc > best; if (rec) { rb[zone] = sc; save(); }   // record per zona
  LM = null;
  app.innerHTML = `<section class="lesson sfres"><div class="lhead"><button id="quit" aria-label="Chiudi">${ICON.x}</button></div>
    <h2>Tempo!</h2><p class="sfscore"><b>${sc}</b> giuste</p>
    <p class="sfline">${wr} ${wr === 1 ? "sbagliata" : "sbagliate"}${rec ? " · nuovo record!" : best ? ` · record ${best}` : ""}</p>
    <p class="sfline">${wr ? "Gli errori li ritrovi da domani in Allenati, con le spiegazioni." : "Nessun errore, ti teniamo d’occhio."}</p>
    <div class="lfoot sfacts"><button class="btn" id="lmAgain">Ancora</button><button class="btn ghost" id="lmBack">Torna al percorso</button></div></section>`;
  if (rec) celebrate(true);
  document.getElementById("quit").onclick = document.getElementById("lmBack").onclick = () => render();
  document.getElementById("lmAgain").onclick = () => startLampo(zone);
}

document.addEventListener("click", e => { const b = e.target.closest("[data-allena]"); if (b) { e.stopPropagation(); openAllena(b.dataset.allena); } }, true);

/* --- Banner della zona fisso + Sfida e Allenati sotto (come Duolingo) ---
   C'è UN solo banner, fisso in alto. In mappa ogni zona comincia con un'etichetta ("— Mediterraneo —"):
   quando l'etichetta passa sotto il banner, il banner cambia zona (titolo, testo, colore) e con lui il bottone
   Allenati (gli errori di quella zona). Sotto il banner c'è sempre la stessa pila Sfida + Allenati: non sparisce
   e non viene mai tagliata, perché non appartiene a nessuna zona della mappa. */
function zoneBannerInner(zi){
  const z = ZONES[zi], first = STEPS.findIndex(s => s.zone === z.id), cur = STEPS.findIndex(s => !S.done.includes(s.id));
  const open = cur === -1 || first <= cur;
  return { open, z, html: `<div class="zone ${open ? "" : "locked"}" data-ztop="${zi}" role="button" tabindex="0" aria-label="Torna all’inizio di ${esc(z.title)}"><div><small>Zona ${zi + 1}</small><h2>${z.title}</h2><p>${open ? z.desc : `Si apre finendo ${ZONES[zi - 1].title}.`}</p></div></div>` };
}
// I due bottoni compaiono solo quando servono:
// - Sfida dopo le prime 3 caselle (prima non sai abbastanza piante per sfidare qualcuno);
// - Allenati quando nella zona ci sono almeno REV_MIN errori da ripassare oggi: abbastanza per una lezione intera.
const REV_MIN = 5;
const sfidaOpen = () => S.done.length >= 3;
const allenaOpen = zone => dueWrongs(zone).length >= REV_MIN;
// La pila sotto il banner per la zona zi (vuota se non c'è niente da mostrare)
function sideFor(zi){
  const b = zoneBannerInner(zi);
  return (sfidaOpen() ? sfidaBox() : "") + (b.open && allenaOpen(b.z.id) ? allenaBox(b.z.id) : "");
}
function zoneBanner(){
  const b = zoneBannerInner(0);
  return `<div class="zfix" id="zfix" data-zi="0" style="--z:${b.z.color};--zs:${b.z.shade}"><div class="zfixin">${b.html}</div>
    <div class="pathside" id="pathside">${sideFor(0)}</div><div class="pathside r" id="pathsideR">${missBox()}</div></div>`;
}
function updatePathSide(){
  const head = document.getElementById("zfix"); if (!head || tab !== "path") return;
  // spazio in cima alla mappa grande quanto il banner, così la prima zona non ci finisce sotto
  const sp = document.querySelector(".zspacer"), hb = head.querySelector(".zfixin").offsetHeight;
  if (sp && sp.offsetHeight !== hb) sp.style.height = hb + "px";
  const bottom = head.querySelector(".zfixin").getBoundingClientRect().bottom;
  let zi = 0; document.querySelectorAll(".zsec").forEach((s, k) => { if (k && s.getBoundingClientRect().top <= bottom) zi = k; });
  if (+head.dataset.zi !== zi) {
    const b = zoneBannerInner(zi);
    head.dataset.zi = zi; head.style.setProperty("--z", b.z.color); head.style.setProperty("--zs", b.z.shade);
    head.querySelector(".zfixin").innerHTML = b.html;
    head.querySelector("#pathside").innerHTML = sideFor(zi);
    head.querySelector(".zfixin .zone").classList.add("swap");   // piccolo "cambio" del banner
  }
  if (typeof firstTimeSide === "function") firstTimeSide(head);   // fumetto la prima volta che compare un bottone (js/consigli.js)
}
addEventListener("scroll", () => requestAnimationFrame(updatePathSide), { passive: true });
addEventListener("resize", () => requestAnimationFrame(updatePathSide));
