/* ===================== LE PIANTE AGGIUNTE AL PERCORSO =====================
   Due piante in più per ogni zona dalla 4 in poi, così tutte ne hanno sei. Ogni coppia sta in una casella sua, messa prima del
   Turno di notte: chi la zona l'ha già finita la trova aperta col fumetto "Nuova", senza rifare niente.
   Stessi campi di content.js; qui dentro c'è tutto il testo delle caselle nuove, le altre domande stanno in domande2.js.
   I disegni sono provvisori (js/provvisorie.js). Solo dati: si carica dopo content.js. */

Object.assign(PLANTS, {
  ciclamino:{ name:"Ciclamino", g:"m", indoor:false, sci:"Cyclamen persicum", aka:"il panporcino", cost:25,
    care:{ soak:2, thirsty:4, wilt:6, dead:12, rot:2, rule:"Ogni 3-4 giorni quando è in fiore, da sotto: acqua nel sottovaso, poi si svuota",
      dryTip:"Senz’acqua il ciclamino si sdraia tutto intorno al vaso. Preso in tempo, si rialza.", wetTip:"Con il tubero sempre bagnato il ciclamino marcisce dal centro." }, facts:[
    "Fiorisce dall’autunno alla primavera, quando gli altri fiori sono in ferie.",
    "Vuole il fresco: in una stanza riscaldata si affloscia e smette di fiorire.",
    "Si annaffia dal sottovaso: il tubero bagnato marcisce.",
    "D’estate perde le foglie e dorme sotto terra. È vivo, non buttarlo."] },
  viola:{ name:"Viola del pensiero", g:"f", indoor:false, sci:"Viola × wittrockiana", aka:"la pansé", cost:20,
    care:{ soak:2, thirsty:3, wilt:6, dead:10, rot:3, rule:"Ogni 3-4 giorni: terra fresca, mai zuppa",
      dryTip:"In un vaso piccolo la viola si affloscia in fretta: la terra deve restare fresca.", wetTip:"La viola ama il fresco, non la palude: con la terra zuppa marcisce alla base." }, facts:[
    "Si pianta in autunno e fiorisce fino a primavera inoltrata.",
    "Regge il gelo: di notte si affloscia, al mattino si rialza.",
    "Se togli i fiori secchi continua a farne altri.",
    "Con il caldo di giugno si allunga e finisce. Non è colpa tua, è il suo calendario."] },
  pinguicula:{ name:"Pinguicula", g:"f", indoor:true, sci:"Pinguicula moranensis", aka:"l’erba unta", cost:40, torba:true,
    care:{ soak:2, thirsty:4, wilt:8, dead:14, rot:3, rule:"Ogni 3-4 giorni con acqua piovana; d’inverno la terra resta quasi asciutta",
      dryTip:"Regge qualche giorno di secco, poi le foglie si arricciano e la colla sparisce.", wetTip:"La pinguicula messicana non è di palude: sempre a bagno, marcisce." }, facts:[
    "Le foglie sono coperte di colla: i moscerini si posano e non ripartono.",
    "Il nome viene dal latino pinguis, grasso, perché le foglie sembrano unte.",
    "D’inverno fa foglie piccole e carnose, come una pianta grassa, e beve pochissimo.",
    "Solo acqua piovana o demineralizzata, come le altre carnivore."] },
  utricularia:{ name:"Utricularia", g:"f", indoor:true, sci:"Utricularia sandersonii", aka:"l’erba vescica", cost:40,
    care:{ bog:true, soak:1, thirsty:2, wilt:4, dead:7, rot:99, rule:"Sempre bagnata: un dito d’acqua piovana nel sottovaso", ...BOG_FEEL,
      dryTip:"Senz’acqua l’utricularia secca in pochi giorni: è la più assetata del gruppo.", wetTip:"" }, facts:[
    "Le trappole stanno sotto terra: vescichette piccole come una capocchia di spillo.",
    "La vescichetta risucchia la preda in circa un millesimo di secondo.",
    "I fiori di questa specie sembrano coniglietti.",
    "Non ha vere radici: il tappeto di foglioline si allarga da solo."] },
  anthurium:{ name:"Anthurium", g:"m", indoor:true, sci:"Anthurium andraeanum", aka:"il fiore fenicottero", cost:45, gate:{ plant:"spatifillo", grade:1 },
    care:{ soak:3, thirsty:6, wilt:10, dead:18, rot:2, rule:"Ogni 5-7 giorni, quando i primi centimetri sono asciutti",
      dryTip:"L’anthurium regge una settimana, poi le foglie si piegano e le punte si seccano.", wetTip:"Ha radici grosse che vogliono aria: con la terra zuppa marciscono." }, facts:[
    "Il “fiore” rosso è una foglia, la spata. I fiori veri sono i puntini sulla spiga.",
    "Una spata può durare anche due mesi.",
    "È parente dello spatifillo, ma vuole più luce per fiorire.",
    "Se mangiato irrita la bocca: lontano da cani e gatti."] },
  stella:{ name:"Stella di Natale", g:"f", indoor:true, sci:"Euphorbia pulcherrima", aka:"la poinsettia", cost:40, gate:{ plant:"ficus", grade:1 },
    care:{ soak:3, thirsty:5, wilt:9, dead:16, rot:2, rule:"Ogni 4-6 giorni, quando la superficie è asciutta",
      dryTip:"Con la terra secca la stella di Natale lascia cadere le foglie, prima le verdi e poi le rosse.", wetTip:"L’acqua ferma nel coprivaso con il fiocco è il modo più comune di perderla." }, facts:[
    "Il rosso non è un fiore: sono foglie che cambiano colore, le brattee.",
    "Per tornare rossa vuole circa due mesi di notti lunghe, con 14 ore di buio vero.",
    "In Messico è un arbusto alto anche tre o quattro metri.",
    "Teme il freddo: può perdere le foglie già nel tragitto dal negozio a casa."] },
  giada:{ name:"Giada", g:"f", indoor:true, sci:"Crassula ovata", aka:"l’albero dei soldi", cost:40, gate:{ plant:"echeveria", grade:1 },
    care:{ soak:7, thirsty:14, wilt:28, dead:45, rot:2, rule:"Ogni due settimane circa, a terra asciutta. D’inverno molto meno",
      dryTip:"Ci vuole impegno per seccare una giada: prima svuota le foglie, una per una.", wetTip:"Terra sempre umida: il fusto della giada diventa molle alla base." }, facts:[
    "Le foglie sono borracce: quando si raggrinziscono, ha sete davvero.",
    "Da una foglia caduta può nascere una pianta nuova.",
    "Con tanta luce i bordi delle foglie diventano rossi.",
    "Con gli anni il fusto si ingrossa e sembra un alberello."] },
  rosario:{ name:"Rosario", g:"m", indoor:true, sci:"Curio rowleyanus", aka:"la collana di perle", cost:45, gate:{ plant:"pothos", grade:1 },
    care:{ soak:6, thirsty:12, wilt:22, dead:38, rot:2, rule:"Ogni due settimane circa, a terra asciutta. Poca, e mai sulle palline",
      dryTip:"Le palline si sgonfiano come uva passa: il rosario ha finito le scorte.", wetTip:"Radici corte e terra bagnata: il rosario marcisce dall’alto, dove i fili toccano la terra." }, facts:[
    "Ogni pallina è una foglia, con una finestrella trasparente da cui entra la luce.",
    "Ricade anche per un metro: vuole un vaso appeso o una mensola alta.",
    "Ha radici corte: meglio un vaso basso che uno profondo.",
    "Fa fiorellini bianchi che profumano di cannella."] },
  platicerio:{ name:"Platicerio", g:"m", indoor:true, sci:"Platycerium bifurcatum", aka:"la felce a corna d’alce", cost:60, gate:{ plant:"felce", grade:1 },
    care:{ soak:3, thirsty:7, wilt:12, dead:22, rot:2, rule:"Circa una volta a settimana, a fondo, poi si lascia asciugare",
      dryTip:"Quando le corna si piegano e diventano molli, il platicerio ha aspettato troppo.", wetTip:"Dietro lo scudo marrone l’acqua ristagna: se non asciuga mai, marcisce." }, facts:[
    "Ha due tipi di foglie: le corna, e gli scudi tondi alla base.",
    "Gli scudi con il tempo diventano marroni. Non sono morti: proteggono le radici.",
    "In natura vive aggrappato ai tronchi, senza rubare niente all’albero.",
    "La polverina sulle foglie è una peluria che lo protegge: non va tolta."] },
  olmo:{ name:"Bonsai di olmo", g:"m", indoor:false, sci:"Ulmus parvifolia", aka:"l’olmo cinese", cost:70, gate:{ plant:"olivo", grade:1 },
    care:{ soak:1, thirsty:2, wilt:4, dead:8, rot:3, rule:"D’estate anche ogni giorno: il vaso è piatto e si asciuga in fretta",
      dryTip:"In un vaso da bonsai ci sono quattro dita di terra: d’estate basta un giorno saltato.", wetTip:"Anche il bonsai annega: si annaffia quando la superficie comincia ad asciugare." }, facts:[
    "Bonsai non è una specie: è un albero vero, coltivato in un vaso piccolo.",
    "L’olmo cinese è tra i più facili per cominciare.",
    "Quando un rametto ha sei o otto foglie, si accorcia a due o tre.",
    "Si rinvasa ogni due o tre anni, accorciando un po’ le radici."] }
});

