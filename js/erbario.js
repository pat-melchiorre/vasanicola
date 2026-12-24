/* ===================== ERBARIO: IL QUADERNO =====================
   L'erbario non è più una lista: è un quaderno di piante "pressate", diviso in capitoli (le zone del percorso).
   - Ogni pianta è una card pulita: niente nastro, righe o timbri (troppo "appunto appeso"). Il quaderno lo racconta
     il disegno, che parte a matita e si colora. Sotto, i pallini della conoscenza. La data di scoperta è nella scheda.
     Le piante non ancora trovate hanno solo la sagoma a matita.
   - La tavola si colora: la pianta parte come schizzo a matita e si colora dal vaso in su man mano che la conosci
     (le tre barrette). Ogni barretta sblocca un cartellino: Acqua, Dove metterla, Origine.
   - Origine: una mappa del mondo da quaderno con il punto da cui viene la pianta, e perché questo spiega come curarla.
   - Schedina da frigo: quando la conosci del tutto, un'immagine con le regole di cura da salvare o condividere.
   Si carica DOPO app.js: usa le sue funzioni (modal, plantSVG, kOf...) e quelle di esercizi.js (stepPlants, PLACE). */

// Da dove viene ogni pianta: [longitudine, latitudine], nome del posto, e perché questo spiega la cura
const ORIGIN = {
  basilico:   [78, 21, "Asia tropicale (India)", "Viene dai tropici: ama caldo e sole, e sotto i 10 gradi soffre."],
  pothos:     [-149.8, -17.5, "Polinesia francese", "Si arrampica sugli alberi della foresta, all’ombra delle chiome: per questo regge poca luce."],
  sansevieria:[8, 7, "Africa occidentale", "Cresce in zone aride e sassose: le foglie sono serbatoi d’acqua."],
  menta:      [15, 48, "Europa e Mediterraneo", "Nasce lungo fossi e rive umide: vuole terra fresca."],
  olivo:      [36, 34, "Mediterraneo orientale", "Sole cocente, estati secche e terra povera: in vaso vuole proprio questo."],
  rosmarino:  [2, 40, "Mediterraneo", "Cresce sulle scogliere battute dal vento: tanto sole, poca acqua."],
  lavanda:    [5, 44, "Mediterraneo occidentale", "Colline sassose e assolate: terra magra, mai bagnata."],
  ficodindia: [-102, 22, "Messico", "Deserti caldi: le pale accumulano acqua per i mesi secchi."],
  monstera:   [-92, 16, "Messico e America centrale", "Foresta pluviale: si arrampica verso la luce, ama caldo e umidità."],
  calathea:   [-52, -10, "Brasile", "Sottobosco amazzonico: umidità alta, luce filtrata, niente sole diretto."],
  orchidea:   [122, 12, "Filippine e Sud-est asiatico", "Vive aggrappata ai rami: radici all’aria, mai nella terra bagnata."],
  felce:      [-75, 5, "Tropici americani", "Sottobosco umido: senza umidità le fronde seccano."],
  zamioculcas:[36, -5, "Africa orientale", "Lunghe stagioni secche: sotto terra ha rizomi che fanno da riserva d’acqua."],
  spatifillo: [-73, 6, "Colombia e Venezuela", "Sottobosco tropicale: luce filtrata e terra sempre un po’ umida."],
  limone:     [95, 25, "Asia sud-orientale", "Clima caldo e mite: il gelo lo danneggia, il sole lo fa fruttificare."],
  salvia:     [20, 42, "Mediterraneo (Balcani)", "Pendii assolati e secchi: le foglie pelose trattengono l’umidità."],
  tillandsia: [-90, 15, "America centrale e meridionale", "Vive sui rami, senza terra: beve dall’aria e dalla pioggia."],
  ficus:      [92, 25, "India nord-orientale", "Albero gigante della foresta: in casa vuole tanta luce, ma non sole che brucia."],
  geranio:    [22, -33, "Sudafrica", "Zone calde e soleggiate: regge la siccità meglio dell’acqua in eccesso."],
  petunia:    [-58, -30, "Argentina e Brasile", "Praterie assolate: senza sole pieno non fiorisce."],
  ortensia:   [138, 36, "Giappone", "Boschi freschi e umidi: mezz’ombra e tanta acqua d’estate."],
  bouganville:[-43, -22, "Brasile", "Caldo e sole tropicale: fiorisce bene solo in pieno sole."],
  dionea:     [-78, 34.5, "Carolina del Nord e del Sud", "Paludi povere di nutrienti: per questo cattura insetti. Vuole acqua piovana."],
  sarracenia: [-84, 31, "Sud-est degli Stati Uniti", "Torbiere assolate: sole pieno e terra sempre bagnata."],
  drosera:    [19, -34, "Sudafrica", "Terreni umidi e poveri: le goccioline appiccicose catturano piccoli insetti."],
  nepenthes:  [114, 1, "Borneo", "Foresta tropicale umida: senza umidità non fa gli ascidi."],
  alocasia:   [105, 10, "Sud-est asiatico", "Sottobosco caldo e umido: soffre le correnti fredde."],
  fittonia:   [-75, -9, "Perù (Amazzonia)", "Tappezza il suolo della foresta: ombra e umidità alta."],
  maranta:    [-48, -8, "Brasile", "Sottobosco tropicale: la sera chiude le foglie come mani in preghiera."],
  begonia:    [-45, -20, "Brasile", "Foreste umide: ama l’umidità nell’aria, ma non le foglie bagnate."],
  echeveria:  [-99, 19, "Messico", "Altopiani soleggiati: la rosetta di foglie conserva l’acqua."],
  haworthia:  [24, -33, "Sudafrica", "Cresce all’ombra di sassi e cespugli: luce sì, sole cocente no."],
  mammillaria:[-104, 24, "Messico", "Deserti: tanta luce, acqua rarissima."],
  lithops:    [17, -27, "Namibia e Sudafrica", "Deserto: si mimetizza tra i sassi. Beve solo poche settimane l’anno."],
  fenestraria:[16, -27.5, "Namibia meridionale e Namaqualand", "Sabbia e sole fortissimo: vive mezza sepolta, con pochissima acqua e tanta luce."],
  pleiospilos:[24, -33, "Karoo, Sudafrica", "Altopiano secco con piogge rare: le foglie sono serbatoi, l’acqua va data poco."],
  conophytum: [18.5, -30, "Succulent Karoo, tra Sudafrica e Namibia", "Piove d’inverno e l’estate è torrida: per questo d’estate dorme e non beve."],
  lithopsrossa:[15.2, -26.6, "Costa del Namib, Namibia", "Deserto con le nebbie dall’oceano: tira avanti con pochissima acqua."],
  gardenia:   [112, 24, "Cina meridionale", "Boschi caldi e umidi: terra acida e luce senza sole forte."],
  kumquat:    [114, 27, "Cina meridionale", "Agrume rustico: regge il freddo meglio del limone."],
  cephalotus: [117, -34.5, "Australia sud-occidentale", "Paludi costiere: terra umida e tanta luce."],
  vanda:      [100, 15, "Sud-est asiatico", "Appesa ai rami nel caldo umido: radici all’aria, nessun vaso."]
};

