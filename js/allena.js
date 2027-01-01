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
// La lista tiene una copia di ogni domanda. Le generate che nel frattempo sono cambiate (all'intrusa mancano i testi, il posto
// giusto è un altro) escono: non si possono più correggere bene
const staleWrong = ({ item: it }) => it.t === "odd" ? !it.miss : it.t === "place" && it.gen && String(it.a) !== String(PLACE[it.plant]);
const wrongs = () => (S.wrong = (S.wrong || []).filter(w => !staleWrong(w)));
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
  if (ok) ricEv("right", it.plant);   // le ricerche chiedono risposte giuste su certe piante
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
const RIP_ART = `<svg viewBox="90 115 805 840" aria-hidden="true"><g class="rptimer"><g class="rp-base"><path fill="#F2693D" d="M484.0,945.1c-108.7,0-197.0-36.5-260.0-96.2c-85.4-80.9-124.4-204.3-105.0-336.6 c33.6-229.9,254.3-286.1,365.0-260.4c57.3-25.6,328.2,2.4,363.1,251.9C882,753.1,740.3,945.1,484.0,945.1z"/><path fill="#CD4C2F" d="M484.0,945.1c-108.7,0-197.0-36.5-260.0-96.2c66.0,45.7,142.3,63.7,225.7,63.7 c42.3,0,292.5-23.5,292.5-318.0S484.0,251.7,484.0,251.7c57.3-25.6,328.2,2.4,363.1,251.9 C882,753.1,740.3,945.1,484.0,945.1z"/><path fill="#FF946A" d="M281.3,350.9c25.0,13.8,12.1,45.3-7.5,70.0c-69.3,116.4-51.0,223.5-17.8,343.3 c8.4,25.6,34.6,58.9,24.6,71.0s-49.8-14.9-87.0-82.8s-61.9-225.1-17.7-318.3S264.8,341.8,281.3,350.9z"/></g><g class="rp-quadrante"><g><path fill="#CE4E31" d="M849.4,630.1c-1.8,16.4-4.6,32.5-8.3,48.0c-49.1,56.6-168.5,108.8-357.0,108.8 c-190.2,0-310.0-53.1-358.3-110.3c-3.9-15.9-6.8-32.3-8.8-49.1c41.2,61.4,164.0,122.0,367.1,122.0 C684.2,749.5,806.4,690.6,849.4,630.1z"/><path fill="#FFF5DC" d="M846.4,651.1c-16.2,22.4-52.7,59.1-128.9,86.0c-54.8,19.3-130.2,33.5-233.4,33.5 c-251.7,0-338.1-84.4-364.1-121.9c-6.2-36.7-7.5-75.4-3.6-115.0c31.0,81.8,198.4,134.0,367.7,134.0 c94.1,0,187.6-16.1,257.4-44.5c54.4-22.1,94.4-51.7,109.2-86.9C853.9,576.4,852.4,614.9,846.4,651.1z"/><path fill="#F5DEB5" d="M846.4,651.1c-16.2,22.4-52.7,59.1-128.9,86.0c12.8-31.8,21.4-69.5,24.0-113.9 c54.4-22.1,94.4-51.7,109.2-86.9C853.9,576.4,852.4,614.9,846.4,651.1z"/></g></g><defs><clipPath id="rpband"><path d="M846.4,651.1c-16.2,22.4-52.7,59.1-128.9,86.0c-54.8,19.3-130.2,33.5-233.4,33.5 c-251.7,0-338.1-84.4-364.1-121.9c-6.2-36.7-7.5-75.4-3.6-115.0c31.0,81.8,198.4,134.0,367.7,134.0 c94.1,0,187.6-16.1,257.4-44.5c54.4-22.1,94.4-51.7,109.2-86.9C853.9,576.4,852.4,614.9,846.4,651.1z"/></clipPath></defs><g clip-path="url(#rpband)"><g class="rp-tacche"><g><g><path fill="#55423C" d="M150.6,654.0c-3.4,0-6.2-2.9-6.2-6.6v-37.4c0-3.6,2.8-6.6,6.2-6.6s6.2,2.9,6.2,6.6v37.4 C156.9,651.1,154.1,654.0,150.6,654.0z"/></g><g><path fill="#55423C" d="M243.7,712.8c-3.9,0-7.0-3.3-7.0-7.4v-47.7c0-4.1,3.1-7.4,7.0-7.4c3.9,0,7.0,3.3,7.0,7.4 v47.7C250.8,709.5,247.6,712.8,243.7,712.8z"/></g><g><path fill="#55423C" d="M359.1,730.1c-3.4,0-6.2-2.9-6.2-6.6v-37.4c0-3.6,2.8-6.6,6.2-6.6s6.2,2.9,6.2,6.6v37.4 C365.4,727.1,362.6,730.1,359.1,730.1z"/></g><g><path fill="#55423C" d="M817.4,654.0c-3.4,0-6.2-2.9-6.2-6.6v-37.4c0-3.6,2.8-6.6,6.2-6.6c3.4,0,6.2,2.9,6.2,6.6 v37.4C823.7,651.1,820.8,654.0,817.4,654.0z"/></g><g><path fill="#55423C" d="M724.3,712.8c-3.9,0-7.0-3.3-7.0-7.4v-47.7c0-4.1,3.1-7.4,7.0-7.4c3.9,0,7.0,3.3,7.0,7.4 v47.7C731.4,709.5,728.2,712.8,724.3,712.8z"/></g><g><path fill="#55423C" d="M484.0,750.4c-3.9,0-7.0-3.3-7.0-7.4v-47.7c0-4.1,3.1-7.4,7.0-7.4c3.9,0,7.0,3.3,7.0,7.4 v47.7C491.1,747.1,487.9,750.4,484.0,750.4z"/></g><g><path fill="#55423C" d="M608.9,730.1c-3.4,0-6.2-2.9-6.2-6.6v-37.4c0-3.6,2.8-6.6,6.2-6.6c3.4,0,6.2,2.9,6.2,6.6 v37.4C615.2,727.1,612.4,730.1,608.9,730.1z"/></g></g></g></g><g class="rp-lancetta"><path fill="#55423C" d="M490.1,643.1l19.0-32.2c2.9-5.0-0.4-11.6-6.1-11.6h-38.0c-5.6,0-9.1,6.5-6.1,11.6l19.0,32.2 C480.7,647.9,487.3,647.9,490.1,643.1z"/></g><g class="rp-foglie"><path fill="#CD4C2F" d="M578.7,347.9c47.0,61.2,44.6,88.4,37.2,92.8c-7.3,4.3-17.5-5.0-31.6-18.6 c-35.0-31.3-61.9-19.3-100.2-54.0c-13.4,12.0-15.4,17.1-63.5,33.8c-48.0,16.7-49.3,44.6-66.8,37.7 c-17.5-6.8,9.7-64.3,45.6-96.9c-84.3,6.4-121.6-15.7-118.9-27.0c1.8-7.8,2.8-6.0,23.0-15.2 c20.1-9.2,44.7-30.2,70.6-34.5c-6.7-3.1-13.5-6.9-18.3-11.1c47.5-11.1,93.4-11.1,128.4-3.0 c21.0-9.4,70.9-11.6,127.4,1.8c-20.7,7.2-49.1,21.2-11.4,34.0c37.0,12.6,82.3,7.9,107.1,3.7 c9.6,5.6,19.1,11.8,28.3,18.6C684.2,351.8,638.9,353.0,578.7,347.9z"/><g><path fill="#62C374" d="M727.4,275.0c-7.3,10.4-22.7,29.0-45.6,41.4c-31.0,16.7-79.9,15.5-86.2,15.2 c-0.4-0.0-0.6-0.0-0.6-0.0c5.2,5.1,10.0,10.8,15.8,19.3c17.2,25.2,22.4,50.8,23.9,62.3 c0.0,0.5,0.1,1.0,0.1,1.5c0,3.2-1.3,6.3-3.7,8.4c-3.9,3.4-9.6,3.4-13.5-0.1c-6.1-5.6-16.3-14.4-29.2-23.4 c-12.5-8.7-35.7-12.5-58.8-21.2c-16.9-6.3-33.8-15.3-46.2-30.9c-51.2,50.7-77.8,21.9-139.1,75.2 c-1.7,1.5-3.9,2.3-6.1,2.3c-1.5,0-3.1-0.4-4.5-1.2c-1.5-0.8-2.7-2.1-3.6-3.6h-0.0 c-1.1-2.0-1.6-4.4-1.2-6.8c4.6-29.9,11.6-55.1,42.8-83.9c-72.3-0.2-104.7-27.7-127.7-63.5 c-1.0-1.6-1.5-3.4-1.5-5.3c0-0.8,0.1-1.7,0.3-2.5v-0.0c0.3-1.4,1.1-2.8,2.1-4c2.8-3.1,7.3-3.7,10.9-1.5 c4.5,2.8,12.7,7.1,27.3,12.9c29.5,11.7,56.0-3.1,100.5-3.3c-14.9-15.1-29.6-28.7-32.0-70.2 c-0.0-0.1-0.0-0.3-0.0-0.4c0-3.3,2.0-6.3,5.0-7.3c2.9-0.9,6.1,0.1,8.0,2.7c2.3,3.2,6.6,8.5,14.7,16.2 c15.9,15.2,44.2,10.1,77.6,37.9c12.5,10.3,15.4,14.0,15.4,14.0c23.9,0,39.7-10.5,39.7-10.5 c44.6-35.4,84.2-36.2,120.0-34.8c2.1,0.0,4.0,1.0,5.3,2.5c1.3,1.4,2.2,3.5,2.2,5.7c0,3.6-2.2,6.8-5.5,7.9 c-24.2,7.6-32.5,19.8-51.2,43.1c27.6-4.0,46.9,2.6,60.7,5.4c19.2,3.8,47.7,4.1,72.7-12.2 c1.3-0.8,2.8-1.3,4.3-1.3c1.6,0,3.2,0.5,4.6,1.5c1.3,0.9,2.3,2.1,2.9,3.5 C729.5,268.8,729.3,272.3,727.4,275.0z"/><path fill="#438F4F" d="M639.5,217.9c0,3.6-2.2,6.8-5.5,7.9c-24.2,7.6-32.5,19.8-51.2,43.1 c-13.2,1.9-28.4,6.3-45.7,14.8c-26.5,14.1-33.2,25.0-57.3,21.7c-24.0-3.2-24.6-15.9-24.6-15.9 c0-33.4,35.1-13.0,54.5-26.0c0,0,16.1-13.9,48.3-28.8c26.6-12.3,67.2-19.1,80.4-21.1 C639.1,214.9,639.5,216.4,639.5,217.9z"/><path fill="#438F4F" d="M727.4,275.0c-7.3,10.4-22.7,29.0-45.6,41.4c-31.0,16.7-79.9,15.5-86.2,15.2l-0.6-0.0 c-15.7-15.3-28.5-18.2-28.5-18.2c37.1-7.9,61.8,3.0,92.3-5.8c25.9-7.5,54.3-23.7,69.6-41.7 C729.5,268.8,729.3,272.3,727.4,275.0z"/><path fill="#438F4F" d="M529.4,378.6c-16.9-6.3-33.8-15.3-46.2-30.9c-51.2,50.7-77.8,21.9-139.1,75.2 c-1.7,1.5-3.9,2.3-6.1,2.3c-1.5,0-3.1-0.4-4.5-1.2c-1.5-0.8-2.7-2.1-3.6-3.6c3.0,1.2,7.2,1.0,12.6-4.4 c11.2-11.3,30.9-37.0,76.1-48.5c45.2-11.5,63.4-38.9,63.4-38.9C494.8,349.4,512.9,367.3,529.4,378.6z"/><path fill="#438F4F" d="M389.8,314.1c-6.9,5.2-13.1,10.3-18.4,15.3c-72.3-0.2-104.7-27.7-127.7-63.5 c-1.0-1.6-1.5-3.4-1.5-5.3c0-0.8,0.1-1.7,0.3-2.5c5.9,9.9,22.3,31.3,58.4,45.4 C344.2,317.5,350.6,304.6,389.8,314.1z"/><path fill="#8FD798" d="M367.9,281.0c-12.0-0.5-29.4,3.6-31.5,0s7.5-8.6,31.5-10.5c24.0-1.8,28.4,5.5,28.4,8.4 C396.3,281.9,385.3,281.8,367.9,281.0z"/><path fill="#8FD798" d="M380.8,331.9c-8.7,9.2-20.8,24.8-17.2,29.1s11.1-7.9,26.2-21.2c15.1-13.2,24.4-15.2,21.2-20.6 S388.3,323.9,380.8,331.9z"/></g></g><g class="rp-picciolo"><g><path fill="#62C374" d="M541.4,169.6c0,0-0.0,0.0-0.0,0.0c-0.7,0.9-21.6,28.7-29.5,74.9 c-1.4,17.6,1.5,56.5-14.8,60.6v0.0c-4.9,1.1-10.4,1.4-17.4,0.4c-24.0-3.2-24.6-15.9-24.6-15.9 c-0.0-0.2-0.0-0.6-0.1-1.3c-0.2-4.9-0.2-21.3,1.9-47.3c5.9-62.2,22.3-86.4,27.2-97.2 c0.5-1.2,1.3-2.3,2.3-3.3c7.2-7.2,24.1-6.2,35.7,0.6c11.2,6.6,18.2,12.2,19.3,22.5 C541.6,165.5,541.6,167.4,541.4,169.6z"/><path fill="#438F4F" d="M541.4,169.6c-1.1,1.5-21.6,29.2-29.5,74.8c-1.4,17.6,1.5,56.5-14.8,60.6v0.0 c-4.9,1.1-10.4,1.4-17.4,0.4c-24.0-3.2-24.6-15.9-24.6-15.9c-0.0-0.2-0.0-0.6-0.1-1.3 c3.4,2.0,9.4,4.0,18.3,2.1c15.3-3.3,12.6-19.8,19.3-56.2c6.6-35.9,22.3-62.8,22.6-63.4 C532.8,177.6,540.7,170.3,541.4,169.6z"/><path fill="#88D591" d="M541.4,169.6c0,0-0.0,0.0-0.0,0.0c-0.4,0.4-10.6,10.4-34.3-2.6 c-24.3-13.4-21.7-22.7-20.6-26.4v-0.0c7.2-7.2,24.1-6.2,35.7,0.6C535.4,148.9,542.7,155.3,541.4,169.6z"/><path fill="#8FD798" d="M479.2,202.2c-3.6,15.3-4.3,26.5-8.5,26.5c-4.1,0-4.6-11.7,0-32.1s10.3-28.6,15.0-27 C490.4,171.2,483.2,185.5,479.2,202.2z"/></g></g></g></svg>`;
// Il Ripasso è uno solo per tutto il percorso: raccoglie gli errori di tutte le zone e si vede sotto ogni banner.
const allenaBox = () => { const n = typeof S === "object" && S.wrong ? dueWrongs().length : 0;
  // come le Missioni: illustrazione, pillola bianca col numero di errori da ripassare, nome
  return `<button class="sfbox albox" data-allena="all" aria-label="Ripasso: ${n} ${n === 1 ? "errore" : "errori"} da ripassare"><span class="sfill">${RIP_ART}</span><span class="mscount">${n}</span><span>Ripasso</span></button>`; };

