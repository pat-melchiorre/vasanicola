/* ===================== SFIDA: TURNO DI NOTTE (prototipo) =====================
   Pronto soccorso delle piante, versione arcade. Hai 90 secondi e i pazienti arrivano uno dopo l'altro.
   Di ogni paziente vedi un sintomo; puoi chiederne altri (fino a 3). Poi scegli la causa.
   - Giusta: 3 punti al 1° sintomo, 2 al 2°, 1 al 3°, moltiplicati per la serie.
   - Serie: dopo 3 salvataggi di fila i punti valgono doppio, dopo 6 triplo. Un errore la azzera.
   - Sbagliata: −5 secondi (il tempo è la vera moneta: tirare a indovinare costa).
   Niente spiegazioni: qui si misura, a imparare ci pensano il Percorso e le emergenze.

   I casi NON sono scritti uno per uno: li genera un modello (cause × sintomi × piante), così non si imparano a memoria.
   Tutto dipende da un numero, il "seme": stesso seme = stessi pazienti, stessi sintomi, stesso ordine delle risposte.
   Il link per sfidare un amico contiene il seme, il tuo nome e QUANDO hai risolto ogni paziente: mentre l'amico gioca
   vede il tuo "fantasma" (quanti punti avevi tu a quel secondo). Nessun server.
   Si carica PRIMA di app.js (che al primo disegno usa sfidaBox): le cose di app.js qui si usano solo dopo un tocco. */

// --- Il modello -------------------------------------------------------------------------------
// Le cause possibili, con il nome che compare sul bottone
const CAUSES = {
  acqua: "Troppa acqua", sete: "Ha sete", luce: "Poca luce",
  scotto: "Scottatura", secca: "Aria secca", ragno: "Ragnetto rosso"
};
const BASE = Object.keys(CAUSES);   // i sei della Sfida con gli amici, che usa sempre e solo questi (così i link vecchi restano validi)
// I guai che si studiano dalla zona 2 in poi: escono nei turni di notte delle zone che li insegnano (night.causes in content.js).
// t: il nome sul bottone; chi: le piante che possono averli davvero; mid e dec: gli indizi, come MID e DECISIVE qui sotto.
// Un indizio vero solo per alcune piante si scrive [testo, piante]
const GUAI = {
  gelo: { t: "Colpo di freddo", chi: ["limone","kumquat","olivo","geranio","petunia","bouganville","echeveria","haworthia","giada","stella"],
    mid: ["Si è rovinata tutta insieme, da un giorno all’altro.", "Le foglie più esposte sono annerite."],
    dec: ["Ha passato fuori la notte della prima gelata.", "Stamattina l’acqua nel sottovaso era ghiaccio."] },
  calcare: { t: "Acqua calcarea", chi: ["dionea","sarracenia","drosera","nepenthes","cephalotus","pinguicula","utricularia","calathea","maranta","limone","kumquat","petunia","ortensia","gardenia"],
    mid: ["Sulla terra c’è una crosticina bianca.", ["Le foglie sono gialle, ma le venature restano verdi.", ["limone","kumquat","petunia","ortensia","gardenia"]]],
    dec: ["La annaffi con l’acqua del rubinetto, che a casa tua è durissima.", "L’acqua che usi è la stessa che ha riempito di calcare il bollitore."] },
  concime: { t: "Troppo concime", chi: ["geranio","petunia","bouganville","ortensia","limone","kumquat","dionea","sarracenia","drosera","nepenthes","cephalotus","pinguicula","utricularia"],
    mid: ["I bordi delle foglie sono bruciati, a partire da quelle in basso.", "È peggiorata proprio quando volevi farla crescere in fretta."],
    dec: ["Le hai dato doppia dose di concime, per sicurezza.", "Il flacone del concime era nuovo lunedì, e oggi è già vuoto."] },
  letargo: { t: "Niente letargo", chi: ["dionea","sarracenia"],
    mid: ["Ogni primavera riparte più debole dell’anno prima.", "A gennaio cresceva ancora, come se fosse estate."],
    dec: ["Ha passato l’inverno in salotto: per lei è sempre stata estate.", "Sono due inverni che non sente un po’ di freddo."] },
  cocciniglia: { t: "Cocciniglia", chi: ["pothos","monstera","ficus","calathea","felce","orchidea","sansevieria","gardenia","vanda","limone","kumquat","olivo","echeveria","haworthia","anthurium","giada","rosario","platicerio","olmo"],
    mid: ["Le foglie sono appiccicose, e anche il pavimento lì sotto.", ["Le formiche vanno su e giù per il fusto.", ["limone","kumquat","olivo","gardenia"]]],
    dec: ["All’attaccatura delle foglie ci sono batuffoli bianchi, come cotone.", "Con l’unghia si staccano dei piccoli scudetti marroni."] },
  oidio: { t: "Oidio", chi: ["rosmarino","salvia","begonia","ortensia","petunia","viola"],
    mid: ["Sulle foglie ci sono macchie chiare che si allargano.", "Sta stretta tra gli altri vasi, senza un filo d’aria."],
    dec: ["Sulle foglie c’è una polvere bianca, come farina.", "La polvere bianca sulle foglie si toglie col dito, ma poi ritorna."] }
};
for (const k in GUAI) CAUSES[k] = GUAI[k].t;
// Sintomi vaghi: ognuno va bene per più cause. Il primo sintomo di ogni paziente è sempre uno di questi,
// così da solo non basta e rispondere subito è un rischio vero.
const VAGUE = [
  ["Alcune foglie stanno ingiallendo.", ["acqua", "sete", "luce", "calcare", "concime", "cocciniglia"]],
  ["Le foglie pendono, sembrano stanche.", ["acqua", "sete", "gelo", "concime"]],
  ["Le foglie hanno delle parti marroni.", ["sete", "secca", "scotto", "gelo", "concime", "calcare"]],
  ["Le foglie hanno perso colore, sembrano sbiadite.", ["luce", "ragno", "scotto", "calcare", "oidio"]],
  ["Da settimane non fa foglie nuove.", ["luce", "acqua", "ragno", "letargo", "calcare", "cocciniglia"]],
  ["Ha perso qualche foglia.", ["acqua", "sete", "luce", "secca", "gelo", "cocciniglia", "oidio"]],
  ["È sempre più debole, e non capisci perché.", ["letargo", "calcare", "concime", "cocciniglia"]]
];
// Sintomi medi (restringono) e decisivi (non lasciano dubbi), due per tipo: si pesca a caso
const MID = {
  acqua: ["Le foglie gialle sono molli, non secche.", "La terra è ancora bagnata dopo una settimana."],
  sete:  ["Le foglie sono secche e accartocciate.", "Il vaso è leggerissimo quando lo sollevi."],
  luce:  ["I fusti sono diventati lunghi e sottili.", "Le foglie nuove sono piccole e pallide."],
  scotto:["Le macchie sono beige e piatte, come carta.", "Le macchie ci sono solo sulle foglie di un lato."],
  secca: ["I bordi marroni sono secchi e croccanti.", "Alcune foglie si arrotolano su sé stesse."],
  ragno: ["Da vicino le foglie sono piene di puntini chiari.", "Sotto le foglie c’è una polverina che si muove."]
};
const DECISIVE = {
  acqua: ["Nel coprivaso ristagnano due dita d’acqua.", "Il fusto, alla base, è scuro e molle."],
  sete:  ["La terra si è staccata dai bordi del vaso, dura come un mattone.", "L’ultima volta l’hai annaffiata tre settimane fa."],
  luce:  ["Si piega tutta verso la finestra.", "Sta in un angolo, a tre metri dalla finestra."],
  scotto:["Pochi giorni fa l’hai spostata in pieno sole.", "Le macchie sono comparse dopo il primo giorno sul balcone."],
  secca: ["Sta sopra il termosifone acceso.", "È inverno e in casa l’aria è caldissima e secca."],
  ragno: ["Tra foglie e fusti ci sono ragnatele sottilissime.", "Scuotendo la pianta su un foglio bianco, cadono puntini che camminano."]
};
for (const k in GUAI) { MID[k] = GUAI[k].mid; DECISIVE[k] = GUAI[k].dec; }
// Chi può avere cosa: solo combinazioni vere. Fuori dal gioco: tillandsia (non ha terra), fico d'India,
// mammillaria e lithops (i sintomi "da foglia" per loro non hanno senso).
const GROUPS = [
  [["pothos","monstera","calathea","maranta","fittonia","felce","alocasia","spatifillo","begonia","ficus","gardenia","orchidea","vanda","anthurium","stella","platicerio"], ["acqua","sete","luce","scotto","secca","ragno"]],
  [["sansevieria","zamioculcas"], ["acqua","luce"]],
  [["basilico","menta","rosmarino","salvia","lavanda","olivo","limone","kumquat","geranio","petunia","bouganville","ortensia","ciclamino","viola","olmo"], ["acqua","sete","luce","ragno"]],
  [["echeveria","haworthia","giada","rosario"], ["acqua","luce","scotto"]],
  [["dionea","sarracenia","drosera","cephalotus","pinguicula","utricularia"], ["sete","luce"]],
  [["nepenthes"], ["sete","luce","secca"]]
];
// Una riga per pianta, con tutto quello che può avere
const PATIENTS = GROUPS.flatMap(([plants, causes]) => plants.map(p => [p, [...causes, ...Object.keys(GUAI).filter(k => GUAI[k].chi.includes(p))]]));
const SF = { TIME: 90, WRONG_S: 5, QUEUE: 60 };

