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

// Ripasso: il timer da cucina a pomodoro di Pat (quello del metodo per studiare). Gruppi: base, quadrante, tacche, lancetta, foglie, picciolo
const RIP_ART = `<svg viewBox="70 115 845 840" aria-hidden="true"><g class="rptimer"><g class="rp-base"><path fill="#F2693D" d="M484.0,945.1c-114.5,0-207.4-36.5-273.8-96.2C120.3,768.0,79.2,644.5,99.6,512.2 c35.4-229.9,267.8-286.1,384.4-260.4c60.3-25.6,345.6,2.4,382.3,251.9C903.1,753.1,753.9,945.1,484.0,945.1z"/><path fill="#CD4C2F" d="M484.0,945.1c-114.5,0-207.4-36.5-273.8-96.2C279.8,894.7,360.1,912.7,448,912.7 c44.5,0,308.0-23.5,308.0-318.0s-272-342.8-272-342.8c60.3-25.6,345.6,2.4,382.3,251.9 C903.1,753.1,753.9,945.1,484.0,945.1z"/><path fill="#FF946A" d="M270.6,350.9c26.4,13.8,12.8,45.3-7.8,70.0c-73.0,116.4-53.7,223.5-18.7,343.3 c8.8,25.6,36.4,58.9,26,71.0s-52.4-14.9-91.6-82.8s-65.2-225.1-18.6-318.3S253.2,341.8,270.6,350.9z"/></g><g class="rp-quadrante"><g><path fill="#CE4E31" d="M868.7,630.1c-1.9,16.4-4.9,32.5-8.7,48.0c-51.7,56.6-177.4,108.8-375.9,108.8 c-200.2,0-326.4-53.1-377.3-110.3c-4.1-15.9-7.2-32.3-9.2-49.1c43.3,61.4,172.7,122.0,386.6,122.0 C694.8,749.5,823.6,690.6,868.7,630.1z"/><path fill="#FFF5DC" d="M865.7,651.1c-17.1,22.4-55.5,59.1-135.8,86.0c-57.7,19.3-137.1,33.5-245.8,33.5 c-265.0,0-356.0-84.4-383.4-121.9c-6.5-36.7-7.9-75.4-3.7-115.0c32.7,81.8,208.9,134.0,387.2,134.0 c99.1,0,197.5-16.1,271.1-44.5c57.3-22.1,99.4-51.7,114.9-86.9C873.5,576.4,871.9,614.9,865.7,651.1z"/><path fill="#F5DEB5" d="M865.7,651.1c-17.1,22.4-55.5,59.1-135.8,86.0c13.4-31.8,22.5-69.5,25.3-113.9 c57.3-22.1,99.4-51.7,114.9-86.9C873.5,576.4,871.9,614.9,865.7,651.1z"/></g></g><g class="rp-tacche"><g><g><path fill="#55423C" d="M133.0,654.0c-3.6,0-6.6-2.9-6.6-6.6v-37.4c0-3.6,2.9-6.6,6.6-6.6s6.6,2.9,6.6,6.6v37.4 C139.6,651.1,136.7,654.0,133.0,654.0z"/></g><g><path fill="#55423C" d="M231.0,712.8c-4.1,0-7.4-3.3-7.4-7.4v-47.7c0-4.1,3.3-7.4,7.4-7.4s7.4,3.3,7.4,7.4v47.7 C238.5,709.5,235.2,712.8,231.0,712.8z"/></g><g><path fill="#55423C" d="M352.6,730.1c-3.6,0-6.6-2.9-6.6-6.6v-37.4c0-3.6,2.9-6.6,6.6-6.6s6.6,2.9,6.6,6.6v37.4 C359.2,727.1,356.2,730.1,352.6,730.1z"/></g><g><path fill="#55423C" d="M835.1,654.0c-3.6,0-6.6-2.9-6.6-6.6v-37.4c0-3.6,2.9-6.6,6.6-6.6s6.6,2.9,6.6,6.6v37.4 C841.7,651.1,838.7,654.0,835.1,654.0z"/></g><g><path fill="#55423C" d="M737.0,712.8c-4.1,0-7.4-3.3-7.4-7.4v-47.7c0-4.1,3.3-7.4,7.4-7.4s7.4,3.3,7.4,7.4v47.7 C744.5,709.5,741.2,712.8,737.0,712.8z"/></g><g><path fill="#55423C" d="M484.0,750.4c-4.1,0-7.4-3.3-7.4-7.4v-47.7c0-4.1,3.3-7.4,7.4-7.4s7.4,3.3,7.4,7.4v47.7 C491.5,747.1,488.2,750.4,484.0,750.4z"/></g><g><path fill="#55423C" d="M615.5,730.1c-3.6,0-6.6-2.9-6.6-6.6v-37.4c0-3.6,2.9-6.6,6.6-6.6s6.6,2.9,6.6,6.6v37.4 C622.2,727.1,619.2,730.1,615.5,730.1z"/></g></g></g><g class="rp-lancetta"><path fill="#55423C" d="M490.5,643.1l20.0-32.2c3.1-5.0-0.5-11.6-6.4-11.6h-40.0c-5.9,0-9.6,6.5-6.4,11.6l20.0,32.2 C480.6,647.9,487.5,647.9,490.5,643.1z"/></g><g class="rp-foglie"><path fill="#CD4C2F" d="M583.7,347.9c49.5,61.2,46.9,88.4,39.2,92.8c-7.7,4.3-18.4-5.0-33.3-18.6 c-36.8-31.3-65.2-19.3-105.5-54.0c-14.1,12.0-16.2,17.1-66.9,33.8c-50.6,16.7-51.9,44.6-70.3,37.7 c-18.4-6.8,10.3-64.3,48.0-96.9c-88.8,6.4-128.0-15.7-125.2-27.0c1.9-7.8,2.9-6.0,24.2-15.2 c21.2-9.2,47.1-30.2,74.3-34.5c-7.0-3.1-14.2-6.9-19.3-11.1c50.0-11.1,98.4-11.1,135.2-3.0 c22.1-9.4,74.7-11.6,134.1,1.8c-21.8,7.2-51.7,21.2-12.0,34.0c39.0,12.6,86.7,7.9,112.8,3.7 c10.1,5.6,20.1,11.8,29.8,18.6C694.9,351.8,647.2,353.0,583.7,347.9z"/><g><path fill="#62C374" d="M740.3,275.0c-7.7,10.4-23.9,29.0-48.0,41.4c-32.7,16.7-84.1,15.5-90.8,15.2 c-0.4-0.0-0.7-0.0-0.7-0.0c5.5,5.1,10.6,10.8,16.7,19.3c18.1,25.2,23.6,50.8,25.2,62.3 c0.0,0.5,0.1,1.0,0.1,1.5c0,3.2-1.4,6.3-3.9,8.4c-4.1,3.4-10.1,3.4-14.2-0.1c-6.5-5.6-17.2-14.4-30.8-23.4 c-13.1-8.7-37.6-12.5-61.9-21.2c-17.8-6.3-35.6-15.3-48.7-30.9c-53.9,50.7-82,21.9-146.4,75.2 c-1.8,1.5-4.1,2.3-6.4,2.3c-1.6,0-3.3-0.4-4.8-1.2c-1.6-0.8-2.9-2.1-3.8-3.6h-0.0 c-1.2-2.0-1.7-4.4-1.3-6.8c4.9-29.9,12.2-55.1,45.1-83.9c-76.1-0.2-110.2-27.7-134.5-63.5 c-1.1-1.6-1.6-3.4-1.6-5.3c0-0.8,0.1-1.7,0.3-2.5v-0.0c0.4-1.4,1.1-2.8,2.3-4c3.0-3.1,7.7-3.7,11.5-1.5 c4.7,2.8,13.4,7.1,28.7,12.9c31.1,11.7,59-3.1,105.8-3.3c-15.6-15.1-31.2-28.7-33.7-70.2 c-0.0-0.1-0.0-0.3-0.0-0.4c0-3.3,2.1-6.3,5.3-7.3c3.1-0.9,6.5,0.1,8.4,2.7c2.4,3.2,7.0,8.5,15.5,16.2 c16.8,15.2,46.5,10.1,81.7,37.9c13.2,10.3,16.2,14.0,16.2,14.0c25.2,0,41.8-10.5,41.8-10.5 c47.0-35.4,88.6-36.2,126.4-34.8c2.2,0.0,4.2,1.0,5.6,2.5c1.4,1.4,2.3,3.5,2.3,5.7c0,3.6-2.3,6.8-5.8,7.9 c-25.5,7.6-34.2,19.8-53.9,43.1c29.1-4.0,49.4,2.6,63.9,5.4c20.2,3.8,50.2,4.1,76.6-12.2 c1.4-0.8,3.0-1.3,4.6-1.3c1.7,0,3.4,0.5,4.9,1.5c1.3,0.9,2.4,2.1,3.0,3.5 C742.5,268.8,742.3,272.3,740.3,275.0z"/><path fill="#438F4F" d="M647.8,217.9c0,3.6-2.3,6.8-5.8,7.9c-25.5,7.6-34.2,19.8-53.9,43.1 c-13.9,1.9-29.9,6.3-48.2,14.8c-27.9,14.1-35.0,25.0-60.3,21.7c-25.3-3.2-25.9-15.9-25.9-15.9 c0-33.4,37.0-13.0,57.4-26.0c0,0,16.9-13.9,50.9-28.8c28.0-12.3,70.8-19.1,84.7-21.1 C647.3,214.9,647.8,216.4,647.8,217.9z"/><path fill="#438F4F" d="M740.3,275.0c-7.7,10.4-23.9,29.0-48.0,41.4c-32.7,16.7-84.1,15.5-90.8,15.2l-0.7-0.0 c-16.5-15.3-30.0-18.2-30.0-18.2c39.1-7.9,65.1,3.0,97.2-5.8c27.3-7.5,57.2-23.7,73.3-41.7 C742.5,268.8,742.3,272.3,740.3,275.0z"/><path fill="#438F4F" d="M531.9,378.6c-17.8-6.3-35.6-15.3-48.7-30.9c-53.9,50.7-82,21.9-146.4,75.2 c-1.8,1.5-4.1,2.3-6.4,2.3c-1.6,0-3.3-0.4-4.8-1.2c-1.6-0.8-2.9-2.1-3.8-3.6c3.1,1.2,7.6,1.0,13.3-4.4 c11.7-11.3,32.5-37.0,80.2-48.5c47.6-11.5,66.7-38.9,66.7-38.9C495.4,349.4,514.4,367.3,531.9,378.6z"/><path fill="#438F4F" d="M384.8,314.1c-7.3,5.2-13.7,10.3-19.4,15.3c-76.1-0.2-110.2-27.7-134.5-63.5 c-1.1-1.6-1.6-3.4-1.6-5.3c0-0.8,0.1-1.7,0.3-2.5c6.2,9.9,23.5,31.3,61.5,45.4 C336.8,317.5,343.6,304.6,384.8,314.1z"/><path fill="#8FD798" d="M361.8,281.0c-12.7-0.5-31.0,3.6-33.2,0c-2.2-3.6,7.9-8.6,33.2-10.5 c25.2-1.8,29.9,5.5,29.9,8.4C391.7,281.9,380.1,281.8,361.8,281.0z"/><path fill="#8FD798" d="M375.3,331.9c-9.2,9.2-21.9,24.8-18.1,29.1s11.7-7.9,27.6-21.2c15.9-13.2,25.7-15.2,22.4-20.6 S383.3,323.9,375.3,331.9z"/></g></g><g class="rp-picciolo"><g><path fill="#62C374" d="M544.5,169.6c0,0-0.0,0.0-0.0,0.0c-0.7,0.9-22.7,28.7-31.1,74.9 c-1.5,17.6,1.6,56.5-15.6,60.6v0.0c-5.2,1.1-11.0,1.4-18.3,0.4c-25.3-3.2-25.9-15.9-25.9-15.9 c-0.0-0.2-0.1-0.6-0.1-1.3c-0.3-4.9-0.2-21.3,2-47.3c6.2-62.2,23.4-86.4,28.7-97.2c0.6-1.2,1.4-2.3,2.4-3.3 c7.6-7.2,25.4-6.2,37.6,0.6c11.8,6.6,19.2,12.2,20.3,22.5C544.7,165.5,544.7,167.4,544.5,169.6z"/><path fill="#438F4F" d="M544.5,169.6c-1.2,1.5-22.8,29.2-31.0,74.8c-1.5,17.6,1.6,56.5-15.6,60.6v0.0 c-5.2,1.1-11.0,1.4-18.3,0.4c-25.3-3.2-25.9-15.9-25.9-15.9c-0.0-0.2-0.1-0.6-0.1-1.3 c3.6,2.0,9.9,4.0,19.3,2.1c16.1-3.3,13.2-19.8,20.3-56.2c6.9-35.9,23.4-62.8,23.8-63.4 C535.4,177.6,543.7,170.3,544.5,169.6z"/><path fill="#88D591" d="M544.5,169.6c0,0-0.0,0.0-0.0,0.0c-0.5,0.4-11.1,10.4-36.2-2.6 c-25.6-13.4-22.9-22.7-21.7-26.4v-0.0c7.6-7.2,25.4-6.2,37.6,0.6C538.1,148.9,545.9,155.3,544.5,169.6z"/><path fill="#8FD798" d="M479.0,202.2c-3.8,15.3-4.6,26.5-9.0,26.5c-4.3,0-4.8-11.7,0-32.1c4.8-20.3,10.8-28.6,15.8-27 S483.2,185.5,479.0,202.2z"/></g></g></g></svg>`;
const allenaBox = zone => { const n = typeof S === "object" && S.wrong ? dueWrongs(zone).length : 0;
  return `<button class="sfbox albox" data-allena="${zone}" aria-label="Ripasso di questa zona${n ? `: ${n} errori da ripassare` : ""}">${n ? `<span class="albadge">${n}</span>` : ""}<span class="sfill">${RIP_ART}</span><span>Ripasso</span></button>`; };

const curZone = () => { const cur = STEPS.findIndex(s => !S.done.includes(s.id)); return (STEPS[cur === -1 ? STEPS.length - 1 : cur] || STEPS[0]).zone; };

function openAllena(zone){
  const z = ZONES.find(x => x.id === zone) || ZONES[0];
  const due = dueWrongs(zone).length, later = wrongs().filter(w => wZone(w) === zone).length - due, rec = (S.lampoBestZ || {})[zone] || 0;
  const m = modal(`<h2>Ripasso</h2><p class="alsub">${esc(z.title)}</p>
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
    <p class="sfline">${wr ? "Gli errori li ritrovi da domani nel Ripasso, con le spiegazioni." : "Nessun errore, ti teniamo d’occhio."}</p>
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
