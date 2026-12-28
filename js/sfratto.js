/* ===================== SFRATTO =====================
   La casella-gioco del percorso, due per zona. Al centro c'è una pianta, dai quattro lati dello schermo arrivano gli ospiti
   (js/ospiti.js). Per 60 secondi si mandano via gli abusivi, ognuno col suo gesto, e si lasciano lavorare quelli che aiutano.
   La barra della vita non c'è: è la pianta che si affloscia, con gli stessi disegni che ha in serra quando sta male.
   Superato, dà le stesse gocce del Turno di notte. Una partita finita usa una tacca di pollice verde, vinta o persa che sia:
   sono gratis solo la zona 1, le partite rigiocate e quelle lasciate a metà.

   Com'è fatto: bugStep(dt) fa passare un attimo e decide cosa succede, bugDraw() lo mette sullo schermo. Il tempo è quello
   del gioco (la somma dei dt), non quello dell'orologio: in pausa, o con l'app in secondo piano, si ferma tutto da solo.
   Si carica prima di app.js: le cose di app.js qui si usano solo dopo un tocco. */

const BUG = {
  TIME: 60, HP: 100,
  SIZE: .86,                      // quanto sono grandi gli ospiti rispetto alle misure del catalogo (js/ospiti.js)
  FACE: [66, 33],                 // sotto queste vite la pianta passa ad "assetata" e poi ad "appassita"
  PEEL: .5,                       // secondi di pressione per staccare chi è attaccato
  SWIPE: 260, THROW: 240,         // velocità minima del dito (px al secondo) per scacciare e per lanciare
  OOPS: { hp: 8, pt: 2 },         // toccare uno che aiuta: quanto ci resta male la pianta e quanti punti si perdono
  EASE: .12, EASE_MAX: 3,         // ogni sconfitta di fila sulla stessa casella: gli ospiti rallentano del 12% (al massimo 3 volte)
  SKIP: 3                         // da quale sconfitta di fila si può saltare la casella (tre, come le tacche: a quel punto il pollice è vuoto)
};
// Le tre ondate: [da che secondo, a che secondo, ogni quanti secondi arriva qualcuno, quanti tipi diversi di abusivi]
const BUG_WAVES = [[1, 17, 2.1, 3], [20, 37, 1.5, 5], [40, 57, 1.1, 99]], BUG_BOSS = 44;
const BUG_FACES = ["sana", "assetata", "appassita", "secca"];   // come sta la pianta, dalla migliore alla peggiore
const BUG_SHOUT = ["Arrivano!", "Seconda ondata", "Ultima ondata"];
// Cosa dicono uscendo
const BUG_BYE = ["Ho un contratto!", "E la caparra?", "Pagavo in nero!", "Conosco un avvocato.", "Ero in subaffitto.", "Erano due foglie...",
  "Torno coi cugini.", "Ci vediamo in tribunale.", "Chiamo l’amministratore!", "Una notte sola, dai.", "Avevo appena disfatto le valigie.", "Lascio una recensione."];
// I fumetti di Vasanicola: uno per gesto, la prima volta che serve
const BUG_TIPS = {
  tap: "Ecco il primo ospite che non paga. Questo si schiaccia: basta un tocco.",
  lancia: "Questo no, a schiacciarlo fa impressione. Prendilo col dito e lancialo fuori dallo schermo.",
  scaccia: "Chi vola si scaccia: passaci sopra col dito, veloce, come d’estate quando vorresti dormire.",
  stacca: "La cocciniglia si incolla alla pianta e non molla. Tieni premuto finché si stacca.",
  buono: "Non tutti gli ospiti sono abusivi: questo lavora per la pianta. Non toccarlo e lascialo passare."
};

let B = null;            // la partita in corso
let bugLast = null;      // l'ultima pianta difesa: la prossima è un'altra, se c'è scelta
// Quello che si ricorda tra una partita e l'altra: quante volte hai visto ogni ospite, le sconfitte per casella, le curiosità lette
const bugs = () => (S.bugs = S.bugs || { met: {}, lost: {}, facts: [] });

