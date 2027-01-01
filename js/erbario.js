/* ===================== ERBARIO: IL QUADERNO =====================
   L'erbario non è più una lista: è un quaderno di piante "pressate", diviso in capitoli (le zone del percorso).
   - Ogni pianta è una card pulita: niente nastro, righe o timbri (troppo "appunto appeso"). Appena la incontri è
     disegnata a colori; le piante non ancora trovate hanno solo la sagoma, nel riquadro tratteggiato.
   - La scheda si riempie man mano che la conosci: gli appunti si aggiungono uno alla volta, e i cartellini
     (Acqua, Dove metterla, Origine) si sbloccano con la conoscenza. La data di scoperta è nella scheda.
   - Origine: una mappa del mondo da quaderno con il punto da cui viene la pianta, e perché questo spiega come curarla.
   - Schedina da frigo: quando la conosci del tutto, un'immagine con le regole di cura da salvare o condividere.
   Si carica DOPO app.js: usa le sue funzioni (modal, plantSVG, kOf...) e quelle di esercizi.js (stepPlants, PLACE). */

// Da dove viene ogni pianta: [longitudine, latitudine], nome del posto, e perché questo spiega la cura
const ORIGIN = {
  basilico:   [78, 21, "Asia tropicale (India)", "Viene dai tropici: ama caldo e sole, e sotto i 10 gradi soffre."],
  pothos:     [-149.8, -17.5, "Polinesia francese", "Si arrampica sugli alberi della foresta, all’ombra delle chiome: per questo regge poca luce."],
  sansevieria:[8, 7, "Africa occidentale", "Cresce in zone aride e sassose: le foglie sono serbatoi d’acqua."],
  menta:      [15, 48, "Europa e Mediterraneo", "Nasce lungo fossi e rive umide: vuole terra fresca."],
  olivo:      [36, 34, "Mediterraneo orientale", "Sole cocente, estati secche e terra povera: in vaso vuole proprio questo."],
  rosmarino:  [2, 40, "Mediterraneo", "Cresce sulle scogliere battute dal vento: tanto sole, poca acqua."],
  lavanda:    [5, 44, "Mediterraneo occidentale", "Colline sassose e assolate: terra magra, mai bagnata."],
  ficodindia: [-102, 22, "Messico", "Deserti caldi: le pale accumulano acqua per i mesi secchi."],
  monstera:   [-92, 16, "Messico e America centrale", "Foresta pluviale: si arrampica verso la luce, ama caldo e umidità."],
  calathea:   [-52, -10, "Brasile", "Sottobosco amazzonico: umidità alta, luce filtrata, niente sole diretto."],
  orchidea:   [122, 12, "Filippine e Sud-est asiatico", "Vive aggrappata ai rami: radici all’aria, mai nella terra bagnata."],
  felce:      [-75, 5, "Tropici americani", "Sottobosco umido: senza umidità le fronde seccano."],
  zamioculcas:[36, -5, "Africa orientale", "Lunghe stagioni secche: sotto terra ha rizomi che fanno da riserva d’acqua."],
  spatifillo: [-73, 6, "Colombia e Venezuela", "Sottobosco tropicale: luce filtrata e terra sempre un po’ umida."],
  limone:     [95, 25, "Asia sud-orientale", "Clima caldo e mite: il gelo lo danneggia, il sole lo fa fruttificare."],
  salvia:     [20, 42, "Mediterraneo (Balcani)", "Pendii assolati e secchi: le foglie pelose trattengono l’umidità."],
  tillandsia: [-90, 15, "America centrale e meridionale", "Vive sui rami, senza terra: beve dall’aria e dalla pioggia."],
  ficus:      [92, 25, "India nord-orientale", "Albero gigante della foresta: in casa vuole tanta luce, ma non sole che brucia."],
  geranio:    [22, -33, "Sudafrica", "Zone calde e soleggiate: regge la siccità meglio dell’acqua in eccesso."],
  petunia:    [-58, -30, "Argentina e Brasile", "Praterie assolate: senza sole pieno non fiorisce."],
  ortensia:   [138, 36, "Giappone", "Boschi freschi e umidi: mezz’ombra e tanta acqua d’estate."],
  bouganville:[-43, -22, "Brasile", "Caldo e sole tropicale: fiorisce bene solo in pieno sole."],
  dionea:     [-78, 34.5, "Carolina del Nord e del Sud", "Paludi povere di nutrienti: per questo cattura insetti. Vuole acqua piovana."],
  sarracenia: [-84, 31, "Sud-est degli Stati Uniti", "Torbiere assolate: sole pieno e terra sempre bagnata."],
  drosera:    [19, -34, "Sudafrica", "Terreni umidi e poveri: le goccioline appiccicose catturano piccoli insetti."],
  nepenthes:  [114, 1, "Borneo", "Foresta tropicale umida: senza umidità non fa gli ascidi."],
  alocasia:   [105, 10, "Sud-est asiatico", "Sottobosco caldo e umido: soffre le correnti fredde."],
  fittonia:   [-75, -9, "Perù (Amazzonia)", "Tappezza il suolo della foresta: ombra e umidità alta."],
  maranta:    [-48, -8, "Brasile", "Sottobosco tropicale: la sera chiude le foglie come mani in preghiera."],
  begonia:    [-45, -20, "Brasile", "Foreste umide: ama l’umidità nell’aria, ma non le foglie bagnate."],
  echeveria:  [-99, 19, "Messico", "Altopiani soleggiati: la rosetta di foglie conserva l’acqua."],
  haworthia:  [24, -33, "Sudafrica", "Cresce all’ombra di sassi e cespugli: luce sì, sole cocente no."],
  mammillaria:[-104, 24, "Messico", "Deserti: tanta luce, acqua rarissima."],
  lithops:    [17, -27, "Namibia e Sudafrica", "Deserto: si mimetizza tra i sassi. Beve solo poche settimane l’anno."],
  fenestraria:[16, -27.5, "Namibia meridionale e Namaqualand", "Sabbia e sole fortissimo: vive mezza sepolta, con pochissima acqua e tanta luce."],
  pleiospilos:[24, -33, "Karoo, Sudafrica", "Altopiano secco con piogge rare: le foglie sono serbatoi, l’acqua va data poco."],
  conophytum: [18.5, -30, "Succulent Karoo, tra Sudafrica e Namibia", "Piove d’inverno e l’estate è torrida: per questo d’estate dorme e non beve."],
  titanopsis: [22, -29.5, "Sudafrica, tra Bushmanland e alto Karoo", "Affioramenti di calcare e piogge scarse: le foglie imitano i sassi che ha intorno."],
  lithopsrossa:[15.2, -26.6, "Costa del Namib, Namibia", "Deserto con le nebbie dall’oceano: tira avanti con pochissima acqua."],
  gardenia:   [112, 24, "Cina meridionale", "Boschi caldi e umidi: terra acida e luce senza sole forte."],
  kumquat:    [114, 27, "Cina meridionale", "Agrume rustico: regge il freddo meglio del limone."],
  cephalotus: [117, -34.5, "Australia sud-occidentale", "Paludi costiere: terra umida e tanta luce."],
  ciclamino:  [36, 34, "Mediterraneo orientale", "Boschi e pietraie: fiorisce col fresco, e d’estate dorme sotto terra."],
  viola:      [-1, 52, "Giardini inglesi dell’Ottocento", "In natura non esiste: l’hanno creata i giardinieri, incrociando viole selvatiche."],
  pinguicula: [-98, 18, "Messico e America centrale", "Rocce umide e muschiose: luce filtrata, estate bagnata e inverno asciutto."],
  utricularia:[30, -30, "Sudafrica orientale", "Pareti di roccia dove l’acqua gocciola sempre: terra povera e zuppa."],
  anthurium:  [-77, 2, "Colombia ed Ecuador", "Foresta calda e umida: luce filtrata, e radici che stanno anche all’aria."],
  stella:     [-99, 17.5, "Messico", "Pendii caldi e boscosi: niente gelo, e d’inverno notti lunghe che la fanno arrossire."],
  giada:      [27, -33, "Sudafrica orientale", "Colline sassose e secche: le foglie fanno da riserva d’acqua."],
  rosario:    [25, -32.5, "Capo Orientale, Sudafrica", "Striscia per terra all’ombra dei cespugli: tanta luce, poco sole diretto."],
  platicerio: [153, -27, "Australia orientale e Giava", "Vive aggrappato ai tronchi: beve la pioggia, poi si asciuga."],
  olmo:       [113, 30, "Cina, Corea e Giappone", "Boschi e pendii con quattro stagioni vere: per questo sta meglio fuori."],
  vanda:      [100, 15, "Sud-est asiatico", "Appesa ai rami nel caldo umido: radici all’aria, nessun vaso."]
};

