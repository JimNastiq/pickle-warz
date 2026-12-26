"""Découpe les planches générées et les range dans src/assets. À lancer depuis la racine : python3 tools/decoupe.py"""
from PIL import Image,ImageDraw,ImageEnhance as E;import numpy as np,json
U='art/' # planches d'origine
import os;os.makedirs('src/assets',exist_ok=True)
def load(f):
 a=np.array(Image.open(U+f).convert('RGBA'));print(f,a.shape,a[2,2]);a[a[...,3]<20]=0;return Image.fromarray(a)
def trim(i):
 b=i.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox();return i.crop(b)
def pre(i,ang):
 a=np.array(i).astype('float32');a[...,:3]*=a[...,3:]/255;r=[Image.fromarray(a[...,k]).rotate(ang,Image.BICUBIC,expand=True) for k in range(4)];b=np.stack([np.array(x) for x in r],-1);b[...,:3]/=np.maximum(b[...,3:],1)/255;return Image.fromarray(b.clip(0,255).astype('uint8'))
A=load('armes-a.png');B=load('armes-b.png');T=load('chapeaux.png')
na=['moutarde','grenade','pois','baguette','planche','camembert','petitspois','meule','oie','chantilly','bocal','tirebouchon']
nb=['accordeon','fondue','frelon','boule','goutte','pasteque','frigo','cocotte','obus','oursin','fut','caisse']
rot=dict(moutarde=-24,pois=-36,baguette=-30,planche=-22,bocal=30,tirebouchon=27,obus=-32)
IT={}
for S,ns in((A,na),(B,nb)):
 w,h=S.size
 for i,n in enumerate(ns):
  c=S.crop((round(i%4*w/4),round(i//4*h/3),round((i%4+1)*w/4),round((i//4+1)*h/3)))
  if n=='goutte':c.paste((0,0,0,0),(258,0,c.width,60))
  if n=='pasteque':
   m=Image.new('L',S.size,0);ImageDraw.Draw(m).polygon([(396,470),(545,416),(553,455),(532,508),(480,538),(430,527),(400,492)],fill=255);q=S.copy();q.putalpha(Image.fromarray(np.minimum(np.array(m),np.array(S.getchannel('A')))));IT['quartier']=trim(pre(trim(q),-18))
  IT[n]=trim(pre(c,rot.get(n,0)) if n in rot else c)
hat=dict(beret=(232,272,115,28,18),toque=(656,303,101,26,18),bandeau=(1068,232,120,24,18),bonnet=(225,702,122,32,20),casserole=(662,668,122,32,20),couronne=(1063,692,121,27,18))
HM={}
for i,(n,(cx,cy,rx,ry,a)) in enumerate(hat.items()):
 w,h=T.size;c=Image.new('RGBA',(700,700));cell=(round(i%3*w/3),i//3*h//2,round((i%3+1)*w/3),(i//3+1)*h//2);c.paste(T.crop(cell),(350-cx+cell[0],350-cy+cell[1]));c=pre(c,-a);g=np.array(c);o=g.shape[1]/2,g.shape[0]/2
 y,x=np.mgrid[:g.shape[0],:g.shape[1]];u=(x-o[0])/rx;v=y-o[1];ins=(abs(u)<1)&(v>-ry*np.sqrt(np.clip(1-u*u,0,1)));g[ins]=0;c=Image.fromarray(g);b=c.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox();IT['h_'+n]=c.crop(b);HM['h_'+n]=[o[0]-b[0],o[1]-b[1],rx]
C=258;cols=6;rows=-(-len(IT)//cols);at=Image.new('RGBA',(C*cols,C*rows));M={}
for k,(n,i) in enumerate(IT.items()):
 s=min(1,(C-8)/max(i.size));j=i.resize((round(i.width*s),round(i.height*s)),Image.LANCZOS) if s<1 else i
 x,y=k%cols*C+4,k//cols*C+4;at.paste(j,(x,y));M[n]=[x,y,j.width,j.height]+([round(v*s) for v in HM[n]] if n in HM else [])
at.save('src/assets/items.webp',quality=88,alpha_quality=92,method=6);json.dump(M,open('src/assets/items.json','w'));
d=Image.open(U+'decor-printemps.jpg').convert('RGB');E.Color(d).enhance(1.35).save('src/assets/bg_printemps.webp',quality=82,method=6)
s=Image.open(U+'sol-printemps.jpg').convert('RGB').resize((768,768),Image.LANCZOS);E.Color(E.Brightness(s).enhance(1.35)).enhance(1.05).save('src/assets/sol_printemps.webp',quality=80,method=6)