// Le caselle nuove: entrano prima del Turno di notte della loro zona. tema: il titolo della prima metà, al posto di "Le basi"
const casella = st => STEPS.splice(STEPS.findIndex(s => s.night && s.zone === st.zone), 0, st);
casella({ id:"f6", zone:"z4", title:"Fiori d’inverno", tema:"Il ciclamino", icon:"leaf", items:[
  { t:"id", plant:"ciclamino", q:"Quale è il ciclamino?", o:["geranio","ciclamino","viola","petunia"], a:"ciclamino", why:"Fiori con i petali all’indietro, come al vento, e foglie a cuore con disegni argentati." },
  { t:"mc", plant:"ciclamino", q:"È novembre e i gerani della vicina sono spogli. Chi fiorisce adesso?", o:["Il ciclamino","La petunia","L’ortensia, se la incoraggi"], a:0, why:"Il ciclamino fiorisce dall’autunno alla primavera. È il momento di farsi vedere sul balcone." },
  { t:"mc", plant:"ciclamino", q:"Da dove si annaffia il ciclamino?", o:["Da sotto, nel sottovaso","Dall’alto, al centro delle foglie","Con lo spruzzino, sui fiori"], a:0, why:"Al centro c’è il tubero, e bagnato marcisce. Lasci bere dal sottovaso una mezz’ora, poi butti l’acqua che resta." },
  { t:"tf", plant:"ciclamino", q:"Il ciclamino sta bene vicino al termosifone.", a:false, why:"Vuole il fresco. Al caldo ingiallisce, si sdraia e smette di fiorire." },
  { t:"mc", plant:"ciclamino", q:"A maggio il ciclamino perde tutte le foglie. Cosa fai?", o:["Lo lasci riposare, quasi senz’acqua","Lo butti, è morto","Lo annaffi il doppio"], a:0, why:"D’estate dorme nel tubero, sotto terra. In autunno, se tutto va bene, riparte." }
]});
casella({ id:"c6", zone:"z5", title:"Colla e risucchio", tema:"La pinguicula", icon:"leaf", items:[
  { t:"id", plant:"pinguicula", q:"Quale è la pinguicula?", o:["drosera","utricularia","pinguicula","dionea"], a:"pinguicula", why:"Una rosetta piatta di foglie verde chiaro, lucide come se fossero unte." },
  { t:"mc", plant:"pinguicula", q:"Come prende gli insetti la pinguicula?", o:["Con le foglie coperte di colla","Con una tagliola che scatta","Con un’anfora piena di liquido"], a:0, why:"Tutta la foglia è appiccicosa. I moscerini del terriccio ci si posano, e lì restano." },
  { t:"mc", plant:"pinguicula", q:"Che acqua vuole la pinguicula?", o:["Piovana o demineralizzata","Del rubinetto, che è più ricca","Frizzante, per la colla"], a:0, why:"Contratto uguale per tutto il personale: niente calcare e niente sali." },
  { t:"tf", plant:"pinguicula", q:"La pinguicula messicana d’inverno beve molto meno.", a:true, why:"Fa foglie piccole e carnose, da pianta grassa, e vuole la terra quasi asciutta fino a primavera." },
  { t:"tf", plant:"pinguicula", q:"La pinguicula va concimata bene, se no fa poca colla.", a:false, why:"Il concime nella terra le brucia le radici. A mangiare ci pensa lei." }
]});
casella({ id:"d6", zone:"z6", title:"Regali sopravvissuti", tema:"L’anthurium", icon:"leaf", items:lv(2, [
  { t:"id", plant:"anthurium", q:"Te lo lasciano in portineria. Quale è l’anthurium?", o:["spatifillo","stella","anthurium","alocasia"], a:"anthurium", why:"Foglie a cuore lucide e “fiori” rossi che sembrano di plastica, con la spiga gialla in mezzo." },
  { t:"mc", plant:"anthurium", q:"Cos’è la parte rossa dell’anthurium?", o:["Una foglia modificata, la spata","Un petalo solo, molto grande","Plastica, e te l’hanno venduto per vero"], a:0, why:"I fiori veri sono i puntini sulla spiga. La spata serve a farsi notare, e ci riesce." },
  { t:"mc", plant:"anthurium", q:"“Era pieno di fiori, adesso fa solo foglie.” Cosa gli manca?", o:["Più luce, sempre senza sole diretto","Più acqua nel sottovaso","Un vaso molto più grande"], a:0, why:"Con poca luce l’anthurium campa di foglie. Vicino alla finestra riprende a fiorire." },
  { t:"tf", plant:"anthurium", q:"L’anthurium è parente dello spatifillo.", a:true, why:"Stessa famiglia e stessa idea di fiore: una spiga con una foglia colorata intorno." },
  { t:"mc", plant:"anthurium", q:"Che terriccio vuole l’anthurium?", o:["Arioso, con pezzi di corteccia","Compatto, che trattenga l’acqua","Sabbia e sassi, come un cactus"], a:0, why:"In natura molte sue radici stanno all’aria. In un terriccio pesante soffocano." }
]) });
casella({ id:"g6", zone:"z7", title:"Con la borraccia", tema:"La giada", icon:"drop", items:lv(2, [
  { t:"id", plant:"giada", q:"Quale è la giada?", o:["zamioculcas","giada","echeveria","haworthia"], a:"giada", why:"Un alberello grassottello, con foglie ovali e lucide attaccate a due a due." },
  { t:"mc", plant:"giada", q:"Hai annaffiato la giada, poi parti tre settimane. Cosa la aspetta?", o:["Niente di strano, ha le scorte nelle foglie","Una fine lenta, serve qualcuno ogni giorno","Perde tutte le foglie dopo una settimana"], a:0, why:"Le foglie sono piene d’acqua. Al ritorno saranno un po’ meno gonfie, e basterà una bevuta." },
  { t:"mc", plant:"giada", q:"Le foglie della giada sono raggrinzite e la terra è secca da un mese. Cosa fai?", o:["La annaffi a fondo, una volta","Le dai un goccio al giorno per un mese","La sposti all’ombra, è scottata"], a:0, why:"Ha svuotato le borracce. Una bevuta abbondante e in pochi giorni le foglie si rigonfiano." },
  { t:"tf", plant:"giada", q:"Da una foglia di giada caduta può nascere una pianta nuova.", a:true, why:"La appoggi su terriccio asciutto e aspetti. Fa le radici con i suoi tempi, che non sono i tuoi." },
  { t:"mc", plant:"giada", q:"Il fusto della giada è molle e scuro alla base. Perché?", o:["Troppa acqua","Troppo sole","Troppa poca acqua, si sta svuotando"], a:0, why:"Molle alla base è marciume. Si salva con una talea presa dalla parte ancora soda." }
]) });
casella({ id:"h6", zone:"z8", title:"Il banco delle stranezze", tema:"Il platicerio", icon:"leaf", items:lv(2, [
  { t:"id", plant:"platicerio", q:"Al banco delle stranezze. Quale è il platicerio?", o:["felce","olmo","vanda","platicerio"], a:"platicerio", why:"Foglie a forma di corna, che escono da uno scudo tondo. Sembra un trofeo, ma nessuno si è fatto male." },
  { t:"mc", plant:"platicerio", q:"Gli scudi alla base del platicerio sono marroni e secchi. Cosa fai?", o:["Niente, devono essere così","Li tagli, sono morti","Li bagni ogni giorno finché rinverdiscono"], a:0, why:"Invecchiando diventano marroni e proteggono le radici. Toglierli è come togliergli il cappotto." },
  { t:"mc", plant:"platicerio", q:"Dove vive in natura il platicerio?", o:["Aggrappato ai tronchi","Nella sabbia del deserto","Sul fondo degli stagni"], a:0, why:"È un’epifita, come le orchidee. Per questo spesso lo vendono montato su un pezzo di legno." },
  { t:"tf", plant:"platicerio", q:"Le foglie del platicerio vanno spolverate bene con un panno.", a:false, why:"Quella polverina è una peluria che le protegge dal secco. Se la togli, non torna." },
  { t:"mc", plant:"platicerio", q:"Come si annaffia un platicerio montato su legno?", o:["A mollo per un po’, poi si fa sgocciolare","Con un cucchiaino, sulla punta delle corna","Non si annaffia, beve solo l’aria"], a:0, why:"Un bagno di dieci o venti minuti circa una volta a settimana, poi deve asciugare prima del prossimo." }
]) });
Object.assign(EXTRA, {
  f6:[{ title:"La viola del pensiero", items:[
    { t:"id", plant:"viola", q:"Quale è la viola del pensiero?", o:["viola","petunia","ciclamino","ortensia"], a:"viola", why:"Fiori larghi e piatti, con una macchia scura al centro che sembra una faccia. Di solito poco convinta." },
    { t:"mc", plant:"viola", q:"Quando si pianta la viola del pensiero?", o:["In autunno","A luglio, in pieno sole","A Ferragosto, così si abitua"], a:0, why:"Ama il fresco. Messa in autunno fiorisce fino a primavera inoltrata." },
    { t:"tf", plant:"viola", q:"Se una notte gela, la viola del pensiero è da buttare.", a:false, why:"Al gelo si affloscia, poi il sole la rimette in piedi. Aspetta mezzogiorno prima del funerale." },
    { t:"mc", plant:"viola", q:"Come la convinci a fare altri fiori?", o:["Togli quelli appassiti","La giri ogni giorno verso la vicina","Le togli le foglie"], a:0, why:"Se lasci i fiori secchi la pianta fa i semi. Se li togli, riprova con un altro fiore." },
    { t:"place", plant:"viola", area:"balcone", q:"Dove metti la viola del pensiero, d’inverno?", a:["pieno"], why:"D’inverno il sole è debole e lei ne vuole più che può. All’ombra fa tante foglie e pochi fiori." }
  ]}],
  c6:[{ title:"L’utricularia", items:[
    { t:"id", plant:"utricularia", q:"Quale è l’utricularia?", o:["pinguicula","drosera","sarracenia","utricularia"], a:"utricularia", why:"Un tappeto di foglioline e tanti fiorellini che sembrano coniglietti. Ha l’aria innocente, ed è un problema." },
    { t:"mc", plant:"utricularia", q:"Dove tiene le trappole l’utricularia?", o:["Sotto terra","In cima ai fiori","Sul bordo delle foglie"], a:0, why:"Sono vescichette minuscole nella terra bagnata. Sopra i coniglietti, sotto gli aspirapolvere." },
    { t:"tf", plant:"utricularia", q:"L’utricularia risucchia la preda in circa un millesimo di secondo.", a:true, why:"La vescichetta si apre, aspira e si richiude. È tra i movimenti più veloci di tutte le piante." },
    { t:"mc", plant:"utricularia", q:"Quanta acqua vuole l’utricularia?", o:["Terra sempre bagnata, con acqua nel sottovaso","Poca, una volta al mese","Solo quando la terra si stacca dal vaso"], a:0, why:"Le sue trappole lavorano nell’acqua. Se la terra asciuga, chiude la cucina." },
    { t:"tf", plant:"utricularia", q:"L’utricularia mangia le mosche del salotto.", a:false, why:"Mangia esserini microscopici che nuotano nella terra bagnata. Con le mosche, rivolgersi alla dionea." }
  ]}],
  d6:[{ title:"La stella di Natale", items:lv(2, [
    { t:"id", plant:"stella", q:"È gennaio e ne arrivano sei. Quale è la stella di Natale?", o:["anthurium","begonia","stella","ficus"], a:"stella", why:"Foglie rosse a raggiera in cima, verdi sotto, e al centro dei bottoncini gialli." },
    { t:"mc", plant:"stella", q:"Cosa sono le parti rosse della stella di Natale?", o:["Foglie che hanno cambiato colore","Petali enormi","Foglie che stanno seccando"], a:0, why:"Si chiamano brattee, come quelle della bouganville. I fiori veri sono i bottoncini gialli al centro." },
    { t:"mc", plant:"stella", q:"“L’ho lasciata nel vaso con la carta dorata, è così carina.” Cosa controlli per prima cosa?", o:["Se sotto la carta ristagna l’acqua","Se la carta è ancora lucida","Se il fiocco è stretto"], a:0, why:"La carta non ha fori: l’acqua resta sul fondo e le radici marciscono. Via la carta, o almeno un buco." },
    { t:"tf", plant:"stella", q:"Dopo le feste la stella di Natale è finita e va buttata.", a:false, why:"Perde il rosso, ma è un arbusto che vive anni. In primavera si accorcia e riparte." },
    { t:"mc", plant:"stella", q:"Come si fa a farla tornare rossa per il prossimo Natale?", o:["Da ottobre, notti lunghe e buie ogni giorno","Concime rosso, a dicembre","Luci accese tutta la notte, così si prepara"], a:0, why:"Il colore arriva con le notti lunghe: circa 14 ore di buio vero per due mesi. Anche la lampada del salotto la confonde." }
  ])}],
  g6:[{ title:"Il rosario", items:lv(2, [
    { t:"id", plant:"rosario", q:"Quale è il rosario?", o:["rosario","pothos","giada","mammillaria"], a:"rosario", why:"Fili lunghi pieni di palline verdi, come collane di piselli." },
    { t:"mc", plant:"rosario", q:"Le palline del rosario sono...", o:["Foglie","Frutti","Semi, pronti da piantare"], a:0, why:"Foglie tonde, piene d’acqua. La forma serve a perderne il meno possibile." },
    { t:"mc", plant:"rosario", q:"Prima di partire, dove lasci il rosario?", o:["Vicino a una finestra, senza sole forte","In bagno al buio, che è fresco","Fuori, sotto il sole di luglio"], a:0, why:"Tre settimane senz’acqua le regge. Senza luce invece si svuota, e al sole forte le palline cuociono." },
    { t:"tf", plant:"rosario", q:"Le palline sgonfie e raggrinzite vogliono dire che ha troppa acqua.", a:false, why:"Di solito è sete. Con troppa acqua diventano molli, trasparenti e si spappolano." },
    { t:"mc", plant:"rosario", q:"In cima al vaso il rosario è spelacchiato. Come lo rinfoltisci?", o:["Appoggi sulla terra qualche filo, e fa radici","Lo annaffi sulle palline","Lo tagli a zero e aspetti"], a:0, why:"Dove i fili toccano la terra mettono radici da soli. In poche settimane la cima si richiude." }
  ])}],
  h6:[{ title:"Il bonsai di olmo", items:lv(2, [
    { t:"id", plant:"olmo", q:"Quale è il bonsai di olmo?", o:["giada","olmo","olivo","kumquat"], a:"olmo", why:"Un albero vero con il tronco storto e foglie piccolissime, alto quanto una bottiglia." },
    { t:"tf", plant:"olmo", q:"Il bonsai è una specie di albero nano.", a:false, why:"È un albero normale, tenuto piccolo con il vaso e con le forbici. Nel bosco un olmo cinese arriva anche a quindici metri." },
    { t:"mc", plant:"olmo", q:"Dove sta meglio un bonsai di olmo?", o:["All’aperto, con sole del mattino","In salotto, lontano dalla finestra","In bagno, per il vapore"], a:0, why:"È un albero, e vuole le stagioni. In casa resiste solo in un punto molto luminoso e fresco." },
    { t:"mc", plant:"olmo", q:"È agosto. Ogni quanto controlli la terra del bonsai?", o:["Ogni giorno","Una volta a settimana","Quando cadono le foglie"], a:0, why:"Nel vaso ci sono quattro dita di terra. Con il caldo possono asciugarsi in una giornata." },
    { t:"mc", plant:"olmo", q:"Un rametto dell’olmo è arrivato a otto foglie. Cosa fai?", o:["Lo accorci a due o tre","Lo lasci, sta crescendo così bene","Lo strappi alla base"], a:0, why:"Si pota spesso e poco. Così si infittisce e fa foglie sempre più piccole." }
  ])}]
});