// Continenti disegnati a mano (longitudine, latitudine): una mappa da quaderno, non un atlante
// Terre emerse: la mappa disegnata da Pat (world-map.svg), riportata nello spazio della mappa (1 unità = 1 grado,
// longitudine 0..360, latitudine 90..-90 → y 0..180) e semplificata per pesare poco
const LAND_D = "M81.6 22.6L83.6 23.7L86.1 23.6L86.5 22.8L85.4 21.5L82.7 21.6L81.6 22.6ZM19.9 27.5L19.5 29L19.7 29.7L21.5 31.5L20.9 32.6L21 33.2L25.6 35.9L25.8 36.6L23.6 38.6L31.7 36.2L38.8 35L41.9 35.1L44.6 35.7L50.1 38.1L55.4 42L57.5 44.3L59.1 46.5L61.6 53.8L63.3 56.7L65.6 59.8L70.6 65.3L71.7 66.1L71.9 65.5L71.2 63.1L76 68.3L78.7 70.8L81.8 72.8L85.2 74.5L92.2 77.1L97 79.6L100 81.7L104.2 83.2L104.7 84.8L104.7 86L102.9 91.6L103 94.1L103.8 96.9L105.5 100L108.1 103.3L109.7 107.5L110.4 112.6L110.2 118.5L109 125.3L108.1 134.5L108.3 137L110 138.9L111.2 139.5L114.2 140L115.7 139.6L114.3 137.5L114.1 136.4L114.8 133.7L118 129.6L129.6 118.7L133.3 113.7L139.3 109.2L140.8 107.1L143.8 100.8L144 97.8L143.1 95.3L141 93.4L132.9 89.2L129.4 85.7L123.4 82.1L118.7 80.3L111.9 79.2L108.5 79.8L104.7 81.3L102.4 81.3L100.7 80.2L99.1 76.8L98.4 76L95.4 74.6L95 73.9L94.9 71.1L94.2 70.8L89.6 71.8L88.4 71.3L87.4 70.4L86.7 68.9L86.3 66.4L87.3 64.3L90.2 63L95.1 62.7L99.1 63.3L101.7 65.4L102 65.2L101.8 63.2L102.5 61.4L106.2 56.6L112 51.2L114.5 49.6L116.7 48.5L120.4 47.6L118.7 46.9L117.5 45.8L117.1 45.1L117.2 44.4L117.9 43.9L122.6 43.3L123.4 43.5L123.7 45.2L124.2 45.7L126.5 46L127.3 45.8L127.6 45.1L126.7 42.6L124.3 39.7L120.7 36.7L117.6 35L114.6 35.2L109 33.5L107.3 33.2L106.2 33.5L105.7 34.3L105.1 38.1L103.6 40.4L102 41.1L99.6 39.3L92.1 36.6L90 35.3L89.8 33.9L92.5 31.7L95.5 30.9L100.9 30.7L100 29.2L100 28.5L101.2 26.8L102.2 26.2L104.8 26.2L107.5 27.3L107.9 27.9L106.5 29.2L106.5 29.8L107.5 30.4L112.5 31.4L114.9 31.5L116.8 31.2L118.1 30.6L118.9 29.6L118.4 28.4L116.7 27.1L109.6 24.1L102.6 22.2L99.9 21.9L95.8 22.2L94.5 22.5L93.7 23.3L94.2 24.2L96.6 25.6L96.1 26.2L95.4 26.3L93.2 25.5L90.8 24L90.5 22.9L91.3 22.2L89.6 21.5L87.5 22.4L84.1 25.9L82.2 26.9L80.8 26.4L81.3 25.2L80.3 23.9L77.6 22.4L72.4 21.5L66 21.2L62.1 21.8L60.7 22.8L60.9 23.2L65.3 24L66.1 25L63.9 25.4L29.1 24.5L25.3 24.8L23.3 25.4L21.8 26L19.9 27.5ZM166.6 14.5L159.6 14L152.4 12.7L141.6 12.9L123.7 13.9L120.8 14.4L111.4 17.7L111.1 18.1L111.5 18.5L113.2 19.3L120.7 19.8L123.7 20.9L126.4 23.6L128.8 28.8L130.1 30.8L133.5 33.4L135.4 34.1L137.1 34.1L138.7 33.2L140.5 30.8L141.8 29.6L149.8 27L154.2 26.2L157.3 25.2L158.3 24.5L160.6 21L162 16.9L166.6 15.1L166.9 14.9L166.6 14.5ZM174.2 37L174.7 38.5L176.7 39.9L175.4 41.5L175.8 42.4L175.1 43.3L177 43.2L180.4 42.7L181.2 42.2L181.3 41.2L177.9 38L177.4 36.3L176.2 35.7L175.2 35.7L174.2 37ZM174 39.2L172.4 38.9L170.6 39.8L170.4 41.9L171.9 42.1L173.6 41.5L174.1 40.2L174 39.2ZM227.3 101L226.8 101.1L225.2 103.3L222.8 104.6L222.3 105.8L222.6 107.7L221.7 109.8L222 111.6L223 112.7L224.8 112.6L225.9 111L228.3 103.6L228 101.5L227.3 101ZM340.3 24.9L318.4 23.1L307 23.5L297 22L290.9 20.5L284.4 19.7L277.6 19.6L270.4 20.2L257.1 22.6L253.2 23.9L251 25.2L250.3 27L249.9 26.9L248.8 23.7L248.2 23.5L246.4 24.8L244.3 25.5L241.1 26.1L226.7 26.7L222.9 27.2L215.2 29.8L214.3 29.7L213.7 29L217.2 28.5L217.8 28.3L217.7 27.3L210.1 26L205.3 25.7L200.9 25.9L196.9 26.6L193.3 27.9L186.1 32.5L185.3 33.5L185.3 34.3L187 35.7L190.8 37.2L192.9 37.1L195 36.4L197 34.8L200.4 30.9L202.5 29.3L203.2 29.9L201.9 33.3L202.3 33.9L204.9 34.3L205.3 34.8L202.5 36.5L196.6 38.7L194.2 39L192.2 38.8L190.7 38.1L188.6 37.8L186.9 39.8L185.3 40.8L178.1 44.4L177 45.5L176.8 46.5L177.6 48.1L177.1 48.7L174.2 49.4L172 50.7L171.4 51.7L171.6 53.9L173.6 55.1L176.8 55.2L179.8 53.5L184.2 50L186.7 49.3L189.4 49.9L192.5 51.7L193.9 53.3L192.6 55L194 55.5L195.4 54.7L196.4 52.9L195.7 50.8L194.3 49.3L199.8 54.2L201.3 54.8L202.4 54.5L204.1 53.1L204.9 53.1L207.1 55.3L208.3 55.8L212.8 56.4L213.6 57L213.9 57.7L213.6 58.7L212.5 59.5L210.4 60.2L207.4 60.7L197.2 61L194.9 60.6L191.8 59.2L190.8 58.5L189.9 56.9L188.8 56.3L183.9 56.1L180.1 56.4L176.7 57.3L173.5 58.9L170.6 61.2L166.1 66.8L164 71.7L163.8 73.9L164.1 76.1L165.1 78.2L168.6 82.3L170.8 83.7L173.3 84.6L176.1 84.8L183.8 84.4L186.9 85.4L188.2 87.7L189.5 91.4L193.5 109.4L195.7 116.7L197.7 119.7L200.5 120.9L202.1 120.9L204.2 119.8L209.8 114.5L215.9 106.6L217.6 103.2L218.3 100.2L218.2 97.6L218.8 94.8L220.1 91.8L222.2 88.6L226.7 82.6L227.2 80.9L226.6 79.9L224.9 79.8L223 78.7L220.8 76.7L218.5 73.7L214.7 67.4L218.6 72.6L221.4 74.7L224.6 75.4L228 74.8L231.7 72.8L235.8 69.6L236.1 68.4L234.4 66.9L233.5 66.6L230.6 66.8L229.7 66.3L227.9 64.2L228.4 63.5L233.1 63.9L241 66.1L243.9 67.2L247.6 69.1L250.3 72.4L253.7 79.5L254.8 80L255.7 79.5L257.8 76.1L261.6 73.1L266.1 71L267.7 71L268.9 71.7L271.2 74.8L273.3 75.5L275.6 82.7L278.7 86.6L278.9 86.2L277.3 80.5L277.5 79.7L278.2 79.6L280.6 80.7L282.8 79.9L284.4 77.6L284.2 74.9L283.5 73.4L283.6 72.2L284.4 71.1L292.3 68L295.1 65.8L296 64.4L297.1 60.8L297.2 57L296.3 54.9L295.2 54.2L296.3 53.7L299 53.7L300.1 54.2L302.6 56.9L303 56.9L303.3 55L304.9 52.8L310.1 49.4L315.4 43.7L316.3 43.5L316.9 43.9L317.8 45.5L318 45.3L318.1 42.8L317.7 41.4L316.9 40.4L313.5 38.6L313.4 37.9L314.1 37.2L317.9 35.7L325.1 34.2L330.1 33.6L333.4 33.4L335 33.6L334.9 34.4L333.2 35.6L331.3 38.1L331.1 39.4L331.3 40.6L331.9 41.1L332.8 40.8L335.6 37.9L337.6 36.3L340.2 35L347 33.1L351.7 31.1L352.8 29.9L353 28.5L350.9 27.2L346.7 26L340.3 24.9ZM257.3 80.9L256.8 82.5L257.5 84.1L258.5 83.9L258.9 82.9L258.3 81.4L257.3 80.9ZM272 84.8L272.3 85.8L274.2 87.6L277.5 92.3L279.1 94L280.7 94.9L281.6 94.9L282 94.2L282 92.3L279.3 89.2L274.2 85.4L272 84.8ZM296.6 72.8L296.1 73.4L295.7 75.6L297.6 78.9L298.1 80.6L298.9 81L300.5 80.3L300.9 80L301 78.8L299.5 77.1L297.4 76L297.8 73.2L297.4 72.8L296.6 72.8ZM301.9 81.8L301.3 81L297.8 82.6L298.1 83.1L299.4 83.1L300.1 84.1L300.9 84.3L301.8 83.4L301.9 81.8ZM294.1 84.5L293 83.7L292.3 83.8L288.9 86.7L285.2 88.3L284.8 89.3L285.2 90.3L286.9 92.5L290.7 93.3L291.9 93L292.7 90.9L294.1 88.7L293.6 86.9L293.6 86.2L294.4 85L294.1 84.5ZM300.4 88.3L299.2 88.8L297 88.7L295.8 89.2L294.8 92.8L295.3 94.7L295.8 94.8L296.5 92.7L297.6 94.2L298.6 94.4L298.6 93.6L297.6 91.8L298.8 90.6L296.8 90.7L296.1 89.9L296.7 89.5L299.8 89.3L300.4 88.9L300.4 88.3ZM281.8 95.7L282.9 96.6L286.8 97.3L290 97.6L290.7 97.2L287.8 95.9L285.3 95.8L283.4 95.3L282.2 95.3L281.8 95.7ZM320.3 49.4L316.8 48.3L316.3 49.4L315.3 50.2L315 53.1L313.9 54.9L310.7 56.6L308.1 57.2L305.5 58.9L305.3 59.5L305.9 60.8L306.5 60.8L307.4 60L309.5 59L315.4 57.3L316.9 53.6L316.6 50.9L318.5 50.8L320.2 49.9L320.3 49.4ZM306.4 90.8L308.1 93L310.8 93.8L313.1 95L313.6 95.9L313.3 97.3L314.6 97.2L317.2 98.1L317.9 97.9L319 96.8L319.9 96.8L323 98.9L325.1 98.9L322.3 96.3L322.1 95.2L319.1 93L313.2 91.2L310.3 92.4L309.2 90.6L308.1 90.1L306.6 90.3L306.4 90.8ZM327.3 113.2L325.4 110.5L321.7 107L319.8 103.2L317.5 99.9L316.8 100.6L316 104.6L315.3 105.4L313.9 105.1L311.2 103.2L311.6 101L307.1 100.5L304.2 102.8L301.5 102.8L296.9 106.8L292.2 108.9L290.4 109.9L289.6 111.9L289.8 114.1L291.1 118.4L291.2 120.6L291.6 121.2L293.6 121.6L298.5 120.7L302.5 119.2L306.9 118.9L308.8 119.5L310.6 121L314.1 122.6L316.2 124.5L317.8 125L320.2 125.1L322.7 124.6L324.9 122.8L327.7 117.3L327.8 114.9L327.3 113.2ZM319.5 127.6L320.4 129.4L321.5 129.8L322.3 129.4L322.9 128.4L322.8 127.4L319.8 127.2L319.5 127.6ZM347.6 127.5L346.6 127L345.7 127.4L344.6 128.8L340.9 131.4L340.9 132L341.4 132.4L343.9 132.3L347.5 128.7L347.8 128L347.6 127.5ZM347.2 121.6L347 122.2L348.3 124.3L347.7 125.7L348.5 126.6L348.8 127.6L349.3 127.6L351.9 124.6L349.7 123.7L347.2 121.6Z";
const mapXY = ([lon, lat]) => [lon + 180, 90 - lat];
function originMap(id, w = 300, pin = true){
  const o = ORIGIN[id]; if (!o) return "";
  const [x, y] = mapXY(o);
  return `<svg class="omap" viewBox="0 12 360 150" width="${w}" role="img" aria-label="Mappa: ${o[2]}">
    <path class="oland" d="${LAND_D}" fill-rule="evenodd"/>
    ${pin ? `<circle class="opulse" cx="${x}" cy="${y}" r="9"/><circle class="opin" cx="${x}" cy="${y}" r="3.6" stroke-width="1.4"/>` : ""}</svg>`;
}

