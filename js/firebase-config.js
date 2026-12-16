/* Collegamento a Firebase (account e salvataggio online).
   Finché qui c'è null l'app funziona come prima, tutto sul telefono, e nel Profilo i tasti dell'account
   avvisano che gli account non sono ancora attivi.
   Per accenderli: nella console di Firebase, Impostazioni progetto > Le tue app > app web, copia l'oggetto
   firebaseConfig e incollalo qui al posto di null. Quei valori non sono segreti: finiscono comunque nel
   browser di chi gioca. A proteggere i dati sono le regole di Firestore (vedi cloud.js). */
const FIREBASE_CONFIG = null;
