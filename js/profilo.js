/* ===================== PROFILO E IMPOSTAZIONI =====================
   Come su Duolingo: in alto chi sei (avatar, nome, account, da quando coltivi), poi l'invito a creare un profilo
   se giochi da ospite, poi le statistiche. L'ingranaggio porta alle impostazioni: nome, email, password,
   cosa salviamo, esci, elimina account. Le azioni vere sull'account stanno in js/cloud.js. */
let profView = "main";   // "main" = profilo, "settings" = impostazioni

const GEAR = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>';
const CHEV = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
const BACK = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';

const profName = () => S.profile?.name || (typeof chState === "function" ? chState().name : "") || "";
const logged = () => !!CLOUD.user;

function renderProfilo(){ return profView === "settings" ? renderSettings() : renderProfMain(); }

function renderProfMain(){
  const name = profName(), d = new Date(S.since || Date.now());
  const who = logged() ? esc(CLOUD.user.email) : "Ospite: i progressi stanno solo su questo telefono";
  setTimeout(() => fitAvatars(app), 0);   // rete di sicurezza: di solito lo ha già fatto render(), subito (js/app.js)
  const head = `<div class="pcard">${avatarCircle()}<div class="pinfo">
      <h2>${name ? esc(name) : "Senza nome"}</h2><p class="pwho">${who}</p><p class="psince">Coltivi da ${MESI[d.getMonth()]} ${d.getFullYear()}</p></div></div>`;
  const cta = logged() ? (CLOUD.user.emailVerified ? "" : `<div class="pnotice"><b>Conferma la tua email</b><span>Ti abbiamo scritto a ${esc(CLOUD.user.email)}. Serve per recuperare la password se un giorno la dimentichi.</span><button class="btn small outline" data-prof="verify">Invia di nuovo</button></div>`)
    : `<div class="pjoin"><h3>Crea un profilo</h3><p>Così la serra non muore insieme al telefono, e la ritrovi ovunque entri con la tua email.</p>
      <button class="btn" data-prof="signup">Crea un profilo</button><button class="btn outline" data-prof="signin">Ho già un account</button></div>`;
  const lv = levelInfo(S.xp), alive = S.garden.filter(g => !g.dead).length;
  const tile = (ic, val, label) => `<div class="ptile">${ic}<div><b>${val}</b><span>${label}</span></div></div>`;
  const stats = [
    tile(beanIcon(30), S.streak.n, S.streak.n === 1 ? "Giorno di fila" : "Giorni di fila"),
    tile(beanIcon(30), S.streak.best || S.streak.n, "Record di giorni"),
    tile(ILL.sun, lv.n, esc(lv.L.name)),
    tile(ILL.drop, S.gocce, "Gocce"),
    tile(ILL.serra, alive, alive === 1 ? "Pianta in serra" : "Piante in serra"),
    tile(ILL.book, `${S.discovered.filter(id => !isRare(id)).length}<small>/${Object.keys(PLANTS).filter(id => !isRare(id)).length}</small>`, "Piante conosciute"),
    tile(ILL.path, `${S.done.length}<small>/${STEPS.length}</small>`, "Caselle completate"),
    tile(ILL.clock, Object.keys(SEEN.q || {}).length, "Domande viste")
  ].join("");
  return `<section class="sec prof"><div class="sechead"><h1>Profilo</h1><button class="picon" data-prof="settings" aria-label="Impostazioni">${GEAR}</button></div>
    ${head}${cta}<h2 class="shoph">Statistiche</h2><div class="pstats">${stats}</div></section>`;
}

function renderSettings(){
  const row = (act, title, sub) => `<button class="prow" data-prof="${act}"><span><b>${title}</b>${sub ? `<small>${sub}</small>` : ""}</span>${CHEV}</button>`;
  const info = (title, sub) => `<div class="prow static"><span><b>${title}</b><small>${sub}</small></span></div>`;
  const name = profName();
  const account = logged()
    ? row("rename", "Nome", name ? esc(name) : "Aggiungi il tuo nome") + info("Email", esc(CLOUD.user.email) + (CLOUD.user.emailVerified ? "" : " · da confermare")) + (viaGoogle() ? info("Accesso", "Con Google") : row("password", "Password", "Cambia password"))
    : row("rename", "Nome", name ? esc(name) : "Aggiungi il tuo nome") + row("signup", "Crea un profilo", "Salva i progressi online") + row("signin", "Accedi", "Hai già un account");
  const out = logged() ? `<button class="btn outline" data-prof="signout">Esci</button><button class="plink bad" data-prof="delete">Elimina account</button>` : "";
  return `<section class="sec prof"><div class="sechead pback"><button class="picon" data-prof="back" aria-label="Torna al profilo">${BACK}</button><h1>Impostazioni</h1></div>
    <h2 class="shoph">Account</h2><div class="plist">${account}</div>
    <h2 class="shoph">Informazioni</h2><div class="plist">${row("privacy", "Cosa salviamo", "Quali dati teniamo e dove")}${info("Versione", esc(VERSION))}</div>
    <div class="pout">${out}</div></section>`;
}

