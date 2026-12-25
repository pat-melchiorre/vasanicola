/* ===================== TURNO DI NOTTE DAL VIVO =====================
   Due giocatori, stessa partita, nello stesso momento. Funziona anche da ospite (sessione anonima di Firebase).
   - Chi crea apre una "stanza": un codice di 4 lettere (e un link #stanza=CODICE da mandare).
   - Chi entra scrive il codice o apre il link. Appena c'è, la partita parte per tutti e due.
   - Si giocano gli stessi pazienti (stesso seme, come nella sfida con il link) e mentre giochi vedi
     i punti dell'altro salire dal vivo, al posto del "fantasma".
   La stanza è un documento Firestore rooms/{codice}:
     { seed, at, state: "wait" | "go", host:{uid,name}, guest:{uid,name}|null,
       he/ge: eventi di host/guest in testo (Firestore non vuole liste dentro liste), hd/gd: ha finito }
   Regole (vedi la console): legge chiunque abbia una sessione; crea solo chi si mette come host;
   aggiorna solo l'host, chi entra in una stanza vuota, o il guest già dentro. */
const LIVE_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ";   // niente I, L, O: al telefono si confondono con 1 e 0
let LV = null;   // { code, role: "host" | "guest", room, unsub }

const roomRef = code => CLOUD.fb.fs.doc(CLOUD.fb.db, "rooms", code);
const liveName = () => chState().name || S.profile?.name || "Un amico";
const otherRole = r => r === "host" ? "guest" : "host";
const evOf = (room, role) => { try { return JSON.parse(room?.[role[0] + "e"] || "[]"); } catch (e) { return []; } };

function liveStop(){ LV?.unsub?.(); clearInterval(LV?.poll); LV = null; }

// Ingresso: crea o entra
function openLive(){
  if (!CLOUD.on) return toast("La sfida dal vivo arriva a breve.");
  withName(() => {
    const m = modal(`<div class="sfintro"><div class="sfbadge">${SF_IC.replace('width="30" height="30"', 'width="48" height="48"')}</div><h2>Turno di notte dal vivo</h2>
      <p class="pnote">Stessi pazienti, stesso momento. Mentre giochi vedi i punti dell’altro salire.</p></div>
      <button class="btn" id="lvNew">Crea una stanza</button><button class="btn outline" id="lvJoin">Ho un codice</button>`, { back: true });
    m.querySelector("#lvNew").onclick = () => { m.remove(); liveCreate(); };
    m.querySelector("#lvJoin").onclick = () => liveAskCode();
  });
}
function liveAskCode(pre){
  const m = modal(`<h2>Entra nella stanza</h2><p class="pnote">Scrivi il codice che ti ha mandato il tuo amico.</p>
    <input class="field lvcode" id="lvCode" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(pre || "")}" aria-label="Codice della stanza">
    <p class="perr" role="alert"></p><button class="btn" id="pOk">Entra</button>`, { back: true });
  const inp = m.querySelector("#lvCode"); inp.oninput = () => inp.value = inp.value.toUpperCase().replace(/[^A-Z]/g, "");
  setTimeout(() => inp.focus(), 250);
  const go = async () => { const b = m.querySelector("#pOk"), err = m.querySelector(".perr"); if (b.disabled) return;
    if (inp.value.length !== 4) { err.textContent = "Il codice ha 4 lettere."; return; }
    b.disabled = true; err.textContent = ""; const msg = await liveJoin(inp.value); if (msg) { err.textContent = msg; b.disabled = false; } else m.remove(); };
  m.querySelector("#pOk").onclick = go; inp.addEventListener("keydown", e => { if (e.key === "Enter") go(); });
}