// I capitoli del quaderno: la zona in cui la pianta compare per la prima volta nel percorso
function chapters(){
  const seen = new Set(), out = [];
  ZONES.forEach(z => { const ids = [];
    STEPS.filter(s => s.zone === z.id).forEach(s => stepPlants(s).forEach(p => { if (!seen.has(p)) { seen.add(p); ids.push(p); } }));
    if (ids.length) out.push({ z, ids }); });
  const rest = Object.keys(PLANTS).filter(p => !seen.has(p) && !isRare(p));   // le rare hanno le loro sezioni per famiglia
  if (rest.length) out.push({ z: { id:"x", title:"Fuori dal percorso", color:"#8A7F6B", shade:"#6B6252" }, ids: rest });
  return out;
}
const MESI = ["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"];
const stampOf = id => { const t = S.discAt && S.discAt[id]; if (!t) return "Trovata"; const d = new Date(t); return `${d.getDate()} ${MESI[d.getMonth()]}`; };
// La tavola della pianta (a colori: nel quaderno entrano solo le piante conosciute del tutto)
const plate = (id, size) => `<div class="plate">${nbPlant(id, size)}</div>`;   // stesso riquadro fisso della scheda: niente piante tagliate

function renderErbario(){
  // nel quaderno contano solo le piante conosciute del tutto
  const fams = famChapters();   // prima delle somme: è qui che il seme misterioso germogliato entra nel quaderno
  const all = Object.keys(PLANTS), tot = all.length, max = RULES.knowledgeMax, found = all.filter(id => kOf(id) >= max).length;
  const caps = chapters().map(({ z, ids }, n) => `<div class="nbchap"><h2><small>Capitolo ${n + 1}</small>${esc(z.title)}</h2><div class="nbgrid">${ids.map(id => {
    // Finché non la conosci del tutto la pagina resta chiusa, come quelle ancora da scoprire, e non si apre
    if (kOf(id) < max) return `<div class="nbpage nbempty" aria-label="Pianta non ancora scoperta"><div class="nbart"><div class="nbsil">${nbPlant(id, 76)}</div></div><span class="nbname">Da scoprire</span></div>`;
    return `<button class="nbpage full" data-card="${id}" aria-label="${PLANTS[id].name}"><div class="nbart">${plate(id, 76)}</div><span class="nbname">${PLANTS[id].name}</span></button>`; }).join("")}</div></div>`).join("");
  return `<section class="sec nb"><div class="sechead"><h1>Erbario</h1><span class="pill leafp" aria-label="${found} piante su ${tot} nel quaderno">${found}/${tot}${ILL.sprout}</span></div>${caps}${fams}</section>`;
}

