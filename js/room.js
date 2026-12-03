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
    floor: ["#E6AF76", "#DF9E65"],   // colore del pavimento e delle righe tra le assi: continua sotto il disegno (vedi fitRoom)
    // hang: altezza del fondo del gancio; x sta sul centro del ricciolo, da cui scende il cordino del vaso appeso.
    // on: il pezzo d'arredo su cui sta il posto (quando ci saranno le varianti, ogni variante potrà spostare i suoi posti).
    // Gli indici non cambiano mai: i salvataggi ricordano il numero del posto, quindi un posto si sposta ma non si toglie.
    spots: [
      { x:58,  y:127, w:56, hang:50, on:"ganci" }, { x:166, y:150, w:56, hang:51, on:"ganci" },   // appesi: il secondo ha il filo più lungo
      { x:316, y:132, w:50, on:"mensole" },                              // mensola alta, a destra
      { x:38,  y:245, w:62, on:"finestra" }, { x:104, y:245, w:62, on:"finestra" },   // davanzale
      { x:246, y:132, w:50, on:"mensole" },                              // mensola alta, a sinistra
      { x:170, y:245, w:62, on:"finestra" },                             // davanzale, terzo posto
      { x:246, y:198, w:50, on:"mensole" }, { x:316, y:198, w:50, on:"mensole" },   // mensola bassa
      { x:181, y:316, w:64, on:"sgabello" },                             // sgabello
      { x:85,  y:462, w:96, on:"tappeto" }, { x:275, y:462, w:96, on:"tappeto" }    // sul tappeto, simmetriche rispetto al suo centro
    ],
    // in che ordine proporre i posti per piantare (prima i più belli)
    order: [3, 9, 10, 5, 1, 4, 11, 6, 0, 7, 2, 8],
    // La stanza è fatta a pezzi separati, disegnati uno sopra l'altro in quest'ordine. Ogni pezzo ha le sue varianti:
    // oggi c'è solo "standard", in futuro il negozio potrà aggiungerne altre (S.decor.casa.finestra = "tonda", ecc.).
    // Disegni da Recraft (SVG 3559x5338), ripuliti; "base" è muro, trave, battiscopa e pavimento, sempre interi.
    scale: .10115,
    layers: ["base", "finestra", "mensole", "ganci", "sgabello", "tappeto"],
    parts: {
      base: { standard: `<rect x="0" y="0" width="3559" height="219" fill="#BF7C47"/><rect x="0" y="219" width="3559" height="91" fill="#A76A3A"/><rect x="0" y="310" width="3559" height="3198" fill="#F2D8B5"/><rect x="0" y="3508" width="3559" height="25" fill="#DAA269"/><rect x="0" y="3533" width="3559" height="138" fill="#D28A57"/><rect x="0" y="3671" width="3559" height="153" fill="#E6AF76"/><rect x="0" y="3824" width="3559" height="9" fill="#DF9E65"/><rect x="0" y="3833" width="3559" height="176" fill="#E8BE90"/><rect x="0" y="4009" width="3559" height="10" fill="#DAA269"/><rect x="0" y="4019" width="3559" height="860" fill="#E8BE90"/><rect x="0" y="4217" width="3559" height="11" fill="#DAA269"/><rect x="0" y="4451" width="3559" height="11" fill="#DAA269"/><rect x="0" y="4698" width="3559" height="12" fill="#DAA269"/><rect x="0" y="4879" width="3559" height="14" fill="#DAA269"/><rect x="0" y="4893" width="3559" height="445" fill="#E6AF76"/><rect x="0" y="5170" width="3559" height="13" fill="#DF9E65"/>` },
      finestra: { standard: `<path fill="#DAA269" d="M127 733L1934 733C1953 733 1957 743 1957 760L1957 2423L1997 2423C2007 2423 2013 2423 2021 2430L2027 2437C2031 2444 2030 2454 2030 2462L2074 2538C2090 2566 2087 2573 2087 2606L2086 2641C2084 2658 2071 2665 2055 2665L184 2665C159 2665 148 2664 134 2643L68 2545C55 2544 49 2540 43 2529L41 2452L44 2437L55 2425L114 2424L114 761C114 745 115 742 127 733z"/><path fill="#E8BE90" d="M1957 2423L1997 2423C2007 2423 2013 2423 2021 2430L2027 2437C2031 2444 2030 2454 2030 2462L2074 2538C2090 2566 2087 2573 2087 2606L2086 2641C2084 2658 2071 2665 2055 2665L184 2665C159 2665 148 2664 134 2643L68 2545C55 2544 49 2540 43 2529L41 2452L44 2437L55 2425L1957 2423z"/><path fill="#D28A57" d="M1957 2423L1997 2423C2007 2423 2013 2423 2021 2430L2027 2437C2031 2444 2030 2454 2030 2462L2030 2516C2030 2529 2025 2538 2013 2543L68 2545C55 2544 49 2540 43 2529L41 2452L44 2437L55 2425L1957 2423z"/><path fill="#A76A3A" d="M2016 2526L2017 2443L2021 2434L2027 2437C2031 2444 2030 2454 2030 2462L2030 2516C2030 2529 2025 2538 2013 2543L68 2545C55 2544 49 2540 43 2529L48 2526L2016 2526z"/><path fill="#DF9E65" d="M1957 2423L1997 2423C2007 2423 2013 2423 2021 2430L2016 2436L44 2437L55 2425L1957 2423z"/><clipPath id="rwinclip"><rect x="253" y="870" width="753" height="697"/><rect x="1063" y="870" width="752" height="697"/><rect x="253" y="1625" width="753" height="720"/><rect x="1063" y="1625" width="752" height="720"/></clipPath><rect class="rsky" x="253" y="870" width="753" height="697" fill="%SKY%"/><rect class="rsky" x="1063" y="870" width="752" height="697" fill="%SKY%"/><rect class="rsky" x="253" y="1625" width="753" height="720" fill="%SKY%"/><rect class="rsky" x="1063" y="1625" width="752" height="720" fill="%SKY%"/><g clip-path="url(#rwinclip)"><g class="rnight" opacity="%NIGHT%" fill="#F6EED6"><circle class="rstar tw" cx="330" cy="930" r="12"/><circle class="rstar" cx="520" cy="1000" r="9"/><circle class="rstar" cx="760" cy="915" r="11"/><circle class="rstar tw" cx="905" cy="1010" r="9"/><circle class="rstar" cx="430" cy="1480" r="10"/><circle class="rstar" cx="700" cy="1445" r="12"/><circle class="rstar tw" cx="965" cy="1520" r="9"/><circle class="rstar" cx="1130" cy="960" r="10"/><circle class="rstar" cx="1300" cy="905" r="12"/><circle class="rstar tw" cx="1420" cy="1075" r="9"/><circle class="rstar" cx="1150" cy="1300" r="11"/><circle class="rstar" cx="1380" cy="1460" r="9"/><circle class="rstar tw" cx="1720" cy="1330" r="10"/><circle class="rstar" cx="1765" cy="1500" r="12"/><circle class="rstar" cx="600" cy="1700" r="10"/><circle class="rstar tw" cx="880" cy="1765" r="9"/><circle class="rstar" cx="1120" cy="1705" r="11"/><circle class="rstar" cx="1730" cy="1690" r="9"/><circle cx="1610" cy="1050" r="95"/><circle class="rsky" cx="1650" cy="1020" r="80" fill="%SKY%"/></g><g class="rclouds" style="animation-delay:%CLOUDDELAY%">%XCLOUDS%<circle class="rcloud" fill="%CLOUD%" cx="270" cy="1340" r="60"/><path class="rcloud" fill="%CLOUD%" d="M436 1234C448 1165 487 1109 558 1091C595 1082 638 1088 671 1107C721 1136 747 1177 756 1236L757 1255L802 1241C847 1235 894 1260 920 1298C933 1317 941 1340 943 1363L940 1399L254 1399L254 1288L287 1295C300 1265 307 1248 336 1231C359 1218 389 1214 414 1224L436 1234z"/><path class="rcloud" fill="%CLOUD%" d="M1557 1272C1564 1249 1573 1227 1596 1214C1642 1190 1690 1216 1700 1266L1701 1273C1715 1271 1725 1268 1738 1274C1758 1283 1770 1310 1762 1331L1760 1336L1488 1336L1485 1321C1484 1286 1519 1262 1552 1271L1557 1272z"/><path class="rcloud" fill="%CLOUD%" d="M1357 1771C1362 1753 1368 1734 1382 1720C1432 1669 1508 1695 1525 1762L1527 1771C1538 1768 1551 1763 1562 1765C1591 1771 1612 1796 1610 1824L1609 1835L1262 1835L1263 1814C1274 1774 1314 1752 1352 1769L1357 1771z"/><g transform="translate(-1700 0)">%XCLOUDS%<circle class="rcloud" fill="%CLOUD%" cx="270" cy="1340" r="60"/><path class="rcloud" fill="%CLOUD%" d="M436 1234C448 1165 487 1109 558 1091C595 1082 638 1088 671 1107C721 1136 747 1177 756 1236L757 1255L802 1241C847 1235 894 1260 920 1298C933 1317 941 1340 943 1363L940 1399L254 1399L254 1288L287 1295C300 1265 307 1248 336 1231C359 1218 389 1214 414 1224L436 1234z"/><path class="rcloud" fill="%CLOUD%" d="M1557 1272C1564 1249 1573 1227 1596 1214C1642 1190 1690 1216 1700 1266L1701 1273C1715 1271 1725 1268 1738 1274C1758 1283 1770 1310 1762 1331L1760 1336L1488 1336L1485 1321C1484 1286 1519 1262 1552 1271L1557 1272z"/><path class="rcloud" fill="%CLOUD%" d="M1357 1771C1362 1753 1368 1734 1382 1720C1432 1669 1508 1695 1525 1762L1527 1771C1538 1768 1551 1763 1562 1765C1591 1771 1612 1796 1610 1824L1609 1835L1262 1835L1263 1814C1274 1774 1314 1752 1352 1769L1357 1771z"/></g></g></g><path fill="#D28A57" d="M253 871L219 843L220 836L1852 837L1815 872L254 871L253 889L253 871z"/><path class="rtree1" fill="%TREE1%" d="M1852 837L1854 2377L218 2377L255 2345L254 1840C277 1829 297 1824 323 1829C351 1834 378 1854 392 1879C409 1909 408 1925 410 1958C431 1945 448 1939 474 1939C533 1939 577 1990 584 2046C587 2070 586 2086 582 2108L603 2083C660 2033 742 2035 791 2094C820 2130 822 2166 818 2209L833 2208C881 2207 924 2240 939 2285C946 2304 946 2325 945 2345L1005 2345L1030 2368L1845 2369L1845 844L1852 837z"/><path class="rtree2" fill="%TREE2%" d="M1852 837L1854 2377L218 2377L255 2345L255 2148L271 2137C342 2094 425 2129 427 2216L427 2244C463 2218 509 2217 545 2244C568 2261 584 2294 584 2322L584 2345L1005 2345L1030 2368L1845 2369L1845 844L1852 837z"/><path fill="#E8BE90" d="M1852 837L1854 2377L218 2377L255 2345L1005 2345L1030 2368L1845 2369L1845 844L1852 837z"/><path fill="#E6AF76" d="M945 2345L1005 2345L1030 2368L227 2368L255 2345L945 2345z"/><path class="rtree1" fill="%TREE1%" d="M1619 2020C1615 1979 1624 1937 1650 1905C1672 1878 1700 1866 1735 1861C1766 1858 1790 1867 1813 1882L1816 2345L1067 2345L1068 2326C1071 2308 1078 2292 1090 2277C1122 2239 1182 2231 1224 2257L1229 2261L1230 2250C1235 2210 1260 2171 1298 2154C1347 2132 1397 2145 1436 2180L1453 2197L1449 2180C1444 2137 1445 2103 1468 2065C1498 2014 1556 1992 1612 2016L1619 2020z"/><path class="rtree2" fill="%TREE2%" d="M1697 2222L1696 2206C1693 2177 1700 2145 1720 2124C1747 2093 1776 2091 1815 2092L1816 2345L1404 2345C1404 2324 1412 2305 1424 2288C1456 2242 1526 2237 1564 2278L1571 2286L1574 2269C1589 2217 1645 2196 1693 2219L1697 2222z"/><g clip-path="url(#rwinclip)">%WEATHER%</g>` },
      mensole: { standard: `<path fill="#E8BE90" d="M2102 1392L2100 1338C2101 1308 2111 1308 2138 1308L3432 1308L3450 1312C3457 1318 3462 1325 3462 1334L3463 1359L3502 1430C3514 1451 3522 1465 3522 1488L3522 1558C3522 1570 3519 1584 3508 1591L2296 1594C2285 1594 2273 1595 2264 1587C2259 1582 2248 1571 2247 1564L2148 1431L2102 1392z"/><path fill="#D28A57" d="M2102 1392L2100 1338C2101 1308 2111 1308 2138 1308L3432 1308L3450 1312C3457 1318 3462 1325 3462 1334L3463 1396C3463 1406 3457 1412 3450 1420L3442 1427L3460 1396L3441 1390L2111 1389L2102 1392z"/><path fill="#DF9E65" d="M2102 1392L2100 1338C2101 1308 2111 1308 2138 1308L3432 1308L3450 1312L3448 1321L2124 1321C2110 1321 2112 1323 2112 1337L2111 1389L2102 1392z"/><path fill="#A76A3A" d="M3450 1312C3457 1318 3462 1325 3462 1334L3463 1396C3463 1406 3457 1412 3450 1420L3442 1427L3460 1396L3441 1390L3414 1389L3447 1389L3450 1312z"/><path fill="#A76A3A" d="M2111 1389L3441 1390L3460 1396L3442 1427L3431 1433L3366 1433L3329 1533C3326 1542 3321 1558 3313 1563L3310 1566L3270 1566C3261 1566 3254 1561 3254 1552L3254 1433L2312 1434L2312 1549C2312 1562 2305 1566 2292 1567L2269 1567C2261 1567 2254 1567 2248 1561L2228 1542L2148 1431L2102 1392L2111 1389z"/><path fill="#E8BE90" d="M2150 1432L2200 1433L2243 1557L2228 1542L2150 1432z"/><path fill="#E8BE90" d="M2102 2041L2100 1995C2100 1984 2099 1971 2108 1963C2115 1958 2131 1958 2139 1958L3422 1958L3448 1961C3456 1966 3462 1972 3462 1983L3463 2010L3511 2092C3518 2105 3522 2112 3522 2126L3522 2208C3522 2220 3520 2230 3508 2236L3486 2240L2287 2240C2265 2240 2262 2232 2248 2216L2157 2094L2149 2077L2126 2062C2116 2055 2108 2051 2102 2041z"/><path fill="#D28A57" d="M2102 2041L2100 1995C2100 1984 2099 1971 2108 1963C2115 1958 2131 1958 2139 1958L3422 1958L3448 1961C3456 1966 3462 1972 3462 1983L3462 2044L3436 2039L2112 2038L2102 2041z"/><path fill="#DF9E65" d="M2102 2041L2100 1995C2100 1984 2099 1971 2108 1963C2115 1958 2131 1958 2139 1958L3422 1958L3448 1961L3448 1971L2130 1971C2125 1971 2114 1970 2113 1977L2112 2038L2102 2041z"/><path fill="#BF7C47" d="M3448 1961C3456 1966 3462 1972 3462 1983L3462 2044L3436 2039L3405 2038L3447 2038L3448 1961z"/><path fill="#A76A3A" d="M2112 2038L3456 2041L3462 2044C3461 2054 3456 2059 3449 2066C3437 2079 3434 2078 3416 2078L3368 2078L3323 2194C3318 2207 3314 2212 3300 2212L3270 2212C3260 2212 3254 2206 3254 2196L3254 2078L2312 2078L2312 2190C2312 2205 2310 2211 2294 2212L2266 2212C2251 2212 2248 2209 2243 2196L2199 2078L2149 2077L2126 2062C2116 2055 2108 2051 2102 2041L2112 2038z"/>` },
      ganci: { standard: `<path fill="#644126" d="M577 219L577 173C579 153 588 151 605 151C623 151 636 148 644 167L644 284C644 293 644 302 639 311C634 315 635 318 635 326L635 424C633 456 613 492 577 493C541 494 511 459 512 424C512 396 548 392 553 421C554 430 558 443 568 447C588 454 591 419 591 408L591 319L584 310L578 290L577 219z"/><g transform="translate(-120 0)"><path fill="#644126" d="M1748 173L1748 171C1749 160 1754 152 1766 151L1803 153C1810 157 1813 162 1815 170L1815 286L1806 320L1804 457C1800 482 1785 509 1758 510C1715 512 1694 466 1695 429C1696 399 1732 400 1736 424L1740 450C1741 454 1748 467 1754 463C1762 458 1762 440 1763 432L1762 317L1754 310L1748 281L1748 173z"/></g>` },
      sgabello: { standard: `<path fill="#945B2F" d="M1489 3227L1630 3243L1854 3247L2090 3228L2186 3810L2291 3835L2309 3844C2341 3863 2332 3888 2301 3903C2273 3916 2238 3922 2207 3927L1987 3944L1703 3945L1521 3936L1454 3929L1437 3924L1406 3923C1397 3922 1387 3917 1383 3908L1389 3910C1395 3915 1402 3914 1410 3914L1452 3911C1463 3893 1466 3865 1469 3844L1559 3311C1537 3301 1505 3287 1480 3282L1489 3227z"/><path fill="#DAA269" d="M1539 3794L1777 3783L2038 3791L2047 3824L2060 3833L2093 3833L2102 3894C2105 3910 2112 3919 2128 3922L2158 3923C2174 3923 2189 3923 2197 3908L2199 3888L2186 3810L2291 3835L2309 3844C2341 3863 2332 3888 2301 3903C2273 3916 2238 3922 2207 3927L1987 3944L1703 3945L1521 3936L1454 3929L1437 3924L1450 3922C1471 3918 1473 3899 1477 3881L1485 3833L1518 3832L1533 3820L1539 3794z"/><path fill="#DAA269" d="M1539 3794L1777 3783L2038 3791L2047 3824L1533 3820L1539 3794z"/><path fill="#D28A57" d="M1533 3820L1563 3823L2047 3824L2060 3833L1518 3832L1533 3820z"/><path fill="#F2D8B5" d="M1623 3242L1854 3247L1956 3243L1994 3508L1583 3506L1623 3242z"/><path fill="#E6AF76" d="M1558 3671L2019 3671L2038 3791L1866 3783L1692 3785L1539 3794L1558 3671z"/><path fill="#D28A57" d="M1579 3530L1583 3506L1994 3508L2005 3584L1571 3585L1579 3530z"/><path fill="#DAA269" d="M1579 3530L1583 3506L1994 3508L1999 3534L1582 3533L1579 3530z"/><path fill="#D28A57" d="M1561 3655L2017 3655L2019 3671L1558 3671L1561 3655z"/><path fill="#BF7C47" d="M2100 3286L2199 3888L2197 3908C2189 3923 2174 3923 2158 3923L2128 3922C2112 3919 2105 3910 2102 3894L2093 3833L2083 3832L2092 3832L2010 3332L2016 3326C2034 3313 2047 3304 2068 3296L2100 3286z"/><path fill="#D28A57" d="M1479 3281L1559 3311L1503 3634L1469 3844L1452 3911L1409 3914L1382 3908L1378 3877L1387 3834L1414 3671L1442 3508z"/><path fill="#A76A3A" d="M1489 3227L1579 3238C1583 3238 1582 3241 1582 3245L1577 3267L1570 3267L1577 3268L1477 3881C1473 3899 1471 3918 1450 3922L1406 3923C1397 3922 1387 3917 1383 3908L1389 3910C1395 3915 1402 3914 1410 3914L1452 3911C1463 3893 1466 3865 1469 3844L1559 3311C1537 3301 1505 3287 1480 3282L1489 3227z"/><path fill="#A76A3A" d="M1994 3239L2090 3228L2100 3286L2068 3296C2047 3304 2034 3313 2016 3326L2010 3332L1997 3241L2006 3239L1994 3239z"/><path fill="#BF7C47" d="M2154 3100L2159 3178C2158 3204 2153 3213 2127 3220L1952 3243L1850 3247L1489 3227L1457 3221C1434 3215 1421 3210 1420 3184L1419 3132L1423 3104L1481 3123L1610 3139L1720 3144L1910 3141L1997 3134C2037 3130 2073 3127 2113 3118C2131 3114 2141 3110 2154 3100z"/><path fill="#DF9E65" d="M1423 3104L1429 3093C1442 3080 1479 3074 1497 3071C1567 3060 1636 3056 1706 3053L1840 3052L1952 3057C1980 3060 2117 3068 2147 3091L2154 3100C2141 3110 2131 3114 2113 3118C2073 3127 2037 3130 1997 3134L1850 3143L1720 3144L1509 3128L1423 3104z"/>` },
      tappeto: { standard: `<path fill="#C05D51" d="M443 4009L3111 4008C3150 4020 3168 4052 3190 4096L3528 4820C3534 4848 3530 4863 3516 4878C3490 4905 3440 4912 3405 4912L145 4912C100 4912 60 4895 46 4880C34 4865 28 4840 30 4820L379 4069C395 4036 415 4016 443 4009z"/><path fill="#A84F45" d="M30 4820L34 4829C50 4872 127 4880 166 4880L3386 4880C3425 4879 3505 4876 3522 4828C3526 4829 3524 4833 3524 4835L3530 4826C3534 4848 3530 4863 3516 4878L3485 4899C3461 4910 3430 4911 3404 4912L146 4912C112 4911 89 4905 59 4893L46 4880C40 4872 34 4863 33 4853L30 4820z"/><path fill="#CF7D72" d="M33 4853L43 4862C61 4883 79 4889 106 4894L147 4897L3406 4897L3478 4889L3497 4893L3485 4899C3461 4910 3430 4911 3404 4912L146 4912C112 4911 89 4905 59 4893L46 4880C40 4872 34 4863 33 4853z"/><path fill="#EBBCAE" d="M1974 4073L2998 4076C3025 4081 3037 4089 3048 4114L3313 4712L3323 4744C3324 4777 3279 4778 3255 4779L300 4778C284 4778 254 4777 242 4763C230 4750 235 4737 241 4722L510 4109C524 4077 560 4073 590 4073L1974 4073z"/><path fill="#D9877A" d="M335 4702L567 4149C581 4120 618 4119 646 4119L2949 4121C2983 4126 2989 4145 3001 4175L3219 4685L3222 4707C3216 4724 3187 4724 3172 4725L367 4723C349 4721 341 4720 335 4702z"/>` },
    }
  },
  balcone: {
    h: 540,
    floor: ["#E9A665", "#D9955A"],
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

// Il disegno di una zona: o un disegno unico (art), o i suoi pezzi nella variante scelta (se non c'è, quella standard)
function roomArt(a){
  const R = ROOMS[a]; if (R.art) return R.art;
  const pick = (S.decor && S.decor[a]) || {};
  const w = weatherNow(), [sky, cloud, t1, t2] = skyNow();
  return `<g transform="scale(${R.scale})">${R.layers.map(k => R.parts[k][pick[k]] || R.parts[k].standard).join("")}</g>`
    .replaceAll("%XCLOUDS%", WEATHER[w].more ? EXTRA_CLOUDS : "").replaceAll("%WEATHER%", weatherLayer(w))
    .replaceAll("%NIGHT%", (nightNow() * WEATHER[w].stars).toFixed(2))
    .replaceAll("%SKY%", sky).replaceAll("%CLOUD%", cloud).replaceAll("%TREE1%", t1).replaceAll("%TREE2%", t2)
    // le nuvole scorrono con un'animazione CSS: ogni volta che la stanza si ridisegna ripartirebbe da capo,
    // così le facciamo partire "già avviate" da quanto vuole l'orologio, e il movimento resta continuo
    .replaceAll("%CLOUDDELAY%", `-${(Date.now() / 1000 % CLOUD_LOOP).toFixed(1)}s`);
}
/* --- Il cielo fuori dalla finestra segue l'ora vera ---
   Tappe della giornata (ora: cielo, nuvole, alberi chiari, alberi scuri); tra una tappa e l'altra i colori sfumano.
   Stessa saturazione bassa del resto dell'illustrazione: di notte un blu polvere, non un nero. */
const CLOUD_LOOP = 150;   // secondi per un giro completo delle nuvole (vedi .rclouds in app.css)
const SKY_KEYS = [
  [0,    "#3E4E73", "#7F89A3", "#5B6A63", "#4B5853"],
  [5,    "#46577E", "#8891AA", "#5B6A63", "#4B5853"],
  [6.5,  "#F3C9AE", "#FBEDE3", "#AEAA88", "#999577"],
  [8,    "#C1DDEB", "#EDEDE2", "#A0AC88", "#8D9979"],
  [16.5, "#C1DDEB", "#EDEDE2", "#A0AC88", "#8D9979"],
  [18.5, "#F2B48F", "#FCE3D2", "#ABA47E", "#968F6E"],
  [19.8, "#8F7FAE", "#C9BBD6", "#7C8077", "#696D66"],
  [21,   "#46577E", "#8891AA", "#5B6A63", "#4B5853"],
  [24,   "#3E4E73", "#7F89A3", "#5B6A63", "#4B5853"]
];
function skyNow(d = new Date()){
  const h = d.getHours() + d.getMinutes() / 60;
  let i = 1; while (i < SKY_KEYS.length - 1 && SKY_KEYS[i][0] <= h) i++;
  const a = SKY_KEYS[i - 1], b = SKY_KEYS[i], u = (h - a[0]) / (b[0] - a[0]);
  const mix = (x, y) => "#" + [1, 3, 5].map(j => Math.round(parseInt(x.substr(j, 2), 16) * (1 - u) + parseInt(y.substr(j, 2), 16) * u).toString(16).padStart(2, "0")).join("");
  const out = [1, 2, 3, 4].map(k => mix(a[k], b[k]));
  // col brutto tempo cielo e nuvole virano verso il grigio (più o meno a seconda del tempo)
  const W = WEATHER[weatherNow(d)];
  if (W.grey) { const g = (x, c, k) => "#" + [1, 3, 5].map(j => Math.round(parseInt(x.substr(j, 2), 16) * (1 - k) + parseInt(c.substr(j, 2), 16) * k).toString(16).padStart(2, "0")).join("");
    out[0] = g(out[0], W.tone || "#A3ADB5", W.grey); out[1] = g(out[1], "#B9BEC2", W.grey * .8); }
  return out;
}
/* --- Meteo finto ma credibile ---
   Nessuna posizione e niente internet: ogni giorno l'app "tira a sorte" il tempo con un dado truccato dalla stagione
   (più pioggia in autunno, neve d'inverno, temporali d'estate). Il dado usa la data come seme, quindi per tutta la
   giornata il tempo è lo stesso a ogni apertura; ogni 6 ore può cambiare un po', ma tende a restare quello del giorno. */
const WEATHER = {
  sereno:    { grey: 0,   stars: 1,   more: false },
  nuvoloso:  { grey: .4,  stars: .3,  more: true },
  pioggia:   { grey: .6,  stars: 0,   more: true },
  temporale: { grey: .75, stars: 0,   more: true, tone: "#8E99A3" },
  neve:      { grey: .5,  stars: 0,   more: true, tone: "#C8CDD2" },
  nebbia:    { grey: .55, stars: .2,  more: false, tone: "#D6D7D0" }
};
const SEASON_WEATHER = [   // probabilità per stagione: inverno, primavera, estate, autunno
  { sereno:.35, nuvoloso:.3,  pioggia:.15, neve:.1,  nebbia:.1 },
  { sereno:.4,  nuvoloso:.3,  pioggia:.2,  temporale:.05, nebbia:.05 },
  { sereno:.65, nuvoloso:.15, pioggia:.05, temporale:.15 },
  { sereno:.3,  nuvoloso:.3,  pioggia:.25, temporale:.05, nebbia:.1 }
];
function seeded(str){ let h = 2166136261; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return ((h >>> 0) % 100000) / 100000; }
function weatherNow(d = new Date()){
  if (S.weatherForce && WEATHER[S.weatherForce]) return S.weatherForce;   // strumenti per il test
  const season = Math.floor(((d.getMonth() + 1) % 12) / 3), P = SEASON_WEATHER[season];
  const pickW = r => { for (const [k, p] of Object.entries(P)) { if (r < p) return k; r -= p; } return "sereno"; };
  const day = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`, block = Math.floor(d.getHours() / 6);
  let w = seeded(day + "|blk" + block) < .7 ? pickW(seeded(day)) : pickW(seeded(day + "|" + block));
  if (w === "nebbia" && block > 1) w = "nuvoloso";   // la nebbia è roba da notte e mattina
  return w;
}
// Nuvole in più quando è coperto: forme semplici (gobbe tonde e base piatta), scorrono con le altre
const cloudBlob = (x, y, s) => `<g class="rcloud2" transform="translate(${x} ${y}) scale(${s})"><circle cx="-110" cy="-50" r="60"/><circle cx="0" cy="-90" r="100"/><circle cx="120" cy="-45" r="65"/><rect x="-170" y="-50" width="355" height="60" rx="30"/></g>`;
const EXTRA_CLOUDS = `<g fill="%CLOUD%" class="rcloud">${cloudBlob(1250, 1010, 1)}${cloudBlob(560, 1760, .8)}${cloudBlob(1580, 1880, .7)}${cloudBlob(-200, 1520, .9)}</g>`;
// Pioggia, neve, lampi e nebbia: disegnati davanti agli alberi, solo dentro i vetri (vedi #rwinclip)
function weatherLayer(w){
  const X0 = 253, X1 = 1815, Y0 = 870, H = 1475;
  if (w === "pioggia" || w === "temporale") {
    const n = w === "temporale" ? 70 : 45; let l = "";
    for (let i = 0; i < n; i++) { const x = X0 + (i * 137) % 1860, y = Y0 + (i * 389) % H; l += `M${x} ${y}l-18 90`; }
    const drops = `<path d="${l}" stroke="#E6EEF2" stroke-width="9" stroke-linecap="round" opacity=".7"/>`;
    const flash = w === "temporale" ? `<g class="rflash" fill="#FFFFFF">${[[253,870],[1063,870],[253,1625],[1063,1625]].map(([x, y]) => `<rect x="${x}" y="${y}" width="753" height="720"/>`).join("")}</g>` : "";
    return `<g class="rrain${w === "temporale" ? " fast" : ""}">${drops}<g transform="translate(295 -${H})">${drops}</g></g>${flash}`;
  }
  if (w === "neve") { let c = "";
    for (let i = 0; i < 34; i++) c += `<circle cx="${X0 + (i * 211) % (X1 - X0)}" cy="${Y0 + (i * 433) % H}" r="${10 + (i % 3) * 3}"/>`;
    return `<g class="rsnow"><g class="rsway" fill="#FBFBF7">${c}<g transform="translate(0 -${H})">${c}</g></g></g>`; }
  if (w === "nebbia") return `<rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${H}" fill="#F1EFE6" opacity=".28"/><rect x="${X0}" y="1700" width="${X1 - X0}" height="645" fill="#F1EFE6" opacity=".45"/>`;
  return "";
}
// Luna e stelle: piene di notte (21-5), compaiono al crepuscolo e spariscono all'alba. La luna è un cerchio
// coperto in parte da un cerchio color cielo, così resta uno spicchio qualunque sia il colore del cielo.
function nightNow(d = new Date()){
  const h = d.getHours() + d.getMinutes() / 60;
  if (h >= 21 || h < 5) return 1;
  if (h >= 19.8) return (h - 19.8) / 1.2;
  if (h < 6.5) return 1 - (h - 5) / 1.5;
  return 0;
}
// ogni minuto aggiorna i colori senza ridisegnare la stanza
let lastWeather = null;
setInterval(() => { const w = weatherNow();
  if (lastWeather && w !== lastWeather && tab === "serra" && document.getElementById("room") && !roomDrag) { lastWeather = w; render(); return; }
  lastWeather = w; const [sky, cloud, t1, t2] = skyNow();
  document.querySelectorAll(".rnight").forEach(el => el.setAttribute("opacity", (nightNow() * WEATHER[w].stars).toFixed(2)));
  [[".rsky", sky], [".rcloud", cloud], [".rtree1", t1], [".rtree2", t2]].forEach(([q, c]) => document.querySelectorAll(q).forEach(el => el.setAttribute("fill", c))); }, 60000);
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
    if (sp.hang) return `<span class="rspot hook${busy.has(k) ? " taken" : ""}" data-spot="${k}" style="left:${pct(sp.x, ROOM_W)};top:${pct(hookY(sp), R.h)};width:${pct(HOOK_D, ROOM_W)}"></span>`;
    // forma: ellisse a terra (tappeto, pavimento, sgabello), rettangolo su davanzale e mensole; i ganci sono cerchi
    const shape = sp.on ? (sp.on === "tappeto" || sp.on === "sgabello" ? "ell" : "rect") : (sp.y > R.h * .85 ? "ell" : "rect");
    const pl = plusAt.has(k), pos = `left:${pct(sp.x, ROOM_W)};top:${pct(sp.y, R.h)};width:${pct(sp.w * .8, ROOM_W)};height:0;padding-bottom:${pct(sp.w * .2, ROOM_W)}`;
    return `<span class="rspot ${shape}${busy.has(k) ? " taken" : ""}${pl ? " plus" : ""}" data-spot="${k}" style="${pos}">${pl ? `<button class="rplus" data-plant-spot="${k}" aria-label="Pianta qui">+</button>` : ""}</span>`; }).join("");
  // Il disegno del vaso appeso ha già i suoi cordini, che si uniscono in cima (y 2 su 132): dal gancio a lì scende un cordino solo
  const strings = open ? [...busy.keys()].map(k => R.spots[k]).filter(sp => sp && sp.hang).map(sp => {
    const top = sp.y - sp.w * 1.1 * (.962 - 2 / 132);
    return `<path d="M${sp.x} ${sp.hang}V${top.toFixed(1)}" stroke="#b08968" stroke-width="1.2"/><circle cx="${sp.x}" cy="${sp.hang + 1.5}" r="2" fill="#b08968"/>`; }).join("") : "";
  // Sul tappeto ogni vaso ha la sua ombra (solo dove c'è una pianta): la disegniamo sotto i vasi, dentro l'illustrazione
  const shadows = open ? [...busy.entries()].filter(([k]) => R.spots[k] && R.spots[k].on === "tappeto").map(([k, i]) => { const sp = R.spots[k];
    return `<ellipse class="rshadow" data-i="${i}" cx="${sp.x}" cy="${sp.y - 1}" rx="${(sp.w * .34).toFixed(1)}" ry="${(sp.w * .09).toFixed(1)}" fill="#8E3F37" opacity=".3"/>`; }).join("") : "";
  const pots = open ? [...busy.entries()].map(([k, i]) => roomPot(S.garden[i], i, R.spots[k], R.h)).join("") : "";
  // Segnaposto del trascinamento: la sagoma della pianta che ci starebbe, in piedi sul suo piano.
  // Tre tipi: sul davanzale e sulle mensole poggia e basta, a terra (tappeto, sgabello, pavimento) ha anche un'impronta,
  // sul gancio è appesa con un cordino. Il cordino è lungo quanto serve per arrivare al gancio (--str, in % dell'altezza della sagoma).
  const ghosts = open ? R.spots.map((sp, k) => {
    const kind = sp.hang ? "hang" : (sp.on === "tappeto" || sp.on === "sgabello" || (!sp.on && sp.y > R.h * .85)) ? "floor" : "shelf";
    const gh = sp.w * 1.02, str = sp.hang ? Math.max(0, sp.y - gh - sp.hang) / gh * 100 : 0;
    return `<span class="rghost ${kind}" data-spot="${k}" style="left:${pct(sp.x, ROOM_W)};top:${pct(sp.y, R.h)};width:${pct(sp.w * .78, ROOM_W)}${sp.hang ? `;--str:${str.toFixed(1)}%` : ""}"></span>`; }).join("") : "";
  // Due bottoni flottanti sull'illustrazione: in alto a destra il taccuino (elenco delle piante, in un foglio dal basso),
  // in basso a destra la porta per passare dall'altra zona ("Esci in balcone" / "Rientra in casa")
  const go = a === "casa" ? ["balcone", "Esci in balcone"] : ["casa", "Rientra in casa"];
  const fabs = `<button class="rfab rbook" data-openlist="1" aria-label="Elenco delle piante">${NOTEBOOK}</button>
      <button class="rfab rdoor" data-room="${go[0]}" aria-label="${go[1]}">${a === "casa" ? DOOR : DOOR_OPEN}</button>`;
  // Balcone non ancora sbloccato: al posto dell'illustrazione, la stessa scheda "chiusa" dell'elenco
  if (!open) return `<div class="rwrap building" id="rwrap">${BUILDING}${fabs}</div>
    ${sheetHTML()}${listSheetHTML()}`;
  return `<div class="rwrap" id="rwrap"><div class="room" id="room" data-area="${a}" style="aspect-ratio:${ROOM_W}/${R.h}"><svg class="rart" viewBox="0 0 ${ROOM_W} ${R.h}" preserveAspectRatio="none" aria-hidden="true">${roomArt(a)}${shadows}${strings}</svg>${ghosts}${marks}${pots}</div>
      ${fabs}</div>
    ${sheetHTML()}${listSheetHTML()}`;
}
const NOTEBOOK = `<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="15" height="18" rx="2.5" fill="#E9A35E"/><rect x="5" y="3" width="4" height="18" rx="2" fill="#C97F3E"/><rect x="11" y="8" width="6" height="2" rx="1" fill="#fff"/><rect x="11" y="12" width="5" height="2" rx="1" fill="#fff" opacity=".8"/><circle cx="4.5" cy="7.5" r="1.4" fill="#173B26"/><circle cx="4.5" cy="12" r="1.4" fill="#173B26"/><circle cx="4.5" cy="16.5" r="1.4" fill="#173B26"/></svg>`;
const BUILDING = `<div class="slot locked wide">${IC("lock").replace("<svg", '<svg width="34" height="34"')}<b>Il balcone è in costruzione</b><span class="line">Ci stanno lavorando. Lo finiscono quando completi la zona Casa tua, insieme al Mediterraneo.</span></div>`;
// Porta aperta: sei uscito, il battente è girato verso di te e dentro si vede la stanza (scura)
const DOOR_OPEN = `<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21z" fill="#3C5A45"/><path d="M6 21V3.6L12.5 5.5V22.4z" fill="#58B86A"/><path d="M6 21V3.6L9 4.5V21.9z" fill="#7DD08D"/><circle cx="11" cy="13" r="1.2" fill="#173B26"/><path d="M4.5 21h15" stroke="#C97F3E" stroke-width="2.2" stroke-linecap="round"/></svg>`;
const DOOR = `<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21z" fill="#58B86A"/><path d="M6 21V4.5A1.5 1.5 0 0 1 7.5 3H13l-1 18z" fill="#7DD08D"/><circle cx="14.6" cy="12.5" r="1.3" fill="#173B26"/><path d="M4.5 21h15" stroke="#C97F3E" stroke-width="2.2" stroke-linecap="round"/></svg>`;
// L'elenco delle piante (la vecchia vista "Elenco") vive in un foglio che sale dal basso, come la scheda della pianta.
// È disegnato insieme alla serra, così dopo ogni azione (annaffiare, curare...) si aggiorna da solo.
let listOpen = false, listFresh = false;
function listSheetHTML(){
  if (!listOpen) return "";
  const anim = listFresh ? " fresh" : ""; listFresh = false;
  return `<div class="rsheet-bg${anim}" data-sheetclose="1"></div><div class="rsheet list${anim}" role="dialog" aria-modal="true" aria-label="Le tue piante">
    <div class="lbar"><button class="grab" data-sheetclose="1" aria-label="Chiudi" tabindex="-1"></button></div>${renderArea("casa")}${renderArea("balcone")}</div>`;
}
// Il contenitore della stanza occupa tutta l'altezza libera dello schermo (fino al menu in basso).
// L'illustrazione resta in proporzione e appoggiata in alto: se avanza spazio, sotto continua il pavimento.
let lastFitH = 0;
function fitRoom(){
  const w = document.getElementById("rwrap"), room = document.getElementById("room"); if (!w) return;
  // Niente scroll nella serra: lo spazio sotto il contenuto diventa giusto quello del menu (+12 px di respiro),
  // e la stanza prende esattamente l'altezza che resta.
  const navH = document.querySelector("nav.tabs")?.getBoundingClientRect().height || 0, main = w.closest("main");
  if (main) main.style.paddingBottom = (navH + 12) + "px";
  // Mentre si scrive (tastiera aperta) l'altezza dello schermo "finta" non conta: si tiene l'ultima misura buona.
  const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName || "");
  const top = w.getBoundingClientRect().top + scrollY, H = typing && lastFitH ? lastFitH : Math.max(200, innerHeight - navH - 12 - top);
  if (!typing) lastFitH = H;
  w.style.height = H + "px";
  if (!room) return;
  // Il disegno resta in proporzione e appoggiato in alto. Se avanza spazio, sotto continua il pavimento.
  // Se ne manca, si taglia prima il pezzo di pavimento sotto il tappeto (fino a y 490); solo oltre si rimpicciolisce.
  const W = w.clientWidth, R = ROOMS[roomArea], need = W * 490 / ROOM_W;
  room.style.width = H < need ? (H * ROOM_W / 490) + "px" : "";
  room.style.margin = H < need ? "0 auto" : "";
  const k = room.getBoundingClientRect().width / ROOM_W, rh = R.h * k, p = 28 * k, [f, l] = R.floor || ["#E6AF76", "#DF9E65"];
  w.style.backgroundColor = f;
  w.style.backgroundImage = `repeating-linear-gradient(to bottom, ${f} 0 ${(p - 1.3 * k).toFixed(1)}px, ${l} ${(p - 1.3 * k).toFixed(1)}px ${p.toFixed(1)}px)`;
  w.style.backgroundPosition = `0 ${(rh + 12.3 * k).toFixed(1)}px`;
}
addEventListener("resize", () => fitRoom());
// quando la tastiera si chiude, rimisura con calma (iOS cambia le misure in più passaggi)
addEventListener("focusout", () => [100, 400].forEach(t => setTimeout(fitRoom, t)));
// Fogli dal basso (scheda pianta ed elenco): se sei già in cima e tiri giù con decisione, il foglio si chiude
// scivolando via. Niente effetto elastico e niente foglio che segue il dito: o si chiude o resta fermo.
// Se parti da metà lista, prima scorre la lista come sempre.
let shDrag = null;
document.addEventListener("touchstart", e => { const sh = e.target.closest(".rsheet"); shDrag = null;
  if (sh && sh.scrollTop <= 0) shDrag = { sh, y0: e.touches[0].clientY, x0: e.touches[0].clientX, t0: Date.now(), dy: 0, on: false }; }, { passive: true });