/* --- Prima della partita --- */
// Una pianta a caso della zona, tra quelle già disegnate (FLORA) che hai già incontrato
function bugPlant(i){
  const zone = STEPS.filter(s => s.zone === STEPS[i].zone), met = STEPS.slice(0, i).flatMap(stepPlants);
  const all = [...new Set(zone.flatMap(stepPlants))].filter(p => FLORA[p]), known = all.filter(p => met.includes(p) || S.discovered.includes(p));
  const pool = known.length ? known : all, other = pool.filter(p => p !== bugLast);
  return exPick(other.length ? other : pool);
}
// Il foglietto con chi va mandato via e come: una riga per gesto, solo i gesti che servono con questa pianta.
// Toccando un ospite esce il suo nome, con lo stesso fumetto della "i" (infoTip)
function bugWho(plant){
  const { bad, good } = ospitiDi(plant);
  return `<div class="bwho">${Object.entries(COME).map(([how, C]) => { const ids = [...bad, ...good].filter(id => OSPITI[id].come === how);
    return ids.length ? `<div class="bwrow${how === "buono" ? " good" : ""}"><div><b>${C.t}</b><small>${C.s}</small></div><div class="bfaces">${ids.map(id => `<span class="bguest">${infoTip(OSPITI[id].n, OSPITI[id].n, ospiteArt(id))}</span>`).join("")}</div></div>` : ""; }).join("")}</div>`;
}
function bugIntro(i, test){
  const st = STEPS[i], done = S.done.includes(st.id);
  if (!done && !test && !limFree(st) && !limLeft()) return limStop(i);
  const plant = bugPlant(i), who = theName(plant), Who = who[0].toUpperCase() + who.slice(1);
  const text = done ? `Li avevi già mandati via, ma quelli hanno le chiavi. ${Who} ti aspetta.`
    : `${Who} ha ospiti, e quasi nessuno paga l’affitto. Mandali via per <b>${BUG.TIME} secondi</b>.`;
  const m = modal(`<div class="sfintro"><div class="sfmascot bpic">${plantSVG(plant, 96)}</div>
    <div class="kind" style="margin:0">${esc(ZONES.find(z => z.id === st.zone).title)}</div><h2>Sfratto</h2><p class="pnote">${text}</p></div>
    ${bugWho(plant)}<button class="btn" id="bgGo">Inizia lo sfratto</button><button class="btn outline" data-close="1">Non ora</button>`);
  m.querySelector("#bgGo").onclick = () => { m.remove(); bugStart(i, plant, test); };
}
// Chi arriva e quando. La prima volta in assoluto l'ordine è quello dell'elenco, così i gesti si imparano uno alla volta;
// poi è a caso, ma ogni ospite della pianta si vede almeno una volta. Ogni quattro arrivi, uno è di quelli buoni.
function bugPlan(plant, k, tut){
  const { bad, good, boss } = ospitiDi(plant), kinds = tut ? bad : shuffle(bad), nice = tut ? good : shuffle(good), seen = new Set(), out = [{ t: BUG_BOSS, id: boss }];
  let last = null, n = 0;
  BUG_WAVES.forEach(([from, to, every, types], w) => { const pool = kinds.slice(0, types), slow = tut && !w ? 1.7 : 1;   // i primi della prima volta arrivano larghi: c'è da leggere
    for (let t = from, j = 0; t <= to; t += every * slow * (.8 + Math.random() * .4) / k, j++) {
      const id = j % 4 === 2 ? nice[n++ % nice.length] : pool.find(x => !seen.has(x)) || exPick(pool.filter(x => x !== last));
      seen.add(id); last = id; out.push({ t, id });
    } });
  return out.sort((a, b) => a.t - b.t);
}

/* --- La partita --- */
function bugStart(i, plant, test){
  ambience(null);
  const st = STEPS[i], zi = ZONES.findIndex(z => z.id === st.zone), z = ZONES[zi], lost = bugs().lost[st.id] || 0;
  // k: quanto vanno svelti (e fitti). Un po' di più a ogni zona e nella seconda casella, un po' di meno se hai già perso o vuoi meno
  // movimento. Provato con giocatori finti: chi è lento vince quasi sempre in zona 1, uno medio perde ogni tanto dalla 6 in poi
  const k = (.86 + zi * .05 + (st.bugs - 1) * .04 - Math.min(BUG.EASE_MAX, lost) * BUG.EASE) * (lessMotion() ? .8 : 1);
  app.innerHTML = `<section class="lesson bugs" style="--z:${z.color};--zs:${z.shade}" aria-label="Sfratto: gioco d’azione a tocchi">
    <div class="bfield"><div class="bdisc"></div><div class="bplant"></div></div>
    <div class="sfhud"><button id="quit" aria-label="Metti in pausa">${ICON.x}</button><div class="sftime" aria-hidden="true"><i></i><b></b></div><div class="sfsc"><b>0</b><small>fuori</small></div></div>
    <div class="sffx bshout" role="status"></div><div class="sfcount">3</div></section>`;
  const q = s => app.querySelector(s);
  B = { i, st, plant, test, k, field: q(".bfield"), pot: q(".bplant"), disc: q(".bdisc"), bar: q(".sftime"), sc: q(".sfsc b"), shout: q(".bshout"),
    plan: bugPlan(plant, k, !tipSeen("bug_tap")), list: [], ptr: new Map(), seen: new Set(), hurt: {}, hp: BUG.HP, t: 0, wave: 0, score: 0, wrong: 0, sayAt: 6, ready: false, paused: false, over: null };
  bugLast = plant;
  bugLayout(); bugFace("sana");
  B.field.addEventListener("pointerdown", bugDown); B.field.addEventListener("pointermove", bugMove);
  B.field.addEventListener("pointerup", bugUp); B.field.addEventListener("pointercancel", bugUp);
  B.field.addEventListener("touchstart", e => e.preventDefault(), { passive: false });   // niente "indietro" dal bordo dello schermo, zoom o selezione
  q("#quit").onclick = bugPause;
  const me = B, cnt = q(".sfcount");
  countIn(cnt, () => B === me, () => { cnt.remove(); B.ready = true; });
  requestAnimationFrame(function loop(t){
    if (B !== me) return;
    if (!B.field.isConnected) { B = null; return; }   // la schermata è stata sostituita da altro
    const dt = Math.min(.05, (t - (B.last || t)) / 1000); B.last = t;
    if (B.ready && !B.paused) bugStep(dt);
    if (B === me) { bugDraw(); requestAnimationFrame(loop); }
  });
}
// Misure: la base del vaso sta al centro dello spazio libero sotto la barra, e il cerchio per terra le gira attorno.
// Le foglie (dove si va a mangiare) si misurano sul disegno vero, che cambia da pianta a pianta
function bugLayout(){
  const W = B.field.clientWidth, H = B.field.clientHeight, top = B.bar.parentNode.getBoundingClientRect().bottom;
  const size = Math.max(136, Math.min(200, W * .42, H * .225)), x = W / 2, base = (top + H) / 2;
  [B.pot, B.disc].forEach(e => e.style.cssText = `left:${x}px;top:${base}px;--pot:${size}px`);
  Object.assign(B, { W, H, top, size, x, base, y: base - size * .5, soil: base - size * .3, R: B.disc.offsetWidth / 2 });
}
addEventListener("resize", () => { if (B) { bugLayout(); bugFace(B.face, true); } });
// Il disegno della pianta, che dice come sta
function bugFace(state, force){
  if (B.face === state && !force) return;
  const worse = BUG_FACES.indexOf(state) > BUG_FACES.indexOf(B.face) && B.face; B.face = state;
  B.pot.innerHTML = plantSVG(B.plant, B.size, state);
  const l = B.pot.querySelector(".leaves")?.getBoundingClientRect();
  if (l?.width) B.food = { x: l.left + l.width / 2, y: l.top + l.height / 2, rx: l.width * .34, ry: l.height * .34 };
  if (worse) { bugShake(); navigator.vibrate?.(40); }
}
function bugShake(){ B.pot.classList.remove("hit"); void B.pot.offsetWidth; B.pot.classList.add("hit"); sfx("bite"); }
function bugHurt(n, who){ B.hp -= n; B.hurt[who] = (B.hurt[who] || 0) + n; }
function bugHeal(n){ B.hp = Math.min(BUG.HP, B.hp + n); }