/* ----- Finestre (moduli) ----- */
// campo di testo con etichetta; per le password c'è il tasto Mostra
const fld = (id, label, type, ac, val = "", extra = "") => `<label class="plabel" for="${id}">${label}</label><div class="pfield"><input class="field" id="${id}" type="${type}" autocomplete="${ac}" value="${esc(val)}" ${extra}>${type === "password" ? `<button type="button" class="pshow" data-show="${id}">Mostra</button>` : ""}</div>`;
// collega Mostra/Nascondi, l'invio con il tasto Invio, e il messaggio d'errore
function formUp(m, go){
  m.querySelectorAll("[data-show]").forEach(b => b.onclick = () => { const i = m.querySelector("#" + b.dataset.show); const show = i.type === "password"; i.type = show ? "text" : "password"; b.textContent = show ? "Nascondi" : "Mostra"; });
  const ok = m.querySelector("#pOk"), err = m.querySelector(".perr");
  const run = async () => { if (ok.disabled) return; ok.disabled = true; err.textContent = ""; const msg = await go(); if (msg) { err.textContent = msg; ok.disabled = false; } };
  ok.onclick = run;
  m.querySelectorAll("input").forEach(i => i.addEventListener("keydown", e => { if (e.key === "Enter") run(); }));
  const g = m.querySelector("[data-google]");
  if (g) g.onclick = async () => { g.disabled = true; err.textContent = ""; const msg = await accGoogle(); if (msg) { err.textContent = msg; g.disabled = false; } };
  else setTimeout(() => m.querySelector("input")?.focus(), 250);   // con Google in cima la tastiera lo coprirebbe
}
// "Continua con Google" sopra i campi dell'email (GOOGLE_ON in js/firebase-config.js)
const googleBtn = () => GOOGLE_ON ? `<button type="button" class="btn outline" data-google><img src="/icons/google.svg" alt="" width="20" height="20">Continua con Google</button><p class="por">oppure con l’email</p>` : "";
const ACC_GONE = "Account eliminato. Le piante non te lo perdoneranno, ma rispettano la scelta.";
const notYet = () => toast("Gli account arrivano a breve: manca solo il collegamento al server. Intanto i progressi restano su questo telefono.");
const val = (m, id) => m.querySelector("#" + id).value;

