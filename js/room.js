/* ===================== SERRA "STANZA" (prova) =====================
   Una scena frontale e piatta per ogni zona (casa, balcone) con dei posti fissi
   (davanzale, mensole, pavimento, ringhiera). I vasi stanno sui posti; tenendo premuto
   un vaso lo sollevi e lo trascini su un altro posto (se è occupato, i due si scambiano).
   Toccando un vaso si apre la sua scheda dal basso, con le stesse azioni della serra a elenco.
   Tutto è dietro all'interruttore Stanza/Elenco: la serra a elenco resta intatta.
   Coordinate: ogni scena è un riquadro 360x480; un posto è {x: centro, y: piano d'appoggio, w: larghezza del vaso}. */

const ROOM_W = 360;   // ogni scena ha la sua altezza (h): casa 540, balcone 480
const ROOMS = {
  casa: {
    h: 540,
    // hang: altezza del gancio. Il vaso pende con tre cordini dal gancio al bordo del vaso.
    spots: [
      { x:78,  y:120, w:56, hang:43 }, { x:162, y:120, w:56, hang:43 }, { x:246, y:120, w:56, hang:43 },   // appesi
      { x:52,  y:277, w:74 }, { x:141, y:277, w:74 },                    // davanzale
      { x:216, y:185, w:50 }, { x:271, y:185, w:50 },                    // mensola alta
      { x:216, y:256, w:50 }, { x:271, y:256, w:50 },                    // mensola bassa
      { x:180, y:345, w:64 },                                            // sgabello
      { x:62,  y:500, w:96 }, { x:298, y:500, w:96 }                     // pavimento, ai lati dello sgabello
    ],
    // in che ordine proporre i posti per piantare (prima i più belli)
    order: [3, 9, 10, 5, 1, 4, 11, 6, 0, 7, 2, 8],
    // Disegnata a partire dall'illustrazione di ChatGPT, ridisegnata in vettoriale (coordinate 1024x1536 scalate a 360x540)
    art: `<g transform="scale(.3515625)"><rect x="0" y="0" width="1024" height="1536" fill="#F7E5CC"/><rect x="60" y="59" width="905" height="22" rx="11" fill="#D08F52"/><rect x="66" y="73" width="893" height="8" rx="4" fill="#AF7341"/><rect x="40" y="47" width="26" height="48" rx="11" fill="#C5844E"/><rect x="958" y="47" width="26" height="48" rx="11" fill="#C5844E"/><path d="M222 70V112a13 13 0 0 1-26 0v-6" fill="none" stroke="#AA6D3B" stroke-width="8" stroke-linecap="round"/><path d="M461 70V112a13 13 0 0 1-26 0v-6" fill="none" stroke="#AA6D3B" stroke-width="8" stroke-linecap="round"/><path d="M700 70V112a13 13 0 0 1-26 0v-6" fill="none" stroke="#AA6D3B" stroke-width="8" stroke-linecap="round"/><rect x="40" y="240" width="470" height="550" fill="#FDF5E9"/><rect x="68" y="268" width="414" height="510" fill="#E4D8C9"/><rect x="80" y="282" width="390" height="493" fill="#FDF4EA"/><rect x="93" y="295" width="365" height="468" fill="#B2DFF0"/><circle cx="168" cy="503" r="48" fill="#F6EEE3"/><circle cx="232" cy="524" r="28" fill="#F6EEE3"/><circle cx="122" cy="524" r="28" fill="#F6EEE3"/><rect x="93" y="520" width="173" height="32" fill="#F6EEE3"/><circle cx="266" cy="537" r="15" fill="#F6EEE3"/><circle cx="380" cy="410" r="28" fill="#F6EEE3"/><circle cx="347" cy="420" r="16" fill="#F6EEE3"/><circle cx="415" cy="420" r="18" fill="#F6EEE3"/><rect x="321" y="418" width="119" height="15" rx="7" fill="#F6EEE3"/><circle cx="430" cy="645" r="28" fill="#F6EEE3"/><circle cx="390" cy="660" r="15" fill="#F6EEE3"/><rect x="355" y="655" width="103" height="22" rx="11" fill="#F6EEE3"/><rect x="370" y="655" width="88" height="22" fill="#F6EEE3"/><path d="M35 838L530 838L505 890L60 890Z" fill="#E6D1B8"/><path d="M35 838L530 838L518 862L47 862Z" fill="#D9C2A6"/><rect x="18" y="787" width="515" height="27" rx="4" fill="#FEF6EC"/><rect x="18" y="810" width="515" height="28" rx="3" fill="#F5EADD"/><circle cx="887" cy="312" r="100" fill="#EFD8BC"/><circle cx="877" cy="298" r="100" fill="#D99757"/><circle cx="877" cy="298" r="86" fill="#F6E5CF"/><path d="M877.0 240.0L877.0 222.0" stroke="#C99B74" stroke-width="4" stroke-linecap="round"/><path d="M908.0 244.3L915.0 232.2" stroke="#C99B74" stroke-width="4" stroke-linecap="round"/><path d="M930.7 267.0L942.8 260.0" stroke="#C99B74" stroke-width="4" stroke-linecap="round"/><path d="M935.0 298.0L953.0 298.0" stroke="#C99B74" stroke-width="4" stroke-linecap="round"/><path d="M930.7 329.0L942.8 336.0" stroke="#C99B74" stroke-width="4" stroke-linecap="round"/><path d="M908.0 351.7L915.0 363.8" stroke="#C99B74" stroke-width="4" stroke-linecap="round"/><path d="M877.0 356.0L877.0 374.0" stroke="#C99B74" stroke-width="4" stroke-linecap="round"/><path d="M846.0 351.7L839.0 363.8" stroke="#C99B74" stroke-width="4" stroke-linecap="round"/><path d="M823.3 329.0L811.2 336.0" stroke="#C99B74" stroke-width="4" stroke-linecap="round"/><path d="M819.0 298.0L801.0 298.0" stroke="#C99B74" stroke-width="4" stroke-linecap="round"/><path d="M823.3 267.0L811.2 260.0" stroke="#C99B74" stroke-width="4" stroke-linecap="round"/><path d="M846.0 244.3L839.0 232.2" stroke="#C99B74" stroke-width="4" stroke-linecap="round"/><path d="M877 298L842 266M877 298L917 265" stroke="#6D5E51" stroke-width="8" stroke-linecap="round"/><circle cx="877" cy="298" r="8" fill="#6D5E51"/><rect x="878" y="630" width="125" height="7" fill="#EBD3B6"/><rect x="878" y="457" width="125" height="173" fill="#B3794C"/><rect x="889" y="468" width="103" height="151" fill="#FDF5E9"/><rect x="900" y="482" width="81" height="120" fill="#DFD2B9"/><circle cx="955" cy="512" r="14" fill="#F9E3C3"/><path d="M900 570L932 540L962 563L981 550L981 602L900 602Z" fill="#A9AF97"/><path d="M900 588L938 560L981 590L981 602L900 602Z" fill="#8C927C"/><path d="M545 565L840 565L825 590L560 590Z" fill="#EAD2B6"/><rect x="535" y="527" width="315" height="22" rx="4" fill="#D99757"/><path d="M537 548L848 548L840 565L545 565Z" fill="#B27643"/><path d="M545 765L840 765L825 790L560 790Z" fill="#EAD2B6"/><rect x="535" y="727" width="315" height="22" rx="4" fill="#D99757"/><path d="M537 748L848 748L840 765L545 765Z" fill="#B27643"/><rect x="945" y="752" width="52" height="70" rx="6" fill="#E8D6C0"/><rect x="945" y="746" width="52" height="70" rx="6" fill="#FBF1E5"/><rect x="962" y="762" width="18" height="38" rx="3" fill="#EADFD0"/><rect x="965" y="765" width="12" height="32" rx="2" fill="#FDF8F1"/><rect x="0" y="1150" width="1024" height="45" fill="#F5E9D9"/><rect x="0" y="1150" width="1024" height="5" fill="#FBF4EA"/><rect x="0" y="1188" width="1024" height="7" fill="#E8D6C0"/><rect x="0" y="1195" width="1024" height="341" fill="#E1A263"/><rect x="0" y="1195" width="1024" height="5" fill="#C98650"/><path d="M0 1232H1024" stroke="#CB9158" stroke-width="3"/><path d="M0 1269H1024" stroke="#CB9158" stroke-width="3"/><path d="M0 1306H1024" stroke="#CB9158" stroke-width="3"/><path d="M0 1343H1024" stroke="#CB9158" stroke-width="3"/><path d="M0 1380H1024" stroke="#CB9158" stroke-width="3"/><path d="M0 1417H1024" stroke="#CB9158" stroke-width="3"/><path d="M0 1454H1024" stroke="#CB9158" stroke-width="3"/><path d="M0 1491H1024" stroke="#CB9158" stroke-width="3"/><path d="M0 1528H1024" stroke="#CB9158" stroke-width="3"/><path d="M92 1195L78 1232M935 1232L950 1269M300 1269L296 1306M700 1306L705 1343M150 1380L145 1417M860 1417L866 1454M420 1454L417 1491" stroke="#CB9158" stroke-width="3"/><path d="M78 1292L945 1292L998 1446L26 1446Z" fill="#CD765B"/><path d="M100 1304L924 1304L964 1428L62 1428Z" fill="#DE8467"/><path d="M452 1020L572 1020L590 1150L434 1150Z" fill="#E9D2B5"/><ellipse cx="512" cy="1212" rx="125" ry="7" fill="#C98650"/><path d="M447 1020L459 1020L438 1196L426 1196Z" fill="#B57A44"/><path d="M565 1020L577 1020L598 1196L586 1196Z" fill="#B57A44"/><rect x="432" y="1116" width="164" height="22" rx="3" fill="#C98B52"/><path d="M418 1020L452 1020L426 1215L390 1215Z" fill="#D18F52"/><path d="M572 1020L606 1020L636 1215L600 1215Z" fill="#D18F52"/><path d="M412 980H612L628 995V1006H396V995Z" fill="#E3A466"/><rect x="396" y="1003" width="232" height="19" rx="4" fill="#D18F52"/></g>`
  },
  balcone: {
    h: 480,
    spots: [
      { x:72,  y:290, w:70 }, { x:180, y:290, w:70 }, { x:288, y:290, w:70 },   // sul corrimano
      { x:64,  y:466, w:100 }, { x:180, y:466, w:100 }, { x:296, y:466, w:100 }   // pavimento
    ],
    order: [4, 1, 3, 5, 0, 2],
    art: `<rect width="360" height="390" fill="#CDEFFC"/>
      <circle cx="300" cy="62" r="26" fill="#FFD43B"/><circle cx="300" cy="62" r="34" fill="#FFD43B" opacity=".25"/>
      <ellipse cx="80" cy="70" rx="30" ry="10" fill="#fff"/><ellipse cx="190" cy="110" rx="22" ry="8" fill="#fff"/>
      <path d="M0 230h70v-70h50v40h40v-90h60v80h50v-50h60v90h30v160H0z" fill="#E7D3BE"/>
      <path d="M150 300V110h60v190zM260 300V150h60v150z" fill="#DCC3A8"/>
      ${[[18,180],[38,180],[18,205],[38,205],[84,175],[100,195],[176,130],[194,130],[176,160],[194,160],[176,190],[194,190],[276,170],[296,170],[276,200],[296,200]].map(([x, y]) => `<rect x="${x}" y="${y}" width="10" height="13" rx="2" fill="#F8EEDF"/>`).join("")}
      <rect y="390" width="360" height="90" fill="#E8B48A"/>
      <path d="M0 420h360M0 452h360M60 390v90M140 390v90M220 390v90M300 390v90" stroke="#D69D71" stroke-width="2"/>
      <rect x="0" y="290" width="360" height="10" rx="3" fill="#5D6F80"/>
      ${Array.from({ length: 19 }, (_, k) => `<rect x="${6 + k * 19.5}" y="300" width="5" height="90" fill="#6E8194"/>`).join("")}
      <rect x="0" y="382" width="360" height="8" fill="#5D6F80"/>`
  }
};

