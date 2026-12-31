/* Collegamento a Firebase (account e salvataggio online).
   Finché qui c'è null l'app funziona come prima, tutto sul telefono, e nel Profilo i tasti dell'account
   avvisano che gli account non sono ancora attivi.
   Per accenderli: nella console di Firebase, Impostazioni progetto > Le tue app > app web, copia l'oggetto
   firebaseConfig e incollalo qui al posto di null. Quei valori non sono segreti: finiscono comunque nel
   browser di chi gioca. A proteggere i dati sono le regole di Firestore (vedi cloud.js). */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCKR6J0dbsGWP0WnRC53CpPExwj0snmrgY",
  authDomain: "vasanicola-8518b.firebaseapp.com",
  projectId: "vasanicola-8518b",
  storageBucket: "vasanicola-8518b.firebasestorage.app",
  messagingSenderId: "291069943900",
  appId: "1:291069943900:web:fb3d44b0e63c1e9f510699"
};
/* Accesso con Google. Nella console di Firebase è attivo, e nel client web di Google Cloud ci sono l'origine https://vasanicola.vercel.app
   e il ritorno https://vasanicola.vercel.app/__/auth/handler: se un domani cambia indirizzo, vanno aggiunti anche quelli nuovi.
   Il tasto compare solo sull'indirizzo vero dell'app: lì vercel.json fa passare le pagine di accesso di Firebase (/__/auth) dal nostro
   indirizzo, altrimenti Safari le tratta come un sito estraneo e perde l'accesso per strada. */
const APP_HOST = "vasanicola.vercel.app";
const GOOGLE_ON = location.host === APP_HOST;
if (GOOGLE_ON) FIREBASE_CONFIG.authDomain = APP_HOST;