// Continenti disegnati a mano (longitudine, latitudine): una mappa da quaderno, non un atlante
const LANDS = [
  [[-168,66],[-160,71],[-140,70],[-125,72],[-95,75],[-80,72],[-65,60],[-55,52],[-67,45],[-75,38],[-81,31],[-80,25],[-90,29],[-97,26],[-97,20],[-90,16],[-83,10],[-79,8],[-87,13],[-95,16],[-105,20],[-110,23],[-115,30],[-118,34],[-124,40],[-124,48],[-135,58],[-150,60],[-165,60]],
  [[-55,60],[-45,60],[-20,70],[-20,80],[-40,83],[-60,80],[-70,77],[-55,70]],
  [[-80,8],[-72,12],[-62,10],[-50,2],[-35,-5],[-38,-13],[-41,-22],[-48,-27],[-53,-34],[-58,-39],[-65,-42],[-68,-50],[-70,-55],[-75,-50],[-73,-40],[-71,-30],[-70,-18],[-76,-14],[-81,-6],[-80,0],[-78,5]],
  [[-9,37],[-9,43],[-2,44],[-5,48],[2,51],[8,54],[6,58],[11,59],[5,62],[14,67],[25,71],[40,68],[55,70],[70,73],[90,76],[110,77],[130,72],[150,71],[170,70],[180,67],[178,63],[160,60],[155,55],[142,52],[140,46],[133,42],[129,35],[122,40],[120,32],[121,28],[117,23],[108,21],[106,17],[109,12],[105,9],[100,13],[103,2],[100,6],[98,9],[98,16],[94,17],[91,22],[87,21],[80,15],[77,8],[73,17],[70,22],[66,25],[57,25],[56,22],[52,17],[44,12],[42,15],[38,22],[35,28],[32,31],[35,36],[28,37],[27,40],[23,40],[22,37],[20,39],[19,42],[13,45],[12,44],[16,41],[15,38],[12,42],[9,44],[4,43],[3,42],[0,39],[-1,37],[-5,36]],
  [[-17,21],[-17,15],[-13,9],[-8,5],[0,5],[8,4],[10,0],[12,-6],[13,-12],[12,-18],[15,-27],[18,-34],[22,-34],[28,-33],[32,-28],[35,-23],[40,-15],[40,-10],[39,-5],[42,0],[51,11],[44,11],[39,17],[35,24],[33,31],[25,32],[20,31],[10,33],[11,37],[3,37],[-5,36],[-10,30],[-13,27]],
  [[44,-25],[47,-25],[50,-15],[49,-12],[45,-16]],
  [[114,-22],[115,-34],[124,-34],[132,-32],[138,-35],[141,-38],[147,-38],[150,-37],[153,-30],[153,-25],[146,-19],[142,-11],[136,-12],[131,-12],[126,-14],[122,-18]],
  [[109,2],[111,-3],[116,-4],[119,1],[117,7],[113,3]], [[95,5],[98,4],[106,-6],[104,-6],[96,2]], [[130,31],[135,34],[140,36],[142,40],[141,45],[139,38],[133,35]],
  [[-5,50],[1,51],[0,53],[-3,58],[-5,58],[-4,54]], [[131,-1],[141,-3],[150,-10],[141,-9],[135,-4]], [[120,18],[122,14],[126,7],[122,7],[120,14]], [[172,-35],[178,-38],[174,-41],[168,-46],[171,-42]]
];
const mapXY = ([lon, lat]) => [lon + 180, 90 - lat];
const LAND_D = LANDS.map(poly => "M" + poly.map(p => mapXY(p).map(v => v.toFixed(0)).join(" ")).join("L") + "Z").join("");
function originMap(id, w = 300, pin = true){
  const o = ORIGIN[id]; if (!o) return "";
  const [x, y] = mapXY(o);
  return `<svg class="omap" viewBox="0 12 360 150" width="${w}" role="img" aria-label="Mappa: ${o[2]}">
    <path class="oland" d="${LAND_D}" stroke-width=".8" stroke-linejoin="round"/>
    ${pin ? `<circle class="opulse" cx="${x}" cy="${y}" r="9"/><circle class="opin" cx="${x}" cy="${y}" r="3.6" stroke-width="1.4"/>` : ""}</svg>`;
}

