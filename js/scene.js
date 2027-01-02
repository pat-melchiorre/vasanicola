/* ===================== LA SCENA DELLA DOMANDA =====================
   La pianta di cui si parla, appoggiata a terra con due o tre piantine del percorso, e disegnata com'è descritta.
   LOOKS: per ogni domanda che racconta come sta la pianta, "stato segni…" (la chiave è il testo della domanda:
   se lo riscrivi, aggiorna anche qui). Chi non è in elenco è in salute.
   stato: quelli di plantSVG. segni: quello che il disegno di uno stato non dice (MARKS e, per il portamento, il CSS). */

const LOOKS = {
  // alocasia
  "Alocasia con gocce sulle punte, foglie basse gialle e terra sempre bagnata. Diagnosi?": "fradicia gialle",
  // anthurium
  "L’anthurium ha le punte delle foglie secche e marroni. Cosa guardi?": "sana punte",
  // basilico
  "A mezzogiorno il basilico è afflosciato e la terra è secca come polvere. Cosa fai?": "appassita",
  "Il basilico ha buchi irregolari sulle foglie e c’è una lumachina sul vaso. Cosa fai?": "sana buchi",
  "In cima al basilico spuntano i fiori bianchi. Che fai?": "sana fiorellini",
  "Un basilico con la terra sempre bagnata può marcire alla base anche in piena estate.": "zuppa",
  "“L’ho curato tantissimo.” E ti porgono un basilico con foglie basse gialle, terra sempre bagnata e sottovaso pieno. Cosa fai?": "fradicia gialle",
  // begonia
  "Begonia con macchie bianche polverose sulle foglie. Cosa è, e perché?": "sana polvere",
  "La begonia maculata è troppo alta e spoglia in basso. Cosa fai?": "sana lunga",
  // bouganville
  "Bouganville tenuta in casa d’inverno vicino al vetro: a marzo fa getti lunghi e pallidi. Perché?": "sana lunga pallida",
  "Il gelo ha bruciato le punte della bouganville. Cosa fai?": "sana punte",
  // calathea
  "Calathea con le foglie arrotolate al mattino e la terra asciutta da giorni. Prima mossa?": "assetata",
  "Con l’acqua di casa molto calcarea, la calathea può farsi le punte marroni.": "sana punte",
  "Le foglie della calathea si arrotolano su se stesse quando ha sete o l’aria è troppo secca.": "assetata",
  "Punte delle foglie marroni e secche sulla calathea vogliono dire...": "sana punte",
  "Ti hanno lasciato una calathea sul pianerottolo. Sotto le foglie ci sono ragnatele sottilissime e puntini che si muovono. Chi è?": "sana tela puntini",
  "Ti portano una calathea con i bordi marroni. La terra è umida al punto giusto, ma a casa sta vicino al termosifone. Cosa cambi per prima cosa?": "sana punte",
  // ciclamino
  "Il ciclamino è sdraiato e la terra è umida. Cosa succede?": "appassita",
  // dionea
  "Dionea a febbraio, dopo il riposo invernale: tante foglie nere. Cosa fai?": "sana nere",
  "Dionea del supermercato in un vasetto di torba compatta e bagnatissima, tenuta al buio. Prima mossa?": "zuppa",
  "Dopo aver catturato una grossa mosca, la trappola della dionea si riapre nera. Cosa è successo?": "sana nere",
  "Ogni trappola della dionea si chiude solo un numero limitato di volte, poi annerisce.": "sana nere",
  // drosera
  "Drosera senza goccioline da giorni, in pieno sole e con la torba secca. Cosa fai?": "assetata",
  // echeveria
  "Echeveria: foglie basse molli e traslucide, terra bagnata. Cosa fai?": "fradicia gialle",
  "Le foglie basse dell’echeveria seccano una dopo l’altra, le altre stanno bene. È grave?": "sana basse",
  "L’echeveria in casa si allunga, la rosetta si apre e il fusto si piega verso la finestra. Cosa le manca?": "sana lunga pallida",
  "In pieno sole le foglie dell’echeveria si colorano di rosa ai bordi. È un problema?": "sana rosse",
  // felce
  "La felce ha le punte delle fronde secche, ma la terra è sempre umida. Cosa controlli?": "sana punte",
  "La felce perde qualche fronda vecchia e gialla in basso. È grave?": "sana gialle",
  "Puntini marroni in file ordinate sotto le fronde della felce...": "sana macchie",
  "Squame marroni sotto le fronde della felce, sparse e NON in file: si staccano con l’unghia. Cosa sono?": "sana macchie",
  // ficodindia
  "Fico d’India con le pale raggrinzite a fine inverno: va annaffiato subito e tanto, anche se fa ancora freddo.": "assetata",
  "Fico d’India con una pala molle e giallastra alla base, dopo un autunno piovoso all’aperto. Cosa fai?": "sana base gialle",
  "Le pale raggrinzite del fico d’India possono voler dire che ha sete.": "assetata",
  "Macchie marroni e secche su una pala del fico d’India sono sempre un fungo mortale.": "sana macchie",
  "Sulle pale del fico d’India compaiono batuffoli bianchi che, schiacciati, macchiano di rosso. Cosa sono?": "sana bianche",
  // ficus
  "Il ficus ha foglie che si abbassano e perdono lucentezza, con la terra secca da tempo. Cosa fai?": "appassita",
  "La terra del ficus è asciutta in superficie ma bagnata in fondo da giorni. Cosa fai?": "zuppa",
  "Le foglie del ficus sono piene di polvere. Perché è un problema?": "sana polvere",
  // fittonia
  "La fittonia cresce lunga e spoglia. Come la fai tornare compatta?": "sana lunga",
  "La fittonia è crollata, foglie sdraiate. Cosa fai?": "appassita",
  "La fittonia ha le foglie croccanti ai bordi. Cosa le manca?": "sana punte",
  // gardenia
  "Foglie gialle con le venature verdi possono indicare che alla gardenia manca ferro.": "sana gialle",
  // geranio
  "Geranio con i bordi delle foglie gialli e secchi dopo tanto concime. La causa?": "sana punte gialle",
  "Geranio con i fusti neri e molli alla base. Cosa è successo?": "sana base",
  "Geranio con le foglie basse gialle e la terra sempre bagnata. Cosa sbagli?": "fradicia gialle",
  "Geranio in pieno sole, a luglio: foglie piccole bordate di rosso e terra sempre secca. Cosa fai?": "assetata rosse",
  "Geranio con i bordi delle foglie rossi a fine autunno. Cosa sta succedendo?": "sana rosse",
  "In autunno le foglie del geranio diventano rossastre ai bordi. Cosa vuol dire, di solito?": "sana rosse",
  "Sotto le foglie del geranio compaiono pustole arancioni polverose. Cosa sono?": "sana arancio",
  // giada
  "Il fusto della giada è molle e scuro alla base. Perché?": "sana base",
  "Le foglie della giada sono raggrinzite e la terra è secca da un mese. Cosa fai?": "assetata",
  "I bordi delle foglie della giada sono diventati rossi. È grave?": "sana rosse",
  // haworthia
  "Le foglie dell’haworthia diventano molli e trasparenti alla base. Cosa vuol dire?": "fradicia",
  "L’haworthia è diventata rossastra con le punte secche, dopo un’estate sul balcone a sud. Cosa è successo?": "assetata punte",
  // kumquat
  "Il kumquat ha foglie gialle con le venature verdi. Cosa gli dai?": "sana gialle",
  // lavanda
  "Dopo un inverno piovoso la lavanda ha la base nera e molle. Cosa fai?": "sana base",
  "Lavanda da tre anni nello stesso vaso piccolo: radici dai fori e foglie gialle. Cosa fai in primavera?": "sana gialle",
  "Lavanda in balconiera con le petunie, annaffiata ogni giorno: si secca al centro. Perché?": "assetata basse",
  "Lavanda in vaso su un balcone a est: fiorisce poco e si allunga. Cosa le manca?": "sana lunga",
  "Lavanda rinvasata in terriccio universale ricco: dopo un mese ingiallisce. Perché?": "sana gialle",
  // limone
  "Dopo una concimazione forte il limone ha foglie basse con il bordo bruciato. Cosa fai?": "sana punte",
  "In casa d’inverno il limone si riempie di insetti bianchi o di ragnatele sottili. Perché?": "sana bianche tela",
  "Le foglie del limone ingialliscono, ma le venature restano verdi. Cosa vuol dire?": "sana gialle",
  "Limone con foglie accartocciate e appiccicose, e formiche che salgono sul tronco. Chi c’è?": "assetata puntini",
  "Limone con foglie gialle e una gomma ambrata che cola dalla base del tronco. Cosa sospetti?": "sana base gialle",
  "Limone in vaso ad agosto: foglie che si accartocciano nelle ore calde, terra asciutta anche in profondità. Cosa fai?": "appassita",
  "Limone in vaso che perde foglie verdi all’improvviso: terra bagnata da giorni e sottovaso pieno. Cosa fai?": "fradicia",
  "Limone in vaso con la terra sempre umida e le foglie che ingialliscono dal centro della chioma. Prima mossa?": "zuppa gialle",
  "Sul terrazzo, in un angolo poco luminoso, il limone ha foglie pallide e piccole. Cosa fai?": "sana pallida",
  "Il limone fa rami lunghissimi e sbilanciati. Cosa fai?": "sana lunga",
  // lithops
  "In primavera le foglie vecchie del lithops si raggrinziscono mentre dentro crescono le nuove. Cosa fai?": "assetata",
  // mammillaria
  "La cima della mammillaria si allunga, stretta e pallida. Cosa le manca?": "sana lunga pallida",
  // maranta
  "La maranta ha i fusti lunghi e cadenti. Cosa fai?": "sana lunga",
  "La maranta ha punte secche e foglie arricciate. Cosa le manca più spesso?": "assetata punte",
  "Molte marante hanno macchie scure lungo la venatura centrale delle foglie.": "sana macchie",
  "Vicino a una finestra a sud la maranta ha foglie sbiadite, quasi trasparenti. Cosa fai?": "sana pallida",
  // menta
  "Dopo due settimane di vacanza la menta è afflosciata e la terra secchissima. Cosa fai?": "appassita",
  "La menta ha le foglie basse gialle e il sottovaso sempre pieno. Cosa fai?": "fradicia gialle",
  "Menta in pieno sole a luglio, in un vaso piccolo: si affloscia ogni pomeriggio anche se la annaffi al mattino. La soluzione migliore?": "appassita",
  "Se la menta si affloscia in un pomeriggio d’estate, a volte è solo il caldo e non la sete.": "appassita",
  // monstera
  "Dopo un pomeriggio di sole diretto d’estate, la monstera ha macchie chiare e secche sulle foglie. Cosa sono?": "sana macchie",
  "Monstera con foglie gialle che partono dal basso, terra fradicia e odore di stantio dal vaso. Cosa sospetti?": "fradicia gialle",
  "Monstera vicino a una finestra a nord: foglie grandi ma senza buchi, piccioli lunghissimi. Cosa le manca?": "sana lunga",
  "Una monstera con foglie nuove gialle e molli e terra sempre bagnata va concimata per farla reagire.": "fradicia gialle",
  // nepenthes
  "Nepenthes accanto al termosifone, con foglie gialle e anfore secche. Cosa fai?": "sana punte gialle",
  "Nepenthes: le anfore vecchie seccano una dopo l’altra. Cosa fai?": "sana punte",
  // olivo
  "L’olivo ha le foglie coperte da una patina nera appiccicosa. Cosa c’è dietro, di solito?": "sana nere",
  "Olivo con macchie tonde scure, con un alone giallo, dopo una primavera piovosa. Cosa può essere?": "sana macchie",
  "Olivo in vaso tenuto in casa al caldo d’inverno: a febbraio si riempie di getti molli. Cosa fai?": "sana lunga",
  // orchidea
  "D’estate, sul davanzale a sud, l’orchidea ha foglie giallo chiaro con macchie secche. Cosa fai?": "sana gialle macchie",
  "Le radici dell’orchidea sono marroni e molli. Cosa vuol dire?": "fradicia",
  "Phalaenopsis con foglie molli e raggrinzite, ma radici marroni e molli. Causa?": "fradicia",
  "Phalaenopsis con foglie molli e raggrinzite, radici argentate e secche. Cosa fai?": "assetata",
  "Phalaenopsis con una sola foglia gialla in basso, tutte le altre sode. Cosa fai?": "sana gialle",
  // ortensia
  "L’ortensia ha i bordi delle foglie bruciati e la terra secca. Cosa è successo?": "assetata punte",
  "L’ortensia in vaso è afflosciata già al mattino, con la terra asciutta. Cosa fai?": "appassita",
  "L’ortensia si affloscia alle tre del pomeriggio ma la sera è dritta, con la terra umida: ha bisogno di più acqua.": "appassita",
  "Ortensia al sole del pomeriggio: ogni giorno alle tre ha le foglie afflosciate. Cosa fai?": "appassita",
  "Ortensia con foglie gialle e venature verdi, in terra calcarea. Cosa fai?": "sana gialle",
  "Se l’ortensia è afflosciata nel pomeriggio d’estate, è morta.": "appassita",
  // petunia
  "La petunia ha fusti lunghi e spogli, con pochi fiori in punta. Cosa fai?": "sana lunga",
  "Petunia con foglie giallastre e venature verdi a metà estate, annaffiata con acqua dura. Cosa le manca?": "sana gialle",
  "Petunia con foglie gialle in basso e terra sempre bagnata, in una balconiera senza fori. Cosa fai?": "fradicia gialle",
  "Una petunia con le foglie pallide può avere bisogno di un concime con ferro.": "sana pallida",
  "Petunie con i fiori bucati e piccoli escrementi scuri sulle foglie. Chi è?": "sana buchi",
  // platicerio
  "Macchie marroni e vellutate sotto la punta delle corna del platicerio. Cosa sono?": "sana macchie",
  // pothos
  "Batuffoli bianchi e cotonosi all’attaccatura delle foglie del pothos. Cosa sono?": "sana bianche",
  "Pothos con foglie gialle sparse ovunque, terra fradicia da una settimana e acqua ferma nel coprivaso. La causa?": "fradicia gialle",
  "Pothos con macchie marroni e molli sulle foglie e terra fradicia. Diagnosi?": "fradicia macchie",
  "Il pothos ha rami lunghissimi e quasi senza foglie. Cosa puoi fare?": "sana lunga",
  // rosario
  "Le palline del rosario sono molli, scure e si spappolano. Cosa è successo?": "marcita",
  "Le palline sgonfie e raggrinzite vogliono dire che ha troppa acqua.": "assetata",
  // rosmarino
  "Dopo un inverno umido il rosmarino ha aghi che seccano a chiazze e la terra non asciuga mai. Cosa fai?": "zuppa punte",
  "Il rosmarino ha gli aghi secchi e la terra è asciutta da settimane. Cosa fai?": "assetata punte",
  "Il rosmarino ha la base del fusto molle e scura. La causa più probabile?": "sana base",
  "Rosmarino che ingiallisce dal basso, in un vaso senza foro e con la terra che puzza: basta annaffiarlo meno da oggi.": "fradicia gialle",
  "Rosmarino in vaso: aghi gialli dal basso e terra sempre bagnata. Cosa succede?": "fradicia gialle",
  "Rosmarino spostato all’ombra perché prendeva troppo sole: dopo un mese è pallido e molle. Cosa fai?": "appassita pallida",
  "Rosmarino con una polvere bianca sulle foglie, stretto tra altri vasi senza aria. Cosa fai?": "sana polvere",
  // salvia
  "Ad agosto la salvia ha foglie piene di puntini chiari e una tela sottile sotto. Chi è?": "sana chiari tela",
  "In piena estate la salvia ha foglie molli e cadenti, con la terra secca da giorni. Cosa fai?": "appassita",
  "La salvia è diventata legnosa e spoglia alla base. Come la rinnovi?": "sana base",
  "L’oidio, la polvere bianca sulle foglie, è favorito da aria ferma e umidità.": "sana polvere",
  "Salvia in un vaso piccolo ad agosto: foglie molli ogni pomeriggio, ma la sera si riprende e la terra è umida. Cosa fai?": "appassita",
  "Salvia in vaso con le foglie che anneriscono dal basso dopo settimane di pioggia. Cosa fai?": "fradicia nere",
  "Se la salvia annerisce e marcisce alla base, può essere colpa di troppa acqua.": "sana base",
  // sansevieria
  "Sansevieria con foglie che si piegano e si afflosciano a metà. Le due cause più probabili?": "appassita",
  "Sansevieria con foglie raggrinzite e sottili, terra secca da due mesi. Cosa fai?": "assetata",
  // sarracenia
  "A fine estate le trombe della sarracenia diventano nere dall’alto. È grave?": "sana nere",
  "D’inverno la sarracenia ingiallisce e perde foglie. Cosa fai?": "sana gialle",
  // spatifillo
  "Dopo una settimana sul davanzale a sud, lo spatifillo ha macchie marroni bruciate. Cosa fai?": "sana macchie",
  "Lo spatifillo ha tutte le foglie afflosciate. Cosa fai?": "appassita",
  "Piccole mosche bianche si alzano in volo quando tocchi la pianta. Chi sono?": "sana bianche",
  "Punte gialle sulle foglie dello spatifillo possono indicare acqua irregolare.": "sana punte",
  "Se lo spatifillo perde ogni tanto una foglia gialla in basso, di solito è ricambio normale.": "sana gialle",
  "Spatifillo afflosciato con la terra bagnata, in un vaso senza fori. Lo annaffi?": "fradicia",
  "Spatifillo con punte marroni e croccanti, ma non si affloscia mai. La causa più probabile?": "sana punte",
  "Spatifillo davanti a una finestra a sud: foglie giallastre e sbiadite. La causa?": "sana gialle pallida",
  "Moscerini neri che volano intorno al vaso dello spatifillo. Cosa li attira?": "sana puntini",
  // tillandsia
  "Le foglie della tillandsia si arrotolano e diventano più rigide. Cosa vuol dire?": "assetata",
  "Tillandsia con la base nera e molle che si sfalda. La causa?": "sana base",
  "Tillandsia con le punte delle foglie secche e marroni, il resto bene. Cosa le serve?": "sana punte",
  // vanda
  "Vanda con radici argentate e foglie raggrinzite, d’estate. Cosa fai?": "assetata",
  // zamioculcas
  "La zamioculcas ha qualche foglia gialla e la terra è bagnata da settimane. La causa più probabile?": "zuppa gialle",
  "Se la zamioculcas ha gli steli molli alla base, va annaffiata di più per farla riprendere.": "sana base",
  "Zamioculcas appena comprata: terra bagnata e coprivaso pieno d’acqua. Cosa fai?": "zuppa",
  "Zamioculcas con foglioline gialle una dopo l’altra, ma i rizomi sono sodi e la terra è asciutta da più di un mese. Cosa le manca?": "sana gialle",
  "Zamioculcas con gli steli raggrinziti e la terra secca da due mesi: va annaffiata a fondo.": "assetata"
};

