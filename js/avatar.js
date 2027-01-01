/* --- Avatar del profilo ---
   Si sceglie tra le piante che hai scoperto (più Vasanicola, quello di partenza). Ogni pianta ha un carattere:
   un titolo e due righe, costruiti su com'è davvero e su come la vede la gente, così uno ci si rispecchia.
   c: [sfondo, bordo] del cerchio, presi dai toni della pianta (il fiore, il frutto o le foglie che la fanno riconoscere).
   Si salva in S.profile.avatar (null = Vasanicola). */
const AVATARS = {
  vasanicola:  { t:"L’originale", d:"Basilico abruzzese, ottimista di professione. Ha visto morire un sacco di piante sui davanzali e ha deciso di restare lo stesso.", c:["#e9f6e6", "#cfe9c8"] },
  basilico:    { t:"Il melodrammatico", d:"Al sole e con l’acqua giusta è il re della cucina. Basta una giornata storta e si affloscia come se fosse la fine. Poi si riprende, sempre.", c:["#e6f5dc", "#bfe3a8"] },
  pothos:      { t:"Quello che va d’accordo con tutti", d:"Poca luce, acqua quando capita, attenzioni zero: cresce lo stesso e arriva fino alla libreria. Il coinquilino che non si lamenta mai.", c:["#eef6d6", "#cfe39a"] },
  sansevieria: { t:"L’indistruttibile", d:"Sta dritta, non chiede niente e ti sopravvive. L’unico modo per farla fuori è annaffiarla troppo, cioè volerle bene nel modo sbagliato.", c:["#e6efdc", "#bdd2a0"] },
  menta:       { t:"L’invadente simpatica", d:"Le dai un vaso e se lo prende tutto, poi punta quello accanto. Energia infinita, e lascia il suo profumo addosso a chiunque la sfiori.", c:["#dcf5ea", "#a6e0c6"] },
  olivo:       { t:"Il saggio", d:"Cresce piano, vive secoli e non si scompone per due settimane di siccità. Parla poco, e quando parla ha ragione.", c:["#eef1e4", "#cfd6b4"] },
  rosmarino:   { t:"Il mediterraneo testardo", d:"Sole, vento, terra povera: più lo tratti male, meglio sta. Le premure in eccesso, tipo l’acqua tutti i giorni, lo offendono a morte.", c:["#e8ecf7", "#c2cbe8"] },
  lavanda:     { t:"La calma apparente", d:"Profuma di relax, ma su sole pieno e zero ristagni non fa sconti. Rilassata fuori, rigidissima sulle regole.", c:["#efe8fa", "#cdbdf0"] },
  ficodindia:  { t:"Il duro dal cuore dolce", d:"Fuori spine ovunque. Dentro frutti dolcissimi, che però ti devi meritare con i guanti.", c:["#fde7e2", "#f3b3a6"] },
  monstera:    { t:"La protagonista", d:"Foglie enormi, bucate apposta per farsi notare. Si prende mezzo salotto e ti fa sentire un influencer d’interni.", c:["#dff0e4", "#a9d4b6"] },
  calathea:    { t:"La sensibile", d:"Acqua del rubinetto? Offesa. Aria secca? Offesa. Ti fa capire che ha qualcosa accartocciando le foglie, e non te lo dice due volte.", c:["#f6e6ef", "#e2b8cf"] },
  orchidea:    { t:"L’elegante incompresa", d:"Tutti la credono difficilissima. Vuole solo tre cose: luce, poca acqua e che la smetti di affogarla.", c:["#fde6f1", "#f6b8d7"] },
  felce:       { t:"La vintage", d:"Stava già a casa di tua nonna e ci starà anche quando il nonno sarai tu. Ama l’umidità e odia chi tiene il termosifone al massimo.", c:["#e2f2df", "#b4dcab"] },
  zamioculcas: { t:"La minimalista", d:"Lucida, ordinata, sopravvive anche in un ufficio senza finestre. Si nutre di poca acqua e della tua sbadataggine.", c:["#e0eee2", "#a9cdb0"] },
  spatifillo:  { t:"La drama queen", d:"Se ha sete crolla sul vaso come se fosse finita. Un bicchiere d’acqua dopo è di nuovo in piedi, come se niente fosse.", c:["#f1f5f0", "#d5e2d4"] },
  limone:      { t:"Il solare", d:"Vuole sole, terra buona e attenzioni costanti. In cambio ti dà fiori che profumano tutta la casa e limoni veri, non quelli del supermercato.", c:["#fff6cc", "#f3dc6b"] },
  salvia:      { t:"La saggia di cucina", d:"Foglie morbide, profumo serio, carattere tranquillo. Le basta il sole e niente acqua in più: il tipo che dà sempre il consiglio giusto.", c:["#e9efe7", "#c5d3c0"] },
  tillandsia:  { t:"La libera", d:"Niente vaso, niente terra, niente impegni. Vive appesa dove capita e beve dall’aria, ma uno spruzzo ogni tanto non lo rifiuta.", c:["#eaf1ee", "#c3d8cf"] },
  ficus:       { t:"Lo sciccoso", d:"Foglie grandi e lucide come una giacca appena stirata. Odia i traslochi: lo sposti di un metro e per protesta molla qualche foglia.", c:["#ece4ea", "#cdb6c6"] },
  geranio:     { t:"L’estroverso da balcone", d:"Colori sparati, fiori a raffica, sole a picco: più c’è casino in strada, più è contento. Il re dei balconi di tutta Italia.", c:["#fde4e4", "#f4a9a9"] },
  petunia:     { t:"La festaiola", d:"Cascate di fiori per tutta l’estate, purché tu le tolga quelli appassiti. Vive al massimo e si stanca prima dell’autunno.", c:["#f6e3f6", "#e0aee0"] },
  ortensia:    { t:"La lunatica", d:"Cambia colore a seconda della terra in cui la metti: rosa, blu, viola. Beve tantissimo e non lo nasconde.", c:["#e3ecfb", "#b3c8f0"] },
  bouganville: { t:"La vacanziera", d:"Sembra sempre in villeggiatura, anche su un balcone in città. Odia il freddo e fiorisce di più quando la lasci un po’ a secco.", c:["#fbe2f0", "#efa6cf"] },
  dionea:      { t:"La permalosa", d:"Ogni trappola si chiude poche volte, poi si stanca. Toccarla per gioco la sfinisce: lasciala mangiare in pace.", c:["#fde5e3", "#efaaa3"] },
  sarracenia:  { t:"La paziente", d:"Trombe alte e aperte, aspetta che siano le prede a cascarci dentro. Acqua piovana e piedi sempre bagnati, e non si discute.", c:["#f5ecdc", "#dfc38f"] },
  drosera:     { t:"La gentile pericolosa", d:"Sembra coperta di rugiada, luccica e ti viene voglia di toccarla. Ecco, è esattamente così che frega gli insetti.", c:["#fce8ec", "#f0b3c0"] },
  nepenthes:   { t:"La sofisticata", d:"Anfore appese come gioielli, ognuna con il suo coperchio. Vuole caldo, umidità e un minimo di classe.", c:["#f6eadf", "#e2bf9b"] },
  alocasia:    { t:"La diva", d:"Foglie a scudo, venature che sembrano disegnate a mano. Spesso perde una foglia quando ne fa una nuova, e ogni volta pensi che stia morendo.", c:["#e3ebe6", "#b1c6b9"] },
  fittonia:    { t:"La svenevole", d:"Ha sete e collassa sul vaso come in un film. Le dai acqua e in un’ora è di nuovo in piedi a far finta di niente.", c:["#fbe7ee", "#efb6c8"] },
  maranta:     { t:"La spirituale", d:"La sera chiude le foglie come mani in preghiera, la mattina le riapre. Ha i suoi riti, e guai a chi li disturba.", c:["#f7e7e4", "#e6b9b0"] },
  begonia:     { t:"La stilosa", d:"Pois bianchi sopra, rosso sotto. Non passa inosservata, e lo sa benissimo.", c:["#fbe4e6", "#eeaab2"] },
  echeveria:   { t:"La composta", d:"Una rosa di pietra sempre in ordine. Chiede sole, poca acqua e di non bagnarle il centro, grazie.", c:["#e9eff4", "#c3d3e2"] },
  haworthia:   { t:"La timida", d:"Piccola, a strisce, sta bene anche in un angolo poco luminoso. Non si lamenta, cresce piano, non disturba.", c:["#e7efe5", "#bfd2b8"] },
  mammillaria: { t:"La coccolona pungente", d:"Un cuscino tondo che sembra morbido. Non lo è. In primavera però ti fa una coroncina di fiori.", c:["#fbe9f1", "#f0bcd3"] },
  lithops:     { t:"L’introverso estremo", d:"Si traveste da sasso per non farsi notare. Beve pochissimo, e se gli dai troppe attenzioni, letteralmente, scoppia.", c:["#f3ece1", "#dccbb0"] },
  gardenia:    { t:"La raffinata esigente", d:"Profumo che riempie la casa, fiori bianchi perfetti. Ma basta un’acqua calcarea o uno spiffero e ti fa cadere i boccioli in faccia.", c:["#eef4ec", "#cfdfca"] },
  kumquat:     { t:"Il piccolo ottimista", d:"Mini agrume, mini alberello, frutti che si mangiano con tutta la buccia. Pensa in piccolo, ma rende tantissimo.", c:["#ffead6", "#f6bf86"] },
  cephalotus:  { t:"Il riservato", d:"Anfore minuscole, cresce lento e in natura vive solo in un angolo d’Australia. Non è per tutti, e lo sa.", c:["#f4e5e1", "#ddb2a8"] },
  vanda:       { t:"La ribelle", d:"Niente vaso, niente terra: radici al vento e fiori enormi. Vive come vuole lei, e vuole tantissima acqua.", c:["#efe5fa", "#cdb3f0"] },
  ciclamino:   { t:"L’invernale", d:"Dà il meglio quando fuori fa freddo e gli altri sono a letto. D’estate sparisce, e non risponde ai messaggi.", c:["#fbe3ee", "#eeb0cb"] },
  viola:       { t:"La pensierosa", d:"Ha una faccia, e di solito è perplessa. La notte gela, la mattina è di nuovo in piedi come se niente fosse.", c:["#ece4fa", "#c6b3ee"] },
  pinguicula:  { t:"L’appiccicosa", d:"Sembra un’insalata condita. Chi si avvicina troppo resta, e non per scelta.", c:["#eff6d9", "#cfe09c"] },
  utricularia: { t:"L’insospettabile", d:"Fiorellini a forma di coniglio, modi gentili. Sotto terra ha centinaia di aspirapolvere accesi.", c:["#f1eefb", "#cfc6ee"] },
  anthurium:   { t:"Il lucidato", d:"Sempre perfetto, così tanto che gli chiedono se è finto. È vero, e ci tiene a dirlo.", c:["#fde3e1", "#f0a9a4"] },
  stella:      { t:"La stagionale", d:"A dicembre la vogliono tutti, a gennaio nessuno. Con un po’ di buio e di pazienza torna più rossa di prima.", c:["#fde6e0", "#eeb3a4"] },
  giada:       { t:"La risparmiatrice", d:"Mette da parte tutto, soprattutto l’acqua. Dicono che porti soldi, lei intanto i suoi non li spende.", c:["#e4f1e4", "#b2d3b0"] },
  rosario:     { t:"Il capellone", d:"Lascia crescere i fili finché toccano terra, e guai a chi glieli pettina. Di parrucchiere ne vede uno l’anno.", c:["#e9f3e0", "#bdd8a4"] },
  platicerio:  { t:"Il trofeo", d:"Ha le corna e sta appeso al muro. Però è una felce, e non ha mai fatto male a nessuno.", c:["#e6efe9", "#b4cdbd"] },
  olmo:        { t:"Il piccolo maestro", d:"Un albero intero in quattro dita di terra. Ti insegna la pazienza, e ti boccia se salti un giorno d’agosto.", c:["#f0ebdf", "#d2c29c"] },
  fenestraria: { t:"Quella che si nasconde", d:"Vive quasi tutta sotto la sabbia e prende la luce dalle finestrelle in cima. Introversa, ma con le idee chiare.", c:["#eef3e4", "#cbdaa7"] },
  pleiospilos: { t:"Il sasso spaccato", d:"Due foglie grosse come un sasso aperto a metà. Poco espansivo, ma quando fiorisce il fiore è più grande di lui.", c:["#eceee9", "#c9cfc3"] },
  conophytum:  { t:"Il pisolone", d:"D’estate si chiude nella sua buccia secca e dorme. Si sveglia col fresco, come tutti quelli che odiano agosto.", c:["#e6f2df", "#b9d8a6"] },
  titanopsis:  { t:"La mimetica", d:"Si traveste da pezzo di calcare e le riesce benissimo. La noti solo quando fiorisce.", c:["#eef0ea", "#c3cdc2"] },
  lithopsrossa:{ t:"Il sasso che arrossisce", d:"Stesso carattere schivo del lithops, ma rosso. Ci ha messo anni a farsi trovare, e un po’ se la tira.", c:["#fbe3e0", "#e9aaa2"] },
};
const avatarId = () => { const a = S.profile?.avatar; return a && AVATARS[a] && S.discovered.includes(a) ? a : "vasanicola"; };
const avColors = id => (AVATARS[id] || AVATARS.vasanicola).c;
const avName = id => id === "vasanicola" ? "Vasanicola" : PLANTS[id].name;
// Il disegno dentro il cerchio: la mascotte, o la pianta con il suo vaso. Tutte le piante hanno la STESSA inquadratura
// (AV_BOX), così il vaso è grande uguale e sta alla stessa altezza in ogni cerchio: se ne vede il bordo e poco più.
// La pianta quindi ha la sua grandezza vera: il lithops resta piccolo, la monstera tocca i bordi.
// Chi non sta nella terra (la tillandsia sul legno) ha la base più in basso: la sua inquadratura scende di quanto serve.
const AV_BOX = { side: 100, rim: .87 };   // lato del quadrato; dove cade il bordo del vaso (86), da 0 in cima a 1 in fondo
const avatarArt = (id, size) => {
  if (id === "vasanicola") return mascot(size * .82);
  const fl = typeof FLORA !== "undefined" && FLORA[id], base = (fl && fl.baseY) || 86, { side, rim } = AV_BOX;
  const vb = `${60 - side / 2} ${base - rim * side} ${side} ${side}`;
  return `<span class="avfit">${plantSVG(id, size, "sana", "adulta").replace(new RegExp(`<svg width="([\\d.]+)" height="[\\d.]+" viewBox="${PLANT_VB}"`), `<svg width="$1" height="$1" viewBox="${vb}" data-fit="1"`)}</span>`;
};