// I capitoli del quaderno: la zona in cui la pianta compare per la prima volta nel percorso
function chapters(){
  const seen = new Set(), out = [];
  ZONES.forEach(z => { const ids = [];
    STEPS.filter(s => s.zone === z.id).forEach(s => stepPlants(s).forEach(p => { if (!seen.has(p)) { seen.add(p); ids.push(p); } }));
    if (ids.length) out.push({ z, ids }); });
  const rest = Object.keys(PLANTS).filter(p => !seen.has(p) && !isRare(p));   // le rare hanno le loro sezioni per famiglia
  if (rest.length) out.push({ z: { id:"x", title:"Fuori dal percorso", color:"#8A7F6B", shade:"#6B6252" }, ids: rest });
  return out;
}
const MESI = ["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"];
const stampOf = id => { const t = S.discAt && S.discAt[id]; if (!t) return "Trovata"; const d = new Date(t); return `${d.getDate()} ${MESI[d.getMonth()]}`; };
// La tavola della pianta (a colori: nel quaderno entrano solo le piante conosciute del tutto)
const plate = (id, size) => `<div class="plate">${plantSVG(id, size)}</div>`;

function renderErbario(){
  // nel quaderno contano solo le piante conosciute del tutto (tre barrette)
  const all = Object.keys(PLANTS).filter(id => !isRare(id)), tot = all.length, max = RULES.knowledgeMax, found = all.filter(id => kOf(id) >= max).length;
  const caps = chapters().map(({ z, ids }, n) => `<div class="nbchap"><h2><small>Capitolo ${n + 1}</small>${esc(z.title)}</h2><div class="nbgrid">${ids.map(id => {
    // Finché non la conosci del tutto la pagina resta chiusa, come quelle ancora da scoprire, e non si apre
    if (kOf(id) < max) return `<div class="nbpage nbempty" aria-label="Pianta non ancora scoperta"><div class="nbart"><div class="nbsil">${plantSVG(id, 72)}</div></div><span class="nbname">Da scoprire</span></div>`;
    return `<button class="nbpage full" data-card="${id}" aria-label="${PLANTS[id].name}"><div class="nbart">${plate(id, 76)}</div><span class="nbname">${PLANTS[id].name}</span>${kBars(max)}</button>`; }).join("")}</div></div>`).join("");
  return `<section class="sec nb"><div class="sechead"><h1>Erbario</h1><span class="pill leafp" aria-label="${found} piante su ${tot} nel quaderno">${found}/${tot}${ILL.sprout}</span></div>${caps}${famChapters()}</section>`;
}

