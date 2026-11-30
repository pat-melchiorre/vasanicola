/* ===================== SERRA "STANZA" (prova) =====================
   Una scena frontale e piatta per ogni zona (casa, balcone) con dei posti fissi
   (davanzale, mensole, pavimento, ringhiera). I vasi stanno sui posti; tenendo premuto
   un vaso lo sollevi e lo trascini su un altro posto (se è occupato, i due si scambiano).
   Toccando un vaso si apre la sua scheda dal basso, con le stesse azioni della serra a elenco.
   Tutto è dietro all'interruttore Stanza/Elenco: la serra a elenco resta intatta.
   Coordinate: ogni scena è un riquadro 360x480; un posto è {x: centro, y: piano d'appoggio, w: larghezza del vaso}. */

const ROOM_W = 360;   // ogni scena ha la sua altezza (h): oggi entrambe 540 (2:3, come le illustrazioni)
const ROOMS = {
  casa: {
    h: 540,
    // hang: altezza del fondo del gancio; x sta sul centro del ricciolo, da cui scende il cordino del vaso appeso.
    spots: [
      { x:73,  y:120, w:56, hang:43 }, { x:157, y:120, w:56, hang:43 }, { x:241, y:120, w:56, hang:43 },   // appesi
      { x:52,  y:277, w:74 }, { x:141, y:277, w:74 },                    // davanzale
      { x:216, y:185, w:50 }, { x:271, y:185, w:50 },                    // mensola alta
      { x:216, y:256, w:50 }, { x:271, y:256, w:50 },                    // mensola bassa
      { x:180, y:345, w:64 },                                            // sgabello
      { x:62,  y:500, w:96 }, { x:298, y:500, w:96 }                     // pavimento, ai lati dello sgabello
    ],
    // in che ordine proporre i posti per piantare (prima i più belli)
    order: [3, 9, 10, 5, 1, 4, 11, 6, 0, 7, 2, 8],
    // Disegnata a partire dall'illustrazione di ChatGPT, ridisegnata in vettoriale (coordinate 1024x1536 scalate a 360x540)
    art: `<g transform="scale(.3515625)"><rect x="0" y="0" width="1024" height="1536" fill="#F7E5CC"/><rect x="60" y="59" width="905" height="22" rx="11" fill="#D08F52"/><rect x="66" y="73" width="893" height="8" rx="4" fill="#AF7341"/><rect x="40" y="47" width="26" height="48" rx="11" fill="#C5844E"/><rect x="958" y="47" width="26" height="48" rx="11" fill="#C5844E"/><path d="M222 70V112a13 13 0 0 1-26 0v-6" fill="none" stroke="#AA6D3B" stroke-width="8" stroke-linecap="round"/><path d="M461 70V112a13 13 0 0 1-26 0v-6" fill="none" stroke="#AA6D3B" stroke-width="8" stroke-linecap="round"/><path d="M700 70V112a13 13 0 0 1-26 0v-6" fill="none" stroke="#AA6D3B" stroke-width="8" stroke-linecap="round"/><rect x="40" y="240" width="470" height="550" fill="#FDF5E9"/><rect x="68" y="268" width="414" height="510" fill="#E4D8C9"/><rect x="80" y="282" width="390" height="493" fill="#FDF4EA"/><rect x="93" y="295" width="365" height="468" fill="#B2DFF0"/><circle cx="168" cy="503" r="48" fill="#F6EEE3"/><circle cx="232" cy="524" r="28" fill="#F6EEE3"/><circle cx="122" cy="524" r="28" fill="#F6EEE3"/><rect x="93" y="520" width="173" height="32" fill="#F6EEE3"/><circle cx="266" cy="537" r="15" fill="#F6EEE3"/><circle cx="380" cy="410" r="28" fill="#F6EEE3"/><circle cx="347" cy="420" r="16" fill="#F6EEE3"/><circle cx="415" cy="420" r="18" fill="#F6EEE3"/><rect x="321" y="418" width="119" height="15" rx="7" fill="#F6EEE3"/><circle cx="430" cy="645" r="28" fill="#F6EEE3"/><circle cx="390" cy="660" r="15" fill="#F6EEE3"/><rect x="355" y="655" width="103" height="22" rx="11" fill="#F6EEE3"/><rect x="370" y="655" width="88" height="22" fill="#F6EEE3"/><path d="M35 838L530 838L505 890L60 890Z" fill="#E6D1B8"/><path d="M35 838L530 838L518 862L47 862Z" fill="#D9C2A6"/><rect x="18" y="787" width="515" height="27" rx="4" fill="#FEF6EC"/><rect x="18" y="810" width="515" height="28" rx="3" fill="#F5EADD"/><circle cx="887" cy="312" r="100" fill="#EFD8BC"/><circle cx="877" cy="298" r="100" fill="#D99757"/><circle cx="877" cy="298" r="86" fill="#F6E5CF"/><path d="M877.0 240.0L877.0 222.0" stroke="#C99B74" stroke-width="4" stroke-linecap="round"/><path d="M908.0 244.3L915.0 232.2" stroke="#C99B74" stroke-width="4" stroke-linecap="round"/><path d="M930.7 267.0L942.8 260.0" stroke="#C99B74" stroke-width="4" stroke-linecap="round"/><path d="M935.0 298.0L953.0 298.0" stroke="#C99B74" stroke-width="4" stroke-linecap="round"/><path d="M930.7 329.0L942.8 336.0" stroke="#C99B74" stroke-width="4" stroke-linecap="round"/><path d="M908.0 351.7L915.0 363.8" stroke="#C99B74" stroke-width="4" stroke-linecap="round"/><path d="M877.0 356.0L877.0 374.0" stroke="#C99B74" stroke-width="4" stroke-linecap="round"/><path d="M846.0 351.7L839.0 363.8" stroke="#C99B74" stroke-width="4" stroke-linecap="round"/><path d="M823.3 329.0L811.2 336.0" stroke="#C99B74" stroke-width="4" stroke-linecap="round"/><path d="M819.0 298.0L801.0 298.0" stroke="#C99B74" stroke-width="4" stroke-linecap="round"/><path d="M823.3 267.0L811.2 260.0" stroke="#C99B74" stroke-width="4" stroke-linecap="round"/><path d="M846.0 244.3L839.0 232.2" stroke="#C99B74" stroke-width="4" stroke-linecap="round"/><path d="M877 298L842 266M877 298L917 265" stroke="#6D5E51" stroke-width="8" stroke-linecap="round"/><circle cx="877" cy="298" r="8" fill="#6D5E51"/><rect x="878" y="630" width="125" height="7" fill="#EBD3B6"/><rect x="878" y="457" width="125" height="173" fill="#B3794C"/><rect x="889" y="468" width="103" height="151" fill="#FDF5E9"/><rect x="900" y="482" width="81" height="120" fill="#DFD2B9"/><circle cx="955" cy="512" r="14" fill="#F9E3C3"/><path d="M900 570L932 540L962 563L981 550L981 602L900 602Z" fill="#A9AF97"/><path d="M900 588L938 560L981 590L981 602L900 602Z" fill="#8C927C"/><path d="M545 565L840 565L825 590L560 590Z" fill="#EAD2B6"/><rect x="535" y="527" width="315" height="22" rx="4" fill="#D99757"/><path d="M537 548L848 548L840 565L545 565Z" fill="#B27643"/><path d="M545 765L840 765L825 790L560 790Z" fill="#EAD2B6"/><rect x="535" y="727" width="315" height="22" rx="4" fill="#D99757"/><path d="M537 748L848 748L840 765L545 765Z" fill="#B27643"/><rect x="945" y="752" width="52" height="70" rx="6" fill="#E8D6C0"/><rect x="945" y="746" width="52" height="70" rx="6" fill="#FBF1E5"/><rect x="962" y="762" width="18" height="38" rx="3" fill="#EADFD0"/><rect x="965" y="765" width="12" height="32" rx="2" fill="#FDF8F1"/><rect x="0" y="1150" width="1024" height="45" fill="#F5E9D9"/><rect x="0" y="1150" width="1024" height="5" fill="#FBF4EA"/><rect x="0" y="1188" width="1024" height="7" fill="#E8D6C0"/><rect x="0" y="1195" width="1024" height="341" fill="#E1A263"/><rect x="0" y="1195" width="1024" height="5" fill="#C98650"/><path d="M0 1232H1024" stroke="#CB9158" stroke-width="3"/><path d="M0 1269H1024" stroke="#CB9158" stroke-width="3"/><path d="M0 1306H1024" stroke="#CB9158" stroke-width="3"/><path d="M0 1343H1024" stroke="#CB9158" stroke-width="3"/><path d="M0 1380H1024" stroke="#CB9158" stroke-width="3"/><path d="M0 1417H1024" stroke="#CB9158" stroke-width="3"/><path d="M0 1454H1024" stroke="#CB9158" stroke-width="3"/><path d="M0 1491H1024" stroke="#CB9158" stroke-width="3"/><path d="M0 1528H1024" stroke="#CB9158" stroke-width="3"/><path d="M92 1195L78 1232M935 1232L950 1269M300 1269L296 1306M700 1306L705 1343M150 1380L145 1417M860 1417L866 1454M420 1454L417 1491" stroke="#CB9158" stroke-width="3"/><path d="M78 1292L945 1292L998 1446L26 1446Z" fill="#CD765B"/><path d="M100 1304L924 1304L964 1428L62 1428Z" fill="#DE8467"/><path d="M452 1020L572 1020L590 1150L434 1150Z" fill="#E9D2B5"/><ellipse cx="512" cy="1212" rx="125" ry="7" fill="#C98650"/><path d="M447 1020L459 1020L438 1196L426 1196Z" fill="#B57A44"/><path d="M565 1020L577 1020L598 1196L586 1196Z" fill="#B57A44"/><rect x="432" y="1116" width="164" height="22" rx="3" fill="#C98B52"/><path d="M418 1020L452 1020L426 1215L390 1215Z" fill="#D18F52"/><path d="M572 1020L606 1020L636 1215L600 1215Z" fill="#D18F52"/><path d="M412 980H612L628 995V1006H396V995Z" fill="#E3A466"/><rect x="396" y="1003" width="232" height="19" rx="4" fill="#D18F52"/></g>`
  },
  balcone: {
    h: 540,
    // Il balcone è un dehor: pergola con i ganci, muretto, panchetta a due ripiani, tavolino, pedana
    spots: [
      { x:70,  y:132, w:56, hang:55 }, { x:173, y:132, w:56, hang:55 }, { x:277, y:132, w:56, hang:55 },   // appesi alla pergola
      { x:60,  y:264, w:72 }, { x:180, y:264, w:72 }, { x:300, y:264, w:72 },   // sul muretto
      { x:50,  y:323, w:46 }, { x:100, y:323, w:46 },                           // panchetta, ripiano alto
      { x:50,  y:374, w:46 }, { x:100, y:374, w:46 },                           // panchetta, ripiano basso
      { x:260, y:309, w:58 },                                                   // tavolino
      { x:185, y:500, w:96 }, { x:318, y:500, w:96 }                            // pedana: al centro e davanti al tavolino
    ],
    order: [4, 10, 11, 3, 6, 5, 12, 7, 8, 9, 1, 0, 2],
    // Disegnato a partire dall'illustrazione di ChatGPT, ridisegnato in vettoriale (coordinate 1024x1536 scalate a 360x540)
    art: `<g transform="scale(.3515625)"><rect x="0" y="0" width="1024" height="1536" fill="#B5E1F0"/><circle cx="270" cy="430" r="52" fill="#F6ECDE"/><circle cx="370" cy="456" r="30" fill="#F6ECDE"/><circle cx="176" cy="458" r="28" fill="#F6ECDE"/><rect x="130" y="455" width="295" height="28" rx="14" fill="#F6ECDE"/><circle cx="643" cy="330" r="38" fill="#F6ECDE"/><circle cx="602" cy="340" r="22" fill="#F6ECDE"/><circle cx="690" cy="342" r="22" fill="#F6ECDE"/><rect x="565" y="332" width="153" height="23" rx="11" fill="#F6ECDE"/><circle cx="905" cy="467" r="45" fill="#F6ECDE"/><circle cx="985" cy="485" r="28" fill="#F6ECDE"/><circle cx="822" cy="490" r="22" fill="#F6ECDE"/><rect x="772" y="485" width="252" height="27" rx="13" fill="#F6ECDE"/><rect x="95" y="612" width="22" height="24" fill="#E4A785"/><rect x="55" y="660" width="97" height="90" fill="#F6E3C8"/><path d="M55 660L55 632L140 632L152 660Z" fill="#E4A785"/><rect x="92" y="680" width="18" height="30" fill="#C5A48A"/><rect x="148" y="688" width="80" height="62" fill="#F8D4AE"/><path d="M148 688L150 665L212 665L235 688Z" fill="#E4AB88"/><rect x="152" y="720" width="22" height="30" fill="#EFC59D"/><rect x="335" y="668" width="15" height="30" fill="#ACA898"/><rect x="360" y="668" width="14" height="30" fill="#ACA898"/><rect x="228" y="725" width="182" height="25" fill="#F7CAA1"/><path d="M228 725L228 695L395 695L412 725Z" fill="#E4AB88"/><rect x="457" y="690" width="23" height="28" fill="#B1B7A8"/><rect x="410" y="715" width="100" height="35" fill="#B1B7A8"/><rect x="622" y="640" width="20" height="30" fill="#DAA485"/><rect x="580" y="693" width="200" height="57" fill="#F6C8A0"/><path d="M575 693L580 668L780 668L787 693Z" fill="#DAA485"/><rect x="668" y="712" width="18" height="30" fill="#C5A48B"/><rect x="727" y="712" width="18" height="30" fill="#C5A48B"/><rect x="780" y="730" width="70" height="20" fill="#D8A98A"/><rect x="905" y="580" width="15" height="25" fill="#D7A486"/><rect x="927" y="578" width="15" height="27" fill="#D7A486"/><rect x="848" y="638" width="176" height="112" fill="#F8DAB8"/><path d="M838 638L905 604L1024 604L1024 638Z" fill="#D7A486"/><rect x="880" y="667" width="23" height="40" fill="#C4A48B"/><rect x="935" y="667" width="23" height="40" fill="#C4A48B"/><rect x="988" y="667" width="22" height="40" fill="#C4A48B"/><path d="M895 262L929 232.488L929 300L895 300Z" fill="#FBE3C4"/><circle cx="912" cy="300" r="17" fill="#FBE3C4"/><path d="M929 232.488L963 202.976L963 300L929 300Z" fill="#879174"/><circle cx="946" cy="300" r="17" fill="#879174"/><path d="M963 202.976L997 173.464L997 300L963 300Z" fill="#FBE3C4"/><circle cx="980" cy="300" r="17" fill="#FBE3C4"/><path d="M997 173.464L1031 143.952L1031 300L997 300Z" fill="#879174"/><circle cx="1014" cy="300" r="17" fill="#879174"/><rect x="1024" y="140" width="7" height="170" fill="#879174"/><path d="M150 0L202 0L228 36L176 36Z" fill="#C98B52"/><path d="M490 0L542 0L568 36L516 36Z" fill="#C98B52"/><path d="M800 0L852 0L878 36L826 36Z" fill="#C98B52"/><rect x="0" y="32" width="1024" height="40" fill="#DAA36B"/><rect x="0" y="70" width="1024" height="15" fill="#C49262"/><rect x="0" y="0" width="55" height="760" fill="#DD9454"/><rect x="40" y="85" width="15" height="675" fill="#CA874C"/><rect x="0" y="0" width="60" height="90" fill="#D18F52"/><rect x="980" y="0" width="44" height="175" fill="#DD9454"/><path d="M215 58V140a17 17 0 0 1-34 0v-10" fill="none" stroke="#A66A3C" stroke-width="10" stroke-linecap="round"/><path d="M510 58V140a17 17 0 0 1-34 0v-10" fill="none" stroke="#A66A3C" stroke-width="10" stroke-linecap="round"/><path d="M805 58V140a17 17 0 0 1-34 0v-10" fill="none" stroke="#A66A3C" stroke-width="10" stroke-linecap="round"/><path d="M0 125Q100 150 215 64Q360 168 510 64Q655 168 805 64Q910 150 1024 138" fill="none" stroke="#6D655A" stroke-width="3"/><rect x="84" y="126" width="12" height="12" rx="2" fill="#6D655A"/><circle cx="90" cy="150" r="17" fill="#FDE2A3"/><rect x="157" y="92" width="12" height="12" rx="2" fill="#6D655A"/><circle cx="163" cy="116" r="17" fill="#FDE2A3"/><rect x="274" y="108" width="12" height="12" rx="2" fill="#6D655A"/><circle cx="280" cy="132" r="17" fill="#FDE2A3"/><rect x="359" y="126" width="12" height="12" rx="2" fill="#6D655A"/><circle cx="365" cy="150" r="17" fill="#FDE2A3"/><rect x="444" y="106" width="12" height="12" rx="2" fill="#6D655A"/><circle cx="450" cy="130" r="17" fill="#FDE2A3"/><rect x="569" y="106" width="12" height="12" rx="2" fill="#6D655A"/><circle cx="575" cy="130" r="17" fill="#FDE2A3"/><rect x="654" y="126" width="12" height="12" rx="2" fill="#6D655A"/><circle cx="660" cy="150" r="17" fill="#FDE2A3"/><rect x="742" y="106" width="12" height="12" rx="2" fill="#6D655A"/><circle cx="748" cy="130" r="17" fill="#FDE2A3"/><rect x="887" y="116" width="12" height="12" rx="2" fill="#6D655A"/><circle cx="893" cy="140" r="17" fill="#FDE2A3"/><rect x="962" y="134" width="12" height="12" rx="2" fill="#6D655A"/><circle cx="968" cy="158" r="17" fill="#FDE2A3"/><path d="M55 262H70a10 10 0 1 1 0-14" fill="none" stroke="#6C6559" stroke-width="6" stroke-linecap="round"/><path d="M36 296L70 272L106 296Z" fill="#6C6559"/><rect x="42" y="294" width="58" height="90" rx="3" fill="#6C6559"/><rect x="50" y="302" width="42" height="74" fill="#F2D9A6"/><rect x="68" y="302" width="6" height="74" fill="#6C6559"/><rect x="46" y="382" width="50" height="16" rx="4" fill="#5E574C"/><rect x="0" y="802" width="1024" height="348" fill="#F6D6B2"/><path d="M12 802L1024 802L1024 835L32 835Z" fill="#E3BF9A"/><rect x="0" y="750" width="1024" height="30" fill="#EAA968"/><rect x="0" y="778" width="1024" height="24" fill="#CA8246"/><path d="M300 955L356 955L445 1160L382 1160Z" fill="#E4C09C"/><path d="M130 955L300 955L326 1150L104 1150Z" fill="#E9C9A6"/><path d="M128 955L140 955L110 1178L98 1178Z" fill="#B9773E"/><path d="M288 955L300 955L330 1178L318 1178Z" fill="#B9773E"/><rect x="83" y="1063" width="264" height="17" rx="3" fill="#DA9959"/><rect x="83" y="1078" width="264" height="20" rx="3" fill="#C9853F"/><path d="M92 955L128 955L90 1190L54 1190Z" fill="#DD9454"/><path d="M300 955L336 955L378 1190L342 1190Z" fill="#DD9454"/><rect x="73" y="918" width="282" height="19" rx="4" fill="#DA9959"/><rect x="73" y="935" width="282" height="20" rx="3" fill="#C9853F"/><rect x="0" y="1150" width="1024" height="386" fill="#E9A665"/><rect x="0" y="1150" width="1024" height="6" fill="#D9955A"/><path d="M0 1203H1024" stroke="#D9955A" stroke-width="3"/><path d="M0 1245H1024" stroke="#D9955A" stroke-width="3"/><path d="M0 1287H1024" stroke="#D9955A" stroke-width="3"/><path d="M0 1329H1024" stroke="#D9955A" stroke-width="3"/><path d="M0 1371H1024" stroke="#D9955A" stroke-width="3"/><path d="M0 1413H1024" stroke="#D9955A" stroke-width="3"/><path d="M0 1455H1024" stroke="#D9955A" stroke-width="3"/><path d="M0 1497H1024" stroke="#D9955A" stroke-width="3"/><path d="M240 1156L236 1203M760 1203L765 1245M120 1245L116 1287M600 1287L604 1329" stroke="#D9955A" stroke-width="3"/><ellipse cx="760" cy="1186" rx="135" ry="22" fill="#D9955A"/><path d="M88 1328L938 1328L1002 1476L24 1476Z" fill="#CD7850"/><path d="M108 1340L918 1340L968 1462L62 1462Z" fill="#DB8354"/><ellipse cx="740" cy="1178" rx="76" ry="18" fill="#777F61"/><rect x="730" y="895" width="22" height="282" fill="#798263"/><ellipse cx="740" cy="896" rx="145" ry="18" fill="#C37D45"/><ellipse cx="740" cy="884" rx="145" ry="18" fill="#E6A463"/><path d="M942 846L905 1005M1024 866L992 1002M840 1015L905 1195M965 1015L830 1175M985 1012L1006 1185" stroke="#798263" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M946 842L1024 858L1024 884L941 868Z" fill="#8C9477"/><path d="M938 882L1024 897L1024 922L933 906Z" fill="#8C9477"/><rect x="808" y="987" width="188" height="20" rx="4" fill="#8C9477"/><rect x="812" y="1005" width="180" height="9" rx="3" fill="#798263"/></g>`
  }
};

