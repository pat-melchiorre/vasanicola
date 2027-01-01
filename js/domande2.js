/* Vasanicola: secondo blocco della banca di domande. Solo dati.
   Si aggiunge a BANK (js/domande.js): ogni lezione arriva così a 12-15 domande da cui pescare.
   V = vero/falso, M = scelta multipla con la risposta giusta per prima (in lezione le opzioni si mescolano). */
const V = (plant, q, a, why) => ({ t:"tf", ...(plant ? { plant } : {}), q, a, why });
const M = (plant, q, o, why) => ({ t:"mc", ...(plant ? { plant } : {}), q, o, a:0, why });
const MORE = {
  // ---------- Zona 1 ----------
  s1:[[
    M("basilico","Quanto deve essere grande il vaso per un basilico?",["Almeno 15-20 centimetri, con i fori sotto","Piccolo: meno terra, meno pensieri","Enorme, così è sistemato per la vita"],"Con poca terra si secca in un attimo. Un vaso medio, con i fori, gli dà spazio e acqua di riserva."),
    V("basilico","Il basilico genovese ha foglie grandi e un po’ a cucchiaio.",true,"È il basilico del pesto: foglie larghe, tenere e bombate. Ne esistono tante altre varietà, anche viola."),
    V("basilico","Il basilico vive bene anche in un angolo senza luce diretta.",false,"Senza qualche ora di sole si allunga, sbiadisce e perde profumo. È una pianta da davanzale soleggiato."),
    M("basilico","Perché il basilico del supermercato muore così spesso a casa?",["Troppe piantine nello stesso vasetto","È nato per durare quanto un panino","Soffre il trasloco e non c’è niente da fare"],"In quel vasetto ce ne sono decine. Divise in gruppetti, ognuna ha la sua terra e cresce."),
    V("basilico","Il basilico ha bisogno di un vaso con i fori sotto.",true,"Senza fori l’acqua ristagna e le radici marciscono. Vale per lui e per quasi tutte le piante."),
    M("basilico","A mezzogiorno il basilico è afflosciato e la terra è secca come polvere. Cosa fai?",["Lo annaffi subito a fondo","Aspetti sera: l’acqua di giorno lo brucia","Lo concimi, gli serve una merendina"],"Sete vera: acqua subito. Un po’ d’ombra nelle ore calde lo aiuta a riprendersi.")
  ],[
    M("basilico","Quanto ci mettono a spuntare i semi di basilico, al caldo?",["Circa una settimana","Un giorno, se la terra è calda","Un paio di mesi, con calma"],"Con il caldo e la terra umida spuntano in 5-10 giorni. Al freddo si fanno aspettare, o non spuntano."),
    V("basilico","I semi di basilico vanno interrati in profondità, almeno 5 centimetri.",false,"Sono minuscoli: basta un velo di terra, pochi millimetri. Sepolti troppo, non vedono mai la luce."),
    M("basilico","Per avere più profumo, quando aggiungi il basilico al piatto?",["Alla fine, o crudo sul piatto già pronto","All’inizio, così insaporisce il sugo","A metà cottura, finché non si arrende"],"Il profumo sta in oli che evaporano col calore. Crudo o all’ultimo momento rende il massimo."),
    V("basilico","Il basilico si può moltiplicare per talea, mettendo un rametto in acqua.",true,"Un rametto senza fiori in un bicchiere d’acqua fa radici in un paio di settimane. Basilico gratis."),
    M("basilico","Come si congela il basilico perché non diventi nero?",["Tritato con un filo d’olio","Intero e bagnato, in un sacchetto","Intero, nel bicchiere, come un fiore"],"L’olio lo protegge dal freddo e dall’aria. Un cubetto e il sugo d’inverno sa d’estate.")
  ]],
  s2:[[
    V("pothos","Il pothos può crescere anche solo in un vaso d’acqua, senza terra.",true,"In acqua vive a lungo, basta cambiarla ogni tanto e dargli un po’ di concime liquido leggero."),
    M(null,"La luce di una finestra a sud, d’inverno, è...",["Tanta, ed entra in fondo alla stanza","Poca: d’inverno da sud il sole non entra","Uguale a quella di una finestra a nord"],"D’inverno il sole è basso e da sud entra lontano nella stanza. D’estate invece resta più vicino al vetro."),
    M("pothos","Pothos tutto verde e pothos variegato: quale sopporta meglio un angolo poco luminoso?",["Quello tutto verde","Quello variegato, che è più elegante","Uguali, cambia solo il colore"],"Più verde vuol dire più clorofilla: si arrangia meglio con poca luce. Le parti chiare non lavorano."),
    V("sansevieria","La sansevieria non fa mai fiori.",false,"Raramente, ma fiorisce: spighe di fiorellini chiari e profumati, soprattutto la sera."),
    M(null,"Una tenda bianca leggera davanti alla finestra...",["Filtra il sole ma lascia passare la luce","Toglie quasi tutta la luce utile","Fa ombra e un po’ di atmosfera"],"È il modo più semplice per trasformare il sole diretto in luce indiretta, quella che amano le tropicali.")
  ],[
    V("zamioculcas","La zamioculcas si può pulire con un panno umido per togliere la polvere.",true,"Foglie pulite catturano più luce. Niente lucidanti: un panno umido basta."),
    M("spatifillo","Dopo una settimana sul davanzale a sud, lo spatifillo ha macchie marroni bruciate. Cosa fai?",["Lo togli dal sole: si è preso una scottata","Lo annaffi di più, ha sete","Lo lasci lì: col tempo si abitua"],"Sono scottature: non si cancellano, ma le foglie nuove nasceranno sane in luce indiretta."),
    V("zamioculcas","Le luci di un ufficio bastano a far sopravvivere una zamioculcas.",true,"È una delle poche piante che si accontentano delle lampade dell’ufficio. Crescerà piano, ma vivrà."),
    M("spatifillo","Con il tempo, le vele bianche dello spatifillo diventano...",["Verdi, poi secche","Rosa, poi cadono da sole","Bianche per sempre, come una sposa"],"La vela invecchia diventando verde e poi secca. Si taglia lo stelo alla base e si aspetta la prossima."),
    M("basilico","Quale di queste piante NON va bene in un corridoio poco luminoso?",["Il basilico","La zamioculcas","La sansevieria"],"Zamioculcas e sansevieria si arrangiano. Il basilico senza sole si spegne in poche settimane.")
  ]],
  s3:[[
    V(null,"Foglie che pendono possono voler dire sia troppa acqua sia troppo poca.",true,"In tutti e due i casi le radici non riescono a bere. Per capire quale, si tocca la terra."),
    M("menta","La menta ha le foglie basse gialle e il sottovaso sempre pieno. Cosa fai?",["Svuoti il sottovaso e aspetti","Aggiungi acqua: la menta è una spugna","La concimi: le foglie gialle sono fame"],"Le piace l’umido, non il bagno continuo. Le radici a mollo smettono di respirare."),
    V(null,"Annaffiare la sera d’estate fa sempre marcire le piante.",false,"Il mattino è il momento migliore, ma la sera va bene, soprattutto in vaso. Basta non bagnare ogni volta le foglie."),
    M(null,"Come impari a capire dal peso se un vaso ha bisogno d’acqua?",["Sollevandolo spesso, da bagnato e da asciutto","Dal colore delle foglie, a sensazione","Non si può: serve la sfera di cristallo"],"Un vaso asciutto è sorprendentemente leggero. Dopo qualche volta, basta sollevarlo un attimo."),
    V("menta","D’estate, in un vaso piccolo, la menta può avere bisogno d’acqua anche tutti i giorni.",true,"Poca terra, tanto caldo e foglie tenere: si asciuga in fretta. Si controlla ogni giorno con il dito.")
  ],[
    V("zamioculcas","Quando ha sete, la zamioculcas si affloscia come lo spatifillo.",false,"È il contrario: tace. Ha i rizomi pieni d’acqua e regge settimane senza fare scenate."),
    M(null,"L’acqua del rubinetto lascia crosticine bianche sul vaso. Cosa puoi fare?",["Usare un po’ di acqua piovana","Un pizzico di sale, come per la pasta","Niente: il calcare nutre le radici"],"Sono i sali del calcare. Lasciarla riposare aiuta poco, la piovana molto. Le piante più sensibili ringraziano."),
    V("spatifillo","Punte gialle sulle foglie dello spatifillo possono indicare acqua irregolare.",true,"Troppo secco, poi troppo bagnato, poi di nuovo secco: le punte ne fanno le spese."),
    M("zamioculcas","Più o meno ogni quanto annaffi la zamioculcas?",["Ogni 2-3 settimane, a terra asciutta","Ogni 2-3 giorni, come le altre piante","Ogni giorno, un sorsino per volta"],"I rizomi fanno da borraccia: serve acqua solo quando la terra è asciutta anche in profondità."),
    M("menta","Dopo due settimane di vacanza la menta è afflosciata e la terra secchissima. Cosa fai?",["Le fai fare un bagno nel secchio","Un goccio, per non darle uno shock","La poti a raso e speri"],"La terra secchissima respinge l’acqua. Il bagno la reidrata tutta: spesso in qualche ora si rialza.")
  ]],
  s4:[[
    V(null,"Un terriccio vecchio di anni è sempre buono come quello nuovo.",false,"Col tempo si compatta e perde nutrimento e aria. Per un rinvaso, terriccio fresco."),
    M(null,"A cosa serve la perlite mescolata al terriccio?",["A renderlo leggero e drenante","A nutrire le radici più a lungo","A decorarlo: sembra neve"],"Quei granelli bianchi fanno spazio all’aria tra le radici e aiutano l’acqua in più a scendere."),
    V(null,"Un vaso troppo grande per una pianta piccola può far ristagnare l’acqua.",true,"Tanta terra e poche radici: la terra resta bagnata a lungo e le radici marciscono."),
    M(null,"A cosa serve il sottovaso?",["A raccogliere l’acqua, poi si svuota","A tenere una riserva d’acqua sempre pronta","A far bere la pianta dal basso, per sempre"],"Protegge il mobile, non la pianta. Dopo un quarto d’ora, l’acqua rimasta si butta."),
    V("pothos","Le talee di pothos si possono piantare direttamente in terra umida.",true,"Anche senza passare dall’acqua: basta tenere la terra appena umida finché non radicano.")
  ],[
    M(null,"Rinvasando trovi le radici avvolte in una palla fitta. Cosa fai?",["Le allenti un po’ con le dita, poi rinvasi","Le tagli quasi tutte: ricrescono","Le lasci così, non disturbiamo"],"Allentate, escono a esplorare la terra nuova. Lasciate in palla continuano a girare in tondo."),
    V(null,"Il momento migliore per rinvasare è il pieno inverno, quando la pianta dorme.",false,"Meglio a fine inverno o in primavera, quando riparte: le radici si riprendono in fretta."),
    V("zamioculcas","La zamioculcas si può moltiplicare anche da una sola fogliolina piantata in terra.",true,"Ci vuole pazienza: prima fa un piccolo rizoma, poi la prima foglia. Mesi, ma funziona."),
    M(null,"Dopo il rinvaso la pianta perde qualche foglia. È normale?",["Sì, anche lei ha il trauma del trasloco","No, il vaso è sbagliato: rinvasala","No, le manca concime: dagliene subito"],"Il trasloco stanca anche le piante. Qualche foglia persa e poi riparte."),
    V(null,"Nel vaso nuovo la pianta va messa più in profondità, coprendo un pezzo di fusto.",false,"Si tiene alla stessa altezza di prima: il fusto interrato rischia di marcire.")
  ]],
  // ---------- Zona 2 ----------
  m1:[[
    V("olivo","Un olivo può vivere centinaia di anni.",true,"Ci sono olivi di oltre mille anni. Il tuo in vaso ha tutto il tempo per crescere."),
    M("lavanda","Perché la lavanda profuma tanto?",["Ha oli essenziali in foglie e fiori","La annaffi con l’acqua profumata","Profuma solo se è contenta"],"Gli oli la proteggono dal caldo e da chi vorrebbe mangiarla. A noi profumano gli armadi."),
    V("lavanda","La lavanda attira api e farfalle.",true,"I suoi fiori sono un bar per impollinatori. Un balcone con la lavanda ronza tutta l’estate."),
    M("olivo","Al Nord, dove metti l’olivo in vaso?",["Sul balcone più soleggiato e riparato","In casa, al buio, al calduccio","In bagno, dove fa più caldo"],"Sole pieno e riparo dal vento gelido d’inverno: le due cose che gli servono di più."),
    V("olivo","Un olivo in vaso al Nord non farà mai nemmeno un fiore.",false,"Con sole pieno e un inverno fresco ma non gelido fiorisce anche al Nord. Le olive sono un altro discorso.")
  ],[
    V("limone","Sullo stesso limone si possono trovare insieme fiori, limoni verdi e limoni maturi.",true,"Fiorisce più volte all’anno, quindi convivono tutte le età. È per questo che si chiama anche limone quattro stagioni."),
    M("salvia","Quale salvia si usa in cucina?",["La salvia officinale, grigio-verde","La salvia rossa delle aiuole","Quella con le foglie più grandi e lucide"],"Esistono tante salvie ornamentali. In padella va quella officinale, quella delle foglie vellutate."),
    V("salvia","La salvia vuole la stessa luce del pothos.",false,"Il pothos si accontenta della luce indiretta, la salvia vuole il sole. Due mondi diversi."),
    M("limone","Sul terrazzo, in un angolo poco luminoso, il limone ha foglie pallide e piccole. Cosa fai?",["Lo sposti dove prende più sole","Lo annaffi di più, ha sete","Lo poti a zero: riparte più forte"],"Senza sole non ha energia per foglie belle, fiori e frutti. Più luce, prima di tutto."),
    V("salvia","Le piante mediterranee in genere sopportano meglio un po’ di secco che troppa acqua.",true,"Vengono da estati secche e terre sassose. L’acqua in eccesso è il loro nemico numero uno.")
  ]],
  m2:[[
    M("ficodindia","Da dove viene, in origine, il fico d’India?",["Dalle Americhe, soprattutto dal Messico","Dalla Sicilia, da sempre e per sempre","Dal Nord Africa, con le carovane"],"È arrivato in Europa dopo Colombo e si è trovato così bene da sembrare nato qui."),
    V("rosmarino","Il rosmarino in vaso si annaffia quando la terra è asciutta per qualche centimetro.",true,"Né sempre bagnato né dimenticato: aspetta che la terra asciughi, poi una bevuta abbondante."),
    V("ficodindia","Il fico d’India in vaso vuole un terriccio ricco di torba e sempre umido.",false,"Vuole terra povera, sabbiosa e asciutta. La torba umida lo fa marcire."),
    M("rosmarino","Il rosmarino ha la base del fusto molle e scura. La causa più probabile?",["Marciume da troppa acqua","Troppo sole sul fusto","Troppo vento, l’ha spettinato"],"Il rosmarino muore molto più spesso di acqua che di sete. Molle e scuro alla base è il segnale classico."),
    M("ficodindia","Dove accumulano acqua le piante grasse?",["Nelle foglie, nei fusti o nelle radici","Solo nei fiori, finché fioriscono","In nessun posto: bevono e basta"],"Ognuna ha la sua borraccia: il fico d’India nelle pale, l’echeveria nelle foglie, altre nelle radici.")
  ],[
    V("limone","L’acqua piovana va benissimo per il limone.",true,"Non ha calcare, che il limone sopporta male. Se la puoi raccogliere, è un regalo."),
    V("salvia","La salvia appena piantata va annaffiata con regolarità finché non si ambienta.",true,"Le radici nuove devono ancora esplorare la terra. Dopo qualche settimana diventa molto più indipendente."),
    M("salvia","In piena estate la salvia ha foglie molli e cadenti, con la terra secca da giorni. Cosa fai?",["La annaffi a fondo, al mattino o la sera","La poti a zero, così respira","Aspetti la pioggia, è mediterranea"],"Resiste alla sete, ma non per sempre. Una bella bevuta nelle ore fresche la rimette in piedi."),
    V("limone","Se la terra del limone è bagnata in superficie, è bagnata anche in fondo.",false,"Dopo un’annaffiata leggera solo la superficie si bagna, e in un vaso grande il fondo segue tempi suoi. Il dito va infilato bene."),
    M("limone","Sul limone il ferro chelato si usa per...",["Curare le foglie gialle con venature verdi","Far crescere i limoni più grossi e succosi","Tenere lontane le formiche"],"Quel giallo con le venature verdi è clorosi: la pianta non riesce a prendere il ferro. Il chelato glielo porta.")
  ]],
  m3:[[
    M("rosmarino","Quanto è lunga una buona talea di rosmarino?",["Circa 10 cm, senza gli aghi in basso","Mezzo metro, così parte già grande","Un ago solo, ma con tanto amore"],"Un rametto giovane, senza aghi nella parte che va in terra. In qualche settimana fa radici."),
    V("lavanda","Una lavanda vecchia e legnosa a volte conviene sostituirla con una sua talea.",true,"Dopo qualche anno si spoglia e non si riprende. Una talea in tempo e la storia continua."),
    V("olivo","L’olivo fa le olive sui rami cresciuti l’anno prima.",true,"Per questo la potatura toglie i rami vecchi e lascia quelli giovani: lì nascono i fiori."),
    V("ficodindia","I frutti del fico d’India si raccolgono a mani nude senza problemi.",false,"Anche i frutti hanno ciuffetti di spine sottilissime. Guanti o pinze, e si sbucciano con forchetta e coltello."),
    V("lavanda","La lavanda si pota a fondo anche in autunno inoltrato.",false,"I tagli autunnali non fanno in tempo a chiudersi prima del freddo. Si pota dopo la fioritura, leggera.")
  ],[
    V("salvia","La salvia si può moltiplicare per talea in primavera.",true,"Un rametto giovane, terra leggera e un po’ di pazienza: in poche settimane una salvia nuova."),
    M("limone","Il limone fa rami lunghissimi e sbilanciati. Cosa fai?",["Li accorci a fine inverno","Li leghi tutti verso terra","Lo concimi, così si irrobustiscono"],"Una potatura leggera a fine inverno lo tiene in forma senza togliergli i fiori."),
    V("limone","Le spine sui rami del limone sono normali in molte varietà.",true,"Molti agrumi hanno spine. Non sono un difetto, solo un consiglio: guanti quando lo poti."),
    M("salvia","Quando si raccolgono le foglie di salvia più aromatiche?",["Poco prima della fioritura","Solo d’inverno, quando riposa","Quando sono già secche sulla pianta, pronte"],"Prima dei fiori la pianta ha il massimo degli oli nelle foglie. Poi li dirotta verso i semi."),
    V("salvia","La salvia vive per sempre senza bisogno di rinnovarla.",false,"Dopo qualche anno diventa legnosa e spoglia. Una talea ogni tanto la tiene giovane.")
  ]],
  m4:[[
    V("ficodindia","Al Nord, d’inverno, il fico d’India in vaso sta meglio al riparo dalla pioggia.",true,"Freddo e terra bagnata insieme sono il suo incubo. Sotto una tettoia, all’asciutto, regge molto meglio."),
    M("olivo","D’inverno, quanta acqua dai all’olivo in vaso?",["Poca, solo a terra asciutta","Come d’estate, non si sa mai","Niente fino ad aprile, per carattere"],"Riposa e beve poco, ma le radici in vaso non devono seccarsi del tutto."),
    V("olivo","Il vento freddo d’inverno fa più danni all’olivo in vaso se è esposto a nord.",true,"Il vento gelido secca foglie e rami. Un angolo riparato fa una grande differenza."),
    M(null,"Perché i vasi piccoli gelano prima di quelli grandi?",["Hanno meno terra a proteggere le radici","Sono più sfortunati, statisticamente","La plastica sottile attira il freddo"],"Poca terra si raffredda in fretta. Le radici nei vasi piccoli sono le prime a soffrire."),
    V(null,"D’inverno le piante mediterranee in vaso vanno concimate di più per scaldarle.",false,"Il concime non scalda: d’inverno non serve e resta nella terra. Si riprende in primavera.")
  ],[
    V("limone","D’inverno, in casa vicino a una finestra soleggiata, il limone può continuare a fiorire.",true,"Con abbastanza luce e un ambiente non troppo caldo, regala zagare anche a gennaio."),
    M("limone","In casa d’inverno il limone si riempie di insetti bianchi o di ragnatele sottili. Perché?",["Aria calda e secca: cocciniglia e ragnetto","Ha freddo e si copre di ragnatele","È normale, agli agrumi succede ogni inverno"],"Il riscaldamento crea il clima perfetto per questi parassiti. Fresco, luce e controlli frequenti."),
    V("salvia","D’inverno la salvia in vaso va portata in casa al caldo.",false,"La salvia comune regge il freddo. In casa al caldo si allunga e si indebolisce."),
    M("limone","Un telo per proteggere le piante dal gelo deve essere...",["Traspirante, come il tessuto non tessuto","Di plastica, ben chiuso, sigillato","Bagnato, così il gelo resta fuori"],"La plastica chiusa crea condensa e muffa. Il tessuto non tessuto protegge e lascia respirare."),
    V("salvia","La salvia comune resiste al freddo meglio del limone.",true,"La salvia regge diverse gelate, il limone soffre già intorno a zero gradi.")
  ]],
  // ---------- Zona 3 ----------
  j1:[[
    V("monstera","Più la monstera cresce, più le sue foglie fanno tagli e buchi.",true,"Le foglie giovani sono intere. Con l’età e la luce giusta arrivano i tagli che la rendono famosa."),
    M("monstera","Quanto spazio serve a una monstera adulta?",["Tanto: anche più di un metro","Uno scaffale piccolo, è discreta","Un barattolo, se le vuoi bene"],"In casa può diventare enorme. Meglio saperlo prima di metterla nell’angolo più stretto."),
    V("monstera","In natura la monstera fa frutti commestibili.",true,"Deliciosa non è un nome a caso: il frutto maturo è dolce. Acerbo invece irrita la bocca."),
    V("calathea","Molte calathee hanno la parte sotto delle foglie viola o rossastra.",true,"Sopra il disegno, sotto il colore. Girare una foglia di calathea è sempre una sorpresa."),
    M(null,"Che differenza c’è tra luce diretta e luce indiretta?",["Nella diretta i raggi toccano la pianta","Nessuna, sono due modi di dire","Indiretta vuol dire buio, in pratica"],"Se la pianta fa un’ombra netta, prende luce diretta. Se l’ombra è sfumata, è indiretta."),
    V("monstera","Le foglie della monstera vanno lucidate con l’olio per farle respirare.",false,"L’olio chiude i pori e attira polvere. Basta un panno umido.")
  ],[
    V("ficus","In natura il ficus elastica può diventare un albero enorme.",true,"Nelle foreste dell’Asia supera i 30 metri. In salotto per fortuna si accontenta di meno."),
    M("ficus","Il ficus ha foglie che si abbassano e perdono lucentezza, con la terra secca da tempo. Cosa fai?",["Lo annaffi a fondo","Lo sposti al buio, così si riposa","Lo poti, così beve meno"],"Foglie spente e cadenti con la terra secca: sete. Una bella annaffiata e torna lucido."),
    V("ficus","Il ficus elastica è innocuo per cani e gatti.",false,"Il suo lattice è irritante per gli animali. Meglio fuori dalla portata di zampe e denti."),
    M("ficus","Come si fa un nuovo ficus elastica?",["Con una talea di punta o una margotta","Seminando le foglie cadute","Comprando un ficus e parlandogli tanto"],"La margotta fa radicare un ramo mentre è ancora attaccato alla pianta. Lento ma sicuro."),
    V("ficus","Le foglie grandi del ficus catturano più luce se sono pulite.",true,"Uno strato di polvere fa da tenda. Una passata con un panno umido ogni tanto è luce gratis.")
  ]],
  j2:[[
    V("felce","La felce di Boston è tra le felci più coltivate in casa.",true,"Fronde lunghe e arcuate che ricadono dal vaso. Bella e un po’ capricciosa con l’aria secca."),
    M("calathea","Che umidità ama la calathea?",["Alta, come in una foresta tropicale","Bassissima, come nel deserto","Non le importa, è una che si adatta"],"Viene dal sottobosco umido. In casa d’inverno l’aria è un deserto, e lei lo fa capire."),
    V("felce","La felce si annaffia solo quando la terra è secca da giorni.",false,"Vuole la terra sempre appena umida. Se si secca del tutto, perde fogliette a pioggia."),
    M("calathea","D’inverno un umidificatore in casa aiuta soprattutto...",["Le piante tropicali","Le piante grasse, che soffrono la sete","Nessuna: le piante l’umidità la odiano"],"Calathea, felci e maranta lo adorano. I cactus non se ne accorgono nemmeno."),
    V("calathea","Un sottovaso con ghiaia e acqua, senza che il vaso tocchi l’acqua, alza un po’ l’umidità.",true,"L’acqua evapora intorno alla pianta e le radici restano asciutte. Un piccolo microclima."),
    M("felce","Come si chiamano le fronde nuove della felce che si srotolano a spirale?",["Pastorali, come il bastone dei pastori","Bulbi, perché nascono arrotolati","Fiori, che si aprono a spirale"],"Sembrano il ricciolo di un violino o il bastone di un pastore. Si srotolano piano piano.")
  ],[
    V("tillandsia","La tillandsia ha bisogno di luce: al buio non sopravvive a lungo.",true,"Vive d’aria, non di buio. Le serve luce intensa ma indiretta."),
    M("tillandsia","In casa, ogni quanto si bagna la tillandsia?",["Una o due volte a settimana","Una volta all’anno, a Ferragosto","Mai: si nutre d’aria, l’ha detto il nome"],"Un bagno o una spruzzata abbondante, poi asciugatura veloce. D’estate e col riscaldamento, più spesso."),
    V("tillandsia","La tillandsia si attacca a un legno con la colla a caldo bollente, senza problemi.",false,"La colla bollente brucia la base. Meglio un filo, o una colla adatta, e solo sulla base."),
    M("tillandsia","Perché la tillandsia si chiama pianta dell’aria?",["Vive senza terra","Perché vola via se apri la finestra","Perché è fatta d’aria, come le promesse"],"Con le sue squame cattura umidità e polvere nutriente. La terra non le serve."),
    V("tillandsia","Esistono tillandsie verdi, che vogliono più umidità di quelle argentate.",true,"Le argentate vengono da posti secchi, le verdi da foreste umide. Il colore è un indizio.")
  ]],
  j3:[[
    V("orchidea","La phalaenopsis è l’orchidea più comune nelle case.",true,"È quella del supermercato, con i fiori a farfalla. Tra le orchidee è la più facile."),
    M("orchidea","Quanta luce vuole la phalaenopsis?",["Luce intensa ma indiretta","Sole pieno di mezzogiorno, d’estate","Buio, come in una grotta umida"],"In natura vive all’ombra luminosa degli alberi. Il sole diretto le brucia le foglie."),
    V("orchidea","L’orchidea va annaffiata ogni giorno con un bicchiere d’acqua.",false,"Si annaffia quando le radici sono argentate, di solito una volta a settimana. Ogni giorno le fa marcire."),
    M("monstera","Come si fa una talea di monstera?",["Con un pezzo di fusto con un nodo","Con una foglia sola, la più bella","Con un buco della foglia, ritagliato"],"Senza nodo non nascono radici né foglie nuove. Il nodo è il motore della talea."),
    V("monstera","Le radici aeree della monstera si possono infilare nel vaso.",true,"Se arrivano alla terra si trasformano in radici normali e aiutano la pianta a bere.")
  ],[
    V("tillandsia","Una pianta epifita ruba nutrimento all’albero su cui vive.",false,"Lo usa solo come appoggio, senza fargli male. Chi ruba si chiama parassita: è un’altra cosa."),
    M("ficus","Perché il ficus elastica si chiama così?",["Dal suo lattice si ricavava gomma","Perché i rami si allungano come elastici","Perché le foglie sono morbide e si piegano"],"In inglese è la rubber plant, la pianta della gomma. Il lattice veniva usato davvero."),
    V("tillandsia","In natura alcune tillandsie crescono anche sui fili della luce.",true,"Non hanno bisogno di terra né di alberi: basta un appoggio. Anche un filo elettrico."),
    M("tillandsia","La tillandsia appesa al muro con un filo di rame...",["Rischia: il rame è tossico per lei","Sta benissimo, il rame la nutre","Diventa color rame, molto elegante"],"Il rame la avvelena lentamente. Meglio filo di nylon, spago o un supporto di legno."),
    V("ficus","Il ficus elastica è parente del fico che si mangia.",true,"Stesso genere, Ficus. Cugini lontani: uno fa i fichi, l’altro foglie lucide.")
  ]],
  j4:[[
    M("orchidea","Quanto durano i fiori della phalaenopsis?",["Settimane, a volte anche due o tre mesi","Un giorno solo, come una farfalla","Dieci anni, se le vuoi bene"],"È uno dei motivi del suo successo: una fioritura dura tantissimo."),
    V("felce","Le felci esistevano già ai tempi dei dinosauri.",true,"Sono tra le piante più antiche. I dinosauri ci passeggiavano in mezzo."),
    V("orchidea","Un’orchidea in fiore va messa al sole pieno per farli durare di più.",false,"Al sole i fiori appassiscono prima e le foglie si scottano. Luce indiretta e fresco li fanno durare."),
    M("calathea","Come si puliscono le foglie della calathea?",["Con un panno morbido e acqua","Con l’alcol, così disinfetti","Con la cera per mobili, per farle brillare"],"Le foglie sono delicate: niente prodotti, solo un panno umido e tanta gentilezza."),
    V("felce","La felce fa semi come le altre piante.",false,"Si riproduce con le spore, quei puntini marroni sotto le fronde. Niente fiori, niente semi.")
  ],[
    V("tillandsia","Un figlio della tillandsia si può lasciare attaccato alla madre: insieme formano un ciuffo.",true,"Lasciandoli tutti, col tempo si forma una palla di tillandsie. Bellissima."),
    M("ficus","Ogni quanto si rinvasa un ficus elastica adulto?",["Ogni due o tre anni, in primavera","Ogni mese, così ha sempre terra fresca","Mai: più è stretto, più è contento"],"Cresce piano e ama stare un po’ stretto. Quando le radici escono dai fori, è ora."),
    V("ficus","D’inverno il ficus vuole meno concime, o nessuno.",true,"Con poca luce cresce piano: il concime resterebbe nella terra. Si riprende in primavera."),
    M("tillandsia","Dopo aver fatto i figli, la tillandsia madre...",["Piano piano si secca: ha finito il suo ciclo","Rifiorisce ogni mese, più forte","Diventa un albero, con il tempo"],"Fiorisce una volta, fa i figli e poi lascia il posto. I figli continuano la storia."),
    V("tillandsia","Il fiore della tillandsia può durare settimane.",true,"Una volta sola nella vita, ma fa le cose con calma."),
    M("ficus","Lontano dalla finestra, il ficus fa foglie nuove piccole e distanziate. Cosa gli manca?",["Luce","Acqua salata","Un altro ficus per compagnia"],"Con poca luce si allunga e risparmia sulle foglie. Più vicino alla finestra torna compatto.")
  ]],
  // ---------- Zona 4 ----------
  f1:[[
    V("geranio","Se i gerani di fronte fioriscono più dei tuoi, può darsi che prendano solo più sole.",true,"Il sole fa metà del lavoro. Poi ci sono il concime e i fiori secchi da togliere, ma quelli dal tuo balcone non si vedono."),
    V("geranio","I gerani dei balconi vengono in gran parte dal Sudafrica.",true,"Da lì viene la loro resistenza al sole e alla sete. In Italia si sono trovati benissimo."),
    M("petunia","Quante ore di sole vuole la petunia?",["Almeno 5-6","Una, di prima mattina","Nessuna: preferisce l’ombra"],"Più sole prende, più fiori fa. All’ombra fa foglie e aspetta."),
    V("ortensia","L’ortensia ama una terra fresca e sempre un po’ umida.",true,"Il suo nome dice acqua. Terra secca e sole forte la fanno svenire."),
    M("ortensia","Sul balcone esposto a est, il sole arriva...",["Al mattino","Solo la sera, al tramonto","Mai, né sole né luce"],"Il sole sorge a est: luce del mattino, più morbida. Perfetta per l’ortensia."),
    V("petunia","D’estate le petunie al sole pieno vanno annaffiate spesso.",true,"Foglie tenere e tanti fiori: bevono parecchio. Con il caldo, anche ogni giorno."),
    V("geranio","D’inverno i gerani in casa senza luce fioriscono di continuo.",false,"Senza luce si allungano e smettono di fiorire. Al massimo resistono, aspettando la primavera.")
  ],[
    V("bouganville","La bouganville viene dal Sud America.",true,"Dal Brasile, soprattutto. Per questo ama il caldo e teme il gelo."),
    M("bouganville","La bouganville ha le spine?",["Sì, sui rami: meglio i guanti","No, mai, è tutta morbida","Solo di notte, per difendersi"],"Le spine la aiutano ad arrampicarsi. Per potarla, guanti robusti."),
    V("ortensia","Le ortensie a pannocchia sopportano più sole di quelle comuni.",true,"Le paniculata, con i fiori a cono, reggono il sole meglio delle classiche a palla."),
    M("geranio","Il balcone esposto a ovest prende...",["Il sole caldo del pomeriggio","Solo il sole gentile del mattino","Mai sole diretto, solo riflessi"],"Il sole del pomeriggio è il più caldo. Gerani e bouganville ringraziano, l’ortensia meno."),
    V("ortensia","L’ortensia in vaso soffre il caldo più di quella in piena terra.",true,"Poca terra si scalda e si asciuga in fretta. In vaso serve più attenzione all’acqua."),
    V("bouganville","La bouganville fiorisce bene anche in un angolo d’ombra.",false,"Senza sole pieno fa foglie e niente brattee. È una pianta da sole che spacca.")
  ]],
  f2:[[
    M("petunia","Dopo un temporale i fiori della petunia sono appiccicosi e rovinati. Cosa fai?",["Togli quelli rovinati","La porti in casa per sempre, traumatizzata","Li asciughi uno a uno col phon"],"I fiori sono delicati, la pianta no. Pulita dai fiori rovinati, riparte in pochi giorni."),
    V("geranio","Se curato, il geranio fiorisce dalla primavera all’autunno.",true,"Sole, poca acqua ma regolare e fiori secchi tolti: mesi di colore."),
    V(null,"Più concime dai, più fiori ottieni, senza limiti.",false,"Il troppo concime brucia le radici e fa solo foglie. Si segue la dose della confezione."),
    M("geranio","Ogni quanto si concima il geranio in piena fioritura?",["Ogni 1-2 settimane","Ogni giorno, a manciate, per incoraggiarlo","Mai: il concime brucia le radici"],"Fiorisce tanto e consuma tanto. Un concime per fioriture, a dose giusta, lo tiene in forma."),
    V("petunia","Le petunie si cimano per farle più folte.",true,"Accorciando le punte, la pianta ramifica e fa più fiori. Vale anche a metà estate.")
  ],[
    V("ortensia","Il nome scientifico dell’ortensia, Hydrangea, significa più o meno vaso d’acqua.",true,"Dal greco: acqua e vaso. Più chiaro di così."),
    M("ortensia","Che acqua preferisce l’ortensia?",["Poco calcarea, meglio piovana","Salata, come quella del mare","Gassata, per le bollicine"],"Il calcare alza il pH della terra e cambia il colore dei fiori. La piovana è la sua preferita."),
    V("bouganville","Le brattee colorate della bouganville cadono dopo qualche settimana e ne arrivano di nuove.",true,"Fiorisce a ondate: una ondata cade, la successiva arriva. Sotto la pianta si fa un tappeto colorato."),
    M("ortensia","L’ortensia ha i bordi delle foglie bruciati e la terra secca. Cosa è successo?",["Sete e sole troppo forte","Troppa acqua, le radici sono marce","Freddo improvviso durante la notte"],"Terra secca e sole forte insieme: i bordi sono i primi a cedere."),
    V("bouganville","La bouganville in vaso fiorisce meglio in un vaso non troppo grande.",true,"Un po’ stretta mette le energie nei fiori invece che nelle radici.")
  ]],
  f3:[[
    V("ortensia","In terra acida le ortensie rosa tendono al blu o al viola.",true,"Il colore dipende dall’alluminio che riescono ad assorbire, e in terra acida ne assorbono di più."),
    M("ortensia","Per avere un’ortensia rosa, la terra deve essere...",["Neutra o calcarea","Acida, come per le azalee","Sabbia di mare, ben lavata"],"In terra calcarea l’alluminio resta bloccato e il fiore resta rosa."),
    V("bouganville","Il nome della bouganville viene da un esploratore francese.",true,"Louis Antoine de Bougainville, che girò il mondo nel Settecento. La pianta è il suo souvenir più famoso."),
    M("bouganville","Perché le brattee della bouganville sono così colorate?",["Per attirare gli impollinatori","Per spaventare i gatti del vicino","Per caso: i colori non servono a niente"],"I fiori veri sono minuscoli: le brattee fanno da insegna luminosa."),
    V("ortensia","Esistono ortensie metà blu e metà rosa.",true,"Se la terra cambia da un lato all’altro della pianta, anche i fiori cambiano. Un capolavoro di chimica.")
  ],[
    V("petunia","Esistono petunie quasi nere.",true,"Selezionate negli ultimi anni: viola scurissimo, quasi nero. Fanno sempre effetto."),
    M("petunia","Che forma hanno i fiori della petunia?",["Una trombetta","Una stella marina, a cinque punte","Una spiga lunga, come la lavanda"],"Un tubo che si apre a imbuto. Perfetta per farfalle e insetti dalla lingua lunga."),
    V("geranio","I fiori del geranio possono essere solo rossi.",false,"Rossi, rosa, bianchi, viola, aranciati, a due colori. Il rosso è solo il più famoso."),
    M("geranio","Sotto le foglie del geranio compaiono pustole arancioni polverose. Cosa sono?",["Ruggine, un fungo","Polline caduto dai fiori vicini","Il colore normale delle foglie adulte"],"La ruggine ama l’umido. Foglie colpite via, e acqua alla terra invece che sulle foglie."),
    V("petunia","Alcune petunie profumano, soprattutto la sera.",true,"Il profumo serale attira le falene notturne. Non tutte le varietà, ma molte.")
  ]],
  f4:[[
    M("geranio","Quanto lunga una talea di geranio?",["10-15 centimetri, senza le foglie in basso","Un metro, così parte già grande","Un petalo, se è bello carnoso"],"Un rametto sano, senza fiori, con le foglie solo in cima. Radica in poche settimane."),
    V("ortensia","D’inverno i rami dell’ortensia sembrano secchi, ma hanno già le gemme dei fiori.",true,"Per questo non si tagliano a caso: dentro quelle gemme c’è la fioritura dell’anno dopo."),
    V("bouganville","La bouganville si pota dopo una fioritura per farla rifiorire.",true,"Accorciando i rami fioriti, ne spuntano di nuovi che fioriranno. Una ricarica."),
    M("geranio","Prima di piantarle, le talee di geranio...",["Si lasciano asciugare qualche ora","Si mettono a bagno nel latte una notte","Si incollano a un bastoncino"],"Il taglio si asciuga e si chiude: così in terra marcisce meno."),
    V("geranio","Il geranio a riposo d’inverno va concimato ogni settimana.",false,"A riposo non cresce e non consuma. Il concime si riprende in primavera.")
  ],[
    M("petunia","A settembre le petunie sono stanche e spoglie. Cosa fai?",["Le accorci a metà e le concimi","Le annaffi il triplo, hanno sete di fine estate","Niente: aspetti che muoiano in pace"],"Una potatura e un po’ di concime regalano spesso un’ultima fioritura prima del freddo."),
    V("bouganville","Al Sud, la bouganville in piena terra può stare fuori tutto l’anno.",true,"Dove non gela, diventa un muro di colore. Al Nord serve riparo d’inverno."),
    M("bouganville","Il gelo ha bruciato le punte della bouganville. Cosa fai?",["Aspetti la primavera, poi tagli il secco","Tagli subito tutto a terra, via il dente","La annaffi tanto, così si scalda"],"Le parti bruciate proteggono quelle sotto. In primavera si vede cosa è vivo e si taglia il resto."),
    V("ortensia","D’inverno l’ortensia in vaso va tenuta al caldo in casa.",false,"Ha bisogno del freddo per riposare e fiorire. Fuori, al riparo dal gelo forte."),
    M("bouganville","Quale di queste piante da balcone sopporta peggio il gelo?",["La bouganville","L’ortensia","La lavanda"],"Ortensia e lavanda reggono il freddo. La bouganville no: viene dal caldo.")
  ]],
  // ---------- Zona 5 ----------
  c1:[[
    V("dionea","Con una dionea sul balcone gli insetti spariscono in pochi giorni.",false,"Magari. Ogni trappola digerisce un insetto per una settimana o più: il personale lavora con calma."),
    V("dionea","Dentro la trappola della dionea ci sono dei peli sensibili.",true,"Sono i grilletti: quando un insetto li tocca, la trappola si prepara a scattare."),
    M("dionea","Cosa hanno sui bordi le trappole della dionea?",["Ciglia che si incrociano come sbarre","Denti veri, piccoli ma affilati","Ventose, come i tentacoli di un polpo"],"Quando la trappola si chiude, le ciglia si intrecciano e l’insetto resta in gabbia."),
    V("dionea","La dionea può mangiare un insetto più grande della trappola.",false,"Se la preda sporge, la trappola non si sigilla e marcisce. Meglio prede piccole."),
    M("dionea","Una trappola della dionea cattura un pezzetto di formaggio. Cosa succede?",["Rischia di marcire e annerire","Lo digerisce benissimo, ama il formaggio","Diventa più forte, è un cibo proteico"],"Non è fatta per i formaggi: il cibo sbagliato fa marcire la trappola."),
    V("dionea","In natura la dionea è una specie protetta.",true,"Vive in un’area piccola e minacciata. Raccoglierla in natura è vietato: si compra coltivata."),
    M("dionea","Quanto vive una dionea curata bene?",["Anni, anche decenni","Una stagione, poi va ricomprata","Una settimana, se va bene"],"Con letargo, luce e acqua giusta può accompagnarti per tantissimo tempo.")
  ],[
    V("drosera","La drosera in italiano si chiama anche rosolida o erba della rugiada.",true,"Le goccioline sembrano rugiada che non evapora mai. Il nome viene da lì."),
    M("sarracenia","Che forma hanno le foglie della sarracenia?",["A tromba o a imbuto","A pallina, come una bacca","A fiore di carta, ripiegate"],"Lunghe trombe che salgono dalla terra. Dentro, una scivolata senza ritorno."),
    V("nepenthes","Alcune nepenthes giganti catturano anche piccoli animali, non solo insetti.",true,"Le specie più grandi hanno anfore capaci di intrappolare persino qualche piccolo roditore."),
    M("drosera","Come possono essere le foglie della drosera?",["Rotonde, a spatola o sottili, secondo la specie","Solo quadrate, è una regola","Senza tentacoli, lisce come quelle del basilico"],"Esistono centinaia di drosere, con forme diversissime. I tentacoli appiccicosi ce li hanno tutte."),
    V("sarracenia","Le sarracenie vengono dal Nord America.",true,"Dalle paludi degli Stati Uniti e del Canada. Per questo reggono anche un po’ di freddo.")
  ]],
  c2:[[
    V("dionea","Per le carnivore va bene l’acqua minerale in bottiglia.",false,"Contiene sali minerali, proprio quelli che le fanno soffrire. Serve acqua piovana, demineralizzata o di osmosi."),
    M("sarracenia","D’estate quanto beve la sarracenia?",["Tanto: la torba resta bagnata","Pochissimo, come una grassa","Niente: beve solo gli insetti"],"Al sole e al caldo beve tantissimo. Il sottovaso con acqua la tiene al sicuro."),
    V("drosera","La drosera ama un’aria più umida di quella che c’è di solito in casa.",true,"Con l’aria secca le goccioline si riducono. Un terrario aperto o un sottovaso con acqua aiutano."),
    M("dionea","Dove raccogli l’acqua piovana per le carnivore?",["In un contenitore pulito, non dalle grondaie","Dalle pozzanghere, che è gratis","Dalla fontana del parco, fresca"],"Le grondaie di metallo e i tetti sporchi aggiungono proprio i minerali che vuoi evitare."),
    V("drosera","L’acqua che produce il condizionatore si può usare per le carnivore.",true,"È acqua di condensa, quasi senza sali. Basta che il contenitore sia pulito.")
  ],[
    M("nepenthes","Come si annaffia la nepenthes?",["Dall’alto, con la terra umida ma non a bagno","Lasciandola nel sottovaso sempre pieno","Riempiendo le anfore con l’annaffiatoio"],"A differenza della dionea, non vuole i piedi a mollo. Terra umida e drenaggio."),
    V("nepenthes","Le anfore della nepenthes nascono sulla punta di un viticcio, in fondo alla foglia.",true,"La foglia si allunga in un filo, e in cima al filo si gonfia l’anfora."),
    V("nepenthes","La nepenthes viene dal Nord America, come la sarracenia.",false,"Viene dall’Asia tropicale: Borneo, Sumatra e dintorni. Per questo ama caldo e umidità."),
    M("nepenthes","Le anfore basse e quelle alte della nepenthes...",["Spesso hanno forme diverse","Sono identiche, fatte in serie","Quelle alte non esistono, è un mito"],"Le basse sono tozze e catturano chi cammina, le alte sono slanciate e catturano chi vola."),
    V("nepenthes","Toccare l’interno di un’anfora per gioco può rovinarla.",true,"Le pareti hanno uno strato scivoloso e delicato. Si guarda, non si tocca.")
  ]],
  c3:[[
    M("sarracenia","Al sole pieno le sarracenie diventano...",["Più colorate, con venature rosse","Bianche, come se si scolorissero","Trasparenti, per non farsi vedere"],"Il sole accende i colori delle trombe. All’ombra restano verdi e molli."),
    V("dionea","In casa dietro un vetro, senza sole diretto, la dionea cresce benissimo.",false,"Le serve sole diretto, possibilmente all’aperto. In casa senza sole si allunga e si indebolisce."),
    V("sarracenia","La sarracenia vuole almeno qualche ora di sole diretto al giorno.",true,"Più sole prende, più trombe dritte e colorate fa."),
    M("dionea","Dove sta meglio la dionea d’estate?",["Fuori, in pieno sole","In bagno, per l’umidità","Nell’armadio, al fresco e al buio"],"All’aperto prende sole, caccia da sola e si prepara al letargo."),
    M("dionea","Perché le carnivore tenute in casa spesso deludono?",["Poca luce: vogliono molto sole","Troppi insetti: fanno indigestione","Troppa musica: non riescono a dormire"],"La finestra di casa dà molta meno luce di quanto sembri. Per molte carnivore non basta.")
  ],[
    V("drosera","La drosera cattura anche moscerini molto piccoli.",true,"È un’ottima alleata contro i moscerini del terriccio delle altre piante."),
    M("nepenthes","La nepenthes vicino a una finestra esposta a est...",["Prende il sole morbido del mattino: le piace","Muore in pochi giorni, troppa luce","Diventa blu, per via del sole"],"Il sole del mattino è delicato: luce intensa senza bruciature. Una buona posizione."),
    V("drosera","Le goccioline della drosera sono acqua di pioggia.",false,"Sono una colla dolce prodotta dalla pianta. Attira gli insetti e li tiene fermi."),
    M("drosera","Drosera senza goccioline da giorni, in pieno sole e con la torba secca. Cosa fai?",["Riporti la torba a umida","La metti al buio per qualche giorno","La concimi per farla ripartire"],"Torba secca: niente colla. Con l’acqua giusta le goccioline tornano in pochi giorni."),
    V("nepenthes","Dietro una tenda leggera, in casa, la nepenthes può stare bene.",true,"Luce intensa ma filtrata, aria non troppo secca: per molte nepenthes è un buon compromesso.")
  ]],
  c4:[[
    M("dionea","Quanto freddo serve alla dionea in letargo?",["Fresco, più o meno tra 0 e 10 gradi","Più di 25 gradi, come in estate","Meno 30, come in Siberia"],"Un inverno fresco ma senza gelo forte: è il suo segnale di riposo."),
    V("sarracenia","In letargo la sarracenia si annaffia meno, ma la torba non deve seccarsi.",true,"Riposa, non muore di sete. Torba appena umida fino alla primavera."),
    V("dionea","Se salta il letargo per un anno, la dionea diventa più forte.",false,"Senza riposo si consuma e si indebolisce. Dopo uno o due anni così, spesso muore."),
    M("drosera","D’inverno le drosere tropicali, come la capensis...",["Non vanno in letargo: caldo e luce","Vanno messe in frigo, come le altre","Perdono tutto e muoiono, poverine"],"Non tutte le carnivore riposano. La capensis continua tutto l’anno, basta luce e calore."),
    V("dionea","La dionea si concima con il concime liquido delle piante verdi.",false,"Il concime normale le brucia le radici. Si nutre da sola con gli insetti.")
  ],[
    V("sarracenia","In primavera la sarracenia si può dividere per ottenere più piante.",true,"Il rizoma si taglia in pezzi, ognuno con qualche tromba e qualche radice. Torba nuova e via."),
    M("dionea","Che torba vuole la dionea?",["Torba bionda acida, senza concime","Terriccio per gerani, già concimato","Sabbia di mare, ben lavata"],"Torba pura o con perlite, senza concimi aggiunti. Esattamente il contrario di un terriccio normale."),
    V("nepenthes","La nepenthes cresce meglio in un vaso pieno di torba pressata.",false,"Le radici vogliono aria. La torba pressata le soffoca: meglio un mix arioso."),
    M("dionea","Ogni quanto si rinvasa la dionea?",["Ogni uno o due anni","Ogni settimana, la torba si stanca","Mai, per nessun motivo al mondo"],"La torba col tempo si compatta e si acidifica troppo. Un cambio ogni tanto la rinfresca."),
    V("drosera","Per la drosera i vasi di plastica vanno bene.",true,"Non rilasciano sali e tengono la torba umida. Sono la scelta più comune per le carnivore.")
  ]],
  // ---------- Zona 6 ----------
  d1:[[
    M(null,"Ti portano una pianta con le foglie gialle. Qual è la prima cosa da chiedere?",["Ogni quanto la annaffiano","Quanto l’hanno pagata","Se le parlano, e di cosa"],"Troppa acqua è la causa più comune. La risposta di solito è: pochissima, solo tutti i giorni."),
    M("calathea","Calathea con le foglie arrotolate al mattino e la terra asciutta da giorni. Prima mossa?",["Annaffiarla a fondo","Spostarla al sole, così si apre","Concimarla, è debole"],"Foglie arrotolate più terra secca vuol dire sete. Acqua giusta e poi si controlla l’umidità dell’aria."),
    M("monstera","Al mattino la monstera ha goccioline sulla punta delle foglie. Cosa vuol dire?",["Guttazione: ha acqua in abbondanza","Sta piangendo, qualcosa non va","Ha sete e cerca di bere l’aria"],"Le radici spingono acqua in più e la pianta la butta fuori dalle punte. Un segnale di terra molto bagnata."),
    V("spatifillo","Se lo spatifillo perde ogni tanto una foglia gialla in basso, di solito è ricambio normale.",true,"Le foglie vecchie lasciano il posto alle nuove. Si preoccupa chi ne vede tante insieme."),
    M("pothos","Pothos con macchie marroni e molli sulle foglie e terra fradicia. Diagnosi?",["Troppa acqua, forse un’infezione","Sete: le macchie sono foglie disidratate","Troppo sole: sono scottature"],"Macchie molli e terra bagnata vanno insieme. Si toglie l’acqua, si tolgono le foglie malate."),
    V("ficus","Un ficus che perde una foglia bassa al mese è in pericolo grave.",false,"Qualche foglia vecchia che cade è normale. Il pericolo è quando cadono tante foglie insieme, anche giovani.")
  ],[
    V("alocasia","L’alocasia viene dalle foreste tropicali dell’Asia.",true,"Caldo, umidità e luce filtrata dalle chiome degli alberi: è questo che cerca anche in casa."),
    M("alocasia","Che terra vuole l’alocasia?",["Ariosa e drenante","Pesante e argillosa, che tiene l’acqua","Nessuna: sta bene solo in acqua"],"Le piace l’umido ma odia il ristagno. Un terriccio leggero con corteccia o perlite."),
    V("alocasia","D’inverno l’alocasia vuole più acqua perché non cresce.",false,"Quando cresce poco beve poco. D’inverno si riduce l’acqua, altrimenti i tuberi marciscono."),
    M("alocasia","Come viene chiamata anche l’alocasia?",["Orecchie di elefante","Lingua di suocera","Pianta del denaro"],"Le sue foglie grandi a punta di freccia ricordano proprio le orecchie di un elefante."),
    V("alocasia","L’alocasia ama stare in pieno sole sul balcone.",false,"Il sole pieno le brucia le foglie. Luce intensa ma filtrata, e niente correnti.")
  ]],
  d2:[[
    M(null,"“Le do pochissima acqua, un bicchierino ogni mattina.” Cosa non va?",["È poca ogni volta, ma troppo spesso","Niente: poca e spesso è la regola","Il bicchierino, ci vuole la tazza"],"In superficie la terra non asciuga mai, e in fondo l’acqua nemmeno arriva. Meglio una bevuta a fondo, poi si aspetta."),
    M("orchidea","Orchidea con le radici argentate, foglie sode e fiori aperti. Cosa fai?",["La annaffi: argentato vuol dire asciutto","La lasci, i fiori bastano a idratarla","La metti in frigo, così dura di più"],"Radici argentate: hanno finito l’acqua. Anche in fiore, la sete è sete."),
    M("zamioculcas","Zamioculcas appena comprata: terra bagnata e coprivaso pieno d’acqua. Cosa fai?",["Svuoti il coprivaso e aspetti","Annaffi subito, per il trasloco","La metti al sole per asciugarla in fretta"],"Spesso al negozio la annaffiano troppo. Il primo regalo da farle è lasciarla asciugare."),
    V("basilico","Un basilico con la terra sempre bagnata può marcire alla base anche in piena estate.",true,"Beve tanto, ma non vuole stare a mollo. Il colletto marrone e molle è il segnale."),
    M("sansevieria","Sansevieria con foglie raggrinzite e sottili, terra secca da due mesi. Cosa fai?",["La annaffi a fondo una volta","La annaffi ogni giorno per recuperare il tempo perso","La rinvasi subito in terra bagnata"],"Le foglie sono la borraccia: vuota, si raggrinzisce. Una bevuta abbondante e pazienza."),
    V("spatifillo","L’acqua fredda di frigorifero non dà problemi alle piante tropicali.",false,"Lo shock freddo alle radici può far comparire macchie e far cadere foglie. Acqua a temperatura ambiente.")
  ],[
    M("fittonia","Dove sta bene la fittonia?",["Luce indiretta e aria umida","Sole pieno, per far brillare le venature","Al buio, così le venature si vedono meglio"],"Viene dal sottobosco della foresta: luce filtrata e tanta umidità."),
    V("fittonia","La fittonia è tossica per cani e gatti.",false,"È considerata sicura per gli animali. Una delle poche dive che non morde."),
    M("fittonia","La fittonia ha le foglie croccanti ai bordi. Cosa le manca?",["Umidità nell’aria","Sole diretto, almeno al mattino","Sale nell’acqua, come al mare"],"Bordi secchi e croccanti: l’aria è troppo secca. Un terrario o un sottovaso con acqua aiutano."),
    V("fittonia","La fittonia resta piccola e bassa.",true,"Cresce strisciando, a pochi centimetri da terra. Perfetta per terrari e davanzali."),
    M("fittonia","Quale di queste piante condivide con la fittonia l’amore per l’aria umida?",["La calathea","Il fico d’India","La lavanda"],"Calathea e fittonia vengono entrambe dal sottobosco tropicale. Fico d’India e lavanda vivono di secco.")
  ]],
  d3:[[
    M(null,"Ti giurano che la pianta sta in piena luce. Come fai a capire se è vero?",["Chiedi se lì si legge senza accendere la lampada","Ti fidi, la luce è una cosa soggettiva","Chiedi di che colore sono le tende"],"Se a mezzogiorno serve la lampada per leggere, per quasi tutte le piante è buio."),
    M("spatifillo","Spatifillo davanti a una finestra a sud: foglie giallastre e sbiadite. La causa?",["Troppo sole diretto","Troppo poca luce, si sta sbiadendo","Freddo, per via del vetro"],"Lo spatifillo vive in luce filtrata. Il sole pieno lo scolora e lo brucia."),
    V("calathea","Una calathea a due metri da una finestra a est, senza sole diretto, è in una buona posizione.",true,"Luce del mattino morbida e niente raggi sulle foglie: è quasi il suo posto ideale."),
    M("orchidea","D’estate, sul davanzale a sud, l’orchidea ha foglie giallo chiaro con macchie secche. Cosa fai?",["La sposti in luce indiretta","La annaffi di più, sta seccando","La concimi, le foglie sono affamate"],"Sono scottature. Spostata in luce filtrata, le foglie nuove torneranno verdi."),
    V("zamioculcas","Una zamioculcas abituata al buio, messa di colpo al sole pieno, può scottarsi.",true,"Ogni pianta va abituata ai cambi di luce un po’ alla volta. Anche le dure."),
    M("basilico","Quante ore al giorno si tiene accesa una lampada per piante?",["10-12 ore, poi buio","Cinque minuti, giusto per svegliarla","Sempre accesa, giorno e notte, senza pause"],"Le piante hanno bisogno anche del buio. Un timer rende tutto più facile.")
  ],[
    V("maranta","Molte marante hanno macchie scure lungo la venatura centrale delle foglie.",true,"Sembrano impronte di coniglio, infatti in inglese qualcuno la chiama così."),
    M("maranta","Che luce vuole la maranta?",["Luce indiretta, mai sole forte","Sole pieno, come le aromatiche","Buio completo, come i funghi"],"Il sole forte le cancella i disegni. Il buio la rende pallida e lunga."),
    V("maranta","La maranta è tossica per cani e gatti.",false,"È considerata sicura per gli animali. Un bel sollievo per chi ha un gatto curioso."),
    M("maranta","La maranta ha i fusti lunghi e cadenti. Cosa fai?",["Accorci i fusti: ricresce più folta","La butti, ormai si è sfilata","La metti al buio, così si ricompatta"],"Tagliando sopra un nodo, la pianta ramifica. E i pezzi tagliati diventano talee."),
    V("maranta","La maranta si può tenere in un vaso appeso, con i rami che ricadono.",true,"Crescendo i fusti si allargano e scendono. In un vaso appeso sta benissimo.")
  ]],
  d4:[[
    V(null,"Una pianta malata arrivata da fuori va tenuta per qualche settimana lontana dalle altre.",true,"Si chiama quarantena. Cocciniglie e ragnetti passano da un vaso all’altro senza chiedere permesso."),
    M("basilico","Il basilico ha buchi irregolari sulle foglie e c’è una lumachina sul vaso. Cosa fai?",["Togli a mano le lumache, la sera","Annaffi di più, così le scoraggi","Lo metti al buio, così non lo trovano"],"Escono di notte a mangiare. Un controllo con la torcia la sera e il problema si risolve."),
    V(null,"Il sapone molle potassico si usa contro afidi e cocciniglie.",true,"Scioglie lo strato protettivo degli insetti. Si diluisce bene e si prova prima su una foglia."),
    M("spatifillo","Piccole mosche bianche si alzano in volo quando tocchi la pianta. Chi sono?",["Aleurodidi, le mosche bianche","Moscerini della frutta, in trasferta","Farfalle appena nate, molto timide"],"Vivono sotto le foglie e succhiano la linfa. Trappole gialle adesive e controlli frequenti."),
    V("calathea","L’olio di neem si usa come rimedio contro diversi insetti delle piante.",true,"Viene dai semi di un albero indiano. Si usa diluito e lontano dal sole forte."),
    M("felce","Prima di portare a casa una pianta nuova conviene...",["Controllarla bene, anche sotto le foglie","Non guardarla troppo, porta sfortuna","Annaffiarla al negozio, così parte carica"],"Molti parassiti arrivano con le piante nuove. Qualche giorno in isolamento è prudenza.")
  ],[
    V("begonia","La begonia maculata fa fiori bianchi, a volte rosati.",true,"Grappoli di fiori pendenti, delicati. Bonus oltre ai pois."),
    M("begonia","Come cresce la begonia maculata?",["Con fusti dritti, come piccoli bambù","Strisciando a terra, come l’edera","Sott’acqua, come una pianta d’acquario"],"Si chiama begonia a canna: fusti eretti con nodi, da cui partono le foglie."),
    V("begonia","La begonia maculata ama la terra fradicia.",false,"Ama l’umido nell’aria, ma con la terra fradicia le canne marciscono alla base."),
    M("begonia","La begonia maculata è troppo alta e spoglia in basso. Cosa fai?",["Accorci le canne: ricacciano da sotto","La lasci crescere fino al soffitto","La pieghi, così si ramifica"],"Tagliando sopra un nodo, spuntano getti nuovi più in basso. E le punte diventano talee."),
    V("begonia","I pois argentati della begonia maculata si cancellano se li tocchi.",false,"Sono nel disegno della foglia, non sopra. Toccarli non li rovina, ma le foglie meglio non maneggiarle troppo.")
  ]],
  // ---------- Zona 7 ----------
  g1:[[
    M("geranio","Parti per tre settimane a luglio, e i vasi del balcone prendono il sole fino a sera. Cosa fai prima?",["Li raggruppi in un punto all’ombra","Li metti in fila al sole, ben distanziati","Li concimi, così hanno le provviste"],"Vicini e all’ombra si asciugano molto più piano. Il concime a una pianta che ha sete brucia le radici."),
    V("olivo","Un olivo in un vaso grande sopporta la tua assenza meglio di una petunia in una ciotola.",true,"Più terra vuol dire più acqua di scorta, e l’olivo ne usa poca. La ciotola al sole si asciuga in un giorno o due."),
    M("olivo","Olivo in vaso su un balcone a nord, all’ombra del palazzo di fronte. Cosa ti aspetti?",["Crescita lenta, rami lunghi, niente fiori","Tante olive, per il fresco","Che diventi più compatto e ordinato"],"Senza sole l’olivo sopravvive, ma non fa quello per cui lo hai preso."),
    V("lavanda","Lavanda e rosmarino nello stesso vaso con un’ortensia vanno d’accordo.",false,"L’ortensia vuole terra sempre umida, lavanda e rosmarino la vogliono asciutta. Qualcuno soffrirà di sicuro."),
    M("bouganville","Bouganville tenuta in casa d’inverno vicino al vetro: a marzo fa getti lunghi e pallidi. Perché?",["Poca luce e troppo caldo","Troppo freddo vicino al vetro","Troppo concime per fioriture"],"Al caldo vuole crescere, ma la luce non basta. Ne escono rami molli: in primavera si accorciano."),
    V("geranio","In una veranda luminosa e tiepida, un geranio può restare in fiore anche d’inverno.",true,"Con luce e temperature miti continua a fiorire, a ritmo più lento."),
    M("rosmarino","Rosmarino spostato all’ombra perché prendeva troppo sole: dopo un mese è pallido e molle. Cosa fai?",["Lo riporti al sole, piano piano","Lo metti ancora più all’ombra","Lo annaffi di più, è molle per la sete"],"Il rosmarino vive di sole pieno: è l’ombra che lo ha indebolito. Torna al sole per gradi, così non si scotta.")
  ],[
    V("echeveria","L’echeveria viene soprattutto dal Messico.",true,"Da altopiani assolati e secchi. Per questo vuole luce forte e poca acqua."),
    M("echeveria","Che vaso per l’echeveria?",["Piccolo, con i fori, meglio di terracotta","Grande e senza fori, così non si sporca","Una tazza di vetro chiusa, come un terrario"],"Poca terra asciuga in fretta: proprio quello che serve a una succulenta."),
    V("echeveria","D’inverno l’echeveria va annaffiata come d’estate.",false,"D’inverno riposa: pochissima acqua, a volte quasi niente. L’acqua invernale è la sua trappola."),
    M("echeveria","Le foglie basse dell’echeveria seccano una dopo l’altra, le altre stanno bene. È grave?",["No: è normale, cresce dal centro","Sì, sta morendo dal basso","Sì, vuole più concime per le foglie"],"Le foglie vecchie in basso si svuotano e seccano. Finché il centro è sodo, va tutto bene."),
    V("echeveria","L’echeveria fa fiori su lunghi steli che partono dalla rosetta.",true,"Steli arcuati con campanelle arancio o rosa. Un regalo inaspettato da una pianta così compatta.")
  ]],
  g2:[[
    M(null,"Stai via tre settimane e nessuno passa ad annaffiare. Chi se la cava meglio?",["La zamioculcas","La menta","Lo spatifillo"],"Ha le scorte nei rizomi. Menta e spatifillo dopo una settimana sono già sdraiati."),
    V(null,"Prima di partire conviene lasciare il sottovaso pieno a tutte, così stanno tranquille.",false,"Quasi tutte ci marciscono. Va bene solo per chi vive nell’acqua, come le carnivore di palude."),
    M("sansevieria","Hai annaffiato la sansevieria tre giorni fa e fra un’ora parti. Le dai ancora un po’ d’acqua?",["No: tre settimane per lei sono normali","Sì, un bicchiere per ogni settimana via","Sì, e le lasci il sottovaso pieno"],"Con la terra ancora umida un altro bicchiere fa solo danni. Al ritorno la trovi com’era."),
    M("lavanda","Lavanda in balconiera con le petunie, annaffiata ogni giorno: si secca al centro. Perché?",["Troppa acqua per lei","Troppo poca acqua, la rubano le petunie","Troppo sole, al centro si concentra"],"Vicine di vaso con bisogni opposti: una delle due soffre per forza. Meglio vasi separati."),
    V("ficodindia","Fico d’India con le pale raggrinzite a fine inverno: va annaffiato subito e tanto, anche se fa ancora freddo.",false,"Con il freddo l’acqua lo fa marcire. Si aspetta il caldo stabile, poi si riprende ad annaffiare piano."),
    M("limone","Limone in vaso con la terra sempre umida e le foglie che ingialliscono dal centro della chioma. Prima mossa?",["Controllare il drenaggio","Annaffiare di più, la chioma è secca","Concimare forte, gli manca il ferro"],"Radici sempre bagnate non respirano e non nutrono le foglie. Prima l’acqua, poi il resto."),
    V("sansevieria","Una sansevieria in un vaso di ceramica smaltata senza fori è un rischio.",true,"L’acqua in più non ha via d’uscita. Per una pianta che odia il ristagno, è una trappola."),
    M("salvia","Salvia in un vaso piccolo ad agosto: foglie molli ogni pomeriggio, ma la sera si riprende e la terra è umida. Cosa fai?",["Niente: è il caldo, non la sete","La annaffi il doppio, anche di pomeriggio","La poti a metà, così beve meno"],"Se la terra è umida e la sera si riprende, è solo calore. Altra acqua la farebbe marcire.")
  ],[
    V("haworthia","L’haworthia viene dal Sudafrica.",true,"Da zone secche, spesso all’ombra di sassi e cespugli. Per questo tollera meno luce di altre grasse."),
    M("haworthia","Che terriccio per l’haworthia?",["Per succulente, con sabbia o pomice","Torba bagnata, come per le carnivore","Terra di giardino pesante, ben pressata"],"Drenaggio prima di tutto. La torba bagnata è la via più breve per il marciume."),
    V("haworthia","D’estate l’haworthia vuole il sole pieno di mezzogiorno.",false,"Preferisce luce intensa ma filtrata. Il sole forte la arrossa e le secca le punte."),
    M("haworthia","Le foglie dell’haworthia diventano molli e trasparenti alla base. Cosa vuol dire?",["Troppa acqua: rischio marciume","Ha sete e si sta svuotando","Sta per fiorire, si prepara"],"Molle e traslucido alla base è il segnale classico dell’acqua in eccesso. Subito all’asciutto."),
    V("haworthia","Molte haworthie hanno sulle foglie puntini o righe bianche in rilievo.",true,"Sembrano decorate a mano. L’haworthia zebrata è la più famosa.")
  ]],
  g3:[[
    M(null,"La sera prima di partire trovi la cocciniglia su una pianta. Cosa fai?",["La pulisci e la metti lontana dalle altre","La metti in mezzo alle altre, che la controllino","Niente, al ritorno sarà passata"],"In tre settimane la cocciniglia fa il giro di tutti i vasi. Cotton fioc e alcol, anche con la valigia aperta."),
    V(null,"Mentre sei via puoi chiudere una pianta grassa in un sacchetto di plastica, così resta umida.",false,"Il sacchetto può aiutare qualche tropicale, tenuta all’ombra. Una grassa lì dentro ammuffisce."),
    M("lavanda","Dopo un inverno piovoso la lavanda ha la base nera e molle. Cosa fai?",["Salvi le parti sane con talee","Annaffi di più per lavare il nero","Aspetti, si riprende da sola in estate"],"La base marcia non si recupera. Le punte sane diventano talee: la lavanda continua in un altro vaso."),
    V("olivo","La cocciniglia sull’olivo si può togliere a mano, con un cotton fioc e un po’ d’alcol.",true,"Su un olivo piccolo funziona benissimo. Su uno grande serve pazienza o un prodotto specifico."),
    M("geranio","Geranio con i fusti neri e molli alla base. Cosa è successo?",["Marciume: troppa acqua o terra pesante","Sole forte, che brucia i fusti","Vento freddo, che li ha anneriti"],"Il geranio ha fusti carnosi: con l’umido continuo marciscono dal basso. Le punte sane diventano talee."),
    V("ficodindia","Macchie marroni e secche su una pala del fico d’India sono sempre un fungo mortale.",false,"Spesso sono scottature, colpi di freddo o vecchie ferite. Si preoccupa se diventano molli e si allargano."),
    M("salvia","Ad agosto la salvia ha foglie piene di puntini chiari e una tela sottile sotto. Chi è?",["Ragnetto rosso","Oidio, un fungo bianco","Afidi, ma molto discreti"],"Caldo secco: il suo clima preferito. Docce frequenti sotto le foglie e più umidità intorno.")
  ],[
    V("mammillaria","La mammillaria viene soprattutto dal Messico.",true,"Ne esistono centinaia di specie, quasi tutte messicane. Piccoli cactus, grandi fioriture."),
    M("mammillaria","Come possono essere le spine della mammillaria?",["Dritte, a uncino o piumose","Sempre morbide, come peluche","Di gomma, per sicurezza"],"Alcune sembrano piume bianche, altre hanno un uncino che si aggancia ai vestiti. Attenzione."),
    V("mammillaria","D’inverno la mammillaria vuole la terra sempre umida.",false,"D’inverno riposa all’asciutto e al fresco. È proprio quel riposo a farla fiorire in primavera."),
    M("mammillaria","Dove sta bene la mammillaria d’estate?",["Al sole, abituata un po’ alla volta","Al buio, che è delicata","In bagno, per l’umidità"],"Ama il sole, ma dopo l’inverno va riabituata per gradi, come tutte le grasse."),
    V("mammillaria","Dopo i fiori alcune mammillarie fanno piccoli frutti rossi, simili a peperoncini.",true,"Decorano la pianta per mesi. Dentro ci sono i semi.")
  ]],
  g4:[[
    V(null,"Il giorno prima di partire è il momento giusto per rinvasare tutto.",false,"Dopo un rinvaso la pianta va tenuta d’occhio per qualche settimana. Si fa molto prima, o al ritorno."),
    M("spatifillo","Un cordino di cotone va da una bottiglia d’acqua alla terra dello spatifillo. A cosa serve?",["A farlo bere piano piano mentre sei via","A tenerlo fermo se c’è corrente","A pulire le foglie, quando c’è vento"],"Il cordino si bagna e porta l’acqua nella terra un po’ alla volta. Provalo qualche giorno prima, non il giorno della partenza."),
    M(null,"La vicina si offre di annaffiare mentre sei via. Cosa le lasci?",["Un foglio con chi, quanto e quando","Carta bianca, tanto è brava","Un annaffiatoio da dieci litri"],"Chi ha paura di far morire le piante degli altri le annega. Una riga per vaso e dormite tutti."),
    M("lavanda","Lavanda da tre anni nello stesso vaso piccolo: radici dai fori e foglie gialle. Cosa fai in primavera?",["Vaso appena più grande, terra drenante","Vaso enorme con terriccio ricco","La lasci così, è abituata"],"Un passo alla volta: un vaso poco più grande e una terra che non trattenga troppa acqua."),
    V("bouganville","La bouganville ha radici delicate: al rinvaso il pane di terra va toccato il meno possibile.",true,"Radici disturbate, fioritura persa. Si sposta tutto il blocco di terra, senza sbriciolarlo."),
    M("salvia","Salvia rinvasata in un vaso smaltato senza fori. Cosa rischi?",["Ristagno e marciume","Niente: lo smalto è impermeabile, meglio","Più fiori, per lo stress"],"Il vaso è bello, ma senza fori l’acqua resta sul fondo. Meglio usarlo come coprivaso."),
    V("limone","Il limone si rinvasa in piena estate per farlo crescere di più.",false,"Con il caldo forte il rinvaso lo stressa. Il momento giusto è la fine dell’inverno."),
    M("sansevieria","Durante il rinvaso dividi la sansevieria in tre pezzi. Quando li annaffi?",["Dopo qualche giorno","Subito, abbondantemente, per lo shock","Mai più, ora sono tre piante grasse"],"Le ferite nel bagnato marciscono. Qualche giorno all’asciutto, poi si riprende piano.")
  ],[
    V("lithops","I lithops vengono dall’Africa meridionale.",true,"Da deserti sassosi del Sudafrica e della Namibia. Lì sembrare un sasso salva la vita."),
    M("lithops","Da dove spuntano i fiori del lithops?",["Dalla fessura tra le due foglie","Dalle radici, spuntano dal foro","Da un rametto laterale, tipo geranio"],"Un fiore giallo o bianco esce dalla fessura in autunno, a volte più grande della pianta."),
    V("lithops","I lithops sono chiamati anche sassi viventi.",true,"Il nome viene dal greco: pietra e aspetto. Più chiaro di così."),
    M("lithops","In primavera le foglie vecchie del lithops si raggrinziscono mentre dentro crescono le nuove. Cosa fai?",["Niente: le vecchie nutrono le nuove","Lo annaffi tanto, così le vecchie si riempiono","Lo rinvasi, è il momento giusto"],"È il suo cambio d’abito. L’acqua in questo momento fa solo danni."),
    V("lithops","Un lithops può stare nello stesso vaso di una pianta tropicale che vuole acqua spesso.",false,"Uno vuole il deserto, l’altra la foresta. Nello stesso vaso, il lithops marcisce.")
  ]],
  // ---------- Zona 8 ----------
  h1:[[
    M("geranio","Al mercatino ti regalano una talea di geranio avvolta nella carta. A casa cosa ne fai?",["La pianti in terra leggera, appena umida","La tieni tutta sott’acqua fino a domani","La lasci nella carta, al buio, una settimana"],"Il geranio fa radici facilmente in terra leggera. Con troppa acqua il fusto marcisce prima di riuscirci."),
    M("ortensia","Ortensia con foglie gialle e venature verdi, in terra calcarea. Cosa fai?",["Ferro chelato e acqua meno calcarea","Più acqua del rubinetto, così si nutre","Più sole, così fa più clorofilla"],"È clorosi: in terra calcarea non riesce a prendere il ferro. Si cura la causa, non solo il sintomo."),
    V("petunia","Una petunia con le foglie pallide può avere bisogno di un concime con ferro.",true,"Anche la petunia soffre la clorosi. Un concime per fioriture con microelementi aiuta."),
    M("bouganville","Bouganville in piena fioritura, rinvasata a luglio in un vaso più grande: perde le brattee. Perché?",["Lo stress del rinvaso in fioritura","Troppo sole nel vaso nuovo","Troppo poco concime, il vaso grande è povero"],"Disturbare le radici in piena estate la manda in crisi. Il rinvaso si fa a fine inverno."),
    V("ortensia","Fondi di caffè e aghi di pino rendono di colpo molto acida la terra.",false,"Agiscono poco e lentamente. Per correggere davvero servono terriccio per acidofile e acqua giusta."),
    M("geranio","Geranio con i bordi delle foglie gialli e secchi dopo tanto concime. La causa?",["Concime in eccesso","Poco concime, si sta svuotando","Freddo improvviso, di notte"],"Troppi sali nella terra bruciano le radici. Si lava la terra con tanta acqua e si sospende il concime.")
  ],[
    V("gardenia","La gardenia è un’acidofila, come l’ortensia.",true,"Vuole terra acida e acqua poco calcarea. Altrimenti le foglie ingialliscono."),
    M("gardenia","Che acqua per la gardenia?",["Poco calcarea, a temperatura ambiente","Gelida, dal frigorifero","Del rubinetto, la più calcarea che trovi"],"Calcare e acqua fredda sono i suoi due nemici. La piovana a temperatura ambiente è perfetta."),
    V("gardenia","Alla gardenia piace essere spostata spesso per vedere posti nuovi.",false,"Odia i cambiamenti: spostata spesso, si vendica lasciando cadere i boccioli."),
    M("gardenia","Quando fiorisce la gardenia, di solito?",["Tra fine primavera ed estate","Solo a Natale, come la stella","Mai: si tiene per le foglie lucide"],"Con il caldo e la luce giusta apre i fiori uno dopo l’altro per settimane."),
    V("gardenia","D’inverno in casa la gardenia vuole una stanza luminosa e non troppo calda.",true,"Fresco e luce la tengono in salute. Il caldo secco del termosifone la fa soffrire.")
  ]],
  h2:[[
    M("limone","Al banco vendono un limone nato da un seme, alto due dita. Dicono che farà limoni l’anno prossimo. Ci credi?",["No: da seme ci vogliono anni","Sì, i limoni piccoli sono più svelti","Sì, se lo concimi ogni domenica"],"Da seme può metterci anche dieci anni. Quelli del vivaio sono innestati, per questo fruttano prima."),
    V(null,"Una pianta appena presa al mercatino va rinvasata e concimata la sera stessa.",false,"Ha già cambiato casa, per oggi basta. Qualche settimana tranquilla, poi si pensa al vaso."),
    M("olivo","Olivo in vaso tenuto in casa al caldo d’inverno: a febbraio si riempie di getti molli. Cosa fai?",["Lo sposti al fresco e alla luce","Lo concimi, così i getti si rinforzano","Lo annaffi di più, stanno crescendo"],"Il caldo lo sveglia troppo presto e con poca luce cresce molle. Ha bisogno del fresco invernale."),
    V("limone","Foglie del limone con gallerie argentate e contorte sono il segno di una piccola larva minatrice.",true,"Scava dentro le foglie giovani. Si tolgono le foglie più colpite: la pianta di solito supera l’attacco."),
    M("petunia","Petunie con i fiori bucati e piccoli escrementi scuri sulle foglie. Chi è?",["Bruchi di una piccola farfalla","Ragnetti rossi, molto voraci","La pioggia, che buca i petali"],"Di giorno si nascondono, la sera mangiano. Si cercano e si tolgono a mano."),
    V("rosmarino","Al Nord un rosmarino in vaso supera meglio l’inverno con la terra asciutta.",true,"Freddo più umido è il mix che lo uccide. All’asciutto regge parecchio freddo."),
    M("limone","Dopo una concimazione forte il limone ha foglie basse con il bordo bruciato. Cosa fai?",["Lavi la terra con molta acqua e sospendi il concime","Concimi ancora, è in carenza","Lo metti al buio, così si riposa"],"Troppi sali bruciano le radici. Tanta acqua che scorre via li porta fuori dal vaso.")
  ],[
    V("kumquat","Il kumquat viene dalla Cina.",true,"Il nome viene dal cantonese e vuol dire più o meno arancia d’oro."),
    M("kumquat","Quanto sole vuole il kumquat?",["Tanto, come gli altri agrumi","Nessuno: è un agrume da interno","Solo la luce di una candela"],"Più sole prende, più fiori e frutti fa. In ombra sopravvive e basta."),
    V("kumquat","Il kumquat in vaso può restare piccolo e compatto.",true,"È uno degli agrumi più adatti al vaso: cresce piano e si tiene in forma con poco."),
    M("kumquat","Quando si raccolgono i kumquat?",["Arancioni e lucidi, di solito in inverno","In primavera, ancora verdi","Mai: sono solo decorativi"],"Maturano lentamente e danno il meglio d’inverno, quando gli altri frutti scarseggiano."),
    V("kumquat","Il kumquat non soffre mai il ristagno d’acqua.",false,"Come tutti gli agrumi, con le radici a mollo ingiallisce e marcisce. Drenaggio sempre.")
  ]],
  h3:[[
    M("drosera","Scambi una talea con una drosera. Da cosa capisci che è in forma?",["Dalle goccioline sui tentacoli","Dalla terra bella asciutta","Dal fiocco sul vaso"],"Goccioline ben visibili vogliono dire luce e umidità giuste. La terra asciutta per lei è un brutto segno."),
    M("dionea","Dionea del supermercato in un vasetto di torba compatta e bagnatissima, tenuta al buio. Prima mossa?",["Luce piena e acqua senza sali","Concime subito, è debole","Al caldo sul termosifone, per asciugare la torba"],"Prima le si dà quello che le manca di più: luce. Il rinvaso si fa nel momento giusto."),
    V("sarracenia","Una sarracenia che salta il letargo per anni si indebolisce.",true,"Come la dionea, ha bisogno del freddo invernale per ricaricarsi."),
    M("nepenthes","Nepenthes accanto al termosifone, con foglie gialle e anfore secche. Cosa fai?",["La allontani e alzi l’umidità","La annaffi con acqua del rubinetto","La metti in frigo, per rinfrescarla"],"Il calore secco la prosciuga. Lontano dal termosifone e con più umidità si riprende."),
    V("drosera","Quando la drosera fa un fiore consuma energie, ma di solito si riprende.",true,"Fiorire costa fatica. Se la pianta è debole, lo stelo si può tagliare."),
    M("dionea","Dopo aver catturato una grossa mosca, la trappola della dionea si riapre nera. Cosa è successo?",["La preda era troppo grande ed è marcita","Ha digerito troppo bene, si è abbronzata","È felice: il nero è soddisfazione"],"Se la preda sporge, la trappola non si chiude bene e marcisce. La pianta però va avanti.")
  ],[
    V("cephalotus","Le anfore del cephalotus hanno un coperchio, come piccole brocche.",true,"Il coperchio ha zone trasparenti che confondono gli insetti. Piccolo e geniale."),
    M("cephalotus","D’inverno il cephalotus...",["Vuole fresco e un po’ meno acqua","Vuole il termosifone acceso","Va tenuto al buio, come in letargo"],"Rallenta con il fresco. Meno acqua e niente caldo secco."),
    V("cephalotus","Il cephalotus si moltiplica anche da talea di foglia.",true,"Una foglia piatta, appoggiata su torba umida con pazienza, può fare una pianta nuova."),
    M("cephalotus","Quanto è grande il cephalotus?",["Piccolo: anfore di pochi centimetri","Come un albero, con il tempo","Come un pothos enorme, ricadente"],"Sta nel palmo di una mano. Piccolo, lento e pieno di dettagli."),
    V("cephalotus","Il cephalotus è tra le carnivore più facili per chi inizia.",false,"È delicato e lento: meglio arrivarci dopo aver fatto pratica con drosere e sarracenie.")
  ]],
  h4:[[
    M("orchidea","Al banco delle orchidee, da cosa capisci quale è in salute?",["Da radici sode e foglie ferme","Dal numero di fiori già aperti","Dal prezzo, la più cara"],"I fiori passano, le radici restano. Meglio radici verdi o argentate e qualche bocciolo ancora chiuso."),
    M("orchidea","Phalaenopsis con una sola foglia gialla in basso, tutte le altre sode. Cosa fai?",["Niente: è il ricambio di una foglia vecchia","La butti, è l’inizio della fine","La concimi forte, le manca qualcosa"],"Una foglia vecchia che ingiallisce ogni tanto è normale. Il problema è quando ingialliscono le giovani."),
    V("orchidea","Dopo il rinvaso la phalaenopsis va annaffiata subito e tanto.",false,"Si aspetta qualche giorno: le radici ferite nel bagnato marciscono."),
    M("monstera","Le foglie nuove della monstera si strappano mentre si aprono. La causa più comune?",["Aria troppo secca","Troppa acqua, la foglia si gonfia e si rompe","Troppa luce lunare"],"Con l’aria secca la foglia giovane si incolla e si strappa aprendosi. Più umidità aiuta."),
    V("tillandsia","Appesa in un bagno con la finestra, la tillandsia spesso sta bene.",true,"Luce e umidità della doccia: una combinazione che le piace."),
    M("orchidea","I boccioli della phalaenopsis ingialliscono e cadono prima di aprirsi. Cause tipiche?",["Sbalzi di temperatura, spifferi o spostamenti","Troppa luce lunare","Troppi fiori: si alleggerisce, è normale"],"I boccioli sono sensibili ai cambiamenti. Un posto stabile e niente spifferi.")
  ],[
    V("vanda","La vanda viene dalle zone tropicali dell’Asia.",true,"Da foreste calde e umide, dove vive appesa ai rami con le radici all’aria."),
    M("vanda","Dopo il bagno, di che colore diventano le radici della vanda?",["Verdi","Rosse","Nere"],"Bagnate diventano verdi, asciutte tornano argentate. Un indicatore incorporato."),
    V("vanda","La vanda si coltiva come la phalaenopsis, in corteccia.",false,"Di solito si coltiva a radice nuda, in un cesto o in un vaso di vetro vuoto. Le radici vogliono aria."),
    M("vanda","D’estate, ogni quanto si bagna la vanda?",["Anche ogni giorno, se fa caldo","Una volta al mese, a fondo","Mai: le radici bevono l’aria"],"A radice nuda asciuga in fretta: d’estate il bagno può diventare quotidiano."),
    V("vanda","La vanda vuole caldo: soffre sotto i 15 gradi circa.",true,"È una tropicale vera. Il freddo la blocca e le fa cadere i boccioli.")
  ]],
  // ---------- Le caselle aggiunte (js/content2.js) ----------
  f6:[lv(2, [
    M("ciclamino","Il ciclamino è sdraiato e la terra è umida. Cosa succede?",["Ha caldo, non sete","Ha sete, dagli da bere","Sta dormendo, è sera"],"Si affloscia in tutti e due i casi. Il dito nella terra ti dice quale dei due è."),
    V("ciclamino","Il ciclamino sta bene sul balcone anche quando fuori ci sono 10 gradi.",true,"È la sua temperatura. Teme il gelo forte e il termosifone, tutto quello che c’è in mezzo gli piace."),
    M("ciclamino","Come si tolgono i fiori appassiti del ciclamino?",["Si torce il gambo e si sfila dalla base","Si taglia il gambo a metà","Si aspetta che cadano da soli"],"Il pezzo di gambo che resta marcisce e porta muffa al tubero. Si torce e viene via intero."),
    V("ciclamino","Il tubero del ciclamino è velenoso per cani e gatti.",true,"È la parte più tossica. Vaso in alto, e niente scavi."),
    M("ciclamino","Dopo il riposo estivo, quando riprendi ad annaffiare il ciclamino?",["Quando spuntano le foglie nuove","A Ferragosto, per svegliarlo","Mai, riparte da solo"],"Le prime foglie, verso settembre, dicono che ha finito le ferie.")
  ]),lv(2, [
    V("viola","I fiori della viola del pensiero si possono mangiare, se non è stata trattata.",true,"Quelle del vivaio di solito sono trattate. Nell’insalata vanno solo quelle cresciute senza prodotti."),
    M("viola","A giugno la viola del pensiero è tutta gambi e pochi fiori. Perché?",["Fa caldo, la sua stagione è finita","Le manca acqua, tanta","Vuole un vaso più grande"],"È una pianta da fresco. A giugno passa il testimone alle petunie."),
    M("viola","La viola del pensiero in inverno: quanta acqua?",["Poca, solo a superficie asciutta","Ogni giorno, come d’estate","Niente fino a marzo"],"Con il freddo la terra asciuga piano, ma anche a gennaio un sorso le serve."),
    V("viola","La viola del pensiero cresce selvatica nei boschi.",false,"È un ibrido da giardino, nato nell’Ottocento. Nei prati trovi le sue parenti, più piccole."),
    M("viola","Vuoi un balcone fiorito da ottobre ad aprile. Chi chiami?",["Viole del pensiero e ciclamini","Petunie e gerani","Ortensie e bouganville"],"Le altre quattro d’inverno riposano o soffrono. Queste due lavorano proprio allora.")
  ])],
  c6:[lv(2, [
    M("pinguicula","Cosa vuol dire il nome pinguicula?",["Grassottella, per le foglie unte","Piccolo pinguino","Pungiglione"],"Viene dal latino pinguis, grasso. Con i pinguini non c’entra, anche se ci speravamo tutti."),
    V("pinguicula","La pinguicula è utile contro i moscerini del terriccio.",true,"Ci restano attaccati a decine. Non risolve il problema da sola, ma dà una mano."),
    M("pinguicula","Che luce vuole la pinguicula messicana?",["Tanta, ma senza sole forte","Sole pieno di luglio","Un angolo in penombra"],"In natura sta su rocce ombreggiate. Il sole di mezzogiorno le brucia le foglie."),
    V("pinguicula","D’inverno la pinguicula messicana cambia foglie.",true,"Quelle grandi e appiccicose lasciano il posto a una rosetta fitta di foglioline carnose."),
    M("pinguicula","Da una foglia invernale di pinguicula, staccata intera, puoi ottenere...",["Una pianta nuova","Un po’ di colla","Niente, secca e basta"],"Appoggiata su terriccio umido fa radici in qualche settimana.")
  ]),lv(2, [
    M("utricularia","A cosa somigliano i fiori dell’Utricularia sandersonii?",["A coniglietti","A pipistrelli","A piccole mosche"],"Due petali in alto fanno le orecchie. Il resto della pianta non è altrettanto tenero."),
    V("utricularia","L’utricularia ha radici lunghe e profonde.",false,"Radici vere non ne ha. Sotto terra ci sono fusti sottilissimi con le trappole attaccate."),
    M("utricularia","Che terriccio vuole l’utricularia?",["Torba e sabbia, senza concime","Terriccio universale","Argilla espansa e basta"],"Come le altre carnivore di palude: terra povera e acida, sempre bagnata."),
    V("utricularia","Esistono utricularie che vivono galleggiando negli stagni.",true,"Ce ne sono anche in Italia. Le vescichette stanno direttamente in acqua."),
    M("utricularia","Quale di queste trappole è la più veloce?",["La vescichetta dell’utricularia","La tagliola della dionea","La colla della drosera"],"La dionea chiude in un decimo di secondo. L’utricularia ci mette cento volte meno.")
  ])],
  d6:[[
    M("anthurium","L’anthurium ha le punte delle foglie secche e marroni. Cosa guardi?",["Aria secca e acqua calcarea","Se ha abbastanza sole diretto","Se il vaso è del colore giusto"],"È una pianta di foresta umida. Il termosifone e i sali si vedono prima sulle punte."),
    V("anthurium","La spata dell’anthurium può durare anche due mesi.",true,"Per questo lo regalano: resta bello più a lungo di un mazzo di fiori, e spesso della relazione."),
    M("anthurium","Una spata dell’anthurium è diventata verde. Cosa fai?",["Niente, sta invecchiando: la tagli quando secca","Gli dai più concime rosso","Lo metti al buio"],"Molte spate con l’età tornano verdi. Quando seccano si tagliano alla base."),
    V("anthurium","L’anthurium può stare al sole di mezzogiorno.",false,"Le foglie si scottano e restano macchiate. Luce forte sì, sole addosso no."),
    M("anthurium","Dal vaso dell’anthurium escono radici all’aria. È un problema?",["No, in natura fa così","Sì, sta scappando","Sì, vanno tagliate subito"],"Gli servono per aggrapparsi e per bere umidità. Se sono tante, magari vuole un vaso un po’ più grande.")
  ],[
    V("stella","La stella di Natale in natura è un arbusto alto anche più di tre metri.",true,"In Messico cresce come una siepe. Quella del supermercato è una talea tenuta piccola."),
    M("stella","Tagliando un rametto di stella di Natale esce un liquido bianco. Cos’è?",["Lattice, irrita la pelle","Latte vegetale, si beve","Colla, è finta"],"È una parente delle euforbie. Guanti quando la poti, e mani lontane dagli occhi."),
    M("stella","Porti a casa una stella di Natale e fuori ci sono 2 gradi. Cosa fai?",["La incarti bene per il tragitto","La tieni fuori dal finestrino, prende aria","Niente, è una pianta di Natale"],"Si chiama di Natale, ma viene dal caldo. Dieci minuti di gelo bastano a farle perdere le foglie."),
    V("stella","I fiori veri della stella di Natale sono i bottoncini gialli al centro.",true,"Quando li compri chiusi, dura di più. Se sono già aperti e cadono, ha qualche settimana di meno."),
    M("stella","A marzo la stella di Natale è verde e spelacchiata. Cosa fai?",["La accorci e continui ad annaffiarla","La butti, tanto ne arriva un’altra","La dipingi"],"Dopo la potatura butta rami nuovi. In estate può stare anche fuori, a mezz’ombra.")
  ]],
  g6:[[
    V("giada","La giada fa anche fiori, piccoli e a stella.",true,"Arrivano d’inverno, su piante di qualche anno che hanno preso tanto sole e un po’ di fresco."),
    M("giada","I bordi delle foglie della giada sono diventati rossi. È grave?",["No: è il segno di tanta luce","Sì, è scottata","Sì, le manca il ferro"],"Tante grasse arrossiscono al sole. Se il resto della foglia è sodo e verde, sta benone."),
    M("giada","Ogni quanto annaffi la giada d’inverno?",["Circa una volta al mese, o anche meno","Ogni due giorni","Mai, fino a giugno"],"Con poca luce e fresco beve pochissimo. Basta che le foglie non raggrinziscano."),
    V("giada","La giada vuole un vaso molto grande, così cresce in fretta.",false,"Cresce piano comunque, e in un vaso grande la terra resta umida troppo a lungo."),
    M("giada","La giada è diventata pesante e si ribalta. Cosa fai?",["La metti in un vaso più largo e pesante","La annaffi meno, così dimagrisce","La tieni appoggiata al muro"],"Foglie piene d’acqua su radici corte. La terracotta fa da zavorra, e asciuga prima.")
  ],[
    V("rosario","Il rosario è velenoso per cani e gatti.",true,"Le palline sembrano fatte apposta per giocarci. Un motivo in più per appenderlo in alto."),
    M("rosario","A cosa serve la fessura trasparente su ogni pallina del rosario?",["A far entrare la luce","A bere la pioggia","A respirare di notte"],"È una finestrella, come quelle di certe haworthie. Illumina la foglia dall’interno."),
    M("rosario","Che vaso per il rosario?",["Basso e con i fori","Alto e stretto, senza fori","Una boccia di vetro chiusa"],"Ha radici corte: in un vaso profondo la terra sotto resta bagnata, e lì cominciano i guai."),
    V("rosario","I fiori del rosario profumano di cannella.",true,"Sono piccoli, bianchi e poco appariscenti. Li senti prima di vederli."),
    M("rosario","Le palline del rosario sono molli, scure e si spappolano. Cosa è successo?",["Troppa acqua","Troppa poca acqua","Troppa aria"],"Sgonfie è sete, spappolate è marciume. La differenza la senti tra due dita.")
  ]],
  h6:[[
    V("platicerio","Il platicerio è una felce.",true,"Fa le spore, come tutte le felci. Da adulto le trovi sotto la punta delle corna, in macchie marroni."),
    M("platicerio","Macchie marroni e vellutate sotto la punta delle corna del platicerio. Cosa sono?",["Spore, è tutto normale","Un fungo, da tagliare","Scottature da sole"],"È il suo modo di fare figli. Nelle altre felci stanno in file di puntini, qui in una macchia unica."),
    M("platicerio","Dove appendi il platicerio in casa?",["In una stanza luminosa, meglio se umida","Sopra il termosifone","In un corridoio senza finestre"],"Un bagno con la finestra è quasi casa sua. L’aria secca gli secca le punte."),
    V("platicerio","Il platicerio ruba cibo all’albero su cui vive.",false,"Lo usa solo come appoggio. Mangia quello che cade dietro lo scudo: foglie secche, polvere, pioggia."),
    M("platicerio","Alla base del platicerio è spuntata una piantina con uno scudo suo. Cos’è?",["Un figlio, da grande si può staccare","Un parassita","Una foglia venuta male"],"Con gli anni ne fa tanti. Si staccano con un pezzo di radici, quando hanno le loro corna.")
  ],[
    M("olmo","Perché la terra del bonsai si asciuga così in fretta?",["Ce n’è pochissima","È terra speciale, che non si bagna","Il bonsai suda"],"Il vaso è largo e basso. Poca terra e tanta aria: d’estate finisce tutto in un giorno."),
    V("olmo","In inverno, al freddo, l’olmo cinese può perdere le foglie.",true,"È un albero, e fa quello che fanno gli alberi. In primavera le rifà."),
    M("olmo","Quando si rinvasa un bonsai di olmo?",["A fine inverno, prima delle foglie nuove","In pieno agosto","Ogni mese, così non si annoia"],"Ogni due o tre anni. Si accorciano un po’ le radici e si rimette terra fresca."),
    V("olmo","Per tenere piccolo un bonsai basta annaffiarlo poco.",false,"Così lo fai solo soffrire. Resta piccolo per via del vaso e delle potature, l’acqua la vuole eccome."),
    M("olmo","A cosa serve il filo di metallo avvolto sui rami di un bonsai?",["A dare la forma ai rami, poi si toglie","A tenerlo fermo col vento","A portare corrente, per il presepe"],"Si lascia qualche mese e si toglie prima che segni la corteccia.")
  ]],
};
// Aggiunge MORE a BANK (stessa casella, stessa lezione) e applica il livello della lezione
Object.entries(MORE).forEach(([id, lessons]) => {
  const st = STEPS.find(x => x.id === id); if (!st) return;
  const written = [st.items, ...(EXTRA[id] || []).map(l => l.items)];
  if (!BANK[id]) BANK[id] = [];
  lessons.forEach((items, k) => { const lvl = (written[k] || [])[0]?.lv;
    items.forEach(it => { if (lvl && !it.lv) it.lv = lvl; });
    (BANK[id][k] = BANK[id][k] || []).push(...items); });
});