/* Le famiglie delle ricerche: una sezione ciascuna, come le zone. Le piante non ancora trovate sono sagome;
   il seme misterioso compare solo quando l'hai visto germogliare. Sotto ogni pianta il livello di conoscenza (1-4, sale coi doppioni). */
const rareDots = id => `<span class="rlv" role="img" aria-label="Conoscenza ${S.rare[id]} su ${RARE_MAX}">${Array.from({ length: RARE_MAX }, (_, i) => `<i class="${i < S.rare[id] ? "on" : ""}"></i>`).join("")}</span>`;
function famChapters(){
  S.rare = S.rare || {};
  return Object.entries(FAMS).map(([fam, F]) => {
    // il misterioso entra nel quaderno quando germoglia
    if (!S.rare[F.mystery] && S.garden.some(g => g.plant === F.mystery && stageOf(g) !== "seme")) {
      S.rare[F.mystery] = 1; S.knowledge[F.mystery] = RULES.knowledgeMax;
      if (!S.discovered.includes(F.mystery)) { S.discovered.push(F.mystery); (S.discAt = S.discAt || {})[F.mystery] = now(); }
      save();
    }
    const ids = famPlants(fam), got = ids.filter(id => S.rare[id]).length, done = !!(S.fams && S.fams[fam]);
    const page = id => S.rare[id]
      ? `<button class="nbpage full" data-card="${id}" aria-label="${PLANTS[id].name}"><div class="nbart">${plate(id, 76)}</div><span class="nbname">${PLANTS[id].name}</span>${rareDots(id)}</button>`
      : `<div class="nbpage nbempty" aria-label="Pianta non ancora trovata"><div class="nbart"><div class="nbsil">${plantSVG(id, 72)}</div></div><span class="nbname">Da trovare</span></div>`;
    const mys = S.rare[F.mystery] ? page(F.mystery) : done ? `<div class="nbpage nbempty nbmys" aria-label="Seme misterioso"><div class="nbart"><span>?</span></div><span class="nbname">Da far germogliare</span></div>` : "";
    return `<div class="nbchap fam"><h2><small>Famiglia · ${got} su ${ids.length}</small>${esc(F.name)}${done ? '<span class="fbadge">Completa</span>' : ""}</h2>
      <div class="nbgrid">${ids.map(page).join("")}${mys}</div></div>`;
  }).join("");
}

// Riquadro della pianta nella scheda: tutte le piante con lo stesso riquadro (la più larga e la più alta ci stanno
// senza tagli), così vaso e pianta stanno sempre nello stesso punto e alla stessa scala
const NB_VB = [0, -12, 120, 144];
const nbPlant = (id, w) => plantSVG(id, w).replace(/width="[^"]*" height="[^"]*" viewBox="[^"]*"/,
  `width="${w}" height="${Math.round(w * NB_VB[3] / NB_VB[2])}" viewBox="${NB_VB.join(" ")}"`);
