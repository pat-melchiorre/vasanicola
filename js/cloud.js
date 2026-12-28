/* ===================== ACCOUNT E SALVATAGGIO ONLINE (Firebase) =====================
   Come funziona, in breve:
   - Si può giocare senza account (ospite): tutto resta sul telefono, come prima.
   - Con l'account (email e password) lo stato del gioco (S) e lo storico delle domande (SEEN) vengono copiati
     su Firestore, in un documento per utente: users/{uid} = { d: S in testo, seen: SEEN in testo, t: ora dell'ultima modifica }.
     Li salviamo come testo perché Firestore non accetta liste dentro liste, e S ne ha.
   - Le password non passano mai da noi: le gestisce Firebase Authentication.
   - La libreria di Firebase si scarica solo se FIREBASE_CONFIG è compilato (js/firebase-config.js).

   Chi vince se i dati sono diversi tra telefono e account?
   S._t = quando è cambiato l'ultima volta qualcosa sul telefono; S._sync = la versione dell'account che il telefono
   conosce (il "t" dell'ultimo invio o dell'ultimo scaricamento).
   - Se l'account è uguale a quello che conosciamo, vince il telefono (al massimo ha qualcosa in più da inviare).
   - Se l'account è cambiato altrove (hai giocato su un altro telefono) vince l'account, a meno che anche questo
     telefono avesse modifiche non inviate da prima di aprire l'app: allora vince la più recente.

   Regole di Firestore da incollare nella console (Firestore > Regole): ognuno legge e scrive solo il suo documento.
     rules_version = '2';
     service cloud.firestore {
       match /databases/{db}/documents {
         match /users/{uid} {
           allow read, write: if request.auth != null && request.auth.uid == uid;
         }
         // stanze di Turno di notte dal vivo (js/live.js)
         match /rooms/{code} {
           allow read: if request.auth != null;
           allow create: if request.auth != null && request.resource.data.host.uid == request.auth.uid;
           allow delete: if request.auth != null && resource.data.host.uid == request.auth.uid;
           allow update: if request.auth != null && (
             resource.data.host.uid == request.auth.uid
             || resource.data.at < request.time.toMillis() - 86400000
             || (request.resource.data.diff(resource.data).affectedKeys().hasOnly(['guest', 'ge', 'gd'])
                 && ((resource.data.guest == null && request.resource.data.guest.uid == request.auth.uid)
                     || (resource.data.guest != null && resource.data.guest.uid == request.auth.uid))));
         }
       }
     }
*/
const FB_V = "13.5.1";   // la versione che la console di Firebase propone
const CLOUD = { on: typeof FIREBASE_CONFIG !== "undefined" && !!FIREBASE_CONFIG, fb: null, user: null, ready: false, booted: false, timer: null, busy: false };

async function cloudLib(){
  if (CLOUD.fb) return CLOUD.fb;
  const base = `https://www.gstatic.com/firebasejs/${FB_V}/`;
  const [app, auth, fs] = await Promise.all(["firebase-app", "firebase-auth", "firebase-firestore"].map(n => import(base + n + ".js")));
  const a = app.initializeApp(FIREBASE_CONFIG), au = auth.getAuth(a);
  au.languageCode = "it";   // le email di Firebase (recupero password, conferma) arrivano in italiano
  CLOUD.fb = { auth, fs, au, db: fs.getFirestore(a) };
  return CLOUD.fb;
}
const userDoc = uid => CLOUD.fb.fs.doc(CLOUD.fb.db, "users", uid);

// All'avvio: se c'è una sessione aperta, scarica l'account e decide chi vince
function cloudStart(){
  if (!CLOUD.on) return;
  cloudLib().then(async fb => { await googleBack(fb); fb.auth.onAuthStateChanged(fb.au, async u => {
    // la sessione anonima (ospite che gioca dal vivo, js/live.js) non è un account: per il Profilo sei ancora ospite
    const user = u && !u.isAnonymous ? u : null;
    CLOUD.user = user; CLOUD.ready = true;
    if (user && !CLOUD.booted && !CLOUD.busy) {   // busy: sta entrando adesso, decide enterAccount
      try {
        const snap = await fb.fs.getDoc(userDoc(user.uid));
        if (snap.exists()) {
          const c = snap.data();
          const changedElsewhere = (c.t || 0) > (S._sync || 0);
          if (changedElsewhere && (!DIRTY_AT_BOOT || (c.t || 0) > (S._t || 0))) adoptCloud(c);
        }
      } catch (e) {}
      CLOUD.booted = true; cloudPush();
    }
    if (tab === "profilo") render();
  }); }).catch(() => { CLOUD.ready = true; });
}

