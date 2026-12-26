"""Prépare les planches de personnages (8 poses). Depuis la racine : python3 tools/personnages.py"""
from PIL import Image,ImageEnhance as E;import numpy as np
for src,n,lum in(('heros-poses','cornichon',1.16),('radis','radis',1.06),('tomate','tomate',1.06),('champignon','champignon',1.05),('oignon','oignon',1.0),('olive','olive',1.14)):
 a=np.array(Image.open(f'art/{src}.png').convert('RGBA'));a[a[...,3]<14]=0;i=Image.fromarray(a);j=E.Color(E.Brightness(i.convert('RGB')).enhance(lum)).enhance(1.1);j.putalpha(i.getchannel('A'));j.save(f'src/assets/perso_{n}.webp',quality=87,alpha_quality=92,method=6)