/* Le famiglie delle ricerche: una sezione ciascuna, come le zone. Le piante non ancora trovate sono sagome;
   il seme misterioso compare solo quando l'hai visto germogliare. Sotto ogni pianta il livello di conoscenza (1-4, sale coi doppioni). */
function famChapters(){
  S.rare = S.rare || {};
  return Object.entries(FAMS).map(([fam, F]) => {
    // il misterioso entra nel quaderno quando germoglia
    if (!S.rare[F.mystery] && S.garden.some(g => g.plant === F.mystery && stageOf(g) !== "seme")) {
      S.rare[F.mystery] = 1; S.knowledge[F.mystery] = RULES.knowledgeMax;
      if (!S.discovered.includes(F.mystery)) { S.discovered.push(F.mystery); (S.discAt = S.discAt || {})[F.mystery] = now(); }
      save();
    }
    const ids = famPlants(fam), won = !!(S.fams && S.fams[fam]), done = won && ids.every(id => S.rare[id]);
    const page = id => S.rare[id]
      ? `<button class="nbpage full" data-card="${id}" aria-label="${PLANTS[id].name}"><div class="nbart">${plate(id, 76)}</div><span class="nbname">${PLANTS[id].name}</span></button>`
      : `<div class="nbpage nbempty" aria-label="Pianta non ancora trovata"><div class="nbart"><div class="nbsil">${nbPlant(id, 76)}</div></div><span class="nbname">Da trovare</span></div>`;
    const mys = S.rare[F.mystery] ? page(F.mystery) : won ? `<div class="nbpage nbempty nbmys" aria-label="Seme misterioso"><div class="nbart"><span>?</span></div><span class="nbname">Da far germogliare</span></div>` : "";
    return `<div class="nbchap fam"><h2><small>Ricerca</small>${esc(F.name)}${done ? '<span class="fbadge">Completa</span>' : ""}</h2>
      <div class="nbgrid">${ids.map(page).join("")}${mys}</div></div>`;
  }).join("");
}

