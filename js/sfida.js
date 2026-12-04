/* ===================== SFIDA: PRONTO SOCCORSO VERDE (prototipo) =====================
   Arrivano 3 piante malate. Di ognuna vedi un indizio alla volta: puoi fare la diagnosi subito
   (più punti, più rischio) o chiedere un altro indizio (meno punti, più sicurezza). Se sbagli, paziente perso.
   Punti per paziente: diagnosi giusta al 1° indizio = 4, al 2° = 3, al 3° = 2, al 4° = 1. Sbagliata = 0. Massimo 12.

   Sfida con gli amici SENZA server: tutta la partita nasce da un numero (il "seme"). Stesso seme = stessi pazienti,
   stesso ordine delle risposte. Il link che mandi contiene il seme, il tuo nome e i tuoi risultati:
   l'amico lo apre, gioca la stessa identica partita e alla fine vede il confronto. Se ti rimanda il suo link,
   tu (che quella partita l'hai già giocata) vedi direttamente il confronto.
   Si carica PRIMA di app.js (che al primo disegno usa sfidaBox): qui dentro le cose di app.js si usano solo dopo un tocco. */

// Casi clinici. Gli indizi vanno dal vago al preciso: il primo da solo non basta, l'ultimo non lascia dubbi.
// o[0] è sempre la diagnosi giusta (l'ordine a schermo lo mescola il seme).
const CASES = [
  { plant:"pothos", who:"3 anni. Ha visto cose.",
    clues:["Alcune foglie stanno diventando gialle.", "Ingialliscono prima quelle in basso, e sono molli, non secche.", "La terra è ancora umida, anche se l’hai annaffiata cinque giorni fa.", "Nel coprivaso ci sono due dita d’acqua ferma."],
    o:["Troppa acqua: le radici stanno marcendo", "Ha sete: va annaffiata di più", "Troppo sole diretto", "Le manca il concime"],
    why:"Foglie gialle e molli con la terra sempre bagnata sono il segnale classico: le radici senza aria marciscono. Svuota il coprivaso e lascia asciugare la terra prima di annaffiare di nuovo." },
  { plant:"basilico", who:"Del supermercato, 2 settimane. Ottimista.",
    clues:["Cresce, ma è diventato tutto alto e sottile.", "Le foglie nuove sono piccole e verde pallido.", "I fusti si piegano tutti dalla stessa parte.", "Sta sul tavolo della cucina, a tre metri dalla finestra."],
    o:["Poca luce: si allunga per cercarla", "Troppa acqua", "Vaso troppo piccolo", "Fa troppo freddo"],
    why:"Fusti lunghi, foglie piccole e pallide, tutto piegato verso la finestra: si chiama filatura, la pianta si allunga a cercare la luce. Il basilico vuole almeno 6 ore di luce, meglio se di sole." },
  { plant:"calathea", who:"1 anno. Drammatica di natura.",
    clues:["Le foglie hanno i bordi marroni.", "I bordi marroni sono secchi e croccanti, non molli.", "Durante il giorno alcune foglie si arrotolano su sé stesse.", "È inverno e la pianta sta sopra il termosifone acceso."],
    o:["Aria troppo secca e calda", "Troppa acqua", "Troppo poca luce", "Ha preso freddo"],
    why:"Bordi secchi e croccanti e foglie che si arrotolano: la calathea viene dal sottobosco umido e il termosifone la disidrata. Allontanala dal calore e aumenta l’umidità, per esempio con un sottovaso di argilla espansa bagnata." },
  { plant:"echeveria", who:"4 anni. Pensava di essere immortale.",
    clues:["Sono comparse delle macchie sulle foglie.", "Le macchie sono beige, secche e piatte, come carta.", "Le macchie ci sono solo sulle foglie rivolte da una parte.", "Tre giorni fa l’hai spostata dal salotto al balcone, in pieno sole."],
    o:["Scottatura: troppo sole tutto di colpo", "Troppa acqua", "Un fungo delle foglie", "Il gelo della notte"],
    why:"Anche le succulente si scottano se passano dall’ombra al sole pieno senza abituarsi. Le macchie restano, ma la pianta si salva: abituala al sole un po’ alla volta, partendo da qualche ora al mattino." },
  { plant:"ficus", who:"5 anni. Si sente osservato.",
    clues:["Le foglie sembrano opache e un po’ scolorite.", "Da vicino, le foglie sono piene di puntini chiari.", "Sotto le foglie c’è una polverina che, se guardi bene, si muove.", "Tra foglia e fusto ci sono ragnatele sottilissime."],
    o:["Ragnetto rosso", "Cocciniglia", "Troppo sole", "Poca acqua"],
    why:"Puntini chiari, polverina che si muove e ragnatele finissime: è il ragnetto rosso, un acaro che adora l’aria calda e secca. Lava le foglie sopra e sotto e aumenta l’umidità, per qualche settimana: le uova resistono." }
];
const CH = { N: 3, MAXP: 4 };   // pazienti per partita, punti massimi per paziente

