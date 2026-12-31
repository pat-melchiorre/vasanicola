import sys,time;sys.path.insert(0,'strumenti')
import numpy as np,cv2
from ricalco import Ricalco
t0=time.time();R=Ricalco('/mnt/user-data/uploads/429184b5-image.png');F=R.forma
b,g,r=[R.img[...,i].astype(int) for i in range(3)]
rosa=(r>200)&(b>g+15);verde=(g>r+12)&(g>b+30)&~rosa;ramo=(r>=g-8)&(g>b+35)&(r<215)&(g>95)&~rosa&(abs(r-g)<45);vaso=(r>g+45)&(b<g)
R.fondo|=vaso&(np.arange(R.H)[:,None]>860)
# foglie, dietro ai rami; il picciolo di ognuna entra sotto la lama e sotto il ramo
def nastro(gr,punti,w):
    P=np.array([list(map(float,p.split(','))) for p in punti.split()]);d=np.gradient(P,axis=0);d/=np.linalg.norm(d,axis=1,keepdims=True);n=np.stack([-d[:,1],d[:,0]],1)*w/2;a,z=P+n,P-n;f=lambda q:'%.1f,%.1f'%tuple(q)
    F(gr,'',' '.join(['*'+f(a[0])]+['~'+f(q) if i==0 else f(q) for i,q in enumerate(a[1:])]+['*~'+f(z[-1])]+[f(q) for q in z[-2::-1][:-1]]+['*~'+f(z[0]),'~']))
FOGLIE={2:("590,592 603,606 612,625 625,652",9,"439,630 445,590 465,565 480,545 515,534 560,540 590,565 602,600 580,625 540,642 500,641 470,632"),
3:("658,616 647,633 639,650 630,672",13,"645,630 650,590 670,560 710,540 750,541 785,555 798,575 775,605 750,635 710,644 670,640"),
1:("612,452 621,466 630,488",8,"523,388 560,384 595,395 617,425 623,461 590,466 555,455 535,430"),
5:("597,735 606,755 613,780 620,810",10,"505,655 545,652 580,665 603,700 607,745 570,742 530,718 512,685"),
6:("662,748 648,758 636,775",9,"648,752 665,715 700,690 735,690 766,702 752,735 735,762 700,771 670,765"),
4:("405,645 422,650 440,662 460,678",9,"238,750 250,700 275,650 310,620 350,614 400,630 420,650 412,690 385,725 340,746 290,745"),
7:("826,660 810,667 795,678 782,695",9,"813,665 840,640 885,626 930,635 965,670 985,710 995,758 940,753 890,750 850,725 825,690"),
8:("528,757 548,757 566,768",9,"365,877 370,825 390,780 430,735 470,722 520,730 545,757 540,800 520,840 470,865 420,868"),
9:("742,775 724,781 706,794",9,"722,780 745,755 800,742 845,755 875,795 890,840 890,888 850,880 800,870 750,835 728,800")}
for n,(p,w,l) in FOGLIE.items():
    nastro(f'foglia-{n}/gambo-{n}',p,w);m=R.pezzo(f'foglia-{n}/lama-{n}',verde,l);R.toni(f'foglia-{n}/lama-{n}',m,verde,k=4,minimo=.01,apri=2)
# bocciolo
nastro('bocciolo/gambo-b','686,468 675,486 662,508 649,533 636,562',13)
F('bocciolo/testa-b','','*672,440 685,420 700,416 712,425 714,445 *708,465 ~690,478 *~672,480')
F('bocciolo/testa-b','','*713,461 700,462 680,473 668,490 *664,497 680,499 700,490 710,475')
F('bocciolo/testa-b','','*665,437 675,450 677,470 670,488 *664,497 655,485 652,465 656,447')
def luci(n,**k):
    m=(R._maschera(R.forme[-1][2])>200).astype(np.uint8);R.toni(f'ramo-{n}',m,ramo&(m>0),k=2,minimo=.07,tol=1.2,apri=5)