// Riquadro della pianta nella scheda: tutte le piante con lo stesso riquadro (la più larga e la più alta ci stanno
// senza tagli), così vaso e pianta stanno sempre nello stesso punto e alla stessa scala
const NB_VB = [0, -12, 120, 144];
const nbPlant = (id, w) => plantSVG(id, w).replace(/width="[^"]*" height="[^"]*" viewBox="[^"]*"/,
  `width="${w}" height="${Math.round(w * NB_VB[3] / NB_VB[2])}" viewBox="${NB_VB.join(" ")}"`);
// Appunti: si segnano passando le caselle del percorso in cui compare la pianta (tutti, a fine percorso).
// Le rare li sbloccano coi doppioni dei semi.
function notesOf(id){
  const n = PLANTS[id].facts.length;
  if (isRare(id)) return Math.min(n, S.rare[id] || 1);
  const steps = STEPS.filter(s => stepPlants(s).includes(id)), done = steps.filter(s => S.done.includes(s.id)).length;
  return steps.length ? Math.max(1, Math.ceil(done / steps.length * n)) : n;
}
// "Il basilico", "la menta", "l’olivo": per la CTA di condivisione
const theName = id => artOf(id) + PLANTS[id].name.charAt(0).toLowerCase() + PLANTS[id].name.slice(1);