// Numeri "casuali" che dipendono solo dal seme (mulberry32): stesso seme, stessa sequenza, su qualunque telefono
function seededRng(seed){ let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function seededShuffle(arr, rnd){ const b = arr.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
// La partita di un seme: quali casi, e per ognuno l'ordine delle risposte (k = indice originale, 0 = giusta)
function buildMatch(seed){
  const rnd = seededRng(seed);
  return seededShuffle(CASES.map((_, k) => k), rnd).slice(0, CH.N).map(ci => ({ ci, order: seededShuffle([0, 1, 2, 3], rnd) }));
}
const pts = r => r > 0 ? CH.MAXP + 1 - r : 0;   // r = indizi usati (positivo = salvato, negativo = perso)
const total = rs => rs.reduce((s, r) => s + pts(r), 0);
const grid = rs => rs.map(r => "🔍".repeat(Math.abs(r)) + (r > 0 ? "✅" : "💀")).join("  ");
const chState = () => (S.ch = S.ch || { name:"", played:{} });

// Link: tutto nell'#, così funziona anche da file e senza server. JSON → base64 "da URL" (niente + / =)
const enc = o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const dec = s => { try { return JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/"))))); } catch (e) { return null; } };
const chLink = (seed, rs) => location.origin + location.pathname + "#sfida=" + enc({ s: seed, n: chState().name || "Un amico", r: rs });

let C = null;   // la partita in corso

// Ingresso: riquadro fisso sotto l'intestazione della zona
const sfidaBox = () => `<button class="sfbox" data-sfida="1" aria-label="Sfida: Pronto Soccorso Verde"><span class="sfico" aria-hidden="true">${SF_IC}</span><span>Sfida</span></button>`;
const SF_IC = `<svg viewBox="0 0 32 32" width="30" height="30"><rect x="4" y="8" width="24" height="18" rx="5" fill="#fff"/><rect x="11" y="4" width="10" height="6" rx="2" fill="none" stroke="#fff" stroke-width="2.4"/><path d="M16 12v10M11 17h10" stroke="#E4483E" stroke-width="3.4" stroke-linecap="round"/></svg>`;

// Schermata d'inizio. from = sfida arrivata da un link ({s, n, r}), altrimenti partita nuova
function openSfida(from){
  const st = chState();
  if (from && st.played[from.s]) return showResult(from.s, st.played[from.s], from);   // già giocata: confronto e basta
  const seed = from ? from.s : 1 + Math.floor(Math.random() * 999999);
  const intro = from ? `<p class="sfwho"><b>${esc(from.n)}</b> ti sfida: ha fatto <b>${total(from.r)}/${CH.N * CH.MAXP}</b>.</p>` : "";
  const m = modal(`<div class="sfintro"><div class="sfbadge">${SF_IC.replace('width="30" height="30"', 'width="48" height="48"')}</div><h2>Pronto Soccorso Verde</h2>${intro}
    <ol class="sfrules"><li>Arrivano <b>${CH.N} piante malate</b>.</li><li>Di ognuna vedi <b>un indizio alla volta</b>.</li><li>Quando sei sicuro, <b>fai la diagnosi</b>. Prima la fai, più punti prendi: ${CH.MAXP}, ${CH.MAXP - 1}, ${CH.MAXP - 2}, 1.</li><li>Se sbagli, <b>il paziente è perso</b>. Zero punti.</li></ol>
    <p class="sfnote">Poi mandi il link a un amico: gioca gli stessi identici pazienti e vedete chi è il dottore migliore.</p></div>
    <button class="btn" id="sfGo">${from ? "Accetta la sfida" : "Inizia"}</button>`);
  m.querySelector("#sfGo").onclick = () => { m.remove(); C = { seed, match: buildMatch(seed), idx: 0, shown: 1, rs: [], from }; showPatient(); };
}

function showPatient(){
  const p = C.match[C.idx], c = CASES[p.ci];
  const now = CH.MAXP + 1 - C.shown;
  const clues = c.clues.map((t, k) => k < C.shown ? `<li class="sfclue${k === C.shown - 1 && k ? " new" : ""}"><span class="sfn">${k + 1}</span>${esc(t)}</li>` : "").join("");
  const more = C.shown < c.clues.length ? `<button class="sfmore" id="sfMore">${ICON_PLUS}<span>Altro indizio<small>La diagnosi varrà 1 punto in meno</small></span></button>` : `<p class="sfall">Hai visto tutti gli indizi.</p>`;
  app.innerHTML = `<section class="lesson sfgame"><div class="lhead"><button id="quit" aria-label="Esci dalla sfida">${ICON.x}</button>
      <div class="sfsteps" aria-label="Paziente ${C.idx + 1} di ${CH.N}">${C.match.map((_, k) => `<i class="${k < C.idx ? (C.rs[k] > 0 ? "ok" : "ko") : k === C.idx ? "cur" : ""}"></i>`).join("")}</div></div>
    <div class="sfpat"><div class="sfpic">${plantSVG(c.plant, 86)}</div><div><small>Paziente ${C.idx + 1} di ${CH.N}</small><b>${PLANTS[c.plant].name}</b><span>${esc(c.who)}</span></div></div>
    <h3 class="sfh">Sintomi</h3><ol class="sfclues">${clues}</ol>${more}
    <h3 class="sfh">La tua diagnosi <span class="sfpts" aria-label="Se rispondi adesso prendi ${now} punti">${"●".repeat(now)}<em>${"●".repeat(CH.MAXP - now)}</em> ${now} ${now === 1 ? "punto" : "punti"}</span></h3>
    <div class="opts">${p.order.map(k => `<button class="opt" data-k="${k}">${esc(c.o[k])}</button>`).join("")}</div></section>
    <div class="sheet" id="sheet" role="status" aria-live="polite"></div>`;
  document.getElementById("quit").onclick = () => ask("Lasci il pronto soccorso?", "I pazienti restano lì. Nessuno ti giudica. (Le piante sì.)", "Esci", () => { C = null; render(); }, "Resto");
  document.getElementById("sfMore")?.addEventListener("click", () => { C.shown++; showPatient(); app.querySelector(".sfclue.new")?.scrollIntoView({ block: "nearest", behavior: "smooth" }); });
  app.querySelectorAll(".sfgame .opt").forEach(b => b.onclick = () => diagnose(+b.dataset.k));
}
const ICON_PLUS = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M16 16l5 5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg>`;

function diagnose(k){
  const c = CASES[C.match[C.idx].ci], ok = k === 0, r = ok ? C.shown : -C.shown;
  C.rs.push(r);
  app.querySelectorAll(".sfgame .opt, #sfMore").forEach(x => { x.disabled = true; const v = +x.dataset.k; if (v === 0) x.classList.add("ok"); else if (v === k) x.classList.add("ko"); });
  const sh = document.getElementById("sheet");
  sh.className = "sheet " + (ok ? "ok" : "ko");
  const title = ok ? ["Salvato!", "Dimesso con lode.", "Paziente stabile.", "Dottore vero."][C.shown - 1] : ["Paziente perso.", "Ora del decesso: adesso.", "Non ce l’ha fatta.", "Il vaso è vuoto, come il tuo sguardo."][Math.floor(Math.random() * 4)];
  sh.innerHTML = `<h3>${ok ? `${title} +${pts(r)}` : title}</h3><p>${ok ? "" : `Era: <b>${esc(c.o[0])}</b>. `}${esc(c.why)}</p><button class="btn ${ok ? "" : "bad"}" id="cont">${C.idx + 1 < CH.N ? "Prossimo paziente" : "Vedi il referto"}</button>`;
  requestAnimationFrame(() => sh.classList.add("show"));
  document.getElementById("cont").onclick = () => { C.idx++; C.shown = 1; if (C.idx < CH.N) showPatient(); else { chState().played[C.seed] = C.rs; save(); showResult(C.seed, C.rs, C.from); } };
}

// Referto finale: punteggio, griglia, eventuale confronto con chi ti ha sfidato, e il link da mandare
function showResult(seed, rs, from){
  C = null;
  const me = total(rs), max = CH.N * CH.MAXP, match = buildMatch(seed);
  const row = (r, k) => { const c = CASES[match[k].ci]; return `<li class="${r > 0 ? "ok" : "ko"}">${plantSVG(c.plant, 34)}<span>${PLANTS[c.plant].name}</span><b>${"🔍".repeat(Math.abs(r))}${r > 0 ? "✅" : "💀"}</b></li>`; };
  let vs = "";
  if (from) { const him = total(from.r);
    vs = `<div class="sfvs"><div><small>Tu</small><b>${me}</b></div><span>${me > him ? "Hai vinto" : me < him ? "Ha vinto " + esc(from.n) : "Pareggio"}</span><div><small>${esc(from.n)}</small><b>${him}</b></div></div>`; }
  app.innerHTML = `<section class="lesson sfres"><div class="lhead"><button id="quit" aria-label="Chiudi">${ICON.x}</button></div>
    <h2>Referto</h2><p class="sfscore"><b>${me}</b>/${max}</p><p class="sfline">${me === max ? "Primario. Le piante ti scrivono lettere." : me >= max * .66 ? "Dottore affidabile. Qualche paziente ti manda i fiori." : me >= max * .33 ? "Specializzando. Stai imparando, a spese loro." : "Hai la mano verde come un semaforo rosso."}</p>
    ${vs}<ul class="sflist">${rs.map(row).join("")}</ul>
    <div class="lfoot sfacts"><button class="btn" id="sfShare">${from ? "Rimanda il risultato a " + esc(from.n) : "Sfida un amico"}</button><button class="btn ghost" id="sfNew">Nuova partita</button></div></section>`;
  document.getElementById("quit").onclick = () => render();
  document.getElementById("sfNew").onclick = () => openSfida();
  document.getElementById("sfShare").onclick = () => withName(() => share(seed, rs));
}

function withName(then){
  if (chState().name) return then();
  const m = modal(`<h2>Come ti chiami?</h2><p style="color:var(--ink-2);margin:6px 0 14px">Così il tuo amico sa chi lo sta sfidando.</p><input class="sfname" id="sfName" maxlength="20" autocomplete="nickname" placeholder="Il tuo nome"><button class="btn" id="sfOk">Continua</button>`);
  const inp = m.querySelector("#sfName"); setTimeout(() => inp.focus(), 50);
  m.querySelector("#sfOk").onclick = () => { const v = inp.value.trim(); if (!v) return inp.focus(); chState().name = v; save(); m.remove(); then(); };
}
async function share(seed, rs){
  const url = chLink(seed, rs), text = `🚑 Pronto Soccorso Verde\n${chState().name}: ${total(rs)}/${CH.N * CH.MAXP}\n${grid(rs)}\nRiesci a salvarne di più?`;
  try { if (navigator.share) { await navigator.share({ title: "Pronto Soccorso Verde", text, url }); return; } } catch (e) { if (e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(text + "\n" + url); toast("Link copiato. Incollalo nella chat con chi vuoi umiliare."); }
  catch (e) { modal(`<h2>Copia il link</h2><textarea class="sfname" rows="5" readonly>${esc(text + "\n" + url)}</textarea>`); }
}

document.addEventListener("click", e => { if (e.target.closest("[data-sfida]")) { e.stopPropagation(); openSfida(); } }, true);
// Arrivo da un link di sfida: si apre dopo lo splash, e l'indirizzo si ripulisce (ricaricando non riparte)
(function fromLink(){
  const h = location.hash.match(/^#sfida=(.+)$/); if (!h) return;
  const d = dec(h[1]); history.replaceState(null, "", location.pathname + location.search);
  if (!d || !Number.isFinite(d.s) || !Array.isArray(d.r) || d.r.length !== CH.N) return;
  d.n = String(d.n || "Un amico").slice(0, 20);
  setTimeout(() => openSfida(d), 1800);
})();
