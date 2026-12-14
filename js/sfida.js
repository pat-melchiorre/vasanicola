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
// Sintomi vaghi: ognuno va bene per più cause. Il primo sintomo di ogni paziente è sempre uno di questi,
// così da solo non basta e rispondere subito è un rischio vero.
const VAGUE = [
  ["Alcune foglie stanno ingiallendo.", ["acqua", "sete", "luce"]],
  ["Le foglie pendono, sembrano stanche.", ["acqua", "sete"]],
  ["Le foglie hanno delle parti marroni.", ["sete", "secca", "scotto"]],
  ["Le foglie hanno perso colore, sembrano sbiadite.", ["luce", "ragno", "scotto"]],
  ["Da settimane non fa foglie nuove.", ["luce", "acqua", "ragno"]],
  ["Ha perso qualche foglia.", ["acqua", "sete", "luce", "secca"]]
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
// Chi può avere cosa: solo combinazioni vere. Fuori dal gioco: tillandsia (non ha terra), fico d'India,
// mammillaria e lithops (i sintomi "da foglia" per loro non hanno senso).
const GROUPS = [
  [["pothos","monstera","calathea","maranta","fittonia","felce","alocasia","spatifillo","begonia","ficus","gardenia","orchidea","vanda"], ["acqua","sete","luce","scotto","secca","ragno"]],
  [["sansevieria","zamioculcas"], ["acqua","luce"]],
  [["basilico","menta","rosmarino","salvia","lavanda","olivo","limone","kumquat","geranio","petunia","bouganville","ortensia"], ["acqua","sete","luce","ragno"]],
  [["echeveria","haworthia"], ["acqua","luce","scotto"]],
  [["dionea","sarracenia","drosera","cephalotus"], ["sete","luce"]],
  [["nepenthes"], ["sete","luce","secca"]]
];
// Una riga per pianta, così ogni pianta esce con la stessa probabilità (non conta quanto è grande il suo gruppo)
const PATIENTS = GROUPS.flatMap(([plants, causes]) => plants.map(p => [p, causes]));
const SF = { TIME: 90, WRONG_S: 5, QUEUE: 60 };

// Numeri "casuali" che dipendono solo dal seme (mulberry32): stesso seme, stessa sequenza su qualunque telefono
function seededRng(seed){ let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const rPick = (a, rnd) => a[Math.floor(rnd() * a.length)];
function rShuffle(a, rnd){ const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }

// Un paziente: pianta, causa, 3 sintomi (vago → medio → decisivo), 4 risposte in ordine
function makePatient(rnd, prev){
  let plant, cause;
  do { const [p, causes] = rPick(PATIENTS, rnd); plant = p; cause = rPick(causes, rnd); }
  while (prev && (plant === prev.plant || cause === prev.cause));   // mai due di fila uguali
  const vague = rPick(VAGUE.filter(([, cs]) => cs.includes(cause)), rnd);
  // Risposte sbagliate: prima le cause che il primo sintomo NON esclude (le più insidiose), poi le altre
  const tricky = rShuffle(vague[1].filter(c => c !== cause), rnd), rest = rShuffle(Object.keys(CAUSES).filter(c => c !== cause && !tricky.includes(c)), rnd);
  return { plant, cause, clues: [vague[0], rPick(MID[cause], rnd), rPick(DECISIVE[cause], rnd)], opts: rShuffle([cause, ...tricky.concat(rest).slice(0, 3)], rnd) };
}
function makeQueue(seed){ const rnd = seededRng(seed), q = []; for (let i = 0; i < SF.QUEUE; i++) q.push(makePatient(rnd, q[i - 1])); return q; }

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
// Tutto tono su tono sul rosso: cupola rossa con la croce, alone tondo pieno dietro, raggi rossi.
const SF_ART = `<svg viewBox="165 118 695 832" aria-hidden="true"><circle class="sfhalo" cx="512" cy="330" r="250" fill="#F36F63"/><path d="M451.095 153.277C454.75 150.835 462.02 148.606 466.241 147.297C489.846 139.98 516.597 137.759 540.837 143.217C551.562 144.677 573.712 152.808 582.162 158.571C588.682 161.642 600.772 169.174 605.672 174.279L606.187 174.898C608.112 177.166 611.512 180.052 613.802 182.23C630.917 198.476 643.197 220.803 649.432 243.528C653.662 258.932 654.392 277.838 655.637 293.983L660.322 354.12L662.517 381.545C662.777 384.719 663.317 393.087 663.967 395.781C664.547 402.308 665.452 422.744 666.412 427.866L666.542 428.237L668.352 428.83C676.877 433.689 680.472 435.562 686.372 443.604C688.492 448.902 690.617 473.002 690.577 479.034L690.977 481.059C693.622 481.747 699.492 483.434 701.942 483.787C727.972 491.119 770.622 504.499 785.307 529.119C788.187 533.949 789.182 539.514 789.537 545.089C790.577 568.939 789.397 626.774 780.347 647.509C779.017 650.554 776.872 653.289 774.642 655.729C770.307 660.474 762.172 667.494 756.302 670.014C754.657 678.934 753.347 688.224 751.842 697.224C742.552 750.549 731.382 803.854 715.897 855.749C709.022 876.949 706.342 895.129 686.412 908.109C653.057 929.839 612.542 936.649 573.752 941.649C564.537 942.839 552.207 943.994 542.952 944.054C532.557 945.224 509.602 945.204 498.691 944.789C444.332 942.364 383.05 937.464 336.196 907.134C316.956 894.679 312.112 869.599 306.109 848.824C291.224 796.069 279.431 742.489 270.789 688.359C269.937 685.774 268.537 673.559 268.286 670.514C259.238 664.739 248.445 658.019 243.611 647.979C235.461 631.054 230.085 549.824 237.134 531.719C244.006 514.069 270.191 502.494 286.571 495.344C299.2 490.699 309.107 487.405 322.127 483.825C325.541 483.161 329.647 482.059 333.085 481.23C333.321 471.626 335.156 461.236 335.433 451.263L336.21 447.819C338.678 437.622 349.089 432.305 357.625 427.824L357.982 421.634C358.503 419.464 359.012 410.97 359.216 408.386L361.227 383.859C363.192 360.184 365.24 336.495 367.124 312.81C368.522 295.242 369.013 276.445 371.472 259.049C376.495 223.499 396.29 189.955 425.524 168.765C430.456 165.207 435.584 161.929 440.884 158.947C443.242 157.649 449.354 154.83 451.095 153.277Z" fill="#F4F1E6"/><path d="M451.092 153.277C454.746 150.835 462.017 148.606 466.237 147.297C489.842 139.98 516.594 137.759 540.834 143.217C551.559 144.677 573.709 152.808 582.159 158.571C588.679 161.642 600.769 169.174 605.669 174.279L606.184 174.898C608.109 177.166 611.509 180.052 613.799 182.23C630.914 198.476 643.194 220.803 649.429 243.528C653.659 258.932 654.389 277.838 655.634 293.983L660.319 354.12L662.514 381.545C662.774 384.719 663.314 393.087 663.964 395.781C664.544 402.308 665.449 422.744 666.409 427.866L666.539 428.237C666.784 447.316 669.334 448.613 650.599 458.292C627.019 469.187 594.634 473.105 569.014 475.939C578.454 479.864 595.889 481.657 607.224 486.482C603.214 487.421 599.799 488.193 595.739 488.85C563.799 493.21 531.569 495.106 499.338 494.521C488.991 494.426 472.688 492.699 463.688 493.051C456.718 495.17 433.66 492.277 425.746 491.229C423.923 490.822 421.159 490.645 419.187 490.347C403.601 487.988 389.261 484.517 374.499 478.937C371.929 477.948 370.759 477.02 368.498 475.496C357.926 471.464 347.17 467.427 339.989 458.209C338.411 456.183 336.978 453.531 335.43 451.263L336.206 447.819C338.675 437.622 349.085 432.305 357.621 427.824L357.979 421.634C358.499 419.464 359.008 410.97 359.213 408.386L361.223 383.859C363.189 360.184 365.236 336.495 367.121 312.81C368.518 295.242 369.01 276.445 371.468 259.049C376.492 223.499 396.286 189.955 425.521 168.765C430.452 165.207 435.58 161.929 440.88 158.947C443.239 157.649 449.351 154.83 451.092 153.277Z" fill="#FF8A7E"/><path d="M540.834 143.219C551.559 144.679 573.709 152.81 582.159 158.573C588.679 161.644 600.769 169.176 605.669 174.281L606.184 174.9C608.109 177.168 611.509 180.054 613.799 182.232C630.914 198.478 643.194 220.805 649.429 243.53C653.659 258.934 654.389 277.84 655.634 293.985L660.319 354.122L662.514 381.547C662.774 384.721 663.314 393.089 663.964 395.783C664.544 402.31 665.449 422.746 666.409 427.868L666.539 428.239C666.784 447.318 669.334 448.615 650.599 458.294C627.019 469.189 594.634 473.107 569.014 475.941C578.454 479.866 595.889 481.659 607.224 486.484C603.214 487.423 599.799 488.195 595.739 488.852C563.799 493.212 531.569 495.108 499.338 494.523C488.991 494.428 472.688 492.701 463.688 493.053C456.718 495.172 433.66 492.279 425.746 491.231C423.923 490.824 421.159 490.647 419.187 490.349C403.601 487.99 389.261 484.519 374.499 478.939C371.929 477.95 370.759 477.022 368.498 475.498C357.926 471.466 347.17 467.429 339.989 458.211C338.411 456.185 336.978 453.533 335.43 451.265L336.206 447.821C338.675 437.624 349.085 432.307 357.621 427.826L356.789 437.704C361.232 438.718 368.761 442.169 373.73 443.506C387.474 447.258 401.704 449.656 415.904 450.412C516.254 455.755 595.404 380.865 599.419 280.925C601.374 232.391 588.149 184.535 550.394 150.805C547.499 148.221 543.274 146.081 540.834 143.219Z" fill="#F0655A"/><path d="M498 262h30a8 8 0 0 1 8 8v40h40a8 8 0 0 1 8 8v26a8 8 0 0 1-8 8h-40v40a8 8 0 0 1-8 8h-30a8 8 0 0 1-8-8v-40h-40a8 8 0 0 1-8-8v-26a8 8 0 0 1 8-8h40v-40a8 8 0 0 1 8-8z" fill="#FFE6E2"/><path d="M336.206 447.823C338.675 437.626 349.085 432.309 357.621 427.828L356.789 437.706C356.408 440.439 356.467 442.064 356.508 444.778C376.065 477.182 495.498 479.161 531.634 477.976C543.434 477.589 557.154 476.075 569.014 475.943C578.454 479.868 595.889 481.661 607.224 486.486C603.214 487.425 599.799 488.197 595.739 488.854C563.799 493.214 531.569 495.11 499.338 494.525C488.991 494.43 472.688 492.703 463.688 493.055C456.718 495.174 433.66 492.281 425.746 491.233C423.923 490.826 421.159 490.649 419.187 490.351C403.601 487.992 389.261 484.521 374.499 478.941C371.929 477.952 370.759 477.024 368.498 475.5C357.926 471.468 347.17 467.431 339.989 458.213C338.411 456.187 336.978 453.535 335.43 451.267L336.206 447.823Z" fill="#4A5263"/><path d="M368.5 475.495C370.286 469.468 374.038 470.746 379.341 471.899C407.2 477.957 435.243 482.436 463.281 487.309C465.788 487.744 464.545 491.479 463.69 493.05C456.72 495.169 433.662 492.276 425.747 491.228C423.924 490.821 421.16 490.644 419.189 490.346C403.602 487.987 389.263 484.516 374.501 478.936C371.93 477.947 370.761 477.019 368.5 475.495Z" fill="#707B8E"/><path d="M582.156 158.57C588.676 161.641 600.766 169.173 605.666 174.278L606.181 174.897C608.106 177.166 611.506 180.051 613.796 182.229C630.911 198.476 643.191 220.803 649.426 243.528C653.656 258.932 654.386 277.837 655.631 293.983L660.316 354.12L662.511 381.545C662.771 384.719 663.311 393.086 663.961 395.781C664.541 402.307 665.446 422.743 666.406 427.865L666.536 428.236C666.781 447.315 669.331 448.613 650.596 458.292C649.931 446.071 648.466 432.162 647.526 419.723L640.676 329.383L637.221 284.269C636.231 270.875 635.571 257.865 633.046 244.631C630.401 231.418 626.056 218.603 620.121 206.508C612.246 190.26 600.271 175.662 586.921 163.671C585.051 161.991 583.331 160.817 582.156 158.57Z" fill="#FF8A7E"/><path d="M464.156 176.58C472.939 175.954 480.155 180.503 481.532 189.488C483.054 199.412 474.359 205.109 467.793 210.752C453.231 223.269 443.687 239.875 438.53 258.259C436.601 264.897 435.07 274.075 430.72 279.308C426.965 283.826 423.04 285.283 417.408 285.749C400.167 284.528 397.806 271.244 399.511 256.973C403.562 223.07 430.177 185.465 464.156 176.58Z" fill="#FFC2BA"/><path d="M408.164 312.096C411.664 311.873 415.073 312.393 418.24 313.956C422.192 315.906 425.767 319.84 427.084 324.089C428.857 329.806 423.36 398.296 421.801 409.062C421.417 411.71 420.935 414.469 419.63 416.834C416.981 421.634 412.375 424.081 407.274 425.5C392.382 426.599 385.628 417.771 386.666 403.678C388.259 382.059 389.94 360.449 391.642 338.838C392.645 326.107 392.631 314.792 408.164 312.096Z" fill="#FFC2BA"/><path d="M270.789 688.359C365.688 742.919 551.198 743.354 658.553 725.204C686.568 720.439 726.563 710.724 751.843 697.224C742.553 750.549 731.383 803.854 715.898 855.749C709.023 876.949 706.343 895.129 686.413 908.109C653.058 929.839 612.543 936.649 573.753 941.649C564.538 942.839 552.208 943.994 542.953 944.054C532.558 945.224 509.603 945.204 498.691 944.789C444.332 942.364 383.051 937.464 336.196 907.134C316.957 894.679 312.113 869.599 306.109 848.824C291.225 796.069 279.431 742.489 270.789 688.359Z" fill="#F4F1E6"/><path d="M658.553 725.207C686.568 720.442 726.563 710.727 751.843 697.227C742.553 750.552 731.383 803.857 715.898 855.752C709.023 876.952 706.343 895.132 686.413 908.112C653.058 929.842 612.543 936.652 573.753 941.652C564.538 942.842 552.208 943.997 542.953 944.057C543.598 943.727 544.168 943.357 544.788 942.977L544.018 942.907C545.903 941.682 548.823 940.607 550.943 939.927C627.643 915.292 644.343 826.182 655.203 757.127C656.793 746.997 657.098 735.742 658.553 725.207Z" fill="#EFEAE0"/><path d="M666.543 428.234L668.353 428.828C676.878 433.687 680.473 435.559 686.373 443.602C688.493 448.9 690.618 473 690.578 479.032L690.978 481.056C691.273 486.424 691.993 491.472 692.558 496.793C693.098 502.366 693.848 513.996 694.743 518.861C710.058 520.946 713.768 523.701 723.218 535.571C734.333 537.461 742.238 539.511 749.178 549.351C750.398 551.081 751.528 552.871 752.568 554.711C742.588 564.571 727.938 571.046 714.788 575.846C710.518 570.846 700.238 568.476 693.878 568.046C680.783 567.156 674.063 569.411 662.768 575.111C640.163 561.656 617.333 563.886 598.753 583.001C592.798 580.356 587.738 578.501 581.598 576.301C549.988 567.681 537.943 568.516 507.108 579.801C479.054 559.036 454.766 555.526 422.19 568.546C420.207 567.426 418.167 566.481 416.117 565.486C417.057 556.581 422.296 493.47 423.767 491.466L425.75 491.226C433.664 492.274 456.722 495.167 463.692 493.048C472.692 492.696 488.995 494.424 499.342 494.518C531.573 495.103 563.803 493.207 595.743 488.848C599.803 488.191 603.218 487.419 607.228 486.479C595.893 481.655 578.458 479.862 569.018 475.936C594.638 473.103 627.023 469.184 650.603 458.29C669.338 448.611 666.788 447.313 666.543 428.234Z" fill="#2B3240"/><path d="M694.739 518.867C710.054 520.952 713.764 523.707 723.214 535.577C734.329 537.467 742.234 539.517 749.174 549.357C750.394 551.087 751.524 552.877 752.564 554.717C742.584 564.577 727.934 571.052 714.784 575.852C710.514 570.852 700.234 568.482 693.874 568.052C680.779 567.162 674.059 569.417 662.764 575.117C640.159 561.662 617.329 563.892 598.749 583.007C592.794 580.362 587.734 578.507 581.594 576.307C584.979 575.357 594.254 574.462 598.104 574.012C602.109 573.517 605.304 573.057 609.254 572.272C629.114 553.332 645.664 550.787 672.029 556.882C681.124 552.872 694.259 546.397 695.569 535.227C696.144 530.307 695.214 523.892 694.739 518.867Z" fill="#583020"/><path d="M335.433 451.266C336.982 453.534 338.414 456.186 339.993 458.212C347.174 467.43 357.93 471.467 368.502 475.499C370.763 477.023 371.932 477.951 374.503 478.94C389.265 484.52 403.604 487.991 419.191 490.35C421.162 490.648 423.926 490.825 425.749 491.232L423.767 491.471C422.296 493.475 417.057 556.587 416.117 565.492C418.167 566.487 420.206 567.432 422.189 568.552C454.766 555.532 479.053 559.042 507.107 579.807C537.942 568.522 549.987 567.687 581.597 576.307C587.737 578.507 592.797 580.362 598.752 583.007C617.332 563.892 640.162 561.662 662.767 575.117C674.062 569.417 680.782 567.162 693.877 568.052C700.237 568.482 710.517 570.852 714.787 575.852C651.222 597.782 571.117 602.422 504.342 602.497C449.993 602.562 309.391 593.177 271.242 554.812C272.381 553.047 273.62 551.352 274.951 549.727C282.549 540.327 289.445 538.417 300.895 537.207C310.329 526.647 314.853 522.702 329.103 520.132C329.834 512.457 330.613 504.787 331.44 497.123C331.724 492.426 332.575 486.034 333.085 481.233C333.321 471.629 335.156 461.239 335.433 451.266Z" fill="#71422A"/><path d="M335.429 451.266C336.978 453.534 338.41 456.186 339.989 458.212C347.17 467.43 357.926 471.467 368.498 475.499C370.759 477.023 371.928 477.951 374.499 478.94C389.261 484.52 403.6 487.991 419.187 490.35C421.158 490.648 423.922 490.825 425.745 491.232L423.763 491.471C422.292 493.475 417.053 556.587 416.113 565.492C408.413 562.742 403.222 563.342 395.526 564.842C386.52 555.322 379.986 550.617 367.215 547.192C358.296 544.487 344.616 546.137 335.454 547.127C325.54 538.332 327.805 532.052 329.099 520.132C329.83 512.457 330.609 504.787 331.436 497.123C331.72 492.426 332.571 486.034 333.081 481.233C333.317 471.629 335.152 461.239 335.429 451.266Z" fill="#4A5263"/><path d="M335.429 451.266C336.978 453.534 338.41 456.186 339.989 458.212C347.17 467.43 357.926 471.467 368.498 475.499C370.759 477.023 371.928 477.951 374.499 478.94C371.537 498.081 368.775 527.672 367.215 547.192C358.296 544.487 344.616 546.137 335.454 547.127C325.54 538.332 327.805 532.052 329.099 520.132C329.83 512.457 330.609 504.787 331.436 497.123C331.72 492.426 332.571 486.034 333.081 481.233C333.317 471.629 335.152 461.239 335.429 451.266Z" fill="#2B3240"/><path d="M658.098 701.191C663.268 700.736 673.278 698.351 678.483 697.241C706.748 691.221 730.728 683.391 756.298 670.016C754.653 678.936 753.343 688.226 751.838 697.226C726.558 710.726 686.563 720.441 658.548 725.206C551.193 743.356 365.683 742.921 270.784 688.361C269.932 685.776 268.533 673.561 268.281 670.516C309.261 691.066 350.209 699.846 395.552 705.996C482.811 717.596 571.318 715.976 658.098 701.191Z" fill="#D5C4AA"/><path d="M674.372 606.814C710.342 598.564 755.352 587.664 781.632 559.664C785.742 555.284 786.147 549.534 789.537 545.094C790.577 568.944 789.397 626.779 780.347 647.514C779.017 650.559 776.872 653.294 774.642 655.734C770.307 660.479 762.172 667.499 756.302 670.019C730.732 683.394 706.752 691.224 678.487 697.244C673.282 698.354 663.272 700.739 658.102 701.194C666.107 693.924 671.712 683.024 673.262 672.464C675.747 655.559 679.277 622.639 674.372 606.814Z" fill="#EFEAE0"/><path d="M271.243 554.814C243.491 523.514 309.357 500.984 331.441 497.125C330.614 504.788 329.835 512.459 329.104 520.134C314.854 522.704 310.33 526.649 300.896 537.209C289.446 538.419 282.55 540.328 274.952 549.728C273.621 551.353 272.382 553.049 271.243 554.814Z" fill="#D5C4AA"/><path d="M692.555 496.797C710.45 501.95 726.96 506.92 742.925 516.955C757.1 525.87 767.575 540.1 752.565 554.715C751.525 552.875 750.395 551.085 749.175 549.355C742.235 539.515 734.33 537.465 723.215 535.575C713.765 523.705 710.055 520.95 694.74 518.865C693.845 514 693.095 502.37 692.555 496.797Z" fill="#D5C4AA"/><path d="M257.914 566.473C264.418 566.088 273.108 571.398 279.297 574.208C286.251 577.298 293.323 580.113 300.497 582.648C318.698 588.998 337.317 594.068 356.222 597.833C367.158 600.098 378.428 602.088 389.256 604.728C391.487 605.273 394.866 606.263 395.814 608.523C396.299 609.668 396.288 610.968 395.786 612.108C395.152 613.558 394.173 613.868 392.841 614.468C386.79 615.968 372.539 614.428 365.862 613.403C329.354 607.808 290.091 598.428 259.395 576.998C255.08 573.983 253.223 570.243 257.914 566.473Z" fill="#EFEAE0"/><g class="sfrays"><path d="M776.385 257.628C790.765 256.975 805.585 254.435 820.015 253.237C830.46 252.369 848.455 247.84 851.89 262.731C856.59 283.115 833.955 282.446 820.695 283.764L787.535 287.19L755.72 290.635C748.07 289.555 729.68 296.62 721.735 290.353C711.205 282.047 712.995 266.579 727.1 263.286C734.79 261.49 745.745 261.208 754.435 260.164C759.01 259.464 772.87 258.701 776.385 257.628Z" fill="#EFEAE0"/><path d="M216.39 285.367C214.985 284.741 212.064 284.733 210.243 284.407C200.97 282.612 182.776 284.448 175.908 277.648C165.716 267.166 173.753 250.173 188.575 251.958C191.099 252.008 193.623 252.395 196.131 252.576C215.762 253.998 236.102 257.6 255.673 258.62C258.145 259.37 271.324 260.368 274.634 260.648C284.963 263.901 300.123 258.896 306.632 270.468C311.006 278.244 308.25 287.307 300.371 291.434C291.269 295.616 277.602 290.238 267.879 290.608C252.336 289.119 231.452 285.982 216.39 285.367Z" fill="#EFEAE0"/><path d="M725.722 162.824L726.178 162.525C743.268 151.081 758.948 135.953 776.363 124.962C782.368 122.031 791.482 124.276 794.847 129.857C798.542 135.989 798.743 143.497 793.548 148.637C782.137 159.927 765.488 168.914 753.968 179.816C749.263 182.567 736.318 193.203 731.618 196.914C723.323 200.999 714.708 213.943 704.263 213.431C696.538 213.275 687.997 204.537 689.602 196.599C691.672 186.351 707.328 177.21 715.453 170.945C718.368 168.633 723.262 165.326 725.722 162.824Z" fill="#EFEAE0"/><path d="M275.108 183.835C265.758 175.101 252.504 167.201 242.565 158.793C237.027 154.106 228.851 150.03 226.845 142.438C225.81 138.416 226.5 134.145 228.748 130.654C231.043 127.034 234.755 124.547 238.975 123.801C241.766 123.316 244.638 123.686 247.214 124.864C251.894 126.966 257.614 132.056 261.829 135.154C271.574 142.316 281.87 151.407 291.807 158.035L292.271 158.341C296.244 162.166 311.761 173.754 316.804 177.322C322.598 183.624 335.24 187.883 334.139 198.298C332.767 211.279 321.436 217.814 310.066 210.262C303.265 205.744 297.611 200.247 291.287 196.179C287.63 193.294 278.726 185.992 275.108 183.835Z" fill="#EFEAE0"/><path d="M740.845 386.707C730.825 379.083 712.41 374.9 706.49 363.102C703.06 356.26 708.745 346.426 715.575 343.83C722.95 341.027 729.12 345.923 735.59 348.733L756.715 360.748C758.375 361.688 766.09 366.092 767.6 366.633C776.4 371.749 785.265 376.767 794.18 381.686C797.61 383.593 806.005 388.422 809.405 389.738C818.8 396.38 825.755 403.189 817.485 414.692C806.285 430.271 779.23 406.659 767.065 401.287C765.41 399.919 743.63 388.155 740.845 386.707Z" fill="#EFEAE0"/><path d="M272.485 357.613L273.342 357.228C283.002 352.797 297.149 340.117 307.916 343.828C316.091 346.645 320.332 355.976 316.989 364.097C313.864 371.688 304.117 373.391 298.875 377.757C295.349 379.634 271.301 392.638 269.4 394.264C257.618 400.428 239.129 410.411 227.973 417.422C219.892 421.541 212.9 422.435 206.445 414.529C203.953 411.529 202.799 407.639 203.253 403.766C204.88 389.779 217.809 390.923 225.087 383.849C227.829 382.805 237.353 377.388 240.57 375.595L272.485 357.613Z" fill="#EFEAE0"/></g></svg>`;
const sfidaBox = () => `<button class="sfbox sfart" data-sfida="1" aria-label="Sfida un amico: Turno di notte"><span class="sfill">${SF_ART}</span><span>Sfida</span></button>`;

let G = null;   // la partita in corso

function openSfida(from){
  const st = chState();
  if (from && st.played[from.s]) return showResult(from.s, st.played[from.s], from);   // già giocata: solo il confronto
  const seed = from ? from.s : 1 + Math.floor(Math.random() * 999999);
  const intro = from ? `<p class="sfwho"><b>${esc(from.n)}</b> ti sfida: ha fatto <b>${scoreOf(from.e).sc} punti</b>. Mentre giochi vedi il suo fantasma.</p>` : "";
  const m = modal(`<div class="sfintro"><div class="sfbadge">${SF_IC.replace('width="30" height="30"', 'width="48" height="48"')}</div><h2>Turno di notte</h2>${intro}
    <ol class="sfrules"><li>Hai <b>${SF.TIME} secondi</b>. Le piante malate arrivano una dopo l’altra.</li>
    <li>Leggi il sintomo e <b>scegli la causa</b>. Se non sei sicuro, chiedi un altro sintomo.</li>
    <li>Prima rispondi, più punti: <b>3, 2 o 1</b>. Salvane 3 di fila e valgono <b>doppio</b>, 6 di fila <b>triplo</b>.</li>
    <li>Risposta sbagliata: <b>−${SF.WRONG_S} secondi</b> e la serie riparte da zero.</li></ol></div>
    <button class="btn" id="sfGo">${from ? "Accetta la sfida" : "Inizia il turno"}</button>`);
  m.querySelector("#sfGo").onclick = () => { m.remove(); startGame(seed, from); };
}

// --- Partita -------------------------------------------------------------------------------------
function startGame(seed, from){
  G = { seed, from, q: makeQueue(seed), i: 0, shown: 1, ev: [], penalty: 0, t0: 0, busy: false, over: false };
  app.innerHTML = `<section class="lesson sfgame"><div class="sfcount" aria-live="assertive">3</div></section>`;
  const el = app.querySelector(".sfcount"), quick = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let n = 3; const tick = () => { if (!G || G.seed !== seed) return; if (--n > 0) { el.textContent = n; el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop"); setTimeout(tick, 650); } else { G.t0 = performance.now(); drawPatient(); loop(); } };
  el.classList.add("pop"); setTimeout(tick, quick ? 300 : 650);
}
const elapsed = () => (performance.now() - G.t0) / 1000 + G.penalty;   // secondi "consumati", penalità comprese
const tenths = () => Math.round(elapsed() * 10);

function loop(){
  if (!G || G.over) return;
  const left = Math.max(0, SF.TIME - elapsed());
  const bar = app.querySelector(".sftime i"), txt = app.querySelector(".sftime b");
  if (bar) { bar.style.width = (left / SF.TIME * 100) + "%"; bar.parentElement.classList.toggle("low", left < 15); }
  if (txt) txt.textContent = Math.ceil(left);
  // Fantasma: i punti che l'amico aveva a questo stesso secondo
  if (G.from) { const gh = scoreOf(G.from.e, tenths()), me = scoreOf(G.ev).sc, el = app.querySelector(".sfghost");
    if (el) el.innerHTML = `${esc(G.from.n)}: <b>${gh.sc}</b> <span class="${me > gh.sc ? "up" : me < gh.sc ? "down" : ""}">${me > gh.sc ? "sei davanti" : me < gh.sc ? "sei dietro" : "pari"}</span>`; }
  if (left <= 0) return endGame();
  requestAnimationFrame(loop);
}

function drawPatient(){
  const p = G.q[G.i], s = scoreOf(G.ev), m = mult(s.combo + 1);
  const val = (4 - G.shown) * m;
  app.innerHTML = `<section class="lesson sfgame"><div class="sfhud"><button id="quit" aria-label="Esci dal turno">${ICON.x}</button>
      <div class="sftime" aria-hidden="true"><i></i><b></b></div><div class="sfsc"><b>${s.sc}</b><small>punti</small></div></div>
    <div class="sfmeta"><span class="sfcombo${s.combo >= 3 ? " hot" : ""}">${s.combo ? `Serie ${s.combo}${m > 1 ? ` · ×${m}` : ""}` : "Nessuna serie"}</span>${G.from ? `<span class="sfghost"></span>` : ""}</div>
    <div class="sfpat"><div class="sfpic">${plantSVG(p.plant, 64)}</div><div><small>Paziente ${G.i + 1}</small><b>${PLANTS[p.plant].name}</b></div><div class="sfval" aria-label="Vale ${val} punti">+${val}</div></div>
    <ol class="sfclues">${p.clues.slice(0, G.shown).map((t, k) => `<li class="sfclue${k === G.shown - 1 && k ? " new" : ""}"><span class="sfn">${k + 1}</span>${esc(t)}</li>`).join("")}</ol>
    ${G.shown < 3 ? `<button class="sfmore" id="sfMore">${ICON_LENS}<span>Altro sintomo<small>Vale 1 punto in meno</small></span></button>` : ""}
    <div class="sfopts">${p.opts.map(c => `<button class="opt" data-c="${c}">${CAUSES[c]}</button>`).join("")}</div>
    <div class="sffx" aria-live="polite"></div></section>`;
  // Uscire mette in pausa il turno solo finché decidi: se resti, il tempo riparte da dove era
  document.getElementById("quit").onclick = () => { const pausedAt = performance.now(); G.over = true;
    ask("Abbandoni il turno?", "Le piante restano in sala d’attesa e il punteggio non conta.", "Esci", () => { G = null; render(); }, "Continuo");
    // "Esci" azzera G prima che l'osservatore se ne accorga, quindi riprende solo se hai scelto di restare
    const m = document.querySelector(".modal"), resume = () => { if (!G || !G.over) return; G.t0 += performance.now() - pausedAt; G.over = false; loop(); };
    const obs = new MutationObserver(() => { if (!m.isConnected) { obs.disconnect(); setTimeout(resume, 0); } }); obs.observe(document.body, { childList: true }); };
  document.getElementById("sfMore")?.addEventListener("click", () => { if (G.busy) return; G.shown++; drawPatient(); });
  app.querySelectorAll(".sfopts .opt").forEach(b => b.onclick = () => answer(b));
}
const ICON_LENS = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M16 16l5 5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg>`;

function answer(b){
  if (G.busy || G.over) return; G.busy = true;
  const p = G.q[G.i], ok = b.dataset.c === p.cause;
  if (!ok) G.penalty += SF.WRONG_S;
  G.ev.push([tenths(), ok ? G.shown : -G.shown]);
  const s = scoreOf(G.ev), fx = app.querySelector(".sffx");
  b.classList.add(ok ? "ok" : "ko");
  if (!ok) app.querySelector(`.sfopts .opt[data-c="${p.cause}"]`)?.classList.add("ok");
  app.querySelectorAll(".sfopts .opt, #sfMore").forEach(x => x.disabled = true);
  fx.className = "sffx show " + (ok ? "ok" : "ko");
  fx.textContent = ok ? `+${(4 - G.shown) * mult(s.combo)}${mult(s.combo) > 1 ? ` ×${mult(s.combo)}` : ""}` : `−${SF.WRONG_S} s`;
  navigator.vibrate?.(ok ? 10 : [20, 40, 20]);
  setTimeout(() => { if (!G || G.over) return; G.busy = false; G.i++; G.shown = 1; if (G.i >= G.q.length) return endGame(); drawPatient(); }, ok ? 450 : 900);
}

function endGame(){
  if (!G) return; G.over = true;
  const { seed, ev, from } = G; chState().played[seed] = ev; save();
  G = null; showResult(seed, ev, from);
}

// --- Fine turno ----------------------------------------------------------------------------------
function showResult(seed, ev, from){
  const me = scoreOf(ev), q = makeQueue(seed), lost = ev.filter(([, r]) => r < 0).length;
  let vs = "";
  if (from) { const him = scoreOf(from.e).sc;
    vs = `<div class="sfvs"><div><small>Tu</small><b>${me.sc}</b></div><span>${me.sc > him ? "Hai vinto" : me.sc < him ? "Ha vinto " + esc(from.n) : "Pareggio"}</span><div><small>${esc(from.n)}</small><b>${him}</b></div></div>`; }
  // Riepilogo: le piante viste; per quelle perse solo il nome della causa giusta (niente spiegazioni)
  const rows = ev.map(([, r], k) => { const p = q[k]; return `<li class="${r > 0 ? "ok" : "ko"}">${plantSVG(p.plant, 30)}<span>${PLANTS[p.plant].name}${r < 0 ? `<small>Era: ${CAUSES[p.cause].toLowerCase()}</small>` : ""}</span><b>${r > 0 ? "✅" : "💀"}</b></li>`; }).join("");
  app.innerHTML = `<section class="lesson sfres"><div class="lhead"><button id="quit" aria-label="Chiudi">${ICON.x}</button></div>
    <h2>Fine turno</h2><p class="sfscore"><b>${me.sc}</b> punti</p>
    <p class="sfline">${me.saved} ${me.saved === 1 ? "salvata" : "salvate"} · ${lost} ${lost === 1 ? "persa" : "perse"} · serie migliore ${me.best}</p>
    ${vs}<ul class="sflist">${rows || `<li><span>Nessun paziente visitato, e il primario non è contento.</span></li>`}</ul>
    <div class="lfoot sfacts"><button class="btn" id="sfShare">${from ? "Rimanda il risultato a " + esc(from.n) : "Sfida un amico"}</button><button class="btn ghost" id="sfNew">Nuovo turno</button></div></section>`;
  scrollTo(0, 0);
  document.getElementById("quit").onclick = () => render();
  document.getElementById("sfNew").onclick = () => openSfida();
  document.getElementById("sfShare").onclick = () => withName(() => share(seed, ev));
}

function withName(then){
  if (chState().name) return then();
  const m = modal(`<h2>Come ti chiami?</h2><p style="color:var(--ink-2);margin:6px 0 14px">Così il tuo amico sa chi lo sta sfidando.</p><input class="sfname" id="sfName" maxlength="20" autocomplete="nickname" placeholder="Il tuo nome"><button class="btn" id="sfOk">Continua</button>`);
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