function openSignUp(){
  if (!CLOUD.on) return notYet();
  const m = modal(`<h2>Crea un profilo</h2><p class="pnote">I progressi di adesso passano sul profilo, non perdi niente.</p>
    ${googleBtn()}${fld("suName", "Nome", "text", "nickname", profName(), 'maxlength="20"')}${fld("suMail", "Email", "email", "email", "", 'inputmode="email"')}${fld("suPw", "Password", "password", "new-password")}
    <p class="phint">Almeno 6 caratteri.</p><p class="perr" role="alert"></p><button class="btn" id="pOk">Crea profilo</button>`);
  formUp(m, async () => {
    const msg = await accSignUp(val(m, "suName").trim(), val(m, "suMail"), val(m, "suPw")); if (msg) return msg;
    m.remove(); render(); toast("Profilo creato. Ora la serra è al sicuro, almeno lei."); });
}
function openSignIn(){
  if (!CLOUD.on) return notYet();
  const m = modal(`<h2>Accedi</h2>${googleBtn()}${fld("siMail", "Email", "email", "email", "", 'inputmode="email"')}${fld("siPw", "Password", "password", "current-password")}
    <button type="button" class="plink" id="pForgot">Password dimenticata?</button><p class="perr" role="alert"></p><button class="btn" id="pOk">Accedi</button>`);
  m.querySelector("#pForgot").onclick = () => openReset(val(m, "siMail"));
  formUp(m, async () => {
    const msg = await accSignIn(val(m, "siMail"), val(m, "siPw"), keepChoice); if (msg) return msg;
    document.querySelectorAll(".modal").forEach(x => x.remove()); render(); toast(`Bentornato${profName() ? ", " + profName() : ""}. Le piante ti hanno aspettato, più o meno.`); });
}
// Il telefono ha progressi suoi e l'account altri: quali teniamo? (accSignIn aspetta la risposta)
function keepChoice(c){
  return new Promise(res => {
    let cl = null; try { cl = JSON.parse(c.d); } catch (e) {}
    const line = x => x ? `livello ${levelInfo(x.xp || 0).n}, ${(x.done || []).length} caselle, ${(x.garden || []).filter(g => !g.dead).length} piante` : "";
    const m = modal(`<h2>Quali progressi teniamo?</h2><p class="pnote">Su questo telefono hai giocato da ospite, e l’account ha già i suoi progressi. Quelli che non scegli vengono sostituiti.</p>
      <div class="pchoice"><b>Account</b><span>${line(cl)}</span></div><div class="pchoice"><b>Questo telefono</b><span>${line(S)}</span></div>
      <button class="btn" id="kCloud">Usa quelli dell’account</button><button class="btn outline" id="kLocal">Tieni quelli del telefono</button>`);
    m.querySelector("#kCloud").onclick = () => { m.remove(); res("cloud"); };
    m.querySelector("#kLocal").onclick = () => { m.remove(); res("local"); };
    m.cancel = () => { m.remove(); res("cloud"); };
  });
}
function openReset(mail){
  const m = modal(`<h2>Password dimenticata</h2><p class="pnote">Ti mandiamo un’email con il link per sceglierne una nuova.</p>
    ${fld("rsMail", "Email", "email", "email", mail || "", 'inputmode="email"')}<p class="perr" role="alert"></p><button class="btn" id="pOk">Invia il link</button>`, { back: true });
  formUp(m, async () => { const msg = await accReset(val(m, "rsMail")); if (msg) return msg; m.cancel(); toast("Se c’è un account con questa email, il link è in arrivo. Controlla anche lo spam."); });
}
function openRename(){
  const m = modal(`<h2>Il tuo nome</h2><p class="pnote">Lo vedono gli amici che sfidi.</p>${fld("rnName", "Nome", "text", "nickname", profName(), 'maxlength="20"')}<p class="perr" role="alert"></p><button class="btn" id="pOk">Salva</button>`);
  formUp(m, async () => { const n = val(m, "rnName").trim(); if (!n) return "Scrivi un nome, anche finto."; await accRename(n); if (typeof chState === "function") chState().name = n; save(); m.remove(); render(); });
}
function openChangePw(){
  const m = modal(`<h2>Cambia password</h2>${fld("cpOld", "Password attuale", "password", "current-password")}${fld("cpNew", "Nuova password", "password", "new-password")}
    <p class="phint">Almeno 6 caratteri.</p><p class="perr" role="alert"></p><button class="btn" id="pOk">Cambia password</button>`);
  formUp(m, async () => { const msg = await accChangePw(val(m, "cpOld"), val(m, "cpNew")); if (msg) return msg; m.remove(); toast("Password cambiata."); });
}
function openDelete(){
  const google = viaGoogle();
  const m = modal(`<h2>Eliminare l’account?</h2><p class="pnote">Spariscono per sempre il profilo e tutti i progressi salvati online: piante, gocce, livello. Non si torna indietro.</p>
    ${google ? `<p class="pnote">Per sicurezza ti chiediamo di confermare con Google. Appena torni qui, l’account viene eliminato.</p>` : fld("dlPw", "Scrivi la password per confermare", "password", "current-password")}<p class="perr" role="alert"></p><button class="btn bad" id="pOk">Elimina per sempre</button><button class="btn outline" data-close="1">Annulla</button>`);
  formUp(m, async () => { const msg = google ? await accGoogle("delete") : await accDelete(val(m, "dlPw")); if (msg || google) return msg; m.remove(); profView = "main"; toast(ACC_GONE); });
}
function openPrivacy(){
  modal(`<h2>Cosa salviamo</h2><div class="pprivacy">
    <p><b>Da ospite</b> non esce niente dal telefono: progressi e serra stanno nella memoria del browser.</p>
    <p><b>Con il profilo</b> salviamo online, sui server di Google Firebase: l’email, il nome che scegli e i tuoi progressi nel gioco (piante, gocce, livello, domande viste). La password la gestisce Firebase: noi non la vediamo mai.${GOOGLE_ON ? " Se entri con Google, da lì ci arrivano nome, email e foto: la foto non la usiamo." : ""}</p>
    <p>Non usiamo questi dati per pubblicità e non li diamo a nessuno. Puoi cancellare tutto quando vuoi da Impostazioni, Elimina account.</p></div>
    <button class="btn" data-close="1">Ho capito</button>`);
}

function profClick(a){
  if (a === "settings") { profView = "settings"; render(); window.scrollTo(0, 0); return; }
  if (a === "back") { profView = "main"; render(); window.scrollTo(0, 0); return; }
  if (a === "avatar") return openAvatar();
  if (a === "signup") return openSignUp();
  if (a === "signin") return openSignIn();
  if (a === "rename") return openRename();
  if (a === "password") return openChangePw();
  if (a === "privacy") return openPrivacy();
  if (a === "delete") return openDelete();
  if (a === "verify") return accVerify().then(msg => toast(msg || "Email inviata. Controlla anche lo spam."));
  if (a === "signout") return ask("Uscire dall’account?", "I progressi restano salvati sul profilo. Questo telefono torna come nuovo, pronto per chiunque.", "Esci", () => { profView = "main"; accSignOut(); }, "Resta");
}
