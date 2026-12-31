import sys,time,re;sys.path.insert(0,'strumenti')
import numpy as np,cv2
from ricalco import Ricalco
t0=time.time();R=Ricalco('/mnt/user-data/uploads/29526728-image.png');F=R.forma
T=R.tinte(fondo='#FEFEFE',verde='#59843F',scuro='#30522B',lime='#B2CB58',vena='#E36C62',legno='#94753D',piega='#CCD373',rovescio='#9EB950')
ROSSO,LEGNO,SCURO='#E36C62','#94753D','#30522B';FOGLIE={'alta':(700,220),'sinistra-1':(610,370),'destra-1':(930,480),'sinistra-2':(250,700),'destra-2':(1300,720),'sinistra-3':(600,820),'destra-3':(1000,830)}
n_,l_,s_,_=cv2.connectedComponentsWithStats(T['legno'].astype(np.uint8));T['legno']=np.isin(l_,[q for q in range(1,n_) if s_[q,4]>900])   # solo gli steli: il marrone dei bordi sfumati delle venature non conta
M=R.isole(9,soglia=190,via=cv2.erode(T['legno'].astype(np.uint8),np.ones((3,3)))>0)
STELI={'sinistra-2':"~512,564,8 ~534,561,14 556,565,18 590,583,18 620,605,18 640,624,18 ~672,652,18 ~708,680,18 ~742,712,18 ~768,750,17 ~787,782,14",
'destra-2':"~1030,578,16 1005,585,18 967,600,18 943,615,18 920,632,18 900,648,18 884,664,18 868,680,18 ~848,703,18 ~827,728,18 ~806,755,17 ~788,782,14",
'sinistra-1':"~600,503,16 618,520,19 653,552,19 682,584,19 706,616,19 ~726,648,19 ~735,664,19 ~743,681,19 ~757,712,19 ~773,750,17 ~787,782,14",
'destra-1':"~920,536,16 893,563,19 868,594,19 846,628,19 827,664,19 813,700,19 ~802,735,18 ~794,762,16 ~788,782,14",
'alta':"~787,505,16 787,535,19 787,580,19 787,630,19 787,680,19 ~787,730,18 ~788,782,14",
'sinistra-3':"~718,664,12 ~738,690,16 ~756,722,17 ~773,753,17 ~787,782,15",'destra-3':"~884,690,12 ~858,701,16 ~834,722,17 ~811,750,17 ~788,782,15"}
def z(x0,y0,t): return re.sub(r"([\d.]+),([\d.]+)",lambda m:"%.1f,%.1f"%(x0+float(m[1])/5,y0+float(m[2])/5),t)
# le due foglie arrotolate: il rovescio che gira dietro e la piega chiara davanti, letti su un ingrandimento 5x
PIEGHE={'sinistra-1':[(380,270),"*125,173 95,205 60,265 52,330 75,360 130,385 200,440 260,510 300,590 *333,690 347,590 347,500 320,370 280,280 230,215 180,185",
"*123,172 200,160 270,170 350,200 440,245 520,300 600,370 700,470 790,570 870,690 940,830 1000,960 1050,1090 *1118,1245 1040,1215 980,1160 900,1070 800,940 700,790 600,650 500,490 400,360 300,265 220,205"],
'destra-1':[(880,320),"*1355,230 1400,200 1450,182 1500,183 1535,220 1535,265 1500,305 1420,340 1340,385 1260,460 *1200,555 1205,500 1230,420 1280,330",
"*95,1133 200,1110 300,1075 420,1010 520,930 620,830 700,720 780,610 870,490 960,400 1060,310 1160,250 1280,195 1380,165 1490,170 *1505,183 1440,185 1350,230 1260,290 1170,380 1080,480 980,610 880,745 780,870 680,980 590,1050 490,1110 380,1160 270,1182 170,1175"]}
# le macchie delle foglie arrotolate nell'immagine sono sfumate: qui hanno un bordo netto, come nelle altre foglie
MACCHIE={'sinistra-1':["550,172 620,205 690,250 740,310 800,350 850,430 850,560 *840,640 760,540 680,440 *590,350 580,270","*930,360 1000,400 1045,480 1058,580 1030,700 *950,850 900,740 *870,660 900,560 905,440","*1152,608 1180,680 1182,780 1150,890 1090,980 *1020,1045 980,960 *965,900 1040,790 1100,690","*235,220 300,265 400,360 *450,420 370,390 320,330",
"*395,462 480,475 *530,545 440,520","*400,540 480,580 590,610 660,720 *760,880 690,895 600,860 530,800 480,720 450,640","*572,965 650,950 790,950 *900,1075 800,1085 700,1070 610,1030","*715,1115 800,1120 910,1105 *1030,1210 920,1210 800,1170"],
'destra-1':["*1100,275 1110,220 1160,178 1210,180 *1240,210 1160,250","*1040,155 1052,230 1040,310 980,360 900,430 *835,490 820,400 825,310 870,230 950,170","710,290 745,350 765,450 *782,570 710,660 *650,745 610,640 590,520 600,420 640,330","470,512 520,560 555,680 *595,815 *500,910 430,850 395,770 388,680 410,580","272,760 320,820 360,900 *400,990 *300,1055 255,980 232,890 240,810",
"1155,440 1165,470 1120,540 *1010,575 1070,490","*955,652 1040,640 *1100,625 1060,700 1010,780 930,830 *808,835 880,745","*780,880 870,885 *935,925 860,965 760,995 *670,990","*1345,235 1290,330 *1180,380 1260,290"]}
def segni(gr,col,m,minimo,tol,liscio):
    n,l,st,_=cv2.connectedComponentsWithStats(m.astype(np.uint8),connectivity=4)
    for q in range(1,n):
        if st[q,4]>=minimo: C=R.macchia(gr,col,(l==q).astype(np.uint8),tol,liscio);col and R.fissi.add(id(C))