// Stringe il disegno della pianta attorno a quello che c'è davvero (ogni pianta occupa il suo riquadro in modo diverso):
// un quadrato centrato sulla pianta, con un po' d'aria, così sta bene nel cerchio sia la felce larga sia il lithops basso.
function fitAvatars(root = document){
  root.querySelectorAll(".avfit svg:not([data-fit])").forEach(svg => {
    // misuro solo la pianta (i gruppi .leaves), non il vaso: così la posizione nel cerchio è la stessa di quando il vaso non c'era
    let b; try {
      const parts = [...svg.querySelectorAll(".leaves")].map(g => g.getBBox()).filter(r => r.width);
      if (!parts.length) b = svg.getBBox();
      else { const x0 = Math.min(...parts.map(r => r.x)), y0 = Math.min(...parts.map(r => r.y));
        b = { x: x0, y: y0, width: Math.max(...parts.map(r => r.x + r.width)) - x0, height: Math.max(...parts.map(r => r.y + r.height)) - y0 }; }
    } catch (e) { return; }
    if (!b || !b.width) return;
    const side = Math.max(b.width, b.height) * 1.18, cx = b.x + b.width / 2, cy = b.y + b.height / 2;
    svg.setAttribute("viewBox", `${(cx - side / 2).toFixed(1)} ${(cy - side / 2).toFixed(1)} ${side.toFixed(1)} ${side.toFixed(1)}`);
    svg.setAttribute("height", svg.getAttribute("width")); svg.dataset.fit = 1;
  });
}

