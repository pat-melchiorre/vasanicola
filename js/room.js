/* ===================== SERRA "STANZA" (prova) =====================
   Una scena frontale e piatta per ogni zona (casa, balcone) con dei posti fissi
   (davanzale, mensole, pavimento, ringhiera). I vasi stanno sui posti; tenendo premuto
   un vaso lo sollevi e lo trascini su un altro posto (se è occupato, i due si scambiano).
   Toccando un vaso si apre la sua scheda dal basso, con le stesse azioni della serra a elenco.
   Tutto è dietro all'interruttore Stanza/Elenco: la serra a elenco resta intatta.
   Coordinate: ogni scena è un riquadro 360x480; un posto è {x: centro, y: piano d'appoggio, w: larghezza del vaso}. */

const ROOM_W = 360;   // ogni scena ha la sua altezza (h): casa 540 (2:3), balcone 554 (il disegno di Recraft è un filo più alto)
const ROOMS = {
  casa: {
    h: 540,
    floor: ["#EEB06A", "#E4A15D"],   // colore del pavimento e delle righe tra le assi
    // hang: altezza del fondo del gancio; x sta sul centro del ricciolo, da cui scende il cordino del vaso appeso.
    // on: il pezzo d'arredo su cui sta il posto (quando ci saranno le varianti, ogni variante potrà spostare i suoi posti).
    // Gli indici non cambiano mai: i salvataggi ricordano il numero del posto, quindi un posto si sposta ma non si toglie.
    spots: [
      { x:58,  y:134, w:73, hang:50, on:"ganci" }, { x:166, y:157, w:73, hang:51, on:"ganci" },   // appesi: il secondo ha il filo più lungo; larghi 73 perché il vaso appeso è piccolo nel suo riquadro
      { x:316, y:132, w:50, on:"mensole" },                              // mensola alta, a destra
      { x:38,  y:245, w:62, on:"finestra" }, { x:104, y:245, w:62, on:"finestra" },   // davanzale
      { x:246, y:132, w:50, on:"mensole" },                              // mensola alta, a sinistra
      { x:170, y:245, w:62, on:"finestra" },                             // davanzale, terzo posto
      { x:246, y:198, w:50, on:"mensole" }, { x:316, y:198, w:50, on:"mensole" },   // mensola bassa
      { x:181, y:316, w:64, on:"sgabello" },                             // sgabello
      { x:85,  y:462, w:96, on:"tappeto" }, { x:275, y:462, w:96, on:"tappeto" },   // sul tappeto, simmetriche rispetto al suo centro
      { x:48, y:404, w:62, on:"pavimento" }, { x:314, y:404, w:62, on:"pavimento" }   // per terra, ai lati dello sgabello
    ],
    // in che ordine proporre i posti per piantare (prima i più belli)
    order: [3, 9, 10, 5, 1, 4, 11, 12, 13, 6, 0, 7, 2, 8],
    // La stanza è fatta a pezzi separati, disegnati uno sopra l'altro in quest'ordine. Ogni pezzo ha le sue varianti:
    // oggi c'è solo "standard", in futuro il negozio potrà aggiungerne altre (S.decor.casa.finestra = "tonda", ecc.).
    // Ricalcata da un'illustrazione con strumenti/stanza.py, che scrive questi pezzi: ognuno è già spostato perché il suo
    // piano cada sotto i posti. "base" è muro, trave, battiscopa e pavimento, lunghi molto oltre il disegno (vedi wide).
    scale: .10115,
    wide: true,        // muro e pavimento continuano ai lati: la stanza riempie anche gli schermi larghi
    wall: "#F7DAAC",   // il muro sopra il disegno
    rugShade: "#8E3F37",   // l'ombra dei vasi sul tappeto
    wbox: { x0: 257, x1: 1849, y0: 838, h: 1550 },   // il cielo visto dalla finestra
    layers: ["base", "finestra", "mensole", "ganci", "sgabello", "tappeto"],
    parts: {
      base: { standard: `<path fill="#F7DAAC" d="M-9000-10628h21559v14340h-21559z"/><path fill="#CA7E45" d="M-9000 0h21559v205h-21559z"/><path fill="#B4703E" d="M-9000 205h21559v75h-21559z"/><path fill="#E2A161" d="M-9000 3712h21559v31h-21559z"/><path fill="#D99253" d="M-9000 3743h21559v125h-21559z"/><path fill="#EEB06A" d="M-9000 3868h21559v16784h-21559z"/><path fill="#E4A15D" d="M-9000 3990h21559v19h-21559z"/><path fill="#E4A15D" d="M-9000 4150h21559v20h-21559z"/><path fill="#E4A15D" d="M-9000 4324h21559v22h-21559z"/><path fill="#E4A15D" d="M-9000 4514h21559v24h-21559z"/><path fill="#E4A15D" d="M-9000 4721h21559v26h-21559z"/><path fill="#E4A15D" d="M-9000 4947h21559v28h-21559z"/><path fill="#E4A15D" d="M-9000 5193h21559v30h-21559z"/><path fill="#E4A15D" d="M-9000 5461h21559v32h-21559z"/><path fill="#E4A15D" d="M-9000 5753h21559v35h-21559z"/><path fill="#E4A15D" d="M-9000 6072h21559v38h-21559z"/><path fill="#E4A15D" d="M-9000 6419h21559v41h-21559z"/><path fill="#E4A15D" d="M-9000 6797h21559v45h-21559z"/><path fill="#E4A15D" d="M-9000 7210h21559v48h-21559z"/><path fill="#E4A15D" d="M-9000 7660h21559v52h-21559z"/><path fill="#E4A15D" d="M-9000 8150h21559v57h-21559z"/><path fill="#E4A15D" d="M-9000 8684h21559v62h-21559z"/><path fill="#E4A15D" d="M-9000 9266h21559v67h-21559z"/><path fill="#E4A15D" d="M-9000 9901h21559v73h-21559z"/><path fill="#E4A15D" d="M-9000 10593h21559v79h-21559z"/><path fill="#E4A15D" d="M-9000 11347h21559v86h-21559z"/><path fill="#E4A15D" d="M-9000 12169h21559v94h-21559z"/><path fill="#E4A15D" d="M-9000 13065h21559v102h-21559z"/><path fill="#E4A15D" d="M-9000 14042h21559v110h-21559z"/><path fill="#E4A15D" d="M-9000 15106h21559v121h-21559z"/><path fill="#E4A15D" d="M-9000 16267h21559v131h-21559z"/><path fill="#E4A15D" d="M-9000 17532h21559v142h-21559z"/><g class="rsun" opacity="%SUN%"><path fill="#FEEAB4" d="M2158 693c-3-10-2-11 8-10c145 23 352 155 395 303c4 14 7 30 11 44c1 10 0 11-10 11c-148-19-290-134-366-259c-18-29-27-57-38-89z"/><path fill="#FEEAB4" d="M2107 1574c-2-10-1-11 9-10c52 13 93 29 111 84c2 11 1 12-10 14c-59 2-93-34-110-88z"/><path fill="#FEEAB4" d="M2001 1776c52 20 247 92 219 165c-44 118-186-27-204-96c-6-22-10-47-15-69z"/><path fill="#FEEAB4" d="M2083 2346c-1-10 0-11 10-9c143 45 247 132 329 259c24 37 40 81 55 122c2 10 1 11-9 10c-161-28-331-165-372-321c-6-21-9-41-13-61z"/><path fill="#FEEAB4" d="M1433 2956c-81-15-153-36-218-91c-191-164 47-143 140-46c48 50 54 76 78 137z"/><path fill="#FEEAB4" d="M364 3463c-14-5-29-9-44-13c-113-31-180-113-268-176c-67-49-104-29-115-129c-22-200 63-87 145-29c123 86 221 210 282 347z"/><path fill="#FEEAB4" d="M2396 3206c-2-10-1-11 9-10c89 23 105 32 171 93c63 58 98 104 131 182c2 10 1 11-9 11c-55-7-77-16-124-47c-99-66-136-117-178-229z"/><path fill="#FED281" d="M682 3917c-70 34-106 28-180 21c-146-13-262-74-31-72c103 0 119 11 211 51z"/><path fill="#FED281" d="M-76 3955c0-3 36-30 41-32c53-20 366 34 296 70c-30 16-272 13-299-2c-5-2-39-32-38-36z"/><path fill="#FED281" d="M530 3988c1-1 32-10 34-10c63-19 431-7 464 51c33 57-406 10-454-12c-4-2-44-26-44-29z"/><path fill="#FED281" d="M718 4150c-15 14-30 31-45 45c-134 126-445 66-613 64c-45 0-84 0-117-34c-21-20-38-49-31-78c27-123 234-57 316-40c101 20 221 3 315 22c21 5 39 13 61 15c37 5 76 4 114 6z"/></g>` },
      finestra: { standard: `<clipPath id="rwinclip"><path d="M257 838H1849V2388H257z"/></clipPath><g clip-path="url(#rwinclip)"><path class="rsky" fill="%SKY%" d="M257 838h1592v1550h-1592z"/><g class="rnight" opacity="%NIGHT%" fill="#F6EED6"><circle class="rstar tw" cx="700" cy="1150" r="12"/><circle class="rstar tw" cx="905" cy="1010" r="9"/><circle class="rstar" cx="640" cy="930" r="9"/><circle class="rstar" cx="870" cy="1330" r="11"/><circle class="rstar" cx="960" cy="1480" r="9"/><circle class="rstar" cx="1130" cy="1340" r="10"/><circle class="rstar tw" cx="1240" cy="1440" r="9"/><circle class="rstar" cx="1380" cy="1500" r="12"/><circle class="rstar tw" cx="1560" cy="1510" r="9"/><circle class="rstar" cx="1700" cy="1420" r="10"/><circle class="rstar" cx="1150" cy="1700" r="11"/><circle class="rstar tw" cx="1420" cy="1660" r="9"/><circle cx="430" cy="1030" r="95"/><circle class="rsky" cx="470" cy="1000" r="80" fill="%SKY%"/></g><g class="rsun" opacity="%SUN%"><path fill="#F6EDA8" opacity="0.35" d="M712 1046c0 161-130 292-291 292c-162 0-292-131-292-292c0-161 130-292 292-292c161 0 291 131 291 292z"/><path fill="#F6EDA8" opacity="0.75" d="M664 1046c0 134-109 243-243 243c-135 0-244-109-244-243c0-134 109-243 244-243c134 0 243 109 243 243z"/><path fill="#FFF1AA" d="M556 1043c0 78-64 142-142 142c-79 0-143-64-143-142c0-79 64-143 143-143c78 0 142 64 142 143z"/></g>%CLOUDS%<path class="rtree" data-c="#C4D37D" fill="%TREE#C4D37D%" d="M851 777c-12 2-13 3-22 11c-12 17-24 33-37 49c-36 41-45 60 4 97c-11 2-27 4-36 8c-60 29-57 153 46 121c49-22 71-22 90-78c11-33 44-188 9-207c-10-5-43-1-54-1z"/><path class="rtree" data-c="#A1C18F" fill="%TREE#A1C18F%" d="M925 782c-12 2-14 3-20 14c-8 19-15 41-25 59c-27 48-39 21-40 89c-48 25-83 47-45 102c-4 22-11 28 11 40c31 17 71 0 100-15c-6 64-7 146 87 114c69-24 89 54 158 5c24-16 40-44 57-67c11 37 18 62 61 74c64 17 93-33 126-73c103-21 117-12 130-128c20-173 81-249-155-246c-149 2-297 26-445 32z"/><path class="rtree" data-c="#BCCE7E" fill="%TREE#BCCE7E%" d="M1473 783c-11 3-13 4-18 14c-20 57-29 86-35 147c-38 10-92 22-95 70c-4 65 70 37 107 32c54 39 38 38-16 63c-10 7-12 9-17 19c-11 37-9 59 30 75c12 1 15 1 26-3c39-19 80-40 120-54c116-39 175-48 192-184c32-264-113-199-294-179z"/><path class="rtree" data-c="#9DBC85" fill="%TREE#9DBC85%" d="M1525 1166c-40 16-76 33-118 41c-167 33-137 221-11 170c15-6 32-16 47-24c-11 56-5 111 68 108c77-3 103-56 105-123c42 36 66 31 107-3c5 10 9 21 14 31c-10 6-23 13-31 21c-53 50 2 176 93 99c16 16 67 52 91 47c59-11 133-335 36-383c-71-34-312 11-401 16z"/><path class="rtree" data-c="#B9CC7C" fill="%TREE#B9CC7C%" d="M1367 1217c-37 24-72 48-76 96c-3 42 17 58 54 73c10-3 10-5 6-14c-50-80 31-54 11-112c-9-26-8-18 5-43z"/><path class="rtree" data-c="#92B58A" fill="%TREE#92B58A%" d="M1701 783c-12 3-13 4-19 14c-21 47-32 68-34 121c-28-11-41-21-72-8c-32 15-49 45-26 74c-47 9-106 20-123 72c-8 23-4 26 10 42c9 5 16 8 26 10c13 3 25 5 38 8c-22 31-34 43-17 83c27 65 86 62 139 38c-9 110 120 102 132 14c79 49 157 17 187-71c25-75 69-360-7-407c-46-28-179 3-234 10z"/><path class="rtree" data-c="#B5CA78" fill="%TREE#B5CA78%" d="M1575 1119c-11-5-11-6-12-18c5-77 60-86 126-89c12 1 12 1 15 12c2 66-68 114-129 95z"/><path class="rtree" data-c="#C0D492" fill="%TREE#C0D492%" d="M487 1666c2-13 3-14 13-21c123-76 155-90 293-20c100 50 135 85 74 189c61-2 98 13 103 80c70-10 80-43 153-18c10-34 10-45 45-62c54-27 118-10 150 41c22 35 17 50 13 87c51-9 67-1 95 42c63 87 93 103 121 216c48 200-4 245-195 285c-182 39-401 46-583 25c-326-38-371-137-332-446c16-130 42-268 50-398z"/><path class="rtree" data-c="#CBD67C" fill="%TREE#CBD67C%" d="M523 1546c48-70 69-135 156-159c12-3 14-3 26 0c76 23 97 99 35 153c65 84 23 106-48 155c-30 20-64 37-96 53c-11 5-13 5-25 1c-35-13-53-16-58-59c-4-43 7-99 10-144z"/><path class="rtree" data-c="#AFC97D" fill="%TREE#AFC97D%" d="M209 1180c2-12 3-13 13-17c76-21 145-59 211 12c40 45 33 71 28 127c12 9 24 18 36 26c176-121 254 91 146 115c-25 6-45 15-67 24c11 47 26 92 26 141c1 85 27 62-23 144c56-21 117-35 148 32c26 58-18 81-60 99c62 48 61 63 13 122c34 13 48 16 70 45c47 59 120 289 75 355c-32 47-151 68-203 75c-113 16-323 20-410-62c-89-83-83-294-77-407c14-278 65-553 74-831z"/><path class="rtree" data-c="#BFD07E" fill="%TREE#BFD07E%" d="M209 1180c2-12 3-13 14-18c75-19 142-57 208 11c40 43 36 69 30 124c-2 11-3 11-14 11c-15-2-31-4-45-8c-55-15-42-53-114-32c-109 33-94 13-79-88z"/><path class="rtree" data-c="#CBD67C" fill="%TREE#CBD67C%" d="M424 1349c-11-5-11-6-10-17c33-34 47-37 78-2c7 9 8 11 10 23c-32 6-47 4-78-4z"/><path class="rtree" data-c="#A4C486" fill="%TREE#A4C486%" d="M210 1522c2-12 3-13 13-21c58-41 79-57 145-22c17-44 41-70 95-61c52 8 59 34 74 79c49 6 59 5 87 50c54 86 60 97-48 111c-89 12-204 14-293 1c-108-17-90-46-73-137z"/><path class="rtree" data-c="#CFD87A" fill="%TREE#CFD87A%" d="M694 2010c-10-6-10-7-6-17c27-45 65-121 130-84c42 23 41 61 92 91c102 60 167 111 172 235c3 102-68 107-152 107c-206-2-152-109-164-257c-21-51-19-55-72-75z"/><path class="rtree" data-c="#9FC083" fill="%TREE#9FC083%" d="M1425 2068c-6-39 8-136 43-162c32-23 52-18 87-12c-12-32-25-52-1-85c26-34 63-30 100-20c7-94 68-116 147-70c112-44 133 74 148 156c19 98 78 381-16 447c-69 49-223 45-303 33c-222-32-164-117-205-287z"/><path class="rtree" data-c="#CFD87A" fill="%TREE#CFD87A%" d="M1180 2311c-10-2-11-3-6-12c65-87 59-94 167-108c4-59 5-111 67-138c72-31 99-14 159 27c8-3 17-6 25-9c10-78 32-97 111-78c45-82 98-41 173-27c85 16 95 67 105 146c33 255-112 254-315 241c-163-11-324-36-486-42z"/><path class="rtree" data-c="#97B578" fill="%TREE#97B578%" d="M638 2191c1-12 2-14 9-24c7-8 14-16 21-24c1-70 20-91 89-92c4-10 9-24 15-32c53-72 202 8 117 111c23 32 42 50 53 90c40 147-29 158-158 157c-193-1-155-40-146-186z"/><path class="rtree" data-c="#8AAA73" fill="%TREE#8AAA73%" d="M210 2051c3-12 3-13 14-19c38-18 43-24 88-20c-5-42-8-70 32-97c43-30 70-13 111 4c61-13 118-16 140 57c16 52-12 83-39 123c53 9 67 15 88 66c5 14 10 28 15 42c67-21 138-41 175 38c33-19 35-16 51-52c10-30 12-54 47-66c119-40 155 188 128 260c-48 125-524 110-642 95c-255-31-264-87-223-322c6-37 11-72 15-109z"/><path class="rtree" data-c="#8AAA73" fill="%TREE#8AAA73%" d="M1144 2415c-10-2-11-3-8-13c14-31 28-61 38-93c23-74 89-63 137-19c32-47 30-44 83-59c-7-32-15-50 8-78c47-56 118-38 155 18c28-24 26-26 65-27c-10-30-20-49 3-77c29-35 61-31 98-13c35-76 57-63 121-39c81 29 93 82 111 158c72 298-55 300-311 283c-167-11-333-35-500-41z"/>%WEATHER%</g><path fill="#EFC690" d="M83 2527l1950-59l66 120c2 5 4 12 4 17v40c0 23-19 42-42 42h-1835c-13 0-31-9-39-20z"/><path fill="#DD9C5C" d="M144 702h1799q24 0 24 24v1710h-1847v-1710q0-24 24-24zM280 864v700h724v-700zM1090 864v700h735v-700zM280 1653v709h724v-709zM1091 1653v709h734v-709z"/><path fill="#CF8A4E" d="M236 820h1613l-24 44h-1545z"/><path fill="#CF8A4E" d="M236 820l44 44l-9 1510l-35 48z"/><path fill="#F9C270" d="M1825 864l17 18c2 2 4 7 4 10v672h-21z"/><path fill="#F9C270" d="M1825 1653l17 18c2 2 4 7 4 10v700l-21-19z"/><path fill="#F9C270" d="M1004 864l16 28c1 1 2 4 2 6v671c0 7-4 8-9 4l-9-9z"/><path fill="#FCC46E" d="M280 1564h738v18h-725c-6 0-11-4-11-9z"/><path fill="#FCC46E" d="M1091 1564h755v18h-742c-5 0-10-4-11-9z"/><path fill="#F9C270" d="M1004 1653l16 28c1 1 2 4 2 6v680c0 6-4 8-9 3l-9-8z"/><path fill="#FCC46E" d="M280 2362h738v18h-725c-6 0-11-4-11-9z"/><path fill="#FCC46E" d="M1091 2362h755v18h-742c-5 0-10-4-11-9z"/><path fill="#C27B45" d="M59 2457c0-19 16-35 35-35h1904c20 0 35 16 35 35v61c0 27-22 49-48 49h-1877c-27 0-49-22-49-49z"/><path fill="#D78F51" d="M59 2457c0-19 16-35 35-35h1904c20 0 35 16 35 35v77h-1974z"/><path fill="#EFB36D" d="M70 2433c-2-6 1-11 7-11h1938c6 0 10 5 8 11l-4 10h-1946z"/>` },
      mensole: { standard: `<path fill="#EFC690" d="M2190 1435l1268-63l59 111c2 4 4 11 4 16v77c0 23-19 41-42 41h-1127c-9 0-21-6-27-13z"/><path fill="#BC743E" d="M2146 1383h1312v15c0 9-5 20-12 25l-24 19c-5 3-14 7-21 7h-34c-5 0-11 4-13 9l-41 122c-4 12-18 22-30 22h-22c-17 0-31-14-31-31l-1-115c0-4-3-7-7-7h-834c-4 0-7 3-7 7v118c0 17-14 31-32 31h-16c-12 0-25-9-29-21l-45-126c-2-5-8-9-13-9h-34c-5 0-12-2-15-5l-43-28c-4-3-8-10-8-15z"/><path fill="#DC9454" d="M2146 1344c0-21 17-38 38-38h1236c21 0 38 17 38 38v61h-1312z"/><path fill="#EAA761" d="M2146 1344c0-21 17-38 38-38h1263c6 0 10 5 9 11l-1 11h-1274c-10 0-17 8-17 17v60h-18z"/><path fill="#EFC690" d="M2190 2086l1268-63l59 111c2 4 4 11 4 16v76c0 23-19 42-42 42h-1127c-9 0-21-6-27-13z"/><path fill="#BC743E" d="M2146 2033h1312v16c0 9-5 20-12 25l-24 18c-5 4-14 7-21 7h-34c-5 0-11 5-13 10l-41 122c-4 12-18 21-30 21h-22c-17 0-31-14-31-31l-1-115c0-3-3-7-7-7h-834c-4 0-7 4-7 7v119c0 17-14 31-32 31h-16c-12 0-25-10-29-21l-45-126c-2-5-8-10-13-10h-34c-5 0-12-2-15-4l-43-29c-4-2-8-9-8-14z"/><path fill="#DC9454" d="M2146 1995c0-21 17-38 38-38h1236c21 0 38 17 38 38v61h-1312z"/><path fill="#EAA761" d="M2146 1995c0-21 17-38 38-38h1263c6 0 10 5 9 11l-1 11h-1274c-10 0-17 8-17 17v60h-18z"/>` },
      ganci: { standard: `<path fill="none" stroke="#754C2C" stroke-width="51" stroke-linecap="round" d="M608 200l1 222c0 70-76 70-76 4"/><path fill="none" stroke="#754C2C" stroke-width="51" stroke-linecap="round" d="M1676 210l1 222c0 70-76 70-76 4"/>` },
      sgabello: { standard: `<path fill="#B86428" opacity="0.38" d="M2379 3968c0 45-218 81-487 81c-268 0-486-36-486-81c0-45 218-82 486-82c269 0 487 37 487 82z"/><path fill="#A16335" d="M1590 3198h80l-108 678c-4 23-25 41-48 41h-49z"/><path fill="#A16335" d="M1931 3198h90l90 719h-34c-20 0-38-15-41-34z"/><path fill="#A66535" d="M1527 3643h529l21 94h-563z"/><path fill="#BF773F" d="M1590 3643h407l3 21l-420-4z"/><path fill="#A96A3A" d="M1494 3198h110l-120 788c-3 20-21 36-41 36h-32c-31 0-53-26-48-57z"/><path fill="#D18749" d="M1494 3198h105l-131 783c-4 22-25 41-48 41h-13c-29 0-49-24-44-53z"/><path fill="#BA733C" d="M1494 3198h105l-19 122l-101-32z"/><path fill="#A96A3A" d="M1976 3198h101l136 767c5 31-16 57-48 57h-22c-19 0-38-16-41-35z"/><path fill="#C37940" d="M1990 3198h87l137 776c5 26-13 48-40 48h-13c-20 0-38-16-42-35z"/><path fill="#AF6D3B" d="M1979 3198h98l15 94l-97 41z"/><path fill="#C57C42" d="M1418 3097v73c0 66 158 85 370 85c216 0 372-19 372-85v-73z"/><path fill="#EBAA63" d="M2159 3108c0 30-166 55-371 55c-205 0-371-25-371-55c0-31 166-56 371-56c205 0 371 25 371 56z"/><path fill="#E39F5D" d="M1434 3087c66-63 663-49 721 10c-2 87-655 66-721-10z"/>` },
      tappeto: { standard: `<path fill="#C35D3F" d="M443 4186c14-23 49-42 76-42h2622c31 0 68 22 81 50l312 632c27 55-1 100-62 100h-3373c-70 0-96-48-59-107z"/><path fill="#CD6346" d="M443 4186c14-23 49-42 76-42h2622c31 0 68 23 81 50l303 614c27 55-1 100-62 100h-3354c-69 0-96-48-58-106z"/><path fill="#EFBE91" d="M557 4230c7-12 24-22 38-22h2456c16 0 34 11 41 25l258 525c17 36-1 65-41 65h-3034c-44 0-61-31-38-68z"/><path fill="#CD6346" d="M608 4254c6-10 20-18 32-18h2370c13 0 29 10 35 22l221 471c14 30-2 54-35 54h-2875c-37 0-52-26-33-58z"/>` }
    }
  },
  balcone: {
    h: 554,
    floor: ["#EEB06A", "#E4A15D"],
    // Stesse coordinate della casa (larghezza 3559), così cielo e meteo funzionano allo stesso modo.
    // Sfondo, muretto, pavimento, tappeto, tettoia, mobili e ganci li scrive strumenti/balcone.py; lucine e lanterna vengono da Recraft.
    // Gli indici dei posti restano quelli del vecchio balcone (i salvataggi ricordano il numero): 0-2 ganci, 3-5 muretto,
    // 6-9 panchetta (alto, alto, basso, basso), 10 tavolino, 11-12 a terra, 13 muretto (aggiunto dopo).
    spots: [
      { x:75.0, y:152, w:80, hang:57.8, on:"ganci" }, { x:178.5, y:180, w:80, hang:57.7, on:"ganci" }, { x:282.6, y:163, w:80, hang:57.9, on:"ganci" },   // appesi alla pergola
      { x:48, y:278, w:62, on:"muretto" }, { x:136, y:278, w:62, on:"muretto" }, { x:312, y:278, w:62, on:"muretto" },   // sul bordo del muretto (il quarto è il 13)
      { x:52, y:336, w:46, on:"panchetta" }, { x:100, y:336, w:46, on:"panchetta" },   // panchetta, gradino alto
      { x:52, y:388, w:46, on:"panchetta" }, { x:100, y:388, w:46, on:"panchetta" },   // panchetta, gradino basso
      { x:260, y:328, w:56, on:"tavolino" },                                            // tavolino
      { x:108, y:496, w:96, on:"tappeto" }, { x:252, y:496, w:96, on:"tappeto" },
      { x:224, y:278, w:62, on:"muretto" },  // 11-12 sul tappeto; 13 è il quarto posto sul muretto, messo in fondo così gli altri numeri non cambiano
      // 14-21: le due metà della balconiera appesa a ciascun posto del muretto (box = il posto del muretto).
      // Le usano solo le piante in balconiera; se una metà è occupata, sul posto del muretto non ci va un vaso normale.
      // y: la terra della pianta (86 nel suo disegno) cade sulla terra della balconiera appoggiata sul muretto (260)
      ...[3, 4, 5, 13].flatMap(k => [-20, 20].map(dx => ({ x: [48, 136, 312, 224][[3, 4, 5, 13].indexOf(k)] + dx, y: 280, w: 58, on: "balconiera", box: k })))
    ],
    order: [4, 10, 11, 13, 3, 6, 5, 12, 7, 8, 9, 1, 0, 2],
    // Pezzi separati, disegnati in quest'ordine. "cielo" (colore che segue l'ora, luna, stelle, nuvole) e "meteo"
    // (pioggia, neve, nebbia, lampi, tetti che si scuriscono la sera) non sono arredo: non avranno varianti.
    // Lucine e lanterna si accendono la sera (%LAMP%). L'ombra della panchetta sul muro sta nel pavimento (era un pezzo unico).
    scale: .10115,
    wide: true,        // tettoia, muretto e pavimento continuano ai lati e in alto: riempiono gli schermi larghi o alti
    wall: "#CA7E45",   // sopra il disegno continua il colore della trave
    rugShade: "#3F6480",
    wbox: { x0: -1800, x1: 5359, y0: 0, h: 2768 },
    cband: [700, 1800], cscale: 1.6,   // dove possono stare le nuvole (sopra c'è la pergola, sotto i tetti)
    layers: ["cielo", "tetti", "meteo", "muretto", "pavimento", "tappeto", "pergola", "panchetta", "sedia", "tavolino", "lucine", "ganci", "lanterna"],
    parts: {
      cielo: { standard: `<clipPath id="rbalclip"><rect x="-9000" y="0" width="21559" height="2768"/></clipPath><path class="rsky" fill="%SKY%" d="M-9000-6951h21559v10079h-21559z"/><g clip-path="url(#rbalclip)"><g class="rnight" opacity="%NIGHT%" fill="#F6EED6"><circle class="rstar tw" cx="260" cy="520" r="9"/><circle class="rstar" cx="520" cy="380" r="11"/><circle class="rstar" cx="830" cy="610" r="9"/><circle class="rstar tw" cx="1120" cy="430" r="11"/><circle class="rstar" cx="1460" cy="560" r="9"/><circle class="rstar" cx="1790" cy="360" r="11"/><circle class="rstar tw" cx="2080" cy="520" r="9"/><circle class="rstar" cx="2430" cy="420" r="11"/><circle class="rstar" cx="2790" cy="600" r="9"/><circle class="rstar tw" cx="3120" cy="450" r="11"/><circle class="rstar" cx="3380" cy="700" r="9"/><circle class="rstar" cx="380" cy="980" r="11"/><circle class="rstar tw" cx="980" cy="1080" r="9"/><circle class="rstar" cx="1650" cy="1000" r="11"/><circle class="rstar" cx="2250" cy="950" r="9"/><circle class="rstar tw" cx="2950" cy="1060" r="11"/><circle class="rstar" cx="600" cy="1500" r="9"/><circle class="rstar" cx="1300" cy="1600" r="11"/><circle class="rstar tw" cx="2000" cy="1450" r="9"/><circle class="rstar" cx="2700" cy="1560" r="11"/><circle class="rstar" cx="3300" cy="1350" r="9"/><circle class="rstar tw" cx="-3440" cy="520" r="9"/><circle class="rstar" cx="-3180" cy="380" r="11"/><circle class="rstar" cx="-2870" cy="610" r="9"/><circle class="rstar tw" cx="-2580" cy="430" r="11"/><circle class="rstar" cx="-2240" cy="560" r="9"/><circle class="rstar" cx="-1910" cy="360" r="11"/><circle class="rstar tw" cx="-1620" cy="520" r="9"/><circle class="rstar" cx="-1270" cy="420" r="11"/><circle class="rstar" cx="-910" cy="600" r="9"/><circle class="rstar tw" cx="-580" cy="450" r="11"/><circle class="rstar" cx="-320" cy="700" r="9"/><circle class="rstar" cx="-3320" cy="980" r="11"/><circle class="rstar tw" cx="-2720" cy="1080" r="9"/><circle class="rstar" cx="-2050" cy="1000" r="11"/><circle class="rstar" cx="-1450" cy="950" r="9"/><circle class="rstar tw" cx="-750" cy="1060" r="11"/><circle class="rstar" cx="-3100" cy="1500" r="9"/><circle class="rstar" cx="-2400" cy="1600" r="11"/><circle class="rstar tw" cx="-1700" cy="1450" r="9"/><circle class="rstar" cx="-1000" cy="1560" r="11"/><circle class="rstar" cx="-400" cy="1350" r="9"/><circle class="rstar tw" cx="3960" cy="520" r="9"/><circle class="rstar" cx="4220" cy="380" r="11"/><circle class="rstar" cx="4530" cy="610" r="9"/><circle class="rstar tw" cx="4820" cy="430" r="11"/><circle class="rstar" cx="5160" cy="560" r="9"/><circle class="rstar" cx="5490" cy="360" r="11"/><circle class="rstar tw" cx="5780" cy="520" r="9"/><circle class="rstar" cx="6130" cy="420" r="11"/><circle class="rstar" cx="6490" cy="600" r="9"/><circle class="rstar tw" cx="6820" cy="450" r="11"/><circle class="rstar" cx="7080" cy="700" r="9"/><circle class="rstar" cx="4080" cy="980" r="11"/><circle class="rstar tw" cx="4680" cy="1080" r="9"/><circle class="rstar" cx="5350" cy="1000" r="11"/><circle class="rstar" cx="5950" cy="950" r="9"/><circle class="rstar tw" cx="6650" cy="1060" r="11"/><circle class="rstar" cx="4300" cy="1500" r="9"/><circle class="rstar" cx="5000" cy="1600" r="11"/><circle class="rstar tw" cx="5700" cy="1450" r="9"/><circle class="rstar" cx="6400" cy="1560" r="11"/><circle class="rstar" cx="7000" cy="1350" r="9"/><circle cx="2560" cy="820" r="100"/><circle class="rsky" cx="2602" cy="788" r="84" fill="%SKY%"/></g>%CLOUDS%</g>` },
      tetti: { standard: `<path class="rtree" data-c="#C0D492" fill="%TREE#C0D492%" d="M1769 2339c0 65-53 118-118 118c-65 0-118-53-118-118c0-65 53-118 118-118c65 0 118 53 118 118z"/><path class="rtree" data-c="#C0D492" fill="%TREE#C0D492%" d="M1710 2422c0 77-62 139-139 139c-77 0-139-62-139-139c0-76 62-139 139-139c77 0 139 63 139 139z"/><path fill="#FCE8C3" d="M3354 1884h104v139h-104z"/><path fill="#D98F57" d="M3347 1884c0-10 8-18 17-18h84c9 0 17 8 17 18v24h-118z"/><path fill="#FCE8C3" d="M2913 2047h79v132h-79z"/><path fill="#D98F57" d="M2906 2033h93v31h-93z"/><path fill="#FCE8C3" d="M-21 2137h709v668h-709z"/><path fill="#F1D29C" d="M633 2137h55v668h-55z"/><path fill="#D98F57" d="M-70 2137l415-107c1 0 4 0 5 0h226c4 0 11 2 15 4l152 95c4 3 6 9 4 14l-3 8h-814z"/><path fill="#9FC083" d="M483 2259c0-8 6-14 14-14h76c8 0 14 6 14 14v139c0 8-6 14-14 14h-76c-8 0-14-6-14-14z"/><path fill="#8AAA73" d="M532 2256h7v146h-7z"/><path fill="#FCE8C3" d="M1773 2117h590v688h-590z"/><path fill="#F1D29C" d="M2308 2117h55v688h-55z"/><path fill="#D98F57" d="M1745 2130c-2-3 0-8 4-9l309-119c6-2 14-2 20 0l303 111c6 2 9 8 7 14l-4 10h-636z"/><path fill="#9FC083" d="M1877 2203c0-7 6-13 14-13h55c8 0 14 6 14 13v108c0 8-6 14-14 14h-55c-8 0-14-6-14-14z"/><path fill="#8AAA73" d="M1915 2200h7v115h-7z"/><path fill="#9FC083" d="M2200 2203c0-7 6-13 14-13h56c7 0 13 6 13 13v108c0 8-6 14-13 14h-56c-8 0-14-6-14-14z"/><path fill="#8AAA73" d="M2238 2200h7v115h-7z"/><path fill="#FCE8C3" d="M2363 2450h640v355h-640z"/><path fill="#F1D29C" d="M2947 2450h56v355h-56z"/><path fill="#D98F57" d="M2349 2339h481c3 0 8 1 11 3l171 107c5 2 7 9 5 13l-4 9h-664z"/><path fill="#9FC083" d="M2732 2575c0-7 6-14 14-14h73c7 0 14 7 14 14v122c0 8-7 14-14 14h-73c-8 0-14-6-14-14z"/><path fill="#8AAA73" d="M2779 2572h7v128h-7z"/><path fill="#FCE8C3" d="M1314 2457h723v348h-723z"/><path fill="#F1D29C" d="M1981 2457h56v348h-56z"/><path fill="#D98F57" d="M1293 2466c-2-5 0-11 5-13l226-108c3-1 8-3 12-3h268c4 0 9 2 13 3l213 104c6 3 9 9 7 15l-4 11h-737z"/><path fill="#9FC083" d="M1488 2579c0-8 6-14 13-14h70c8 0 14 6 14 14v125c0 8-6 14-14 14h-70c-7 0-13-6-13-14z"/><path fill="#8AAA73" d="M1533 2575h7v132h-7z"/><path fill="#9FC083" d="M1720 2579c0-8 7-14 14-14h70c7 0 14 6 14 14v125c0 8-7 14-14 14h-70c-7 0-14-6-14-14z"/><path fill="#8AAA73" d="M1766 2575h7v132h-7z"/><path fill="#FCE8C3" d="M2853 2179h727v626h-727z"/><path fill="#F1D29C" d="M3524 2179h56v626h-56z"/><path fill="#D98F57" d="M2815 2200c-2-6 1-13 7-15l363-187c3-2 9-3 12-3h383v215h-751c-6 0-12-4-13-9z"/><path fill="#9FC083" d="M3135 2280c0-8 6-14 14-14h87c7 0 14 6 14 14v153c0 7-7 14-14 14h-87c-8 0-14-7-14-14z"/><path fill="#8AAA73" d="M3189 2276h7v160h-7z"/><path fill="#9FC083" d="M3399 2280c0-8 6-14 14-14h83c8 0 14 6 14 14v153c0 7-6 14-14 14h-83c-8 0-14-7-14-14z"/><path fill="#8AAA73" d="M3451 2276h7v160h-7z"/><path class="rtree" data-c="#C0D492" fill="%TREE#C0D492%" d="M1050 2405c0 90-74 163-164 163c-90 0-163-73-163-163c0-90 73-163 163-163c90 0 164 73 164 163z"/><path class="rtree" data-c="#C0D492" fill="%TREE#C0D492%" d="M1258 2527c0 84-68 153-153 153c-84 0-153-69-153-153c0-85 69-153 153-153c85 0 153 68 153 153z"/><path class="rtree" data-c="#C0D492" fill="%TREE#C0D492%" d="M2475 2572c0 84-69 153-153 153c-85 0-153-69-153-153c0-85 68-153 153-153c84 0 153 68 153 153z"/><path class="rtree" data-c="#C0D492" fill="%TREE#C0D492%" d="M3319 2645c0 77-62 139-139 139c-77 0-139-62-139-139c0-77 62-139 139-139c77 0 139 62 139 139z"/><path class="rtree" data-c="#A4C486" fill="%TREE#A4C486%" d="M911 2614c0 105-86 191-192 191c-105 0-191-86-191-191c0-106 86-192 191-192c106 0 192 86 192 192z"/><path class="rtree" data-c="#A4C486" fill="%TREE#A4C486%" d="M1210 2624c0 127-103 229-230 229c-127 0-229-102-229-229c0-127 102-229 229-229c127 0 230 102 230 229z"/><path class="rtree" data-c="#A4C486" fill="%TREE#A4C486%" d="M1324 2690c0 69-56 125-125 125c-69 0-125-56-125-125c0-69 56-125 125-125c69 0 125 56 125 125z"/><path class="rtree" data-c="#A4C486" fill="%TREE#A4C486%" d="M2318 2631c0 81-65 146-146 146c-80 0-146-65-146-146c0-81 66-146 146-146c81 0 146 65 146 146z"/><path class="rtree" data-c="#A4C486" fill="%TREE#A4C486%" d="M2579 2683c0 81-65 146-146 146c-81 0-146-65-146-146c0-81 65-146 146-146c81 0 146 65 146 146z"/><path class="rtree" data-c="#A4C486" fill="%TREE#A4C486%" d="M3173 2673c0 53-43 97-97 97c-54 0-97-44-97-97c0-54 43-98 97-98c54 0 97 44 97 98z"/><path class="rtree" data-c="#A4C486" fill="%TREE#A4C486%" d="M3448 2687c0 57-47 104-104 104c-58 0-105-47-105-104c0-58 47-105 105-105c57 0 104 47 104 105z"/><path class="rtree" data-c="#8AAA73" fill="%TREE#8AAA73%" d="M646 2714c0 69-56 125-125 125c-69 0-125-56-125-125c0-69 56-125 125-125c69 0 125 56 125 125z"/><path class="rtree" data-c="#8AAA73" fill="%TREE#8AAA73%" d="M997 2742c0 85-68 153-152 153c-85 0-153-68-153-153c0-84 68-153 153-153c84 0 152 69 152 153z"/><path class="rtree" data-c="#8AAA73" fill="%TREE#8AAA73%" d="M1265 2770c0 65-53 118-118 118c-65 0-118-53-118-118c0-65 53-118 118-118c65 0 118 53 118 118z"/><path class="rtree" data-c="#8AAA73" fill="%TREE#8AAA73%" d="M2096 2728c0 54-44 98-98 98c-53 0-97-44-97-98c0-53 44-97 97-97c54 0 98 44 98 97z"/><path class="rtree" data-c="#8AAA73" fill="%TREE#8AAA73%" d="M2443 2756c0 73-59 132-132 132c-73 0-132-59-132-132c0-73 59-132 132-132c73 0 132 59 132 132z"/><path class="rtree" data-c="#8AAA73" fill="%TREE#8AAA73%" d="M3350 2770c0 65-52 118-118 118c-65 0-118-53-118-118c0-65 53-118 118-118c66 0 118 53 118 118z"/><path class="rtree" data-c="#C0D492" fill="%TREE#C0D492%" d="M-1769 2339c0 65 53 118 118 118c65 0 118-53 118-118c0-65-53-118-118-118c-65 0-118 53-118 118z"/><path class="rtree" data-c="#C0D492" fill="%TREE#C0D492%" d="M-1710 2422c0 77 62 139 139 139c77 0 139-62 139-139c0-76-62-139-139-139c-77 0-139 63-139 139z"/><path fill="#FCE8C3" d="M-3354 1884h-104v139h104z"/><path fill="#D98F57" d="M-3347 1884c0-10-8-18-17-18h-84c-9 0-17 8-17 18v24h118z"/><path fill="#FCE8C3" d="M-2913 2047h-79v132h79z"/><path fill="#D98F57" d="M-2906 2033h-93v31h93z"/><path fill="#FCE8C3" d="M21 2137h-709v668h709z"/><path fill="#F1D29C" d="M-633 2137h-55v668h55z"/><path fill="#D98F57" d="M70 2137l-415-107c-1 0-4 0-5 0h-226c-4 0-11 2-15 4l-152 95c-4 3-6 9-4 14l3 8h814z"/><path fill="#9FC083" d="M-483 2259c0-8-6-14-14-14h-76c-8 0-14 6-14 14v139c0 8 6 14 14 14h76c8 0 14-6 14-14z"/><path fill="#8AAA73" d="M-532 2256h-7v146h7z"/><path fill="#FCE8C3" d="M-1773 2117h-590v688h590z"/><path fill="#F1D29C" d="M-2308 2117h-55v688h55z"/><path fill="#D98F57" d="M-1745 2130c2-3 0-8-4-9l-309-119c-6-2-14-2-20 0l-303 111c-6 2-9 8-7 14l4 10h636z"/><path fill="#9FC083" d="M-1877 2203c0-7-6-13-14-13h-55c-8 0-14 6-14 13v108c0 8 6 14 14 14h55c8 0 14-6 14-14z"/><path fill="#8AAA73" d="M-1915 2200h-7v115h7z"/><path fill="#9FC083" d="M-2200 2203c0-7-6-13-14-13h-56c-7 0-13 6-13 13v108c0 8 6 14 13 14h56c8 0 14-6 14-14z"/><path fill="#8AAA73" d="M-2238 2200h-7v115h7z"/><path fill="#FCE8C3" d="M-2363 2450h-640v355h640z"/><path fill="#F1D29C" d="M-2947 2450h-56v355h56z"/><path fill="#D98F57" d="M-2349 2339h-481c-3 0-8 1-11 3l-171 107c-5 2-7 9-5 13l4 9h664z"/><path fill="#9FC083" d="M-2732 2575c0-7-6-14-14-14h-73c-7 0-14 7-14 14v122c0 8 7 14 14 14h73c8 0 14-6 14-14z"/><path fill="#8AAA73" d="M-2779 2572h-7v128h7z"/><path fill="#FCE8C3" d="M-1314 2457h-723v348h723z"/><path fill="#F1D29C" d="M-1981 2457h-56v348h56z"/><path fill="#D98F57" d="M-1293 2466c2-5 0-11-5-13l-226-108c-3-1-8-3-12-3h-268c-4 0-9 2-13 3l-213 104c-6 3-9 9-7 15l4 11h737z"/><path fill="#9FC083" d="M-1488 2579c0-8-6-14-13-14h-70c-8 0-14 6-14 14v125c0 8 6 14 14 14h70c7 0 13-6 13-14z"/><path fill="#8AAA73" d="M-1533 2575h-7v132h7z"/><path fill="#9FC083" d="M-1720 2579c0-8-7-14-14-14h-70c-7 0-14 6-14 14v125c0 8 7 14 14 14h70c7 0 14-6 14-14z"/><path fill="#8AAA73" d="M-1766 2575h-7v132h7z"/><path fill="#FCE8C3" d="M-2853 2179h-727v626h727z"/><path fill="#F1D29C" d="M-3524 2179h-56v626h56z"/><path fill="#D98F57" d="M-2815 2200c2-6-1-13-7-15l-363-187c-3-2-9-3-12-3h-383v215h751c6 0 12-4 13-9z"/><path fill="#9FC083" d="M-3135 2280c0-8-6-14-14-14h-87c-7 0-14 6-14 14v153c0 7 7 14 14 14h87c8 0 14-7 14-14z"/><path fill="#8AAA73" d="M-3189 2276h-7v160h7z"/><path fill="#9FC083" d="M-3399 2280c0-8-6-14-14-14h-83c-8 0-14 6-14 14v153c0 7 6 14 14 14h83c8 0 14-7 14-14z"/><path fill="#8AAA73" d="M-3451 2276h-7v160h7z"/><path class="rtree" data-c="#C0D492" fill="%TREE#C0D492%" d="M-1050 2405c0 90 74 163 164 163c90 0 163-73 163-163c0-90-73-163-163-163c-90 0-164 73-164 163z"/><path class="rtree" data-c="#C0D492" fill="%TREE#C0D492%" d="M-1258 2527c0 84 68 153 153 153c84 0 153-69 153-153c0-85-69-153-153-153c-85 0-153 68-153 153z"/><path class="rtree" data-c="#C0D492" fill="%TREE#C0D492%" d="M-2475 2572c0 84 69 153 153 153c85 0 153-69 153-153c0-85-68-153-153-153c-84 0-153 68-153 153z"/><path class="rtree" data-c="#C0D492" fill="%TREE#C0D492%" d="M-3319 2645c0 77 62 139 139 139c77 0 139-62 139-139c0-77-62-139-139-139c-77 0-139 62-139 139z"/><path class="rtree" data-c="#A4C486" fill="%TREE#A4C486%" d="M-911 2614c0 105 86 191 192 191c105 0 191-86 191-191c0-106-86-192-191-192c-106 0-192 86-192 192z"/><path class="rtree" data-c="#A4C486" fill="%TREE#A4C486%" d="M-1210 2624c0 127 103 229 230 229c127 0 229-102 229-229c0-127-102-229-229-229c-127 0-230 102-230 229z"/><path class="rtree" data-c="#A4C486" fill="%TREE#A4C486%" d="M-1324 2690c0 69 56 125 125 125c69 0 125-56 125-125c0-69-56-125-125-125c-69 0-125 56-125 125z"/><path class="rtree" data-c="#A4C486" fill="%TREE#A4C486%" d="M-2318 2631c0 81 65 146 146 146c80 0 146-65 146-146c0-81-66-146-146-146c-81 0-146 65-146 146z"/><path class="rtree" data-c="#A4C486" fill="%TREE#A4C486%" d="M-2579 2683c0 81 65 146 146 146c81 0 146-65 146-146c0-81-65-146-146-146c-81 0-146 65-146 146z"/><path class="rtree" data-c="#A4C486" fill="%TREE#A4C486%" d="M-3173 2673c0 53 43 97 97 97c54 0 97-44 97-97c0-54-43-98-97-98c-54 0-97 44-97 98z"/><path class="rtree" data-c="#A4C486" fill="%TREE#A4C486%" d="M-3448 2687c0 57 47 104 104 104c58 0 105-47 105-104c0-58-47-105-105-105c-57 0-104 47-104 105z"/><path class="rtree" data-c="#8AAA73" fill="%TREE#8AAA73%" d="M-646 2714c0 69 56 125 125 125c69 0 125-56 125-125c0-69-56-125-125-125c-69 0-125 56-125 125z"/><path class="rtree" data-c="#8AAA73" fill="%TREE#8AAA73%" d="M-997 2742c0 85 68 153 152 153c85 0 153-68 153-153c0-84-68-153-153-153c-84 0-152 69-152 153z"/><path class="rtree" data-c="#8AAA73" fill="%TREE#8AAA73%" d="M-1265 2770c0 65 53 118 118 118c65 0 118-53 118-118c0-65-53-118-118-118c-65 0-118 53-118 118z"/><path class="rtree" data-c="#8AAA73" fill="%TREE#8AAA73%" d="M-2096 2728c0 54 44 98 98 98c53 0 97-44 97-98c0-53-44-97-97-97c-54 0-98 44-98 97z"/><path class="rtree" data-c="#8AAA73" fill="%TREE#8AAA73%" d="M-2443 2756c0 73 59 132 132 132c73 0 132-59 132-132c0-73-59-132-132-132c-73 0-132 59-132 132z"/><path class="rtree" data-c="#8AAA73" fill="%TREE#8AAA73%" d="M-3350 2770c0 65 52 118 118 118c65 0 118-53 118-118c0-65-53-118-118-118c-66 0-118 53-118 118z"/><path class="rtree" data-c="#C0D492" fill="%TREE#C0D492%" d="M5349 2339c0 65 53 118 118 118c65 0 118-53 118-118c0-65-53-118-118-118c-65 0-118 53-118 118z"/><path class="rtree" data-c="#C0D492" fill="%TREE#C0D492%" d="M5408 2422c0 77 62 139 139 139c77 0 139-62 139-139c0-76-62-139-139-139c-77 0-139 63-139 139z"/><path fill="#FCE8C3" d="M3764 1884h-104v139h104z"/><path fill="#D98F57" d="M3771 1884c0-10-8-18-17-18h-84c-9 0-17 8-17 18v24h118z"/><path fill="#FCE8C3" d="M4205 2047h-79v132h79z"/><path fill="#D98F57" d="M4212 2033h-93v31h93z"/><path fill="#FCE8C3" d="M7139 2137h-709v668h709z"/><path fill="#F1D29C" d="M6485 2137h-55v668h55z"/><path fill="#D98F57" d="M7188 2137l-415-107c-1 0-4 0-5 0h-226c-4 0-11 2-15 4l-152 95c-4 3-6 9-4 14l3 8h814z"/><path fill="#9FC083" d="M6635 2259c0-8-6-14-14-14h-76c-8 0-14 6-14 14v139c0 8 6 14 14 14h76c8 0 14-6 14-14z"/><path fill="#8AAA73" d="M6586 2256h-7v146h7z"/><path fill="#FCE8C3" d="M5345 2117h-590v688h590z"/><path fill="#F1D29C" d="M4810 2117h-55v688h55z"/><path fill="#D98F57" d="M5373 2130c2-3 0-8-4-9l-309-119c-6-2-14-2-20 0l-303 111c-6 2-9 8-7 14l4 10h636z"/><path fill="#9FC083" d="M5241 2203c0-7-6-13-14-13h-55c-8 0-14 6-14 13v108c0 8 6 14 14 14h55c8 0 14-6 14-14z"/><path fill="#8AAA73" d="M5203 2200h-7v115h7z"/><path fill="#9FC083" d="M4918 2203c0-7-6-13-14-13h-56c-7 0-13 6-13 13v108c0 8 6 14 13 14h56c8 0 14-6 14-14z"/><path fill="#8AAA73" d="M4880 2200h-7v115h7z"/><path fill="#FCE8C3" d="M4755 2450h-640v355h640z"/><path fill="#F1D29C" d="M4171 2450h-56v355h56z"/><path fill="#D98F57" d="M4769 2339h-481c-3 0-8 1-11 3l-171 107c-5 2-7 9-5 13l4 9h664z"/><path fill="#9FC083" d="M4386 2575c0-7-6-14-14-14h-73c-7 0-14 7-14 14v122c0 8 7 14 14 14h73c8 0 14-6 14-14z"/><path fill="#8AAA73" d="M4339 2572h-7v128h7z"/><path fill="#FCE8C3" d="M5804 2457h-723v348h723z"/><path fill="#F1D29C" d="M5137 2457h-56v348h56z"/><path fill="#D98F57" d="M5825 2466c2-5 0-11-5-13l-226-108c-3-1-8-3-12-3h-268c-4 0-9 2-13 3l-213 104c-6 3-9 9-7 15l4 11h737z"/><path fill="#9FC083" d="M5630 2579c0-8-6-14-13-14h-70c-8 0-14 6-14 14v125c0 8 6 14 14 14h70c7 0 13-6 13-14z"/><path fill="#8AAA73" d="M5585 2575h-7v132h7z"/><path fill="#9FC083" d="M5398 2579c0-8-7-14-14-14h-70c-7 0-14 6-14 14v125c0 8 7 14 14 14h70c7 0 14-6 14-14z"/><path fill="#8AAA73" d="M5352 2575h-7v132h7z"/><path fill="#FCE8C3" d="M4265 2179h-727v626h727z"/><path fill="#F1D29C" d="M3594 2179h-56v626h56z"/><path fill="#D98F57" d="M4303 2200c2-6-1-13-7-15l-363-187c-3-2-9-3-12-3h-383v215h751c6 0 12-4 13-9z"/><path fill="#9FC083" d="M3983 2280c0-8-6-14-14-14h-87c-7 0-14 6-14 14v153c0 7 7 14 14 14h87c8 0 14-7 14-14z"/><path fill="#8AAA73" d="M3929 2276h-7v160h7z"/><path fill="#9FC083" d="M3719 2280c0-8-6-14-14-14h-83c-8 0-14 6-14 14v153c0 7 6 14 14 14h83c8 0 14-7 14-14z"/><path fill="#8AAA73" d="M3667 2276h-7v160h7z"/><path class="rtree" data-c="#C0D492" fill="%TREE#C0D492%" d="M6068 2405c0 90 74 163 164 163c90 0 163-73 163-163c0-90-73-163-163-163c-90 0-164 73-164 163z"/><path class="rtree" data-c="#C0D492" fill="%TREE#C0D492%" d="M5860 2527c0 84 68 153 153 153c84 0 153-69 153-153c0-85-69-153-153-153c-85 0-153 68-153 153z"/><path class="rtree" data-c="#C0D492" fill="%TREE#C0D492%" d="M4643 2572c0 84 69 153 153 153c85 0 153-69 153-153c0-85-68-153-153-153c-84 0-153 68-153 153z"/><path class="rtree" data-c="#C0D492" fill="%TREE#C0D492%" d="M3799 2645c0 77 62 139 139 139c77 0 139-62 139-139c0-77-62-139-139-139c-77 0-139 62-139 139z"/><path class="rtree" data-c="#A4C486" fill="%TREE#A4C486%" d="M6207 2614c0 105 86 191 192 191c105 0 191-86 191-191c0-106-86-192-191-192c-106 0-192 86-192 192z"/><path class="rtree" data-c="#A4C486" fill="%TREE#A4C486%" d="M5908 2624c0 127 103 229 230 229c127 0 229-102 229-229c0-127-102-229-229-229c-127 0-230 102-230 229z"/><path class="rtree" data-c="#A4C486" fill="%TREE#A4C486%" d="M5794 2690c0 69 56 125 125 125c69 0 125-56 125-125c0-69-56-125-125-125c-69 0-125 56-125 125z"/><path class="rtree" data-c="#A4C486" fill="%TREE#A4C486%" d="M4800 2631c0 81 65 146 146 146c80 0 146-65 146-146c0-81-66-146-146-146c-81 0-146 65-146 146z"/><path class="rtree" data-c="#A4C486" fill="%TREE#A4C486%" d="M4539 2683c0 81 65 146 146 146c81 0 146-65 146-146c0-81-65-146-146-146c-81 0-146 65-146 146z"/><path class="rtree" data-c="#A4C486" fill="%TREE#A4C486%" d="M3945 2673c0 53 43 97 97 97c54 0 97-44 97-97c0-54-43-98-97-98c-54 0-97 44-97 98z"/><path class="rtree" data-c="#A4C486" fill="%TREE#A4C486%" d="M3670 2687c0 57 47 104 104 104c58 0 105-47 105-104c0-58-47-105-105-105c-57 0-104 47-104 105z"/><path class="rtree" data-c="#8AAA73" fill="%TREE#8AAA73%" d="M6472 2714c0 69 56 125 125 125c69 0 125-56 125-125c0-69-56-125-125-125c-69 0-125 56-125 125z"/><path class="rtree" data-c="#8AAA73" fill="%TREE#8AAA73%" d="M6121 2742c0 85 68 153 152 153c85 0 153-68 153-153c0-84-68-153-153-153c-84 0-152 69-152 153z"/><path class="rtree" data-c="#8AAA73" fill="%TREE#8AAA73%" d="M5853 2770c0 65 53 118 118 118c65 0 118-53 118-118c0-65-53-118-118-118c-65 0-118 53-118 118z"/><path class="rtree" data-c="#8AAA73" fill="%TREE#8AAA73%" d="M5022 2728c0 54 44 98 98 98c53 0 97-44 97-98c0-53-44-97-97-97c-54 0-98 44-98 97z"/><path class="rtree" data-c="#8AAA73" fill="%TREE#8AAA73%" d="M4675 2756c0 73 59 132 132 132c73 0 132-59 132-132c0-73-59-132-132-132c-73 0-132 59-132 132z"/><path class="rtree" data-c="#8AAA73" fill="%TREE#8AAA73%" d="M3768 2770c0 65 52 118 118 118c65 0 118-53 118-118c0-65-53-118-118-118c-66 0-118 53-118 118z"/>` },
      meteo: { standard: `<rect class="rdusk" x="-9000" y="1800" width="21559" height="968" fill="%SKY%" opacity="%DUSK%"/><g clip-path="url(#rbalclip)">%WEATHER%</g>` },
      muretto: { standard: `<path fill="#F7DAAC" d="M-9000 2770h21559v1529h-21559z"/><path fill="#EFC690" d="M-9000 2871h21559v90h-21559z"/><path fill="#EFC690" d="M-9000 2725h21559v55h-21559z"/><path fill="#DD9C5C" d="M-9000 2773h21559v101h-21559z"/><path fill="#C27B45" d="M-9000 2853h21559v21h-21559z"/>` },
      pavimento: { standard: `<path fill="#E2A161" d="M-9000 4101h21559v31h-21559z"/><path fill="#D99253" d="M-9000 4132h21559v94h-21559z"/><path fill="#EEB06A" d="M-9000 4223h21559v16631h-21559z"/><path fill="#E4A15D" d="M-9000 4338h21559v19h-21559z"/><path fill="#E4A15D" d="M-9000 4477h21559v20h-21559z"/><path fill="#E4A15D" d="M-9000 4628h21559v22h-21559z"/><path fill="#E4A15D" d="M-9000 4793h21559v24h-21559z"/><path fill="#E4A15D" d="M-9000 4973h21559v25h-21559z"/><path fill="#E4A15D" d="M-9000 5170h21559v26h-21559z"/><path fill="#E4A15D" d="M-9000 5383h21559v29h-21559z"/><path fill="#E4A15D" d="M-9000 5617h21559v30h-21559z"/><path fill="#E4A15D" d="M-9000 5871h21559v33h-21559z"/><path fill="#E4A15D" d="M-9000 6148h21559v35h-21559z"/><path fill="#E4A15D" d="M-9000 6450h21559v38h-21559z"/><path fill="#E4A15D" d="M-9000 6779h21559v41h-21559z"/><path fill="#E4A15D" d="M-9000 7138h21559v44h-21559z"/><path fill="#E4A15D" d="M-9000 7529h21559v48h-21559z"/><path fill="#E4A15D" d="M-9000 7955h21559v52h-21559z"/><path fill="#E4A15D" d="M-9000 8419h21559v57h-21559z"/><path fill="#E4A15D" d="M-9000 8926h21559v61h-21559z"/><path fill="#E4A15D" d="M-9000 9478h21559v66h-21559z"/><path fill="#E4A15D" d="M-9000 10079h21559v72h-21559z"/><path fill="#E4A15D" d="M-9000 10735h21559v77h-21559z"/><path fill="#E4A15D" d="M-9000 11450h21559v84h-21559z"/><path fill="#E4A15D" d="M-9000 12229h21559v91h-21559z"/><path fill="#E4A15D" d="M-9000 13078h21559v99h-21559z"/><path fill="#E4A15D" d="M-9000 14004h21559v107h-21559z"/><path fill="#E4A15D" d="M-9000 15013h21559v116h-21559z"/><path fill="#E4A15D" d="M-9000 16113h21559v126h-21559z"/><path fill="#E4A15D" d="M-9000 17312h21559v137h-21559z"/><path fill="#B86428" opacity="0.25" d="M1362 4216c0 34-277 62-618 62c-342 0-619-28-619-62c0-35 277-63 619-63c341 0 618 28 618 63z"/>` },
      tappeto: { standard: `<path fill="#6F9AB5" d="M324 4574c13-24 46-44 74-44h2754c29 0 63 21 75 47l242 496c26 55-2 100-63 100h-3284c-63 0-91-46-61-102z"/><path fill="#8FBACF" d="M324 4574c13-24 46-44 74-44h2754c29 0 63 21 75 47l231 475c27 55-1 100-62 100h-3263c-64 0-91-46-61-102z"/><path fill="#F7DAAC" d="M460 4606c7-13 25-24 40-24h2558c16 0 34 12 41 25l199 407c17 36-1 65-41 65h-2973c-42 0-60-30-40-66z"/><path fill="#8FBACF" d="M510 4633c6-11 21-20 34-20h2474c13 0 28 10 34 21l180 351c15 31 0 56-34 56h-2851c-36 0-51-26-34-57z"/>` },
      panchetta: { standard: `<path fill="#A96A3A" d="M409 3407c0-5 4-8 9-8h50c5 0 9 4 9 10l-88 748c-1 6-7 12-14 12h-40c-9 0-15-7-14-16z"/><path fill="#A96A3A" d="M1009 3409c-1-6 3-10 9-10h50c4 0 8 3 9 8l87 746c1 9-5 16-13 16h-41c-6 0-12-6-13-12z"/><path fill="#C27B45" d="M307 3407c0-5 4-8 9-8h81c6 0 10 4 9 10l-119 825c-1 7-7 12-13 12h-73c-8 0-14-7-13-16z"/><path fill="#C27B45" d="M1079 3409c-1-6 3-10 9-10h82c4 0 8 3 9 8l119 823c1 9-5 16-14 16h-72c-7 0-13-5-14-12z"/><path fill="#DD9C5C" d="M303 3283c3-4 9-7 13-7h853c5 0 11 3 14 7l49 57h-978z"/><path fill="#C27B45" d="M254 3336h978v54c0 10-8 18-18 18h-942c-10 0-18-8-18-18z"/><path fill="#DD9C5C" d="M376 3793c2-3 8-5 11-5h711c4 0 9 2 12 5l77 63h-888z"/><path fill="#C27B45" d="M299 3852h888v54c0 10-9 18-19 18h-851c-10 0-18-8-18-18z"/>` },
      tavolino: { standard: `<path fill="#B86428" opacity="0.25" d="M2894 4332c0 30-142 54-317 54c-175 0-317-24-317-54c0-30 142-55 317-55c175 0 317 25 317 55z"/><path fill="#7F9E68" d="M2541 3335h72v924h-72z"/><path fill="#6F8C5C" d="M2541 3335h72v182l-72-41z"/><path fill="#6F8C5C" d="M2844 4318c0 25-120 45-267 45c-148 0-267-20-267-45c0-25 119-45 267-45c147 0 267 20 267 45z"/><path fill="#7F9E68" d="M2844 4296c0 25-120 45-267 45c-148 0-267-20-267-45c0-25 119-46 267-46c147 0 267 21 267 46z"/><path fill="#7F9E68" d="M2686 4268c0 18-49 32-109 32c-60 0-109-14-109-32c0-17 49-31 109-31c60 0 109 14 109 31z"/><path fill="#B4703E" d="M3075 3290c0 40-225 73-503 73c-277 0-502-33-502-73c0-40 225-72 502-72c278 0 503 32 503 72z"/><path fill="#B4703E" d="M2070 3245h1005v45h-1005z"/><path fill="#DD9C5C" d="M3075 3245c0 35-225 63-503 63c-277 0-502-28-502-63c0-35 225-64 502-64c278 0 503 29 503 64z"/>` },
      sedia: { standard: `<path fill="#B86428" opacity="0.18" d="M3322 4376c111-19 101-67-23-107c-124-41-314-58-426-39c-111 20-101 68 23 108c124 41 315 58 426 38z"/><path fill="#B86428" opacity="0.3" d="M2859 4272c0 11-20 21-45 21c-25 0-45-10-45-21c0-12 20-21 45-21c25 0 45 9 45 21z"/><path fill="#B86428" opacity="0.3" d="M3128 4238c0 11-21 20-46 20c-25 0-45-9-45-20c0-12 20-21 45-21c25 0 46 9 46 21z"/><path fill="#B86428" opacity="0.3" d="M3426 4323c0 11-20 21-45 21c-25 0-45-10-45-21c0-12 20-21 45-21c25 0 45 9 45 21z"/><path fill="#B86428" opacity="0.3" d="M3158 4381c0 12-20 21-45 21c-25 0-45-9-45-21c0-11 20-20 45-20c25 0 45 9 45 20z"/><path fill="#6F8C5C" d="M3060 3618c1-3 5-6 8-6h21c8 0 11 6 9 13l-260 638c-2 5-8 9-13 9h-11c-11 0-17-9-13-19z"/><path fill="#6F8C5C" d="M2799 3660c-3-7 1-13 9-13h21c3 0 6 2 8 5l257 567c5 10 0 18-12 18h-11c-5 0-11-3-13-8z"/><path fill="#7F9E68" d="M3359 3704c1-3 5-6 8-6h21c8 0 11 6 9 12l-260 663c-2 4-8 8-13 8h-12c-10 0-16-8-12-18z"/><path fill="#7F9E68" d="M3099 3769c-4-7 0-13 8-13h21c3 0 6 3 8 6l257 543c5 10-1 18-12 18h-12c-4 0-10-4-12-8z"/><path fill="#6F8C5C" d="M2857 4153l299 106v27l-299-106z"/><path fill="#7F9E68" d="M3284 3171c1-4 5-8 9-8h22c6 0 10 5 9 11l-104 495c-1 6-7 11-13 11h-13c-9 0-15-8-14-17z"/><path fill="#7F9E68" d="M3474 3234c1-4 5-7 9-7h22c7 0 11 5 9 11l-99 467c-2 6-8 11-14 11h-13c-9 0-15-8-13-17z"/><path fill="#9FB683" d="M3265 3123c3-13 15-21 28-17l223 57c11 3 19 15 16 26l-13 60c-3 13-15 20-28 17l-223-57c-11-2-19-14-16-26z"/><path fill="#9FB683" d="M3237 3254c3-12 16-20 28-17l224 57c11 3 19 15 16 27l-13 59c-3 13-15 21-28 18l-223-57c-12-3-19-15-17-27z"/><path fill="#8AAA73" d="M2771 3652l299 114v49l-287-108c-6-3-12-10-12-17z"/><path fill="#7F9E68" d="M3070 3766l354-77v35c0 8-7 16-14 18l-340 73z"/><path fill="#9FB683" d="M2771 3652l354-45l299 82l-354 77z"/><path fill="#8AAA73" d="M2907 3642l14-2l269 91l-14 3z"/><path fill="#8AAA73" d="M3020 3627l14-2l269 82l-14 3z"/>` },
      pergola: { standard: `<path fill="#CA7E45" d="M-9000-31280h21559v31433h-21559z"/><path fill="#CA7E45" d="M-10204 292h215v2440h-215z"/><path fill="#B4703E" d="M-10051 292h62v2440h-62z"/><path fill="#CA7E45" d="M-10204 556l-264-264h-105l369 368z"/><path fill="#CA7E45" d="M-6812 292h215v2440h-215z"/><path fill="#B4703E" d="M-6659 292h62v2440h-62z"/><path fill="#CA7E45" d="M-6597 556l264-264h105l-369 368z"/><path fill="#CA7E45" d="M-3420 292h216v2440h-216z"/><path fill="#B4703E" d="M-3267 292h63v2440h-63z"/><path fill="#CA7E45" d="M-3420 556l-264-264h-104l368 368z"/><path fill="#CA7E45" d="M-28 292h216v2440h-216z"/><path fill="#B4703E" d="M125 292h63v2440h-63z"/><path fill="#CA7E45" d="M188 556l264-264h104l-368 368z"/><path fill="#CA7E45" d="M3364 292h216v2440h-216z"/><path fill="#B4703E" d="M3517 292h63v2440h-63z"/><path fill="#CA7E45" d="M3364 556l-264-264h-104l368 368z"/><path fill="#CA7E45" d="M6757 292h215v2440h-215z"/><path fill="#B4703E" d="M6909 292h63v2440h-63z"/><path fill="#CA7E45" d="M6972 556l264-264h104l-368 368z"/><path fill="#CA7E45" d="M10149 292h215v2440h-215z"/><path fill="#B4703E" d="M10302 292h62v2440h-62z"/><path fill="#CA7E45" d="M10149 556l-264-264h-105l369 368z"/><path fill="#CA7E45" d="M13541 292h215v2440h-215z"/><path fill="#B4703E" d="M13694 292h62v2440h-62z"/><path fill="#CA7E45" d="M13756 556l265-264h104l-369 368z"/><path fill="#CA7E45" d="M-9000 139h21559v174h-21559z"/><path fill="#B4703E" d="M-9000 250h21559v63h-21559z"/>` },
      lucine: { standard: `<path fill="none" stroke="#754C2C" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" d="M-3559 475C-3262 504 -2966 376 -2798 247C-2462 494 -2106 494 -1770 247C-1433 494 -1087 494 -751 247C-544 376 -297 470 0 470C297 470 544 376 751 247C1087 494 1433 494 1770 247C2106 494 2462 494 2798 247C2966 376 3262 504 3559 475C3856 504 4152 376 4320 247C4656 494 5012 494 5348 247C5685 494 6031 494 6367 247C6574 376 6821 470 7118 470"/><circle cx="-751" cy="247" r="24" fill="#754C2C"/><circle cx="6367" cy="247" r="24" fill="#754C2C"/><circle cx="-1770" cy="247" r="24" fill="#754C2C"/><circle cx="5348" cy="247" r="24" fill="#754C2C"/><circle cx="-2798" cy="247" r="24" fill="#754C2C"/><circle cx="4320" cy="247" r="24" fill="#754C2C"/><g transform="scale(4.27764)"><path fill="#6E503A" d="M243.1 91.1C246.1 91.8 249.1 92.6 252.0 93.6C252.0 93.7 251.6 94.4 251.5 94.5C251.3 94.5 250.8 94.3 250.5 94.3C250.2 94.3 250.0 94.3 249.7 94.4C248.1 93.8 246.4 93.5 244.9 92.8C244.0 92.4 243.6 91.9 243.1 91.1Z"/><path fill="#7A5A44" d="M252.0 93.6C253.3 94.1 254.7 94.4 256.0 94.9C255.4 95.0 254.7 95.1 254.1 94.9C253.4 94.6 253.8 95.1 253.4 95.1C252.1 95.2 250.9 94.8 249.7 94.4C250.0 94.3 250.2 94.3 250.5 94.3C250.8 94.3 251.3 94.5 251.5 94.5C251.6 94.4 252.0 93.7 252.0 93.6Z"/><path fill="#6E503A" d="M297.2 100.6L299.9 101.3C299.2 102.2 298.6 103.4 297.4 103.7C295.1 104.3 295.7 102.8 296.6 101.5C296.8 101.2 297.0 100.9 297.2 100.6Z"/><path fill="#7A5A44" d="M540.1 108.8C540.1 108.7 540.3 108.9 540.3 108.9C540.3 109.0 540.4 109.0 540.5 109.1C540.6 109.2 542.4 110.3 541.6 110.5C541.2 110.6 540.3 109.5 540.1 109.3C540.0 109.1 540.0 108.8 540.1 108.8Z"/><path fill="#F7DAAC" d="M290.5 112.6C294.5 111.7 299.0 111.8 303.0 112.2C308.0 114.5 310.2 119.2 311.0 124.5C311.6 128.6 309.7 133.1 307.0 136.0C303.1 140.2 299.1 141.0 293.6 140.0C286.0 138.6 281.1 130.9 282.3 123.4C282.9 119.1 285.7 115.6 289.4 113.4C289.8 113.1 290.1 112.9 290.5 112.6Z"/><path fill="#F7DAAC" d="M466.3 95.1C469.6 95.6 475.3 97.6 478.2 99.5C480.0 101.8 481.6 103.9 482.2 106.9C483.4 113.3 480.9 119.5 475.1 122.8C470.5 125.5 462.9 124.6 458.7 121.4C454.6 118.3 453.7 114.2 454.0 109.3C454.4 104.3 457.6 98.7 462.3 96.5C463.7 95.8 465.1 95.7 466.3 95.1Z"/><path fill="#F7DAAC" d="M224.8 95.3C228.4 95.6 231.6 97.3 234.9 98.4C235.6 98.7 236.3 98.8 237.0 98.9C237.5 99.6 238.0 100.2 238.5 100.9C240.2 102.9 241.5 105.9 241.6 108.5C241.8 118.7 234.9 125.6 224.6 124.3C217.9 123.5 213.1 117.0 213.0 110.4C212.9 103.6 217.1 98.1 223.3 95.9C223.7 95.7 224.1 95.6 224.4 95.5C224.4 95.5 224.8 95.3 224.8 95.3Z"/><path fill="#F7DAAC" d="M781.5 123.0C785.8 122.5 790.1 123.0 794.3 123.9C795.5 124.9 796.5 125.3 797.6 126.5C798.9 128.1 800.3 130.3 800.8 132.3C802.5 140.4 801.8 144.3 794.8 149.2C793.1 150.4 791.5 151.0 789.6 151.5C789.3 151.5 789.1 151.6 788.9 151.7C788.5 151.6 788.2 151.6 787.9 151.6C784.3 151.3 780.8 150.6 777.9 148.2C773.8 144.6 773.4 140.7 773.9 135.5C774.2 131.3 776.0 127.7 779.2 124.9C779.9 124.3 781.0 123.6 781.5 123.0Z"/><path fill="#F7DAAC" d="M611.1 94.4C617.2 95.6 621.7 101.8 621.9 107.8C622.1 117.4 615.3 125.1 605.4 123.8C599.6 123.1 594.2 116.6 594.0 110.9C593.9 105.7 594.2 102.6 597.8 98.7C597.9 98.5 598.0 98.4 598.1 98.2C599.1 97.9 600.0 97.6 601.0 97.3C604.3 96.1 607.7 95.3 611.1 94.4Z"/><path fill="#F7DAAC" d="M531.8 112.5C535.8 111.6 540.5 111.6 544.4 112.5C544.7 112.7 544.8 112.8 545.1 112.9C546.7 113.9 548.1 115.1 549.3 116.6C552.5 120.6 552.8 126.8 551.0 131.5C548.4 138.5 542.1 141.3 534.9 139.8C529.7 138.8 525.5 134.8 524.4 129.5C523.2 123.2 525.4 118.1 530.1 114.0C530.5 113.6 531.0 113.2 531.4 112.8C531.4 112.8 531.8 112.5 531.8 112.5Z"/><path fill="#F7DAAC" d="M78.4 111.2C80.1 112.0 81.0 112.4 82.6 113.6C87.7 117.5 88.8 122.5 88.1 128.8C87.3 135.3 80.4 140.5 74.1 140.4C63.4 140.2 57.4 127.6 62.3 118.6C63.2 116.9 64.4 115.8 65.4 114.1C69.3 112.6 74.4 111.3 78.4 111.2Z"/><path fill="#F7DAAC" d="M369.4 94.0C372.2 95.0 376.0 98.0 377.7 100.5C380.3 104.4 381.2 109.8 380.0 114.3C378.5 119.5 372.6 123.7 367.3 124.0C357.2 124.5 351.1 115.5 353.6 106.1C354.3 103.3 355.5 101.4 356.9 99.0C360.2 96.7 365.6 95.5 369.4 94.0Z"/><path fill="#F7DAAC" d="M134.7 82.4C138.1 84.1 140.5 84.0 143.1 87.2C147.5 92.6 148.3 102.1 143.4 107.4C139.5 111.9 134.3 113.0 128.5 111.9C123.6 111.0 120.2 106.3 119.8 101.5C119.5 97.7 119.7 95.1 121.5 91.7C122 90.8 122.5 90.0 122.8 89.1C126.1 86.0 130.5 84.0 134.7 82.4Z"/><path fill="#F7DAAC" d="M723.9 103.5C727.9 104.4 731.6 106.2 735.1 108.3C735.2 108.4 735.3 108.6 735.4 108.7C736.4 110.2 737.5 111.3 738.0 113.1C740.2 120.0 737.2 127.4 730.8 130.8C726.0 133.4 718.9 131.9 715.2 127.9C712.3 124.9 711.9 122.3 712.0 118.3C712.2 110.5 716.7 106.0 723.9 103.5Z"/></g><g class="rlamp" opacity="%LAMP%" fill="#FEEAB4"><g class="rbulb" style="animation-delay:-1.00s"><circle cx="1269" cy="540" r="161" opacity=".22"/><circle cx="1269" cy="540" r="93" opacity=".35"/><circle cx="1269" cy="540" r="53" opacity=".55"/></g><g class="rbulb" style="animation-delay:-1.58s"><circle cx="2003" cy="470" r="159" opacity=".22"/><circle cx="2003" cy="470" r="92" opacity=".35"/><circle cx="2003" cy="470" r="52" opacity=".55"/></g><g class="rbulb" style="animation-delay:-0.77s"><circle cx="972" cy="470" r="159" opacity=".22"/><circle cx="972" cy="470" r="92" opacity=".35"/><circle cx="972" cy="470" r="52" opacity=".55"/></g><g class="rbulb" style="animation-delay:-2.65s"><circle cx="3369" cy="587" r="155" opacity=".22"/><circle cx="3369" cy="587" r="89" opacity=".35"/><circle cx="3369" cy="587" r="51" opacity=".55"/></g><g class="rbulb" style="animation-delay:-2.05s"><circle cx="2601" cy="467" r="155" opacity=".22"/><circle cx="2601" cy="467" r="89" opacity=".35"/><circle cx="2601" cy="467" r="51" opacity=".55"/></g><g class="rbulb" style="animation-delay:-1.81s"><circle cx="2302" cy="539" r="156" opacity=".22"/><circle cx="2302" cy="539" r="90" opacity=".35"/><circle cx="2302" cy="539" r="51" opacity=".55"/></g><g class="rbulb" style="animation-delay:-0.25s"><circle cx="319" cy="538" r="154" opacity=".22"/><circle cx="319" cy="538" r="89" opacity=".35"/><circle cx="319" cy="538" r="50" opacity=".55"/></g><g class="rbulb" style="animation-delay:-1.23s"><circle cx="1569" cy="467" r="153" opacity=".22"/><circle cx="1569" cy="467" r="88" opacity=".35"/><circle cx="1569" cy="467" r="50" opacity=".55"/></g><g class="rbulb" style="animation-delay:-0.45s"><circle cx="570" cy="417" r="150" opacity=".22"/><circle cx="570" cy="417" r="87" opacity=".35"/><circle cx="570" cy="417" r="49" opacity=".55"/></g><g class="rbulb" style="animation-delay:-2.44s"><circle cx="3103" cy="504" r="149" opacity=".22"/><circle cx="3103" cy="504" r="86" opacity=".35"/><circle cx="3103" cy="504" r="49" opacity=".55"/></g></g><g transform="scale(4.27764)"><rect x="288" y="102" width="16" height="14" rx="4" fill="#8A6440"/><rect x="461" y="85" width="16" height="14" rx="4" fill="#8A6440"/><rect x="219" y="85" width="16" height="14" rx="4" fill="#8A6440"/><rect x="780" y="112" width="16" height="14" rx="4" fill="#8A6440"/><rect x="600" y="84" width="16" height="14" rx="4" fill="#8A6440"/><rect x="530" y="102" width="16" height="14" rx="4" fill="#8A6440"/><rect x="65" y="101" width="16" height="14" rx="4" fill="#8A6440"/><rect x="358" y="84" width="16" height="14" rx="4" fill="#8A6440"/><rect x="126" y="72" width="16" height="14" rx="4" fill="#8A6440"/><rect x="718" y="94" width="16" height="14" rx="4" fill="#8A6440"/></g><g transform="scale(-1 1)"><g transform="scale(4.27764)"><path fill="#6E503A" d="M243.1 91.1C246.1 91.8 249.1 92.6 252.0 93.6C252.0 93.7 251.6 94.4 251.5 94.5C251.3 94.5 250.8 94.3 250.5 94.3C250.2 94.3 250.0 94.3 249.7 94.4C248.1 93.8 246.4 93.5 244.9 92.8C244.0 92.4 243.6 91.9 243.1 91.1Z"/><path fill="#7A5A44" d="M252.0 93.6C253.3 94.1 254.7 94.4 256.0 94.9C255.4 95.0 254.7 95.1 254.1 94.9C253.4 94.6 253.8 95.1 253.4 95.1C252.1 95.2 250.9 94.8 249.7 94.4C250.0 94.3 250.2 94.3 250.5 94.3C250.8 94.3 251.3 94.5 251.5 94.5C251.6 94.4 252.0 93.7 252.0 93.6Z"/><path fill="#6E503A" d="M297.2 100.6L299.9 101.3C299.2 102.2 298.6 103.4 297.4 103.7C295.1 104.3 295.7 102.8 296.6 101.5C296.8 101.2 297.0 100.9 297.2 100.6Z"/><path fill="#7A5A44" d="M540.1 108.8C540.1 108.7 540.3 108.9 540.3 108.9C540.3 109.0 540.4 109.0 540.5 109.1C540.6 109.2 542.4 110.3 541.6 110.5C541.2 110.6 540.3 109.5 540.1 109.3C540.0 109.1 540.0 108.8 540.1 108.8Z"/><path fill="#F7DAAC" d="M290.5 112.6C294.5 111.7 299.0 111.8 303.0 112.2C308.0 114.5 310.2 119.2 311.0 124.5C311.6 128.6 309.7 133.1 307.0 136.0C303.1 140.2 299.1 141.0 293.6 140.0C286.0 138.6 281.1 130.9 282.3 123.4C282.9 119.1 285.7 115.6 289.4 113.4C289.8 113.1 290.1 112.9 290.5 112.6Z"/><path fill="#F7DAAC" d="M466.3 95.1C469.6 95.6 475.3 97.6 478.2 99.5C480.0 101.8 481.6 103.9 482.2 106.9C483.4 113.3 480.9 119.5 475.1 122.8C470.5 125.5 462.9 124.6 458.7 121.4C454.6 118.3 453.7 114.2 454.0 109.3C454.4 104.3 457.6 98.7 462.3 96.5C463.7 95.8 465.1 95.7 466.3 95.1Z"/><path fill="#F7DAAC" d="M224.8 95.3C228.4 95.6 231.6 97.3 234.9 98.4C235.6 98.7 236.3 98.8 237.0 98.9C237.5 99.6 238.0 100.2 238.5 100.9C240.2 102.9 241.5 105.9 241.6 108.5C241.8 118.7 234.9 125.6 224.6 124.3C217.9 123.5 213.1 117.0 213.0 110.4C212.9 103.6 217.1 98.1 223.3 95.9C223.7 95.7 224.1 95.6 224.4 95.5C224.4 95.5 224.8 95.3 224.8 95.3Z"/><path fill="#F7DAAC" d="M781.5 123.0C785.8 122.5 790.1 123.0 794.3 123.9C795.5 124.9 796.5 125.3 797.6 126.5C798.9 128.1 800.3 130.3 800.8 132.3C802.5 140.4 801.8 144.3 794.8 149.2C793.1 150.4 791.5 151.0 789.6 151.5C789.3 151.5 789.1 151.6 788.9 151.7C788.5 151.6 788.2 151.6 787.9 151.6C784.3 151.3 780.8 150.6 777.9 148.2C773.8 144.6 773.4 140.7 773.9 135.5C774.2 131.3 776.0 127.7 779.2 124.9C779.9 124.3 781.0 123.6 781.5 123.0Z"/><path fill="#F7DAAC" d="M611.1 94.4C617.2 95.6 621.7 101.8 621.9 107.8C622.1 117.4 615.3 125.1 605.4 123.8C599.6 123.1 594.2 116.6 594.0 110.9C593.9 105.7 594.2 102.6 597.8 98.7C597.9 98.5 598.0 98.4 598.1 98.2C599.1 97.9 600.0 97.6 601.0 97.3C604.3 96.1 607.7 95.3 611.1 94.4Z"/><path fill="#F7DAAC" d="M531.8 112.5C535.8 111.6 540.5 111.6 544.4 112.5C544.7 112.7 544.8 112.8 545.1 112.9C546.7 113.9 548.1 115.1 549.3 116.6C552.5 120.6 552.8 126.8 551.0 131.5C548.4 138.5 542.1 141.3 534.9 139.8C529.7 138.8 525.5 134.8 524.4 129.5C523.2 123.2 525.4 118.1 530.1 114.0C530.5 113.6 531.0 113.2 531.4 112.8C531.4 112.8 531.8 112.5 531.8 112.5Z"/><path fill="#F7DAAC" d="M78.4 111.2C80.1 112.0 81.0 112.4 82.6 113.6C87.7 117.5 88.8 122.5 88.1 128.8C87.3 135.3 80.4 140.5 74.1 140.4C63.4 140.2 57.4 127.6 62.3 118.6C63.2 116.9 64.4 115.8 65.4 114.1C69.3 112.6 74.4 111.3 78.4 111.2Z"/><path fill="#F7DAAC" d="M369.4 94.0C372.2 95.0 376.0 98.0 377.7 100.5C380.3 104.4 381.2 109.8 380.0 114.3C378.5 119.5 372.6 123.7 367.3 124.0C357.2 124.5 351.1 115.5 353.6 106.1C354.3 103.3 355.5 101.4 356.9 99.0C360.2 96.7 365.6 95.5 369.4 94.0Z"/><path fill="#F7DAAC" d="M134.7 82.4C138.1 84.1 140.5 84.0 143.1 87.2C147.5 92.6 148.3 102.1 143.4 107.4C139.5 111.9 134.3 113.0 128.5 111.9C123.6 111.0 120.2 106.3 119.8 101.5C119.5 97.7 119.7 95.1 121.5 91.7C122 90.8 122.5 90.0 122.8 89.1C126.1 86.0 130.5 84.0 134.7 82.4Z"/><path fill="#F7DAAC" d="M723.9 103.5C727.9 104.4 731.6 106.2 735.1 108.3C735.2 108.4 735.3 108.6 735.4 108.7C736.4 110.2 737.5 111.3 738.0 113.1C740.2 120.0 737.2 127.4 730.8 130.8C726.0 133.4 718.9 131.9 715.2 127.9C712.3 124.9 711.9 122.3 712.0 118.3C712.2 110.5 716.7 106.0 723.9 103.5Z"/></g><g class="rlamp" opacity="%LAMP%" fill="#FEEAB4"><g class="rbulb" style="animation-delay:-1.00s"><circle cx="1269" cy="540" r="161" opacity=".22"/><circle cx="1269" cy="540" r="93" opacity=".35"/><circle cx="1269" cy="540" r="53" opacity=".55"/></g><g class="rbulb" style="animation-delay:-1.58s"><circle cx="2003" cy="470" r="159" opacity=".22"/><circle cx="2003" cy="470" r="92" opacity=".35"/><circle cx="2003" cy="470" r="52" opacity=".55"/></g><g class="rbulb" style="animation-delay:-0.77s"><circle cx="972" cy="470" r="159" opacity=".22"/><circle cx="972" cy="470" r="92" opacity=".35"/><circle cx="972" cy="470" r="52" opacity=".55"/></g><g class="rbulb" style="animation-delay:-2.65s"><circle cx="3369" cy="587" r="155" opacity=".22"/><circle cx="3369" cy="587" r="89" opacity=".35"/><circle cx="3369" cy="587" r="51" opacity=".55"/></g><g class="rbulb" style="animation-delay:-2.05s"><circle cx="2601" cy="467" r="155" opacity=".22"/><circle cx="2601" cy="467" r="89" opacity=".35"/><circle cx="2601" cy="467" r="51" opacity=".55"/></g><g class="rbulb" style="animation-delay:-1.81s"><circle cx="2302" cy="539" r="156" opacity=".22"/><circle cx="2302" cy="539" r="90" opacity=".35"/><circle cx="2302" cy="539" r="51" opacity=".55"/></g><g class="rbulb" style="animation-delay:-0.25s"><circle cx="319" cy="538" r="154" opacity=".22"/><circle cx="319" cy="538" r="89" opacity=".35"/><circle cx="319" cy="538" r="50" opacity=".55"/></g><g class="rbulb" style="animation-delay:-1.23s"><circle cx="1569" cy="467" r="153" opacity=".22"/><circle cx="1569" cy="467" r="88" opacity=".35"/><circle cx="1569" cy="467" r="50" opacity=".55"/></g><g class="rbulb" style="animation-delay:-0.45s"><circle cx="570" cy="417" r="150" opacity=".22"/><circle cx="570" cy="417" r="87" opacity=".35"/><circle cx="570" cy="417" r="49" opacity=".55"/></g><g class="rbulb" style="animation-delay:-2.44s"><circle cx="3103" cy="504" r="149" opacity=".22"/><circle cx="3103" cy="504" r="86" opacity=".35"/><circle cx="3103" cy="504" r="49" opacity=".55"/></g></g><g transform="scale(4.27764)"><rect x="288" y="102" width="16" height="14" rx="4" fill="#8A6440"/><rect x="461" y="85" width="16" height="14" rx="4" fill="#8A6440"/><rect x="219" y="85" width="16" height="14" rx="4" fill="#8A6440"/><rect x="780" y="112" width="16" height="14" rx="4" fill="#8A6440"/><rect x="600" y="84" width="16" height="14" rx="4" fill="#8A6440"/><rect x="530" y="102" width="16" height="14" rx="4" fill="#8A6440"/><rect x="65" y="101" width="16" height="14" rx="4" fill="#8A6440"/><rect x="358" y="84" width="16" height="14" rx="4" fill="#8A6440"/><rect x="126" y="72" width="16" height="14" rx="4" fill="#8A6440"/><rect x="718" y="94" width="16" height="14" rx="4" fill="#8A6440"/></g></g><g transform="translate(7118 0) scale(-1 1)"><g transform="scale(4.27764)"><path fill="#6E503A" d="M243.1 91.1C246.1 91.8 249.1 92.6 252.0 93.6C252.0 93.7 251.6 94.4 251.5 94.5C251.3 94.5 250.8 94.3 250.5 94.3C250.2 94.3 250.0 94.3 249.7 94.4C248.1 93.8 246.4 93.5 244.9 92.8C244.0 92.4 243.6 91.9 243.1 91.1Z"/><path fill="#7A5A44" d="M252.0 93.6C253.3 94.1 254.7 94.4 256.0 94.9C255.4 95.0 254.7 95.1 254.1 94.9C253.4 94.6 253.8 95.1 253.4 95.1C252.1 95.2 250.9 94.8 249.7 94.4C250.0 94.3 250.2 94.3 250.5 94.3C250.8 94.3 251.3 94.5 251.5 94.5C251.6 94.4 252.0 93.7 252.0 93.6Z"/><path fill="#6E503A" d="M297.2 100.6L299.9 101.3C299.2 102.2 298.6 103.4 297.4 103.7C295.1 104.3 295.7 102.8 296.6 101.5C296.8 101.2 297.0 100.9 297.2 100.6Z"/><path fill="#7A5A44" d="M540.1 108.8C540.1 108.7 540.3 108.9 540.3 108.9C540.3 109.0 540.4 109.0 540.5 109.1C540.6 109.2 542.4 110.3 541.6 110.5C541.2 110.6 540.3 109.5 540.1 109.3C540.0 109.1 540.0 108.8 540.1 108.8Z"/><path fill="#F7DAAC" d="M290.5 112.6C294.5 111.7 299.0 111.8 303.0 112.2C308.0 114.5 310.2 119.2 311.0 124.5C311.6 128.6 309.7 133.1 307.0 136.0C303.1 140.2 299.1 141.0 293.6 140.0C286.0 138.6 281.1 130.9 282.3 123.4C282.9 119.1 285.7 115.6 289.4 113.4C289.8 113.1 290.1 112.9 290.5 112.6Z"/><path fill="#F7DAAC" d="M466.3 95.1C469.6 95.6 475.3 97.6 478.2 99.5C480.0 101.8 481.6 103.9 482.2 106.9C483.4 113.3 480.9 119.5 475.1 122.8C470.5 125.5 462.9 124.6 458.7 121.4C454.6 118.3 453.7 114.2 454.0 109.3C454.4 104.3 457.6 98.7 462.3 96.5C463.7 95.8 465.1 95.7 466.3 95.1Z"/><path fill="#F7DAAC" d="M224.8 95.3C228.4 95.6 231.6 97.3 234.9 98.4C235.6 98.7 236.3 98.8 237.0 98.9C237.5 99.6 238.0 100.2 238.5 100.9C240.2 102.9 241.5 105.9 241.6 108.5C241.8 118.7 234.9 125.6 224.6 124.3C217.9 123.5 213.1 117.0 213.0 110.4C212.9 103.6 217.1 98.1 223.3 95.9C223.7 95.7 224.1 95.6 224.4 95.5C224.4 95.5 224.8 95.3 224.8 95.3Z"/><path fill="#F7DAAC" d="M781.5 123.0C785.8 122.5 790.1 123.0 794.3 123.9C795.5 124.9 796.5 125.3 797.6 126.5C798.9 128.1 800.3 130.3 800.8 132.3C802.5 140.4 801.8 144.3 794.8 149.2C793.1 150.4 791.5 151.0 789.6 151.5C789.3 151.5 789.1 151.6 788.9 151.7C788.5 151.6 788.2 151.6 787.9 151.6C784.3 151.3 780.8 150.6 777.9 148.2C773.8 144.6 773.4 140.7 773.9 135.5C774.2 131.3 776.0 127.7 779.2 124.9C779.9 124.3 781.0 123.6 781.5 123.0Z"/><path fill="#F7DAAC" d="M611.1 94.4C617.2 95.6 621.7 101.8 621.9 107.8C622.1 117.4 615.3 125.1 605.4 123.8C599.6 123.1 594.2 116.6 594.0 110.9C593.9 105.7 594.2 102.6 597.8 98.7C597.9 98.5 598.0 98.4 598.1 98.2C599.1 97.9 600.0 97.6 601.0 97.3C604.3 96.1 607.7 95.3 611.1 94.4Z"/><path fill="#F7DAAC" d="M531.8 112.5C535.8 111.6 540.5 111.6 544.4 112.5C544.7 112.7 544.8 112.8 545.1 112.9C546.7 113.9 548.1 115.1 549.3 116.6C552.5 120.6 552.8 126.8 551.0 131.5C548.4 138.5 542.1 141.3 534.9 139.8C529.7 138.8 525.5 134.8 524.4 129.5C523.2 123.2 525.4 118.1 530.1 114.0C530.5 113.6 531.0 113.2 531.4 112.8C531.4 112.8 531.8 112.5 531.8 112.5Z"/><path fill="#F7DAAC" d="M78.4 111.2C80.1 112.0 81.0 112.4 82.6 113.6C87.7 117.5 88.8 122.5 88.1 128.8C87.3 135.3 80.4 140.5 74.1 140.4C63.4 140.2 57.4 127.6 62.3 118.6C63.2 116.9 64.4 115.8 65.4 114.1C69.3 112.6 74.4 111.3 78.4 111.2Z"/><path fill="#F7DAAC" d="M369.4 94.0C372.2 95.0 376.0 98.0 377.7 100.5C380.3 104.4 381.2 109.8 380.0 114.3C378.5 119.5 372.6 123.7 367.3 124.0C357.2 124.5 351.1 115.5 353.6 106.1C354.3 103.3 355.5 101.4 356.9 99.0C360.2 96.7 365.6 95.5 369.4 94.0Z"/><path fill="#F7DAAC" d="M134.7 82.4C138.1 84.1 140.5 84.0 143.1 87.2C147.5 92.6 148.3 102.1 143.4 107.4C139.5 111.9 134.3 113.0 128.5 111.9C123.6 111.0 120.2 106.3 119.8 101.5C119.5 97.7 119.7 95.1 121.5 91.7C122 90.8 122.5 90.0 122.8 89.1C126.1 86.0 130.5 84.0 134.7 82.4Z"/><path fill="#F7DAAC" d="M723.9 103.5C727.9 104.4 731.6 106.2 735.1 108.3C735.2 108.4 735.3 108.6 735.4 108.7C736.4 110.2 737.5 111.3 738.0 113.1C740.2 120.0 737.2 127.4 730.8 130.8C726.0 133.4 718.9 131.9 715.2 127.9C712.3 124.9 711.9 122.3 712.0 118.3C712.2 110.5 716.7 106.0 723.9 103.5Z"/></g><g class="rlamp" opacity="%LAMP%" fill="#FEEAB4"><g class="rbulb" style="animation-delay:-1.00s"><circle cx="1269" cy="540" r="161" opacity=".22"/><circle cx="1269" cy="540" r="93" opacity=".35"/><circle cx="1269" cy="540" r="53" opacity=".55"/></g><g class="rbulb" style="animation-delay:-1.58s"><circle cx="2003" cy="470" r="159" opacity=".22"/><circle cx="2003" cy="470" r="92" opacity=".35"/><circle cx="2003" cy="470" r="52" opacity=".55"/></g><g class="rbulb" style="animation-delay:-0.77s"><circle cx="972" cy="470" r="159" opacity=".22"/><circle cx="972" cy="470" r="92" opacity=".35"/><circle cx="972" cy="470" r="52" opacity=".55"/></g><g class="rbulb" style="animation-delay:-2.65s"><circle cx="3369" cy="587" r="155" opacity=".22"/><circle cx="3369" cy="587" r="89" opacity=".35"/><circle cx="3369" cy="587" r="51" opacity=".55"/></g><g class="rbulb" style="animation-delay:-2.05s"><circle cx="2601" cy="467" r="155" opacity=".22"/><circle cx="2601" cy="467" r="89" opacity=".35"/><circle cx="2601" cy="467" r="51" opacity=".55"/></g><g class="rbulb" style="animation-delay:-1.81s"><circle cx="2302" cy="539" r="156" opacity=".22"/><circle cx="2302" cy="539" r="90" opacity=".35"/><circle cx="2302" cy="539" r="51" opacity=".55"/></g><g class="rbulb" style="animation-delay:-0.25s"><circle cx="319" cy="538" r="154" opacity=".22"/><circle cx="319" cy="538" r="89" opacity=".35"/><circle cx="319" cy="538" r="50" opacity=".55"/></g><g class="rbulb" style="animation-delay:-1.23s"><circle cx="1569" cy="467" r="153" opacity=".22"/><circle cx="1569" cy="467" r="88" opacity=".35"/><circle cx="1569" cy="467" r="50" opacity=".55"/></g><g class="rbulb" style="animation-delay:-0.45s"><circle cx="570" cy="417" r="150" opacity=".22"/><circle cx="570" cy="417" r="87" opacity=".35"/><circle cx="570" cy="417" r="49" opacity=".55"/></g><g class="rbulb" style="animation-delay:-2.44s"><circle cx="3103" cy="504" r="149" opacity=".22"/><circle cx="3103" cy="504" r="86" opacity=".35"/><circle cx="3103" cy="504" r="49" opacity=".55"/></g></g><g transform="scale(4.27764)"><rect x="288" y="102" width="16" height="14" rx="4" fill="#8A6440"/><rect x="461" y="85" width="16" height="14" rx="4" fill="#8A6440"/><rect x="219" y="85" width="16" height="14" rx="4" fill="#8A6440"/><rect x="780" y="112" width="16" height="14" rx="4" fill="#8A6440"/><rect x="600" y="84" width="16" height="14" rx="4" fill="#8A6440"/><rect x="530" y="102" width="16" height="14" rx="4" fill="#8A6440"/><rect x="65" y="101" width="16" height="14" rx="4" fill="#8A6440"/><rect x="358" y="84" width="16" height="14" rx="4" fill="#8A6440"/><rect x="126" y="72" width="16" height="14" rx="4" fill="#8A6440"/><rect x="718" y="94" width="16" height="14" rx="4" fill="#8A6440"/></g></g>` },
      ganci: { standard: `<path fill="none" stroke="#754C2C" stroke-width="36" stroke-linecap="round" d="M751 208V356C751 415 796 455 796 504C796 544 773 564 745 564C716 564 696 534 696 494"/><path fill="none" stroke="#754C2C" stroke-width="36" stroke-linecap="round" d="M1775 208V356C1775 415 1819 455 1819 504C1819 544 1796 564 1769 564C1739 564 1719 534 1719 494"/><path fill="none" stroke="#754C2C" stroke-width="36" stroke-linecap="round" d="M2804 208V356C2804 415 2848 455 2848 504C2848 544 2825 564 2798 564C2768 564 2748 534 2748 494"/>` },
      lanterna: { standard: `<g transform="scale(4.27764)"><path fill="#6E503A" d="M44.3 209.3C44.3 209.3 44.7 209.0 44.7 209.0C45.4 208.6 46.1 208.1 46.8 207.7C50.1 205.8 56.7 204.5 59.5 207.9C61.3 210.2 62.6 214.0 62.0 217.0C61.4 219.9 60.5 222.8 59.7 225.7C60.5 226.6 60.4 225.9 61.5 227.3C64.3 231.0 63.3 230.1 66.7 231.9C67.8 232.5 68.7 233.2 69.6 234.0C75.3 238.7 80.8 243.7 86.4 248.4C87.8 249.6 89.3 250.5 90.7 251.6C92.1 252.8 92.1 254.2 91.7 256.0C91.2 258.2 88.9 258.2 86.9 258.6C85.5 269.8 84.4 281.2 82.6 292.4C81.5 299.4 80.3 306.5 79.4 313.5C79.2 315.0 79.0 316.5 78.6 318.0C78.5 318.4 78.3 318.8 78.3 319.2C78.1 321.0 77.8 322.9 78.1 324.7C78.1 324.7 78.3 325.4 78.3 325.4C77.9 326.2 77.5 326.7 76.9 327.4C74.9 329.4 73.0 331.4 71.1 333.5C70.7 333.9 70.3 334.2 70.0 334.6C68.7 334.7 67.4 334.8 66.1 334.8C59.1 334.9 52.2 334.7 45.2 334.8C44.9 334.8 44.7 334.9 44.4 334.9C42.9 334.5 42.3 333.7 40.9 332.4C38.7 330.3 36.6 328.0 34.3 325.9C33.2 325.1 32.0 324.5 30.8 323.8C30.7 322.2 30.6 320.6 30.7 319.0C32.0 318.7 33.3 318.5 34.6 318.3C34.1 313.1 33.7 307.9 33.3 302.7C32.7 295.9 31.9 289.2 31.0 282.5C30.0 274.8 29.1 267.0 28.2 259.2C28.2 258.7 28.1 258.3 27.6 258.2C25.8 258.0 24.4 257.7 24.1 255.8C23.6 251.7 25.6 251.7 28.6 249.4C28.7 248.9 28.7 248.4 28.7 247.9C28.6 240.7 28.6 233.6 28.7 226.4C28.7 225.3 28.7 224.0 28.9 222.9C29.5 219.8 30.8 219.2 33.5 218.2C35.4 218.3 37.3 218.3 39.2 218.5C40.1 214.8 41.6 211.7 44.3 209.3Z"/><path fill="#F7DAAC" d="M34.4 260.6L57.6 260.7C57.6 263.4 57.6 266.0 57.5 268.7C57.4 275.0 57.5 281.4 57.3 287.7C57.3 291.3 57.3 294.9 57.2 298.4C57.2 298.4 57.2 299.3 57.2 299.4C57.0 304.5 56.8 309.7 56.6 314.8C53.0 314.8 49.4 314.8 45.8 315.0C45.4 315.1 45.0 315.0 44.6 315.0C43.0 315.1 41.4 315.2 39.8 315.3C39.7 313.4 39.7 311.6 39.5 309.8C38.2 297.6 36.5 285.6 35.3 273.4C35.3 273.4 35.2 272.6 35.2 272.6C34.9 268.6 34.4 264.6 34.4 260.6Z"/><path fill="#EFC690" d="M34.4 260.6L57.6 260.7C57.6 263.4 57.6 266.0 57.5 268.7C53.3 268.7 49.1 268.6 44.9 268.9C44.2 273.9 44.2 279.0 44.3 284.1C44.3 291.6 44.8 299.1 44.9 306.7C44.9 309.2 45.1 311.7 45.2 314.2C45.2 314.7 45.3 314.7 45.8 315.0C45.4 315.1 45.0 315.0 44.6 315.0C43.0 315.1 41.4 315.2 39.8 315.3C39.7 313.4 39.7 311.6 39.5 309.8C38.2 297.6 36.5 285.6 35.3 273.4C35.3 273.4 35.2 272.6 35.2 272.6C34.9 268.6 34.4 264.6 34.4 260.6Z"/><path fill="#F7DAAC" d="M63.3 260.7L81.8 260.9C80.9 267.2 80.0 273.4 79.0 279.7C78.9 280.3 78.8 281.0 78.6 281.6C78.5 282.1 78.4 282.7 78.4 283.3C77.1 293.8 75.9 304.4 74.3 314.9L62.8 314.9C62.7 314.4 62.7 313.9 62.7 313.4C62.7 302.9 63.0 292.3 63.2 281.7C63.2 281.7 63.2 280.2 63.2 280.2C63.2 279.9 63.2 279.6 63.2 279.2C63.2 275.6 63.2 272.0 63.3 268.3C63.3 265.8 63.3 263.3 63.3 260.7Z"/><path fill="#EFC690" d="M63.3 260.7L81.8 260.9C80.9 267.2 80.0 273.4 79.0 279.7C78.9 280.3 78.8 281.0 78.6 281.6C78.6 281.6 78.4 281.3 78.4 281.3C76.4 279.1 76.1 271.8 75.9 269.0L63.5 268.9C63.5 271.7 63.4 274.5 63.5 277.3C63.5 277.3 63.5 279.5 63.5 279.5C63.4 279.8 63.4 280.0 63.2 280.2C63.2 279.9 63.2 279.6 63.2 279.2C63.2 275.6 63.2 272.0 63.3 268.3C63.3 265.8 63.3 263.3 63.3 260.7Z"/><path class="rsky" fill="%SKY%" d="M44.2 221.7C44.3 221.3 44.4 220.8 44.5 220.4C45.1 218.0 48.7 213.2 51.2 212.7C52.3 212.4 52.9 214.8 53.0 215.5C53.6 218.1 53.9 220.7 54.5 223.3C54.7 224.2 54.9 225.1 55.2 225.9C51.4 227.7 50.5 229.6 47.5 232.4C46.5 233.3 45.6 234.2 44.4 234.9C43.9 235.5 43.4 236.3 42.8 235.2C41.2 232.3 42.0 226.4 43.2 223.5C43.5 222.6 43.5 222.4 44.2 221.7Z"/><path fill="#B4703E" d="M44.4 234.9C43.9 235.5 43.4 236.3 42.8 235.2C41.2 232.3 42.0 226.4 43.2 223.5C43.5 222.6 43.5 222.4 44.2 221.7C44.3 226.1 44.3 230.5 44.4 234.9Z"/><path fill="#7A5A44" d="M78.3 325.4C78.3 325.4 78.1 324.7 78.1 324.7C77.8 322.9 78.1 321.0 78.3 319.2C78.3 318.8 78.5 318.4 78.6 318.0C81.9 318.9 83.0 319.6 82.1 323.1C81.7 325.0 80.4 325.5 78.7 325.4C78.5 325.4 78.4 325.4 78.3 325.4Z"/></g><g class="rlamp" opacity="%LAMP%" fill="#FEEAB4"><g class="rflame"><circle cx="249" cy="1232" r="299" opacity=".18"/><circle cx="249" cy="1232" r="163" opacity=".3"/><rect x="147" y="1115" width="99" height="234" opacity=".85"/><rect x="269" y="1116" width="82" height="232" opacity=".85"/></g></g>` }
    }
  }
};