let roomArea = "casa", sheetPlant = null, sheetFresh = false, pickSpot = null, roomDrag = null, roomNoClick = false;
const pct = (v, of) => (v / of * 100).toFixed(2) + "%";

// Ogni pianta della zona ha un posto suo (g.spot): chi non ce l'ha (piante vecchie o appena piantate) prende il primo libero.
// I ganci (posti con "hang") sono solo per le piante nel vaso appeso. Chi ha il vaso appeso va su un gancio libero, se c'è.
const hangs = g => g.pot === "appeso";
const spotOk = (g, sp) => !!sp && (!sp.hang || hangs(g));
function ensureSpots(a){
  const R = ROOMS[a], used = new Set();
  S.garden.forEach(g => { if (g.area !== a) return;
    if (Number.isInteger(g.spot) && spotOk(g, R.spots[g.spot]) && !used.has(g.spot)) used.add(g.spot); else g.spot = null; });
  // vaso appeso appoggiato su una mensola, con un gancio libero: lo appendiamo
  S.garden.forEach(g => { if (g.area !== a || g.spot === null || !hangs(g) || R.spots[g.spot].hang) return;
    const k = R.order.find(k => R.spots[k].hang && !used.has(k)); if (k !== undefined) { used.delete(g.spot); g.spot = k; used.add(k); } });
  S.garden.forEach(g => { if (g.area !== a || g.spot !== null) return;
    const free = R.order.filter(k => !used.has(k) && spotOk(g, R.spots[k]));
    const k = hangs(g) ? (free.find(k => R.spots[k].hang) ?? free[0]) : free[0];
    if (k !== undefined) { g.spot = k; used.add(k); } });
}