const curZone = () => { const cur = curStep(); return (STEPS[cur === -1 ? STEPS.length - 1 : cur] || STEPS[0]).zone; };

function openAllena(){
  // tutti gli errori insieme, di qualunque zona; Mito o verità pesca da tutte le lezioni già aperte
  const due = dueWrongs().length, later = wrongs().length - due, rec = (S.lampoBestZ || {}).all || 0;
  const m = modal(`<h2>Ripasso</h2><p class="alsub">Gli errori di tutte le zone</p>
    <button class="alcard" id="alRev" ${due ? "" : "disabled"}><span class="alic rev">${ICON.x.replace("<svg", '<svg width="26" height="26"')}</span><span><b>Ripassa gli errori</b>
      <small>${due ? `${due} ${due === 1 ? "domanda sbagliata ti aspetta" : "domande sbagliate ti aspettano"}.` : later ? `Niente per oggi. ${later} ${later === 1 ? "torna" : "tornano"} nei prossimi giorni.` : "Nessun errore da ripassare."}</small></span></button>
    <button class="alcard" id="alLampo"><span class="alic lampo">${AL_LAMPO}</span><span><b>Mito o verità</b><small>60 secondi di vero o falso a raffica.${rec ? ` Record: ${rec}.` : ""}</small></span></button>
    <button class="btn outline" data-close="1">Chiudi</button>`);
  m.querySelector("#alRev").onclick = () => { m.remove(); startReview(null); };
  m.querySelector("#alLampo").onclick = () => { m.remove(); startLampo(null); };
}
const AL_LAMPO = `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="#fff"/></svg>`;