def foglia(n):
    x,y=FOGLIE[n];m=next(k for k in M if k[y,x]);R.stelo(f'{n}/stelo-{n}',STELI[n],LEGNO);P=0
    if n in PIEGHE: o,rov,pie=PIEGHE[n];P=(R._maschera(R._prova(z(*o,pie)))>128)|(R._maschera(R._prova(z(*o,rov)))>128)
    R.macchia(f'{n}/lama-{n}','',m if n not in PIEGHE else R.sotto((m>0)&~P,P,16)&~(P&(cv2.dilate((m==0).astype(np.uint8),np.ones((7,7)))>0)),.7,3)
    v,s,c=[T[k]&(m>0) for k in('vena','scuro','lime')];v=cv2.dilate(v.astype(np.uint8),np.ones((3,3)))&(R.originale[...,2].astype(int)-R.originale[...,1]>25)&m;ap=lambda a,k:cv2.morphologyEx(a.astype(np.uint8),cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k)))
    if n in PIEGHE:
        v=(v>0)&~P;sopra=P
    else:
        c=c|(T['piega']|T['rovescio'])&(m>0);sopra=np.zeros_like(m)>0;segni(f'{n}/chiaro-{n}','',ap(R.sotto(R.sotto(ap(c,3),v,9),s,6),9),120,.8,4)
    if n in PIEGHE:
        for k in MACCHIE[n]: F(f'{n}/macchie-{n}',SCURO,z(*o,k),.7,2)
    else: segni(f'{n}/macchie-{n}',SCURO,ap(R.sotto(ap(s,7),v,5),9),110,.8,4)
    segni(f'{n}/vene-{n}',ROSSO,R.sotto(v,sopra,6),60 if n not in PIEGHE else 110,.7,3)
    if n in PIEGHE: F(f'{n}/piega-{n}','',z(*o,rov));F(f'{n}/piega-{n}','',z(*o,pie))
    if n=='destra-1': F(f'{n}/piega-{n}','',z(*o,"*95,1133 200,1110 300,1075 420,1010 520,930 *605,865 585,950 545,1020 *490,1108 380,1160 270,1182 170,1175"))
for n in('sinistra-2','destra-2','sinistra-1','destra-1','alta','sinistra-3','destra-3'): foglia(n)
R.colori(9);R.svg('/mnt/user-data/outputs/maranta.svg');R.confronto('/tmp/gr/ma_cmp.png',(254,254,254));print('%.0f s'%(time.time()-t0))