// Il cerchio del profilo: tocchi e scegli
function avatarCircle(){
  const id = avatarId(), [bg, bd] = avColors(id);
  return `<button class="pavatar" data-prof="avatar" aria-label="Avatar: ${esc(avName(id))}. Cambia"><span class="avin" style="--avbg:${bg};--avbd:${bd}">${avatarArt(id, 84)}</span><span class="avedit" aria-hidden="true">${AV_PEN}</span></button>`;
}
const AV_PEN = `<svg viewBox="0 0 24 24" width="16" height="16"><path d="M4 20l1-4.2L15.6 5.2a2 2 0 0 1 2.8 0l.4.4a2 2 0 0 1 0 2.8L8.2 19 4 20z" fill="currentColor"/></svg>`;

function openAvatar(){
  let pick = avatarId();
  const known = ["vasanicola", ...Object.keys(PLANTS).filter(id => AVATARS[id] && S.discovered.includes(id))];
  const locked = Object.keys(PLANTS).filter(id => AVATARS[id] && !S.discovered.includes(id) && !PLANTS[id].mystery);
  const cell = id => { const [bg, bd] = avColors(id);
    return `<button class="avcell${id === pick ? " on" : ""}" data-av="${id}" style="--avbg:${bg};--avbd:${bd}" aria-pressed="${id === pick}" aria-label="${esc(avName(id))}">${avatarArt(id, 56)}</button>`; };
  const preview = id => { const A = AVATARS[id], [bg, bd] = avColors(id);
    return `<div class="avbig" style="--avbg:${bg};--avbd:${bd}">${avatarArt(id, 96)}</div><div class="avtxt"><small>${esc(avName(id))}</small><b>${esc(A.t)}</b><p>${esc(A.d)}</p></div>`; };
  const m = modal(`<h2>Il tuo avatar</h2><p class="pnote">Scegli la pianta in cui ti rivedi. Ne sblocchi altre andando avanti nel percorso.</p>
    <div class="avprev" aria-live="polite">${preview(pick)}</div>
    <div class="avgrid">${known.map(cell).join("")}${locked.map(id => `<div class="avcell lock" aria-label="Pianta ancora da scoprire"><span class="nbsil">${avatarArt(id, 56)}</span></div>`).join("")}</div>
    <button class="btn" id="avOk">Scegli ${esc(avName(pick))}</button>`);
  const ok = m.querySelector("#avOk");
  m.querySelectorAll("[data-av]").forEach(b => b.onclick = () => {
    pick = b.dataset.av;
    m.querySelectorAll("[data-av]").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
    m.querySelector(".avprev").innerHTML = preview(pick); ok.textContent = `Scegli ${avName(pick)}`; fitAvatars(m);
  });
  ok.onclick = () => { S.profile = S.profile || {}; S.profile.avatar = pick === "vasanicola" ? null : pick; save(); m.remove(); render();
    toast(pick === "vasanicola" ? "Si torna all’originale." : `Da oggi sei ${AVATARS[pick].t.toLowerCase()}.`); };
  requestAnimationFrame(() => fitAvatars(m));
}