Object.assign(EMERG, {
  cic_caldo:{ plant:"ciclamino", step:"f6", lesson:0, title:"È sdraiato, e la terra è ancora umida", q:"Cosa fai?", o:["Lo sposti al fresco, lontano dal calore","Gli dai altra acqua","Gli tagli tutte le foglie"], a:0, why:"Con la terra umida non è sete: è caldo. Al fresco, di solito, si rialza." },
  cic_centro:{ plant:"ciclamino", step:"f6", lesson:0, title:"Muffa grigia al centro, tra i gambi", q:"Cosa fai?", o:["Togli le parti marce e annaffi solo da sotto","Lo annaffi dall’alto per lavarla","Lo copri, così sta al caldo"], a:0, why:"L’acqua al centro bagna il tubero e porta muffa. Pulizia, aria, e d’ora in poi si beve dal sottovaso." },
  vio_secchi:{ plant:"viola", step:"f6", lesson:1, title:"Pochi fiori, e tante capsule piene di semi", q:"Cosa fai?", o:["Togli fiori secchi e capsule","La poti a zero","Smetti di annaffiarla"], a:0, why:"Sta lavorando per i semi. Se li togli, torna a fare fiori." },
  vio_gelo:{ plant:"viola", step:"f6", lesson:1, title:"Stamattina è tutta afflosciata: stanotte ha gelato", q:"Cosa fai?", o:["Aspetti che il sole la scongeli","Le versi acqua calda","La butti e ne compri un’altra"], a:0, why:"Il gelo la piega, non la uccide. Entro mezzogiorno di solito è di nuovo in piedi." },
  pin_rubinetto:{ plant:"pinguicula", step:"c6", lesson:0, title:"Qualcuno l’ha annaffiata con acqua del rubinetto", q:"Cosa fai?", o:["Lavi la terra con acqua demineralizzata","Aggiungi concime, per compensare","Niente, l’acqua è acqua"], a:0, why:"I sali restano nella torba. Un bel lavaggio con acqua demineralizzata li porta via." },
  pin_colla:{ plant:"pinguicula", step:"c6", lesson:0, title:"Le foglie non sono più appiccicose", q:"Cosa fai?", o:["La metti in un punto più luminoso","La spalmi di miele","Le dai da mangiare carne"], a:0, why:"Con poca luce smette di fare colla. Vicino alla finestra, senza sole forte, ricomincia." },
  utr_secca:{ plant:"utricularia", step:"c6", lesson:1, title:"Il sottovaso è asciutto da ieri", q:"Cosa fai?", o:["Lo riempi subito di acqua piovana","Aspetti che la terra sia tutta asciutta","La spruzzi sui fiori"], a:0, why:"Le trappole funzionano solo nell’acqua. È una di quelle che il sottovaso lo vogliono pieno." },
  utr_concime:{ plant:"utricularia", step:"c6", lesson:1, title:"Ti hanno regalato un concime, e sembra perfetto per lei", q:"Cosa fai?", o:["Lo tieni per i gerani","Gliene dai mezza dose","Gliene dai dose doppia, è piccola"], a:0, why:"Vive in terre poverissime: il concime la brucia, anche a mezza dose." },
  ant_fiori:{ plant:"anthurium", step:"d6", lesson:0, title:"Da mesi fa foglie e nessun fiore", q:"Cosa fai?", o:["Lo avvicini alla finestra, senza sole diretto","Lo metti al buio per farlo riposare","Lo annaffi ogni giorno"], a:0, why:"Per fare le spate gli serve luce. In un angolo buio si limita a esistere." },
  ant_radici:{ plant:"anthurium", step:"d6", lesson:0, title:"Foglie gialle e terra compatta, sempre bagnata", q:"Cosa fai?", o:["Lo rinvasi in un terriccio arioso, con corteccia","Lo concimi","Gli dai più acqua, è pallido"], a:0, why:"Le radici sono rimaste senz’aria. Terra leggera, e annaffi solo quando i primi centimetri sono asciutti." },
  ste_carta:{ plant:"stella", step:"d6", lesson:1, title:"Le foglie ingialliscono, e sotto la carta dorata c’è l’acqua", q:"Cosa fai?", o:["Togli la carta e fai scolare tutto","Aggiungi acqua, sta ingiallendo","Cambi il fiocco"], a:0, why:"La carta fa da secchio. Senza ristagno le radici tornano a respirare." },
  ste_freddo:{ plant:"stella", step:"d6", lesson:1, title:"Sta vicino alla porta e perde foglie a ogni spiffero", q:"Cosa fai?", o:["La sposti in un punto luminoso e riparato","La porti sul balcone, così si tempra","La annaffi con acqua calda"], a:0, why:"Viene dal Messico e il freddo la spoglia. Luce, niente correnti e niente termosifone attaccato." },
  gia_molle:{ plant:"giada", step:"g6", lesson:0, title:"Il fusto è molle alla base", q:"Cosa fai?", o:["Prendi una talea dalla parte soda e riparti","La annaffi a fondo","La leghi a un bastoncino"], a:0, why:"La base marcia non guarisce. La cima soda, lasciata asciugare qualche giorno, fa radici nuove." },
  gia_lunga:{ plant:"giada", step:"g6", lesson:0, title:"Si allunga, con foglie piccole e distanti", q:"Cosa fai?", o:["La sposti in un punto molto più luminoso","La annaffi più spesso","La metti in un vaso profondo"], a:0, why:"Cerca luce. Con qualche ora di sole torna compatta, e i bordi delle foglie si arrossano." },
  ros_uva:{ plant:"rosario", step:"g6", lesson:1, title:"Le palline sembrano uva passa", q:"Cosa fai?", o:["Lo annaffi a fondo e lo lasci scolare","Lo metti al sole, così si gonfiano","Lo spruzzi sulle palline"], a:0, why:"Ha finito le scorte. Una bevuta alle radici, e in un paio di giorni le palline si rigonfiano." },
  ros_cima:{ plant:"rosario", step:"g6", lesson:1, title:"In cima i fili sono mosci e trasparenti", q:"Cosa fai?", o:["Togli i fili marci e lasci asciugare la terra","Annaffi dall’alto, si vede che ha sete","Lo chiudi in un sacchetto"], a:0, why:"L’acqua si ferma dove i fili toccano la terra. I fili sani, appoggiati su terra asciutta, fanno radici." },
  pla_scudo:{ plant:"platicerio", step:"h6", lesson:0, title:"Un amico vuole togliere “quella roba marrone” alla base", q:"Cosa fai?", o:["Lo fermi: è lo scudo che protegge le radici","Gli passi le forbici","Gli chiedi di togliere anche le corna"], a:0, why:"Gli scudi diventano marroni con l’età, ed è normale. Toglierli scopre le radici." },
  pla_molle:{ plant:"platicerio", step:"h6", lesson:0, title:"Le corna sono molli e il supporto è leggerissimo", q:"Cosa fai?", o:["Lo metti a mollo, poi lo fai sgocciolare","Lo spruzzi una volta","Lo sposti al sole"], a:0, why:"È asciutto fino in fondo. Un bagno di dieci o venti minuti, poi sgocciola." },
  olm_secco:{ plant:"olmo", step:"h6", lesson:1, title:"Agosto: la terra è secca e si stacca dal vaso", q:"Cosa fai?", o:["Immergi il vaso in acqua per qualche minuto","Gli dai un bicchierino","Aspetti la sera di domani"], a:0, why:"Quando la terra è così secca, l’acqua dall’alto scivola via. A mollo si bagna tutta." },
  olm_salotto:{ plant:"olmo", step:"h6", lesson:1, title:"Sta in salotto da un mese e perde le foglie", q:"Cosa fai?", o:["Lo riporti fuori, al riparo dal sole forte","Lo avvicini al termosifone","Lo poti a zero"], a:0, why:"Gli mancano luce e aria. Fuori, con il sole del mattino, di solito ributta." }
});