// Appunti: si segnano passando le caselle del percorso in cui compare la pianta (tutti, a fine percorso).
// Le rare li sbloccano coi doppioni dei semi.
function notesOf(id){
  const n = PLANTS[id].facts.length;
  if (isRare(id)) return Math.min(n, S.rare[id] || 1);
  const steps = STEPS.filter(s => stepPlants(s).includes(id)), done = steps.filter(s => S.done.includes(s.id)).length;
  return steps.length ? Math.max(1, Math.ceil(done / steps.length * n)) : n;
}
// "Il basilico", "la menta", "l’olivo": per la CTA di condivisione
const theName = id => artOf(id) + PLANTS[id].name.charAt(0).toLowerCase() + PLANTS[id].name.slice(1);

function openCard(id){
  if (kOf(id) < RULES.knowledgeMax) return;   // pagine chiuse finché la pianta non è conosciuta del tutto
  sfx("page");
  const p = PLANTS[id], k = kOf(id), o = ORIGIN[id], c = p.care, rare = isRare(id), shown = notesOf(id);
  const [sci, aka] = p.sci.split(", ");
  // un riquadro che si scopre a un certo grado di conoscenza: prima è il solito tratteggio
  const box = (need, cls, html, title) => k >= need ? `<div class="nbbox ${cls}">${html}</div>`
    : `<div class="nbbox off"><div><b>${title}</b><p>Lo scopri conoscendola meglio.</p></div></div>`;
  const spots = typeof PLACE !== "undefined" && PLACE[id] ? PLACE[id].map(s => SPOTS[s]) : null;
  const water = box(1, "water", `${ICON.drop}<div><b>Acqua</b><p>${esc(c.rule)}</p></div>`, "Acqua");
  const place = box(2, "place", spots ? `<svg viewBox="0 0 32 32" aria-hidden="true">${spots[0].ic}</svg><div><b>Dove metterla</b><p>${spots.map((s, i) => i ? s.t.toLowerCase() : s.t).join(" oppure ")}</p></div>`
    : `<div><b>Dove metterla</b><p>${p.indoor ? "In casa" : "All’aperto"}</p></div>`, "Dove metterla");
  const orig = !o ? "" : k >= 3 ? `<div class="nbbox orig"><div><b>Origine: ${o[2]}</b>${originMap(id)}<p>${esc(o[3])}</p></div></div>`
    : `<div class="nbbox off orig"><div><b>Origine</b><div class="omapwrap">${originMap(id, 300, false)}<span>?</span></div><p>Lo scopri conoscendola meglio.</p></div></div>`;
  // gli appunti sono post-it come quelli della to do list (postIt in missioni.js), ma grigi e col testo al centro
  const notes = p.facts.map((f, i) => `<div class="pit note${i < shown ? "" : " off"}" role="listitem" style="--pr:${PI_ROT[i % PI_ROT.length]}deg">
    <div class="ptop"><span>Appunto #${i + 1}</span></div><div class="pbody"><p>${i < shown ? esc(f) : rare ? "Trova un altro seme di questa pianta per segnartelo." : "Te lo segni andando avanti nel percorso."}</p></div></div>`).join("");
  const m = modal(`<div class="nbsheet">
    <div class="nbhead"><div class="nbplant">${nbPlant(id, 132)}</div>
      <div class="nbinfo"><h2>${p.name}</h2><p class="nbsci">${sci}${aka ? `<br>${aka.charAt(0).toUpperCase() + aka.slice(1)}` : ""}</p></div></div>
    ${titleBox(id)}
    <div class="nbpaper">
      <div class="nbpair">${water}${place}</div>
      ${orig}
      <div class="kind">Appunti</div>
      <div class="fcar" role="list" aria-label="Appunti">${notes}</div>
      <div class="fdots" aria-hidden="true">${p.facts.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div></div>
    <button class="btn" id="fridge">Condividi ${theName(id)}</button><button class="btn ghost" data-close="1">Chiudi</button></div>`);
  m.classList.add("nbmodal");
  m.querySelector(".nbplant svg").classList.add("reveal");   // la pianta compare come se venisse disegnata
  m.querySelector("#fridge").addEventListener("click", () => fridgeCard(id));
  const car = m.querySelector(".fcar"), dots = m.querySelectorAll(".fdots i");
  car.addEventListener("scroll", () => { const k2 = Math.round(car.scrollLeft / (car.firstElementChild.offsetWidth + parseFloat(getComputedStyle(car).columnGap))); dots.forEach((d, i) => d.classList.toggle("on", i === k2)); }, { passive:true });
}