// Pila degli appunti. Ogni foglietto ha un posto (--pos: 0 sopra, poi sotto); quelli sotto sono storti (--r).
// Tocco (o Invio/spazio): quello sopra sale, passa dietro e finisce in fondo; il successivo resta in cima.
// Con un appunto solo non c'è niente sotto, e il tocco dice di studiare ancora.
// Scorrendo la scheda la pila ondeggia un po' (--sway) e poi torna ferma.
const NOTE_TILT = [0, 2.5, 5, 7];   // gradi: sopra dritto, sotto sempre più storti dallo stesso lato (salendo si raddrizzano senza scatti)
function notesStack(st, scroller){
  const cards = [...st.children];
  const place = () => cards.forEach((n, i) => { const pos = (i - top + cards.length) % cards.length;
    n.style.setProperty("--pos", pos); n.style.setProperty("--r", (NOTE_TILT[pos] ?? 0) + "deg");
    n.classList.toggle("under", pos > 0); n.classList.toggle("hid", pos > 3); n.toggleAttribute("inert", pos > 0); });
  let top = 0, busy = false; place();
  const next = () => { if (busy) return;
    if (cards.length < 2) {   // un solo appunto: niente da girare, il foglietto trema e il toast spiega
      const n = cards[0]; n.classList.remove("nope"); void n.offsetWidth; n.classList.add("nope");
      n.addEventListener("animationend", () => n.classList.remove("nope"), { once:true });
      return toast("Studia ancora per trovare nuovi appunti"); }
    busy = true; sfx("tap");
    // quello sopra vola via restando davanti (.go); intanto la pila si riordina e il successivo sale al suo posto
    const n = cards[top]; n.classList.add("go"); top = (top + 1) % cards.length; place();
    const done = () => { n.classList.remove("go"); busy = false; };
    matchMedia("(prefers-reduced-motion: reduce)").matches ? done() : n.addEventListener("animationend", done, { once:true }); };
  st.addEventListener("click", next);
  st.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); next(); } });
  if (!scroller) return;
  let last = scroller.scrollTop, still;
  scroller.addEventListener("scroll", () => { const d = scroller.scrollTop - last; last = scroller.scrollTop;
    st.style.setProperty("--sway", Math.max(-4, Math.min(4, d * .4)) + "deg");
    clearTimeout(still); still = setTimeout(() => st.style.setProperty("--sway", "0deg"), cssMs("--t-fast")); }, { passive:true });
}