document.addEventListener("touchmove", e => { if (!shDrag) return;
  const d = shDrag, dy = e.touches[0].clientY - d.y0;
  if (!d.on && Math.abs(e.touches[0].clientX - d.x0) > Math.abs(dy)) { shDrag = null; return; }
  if (dy > 0 && d.sh.scrollTop <= 0) { e.preventDefault(); d.on = true; d.dy = dy; }   // blocca il rimbalzo di Safari
  else if (!d.on) shDrag = null; }, { passive: false });
document.addEventListener("touchend", () => { const d = shDrag; shDrag = null; if (!d || !d.on) return;
  const fast = d.dy / Math.max(1, Date.now() - d.t0) > .5;   // più di mezzo pixel al millisecondo: è uno scatto
  if (d.dy > 110 || (fast && d.dy > 40)) closeSheet(d.sh); });
function closeSheet(sh){
  sh.classList.add("leaving"); document.querySelector(".rsheet-bg")?.classList.add("leaving");
  setTimeout(() => { sheetPlant = null; listOpen = false; render(); }, 200);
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
  if (t.dataset.openlist) { listOpen = true; listFresh = true; sheetPlant = null; render(); return true; }
  if (t.dataset.sheetclose) { sheetPlant = null; listOpen = false; render(); return true; }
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
    t: setTimeout(() => { if (!roomDrag) return; roomDrag.on = true; el.classList.add("lift");
      room.querySelector(`.rshadow[data-i="${roomDrag.i}"]`)?.setAttribute("opacity", "0");   // l'ombra resta a terra: mentre lo sposti, sparisce
      // Segnaposto: si accendono solo i posti dove questo vaso può andare davvero
      // (i ganci solo per i vasi appesi; un posto occupato solo se l'altra pianta può prendere il posto di questa)
      const g = S.garden[roomDrag.i], R = ROOMS[roomArea];
      room.querySelectorAll(".rspot").forEach(s => { const k = +s.dataset.spot, sp = R.spots[k];
        const other = S.garden.find(o => o !== g && o.area === g.area && o.spot === k);
        s.classList.toggle("ok", k !== g.spot && spotOk(g, sp) && (!other || spotOk(other, R.spots[g.spot]))); });
      room.querySelectorAll(".rghost").forEach(gh => gh.classList.toggle("ok", !!room.querySelector(`.rspot.ok[data-spot="${gh.dataset.spot}"]`)));
      room.classList.add("dragging");
      try { el.setPointerCapture(roomDrag.id); } catch (err) {} navigator.vibrate?.(12); swayStart(roomDrag); }, 400) };
});
roomRoot.addEventListener("pointermove", e => {
  if (!roomDrag) return;
  if (!roomDrag.on) { if (Math.hypot(e.clientX - roomDrag.x0, e.clientY - roomDrag.y0) > 8) { clearTimeout(roomDrag.t); roomDrag = null; } return; }
  e.preventDefault();
  // velocità del dito (px/ms), un po' smussata: la usa swayStart per far dondolare vaso e foglie
  const d0 = roomDrag, tn = performance.now();
  if (d0.lt) { const dt = Math.max(8, tn - d0.lt); d0.vx = d0.vx * .5 + (e.clientX - d0.lx) / dt * .5; d0.vy = d0.vy * .5 + (e.clientY - d0.ly) / dt * .5; }
  d0.lx = e.clientX; d0.ly = e.clientY; d0.lt = tn;
  const r = roomDrag.room.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * ROOM_W, y = (e.clientY - r.top) / r.height * ROOMS[roomArea].h + 20;
  roomDrag.el.style.left = pct(x, ROOM_W); roomDrag.el.style.top = pct(y, ROOMS[roomArea].h);
  // il posto più vicino al punto d'appoggio del vaso, se abbastanza vicino
  let best = null, bd = 60;
  const dg = S.garden[roomDrag.i];
  ROOMS[roomArea].spots.forEach((sp, k) => { if (!roomDrag.room.querySelector(`.rspot[data-spot="${k}"]`)?.classList.contains("ok")) return;
    let d = Math.hypot(sp.x - x, (sp.y - y) * 1.2); if (sp.hang) d = Math.min(d, Math.hypot(sp.x - x, sp.hang - 8 - (y - 20)));
    if (d < bd) { bd = d; best = k; } });
  if (best !== roomDrag.target && best !== null) navigator.vibrate?.(8);   // entri in un posto: un piccolo tic
  roomDrag.target = best;
  roomDrag.room.querySelectorAll(".rspot, .rghost").forEach(s => s.classList.toggle("over", +s.dataset.spot === best));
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
  // appoggiato: il vaso si assesta (un piccolo schiacciamento) e le foglie oscillano un'ultima volta
  document.querySelector(`#room .rpot[data-rp="${d.i}"]`)?.classList.add("settle");
};

/* Il vaso in mano non è un adesivo: dondola per inerzia e le foglie lo seguono in ritardo.
   Due molle smorzate: una fa ruotare il vaso (il punto fisso è dove lo tieni), l'altra, più morbida, piega le foglie
   dalla parte opposta al movimento (skewX dalla terra in su, come fa il vento) e le allunga o schiaccia un filo in verticale. */
function swayStart(d){
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const leaves = d.el.querySelector(".leaves");
  // le piante assetate o fradice hanno già le foglie piegate dal CSS: partiamo da lì e ci aggiungiamo il movimento
  const base = leaves ? getComputedStyle(leaves).transform : "none";
  if (leaves) { leaves.style.transformBox = "view-box"; leaves.style.transformOrigin = "60px 82px"; }
  Object.assign(d, { vx: 0, vy: 0, a: 0, va: 0, s: 0, vs: 0 });
  const lim = (v, m) => Math.max(-m, Math.min(m, v));
  let last = performance.now();
  const step = t => {
    if (roomDrag !== d) return;
    const k = Math.min(32, t - last) / 16.7; last = t;
    if (t - (d.lt || 0) > 60) { d.vx *= Math.pow(.8, k); d.vy *= Math.pow(.8, k); }   // dito fermo: la spinta si spegne
    d.va += ((lim(-d.vx * 14, 16) - d.a) * .12 - d.va * .16) * k; d.a += d.va * k;
    d.vs += ((lim(d.vx * 24, 24) - d.s) * .07 - d.vs * .11) * k; d.s += d.vs * k;
    d.el.style.transform = `translate(-50%,-96.2%) rotate(${d.a.toFixed(2)}deg)`;
    if (leaves) leaves.style.transform = `${base === "none" ? "" : base + " "}skewX(${d.s.toFixed(2)}deg) scaleY(${(1 + lim(d.vy * .05, .06)).toFixed(3)})`;
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
roomRoot.addEventListener("pointerup", roomDrop);
roomRoot.addEventListener("pointercancel", roomDrop);
roomRoot.addEventListener("contextmenu", e => { if (e.target.closest(".rpot")) e.preventDefault(); });