/* --- Gli ospiti --- */
// st: go (arriva), on (sulla pianta, mangia), work (un buono al lavoro), held (in mano), out (volato via), flat (schiacciato), bye (se ne va)
const bugLive = g => !(g.wait > 0) && ["go", "on", "work"].includes(g.st);
function bugAdd(id, x, y, more){
  const o = OSPITI[id], el = document.createElement("div"), [bw, bh] = o.box || [1, 1], w = o.s * BUG.SIZE, h = w * bh / bw;
  el.className = "bug" + (o.va === "volo" || o.boss ? " fly" : ""); el.style.width = `${w}px`; el.style.height = `${h}px`;
  el.style.transform = "translate(-400px,-400px)"; el.innerHTML = ospiteArt(id); B.field.appendChild(el);
  const g = { id, o, el, x, y, w, h, st: "go", hp: o.hp || 1, age: 0, ph: 0, wait: 0, rot: 0, ...more };
  B.list.push(g); return g;
}
function bugGoal(o){
  if (o.terra) return [B.x + (Math.random() - .5) * B.size * .2, B.soil];
  const a = Math.random() * 6.28, r = Math.sqrt(Math.random()), F = B.food; return [F.x + Math.cos(a) * r * F.rx, F.y + Math.sin(a) * r * F.ry];
}
function bugSpawn(id){
  const o = OSPITI[id], { W, H } = B; if (o.boss) return bugBoss(id);
  // chi è disegnato di profilo entra di lato, il lombrico da sotto, gli altri da un lato qualsiasi
  const side = o.terra ? 2 : o.side ? exPick([1, 3]) : Math.floor(Math.random() * 4), at = .16 + Math.random() * .68, ph = Math.random() * 6.28, n = o.many || 1, same = bugGoal(o);
  for (let j = 0; j < n; j++) {
    const row = o.va === "fila", f = row ? at : Math.max(.06, Math.min(.94, at + (j - (n - 1) / 2) * .13)), v = B.top + f * (H - B.top - 60);   // in fila: stessa strada, uno dietro l'altro
    const [x, y] = [[f * W, -o.s], [W + o.s, v], [f * W, H + o.s], [-o.s, v]][side], [tx, ty] = row ? same : bugGoal(o);
    bugAdd(id, x, y, { tx, ty, v: Math.hypot(tx - x, ty - y) / o.t * B.k, wait: row ? j * .5 / B.k : Math.random() * .6, ph: ph + (row ? 0 : j * 1.7) });
  }
}
// La prima volta che un ospite si vede in questa partita: le prime due partite con lui c'è scritto cosa farne,
// e se il gesto è nuovo Vasanicola lo spiega (a tempo fermo)
function bugMeet(g){
  g.met = true; if (B.seen.has(g.id)) return; B.seen.add(g.id);
  const N = bugs(), tip = "bug_" + g.o.come; N.met[g.id] = (N.met[g.id] || 0) + 1;
  if (!g.o.boss && !tipSeen(tip)) g.tip = tip;
  if (!g.tip && (N.met[g.id] <= 2 || g.o.boss)) bugName(g);
}
const bugName = g => bugTag(g, `<b>${g.o.n}:</b> ${g.o.pranzo ? "è il pranzo" : g.o.l || COME[g.o.come].l}`, g.o.come === "buono" ? "good" : "");
function bugCoach(g){
  (S.tips = S.tips || {})[g.tip] = true; g.tip = null; save(); bugHands(); B.paused = true;
  const me = B; coachBubble(BUG_TIPS[g.o.come], g.el, { onClose: () => setTimeout(() => { if (B !== me) return; B.paused = false; bugName(g); }, 200) });
}
// Etichetta che segue un ospite
function bugTag(g, html, cls = ""){ g.tag?.remove(); g.tag = bugFx(`btag ${cls}`, html); g.tagT = 2.4; }
function bugFx(cls, html = "", ms){ const e = document.createElement("div"); e.className = cls; e.innerHTML = html; B.field.appendChild(e); if (ms) setTimeout(() => e.remove(), ms); return e; }
function bugSpark(x, y){ bugFx("bspark", Array.from({ length: 6 }, (_, k) => `<i style="--a:${k * 60}deg"></i>`).join(""), 900).style.cssText = `left:${x}px;top:${y}px`; }
// La battuta di chi viene mandato via: una ogni tanto, dentro lo schermo
function bugSay(x, y){
  if (B.t < B.sayAt || B.over) return; B.sayAt = B.t + 5 + Math.random() * 4;
  const e = bugFx("bsay", exPick(BUG_BYE), 1500), w = e.offsetWidth / 2 + 8;
  e.style.cssText = `left:${Math.max(w, Math.min(B.W - w, x))}px;top:${Math.max(B.top + 24, Math.min(B.H - 40, y))}px`;
}
// La scritta grande in alto: le ondate e la fine
function bugShout(text, cls = ""){ const e = B.shout; e.textContent = text; e.className = `sffx bshout ${cls}`; void e.offsetWidth; e.classList.add("show"); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove("show"), 1500); }
function bugScore(n){ B.score = Math.max(0, B.score + n); B.sc.textContent = B.score; }
const bugGone = g => { g.tag?.remove(); g.el.remove(); B.list.splice(B.list.indexOf(g), 1); };

