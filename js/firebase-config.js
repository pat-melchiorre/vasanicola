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