// Numeri "casuali" che dipendono solo dal seme (mulberry32): stesso seme, stessa sequenza su qualunque telefono
function seededRng(seed){ let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const rPick = (a, rnd) => a[Math.floor(rnd() * a.length)];
const rClue = (list, plant, rnd) => [rPick(list.filter(c => typeof c === "string" || c[1].includes(plant)), rnd)].flat()[0];   // un indizio vero per quella pianta
function rShuffle(a, rnd){ const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }

// Un paziente: pianta, causa, 3 sintomi (vago → medio → decisivo), 4 risposte in ordine
// Nella Sfida (allow assente) prima si sceglie la pianta e poi cosa ha. Nelle caselle del Turno di notte il contrario, così escono
// tutti i guai studiati e non solo i più comuni. allow: i guai che possono uscire; plants: le piante della zona
function makePatient(rnd, prev, allow, plants){
  let plant, cause, tries = 0;
  const all = allow || BASE;
  let pool = PATIENTS.map(([p, cs]) => [p, cs.filter(c => all.includes(c))]).filter(([, cs]) => cs.length);
  if (plants) { const few = pool.filter(([p]) => plants.includes(p)); if (few.length >= 3) pool = few; }   // troppo poche: si pesca da tutte
  const ills = allow && [...new Set(pool.flatMap(([, cs]) => cs))];
  do {
    if (ills) { cause = rPick(ills, rnd); plant = rPick(pool.filter(([, cs]) => cs.includes(cause)), rnd)[0]; }
    else { const [p, causes] = rPick(pool, rnd); plant = p; cause = rPick(causes, rnd); }
  } while (prev && (plant === prev.plant || cause === prev.cause) && ++tries < 50);   // mai due di fila uguali (se si può)
  const vague = rPick(VAGUE.filter(([, cs]) => cs.includes(cause)), rnd);
  // Risposte sbagliate: prima le cause che il primo sintomo NON esclude (le più insidiose), poi le altre
  const tricky = rShuffle(vague[1].filter(c => c !== cause && all.includes(c)), rnd), rest = rShuffle(all.filter(c => c !== cause && !tricky.includes(c)), rnd);
  return { plant, cause, clues: [vague[0], rClue(MID[cause], plant, rnd), rClue(DECISIVE[cause], plant, rnd)], opts: rShuffle([cause, ...tricky.concat(rest).slice(0, 3)], rnd) };
}
function makeQueue(seed, allow, plants){ const rnd = seededRng(seed), q = []; for (let i = 0; i < SF.QUEUE; i++) q.push(makePatient(rnd, q[i - 1], allow, plants)); return q; }

// Punteggio da una lista di eventi [decimi di secondo, r] (r = sintomi usati; positivo salvato, negativo perso).
// Serve sia per te sia per il fantasma: i punti si ricalcolano sempre allo stesso modo.
const mult = combo => combo >= 6 ? 3 : combo >= 3 ? 2 : 1;
function scoreOf(ev, upTo = Infinity){
  let sc = 0, combo = 0, saved = 0, best = 0;
  for (const [t, r] of ev) { if (t > upTo) break;
    if (r > 0) { combo++; saved++; best = Math.max(best, combo); sc += (4 - r) * mult(combo); } else combo = 0; }
  return { sc, saved, best, combo };
}
const chState = () => (S.ch = S.ch || { name:"", played:{} });

// Link: tutto nell'#, così funziona anche senza server. JSON → base64 "da URL" (niente + / =)
const enc = o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const dec = s => { try { return JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/"))))); } catch (e) { return null; } };
const chLink = (seed, ev) => location.origin + location.pathname + "#sfida=" + enc({ s: seed, n: chState().name || "Un amico", e: ev });

// --- Ingresso ------------------------------------------------------------------------------------
const SF_IC = `<svg viewBox="0 0 32 32" width="30" height="30"><rect x="4" y="8" width="24" height="18" rx="5" fill="#fff"/><rect x="11" y="4" width="10" height="6" rx="2" fill="none" stroke="#fff" stroke-width="2.4"/><path d="M16 12v10M11 17h10" stroke="#E4483E" stroke-width="3.4" stroke-linecap="round"/></svg>`;
// La casella Sfida: il vaso con il lampeggiante al posto della pianta (Recraft), che esce di poco dal bordo in alto.
// Tutto tono su tono sul rosso: cupola rossa con la croce e un alone tondo pieno, più chiaro, dietro.
// La base scura della sirena è in tre pezzi sparsi tra la terra: ognuno ha la sua classe sfsiren, così si muovono tutti insieme alla cupola.
// In loop la sirena dà due scossoni (gira attorno alla sua base) e l'alone pulsa come una luce che lampeggia (css: .sfsiren, .sfhalo).
const SF_ART = `<svg viewBox="185 0 655 950" aria-hidden="true"><circle class="sfhalo" cx="512" cy="330" r="265" fill="#F8948A" opacity=".55"/><g class="sfsiren"><path d="M451.1 153.28C454.75 150.84 462.02 148.61 466.24 147.3C489.85 139.98 516.6 137.76 540.84 143.22C551.56 144.68 573.71 152.81 582.16 158.57C588.68 161.64 600.77 169.17 605.67 174.28L606.19 174.9C608.11 177.17 611.51 180.05 613.8 182.23C630.92 198.48 643.2 220.8 649.43 243.53C653.66 258.93 654.39 277.84 655.64 293.98L660.32 354.12L662.52 381.55C662.78 384.72 663.32 393.09 663.97 395.78C664.55 402.31 665.45 422.74 666.41 427.87L666.54 428.24L668.35 428.83C676.88 433.69 680.47 435.56 686.37 443.6C688.49 448.9 690.62 473 690.58 479.03L690.98 481.06C693.62 481.75 699.49 483.43 701.94 483.79C727.97 491.12 770.62 504.5 785.31 529.12C788.19 533.95 789.18 539.51 789.54 545.09C790.58 568.94 789.4 626.77 780.35 647.51C779.02 650.55 776.87 653.29 774.64 655.73C770.31 660.47 762.17 667.49 756.3 670.01C754.66 678.93 753.35 688.22 751.84 697.22C742.55 750.55 731.38 803.85 715.9 855.75C709.02 876.95 706.34 895.13 686.41 908.11C653.06 929.84 612.54 936.65 573.75 941.65C564.54 942.84 552.21 943.99 542.95 944.05C532.56 945.22 509.6 945.2 498.69 944.79C444.33 942.36 383.05 937.46 336.2 907.13C316.96 894.68 312.11 869.6 306.11 848.82C291.22 796.07 279.43 742.49 270.79 688.36C269.94 685.77 268.54 673.56 268.29 670.51C259.24 664.74 248.44 658.02 243.61 647.98C235.46 631.05 230.09 549.82 237.13 531.72C244.01 514.07 270.19 502.49 286.57 495.34C299.2 490.7 309.11 487.4 322.13 483.82C325.54 483.16 329.65 482.06 333.08 481.23C333.32 471.63 335.16 461.24 335.43 451.26L336.21 447.82C338.68 437.62 349.09 432.31 357.62 427.82L357.98 421.63C358.5 419.46 359.01 410.97 359.22 408.39L361.23 383.86C363.19 360.18 365.24 336.5 367.12 312.81C368.52 295.24 369.01 276.44 371.47 259.05C376.5 223.5 396.29 189.96 425.52 168.76C430.46 165.21 435.58 161.93 440.88 158.95C443.24 157.65 449.35 154.83 451.1 153.28Z" fill="#F4F1E6"/><path d="M451.09 153.28C454.75 150.84 462.02 148.61 466.24 147.3C489.84 139.98 516.59 137.76 540.83 143.22C551.56 144.68 573.71 152.81 582.16 158.57C588.68 161.64 600.77 169.17 605.67 174.28L606.18 174.9C608.11 177.17 611.51 180.05 613.8 182.23C630.91 198.48 643.19 220.8 649.43 243.53C653.66 258.93 654.39 277.84 655.63 293.98L660.32 354.12L662.51 381.55C662.77 384.72 663.31 393.09 663.96 395.78C664.54 402.31 665.45 422.74 666.41 427.87L666.54 428.24C666.78 447.32 669.33 448.61 650.6 458.29C627.02 469.19 594.63 473.11 569.01 475.94C578.45 479.86 595.89 481.66 607.22 486.48C603.21 487.42 599.8 488.19 595.74 488.85C563.8 493.21 531.57 495.11 499.34 494.52C488.99 494.43 472.69 492.7 463.69 493.05C456.72 495.17 433.66 492.28 425.75 491.23C423.92 490.82 421.16 490.64 419.19 490.35C403.6 487.99 389.26 484.52 374.5 478.94C371.93 477.95 370.76 477.02 368.5 475.5C357.93 471.46 347.17 467.43 339.99 458.21C338.41 456.18 336.98 453.53 335.43 451.26L336.21 447.82C338.68 437.62 349.08 432.31 357.62 427.82L357.98 421.63C358.5 419.46 359.01 410.97 359.21 408.39L361.22 383.86C363.19 360.18 365.24 336.5 367.12 312.81C368.52 295.24 369.01 276.44 371.47 259.05C376.49 223.5 396.29 189.96 425.52 168.76C430.45 165.21 435.58 161.93 440.88 158.95C443.24 157.65 449.35 154.83 451.09 153.28Z" fill="#FF8A7E"/><path d="M540.83 143.22C551.56 144.68 573.71 152.81 582.16 158.57C588.68 161.64 600.77 169.18 605.67 174.28L606.18 174.9C608.11 177.17 611.51 180.05 613.8 182.23C630.91 198.48 643.19 220.81 649.43 243.53C653.66 258.93 654.39 277.84 655.63 293.99L660.32 354.12L662.51 381.55C662.77 384.72 663.31 393.09 663.96 395.78C664.54 402.31 665.45 422.75 666.41 427.87L666.54 428.24C666.78 447.32 669.33 448.62 650.6 458.29C627.02 469.19 594.63 473.11 569.01 475.94C578.45 479.87 595.89 481.66 607.22 486.48C603.21 487.42 599.8 488.19 595.74 488.85C563.8 493.21 531.57 495.11 499.34 494.52C488.99 494.43 472.69 492.7 463.69 493.05C456.72 495.17 433.66 492.28 425.75 491.23C423.92 490.82 421.16 490.65 419.19 490.35C403.6 487.99 389.26 484.52 374.5 478.94C371.93 477.95 370.76 477.02 368.5 475.5C357.93 471.47 347.17 467.43 339.99 458.21C338.41 456.19 336.98 453.53 335.43 451.26L336.21 447.82C338.68 437.62 349.08 432.31 357.62 427.83L356.79 437.7C361.23 438.72 368.76 442.17 373.73 443.51C387.47 447.26 401.7 449.66 415.9 450.41C516.25 455.75 595.4 380.87 599.42 280.93C601.37 232.39 588.15 184.53 550.39 150.81C547.5 148.22 543.27 146.08 540.83 143.22Z" fill="#F0655A"/><path d="M498 262h30a8 8 0 0 1 8 8v40h40a8 8 0 0 1 8 8v26a8 8 0 0 1-8 8h-40v40a8 8 0 0 1-8 8h-30a8 8 0 0 1-8-8v-40h-40a8 8 0 0 1-8-8v-26a8 8 0 0 1 8-8h40v-40a8 8 0 0 1 8-8z" fill="#FFE6E2"/><path d="M336.21 447.82C338.68 437.63 349.08 432.31 357.62 427.83L356.79 437.71C356.41 440.44 356.47 442.06 356.51 444.78C376.06 477.18 495.5 479.16 531.63 477.98C543.43 477.59 557.15 476.07 569.01 475.94C578.45 479.87 595.89 481.66 607.22 486.49C603.21 487.43 599.8 488.2 595.74 488.85C563.8 493.21 531.57 495.11 499.34 494.52C488.99 494.43 472.69 492.7 463.69 493.06C456.72 495.17 433.66 492.28 425.75 491.23C423.92 490.83 421.16 490.65 419.19 490.35C403.6 487.99 389.26 484.52 374.5 478.94C371.93 477.95 370.76 477.02 368.5 475.5C357.93 471.47 347.17 467.43 339.99 458.21C338.41 456.19 336.98 453.54 335.43 451.27L336.21 447.82Z" fill="#4A5263"/><path d="M368.5 475.5C370.29 469.47 374.04 470.75 379.34 471.9C407.2 477.96 435.24 482.44 463.28 487.31C465.79 487.74 464.55 491.48 463.69 493.05C456.72 495.17 433.66 492.28 425.75 491.23C423.92 490.82 421.16 490.64 419.19 490.35C403.6 487.99 389.26 484.52 374.5 478.94C371.93 477.95 370.76 477.02 368.5 475.5Z" fill="#707B8E"/><path d="M582.16 158.57C588.68 161.64 600.77 169.17 605.67 174.28L606.18 174.9C608.11 177.17 611.51 180.05 613.8 182.23C630.91 198.48 643.19 220.8 649.43 243.53C653.66 258.93 654.39 277.84 655.63 293.98L660.32 354.12L662.51 381.55C662.77 384.72 663.31 393.09 663.96 395.78C664.54 402.31 665.45 422.74 666.41 427.87L666.54 428.24C666.78 447.31 669.33 448.61 650.6 458.29C649.93 446.07 648.47 432.16 647.53 419.72L640.68 329.38L637.22 284.27C636.23 270.88 635.57 257.87 633.05 244.63C630.4 231.42 626.06 218.6 620.12 206.51C612.25 190.26 600.27 175.66 586.92 163.67C585.05 161.99 583.33 160.82 582.16 158.57Z" fill="#FF8A7E"/><path d="M464.16 176.58C472.94 175.95 480.15 180.5 481.53 189.49C483.05 199.41 474.36 205.11 467.79 210.75C453.23 223.27 443.69 239.88 438.53 258.26C436.6 264.9 435.07 274.07 430.72 279.31C426.96 283.83 423.04 285.28 417.41 285.75C400.17 284.53 397.81 271.24 399.51 256.97C403.56 223.07 430.18 185.47 464.16 176.58Z" fill="#FFC2BA"/><path d="M408.16 312.1C411.66 311.87 415.07 312.39 418.24 313.96C422.19 315.91 425.77 319.84 427.08 324.09C428.86 329.81 423.36 398.3 421.8 409.06C421.42 411.71 420.94 414.47 419.63 416.83C416.98 421.63 412.38 424.08 407.27 425.5C392.38 426.6 385.63 417.77 386.67 403.68C388.26 382.06 389.94 360.45 391.64 338.84C392.64 326.11 392.63 314.79 408.16 312.1Z" fill="#FFC2BA"/></g><path d="M270.79 688.36C365.69 742.92 551.2 743.35 658.55 725.2C686.57 720.44 726.56 710.72 751.84 697.22C742.55 750.55 731.38 803.85 715.9 855.75C709.02 876.95 706.34 895.13 686.41 908.11C653.06 929.84 612.54 936.65 573.75 941.65C564.54 942.84 552.21 943.99 542.95 944.05C532.56 945.22 509.6 945.2 498.69 944.79C444.33 942.36 383.05 937.46 336.2 907.13C316.96 894.68 312.11 869.6 306.11 848.82C291.23 796.07 279.43 742.49 270.79 688.36Z" fill="#F4F1E6"/><path d="M658.55 725.21C686.57 720.44 726.56 710.73 751.84 697.23C742.55 750.55 731.38 803.86 715.9 855.75C709.02 876.95 706.34 895.13 686.41 908.11C653.06 929.84 612.54 936.65 573.75 941.65C564.54 942.84 552.21 944 542.95 944.06C543.6 943.73 544.17 943.36 544.79 942.98L544.02 942.91C545.9 941.68 548.82 940.61 550.94 939.93C627.64 915.29 644.34 826.18 655.2 757.13C656.79 747 657.1 735.74 658.55 725.21Z" fill="#EFEAE0"/><ellipse cx="512" cy="566" rx="176" ry="24" fill="#583020"/><g class="sfsiren"><path d="M666.54 428.23L668.35 428.83C676.88 433.69 680.47 435.56 686.37 443.6C688.49 448.9 690.62 473 690.58 479.03L690.98 481.06C691.27 486.42 691.99 491.47 692.56 496.79C693.1 502.37 693.85 514 694.74 518.86C710.06 520.95 713.77 523.7 723.22 535.57C734.33 537.46 742.24 539.51 749.18 549.35C750.4 551.08 751.53 552.87 752.57 554.71C742.59 564.57 727.94 571.05 714.79 575.85C710.52 570.85 700.24 568.48 693.88 568.05C680.78 567.16 674.06 569.41 662.77 575.11C640.16 561.66 617.33 563.89 598.75 583C592.8 580.36 587.74 578.5 581.6 576.3C549.99 567.68 537.94 568.52 507.11 579.8C479.05 559.04 454.77 555.53 422.19 568.55C420.21 567.43 418.17 566.48 416.12 565.49C417.06 556.58 422.3 493.47 423.77 491.47L425.75 491.23C433.66 492.27 456.72 495.17 463.69 493.05C472.69 492.7 489 494.42 499.34 494.52C531.57 495.1 563.8 493.21 595.74 488.85C599.8 488.19 603.22 487.42 607.23 486.48C595.89 481.65 578.46 479.86 569.02 475.94C594.64 473.1 627.02 469.18 650.6 458.29C669.34 448.61 666.79 447.31 666.54 428.23Z" fill="#2B3240"/></g><path d="M694.74 518.87C710.05 520.95 713.76 523.71 723.21 535.58C734.33 537.47 742.23 539.52 749.17 549.36C750.39 551.09 751.52 552.88 752.56 554.72C742.58 564.58 727.93 571.05 714.78 575.85C710.51 570.85 700.23 568.48 693.87 568.05C680.78 567.16 674.06 569.42 662.76 575.12C640.16 561.66 617.33 563.89 598.75 583.01C592.79 580.36 587.73 578.51 581.59 576.31C584.98 575.36 594.25 574.46 598.1 574.01C602.11 573.52 605.3 573.06 609.25 572.27C629.11 553.33 645.66 550.79 672.03 556.88C681.12 552.87 694.26 546.4 695.57 535.23C696.14 530.31 695.21 523.89 694.74 518.87Z" fill="#583020"/><path d="M335.43 451.27C336.98 453.53 338.41 456.19 339.99 458.21C347.17 467.43 357.93 471.47 368.5 475.5C370.76 477.02 371.93 477.95 374.5 478.94C389.26 484.52 403.6 487.99 419.19 490.35C421.16 490.65 423.93 490.82 425.75 491.23L423.77 491.47C422.3 493.48 417.06 556.59 416.12 565.49C418.17 566.49 420.21 567.43 422.19 568.55C454.77 555.53 479.05 559.04 507.11 579.81C537.94 568.52 549.99 567.69 581.6 576.31C587.74 578.51 592.8 580.36 598.75 583.01C617.33 563.89 640.16 561.66 662.77 575.12C674.06 569.42 680.78 567.16 693.88 568.05C700.24 568.48 710.52 570.85 714.79 575.85C651.22 597.78 571.12 602.42 504.34 602.5C449.99 602.56 309.39 593.18 271.24 554.81C272.38 553.05 273.62 551.35 274.95 549.73C282.55 540.33 289.44 538.42 300.89 537.21C310.33 526.65 314.85 522.7 329.1 520.13C329.83 512.46 330.61 504.79 331.44 497.12C331.72 492.43 332.57 486.03 333.08 481.23C333.32 471.63 335.16 461.24 335.43 451.27Z" fill="#71422A"/><g class="sfsiren"><path d="M335.43 451.27C336.98 453.53 338.41 456.19 339.99 458.21C347.17 467.43 357.93 471.47 368.5 475.5C370.76 477.02 371.93 477.95 374.5 478.94C389.26 484.52 403.6 487.99 419.19 490.35C421.16 490.65 423.92 490.82 425.75 491.23L423.76 491.47C422.29 493.48 417.05 556.59 416.11 565.49C408.41 562.74 403.22 563.34 395.53 564.84C386.52 555.32 379.99 550.62 367.21 547.19C358.3 544.49 344.62 546.14 335.45 547.13C325.54 538.33 327.81 532.05 329.1 520.13C329.83 512.46 330.61 504.79 331.44 497.12C331.72 492.43 332.57 486.03 333.08 481.23C333.32 471.63 335.15 461.24 335.43 451.27Z" fill="#4A5263"/></g><g class="sfsiren"><path d="M335.43 451.27C336.98 453.53 338.41 456.19 339.99 458.21C347.17 467.43 357.93 471.47 368.5 475.5C370.76 477.02 371.93 477.95 374.5 478.94C371.54 498.08 368.77 527.67 367.21 547.19C358.3 544.49 344.62 546.14 335.45 547.13C325.54 538.33 327.81 532.05 329.1 520.13C329.83 512.46 330.61 504.79 331.44 497.12C331.72 492.43 332.57 486.03 333.08 481.23C333.32 471.63 335.15 461.24 335.43 451.27Z" fill="#2B3240"/></g><path d="M658.1 701.19C663.27 700.74 673.28 698.35 678.48 697.24C706.75 691.22 730.73 683.39 756.3 670.02C754.65 678.94 753.34 688.23 751.84 697.23C726.56 710.73 686.56 720.44 658.55 725.21C551.19 743.36 365.68 742.92 270.78 688.36C269.93 685.78 268.53 673.56 268.28 670.52C309.26 691.07 350.21 699.85 395.55 706C482.81 717.6 571.32 715.98 658.1 701.19Z" fill="#D5C4AA"/><path d="M674.37 606.81C710.34 598.56 755.35 587.66 781.63 559.66C785.74 555.28 786.15 549.53 789.54 545.09C790.58 568.94 789.4 626.78 780.35 647.51C779.02 650.56 776.87 653.29 774.64 655.73C770.31 660.48 762.17 667.5 756.3 670.02C730.73 683.39 706.75 691.22 678.49 697.24C673.28 698.35 663.27 700.74 658.1 701.19C666.11 693.92 671.71 683.02 673.26 672.46C675.75 655.56 679.28 622.64 674.37 606.81Z" fill="#EFEAE0"/><path d="M271.24 554.81C243.49 523.51 309.36 500.98 331.44 497.12C330.61 504.79 329.83 512.46 329.1 520.13C314.85 522.7 310.33 526.65 300.9 537.21C289.45 538.42 282.55 540.33 274.95 549.73C273.62 551.35 272.38 553.05 271.24 554.81Z" fill="#D5C4AA"/><path d="M692.55 496.8C710.45 501.95 726.96 506.92 742.92 516.96C757.1 525.87 767.58 540.1 752.57 554.72C751.52 552.88 750.39 551.09 749.17 549.36C742.24 539.51 734.33 537.47 723.22 535.58C713.76 523.71 710.05 520.95 694.74 518.87C693.85 514 693.1 502.37 692.55 496.8Z" fill="#D5C4AA"/><path d="M257.91 566.47C264.42 566.09 273.11 571.4 279.3 574.21C286.25 577.3 293.32 580.11 300.5 582.65C318.7 589 337.32 594.07 356.22 597.83C367.16 600.1 378.43 602.09 389.26 604.73C391.49 605.27 394.87 606.26 395.81 608.52C396.3 609.67 396.29 610.97 395.79 612.11C395.15 613.56 394.17 613.87 392.84 614.47C386.79 615.97 372.54 614.43 365.86 613.4C329.35 607.81 290.09 598.43 259.39 577C255.08 573.98 253.22 570.24 257.91 566.47Z" fill="#EFEAE0"/></svg>`;
// appear: la prima volta che compare (dopo il primo Turno di notte superato) entra con un saltello
const sfidaBox = appear => `<button class="sfbox sfart${appear ? " appear" : ""}" data-sfida="1" aria-label="Sfida un amico: Turno di notte"><span class="sfill">${SF_ART}</span><span>Sfida</span></button>`;

let G = null;   // la partita in corso

function openSfida(from){
  const st = chState();
  if (from && st.played[from.s]) return showResult(from.s, st.played[from.s], from);   // già giocata: solo il confronto
  const seed = from ? from.s : 1 + Math.floor(Math.random() * 999999);
  const intro = from ? `<p class="sfwho"><b>${esc(from.n)}</b> ti sfida: ha fatto <b>${scoreOf(from.e).sc} punti</b>. Mentre giochi vedi il suo fantasma.</p>` : "";
  // le regole le ha spiegate Vasanicola nel primo Turno di notte; le rivede solo chi arriva dal link di un amico senza averlo fatto
  const rules = S.done.includes("n1") ? "" : `<ol class="sfrules"><li>Hai <b>${SF.TIME} secondi</b>. Le piante malate arrivano una dopo l’altra.</li>
    <li>Leggi il sintomo e <b>scegli la causa</b>. Se non sei sicuro, chiedi un altro sintomo.</li>
    <li>Prima rispondi, più punti: <b>3, 2 o 1</b>. Salvane 3 di fila e valgono <b>doppio</b>, 6 di fila <b>triplo</b>.</li>
    <li>Risposta sbagliata: <b>−${SF.WRONG_S} secondi</b> e la serie riparte da zero.</li></ol>`;
  const text = from ? "" : `<p class="pnote">Anche le piante, e hanno sempre qualcosa che non va.</p><p class="pnote">Fai un turno quando vuoi e manda il link a un amico: avrà gli stessi pazienti e vince chi ne salva di più.</p>`;
  const m = modal(`<div class="sfintro"><div class="sfmascot"><span class="sfill">${SF_ART}</span></div><h2>${from ? "Sfida" : "Ancora sveglio?"}</h2>${intro}${text}${rules}</div>
    <button class="btn" id="sfGo">${from ? "Accetta la sfida" : "Inizia il turno"}</button>${!from && typeof CLOUD !== "undefined" && CLOUD.on ? `<button class="btn outline" id="sfLive">Sfida dal vivo</button>` : ""}`);
  m.querySelector("#sfGo").onclick = () => { m.remove(); startGame(seed, from); };
  m.querySelector("#sfLive")?.addEventListener("click", () => openLive());   // due giocatori nello stesso momento (js/live.js)
}

// --- Partita -------------------------------------------------------------------------------------
// live: partita dal vivo con un altro giocatore (js/live.js); al posto del fantasma ci sono i suoi punti veri
// night: { i, goal, causes } quando si gioca una casella del Turno di notte nel Percorso
function startGame(seed, from, live, night){
  G = { seed, from, live, night, q: makeQueue(seed, night?.causes, night?.plants), i: 0, shown: 1, ev: [], penalty: 0, t0: 0, busy: false, over: false };
  app.innerHTML = `<section class="lesson sfgame"><div class="sfcount" aria-live="assertive">3</div></section>`;
  countIn(app.querySelector(".sfcount"), () => G && G.seed === seed, () => { G.t0 = performance.now(); drawPatient(); loop(); });
}
// 3, 2, 1 prima di una partita (Turno di notte, Sfratto). on(): se intanto la partita è stata chiusa, il conto si ferma
function countIn(el, on, go){
  let n = 3; const tick = () => { if (!on()) return; if (--n > 0) { el.textContent = n; el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop"); setTimeout(tick, 650); } else go(); };
  el.classList.add("pop"); setTimeout(tick, lessMotion() ? 300 : 650);
}
// Una partita di prova (bottoni di test) finisce con le stesse schermate di una vera, come se la casella fosse ancora da fare, ma i conti
// si fanno su una copia: alla fine tutto torna com'era
const DRY_SAY = "Era una prova: gocce, esperienza e tacche sono rimaste com’erano.";
function dryRun(st, fn){
  const real = S; S = structuredClone(S); S.done = S.done.filter(x => x !== st.id); delete S.prog[st.id];
  try { fn(); } finally { S = real; save(); }
}
// La partita persa, uguale per Turno di notte e Sfratto: i conti e la schermata, che ha la stessa forma di quella di quando vinci (.lres).
// Perdere usa una tacca come vincere, se la casella non è gratis; se era l'ultima, invece di riprovare si ricarica. Un gioco a tempo però
// non deve chiudere la strada a nessuno: dalla terza sconfitta di fila (tre, come le tacche) la casella si può saltare, senza gocce.
// art: il disegno in alto · bar: [quanto hai fatto, su quanto, come si dice]
// why: cosa mettere sotto "Cosa è andato storto" · next(lost): se c'è, una frase in più prima di riprovare (lost: le sconfitte di fila)
const LOSS_SKIP = 3;
// il riquadro grigio coi conti della partita, anche per Mito o verità (js/allena.js); la barra la riempie fillBars
const scoreBar = (now, max, say, side) => `<div class="lossbar"><div class="lvhead"><b>${say}</b><em>${side}</em></div><div class="bar"><i style="width:0%" data-to="${max ? Math.round(now / max * 100) : 0}"></i></div></div>`;
function lossScreen({ i, test, art, title, text, bar: [now, max, say], why, next, again }){
  const st = STEPS[i], N = bugs(), replay = S.done.includes(st.id), lost = N.lost[st.id] = (N.lost[st.id] || 0) + 1, pays = !replay && !limFree(st);
  if (pays) limUse(st);
  save();
  const left = limLeft(), empty = pays && !left, skip = !test && !replay && lost >= LOSS_SKIP;
  const cost = !pays ? "" : empty ? "Era la tua ultima tacca." : `Ti è costata una tacca, te ne ${left === 1 ? "resta una" : "restano due"}.`;
  const note = `${cost} ${next?.(lost) || ""}`.trim();
  app.innerHTML = `<section class="result lres loss">${art}<h1>${title}</h1><p class="sub">${text}</p>
    ${scoreBar(now, max, say, `su ${max}`)}
    ${why ? `<div class="kl"><div class="kind">Cosa è andato storto</div>${why}</div>` : ""}
    <div class="lresbtns">${note && `<p class="lossnote">${pays ? thumbSVG(left / 3, 28) : ""}<span>${note}</span></p>`}
      <button class="btn" id="gmAgain">${empty ? limEmpty : "Riprova"}</button><button class="btn outline" id="gmBack">Torna al percorso</button>${skip ? `<button class="btn ghost" id="gmSkip">Salta, senza gocce</button>` : ""}</div></section>`;
  fitResult(); scrollTo(0, 0); setTimeout(() => fillBars(app), 250);
  const back = () => { toNode(i); if (test) toast(DRY_SAY); };
  document.getElementById("gmBack").onclick = back;
  document.getElementById("gmAgain").onclick = again;   // col pollice scarico chi riapre la casella trova la finestra per ricaricarlo
  if (skip) document.getElementById("gmSkip").onclick = () => { S.prog[st.id] = 1; S.done.push(st.id); delete N.lost[st.id]; save(); back(); };
}
const elapsed = () => (performance.now() - G.t0) / 1000 + G.penalty;   // secondi "consumati", penalità comprese
const tenths = () => Math.round(elapsed() * 10);

function loop(){
  if (!G || G.over) return;
  if (G.paused) return requestAnimationFrame(loop);   // fumetto di Vasanicola aperto: il tempo è fermo
  const left = Math.max(0, SF.TIME - elapsed());
  const bar = app.querySelector(".sftime i"), txt = app.querySelector(".sftime b");
  if (bar) { bar.style.width = (left / SF.TIME * 100) + "%"; bar.parentElement.classList.toggle("low", left < 15); }
  if (txt) txt.textContent = Math.ceil(left);
  // Fantasma: i punti che l'amico aveva a questo stesso secondo
  const riv = G.live ? liveRival() : null;
  if (G.from || riv) { const gh = riv ? scoreOf(riv.ev) : scoreOf(G.from.e, tenths()), who = riv ? riv.name : G.from.n, me = scoreOf(G.ev).sc, el = app.querySelector(".sfghost");
    if (el) el.innerHTML = `${esc(who)}: <b>${gh.sc}</b> <span class="${me > gh.sc ? "up" : me < gh.sc ? "down" : ""}">${me > gh.sc ? "sei davanti" : me < gh.sc ? "sei dietro" : "pari"}</span>`; }
  if (left <= 0) return endGame();
  requestAnimationFrame(loop);
}

function drawPatient(){
  const p = G.q[G.i], s = scoreOf(G.ev), m = mult(s.combo + 1);
  const val = (4 - G.shown) * m;
  app.innerHTML = `<section class="lesson sfgame"><div class="sfhud"><button id="quit" aria-label="Esci dal turno">${ICON.x}</button>
      <div class="sftime" aria-hidden="true"><i></i><b></b></div><div class="sfsc"><b>${s.sc}</b><small>punti</small></div></div>
    <div class="sfmeta"><span class="sfcombo${s.combo >= 3 ? " hot" : ""}">${s.combo ? `Serie ${s.combo}${m > 1 ? ` · ×${m}` : ""}` : "Nessuna serie"}</span>${G.from || G.live ? `<span class="sfghost"></span>` : ""}</div>
    <div class="sfpat"><div class="sfpic">${plantSVG(p.plant, 64)}</div><div><small>Paziente ${G.i + 1}</small><b>${PLANTS[p.plant].name}</b></div><div class="sfval" aria-label="Vale ${val} punti">+${val}</div></div>
    <ol class="sfclues">${p.clues.slice(0, G.shown).map((t, k) => `<li class="sfclue${k === G.shown - 1 && k ? " new" : ""}"><span class="sfn">${k + 1}</span>${esc(t)}</li>`).join("")}</ol>
    ${G.shown < 3 ? `<button class="sfmore" id="sfMore">${ICON_LENS}<span>Altro sintomo<small>Vale 1 punto in meno</small></span></button>` : ""}
    <div class="sfopts${p.opts.length === 3 ? " col" : ""}">${p.opts.map(c => `<button class="opt" data-c="${c}">${CAUSES[c]}</button>`).join("")}</div>
    <div class="sffx" aria-live="polite"></div></section>`;
  // Uscire mette in pausa il turno solo finché decidi: se resti, il tempo riparte da dove era
  document.getElementById("quit").onclick = () => { const pausedAt = performance.now(); G.over = true;
    const m = ask("Abbandoni il turno?", G.live ? "La partita finisce qui per te: all’altro resta il punteggio che hai fatto finora." : "Le piante restano in sala d’attesa e il punteggio non conta.", "Esci", () => { if (G?.live) { liveEnd(G.ev); liveStop(); } const nt = G?.night; G = null; nt ? toNode(nt.i) : render(); }, "Continuo");
    // "Esci" azzera G prima che l'osservatore se ne accorga, quindi riprende solo se hai scelto di restare
    whenClosed(m, () => { if (!G || !G.over) return; G.t0 += performance.now() - pausedAt; G.over = false; loop(); }); };
  document.getElementById("sfMore")?.addEventListener("click", () => { if (G.busy) return; G.shown++; drawPatient(); });
  app.querySelectorAll(".sfopts .opt").forEach(b => b.onclick = () => answer(b));
  if (G.tut && G.i === 0 && G.shown === 1 && !G.tutIntro) { G.tutIntro = true; nightTutFirst(); }
}
const ICON_LENS = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M16 16l5 5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg>`;

function answer(b){
  if (G.busy || G.over) return; G.busy = true;
  const p = G.q[G.i], ok = b.dataset.c === p.cause;
  if (!ok) G.penalty += SF.WRONG_S;
  G.ev.push([tenths(), ok ? G.shown : -G.shown]);
  if (G.live) liveSend(G.ev);   // l'altro vede subito i tuoi punti
  const s = scoreOf(G.ev), fx = app.querySelector(".sffx");
  b.classList.add(ok ? "ok" : "ko");
  if (!ok) app.querySelector(`.sfopts .opt[data-c="${p.cause}"]`)?.classList.add("ok");
  app.querySelectorAll(".sfopts .opt, #sfMore").forEach(x => x.disabled = true);
  fx.className = "sffx show " + (ok ? "ok" : "ko");
  fx.textContent = ok ? `+${(4 - G.shown) * mult(s.combo)}${mult(s.combo) > 1 ? ` ×${mult(s.combo)}` : ""}` : `−${SF.WRONG_S} s`;
  navigator.vibrate?.(ok ? 10 : [20, 40, 20]);
  const next = () => { if (!G || G.over) return; G.busy = false; G.i++; G.shown = 1; if (G.i >= G.q.length) return endGame(); drawPatient(); };
  // tutorial: la prima risposta giusta e la prima sbagliata le commenta Vasanicola, a tempo fermo
  const say = G.tut && (ok ? !G.tutOk && (G.tutOk = 1) && [".sfsc", `Salvata! Tre di fila e i punti valgono doppio. Ne servono ${G.night.goal} per chiudere il turno.`]
    : !G.tutKo && (G.tutKo = 1) && [".sftime", "Sbagliato: 5 secondi in meno e la serie riparte. Capita: a quest’ora anche le pecore si contano male."]);
  setTimeout(() => say ? nightCoach(say[1], app.querySelector(say[0]), next) : next(), ok ? 450 : 900);
}

// Quante piante con troppa acqua hai riconosciuto nel turno: serve alla ricerca dei sassi (js/ricerche.js)
const soakedEv = (ev, q) => ev.forEach(([, r], k) => { if (r > 0 && q[k].cause === "acqua") ricEv("soaked"); });

function endGame(){
  if (!G) return; G.over = true;
  const { seed, ev, from, live, night } = G;
  if (night) { G = null; const end = () => nightResult(seed, ev, night); return night.test ? dryRun(STEPS[night.i], end) : end(); }
  chState().played[seed] = ev; save();
  if (live) liveEnd(ev);
  missEv("sfida"); soakedEv(ev, makeQueue(seed));
  G = null; showResult(seed, ev, from, live);
}

// --- Fine turno ----------------------------------------------------------------------------------
function showResult(seed, ev, from, live){
  const me = scoreOf(ev), q = makeQueue(seed), lost = ev.filter(([, r]) => r < 0).length;
  let vs = "";
  if (from) { const him = scoreOf(from.e).sc;
    vs = `<div class="sfvs"><div><small>Tu</small><b>${me.sc}</b></div><span>${me.sc > him ? "Hai vinto" : me.sc < him ? "Ha vinto " + esc(from.n) : "Pareggio"}</span><div><small>${esc(from.n)}</small><b>${him}</b></div></div>`; }
  if (live) vs = `<div class="sfvs live" data-me="${me.sc}"></div>`;   // lo riempie liveResultUpdate, anche quando l'altro finisce dopo di te
  // Riepilogo: le piante viste, nelle card delle altre schermate di chiusura; per quelle perse il nome della causa giusta (niente spiegazioni)
  const cards = ev.map(([, r], k) => { const p = q[k]; return `<div class="kcard">${plantSVG(p.plant, 56, r > 0 ? "sana" : "appassita")}<div class="t"><b>${PLANTS[p.plant].name}</b><small>${r > 0 ? "Salvata" : `Era: ${CAUSES[p.cause].toLowerCase()}`}</small></div></div>`; }).join("");
  const ko = !me.saved || (from && me.sc < scoreOf(from.e).sc);   // senza un avversario già finito basta aver salvato qualcuno
  app.innerHTML = `<section class="result lres${ko ? " loss" : ""}">${mascot(72, ko ? "sad" : "happy")}<div class="kind" style="margin:0">Fine turno</div><h1>${me.sc} ${me.sc === 1 ? "punto" : "punti"}</h1>
    <p class="sub">${ev.length ? `${me.saved} ${me.saved === 1 ? "salvata" : "salvate"}, ${lost} ${lost === 1 ? "persa" : "perse"}. Serie migliore: ${me.best}.` : "Nessun paziente visitato, e il primario non è contento."}</p>
    ${vs}${cards && `<div class="kl"><div class="kind" style="margin:0">I tuoi pazienti</div><div class="kcar">${cards}</div></div>`}
    <div class="lresbtns">${live ? `<button class="btn" id="sfLiveAgain">Un’altra dal vivo</button>` : `<button class="btn" id="sfShare">${from ? "Rimanda il risultato a " + esc(from.n) : "Sfida un amico"}</button>`}<button class="btn outline" id="sfNew">Nuovo turno</button><button class="btn ghost" id="quit">Torna al percorso</button></div></section>`;
  fitResult(); scrollTo(0, 0);
  if (live) liveResultUpdate();
  document.getElementById("sfLiveAgain")?.addEventListener("click", () => { liveStop(); openLive(); });
  document.getElementById("quit").onclick = () => { if (live) liveStop(); render(); };
  document.getElementById("sfNew").onclick = () => openSfida();
  document.getElementById("sfShare")?.addEventListener("click", () => withName(() => share(seed, ev)));
}

function withName(then){
  if (!chState().name && S.profile?.name) chState().name = S.profile.name;   // il nome del Profilo vale anche qui
  if (chState().name) return then();
  const m = modal(`<h2>Come ti chiami?</h2><p style="color:var(--ink-2);margin:var(--s-1) 0 var(--s-3)">Così il tuo amico sa chi lo sta sfidando.</p><input class="sfname" id="sfName" maxlength="20" autocomplete="nickname" placeholder="Il tuo nome"><button class="btn" id="sfOk">Continua</button>`);
  const inp = m.querySelector("#sfName"); setTimeout(() => inp.focus(), 50);
  m.querySelector("#sfOk").onclick = () => { const v = inp.value.trim(); if (!v) return inp.focus(); chState().name = v; save(); m.remove(); then(); };
}
async function share(seed, ev){
  const s = scoreOf(ev), url = chLink(seed, ev);
  const text = `🚑 Turno di notte\n${chState().name}: ${s.sc} punti, ${s.saved} piante salvate, serie migliore ${s.best}\n${ev.map(([, r]) => r > 0 ? "🌱" : "🥀").join("")}\nRiesci a fare meglio?`;
  try { if (navigator.share) { await navigator.share({ title: "Turno di notte", text, url }); return; } } catch (e) { if (e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(text + "\n" + url); toast("Link copiato. Incollalo nella chat con chi vuoi umiliare."); }
  catch (e) { modal(`<h2>Copia il link</h2><textarea class="sfname" rows="5" readonly>${esc(text + "\n" + url)}</textarea>`); }
}

document.addEventListener("click", e => { if (e.target.closest("[data-sfida]")) { e.stopPropagation(); openSfida(); } }, true);
// Arrivo da un link di sfida: si apre dopo lo splash, e l'indirizzo si ripulisce (ricaricando non riparte)
(function fromLink(){
  const h = location.hash.match(/^#sfida=(.+)$/); if (!h) return;
  const d = dec(h[1]); history.replaceState(null, "", location.pathname + location.search);
  if (!d || !Number.isFinite(d.s) || !Array.isArray(d.e) || d.e.length > SF.QUEUE || !d.e.every(x => Array.isArray(x) && Number.isFinite(x[0]) && Number.isInteger(x[1]) && Math.abs(x[1]) >= 1 && Math.abs(x[1]) <= 3)) return;
  d.n = String(d.n || "Un amico").slice(0, 20);
  setTimeout(() => openSfida(d), 1800);
})();

/* ===================== CASELLE DEL TURNO DI NOTTE NEL PERCORSO =====================
   In ogni zona una casella, prima del ripasso, è un turno di notte invece di una lezione: stessa partita della Sfida, ma i pazienti
   sono le piante di quella zona, con i guai già studiati (night.causes), e per superarla bisogna salvarne almeno night.goal.
   Superata conta come una lezione finita: dà gocce ed esperienza. La tacca del pollice (fuori dalla zona 1) la usa anche se va male. */
const NIGHT_GOCCE = 12;
// i pazienti: le piante della zona incontrate fino a questa casella
const nightPlants = i => [...new Set(STEPS.slice(0, i + 1).filter(s => s.zone === STEPS[i].zone).flatMap(stepPlants))];
// La prima volta (casella con tut) il tutorial: Vasanicola spiega a tempo fermo, un fumetto alla volta
const nightTutOn = st => st.night.tut && !(S.tips || {}).notte;
function nightIntro(i, test){
  const st = STEPS[i], nt = st.night, done = !test && S.done.includes(st.id), tut = nightTutOn(st);
  if (!done && !test && !limFree(st) && !limLeft()) return limStop(i);
  const text = done ? "Turno già superato. Se ti manca l’odore di terriccio bagnato alle tre di notte, puoi rifarlo."
    : `${[nt.say].flat().join('</p><p class="pnote">')}<br>Aiutane almeno <b>${{ 5: "cinque", 6: "sei", 7: "sette" }[nt.goal]}</b>.`;
  const m = modal(`<div class="sfintro"><div class="sfmascot"><span class="sfill">${SF_ART}</span></div>
    <div class="kind" style="margin:0">${esc(zoneOf(st).title)}</div><h2>Turno di notte</h2>
    <p class="pnote">${text}</p>
</div>
    <button class="btn" id="ntGo">${done ? "Rifai il turno" : "Inizia il turno"}</button><button class="btn outline" data-close="1">Non ora</button>`);
  m.querySelector("#ntGo").onclick = () => { m.remove();
    startGame(1 + Math.floor(Math.random() * 999999), null, null, { i, test, goal: nt.goal, causes: nt.causes, plants: nightPlants(i) });
    if (tut && G) G.tut = true; };
}
// Fumetto di Vasanicola durante il turno: ferma il tempo, illumina l'elemento, al tocco riparte e chiama then
function nightCoach(text, el, then){
  if (!G) return then && then();
  G.paused = performance.now();
  coachBubble(text, el, { onClose: () => {
    if (G && G.paused) { G.t0 += performance.now() - G.paused; G.paused = 0; }
    then && setTimeout(then, 220);
  } });
}
// I primi tre fumetti, al primo paziente: il sintomo, l'altro sintomo, le risposte
function nightTutFirst(){
  (S.tips = S.tips || {}).notte = true; save();
  nightCoach("Ecco il primo paziente. Questo è il sintomo: da solo spesso non basta, le piante sono vaghe come i parenti al telefono.", app.querySelector(".sfclues"), () =>
    nightCoach("Non sei sicuro? Chiedi un altro sintomo. Vale un punto in meno, ma sbagliare costa 5 secondi.", app.querySelector("#sfMore"), () =>
      nightCoach("Quando hai capito, scegli la causa. Il tempo riparte appena chiudi questo fumetto: vai!", app.querySelector(".sfopts"))));
}
// Fine del turno. Superato: la stessa schermata di fine casella delle lezioni (gocce, livello, conoscenza).
// Le piante salvate fanno crescere la conoscenza nell'erbario (una tacca per pianta a turno), anche se il turno va male.
function nightResult(seed, ev, night){
  const { i, test } = night, st = STEPS[i], me = scoreOf(ev), ok = me.saved >= night.goal, replay = S.done.includes(st.id);
  const q = makeQueue(seed, night.causes, night.plants), saved = [...new Set(ev.map(([, r], k) => r > 0 ? q[k].plant : null).filter(Boolean))];
  const before = {}, gained = {};
  // la conoscenza arriva solo se il turno è superato
  if (ok) saved.forEach(p => { const k0 = kOf(p); before[p] = k0; gained[p] = 1; S.knowledge[p] = Math.min(RULES.knowledgeMax, k0 + 1); });
  if (!test) { missEv("sfida"); soakedEv(ev, q); }
  save();
  if (ok) {
    delete bugs().lost[st.id];
    L = { i, li: 0, step: st, items: [], idx: 0, mistakes: ev.filter(([, r]) => r < 0).length, gained, before, seen: saved,
      replay, test, title: `${me.saved} ${me.saved === 1 ? "pianta salvata" : "piante salvate"}`, dLabel: "Piante salvate", drops: NIGHT_GOCCE, dPlus: NIGHT_GOCCE };
    return finishLesson();
  }
  const dead = ev.map(([, r], k) => r < 0 && q[k]).filter(Boolean);
  lossScreen({ i, test, art: `<div class="lossart">${mascot(72, "sad")}</div>`, title: "Turno da rifare", again: () => nightIntro(i, test),
    text: me.saved ? "Il sonno non arriva comunque: tanto vale riprovare." : "Nessuna pianta aiutata. Loro sono sveglie e se lo ricorderanno.",
    bar: [me.saved, night.goal, `${me.saved} ${me.saved === 1 ? "pianta salvata" : "piante salvate"}`],
    // le piante sbagliate, nelle stesse card di quando vinci
    why: dead.length && `<div class="kcar">${dead.map(p => `<div class="kcard">${plantSVG(p.plant, 56, "appassita")}<div class="t"><b>${PLANTS[p.plant].name}</b><small>Era: ${CAUSES[p.cause].toLowerCase()}</small></div></div>`).join("")}</div>` });
}