/* --- I gesti: cosa succede a chi li subisce --- */
function bugTap(g){
  sfx("squash"); navigator.vibrate?.(8); bugSpark(g.x, g.y);
  if (--g.hp > 0) {
    if (g.id === "sputacchina") g.el.innerHTML = ospiteArt(g.id, OART.sputacchina2);   // bucata la schiuma, resta lei
    if (g.o.boss) { g.push = .13; g.el.classList.remove("ouch"); void g.el.offsetWidth; g.el.classList.add("ouch"); }
    return;
  }
  if (g.o.boss) { bugScore(3); return bugLeave(g); }
  bugScore(1); bugSay(g.x, g.y); g.st = "flat"; g.left = .35; g.tag?.remove(); g.tag = null; g.el.classList.add("squash");
}
// Volato via: lanciato, scacciato o staccato (fall: cade giù). free: scappa da solo a fine partita, niente punti
function bugFling(g, vx, vy, { fall = 0, free } = {}){
  const k = Math.max(1, 760 / (Math.hypot(vx, vy) || 1)); Object.assign(g, { st: "out", vx: vx * k, vy: vy * k, fall, spin: (vx < 0 ? -1 : 1) * 520 });
  g.el.classList.remove("held", "eat", "peel"); g.tag?.remove(); g.tag = null;
  if (free) return;
  sfx("fling"); bugScore(1); bugSay(g.x + vx * k * .12, g.y + vy * k * .12);
}
// Toccato uno che aiuta: scappa offeso, la pianta ci resta male e si perdono punti
function bugOops(g){
  B.wrong++; bugHurt(BUG.OOPS.hp, "tu"); bugScore(-BUG.OOPS.pt); sfx("ko"); navigator.vibrate?.([20, 40, 20]);
  bugTag(g, `<b>Era ${g.o.un}!</b> −${BUG.OOPS.pt}`, "bad"); bugLeave(g);
}
// Se ne va per conto suo, dal lato più vicino
function bugLeave(g){
  const { W, H } = B, s = g.w + 20, d = [g.y, W - g.x, H - g.y, g.x], k = d.indexOf(Math.min(...d));
  [g.tx, g.ty] = g.id === "piccione" ? [g.x < W / 2 ? -s : W + s, -s] : [[g.x, -s], [W + s, g.y], [g.x, H + s], [-s, g.y]][k];
  g.st = "bye"; g.v = 260; g.el.classList.remove("eat", "held", "peel"); g.el.classList.toggle("fly", g.id === "piccione" || g.o.va === "volo");
}
// Passata del dito da (x0,y0) a (x,y): scaccia tutti quelli che volano lungo la strada
function bugSweep(x0, y0, x, y, vx, vy){
  const L = (x - x0) ** 2 + (y - y0) ** 2 || 1;
  for (const g of B.list.slice()) {
    const good = g.o.come === "buono"; if (!bugLive(g) || !(g.o.come === "scaccia" || good && g.o.va === "volo")) continue;
    const u = Math.max(0, Math.min(1, ((g.x - x0) * (x - x0) + (g.y - y0) * (y - y0)) / L));
    if (Math.hypot(g.x - x0 - u * (x - x0), g.y - y0 - u * (y - y0)) > (good ? g.w * .3 : Math.max(26, g.w * .5))) continue;   // sui buoni serve prenderli in pieno
    if (good) bugOops(g); else if (g.o.boss) bugShoo(g, vx); else bugFling(g, vx, vy);
  }
}

