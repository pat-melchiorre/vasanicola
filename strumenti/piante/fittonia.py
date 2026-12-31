import sys,time;sys.path.insert(0,'strumenti')
import numpy as np,cv2
from ricalco import Ricalco
t0=time.time();R=Ricalco('/mnt/user-data/uploads/cac017ec-image.png')
b,g,r=[R.img[...,i].astype(int) for i in range(3)];rosa=(r-g>50)&(r>185);ROSA='#F5819A';CHIARO,SCURO,MEDIO='#7E9B4E','#5F8242','#74914B'
# foglie, ombre e venature le trova il programma; a mano ci sono solo gli steli, che nell'immagine si interrompono prima delle foglie: qui continuano sotto
FOGLIE={'alta':(759,333),'sinistra-1':(492,395),'destra-1':(1010,409),'destra-2':(1143,589),'sinistra-2':(400,593),'destra-3':(916,615),'sinistra-3':(647,661),'destra-4':(975,744)}   # un punto dentro ogni foglia
M=R.isole(soglia=140,anche=(r-g>14)&(r>120));R.togli((r-g>14)&(r>120),3)
STELI={'sinistra-2':(CHIARO,"~505,545,14 525,553,18 560,568,18 583,586,18 ~620,612,17 ~670,656,17 ~705,703,17 728,737,18 748,769,18 ~768,800,16 ~780,816,14"),
'destra-2':(CHIARO,"~1035,556,14 1016,562,18 990,573,18 ~950,592,18 ~905,618,18 ~865,656,18 ~838,692,17 ~815,742,17 ~799,782,14 ~784,814,12"),
'sinistra-1':(CHIARO,"~600,440,14 616,463,15 640,496,17 661,533,18 670,553,16 ~700,602,16 ~735,637,16 ~757,667,15 ~769,707,15 ~777,760,14 ~782,814,12"),
'alta':(CHIARO,"~780,455,14 781,480,17 782,540,17 782,600,17 780,660,16 ~779,710,15 ~780,760,14 ~782,814,12"),
'destra-1':(CHIARO,"~898,468,14 882,482,18 856,514,18 834,554,18 816,604,18 ~804,655,17 ~796,705,16 ~789,760,14 ~783,814,12"),
'sinistra-3':(SCURO,"~738,606,10 ~754,636,13 ~767,672,14 ~773,712,14 ~777,760,15 ~782,817,16"),
'destra-3':(SCURO,"~862,640,14 847,659,15 829,688,16 814,722,16 803,755,16 ~793,785,16 ~783,814,14"),
'destra-4':(MEDIO,"~898,708,13 878,716,17 855,731,17 832,754,17 812,781,17 ~798,802,17 ~783,816,14")}
# il confine dell'ombra in ogni foglia: gli ultimi punti passano fuori dalla foglia
OMBRE={'alta':"905,300 883,290 850,268 820,255 790,250 755,258 725,275 705,305 693,345 695,390 706,430 730,462 745,478 780,520 900,500 930,400",
'sinistra-1':"640,375 612,357 575,340 535,331 500,330 465,340 440,362 430,385 433,415 445,450 465,475 482,492 520,525 640,520 665,440",
'destra-1':"858,452 885,430 910,405 945,385 985,373 1020,371 1050,377 1090,387 1130,395 1158,384 1180,420 1100,540 940,550 850,520",
'destra-2':"1005,548 1030,532 1055,524 1090,520 1125,522 1160,534 1185,555 1196,585 1200,620 1205,650 1212,682 1190,710 1080,710 990,650 985,580",
'sinistra-2':"530,525 505,524 475,520 440,519 405,526 380,541 363,565 356,592 354,625 358,655 370,680 385,700 450,710 550,680 565,580",
'destra-3':"810,612 835,604 860,598 895,592 925,593 950,601 968,614 978,632 975,652 955,690 880,700 810,680 795,640",
'sinistra-3':"720,545 695,565 670,576 642,589 622,606 610,630 601,652 600,668 607,690 620,708 640,720 653,729 657,750 690,770 800,700 800,580",
'destra-4':"1000,650 1008,685 1021,715 1026,740 1018,762 1003,780 980,792 945,799 915,797 880,810 850,740 870,660"}
def stelo(n): R.stelo(f'{n}/stelo-{n}',STELI[n][1],STELI[n][0])
def foglia(n):
    x,y=FOGLIE[n];m=next(k for k in M if k[y,x]);p=f'{n}/foglia-{n}'
    if n=='sinistra-3': yy,xx=np.mgrid[:R.H,:R.W];m=cv2.morphologyEx((m>0).astype(np.uint8)*(xx<766-(yy-640)*.42).astype(np.uint8)|m*(yy<640).astype(np.uint8),cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(27,27)))   # via l'inizio degli steli che passano dietro
    R.macchia(p,'',m,.7,4);R.ombra(p,m,OMBRE[n]);R.disegni(p,ROSA,rosa,m,60,.45,3,False)
for n in('sinistra-2','destra-2','sinistra-1','alta','destra-1'): stelo(n);foglia(n)
for n in('sinistra-3','destra-3','destra-4'): stelo(n);foglia(n)
R.colori(9);R.svg('/mnt/user-data/outputs/fittonia.svg');R.confronto('/tmp/gr/fi_cmp.png',(254,254,254));print('%.0f s'%(time.time()-t0))