// Prende i dati dell'account e li mette sul telefono
function adoptCloud(c){
  try { S = hydrate(JSON.parse(c.d)); } catch (e) { return; }
  try { if (c.seen) { const s = JSON.parse(c.seen); Object.keys(SEEN).forEach(k => delete SEEN[k]); Object.assign(SEEN, s); localStorage.setItem(SEEN_KEY, c.seen); } } catch (e) {}
  S._sync = c.t || 0; S._t = c.t || 0; S.uid = CLOUD.user?.uid;
  writeLocal();
  render();
}

// Invia (con un piccolo ritardo, così dieci modifiche di fila diventano un invio solo: il piano gratuito ha un tetto di scritture)
function cloudSoon(){ if (!CLOUD.user || !CLOUD.booted) return; clearTimeout(CLOUD.timer); CLOUD.timer = setTimeout(cloudPush, 3000); }
async function cloudPush(){
  if (!CLOUD.user || !CLOUD.fb) return;
  clearTimeout(CLOUD.timer);
  if ((S._t || 0) <= (S._sync || 0) && S.uid === CLOUD.user.uid) return;   // niente di nuovo
  const t = Math.max(Date.now(), (S._sync || 0) + 1);
  S.uid = CLOUD.user.uid; S._t = t;
  try {
    await CLOUD.fb.fs.setDoc(userDoc(CLOUD.user.uid), { d: JSON.stringify(S), seen: JSON.stringify(SEEN), t, name: S.profile?.name || "" });
    S._sync = t; writeLocal();
  } catch (e) {}
}
// quando chiudi l'app o passi a un'altra, invia subito quello che manca
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") cloudPush(); });

// Una sessione qualsiasi, anche anonima: serve per giocare dal vivo (le regole di Firestore vogliono sapere chi scrive).
// Se hai un account usa quello, altrimenti Firebase ti dà un'identità anonima che resta su questo telefono.
async function cloudSession(){
  const fb = await cloudLib();
  if (fb.au.currentUser) return fb.au.currentUser;
  return (await fb.auth.signInAnonymously(fb.au)).user;
}

/* ----- Azioni dell'account (le chiama js/profilo.js). Restituiscono un messaggio d'errore in italiano, o null. ----- */
const AUTH_ERR = {
  "auth/email-already-in-use": "C’è già un account con questa email. Prova ad accedere.",
  "auth/invalid-email": "Questa email non sembra scritta giusta.",
  "auth/missing-email": "Manca l’email.",
  "auth/weak-password": "La password è troppo corta: almeno 6 caratteri.",
  "auth/missing-password": "Manca la password.",
  "auth/invalid-credential": "Email o password sbagliate.",
  "auth/wrong-password": "Password sbagliata.",
  "auth/user-not-found": "Non c’è nessun account con questa email.",
  "auth/too-many-requests": "Troppi tentativi di fila. Aspetta qualche minuto e riprova.",
  "auth/network-request-failed": "Sembra che manchi la connessione.",
  "auth/user-mismatch": "Hai scelto un altro account Google. Riprova con quello di prima.",
  "auth/requires-recent-login": "Per sicurezza serve di nuovo la password."
};
const authMsg = e => AUTH_ERR[e?.code] || "Qualcosa è andato storto. Riprova tra poco.";

async function accSignUp(name, email, pw){
  CLOUD.busy = true;
  try {
    const fb = await cloudLib(), cred = await fb.auth.createUserWithEmailAndPassword(fb.au, email.trim(), pw);
    if (name) await fb.auth.updateProfile(cred.user, { displayName: name });
    fb.auth.sendEmailVerification(cred.user).catch(() => {});
    CLOUD.user = cred.user; CLOUD.booted = true;
    S.profile = { ...(S.profile || {}), name: name || S.profile?.name || "" };
    S._t = Date.now(); S._sync = 0; await cloudPush();   // i progressi da ospite diventano dell'account
    return null;
  } catch (e) { return authMsg(e); } finally { CLOUD.busy = false; }
}
// Entra nell'account, comunque ci si sia arrivati (password o Google). keep(cloud) viene chiamata se il telefono ha progressi suoi diversi da quelli dell'account:
// deve restituire una Promise con "cloud" o "local".
async function enterAccount(user, keep){
  const fb = CLOUD.fb;
  try {
    const snap = await fb.fs.getDoc(userDoc(user.uid));
    CLOUD.user = user;
    const localHas = S.done.length > 0 || S.garden.length > 1;
    if (snap.exists()) {
      const c = snap.data();
      const choice = localHas && S.uid !== user.uid ? await keep(c) : "cloud";
      if (choice === "cloud") adoptCloud(c); else { S._t = Date.now(); S._sync = 0; }
    }
    CLOUD.booted = true; await cloudPush();
  } catch (e) { CLOUD.user = null; await fb.auth.signOut(fb.au).catch(() => {}); throw e; }   // a metà non si resta: rischierebbe di coprire i progressi online
}
async function accSignIn(email, pw, keep){
  CLOUD.busy = true;
  try {
    const fb = await cloudLib(), cred = await fb.auth.signInWithEmailAndPassword(fb.au, email.trim(), pw);
    await enterAccount(cred.user, keep);
    return null;
  } catch (e) { return authMsg(e); } finally { CLOUD.busy = false; }
}