function startReview(zone){
  const items = dueWrongs(zone).sort((a, b) => a.due - b.due).slice(0, 8).map(w => w.item);
  if (!items.length) return;
  // le domande scritte si riprendono da quelle di oggi, che possono avere testi corretti dopo l'errore
  const today = new Map(STEPS.flatMap(st => [...writtenOf(st), ...(PRACTICE[st.id] || [])]).map(it => [qKey(it), it]));
  items.forEach((it, k) => { const t = today.get(qKey(it)); if (t && t.t === it.t) items[k] = t; });
  L = { i:-1, li:0, step:{ id:"rev", title:"Ripasso", zone: zone || curZone(), items:[] }, items, idx:0, mistakes:0, gained:{}, before:{}, seen:[], replay:true, title:"I tuoi errori", rev:true };
  showItem();
}

/* --- Mito o verità --- */
const LAMPO_S = 60;
let LM = null;
// Solo le caselle già aperte di questa zona
function lampoPool(zone){
  const cur = curStep(), open = STEPS.slice(0, cur === -1 ? STEPS.length : cur + 1).filter(s => !zone || s.zone === zone);
  return open.flatMap(writtenOf).filter(it => it.t === "tf");
}
function startLampo(zone){
  const pool = shuffle(lampoPool(zone));
  if (pool.length < 5) { toast("In questa zona servono più caselle aperte per giocare. Studia ancora un po’."); return; }
  LM = { pool, zone, i: 0, score: 0, miss: [], t0: performance.now(), busy: false, over: false };
  const z = ZONES.find(x => x.id === (zone || curZone())) || ZONES[0];
  app.innerHTML = `<section class="lesson lampo" style="--z:${z.color};--zs:${z.shade}"><div class="sfhud"><button id="quit" aria-label="Esci">${ICON.x}</button><div class="sftime" aria-hidden="true"><i></i><b></b></div><div class="sfsc"><b id="lmSc">0</b><small>giuste</small></div></div>
    <p class="lmwas" aria-live="polite"></p><div class="lmdeck"></div>
    <div class="tf lmbtns"><button class="opt lmno" data-v="false">${ICON.x.replace("<svg", '<svg width="22" height="22"')}Falso</button><button class="opt lmyes" data-v="true">${ICON.check.replace("<svg", '<svg width="22" height="22"')}Vero</button></div>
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
  if (ok) LM.score++; else LM.miss.push(it);
  noteAnswer(ok, it, false);
  document.getElementById("lmSc").textContent = LM.score;
  card.classList.add(ok ? "ok" : "ko");
  card.style.transform = `translateX(${v ? 420 : -420}px) rotate(${v ? 24 : -24}deg)`;
  const was = app.querySelector(".lmwas"); was.classList.remove("show");
  if (!ok) { was.textContent = `Sbagliato, era ${it.a ? "vero" : "falso"}`; void was.offsetWidth; was.classList.add("show"); }
  navigator.vibrate?.(ok ? 8 : [20, 40, 20]);
  setTimeout(() => { if (!LM || LM.over) return; LM.busy = false; LM.i++; lampoCard(); }, 260);
}
// La fine ha la stessa forma delle altre partite (.lres, js/sfida.js). È andata bene se le giuste sono più delle sbagliate:
// Vasanicola contento, titolo verde e coriandoli se è un record; altrimenti triste, come nel Turno da rifare.
const LAMPO_SHOW = 2;   // quanti errori far vedere: gli altri aspettano nel Ripasso
function lampoEnd(){
  LM.over = true;
  const zone = LM.zone, key = zone || "all", rb = (S.lampoBestZ = S.lampoBestZ || {}), sc = LM.score, miss = LM.miss, wr = miss.length, best = rb[key] || 0, rec = sc > best, won = sc > wr;
  if (rec) { rb[key] = sc; save(); }   // record per zona
  LM = null;
  const title = !sc && !wr ? "Ti sei addormentato?" : !won ? "Ci sei cascato" : rec ? "Nuovo record!" : "Leggende smontate!";
  const text = !sc && !wr ? "Un minuto e nessuna risposta: una pianta grassa è più svelta." : !won ? "Consolati, a certe leggende ci crede anche tua zia."
    : wr ? "Le leggende sulle piante con te non attaccano. Quasi mai." : "Nessun errore, ti teniamo d’occhio.";
  const list = [...new Set(miss)].slice(0, LAMPO_SHOW).map(it => `<li><div><b>Era ${it.a ? "vero" : "falso"}</b><small>${esc(it.q)}</small></div></li>`).join("");
  app.innerHTML = `<section class="result lres${won ? "" : " loss"}">${mascot(72, won ? "happy" : "sad")}<div class="kind" style="margin:0">Mito o verità: tempo scaduto</div><h1>${title}</h1><p class="sub">${text}</p>
    ${scoreBar(sc, Math.max(sc, best), `${sc} ${sc === 1 ? "giusta" : "giuste"}, ${wr} ${wr === 1 ? "sbagliata" : "sbagliate"}`, rec ? "il tuo record" : best ? `record ${best}` : "")}
    ${list && `<div class="kl"><div class="kind" style="margin:0">Cosa è andato storto</div><ul class="losslist">${list}</ul></div>`}
    <div class="lresbtns"><button class="btn" id="lmAgain">${won ? "Ancora" : "Riprova"}</button><button class="btn outline" id="lmBack">Torna al percorso</button></div></section>`;
  fitResult(); scrollTo(0, 0); setTimeout(() => fillBars(app), 250);
  if (won) sfx("done");
  celebrate(won && rec);
  document.getElementById("lmBack").onclick = () => render();
  document.getElementById("lmAgain").onclick = () => startLampo(zone);
}

document.addEventListener("click", e => { const b = e.target.closest("[data-allena]"); if (b) { e.stopPropagation(); openAllena(); } }, true);

/* --- Banner della zona fisso + Sfida (a sinistra), Missioni e Ripasso (a destra) sotto (come Duolingo) ---
   C'è UN solo banner, fisso in alto. In mappa ogni zona comincia con un'etichetta ("— Mediterraneo —"):
   quando l'etichetta passa sotto il banner, il banner cambia zona (titolo, testo, colore) e con lui il bottone
   Allenati (gli errori di quella zona). Sotto il banner c'è sempre la stessa pila Sfida + Allenati: non sparisce
   e non viene mai tagliata, perché non appartiene a nessuna zona della mappa. */
function zoneBannerInner(zi){
  const z = ZONES[zi], first = STEPS.findIndex(s => s.zone === z.id), cur = curStep();
  const open = cur === -1 || first <= cur;
  return { open, z, html: `<div class="zone ${open ? "" : "locked"}" data-ztop="${zi}" role="button" tabindex="0" aria-label="Torna all’inizio di ${esc(z.title)}"><div><small>Zona ${zi + 1}</small><h2>${z.title}</h2><p>${open ? z.desc : `Si apre finendo ${ZONES[zi - 1].title}.`}</p></div></div>` };
}
// I due bottoni compaiono solo quando servono:
// - Sfida dopo le prime 3 caselle (prima non sai abbastanza piante per sfidare qualcuno);
// - Ripasso quando, in tutto il percorso, ci sono almeno REV_MIN errori da ripassare oggi: abbastanza per una lezione intera.
const REV_MIN = 5;
// la Sfida si apre col primo Turno di notte superato: è lo stesso gioco, e lì Vasanicola ha già spiegato le regole
const sfidaOpen = () => STEPS.some(s => s.id === "n1") ? S.done.includes("n1") : S.done.length >= 3;
const allenaOpen = () => dueWrongs().length >= REV_MIN;
// Le due pile sotto il banner per la zona zi (vuote se non c'è niente da mostrare):
// a sinistra la Sfida, a destra Missioni e Ripasso, che hanno la stessa forma (illustrazione, pillola, nome)
function sideFor(zi){ return sfidaOpen() ? sfidaBox(!tipSeen("sfida")) : ""; }
function sideRFor(zi){
  return missBox() + (allenaOpen() ? allenaBox() : "");
}
function zoneBanner(){
  const b = zoneBannerInner(0);
  return `<div class="zfix" id="zfix" data-zi="0" style="--z:${b.z.color};--zs:${b.z.shade}"><div class="zfixin">${b.html}</div>
    <div class="pathside" id="pathside">${sideFor(0)}</div><div class="pathside r" id="pathsideR">${sideRFor(0)}</div></div>`;
}
function updatePathSide(){
  const head = document.getElementById("zfix"); if (!head || tab !== "path") return;
  // spazio in cima alla mappa grande quanto il banner, così la prima zona non ci finisce sotto
  // Attenzione: i banner delle zone non sono alti uguali (una zona chiusa ha il testo più corto).
  // Prima la linea del cambio era il fondo del banner e lo spazio in cima seguiva l'altezza del banner:
  // cambiando zona cambiavano tutti e due, la linea si spostava di qualche pixel e, fermandosi proprio lì,
  // il banner tornava alla zona di prima, poi di nuovo a quella dopo... lo sfarfallio.
  // Ora sia lo spazio sia la linea si misurano solo sul banner della prima zona, quindi restano fermi.
  const zin = head.querySelector(".zfixin"), sp = document.querySelector(".zspacer"), cur = +head.dataset.zi;
  if (sp && cur === 0 && sp.offsetHeight !== zin.offsetHeight) sp.style.height = zin.offsetHeight + "px";
  const line = zin.getBoundingClientRect().top + (sp ? sp.offsetHeight : zin.offsetHeight);
  const secs = document.querySelectorAll(".zsec");
  let zi = 0; secs.forEach((s, k) => { if (k && s.getBoundingClientRect().top <= line) zi = k; });
  // un margine di 12px prima di tornare alla zona precedente: se ti fermi esattamente sul confine non balla
  if (zi < cur && secs[cur] && secs[cur].getBoundingClientRect().top <= line + 12) zi = cur;
  if (+head.dataset.zi !== zi) {
    const b = zoneBannerInner(zi);
    head.dataset.zi = zi; head.style.setProperty("--z", b.z.color); head.style.setProperty("--zs", b.z.shade);
    head.querySelector(".zfixin").innerHTML = b.html;
    head.querySelector("#pathside").innerHTML = sideFor(zi);
    head.querySelector("#pathsideR").innerHTML = sideRFor(zi);
    head.querySelector(".zfixin .zone").classList.add("swap");   // piccolo "cambio" del banner
  }
  if (typeof firstTimeSide === "function") firstTimeSide(head);   // fumetto la prima volta che compare un bottone (js/consigli.js)
}
addEventListener("scroll", () => requestAnimationFrame(updatePathSide), { passive: true });
addEventListener("resize", () => requestAnimationFrame(updatePathSide));