async function liveCreate(){
  const wait = liveWaiting("…");
  try {
    const me = await cloudSession(), fs = CLOUD.fb.fs;
    let code = "";
    for (let k = 0; k < 6 && !code; k++) {   // un codice libero (o lasciato da una stanza vecchia di più di un giorno)
      const c = Array.from({ length: 4 }, () => LIVE_CHARS[Math.floor(Math.random() * LIVE_CHARS.length)]).join("");
      const snap = await fs.getDoc(roomRef(c));
      if (!snap.exists() || Date.now() - (snap.data().at || 0) > 864e5) code = c;
    }
    if (!code) throw new Error("nocode");
    await fs.setDoc(roomRef(code), { seed: 1 + Math.floor(Math.random() * 999999), at: Date.now(), state: "wait",
      host: { uid: me.uid, name: liveName() }, guest: null, he: "[]", ge: "[]", hd: false, gd: false });
    liveListen(code, "host");
    wait.setCode(code);
  } catch (e) { wait.remove(); toast("Non riesco a creare la stanza. Controlla la connessione e riprova."); }
}

async function liveJoin(code){
  try {
    const me = await cloudSession(), fs = CLOUD.fb.fs;
    const msg = await fs.runTransaction(CLOUD.fb.db, async tx => {
      const snap = await tx.get(roomRef(code));
      if (!snap.exists()) return "Non c’è nessuna stanza con questo codice.";
      const r = snap.data();
      if (r.host.uid === me.uid) return "Questa stanza l’hai creata tu: il codice va mandato all’altro.";
      if (r.guest && r.guest.uid !== me.uid) return "In questa stanza stanno già giocando in due.";
      // già partita: si può (ri)entrare finché l'host sta giocando, per esempio se eri uscito per sbaglio.
      // Riparti da zero con gli stessi pazienti, e l'altro ti vede salire.
      if (r.state !== "wait" && (r.hd || Date.now() - (r.at || 0) > 15 * 60e3)) return "Questa partita è già finita.";
      tx.update(roomRef(code), { guest: { uid: me.uid, name: liveName() }, gd: false, ge: "[]" });
      return null;
    });
    if (msg) return msg;
    liveListen(code, "guest");
    liveWaiting(code, true);
    return null;
  } catch (e) { return "Non riesco a entrare. Controlla la connessione e riprova."; }
}

