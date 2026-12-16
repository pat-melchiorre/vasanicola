/* Vasanicola: banca di domande in più. Solo dati.
   BANK[casella] = [domande per la lezione 1, domande per la lezione 2].
   Ogni lezione pesca da: le sue domande scritte + queste, preferendo quelle mai viste.
   Così le lezioni non sono sempre uguali e chi ricomincia da zero trova domande nuove. */
const BANK = {
  // ---------- Zona 1: Casa tua ----------
  s1:[[
    { t:"mc", plant:"basilico", q:"Dove conviene tenere il basilico in casa?", o:["Sul davanzale più luminoso, meglio se a sud","In bagno, che è umido come una sauna","In cucina, al riparo dal sole cattivo"], a:0, why:"Più luce prende, più è profumato e compatto. Al buio si allunga e perde sapore." },
    { t:"tf", plant:"basilico", q:"Il basilico va annaffiato sulle foglie, così si rinfresca.", a:false, why:"Si bagna la terra. Le foglie sempre bagnate si macchiano e si ammalano più facilmente." },
    { t:"tf", plant:"basilico", q:"Il basilico cresce meglio al fresco, intorno ai 10 gradi.", a:false, why:"Viene da posti caldi: sotto i 10-12 gradi si blocca e soffre. Il suo ideale è tra 20 e 30." }
  ],[
    { t:"mc", plant:"basilico", q:"Meglio raccogliere poche foglie spesso o tante tutte insieme?", o:["Poche e spesso, dalle punte","Tutte insieme, così riposa in pace","Solo le foglie grandi in basso"], a:0, why:"Raccogliendo spesso le punte la pianta si ramifica e produce di più. Spogliarla tutta in una volta la sfinisce." },
    { t:"tf", plant:"basilico", q:"I semi di basilico germinano bene già a 10 gradi.", a:false, why:"Vogliono caldo: sotto i 15-18 gradi stentano. Si semina in primavera inoltrata, o al caldo in casa." },
    { t:"mc", plant:"basilico", q:"Come si conserva qualche giorno un mazzetto di basilico appena colto?", o:["In un bicchiere d’acqua, fuori dal frigo","In frigo, accanto al burro, al gelo","Avvolto nella carta, in un cassetto"], a:0, why:"Come un mazzo di fiori. In frigo il freddo lo fa annerire in poche ore." }
  ]],
  s2:[[
    { t:"mc", plant:"pothos", q:"Il pothos ha rami lunghissimi e quasi senza foglie. Cosa puoi fare?", o:["Accorciarli e usare le punte come talee","Annaffiarlo di più, così mette foglie","Niente: è il suo look da rockstar anni ’70"], a:0, why:"Dal taglio spuntano rami nuovi e la pianta si infoltisce. E con le punte tagliate fai altri pothos." },
    { t:"tf", q:"Girare ogni tanto il vaso di una pianta vicino alla finestra la fa crescere storta.", a:false, why:"È il contrario: senza girarla si allunga tutta da una parte. Un quarto di giro ogni tanto la tiene dritta." },
    { t:"mc", plant:"sansevieria", q:"Una finestra esposta a nord, in Italia, dà...", o:["Luce morbida, quasi mai sole diretto","Sole diretto quasi tutto il giorno","Un’abbronzatura da Riccione"], a:0, why:"A nord il sole non entra quasi mai: luce indiretta, giusta per sansevieria e pothos, scarsa per il basilico." }
  ],[
    { t:"tf", plant:"zamioculcas", q:"Con pochissima luce la zamioculcas cresce più veloce.", a:false, why:"Sopravvive, ma rallenta: fa pochi steli nuovi, spesso lunghi e piegati verso la finestra." },
    { t:"mc", plant:"spatifillo", q:"Lo spatifillo non fa più le vele bianche. Cosa provi per prima cosa?", o:["Più luce, ma senza sole diretto","Meno acqua, così si spaventa e fiorisce","Un vaso molto più grande"], a:0, why:"Fiorisce anche con poca luce, ma con un po’ di più fiorisce meglio. Il sole diretto invece gli brucia le foglie." },
    { t:"tf", q:"Una lampada per piante può aiutare chi vive in un angolo buio.", a:true, why:"Le lampade LED da coltivazione danno la luce che serve. La lampadina del comodino, molto meno." }
  ]],
  s3:[[
    { t:"mc", q:"Che acqua usi per annaffiare le piante di casa?", o:["A temperatura ambiente","Fredda di frigo, così si sveglia","Calda dal rubinetto, così si scioglie il calcare"], a:0, why:"L’acqua fredda dà uno shock alle radici. Una bottiglia lasciata in casa arriva da sola alla temperatura giusta." },
    { t:"tf", q:"D’inverno in casa le piante bevono di più, perché c’è il termosifone.", a:false, why:"Il termosifone asciuga l’aria, non le radici. Con meno luce crescono piano e bevono meno: si controlla sempre la terra." },
    { t:"tf", plant:"menta", q:"Se la menta si affloscia in un pomeriggio d’estate, a volte è solo il caldo e non la sete.", a:true, why:"Se la terra è ancora umida, aspetta sera: spesso si rialza da sola. Annaffiarla ancora rischia di annegarla." }
  ],[
    { t:"mc", plant:"zamioculcas", q:"La zamioculcas ha qualche foglia gialla e la terra è bagnata da settimane. La causa più probabile?", o:["Troppa acqua","Poca acqua","Troppo sole diretto"], a:0, why:"I rizomi tengono la riserva: con la terra sempre bagnata marciscono, e le foglie lo dicono ingiallendo." },
    { t:"tf", plant:"spatifillo", q:"Lo spatifillo si può lasciare afflosciare ogni settimana: tanto si rialza e non gli resta niente.", a:false, why:"Si rialza, ma ogni svenimento lascia il segno: punte secche e foglie gialle." },
    { t:"mc", q:"Il modo migliore di annaffiare una pianta in vaso?", o:["A fondo finché esce dai fori, poi svuoti il sottovaso","Un bicchierino ogni giorno, come il caffè","Lasciando sempre un dito d’acqua nel sottovaso"], a:0, why:"Così si bagnano tutte le radici, anche quelle in fondo. Poi si aspetta che la terra asciughi di nuovo." }
  ]],
  s4:[[
    { t:"mc", q:"Il terriccio universale va bene per...", o:["Quasi tutte le piante da casa","Cactus e succulente, così com’è","Le carnivore, che così mangiano meglio"], a:0, why:"Per cactus e succulente serve più drenaggio, le carnivore vogliono torba povera. Per il resto va bene." },
    { t:"tf", q:"Un coprivaso senza fori va bene, purché si svuoti l’acqua che si raccoglie sul fondo.", a:true, why:"Il vaso vero, quello dentro, deve avere i fori. Il coprivaso è solo il vestito: basta non lasciarci l’acqua." },
    { t:"mc", plant:"pothos", q:"La talea di pothos in acqua non fa radici. Cosa manca, di solito?", o:["Il nodo sul pezzo di fusto","Il concime sciolto nell’acqua","La pazienza: aspetta altri sei mesi"], a:0, why:"Le radici spuntano dai nodi, i rigonfiamenti sul fusto. Una foglia da sola resta una foglia." }
  ],[
    { t:"tf", q:"Dopo il rinvaso la pianta va concimata subito, così si riprende.", a:false, why:"Il terriccio nuovo è già nutriente e le radici sono stressate: il concime si rimanda di qualche settimana." },
    { t:"mc", q:"Durante il rinvaso trovi radici nere e molli. Cosa fai?", o:["Le tagli con forbici pulite e usi terriccio nuovo","Le lasci: col vaso nuovo si riprendono","Le annaffi di più, per tirarle su di morale"], a:0, why:"Radici nere e molli sono marce: vanno tolte. Poi terra nuova e niente acqua per qualche giorno." },
    { t:"tf", q:"Dopo il rinvaso di solito si annaffia, per far assestare la terra intorno alle radici.", a:true, why:"Una bella annaffiata chiude i vuoti d’aria. Per grasse e cactus invece si aspetta qualche giorno." }
  ]],
  // ---------- Zona 2: Mediterraneo ----------
  m1:[[
    { t:"tf", plant:"olivo", q:"L’olivo in vaso fa le olive anche all’ombra, basta concimarlo.", a:false, why:"Senza sole pieno niente fiori e niente olive. Il concime non sostituisce la luce." },
    { t:"mc", plant:"lavanda", q:"Balcone a sud, sole pieno tutto il giorno d’estate. Chi ci sta meglio?", o:["La lavanda","Lo spatifillo","La calathea"], a:0, why:"La lavanda è nata per il sole che spacca le pietre. Spatifillo e calathea lì si scotterebbero." },
    { t:"tf", plant:"olivo", q:"L’olivo perde tutte le foglie in autunno, come la vite.", a:false, why:"È sempreverde: le foglie durano due o tre anni e cadono poche alla volta, senza drammi." }
  ],[
    { t:"mc", plant:"limone", q:"Il limone in vaso fa fiori ma pochi frutti. Cosa aiuta?", o:["Più sole e un concime per agrumi","Spostarlo in bagno, per l’umidità","Togliere tutti i fiori, così si concentra"], a:0, why:"Luce e nutrimento giusto fanno allegare i frutti. In un angolo ombroso fa solo foglie." },
    { t:"tf", plant:"limone", q:"I fiori del limone si chiamano zagare e profumano moltissimo.", a:true, why:"Bianche, a volte rosate fuori, con un profumo che si sente da lontano. Il limone fiorisce più volte all’anno." },
    { t:"tf", plant:"salvia", q:"La salvia da cucina vuole mezz’ombra fitta per non bruciarsi.", a:false, why:"Le piace il sole pieno, che le concentra gli aromi. Solo nelle estati torride gradisce un po’ d’ombra nel pomeriggio." }
  ]],
  m2:[[
    { t:"mc", plant:"rosmarino", q:"Il rosmarino ha gli aghi secchi e la terra è asciutta da settimane. Cosa fai?", o:["Lo annaffi a fondo, poi lasci asciugare","Un goccio ogni giorno, per sicurezza","Lo pitturi di verde, nessuno se ne accorge"], a:0, why:"Beve poco, ma non niente. Una bevuta abbondante e poi di nuovo terra asciutta: è il suo ritmo." },
    { t:"tf", plant:"ficodindia", q:"Le pale raggrinzite del fico d’India possono voler dire che ha sete.", a:true, why:"Le pale sono la sua borraccia: quando si svuotano si raggrinziscono. Dopo una bella bevuta tornano lisce." },
    { t:"tf", plant:"lavanda", q:"D’estate la lavanda in vaso va annaffiata tutti i giorni, sempre.", a:false, why:"Solo quando la terra è asciutta. Con l’acqua continua le radici marciscono e la pianta si apre al centro." }
  ],[
    { t:"tf", plant:"limone", q:"D’estate al limone in vaso fa bene il sottovaso sempre pieno d’acqua.", a:false, why:"Beve tanto, ma il ristagno lo fa ingiallire e marcire. Fori larghi e sottovaso svuotato dopo ogni annaffiata." },
    { t:"mc", plant:"limone", q:"A inizio estate il limone perde tanti limoncini appena formati. La causa più comune?", o:["Acqua irregolare: ora secca, ora fradicia","Troppi complimenti: si monta la testa","Troppo sole, i frutti si scottano"], a:0, why:"Un po’ di caduta è normale, la pianta tiene i frutti che riesce a nutrire. Gli sbalzi d’acqua però la peggiorano parecchio." },
    { t:"tf", plant:"salvia", q:"Se la salvia annerisce e marcisce alla base, può essere colpa di troppa acqua.", a:true, why:"Viene da terre secche e sassose: con la terra sempre bagnata il colletto marcisce." }
  ]],
  m3:[[
    { t:"tf", plant:"olivo", q:"I rametti che spuntano alla base dell’olivo vanno lasciati: danno forza alla pianta.", a:false, why:"Si chiamano polloni e rubano energia alla chioma: si tolgono appena spuntano." },
    { t:"tf", plant:"lavanda", q:"Le talee di lavanda radicano meglio da rametti senza fiori.", a:true, why:"Un rametto che sta fiorendo mette le energie nei fiori. Senza fiori le mette nelle radici." },
    { t:"mc", q:"Con cosa si pota?", o:["Forbici affilate e pulite","Le mani, tirando forte","Il coltello del pane, quello seghettato"], a:0, why:"Un taglio netto guarisce prima. Forbici sporche portano le malattie da una pianta all’altra." }
  ],[
    { t:"mc", plant:"salvia", q:"La salvia è diventata legnosa e spoglia alla base. Come la rinnovi?", o:["Con una talea dalle punte giovani","Tagliandola a raso terra d’inverno","Con il triplo del concime, come doping"], a:0, why:"Le salvie invecchiando si spogliano: una talea in primavera e ne hai una nuova. Il taglio drastico sul legno vecchio può ucciderla." },
    { t:"tf", plant:"limone", q:"Il limone si pota corto ogni anno, come una siepe, per avere più limoni.", a:false, why:"Potato troppo fa legno e foglie invece di fiori. Basta togliere rami secchi, incrociati e troppo fitti." },
    { t:"tf", plant:"salvia", q:"Togliere i fiori della salvia aiuta a tenere le foglie più tenere e aromatiche.", a:true, why:"Mentre fiorisce mette le energie nei semi. Se ti interessano le foglie, i fiori si accorciano." }
  ]],
  m4:[[
    { t:"tf", plant:"olivo", q:"Contro il gelo si può avvolgere il vaso dell’olivo con un tessuto o con il pluriball.", a:true, why:"In vaso le radici sono le prime a gelare: proteggere il vaso conta quanto coprire la chioma con un telo traspirante." },
    { t:"mc", plant:"lavanda", q:"D’inverno, sul balcone, la lavanda...", o:["Resta fuori, al sole, con pochissima acqua","Va in casa vicino al termosifone","Va in un sacchetto di plastica, al calduccio"], a:0, why:"Il freddo lo regge. Il caldo secco di casa e l’umidità chiusa nel sacchetto, molto meno." },
    { t:"tf", q:"Nella terracotta la terra resta umida più a lungo che nella plastica.", a:false, why:"È porosa e lascia evaporare l’acqua: asciuga prima. Ottima per mediterranee e grasse, meno per chi beve tanto." }
  ],[
    { t:"mc", plant:"limone", q:"Il posto migliore per il limone che passa l’inverno in casa?", o:["Fresca e luminosa, lontana dal termosifone","Accanto alla stufa, così non patisce","In cantina, al buio, in letargo"], a:0, why:"Vuole luce e fresco, intorno ai 10-15 gradi. Al caldo secco perde le foglie, al buio si deprime." },
    { t:"tf", plant:"limone", q:"In primavera il limone che ha passato l’inverno in casa va messo subito in pieno sole.", a:false, why:"Dopo mesi al chiuso le foglie si scottano. Qualche giorno in mezz’ombra, poi il sole pieno." },
    { t:"tf", plant:"salvia", q:"D’inverno la salvia in vaso può perdere qualche foglia, ma in primavera riparte.", a:true, why:"Rallenta e si fa più spoglia. Con il caldo e la luce rimette foglie nuove." }
  ]],
  // ---------- Zona 3: Giungla in salotto ----------
  j1:[[
    { t:"mc", plant:"monstera", q:"Dopo un pomeriggio di sole diretto d’estate, la monstera ha macchie chiare e secche sulle foglie. Cosa sono?", o:["Scottature: vuole luce, ma filtrata","Funghi portati dal vento caldo","Il segno che vuole ancora più sole"], a:0, why:"In natura vive sotto gli alberi. Il sole pieno attraverso il vetro le brucia le foglie." },
    { t:"tf", plant:"calathea", q:"Le foglie della calathea si arrotolano su se stesse quando ha sete o l’aria è troppo secca.", a:true, why:"Arrotolandosi perde meno acqua. Se lo fa spesso, controlla terra e umidità." },
    { t:"mc", q:"“Luce filtrata” vuol dire...", o:["Intensa, ma attraverso una tenda","La luce di una candela, romantica","Buio, con qualche lampo ogni tanto"], a:0, why:"Tanta luce, ma senza i raggi del sole che battono dritti sulle foglie." }
  ],[
    { t:"mc", plant:"ficus", q:"Il ficus elastica cresce con un solo fusto dritto. Come lo fai ramificare?", o:["Tagliando la punta del fusto","Annaffiandolo di più, così si allarga","Legandolo a un bastone, ben dritto"], a:0, why:"Togliendo la cima si risvegliano le gemme più in basso. Esce un po’ di lattice: si tampona con un fazzoletto." },
    { t:"tf", plant:"ficus", q:"Il ficus elastica va tenuto lontano da qualsiasi raggio di sole.", a:false, why:"È meno delicato di calathea e monstera: il sole del mattino gli va bene. Quello rovente di agosto, meno." },
    { t:"mc", plant:"ficus", q:"D’inverno il ficus sta vicino a una porta che si apre spesso. Cosa rischia?", o:["Colpi di freddo e foglie che cadono","Niente: adora gli spifferi, lo svegliano","Di diventare variegato dallo spavento"], a:0, why:"Odia gli sbalzi di temperatura: lo spiffero gelato è uno dei motivi classici della caduta delle foglie." }
  ]],
  j2:[[
    { t:"tf", plant:"calathea", q:"Tenere vicine più piante alza un po’ l’umidità intorno a loro.", a:true, why:"Ognuna traspira un po’ d’acqua dalle foglie. Insieme si fanno compagnia, anche nel senso dell’umidità." },
    { t:"mc", plant:"felce", q:"La felce ha le punte delle fronde secche, ma la terra è sempre umida. Cosa controlli?", o:["L’aria: probabilmente è troppo secca","La luce lunare, che a volte brucia","Il colore del vaso, che scalda troppo"], a:0, why:"Terra giusta e punte secche: il problema è nell’aria, spesso per colpa del riscaldamento." },
    { t:"tf", plant:"felce", q:"Le piante che amano l’umido stanno benissimo anche in un bagno senza finestre.", a:false, why:"L’umidità c’è, la luce no. Senza finestra serve almeno una lampada per piante." }
  ],[
    { t:"tf", plant:"tillandsia", q:"La tillandsia preferisce acqua con poco calcare, meglio piovana o lasciata riposare.", a:true, why:"Il calcare si deposita sulle squame che catturano l’acqua e le impedisce di bere bene." },
    { t:"mc", plant:"tillandsia", q:"Le foglie della tillandsia si arrotolano e diventano più rigide. Cosa vuol dire?", o:["Ha sete: serve un bagno","Sta per fiorire, si prepara al gran giorno","È felicissima e si arriccia di gioia"], a:0, why:"Arrotolare le foglie è il suo modo di dire che è a secco. Dopo il bagno si distendono." },
    { t:"tf", plant:"tillandsia", q:"La tillandsia può vivere chiusa in una boccia di vetro senza aria.", a:false, why:"Le serve aria che circola: in un vetro chiuso resta umida e marcisce. Il terrario aperto va bene." }
  ]],
  j3:[[
    { t:"mc", plant:"orchidea", q:"Le radici dell’orchidea escono dal vaso e penzolano nell’aria. Cosa fai?", o:["Niente: sono radici aeree, è normale","Le tagli tutte, così non scappa","Le infili a forza dentro il vaso"], a:0, why:"In natura stanno appese agli alberi. Fuori dal vaso fanno il loro lavoro: cercano aria e umidità." },
    { t:"tf", plant:"orchidea", q:"La corteccia dell’orchidea dura per sempre: non serve mai cambiarla.", a:false, why:"Invecchiando si sbriciola, diventa fine come terra e trattiene troppa acqua. Ogni due o tre anni va rinnovata." },
    { t:"tf", plant:"monstera", q:"Un tutore di muschio o di fibra aiuta la monstera a crescere più dritta e con foglie più grandi.", a:true, why:"In natura si arrampica sugli alberi. Con un appoggio le radici aeree si aggrappano e la pianta si sente a casa." }
  ],[
    { t:"mc", plant:"ficus", q:"Le foglie nuove del ficus escono avvolte in una guaina rossa o marrone. Cosa fai?", o:["Niente, si stacca da sola","La strappi per aiutare la foglia a uscire","La dipingi di verde, così si mimetizza"], a:0, why:"È una guaina che protegge la foglia giovane. Quando ha finito il suo lavoro, cade da sola." },
    { t:"tf", plant:"ficus", q:"Il lattice del ficus può irritare la pelle: meglio usare i guanti quando lo poti.", a:true, why:"È appiccicoso e irritante, e macchia pavimenti e vestiti. Un panno sotto e un paio di guanti." },
    { t:"mc", plant:"orchidea", q:"Durante il rinvaso, quali radici dell’orchidea tagli?", o:["Solo quelle secche o marce","Tutte a metà, così si rinforzano","Nessuna, neanche quelle marce: porta male"], a:0, why:"Le radici sode, verdi o argentate, sono il suo motore. Quelle vuote e secche o molli e marroni si tolgono." }
  ]],
  j4:[[
    { t:"tf", plant:"orchidea", q:"Qualche grado di differenza tra giorno e notte aiuta la phalaenopsis a fare un nuovo stelo di fiori.", a:true, why:"In autunno notti più fresche le danno il segnale. In una casa sempre a 24 gradi ci mette di più." },
    { t:"mc", plant:"felce", q:"La felce perde qualche fronda vecchia e gialla in basso. È grave?", o:["Se sono poche, è il ricambio normale","Sì, è finita: va buttata subito","Vuol dire che vuole il sole pieno"], a:0, why:"Le fronde vecchie lasciano il posto a quelle nuove. Si preoccupa se ingialliscono anche le giovani." },
    { t:"tf", plant:"calathea", q:"Le calathee che teniamo in casa fioriscono raramente.", a:true, why:"Si coltivano per le foglie. Tranne qualche specie, in appartamento i fiori sono un evento raro." }
  ],[
    { t:"mc", plant:"tillandsia", q:"Quando sta per fiorire, la tillandsia spesso...", o:["Le foglie si fanno rosse o rosate","Perde tutte le foglie, per fare spazio","Si chiude a riccio e smette di bere"], a:0, why:"Molte tillandsie arrossiscono prima della fioritura, come per annunciarla." },
    { t:"tf", plant:"ficus", q:"In casa il ficus elastica si riempie di fiori colorati ogni primavera.", a:false, why:"I suoi fiori sono nascosti dentro piccoli frutti e in appartamento quasi non si vedono. Lo si tiene per le foglie." },
    { t:"mc", plant:"ficus", q:"La terra del ficus è asciutta in superficie ma bagnata in fondo da giorni. Cosa fai?", o:["Aspetti che asciughi anche più giù","Annaffi lo stesso, la superficie è asciutta","Lo metti al sole pieno per asciugarlo"], a:0, why:"Nei vasi grandi il fondo resta bagnato a lungo. La prova del dito va fatta un po’ più in profondità." }
  ]],
  // ---------- Zona 4: Fiori da balcone ----------
  f1:[[
    { t:"tf", plant:"geranio", q:"La petunia sopporta la sete meglio del geranio.", a:false, why:"Il geranio ha fusti carnosi che fanno da riserva. La petunia invece si affloscia appena la terra si secca." },
    { t:"mc", plant:"ortensia", q:"Ortensia al sole del pomeriggio: ogni giorno alle tre ha le foglie afflosciate. Cosa fai?", o:["La sposti dove ha solo il sole del mattino","La bagni sulle foglie a mezzogiorno","Le compri gli occhiali da sole"], a:0, why:"Il sole del mattino le basta. Quello del pomeriggio la sfinisce, anche con la terra bagnata." },
    { t:"tf", plant:"bouganville", q:"La bouganville è una rampicante: si appoggia a muri, ringhiere e pergolati.", a:true, why:"Ha rami lunghi e spinosi che si aggrappano. In vaso si può tenere anche ad alberello, potandola." }
  ],[
    { t:"tf", plant:"petunia", q:"Le petunie ricadenti sono perfette per vasi appesi e balconiere.", a:true, why:"I rami scendono e si coprono di fiori: una cascata di colore, se hanno abbastanza sole." },
    { t:"mc", plant:"ortensia", q:"Quale di queste piante da balcone sopporta meglio la mezz’ombra?", o:["L’ortensia","La bouganville","Il geranio"], a:0, why:"L’ortensia ama il fresco e la luce morbida. Bouganville e geranio senza sole fanno solo foglie." },
    { t:"tf", plant:"geranio", q:"I gerani edera hanno rami rigidi che crescono dritti verso l’alto.", a:false, why:"Hanno rami lunghi che ricadono e foglie lucide come l’edera: perfetti per le balconiere a cascata." }
  ]],
  f2:[[
    { t:"tf", q:"Il concime per piante da fiore contiene più potassio di quello per piante verdi.", a:true, why:"Il potassio aiuta fiori e frutti. L’azoto invece spinge le foglie: troppo azoto, tante foglie e pochi fiori." },
    { t:"mc", plant:"geranio", q:"Come togli i fiori secchi del geranio?", o:["Tagli lo stelo alla base","Strappi solo i petali, uno a uno","Li lasci: si tolgono da soli, col vento"], a:0, why:"Lasciando lo stelo, la pianta lo nutre per niente. Tolto tutto, mette le energie in fiori nuovi." },
    { t:"tf", plant:"petunia", q:"La petunia è parente di pomodori e patate.", a:true, why:"Stessa famiglia, le solanacee. Per fortuna da lei non si pretende il sugo." }
  ],[
    { t:"mc", plant:"ortensia", q:"L’ortensia in vaso è afflosciata già al mattino, con la terra asciutta. Cosa fai?", o:["La annaffi subito, a fondo","Aspetti sera, il sole di giorno brucia","La metti al sole per svegliarla"], a:0, why:"Afflosciata al mattino con la terra secca vuol dire sete vera. Al mattino è il momento giusto per bere." },
    { t:"tf", plant:"geranio", q:"Il geranio vuole la terra sempre bagnata, anche in superficie.", a:false, why:"Odia i ristagni: si annaffia quando la superficie è asciutta. Un po’ di asciutto gli fa bene." },
    { t:"tf", plant:"bouganville", q:"La bouganville in vaso vuole la terra sempre bagnata per fiorire.", a:false, why:"Al contrario: con la terra sempre bagnata fa foglie e marcisce. Un po’ di asciutto tra un’annaffiata e l’altra la fa fiorire." }
  ]],
  f3:[[
    { t:"tf", plant:"ortensia", q:"Per avere ortensie blu si usa spesso un prodotto a base di solfato di alluminio.", a:true, why:"Il blu nasce dall’alluminio che la pianta assorbe in terra acida. Il prodotto glielo rende disponibile." },
    { t:"mc", plant:"bouganville", q:"Di che colore possono essere le brattee della bouganville?", o:["Fucsia, viola, rosse, arancio, bianche","Solo verdi, come le foglie","Solo blu, se la terra è acida"], a:0, why:"Ce n’è per tutti i gusti. Il blu vero invece non esiste, nemmeno chiedendolo per favore." },
    { t:"tf", plant:"geranio", q:"Esistono gerani profumati, coltivati più per l’odore delle foglie che per i fiori.", a:true, why:"Sanno di rosa, limone o menta: basta sfiorarli. I fiori sono piccoli, ma il profumo ripaga." }
  ],[
    { t:"tf", plant:"petunia", q:"Esistono petunie con fiori a strisce o a stella, di due colori.", a:true, why:"Le varietà sono tantissime: righe, stelle, bordi chiari. Tutte vogliono comunque tanto sole." },
    { t:"mc", plant:"geranio", q:"In autunno le foglie del geranio diventano rossastre ai bordi. Cosa vuol dire, di solito?", o:["Freddo o un po’ di stress, niente di grave","È al massimo della felicità e si emoziona","Vuole il doppio dell’acqua, ha sete"], a:0, why:"Con le notti fresche molte foglie arrossiscono. È un avviso: l’inverno si avvicina." },
    { t:"tf", plant:"ortensia", q:"Le teste di ortensia lasciate seccare sulla pianta cambiano colore e si possono usare come fiori secchi.", a:true, why:"Sfumano verso il verde, il rosa antico o il bronzo. Tagliate a fine estate durano anni in un vaso." }
  ]],
  f4:[[
    { t:"tf", plant:"petunia", q:"La petunia supera senza problemi il gelo dell’inverno sul balcone.", a:false, why:"Viene dal Sud America caldo: al primo gelo serio si arrende. Per questo si coltiva come annuale." },
    { t:"mc", plant:"geranio", q:"In cosa radicano bene le talee di geranio?", o:["Terriccio leggero e appena umido","Un bicchiere di latte, per le ossa","Terra fradicia, così radicano prima"], a:0, why:"Il fusto carnoso marcisce nel bagnato. Terra leggera, poca acqua, e in qualche settimana ha le radici." },
    { t:"mc", plant:"bouganville", q:"Al riparo d’inverno la bouganville perde quasi tutte le foglie. Cosa fai?", o:["Niente: poca acqua e aspetti","La butti, è finita","La concimi tantissimo, per farla ripartire"], a:0, why:"Con il fresco va a riposo e si spoglia. In primavera, con il caldo e il sole, rimette foglie e brattee." }
  ],[
    { t:"tf", plant:"geranio", q:"Il geranio può passare l’inverno anche in casa, vicino a una finestra fresca e luminosa.", a:true, why:"Gli basta stare al riparo dal gelo, con tanta luce e poca acqua. Il caldo secco lo fa allungare." },
    { t:"mc", plant:"ortensia", q:"D’inverno, quanto annaffi l’ortensia in vaso?", o:["Poco, solo perché la terra non secchi del tutto","Come d’estate, ogni giorno","Mai, fino ad aprile"], a:0, why:"Senza foglie beve pochissimo. Ma le radici in vaso non devono seccarsi del tutto." },
    { t:"tf", plant:"petunia", q:"Dai semi di una petunia ibrida nascono piante identiche alla madre.", a:false, why:"Gli ibridi non si ripetono uguali: dai semi escono piante diverse, spesso meno belle. Meglio le talee." }
  ]],
  // ---------- Zona 5: Piante carnivore ----------
  c1:[[
    { t:"mc", plant:"dionea", q:"Una trappola della dionea si chiude e il giorno dopo si riapre vuota. Cosa è successo?", o:["Non c’era una preda viva, quindi niente digestione","Ha mangiato un insetto invisibile","Si è offesa e ha rinunciato"], a:0, why:"Per digerire deve sentire la preda che si agita dentro. Un dito o una pagliuzza non bastano: si riapre." },
    { t:"tf", q:"Le carnivore digeriscono gli insetti con degli enzimi, un po’ come uno stomaco.", a:true, why:"Sciolgono le parti molli e assorbono i nutrienti. Dell’insetto resta solo il guscio." },
    { t:"tf", plant:"dionea", q:"Ogni trappola della dionea si chiude solo un numero limitato di volte, poi annerisce.", a:true, why:"Ogni scatto costa energia. Dopo qualche chiusura la trappola muore e ne cresce una nuova." }
  ],[
    { t:"tf", plant:"sarracenia", q:"Le sarracenie attirano gli insetti con nettare, colori e venature.", a:true, why:"Il bordo dell’imbuto è dolce e scivoloso. L’insetto si sporge per assaggiare e cade dentro." },
    { t:"mc", plant:"nepenthes", q:"A cosa serve il coperchio dell’anfora della nepenthes?", o:["Para la pioggia e attira con il nettare","Si chiude di scatto sulla preda","È solo decorativo, come un cappellino"], a:0, why:"Non si chiude: tiene fuori buona parte della pioggia e sotto ha ghiandole di nettare che attirano le prede." },
    { t:"tf", plant:"drosera", q:"Alcune drosere crescono anche in Italia, nelle torbiere di montagna.", a:true, why:"La drosera rotundifolia vive sulle Alpi, in zone umide e protette. Non si raccoglie: si guarda." }
  ]],
  c2:[[
    { t:"tf", plant:"drosera", q:"La torba della drosera può seccarsi del tutto tra un’annaffiata e l’altra, come quella di un cactus.", a:false, why:"Viene dalle paludi: se la torba si secca, i tentacoli perdono le goccioline e la pianta soffre." },
    { t:"mc", q:"Oltre alla piovana, che acqua va bene per le carnivore?", o:["Demineralizzata o di osmosi","Frizzante, che è più leggera","Del rubinetto, ma bollita prima"], a:0, why:"Il problema sono i sali disciolti. Bollire l’acqua non li toglie: anzi, li concentra." },
    { t:"tf", plant:"sarracenia", q:"D’estate il sottovaso della sarracenia può restare con qualche centimetro d’acqua.", a:true, why:"In natura ha i piedi nel bagnato. Il metodo del sottovaso per lei è perfetto, con acqua senza sali." }
  ],[
    { t:"tf", plant:"nepenthes", q:"La nepenthes fa più anfore quando l’aria è secca.", a:false, why:"Le anfore costano fatica: con l’aria secca la pianta risparmia e smette di farle. Più umidità, più anfore." },
    { t:"mc", plant:"nepenthes", q:"In che terriccio sta bene la nepenthes?", o:["Arioso: torba con perlite o sfagno","Argilla pesante, che tiene l’acqua","Sabbia di mare, come in spiaggia"], a:0, why:"Le radici vogliono umido ma con tanta aria. Una terra pesante le soffoca." },
    { t:"tf", plant:"dionea", q:"Se sulla torba della dionea compaiono crosticine bianche, l’acqua è troppo calcarea.", a:true, why:"Sono i sali che restano quando l’acqua evapora. Meglio cambiare acqua prima che le radici ne risentano." }
  ]],
  c3:[[
    { t:"tf", plant:"drosera", q:"Una lampada LED per piante può sostituire il sole per una drosera tenuta in casa.", a:true, why:"Con una buona lampada a pochi centimetri, la drosera fa goccioline e colori come al sole." },
    { t:"tf", plant:"dionea", q:"La dionea digerisce una mosca in pochi minuti e si riapre subito.", a:false, why:"Ci vogliono di solito da cinque a dieci giorni. Poi si riapre e del pranzo resta solo il guscio." },
    { t:"mc", plant:"dionea", q:"Quante prede bisogna dare a una dionea che vive all’aperto?", o:["Nessuna: le cattura da sola","Una al giorno, data a mano con la pinzetta","Una bistecca la domenica, come premio"], a:0, why:"All’aperto si arrangia benissimo. Nutrirla a mano è un passatempo, non un obbligo." }
  ],[
    { t:"tf", plant:"nepenthes", q:"La nepenthes si può appendere vicino a una finestra luminosa, con le anfore che pendono.", a:true, why:"In natura si arrampica e lascia penzolare le anfore. In un vaso appeso si vede tutta la sua stranezza." },
    { t:"mc", plant:"drosera", q:"Dove sta meglio una drosera tenuta in casa?", o:["Sul davanzale più luminoso","In un armadio, tanto riposa","Accanto al termosifone, al calduccio"], a:0, why:"Senza tanta luce perde le goccioline e si allunga. Il termosifone le secca l’aria e la torba." },
    { t:"tf", plant:"drosera", q:"La drosera capensis è una delle carnivore più facili da tenere in casa.", a:true, why:"Non va in letargo, cresce in fretta e perdona parecchio. Basta acqua senza sali e tanta luce." }
  ]],
  c4:[[
    { t:"tf", plant:"dionea", q:"Durante il letargo la dionea può sembrare quasi morta, con poche foglie piccole.", a:true, why:"È normale: si ferma, perde le trappole grandi e aspetta la primavera. Il cuore della pianta è vivo." },
    { t:"mc", plant:"dionea", q:"Dove passa l’inverno la dionea di chi vive in appartamento?", o:["Al fresco e alla luce, sul balcone riparato","Sopra il termosifone, al caldo","Dentro un armadio al buio, a dormire"], a:0, why:"Le servono freddo e luce per riposare. Al caldo non va in letargo e si consuma." },
    { t:"tf", plant:"sarracenia", q:"In primavera si tagliano alla sarracenia le foglie secche dell’anno prima.", a:true, why:"Così fai posto alle nuove e la pianta resta pulita. Le parti ancora verdi si possono lasciare." }
  ],[
    { t:"tf", plant:"dionea", q:"Di solito le carnivore si rinvasano a fine inverno, prima che riprendano a crescere.", a:true, why:"Disturbarle mentre riposano è meno traumatico. In primavera ripartono già nella torba nuova." },
    { t:"mc", plant:"sarracenia", q:"Che vaso scegli per la sarracenia?", o:["Di plastica, alto, con i fori","Di terracotta grezza, piccolo e basso","Di metallo, che è più robusto e dura"], a:0, why:"La terracotta asciuga la torba e può rilasciare sali. Anche il metallo. In un vaso alto di plastica le radici stanno bene." },
    { t:"tf", plant:"drosera", q:"Alla torba delle carnivore si aggiunge terriccio universale, per nutrirle meglio.", a:false, why:"Il terriccio universale è concimato e brucia le loro radici. Si aggiunge perlite, che fa solo spazio all’aria." }
  ]],
  // ---------- Zona 6: Le dive di casa ----------
  d1:[[
    { t:"mc", plant:"pothos", q:"Pothos con foglie gialle sparse ovunque, terra fradicia da una settimana e acqua ferma nel coprivaso. La causa?", o:["Radici a mollo: troppa acqua","Troppo sole sulle foglie","Fame di concime, è a dieta"], a:0, why:"Coprivaso pieno vuol dire radici a mollo. Si svuota, si lascia asciugare e si controllano le radici." },
    { t:"mc", plant:"ficus", q:"Il ficus perde foglie verdi all’improvviso, il giorno dopo l’accensione del riscaldamento. Causa più probabile?", o:["Sbalzo di temperatura e aria secca","Troppa luce lunare d’inverno","Gli serve subito un vaso enorme"], a:0, why:"Odia i cambiamenti: caldo secco improvviso e foglie a terra. Lontano dal termosifone si calma." },
    { t:"tf", plant:"monstera", q:"Una monstera con foglie nuove gialle e molli e terra sempre bagnata va concimata per farla reagire.", a:false, why:"Il concime su radici che soffrono le brucia. Prima si sistema l’acqua, poi semmai il concime." }
  ],[
    { t:"mc", plant:"alocasia", q:"L’alocasia fa una foglia nuova e perde quella più vecchia. È normale?", o:["Sì: tiene poche foglie alla volta","No, sta morendo lentamente","Solo il lunedì, per la stanchezza"], a:0, why:"Molte alocasie fanno così: una entra, una esce. Si preoccupa chi la vede perdere anche le giovani." },
    { t:"tf", plant:"alocasia", q:"Sotto le foglie dell’alocasia conviene controllare spesso: il ragnetto rosso la adora.", a:true, why:"Aria secca e foglie lisce: il paradiso del ragnetto. Un’occhiata sotto le foglie ogni tanto evita guai." },
    { t:"mc", plant:"alocasia", q:"Durante il rinvaso trovi dei bulbetti tra le radici dell’alocasia. Cosa sono?", o:["Piccoli tuberi: nuove piante","Uova di insetto, da buttare","Sassolini del vivaio, per il drenaggio"], a:0, why:"Messi in terriccio umido e al caldo, con pazienza diventano alocasie nuove." }
  ]],
  d2:[[
    { t:"mc", plant:"spatifillo", q:"Spatifillo afflosciato con la terra bagnata, in un vaso senza fori. Lo annaffi?", o:["No: serve un vaso con i fori","Sì, così si rialza","Sì, con acqua ghiacciata per svegliarlo"], a:0, why:"Si affloscia anche quando le radici marciscono e non riescono più a bere. Con la terra bagnata, altra acqua peggiora tutto." },
    { t:"mc", plant:"pothos", q:"Parti per tre settimane. Cosa fai con il pothos?", o:["Una bella annaffiata, e lontano dal sole","Lo lasci con il sottovaso pieno per tre settimane","Lo chiudi in un sacchetto di plastica al sole"], a:0, why:"Lontano dal sole beve meno e regge. Tre settimane a mollo, invece, sono un marciume assicurato." },
    { t:"tf", plant:"sansevieria", q:"La sansevieria beve la stessa acqua d’estate al sole e d’inverno in casa.", a:false, why:"Caldo e luce la fanno crescere e consumare di più. La regola resta: acqua solo a terra asciutta." }
  ],[
    { t:"tf", plant:"fittonia", q:"Le venature della fittonia possono essere bianche, rosa o rosse, secondo la varietà.", a:true, why:"Per questo la chiamano anche pianta mosaico. Il disegno è il suo biglietto da visita." },
    { t:"mc", plant:"fittonia", q:"La fittonia cresce lunga e spoglia. Come la fai tornare compatta?", o:["Cimando le punte","Mettendola al buio, così si raccoglie","Annaffiandola di meno, così si stringe"], a:0, why:"Togliendo le punte si ramifica. E le punte tolte diventano talee." },
    { t:"tf", plant:"fittonia", q:"Le talee di fittonia non radicano mai: si compra una pianta nuova.", a:false, why:"Un rametto con qualche foglia, in acqua o in terra umida, in un paio di settimane ha le radici. Generosa." }
  ]],
  d3:[[
    { t:"mc", plant:"basilico", q:"Basilico d’inverno su un davanzale a nord, con la sola lampada da scrivania. Cosa ottieni?", o:["Fusti lunghi e deboli: la lampada non basta","Un cespuglio perfetto, da rivista","Fiori in due settimane, per la luce calda"], a:0, why:"La lampada da scrivania illumina te, non lui. Serve una lampada per piante, vicina e accesa per ore." },
    { t:"tf", plant:"orchidea", q:"Foglie dell’orchidea rossastre ai bordi possono voler dire troppa luce.", a:true, why:"È il suo modo di proteggersi. Un po’ di rossore va bene, macchie secche invece sono scottature." },
    { t:"mc", plant:"zamioculcas", q:"Zamioculcas in un angolo buio: fa steli nuovi lunghissimi e inclinati. Cosa vuol dire?", o:["Cerca la luce: avvicinala alla finestra","È al massimo della salute, festeggia","Ha troppa acqua e si allunga"], a:0, why:"Sopravvive al buio, ma si allunga per cercare luce. Più vicina alla finestra cresce compatta." }
  ],[
    { t:"mc", plant:"maranta", q:"Perché la maranta è chiamata “pianta della preghiera”?", o:["La sera alza le foglie come mani giunte","Fiorisce solo la domenica mattina","Cresce volentieri vicino alle chiese"], a:0, why:"Muove le foglie seguendo la luce: la sera le chiude, la mattina le riapre." },
    { t:"tf", plant:"maranta", q:"Alla maranta va bene qualsiasi acqua, anche molto calcarea.", a:false, why:"Come la calathea, soffre il calcare: le punte seccano. Acqua piovana o lasciata riposare la aiuta." },
    { t:"mc", plant:"maranta", q:"Vicino a una finestra a sud la maranta ha foglie sbiadite, quasi trasparenti. Cosa fai?", o:["La sposti in luce indiretta","La annaffi di più, è disidratata","Le dai ancora più sole, si abitua"], a:0, why:"Il sole diretto le cancella il disegno. Luce sì, raggi no." }
  ]],
  d4:[[
    { t:"mc", q:"Piccoli insetti verdi o neri ammassati sulle punte tenere di una pianta. Chi sono?", o:["Afidi","Ragnetti rossi, in versione verde","Formiche vegetariane, molto rare"], a:0, why:"Gli afidi amano i germogli teneri. Un getto d’acqua e un po’ di sapone molle di solito bastano." },
    { t:"tf", plant:"spatifillo", q:"Contro i moscerini del terriccio aiuta lasciar asciugare bene la superficie tra un’annaffiata e l’altra.", a:true, why:"Le loro larve vivono nella terra sempre umida. Superficie asciutta: niente asilo nido." },
    { t:"mc", q:"Trovi la cocciniglia su una pianta. Prima cosa da fare?", o:["Isolarla dalle altre piante","Metterla tra le altre, per farle compagnia","Annaffiarla di più, così li annega"], a:0, why:"Prima si ferma il contagio, poi si cura: cotton fioc con alcol, o un prodotto adatto." }
  ],[
    { t:"tf", plant:"begonia", q:"Sotto, le foglie della begonia maculata sono rosse.", a:true, why:"Sopra pois argentati, sotto rosso intenso. Una pianta che si veste bene da tutte e due le parti." },
    { t:"mc", plant:"begonia", q:"Dove sta bene la begonia maculata?", o:["In luce intensa ma indiretta","Sole pieno sul balcone, d’estate","Al buio, in cantina, al fresco"], a:0, why:"Il sole diretto le brucia le foglie, il buio le spegne i pois. Una via di mezzo luminosa." },
    { t:"tf", plant:"begonia", q:"La begonia maculata è tossica per cani e gatti.", a:true, why:"Soprattutto le radici e i fusti. Meglio su una mensola, lontana da zampe e musi curiosi." }
  ]],
  // ---------- Zona 7: Sassi viventi e grasse rare ----------
  g1:[[
    { t:"mc", plant:"petunia", q:"Petunia su un balcone a nord: tante foglie, quasi niente fiori. Cosa le manca?", o:["Sole: ne vuole diverse ore","Acqua: le petunie bevono tanto","Concime per piante verdi, ricco di azoto"], a:0, why:"Senza sole diretto la petunia fa foglie e aspetta. Il concime da foglie peggiorerebbe la situazione." },
    { t:"tf", plant:"rosmarino", q:"In un vaso nero piccolo al sole pieno di luglio, il rosmarino può soffrire perché le radici si scaldano troppo.", a:true, why:"Il vaso scuro e piccolo diventa un forno. Vaso più grande e chiaro, o un po’ d’ombra sul vaso." },
    { t:"mc", plant:"geranio", q:"Geranio in pieno sole, a luglio: foglie piccole bordate di rosso e terra sempre secca. Cosa fai?", o:["Lo annaffi con più regolarità","Lo metti all’ombra fitta, sotto il tavolo","Lo concimi il triplo, è deperito"], a:0, why:"Il sole gli piace, la sete no. Con acqua regolare torna verde e rifiorisce." }
  ],[
    { t:"tf", plant:"echeveria", q:"Dall’echeveria si possono ottenere nuove piante anche da una sola foglia.", a:true, why:"Staccata intera, asciugata e appoggiata sul terriccio, fa radici e una rosetta nuova." },
    { t:"mc", plant:"echeveria", q:"In pieno sole le foglie dell’echeveria si colorano di rosa ai bordi. È un problema?", o:["No: è una reazione normale alla luce","Sì, sta marcendo dai bordi","Sì, vuole più acqua, arrossisce dalla sete"], a:0, why:"Molte echeverie arrossiscono con tanta luce. È salute, non malattia." },
    { t:"tf", plant:"echeveria", q:"Per annaffiare l’echeveria conviene versare l’acqua al centro della rosetta.", a:false, why:"L’acqua ferma al centro la fa marcire. Si annaffia la terra, non la rosetta." }
  ]],
  g2:[[
    { t:"mc", plant:"ficodindia", q:"Fico d’India in casa d’inverno, annaffiato ogni settimana come d’estate. Cosa rischia?", o:["Marciume e crescita molle","Di fiorire a gennaio, sotto il panettone","Niente: ama l’acqua tutto l’anno"], a:0, why:"D’inverno riposa: con poca luce e tanta acqua fa pale molli, pallide e marce." },
    { t:"tf", plant:"zamioculcas", q:"Zamioculcas con gli steli raggrinziti e la terra secca da due mesi: va annaffiata a fondo.", a:true, why:"Anche le borracce si svuotano. Una bella bevuta, poi di nuovo il suo ritmo lento." },
    { t:"mc", plant:"limone", q:"Limone in vaso ad agosto: foglie che si accartocciano nelle ore calde, terra asciutta anche in profondità. Cosa fai?", o:["Lo annaffi a fondo, mattina o sera","Aspetti l’autunno, prima o poi piove","Lo concimi, così si rinforza"], a:0, why:"D’estate in vaso beve tanto. Meglio bagnare a fondo nelle ore fresche che un goccio sotto il sole." }
  ],[
    { t:"tf", plant:"haworthia", q:"L’haworthia è una succulenta piccola, perfetta anche per i davanzali stretti.", a:true, why:"Cresce piano e resta compatta. Un vasetto basta per anni." },
    { t:"mc", plant:"haworthia", q:"D’estate, quando annaffi l’haworthia?", o:["Quando la terra è asciutta del tutto","Ogni giorno, è estate","Mai: vive di rugiada"], a:0, why:"Come tutte le succulente: bevuta abbondante, poi terra asciutta. D’inverno ancora meno." },
    { t:"tf", plant:"haworthia", q:"Alcune haworthie hanno sulla punta delle foglie delle “finestre” trasparenti che fanno entrare la luce.", a:true, why:"In natura vivono mezze sepolte: le finestre portano la luce dentro la foglia." }
  ]],
  g3:[[
    { t:"mc", plant:"ficodindia", q:"Sulle pale del fico d’India compaiono batuffoli bianchi che, schiacciati, macchiano di rosso. Cosa sono?", o:["Cocciniglia","Una muffa innocua, va via da sola","Neve fuori stagione, a luglio"], a:0, why:"Il colorante carminio veniva proprio da una cocciniglia del fico d’India. Bella storia, pessima ospite." },
    { t:"tf", plant:"salvia", q:"L’oidio, la polvere bianca sulle foglie, è favorito da aria ferma e umidità.", a:true, why:"Piante strette e senza aria sono il suo terreno ideale. Spazio tra i vasi e acqua sulla terra, non sulle foglie." },
    { t:"mc", plant:"olivo", q:"L’olivo ha le foglie coperte da una patina nera appiccicosa. Cosa c’è dietro, di solito?", o:["Melata di insetti, con sopra una muffa","Smog di città e basta","Il colore naturale delle foglie adulte"], a:0, why:"La patina si chiama fumaggine: cresce sulla melata degli insetti. Si eliminano gli insetti e poi si lava." }
  ],[
    { t:"tf", plant:"mammillaria", q:"I fiori della mammillaria spuntano spesso in cerchio intorno alla cima, come una corona.", a:true, why:"Una coroncina di fiorellini intorno alla testa. Per questo è tra i cactus più amati." },
    { t:"mc", plant:"mammillaria", q:"La cima della mammillaria si allunga, stretta e pallida. Cosa le manca?", o:["Luce","Acqua, si sta stirando per bere","Spine nuove, quelle vecchie sono stanche"], a:0, why:"Al buio i cactus si allungano verso la luce e perdono la forma. Un danno che non si ripara: si previene." },
    { t:"tf", plant:"mammillaria", q:"La mammillaria resta sempre una testa sola e non fa mai figli.", a:false, why:"Molte fanno figli alla base e con gli anni diventano un cuscino di palline spinose." }
  ]],
  g4:[[
    { t:"mc", plant:"ficodindia", q:"Rinvasando il fico d’India si sono rotte alcune radici. Quando lo annaffi?", o:["Dopo una settimana circa","Subito, abbondantemente, per lo stress","Mai più: ormai sa cavarsela"], a:0, why:"Le radici rotte nel bagnato marciscono. Si aspetta che cicatrizzino, poi si riprende con calma." },
    { t:"tf", plant:"sansevieria", q:"In un vaso troppo stretto la sansevieria può arrivare a spaccarlo.", a:true, why:"I rizomi spingono forte. Se il vaso si deforma, è ora di dividerla o di cambiarle casa." },
    { t:"mc", plant:"limone", q:"Limone nello stesso vaso da cinque anni, radici che girano tutto intorno alla terra. Cosa fai a fine inverno?", o:["Lo rinvasi un po’ più grande","Lo lasci così per sempre, si è affezionato","Gli tagli tutte le radici, così ripartono"], a:0, why:"Le radici a spirale soffocano la pianta. Un vaso appena più grande e terra nuova lo rimettono in moto." }
  ],[
    { t:"tf", plant:"lithops", q:"I lithops si mimetizzano tra i sassi per non farsi mangiare.", a:true, why:"Nel deserto un boccone d’acqua fa gola a tutti. Sembrare un sasso è la difesa migliore." },
    { t:"mc", plant:"lithops", q:"Che vaso per un lithops?", o:["Profondo, con terriccio minerale","Basso e pieno di torba","Un bicchiere d’acqua, per vederlo meglio"], a:0, why:"Le radici scendono in profondità. La torba trattiene acqua: per loro è una trappola." },
    { t:"tf", plant:"lithops", q:"In piena estate i lithops vanno annaffiati più spesso, come le piante da balcone.", a:false, why:"Con il caldo forte si fermano e bevono pochissimo. È il momento di dimenticarseli, quasi del tutto." }
  ]],
  // ---------- Zona 8: Collezione rara ----------
  h1:[[
    { t:"mc", plant:"ortensia", q:"Per le acidofile annaffiate con acqua molto calcarea, cosa si usa più spesso?", o:["Acqua piovana o demineralizzata","Acqua frizzante, più acida","Un pizzico di sale, per bilanciare"], a:0, why:"Meno calcare, meno problemi di assorbimento. Il sale invece è veleno per tutte." },
    { t:"tf", plant:"geranio", q:"Il geranio non è un’acidofila: l’acqua del rubinetto calcarea di solito la sopporta.", a:true, why:"È molto meno esigente di ortensia e gardenia. Il suo problema è il ristagno, non il calcare." },
    { t:"mc", plant:"petunia", q:"Petunia con foglie gialle in basso e terra sempre bagnata, in una balconiera senza fori. Cosa fai?", o:["Fori e terra che drena","Concime, le foglie gialle sono fame","Ancora più acqua, ha sete d’estate"], a:0, why:"Senza fori l’acqua resta sul fondo e le radici marciscono. Il concime non salva radici annegate." }
  ],[
    { t:"tf", plant:"gardenia", q:"I fiori della gardenia sono bianchi e profumatissimi, e invecchiando diventano color crema.", a:true, why:"Il profumo riempie una stanza. Dopo qualche giorno il bianco ingiallisce: è normale." },
    { t:"mc", plant:"gardenia", q:"Dove sta bene la gardenia d’estate?", o:["Luce intensa, ma riparata nelle ore calde","Sole pieno tutto il giorno, è estiva","Al buio, al fresco, come in cantina"], a:0, why:"Le serve luce per fiorire, ma il sole rovente la stressa e le fa perdere i boccioli." },
    { t:"tf", plant:"gardenia", q:"La gardenia vuole la terra sempre fradicia, perché ama l’umidità.", a:false, why:"Aria umida sì, radici a mollo no. Un sottovaso con ghiaia e acqua, senza toccare il vaso, aiuta." }
  ]],
  h2:[[
    { t:"mc", plant:"limone", q:"Limone con foglie gialle e una gomma ambrata che cola dalla base del tronco. Cosa sospetti?", o:["Marciume al colletto, spesso da troppa acqua","Sta facendo il miele","Niente, è resina normale degli agrumi"], a:0, why:"Si chiama gommosi: è un fungo favorito da terra bagnata e ferite. Si interviene subito." },
    { t:"tf", plant:"olivo", q:"L’olivo in vaso va concimato soprattutto in pieno inverno.", a:false, why:"Il concime serve quando cresce, in primavera e in estate. D’inverno riposa e il concime resta lì, a salare la terra." },
    { t:"mc", plant:"rosmarino", q:"Dopo un inverno umido il rosmarino ha aghi che seccano a chiazze e la terra non asciuga mai. Cosa fai?", o:["Terriccio più drenante e meno acqua","Più acqua, sta seccando","Un vaso senza fori, così la terra resta uniforme"], a:0, why:"Il rosmarino muore di umido più che di freddo. Terra leggera e acqua solo a terra asciutta." }
  ],[
    { t:"tf", plant:"kumquat", q:"I frutti del kumquat restano sulla pianta a lungo, anche per mesi.", a:true, why:"Per questo d’inverno è così decorativo: piccole lanterne arancioni tra le foglie." },
    { t:"mc", plant:"kumquat", q:"Al Nord, dove passa l’inverno il kumquat in vaso?", o:["Al fresco e alla luce, al riparo dal gelo","Accanto al termosifone, al calduccio","Al buio in cantina, a dormire"], a:0, why:"Regge il freddo meglio del limone, non il gelo forte. Al caldo secco perde foglie e frutti." },
    { t:"tf", plant:"kumquat", q:"Nel kumquat la buccia è dolce e la polpa è aspra.", a:true, why:"Al contrario degli altri agrumi. Per questo si mangia intero: l’agrodolce è il punto." }
  ]],
  h3:[[
    { t:"mc", plant:"sarracenia", q:"A fine estate le trombe della sarracenia diventano nere dall’alto. È grave?", o:["No: in autunno le trombe vecchie seccano","Sì, va buttata","Sì, ha mangiato troppo e ha fatto indigestione"], a:0, why:"Ogni tromba ha una stagione. In autunno si prepara al riposo e lascia andare quelle vecchie." },
    { t:"tf", plant:"nepenthes", q:"Le nepenthes di montagna amano notti fresche, quelle di pianura un caldo costante.", a:true, why:"Si chiamano highland e lowland. Sbagliare tipo vuol dire una pianta sempre a disagio." },
    { t:"mc", plant:"drosera", q:"Drosera senza goccioline, in una stanza riscaldata e lontana dalla finestra. Prima cosa da provare?", o:["Più umidità e più luce","Più concime, per rimetterla in forze","Acqua del rubinetto, ricca di minerali"], a:0, why:"Le goccioline spariscono con aria secca e poca luce. Il concime non c’entra, il rubinetto peggiora." }
  ],[
    { t:"tf", plant:"cephalotus", q:"Il cephalotus viene dall’Australia.", a:true, why:"Da un angolo piccolo dell’Australia sud-occidentale. Ovunque altrove è un ospite delicato." },
    { t:"mc", plant:"cephalotus", q:"Il cephalotus fa due tipi di foglie. Quali?", o:["Foglie piatte e foglie ad anfora","Solo spine, come i cactus","Foglie normali e radici volanti"], a:0, why:"Le foglie piatte fanno fotosintesi, le anfore cacciano. Un lavoro diviso con ordine." },
    { t:"tf", plant:"cephalotus", q:"Il cephalotus cresce velocissimo e va rinvasato ogni pochi mesi.", a:false, why:"Cresce piano e odia essere disturbato. In un vaso alto e arioso può stare qualche anno." }
  ]],
  h4:[[
    { t:"mc", plant:"orchidea", q:"Sullo stelo della phalaenopsis spunta una piantina con le sue radici. Cos’è?", o:["Un keiki, una piantina figlia","Un insetto travestito da foglia","Un errore del vivaio, va tolto subito"], a:0, why:"Keiki in hawaiano vuol dire bambino. Quando le radici sono lunghe qualche centimetro, si stacca e si invasa." },
    { t:"tf", plant:"orchidea", q:"L’acqua ferma nel cuore delle foglie della phalaenopsis può farla marcire.", a:true, why:"Il cuore è il punto da cui cresce. Se resta bagnato, il marciume arriva lì e la pianta è finita." },
    { t:"mc", plant:"tillandsia", q:"Tillandsia con la base nera e molle che si sfalda. La causa?", o:["È rimasta bagnata troppo a lungo","Troppa luce, si è bruciata dal basso","Troppo poca acqua, si sta sfaldando"], a:0, why:"Dopo il bagno va scolata e asciugata in fretta, a testa in giù. L’acqua ferma alla base la marcisce." }
  ],[
    { t:"tf", plant:"vanda", q:"Le radici della vanda possono diventare lunghissime, anche più di mezzo metro.", a:true, why:"Pendono nell’aria come una tenda. Per questo si tiene appesa, in un cesto o in un vaso alto di vetro." },
    { t:"mc", plant:"vanda", q:"Dove sta bene la vanda d’estate?", o:["Luminoso e arieggiato, sole del mattino","Al buio, in bagno, per l’umidità","Sopra il termosifone spento, al riparo"], a:0, why:"Tanta luce e aria che circola. Il buio non la fa fiorire, l’aria ferma le fa marcire le radici." },
    { t:"tf", plant:"vanda", q:"Con aria ferma e umida la vanda soffre: le radici vogliono asciugare tra un bagno e l’altro.", a:true, why:"Bagnate e poi asciutte, come sui rami dove vive. Sempre umide, marciscono." }
  ]],
};
// Il livello di una domanda della banca è quello della lezione in cui finisce (zone difficili: 3 nei casi, 2 nella pianta nuova)
Object.entries(BANK).forEach(([id, lessons]) => {
  const st = STEPS.find(x => x.id === id); if (!st) return;
  const written = [st.items, ...(EXTRA[id] || []).map(l => l.items)];
  lessons.forEach((items, k) => { const lvl = (written[k] || [])[0]?.lv; if (lvl) items.forEach(it => { if (!it.lv) it.lv = lvl; }); });
});