function roomPot(g, i, sp, H){
  const st = plantState(g);
  const flag = !g.dead && g.em ? `<span class="rflag em" aria-hidden="true">!</span>`
    : !g.dead && (st === "assetata" || st === "appassita") ? `<span class="rflag dry" aria-hidden="true">${ILL.drop}</span>` : "";
  return `<button class="rpot" data-rp="${i}" style="left:${pct(sp.x, ROOM_W)};top:${pct(sp.y, H)};width:${pct(sp.w, ROOM_W)}" aria-label="${esc(nameOf(g))}, ${g.dead ? "morta" : st}">${plantSVG(g.plant, 100, st, g.dead ? "adulta" : stageOf(g), g.pot)}${flag}</button>`;
}

function renderRoom(){
  const a = roomArea, R = ROOMS[a];
  const open = a === "casa" || balconyOpen();
  if (open) ensureSpots(a);
  const busy = new Map(); S.garden.forEach((g, i) => { if (g.area === a && Number.isInteger(g.spot) && R.spots[g.spot]) busy.set(g.spot, i); });
  // il "+" compare solo su tanti posti quanti sono i posti ancora piantabili, nell'ordine preferito
  const nFree = open ? Math.max(0, slotsOf(a) - inArea(a)) : 0;
  const plusAt = new Set(R.order.filter(k => !busy.has(k) && !R.spots[k].hang).slice(0, nFree));
  // i segni dei posti: "+" dove puoi piantare (se hai posti liberi), un'ombra dove puoi appoggiare durante il trascinamento
  // I posti appesi si segnano con un cerchio tratteggiato sopra il gancio (non all'altezza del vaso): visibile quando il gancio è libero
  const HOOK_D = 28, hookY = sp => sp.hang - 8;
  const marks = R.spots.map((sp, k) => {
    if (sp.hang) return `<span class="rspot hook${busy.has(k) ? " taken" : ""}" data-spot="${k}" style="left:${pct(sp.x, ROOM_W)};top:${pct(hookY(sp), R.h)};width:${pct(HOOK_D, ROOM_W)};height:0;padding-bottom:${pct(HOOK_D, ROOM_W)}"></span>`;
    const pl = plusAt.has(k), pos = `left:${pct(sp.x, ROOM_W)};top:${pct(sp.y, R.h)};width:${pct(sp.w * .8, ROOM_W)};height:0;padding-bottom:${pct(sp.w * .2, ROOM_W)}`;
    return `<span class="rspot${pl ? " plus" : ""}" data-spot="${k}" style="${pos}">${pl ? `<button class="rplus" data-plant-spot="${k}" aria-label="Pianta qui">+</button>` : ""}</span>`; }).join("");
  // Il disegno del vaso appeso ha già i suoi cordini, che si uniscono in cima (y 2 su 132): dal gancio a lì scende un cordino solo
  const strings = open ? [...busy.keys()].map(k => R.spots[k]).filter(sp => sp && sp.hang).map(sp => {
    const top = sp.y - sp.w * 1.1 * (.962 - 2 / 132);
    return `<path d="M${sp.x} ${sp.hang}V${top.toFixed(1)}" stroke="#b08968" stroke-width="1.2"/><circle cx="${sp.x}" cy="${sp.hang + 1.5}" r="2" fill="#b08968"/>`; }).join("") : "";
  const pots = open ? [...busy.entries()].map(([k, i]) => roomPot(S.garden[i], i, R.spots[k], R.h)).join("") : "";
  const nx = nextSlotLevel(a);
  const freeHook = R.spots.some((sp, k) => sp.hang && !busy.has(k)), anyHang = S.garden.some(g => g.area === a && hangs(g));
  const hookNote = open && freeHook && !anyHang ? " I ganci aspettano un vaso appeso: lo trovi nel negozio, per le piante ricadenti." : "";
  const note = !open ? "" : `<p class="rnote">${inArea(a)} di ${slotsOf(a)} posti usati.${nx ? ` Il prossimo si apre al livello ${nx.n}.` : ""}${inArea(a) ? " Tieni premuto un vaso per spostarlo." : ""}${hookNote}</p>`;
  const lock = open ? "" : `<div class="rlock">${IC("lock").replace("<svg", '<svg width="34" height="34"')}<b>Balcone chiuso</b><span>Si apre finendo la zona Casa tua, insieme al Mediterraneo.</span></div>`;
  return `<div class="rtabs" role="tablist">${["casa", "balcone"].map(z => `<button role="tab" aria-selected="${z === a}" data-room="${z}">${AREAS[z].title}</button>`).join("")}</div>
    <div class="room${open ? "" : " closed"}" id="room" data-area="${a}" style="aspect-ratio:${ROOM_W}/${R.h}"><svg class="rart" viewBox="0 0 ${ROOM_W} ${R.h}" preserveAspectRatio="none" aria-hidden="true">${R.art}${strings}</svg>${open ? marks : ""}${pots}${lock}</div>${note}
    ${sheetHTML()}`;
}