// La finestra d'attesa: il codice in grande, il link da mandare, chi c'è
function liveWaiting(code, guest){
  const m = modal(`<div class="lvwait"><h2>${guest ? "Sei dentro" : "La tua stanza"}</h2>
      <p class="pnote">${guest ? "Si parte appena siete pronti." : "Manda il codice al tuo amico. Si parte appena entra."}</p>
      <div class="lvbig" aria-label="Codice della stanza">${esc(code)}</div><p class="lvwho" aria-live="polite">${guest ? "" : "In attesa di un avversario…"}</p></div>
      ${guest ? "" : `<button class="btn" id="lvShare">Manda il link</button>`}<button class="btn outline" id="lvCancel">Annulla</button>`);
  m.setCode = c => { code = c; m.querySelector(".lvbig").textContent = c; };
  m.querySelector("#lvShare")?.addEventListener("click", async () => {
    const url = location.origin + location.pathname + "#stanza=" + code, text = `🚑 Turno di notte dal vivo: entra nella mia stanza, codice ${code}`;
    try { if (navigator.share) { await navigator.share({ title: "Turno di notte", text, url }); return; } } catch (e) { if (e.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(text + "\n" + url); toast("Link copiato."); } catch (e) { toast("Il codice è " + code); }
  });
  const cancel = () => { const was = LV; liveStop(); m.remove();
    if (was?.role === "host") CLOUD.fb.fs.deleteDoc(roomRef(was.code)).catch(() => {});
    else if (was) CLOUD.fb.fs.updateDoc(roomRef(was.code), { guest: null }).catch(() => {}); };
  // si esce solo con Annulla: un tocco fuori o il trascinamento in giù chiudevano la stanza senza volerlo
  m.querySelector("#lvCancel").onclick = cancel; m.cancel = () => {};
  m.classList.add("lvmodal");
  return m;
}

// Ascolta la stanza: entra l'altro → si parte; durante la partita aggiorna i suoi punti; alla fine il confronto.
// Due strade per sapere cosa succede, perché su alcuni telefoni (i browser dentro WhatsApp o Instagram) l'ascolto
// in tempo reale di Firestore si blocca senza dire niente: l'ascolto (onSnapshot) e, in più, una lettura ogni 2 secondi.
// Arrivano le stesse notizie due volte: il gestore è fatto per non fare mai due volte la stessa cosa.
function liveListen(code, role){
  liveStop();
  const fs = CLOUD.fb.fs, ref = roomRef(code);
  LV = { code, role, room: null };
  const onRoom = snap => {
    if (!LV || LV.code !== code) return;
    if (!snap.exists()) { liveStop(); document.querySelector(".lvmodal")?.remove(); if (!G) toast("La stanza è stata chiusa."); return; }
    const r = LV.room = snap.data(), me = CLOUD.fb.au?.currentUser?.uid;
    const wait = document.querySelector(".lvmodal");
    if (r.state === "wait") {
      const who = wait?.querySelector(".lvwho");
      if (who) who.textContent = role === "host" ? (r.guest ? (r.guest.ready ? `${r.guest.name} è entrato. Si parte!` : `${r.guest.name} sta entrando…`) : "In attesa di un avversario…") : `Contro ${r.host.name}. Si parte!`;
      // l'ospite dice "ci sono" appena vede la stanza: così l'host sa che lo sta ascoltando davvero
      if (role === "guest" && r.guest && r.guest.uid === me && !r.guest.ready && !LV.readySent) { LV.readySent = true; fs.updateDoc(ref, { guest: { ...r.guest, ready: true } }).catch(() => { LV && (LV.readySent = false); }); }
      // parte l'host, quando l'altro è pronto: una pausa per leggere il nome
      if (role === "host" && r.guest?.ready && !LV.starting) { LV.starting = true; setTimeout(() => LV && fs.updateDoc(ref, { state: "go" }).catch(() => { LV && (LV.starting = false); }), 1500); }
      if (role === "host" && !r.guest) LV.starting = false;   // è uscito prima di partire: si torna ad aspettare
    }
    if (r.state === "go" && !LV.started) { LV.started = true; wait?.remove(); startGame(r.seed, null, { code, role }); }
    // durante la partita i punti dell'altro li legge loop(); a partita finita ridisegniamo il confronto
    if (LV.ended) liveResultUpdate();
  };
  LV.unsub = fs.onSnapshot(ref, onRoom, () => {});   // se l'ascolto si rompe, resta la lettura ogni 2 secondi
  LV.poll = setInterval(() => { if (LV?.code === code) fs.getDoc(ref).then(onRoom).catch(() => {}); }, 2000);
}

// Le chiamate dalla partita (js/sfida.js)
function liveSend(ev, done){
  if (!LV) return;
  const k = LV.role[0], data = { [k + "e"]: JSON.stringify(ev) }; if (done) data[k + "d"] = true;
  CLOUD.fb.fs.updateDoc(roomRef(LV.code), data).catch(() => {});
}
function liveRival(){
  if (!LV?.room) return null;
  const o = otherRole(LV.role), r = LV.room;
  return { name: r[o]?.name || "L’altro", ev: evOf(r, o), done: !!r[o[0] + "d"] };
}
function liveEnd(ev){ if (!LV) return; LV.ended = true; liveSend(ev, true);
  // se l'altro non finisce mai (è uscito), dopo 3 minuti smettiamo di ascoltare: le letture gratuite hanno un tetto
  const code = LV.code; setTimeout(() => { if (LV?.code === code && LV.ended) liveStop(); }, 180e3); }
function liveResultUpdate(){
  const box = document.querySelector(".sfvs.live"), riv = liveRival(); if (!box || !riv) return;
  const me = +box.dataset.me, him = scoreOf(riv.ev).sc;
  box.innerHTML = `<div><small>Tu</small><b>${me}</b></div><span>${!riv.done ? `${esc(riv.name)} sta ancora giocando…` : me > him ? "Hai vinto" : me < him ? "Ha vinto " + esc(riv.name) : "Pareggio"}</span><div><small>${esc(riv.name)}</small><b>${him}</b></div>`;
  if (riv.done) liveStop();   // finita per tutti e due: smettiamo di ascoltare
}

// Arrivo da un link di stanza
(function roomLink(){
  const h = location.hash.match(/^#stanza=([A-Za-z]{4})$/); if (!h) return;
  history.replaceState(null, "", location.pathname + location.search);
  setTimeout(() => { if (!CLOUD.on) return; withName(() => liveAskCode(h[1].toUpperCase())); }, 1800);
})();