/* --- Il dito --- */
// Chi c'è sotto il dito: il più vicino, con un'area di tocco comoda anche per i piccoli. Nel dubbio il tocco va all'abusivo
function bugAt(x, y){
  const far = g => g.id === "gatto" ? (Math.abs(y - g.y) < 40 && (x - g.x) * g.dir < 34 ? .9 : 9) : Math.hypot(g.x - x, g.y - y) / Math.max(27, g.w * .56);
  const near = B.list.filter(bugLive).map(g => ({ g, d: far(g) })).filter(o => o.d <= 1);
  const rank = o => o.d + (o.g.o.come === "buono" ? .3 : 0);
  return near.sort((a, b) => rank(a) - rank(b))[0]?.g;
}
function bugDown(e){
  if (!B || !B.ready || B.paused || B.over) return;
  const x = e.clientX, y = e.clientY, P = { x, y, t: e.timeStamp, vx: 0, vy: 0, g: null }, g = bugAt(x, y);
  B.ptr.set(e.pointerId, P); try { B.field.setPointerCapture(e.pointerId); } catch (err) {}
  if (!g) return;
  if (g.o.come === "buono") return bugOops(g);
  if (g.o.come === "tap") return bugTap(g);
  if (g.o.come === "lancia") { P.g = g; g.st = "held"; g.el.classList.remove("eat"); g.el.classList.add("held"); return sfx("lift"); }
  if (g.o.come === "stacca") { P.g = g; g.peel = 0; return g.el.classList.add("peel"); }
  // chi vola, con un tocco secco, si sposta e basta: per mandarlo via serve il gesto, e glielo si ricorda
  if (!g.o.boss) { const a = Math.atan2(g.y - B.y, g.x - B.x); g.st = "go"; g.x += Math.cos(a) * 40; g.y += Math.sin(a) * 40; g.el.classList.remove("eat"); }
  bugTag(g, `<b>${COME.scaccia.l}</b>`);
}
function bugMove(e){
  const P = B?.ptr.get(e.pointerId); if (!P) return;
  const x = e.clientX, y = e.clientY, dt = Math.max(4, e.timeStamp - P.t) / 1000, x0 = P.x, y0 = P.y;
  P.vx = P.vx * .4 + (x - x0) / dt * .6; P.vy = P.vy * .4 + (y - y0) / dt * .6; P.x = x; P.y = y; P.t = e.timeStamp;
  if (B.paused || B.over) return;
  if (P.g?.st === "held") { P.g.x = x; P.g.y = y; }
  else if (P.g) { if (Math.hypot(x - P.g.x, y - P.g.y) > 50) bugDrop(P); }   // il dito è scivolato via prima che si staccasse
  else if (Math.hypot(P.vx, P.vy) > BUG.SWIPE) bugSweep(x0, y0, x, y, P.vx, P.vy);
}
function bugUp(e){
  const P = B?.ptr.get(e.pointerId); if (!P) return; B.ptr.delete(e.pointerId);
  const g = P.g; if (!g) return;
  const still = e.timeStamp - P.t > 90, edge = Math.min(P.x, P.y, B.W - P.x, B.H - P.y) < 26;   // fermo prima di lasciare: non è un lancio
  if (g.st === "held" && e.type === "pointerup" && !B.over && (edge || !still && Math.hypot(P.vx, P.vy) > BUG.THROW)) {
    P.g = null; const out = edge && (still || Math.hypot(P.vx, P.vy) < BUG.THROW); return bugFling(g, out ? P.x - B.x : P.vx, out ? P.y - B.y : P.vy); }
  bugDrop(P);
}
// Lasciato lì: chi era in mano riprende la strada, chi si stava staccando si riattacca
function bugDrop(P){ const g = P.g; P.g = null; if (g.st === "held") { g.st = "go"; g.daze = .5; } g.peel = undefined; g.el.classList.remove("held", "peel");
  if (!B.over) bugTag(g, `<b>${COME[g.o.come].l}</b>`); }
const bugHands = () => { B.ptr.forEach(P => P.g && bugDrop(P)); B.ptr.clear(); };