Object.assign(PLANT_HINT, {
  ciclamino:"Fiorisce in pieno inverno, quando sul balcone non c’è più nessuno. Vuole il fresco e beve da sotto, perché il tubero bagnato marcisce.",
  viola:"Fiori con la faccia, di solito perplessa. Si pianta in autunno, regge il gelo e va avanti fino a primavera.",
  pinguicula:"Carnivora a colla, come la drosera, ma senza tentacoli: le foglie sembrano unte e i moscerini ci restano attaccati.",
  utricularia:"Sopra fiorellini a forma di coniglio, sotto terra centinaia di trappole che aspirano. È la carnivora che non sospetti.",
  anthurium:"Foglie a cuore e “fiori” rossi e lucidi che durano settimane. È cugino dello spatifillo, con più voglia di farsi guardare.",
  stella:"La regalano tutti a dicembre e la perdono tutti a gennaio. Il rosso sono foglie, non petali, e teme il freddo e i ristagni.",
  giada:"Un alberello grasso che tiene l’acqua nelle foglie. Cresce piano, vive a lungo, e dicono che porti soldi. I soldi non confermano.",
  rosario:"Fili di palline verdi che ricadono dal vaso. Ogni pallina è una foglia piena d’acqua, quindi beve poco.",
  platicerio:"Una felce che vive sui tronchi e fa foglie a forma di corna. Quelle marroni alla base non sono morte: lasciale lì.",
  olmo:"Un albero vero in miniatura. Vuole stare fuori, essere potato spesso, e d’estate avere la terra controllata ogni giorno."
});
Object.assign(PLANT_FORMS, { ciclamino:["ciclamino","ciclamini"], viola:["viola del pensiero","viole del pensiero"], stella:["stella di Natale","stelle di Natale"], olmo:["bonsai di olmo","olmo cinese","olmo"], platicerio:["platicerio"] });
Object.assign(GLOSS, {
  tubero:{ forms:["tubero","tuberi"], text:"Una riserva gonfia sotto terra, piena di cibo e acqua. La pianta può perdere tutte le foglie e ripartire da lì." },
  spata:{ forms:["spata","spate"], text:"La foglia colorata che avvolge la spiga dei fiori, in piante come anthurium e spatifillo. Tutti la chiamano fiore, e lei lascia fare." },
  bonsai:{ forms:["bonsai"], text:"Un albero normale coltivato in un vaso piccolo e potato con pazienza. Non nasce nano: ce lo tieni." }
});