let roomArea = "casa", sheetPlant = null, sheetFresh = false, pickSpot = null, roomDrag = null, roomNoClick = false;
const pct = (v, of) => (v / of * 100).toFixed(2) + "%";

// Ogni pianta della zona ha un posto suo (g.spot): chi non ce l'ha (piante vecchie o appena piantate) prende il primo libero.
// I ganci (posti con "hang") sono solo per le piante nel vaso appeso. Chi ha il vaso appeso va su un gancio libero, se c'è.
const hangs = g => g.pot === "appeso";
const spotOk = (g, sp) => !!sp && (!sp.hang || hangs(g));
function ensureSpots(a){
  const R = ROOMS[a], used = new Set();
  S.garden.forEach(g => { if (g.area !== a) return;
    if (Number.isInteger(g.spot) && spotOk(g, R.spots[g.spot]) && !used.has(g.spot)) used.add(g.spot); else g.spot = null; });
  // vaso appeso appoggiato su una mensola, con un gancio libero: lo appendiamo
  S.garden.forEach(g => { if (g.area !== a || g.spot === null || !hangs(g) || R.spots[g.spot].hang) return;
    const k = R.order.find(k => R.spots[k].hang && !used.has(k)); if (k !== undefined) { used.delete(g.spot); g.spot = k; used.add(k); } });
  S.garden.forEach(g => { if (g.area !== a || g.spot !== null) return;
    const free = R.order.filter(k => !used.has(k) && spotOk(g, R.spots[k]));
    const k = hangs(g) ? (free.find(k => R.spots[k].hang) ?? free[0]) : free[0];
    if (k !== undefined) { g.spot = k; used.add(k); } });
}