// Il disegno di una zona: o un disegno unico (art), o i suoi pezzi nella variante scelta (se non c'è, quella standard)
function roomArt(a){
  const R = ROOMS[a]; if (R.art) return R.art;
  const pick = (S.decor && S.decor[a]) || {};
  const w = weatherNow(), [sky, cloud, tree] = skyNow();
  return `<g transform="scale(${R.scale})">${R.layers.map(k => R.parts[k][pick[k]] || R.parts[k].standard).join("")}</g>`
    .replaceAll("%CLOUDS%", cloudsLayer(R, w)).replaceAll("%WEATHER%", weatherLayer(w, R.wbox)).replaceAll("%SUN%", sunNow())
    .replaceAll("%NIGHT%", (nightNow() * WEATHER[w].stars).toFixed(2))
    // sul balcone: la sera i tetti sfumano nel cielo e si accendono lucine e lanterna
    .replaceAll("%DUSK%", (nightNow() * .45).toFixed(2)).replaceAll("%LAMP%", nightNow().toFixed(2))
    .replaceAll("%SKY%", sky).replaceAll("%CLOUD%", cloud).replace(/%TREE(#\w+)%/g, (m, c) => treeTone(c, tree));
}
/* --- Il cielo fuori dalla finestra segue l'ora vera ---
   Tappe della giornata (ora: cielo, nuvole, alberi); tra una tappa e l'altra i colori sfumano.
   Stessa saturazione bassa del resto dell'illustrazione: di notte un blu polvere, non un nero. */
const SKY_KEYS = [
  [0,    "#3E4E73", "#7F89A3", "#5B6A63"],
  [5,    "#46577E", "#8891AA", "#5B6A63"],
  [6.5,  "#F3C9AE", "#FBEDE3", "#AEAA88"],
  [8,    "#C1DDEB", "#EDEDE2", "#A0AC88"],
  [16.5, "#C1DDEB", "#EDEDE2", "#A0AC88"],
  [18.5, "#F2B48F", "#FCE3D2", "#ABA47E"],
  [19.8, "#8F7FAE", "#C9BBD6", "#7C8077"],
  [21,   "#46577E", "#8891AA", "#5B6A63"],
  [24,   "#3E4E73", "#7F89A3", "#5B6A63"]
];
function skyNow(d = new Date()){
  const h = d.getHours() + d.getMinutes() / 60;
  let i = 1; while (i < SKY_KEYS.length - 1 && SKY_KEYS[i][0] <= h) i++;
  const a = SKY_KEYS[i - 1], b = SKY_KEYS[i], u = (h - a[0]) / (b[0] - a[0]);
  const mix = (x, y) => "#" + [1, 3, 5].map(j => Math.round(parseInt(x.substr(j, 2), 16) * (1 - u) + parseInt(y.substr(j, 2), 16) * u).toString(16).padStart(2, "0")).join("");
  const out = [1, 2, 3].map(k => mix(a[k], b[k]));
  // col brutto tempo cielo e nuvole virano verso il grigio (più o meno a seconda del tempo)
  const W = WEATHER[weatherNow(d)];
  if (W.grey) { const g = (x, c, k) => "#" + [1, 3, 5].map(j => Math.round(parseInt(x.substr(j, 2), 16) * (1 - k) + parseInt(c.substr(j, 2), 16) * k).toString(16).padStart(2, "0")).join("");
    out[0] = g(out[0], W.tone || "#A3ADB5", W.grey); out[1] = g(out[1], "#B9BEC2", W.grey * .8); }
  return out;
}
// Gli alberi hanno tanti verdi: quello delle tappe è il verde di mezzo, e ogni altro si scurisce o si scalda quanto lui rispetto a mezzogiorno
const NOON_TREE = SKY_KEYS.find(k => k[0] === 8)[3];
const treeTone = (c, now) => "#" + [1, 3, 5].map(j => { const v = x => parseInt(x.substr(j, 2), 16);
  return Math.min(255, Math.round(v(c) * v(now) / v(NOON_TREE))).toString(16).padStart(2, "0"); }).join("");
// Il sole, e la luce che fa su muro e pavimento: c'è di giorno e col sereno, si spegne con la sera e col brutto tempo
const sunNow = d => ((1 - nightNow(d)) * WEATHER[weatherNow(d)].stars).toFixed(2);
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
// Pioggia, neve, lampi e nebbia: disegnati davanti agli alberi, solo dentro i vetri (vedi #rwinclip)
/* ===== Cielo animato: nuvole, pioggia, neve, lampi, nebbia =====
   Tutto è in tre "profondità" (lontano, medio, vicino): le cose lontane sono più piccole, più chiare e più lente.
   È quello che dà profondità a un cielo disegnato (parallasse).
   Ogni strato si ripete in un giro perfetto: il disegno è ripetuto due volte, a una distanza esatta (il "periodo"),
   e l'animazione lo sposta proprio di quel periodo. Quando ricomincia, la seconda copia è dove stava la prima:
   l'occhio non vede nessuno stacco. Prima il periodo era fisso (pensato per la finestra di casa) e sul balcone,
   che ha un cielo più grande, le cose si interrompevano a metà.
   Le posizioni sono "a caso ma fisse" (wRng con un seme): niente righe diagonali ripetute, e niente salti
   quando la stanza si ridisegna. Il ritardo negativo (-orologio % durata) fa ripartire ogni strato da dove era. */
function wRng(seed){ let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const wDelay = dur => `-${(Date.now() / 1000 % dur).toFixed(2)}s`;

// Una nuvola: da 3 a 5 gobbe tonde (quella centrale più alta) su una base piatta. Ogni nuvola è diversa.
function cloudShape(rnd){
  const n = 3 + Math.floor(rnd() * 3), w = 240 + rnd() * 300, step = w / (n - 1);
  let c = "";
  for (let k = 0; k < n; k++) { const mid = 1 - Math.abs(k / (n - 1) - .5) * 2;   // 1 al centro, 0 ai bordi
    const r = 45 + mid * (45 + rnd() * 40) + rnd() * 20; c += `<circle cx="${(k * step - w / 2).toFixed(0)}" cy="${(-r * .55).toFixed(0)}" r="${r.toFixed(0)}"/>`; }
  return { svg: c + `<rect x="${(-w / 2 - 50).toFixed(0)}" y="-30" width="${(w + 100).toFixed(0)}" height="60" rx="30"/>`, w: w + 260 };
}
// Tre strati di nuvole. Più nuvole quando il tempo è coperto. Il colore (%CLOUD%) segue l'ora come prima.
function cloudsLayer(R, w){
  const b = R.wbox, W = b.x1 - b.x0, [ya, yb] = R.cband || [b.y0 + b.h * .12, b.y0 + b.h * .72];
  const more = WEATHER[w].more ? 1.4 : 1, rnd = wRng(R.h * 7 + 11), big = R.cscale || 1;   // cscale: nuvole più grandi dove il cielo è grande
  const LAYERS = [ { s:.55, o:.55, v:6,  n:2, y:[0, .45] }, { s:.8, o:.8, v:11, n:1.5, y:[.15, .75] }, { s:1.05, o:1, v:17, n:1, y:[.35, 1] } ];
  return LAYERS.map((L, li) => {
    const P = Math.round(W + 900 * big), count = Math.max(1, Math.round(L.n * more * W / 1560 / big));
    let one = "";
    for (let k = 0; k < count; k++) {   // sparse sul periodo, un po' a caso ma senza ammucchiarsi
      const x = b.x0 + (k + .15 + rnd() * .7) * P / count, y = ya + (yb - ya) * (L.y[0] + rnd() * (L.y[1] - L.y[0])), sh = cloudShape(rnd);
      one += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${(L.s * big * (.85 + rnd() * .3)).toFixed(2)})">${sh.svg}</g>`;
    }
    const dur = P / L.v;
    return `<g class="rcloud" fill="%CLOUD%" opacity="${L.o}"><g class="rclouds" style="--px:${P}px;animation-duration:${dur.toFixed(0)}s;animation-delay:${wDelay(dur)}">${one}<g transform="translate(-${P} 0)">${one}</g></g></g>`;
  }).join("");
}

// Pioggia, neve, lampi e nebbia nel riquadro di cielo della scena (wbox). In casa è la finestra: il resto lo taglia #rwinclip
function weatherLayer(w, { x0: X0, x1: X1, y0: Y0, h: H }){
  const W = X1 - X0;
  const rnd = wRng(Math.round(W + H) + w.length * 101);
  if (w === "pioggia" || w === "temporale") {
    const storm = w === "temporale";
    // lontano: gocce corte, sottili, chiare e lente; vicino: lunghe, spesse e veloci
    const LAYERS = [ { len:55, sw:4, o:.35, t:1.25, n:34 }, { len:85, sw:6, o:.55, t:.9, n:26 }, { len:125, sw:9, o:.75, t:.62, n:14 } ];
    const rain = LAYERS.map(L => {
      const dur = L.t * (storm ? .75 : 1), P = H + L.len, dx = Math.round(P * .2);   // pioggia un po' obliqua
      const n = Math.round(L.n * (storm ? 1.5 : 1) * W / 1560);
      let d = "";
      for (let k = 0; k < n; k++) { const x = X0 + rnd() * (W + dx), y = Y0 - L.len + rnd() * P, l = L.len * (.75 + rnd() * .5); d += `M${x.toFixed(0)} ${y.toFixed(0)}l${(-l * .2).toFixed(0)} ${l.toFixed(0)}`; }
      const path = `<path d="${d}" stroke="#E6EEF2" stroke-width="${L.sw}" stroke-linecap="round" opacity="${L.o}"/>`;
      return `<g class="rrain" style="--dx:-${dx}px;--dy:${P}px;animation-duration:${dur.toFixed(2)}s;animation-delay:${wDelay(dur)}">${path}<g transform="translate(${dx} -${P})">${path}</g></g>`;
    }).join("");
    // lampi: due eventi irregolari in un giro di 23 secondi (uno doppio), non un metronomo
    const flash = storm ? `<g class="rflash" style="animation-delay:${wDelay(23)}" fill="#FFFFFF"><rect x="${X0}" y="${Y0}" width="${W}" height="${H}"/></g>` : "";
    return rain + flash;
  }
  if (w === "neve") {
    // ogni fiocco ondeggia per conto suo (durata e fase diverse); lo strato intero scende in un giro esatto
    const LAYERS = [ { r:[5, 8], o:.6, t:22, n:30 }, { r:[9, 13], o:.85, t:15, n:22 }, { r:[14, 19], o:1, t:10, n:10 } ];
    return LAYERS.map(L => {
      const n = Math.round(L.n * W / 1560), P = H + 40;
      let f = "";
      for (let k = 0; k < n; k++) { const sw = (18 + rnd() * 30).toFixed(0), sd = (2.8 + rnd() * 3.5).toFixed(1);
        f += `<circle class="rflk" style="--sw:${sw}px;animation-duration:${sd}s;animation-delay:-${(rnd() * sd).toFixed(1)}s" cx="${(X0 + rnd() * W).toFixed(0)}" cy="${(Y0 - 20 + rnd() * P).toFixed(0)}" r="${(L.r[0] + rnd() * (L.r[1] - L.r[0])).toFixed(1)}"/>`; }
      return `<g class="rsnow" fill="#FBFBF7" opacity="${L.o}" style="--dy:${P}px;animation-duration:${L.t}s;animation-delay:${wDelay(L.t)}">${f}<g transform="translate(0 -${P})">${f}</g></g>`;
    }).join("");
  }
  if (w === "nebbia") {
    // banchi di nebbia morbidi: ellissi sfumate (gradiente radiale, niente bordi netti) che scorrono piano
    // in direzioni opposte, sopra un velo fermo. Niente filtri di sfocatura: sui telefoni costano troppo.
    const band = (y, h, o, dir, dur) => { const P = W + 1200;
      let one = ""; for (let k = 0; k < 4; k++) { const cx = X0 + (k + .5) * P / 4 + (rnd() - .5) * 200, rx = P / 4 * (.8 + rnd() * .5), ry = h * (.7 + rnd() * .5);
        one += `<ellipse cx="${cx.toFixed(0)}" cy="${(y + (rnd() - .5) * h * .4).toFixed(0)}" rx="${rx.toFixed(0)}" ry="${ry.toFixed(0)}"/>`; }
      return `<g class="rfog" fill="url(#rfogR)" opacity="${o}" style="--px:${dir * P}px;animation-duration:${dur}s;animation-delay:${wDelay(dur)}">${one}<g transform="translate(${-dir * P} 0)">${one}</g></g>`; };
    return `<defs><radialGradient id="rfogR"><stop offset="0" stop-color="#F1EFE6" stop-opacity=".95"/><stop offset=".6" stop-color="#F1EFE6" stop-opacity=".55"/><stop offset="1" stop-color="#F1EFE6" stop-opacity="0"/></radialGradient></defs>
      <rect x="${X0}" y="${Y0}" width="${W}" height="${H}" fill="#F1EFE6" opacity=".2"/>${band(Y0 + H * .45, H * .18, .55, 1, 110)}${band(Y0 + H * .72, H * .24, .7, -1, 150)}`;
  }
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
  lastWeather = w; const [sky, cloud, tree] = skyNow();
  document.querySelectorAll(".rnight").forEach(el => el.setAttribute("opacity", (nightNow() * WEATHER[w].stars).toFixed(2)));
  document.querySelectorAll(".rdusk").forEach(el => el.setAttribute("opacity", (nightNow() * .45).toFixed(2)));
  document.querySelectorAll(".rlamp").forEach(el => el.setAttribute("opacity", nightNow().toFixed(2)));
  document.querySelectorAll(".rsun").forEach(el => el.setAttribute("opacity", sunNow()));
  document.querySelectorAll(".rtree").forEach(el => el.setAttribute("fill", treeTone(el.dataset.c, tree)));
  [[".rsky", sky], [".rcloud", cloud]].forEach(([q, c]) => document.querySelectorAll(q).forEach(el => el.setAttribute("fill", c))); }, 60000);
let roomArea = "casa", sheetPlant = null, sheetFresh = false, pickSpot = null, roomDrag = null, roomNoClick = false;
// Nuova pianta: tocchi il bottone, scegli la pianta (placePlant), poi il posto (placeMode: si accendono solo i posti dove lei può stare)
let placeMode = false, placePlant = null;
// Dove può andare la pianta id nella zona a: se c'è un posto libero, tutti i posti vuoti (non i ganci, che sono del vaso appeso);
// se ci sta in balconiera, anche le metà libere delle balconiere già appoggiate (lì la seconda pianta non occupa un posto)
function placeSpots(a, id){
  const R = ROOMS[a]; if (a === "balcone" && !balconyOpen()) return [];
  ensureSpots(a);
  const taken = new Set(S.garden.filter(g => g.area === a && Number.isInteger(g.spot)).map(g => g.spot));
  const box = a === "balcone" && (!id || potFits("balconiera", id))
    ? R.spots.map((sp, k) => k).filter(k => R.spots[k].box !== undefined && !taken.has(k) && halvesOf(R, R.spots[k].box).some(j => taken.has(j))) : [];
  const normal = freeSlots(a) > 0 ? R.order.filter(k => !taken.has(k) && !R.spots[k].hang && !clash(R, k, taken)) : [];
  return [...box, ...normal];
}
const pct = (v, of) => (v / of * 100).toFixed(2) + "%";

// Ogni pianta della zona ha un posto suo (g.spot): chi non ce l'ha (piante vecchie o appena piantate) prende il primo libero.
// I ganci (posti con "hang") sono solo per le piante nel vaso appeso. Chi ha il vaso appeso va su un gancio libero, se c'è.
const hangs = g => g.pot === "appeso";
// In balconiera: solo sul balcone (si aggancia al muretto). Le sue piante stanno sulle metà (box), le altre mai.
const inBox = g => g.pot === "balconiera" && g.area === "balcone";
const spotOk = (g, sp) => !!sp && (!sp.hang || hangs(g)) && (sp.box === undefined ? !inBox(g) : inBox(g));
const halvesOf = (R, k) => R.spots.map((s, j) => s.box === k ? j : -1).filter(j => j >= 0);
// posto k in conflitto con quelli già presi: una metà di balconiera e il vaso normale sullo stesso posto del muretto si escludono
const clash = (R, k, taken) => { const sp = R.spots[k]; return sp.box !== undefined ? taken.has(sp.box) : halvesOf(R, k).some(j => taken.has(j)); };
// metà libere per una pianta in balconiera: prima quelle accanto a una pianta (si riempie la balconiera che c'è già),
// poi le balconiere nuove, nell'ordine dei posti del muretto
const boxOrder = (R, taken) => R.spots.map((s, k) => k).filter(k => R.spots[k].box !== undefined)
  .sort((a, b) => { const full = k => halvesOf(R, R.spots[k].box).some(j => taken.has(j)) ? 0 : 1;
    return full(a) - full(b) || R.order.indexOf(R.spots[a].box) - R.order.indexOf(R.spots[b].box) || a - b; });
function ensureSpots(a){
  const R = ROOMS[a], used = new Set();
  // in casa la balconiera non si appende da nessuna parte: chi l'aveva (salvataggi vecchi) torna nel vaso di base
  if (a === "casa") S.garden.forEach(g => { if (g.area === "casa" && g.pot === "balconiera") g.pot = null; });
  const ok = (g, k) => spotOk(g, R.spots[k]) && !used.has(k) && !clash(R, k, used);
  S.garden.forEach(g => { if (g.area !== a) return;
    if (Number.isInteger(g.spot) && ok(g, g.spot)) used.add(g.spot); else g.spot = null; });
  // vaso appeso appoggiato su una mensola, con un gancio libero: lo appendiamo
  S.garden.forEach(g => { if (g.area !== a || g.spot === null || !hangs(g) || R.spots[g.spot].hang) return;
    const k = R.order.find(k => R.spots[k].hang && !used.has(k)); if (k !== undefined) { used.delete(g.spot); g.spot = k; used.add(k); } });
  S.garden.forEach(g => { if (g.area !== a || g.spot !== null) return;
    let free = (inBox(g) ? boxOrder(R, used) : R.order).filter(k => ok(g, k));
    // balconiera senza più posto sul muretto (non dovrebbe succedere: la scelta del vaso lo controlla): torna nel vaso di base
    if (inBox(g) && !free.length) { g.pot = null; free = R.order.filter(k => ok(g, k)); }
    const k = hangs(g) ? (free.find(k => R.spots[k].hang) ?? free[0]) : free[0];
    if (k !== undefined) { g.spot = k; used.add(k); } });
}
// C'è una metà di balconiera libera per la pianta g (lei esclusa)? Serve alla scelta del vaso.
function boxRoomFor(g){
  const R = ROOMS.balcone, taken = new Set(S.garden.filter(o => o !== g && o.area === "balcone" && Number.isInteger(o.spot)).map(o => o.spot));
  return R.spots.some((sp, k) => sp.box !== undefined && !taken.has(k) && !clash(R, k, taken));
}

const onFloor = (sp, H) => ["tappeto", "sgabello", "pavimento"].includes(sp.on) || (!sp.on && sp.y > H * .85);   // a terra o su un piano tondo: impronta ovale
function roomPot(g, i, sp, H){
  const st = plantState(g);
  const flag = !g.dead && g.em ? `<span class="rflag em" aria-hidden="true">!</span>`
    : !g.dead && (st === "assetata" || st === "appassita") ? `<span class="rflag dry" aria-hidden="true">${ILL.drop}</span>` : "";
  return `<button class="rpot" data-rp="${i}" style="left:${pct(sp.x, ROOM_W)};top:${pct(sp.y, H)};width:${pct(sp.w, ROOM_W)}" aria-label="${esc(nameOf(g))}, ${g.dead ? "morta" : st}">${plantSVG(g.plant, 100, st, g.dead ? "adulta" : stageOf(g), potOf(g), sp.box !== undefined)}${flag}</button>`;
}

function renderRoom(){
  const a = roomArea, R = ROOMS[a];
  const open = a === "casa" || balconyOpen();
  if (open) ensureSpots(a);
  const busy = new Map(); S.garden.forEach((g, i) => { if (g.area === a && Number.isInteger(g.spot) && R.spots[g.spot]) busy.set(g.spot, i); });
  // il "+" compare solo su tanti posti quanti sono i posti ancora piantabili, nell'ordine preferito
  const nFree = open ? Math.max(0, slotsOf(a) - inArea(a)) : 0;
  const taken = new Set(busy.keys());
  // posti accesi: con una pianta scelta, solo quelli dove lei può stare; senza, servono solo a sapere se mostrare il bottone
  const plusAt = new Set(open ? placeSpots(a, placeMode ? placePlant : null) : []);
  // i segni dei posti: "+" dove puoi piantare (se hai posti liberi), un'ombra dove puoi appoggiare durante il trascinamento
  // I posti appesi si segnano con un cerchio tratteggiato sopra il gancio (non all'altezza del vaso): visibile quando il gancio è libero
  const HOOK_D = 28, hookY = sp => sp.hang - 8;
  const marks = R.spots.map((sp, k) => {
    if (sp.hang) return `<span class="rspot hook${busy.has(k) ? " taken" : ""}" data-spot="${k}" style="left:${pct(sp.x, ROOM_W)};top:${pct(hookY(sp), R.h)};width:${pct(HOOK_D, ROOM_W)}"></span>`;
    // forma: ellisse a terra (tappeto, pavimento, sgabello), rettangolo su davanzale e mensole; i ganci sono cerchi
    const shape = onFloor(sp, R.h) ? "ell" : "rect";
    const pos = `left:${pct(sp.x, ROOM_W)};top:${pct(sp.y, R.h)};width:${pct(sp.w * .8, ROOM_W)};height:0;padding-bottom:${pct(sp.w * .2, ROOM_W)}`;
    return `<span class="rspot ${shape}${busy.has(k) || clash(R, k, taken) ? " taken" : ""}" data-spot="${k}" style="${pos}"></span>`; }).join("");
  // Il disegno del vaso appeso ha già i suoi cordini, che si uniscono in cima (y 1 su 132): dal gancio a lì scende un cordino solo
  const strings = open ? [...busy.keys()].map(k => R.spots[k]).filter(sp => sp && sp.hang).map(sp => {
    const top = sp.y - sp.w * 1.1 * (.962 - 1 / 132);
    return `<path d="M${sp.x} ${sp.hang}V${top.toFixed(1)}" stroke="#b08968" stroke-width="1.2"/><circle cx="${sp.x}" cy="${sp.hang + 1.5}" r="2" fill="#b08968"/>`; }).join("") : "";
  // Sul tappeto ogni vaso ha la sua ombra (solo dove c'è una pianta): la disegniamo sotto i vasi, dentro l'illustrazione
  const shadows = open ? [...busy.entries()].filter(([k]) => R.spots[k] && ["tappeto", "pavimento", "sgabello", "panchetta", "tavolino"].includes(R.spots[k].on)).map(([k, i]) => { const sp = R.spots[k];
    return `<ellipse class="rshadow" data-i="${i}" cx="${sp.x}" cy="${sp.y - 1}" rx="${(sp.w * .3).toFixed(1)}" ry="${(sp.w * .075).toFixed(1)}" fill="${sp.on === "tappeto" ? R.rugShade : "#A9672F"}" opacity=".3"/>`; }).join("") : "";
  // Le balconiere: una per ogni posto del muretto con almeno una metà occupata. I ganci passano sopra il bordo del muretto
  // (y 273), la cassetta pende davanti; le piante ci stanno dentro senza vaso (roomPot le disegna "nude").
  // Le balconiere: una per ogni posto del muretto con almeno una metà occupata, appoggiata sul muretto (fondo a y 276).
  // Le piante ci stanno dentro senza vaso (roomPot le disegna "nude").
  const boxes = open ? R.spots.map((sp, k) => halvesOf(R, k).some(j => busy.has(j)) ? balconieraArt(sp.x, sp.y, 84) : "").join("") : "";
  const pots = open ? [...busy.entries()].map(([k, i]) => roomPot(S.garden[i], i, R.spots[k], R.h)).join("") : "";
  // Segnaposto del trascinamento: la sagoma della pianta che ci starebbe, in piedi sul suo piano.
  // Tre tipi: sul davanzale e sulle mensole poggia e basta, a terra (tappeto, sgabello, pavimento) ha anche un'impronta,
  // sul gancio è appesa con un cordino. Il cordino è lungo quanto serve per arrivare al gancio (--str, in % dell'altezza della sagoma).
  const ghosts = open ? R.spots.map((sp, k) => {
    const kind = sp.hang ? "hang" : onFloor(sp, R.h) ? "floor" : "shelf";
    const gh = sp.w * 1.02, str = sp.hang ? Math.max(0, sp.y - gh - sp.hang) / gh * 100 : 0;
    const style = `left:${pct(sp.x, ROOM_W)};top:${pct(sp.y, R.h)};width:${pct(sp.w * .78, ROOM_W)}${sp.hang ? `;--str:${str.toFixed(1)}%` : ""}`;
    // scegliendo il posto per una pianta nuova, i posti liberi diventano bottoni: tocchi la sagoma e scegli la pianta
    if (placeMode && plusAt.has(k)) return `<button class="rghost ${kind} pick" data-plant-spot="${k}" style="${style}" aria-label="Pianta qui"></button>`;
    return `<span class="rghost ${kind}" data-spot="${k}" style="${style}"></span>`; }).join("") : "";
  // Due bottoni flottanti sull'illustrazione: in alto a destra il taccuino (elenco delle piante, in un foglio dal basso),
  // in basso a destra la porta per passare dall'altra zona ("Esci in balcone" / "Rientra in casa")
  const go = a === "casa" ? ["balcone", "Esci in balcone"] : ["casa", "Rientra in casa"];
  // Al posto dei "+" sparsi sull'illustrazione: un bottone solo, in basso, quando c'è un posto dove piantare.
  // Lo tocchi, si accendono i posti liberi, scegli dove e poi quale pianta.
  if (!open || !plusAt.size) { placeMode = false; placePlant = null; }
  const cta = !open || !plusAt.size ? "" : placeMode
    ? `<div class="rplace" role="status"><span><b>${esc(PLANTS[placePlant].name)}</b>: scegli il posto</span><button class="rplace-x" data-placecancel="1">Annulla</button></div>`
    : `<button class="rcta" data-placestart="1">${SPROUT_CTA}Nuova pianta</button>`;
  const fabs = `<button class="rfab rbook" data-openlist="1" aria-label="Elenco delle piante">${NOTEBOOK}</button>
      <button class="rfab rdoor" data-room="${go[0]}" aria-label="${go[1]}">${a === "casa" ? DOOR : DOOR_OPEN}</button>${cta}`;
  // Balcone non ancora sbloccato: al posto dell'illustrazione, la stessa scheda "chiusa" dell'elenco
  if (!open) return `<div class="rwrap building" id="rwrap">${BUILDING}${fabs}</div>
    ${sheetHTML()}${listSheetHTML()}`;
  return `<div class="rwrap${R.wide ? " wide" : ""}" id="rwrap"><div class="room${placeMode ? " placing" : ""}" id="room" data-area="${a}" style="aspect-ratio:${ROOM_W}/${R.h}"><svg class="rart" viewBox="0 0 ${ROOM_W} ${R.h}" preserveAspectRatio="none" aria-hidden="true">${roomArt(a)}${shadows}${strings}${boxes}</svg>${ghosts}${marks}${pots}</div>
      ${fabs}</div>
    ${sheetHTML()}${listSheetHTML()}`;
}
// germoglio del bottone "Nuova pianta"
const SPROUT_CTA = `<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21v-8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M12 13C12 8.5 8.5 6 4 6.5 4 11 7.5 13.5 12 13z" fill="currentColor"/><path d="M12 11c0-4 3-6.5 8-6 0 4.5-3.5 6.5-8 6z" fill="currentColor" opacity=".75"/></svg>`;
// (esportata anche per l'intestazione della serra)
const NOTEBOOK = `<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="15" height="18" rx="2.5" fill="#E9A35E"/><rect x="5" y="3" width="4" height="18" rx="2" fill="#C97F3E"/><rect x="11" y="8" width="6" height="2" rx="1" fill="#fff"/><rect x="11" y="12" width="5" height="2" rx="1" fill="#fff" opacity=".8"/><circle cx="4.5" cy="7.5" r="1.4" fill="#173B26"/><circle cx="4.5" cy="12" r="1.4" fill="#173B26"/><circle cx="4.5" cy="16.5" r="1.4" fill="#173B26"/></svg>`;
const BUILDING = `<div class="slot locked wide">${IC("lock").replace("<svg", '<svg width="34" height="34"')}<b>La porta del balcone è bloccata</b><span class="line">Il padrone di casa dice che è sempre stata così. Si apre quando finisci la zona ${ZONES[0].title}.</span></div>`;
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
// Il colore del menu in serra: quello del pavimento della stanza, un po' più scuro (come Finch col suo beige).
// render() lo imposta PRIMA di disegnare il menu, così cambiando stanza non passa per il grigio (era il lampo bianco).
function roomNavColor(a){
  if (a === "balcone" && !balconyOpen()) return null;
  const l = (ROOMS[a].floor || ["#E6AF76", "#DF9E65"])[1];
  return "#" + [1, 3, 5].map(j => Math.round(parseInt(l.substr(j, 2), 16) * .93).toString(16).padStart(2, "0")).join("");
}
function fitRoom(){
  const w = document.getElementById("rwrap"), room = document.getElementById("room"); if (!w) return;
  // A tutto schermo: il contenitore è fisso e copre tutto lo schermo, menu compreso (che ci galleggia sopra).
  // Il disegno parte sotto il titolo; sopra continua il muro (o il cielo, sul balcone), sotto continua il pavimento.
  // navTop: dove comincia il menu, misurato dal fondo dello schermo (comprende il margine sotto e la zona della barra di iPhone)
  const nav = document.querySelector("nav.tabs"), navTop = nav ? innerHeight - nav.getBoundingClientRect().top : 0, navH = navTop;
  const head = document.querySelector(".serrafull .hbox"), headB = head ? head.getBoundingClientRect().bottom : 70;
  document.documentElement.style.setProperty("--navspace", (navTop + 16) + "px");   // la porta sta 16px sopra il menu
  if (w.classList.contains("building")) { document.documentElement.style.removeProperty("--navbg"); return; }
  const W = w.clientWidth, H = innerHeight, R = ROOMS[roomArea], top = Math.round(headB + 10);
  // Il tappeto (fino a y 525 del disegno) deve restare tutto sopra il menu; se non ci sta, il disegno si rimpicciolisce
  const SEE = 525, room_h = W * SEE / ROOM_W, free = H - top - navH - 10;
  const width = room_h > free ? free * ROOM_W / SEE : W;
  room.style.width = width + "px"; room.style.margin = `${top}px auto 0`;
  const k = width / ROOM_W, rh = R.h * k, p = 28 * k, [f, l] = R.floor || ["#E6AF76", "#DF9E65"];
  // il colore sopra il disegno: il muro in casa, il cielo di quest'ora sul balcone
  const up = R.wall || skyNow()[0];
  w.style.backgroundColor = f;
  // il menu prende il colore del pavimento su cui galleggia, un po' più scuro (come Finch col suo beige)
  document.documentElement.style.setProperty("--navbg", roomNavColor(roomArea));
  // disegno largo: muro e assi vanno già oltre i bordi da soli; il fondo serve solo a dare il colore alla barra di stato
  if (R.wide) { w.style.background = `linear-gradient(${up}, ${f})`; return; }
  w.style.backgroundImage = `linear-gradient(${up}, ${up}), repeating-linear-gradient(to bottom, ${f} 0 ${(p - 1.3 * k).toFixed(1)}px, ${l} ${(p - 1.3 * k).toFixed(1)}px ${p.toFixed(1)}px)`;
  w.style.backgroundSize = `100% ${top + 2}px, 100% 100%`;
  w.style.backgroundRepeat = "no-repeat, repeat";
  w.style.backgroundPosition = `0 0, 0 ${(top + rh + 12.3 * k).toFixed(1)}px`;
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
  if (t.dataset.room) { goRoom(t.dataset.room); return true; }
  if (t.dataset.placestart) { sheetPlant = null; pickSpot = null; openPicker(roomArea, true); return true; }
  if (t.dataset.placecancel) { placeMode = false; placePlant = null; render(); return true; }
  if (t.dataset.openlist) { sfx("page"); listOpen = true; listFresh = true; sheetPlant = null; render(); return true; }
  if (t.dataset.sheetclose) { sheetPlant = null; listOpen = false; render(); return true; }
  if (t.dataset.rp !== undefined) { if (roomNoClick) { roomNoClick = false; return true; } tipMove(); if (document.querySelector(".coach.live")) return true;   // la prova del trascinamento viene prima della scheda
    sfx("leaf"); sheetPlant = +t.dataset.rp; sheetFresh = true; render(); return true; }
  if (t.dataset.plantSpot !== undefined) { const id = placePlant; placeMode = false; placePlant = null; sowAt(id, roomArea, +t.dataset.plantSpot); return true; }
  return false;
}

/* --- Trascinare un vaso: tieni premuto ~0,4 s, si solleva, lo porti su un altro posto --- */
const roomRoot = document.getElementById("app");

/* --- Cambiare zona: con la porta o con uno swipe ---
   Swipe verso sinistra: esci in balcone; verso destra: rientri in casa (il balcone sta a destra della casa).
   Solo gesti orizzontali e decisi, così non si confonde con lo scorrimento, col trascinare un vaso o con l'annaffiare
   (che è un tieni premuto fermo). dir: da che lato entra la scena nuova. */
function goRoom(a, dir){
  if (a === roomArea) return;
  sfx("door"); roomArea = a; sheetPlant = null; placeMode = false; placePlant = null; render();
  if (dir) document.querySelector("#room, #rwrap.building > .slot")?.classList.add("from-" + dir);   // anche il balcone in costruzione
}
let roomSwipe = null;
roomRoot.addEventListener("touchstart", e => {
  roomSwipe = tab === "serra" && e.touches.length === 1 && e.target.closest("#rwrap") && !placeMode && !document.querySelector(".modal, .rsheet")
    ? { x: e.touches[0].clientX, y: e.touches[0].clientY, t: performance.now() } : null;
}, { passive: true });
roomRoot.addEventListener("touchend", e => {
  const s = roomSwipe; roomSwipe = null; if (!s || roomDrag) return;
  const dx = e.changedTouches[0].clientX - s.x, dy = e.changedTouches[0].clientY - s.y;
  if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5 || performance.now() - s.t > 700) return;
  if (dx < 0 && roomArea === "casa") goRoom("balcone", "r");
  else if (dx > 0 && roomArea === "balcone") goRoom("casa", "l");
}, { passive: true });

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
        // i posti presi dagli altri (né questa pianta né quella con cui si scambierebbe): una balconiera non può finire su un vaso
        const rest = new Set(S.garden.filter(o => o !== g && o !== other && o.area === g.area && Number.isInteger(o.spot)).map(o => o.spot));
        s.classList.toggle("ok", k !== g.spot && spotOk(g, sp) && !clash(R, k, rest) && (!other || (spotOk(other, R.spots[g.spot]) && !clash(R, g.spot, new Set([...rest, k]))))); });
      room.querySelectorAll(".rghost").forEach(gh => gh.classList.toggle("ok", !!room.querySelector(`.rspot.ok[data-spot="${gh.dataset.spot}"]`)));
      room.classList.add("dragging");
      try { el.setPointerCapture(roomDrag.id); } catch (err) {} navigator.vibrate?.(12); sfx("lift"); swayStart(roomDrag);
      tutLift(); }, 400) };   // la prova del tutorial: il fumetto si toglie di mezzo (js/consigli.js)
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
  if (best !== roomDrag.target && best !== null) { navigator.vibrate?.(8); sfx("hover"); }   // entri in un posto: un piccolo tic
  roomDrag.target = best;
  roomDrag.room.querySelectorAll(".rspot, .rghost").forEach(s => s.classList.toggle("over", +s.dataset.spot === best));
});
const roomDrop = () => {
  if (!roomDrag) return; clearTimeout(roomDrag.t);
  const d = roomDrag; roomDrag = null;
  if (!d.on) return;
  sfx("place");   // il "tuc" del vaso posato (anche se torna al suo posto: lo hai comunque appoggiato)
  roomNoClick = true; setTimeout(() => { roomNoClick = false; }, 350);
  const g = S.garden[d.i], from = g.spot;
  if (d.target !== null && d.target !== g.spot) {
    const other = S.garden.find(o => o !== g && o.area === g.area && o.spot === d.target);
    if (other && !spotOk(other, ROOMS[roomArea].spots[g.spot])) { render(); toast(`Sui ganci vanno solo i vasi appesi: ${nameOf(other)} resta dov’è.`); return; }
    if (other) other.spot = g.spot;   // posto occupato: si scambiano
    g.spot = d.target; save();
  }
  const moved = g.spot !== from;
  render();
  // appoggiato: il vaso si assesta (un piccolo schiacciamento) e le foglie oscillano un'ultima volta
  document.querySelector(`#room .rpot[data-rp="${d.i}"]`)?.classList.add("settle");
  tutDrop(moved);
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