// --- Schedina da frigo: un'immagine 1080×1350 disegnata su canvas, da condividere o salvare ---
async function fridgeCard(id){
  const p = PLANTS[id], c = p.care, o = ORIGIN[id];
  const where = typeof PLACE !== "undefined" && PLACE[id] ? PLACE[id].map((s, i) => i ? SPOTS[s].t.toLowerCase() : SPOTS[s].t).join(" oppure ") : (p.indoor ? "In casa" : "All’aperto");
  const W = 1080, H = 1350, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const x = cv.getContext("2d");
  // carta, righe, nastro
  x.fillStyle = "#F1F8E9"; x.fillRect(0, 0, W, H);   // i colori dell'app (--surface, --surface-2, --ink, --leaf)
  x.fillStyle = "#E3F1D3"; x.beginPath(); x.arc(270, 330, 235, 0, Math.PI * 2); x.fill();
  // pianta (SVG → immagine)
  const img = new Image(), svg = plantSVG(id, 420).replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
  await new Promise(r => { img.onload = r; img.onerror = r; img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); });
  x.drawImage(img, 60, 120, 420, 420);
  const F = getComputedStyle(document.body).getPropertyValue("--display").trim() || "sans-serif", B = getComputedStyle(document.body).fontFamily;
  x.fillStyle = "#173B26"; x.font = `700 76px ${F}`; x.fillText(p.name, 500, 300);
  x.fillStyle = "#4D6B57"; x.font = `italic 34px ${B}`; x.fillText(p.sci, 500, 352);
  if (o) { x.font = `600 30px ${B}`; x.fillText("Da: " + o[2], 500, 420); }
  // righe della scheda
  const rows = [["💧 Acqua", c.rule], ["☀️ Dove metterla", where], ["🖐️ Quando annaffiare", c.wetTip], ["⏳ Quanto regge", c.dryTip]];
  const wrap = (t, mw) => { const w = String(t).split(" "), out = []; let l = ""; w.forEach(s => { const tt = l ? l + " " + s : s; if (x.measureText(tt).width > mw) { out.push(l); l = s; } else l = tt; }); if (l) out.push(l); return out; };
  let y = 640;
  rows.forEach(([h, t]) => { x.fillStyle = "#1F7A44"; x.font = `700 40px ${B}`; x.fillText(h, 80, y); y += 52;
    x.fillStyle = "#173B26"; x.font = `400 36px ${B}`; wrap(t, W - 160).forEach(l => { x.fillText(l, 80, y); y += 48; }); y += 30; });
  x.fillStyle = "#2F9E55"; x.font = `700 30px ${F}`; x.fillText("Vasanicola", 80, H - 60);
  const blob = await new Promise(r => cv.toBlob(r, "image/png")), file = new File([blob], `schedina-${id}.png`, { type:"image/png" });
  try { if (navigator.canShare && navigator.canShare({ files:[file] })) { await navigator.share({ files:[file], title:`Schedina: ${p.name}` }); return; } } catch (e) { if (e.name === "AbortError") return; }
  const url = URL.createObjectURL(blob);
  const mm = modal(`<h2>Schedina da frigo</h2><img src="${url}" alt="Schedina di cura: ${p.name}" style="width:100%;border-radius:14px;border:2px solid var(--line)"><a class="btn" href="${url}" download="schedina-${id}.png" style="margin-top:var(--s-3);text-align:center;text-decoration:none">Salva l’immagine</a><button class="btn ghost" data-close="1" style="margin-top:var(--s-2)">Chiudi</button>`);
  mm.addEventListener("click", e => { if (e.target.closest("[data-close]")) setTimeout(() => URL.revokeObjectURL(url), 1000); });
}
