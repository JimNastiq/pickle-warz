"""Décors et sols des saisons. Depuis la racine : python3 tools/decors.py
Sol : art/sol-<saison>.jpg s'il existe, sinon celui du printemps reteinté."""
from PIL import Image,ImageEnhance as E;import numpy as np,os
for s,k in(('printemps',1.35),('ete',1.3),('automne',1.3),('hiver',1.35)):
 E.Color(Image.open(f'art/decor-{s}.jpg').convert('RGB')).enhance(k).save(f'src/assets/bg_{s}.webp',quality=82,method=6)
T={'ete':[(0,(118,72,34)),(70,(196,140,78)),(120,(226,178,108)),(255,(255,240,200))],'automne':[(0,(30,16,14)),(70,(82,46,34)),(120,(118,70,46)),(255,(232,196,146))],'hiver':[(0,(30,42,72)),(70,(82,104,146)),(120,(118,144,184)),(255,(240,250,255))]}
base=Image.open('art/sol-printemps.jpg').convert('RGB').resize((768,768),Image.LANCZOS)
for s in('printemps','ete','automne','hiver'):
 f=f'art/sol-{s}.jpg'
 if os.path.exists(f):i=Image.open(f).convert('RGB').resize((768,768),Image.LANCZOS);i=E.Color(E.Brightness(i).enhance(1.35)).enhance(1.05) if s in('printemps','automne') else i
 else:
  a=np.array(base).astype('float32');l=a@np.array([.3,.59,.11],'float32');xs=[p[0] for p in T[s]];g=np.stack([np.interp(l,xs,[p[1][c] for p in T[s]]) for c in range(3)],-1);i=Image.fromarray((g*.8+np.clip(g+(a-l[...,None])*1.1,0,255)*.2).clip(0,255).astype('uint8'))
 i.save(f'src/assets/sol_{s}.webp',quality=80,method=6)
a=np.array(Image.open('art/objets.png').convert('RGBA'));a[a[...,3]<14]=0;Image.fromarray(a).save('src/assets/objets.webp',quality=88,alpha_quality=92,method=6)