# rami: la cima entra sotto il fiore
F('ramo-1','','*~378,560 *367,583 385,598 402,605 415,625 440,662 470,700 500,725 540,748 565,770 580,800 590,835 ~598,870 *~606,890 *~628,890 ~620,850 *610,812 605,795 590,765 560,738 520,715 480,685 452,650 430,620 414,598 *412,577 ~410,555 ~',None,9);luci(1)
F('ramo-3','','*~850,570 *856,590 840,610 822,630 808,655 790,690 770,730 745,765 705,805 675,835 655,870 *~646,890 *~622,890 ~628,868 *636,852 645,840 665,815 700,785 735,755 760,720 775,685 795,650 808,625 *808,600 ~815,570 ~',None,9);luci(3)
F('ramo-2','','*~618,345 *609,370 620,395 628,405 627,450 624,470 627,500 626,540 620,590 618,640 621,680 625,710 622,750 612,790 608,812 ~604,850 *602,872 604,888 625,895 646,888 *649,872 *636,850 636,800 645,740 646,700 640,660 639,620 640,580 644,540 643,500 641,460 643,420 646,405 *658,385 ~652,345 ~',None,9);luci(2)
# teste: ogni fiore è un pezzo a sé. Dietro i rametti, poi i fiori scuri che fanno la massa, davanti quelli chiari
FI={1:[((272,390),(262,343),(318,378),(282,433),(227,402)),((374,382),(367,343),(416,379),(381,421),(332,383)),((211,443),(191,408),(244,417),(230,478),(184,472)),((440,429),(434,387),(480,425),(447,470),(401,430)),((469,523),(466,485),(505,527),(467,561),(443,520)),((251,515),(255,468),(297,515),(246,561),(204,512)),((317,562),(317,521),(359,558),(317,605),(275,562)),((398,527),(391,485),(442,515),(410,570),(354,535)),((335,454),(330,407),(384,447),(340,502),(283,461))],
2:[((703,152),(695,117),(752,163),(707,185),(660,143)),((625,164),(615,130),(669,165),(631,201),(586,162)),((738,310),(748,272),(772,340),(705,322)),((476,253),(474,209),(520,245),(478,297),(432,258)),((644,244),(656,202),(689,258),(637,286),(600,230)),((671,346),(696,309),(707,364),(653,386),(636,323)),((726,227),(745,187),(766,253),(709,265),(684,201)),((578,313),(580,265),(629,315),(573,361),(528,310)),((560,199),(567,148),(612,200),(552,247),(504,196))],
3:[((967,392),(944,353),(1005,393),(980,419)),((784,410),(785,370),(825,405),(781,450),(741,412)),((878,370),(882,329),(922,365),(877,410),(834,367)),((1021,461),(1032,420),(1055,480),(1018,500),(986,449)),((758,497),(760,456),(799,497),(754,538),(717,495)),((971,516),(968,473),(1013,509),(978,558),(930,522)),((816,562),(825,522),(858,567),(812,602),(774,558)),((887,536),(854,512),(898,502),(928,550),(864,570)),((928,435),(932,388),(979,439),(923,482),(879,428)),((842,468),(853,424),(889,479),(830,513),(794,457))]}
DATI={}
BOX={1:(150,320,532,612),2:(410,90,812,392),3:(708,322,1064,616)}
SCURI=['#E4507C','#EC5A85','#F26590','#F8759B','#FC87A9']   # rosa presi dalla massa dell'immagine, dal più in ombra al più in luce
FONDO=['#D8436F','#DF4B77','#E65681','#EE658C','#F4769A']   # il bottone al centro, un gradino più scuro
MOD,BOT=R.modello()
BASE={1:(392,566),2:(634,360),3:(834,580)}
for n in(1,3,2):
    x0,y0,x1,y1=BOX[n];m=np.zeros((R.H,R.W),np.uint8);m[y0:y1,x0:x1]=rosa[y0:y1,x0:x1];m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((5,5)));k,l,st,_=cv2.connectedComponentsWithStats(m);m=(l==1+st[1:,4].argmax()).astype(np.uint8)
    q=len(R.forme)
    for i,(c,*p) in enumerate(FI[n]): R.fiorellino(f'fiore-{n}/chiaro-{n}-{i+1}',c,p)
    chiari=R.forme[q:];del R.forme[q:];cop=np.zeros_like(m)
    for f in chiari: cop|=(R._maschera(f[2])>90).astype(np.uint8)
    T=R.tappeto(m);R.rametti(f'fiore-{n}/rametti-{n}','#8E8A3E',BASE[n],[c[:2] for c in T]+[c for c,*_ in FI[n]])
    # il tono di ogni fiore scuro è quello che si vede lì nell'immagine; se tocca un fiore dello stesso tono si sposta di un gradino, se no tornano una macchia
    libero=(m>0)&(cv2.dilate(cop,np.ones((3,3)))==0);pila=np.zeros_like(m);lab=np.full(m.shape,-1);ton=[];G=[int(c[3:5],16) for c in SCURI]
    for x,y,Rg,g in T:
        k=R._petali((x,y),Rg,g,m.shape)>0;v=k&(pila==0);w=v&libero;val=np.median(R.img[...,1][w]) if w.sum()>40 else 92
        vicini=set(np.unique(lab[(cv2.dilate(v.astype(np.uint8),np.ones((5,5)))>0)&(lab>=0)&libero]));scelta=sorted(range(5),key=lambda i:abs(G[i]-val)+(22 if i in vicini else 0))[0];ton.append(scelta);lab[v]=scelta;pila|=k.astype(np.uint8)
    for i in range(len(T)-1,-1,-1):
        x,y,Rg,g=T[i];R.copia(f'fiore-{n}/scuro-{n}-{i+1}',SCURI[ton[i]],MOD,x,y,Rg/50,g);R.copia(f'fiore-{n}/scuro-{n}-{i+1}',FONDO[ton[i]],BOT,x,y,Rg/50,g)
    DATI[n]=dict(scuri=[[x,y,Rg,g,ton[i]] for i,(x,y,Rg,g) in enumerate(T)][::-1])
    R.forme+=chiari
import json;json.dump(dict(dati=DATI,modello=R.d(MOD),bottone=R.d(BOT),scuri=SCURI,fondo=FONDO),open('/tmp/ort/dati.json','w'),default=int)
R.colori(10,False);R.svg('/mnt/user-data/outputs/ortensia.svg');R.confronto('/tmp/gr/or_cmp.png',(254,254,254));print('%.0f s'%(time.time()-t0))