// dove: low = foglie in basso, tip = estremità, base = attacco a terra, top = cima, any = sparsi. n quanti, r raggio
const MARKS = {
  basse:     { where:"low",  n:6,  r:2.8, fill:"#8a6230", o:.85 },
  punte:     { where:"tip",  n:9,  r:1.9, fill:"#7a4f28", o:.95 },
  rosse:     { where:"tip",  n:9,  r:1.9, fill:"#b4453c", o:.9 },
  macchie:   { where:"any",  n:9,  r:1.9, fill:"#6b4423", o:.85 },
  arancio:   { where:"low",  n:10, r:1.2, fill:"#e08a2c", o:1 },
  nere:      { where:"low",  n:8,  r:2.6, fill:"#2b2218", o:.88 },
  bianche:   { where:"any",  n:8,  r:1.8, fill:"#f7f4ea", o:1 },
  polvere:   { where:"any",  n:34, r:1.5, fill:"#f7f4ea", o:.85 },
  puntini:   { where:"any",  n:22, r:.7,  fill:"#3a2a1c", o:.95 },
  chiari:    { where:"any",  n:30, r:.9,  fill:"#f3eecb", o:1 },
  buchi:     { where:"any",  n:7,  r:1.9, fill:"#2c1f12", o:.9 },
  base:      { where:"base", n:5,  r:3,   fill:"#3b2c1a", o:.9 },
  fiorellini:{ where:"top",  n:7,  r:1.8, fill:"#fdfbf3", o:1 },
  tela:      { where:"any",  n:12, r:0,   fill:"#f4f1e8", o:.9 }
};
// Le foglie che cambiano colore (le più basse), non un segno appoggiato sopra: quanta parte, verso che colore, quanto
const TINTS = { gialle: { share:.35, to:[222,190,52], k:.78 } };
// Verde (o quasi): i segni vanno sulle foglie e sui fusti, non su fiori e frutti
const leafy = el => { const c = getComputedStyle(el).fill.match(/\d+/g); return !!c && +c[1] >= +c[0] * .92 && +c[1] > +c[2]; };
// Punti presi davvero dentro i pezzi della pianta: così nessun segno resta sospeso nel vuoto
function plantPoints(svg){
  const shapes = [...svg.querySelectorAll(".leaves path, .leaves ellipse, .leaves circle")].filter(el => el.isPointInFill);
  const pick = list => {
    const out = [], P = svg.createSVGPoint(), toSvg = svg.getScreenCTM().inverse();
    list.forEach(el => { const b = el.getBBox(), m = toSvg.multiply(el.getScreenCTM());
      for (let i = 1; i < 6; i++) for (let j = 1; j < 6; j++) { P.x = b.x + b.width * i / 6; P.y = b.y + b.height * j / 6;
        if (el.isPointInFill(P)) { const q = P.matrixTransform(m); out.push([q.x, q.y]); } } });
    return out;
  };
  const green = pick(shapes.filter(leafy));
  return green.length > 8 ? green : pick(shapes);
}
function tintPlant(svg, t){
  const shapes = [...svg.querySelectorAll(".leaves path, .leaves ellipse, .leaves circle")].filter(leafy);
  const low = el => el.getBoundingClientRect().bottom;
  shapes.sort((a, b) => low(b) - low(a)).slice(0, Math.ceil(shapes.length * t.share)).forEach(el => {
    const c = getComputedStyle(el).fill.match(/\d+/g);
    el.style.fill = `rgb(${t.to.map((v, i) => Math.round(+c[i] + (v - c[i]) * t.k))})`;
  });
}
function markPlant(svg, names){
  names.forEach(n => { if (TINTS[n]) tintPlant(svg, TINTS[n]); });
  const pts = plantPoints(svg); if (!pts.length) return;
  const ys = pts.map(p => p[1]), top = Math.min(...ys), bottom = Math.max(...ys), h = bottom - top;
  const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, far = p => (p[0] - cx) ** 2 + (p[1] - bottom) ** 2;
  const zone = { low: pts.filter(p => p[1] > bottom - h * .4), base: pts.filter(p => p[1] > bottom - h * .12), top: pts.filter(p => p[1] < top + h * .15),
    tip: [...pts].sort((a, b) => far(b) - far(a)).slice(0, Math.ceil(pts.length * .22)), any: pts };
  // scelta sempre uguale (niente caso): prende punti lontani fra loro lungo la lista
  const pickN = (list, n) => { const out = []; for (let i = 0; i < list.length && out.length < n; i++) out.push(list[(i * 37 + 11) % list.length]); return out; };
  const f = v => v.toFixed(1);
  const g = names.map(name => { const m = MARKS[name]; if (!m) return "";
    const at = pickN(zone[m.where], m.n);
    if (!m.r) return at.map(([x, y]) => pts.filter(q => { const d = Math.hypot(q[0] - x, q[1] - y); return d > 4 && d < 13; }).filter((_, i) => i % 3 === 0).slice(0, 4)
      .map(([u, v]) => `<path d="M${f(x)} ${f(y)}Q${f((x + u) / 2)} ${f((y + v) / 2 + 2)} ${f(u)} ${f(v)}" fill="none" stroke="${m.fill}" stroke-width=".35" opacity="${m.o}"/>`).join("")).join("");
    return at.map(([x, y], i) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${m.r}" ry="${f(m.r * .72)}" transform="rotate(${i * 47 % 180} ${f(x)} ${f(y)})" fill="${m.fill}" opacity="${m.o}"/>`).join("");
  }).join("");
  svg.insertAdjacentHTML("beforeend", `<g class="qmarks">${g}</g>`);
}
// Lo spazio in mezzo alla domanda: pianta, ombra a terra, le erbacce e un fiore della zona del percorso
function plantScene(plant, question, zone){
  const [state, ...segni] = (LOOKS[question] || "sana").split(" ");
  const pool = ZONE_WEEDS[zone] || ZONE_WEEDS.z1, flower = (FLOWERS[zone] || FLOWERS.z1)[0];
  return `<div class="qstage" aria-hidden="true"><div class="qscene ${segni.join(" ")}" data-marks="${segni.join(" ")}">
    <span class="qdeco l">${weedSVG(WEEDS[pool[0]], 2)}</span><span class="qdeco r">${flowerSVG(flower)}</span><span class="qdeco s">${weedSVG(WEEDS[pool[1]], 1)}</span>
    <span class="qshadow"></span>${plantSVG(plant, 140, state)}</div></div>`;
}
function dressScene(root){
  const s = root.querySelector(".qscene[data-marks]"), svg = s?.querySelector(":scope > svg");
  if (svg?.getScreenCTM() && s.dataset.marks) markPlant(svg, s.dataset.marks.split(" "));
}