function openCard(id){
  if (kOf(id) < RULES.knowledgeMax) return;   // pagine chiuse finché la pianta non è conosciuta del tutto
  sfx("page");
  const p = PLANTS[id], k = kOf(id), o = ORIGIN[id], c = p.care, shown = notesOf(id);
  // soprannome e nome latino ci sono solo dopo averli scoperti (NAMES in app.js)
  const names = NAMES.filter(([key]) => nameKnown(id, key)).map(([key]) => `<span>${esc(nameText(id, key))}</span>`).join("");
  // un riquadro che si scopre a un certo grado di conoscenza: prima è il solito tratteggio
  const box = (need, cls, html, title) => k >= need ? `<div class="nbbox ${cls}">${html}</div>`
    : `<div class="nbbox off"><div><b>${title}</b><p>Lo scopri conoscendola meglio.</p></div></div>`;
  const spots = typeof PLACE !== "undefined" && PLACE[id] ? PLACE[id].map(spotOf) : null;
  const water = box(1, "water", `${ICON.drop}<div><b>Acqua</b><p>${esc(c.rule)}</p></div>`, "Acqua");
  const place = box(2, "place", spots ? `${ASK_IC}<div><b>Dove metterla</b><p>${spots.map((s, i) => i ? s.t.toLowerCase() : s.t).join(" oppure ")}</p></div>`
    : `${ASK_IC}<div><b>Dove metterla</b><p>${p.indoor ? "In casa" : "All’aperto"}</p></div>`, "Dove metterla");
  const orig = !o ? "" : k >= 3 ? `<div class="nbbox orig"><div>${originMap(id)}<b>Origine: ${o[2]}</b><p>${esc(o[3])}</p></div></div>`
    : `<div class="nbbox off orig"><div><div class="omapwrap">${originMap(id, 300, false)}<span>?</span></div><b>Origine</b><p>Lo scopri conoscendola meglio.</p></div></div>`;
  // gli appunti sono una pila di foglietti: quello sopra si legge, gli altri spuntano storti da sotto (notesStack)
  // solo quelli già segnati: gli altri non si vedono finché non li scopri nel percorso
  const notes = p.facts.slice(0, shown).map((f, i) => `<div class="pit note" role="listitem">
    <div class="ptop"><span>Appunto #${i + 1}</span></div><div class="pbody"><p>${esc(f)}</p></div></div>`).join("");
  const m = modal(`<div class="nbsheet">
    <div class="nbhead"><div class="nbplant">${nbPlant(id, 108)}</div>
      <div class="nbinfo"><h2>${p.name}</h2>${names && `<p class="nbsci">${names}</p>`}${titleBox(id)}</div></div>
    <div class="paper nbpaper"><hr class="nbsep">${water}${place}${orig}<hr class="nbsep">
      <div class="nbnotes"><div class="nbstack" role="list" tabindex="0" aria-label="Appunti: tocca per passare al prossimo">${notes}</div>${shown > 1 ? `<p class="nbhint">Tocca per vedere gli altri</p>` : ""}</div></div>
    <button class="btn paper" id="fridge">Condividi ${theName(id)}</button><button class="btn outline" data-close="1">Chiudi</button></div>`);
  m.classList.add("nbmodal");
  m.querySelector(".nbplant svg").classList.add("reveal");   // la pianta compare come se venisse disegnata
  m.querySelector("#fridge").addEventListener("click", () => fridgeCard(id));
  notesStack(m.querySelector(".nbstack"), m.querySelector(".mbody"));
}