/* --- I guai grossi --- */
const bugPerch = side => ({ tx: B.x + side * B.size * .58, ty: B.base - B.size * .18 });   // dove si posa il piccione, accanto al vaso
function bugBoss(id){
  const { W, H } = B, dir = Math.random() < .5 ? 1 : -1;   // dir: da che parte guarda (1: entra da sinistra)
  sfx("door");
  if (id === "gatto") { const g = bugAdd(id, 0, 0, { dir, u: 0, y: B.soil + B.size * .14, x: dir > 0 ? 0 : W }); g.el.innerHTML = ospiteArt(id, () => OART.gatto(W)); return g; }
  bugAdd(id, dir > 0 ? -90 : W + 90, H * .12, { dir, v: 190, ...bugPerch(-dir) });
}
// Il piccione, scacciato, svolazza un po' più in là e poi ci riprova
function bugShoo(g, vx){
  if (g.cool > 0) return; g.cool = .45; sfx("fling"); bugSpark(g.x, g.y);
  if (--g.hp <= 0) { bugScore(3); return bugLeave(g); }
  Object.assign(g, { st: "go", away: true, v: 330, tx: Math.max(50, Math.min(B.W - 50, B.x + (g.x < B.x ? -1 : 1) * B.size * .95)), ty: g.y - 90 }); g.el.classList.add("fly");
}

/* --- Un attimo di gioco --- */
function bugStep(dt){
  if (B.over) { B.tail -= dt; B.list.slice().forEach(g => bugWalk(g, dt)); if (B.tail <= 0) { const b = B; B = null; bugResult(b); } return; }
  B.t += dt;
  while (B.plan.length && B.plan[0].t <= B.t) bugSpawn(B.plan.shift().id);
  if (B.wave < BUG_WAVES.length && B.t >= BUG_WAVES[B.wave][0] - 1) bugShout(BUG_SHOUT[B.wave++]);
  let eating = 0;
  for (const g of B.list.slice()) { bugWalk(g, dt); if (!B) return; if (g.st === "on") eating++; if (B.paused) return; }
  B.disc.classList.toggle("warn", eating > 0);
  if (B.hp <= 0) return bugEnd(false);
  bugFace(B.hp > BUG.FACE[0] ? "sana" : B.hp > BUG.FACE[1] ? "assetata" : "appassita");
  if (B.t >= BUG.TIME) bugEnd(true);
}
function bugWalk(g, dt){
  const o = g.o; if (g.wait > 0) { g.wait -= dt; return; }
  g.age += dt; if (g.cool > 0) g.cool -= dt;
  if (g.tag && (g.tagT -= dt) <= 0) { g.tag.remove(); g.tag = null; }
  if (g.st === "out") { g.vy += g.fall * dt; g.x += g.vx * dt; g.y += g.vy * dt; g.rot += g.spin * dt;
    if (g.x < -90 || g.x > B.W + 90 || g.y < -90 || g.y > B.H + 90) bugGone(g); return; }
  if (g.st === "flat") { if ((g.left -= dt) <= 0) bugGone(g); return; }
  if (g.st === "held") return;
  if (g.id === "gatto") return bugCat(g, dt);
  if (!g.met && g.x > 0 && g.x < B.W && g.y > 0 && g.y < B.H) bugMeet(g);
  if (g.tip && Math.min(g.x, B.W - g.x) > 34 && g.y > B.top + 30 && g.y < B.H - 50) return bugCoach(g);
  if (g.peel !== undefined) { if ((g.peel += dt) < BUG.PEEL) return;   // mentre lo tieni premuto sta fermo e non mangia
    B.ptr.forEach(P => { if (P.g === g) P.g = null; }); return bugFling(g, (Math.random() - .5) * 300, -420, { fall: 1900 }); }
  if (g.st === "on") {
    if (o.boss) { if ((g.next = (g.next ?? .5) - dt) <= 0) { g.next = .9; bugHurt(o.m, g.id); g.el.classList.remove("peck"); void g.el.offsetWidth; g.el.classList.add("peck"); sfx("bite"); } }
    else bugHurt(o.m * dt, g.id);
    return;
  }
  if (g.st === "work") return bugWork(g, dt);
  if (g.daze > 0) { g.daze -= dt; return; }
  // cammina verso la meta, ognuno a modo suo: ondeggiando, in fila, a salti, a scatti, volando di qua e di là
  const dx = g.tx - g.x, dy = g.ty - g.y, d = Math.hypot(dx, dy), fly = o.va === "volo", beat = (g.age * 1.1 + g.ph) % 1;
  let v = g.v * (fly ? 1.25 : 1); if (g.st === "go") v *= o.va === "salti" ? (beat < .3 ? 2.9 : .18) : o.va === "scatti" ? (beat < .5 ? 1.8 : .2) : 1;
  const a = Math.atan2(dy, dx) + (g.st === "bye" || o.boss ? 0 : Math.sin(g.age * (fly ? 3.4 : 2.2) + g.ph) * (fly ? 1 : .35) * Math.min(1, d / 90));
  const turn = Math.atan2(Math.sin(a - (g.a ?? a)), Math.cos(a - (g.a ?? a))); g.a = (g.a ?? a) + turn * Math.min(1, dt * 9);   // si gira con calma
  g.x += Math.cos(a) * v * dt; g.y += Math.sin(a) * v * dt;
  if (g.st === "bye") { if (d < 24 || g.x < -g.w || g.x > B.W + g.w || g.y < -g.w || g.y > B.H + g.w) bugGone(g); return; }
  if (d > 5 + v * dt) return;
  if (g.away) { g.away = false; Object.assign(g, { v: 120 }, bugPerch(g.x < B.x ? -1 : 1)); return; }
  if (o.come === "buono") { g.st = "work"; g.left = o.pranzo ? .12 : o.mangia ? 4.5 : 1.7; g.next = .5; }
  else { g.st = "on"; g.el.classList.remove("fly"); if (!o.boss) g.el.classList.add("eat"); sfx("bite"); }
}
// I buoni sulla pianta: chi mangia i parassiti salta addosso al più vicino, gli altri fanno bene e basta. Poi se ne vanno
function bugWork(g, dt){
  const o = g.o, p = g.prey;
  if (p) { const dx = p.x - g.x, dy = p.y - g.y, d = Math.hypot(dx, dy); if (!bugLive(p)) g.prey = null;
    else if (d < 12) { g.prey = null; g.next = .7; bugScore(1); bugSpark(p.x, p.y); sfx("squash"); bugGone(p); }
    else { g.a = Math.atan2(dy, dx); g.x += dx / d * Math.min(d, 380 * dt); g.y += dy / d * Math.min(d, 380 * dt); }
    return; }
  if (o.mangia && (g.next -= dt) <= 0) { g.next = .4;
    let min = B.R * 1.3; for (const q of B.list) { const d = Math.hypot(q.x - g.x, q.y - g.y);
      if (bugLive(q) && !q.o.boss && q.o.come !== "buono" && (o.mangia === "tutti" || o.mangia.includes(q.id)) && d < min) { min = d; g.prey = q; } } }
  if ((g.left -= dt) > 0) return;
  const good = o.cura || o.pranzo;
  if (good) { bugHeal(good); sfx("grow"); B.pot.classList.remove("yum"); void B.pot.offsetWidth; B.pot.classList.add("yum"); }
  if (o.pranzo || o.terra) { if (o.pranzo) bugFx("bsay", "Gnam.", 1100).style.cssText = `left:${g.x}px;top:${g.y - 20}px`; return bugGone(g); }   // mangiato, o sparito nella terra
  bugLeave(g);
}
// Il gatto: u è quanto è entrata la zampa (0 fuori, 1 al vaso). Avanza da solo, ogni tocco la respinge
function bugCat(g, dt){
  if (!g.met && g.u > .16) bugMeet(g);
  const back = g.st === "bye" || (g.push > 0 && (g.push -= dt, true));
  g.u += (back ? -2.3 : .15 * B.k) * dt;
  if (g.st === "bye" ? g.u < -.1 : g.u < -.02) { if (g.st === "bye") return bugGone(g); g.u = -.02; }
  if (g.u >= 1) { bugHurt(g.o.m, g.id); bugShake(); g.push = .24; }
  g.x = (g.dir > 0 ? 0 : B.W) + g.dir * g.u * (B.W / 2 - B.size * .25);
}

