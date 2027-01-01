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
      { x:58,  y:127, w:66, hang:50, on:"ganci" }, { x:166, y:150, w:66, hang:51, on:"ganci" },   // appesi: il secondo ha il filo più lungo; larghi 66 perché il vaso appeso è piccolo nel suo riquadro
      { x:316, y:132, w:50, on:"mensole" },                              // mensola alta, a destra
      { x:38,  y:245, w:62, on:"finestra" }, { x:104, y:245, w:62, on:"finestra" },   // davanzale
      { x:246, y:132, w:50, on:"mensole" },                              // mensola alta, a sinistra
      { x:170, y:245, w:62, on:"finestra" },                             // davanzale, terzo posto
      { x:246, y:198, w:50, on:"mensole" }, { x:316, y:198, w:50, on:"mensole" },   // mensola bassa
      { x:181, y:316, w:64, on:"sgabello" },                             // sgabello
      { x:85,  y:462, w:96, on:"tappeto" }, { x:275, y:462, w:96, on:"tappeto" },   // sul tappeto, simmetriche rispetto al suo centro
      { x:106, y:404, w:62, on:"pavimento" }, { x:256, y:404, w:62, on:"pavimento" }   // per terra, ai lati dello sgabello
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
    floor: ["#EDAE67", "#E09F5B"],
    // Stesse coordinate della casa (larghezza 3559), così cielo e meteo funzionano allo stesso modo.
    // Gli indici dei posti restano quelli del vecchio balcone (i salvataggi ricordano il numero): 0-2 ganci, 3-5 muretto,
    // 6-9 panchetta (alto, alto, basso, basso), 10 tavolino, 11-12 a terra, 13 muretto (aggiunto dopo).
    spots: [
      { x:75.0, y:144, w:72, hang:57.8, on:"ganci" }, { x:178.5, y:172, w:72, hang:57.7, on:"ganci" }, { x:282.6, y:155, w:72, hang:57.9, on:"ganci" },   // appesi alla pergola
      { x:48, y:276, w:62, on:"muretto" }, { x:136, y:276, w:62, on:"muretto" }, { x:312, y:276, w:62, on:"muretto" },   // sul bordo del muretto (il quarto è il 13)
      { x:52, y:332, w:46, on:"panchetta" }, { x:100, y:332, w:46, on:"panchetta" },   // panchetta, gradino alto
      { x:52, y:384, w:46, on:"panchetta" }, { x:100, y:384, w:46, on:"panchetta" },   // panchetta, gradino basso
      { x:260, y:317, w:56, on:"tavolino" },                                            // tavolino
      { x:108, y:510, w:96, on:"tappeto" }, { x:252, y:510, w:96, on:"tappeto" },
      { x:224, y:276, w:62, on:"muretto" },  // 11-12 sul tappeto; 13 è il quarto posto sul muretto, messo in fondo così gli altri numeri non cambiano
      // 14-21: le due metà della balconiera appesa a ciascun posto del muretto (box = il posto del muretto).
      // Le usano solo le piante in balconiera; se una metà è occupata, sul posto del muretto non ci va un vaso normale.
      // y: la terra della pianta (86 nel suo disegno) cade sulla terra della balconiera appoggiata sul muretto (258)
      ...[3, 4, 5, 13].flatMap(k => [-20, 20].map(dx => ({ x: [48, 136, 312, 224][[3, 4, 5, 13].indexOf(k)] + dx, y: 278, w: 58, on: "balconiera", box: k })))
    ],
    order: [4, 10, 11, 13, 3, 6, 5, 12, 7, 8, 9, 1, 0, 2],
    // Pezzi separati, disegnati in quest'ordine. "cielo" (colore che segue l'ora, luna, stelle, nuvole) e "meteo"
    // (pioggia, neve, nebbia, lampi, tetti che si scuriscono la sera) non sono arredo: non avranno varianti.
    // Lucine e lanterna si accendono la sera (%LAMP%). Ricalcato da un'illustrazione con strumenti/balcone.py.
    scale: .10115,
    wide: true,        // tetto, muretto e pavimento continuano ai lati e in alto: riempiono gli schermi larghi o alti
    wall: "#EDB578",   // il tetto sopra il disegno
    wbox: { x0: -1800, x1: 5359, y0: 0, h: 2768 },
    cband: [700, 1800], cscale: 1.6,   // dove possono stare le nuvole (sopra c'è la pergola, sotto i tetti)
    layers: ["cielo", "tetti", "meteo", "muretto", "pavimento", "tappeto", "panchetta", "tavolino", "sedia", "pergola", "lucine", "ganci", "lanterna"],
    parts: {
      cielo: { standard: `<clipPath id="rbalclip"><rect x="-9000" y="0" width="21559" height="2768"/></clipPath><path class="rsky" fill="%SKY%" d="M-9000-6951h21559v10079h-21559z"/><g clip-path="url(#rbalclip)"><g class="rnight" opacity="%NIGHT%" fill="#F6EED6"><circle class="rstar tw" cx="260" cy="520" r="9"/><circle class="rstar" cx="520" cy="380" r="11"/><circle class="rstar" cx="830" cy="610" r="9"/><circle class="rstar tw" cx="1120" cy="430" r="11"/><circle class="rstar" cx="1460" cy="560" r="9"/><circle class="rstar" cx="1790" cy="360" r="11"/><circle class="rstar tw" cx="2080" cy="520" r="9"/><circle class="rstar" cx="2430" cy="420" r="11"/><circle class="rstar" cx="2790" cy="600" r="9"/><circle class="rstar tw" cx="3120" cy="450" r="11"/><circle class="rstar" cx="3380" cy="700" r="9"/><circle class="rstar" cx="380" cy="980" r="11"/><circle class="rstar tw" cx="980" cy="1080" r="9"/><circle class="rstar" cx="1650" cy="1000" r="11"/><circle class="rstar" cx="2250" cy="950" r="9"/><circle class="rstar tw" cx="2950" cy="1060" r="11"/><circle class="rstar" cx="600" cy="1500" r="9"/><circle class="rstar" cx="1300" cy="1600" r="11"/><circle class="rstar tw" cx="2000" cy="1450" r="9"/><circle class="rstar" cx="2700" cy="1560" r="11"/><circle class="rstar" cx="3300" cy="1350" r="9"/><circle class="rstar tw" cx="-3440" cy="520" r="9"/><circle class="rstar" cx="-3180" cy="380" r="11"/><circle class="rstar" cx="-2870" cy="610" r="9"/><circle class="rstar tw" cx="-2580" cy="430" r="11"/><circle class="rstar" cx="-2240" cy="560" r="9"/><circle class="rstar" cx="-1910" cy="360" r="11"/><circle class="rstar tw" cx="-1620" cy="520" r="9"/><circle class="rstar" cx="-1270" cy="420" r="11"/><circle class="rstar" cx="-910" cy="600" r="9"/><circle class="rstar tw" cx="-580" cy="450" r="11"/><circle class="rstar" cx="-320" cy="700" r="9"/><circle class="rstar" cx="-3320" cy="980" r="11"/><circle class="rstar tw" cx="-2720" cy="1080" r="9"/><circle class="rstar" cx="-2050" cy="1000" r="11"/><circle class="rstar" cx="-1450" cy="950" r="9"/><circle class="rstar tw" cx="-750" cy="1060" r="11"/><circle class="rstar" cx="-3100" cy="1500" r="9"/><circle class="rstar" cx="-2400" cy="1600" r="11"/><circle class="rstar tw" cx="-1700" cy="1450" r="9"/><circle class="rstar" cx="-1000" cy="1560" r="11"/><circle class="rstar" cx="-400" cy="1350" r="9"/><circle class="rstar tw" cx="3960" cy="520" r="9"/><circle class="rstar" cx="4220" cy="380" r="11"/><circle class="rstar" cx="4530" cy="610" r="9"/><circle class="rstar tw" cx="4820" cy="430" r="11"/><circle class="rstar" cx="5160" cy="560" r="9"/><circle class="rstar" cx="5490" cy="360" r="11"/><circle class="rstar tw" cx="5780" cy="520" r="9"/><circle class="rstar" cx="6130" cy="420" r="11"/><circle class="rstar" cx="6490" cy="600" r="9"/><circle class="rstar tw" cx="6820" cy="450" r="11"/><circle class="rstar" cx="7080" cy="700" r="9"/><circle class="rstar" cx="4080" cy="980" r="11"/><circle class="rstar tw" cx="4680" cy="1080" r="9"/><circle class="rstar" cx="5350" cy="1000" r="11"/><circle class="rstar" cx="5950" cy="950" r="9"/><circle class="rstar tw" cx="6650" cy="1060" r="11"/><circle class="rstar" cx="4300" cy="1500" r="9"/><circle class="rstar" cx="5000" cy="1600" r="11"/><circle class="rstar tw" cx="5700" cy="1450" r="9"/><circle class="rstar" cx="6400" cy="1560" r="11"/><circle class="rstar" cx="7000" cy="1350" r="9"/><circle cx="2560" cy="820" r="100"/><circle class="rsky" cx="2602" cy="788" r="84" fill="%SKY%"/></g>%CLOUDS%</g>` },
      tetti: { standard: `<path class="rtree" data-c="#AEC087" fill="%TREE#AEC087%" d="M1769 2339c0 65-53 118-118 118c-65 0-118-53-118-118c0-65 53-118 118-118c65 0 118 53 118 118z"/><path class="rtree" data-c="#AEC087" fill="%TREE#AEC087%" d="M1710 2422c0 77-62 139-139 139c-77 0-139-62-139-139c0-76 62-139 139-139c77 0 139 63 139 139z"/><path fill="#F9E2B8" d="M3354 1884h104v139h-104z"/><path fill="#F0A864" d="M3347 1884c0-10 8-18 17-18h84c9 0 17 8 17 18v24h-118z"/><path fill="#F9E2B8" d="M2913 2047h79v132h-79z"/><path fill="#F0A864" d="M2906 2033h93v31h-93z"/><path fill="#F9E2B8" d="M-21 2137h709v668h-709z"/><path fill="#EFD3A6" d="M633 2137h55v668h-55z"/><path fill="#F0A864" d="M-70 2137l415-107c1 0 4 0 5 0h226c4 0 11 2 15 4l152 95c4 3 6 9 4 14l-3 8h-814z"/><path fill="#9DB186" d="M483 2259c0-8 6-14 14-14h76c8 0 14 6 14 14v139c0 8-6 14-14 14h-76c-8 0-14-6-14-14z"/><path fill="#88A078" d="M532 2256h7v146h-7z"/><path fill="#F9E2B8" d="M1773 2117h590v688h-590z"/><path fill="#EFD3A6" d="M2308 2117h55v688h-55z"/><path fill="#F0A864" d="M1745 2130c-2-3 0-8 4-9l309-119c6-2 14-2 20 0l303 111c6 2 9 8 7 14l-4 10h-636z"/><path fill="#9DB186" d="M1877 2203c0-7 6-13 14-13h55c8 0 14 6 14 13v108c0 8-6 14-14 14h-55c-8 0-14-6-14-14z"/><path fill="#88A078" d="M1915 2200h7v115h-7z"/><path fill="#9DB186" d="M2200 2203c0-7 6-13 14-13h56c7 0 13 6 13 13v108c0 8-6 14-13 14h-56c-8 0-14-6-14-14z"/><path fill="#88A078" d="M2238 2200h7v115h-7z"/><path fill="#F9E2B8" d="M2363 2450h640v355h-640z"/><path fill="#EFD3A6" d="M2947 2450h56v355h-56z"/><path fill="#F0A864" d="M2349 2339h481c3 0 8 1 11 3l171 107c5 2 7 9 5 13l-4 9h-664z"/><path fill="#9DB186" d="M2732 2575c0-7 6-14 14-14h73c7 0 14 7 14 14v122c0 8-7 14-14 14h-73c-8 0-14-6-14-14z"/><path fill="#88A078" d="M2779 2572h7v128h-7z"/><path fill="#F9E2B8" d="M1314 2457h723v348h-723z"/><path fill="#EFD3A6" d="M1981 2457h56v348h-56z"/><path fill="#F0A864" d="M1293 2466c-2-5 0-11 5-13l226-108c3-1 8-3 12-3h268c4 0 9 2 13 3l213 104c6 3 9 9 7 15l-4 11h-737z"/><path fill="#9DB186" d="M1488 2579c0-8 6-14 13-14h70c8 0 14 6 14 14v125c0 8-6 14-14 14h-70c-7 0-13-6-13-14z"/><path fill="#88A078" d="M1533 2575h7v132h-7z"/><path fill="#9DB186" d="M1720 2579c0-8 7-14 14-14h70c7 0 14 6 14 14v125c0 8-7 14-14 14h-70c-7 0-14-6-14-14z"/><path fill="#88A078" d="M1766 2575h7v132h-7z"/><path fill="#F9E2B8" d="M2853 2179h727v626h-727z"/><path fill="#EFD3A6" d="M3524 2179h56v626h-56z"/><path fill="#F0A864" d="M2815 2200c-2-6 1-13 7-15l363-187c3-2 9-3 12-3h383v215h-751c-6 0-12-4-13-9z"/><path fill="#9DB186" d="M3135 2280c0-8 6-14 14-14h87c7 0 14 6 14 14v153c0 7-7 14-14 14h-87c-8 0-14-7-14-14z"/><path fill="#88A078" d="M3189 2276h7v160h-7z"/><path fill="#9DB186" d="M3399 2280c0-8 6-14 14-14h83c8 0 14 6 14 14v153c0 7-6 14-14 14h-83c-8 0-14-7-14-14z"/><path fill="#88A078" d="M3451 2276h7v160h-7z"/><path class="rtree" data-c="#AEC087" fill="%TREE#AEC087%" d="M1050 2405c0 90-74 163-164 163c-90 0-163-73-163-163c0-90 73-163 163-163c90 0 164 73 164 163z"/><path class="rtree" data-c="#AEC087" fill="%TREE#AEC087%" d="M1258 2527c0 84-68 153-153 153c-84 0-153-69-153-153c0-85 69-153 153-153c85 0 153 68 153 153z"/><path class="rtree" data-c="#AEC087" fill="%TREE#AEC087%" d="M2475 2572c0 84-69 153-153 153c-85 0-153-69-153-153c0-85 68-153 153-153c84 0 153 68 153 153z"/><path class="rtree" data-c="#AEC087" fill="%TREE#AEC087%" d="M3319 2645c0 77-62 139-139 139c-77 0-139-62-139-139c0-77 62-139 139-139c77 0 139 62 139 139z"/><path class="rtree" data-c="#9DB37D" fill="%TREE#9DB37D%" d="M911 2614c0 105-86 191-192 191c-105 0-191-86-191-191c0-106 86-192 191-192c106 0 192 86 192 192z"/><path class="rtree" data-c="#9DB37D" fill="%TREE#9DB37D%" d="M1210 2624c0 127-103 229-230 229c-127 0-229-102-229-229c0-127 102-229 229-229c127 0 230 102 230 229z"/><path class="rtree" data-c="#9DB37D" fill="%TREE#9DB37D%" d="M1324 2690c0 69-56 125-125 125c-69 0-125-56-125-125c0-69 56-125 125-125c69 0 125 56 125 125z"/><path class="rtree" data-c="#9DB37D" fill="%TREE#9DB37D%" d="M2318 2631c0 81-65 146-146 146c-80 0-146-65-146-146c0-81 66-146 146-146c81 0 146 65 146 146z"/><path class="rtree" data-c="#9DB37D" fill="%TREE#9DB37D%" d="M2579 2683c0 81-65 146-146 146c-81 0-146-65-146-146c0-81 65-146 146-146c81 0 146 65 146 146z"/><path class="rtree" data-c="#9DB37D" fill="%TREE#9DB37D%" d="M3173 2673c0 53-43 97-97 97c-54 0-97-44-97-97c0-54 43-98 97-98c54 0 97 44 97 98z"/><path class="rtree" data-c="#9DB37D" fill="%TREE#9DB37D%" d="M3448 2687c0 57-47 104-104 104c-58 0-105-47-105-104c0-58 47-105 105-105c57 0 104 47 104 105z"/><path class="rtree" data-c="#8FA976" fill="%TREE#8FA976%" d="M646 2714c0 69-56 125-125 125c-69 0-125-56-125-125c0-69 56-125 125-125c69 0 125 56 125 125z"/><path class="rtree" data-c="#8FA976" fill="%TREE#8FA976%" d="M997 2742c0 85-68 153-152 153c-85 0-153-68-153-153c0-84 68-153 153-153c84 0 152 69 152 153z"/><path class="rtree" data-c="#8FA976" fill="%TREE#8FA976%" d="M1265 2770c0 65-53 118-118 118c-65 0-118-53-118-118c0-65 53-118 118-118c65 0 118 53 118 118z"/><path class="rtree" data-c="#8FA976" fill="%TREE#8FA976%" d="M2096 2728c0 54-44 98-98 98c-53 0-97-44-97-98c0-53 44-97 97-97c54 0 98 44 98 97z"/><path class="rtree" data-c="#8FA976" fill="%TREE#8FA976%" d="M2443 2756c0 73-59 132-132 132c-73 0-132-59-132-132c0-73 59-132 132-132c73 0 132 59 132 132z"/><path class="rtree" data-c="#8FA976" fill="%TREE#8FA976%" d="M3350 2770c0 65-52 118-118 118c-65 0-118-53-118-118c0-65 53-118 118-118c66 0 118 53 118 118z"/><path class="rtree" data-c="#AEC087" fill="%TREE#AEC087%" d="M-1769 2339c0 65 53 118 118 118c65 0 118-53 118-118c0-65-53-118-118-118c-65 0-118 53-118 118z"/><path class="rtree" data-c="#AEC087" fill="%TREE#AEC087%" d="M-1710 2422c0 77 62 139 139 139c77 0 139-62 139-139c0-76-62-139-139-139c-77 0-139 63-139 139z"/><path fill="#F9E2B8" d="M-3354 1884h-104v139h104z"/><path fill="#F0A864" d="M-3347 1884c0-10-8-18-17-18h-84c-9 0-17 8-17 18v24h118z"/><path fill="#F9E2B8" d="M-2913 2047h-79v132h79z"/><path fill="#F0A864" d="M-2906 2033h-93v31h93z"/><path fill="#F9E2B8" d="M21 2137h-709v668h709z"/><path fill="#EFD3A6" d="M-633 2137h-55v668h55z"/><path fill="#F0A864" d="M70 2137l-415-107c-1 0-4 0-5 0h-226c-4 0-11 2-15 4l-152 95c-4 3-6 9-4 14l3 8h814z"/><path fill="#9DB186" d="M-483 2259c0-8-6-14-14-14h-76c-8 0-14 6-14 14v139c0 8 6 14 14 14h76c8 0 14-6 14-14z"/><path fill="#88A078" d="M-532 2256h-7v146h7z"/><path fill="#F9E2B8" d="M-1773 2117h-590v688h590z"/><path fill="#EFD3A6" d="M-2308 2117h-55v688h55z"/><path fill="#F0A864" d="M-1745 2130c2-3 0-8-4-9l-309-119c-6-2-14-2-20 0l-303 111c-6 2-9 8-7 14l4 10h636z"/><path fill="#9DB186" d="M-1877 2203c0-7-6-13-14-13h-55c-8 0-14 6-14 13v108c0 8 6 14 14 14h55c8 0 14-6 14-14z"/><path fill="#88A078" d="M-1915 2200h-7v115h7z"/><path fill="#9DB186" d="M-2200 2203c0-7-6-13-14-13h-56c-7 0-13 6-13 13v108c0 8 6 14 13 14h56c8 0 14-6 14-14z"/><path fill="#88A078" d="M-2238 2200h-7v115h7z"/><path fill="#F9E2B8" d="M-2363 2450h-640v355h640z"/><path fill="#EFD3A6" d="M-2947 2450h-56v355h56z"/><path fill="#F0A864" d="M-2349 2339h-481c-3 0-8 1-11 3l-171 107c-5 2-7 9-5 13l4 9h664z"/><path fill="#9DB186" d="M-2732 2575c0-7-6-14-14-14h-73c-7 0-14 7-14 14v122c0 8 7 14 14 14h73c8 0 14-6 14-14z"/><path fill="#88A078" d="M-2779 2572h-7v128h7z"/><path fill="#F9E2B8" d="M-1314 2457h-723v348h723z"/><path fill="#EFD3A6" d="M-1981 2457h-56v348h56z"/><path fill="#F0A864" d="M-1293 2466c2-5 0-11-5-13l-226-108c-3-1-8-3-12-3h-268c-4 0-9 2-13 3l-213 104c-6 3-9 9-7 15l4 11h737z"/><path fill="#9DB186" d="M-1488 2579c0-8-6-14-13-14h-70c-8 0-14 6-14 14v125c0 8 6 14 14 14h70c7 0 13-6 13-14z"/><path fill="#88A078" d="M-1533 2575h-7v132h7z"/><path fill="#9DB186" d="M-1720 2579c0-8-7-14-14-14h-70c-7 0-14 6-14 14v125c0 8 7 14 14 14h70c7 0 14-6 14-14z"/><path fill="#88A078" d="M-1766 2575h-7v132h7z"/><path fill="#F9E2B8" d="M-2853 2179h-727v626h727z"/><path fill="#EFD3A6" d="M-3524 2179h-56v626h56z"/><path fill="#F0A864" d="M-2815 2200c2-6-1-13-7-15l-363-187c-3-2-9-3-12-3h-383v215h751c6 0 12-4 13-9z"/><path fill="#9DB186" d="M-3135 2280c0-8-6-14-14-14h-87c-7 0-14 6-14 14v153c0 7 7 14 14 14h87c8 0 14-7 14-14z"/><path fill="#88A078" d="M-3189 2276h-7v160h7z"/><path fill="#9DB186" d="M-3399 2280c0-8-6-14-14-14h-83c-8 0-14 6-14 14v153c0 7 6 14 14 14h83c8 0 14-7 14-14z"/><path fill="#88A078" d="M-3451 2276h-7v160h7z"/><path class="rtree" data-c="#AEC087" fill="%TREE#AEC087%" d="M-1050 2405c0 90 74 163 164 163c90 0 163-73 163-163c0-90-73-163-163-163c-90 0-164 73-164 163z"/><path class="rtree" data-c="#AEC087" fill="%TREE#AEC087%" d="M-1258 2527c0 84 68 153 153 153c84 0 153-69 153-153c0-85-69-153-153-153c-85 0-153 68-153 153z"/><path class="rtree" data-c="#AEC087" fill="%TREE#AEC087%" d="M-2475 2572c0 84 69 153 153 153c85 0 153-69 153-153c0-85-68-153-153-153c-84 0-153 68-153 153z"/><path class="rtree" data-c="#AEC087" fill="%TREE#AEC087%" d="M-3319 2645c0 77 62 139 139 139c77 0 139-62 139-139c0-77-62-139-139-139c-77 0-139 62-139 139z"/><path class="rtree" data-c="#9DB37D" fill="%TREE#9DB37D%" d="M-911 2614c0 105 86 191 192 191c105 0 191-86 191-191c0-106-86-192-191-192c-106 0-192 86-192 192z"/><path class="rtree" data-c="#9DB37D" fill="%TREE#9DB37D%" d="M-1210 2624c0 127 103 229 230 229c127 0 229-102 229-229c0-127-102-229-229-229c-127 0-230 102-230 229z"/><path class="rtree" data-c="#9DB37D" fill="%TREE#9DB37D%" d="M-1324 2690c0 69 56 125 125 125c69 0 125-56 125-125c0-69-56-125-125-125c-69 0-125 56-125 125z"/><path class="rtree" data-c="#9DB37D" fill="%TREE#9DB37D%" d="M-2318 2631c0 81 65 146 146 146c80 0 146-65 146-146c0-81-66-146-146-146c-81 0-146 65-146 146z"/><path class="rtree" data-c="#9DB37D" fill="%TREE#9DB37D%" d="M-2579 2683c0 81 65 146 146 146c81 0 146-65 146-146c0-81-65-146-146-146c-81 0-146 65-146 146z"/><path class="rtree" data-c="#9DB37D" fill="%TREE#9DB37D%" d="M-3173 2673c0 53 43 97 97 97c54 0 97-44 97-97c0-54-43-98-97-98c-54 0-97 44-97 98z"/><path class="rtree" data-c="#9DB37D" fill="%TREE#9DB37D%" d="M-3448 2687c0 57 47 104 104 104c58 0 105-47 105-104c0-58-47-105-105-105c-57 0-104 47-104 105z"/><path class="rtree" data-c="#8FA976" fill="%TREE#8FA976%" d="M-646 2714c0 69 56 125 125 125c69 0 125-56 125-125c0-69-56-125-125-125c-69 0-125 56-125 125z"/><path class="rtree" data-c="#8FA976" fill="%TREE#8FA976%" d="M-997 2742c0 85 68 153 152 153c85 0 153-68 153-153c0-84-68-153-153-153c-84 0-152 69-152 153z"/><path class="rtree" data-c="#8FA976" fill="%TREE#8FA976%" d="M-1265 2770c0 65 53 118 118 118c65 0 118-53 118-118c0-65-53-118-118-118c-65 0-118 53-118 118z"/><path class="rtree" data-c="#8FA976" fill="%TREE#8FA976%" d="M-2096 2728c0 54 44 98 98 98c53 0 97-44 97-98c0-53-44-97-97-97c-54 0-98 44-98 97z"/><path class="rtree" data-c="#8FA976" fill="%TREE#8FA976%" d="M-2443 2756c0 73 59 132 132 132c73 0 132-59 132-132c0-73-59-132-132-132c-73 0-132 59-132 132z"/><path class="rtree" data-c="#8FA976" fill="%TREE#8FA976%" d="M-3350 2770c0 65 52 118 118 118c65 0 118-53 118-118c0-65-53-118-118-118c-66 0-118 53-118 118z"/><path class="rtree" data-c="#AEC087" fill="%TREE#AEC087%" d="M5349 2339c0 65 53 118 118 118c65 0 118-53 118-118c0-65-53-118-118-118c-65 0-118 53-118 118z"/><path class="rtree" data-c="#AEC087" fill="%TREE#AEC087%" d="M5408 2422c0 77 62 139 139 139c77 0 139-62 139-139c0-76-62-139-139-139c-77 0-139 63-139 139z"/><path fill="#F9E2B8" d="M3764 1884h-104v139h104z"/><path fill="#F0A864" d="M3771 1884c0-10-8-18-17-18h-84c-9 0-17 8-17 18v24h118z"/><path fill="#F9E2B8" d="M4205 2047h-79v132h79z"/><path fill="#F0A864" d="M4212 2033h-93v31h93z"/><path fill="#F9E2B8" d="M7139 2137h-709v668h709z"/><path fill="#EFD3A6" d="M6485 2137h-55v668h55z"/><path fill="#F0A864" d="M7188 2137l-415-107c-1 0-4 0-5 0h-226c-4 0-11 2-15 4l-152 95c-4 3-6 9-4 14l3 8h814z"/><path fill="#9DB186" d="M6635 2259c0-8-6-14-14-14h-76c-8 0-14 6-14 14v139c0 8 6 14 14 14h76c8 0 14-6 14-14z"/><path fill="#88A078" d="M6586 2256h-7v146h7z"/><path fill="#F9E2B8" d="M5345 2117h-590v688h590z"/><path fill="#EFD3A6" d="M4810 2117h-55v688h55z"/><path fill="#F0A864" d="M5373 2130c2-3 0-8-4-9l-309-119c-6-2-14-2-20 0l-303 111c-6 2-9 8-7 14l4 10h636z"/><path fill="#9DB186" d="M5241 2203c0-7-6-13-14-13h-55c-8 0-14 6-14 13v108c0 8 6 14 14 14h55c8 0 14-6 14-14z"/><path fill="#88A078" d="M5203 2200h-7v115h7z"/><path fill="#9DB186" d="M4918 2203c0-7-6-13-14-13h-56c-7 0-13 6-13 13v108c0 8 6 14 13 14h56c8 0 14-6 14-14z"/><path fill="#88A078" d="M4880 2200h-7v115h7z"/><path fill="#F9E2B8" d="M4755 2450h-640v355h640z"/><path fill="#EFD3A6" d="M4171 2450h-56v355h56z"/><path fill="#F0A864" d="M4769 2339h-481c-3 0-8 1-11 3l-171 107c-5 2-7 9-5 13l4 9h664z"/><path fill="#9DB186" d="M4386 2575c0-7-6-14-14-14h-73c-7 0-14 7-14 14v122c0 8 7 14 14 14h73c8 0 14-6 14-14z"/><path fill="#88A078" d="M4339 2572h-7v128h7z"/><path fill="#F9E2B8" d="M5804 2457h-723v348h723z"/><path fill="#EFD3A6" d="M5137 2457h-56v348h56z"/><path fill="#F0A864" d="M5825 2466c2-5 0-11-5-13l-226-108c-3-1-8-3-12-3h-268c-4 0-9 2-13 3l-213 104c-6 3-9 9-7 15l4 11h737z"/><path fill="#9DB186" d="M5630 2579c0-8-6-14-13-14h-70c-8 0-14 6-14 14v125c0 8 6 14 14 14h70c7 0 13-6 13-14z"/><path fill="#88A078" d="M5585 2575h-7v132h7z"/><path fill="#9DB186" d="M5398 2579c0-8-7-14-14-14h-70c-7 0-14 6-14 14v125c0 8 7 14 14 14h70c7 0 14-6 14-14z"/><path fill="#88A078" d="M5352 2575h-7v132h7z"/><path fill="#F9E2B8" d="M4265 2179h-727v626h727z"/><path fill="#EFD3A6" d="M3594 2179h-56v626h56z"/><path fill="#F0A864" d="M4303 2200c2-6-1-13-7-15l-363-187c-3-2-9-3-12-3h-383v215h751c6 0 12-4 13-9z"/><path fill="#9DB186" d="M3983 2280c0-8-6-14-14-14h-87c-7 0-14 6-14 14v153c0 7 7 14 14 14h87c8 0 14-7 14-14z"/><path fill="#88A078" d="M3929 2276h-7v160h7z"/><path fill="#9DB186" d="M3719 2280c0-8-6-14-14-14h-83c-8 0-14 6-14 14v153c0 7 6 14 14 14h83c8 0 14-7 14-14z"/><path fill="#88A078" d="M3667 2276h-7v160h7z"/><path class="rtree" data-c="#AEC087" fill="%TREE#AEC087%" d="M6068 2405c0 90 74 163 164 163c90 0 163-73 163-163c0-90-73-163-163-163c-90 0-164 73-164 163z"/><path class="rtree" data-c="#AEC087" fill="%TREE#AEC087%" d="M5860 2527c0 84 68 153 153 153c84 0 153-69 153-153c0-85-69-153-153-153c-85 0-153 68-153 153z"/><path class="rtree" data-c="#AEC087" fill="%TREE#AEC087%" d="M4643 2572c0 84 69 153 153 153c85 0 153-69 153-153c0-85-68-153-153-153c-84 0-153 68-153 153z"/><path class="rtree" data-c="#AEC087" fill="%TREE#AEC087%" d="M3799 2645c0 77 62 139 139 139c77 0 139-62 139-139c0-77-62-139-139-139c-77 0-139 62-139 139z"/><path class="rtree" data-c="#9DB37D" fill="%TREE#9DB37D%" d="M6207 2614c0 105 86 191 192 191c105 0 191-86 191-191c0-106-86-192-191-192c-106 0-192 86-192 192z"/><path class="rtree" data-c="#9DB37D" fill="%TREE#9DB37D%" d="M5908 2624c0 127 103 229 230 229c127 0 229-102 229-229c0-127-102-229-229-229c-127 0-230 102-230 229z"/><path class="rtree" data-c="#9DB37D" fill="%TREE#9DB37D%" d="M5794 2690c0 69 56 125 125 125c69 0 125-56 125-125c0-69-56-125-125-125c-69 0-125 56-125 125z"/><path class="rtree" data-c="#9DB37D" fill="%TREE#9DB37D%" d="M4800 2631c0 81 65 146 146 146c80 0 146-65 146-146c0-81-66-146-146-146c-81 0-146 65-146 146z"/><path class="rtree" data-c="#9DB37D" fill="%TREE#9DB37D%" d="M4539 2683c0 81 65 146 146 146c81 0 146-65 146-146c0-81-65-146-146-146c-81 0-146 65-146 146z"/><path class="rtree" data-c="#9DB37D" fill="%TREE#9DB37D%" d="M3945 2673c0 53 43 97 97 97c54 0 97-44 97-97c0-54-43-98-97-98c-54 0-97 44-97 98z"/><path class="rtree" data-c="#9DB37D" fill="%TREE#9DB37D%" d="M3670 2687c0 57 47 104 104 104c58 0 105-47 105-104c0-58-47-105-105-105c-57 0-104 47-104 105z"/><path class="rtree" data-c="#8FA976" fill="%TREE#8FA976%" d="M6472 2714c0 69 56 125 125 125c69 0 125-56 125-125c0-69-56-125-125-125c-69 0-125 56-125 125z"/><path class="rtree" data-c="#8FA976" fill="%TREE#8FA976%" d="M6121 2742c0 85 68 153 152 153c85 0 153-68 153-153c0-84-68-153-153-153c-84 0-152 69-152 153z"/><path class="rtree" data-c="#8FA976" fill="%TREE#8FA976%" d="M5853 2770c0 65 53 118 118 118c65 0 118-53 118-118c0-65-53-118-118-118c-65 0-118 53-118 118z"/><path class="rtree" data-c="#8FA976" fill="%TREE#8FA976%" d="M5022 2728c0 54 44 98 98 98c53 0 97-44 97-98c0-53-44-97-97-97c-54 0-98 44-98 97z"/><path class="rtree" data-c="#8FA976" fill="%TREE#8FA976%" d="M4675 2756c0 73 59 132 132 132c73 0 132-59 132-132c0-73-59-132-132-132c-73 0-132 59-132 132z"/><path class="rtree" data-c="#8FA976" fill="%TREE#8FA976%" d="M3768 2770c0 65 52 118 118 118c65 0 118-53 118-118c0-65-53-118-118-118c-66 0-118 53-118 118z"/>` },
      meteo: { standard: `<rect class="rdusk" x="-9000" y="1800" width="21559" height="968" fill="%SKY%" opacity="%DUSK%"/><g clip-path="url(#rbalclip)">%WEATHER%</g>` },
      muretto: { standard: `<path fill="#FBDFAF" d="M-9000 2770h21559v1529h-21559z"/><path fill="#F1D29C" d="M-9000 2871h21559v90h-21559z"/><path fill="#EDA95C" d="M-9000 2725h21559v55h-21559z"/><path fill="#D5904E" d="M-9000 2773h21559v101h-21559z"/><path fill="#C7834A" d="M-9000 2860h21559v14h-21559z"/>` },
      pavimento: { standard: `<path fill="#DC9D5C" d="M-9000 4101h21559v125h-21559z"/><path fill="#EDAE67" d="M-9000 4223h21559v16631h-21559z"/><path fill="#E09F5B" d="M-9000 4338h21559v19h-21559z"/><path fill="#E09F5B" d="M-9000 4477h21559v20h-21559z"/><path fill="#E09F5B" d="M-9000 4628h21559v22h-21559z"/><path fill="#E09F5B" d="M-9000 4793h21559v24h-21559z"/><path fill="#E09F5B" d="M-9000 4973h21559v25h-21559z"/><path fill="#E09F5B" d="M-9000 5170h21559v26h-21559z"/><path fill="#E09F5B" d="M-9000 5383h21559v29h-21559z"/><path fill="#E09F5B" d="M-9000 5617h21559v30h-21559z"/><path fill="#E09F5B" d="M-9000 5871h21559v33h-21559z"/><path fill="#E09F5B" d="M-9000 6148h21559v35h-21559z"/><path fill="#E09F5B" d="M-9000 6450h21559v38h-21559z"/><path fill="#E09F5B" d="M-9000 6779h21559v41h-21559z"/><path fill="#E09F5B" d="M-9000 7138h21559v44h-21559z"/><path fill="#E09F5B" d="M-9000 7529h21559v48h-21559z"/><path fill="#E09F5B" d="M-9000 7955h21559v52h-21559z"/><path fill="#E09F5B" d="M-9000 8419h21559v57h-21559z"/><path fill="#E09F5B" d="M-9000 8926h21559v61h-21559z"/><path fill="#E09F5B" d="M-9000 9478h21559v66h-21559z"/><path fill="#E09F5B" d="M-9000 10079h21559v72h-21559z"/><path fill="#E09F5B" d="M-9000 10735h21559v77h-21559z"/><path fill="#E09F5B" d="M-9000 11450h21559v84h-21559z"/><path fill="#E09F5B" d="M-9000 12229h21559v91h-21559z"/><path fill="#E09F5B" d="M-9000 13078h21559v99h-21559z"/><path fill="#E09F5B" d="M-9000 14004h21559v107h-21559z"/><path fill="#E09F5B" d="M-9000 15013h21559v116h-21559z"/><path fill="#E09F5B" d="M-9000 16113h21559v126h-21559z"/><path fill="#E09F5B" d="M-9000 17312h21559v137h-21559z"/><path fill="#C98A50" opacity="0.3" d="M1540 4223c0 38-335 69-748 69c-412 0-747-31-747-69c0-39 335-70 747-70c413 0 748 31 748 70z"/><path fill="#C98A50" opacity="0.3" d="M3302 4296c0 38-296 69-661 69c-364 0-660-31-660-69c0-39 296-70 660-70c365 0 661 31 661 70z"/>` },
      tappeto: { standard: `<path fill="#C35D3F" d="M324 4574c13-24 46-44 74-44h2754c29 0 63 21 75 47l242 496c26 55-2 100-63 100h-3284c-63 0-91-46-61-102z"/><path fill="#D86A47" d="M324 4574c13-24 46-44 74-44h2754c29 0 63 21 75 47l231 475c27 55-1 100-62 100h-3263c-64 0-91-46-61-102z"/><path fill="#F3C191" d="M460 4606c7-13 25-24 40-24h2558c16 0 34 12 41 25l199 407c17 36-1 65-41 65h-2973c-42 0-60-30-40-66z"/><path fill="#D86A47" d="M510 4633c6-11 21-20 34-20h2474c13 0 28 10 34 21l180 351c15 31 0 56-34 56h-2851c-36 0-51-26-34-57z"/>` },
      panchetta: { standard: `<path fill="#F1D29C" opacity="0.75" d="M1223 3337l306 764h-306z"/><path fill="#A9672F" d="M438 3337h90l-53 787c-1 18-17 33-35 33h-14c-20 0-36-17-35-37z"/><path fill="#A9672F" d="M987 3337h90l47 783c1 20-15 37-35 37h-14c-18 0-33-15-35-33z"/><path fill="#C27B3D" d="M361 3319h119l-122 926c-2 16-17 30-34 30h-41c-22 0-38-18-35-39z"/><path fill="#D48C48" d="M361 3319h84l-121 926c-2 16-18 30-35 30h-7c-22 0-37-17-34-38z"/><path fill="#C27B3D" d="M1036 3319h118l113 917c3 21-13 39-34 39h-42c-16 0-32-14-34-30z"/><path fill="#D48C48" d="M1036 3319h83l114 918c2 21-13 38-34 38h-8c-16 0-32-14-34-30z"/><path fill="#BE783A" d="M257 3309c0-19 16-35 35-35h931c20 0 35 16 35 35v41c0 20-15 35-35 35h-931c-19 0-35-15-35-35z"/><path fill="#E39D55" d="M274 3257c4-12 18-21 30-21h908c12 0 25 9 29 21l5 14c7 19-4 34-25 34h-927c-20 0-31-15-25-34z"/><path fill="#BE783A" d="M299 3823c0-19 16-35 35-35h848c19 0 34 16 34 35v42c0 19-15 35-34 35h-848c-19 0-35-16-35-35z"/><path fill="#E39D55" d="M316 3771c4-11 17-21 29-21h825c12 0 25 10 29 21l5 14c7 19-4 35-24 35h-844c-21 0-32-16-25-35z"/>` },
      tavolino: { standard: `<path fill="#6F8052" d="M2961 4219c0 46-174 84-389 84c-215 0-389-38-389-84c0-46 174-83 389-83c215 0 389 37 389 83z"/><path fill="#8A9C66" d="M2961 4192c0 46-174 83-389 83c-215 0-389-37-389-83c0-47 174-84 389-84c215 0 389 37 389 84z"/><path fill="#6F8052" d="M2495 3180h153v991c0 11-9 21-20 21h-112c-11 0-21-10-21-21z"/><path fill="#87995F" d="M2495 3180h56v1012h-56z"/><path fill="#738656" d="M3076 3194c0 52-226 94-504 94c-278 0-504-42-504-94c0-52 226-94 504-94c278 0 504 42 504 94z"/><path fill="#738656" d="M2068 3128h1008v66h-1008z"/><path fill="#93A66C" d="M3076 3128c0 52-226 94-504 94c-278 0-504-42-504-94c0-52 226-94 504-94c278 0 504 42 504 94z"/>` },
      sedia: { standard: `<path fill="#C98A50" opacity="0.3" d="M3461 4308c0 31-187 56-417 56c-231 0-418-25-418-56c0-31 187-55 418-55c230 0 417 24 417 55z"/><path fill="none" stroke="#768956" stroke-width="45" stroke-linecap="round" d="M2790 3610l375 517"/><path fill="none" stroke="#768956" stroke-width="45" stroke-linecap="round" d="M3078 3648l355 573"/><path fill="none" stroke="#768956" stroke-width="49" stroke-linecap="round" d="M3190 2949l-143 504"/><path fill="none" stroke="#768956" stroke-width="49" stroke-linecap="round" d="M3492 3036l-153 497"/><path fill="#768956" d="M2685 3506c-2-14 8-26 22-27l284-26l394 95c13 3 22 17 21 30l-3 19c-1 9-9 17-17 18l-365 56c-3 1-8 0-11-1l-309-122c-7-2-13-10-13-17z"/><path fill="#99AD74" d="M2779 3518c-53-21-50-42 7-47l202-21c2 0 5 0 7 1l272 68c78 19 76 44-3 54l-243 32c-3 1-7 0-10-1z"/><path fill="none" stroke="#768956" stroke-width="10" stroke-linecap="round" d="M2793 3474l355 111"/><path fill="none" stroke="#768956" stroke-width="10" stroke-linecap="round" d="M2922 3460l365 108"/><path fill="none" stroke="#8A9F66" stroke-width="52" stroke-linecap="round" d="M3016 3662l-337 643"/><path fill="none" stroke="#8A9F66" stroke-width="52" stroke-linecap="round" d="M3342 3585l-326 730"/><path fill="#768956" d="M3159 2870c3-14 18-23 32-20l343 62c19 3 30 21 24 39l-14 47c-4 13-18 22-32 19l-343-66c-15-3-25-18-21-34z"/><path fill="#8A9F66" d="M3156 2875c3-15 18-24 32-22l329 59c19 3 30 21 24 39l-7 26c-4 13-19 22-32 20l-330-63c-15-3-25-18-22-33z"/><path fill="#768956" d="M3116 3020c2-16 17-26 33-23l352 71c18 3 29 21 24 38l-12 47c-4 14-19 23-33 20l-349-79c-14-3-23-17-21-31z"/><path fill="#8A9F66" d="M3113 3024c2-16 17-27 33-24l337 68c18 3 29 21 24 39l-8 26c-4 13-19 22-33 19l-335-76c-14-3-23-17-21-30z"/>` },
      pergola: { standard: `<path fill="#EDB578" d="M-9000-31181h21559v31419h-21559z"/><path fill="#DFA062" d="M-10420-20755h118v20993h-118z"/><path fill="#CE8D52" d="M-10336-20755h34v20993h-34z"/><path fill="#DFA062" d="M-9613-20755h118v20993h-118z"/><path fill="#CE8D52" d="M-9530-20755h35v20993h-35z"/><path fill="#DFA062" d="M-8807-20755h118v20993h-118z"/><path fill="#CE8D52" d="M-8724-20755h35v20993h-35z"/><path fill="#DFA062" d="M-8001-20755h118v20993h-118z"/><path fill="#CE8D52" d="M-7917-20755h34v20993h-34z"/><path fill="#DFA062" d="M-7194-20755h118v20993h-118z"/><path fill="#CE8D52" d="M-7111-20755h35v20993h-35z"/><path fill="#DFA062" d="M-6388-20755h118v20993h-118z"/><path fill="#CE8D52" d="M-6305-20755h35v20993h-35z"/><path fill="#DFA062" d="M-5582-20755h118v20993h-118z"/><path fill="#CE8D52" d="M-5498-20755h34v20993h-34z"/><path fill="#DFA062" d="M-4775-20755h118v20993h-118z"/><path fill="#CE8D52" d="M-4692-20755h35v20993h-35z"/><path fill="#DFA062" d="M-3969-20755h118v20993h-118z"/><path fill="#CE8D52" d="M-3886-20755h35v20993h-35z"/><path fill="#DFA062" d="M-3163-20755h118v20993h-118z"/><path fill="#CE8D52" d="M-3079-20755h34v20993h-34z"/><path fill="#DFA062" d="M-2356-20755h118v20993h-118z"/><path fill="#CE8D52" d="M-2273-20755h35v20993h-35z"/><path fill="#DFA062" d="M-1550-20755h118v20993h-118z"/><path fill="#CE8D52" d="M-1467-20755h35v20993h-35z"/><path fill="#DFA062" d="M-744-20755h118v20993h-118z"/><path fill="#CE8D52" d="M-660-20755h34v20993h-34z"/><path fill="#DFA062" d="M63-20755h118v20993h-118z"/><path fill="#CE8D52" d="M146-20755h35v20993h-35z"/><path fill="#DFA062" d="M869-20755h118v20993h-118z"/><path fill="#CE8D52" d="M952-20755h35v20993h-35z"/><path fill="#DFA062" d="M1675-20755h118v20993h-118z"/><path fill="#CE8D52" d="M1759-20755h34v20993h-34z"/><path fill="#DFA062" d="M2482-20755h118v20993h-118z"/><path fill="#CE8D52" d="M2565-20755h35v20993h-35z"/><path fill="#DFA062" d="M3288-20755h118v20993h-118z"/><path fill="#CE8D52" d="M3371-20755h35v20993h-35z"/><path fill="#DFA062" d="M4094-20755h118v20993h-118z"/><path fill="#CE8D52" d="M4178-20755h34v20993h-34z"/><path fill="#DFA062" d="M4901-20755h118v20993h-118z"/><path fill="#CE8D52" d="M4984-20755h35v20993h-35z"/><path fill="#DFA062" d="M5707-20755h118v20993h-118z"/><path fill="#CE8D52" d="M5790-20755h35v20993h-35z"/><path fill="#DFA062" d="M6513-20755h118v20993h-118z"/><path fill="#CE8D52" d="M6597-20755h34v20993h-34z"/><path fill="#DFA062" d="M7320-20755h118v20993h-118z"/><path fill="#CE8D52" d="M7403-20755h35v20993h-35z"/><path fill="#DFA062" d="M8126-20755h118v20993h-118z"/><path fill="#CE8D52" d="M8209-20755h35v20993h-35z"/><path fill="#DFA062" d="M8932-20755h118v20993h-118z"/><path fill="#CE8D52" d="M9016-20755h34v20993h-34z"/><path fill="#DFA062" d="M9739-20755h118v20993h-118z"/><path fill="#CE8D52" d="M9822-20755h35v20993h-35z"/><path fill="#DFA062" d="M10545-20755h118v20993h-118z"/><path fill="#CE8D52" d="M10628-20755h35v20993h-35z"/><path fill="#DFA062" d="M11351-20755h118v20993h-118z"/><path fill="#CE8D52" d="M11435-20755h34v20993h-34z"/><path fill="#DFA062" d="M12158-20755h118v20993h-118z"/><path fill="#CE8D52" d="M12241-20755h35v20993h-35z"/><path fill="#DFA062" d="M12964-20755h118v20993h-118z"/><path fill="#CE8D52" d="M13047-20755h35v20993h-35z"/><path fill="#DFA062" d="M13770-20755h118v20993h-118z"/><path fill="#CE8D52" d="M13854-20755h34v20993h-34z"/><path fill="#DFA062" d="M14577-20755h118v20993h-118z"/><path fill="#CE8D52" d="M14660-20755h35v20993h-35z"/><path fill="#DFA062" d="M15383-20755h118v20993h-118z"/><path fill="#CE8D52" d="M15466-20755h35v20993h-35z"/><path fill="#E09C55" d="M-9000 182h21559v202h-21559z"/><path fill="#C8843F" d="M-9000 318h21559v66h-21559z"/><path fill="#E39F59" d="M70 384h250v2398h-250z"/><path fill="#CB873F" d="M243 384h77v2398h-77z"/><path fill="#E39F59" d="M320 683l306-299h104l-410 403z"/><path fill="#CB873F" d="M320 745l365-361h45l-410 403z"/><path fill="#E39F59" d="M-3893 384h251v2398h-251z"/><path fill="#CB873F" d="M-3719 384h77v2398h-77z"/><path fill="#E39F59" d="M-3642 683l305-299h105l-410 403z"/><path fill="#CB873F" d="M-3642 745l365-361h45l-410 403z"/><path fill="#E39F59" d="M-7785 384h250v2398h-250z"/><path fill="#CB873F" d="M-7612 384h77v2398h-77z"/><path fill="#E39F59" d="M-7535 683l306-299h104l-410 403z"/><path fill="#CB873F" d="M-7535 745l365-361h45l-410 403z"/><path fill="#E39F59" d="M3934 384h251v2398h-251z"/><path fill="#CB873F" d="M4108 384h77v2398h-77z"/><path fill="#E39F59" d="M4185 683l305-299h105l-410 403z"/><path fill="#CB873F" d="M4185 745l365-361h45l-410 403z"/><path fill="#E39F59" d="M7897 384h250v2398h-250z"/><path fill="#CB873F" d="M8070 384h77v2398h-77z"/><path fill="#E39F59" d="M8147 683l306-299h104l-410 403z"/><path fill="#CB873F" d="M8147 745l365-361h45l-410 403z"/>` },
      lucine: { standard: `<g class="rlamp" opacity="%LAMP%"><ellipse cx="685" cy="801" rx="191" ry="191" fill="#FFE39B" opacity="0.22"/><ellipse cx="685" cy="801" rx="97" ry="97" fill="#FFE39B" opacity="0.55"/><ellipse cx="1279" cy="895" rx="191" ry="191" fill="#FFE39B" opacity="0.22"/><ellipse cx="1279" cy="895" rx="97" ry="97" fill="#FFE39B" opacity="0.55"/><ellipse cx="1821" cy="912" rx="191" ry="191" fill="#FFE39B" opacity="0.22"/><ellipse cx="1821" cy="912" rx="97" ry="97" fill="#FFE39B" opacity="0.55"/><ellipse cx="2443" cy="839" rx="191" ry="191" fill="#FFE39B" opacity="0.22"/><ellipse cx="2443" cy="839" rx="97" ry="97" fill="#FFE39B" opacity="0.55"/><ellipse cx="2937" cy="693" rx="191" ry="191" fill="#FFE39B" opacity="0.22"/><ellipse cx="2937" cy="693" rx="97" ry="97" fill="#FFE39B" opacity="0.55"/><ellipse cx="-198" cy="801" rx="191" ry="191" fill="#FFE39B" opacity="0.22"/><ellipse cx="-198" cy="801" rx="97" ry="97" fill="#FFE39B" opacity="0.55"/><ellipse cx="-792" cy="895" rx="191" ry="191" fill="#FFE39B" opacity="0.22"/><ellipse cx="-792" cy="895" rx="97" ry="97" fill="#FFE39B" opacity="0.55"/><ellipse cx="-1335" cy="912" rx="191" ry="191" fill="#FFE39B" opacity="0.22"/><ellipse cx="-1335" cy="912" rx="97" ry="97" fill="#FFE39B" opacity="0.55"/><ellipse cx="-1957" cy="839" rx="191" ry="191" fill="#FFE39B" opacity="0.22"/><ellipse cx="-1957" cy="839" rx="97" ry="97" fill="#FFE39B" opacity="0.55"/><ellipse cx="-2450" cy="693" rx="191" ry="191" fill="#FFE39B" opacity="0.22"/><ellipse cx="-2450" cy="693" rx="97" ry="97" fill="#FFE39B" opacity="0.55"/><ellipse cx="5849" cy="801" rx="191" ry="191" fill="#FFE39B" opacity="0.22"/><ellipse cx="5849" cy="801" rx="97" ry="97" fill="#FFE39B" opacity="0.55"/><ellipse cx="5255" cy="895" rx="191" ry="191" fill="#FFE39B" opacity="0.22"/><ellipse cx="5255" cy="895" rx="97" ry="97" fill="#FFE39B" opacity="0.55"/><ellipse cx="4713" cy="912" rx="191" ry="191" fill="#FFE39B" opacity="0.22"/><ellipse cx="4713" cy="912" rx="97" ry="97" fill="#FFE39B" opacity="0.55"/><ellipse cx="4091" cy="839" rx="191" ry="191" fill="#FFE39B" opacity="0.22"/><ellipse cx="4091" cy="839" rx="97" ry="97" fill="#FFE39B" opacity="0.55"/><ellipse cx="3597" cy="693" rx="191" ry="191" fill="#FFE39B" opacity="0.22"/><ellipse cx="3597" cy="693" rx="97" ry="97" fill="#FFE39B" opacity="0.55"/></g><path fill="none" stroke="#6B6A52" stroke-width="21" stroke-linecap="round" d="M243 523c643 174 1147 257 1582 257c469 0 1008-153 1442-396"/><path fill="#6E553A" d="M640 651h90v84h-90z"/><path class="rbulb" fill="#FCE7AA" d="M772 801c0 48-39 87-87 87c-48 0-87-39-87-87c0-48 39-87 87-87c48 0 87 39 87 87z"/><path fill="#FFF3CC" d="M688 777c0 15-12 27-28 27c-15 0-27-12-27-27c0-16 12-28 27-28c16 0 28 12 28 28z"/><path fill="#6E553A" d="M1234 745h90v84h-90z"/><path class="rbulb" fill="#FCE7AA" d="M1366 895c0 48-39 87-87 87c-48 0-87-39-87-87c0-48 39-87 87-87c48 0 87 39 87 87z"/><path fill="#FFF3CC" d="M1282 870c0 16-12 28-27 28c-16 0-28-12-28-28c0-15 12-27 28-27c15 0 27 12 27 27z"/><path fill="#6E553A" d="M1776 763h90v83h-90z"/><path class="rbulb" fill="#FCE7AA" d="M1908 912c0 48-39 87-87 87c-48 0-87-39-87-87c0-48 39-87 87-87c48 0 87 39 87 87z"/><path fill="#FFF3CC" d="M1825 888c0 15-13 28-28 28c-15 0-28-13-28-28c0-16 13-28 28-28c15 0 28 12 28 28z"/><path fill="#6E553A" d="M2398 690h91v83h-91z"/><path class="rbulb" fill="#FCE7AA" d="M2530 839c0 48-39 87-87 87c-48 0-87-39-87-87c0-48 39-87 87-87c48 0 87 39 87 87z"/><path fill="#FFF3CC" d="M2447 815c0 15-13 28-28 28c-15 0-28-13-28-28c0-16 13-28 28-28c15 0 28 12 28 28z"/><path fill="#6E553A" d="M2892 544h90v83h-90z"/><path class="rbulb" fill="#FCE7AA" d="M3024 693c0 48-39 87-87 87c-48 0-87-39-87-87c0-48 39-87 87-87c48 0 87 39 87 87z"/><path fill="#FFF3CC" d="M2940 669c0 15-12 28-27 28c-16 0-28-13-28-28c0-15 12-28 28-28c15 0 27 13 27 28z"/><path fill="none" stroke="#6B6A52" stroke-width="21" stroke-linecap="round" d="M243 523c-643 174-1147 257-1581 257c-469 0-1008-153-1442-396"/><path fill="#6E553A" d="M-153 651h-90v84h90z"/><path class="rbulb" fill="#FCE7AA" d="M-285 801c0 48 39 87 87 87c48 0 87-39 87-87c0-48-39-87-87-87c-48 0-87 39-87 87z"/><path fill="#FFF3CC" d="M-202 777c0 15 13 27 28 27c16 0 28-12 28-27c0-16-12-28-28-28c-15 0-28 12-28 28z"/><path fill="#6E553A" d="M-747 745h-91v84h91z"/><path class="rbulb" fill="#FCE7AA" d="M-879 895c0 48 39 87 87 87c48 0 86-39 86-87c0-48-38-87-86-87c-48 0-87 39-87 87z"/><path fill="#FFF3CC" d="M-796 870c0 16 13 28 28 28c15 0 28-12 28-28c0-15-13-27-28-27c-15 0-28 12-28 27z"/><path fill="#6E553A" d="M-1289 763h-91v83h91z"/><path class="rbulb" fill="#FCE7AA" d="M-1422 912c0 48 39 87 87 87c48 0 87-39 87-87c0-48-39-87-87-87c-48 0-87 39-87 87z"/><path fill="#FFF3CC" d="M-1338 888c0 15 12 28 28 28c15 0 28-13 28-28c0-16-13-28-28-28c-16 0-28 12-28 28z"/><path fill="#6E553A" d="M-1912 690h-90v83h90z"/><path class="rbulb" fill="#FCE7AA" d="M-2044 839c0 48 39 87 87 87c48 0 87-39 87-87c0-48-39-87-87-87c-48 0-87 39-87 87z"/><path fill="#FFF3CC" d="M-1960 815c0 15 12 28 28 28c15 0 27-13 27-28c0-16-12-28-27-28c-16 0-28 12-28 28z"/><path fill="#6E553A" d="M-2405 544h-90v83h90z"/><path class="rbulb" fill="#FCE7AA" d="M-2537 693c0 48 39 87 87 87c48 0 87-39 87-87c0-48-39-87-87-87c-48 0-87 39-87 87z"/><path fill="#FFF3CC" d="M-2454 669c0 15 13 28 28 28c15 0 28-13 28-28c0-15-13-28-28-28c-15 0-28 13-28 28z"/><path fill="none" stroke="#6B6A52" stroke-width="21" stroke-linecap="round" d="M6291 523c-643 174-1147 257-1582 257c-469 0-1008-153-1442-396"/><path fill="#6E553A" d="M5895 651h-91v84h91z"/><path class="rbulb" fill="#FCE7AA" d="M5763 801c0 48 38 87 86 87c48 0 87-39 87-87c0-48-39-87-87-87c-48 0-86 39-86 87z"/><path fill="#FFF3CC" d="M5846 777c0 15 12 27 28 27c15 0 28-12 28-27c0-16-13-28-28-28c-16 0-28 12-28 28z"/><path fill="#6E553A" d="M5300 745h-90v84h90z"/><path class="rbulb" fill="#FCE7AA" d="M5168 895c0 48 39 87 87 87c48 0 87-39 87-87c0-48-39-87-87-87c-48 0-87 39-87 87z"/><path fill="#FFF3CC" d="M5252 870c0 16 12 28 27 28c16 0 28-12 28-28c0-15-12-27-28-27c-15 0-27 12-27 27z"/><path fill="#6E553A" d="M4758 763h-90v83h90z"/><path class="rbulb" fill="#FCE7AA" d="M4626 912c0 48 39 87 87 87c48 0 87-39 87-87c0-48-39-87-87-87c-48 0-87 39-87 87z"/><path fill="#FFF3CC" d="M4709 888c0 15 13 28 28 28c16 0 28-13 28-28c0-16-12-28-28-28c-15 0-28 12-28 28z"/><path fill="#6E553A" d="M4136 690h-90v83h90z"/><path class="rbulb" fill="#FCE7AA" d="M4004 839c0 48 39 87 87 87c48 0 87-39 87-87c0-48-39-87-87-87c-48 0-87 39-87 87z"/><path fill="#FFF3CC" d="M4087 815c0 15 13 28 28 28c15 0 28-13 28-28c0-16-13-28-28-28c-15 0-28 12-28 28z"/><path fill="#6E553A" d="M3642 544h-90v83h90z"/><path class="rbulb" fill="#FCE7AA" d="M3510 693c0 48 39 87 87 87c48 0 87-39 87-87c0-48-39-87-87-87c-48 0-87 39-87 87z"/><path fill="#FFF3CC" d="M3594 669c0 15 12 28 28 28c15 0 27-13 27-28c0-15-12-28-27-28c-16 0-28 13-28 28z"/>` },
      ganci: { standard: `<path fill="#6B4A2E" d="M748 266h49v125h-49z"/><path fill="none" stroke="#765232" stroke-width="45" stroke-linecap="round" d="M772 280l7 226c0 72-83 72-80-4"/><path fill="#6B4A2E" d="M1771 266h49v125h-49z"/><path fill="none" stroke="#765232" stroke-width="45" stroke-linecap="round" d="M1796 280l7 226c0 72-84 72-80-4"/><path fill="#6B4A2E" d="M2800 266h49v125h-49z"/><path fill="none" stroke="#765232" stroke-width="45" stroke-linecap="round" d="M2825 280l7 226c0 72-84 72-80-4"/>` },
      lanterna: { standard: `<g class="rlamp" opacity="%LAMP%"><ellipse cx="295" cy="1288" rx="382" ry="382" fill="#FFE39B" opacity="0.18"/><ellipse cx="295" cy="1288" rx="215" ry="215" fill="#FFE39B" opacity="0.3"/></g><path fill="none" stroke="#5F5A4A" stroke-width="17" stroke-linecap="round" d="M292 780v167"/><path fill="#5F5A4A" d="M351 968c0 25-26 45-59 45c-33 0-59-20-59-45c0-25 26-45 59-45c33 0 59 20 59 45z"/><path fill="#67624F" d="M230 1003c4-4 11-7 16-7h92c5 0 12 3 16 7l103 119c3 3 5 9 5 13v24h-344v-23c0-5 3-11 5-14z"/><path fill="#5F5A4A" d="M153 1148h278l-33 256c-1 9-9 16-17 16h-178c-8 0-16-7-17-16z"/><path fill="#F6C75F" d="M181 1162h104v237h-70z"/><path fill="#F6C75F" d="M306 1162h104l-42 237h-62z"/><path class="rflame" fill="#FCE39A" d="M344 1315c0 39-22 70-49 70c-26 0-48-31-48-70c0-38 22-69 48-69c27 0 49 31 49 69z"/><path fill="#67624F" d="M165 1434c-3-12 5-21 17-21h220c12 0 20 9 17 21l-5 18c-2 9-11 16-20 16h-204c-9 0-18-7-20-16z"/>` }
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
  const shadows = open ? [...busy.entries()].filter(([k]) => R.spots[k] && ["tappeto", "pavimento"].includes(R.spots[k].on)).map(([k, i]) => { const sp = R.spots[k];
    return `<ellipse class="rshadow" data-i="${i}" cx="${sp.x}" cy="${sp.y - 1}" rx="${(sp.w * .34).toFixed(1)}" ry="${(sp.w * .09).toFixed(1)}" fill="${sp.on === "tappeto" ? "#8E3F37" : "#A9672F"}" opacity=".3"/>`; }).join("") : "";
  // Le balconiere: una per ogni posto del muretto con almeno una metà occupata. I ganci passano sopra il bordo del muretto
  // (y 273), la cassetta pende davanti; le piante ci stanno dentro senza vaso (roomPot le disegna "nude").
  // Le balconiere: una per ogni posto del muretto con almeno una metà occupata, appoggiata sul muretto (fondo a y 276).
  // Le piante ci stanno dentro senza vaso (roomPot le disegna "nude").
  const boxes = open ? R.spots.map((sp, k) => halvesOf(R, k).some(j => busy.has(j)) ? balconieraArt(sp.x, 276, 84) : "").join("") : "";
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