// Scheda dal basso: è la card della serra a elenco, dentro un pannello. Vive dentro #app,
// così tutte le azioni (dito, annaffia con pressione lunga, emergenze) funzionano come sempre.
function sheetHTML(){
  if (sheetPlant === null) return "";
  const g = S.garden[sheetPlant];
  if (!g || g.area !== roomArea) { sheetPlant = null; return ""; }
  const anim = sheetFresh ? " fresh" : ""; sheetFresh = false;
  return `<div class="rsheet-bg${anim}" data-sheetclose="1"></div><div class="rsheet${anim}" role="dialog" aria-modal="true" aria-label="${esc(nameOf(g))}"><button class="grab" data-sheetclose="1" aria-label="Chiudi"></button>${slotCard(g, sheetPlant)}</div>`;
}

// Clic della stanza (chiamato dal gestore principale dei clic di app.js). Restituisce true se l'ha gestito.
function roomClick(t){
  if (t.dataset.view) { S.serraView = t.dataset.view; sheetPlant = null; save(); render(); return true; }
  if (t.dataset.room) { roomArea = t.dataset.room; sheetPlant = null; render(); return true; }
  if (t.dataset.sheetclose) { sheetPlant = null; render(); return true; }
  if (t.dataset.rp !== undefined) { if (roomNoClick) { roomNoClick = false; return true; } sheetPlant = +t.dataset.rp; sheetFresh = true; render(); return true; }
  if (t.dataset.plantSpot !== undefined) { pickSpot = +t.dataset.plantSpot; openPicker(roomArea); return true; }
  return false;
}