// --- Schedina da frigo: un'immagine larga 1080 disegnata su canvas, da condividere o salvare ---
// Stesso stile della scheda dell'erbario: testa con pianta, nome e titolo, linea tratteggiata, poi i riquadri color carta
// (acqua, dove metterla, origine con la mappa). Colori, raggi e font li legge dalle variabili CSS, niente valori a mano.
async function fridgeCard(id){
  const p = PLANTS[id], c = p.care, o = ORIGIN[id];
  const where = typeof PLACE !== "undefined" && PLACE[id] ? PLACE[id].map((s, i) => i ? spotOf(s).t.toLowerCase() : spotOf(s).t).join(" oppure ") : (p.indoor ? "In casa" : "All’aperto");
  // i colori della carta stanno su .paper: li leggo da un elemento d'appoggio
  const tmp = document.createElement("div"); tmp.className = "paper"; document.body.appendChild(tmp);
  const pv = n => getComputedStyle(tmp).getPropertyValue(n).trim(), P = { surface: pv("--surface"), ink: pv("--ink"), ink2: pv("--ink-2"), sep: pv("--line-leaf"), dark: pv("--leaf-dark") }; tmp.remove();
  const g = levelOf(id).g, A = { ink: cssVar("--ink"), ink2: cssVar("--ink-2"), bg: cssVar("--bg") || "#fff", tier: g ? cssVar(`--tier-${g}`) : cssVar("--ink") };
  const K = 2.5, R = parseFloat(cssVar("--r-l")) * K, PAD = 80, W = 1080, IW = W - PAD * 2;   // K: da pixel dell'app a pixel dell'immagine
  const F = cssVar("--display") || "sans-serif", B = getComputedStyle(document.body).fontFamily;
  const svgImg = async (svg, color) => { const img = new Image();
    svg = svg.replace(/currentColor/g, color || "#000"); if (!/xmlns=/.test(svg)) svg = svg.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
    await new Promise(r => { img.onload = r; img.onerror = r; img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); }); return img; };
  const [plant, drop, ask] = await Promise.all([svgImg(nbPlant(id, 360)), svgImg(ICON.drop, P.ink2), svgImg(ASK_IC, P.ink2)]);
  const cv = document.createElement("canvas"), x = cv.getContext("2d");
  const wrap = (t, mw) => { const w = String(t).split(" "), out = []; let l = ""; w.forEach(s => { const tt = l ? l + " " + s : s; if (x.measureText(tt).width > mw && l) { out.push(l); l = s; } else l = tt; }); if (l) out.push(l); return out; };
  // due passate: la prima misura l'altezza, la seconda disegna sulla tela della misura giusta
  const hs = [];
  const draw = on => { let y = PAD, bi = 0;
    const text = (t, font, color, tx, mw, lh) => { x.font = font; const ls = wrap(t, mw); if (on) { x.fillStyle = color; ls.forEach((l, i) => x.fillText(l, tx, y + lh * (i + 1) - lh * .25)); } y += ls.length * lh; };
    // testa: pianta a sinistra; nome, soprannome e nome latino (se li hai scoperti) e titolo a destra
    if (on) x.drawImage(plant, PAD - 20, y, 360, 360);
    const top = y, tx = PAD + 380, tw = W - PAD - tx; y += 70;
    text(p.name, `400 84px ${F}`, A.ink, tx, tw, 96);
    NAMES.filter(([key]) => nameKnown(id, key)).forEach(([key]) => text(nameText(id, key), `italic 600 38px ${B}`, A.ink2, tx, tw, 50));
    y += 30; text(levelName(id), `800 42px ${B}`, A.tier, tx, tw, 54);
    y = Math.max(y, top + 360) + 50;
    const sep = () => { if (on) { x.save(); x.strokeStyle = P.sep; x.lineWidth = 5; x.setLineDash([22, 16]); x.beginPath(); x.moveTo(PAD, y); x.lineTo(W - PAD, y); x.stroke(); x.restore(); } y += 60; };
    sep();
    // riquadro color carta, con l'altezza del suo contenuto
    // il fondo va disegnato prima del contenuto: l'altezza viene dalla passata di misura (hs)
    const box = fill => { const y0 = y, bp = 50, k = bi++;
      if (on) { x.fillStyle = P.surface; x.beginPath(); x.roundRect(PAD, y0, IW, hs[k], R); x.fill(); }
      y += bp; fill(); y += bp; if (!on) hs[k] = y - y0; y += 30; };
    const row = (icon, title, body) => box(() => { const ix = PAD + 50, cx = ix + 90, cw = IW - 50 - 90 - 50, iy = y;
      text(title, `800 42px ${B}`, P.ink, cx, cw, 54); text(body, `600 38px ${B}`, P.ink2, cx, cw, 50);
      if (on) x.drawImage(icon, ix, iy + (y - iy) / 2 - 30, 60, 60); });
    row(drop, "Acqua", c.rule);
    row(ask, "Dove metterla", where);
    if (o) box(() => { const mw = IW - 100, mh = mw * 150 / 360, mx = PAD + 50;
      if (on) { const [px, py] = mapXY(o), s = mw / 360; x.save(); x.translate(mx, y - 12 * s); x.scale(s, s);
        x.fillStyle = P.sep; x.fill(new Path2D(LAND_D), "evenodd");
        x.beginPath(); x.arc(px, py, 3.6, 0, Math.PI * 2); x.fillStyle = P.dark; x.fill(); x.lineWidth = 1.4; x.strokeStyle = A.bg; x.stroke(); x.restore(); }
      y += mh + 10; text("Origine: " + o[2], `800 42px ${B}`, P.ink, mx, mw, 54); text(o[3], `600 38px ${B}`, P.ink, mx, mw, 50); });
    y += 10; text("Vasanicola", `400 44px ${F}`, P.dark, PAD, IW, 56);
    return y + PAD - 30; };
  cv.width = W; cv.height = 10; const H = draw(false); cv.height = H;
  x.fillStyle = A.bg; x.fillRect(0, 0, W, H); draw(true);
  const blob = await new Promise(r => cv.toBlob(r, "image/png")), file = new File([blob], `schedina-${id}.png`, { type:"image/png" });
  try { if (navigator.canShare && navigator.canShare({ files:[file] })) { await navigator.share({ files:[file], title:`Schedina: ${p.name}` }); return; } } catch (e) { if (e.name === "AbortError") return; }
  const url = URL.createObjectURL(blob);
  const mm = modal(`<h2>Schedina da frigo</h2><img src="${url}" alt="Schedina di cura: ${p.name}" style="width:100%;border-radius:var(--r-m);border:2px solid var(--line)"><a class="btn" href="${url}" download="schedina-${id}.png" style="margin-top:var(--s-3);text-align:center;text-decoration:none">Salva l’immagine</a><button class="btn outline" data-close="1" style="margin-top:var(--s-2)">Chiudi</button>`);
  mm.addEventListener("click", e => { if (e.target.closest("[data-close]")) setTimeout(() => URL.revokeObjectURL(url), 1000); });
}