/* --- Sullo schermo --- */
function bugDraw(){
  for (const g of B.list) { if (g.wait > 0) continue;
    const { x, y, w, h, o } = g; let tf;
    if (g.id === "gatto") tf = `translate(${r1(x - w * (g.dir > 0 ? .937 : .063))}px,${r1(y - h * .72)}px) scaleX(${g.dir})`;   // .937, .72: dove sta la punta della zampa nel disegno
    else { const c = Math.cos(g.a ?? 0), side = o.side || o.boss; if (side && Math.abs(c) > .15 && g.st !== "held") g.flip = c < 0 ? -1 : 1; if (g.id === "piccione" && g.st === "on") g.flip = x < B.x ? 1 : -1;
      const turn = side ? (o.boss ? 0 : Math.sin(g.a ?? 0) * 20 * (g.flip || 1)) : (g.a ?? 0) * 57.3 + 90;
      tf = `translate(${r1(x - w / 2)}px,${r1(y - h / 2)}px) rotate(${r1(turn + g.rot)}deg)${side ? ` scaleX(${g.flip || 1})` : ""}${g.st === "held" ? " scale(1.18)" : ""}`; }
    g.el.style.transform = tf;
    if (g.tag) { const W2 = g.tag.offsetWidth / 2 + 8; g.tag.style.transform = `translate(${r1(Math.max(W2, Math.min(B.W - W2, x)))}px,${r1(Math.max(B.top + 30, y - (g.id === "gatto" ? 46 : h * .5) - 8))}px) translate(-50%,-100%)`; }
  }
  const left = Math.max(0, BUG.TIME - B.t); B.bar.firstChild.style.width = `${left / BUG.TIME * 100}%`; B.bar.classList.toggle("low", left < 10);
  B.bar.lastChild.textContent = Math.ceil(left);
}

