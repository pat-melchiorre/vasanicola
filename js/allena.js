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
const RIP_ART = `<svg viewBox="130 95 740 890" aria-hidden="true"><g class="rptimer"><g class="rp-base"><path fill="#F2693D" d="M483.9,978.9c-100.3,0-181.7-39.6-239.8-104.2c-78.8-87.6-114.7-221.4-96.9-364.7 c31.0-249.1,234.5-310.0,336.7-282.2c52.8-27.8,302.7,2.6,334.9,272.9C851.0,770.9,720.3,978.9,483.9,978.9z"/><path fill="#CD4C2F" d="M483.9,978.9c-100.3,0-181.7-39.6-239.8-104.2c60.9,49.6,131.2,69.1,208.2,69.1 c39.0,0,269.8-25.4,269.8-344.6s-238.2-371.5-238.2-371.5c52.8-27.8,302.7,2.6,334.9,272.9 C851.0,770.9,720.3,978.9,483.9,978.9z"/><path fill="#FF946A" d="M297,335.0c23.1,15.0,11.2,49.1-6.9,75.9c-63.9,126.1-47.0,242.1-16.4,372.0 c7.7,27.8,31.9,63.8,22.7,76.9c-9.1,13.1-45.9-16.1-80.3-89.7S159,526.2,199.7,425.3S281.8,325.2,297,335.0z"/></g><g class="rp-quadrante"><g><path fill="#CE4E31" d="M820.9,637.6c-1.7,17.8-4.2,35.2-7.6,52.0C768,751.0,657.8,807.6,483.9,807.6 c-175.4,0-285.9-57.6-330.5-119.5c-3.6-17.3-6.3-35.1-8.1-53.2c38.0,66.5,151.3,132.2,338.6,132.2 C668.6,766.9,781.3,703.1,820.9,637.6z"/><path fill="#FFF5DC" d="M818.2,660.3c-14.9,24.3-48.6,64.1-118.9,93.2c-50.6,20.9-120.1,36.3-215.3,36.3 c-232.1,0-311.8-91.4-335.8-132.1c-5.7-39.8-6.9-81.7-3.3-124.6c28.6,88.7,183.0,145.2,339.1,145.2 c86.8,0,173.0-17.5,237.4-48.2c50.2-23.9,87.1-56.0,100.7-94.1C825.1,579.5,823.7,621.2,818.2,660.3z"/><path fill="#F5DEB5" d="M818.2,660.3c-14.9,24.3-48.6,64.1-118.9,93.2c11.8-34.5,19.7-75.3,22.1-123.4 c50.2-23.9,87.1-56.0,100.7-94.1C825.1,579.5,823.7,621.2,818.2,660.3z"/></g></g><defs><clipPath id="rpband"><path d="M818.2,660.3c-14.9,24.3-48.6,64.1-118.9,93.2c-50.6,20.9-120.1,36.3-215.3,36.3 c-232.1,0-311.8-91.4-335.8-132.1c-5.7-39.8-6.9-81.7-3.3-124.6c28.6,88.7,183.0,145.2,339.1,145.2 c86.8,0,173.0-17.5,237.4-48.2c50.2-23.9,87.1-56.0,100.7-94.1C825.1,579.5,823.7,621.2,818.2,660.3z"/></clipPath></defs><g clip-path="url(#rpband)"><g class="rp-tacche"><g><g><path fill="#55423C" d="M176.5,663.5c-3.2,0-5.8-3.2-5.8-7.1v-40.6c0-3.9,2.5-7.1,5.8-7.1c3.2,0,5.8,3.2,5.8,7.1v40.6 C182.3,660.3,179.7,663.5,176.5,663.5z"/></g><g><path fill="#55423C" d="M262.3,727.2c-3.6,0-6.5-3.6-6.5-8.0v-51.7c0-4.4,2.9-8.0,6.5-8.0c3.6,0,6.5,3.6,6.5,8.0 v51.7C268.9,723.6,265.9,727.2,262.3,727.2z"/></g><g><path fill="#55423C" d="M368.8,745.9c-3.2,0-5.8-3.2-5.8-7.1v-40.6c0-3.9,2.5-7.1,5.8-7.1s5.8,3.2,5.8,7.1v40.6 C374.6,742.7,372,745.9,368.8,745.9z"/></g><g><path fill="#55423C" d="M791.4,663.5c-3.2,0-5.8-3.2-5.8-7.1v-40.6c0-3.9,2.5-7.1,5.8-7.1s5.8,3.2,5.8,7.1v40.6 C797.2,660.3,794.6,663.5,791.4,663.5z"/></g><g><path fill="#55423C" d="M705.6,727.2c-3.6,0-6.5-3.6-6.5-8.0v-51.7c0-4.4,2.9-8.0,6.5-8.0c3.6,0,6.5,3.6,6.5,8.0 v51.7C712.1,723.6,709.2,727.2,705.6,727.2z"/></g><g><path fill="#55423C" d="M483.9,768.0c-3.6,0-6.5-3.6-6.5-8.0v-51.7c0-4.4,2.9-8.0,6.5-8.0c3.6,0,6.5,3.6,6.5,8.0 v51.7C490.5,764.4,487.6,768.0,483.9,768.0z"/></g><g><path fill="#55423C" d="M599.1,745.9c-3.2,0-5.8-3.2-5.8-7.1v-40.6c0-3.9,2.5-7.1,5.8-7.1c3.2,0,5.8,3.2,5.8,7.1v40.6 C604.9,742.7,602.3,745.9,599.1,745.9z"/></g></g></g></g><g class="rp-lancetta"><path fill="#55423C" d="M492.1,651.7l25.2-34.9c3.9-5.4-0.6-12.5-8.1-12.5h-50.5c-7.5,0-12.1,7.1-8.1,12.5l25.2,34.9 C479.5,656.8,488.3,656.8,492.1,651.7z"/></g><g class="rp-foglie"><path fill="#CD4C2F" d="M571.3,331.9c43.3,66.3,41.1,95.8,34.3,100.5c-6.8,4.7-16.1-5.4-29.2-20.2 c-32.3-33.9-57.1-20.9-92.4-58.5c-12.4,13.0-14.2,18.5-58.6,36.7c-44.3,18.1-45.4,48.3-61.6,40.9 c-16.1-7.4,9.0-69.7,42.0-105.0c-77.7,6.9-112.1-17.1-109.7-29.2c1.7-8.4,2.6-6.5,21.2-16.5 c18.6-10.0,41.2-32.7,65.1-37.4c-6.2-3.3-12.4-7.5-16.9-12.0c43.8-12.0,86.2-12.1,118.4-3.3 c19.4-10.2,65.4-12.5,117.5,1.9c-19.1,7.8-45.2,22.9-10.5,36.9c34.1,13.7,75.9,8.6,98.8,4.0 c8.9,6.1,17.6,12.8,26.1,20.2C668.6,336.1,626.8,337.4,571.3,331.9z"/><g><path fill="#62C374" d="M708.4,252.9c-6.7,11.2-20.9,31.5-42.1,44.9c-28.6,18.1-73.7,16.7-79.5,16.5 c-0.4-0.0-0.6-0.0-0.6-0.0c4.8,5.5,9.2,11.7,14.6,20.9c15.8,27.3,20.7,55.1,22.1,67.5 c0.0,0.5,0.1,1.1,0.1,1.6c0,3.5-1.2,6.8-3.4,9.1c-3.6,3.7-8.9,3.7-12.4-0.1c-5.6-6.1-15.1-15.6-26.9-25.4 c-11.5-9.5-32.9-13.6-54.2-22.9c-15.6-6.8-31.2-16.6-42.6-33.5c-47.2,55.0-71.8,23.8-128.3,81.5 c-1.6,1.6-3.6,2.5-5.6,2.5c-1.4,0-2.9-0.4-4.2-1.3c-1.4-0.9-2.5-2.3-3.3-3.9h-0.0 c-1.0-2.1-1.5-4.8-1.1-7.4c4.3-32.4,10.7-59.7,39.5-90.9c-66.7-0.3-96.5-30.0-117.8-68.8 c-0.9-1.7-1.4-3.7-1.4-5.7c0-0.9,0.1-1.8,0.3-2.7v-0.0c0.3-1.5,1.0-3.0,2.0-4.3c2.6-3.3,6.8-4.0,10.0-1.6 c4.2,3.0,11.7,7.7,25.2,14.0c27.2,12.7,51.6-3.3,92.6-3.5c-13.7-16.4-27.3-31.1-29.5-76.1 c-0.0-0.1-0.0-0.3-0.0-0.5c0-3.6,1.8-6.8,4.6-7.9c2.7-1.0,5.7,0.1,7.4,3c2.1,3.5,6.1,9.2,13.5,17.5 c14.7,16.5,40.7,11.0,71.6,41.1c11.6,11.2,14.2,15.2,14.2,15.2c22.1,0,36.6-11.4,36.6-11.4 c41.1-38.4,77.6-39.2,110.7-37.7c1.9,0.0,3.7,1.1,4.9,2.7c1.2,1.6,2.0,3.8,2.0,6.2c0,3.9-2.0,7.4-5.1,8.5 c-22.3,8.2-30.0,21.4-47.2,46.7c25.5-4.4,43.3,2.8,56.0,5.8c17.7,4.2,44.0,4.4,67.1-13.2 c1.2-0.9,2.6-1.4,4.0-1.4c1.5,0,3.0,0.5,4.3,1.6c1.2,1,2.1,2.3,2.7,3.8C710.4,246.1,710.2,249.9,708.4,252.9z"/><path fill="#438F4F" d="M627.4,191.0c0,3.9-2.0,7.4-5.1,8.5c-22.3,8.2-30.0,21.4-47.2,46.7 c-12.2,2.1-26.1,6.8-42.2,16.0c-24.5,15.3-30.6,27.1-52.8,23.6c-22.1-3.5-22.7-17.2-22.7-17.2 c0-36.2,32.4-14.1,50.3-28.2c0,0,14.8-15.0,44.6-31.2c24.6-13.3,62.0-20.7,74.2-22.8 C627.0,187.7,627.4,189.3,627.4,191.0z"/><path fill="#438F4F" d="M708.4,252.9c-6.7,11.2-20.9,31.5-42.1,44.9c-28.6,18.1-73.7,16.7-79.5,16.5l-0.6-0.0 c-14.5-16.6-26.3-19.8-26.3-19.8c34.2-8.6,57.0,3.3,85.1-6.2c23.9-8.1,50.1-25.7,64.2-45.2 C710.4,246.1,710.2,249.9,708.4,252.9z"/><path fill="#438F4F" d="M525.9,365.1c-15.6-6.8-31.2-16.6-42.6-33.5c-47.2,55.0-71.8,23.8-128.3,81.5 c-1.6,1.6-3.6,2.5-5.6,2.5c-1.4,0-2.9-0.4-4.2-1.3c-1.4-0.9-2.5-2.3-3.3-3.9c2.7,1.3,6.7,1.0,11.6-4.7 c10.3-12.2,28.5-40.1,70.2-52.6c41.7-12.5,58.4-42.1,58.4-42.1C493.9,333.4,510.6,352.8,525.9,365.1z"/><path fill="#438F4F" d="M397.0,295.3c-6.4,5.6-12.0,11.1-17.0,16.5c-66.7-0.3-96.5-30.0-117.8-68.8 c-0.9-1.7-1.4-3.7-1.4-5.7c0-0.9,0.1-1.8,0.3-2.7c5.4,10.7,20.5,34,53.9,49.2 C355.0,298.9,360.9,284.9,397.0,295.3z"/><path fill="#8FD798" d="M376.9,259.4c-11.1-0.5-27.1,4-29.1,0c-1.9-4,6.9-9.4,29.1-11.4c22.1-2,26.2,6,26.2,9.2 C403.1,260.4,392.9,260.2,376.9,259.4z"/><path fill="#8FD798" d="M388.7,314.5c-8.1,10.0-19.2,26.9-15.9,31.5s10.2-8.6,24.2-23.0 c13.9-14.4,22.5-16.5,19.6-22.3C413.7,294.9,395.7,305.8,388.7,314.5z"/></g></g><g class="rp-picciolo"><g><path fill="#62C374" d="M536.9,138.6c0,0-0.0,0.0-0.0,0.0c-0.6,1.0-19.9,31.1-27.2,81.1 c-1.3,19.1,1.4,61.2-13.6,65.6v0.0c-4.5,1.2-9.6,1.5-16.1,0.5c-22.1-3.5-22.7-17.2-22.7-17.2 c-0.0-0.2-0.0-0.7-0.1-1.5c-0.2-5.3-0.2-23.1,1.7-51.2c5.4-67.4,20.5-93.7,25.1-105.3 c0.5-1.3,1.2-2.5,2.1-3.6c6.6-7.8,22.2-6.7,33,0.7c10.3,7.2,16.8,13.2,17.8,24.4 C537.1,134.2,537.1,136.3,536.9,138.6z"/><path fill="#438F4F" d="M536.9,138.7c-1.0,1.6-19.9,31.6-27.2,81.1c-1.3,19.1,1.4,61.2-13.6,65.6v0.0 c-4.5,1.2-9.6,1.5-16.1,0.5c-22.1-3.5-22.7-17.2-22.7-17.2c-0.0-0.2-0.0-0.7-0.1-1.5 c3.1,2.1,8.7,4.3,16.9,2.2c14.1-3.5,11.6-21.4,17.8-60.9c6.1-38.9,20.5-68.0,20.9-68.7 C528.9,147.3,536.2,139.4,536.9,138.7z"/><path fill="#88D591" d="M536.9,138.6c0,0-0.0,0.0-0.0,0.0c-0.4,0.5-9.7,11.3-31.7-2.9 c-22.4-14.5-20.0-24.6-19.0-28.6v-0.0c6.6-7.8,22.2-6.7,33,0.7C531.3,116.2,538.1,123.1,536.9,138.6z"/><path fill="#8FD798" d="M479.5,173.9c-3.3,16.5-4.0,28.7-7.8,28.7c-3.8,0-4.2-12.7,0-34.7 c4.2-22.0,9.5-31,13.8-29.2C489.8,140.4,483.2,155.8,479.5,173.9z"/></g></g></g></svg>`;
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

// Al tocco il timer si "carica": il pomodoro si schiaccia e scatta, le tacche scorrono come quando giri la rotella.
// La modale si apre subito dopo (380 ms): abbastanza per vederlo, poco per sembrare lento. Niente attesa con "riduci movimento".
document.addEventListener("click", e => { const b = e.target.closest("[data-allena]"); if (!b) return; e.stopPropagation();
  if (b.classList.contains("go")) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return openAllena(b.dataset.allena);
  b.classList.add("go"); setTimeout(() => { b.classList.remove("go"); openAllena(b.dataset.allena); }, 380); }, true);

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