/* --- Trascinare un vaso: tieni premuto ~0,4 s, si solleva, lo porti su un altro posto --- */
const roomRoot = document.getElementById("app");
roomRoot.addEventListener("pointerdown", e => {
  const el = e.target.closest(".rpot"); if (!el || e.button > 0) return;
  const room = el.closest(".room");
  roomDrag = { el, room, i: +el.dataset.rp, x0: e.clientX, y0: e.clientY, on: false, target: null, id: e.pointerId,
    t: setTimeout(() => { if (!roomDrag) return; roomDrag.on = true; el.classList.add("lift"); room.classList.add("dragging");
      try { el.setPointerCapture(roomDrag.id); } catch (err) {} navigator.vibrate?.(12); }, 400) };
});
roomRoot.addEventListener("pointermove", e => {
  if (!roomDrag) return;
  if (!roomDrag.on) { if (Math.hypot(e.clientX - roomDrag.x0, e.clientY - roomDrag.y0) > 8) { clearTimeout(roomDrag.t); roomDrag = null; } return; }
  e.preventDefault();
  const r = roomDrag.room.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * ROOM_W, y = (e.clientY - r.top) / r.height * ROOMS[roomArea].h + 20;
  roomDrag.el.style.left = pct(x, ROOM_W); roomDrag.el.style.top = pct(y, ROOMS[roomArea].h);
  // il posto più vicino al punto d'appoggio del vaso, se abbastanza vicino
  let best = null, bd = 60;
  const dg = S.garden[roomDrag.i];
  ROOMS[roomArea].spots.forEach((sp, k) => { if (!spotOk(dg, sp)) return;
    let d = Math.hypot(sp.x - x, (sp.y - y) * 1.2); if (sp.hang) d = Math.min(d, Math.hypot(sp.x - x, sp.hang - 8 - (y - 20)));
    if (d < bd) { bd = d; best = k; } });
  roomDrag.target = best;
  roomDrag.room.querySelectorAll(".rspot").forEach(s => s.classList.toggle("over", +s.dataset.spot === best));
});
const roomDrop = () => {
  if (!roomDrag) return; clearTimeout(roomDrag.t);
  const d = roomDrag; roomDrag = null;
  if (!d.on) return;
  roomNoClick = true; setTimeout(() => { roomNoClick = false; }, 350);
  const g = S.garden[d.i];
  if (d.target !== null && d.target !== g.spot) {
    const other = S.garden.find(o => o !== g && o.area === g.area && o.spot === d.target);
    if (other && !spotOk(other, ROOMS[roomArea].spots[g.spot])) { render(); toast(`Sui ganci vanno solo i vasi appesi: ${nameOf(other)} resta dov’è.`); return; }
    if (other) other.spot = g.spot;   // posto occupato: si scambiano
    g.spot = d.target; save();
  }
  render();
};
roomRoot.addEventListener("pointerup", roomDrop);
roomRoot.addEventListener("pointercancel", roomDrop);
roomRoot.addEventListener("contextmenu", e => { if (e.target.closest(".rpot")) e.preventDefault(); });