function roomPot(g, i, sp, H){
  const st = plantState(g);
  const flag = !g.dead && g.em ? `<span class="rflag em" aria-hidden="true">!</span>`
    : !g.dead && (st === "assetata" || st === "appassita") ? `<span class="rflag dry" aria-hidden="true">${ILL.drop}</span>` : "";
  return `<button class="rpot" data-rp="${i}" style="left:${pct(sp.x, ROOM_W)};top:${pct(sp.y, H)};width:${pct(sp.w, ROOM_W)}" aria-label="${esc(nameOf(g))}, ${g.dead ? "morta" : st}">${plantSVG(g.plant, 100, st, g.dead ? "adulta" : stageOf(g), g.pot)}${flag}</button>`;
}

function renderRoom(){
  const a = roomArea, R = ROOMS[a];
  const open = a === "casa" || balconyOpen();
  if (open) ensureSpots(a);
  const busy = new Map(); S.garden.forEach((g, i) => { if (g.area === a && Number.isInteger(g.spot) && R.spots[g.spot]) busy.set(g.spot, i); });
  // il "+" compare solo su tanti posti quanti sono i posti ancora piantabili, nell'ordine preferito
  const nFree = open ? Math.max(0, slotsOf(a) - inArea(a)) : 0;
  const plusAt = new Set(R.order.filter(k => !busy.has(k) && !R.spots[k].hang).slice(0, nFree));
  // i segni dei posti: "+" dove puoi piantare (se hai posti liberi), un'ombra dove puoi appoggiare durante il trascinamento
  // I posti appesi si segnano con un cerchio tratteggiato sopra il gancio (non all'altezza del vaso): visibile quando il gancio è libero
  const HOOK_D = 28, hookY = sp => sp.hang - 8;
  const marks = R.spots.map((sp, k) => {
    if (sp.hang) return `<span class="rspot hook${busy.has(k) ? " taken" : ""}" data-spot="${k}" style="left:${pct(sp.x, ROOM_W)};top:${pct(hookY(sp), R.h)};width:${pct(HOOK_D, ROOM_W)};height:0;padding-bottom:${pct(HOOK_D, ROOM_W)}"></span>`;
    const pl = plusAt.has(k), pos = `left:${pct(sp.x, ROOM_W)};top:${pct(sp.y, R.h)};width:${pct(sp.w * .8, ROOM_W)};height:0;padding-bottom:${pct(sp.w * .2, ROOM_W)}`;
    return `<span class="rspot${pl ? " plus" : ""}" data-spot="${k}" style="${pos}">${pl ? `<button class="rplus" data-plant-spot="${k}" aria-label="Pianta qui">+</button>` : ""}</span>`; }).join("");
  // Il disegno del vaso appeso ha già i suoi cordini, che si uniscono in cima (y 2 su 132): dal gancio a lì scende un cordino solo
  const strings = open ? [...busy.keys()].map(k => R.spots[k]).filter(sp => sp && sp.hang).map(sp => {
    const top = sp.y - sp.w * 1.1 * (.962 - 2 / 132);
    return `<path d="M${sp.x} ${sp.hang}V${top.toFixed(1)}" stroke="#b08968" stroke-width="1.2"/><circle cx="${sp.x}" cy="${sp.hang + 1.5}" r="2" fill="#b08968"/>`; }).join("") : "";
  const pots = open ? [...busy.entries()].map(([k, i]) => roomPot(S.garden[i], i, R.spots[k], R.h)).join("") : "";
  const nx = nextSlotLevel(a);
  const freeHook = R.spots.some((sp, k) => sp.hang && !busy.has(k)), anyHang = S.garden.some(g => g.area === a && hangs(g));
  const hookNote = open && freeHook && !anyHang ? " I ganci aspettano un vaso appeso: lo trovi nel negozio, per le piante ricadenti." : "";
  const note = !open ? "" : `<p class="rnote">${inArea(a)} di ${slotsOf(a)} posti usati.${nx ? ` Il prossimo si apre al livello ${nx.n}.` : ""}${inArea(a) ? " Tieni premuto un vaso per spostarlo." : ""}${hookNote}</p>`;
  const lock = open ? "" : `<div class="rlock">${IC("lock").replace("<svg", '<svg width="34" height="34"')}<b>Balcone chiuso</b><span>Si apre finendo la zona Casa tua, insieme al Mediterraneo.</span></div>`;
  return `<div class="rtabs" role="tablist">${["casa", "balcone"].map(z => `<button role="tab" aria-selected="${z === a}" data-room="${z}">${AREAS[z].title}</button>`).join("")}</div>
    <div class="room${open ? "" : " closed"}" id="room" data-area="${a}" style="aspect-ratio:${ROOM_W}/${R.h}"><svg class="rart" viewBox="0 0 ${ROOM_W} ${R.h}" preserveAspectRatio="none" aria-hidden="true">${R.art}${strings}</svg>${open ? marks : ""}${pots}${lock}</div>${note}
    ${sheetHTML()}`;
}

