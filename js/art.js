/* Vasanicola: icone e disegni (piante, vasi, mascotte). Funzioni che restituiscono SVG. */
/* =========================================================
   Icone e illustrazioni
   ========================================================= */
const ICON = {
  drop:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5c3.6 4.5 6.5 8 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10.5 8.4 7 12 2.5z"/></svg>',
  sun:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="5"/><g stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 1.8v2.4M12 19.8v2.4M1.8 12h2.4M19.8 12h2.4M4.8 4.8l1.7 1.7M17.5 17.5l1.7 1.7M4.8 19.2l1.7-1.7M17.5 6.5l1.7-1.7"/></g></svg>',
  leaf:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 3C10 3 4 8 4 15c0 2 .6 3.6 1.4 4.6C7 14 11 10 16 8c-4.4 2.6-7.6 6.5-9 12.3.9.5 2 .7 3 .7 7 0 10-7 10-18z"/></svg>',
  pot:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9h16v3H4zM5.5 13h13l-1.6 8H7.1z"/><path d="M12 9V5M12 5c0-2 2-3 4-3-.2 2-1.8 3-4 3zM12 6c0-1.6-1.6-2.6-3.4-2.6.2 1.6 1.6 2.6 3.4 2.6z"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>',
  lock:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 10V8a5 5 0 0 1 10 0v2h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V8a3 3 0 0 0-6 0z"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  path:'<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="6" r="3"/><circle cx="19" cy="22" r="3"/><path d="M9 9c0 6 10 4 10 10"/></svg>',
  serra:'<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"><path d="M4 12L14 4l10 8v12H4z"/><path d="M14 24v-7M14 17c0-3 2.5-4.5 5-4.5-.3 3-2.3 4.5-5 4.5zM14 19c0-2.4-2-3.6-4.2-3.6.3 2.4 2 3.6 4.2 3.6z"/></svg>',
  alert:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5L23 21.5H1z"/><path d="M12 9v6M12 17.6v.4" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>',
  pencil:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/></svg>',
  shop:'<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"><path d="M5 10h18l-1.6 13H6.6z"/><path d="M10 10V8a4 4 0 0 1 8 0v2" stroke-linecap="round"/></svg>',
  book:'<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"><path d="M5 5h7a3 3 0 0 1 3 3v15a2.5 2.5 0 0 0-2.5-2.5H5zM23 5h-6a3 3 0 0 0-3 3v15a2.5 2.5 0 0 1 2.5-2.5H23z"/></svg>'
};
const POTS = { basilico:"#e0773a", pothos:"#5b8def", sansevieria:"#f2c230", menta:"#fe5d84", olivo:"#2fae9e", rosmarino:"#d9534f", lavanda:"#f2a541", ficodindia:"#7d6bd6", monstera:"#c98b5a", calathea:"#3a6ea5", orchidea:"#bcd9ea", felce:"#8a5a44", zamioculcas:"#d1495b", spatifillo:"#5bc0be", limone:"#e07a5f", salvia:"#8d99ae", ficus:"#f4a261", geranio:"#2a9d8f", petunia:"#f6bd60", ortensia:"#f7f7f2", bouganville:"#9c6644", dionea:"#6d597a", sarracenia:"#355070", drosera:"#b56576", nepenthes:"#e9c46a", alocasia:"#264653", fittonia:"#f28482", maranta:"#84a59d", begonia:"#2b2d42", echeveria:"#e5989b", haworthia:"#6d6875", mammillaria:"#d4a373", lithops:"#bc6c25", gardenia:"#457b9d", kumquat:"#2a9d8f", cephalotus:"#7b2cbf", vanda:"#a47148" };
// Disegno del vaso: "back" va dietro alla pianta (corde del vaso appeso), "front" davanti
// Vaso di base: stessa forma per tutte le piante, cambia solo il colore.
// Bordo largo e arrotondato, due fasce più scure, terriccio come lunetta sul bordo.
const shade = (hex, k = .72) => "#" + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");
function floraPot(c, wet){
  const d = shade(c);
  return `<path d="M30 97H90V111C90 121 84 126.7 74 126.7H46C36 126.7 30 121 30 111z" fill="${c}"/><path d="M32.8 120.5H87.2C85 124.6 80 126.7 74 126.7H46C40 126.7 35 124.6 32.8 120.5z" fill="${d}"/><rect x="30" y="99" width="60" height="3.4" fill="${d}"/><rect x="26.6" y="82" width="66.8" height="17.4" rx="3.6" fill="${c}"/><path d="M30 82.5A30 2.6 0 0 0 90 82.5z" fill="${wet ? "#1d140c" : "#272727"}"/>` +
    (wet ? '<ellipse cx="68" cy="83.4" rx="11" ry="1" fill="#8fcaff" opacity=".85"/>' : "");
}
// Vaso autoirrigante da Recraft (1254x1254): oblò con l'acqua, beccuccio a destra. Rimpicciolito perché la terra cada
// dove cade negli altri vasi (y 83) e il fondo arrivi dove arrivano gli altri (y 127, così poggia giusto su mensole e tappeto).
// È più alto e un po' più stretto degli altri vasi.
const SELFPOT = `<g transform="translate(2.32 20.44) scale(0.092)"><path fill="#F6E7D5" d="M591.5 636C588.2 629.7 665.5 631.5 662.7 635.9C669.5 636.4 676.2 636.3 683 636.3C687 636.3 691 636.9 695 637C699.2 637.2 703.3 637.3 707.5 637.4C711 637.5 714.5 638 718 638.3C723.6 638.8 729.2 639.1 734.8 639.5C739.7 639.9 744.8 641 749.8 641.6C754.2 642.1 758 643.5 762.2 644.5C763 644.7 763.7 644.8 764.5 644.9C775.7 644.9 786.8 646.6 798 647.4C799.3 647.5 800.5 647.6 801.8 647.8C806.7 648.5 811.6 648.9 816.5 649.5C818.9 649.8 821.3 650.3 823.8 650.5C828.2 650.9 833.8 652.2 838.2 652.9C846.1 654.1 854 656.8 861.8 658.6C864.9 659.3 868.2 660.5 871.2 661.6C871.2 661.6 871.6 661.7 871.6 661.8C883.2 666.9 890.8 670.8 898 681.8C902.2 688.3 907.3 702.8 908.5 708.5C910.1 716 910.5 718.4 911.3 726C911.8 731.6 912.6 744.7 911.8 751C910.1 764.6 910.1 774.8 900.6 786.1C895.8 791.8 887.7 795.4 880.9 797.9C881.1 809.6 881.1 821.5 880.9 833.2C880.9 834.7 880.6 836.1 880.5 837.5C880.3 842.1 880.4 851.8 879.7 857.2C880.1 857.3 880.6 857.3 881 857.4C896.8 860.3 898.1 858 912.3 850.5C914.4 849.4 916.4 847.8 918.5 846.6C923.8 843.4 929 840.2 934.3 837C937 835.4 940.6 833.7 943.8 832.8C950.9 829.8 958.1 829.8 965.1 832.7C967.9 833.9 970.6 835.1 973.3 836.3C978.7 838.7 979.2 839.8 983.8 843.2C993.8 850.4 1002.7 863.3 1006.2 874.5C1010.6 888.4 1003 901.8 987.7 901.8C982.5 901.7 977.7 900.1 972.9 898.1C972.9 898.1 971.6 899.2 971.6 899.2C968.8 901.5 966.3 903.7 963.6 906.1C960.9 908.6 957.9 910.9 955.1 913.3C951.4 916.4 947.5 919.3 943.8 922.5C938.6 927.1 932.9 931.1 927.6 935.6C924.1 938.6 920.4 941.2 917 944.2C917 944.2 916.4 944.7 916.4 944.7C911.7 948.5 906.6 951.6 902 955.5C893.1 963.1 880.5 971.5 869.1 963.7C868.6 963.3 868.3 963.2 867.7 963.1C867.7 963.1 867.6 965.2 867.6 965.2C867 973.1 864.7 983.6 863.4 990.5C862.2 996.5 861.6 1002.5 860.4 1008.5C859.5 1013.1 858.6 1017.7 857.9 1022.2C857.6 1023.8 857.4 1025.4 856.8 1026.9C855.9 1034.4 853.9 1041.8 852.4 1049.2C850.5 1058.7 846.9 1073.3 843.8 1082.9C841.8 1089.2 839.4 1095.3 837.2 1101.5C837.2 1101.5 837 1102.3 837 1102.3C837 1102.3 836.8 1103.1 836.8 1103.1C832.9 1111.6 831.9 1113.8 826.6 1122C824.5 1125.2 817 1134.5 814.5 1136.5C807.1 1142.6 799.1 1148.3 790 1151.6C783.9 1153.8 777.7 1155.8 771.2 1156.5C762.3 1157.5 753.5 1158.6 744.5 1159.1C729.3 1160 714.2 1160.8 699 1160.9C692.6 1161 686.2 1161.4 679.8 1161.4C670.1 1161.5 660.4 1161.8 650.8 1162.2C643.9 1162.5 637.1 1162.1 630.2 1162.3C630.2 1162.3 629 1162.3 629 1162.3C629 1162.3 628.2 1162.3 628.2 1162.3C617.4 1162.1 606.5 1162.2 595.7 1161.7C584.3 1161.2 572.9 1161.8 561.5 1161.3C551.3 1160.8 541 1160.7 530.8 1160.1C513.9 1159.3 497.1 1158.5 480.5 1155.5C468.6 1153.4 451.1 1144.6 442.6 1135.9C432.6 1125.6 426.6 1116.1 421.6 1103C419.5 1099 418.1 1094.5 416.7 1090.2C413.5 1080 410.6 1069.8 408.1 1059.5C407.1 1055.4 406.3 1051.1 405.1 1047C403.4 1040.7 402.4 1034.7 401 1028.3C401 1028.3 400.7 1027 400.7 1027C400.3 1025.7 399.9 1024.4 399.6 1023C397.4 1013.5 395.7 1003.9 393.7 994.4C393.7 994.4 393.6 993.8 393.6 993.8C392.9 988.9 391.5 980.4 390.4 975.5C388 963.5 386.4 951.3 384.5 939.2C384.3 937.8 384.2 936.3 384.1 934.8C383.3 931 383.1 927.1 382.4 923.2C381.1 916 380.4 908.6 379.4 901.2C378.1 892.5 377.6 883.5 376.4 874.8C376.2 873.8 376.4 872.8 376.3 871.8C375.6 864 374.9 856.2 374.2 848.4C373.8 842.9 373.8 837.3 373.3 831.8C373.1 829.3 372.7 826.9 372.8 824.5C373.1 815.5 372.6 806.5 372.4 797.5C367.5 796.1 363 793.5 358.7 790.8C353.3 787.4 349.7 781.8 347 776C341.8 764.8 341.4 741.4 342.3 730.5C342.9 723.7 344.1 717.2 345.3 710.5C347.5 698.3 353.7 682.5 362.4 673.7C363.4 672.8 367.1 669.7 368.3 669C370.9 667.4 375.2 664.7 377.8 663.7C379.6 663 381.3 662.1 383 661.5C391.4 658.7 399.8 656.1 408.5 654.5C413.2 653.7 417.9 652.5 422.7 651.8C426.4 651.2 430.1 650.8 433.9 650.3C439.4 649.4 445 649 450.6 648.2C453.6 647.8 456.5 647.7 459.5 647.3C461.2 647 462.8 646.6 464.5 646.5C465.9 646.4 467.3 646.5 468.8 646.3C473.1 645.9 483.2 645 489.1 644.9C489.7 644.8 489.7 644.8 490.2 644.7C492.9 644.3 495.5 643.3 498.1 642.7C515.9 638.6 537.5 638.6 555 636.9C556.4 636.7 557.8 637 559.2 637C559.2 637 560 636.9 560 636.9C570.1 636.4 580.1 636.2 590.2 636.1C590.2 636.1 591.5 636 591.5 636Z"/><path fill="#83B8C0" d="M591.5 636C588.2 629.7 665.5 631.5 662.7 635.9C669.5 636.4 676.2 636.3 683 636.3C687 636.3 691 636.9 695 637C699.2 637.2 703.3 637.3 707.5 637.4C711 637.5 714.5 638 718 638.3C723.6 638.8 729.2 639.1 734.8 639.5C739.7 639.9 744.8 641 749.8 641.6C754.2 642.1 758 643.5 762.2 644.5C763 644.7 763.7 644.8 764.5 644.9C775.7 644.9 786.8 646.6 798 647.4C799.3 647.5 800.5 647.6 801.8 647.8C806.7 648.5 811.6 648.9 816.5 649.5C818.9 649.8 821.3 650.3 823.8 650.5C828.2 650.9 833.8 652.2 838.2 652.9C846.1 654.1 854 656.8 861.8 658.6C864.9 659.3 868.2 660.5 871.2 661.6C871.2 661.6 871.6 661.7 871.6 661.8C883.2 666.9 890.8 670.8 898 681.8C902.2 688.3 907.3 702.8 908.5 708.5C910.1 716 910.5 718.4 911.3 726C911.8 731.6 912.6 744.7 911.8 751C910.1 764.6 910.1 774.8 900.6 786.1C895.8 791.8 887.7 795.4 880.9 797.9C880 798 879.7 798 878.7 798.3C864.4 802.7 849.5 804.5 834.7 806.8C832.4 807.1 830.1 807.4 827.8 807.6C827.8 807.6 825.5 807.9 825.5 807.9C778.4 812.9 735.3 813.9 689.2 815.2C689.2 815.2 687.8 815.3 687.8 815.3C649.9 815.9 612.1 815.9 574.2 815.5C574.2 815.5 572.8 815.4 572.8 815.4C529.2 814.5 493.9 813.2 450.5 810C436.2 809 422 807 407.8 805.1C396.3 803.6 384.9 801 373.8 797.8C373.4 797.7 372.9 797.6 372.4 797.5C367.5 796.1 363 793.5 358.7 790.8C353.3 787.4 349.7 781.8 347 776C341.8 764.8 341.4 741.4 342.3 730.5C342.9 723.7 344.1 717.2 345.3 710.5C347.5 698.3 353.7 682.5 362.4 673.7C363.4 672.8 367.1 669.7 368.3 669C370.9 667.4 375.2 664.7 377.8 663.7C379.6 663 381.3 662.1 383 661.5C391.4 658.7 399.8 656.1 408.5 654.5C413.2 653.7 417.9 652.5 422.7 651.8C426.4 651.2 430.1 650.8 433.9 650.3C439.4 649.4 445 649 450.6 648.2C453.6 647.8 456.5 647.7 459.5 647.3C461.2 647 462.8 646.6 464.5 646.5C465.9 646.4 467.3 646.5 468.8 646.3C473.1 645.9 483.2 645 489.1 644.9C489.7 644.8 489.7 644.8 490.2 644.7C492.9 644.3 495.5 643.3 498.1 642.7C515.9 638.6 537.5 638.6 555 636.9C556.4 636.7 557.8 637 559.2 637C559.2 637 560 636.9 560 636.9C570.1 636.4 580.1 636.2 590.2 636.1C590.2 636.1 591.5 636 591.5 636Z"/><path fill="#5F3923" d="M591.5 636C588.2 629.7 665.5 631.5 662.7 635.9C669.5 636.4 676.2 636.3 683 636.3C687 636.3 691 636.9 695 637C699.2 637.2 703.3 637.3 707.5 637.4C711 637.5 714.5 638 718 638.3C723.6 638.8 729.2 639.1 734.8 639.5C739.7 639.9 744.8 641 749.8 641.6C754.2 642.1 758 643.5 762.2 644.5C763 644.7 763.7 644.8 764.5 644.9C769.9 648.5 774.4 648.4 778.8 654.8C779.2 655.4 779.6 656 780 656.5C802.5 658 827.6 659.4 849 668.1C877.6 679.8 860.1 689.3 839.2 693.3C817.5 697.6 795.4 699.3 773.2 700.6C753.2 701.7 733.3 702.6 713.2 703.3C713.2 703.3 711.5 703.3 711.5 703.3C676.8 704.1 642 704.4 607.2 704.3C607.2 704.3 604.2 704.3 604.2 704.3C574.1 704 543.9 703.4 513.8 702.4C513.8 702.4 512 702.3 512 702.3C499.9 701.7 487.8 701.1 475.8 700.4C467.2 700 388.7 695.4 390.1 679.8C391.2 667.4 434.4 660 444.2 659C453.9 657.9 463.6 657 473.3 656.5C475.6 653.5 477.8 651.2 481 649.2C483.6 647.6 486.7 646.7 489.1 644.9C489.7 644.8 489.7 644.8 490.2 644.7C492.9 644.3 495.5 643.3 498.1 642.7C515.9 638.6 537.5 638.6 555 636.9C556.4 636.7 557.8 637 559.2 637C559.2 637 560 636.9 560 636.9C570.1 636.4 580.1 636.2 590.2 636.1C590.2 636.1 591.5 636 591.5 636Z"/><path fill="#6D4025" d="M688.8 671.5C689.9 671.5 691.1 671.5 692.2 671.5C699.9 671.7 709.5 675.5 713 682.7C717.3 691.5 710.5 692.4 703.2 692.5C693 692.6 682.7 692.5 672.5 692.3C660.6 692.1 669.1 671.5 688.8 671.5Z"/><path fill="#6D4025" d="M805.2 668.2C813.5 668 826.1 672.2 828 681.5C829.4 688.1 826.8 688.4 821.2 688.5C821.2 688.5 819.8 688.5 819.8 688.5C810.4 688.4 801.1 688.5 791.8 688.5C787.9 688.5 783.3 688.5 783.7 683.3C784.6 672.9 796.2 668.3 805.2 668.2Z"/><path fill="#6D4025" d="M530.8 664.5C535.4 664.5 540.3 666.2 544 669.1C548.6 672.7 555.2 684.8 544.8 684.9C540.1 685 535.4 685 530.8 685.1C530.8 685.1 530.2 685.1 530.2 685.1C525.1 685.3 519.9 685.2 514.7 685.1C510.5 685 508.2 682.8 509 678.5C510.7 668.2 521.6 664.4 530.8 664.5Z"/><path fill="#83B8C0" d="M943.8 832.8C950.9 829.8 958.1 829.8 965.1 832.7C967.9 833.9 970.6 835.1 973.3 836.3C978.7 838.7 979.2 839.8 983.8 843.2C993.8 850.4 1002.7 863.3 1006.2 874.5C1010.6 888.4 1003 901.8 987.7 901.8C982.5 901.7 977.7 900.1 972.9 898.1C972.9 898.1 971.6 899.2 971.6 899.2C968.8 901.5 966.3 903.7 963.6 906.1C960.9 908.6 957.9 910.9 955.1 913.3C951.4 916.4 947.5 919.3 943.8 922.5C938.6 927.1 932.9 931.1 927.6 935.6C924.1 938.6 920.4 941.2 917 944.2C917 944.2 916.4 944.7 916.4 944.7C911.7 948.5 906.6 951.6 902 955.5C893.1 963.1 880.5 971.5 869.1 963.7C868.6 963.3 868.3 963.2 867.7 963.1C867.7 963.1 867.6 965.2 867.6 965.2C867 973.1 864.7 983.6 863.4 990.5C862.2 996.5 861.6 1002.5 860.4 1008.5C859.5 1013.1 858.6 1017.7 857.9 1022.2C857.6 1023.8 857.4 1025.4 856.8 1026.9C856.1 1027 855.4 1027.2 854.8 1027.5C849 1029.9 842.9 1031.4 836.8 1032.5C815.1 1036.5 793.2 1038.1 771.2 1039.4C745.6 1040.8 720 1041.4 694.3 1041.5C710.1 1030.8 721.4 1016 729.8 999.3C737.8 983.2 741.4 966 741.5 948.1C760.5 948.2 782.2 947.2 800.8 946.4C818.8 945.6 836.9 944.2 854.8 941C845.1 920.8 839.2 887 854.2 868C861.3 859.1 868.8 857 879.7 857.2C880.1 857.3 880.6 857.3 881 857.4C896.8 860.3 898.1 858 912.3 850.5C914.4 849.4 916.4 847.8 918.5 846.6C923.8 843.4 929 840.2 934.3 837C937 835.4 940.6 833.7 943.8 832.8Z"/><path fill="#4F8A92" d="M954.9 845.7C959.5 843.8 964.2 843.8 968.7 845.6C970.5 846.4 972.3 847.2 974 848C977.5 849.5 977.8 850.3 980.9 852.4C987.3 857.1 993.1 865.5 995.4 872.7C998.3 881.8 993.3 890.4 983.4 890.4C980 890.4 976.9 889.3 973.8 888.1C971.1 886.8 967.3 884 965.7 882.6C963.3 880.6 961 878.4 958.7 876.2C958.5 876 958.4 875.8 958.2 875.5C952.5 867.8 946.4 856.6 953.5 847.6C954.1 846.8 954.7 846.6 954.9 845.7Z"/><path fill="#6FA4AB" d="M949.6 879.9C953.2 883.2 956.7 886.6 960.4 889.8C962.9 891.8 968.8 896.1 972.9 898.1C972.9 898.1 971.6 899.2 971.6 899.2C968.8 901.5 966.3 903.7 963.6 906.1C960.9 908.6 957.9 910.9 955.1 913.3C951.4 916.4 947.5 919.3 943.8 922.5C938.6 927.1 932.9 931.1 927.6 935.6C924.1 938.6 920.4 941.2 917 944.2C917 944.2 916.4 944.7 916.4 944.7C911.7 948.5 906.6 951.6 902 955.5C893.1 963.1 880.5 971.5 869.1 963.7C868.6 963.3 868.3 963.2 867.7 963.1C867.3 962.5 867 961.9 866.5 961.3C863 956.8 860 952 857.5 946.9C858.5 946.9 859.5 946.9 860.5 946.9C877 946.9 896.6 934.3 909.5 925C917.7 919.2 925.9 913.3 933.8 907C939.4 902.6 945.2 898.3 950.1 893.2C950.1 890.8 950 888.4 950 886C949.9 883.4 949.6 882.2 949.6 879.9Z"/><path fill="#6FA4AB" d="M836.8 1103.1C832.9 1111.6 831.9 1113.8 826.6 1122C824.5 1125.2 817 1134.5 814.5 1136.5C807.1 1142.6 799.1 1148.3 790 1151.6C783.9 1153.8 777.7 1155.8 771.2 1156.5C762.3 1157.5 753.5 1158.6 744.5 1159.1C729.3 1160 714.2 1160.8 699 1160.9C692.6 1161 686.2 1161.4 679.8 1161.4C670.1 1161.5 660.4 1161.8 650.8 1162.2C643.9 1162.5 637.1 1162.1 630.2 1162.3C630.2 1162.3 629 1162.3 629 1162.3C629 1162.3 628.2 1162.3 628.2 1162.3C617.4 1162.1 606.5 1162.2 595.7 1161.7C584.3 1161.2 572.9 1161.8 561.5 1161.3C551.3 1160.8 541 1160.7 530.8 1160.1C513.9 1159.3 497.1 1158.5 480.5 1155.5C468.6 1153.4 451.1 1144.6 442.6 1135.9C432.6 1125.6 426.6 1116.1 421.6 1103C421.6 1103 422.8 1103.6 422.8 1103.6C437.7 1111.4 460.9 1114 477.8 1115.4C513.6 1118.4 549.7 1118.8 585.8 1119.1C585.8 1119.1 592.5 1119.2 592.5 1119.2C622.1 1119.2 651.7 1118.9 681.2 1118.2C720.4 1117.2 759.6 1115.4 798.5 1111C812.9 1109.4 823.2 1107.6 835.9 1103.3C835.9 1103.3 836.8 1103.1 836.8 1103.1Z"/><path fill="#83B8C0" d="M384.1 934.8C389.1 937.9 394.3 939.4 399.9 940.8C409.8 943.2 425.4 944.8 435 945.5C460.7 947.3 486.6 948.1 512.4 948.1C512.4 970.1 517.5 989.5 528.8 1008.5C536 1020.6 548.4 1033.9 558.8 1041.5C552 1041.3 545.3 1041.5 538.5 1041.4C505.4 1040.6 472.4 1039.5 439.5 1035.9C428.1 1034.6 412.8 1032.4 402.5 1027.6C401.9 1027.3 401.4 1027.2 400.7 1027C400.3 1025.7 399.9 1024.4 399.6 1023C397.4 1013.5 395.7 1003.9 393.7 994.4C393.7 994.4 393.6 993.8 393.6 993.8C392.9 988.9 391.5 980.4 390.4 975.5C388 963.5 386.4 951.3 384.5 939.2C384.3 937.8 384.2 936.3 384.1 934.8Z"/><path fill="#E0D0C1" d="M627.2 846.5C683.3 846.8 728.6 892.2 728.8 948.2C728.9 1004.3 683.8 1049.9 627.8 1050.5C571.2 1051 525 1005.3 524.8 948.7C524.7 892.2 570.7 846.3 627.2 846.5Z"/><path fill="#44B5E1" d="M542.2 937C547.7 896.8 580.7 866 621.2 863.3C661.7 860.6 698.5 886.8 709.2 926C718.3 959.4 706.4 995 678.9 1016.1C651.5 1037.3 614 1039.7 584 1022.4C554.1 1005 537.5 971.3 542.2 937Z"/><path fill="#83B8C0" d="M542.2 937C547.7 896.8 580.7 866 621.2 863.3C661.7 860.6 698.5 886.8 709.2 926C701.3 926.5 697 926.2 688.4 928.8C683.2 930.4 678.2 932.4 673 933.9C657.9 938.5 641.5 938.6 626.4 934.2C621.1 932.6 616 930.7 610.7 929.2C597.4 925.4 583 924.7 569.8 928.6C560.6 931.2 551.9 935.2 542.5 936.9C542.5 936.9 542.2 937 542.2 937Z"/><path fill="#BEE6F1" d="M605.2 954.6C614.6 954.7 622.1 962.2 622.1 971.5C622.1 980.9 614.6 988.4 605.2 988.5C595.9 988.5 588.3 980.9 588.3 971.5C588.3 962.2 595.9 954.6 605.2 954.6Z"/><path fill="#BEE6F1" d="M641.2 988.6C644.8 988.5 648.1 990.3 649.8 993.4C651.6 996.4 651.6 1000.2 649.8 1003.2C648.1 1006.2 644.8 1008 641.2 1008C636 1007.8 631.8 1003.5 631.8 998.3C631.8 993 636 988.8 641.2 988.6Z"/></g>`;
function potDrawing(id, model, color, wet){
  const soilC = wet ? "#33200f" : "#5a3b22";
  const soil = (rx = 30) => `<ellipse cx="60" cy="86" rx="${rx}" ry="3.5" fill="${soilC}" opacity=".9"/>${wet ? '<ellipse cx="66" cy="85.5" rx="13" ry="1.8" fill="#8fcaff" opacity=".85"/>' : ""}`;
  const body = c => `<path d="M30 92h60l-6 36H36z" fill="${c}"/><rect x="26" y="84" width="68" height="12" rx="4" fill="${c}"/><rect x="26" y="84" width="68" height="5" rx="2.5" fill="#000" opacity=".12"/>`;
  if (id === "tillandsia") return { back:"", front:`<path d="M22 98c10-7 64-9 76-2c5 3 5 11 0 13c-15 6-64 6-76 0c-5-3-5-8 0-11z" fill="#a47148"/><path d="M34 103c14 2 36 2 52-1M44 98c8-1 20-1 28 0" stroke="#7a5230" stroke-width="2" fill="none" stroke-linecap="round"/>` };
  if (id === "vanda") return { back:'<path d="M36 84L60 6M84 84L60 6" stroke="#9c7a5a" stroke-width="1.4"/>', front:`<rect x="34" y="82" width="52" height="20" rx="3" fill="none" stroke="#8b5a32" stroke-width="3"/><path d="M34 92h52M47 82v20M60 82v20M73 82v20" stroke="#8b5a32" stroke-width="2"/>` };
  if (model === "terracotta") return { back:"", front: body("#c8693a") + `<path d="M33 106h54M35 116h50" stroke="#a9532c" stroke-width="1.6"/>` + soil() };
  if (model === "autoirrigante") return { back:"", front: SELFPOT + (wet ? '<ellipse cx="68" cy="82.4" rx="10" ry="1.1" fill="#8fcaff" opacity=".85"/>' : "") };
  if (model === "appeso") return { back:'<path d="M30 86L60 2M90 86L60 2" stroke="#b08968" stroke-width="1.6"/>', front:`<path d="M26 88h68c0 22-15 38-34 38S26 110 26 88z" fill="#efe6d8"/><rect x="24" y="82" width="72" height="9" rx="4" fill="#e0d2bd"/>` + soil(32) };
  if (model === "balconiera") return { back:"", front:`<rect x="12" y="86" width="96" height="40" rx="4" fill="#b07a4a"/><path d="M12 99h96M12 112h96" stroke="#8b5a32" stroke-width="2"/><rect x="10" y="82" width="100" height="8" rx="3" fill="#9c6a3e"/>` + soil(46) };
  // Coprivaso dell'ex: ceramica rosa con un cuore
  if (model === "coprivasoex") return { back:"", front: body("#F5D3D9") + `<rect x="26" y="88" width="68" height="3" fill="#E7A9B4"/>` +
    `<path d="M60 118c-8-5.6-12.5-9.4-12.5-14.2a5.6 5.6 0 0 1 12.5-2.8a5.6 5.6 0 0 1 12.5 2.8c0 4.8-4.5 8.6-12.5 14.2z" fill="#D9534F"/>` +
    soil() };
  if (model === "coprivaso") return { back:"", front: body("#f7f4ee") + `<rect x="26" y="88" width="68" height="3" fill="#3b6ea5"/>` +
    [[46,108],[60,112],[74,108]].map(([x, y]) => [0,72,144,216,288].map(r => `<ellipse cx="${x}" cy="${y - 3}" rx="1.8" ry="3" transform="rotate(${r} ${x} ${y})" fill="#3b6ea5"/>`).join("") + `<circle cx="${x}" cy="${y}" r="1.4" fill="#f2c230"/>`).join("") + soil() };
  return { back:"", front: floraPot(color, wet) };
}
// bare = true: solo la pianta, senza vaso (serve alla scena della prova del dito, che ha il suo vaso grande)
function plantSVG(id, size = 120, state = "sana", stage = "adulta", model = null, bare = false){
  const pot = POTS[id] || "#e0773a";
  const wet = ["zuppa","fradicia","marcita"].includes(state);
  // Le piante con illustrazione dettagliata (FLORA) hanno il vaso dietro: le foglie ricadono sul bordo
  const fl = typeof FLORA !== "undefined" && FLORA[id];
  // chi non vive nella terra (tillandsia) ha un supporto suo al posto del vaso di base
  const pd = fl && fl.support && !model ? { back: fl.support(wet), front: "" } : fl && !model ? { back: floraPot(pot, wet), front: "" } : potDrawing(id, model, pot, wet);
  // dove nasce la pianta: sul terriccio del vaso (86) o sul suo supporto (baseY); seme, germoglio e piantina si spostano lì
  const by = (fl && fl.baseY) || 86, shift = inner => by === 86 ? inner : `<g transform="translate(0 ${by - 86})">${inner}</g>`;
  // Il vaso sta sempre DIETRO alla pianta: foglie e rami che ricadono passano davanti al bordo, mai dietro.
  // Unica eccezione la vanda, che sta dentro un cestino a listelli (le foglie escono dalle fessure).
  // I disegni vecchi nascevano a y 86: li alziamo di 2 così il fusto parte dal terriccio e non dal bordo.
  const behind = id !== "vanda", potBack = bare ? "" : pd.back + (behind ? pd.front : ""), potSvg = bare || behind ? "" : pd.front;
  const lift = s => fl ? s : `<g transform="translate(0 -2)">${s}</g>`;
  // Chi sa piegarsi da solo (draw) non usa la rotazione CSS: si affloscia sia con la sete sia con troppa acqua
  // (le radici fradice non respirano e la pianta cede come se avesse sete)
  const droop = { assetata: .45, appassita: 1, zuppa: .25, fradicia: .6 }[state] || 0, own = (fl && fl.draw ? " own" : "") + (fl && fl.tint ? " tint" : "");
  // chi ha un disegno secco suo (dry) lo usa al posto del moncherino generico
  if (state === "secca" && fl && fl.dry && stage === "adulta") return `<svg width="${size}" height="${size * 1.1}" viewBox="0 0 120 132" aria-hidden="true" class="p-secca">${potBack}<g class="leaves">${fl.draw(1, "secca")}</g>${potSvg}</svg>`;
  if (state === "marcita" && fl && fl.rot && stage === "adulta") return `<svg width="${size}" height="${size * 1.1}" viewBox="0 0 120 132" aria-hidden="true" class="p-marcita">${potBack}<g class="leaves">${fl.draw(1, "marcita")}</g>${potSvg}</svg>`;
  if (state === "secca") return `<svg width="${size}" height="${size * 1.1}" viewBox="0 0 120 132" aria-hidden="true">${potBack}${potSvg}<ellipse cx="60" cy="80" rx="7" ry="5" fill="#8a5a2b"/><path d="M60 76c0-6 4-9 8-9-1 5-4 8-8 9z" fill="#9db86a" opacity=".85"/></svg>`;
  if (state === "marcita") return `<svg width="${size}" height="${size * 1.1}" viewBox="0 0 120 132" aria-hidden="true">${potBack}${potSvg}<path d="M60 84c-1-6-6-9-14-9" stroke="#5e5130" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="44" cy="80" rx="11" ry="4" transform="rotate(-12 44 80)" fill="#6f6a35"/><ellipse cx="74" cy="81" rx="10" ry="3.5" transform="rotate(10 74 81)" fill="#5f5a2e"/><ellipse cx="60" cy="80" rx="6" ry="4" fill="#8a5a2b"/></svg>`;
  // Seme e germoglio sono uguali per tutte le piante; la piantina è la pianta adulta in piccolo
  const wrap = inner => `<svg width="${size}" height="${size * 1.1}" viewBox="0 0 120 132" aria-hidden="true" class="p-${state}">${potBack}<g class="leaves">${lift(inner)}</g>${potSvg}</svg>`;
  if (stage === "seme") return wrap(shift(`<ellipse cx="60" cy="83" rx="5" ry="3.6" fill="#8a5a2b"/><path d="M58 81l2 2 2-3" stroke="#c99a5b" stroke-width="1.4" fill="none" stroke-linecap="round"/>`));
  if (stage === "germoglio") return wrap(shift(`<path d="M60 86V68" stroke="#3f8f4e" stroke-width="3" stroke-linecap="round"/><ellipse cx="53" cy="66" rx="7" ry="4" transform="rotate(-25 53 66)" fill="#5cc875"/><ellipse cx="67" cy="66" rx="7" ry="4" transform="rotate(25 67 66)" fill="#4fb867"/>`));
  let leaves = "", over = "";
  if (fl) leaves = fl.draw ? fl.draw(droop, state) : fl.leaves;
  else if (id === "basilico") {
    const pairs = [[60,40,0],[47,52,-28],[73,52,28],[44,66,-35],[76,66,35],[60,26,0]];
    leaves = `<path d="M60 86V30M60 70l-14-10M60 70l14-10M60 56l-12-8M60 56l12-8" stroke="#2c7d3f" stroke-width="3" stroke-linecap="round" fill="none"/>` +
      pairs.map(([x,y,r]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="15" transform="rotate(${r} ${x} ${y})" fill="#43b05c"/><path d="M${x} ${y - 11}v22" stroke="#2c8a45" stroke-width="1.4" transform="rotate(${r} ${x} ${y})"/>`).join("");
  } else if (id === "pothos") {
    const heart = (x, y, r, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 12C-14 2-12-12 0-6 12-12 14 2 0 12z" fill="#2f8f4e"/><path d="M-6-4c3 1 4 6 3 10M3-6c2 3 1 7-1 11" stroke="#e8e27a" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>`;
    leaves = `<path d="M50 86c-8 10-18 22-22 38M70 86c8 8 16 20 18 36M60 86c0-14 2-30 0-44" stroke="#2c7d3f" stroke-width="3" fill="none" stroke-linecap="round"/>` +
      [heart(60,40,0,1.1),heart(46,56,-30),heart(74,56,30),heart(36,104,-50,.9),heart(30,122,-20,.8),heart(84,100,40,.9),heart(88,118,15,.8)].join("");
  } else if (id === "sansevieria") {
    const blade = (x, h, r, w = 11) => `<g transform="rotate(${r} ${x} 86)"><path d="M${x - w / 2} 86C${x - w / 2 - 2} ${86 - h * .6} ${x - 2} ${86 - h} ${x} ${86 - h}C${x + 2} ${86 - h} ${x + w / 2 + 2} ${86 - h * .6} ${x + w / 2} 86z" fill="#2e6b3a" stroke="#e1c84a" stroke-width="2.4"/><path d="M${x - 2} 80l4-6M${x - 2} 66l4-6M${x - 2} 52l4-6" stroke="#4f9a5c" stroke-width="2"/></g>`;
    leaves = blade(60,70,0,13) + blade(46,56,-12) + blade(74,60,12) + blade(38,42,-22,10) + blade(82,46,22,10);
  } else if (id === "menta") {
  } else if (id === "olivo") {
    // tronco nodoso + chioma di foglie strette, verdi sopra e argentate sotto, qualche oliva
    const lf = (x, y, r, c) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="7.5" transform="rotate(${r} ${x} ${y})" fill="${c}"/>`;
    const crown = [[44,30],[56,22],[70,26],[80,36],[38,44],[52,40],[66,40],[76,50],[46,54],[62,54],[34,58],[86,58]];
    leaves = `<path d="M60 86c-2-10 4-16 0-26-3-7 2-12 6-18M60 62c-6-6-12-8-18-14M62 56c6-4 12-6 16-12" stroke="#7a5a3a" stroke-width="5" fill="none" stroke-linecap="round"/>` +
      crown.map(([x,y], k) => lf(x, y, (k * 47) % 140 - 70, k % 3 ? "#7d9a6a" : "#b9c8b1") + lf(x + 6, y + 4, (k * 31) % 120 - 60, "#6d8a5c")).join("") +
      `<circle cx="50" cy="48" r="3" fill="#3b2a4a"/><circle cx="70" cy="46" r="3" fill="#3b2a4a"/><circle cx="62" cy="34" r="2.6" fill="#55703a"/>`;
  } else if (id === "rosmarino") {
    // rametti dritti fitti di aghi, qualche fiorellino azzurro
    const stem = (x, h, r) => `<g transform="rotate(${r} ${x} 86)"><path d="M${x} 86V${86 - h}" stroke="#5b6b45" stroke-width="2.4"/>` +
      Array.from({ length: Math.floor(h / 5) }, (_, k) => { const y = 84 - k * 5; return `<path d="M${x} ${y}l-6-4M${x} ${y - 2}l6-4" stroke="#3f7a52" stroke-width="2.2" stroke-linecap="round"/>`; }).join("") + `</g>`;
    leaves = stem(60,62,0) + stem(50,52,-10) + stem(70,54,10) + stem(42,40,-22) + stem(78,42,22) +
      `<circle cx="47" cy="40" r="2.4" fill="#8fb0ff"/><circle cx="72" cy="38" r="2.4" fill="#8fb0ff"/><circle cx="60" cy="27" r="2.4" fill="#8fb0ff"/>`;
  } else if (id === "lavanda") {
    // ciuffo grigio-verde e spighe viola
    const spike = (x, h, r) => `<g transform="rotate(${r} ${x} 86)"><path d="M${x} 86V${86 - h}" stroke="#8aa184" stroke-width="2"/>` +
      [0,1,2,3,4].map(k => `<ellipse cx="${x}" cy="${86 - h + k * 4}" rx="3.2" ry="3" fill="${k % 2 ? "#8b6fd6" : "#7458c4"}"/>`).join("") + `</g>`;
    const blade = (x, r) => `<path d="M${x} 86q${r / 4} -14 ${r} -22" stroke="#a3b89c" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    leaves = [-30,-20,-10,0,10,20,30].map((r, k) => blade(60 + r / 3, r)).join("") +
      spike(60,66,0) + spike(52,58,-12) + spike(68,58,12) + spike(46,50,-24) + spike(74,50,24);
  } else if (id === "ficodindia") {
    // pale ovali una sull’altra, puntini di spine, frutti in cima
    const pad = (x, y, rx, ry, r) => `<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#5aa35a"/><ellipse cx="${x - rx / 3}" cy="${y - ry / 3}" rx="${rx / 3}" ry="${ry / 2.4}" fill="#6fb86b"/>` +
      [[-.4,-.4],[.3,-.5],[-.5,.1],[.4,0],[0,.45],[-.1,-.05]].map(([a,b]) => `<circle cx="${x + a * rx}" cy="${y + b * ry}" r="1.3" fill="#e9e2a6"/>`).join("") + `</g>`;
    leaves = pad(60,66,15,20,0) + pad(44,44,11,15,-25) + pad(76,42,11,15,25) + pad(60,32,9,12,0) +
      `<ellipse cx="40" cy="28" rx="4" ry="5" fill="#e8553f"/><ellipse cx="80" cy="26" rx="4" ry="5" fill="#f2a541"/><ellipse cx="60" cy="18" rx="3.6" ry="4.6" fill="#e8553f"/>`;
  } else if (id === "monstera") {
    // foglie grandi a cuore con i buchi (fill-rule evenodd: i cerchi interni diventano fori)
    const hole = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
    const leaf = (x, y, r, s) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path fill-rule="evenodd" fill="#2f7d4a" d="M0-24C18-26 28-8 22 8C16 22 4 26 0 18C-4 26-16 22-22 8C-28-8-18-26 0-24Z${hole(-12,-4,3.2)}${hole(12,-4,3.2)}${hole(-11,9,2.6)}${hole(11,9,2.6)}${hole(-6,-14,2.2)}${hole(6,-14,2.2)}"/><path d="M0-22V16" stroke="#4f9b66" stroke-width="1.6"/></g>`;
    leaves = `<path d="M58 86C56 70 44 60 38 50M62 86C64 68 76 58 82 48M60 86V34" stroke="#3f7d4f" stroke-width="3" fill="none" stroke-linecap="round"/>` +
      leaf(36, 46, -30, .85) + leaf(84, 44, 30, .85) + leaf(60, 30, 0, 1);
  } else if (id === "calathea") {
    // foglie ovali dritte con disegno chiaro a spina di pesce
    const leaf = (x, h, r) => `<g transform="rotate(${r} ${x} 86)"><path d="M${x} 86V${86 - h + 26}" stroke="#7a4b6a" stroke-width="2.4"/><ellipse cx="${x}" cy="${86 - h + 14}" rx="10" ry="16" fill="#2f6f4e"/>` +
      [-8,-3,2,7].map(k => `<path d="M${x} ${86 - h + 14 + k}l-7 -4M${x} ${86 - h + 14 + k}l7 -4" stroke="#a6d79a" stroke-width="2.2" stroke-linecap="round"/>`).join("") +
      `<path d="M${x} ${86 - h}V${86 - h + 30}" stroke="#a6d79a" stroke-width="1.4"/></g>`;
    leaves = leaf(60, 66, 0) + leaf(46, 56, -20) + leaf(74, 56, 20) + leaf(38, 42, -38) + leaf(82, 42, 38);
  } else if (id === "orchidea") {
    // foglie larghe alla base, stelo arcuato con fiori a farfalla
    const flower = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-6" cy="-2" rx="6" ry="5" fill="#f3a6c9"/><ellipse cx="6" cy="-2" rx="6" ry="5" fill="#f3a6c9"/><ellipse cx="0" cy="-7" rx="4" ry="5" fill="#f7c3dc"/><ellipse cx="-4" cy="5" rx="4" ry="4" fill="#f7c3dc"/><ellipse cx="4" cy="5" rx="4" ry="4" fill="#f7c3dc"/><circle cx="0" cy="1" r="2.4" fill="#c2457d"/></g>`;
    leaves = `<ellipse cx="46" cy="82" rx="16" ry="6" transform="rotate(-14 46 82)" fill="#2f7d4a"/><ellipse cx="74" cy="82" rx="16" ry="6" transform="rotate(14 74 82)" fill="#3a8a55"/>` +
      `<path d="M60 82C60 56 66 36 84 26" stroke="#5b7a3a" stroke-width="2.4" fill="none" stroke-linecap="round"/>` +
      flower(66, 44, .95) + flower(76, 32, .9) + flower(88, 24, .8) + `<circle cx="92" cy="22" r="2.4" fill="#f3a6c9"/>`;
  } else if (id === "felce") {
    // fronde arcuate piene di fogliette, calcolate lungo una curva
    const frond = (ex, ey, cx, cy) => { let d = `M60 86Q${cx} ${cy} ${ex} ${ey}`, l = "";
      for (let k = 2; k < 12; k++) { const t = k / 12, x = (1 - t) ** 2 * 60 + 2 * (1 - t) * t * cx + t * t * ex, y = (1 - t) ** 2 * 86 + 2 * (1 - t) * t * cy + t * t * ey, w = 7 * (1 - t) + 2;
        l += `<ellipse class="no" cx="${x.toFixed(1)}" cy="${(y - w / 2).toFixed(1)}" rx="1.8" ry="${w.toFixed(1)}" fill="#4caf5c"/><ellipse class="no" cx="${x.toFixed(1)}" cy="${(y + w / 2).toFixed(1)}" rx="1.8" ry="${w.toFixed(1)}" fill="#3e9a4f"/>`; }
      return `<path d="${d}" stroke="#3b7d43" stroke-width="2" fill="none"/>${l}`; };
    leaves = frond(14, 96, 30, 40) + frond(106, 96, 90, 40) + frond(26, 70, 40, 30) + frond(94, 70, 80, 30) + frond(60, 22, 56, 50);
  } else if (id === "zamioculcas") {
    // steli dritti con foglioline lucide a coppie
    const stem = (x, h, r) => `<g transform="rotate(${r} ${x} 86)"><path d="M${x} 86V${86 - h}" stroke="#3d6b35" stroke-width="2.6" stroke-linecap="round"/>` +
      Array.from({ length: Math.floor(h / 10) }, (_, k) => { const y = 82 - k * 10; return `<ellipse cx="${x - 5}" cy="${y}" rx="3.4" ry="6.5" transform="rotate(-40 ${x - 5} ${y})" fill="#2b8048"/><ellipse cx="${x + 5}" cy="${y}" rx="3.4" ry="6.5" transform="rotate(40 ${x + 5} ${y})" fill="#2b8048"/>`; }).join("") +
      `<ellipse cx="${x}" cy="${83 - h}" rx="3.2" ry="6" fill="#33925a"/></g>`;
    leaves = stem(60, 60, 0) + stem(48, 48, -14) + stem(72, 50, 14) + stem(40, 36, -28) + stem(80, 38, 28);
  } else if (id === "spatifillo") {
    // foglie lunghe e lucide, una vela bianca con la spiga
    const leaf = (x, y, r, l) => `<ellipse cx="${x}" cy="${y}" rx="6.5" ry="${l}" transform="rotate(${r} ${x} ${y})" fill="#2c6e49"/>`;
    leaves = `<path d="M60 86C58 70 46 62 40 56M60 86C62 70 74 62 80 56M60 86V40M60 86C56 66 52 52 50 42M60 86C64 68 70 54 72 46" stroke="#3e7a52" stroke-width="2.4" fill="none" stroke-linecap="round"/>` +
      leaf(38, 52, -38, 15) + leaf(82, 52, 38, 15) + leaf(49, 40, -14, 16) + leaf(73, 44, 18, 15) +
      `<path d="M60 42c10-8 10-26 0-34c-10 8-10 26 0 34z" fill="#fbfbf5"/><ellipse cx="60" cy="30" rx="2.2" ry="7" fill="#f0dc82"/>`;
  } else if (id === "limone") {
    // alberello: tronco, chioma di foglie, limoni gialli e un fiore
    const lf = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="4.5" ry="8.5" transform="rotate(${r} ${x} ${y})" fill="#2f8a4a"/>`;
    leaves = `<path d="M60 86V56M60 66l-10-8M60 62l10-8" stroke="#7a5a3a" stroke-width="4" fill="none" stroke-linecap="round"/>` +
      [[44,46,-40],[52,36,-20],[60,30,0],[68,36,20],[76,46,40],[40,58,-70],[80,58,70],[52,50,-10],[68,50,10],[60,44,0]].map(a => lf(...a)).join("") +
      `<ellipse cx="46" cy="54" rx="5" ry="6.5" fill="#f7d63c"/><ellipse cx="73" cy="48" rx="5" ry="6.5" fill="#f7d63c"/><ellipse cx="59" cy="26" rx="4" ry="5" fill="#f7d63c"/><circle cx="80" cy="36" r="2.6" fill="#ffffff"/>`;
  } else if (id === "salvia") {
    // cespuglio basso di foglie grigio-verdi vellutate e una spiga viola
    const lf = (x, y, r) => `<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="5.5" ry="9.5" fill="#9fb59c"/><path d="M${x} ${y - 8}v16" stroke="#c9d7c5" stroke-width="1.2"/></g>`;
    leaves = `<path d="M60 86V54M60 86C56 74 48 66 44 60M60 86C64 74 72 66 76 60" stroke="#7e8f6e" stroke-width="2.4" fill="none" stroke-linecap="round"/>` +
      [[44,60,-35],[52,54,-15],[68,54,15],[76,60,35],[46,72,-55],[74,72,55],[56,66,-8],[64,66,8]].map(a => lf(...a)).join("") +
      `<path d="M60 56V24" stroke="#7e8f6e" stroke-width="2"/>` + [0,1,2,3,4].map(k => `<ellipse cx="${k % 2 ? 62 : 58}" cy="${48 - k * 5}" rx="3" ry="2.6" fill="#7b6cc9"/>`).join("");
  } else if (id === "ficus") {
    // fusto dritto con grandi foglie ovali lucide e la punta rossa
    const lf = (x, y, r) => `<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="8.5" ry="15" fill="#1f5f3a"/><ellipse class="no" cx="${x - 2.5}" cy="${y - 3}" rx="2.2" ry="8" fill="#3f8a5c"/><path d="M${x} ${y - 13}v26" stroke="#4d8a64" stroke-width="1.2"/></g>`;
    leaves = `<path d="M60 88V22" stroke="#5a4630" stroke-width="3.5" stroke-linecap="round"/>` + lf(46, 72, -55) + lf(74, 62, 55) + lf(46, 50, -40) + lf(74, 40, 40) + lf(50, 30, -20) +
      `<ellipse cx="61" cy="18" rx="2.6" ry="7" fill="#c0392b"/>`;
  } else if (id === "geranio") {
    // foglie tonde con l’anello scuro e due ciuffi di fiori rossi
    const lf = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="#4f9a4a"/><circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#38702f" stroke-width="2"/>`;
    const cluster = (x, y) => [[0,0],[5,-3],[-5,-3],[3,4],[-3,4],[0,-6]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="4" fill="#e63946"/>`).join("") + `<circle class="no" cx="${x}" cy="${y}" r="1.4" fill="#ffd166"/>`;
    leaves = `<path d="M52 72V40M67 72V34" stroke="#4a7a3a" stroke-width="2.2" stroke-linecap="round"/>` +
      [[44,74],[56,70],[68,72],[78,76],[50,80],[66,80]].map(a => lf(...a)).join("") + cluster(52, 38) + cluster(67, 32);
  } else if (id === "petunia") {
    // tante foglioline, i fiori a trombetta si disegnano sopra il vaso (cadono di lato)
    leaves = [[40,80],[50,76],[60,73],[70,76],[80,80],[46,70],[74,70]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="4.5" fill="#5c9e4c"/>`).join("") +
      [[46,64,"#9b5de5"],[60,60,"#f15bb5"],[74,64,"#9b5de5"],[53,72,"#f15bb5"],[67,72,"#9b5de5"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="7.5" fill="${c}"/><circle class="no" cx="${x}" cy="${y}" r="2.6" fill="#4a1d5e"/>`).join("");
    over = [[28,92,"#f15bb5"],[92,92,"#9b5de5"],[24,106,"#9b5de5"],[96,106,"#f15bb5"]].map(([x, y, c]) => `<ellipse cx="${x}" cy="${y - 8}" rx="3.5" ry="4" fill="#5c9e4c"/><circle cx="${x}" cy="${y}" r="7" fill="${c}"/><circle class="no" cx="${x}" cy="${y}" r="2.4" fill="#4a1d5e"/>`).join("");
  } else if (id === "ortensia") {
    // foglie larghe e tre teste di fiori: due blu e una rosa (cambia colore con la terra)
    const head = (x, y, r, c, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>` +
      Array.from({ length: 9 }, (_, k) => { const a = k * 2.4, d = r * .55 * ((k % 3) / 2 + .3); return `<circle class="no" cx="${(x + Math.cos(a) * d).toFixed(1)}" cy="${(y + Math.sin(a) * d).toFixed(1)}" r="2.6" fill="${f}"/>`; }).join("");
    leaves = [[40,72,-50],[80,72,50],[50,80,-70],[70,80,70]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="12.5" transform="rotate(${r} ${x} ${y})" fill="#3f7f4a"/>`).join("") +
      head(45, 54, 15, "#5aa9e6", "#a9d2f5") + head(74, 50, 16, "#5aa9e6", "#a9d2f5") + head(60, 34, 13, "#f28bb5", "#fbc6dc");
  } else if (id === "bouganville") {
    // rami legnosi coperti di brattee fucsia a gruppi di tre
    const bract = (x, y) => [0, 120, 240].map(r => `<ellipse cx="${x}" cy="${y - 5}" rx="4.6" ry="6.5" transform="rotate(${r} ${x} ${y})" fill="#d63384"/>`).join("") + `<circle class="no" cx="${x}" cy="${y}" r="1.6" fill="#fffbe6"/>`;
    leaves = `<path d="M60 86C58 66 44 54 34 40M60 86C62 66 74 52 86 38M60 86V30" stroke="#6b4f3a" stroke-width="3" fill="none" stroke-linecap="round"/>` +
      [[42,62],[78,60],[54,48],[68,44]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3.4" ry="5.5" fill="#4e8a3c"/>`).join("") +
      [[34,42],[45,54],[86,40],[76,52],[60,30],[52,66],[68,64],[60,46]].map(a => bract(...a)).join("");
  } else if (id === "dionea") {
    // rosetta di trappole a bocca: due lobi verdi, rossi dentro, con le ciglia sui bordi
    const trap = (x, y, r) => `<path d="M60 84Q${(60 + x) / 2} ${y + 14} ${x} ${y + 4}" stroke="#6aa84f" stroke-width="3" fill="none" stroke-linecap="round"/><g transform="translate(${x} ${y}) rotate(${r})">` +
      `<ellipse cx="0" cy="-4" rx="9" ry="4.8" fill="#79b85a"/><ellipse cx="0" cy="-3.4" rx="6.2" ry="2.8" fill="#d64545"/><ellipse cx="0" cy="4" rx="9" ry="4.8" fill="#79b85a"/><ellipse cx="0" cy="3.4" rx="6.2" ry="2.8" fill="#d64545"/>` +
      [-6,-3,0,3,6].map(k => `<path d="M${k} -8.6v-3.4M${k} 8.6v3.4" stroke="#79b85a" stroke-width="1.3" stroke-linecap="round"/>`).join("") + `</g>`;
    leaves = trap(36, 66, -35) + trap(84, 66, 35) + trap(46, 46, -15) + trap(74, 44, 15) + trap(60, 30, 0);
  } else if (id === "sarracenia") {
    // trombe dritte con il cappuccio, venate di rosso
    const tube = (x, h, r) => `<g transform="rotate(${r} ${x} 86)"><path d="M${x - 2} 86L${x - 7} ${86 - h}Q${x} ${82 - h} ${x + 7} ${86 - h}L${x + 2} 86z" fill="#c2d04f"/>` +
      `<ellipse cx="${x + 3}" cy="${80 - h}" rx="8.5" ry="4.5" transform="rotate(-20 ${x + 3} ${80 - h})" fill="#a3b83c"/><path d="M${x - 4} ${92 - h}l2 12M${x} ${90 - h}l0.5 16M${x + 3} ${92 - h}l-1 12" stroke="#c0392b" stroke-width="1.3"/></g>`;
    leaves = tube(60, 60, 0) + tube(47, 48, -10) + tube(73, 52, 10) + tube(38, 34, -20) + tube(82, 36, 20);
  } else if (id === "drosera") {
    // foglie lunghe coperte di tentacoli con la goccia di colla
    const leaf = (x, h, r) => `<g transform="rotate(${r} ${x} 86)"><path d="M${x} 86V${86 - h}" stroke="#8fc25a" stroke-width="5" stroke-linecap="round"/>` +
      Array.from({ length: Math.floor(h / 6) }, (_, k) => { const y = 82 - k * 6 - (86 - h > 0 ? 0 : 0); return y < 86 - h + 6 ? "" : `<circle cx="${x - 4}" cy="${y}" r="1.6" fill="#d64545"/><circle cx="${x + 4}" cy="${y - 3}" r="1.6" fill="#d64545"/><circle cx="${x - 4.4}" cy="${y - .5}" r=".6" fill="#ffffff"/><circle cx="${x + 3.6}" cy="${y - 3.5}" r=".6" fill="#ffffff"/>`; }).join("") + `</g>`;
    leaves = leaf(60, 58, 0) + leaf(52, 50, -14) + leaf(68, 52, 14) + leaf(44, 40, -30) + leaf(76, 42, 30) + leaf(36, 28, -48) + leaf(84, 30, 48);
  } else if (id === "nepenthes") {
    // foglie lunghe e anfore appese ai viticci: le anfore si disegnano sopra il vaso (pendono di lato)
    const lf = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="5.5" ry="15" transform="rotate(${r} ${x} ${y})" fill="#4f9a4a"/>`;
    const pitcher = (x, y) => `<path d="M${x - 5} ${y - 8}c-3 8-3 16 5 18 8-2 8-10 5-18z" fill="#a7c957"/><ellipse cx="${x}" cy="${y - 8}" rx="5.5" ry="2" fill="#c0392b"/><ellipse cx="${x + 2}" cy="${y - 12}" rx="5" ry="2.4" fill="#8aa83a"/><circle cx="${x - 2}" cy="${y + 2}" r="1.2" fill="#c0392b"/><circle cx="${x + 2}" cy="${y + 5}" r="1.2" fill="#c0392b"/>`;
    leaves = `<path d="M60 86V44" stroke="#3f7d3a" stroke-width="3" stroke-linecap="round"/>` + lf(46, 60, -50) + lf(74, 58, 50) + lf(52, 44, -20) + lf(68, 42, 20) +
      `<path d="M34 68c-6 6-8 14-6 22M86 66c6 6 8 14 6 22" stroke="#6aa84f" stroke-width="1.6" fill="none"/>`;
    over = pitcher(28, 100) + pitcher(92, 98);
  } else if (id === "alocasia") {
    // foglie a freccia scure con venature chiarissime, su piccioli lunghi
    const lf = (x, y, r, s) => `<path d="M60 86Q${(60 + x) / 2} ${y + 20} ${x} ${y + 10}" stroke="#3f6b4f" stroke-width="2.6" fill="none"/><g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0-24C10-14 16 0 14 10L4 4 0 14-4 4-14 10C-16 0-10-14 0-24z" fill="#1f4d3a"/><path d="M0-22V12M0-8l9 6M0-8l-9 6M0 2l10 5M0 2l-10 5" stroke="#dfeee4" stroke-width="1.3" fill="none"/></g>`;
    leaves = lf(38, 50, -30, .9) + lf(82, 48, 30, .9) + lf(60, 32, 0, 1.05);
  } else if (id === "fittonia") {
    // cuscino basso di foglioline con la rete di venature chiare
    const lf = (x, y, r) => `<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="7" ry="5" fill="#3a7d44"/><path d="M${x - 6} ${y}h12M${x - 2} ${y - 4}v8M${x + 2} ${y - 4}v8" stroke="#f1f7ee" stroke-width="1"/></g>`;
    leaves = [[40,80,-20],[52,76,10],[64,77,-10],[76,80,20],[46,70,30],[58,67,-5],[70,70,15],[52,60,-25],[64,60,20],[58,54,0]].map(a => lf(...a)).join("");
  } else if (id === "maranta") {
    // foglie ovali con macchie scure a spina di pesce e venature rosse
    const lf = (x, y, r) => `<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="6.5" ry="12" fill="#7fae5e"/>` + [-6,0,6].map(k => `<ellipse cx="${x - 3}" cy="${y + k}" rx="1.8" ry="2.4" fill="#2f3e1f"/><ellipse cx="${x + 3}" cy="${y + k}" rx="1.8" ry="2.4" fill="#2f3e1f"/>`).join("") +
      `<path d="M${x} ${y - 11}v22M${x} ${y - 4}l-5 -3M${x} ${y - 4}l5 -3M${x} ${y + 3}l-5 -3M${x} ${y + 3}l5 -3" stroke="#c1121f" stroke-width="1"/></g>`;
    leaves = `<path d="M60 86C56 74 46 66 40 62M60 86C64 74 74 66 80 62M60 86V50" stroke="#6b8f4e" stroke-width="2" fill="none"/>` + lf(38, 58, -55) + lf(82, 58, 55) + lf(48, 46, -25) + lf(72, 46, 25) + lf(60, 38, 0);
  } else if (id === "begonia") {
    // foglie ad ala d'angelo con i pois argentati e il bordo rosso, fusti a canna
    const lf = (x, y, r) => `<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x + 1}" cy="${y + 1.5}" rx="6" ry="14" fill="#a4161a"/><ellipse cx="${x}" cy="${y}" rx="6" ry="14" fill="#2f4f3a"/>` + [[-2,-8],[2,-3],[-2,2],[2,7],[0,-12]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="1.3" fill="#e9ecef"/>`).join("") + `</g>`;
    leaves = `<path d="M54 86V40M66 86V48" stroke="#6b4f3a" stroke-width="3"/><path d="M52 66h4M52 52h4M64 70h4M64 58h4" stroke="#4a3527" stroke-width="2"/>` + lf(42, 56, -60) + lf(42, 40, -45) + lf(78, 62, 60) + lf(78, 48, 45) + lf(58, 30, -10);
  } else if (id === "echeveria") {
    // rosetta di foglie carnose azzurrine con la punta rosa
    const ring = (n, r, rx, ry, c) => Array.from({ length: n }, (_, k) => { const a = k * 360 / n + (n % 2 ? 0 : 15); return `<g transform="rotate(${a} 60 76)"><ellipse cx="60" cy="${76 - r}" rx="${rx}" ry="${ry}" fill="${c}"/><circle cx="60" cy="${76 - r - ry + 2}" r="1.6" fill="#e5989b"/></g>`; }).join("");
    leaves = ring(9, 13, 6, 9, "#9cc5b8") + ring(7, 7, 5, 7, "#b5d6cb") + `<ellipse cx="60" cy="76" rx="4" ry="4" fill="#cfe6dd"/>`;
  } else if (id === "haworthia") {
    // rosetta di foglie a punta, scure, con strisce bianche in rilievo
    const lf = (r, h) => `<g transform="rotate(${r} 60 86)"><path d="M53 86Q54 ${86 - h * .6} 60 ${86 - h}Q66 ${86 - h * .6} 67 86z" fill="#2d6a4f"/>` + Array.from({ length: Math.floor(h / 6) - 1 }, (_, k) => `<path d="M56 ${81 - k * 6}h8" stroke="#f1f7ee" stroke-width="1.8" stroke-linecap="round"/>`).join("") + `</g>`;
    leaves = [-62,62,-44,44,-24,24,-8,8].map(r => lf(r, 46 - Math.abs(r) / 3)).join("") + lf(0, 50);
  } else if (id === "mammillaria") {
    // cactus a palla con le spine bianche e la corona di fiori rosa
    leaves = `<circle cx="60" cy="68" r="19" fill="#5c8a4a"/><ellipse cx="54" cy="62" rx="6" ry="9" fill="#6f9e5b"/>` +
      Array.from({ length: 22 }, (_, k) => { const a = k * 2.4, d = 4 + (k % 4) * 4; return `<circle cx="${(60 + Math.cos(a) * d).toFixed(1)}" cy="${(68 + Math.sin(a) * d).toFixed(1)}" r="1.1" fill="#f8f9fa"/>`; }).join("") +
      Array.from({ length: 8 }, (_, k) => { const a = Math.PI + k * Math.PI / 7; return `<circle cx="${(60 + Math.cos(a) * 15).toFixed(1)}" cy="${(64 + Math.sin(a) * 12).toFixed(1)}" r="3" fill="#ff70a6"/>`; }).join("");
  } else if (id === "lithops") {
    // due coppie di "sassi": due mezze cupole unite, con una fessura in mezzo
    const pair = (x, y, c) => `<path d="M${x - 11} ${y + 8}c0-12 5-16 10-16v16z" fill="${c}"/><path d="M${x + 11} ${y + 8}c0-12-5-16-10-16v16z" fill="${c}"/><path d="M${x - 8} ${y - 3}c2-2 4-3 6-3M${x + 3} ${y - 4}c2 0 4 1 6 3" stroke="#7a6a4f" stroke-width="1.6" fill="none"/>`;
    leaves = pair(48, 78, "#c2ab84") + pair(73, 77, "#b39c7a") + `<circle cx="34" cy="85" r="2" fill="#9a8f80"/><circle cx="88" cy="85" r="2.4" fill="#a89c8c"/>`;
  } else if (id === "gardenia") {
    // cespuglio di foglie lucide scure e fiori bianchi a rosa
    const lf = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="9" transform="rotate(${r} ${x} ${y})" fill="#1b4332"/>`;
    const fl = (x, y) => [0,72,144,216,288].map(r => `<ellipse cx="${x}" cy="${y - 5}" rx="5" ry="6.5" transform="rotate(${r} ${x} ${y})" fill="#fffdf7" stroke="#d9d2bf" stroke-width=".8"/>`).join("") + `<circle cx="${x}" cy="${y}" r="3.4" fill="#ffe9a8"/>`;
    leaves = `<path d="M60 86V54M60 70l-12-10M60 66l12-10" stroke="#5a4630" stroke-width="2.6"/>` +
      [[44,62,-40],[52,52,-15],[68,52,15],[76,62,40],[40,74,-70],[80,74,70],[56,66,-5],[64,64,10],[60,44,0]].map(a => lf(...a)).join("") + fl(48, 50) + fl(72, 46) + fl(60, 34);
  } else if (id === "kumquat") {
    // alberello come il limone, con tanti piccoli frutti arancioni ovali
    const lf = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="7.5" transform="rotate(${r} ${x} ${y})" fill="#2f8a4a"/>`;
    leaves = `<path d="M60 86V56M60 66l-10-8M60 62l10-8" stroke="#7a5a3a" stroke-width="3.6" fill="none" stroke-linecap="round"/>` +
      [[44,46,-40],[52,36,-20],[60,30,0],[68,36,20],[76,46,40],[40,58,-70],[80,58,70],[52,50,-10],[68,50,10],[60,44,0]].map(a => lf(...a)).join("") +
      [[46,54],[72,48],[58,26],[66,58],[40,44],[80,40]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3.2" ry="4.2" fill="#f4a261"/>`).join("");
  } else if (id === "cephalotus") {
    // piccole anfore tozze e pelose a terra, con il coperchio
    const pit = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6-8c-4 6-4 14 6 16 10-2 10-10 6-16z" fill="#7f9c3f"/><path d="M-5 0c2 3 8 3 10 0" stroke="#8b1e3f" stroke-width="2" fill="none"/><ellipse cx="0" cy="-8" rx="6.5" ry="2.4" fill="#8b1e3f"/><ellipse cx="2" cy="-12" rx="6" ry="2.6" fill="#6b8f2e"/><path d="M-6-6l-2-2M6-6l2-2M-7 0l-2 0M7 0l2 0" stroke="#e9f5db" stroke-width=".9"/></g>`;
    leaves = `<ellipse cx="60" cy="80" rx="9" ry="4" fill="#4f7a32"/>` + pit(42, 74, .95) + pit(58, 70, 1.1) + pit(76, 74, .95) + pit(50, 80, .8) + pit(68, 81, .8);
  } else if (id === "vanda") {
    // foglie a ventaglio, stelo con fiori viola; le radici pendono sotto il cestino
    const lf = (r, l) => `<ellipse cx="60" cy="${80 - l}" rx="3.6" ry="${l}" transform="rotate(${r} 60 80)" fill="#4f7a32"/>`;
    const fl = (x, y) => [0,72,144,216,288].map(r => `<ellipse cx="${x}" cy="${y - 4}" rx="3.6" ry="5" transform="rotate(${r} ${x} ${y})" fill="#7b4bd1"/>`).join("") + `<circle cx="${x}" cy="${y}" r="2" fill="#f1e3ff"/>`;
    leaves = lf(-55, 16) + lf(55, 16) + lf(-35, 18) + lf(35, 18) + lf(-15, 19) + lf(15, 19) +
      `<path d="M66 70C74 56 84 44 92 34" stroke="#6a8f3a" stroke-width="2" fill="none"/>` + fl(76, 52) + fl(86, 40) + fl(96, 30);
    over = `<path d="M44 102c-2 10 2 18-2 26M52 102c2 10-2 16 0 24M62 102c-2 8 2 14 0 22M72 102c3 8-1 16 3 22M80 102c-2 8 1 12-2 18" stroke="#b8cbb0" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  }
  // Le piante di palude stanno in un sottovaso pieno d’acqua (stavolta è giusto così)
  const tray = PLANTS[id]?.care?.bog ? `<path d="M22 124h76l-3 8H25z" fill="#8fcaff" opacity=".9"/><path d="M28 126h64" stroke="#ffffff" stroke-width="1.5" opacity=".7"/>` : "";
  // L’orchidea ha il vaso trasparente: si vedono le radici argentate dentro
  const roots = id === "orchidea" ? `<path d="M44 100c4 8 2 16 6 24M56 98c-2 10 4 16 2 26M68 98c4 8 0 16 4 24M78 100c-4 8-2 14-6 22" stroke="#b8cbb0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>` : "";
  return `<svg width="${size}" height="${size * 1.1}" viewBox="0 0 120 132" aria-hidden="true" class="p-${state}${own}">${potBack}<g class="leaves">${lift(stage === "piantina" ? `<g transform="translate(60 ${by}) scale(.55) translate(-60 -${by})">${leaves}</g>` : leaves)}</g>${potSvg}${roots}<g class="leaves">${stage === "piantina" ? "" : over}</g>${tray}</svg>`;
}
const mascot = (size = 150, mood = "happy") => {
  const mouth = mood === "sad" ? '<path d="M50 72q10-8 20 0" stroke="#173b26" stroke-width="3.5" fill="none" stroke-linecap="round"/>' : '<path d="M48 68q12 12 24 0" stroke="#173b26" stroke-width="3.5" fill="#173b26" stroke-linecap="round"/>';
  return `<svg class="mascot" width="${size}" height="${size * 1.1}" viewBox="0 0 120 132" aria-hidden="true">
  <ellipse cx="38" cy="30" rx="12" ry="18" transform="rotate(-30 38 30)" fill="#43b05c"/><ellipse cx="82" cy="30" rx="12" ry="18" transform="rotate(30 82 30)" fill="#43b05c"/><ellipse cx="60" cy="20" rx="11" ry="17" fill="#4fc06a"/>
  <ellipse cx="60" cy="62" rx="38" ry="34" fill="#43b05c"/><ellipse cx="60" cy="56" rx="30" ry="22" fill="#5cc875" opacity=".6"/>
  <g class="eyes"><circle cx="47" cy="56" r="7" fill="#fff"/><circle cx="73" cy="56" r="7" fill="#fff"/><circle cx="48" cy="57" r="3.5" fill="#173b26"/><circle cx="72" cy="57" r="3.5" fill="#173b26"/></g>${mouth}
  <path d="M28 98h64l-6 30H34z" fill="#e0773a"/><rect x="24" y="90" width="72" height="12" rx="4" fill="#e0773a"/></svg>`;
};

/* ---- Il fagiolo dei giorni di fila: da seme sul terriccio a pianta gigante che buca le nuvole ----
   Non è più realistico (niente bicchiere col cotone): è il fagiolo magico, cresce a ogni giorno di fila.
   Stile icone dell'app: forme piene, un lato più scuro, un riflesso bianco, niente contorni.
   8 fasi (0-7) più la versione secca per quando la serie si interrompe. */
function beanSVG(stage = 0, size = 120, dry = false){
  const C = dry
    ? { leaf:"#CDB57E", leafD:"#AE9660", stem:"#B8945A", stemD:"#9C7A44", bean:"#9C7550", beanD:"#7B5636" }
    : { leaf:"#6BD678", leafD:"#43B05C", stem:"#3FA14C", stemD:"#2E8B48", bean:"#B27A43", beanD:"#8C5A2C" };
  const st = Math.max(0, Math.min(7, stage));
  // terriccio: una montagnola con il suo lato in ombra
  const soil = `<ellipse cx="50" cy="113" rx="34" ry="4.5" fill="#000" opacity=".08"/><path d="M18 110c4-9 17-13 32-13s28 4 32 13z" fill="#8B5E3C"/><path d="M50 97c15 0 28 4 32 13H56c4-5 2-10-6-13z" fill="#704A2E"/><ellipse cx="36" cy="103" rx="6" ry="1.6" fill="#fff" opacity=".18"/>`;
  // il fagiolo, con una faccina finché è piccolo
  const beanAt = (x, y, r = 0, face = true) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="13" ry="8.5" fill="${C.bean}"/><path d="M-13 0a13 8.5 0 0 0 26 0c-2.6 4-7.6 6-13 6S-10.4 4-13 0z" fill="${C.beanD}"/><ellipse cx="-5" cy="-3.6" rx="4.4" ry="2" fill="#fff" opacity=".45"/>${face && !dry ? `<circle cx="-4" cy="0.5" r="1.5" fill="#173B26"/><circle cx="4" cy="0.5" r="1.5" fill="#173B26"/><path d="M-2 3.4q2 1.6 4 0" stroke="#173B26" stroke-width="1.2" fill="none" stroke-linecap="round"/>` : dry ? `<path d="M-5 0.5h2.6M2.4 0.5h2.6" stroke="#5a3d22" stroke-width="1.3" stroke-linecap="round"/>` : ""}</g>`;
  const leaf = (x, y, r, k, flip) => { const t = `translate(${x} ${y}) scale(${flip ? -k : k} ${k}) rotate(${r})`;
    return `<path d="M0 0C5-9 18-10 24-2C18 6 6 7 0 0z" transform="${t}" fill="${C.leaf}"/><path d="M0 0C5-9 18-10 24-2z" transform="${t}" fill="${C.leafD}"/><path d="M3-1C8-4 13-5 19-3" transform="${t}" stroke="#fff" stroke-width="1.2" opacity=".35" fill="none" stroke-linecap="round"/>`; };
  if (st === 0) return wrap(soil + beanAt(50, 96, -8));
  if (st === 1) return wrap(soil + `<path d="M55 101c2 4-1 6 1 9" stroke="#E9CF9C" stroke-width="3" fill="none" stroke-linecap="round"/>` + beanAt(50, 95, -14) + `<path d="M47 88.5l2 3-2 2.5" stroke="${C.beanD}" stroke-width="1.2" fill="none" stroke-linecap="round"/>`);
  if (st === 2) return wrap(soil + `<path d="M50 104C50 92 50 84 47 76" stroke="${C.stem}" stroke-width="4.5" fill="none" stroke-linecap="round"/>` + leaf(47, 76, -30, .7, true) + leaf(47, 76, 30, .7, false) + beanAt(68, 101, 20, true));
  // dalla fase 3 in su: un fusto che sale ondeggiando, sempre più alto e grosso, con foglie lungo il fusto
  const top = [0, 0, 0, 64, 46, 26, 12, -12][st], w = [0, 0, 0, 5, 6, 7.5, 9, 11][st];
  const xAt = y => 50 + Math.sin((104 - y) / 22) * (st >= 5 ? 9 : 5);
  let pts = []; for (let y = 104; y >= top; y -= 3) pts.push([xAt(y), y]);
  const line = "M" + pts.map(p => p.map(v => v.toFixed(1)).join(" ")).join("L");
  let out = `<path d="${line}" stroke="${C.stem}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${line}" stroke="${C.stemD}" stroke-width="${w * .35}" fill="none" stroke-linecap="round" transform="translate(${w * .3} 0)"/>`;
  const nLeaves = [0, 0, 0, 2, 4, 6, 7, 9][st], k = [0, 0, 0, .8, .9, 1, 1.1, 1.25][st];
  let leaves = "";
  for (let i = 0; i < nLeaves; i++) { const y = 100 - (100 - Math.max(top, 2)) * (i + 1) / (nLeaves + .4), side = i % 2;
    leaves += leaf(xAt(y), y, side ? -18 : 18, k * (dry ? .9 : 1) * (1 - i / (nLeaves * 3)), side === 1); }
  // viticci arricciati (dalla fase 5) e fiori (dalla 6)
  if (st >= 5 && !dry) [[.35, 1], [.6, -1]].forEach(([f, sd]) => { const y = 104 - (104 - top) * f, x = xAt(y);
    leaves += `<path d="M${x} ${y}c${sd * 8} -2 ${sd * 13} 3 ${sd * 10} 8s${sd * -6} 1 ${sd * -4} -3" stroke="${C.stem}" stroke-width="2" fill="none" stroke-linecap="round"/>`; });
  if (st >= 6 && !dry) [.3, .55, .8].forEach((f, i) => { const y = 104 - (104 - Math.max(top, 4)) * f, x = xAt(y) + (i % 2 ? -12 : 12);
    leaves += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${[0, 72, 144, 216, 288].map(r => `<ellipse cx="0" cy="-4" rx="3.2" ry="4.2" transform="rotate(${r})" fill="#FF8FB8"/>`).join("")}<circle r="2.4" fill="#FFD43B"/></g>`; });
  // fase 7: il fusto buca le nuvole
  const clouds = st >= 7 && !dry ? `<g><path d="M4 30a10 10 0 0 1 17-9 13 13 0 0 1 24 0 10 10 0 0 1 3 18H8a8 8 0 0 1-4-9z" fill="#fff"/><path d="M8 39h40a8 8 0 0 0 3-4H5a8 8 0 0 0 3 4z" fill="#E3EEF5"/><path d="M58 20a9 9 0 0 1 15-7 11 11 0 0 1 21 2 8 8 0 0 1 2 15H62a7 7 0 0 1-4-10z" fill="#fff"/><path d="M62 30h32a8 8 0 0 0 2-3H59a7 7 0 0 0 3 3z" fill="#E3EEF5"/></g>` : "";
  return wrap(soil + out + leaves + clouds);
  function wrap(inner){ return `<svg class="bean" width="${size}" height="${size * 1.2}" viewBox="0 0 100 120" aria-hidden="true" overflow="visible">${inner}</svg>`; }
}
// Lo spruzzino: tiene umido il cotone per un giorno saltato. Stile icone navbar: forme piene, lato in ombra, riflesso.
// Con la faccia di chi sa che ti sta salvando la serie (e te lo farà pesare).
const sprayerSVG = (size = 80) => `<svg width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">
  <g fill="#9ED8FA"><circle cx="86" cy="16" r="5"/><circle cx="94" cy="26" r="3.6"/><circle cx="83" cy="29" r="3"/><circle cx="93" cy="8" r="2.6"/></g>
  <path d="M40 14h24l12 7-3 6H62v7H42v-7z" fill="#FF9F2E"/><path d="M62 27h11l3-6-2-1-3 4H62z" fill="#E8851A"/><rect x="73" y="18" width="8" height="6" rx="3" fill="#E8851A"/>
  <path d="M45 33h14v6H45z" fill="#FFB44D"/>
  <path d="M46 39h12c2 0 3.6 1.2 4.3 3L82 85c1.6 4-1.4 9-6 9H28c-4.6 0-7.6-5-6-9l19.7-43c.7-1.8 2.3-3 4.3-3z" fill="#4AB0F5"/>
  <path d="M55 39h3c2 0 3.6 1.2 4.3 3L82 85c1.6 4-1.4 9-6 9H64c4 0 6-4 4.6-8z" fill="#2589D6"/>
  <path d="M44 50l-12 27c-.8 1.8.5 3.4 2.2 3.4h0c1.2 0 2.2-.7 2.6-1.8L48 52c.6-1.6-.4-3.2-2-3.2-.9 0-1.6.4-2 1.2z" fill="#fff" opacity=".55"/>
  <ellipse cx="46" cy="66" rx="5" ry="5.6" fill="#fff"/><ellipse cx="59" cy="66" rx="5" ry="5.6" fill="#fff"/><circle cx="48" cy="67" r="2.6" fill="#173B26"/><circle cx="61" cy="67" r="2.6" fill="#173B26"/>
  <path d="M41.5 59.5l8-1.5M54.5 58l8 1.8" stroke="#173B26" stroke-width="2.4" stroke-linecap="round"/><path d="M47 78c4 3 9 2 12-2" stroke="#173B26" stroke-width="2.6" fill="none" stroke-linecap="round"/>
</svg>`;
// Icone aggiunte: regalo, fagiolo fisso per la barra in alto
Object.assign(ICON, {
  gift:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="3.5" y="9" width="17" height="4" rx="1"/><path d="M5 13v7.5h14V13M12 9v11.5"/><path d="M12 9c-1.5-3.5-6-4.5-6-1.6C6 9 9 9 12 9zM12 9c1.5-3.5 6-4.5 6-1.6C18 9 15 9 12 9z"/></svg>',
  trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4.5h6V7M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>'
});
const beanIcon = (size = 26) => `<svg class="beanicon" width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 15C16 11 15 8 12 6" fill="none" stroke="#3FA14C" stroke-width="2.6" stroke-linecap="round"/><path d="M16 11c1-4 5-6 9-5c-1 4-5 6-9 5z" fill="#6BD678"/><path d="M16 11c1-4 5-6 9-5z" fill="#43B05C"/><path d="M6.5 20.5c0-4.4 4.2-6.6 8.6-5.5 3.6.9 4.4 2 7.6 1.1 3.4-.9 4.8 2.2 3.4 5.6-1.6 3.6-5.8 6.4-11 5.4-5-1-8.6-2.6-8.6-6.6z" fill="#B27A43"/><path d="M6.6 21.4c.6 3.4 4 4.8 8.5 5.7 5.2 1 9.4-1.8 11-5.4.2-.4.3-.8.4-1.2-1.8 3.4-6 5.6-11 4.6-4.4-.9-7.6-1.8-8.9-3.7z" fill="#8C5A2C"/><ellipse cx="11.5" cy="19.5" rx="2.8" ry="1.4" fill="#fff" opacity=".45"/></svg>`;

/* ---- Icone illustrate (stile Duolingo): forme piene, un lato in ombra, un riflesso bianco. Niente contorni. ---- */
const ILL = {
  sprout:`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 21V12" stroke="#2E8B48" stroke-width="2.6" stroke-linecap="round"/><path d="M16 14C15 8 9.5 5.5 4.5 7c.6 5.2 5.6 8.4 11.5 7z" fill="#5CC875"/><path d="M16 14C11 13 7.6 10.6 4.5 7c.6 5.2 5.6 8.4 11.5 7z" fill="#43B05C"/><path d="M16 12.5c.8-5.6 5.8-8.4 11.5-7.4-.4 5.4-5.4 8.8-11.5 7.4z" fill="#6BD678"/><path d="M16 12.5c4.4-1.6 8-3.8 11.5-7.4-.4 5.4-5.4 8.8-11.5 7.4z" fill="#4FC06A"/><path d="M8 20h16l-2 9.2a2 2 0 0 1-2 1.6h-8a2 2 0 0 1-2-1.6z" fill="#E0773A"/><path d="M18 20h6l-2 9.2a2 2 0 0 1-2 1.6h-2.6z" fill="#C8622A"/><rect x="6.5" y="18.4" width="19" height="4" rx="1.6" fill="#F08A4B"/><ellipse cx="9" cy="9.6" rx="1.6" ry=".9" transform="rotate(30 9 9.6)" fill="#fff" opacity=".5"/></svg>`,
  path:`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M2 26c3-8 9-12 14-12s11 4 14 12v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" fill="#5CC86A"/><path d="M2 26.5V28a2 2 0 0 0 2 2h24a2 2 0 0 0 2-2v-1.5z" fill="#3FA14C"/><path d="M9.5 30c1-4.5 7-3.5 7.8-7.8.5-2.6-1.8-3.8-.2-6.4" stroke="#F3D28B" stroke-width="3.4" fill="none" stroke-linecap="round"/><rect x="16.4" y="2.5" width="2.2" height="14" rx="1.1" fill="#8896A8"/><path d="M18.6 3h9.4l-2.6 3.4 2.6 3.4h-9.4z" fill="#FF5A5F"/><path d="M18.6 3h9.4l-1.1 1.5h-8.3z" fill="#FF8C8F"/><ellipse cx="8" cy="21.5" rx="2.4" ry="1.2" transform="rotate(-25 8 21.5)" fill="#fff" opacity=".4"/></svg>`,
  serra:`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 14.5L16 5.5l12 9V28a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="#A6E6F2"/><path d="M16 5.5l12 9V28a2 2 0 0 1-2 2h-6z" fill="#8AD6E6"/><path d="M7 17.5l4.5-3.4v6.4L7 23.9z" fill="#fff" opacity=".7"/><path d="M16 27.5V21" stroke="#2E8B48" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="13" cy="20.5" rx="3.4" ry="2.1" transform="rotate(-32 13 20.5)" fill="#43B05C"/><ellipse cx="19.2" cy="19.4" rx="3.4" ry="2.1" transform="rotate(30 19.2 19.4)" fill="#5CC875"/><path d="M12 24.5h8l-1.1 5.5h-5.8z" fill="#E0773A"/><rect x="11.4" y="23.6" width="9.2" height="2.2" rx="1" fill="#F08A4B"/><path d="M2.6 15.2L16 4.6l13.4 10.6" stroke="#2A97B5" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  book:`<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="2.5" width="22" height="24" rx="3" fill="#8D6CF0"/><path d="M8.5 23H27v4.5a2 2 0 0 1-2 2H8.5a3.25 3.25 0 0 1 0-6.5z" fill="#fff"/><path d="M8.5 25.6H25" stroke="#DCD3FA" stroke-width="1.3" stroke-linecap="round"/><path d="M5 5.5a3 3 0 0 1 3-3h1.6v21H8.5A3.4 3.4 0 0 0 5 26z" fill="#6E4FD6"/><path d="M23.5 7c-6.6 0-10 3.2-10 7.6 0 1.2.3 2.2.9 2.9 1.2-3.6 3.6-5.8 7-7-3 1.8-5 4.3-5.9 8 .6.3 1.3.4 2 .4 4.4 0 6-4.4 6-11.9z" fill="#B6F35A"/><rect x="12" y="4.5" width="12" height="1.8" rx=".9" fill="#fff" opacity=".3"/></svg>`,
  shop:`<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="14" width="22" height="15" rx="2" fill="#F7C04A"/><rect x="5" y="24.5" width="22" height="4.5" rx="2" fill="#DC9C26"/><path d="M12.5 16.5h7l-1.2 6h-4.6z" fill="#E0773A"/><path d="M16 16.5c0-2.4 1.5-3.6 3.4-3.6-.3 2.2-1.6 3.4-3.4 3.6zM16 16.5c0-2-1.4-3-3-3 .2 1.8 1.4 2.9 3 3z" fill="#43B05C"/><path d="M5 3.5h22l3 8H2z" fill="#FF5A5F"/><path d="M11 3.5h4.2l-.6 8H8.4zM19.4 3.5h4.2l2.8 8h-6.2z" fill="#fff"/><path d="M2 11.5a3.5 3.5 0 0 0 7 0 3.5 3.5 0 0 0 7 0 3.5 3.5 0 0 0 7 0 3.5 3.5 0 0 0 7 0z" fill="#E4454A"/><path d="M9 11.5a3.5 3.5 0 0 0 7 0zM23 11.5a3.5 3.5 0 0 0 7 0z" fill="#F0E6E6"/></svg>`,
  drop:`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2.5c5.4 6.4 9.6 11.4 9.6 16.6a9.6 9.6 0 0 1-19.2 0C6.4 13.9 10.6 8.9 16 2.5z" fill="#4AB0F5"/><path d="M6.6 21a9.6 9.6 0 0 0 18.8 0c-.9 4.4-4.7 7.4-9.4 7.4S7.5 25.4 6.6 21z" fill="#2589D6"/><ellipse cx="11.8" cy="17.5" rx="2.2" ry="4.2" transform="rotate(18 11.8 17.5)" fill="#fff" opacity=".75"/></svg>`,
  sun:`<svg viewBox="0 0 32 32" aria-hidden="true"><g fill="#FFAA1D">${[0,45,90,135,180,225,270,315].map(r => `<rect x="14" y="1" width="4" height="7" rx="2" transform="rotate(${r} 16 16)"/>`).join("")}</g><circle cx="16" cy="16" r="9" fill="#FFD43B"/><path d="M7.2 17.6a9 9 0 0 0 17.6 0 9 9 0 0 1-17.6 0z" fill="#F5B400"/><ellipse cx="12.6" cy="12.8" rx="2.6" ry="1.6" transform="rotate(-35 12.6 12.8)" fill="#fff" opacity=".7"/></svg>`
};

/* ---- Icone piccole e delle caselle: semplici, al massimo duotone ----
   Due toni dello stesso colore (currentColor): la parte principale piena, quella secondaria al 40%.
   Così seguono il colore del contesto (bianco sulle caselle, rosso sul regalo, grigio sui lucchetti). */
const D2 = (sec, pri) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><g opacity=".4">${sec}</g>${pri}</svg>`;
const DUO = {
  check:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
  star:D2('<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/>', '<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4z"/>'),
  leaf:D2('<path d="M20 3C10 3 4 8 4 15c0 2 .6 3.6 1.4 4.6C7 14 11 10 16 8c-4.4 2.6-7.6 6.5-9 12.3.9.5 2 .7 3 .7 7 0 10-7 10-18z"/>', '<path d="M5.4 19.6C7 14 11 10 16 8c-4.4 2.6-7.6 6.5-9 12.3-.6-.2-1.1-.4-1.6-.7z"/>'),
  pot:D2('<path d="M5.5 13h13l-1.6 8H7.1z"/>', '<path d="M4 9h16v3H4zM12 9V5c0-2 2-3 4-3-.2 2-1.8 3-4 3zM12 6c0-1.6-1.6-2.6-3.4-2.6.2 1.6 1.6 2.6 3.4 2.6z"/>'),
  drop:D2('<path d="M12 2.5c3.6 4.5 6.5 8 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10.5 8.4 7 12 2.5z"/>', '<path d="M5.6 15a6.5 6.5 0 0 0 12.8 0c-.8 2.6-3.4 4.4-6.4 4.4S6.4 17.6 5.6 15z"/>'),
  sun:D2('<path d="M11 1.5h2v4h-2zM11 18.5h2v4h-2zM1.5 11h4v2h-4zM18.5 11h4v2h-4zM4.2 5.6l1.4-1.4 2.8 2.8L7 8.4zM16.4 17.6l1.4-1.4 2.8 2.8-1.4 1.4zM4.2 18.4l2.8-2.8 1.4 1.4-2.8 2.8zM16.4 6.4l2.8-2.8 1.4 1.4-2.8 2.8z"/>', '<circle cx="12" cy="12" r="5"/>'),
  lock:D2('<path d="M5 10h14v11H5z"/>', '<path d="M7 10V8a5 5 0 0 1 10 0v2h-2V8a3 3 0 0 0-6 0v2zM10.5 14.5a1.5 1.5 0 1 1 2 1.4V18h-1v-2.1a1.5 1.5 0 0 1-1-1.4z"/>'),
  pencil:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.2-4.4L16 4.8l3.2 3.2L8.4 18.8z"/><path d="M14 6.8l3.2 3.2"/></svg>`,
  gift:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="10" width="16" height="10" rx="1.5"/><path d="M3 10h18M12 10v10M12 10c-1-3.4-5.2-4.2-5.2-1.6 0 1.2 1.6 1.6 5.2 1.6zM12 10c1-3.4 5.2-4.2 5.2-1.6 0 1.2-1.6 1.6-5.2 1.6z"/></svg>`,
  trash:D2('<path d="M6 8h12l-1 13H7z"/>', '<path d="M4 5h16v2.6H4zM9.5 3h5v2h-5zM9.5 11h1.6v7H9.5zM12.9 11h1.6v7h-1.6z"/>'),
  alert:D2('<path d="M10.3 3.6a2 2 0 0 1 3.4 0l8 13.8a2 2 0 0 1-1.7 3H4a2 2 0 0 1-1.7-3z"/>', '<path d="M10.8 8.5h2.4v5.5h-2.4zM12 15.4a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8z"/>')
};
const IC = name => DUO[name] || ICON[name];
const NODE_IC = name => DUO[name] || ICON[name];
// Distintivo di livello: triangolo, rombo, pentagono... un lato in più ogni due livelli, finché diventa un cerchio con i raggi: il sole
function badgeSides(n){ return n >= 15 ? 0 : 3 + Math.floor((n - 1) / 2); }   // 1-2: 3 lati, 3-4: 4 (rombo), ... 13-14: 9, dal 15: cerchio
function levelBadge(n, size = 120){
  const s = badgeSides(n), poly = (r, cy) => Array.from({ length:s }, (_, k) => { const a = -Math.PI / 2 + k * 2 * Math.PI / s; return `${(60 + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`; }).join(" ");
  const shape = (r, cy, fill) => s ? `<polygon points="${poly(r, cy)}" fill="${fill}" stroke="${fill}" stroke-width="10" stroke-linejoin="round"/>` : `<circle cx="60" cy="${cy}" r="${r}" fill="${fill}"/>`;
  const R = s === 3 ? 50 : 44, cy = s === 3 ? 66 : 60;   // il triangolo è più "basso": lo alzo e lo allargo un po'
  const rays = s ? "" : `<g fill="#FFAA1D">${[0,30,60,90,120,150,180,210,240,270,300,330].map(r => `<rect x="56" y="4" width="8" height="16" rx="4" transform="rotate(${r} 60 60)"/>`).join("")}</g>`;
  return `<svg class="lvbadge" width="${size}" height="${size}" viewBox="0 0 120 120" aria-hidden="true">${rays}${shape(s ? R : 40, cy + 4, "#E39A14")}${shape(s ? R : 40, cy, "#FFC83D")}${shape(s ? R - 12 : 30, cy, "#FFD96B")}
  <ellipse cx="${s ? 46 : 46}" cy="${cy - (s === 3 ? 8 : 16)}" rx="7" ry="4" transform="rotate(-35 46 ${cy - 12})" fill="#fff" opacity=".6"/>
  <text x="60" y="${cy + 11}" text-anchor="middle" font-family="Rubik,sans-serif" font-weight="700" font-size="${n > 9 ? 30 : 34}" fill="#9A5B00">${n}</text></svg>`;
}

// Distintivo del titolo di esperto della pianta: 0 nessuno (seme), 1 Custode (scudo), 2 Guru (loto), 3 Leggenda (corona)
function expertBadge(g, size = 64){
  const body = [
    `<circle cx="32" cy="32" r="26" fill="none" stroke="#C9D8BF" stroke-width="3" stroke-dasharray="6 6"/><ellipse cx="32" cy="36" rx="8" ry="6" fill="#C9B79A"/><path d="M32 30c0-6 4-9 9-9-.5 5-4 8-9 9z" fill="#B7CDA8"/>`,
    `<path d="M32 6l22 8v16c0 14-10 23-22 28C20 53 10 44 10 30V14z" fill="#43B05C"/><path d="M32 6l22 8v16c0 14-10 23-22 28z" fill="#2E9448"/><path d="M15 17l17-6v8l-17 5z" fill="#fff" opacity=".35"/><path d="M41 22c-10 0-15 5-15 11 0 1.6.4 3 1.1 3.9 1.7-4.8 5-7.8 9.6-9.5-4 2.4-6.6 5.8-7.8 10.6.8.4 1.7.6 2.6.6 6 0 9.5-6 9.5-16.6z" fill="#fff"/>`,
    `<circle cx="32" cy="32" r="26" fill="#8D6CF0"/><path d="M58 32a26 26 0 0 1-52 0c4 12 14 20 26 20s22-8 26-20z" fill="#6E4FD6"/><path d="M32 16c5 6 6 13 0 22-6-9-5-16 0-22z" fill="#FFD3E6"/><path d="M32 38c-8-1-14-6-16-14 7 0 13 4 16 14zM32 38c8-1 14-6 16-14-7 0-13 4-16 14z" fill="#F7A8C8"/><path d="M18 42h28" stroke="#FFD3E6" stroke-width="3" stroke-linecap="round"/><ellipse cx="22" cy="18" rx="5" ry="2.6" transform="rotate(-35 22 18)" fill="#fff" opacity=".4"/>`,
    `<circle cx="32" cy="32" r="26" fill="#FFD43B"/><path d="M58 32a26 26 0 0 1-52 0c4 12 14 20 26 20s22-8 26-20z" fill="#F5B400"/><path d="M15 40l-3-18 11 8 9-14 9 14 11-8-3 18z" fill="#FFAA1D"/><path d="M15 40h34v5H15z" fill="#E08A00"/><circle cx="32" cy="15" r="3" fill="#FF5A5F"/><circle cx="12" cy="21" r="2.6" fill="#4AB0F5"/><circle cx="52" cy="21" r="2.6" fill="#4AB0F5"/><ellipse cx="21" cy="17" rx="5" ry="2.6" transform="rotate(-35 21 17)" fill="#fff" opacity=".5"/>`
  ][g] || "";
  return `<svg class="xbadge" width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true">${body}</svg>`;
}