/* --- Pausa e fine --- */
// Dalla X in alto, o da sola se l'app va in secondo piano
function bugPause(){
  if (!B || B.over || document.querySelector(".modal, .coach")) return;
  const me = B; bugHands(); B.paused = true;
  const m = ask("Sfratto in pausa", "Gli ospiti aspettano sul pianerottolo. Se esci adesso, il lavoro fatto finora non conta.", "Esci", () => { const i = B.i; B = null; save(); tab = "path"; render(); centerCurrent(false, i); }, "Continuo");
  whenClosed(m, () => { if (B === me) B.paused = false; });
}
document.addEventListener("visibilitychange", () => { if (document.hidden) bugPause(); });
function bugEnd(ok){
  bugHands(); B.over = ok ? "ok" : "ko"; B.tail = ok ? 1 : 1.6; B.disc.classList.remove("warn");
  if (!ok) bugFace("secca");
  bugShout(ok ? "Fuori tutti!" : "Occupazione", B.over); sfx(ok ? "level" : "ko");
  // hai vinto: chi è rimasto scappa (i buoni con calma); hai perso: fanno festa
  if (ok) B.list.slice().forEach(g => { if (!bugLive(g)) return; g.o.come === "buono" || g.o.boss ? bugLeave(g) : bugFling(g, g.x - B.x || 1, g.y - B.y, { free: true }); });
  else B.list.forEach(g => { if (bugLive(g)) { g.st = "flat"; g.left = 9; g.el.classList.add("party"); } });
}
function bugResult(b){
  const { i, st, plant, score } = b, N = bugs(), ok = b.over === "ok", replay = S.done.includes(st.id), back = () => { tab = "path"; render(); centerCurrent(false, i); };
  if (b.test) { back(); return toast(ok ? `Prova superata: ${score} fuori, ${b.wrong} sbagliati, pianta al ${Math.round(b.hp)}%.` : `Prova persa a ${Math.ceil(BUG.TIME - b.t)} secondi dalla fine: ${score} fuori.`); }
  if (ok) {
    delete N.lost[st.id];
    // la curiosità: su uno degli ospiti di oggi, di preferenza una mai letta
    const seen = [...b.seen], id = exPick(seen.filter(x => !N.facts.includes(x))) || exPick(seen); if (!N.facts.includes(id)) N.facts.push(id);
    // la pianta difesa si conosce un po' meglio, ma solo se l'hai già scoperta: le presentazioni si fanno nelle lezioni
    const before = {}, gained = {}, met = S.discovered.includes(plant); if (met) { before[plant] = kOf(plant); gained[plant] = 1; S.knowledge[plant] = Math.min(RULES.knowledgeMax, kOf(plant) + 1); }
    L = { i, li: 0, step: st, items: [], idx: 0, mistakes: b.wrong, gained, before, seen: met ? [plant] : [], replay, drops: replay ? 0 : NIGHT_GOCCE, dPlus: replay ? 0 : NIGHT_GOCCE,
      title: `${score} ${score === 1 ? "ospite" : "ospiti"} fuori`, dLabel: "Ospiti sfrattati", line: OSPITI[id].vero };
    return finishLesson();
  }
  const lost = N.lost[st.id] = (N.lost[st.id] || 0) + 1, pays = !replay && !limFree(st); if (pays) limUse(st);   // anche perdere usa la tacca
  save();
  // chi ha fatto più danni, col gesto giusto per la prossima volta
  const worst = Object.entries(b.hurt).sort((x, y) => y[1] - x[1]).slice(0, 3).map(([id]) => id === "tu" ? `<li>${mascot(38, "sad")}<span>Tu<small>Hai toccato chi lavorava per la pianta</small></span></li>`
    : `<li><span class="bface">${ospiteArt(id)}</span><span>${OSPITI[id].n}<small>${COME[OSPITI[id].come].t}: ${OSPITI[id].l || COME[OSPITI[id].come].s}</small></span></li>`).join("");
  const s = Math.ceil(BUG.TIME - b.t), left = limLeft(), skip = !replay && lost >= BUG.SKIP;
  const cost = !pays ? "" : left ? `Ti è costata una tacca, te ne ${left === 1 ? "resta una" : "restano due"}.` : "Era la tua ultima tacca.";
  app.innerHTML = `<section class="lesson sfres"><div class="lhead"><button id="quit" aria-label="Chiudi">${ICON.x}</button></div>
    <h2>Si sono presi la casa</h2><p class="sfscore"><b>${score}</b> fuori</p>
    <p class="sfline">Mancavano ${s} ${s === 1 ? "secondo" : "secondi"}. ${cost} ${lost > BUG.EASE_MAX ? "Più piano di così non sanno andare." : "La prossima volta arrivano più piano."}</p>
    <ul class="sflist bworst">${worst}</ul>
    <div class="lfoot sfacts"><button class="btn" id="bgAgain">${pays && !left ? limEmpty : "Riprova"}</button><button class="btn outline" id="bgBack">Torna al percorso</button>${skip ? `<button class="btn ghost" id="bgSkip">Salta, senza gocce</button>` : ""}</div></section>`;
  scrollTo(0, 0);
  document.getElementById("quit").onclick = document.getElementById("bgBack").onclick = back;
  document.getElementById("bgAgain").onclick = () => bugIntro(i);   // col pollice scarico apre la finestra per ricaricarlo
  // un gioco di riflessi non deve chiudere la strada a nessuno: dopo qualche sconfitta la casella si può saltare (niente gocce; le tacche le hai già pagate)
  if (skip) document.getElementById("bgSkip").onclick = () => { S.prog[st.id] = 1; S.done.push(st.id); delete N.lost[st.id]; save(); back(); };
}