// Scheda dal basso: è la card della serra a elenco, dentro un pannello. Vive dentro #app,
// così tutte le azioni (dito, annaffia con pressione lunga, emergenze) funzionano come sempre.
function sheetHTML(){
  if (sheetPlant === null) return "";
  const g = S.garden[sheetPlant];
  if (!g || g.area !== roomArea) { sheetPlant = null; return ""; }
  const anim = sheetFresh ? " fresh" : ""; sheetFresh = false;
  return `<div class="rsheet-bg${anim}" data-sheetclose="1"></div><div class="rsheet${anim}" role="dialog" aria-modal="true" aria-label="${esc(nameOf(g))}"><button class="grab" data-sheetclose="1" aria-label="Chiudi"></button>${slotCard(g, sheetPlant)}</div>`;
}

// Clic della stanza (chiamato dal gestore principale dei clic di app.js). Restituisce true se l'ha gestito.
function roomClick(t){
  if (t.dataset.view) { S.serraView = t.dataset.view; sheetPlant = null; save(); render(); return true; }
  if (t.dataset.room) { roomArea = t.dataset.room; sheetPlant = null; render(); return true; }
  if (t.dataset.sheetclose) { sheetPlant = null; render(); return true; }
  if (t.dataset.rp !== undefined) { if (roomNoClick) { roomNoClick = false; return true; } sheetPlant = +t.dataset.rp; sheetFresh = true; render(); return true; }
  if (t.dataset.plantSpot !== undefined) { pickSpot = +t.dataset.plantSpot; openPicker(roomArea); return true; }
  return false;
}