/* ----- Google: si esce dall'app, si sceglie l'account sulla pagina di Google e si torna qui con l'app che riparte.
   GO_KEY ricorda perché eravamo usciti ("in" per entrare, "delete" per confermare l'eliminazione); googleBack riprende da lì. ----- */
const GO_KEY = "vasanicola.google";
const viaGoogle = () => !!CLOUD.user && !CLOUD.user.providerData.some(p => p.providerId === "password");   // senza password nostra
async function accGoogle(why = "in"){
  try {
    const fb = await cloudLib(), g = new fb.auth.GoogleAuthProvider();
    sessionStorage.setItem(GO_KEY, why);
    if (why === "delete") await fb.auth.reauthenticateWithRedirect(CLOUD.user, g);
    else { g.setCustomParameters({ prompt: "select_account" }); await fb.auth.signInWithRedirect(fb.au, g); }
    return null;
  } catch (e) { sessionStorage.removeItem(GO_KEY); return authMsg(e); }
}
async function googleBack(fb){
  let why = null; try { why = sessionStorage.getItem(GO_KEY); sessionStorage.removeItem(GO_KEY); } catch (e) {}
  if (!why) return;
  CLOUD.busy = true;
  try {
    const cred = await fb.auth.getRedirectResult(fb.au);
    if (!cred) return;   // ci ha ripensato
    if (why === "delete") { CLOUD.user = cred.user; await eraseAccount(); toast(ACC_GONE); return; }
    if (!profName()) S.profile = { ...(S.profile || {}), name: (cred.user.displayName || "").split(" ")[0] };
    await enterAccount(cred.user, keepChoice); render(); toast("Sei dentro. Le piante si ricordano di te, più o meno.");
  } catch (e) { toast(authMsg(e)); } finally { CLOUD.busy = false; }
}
async function accReset(email){
  try { const fb = await cloudLib(); await fb.auth.sendPasswordResetEmail(fb.au, email.trim()); return null; }
  catch (e) { return e?.code === "auth/user-not-found" ? null : authMsg(e); }   // non diciamo se l'email esiste: privacy
}
async function reauth(pw){ const fb = CLOUD.fb; await fb.auth.reauthenticateWithCredential(CLOUD.user, fb.auth.EmailAuthProvider.credential(CLOUD.user.email, pw)); }
async function accChangePw(oldPw, newPw){
  try { await reauth(oldPw); await CLOUD.fb.auth.updatePassword(CLOUD.user, newPw); return null; } catch (e) { return authMsg(e); }
}
async function accRename(name){
  S.profile = { ...(S.profile || {}), name }; save();
  if (CLOUD.user) try { await CLOUD.fb.auth.updateProfile(CLOUD.user, { displayName: name }); } catch (e) {}
}
async function accVerify(){ try { await CLOUD.fb.auth.sendEmailVerification(CLOUD.user); return null; } catch (e) { return authMsg(e); } }
// Uscita: i dati restano sull'account; il telefono torna come nuovo, pronto per chiunque
async function accSignOut(){
  await cloudPush();
  try { await CLOUD.fb.auth.signOut(CLOUD.fb.au); } catch (e) {}
  CLOUD.user = null; CLOUD.booted = false; wipeLocal();
}
async function eraseAccount(){   // vuole una conferma d'identità appena fatta
  await CLOUD.fb.fs.deleteDoc(userDoc(CLOUD.user.uid));
  await CLOUD.fb.auth.deleteUser(CLOUD.user);
  CLOUD.user = null; CLOUD.booted = false; wipeLocal();
}
async function accDelete(pw){ try { await reauth(pw); await eraseAccount(); return null; } catch (e) { return authMsg(e); } }
function wipeLocal(){
  S = fresh(); Object.keys(SEEN).forEach(k => delete SEEN[k]); Object.assign(SEEN, { n:0, q:{} });
  try { localStorage.removeItem(SEEN_KEY); } catch (e) {}
  writeLocal(); tab = "path"; render();
}

cloudStart();