/* --- Trascinare un vaso: tieni premuto ~0,4 s, si solleva, lo porti su un altro posto --- */
const roomRoot = document.getElementById("app");
roomRoot.addEventListener("pointerdown", e => {
  const el = e.target.closest(".rpot"); if (!el || e.button > 0) return;
  const room = el.closest(".room");
  roomDrag = { el, room, i: +el.dataset.rp, x0: e.clientX, y0: e.clientY, on: false, target: null, id: e.pointerId,
    t: setTimeout(() => { if (!roomDrag) return; roomDrag.on = true; el.classList.add("lift"); room.classList.add("dragging");
      try { el.setPointerCapture(roomDrag.id); } catch (err) {} navigator.vibrate?.(12); }, 400) };
});
roomRoot.addEventListener("pointermove", e => {
  if (!roomDrag) return;
  if (!roomDrag.on) { if (Math.hypot(e.clientX - roomDrag.x0, e.clientY - roomDrag.y0) > 8) { clearTimeout(roomDrag.t); roomDrag = null; } return; }
  e.preventDefault();
  const r = roomDrag.room.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * ROOM_W, y = (e.clientY - r.top) / r.height * ROOMS[roomArea].h + 20;
  roomDrag.el.style.left = pct(x, ROOM_W); roomDrag.el.style.top = pct(y, ROOMS[roomArea].h);
  // il posto più vicino al punto d'appoggio del vaso, se abbastanza vicino
  let best = null, bd = 60;
  const dg = S.garden[roomDrag.i];
  ROOMS[roomArea].spots.forEach((sp, k) => { if (!spotOk(dg, sp)) return;
    let d = Math.hypot(sp.x - x, (sp.y - y) * 1.2); if (sp.hang) d = Math.min(d, Math.hypot(sp.x - x, sp.hang - 8 - (y - 20)));
    if (d < bd) { bd = d; best = k; } });
  roomDrag.target = best;
  roomDrag.room.querySelectorAll(".rspot").forEach(s => s.classList.toggle("over", +s.dataset.spot === best));
});
const roomDrop = () => {
  if (!roomDrag) return; clearTimeout(roomDrag.t);
  const d = roomDrag; roomDrag = null;
  if (!d.on) return;
  roomNoClick = true; setTimeout(() => { roomNoClick = false; }, 350);
  const g = S.garden[d.i];
  if (d.target !== null && d.target !== g.spot) {
    const other = S.garden.find(o => o !== g && o.area === g.area && o.spot === d.target);
    if (other && !spotOk(other, ROOMS[roomArea].spots[g.spot])) { render(); toast(`Sui ganci vanno solo i vasi appesi: ${nameOf(other)} resta dov’è.`); return; }
    if (other) other.spot = g.spot;   // posto occupato: si scambiano
    g.spot = d.target; save();
  }
  render();
};
roomRoot.addEventListener("pointerup", roomDrop);
roomRoot.addEventListener("pointercancel", roomDrop);
roomRoot.addEventListener("contextmenu", e => { if (e.target.closest(".rpot")) e.preventDefault(); });
