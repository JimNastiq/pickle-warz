/* ---------- Dessin : personnages, armes, décors ---------- */
function sh(c,fill,fn,lw=1.5){c.beginPath();fn(c);if(fill){c.fillStyle=fill;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=INK;c.lineJoin='round';c.lineCap='round';c.stroke()}}
const el=(x,y,a,b=a,r=0)=>c=>c.ellipse(x,y,a,b,r,0,PI*2);
const rr=(x,y,w,h,r=2)=>c=>c.roundRect(x,y,w,h,r);
const poly=(...p)=>c=>{c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath()};
const ln=(c,col,w,...p)=>{c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke()};
/* chaque arme tient dans un carré de 30, tournée vers la droite */
const WD={
 moutarde(c){sh(c,'#f5b81c',rr(-13,-5,20,10,3));sh(c,'#e8402c',poly(7,-5,13,-2,13,2,7,5));sh(c,'#fff3c4',rr(-9,-3,9,6,1),.8);sh(c,'#8a5a2c',rr(-6,5,4,6,1))},
 grenade(c){sh(c,'#e9b9d8',c=>{c.moveTo(0,-10);c.bezierCurveTo(13,-6,12,11,0,11);c.bezierCurveTo(-12,11,-13,-6,0,-10)});ln(c,'#b0689a',1,-4,-5,-6,3,-3,9);ln(c,'#b0689a',1,4,-5,6,3,3,9);sh(c,'#7cc43c',poly(-2,-9,-5,-15,0,-12,5,-15,2,-9),1.2)},
 pois(c){sh(c,'#8a5a2c',poly(-14,0,-4,-3,-4,3,-13,8));sh(c,'#9fb0b8',rr(-5,-4,19,3.5,1));sh(c,'#7d9099',rr(-5,-.5,19,3.5,1));sh(c,'#ecc77e',el(-1,5,2.5),1)},
 baguette(c){sh(c,'#e0a04a',c=>c.roundRect(-14,-4,28,8,4));for(let i=-9;i<11;i+=6)ln(c,'#fbe0a5',2,i,-2,i+3,2)},
 planche(c){sh(c,'#c98a4b',rr(-14,-4,24,8,2));sh(c,'#c98a4b',rr(9,-2,5,4,2));ln(c,'#9a6330',.9,-11,-1,5,-1);ln(c,'#9a6330',.9,-11,2,2,2)},
 camembert(c){sh(c,'#f3dfae',c=>{c.moveTo(-12,-1);c.lineTo(-12,5);c.ellipse(0,5,12,5,0,PI,0,true);c.lineTo(12,-1)});sh(c,'#fffaf0',el(0,-1,12,5));ln(c,'#8fb03a',1.8,-8,-10,-6,-13,-8,-16);ln(c,'#8fb03a',1.8,1,-9,3,-12,1,-15);ln(c,'#8fb03a',1.8,9,-10,7,-13,9,-16)},
 petitspois(c){sh(c,'#b9c6cc',rr(-9,-11,18,22,2));sh(c,'#5aa83a',rr(-9,-6,18,12,0));for(const[x,y]of[[-4,0],[1,-2],[5,1],[0,3]])sh(c,'#a5dc62',el(x,y,2.2),.8);ln(c,INK,1,-6,-11,6,-11)},
 meule(c){sh(c,'#d8973c',el(0,0,12));sh(c,'#f6cf6d',el(0,0,8.5),1);for(const[x,y,r]of[[-3,-3,2],[4,1,1.6],[-1,4,1.3]])sh(c,'#d8973c',el(x,y,r),0)},
 oie(c){sh(c,'#f08a24',poly(-2,9,-5,13,1,13),1);sh(c,'#f08a24',poly(3,9,1,13,7,13),1);sh(c,'#fff',c=>{c.moveTo(-13,-1);c.quadraticCurveTo(-8,11,3,10);c.quadraticCurveTo(10,8,8,-2);c.lineTo(9,-10);c.quadraticCurveTo(5,-15,2,-10);c.lineTo(3,-3);c.quadraticCurveTo(-4,-5,-13,-1)});sh(c,'#f08a24',poly(9,-12,15,-9.5,9,-8),1);sh(c,INK,el(6,-10.5,1.1),0);ln(c,INK,1.3,3,-13.5,7.5,-12)},
 chantilly(c){sh(c,'#d94f6b',rr(-6,-3,12,16,3));sh(c,'#b9c6cc',rr(-4,-9,8,6,2));ln(c,INK,2,4,-7,10,-11);sh(c,'#fff',el(11,-12,3),1);sh(c,'#fff',rr(-4,2,8,6,1),.8)},
 bocal(c){sh(c,'#d9f2ec',rr(-9,-7,18,20,4));sh(c,'#e8402c',rr(-10,-12,20,6,2));ln(c,'#5f8bd0',2,-3,4,0,0,3,4);ln(c,'#5f8bd0',2,-3,9,0,5,3,9)},
 tirebouchon(c){sh(c,'#a8603a',rr(-13,-7,5,14,2));ln(c,INK,3.4,-8,0,-4,-3,-1,3,3,-3,6,3,9,-2,14,0);ln(c,'#c9d4d9',1.8,-8,0,-4,-3,-1,3,3,-3,6,3,9,-2,14,0)},
 accordeon(c){sh(c,'#c43a4e',rr(-14,-9,7,18,2));sh(c,'#c43a4e',rr(7,-9,7,18,2));sh(c,'#fff3dc',poly(-7,-8,-4,-6,-2,-9,0,-6,2,-9,4,-6,7,-8,7,8,4,6,2,9,0,6,-2,9,-4,6,-7,8));for(const y of[-5,0,5])sh(c,'#fff',el(10.5,y,1.3),.7)},
 fondue(c){sh(c,'#c9402a',c=>{c.moveTo(-11,-4);c.quadraticCurveTo(-11,9,0,9);c.quadraticCurveTo(11,9,11,-4)});sh(c,'#ffd34a',el(0,-4,11,3.5));ln(c,INK,2.4,11,-1,15,-4);sh(c,'#ffd34a',c=>{c.moveTo(-7,-3);c.lineTo(-7,5);c.quadraticCurveTo(-5,8,-4,4);c.lineTo(-3,-2)},1)},
 frelon(c){sh(c,'#ffffffcc',el(-3,-8,4,7,-.5),1);sh(c,'#ffffffcc',el(3,-8,4,7,.3),1);sh(c,'#f7c31e',el(0,1,11,6.5));for(const x of[-5,0])ln(c,INK,2.4,x,-4,x,6);sh(c,INK,poly(-11,-1,-15,1,-11,3),0);sh(c,'#fff',el(7,0,2.4),1);sh(c,INK,el(7.8,.3,1),0);ln(c,INK,1.5,4.5,-4,9,-2)},
 petanque(c){for(const[x,y]of[[-6,4],[6,4],[0,-5]]){sh(c,'#a9b8bf',el(x,y,6));ln(c,'#6d7d85',1,x-4,y-1,x+4,y+1);sh(c,'#fff',el(x-2,y-2.5,1.4),0)}},
 goutte(c){sh(c,'#c7d64a',c=>{c.moveTo(0,-13);c.bezierCurveTo(4,-5,10,0,9,5);c.bezierCurveTo(8,13,-8,13,-9,5);c.bezierCurveTo(-10,0,-4,-5,0,-13)});ln(c,'#fff',3,-4,4,4,4);ln(c,'#fff',3,0,0,0,8)},
 pasteque(c){sh(c,'#3f8f3a',el(0,0,13,11));for(const x of[-7,0,7])ln(c,'#205c26',2.2,x*.7,-9,x,0,x*.7,9)},
 frigo(c){sh(c,'#cfeaf0',rr(-9,-14,18,28,3));ln(c,INK,1.3,-9,-4,9,-4);ln(c,INK,2,-5,-10,-5,-7);ln(c,INK,2,-5,-1,-5,5);sh(c,'#f5b81c',rr(1,0,5,4,0),.8)},
 cocotte(c){sh(c,'#c7d2d8',rr(-12,-4,24,15,3));sh(c,'#e3eaee',c=>{c.moveTo(-12,-4);c.quadraticCurveTo(0,-13,12,-4);c.closePath()});ln(c,INK,2.6,-12,0,-15,0);ln(c,INK,2.6,12,0,15,0);sh(c,'#e8402c',rr(-2,-12,4,4,1));ln(c,'#f5b81c',2,-6,4,6,4);ln(c,'#f5b81c',2,0,-2,0,9)}
};
WD.boule=c=>{sh(c,'#a9b8bf',el(0,0,6));ln(c,'#6d7d85',1,-4,-1,4,1)};
WD.petitpois=c=>{sh(c,'#8fd04e',el(0,0,4.5));sh(c,'#d6f5ac',el(-1.4,-1.6,1.2),0)};
WD.quartier=c=>{sh(c,'#3f8f3a',c=>{c.arc(0,-3,10,0,PI);c.closePath()});sh(c,'#ee4a5c',c=>{c.arc(0,-3,7,0,PI);c.closePath()},0);for(const x of[-3,0,3])sh(c,INK,el(x,0,.9),0)};
WD.obus=c=>{sh(c,'#f5b81c',c=>{c.moveTo(-8,-4);c.lineTo(3,-4);c.quadraticCurveTo(9,0,3,4);c.lineTo(-8,4);c.closePath()});sh(c,'#e8402c',poly(-8,-4,-12,-6,-10,0,-12,6,-8,4),1.2)};
/* Objets et chapeaux peints : [x, y, l, h, ancre x, ancre y, demi-ouverture] dans la planche */
const ITM={ok:0,m:@@ITEMS_JSON@@,c:{}},SIZE={moutarde:36,pois:38,baguette:36,oie:38,frelon:34,cocotte:34,accordeon:33,boule:12.5,quartier:22,obus:24,oursin:29,fut:27,caisse:25,fondue:33,camembert:31,tirebouchon:33},TEX={},BG={};
const drawItem=(c,n,size)=>{const M=ITM.m[n],k=size/max(M[2],M[3]);blit(c,n,-M[2]*k/2,-M[3]*k/2,k)};
function blit(c,n,x,y,k){const M=ITM.m[n],t=c.getTransform(),px=hypot(t.a,t.b)*k;let i=0;while(i<3&&px<.55/2**i)i++;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(ITM.c[n][i],x,y,M[2]*k,M[3]*k)}
function drawHat(c,h,wide){const n='h_'+h,M=ITM.m[n],k=wide/M[6];blit(c,n,-M[4]*k,-M[5]*k,k)}
const loadImg=(src,f)=>{const im=new Image;im.onload=()=>{f(im);if(scr!=='game'&&scr!=='home')go(scr)};im.src='data:image/webp;base64,'+src};
loadImg('@@ITEMS@@',im=>{for(const n in ITM.m){const M=ITM.m[n];let src=null;ITM.c[n]=[1,2,4,8].map(d=>{const v=document.createElement('canvas');v.width=max(1,round(M[2]/d));v.height=max(1,round(M[3]/d));const c=v.getContext('2d');c.imageSmoothingQuality='high';src?c.drawImage(src,0,0,v.width,v.height):c.drawImage(im,M[0],M[1],M[2],M[3],0,0,M[2],M[3]);return src=v})}
 for(const n in WD)if(ITM.m[n])WD[n]=c=>drawItem(c,n,SIZE[n]||31);WD.petanque=c=>drawItem(c,'boule',29);ITM.ok=1});
for(const[n,d]of Object.entries({cornichon:'@@P_CORNICHON@@',radis:'@@P_RADIS@@',tomate:'@@P_TOMATE@@',champignon:'@@P_CHAMPIGNON@@',oignon:'@@P_OIGNON@@',olive:'@@P_OLIVE@@'}))loadImg(d,im=>persoOk(n,im));
for(const[s,b,t]of[['printemps','@@BG_PRINTEMPS@@','@@SOL_PRINTEMPS@@'],['ete','@@BG_ETE@@','@@SOL_ETE@@'],['automne','@@BG_AUTOMNE@@','@@SOL_AUTOMNE@@'],['hiver','@@BG_HIVER@@','@@SOL_HIVER@@']]){loadImg(b,im=>BG[s]=im);loadImg(t,im=>TEX[s]=im)}
function icon(id,size=52){const cv=document.createElement('canvas'),d=2;cv.width=cv.height=size*d;const c=cv.getContext('2d');c.scale(d*size/36,d*size/36);c.translate(18,18);(WD[id]||WD.moutarde)(c);return cv}
/* Planche peinte : [x cellule, y cellule, x corps, y pieds, x tête, y tête] */
const SPR={f:[[0,0,124,483,143,100],[256,0,380,483,400,100],[512,0,634,481,655,102],[768,0,888,481,910,100],[0,512,129,980,147,590],[256,512,381,997,400,614],[512,512,625,996,636,626],[768,512,890,994,925,674]],
 /* hauteur du chapeau par rapport au cornichon, en pixels de planche */ dy:{cornichon:0,olive:8,champignon:-8,tomate:112,radis:108,oignon:48},mip:{}};
const mips=src=>{const l=[];let w=1024;for(let i=0;i<4;i++){const v=document.createElement('canvas');v.width=v.height=w;const c=v.getContext('2d');c.imageSmoothingQuality='high';c.drawImage(src,0,0,w,w);l.push(v);src=v;w/=2}return l};
const persoOk=(n,im)=>{SPR.mip[n]=mips(im);if(n==='radis'){/* le Colonel : même planche, peau noire */const v=document.createElement('canvas');v.width=v.height=1024;const c=v.getContext('2d',{willReadFrequently:true});c.drawImage(im,0,0);const D=c.getImageData(0,0,1024,1024),d=D.data;for(let i=0;i<d.length;i+=4){const R=d[i],V=d[i+1],B=d[i+2];if(R>V*1.5&&B>V*1.02){const l=(R+V+B)/3;d[i]=l*.62;d[i+1]=l*.46;d[i+2]=l*.68}}c.putImageData(D,0,0);SPR.mip.radisnoir=mips(v)}};
function drawSprite(c,n,fam,tint){const M=SPR.mip[tint&&SPR.mip[fam+'noir']?fam+'noir':fam];const q=.09,F=SPR.f[n],m=c.getTransform(),px=hypot(m.a,m.b)*q;let i=0;while(i<3&&px<.55/2**i)i++;const d=2**i;
 c.imageSmoothingQuality='high';c.drawImage(M[i],F[0]/d,F[1]/d,256/d,512/d,(F[0]-F[2])*q,(F[1]-F[3])*q,256*q,512*q);return[(F[4]-F[2])*q,(F[5]+SPR.dy[fam]-F[3])*q]}
/* Personnage : pieds à y=+9, debout vers le haut */
function drawFighter(c,o){
 const{fam,t=0,face=1,look=0,walk=0,talk=0,sq=0,mood='',hat='',blink=0,k=1,air=0,tint=0}=o,F=tint?{...FAM[fam],c:'#4b3a4e',c2:'#2d2130'}:FAM[fam];
 c.save();c.scale(k,k);c.translate(0,9);c.scale(face*(1+sq*.35),1-sq*.35);
 const spr=!!SPR.mip[fam],br=spr?0:sin(t*.07)*.5;let ey=-19,ex=2.2,es=4.6,hy=-31;
 if(spr){const n=mood==='ko'?7:mood==='peur'?6:talk?(t%14<8?5:0):mood==='joie'?(t%40<26?5:0):air?4:walk>.2?(t%16<8?2:0):blink?1:0;c.scale(1,1+sin(t*.07)*.012);if(walk>.2)c.translate(0,t%16<8?-1:0);const h=drawSprite(c,n,fam,tint);c.translate(h[0],0);c.scale(.82,.82);hy=h[1]/.82}
 else{
 for(const s of[-1,1]){const w=walk?sin(t*.45+(s>0?PI:0)):0;sh(c,F.c2,el(s*4+w*3,-1.6-max(0,cos(t*.45+(s>0?PI:0)))*walk*2.5,3.6,2.1),1.2)}
 c.translate(0,-2);c.rotate(sin(t*.45)*.06*walk);
 if(fam==='cornichon'){
  sh(c,F.c,c=>{c.moveTo(-7,-3);c.bezierCurveTo(-11,-12,-10,-24+br,-5,-29+br);c.bezierCurveTo(-1,-33+br,7,-31+br,8,-24+br);c.bezierCurveTo(9,-14,10,-7,7,-2);c.bezierCurveTo(4,1.5,-5,1.5,-7,-3)},1.8);
  c.save();c.clip();sh(c,F.c2,c=>{c.moveTo(-12,-32);c.lineTo(-5,-30);c.quadraticCurveTo(-8,-14,-3,2);c.lineTo(-12,4)},0);ln(c,'#a6d868',2,5.5,-26,6.5,-14);c.restore();
  for(const[x,y]of[[-5,-10],[-2,-5],[5,-6],[3,-10],[-6,-16],[1,-28]])sh(c,'#b7e07c',el(x,y,1.1),0);
 }else if(fam==='radis'){
  for(const[a,l]of[[-.5,12],[0,15],[.5,12]]){c.save();c.translate(0,-23+br);c.rotate(a+sin(t*.05)*.08);sh(c,'#66b43a',el(0,-l/2,3,l/2),1.4);c.restore()}
  sh(c,F.c,c=>{c.moveTo(0,-26+br);c.bezierCurveTo(15,-27,14,-6,5,-2);c.quadraticCurveTo(0,2,-5,-2);c.bezierCurveTo(-14,-6,-15,-27,0,-26+br)},1.8);
  c.save();c.clip();sh(c,'#fff0f4',el(1,1,9,5),0);sh(c,F.c2,el(-13,-13,6,13),0);c.restore();ey=-16;hy=-26;
 }else if(fam==='tomate'){
  sh(c,F.c,el(0,-12+br*.5,12.5,12-br*.4),1.8);c.save();c.clip();sh(c,F.c2,el(-13,-8,7,13),0);sh(c,'#ff9a86',el(7,-19,2.6,1.6,.5),0);c.restore();
  sh(c,'#4f9a34',poly(-8,-23,-2,-21.5,0,-28,3,-21.5,9,-23,4,-18.5,0,-20,-4,-18.5),1.3);ey=-13;hy=-24;
 }else if(fam==='champignon'){
  sh(c,'#f4e3c4',c=>{c.moveTo(-6,-16);c.quadraticCurveTo(-9,0,-5,0);c.lineTo(5,0);c.quadraticCurveTo(9,0,6,-16)},1.7);
  sh(c,F.c,c=>{c.moveTo(-14,-16+br);c.bezierCurveTo(-13,-34,13,-34,14,-16+br);c.quadraticCurveTo(0,-12,-14,-16+br)},1.8);c.save();c.clip();sh(c,F.c2,el(-13,-20,6,10),0);for(const[x,y,r]of[[-2,-25,2.6],[6,-22,2],[1,-18,1.4]])sh(c,'#f4e3c4',el(x,y,r),0);c.restore();ey=-9;ex=1.6;es=3.9;hy=-29;
 }else if(fam==='oignon'){
  sh(c,'#7cc43c',c=>{c.moveTo(-2,-23);c.quadraticCurveTo(-6,-31,-9,-34);c.quadraticCurveTo(-2,-32,0,-27);c.quadraticCurveTo(3,-34,8,-35);c.quadraticCurveTo(3,-29,3,-23)},1.4);
  sh(c,F.c,c=>{c.moveTo(0,-26+br);c.bezierCurveTo(5,-21,13,-19,12.5,-10);c.bezierCurveTo(12,2,-12,2,-12.5,-10);c.bezierCurveTo(-13,-19,-5,-21,0,-26+br)},1.8);
  c.save();c.clip();sh(c,'#dccba0',el(-13,-8,6,12),0);for(const x of[-7,7])ln(c,'#cdb77f',1.1,x*.3,-23,x*1.25,-10,x*.6,0);c.restore();ey=-12;hy=-26;
 }else{
  sh(c,F.c,el(0,-13,10.5,13+br*.4),1.8);c.save();c.clip();sh(c,F.c2,el(-11,-11,6,14),0);sh(c,'#dadc86',el(6,-20,2.2,1.4,.6),0);c.restore();sh(c,'#e8402c',el(0,-25+br*.4,4,2.2),1.4);ey=-14;hy=-26;
 }
 /* visage */
 const lx=cos(look)*1.6,ly=-sin(look)*1.6;
 if(mood==='ko'){for(const s of[-1,1]){const x=ex+s*es*.95;ln(c,INK,1.7,x-2.4,ey-2.4,x+2.4,ey+2.4);ln(c,INK,1.7,x+2.4,ey-2.4,x-2.4,ey+2.4)}}
 else{for(const s of[-1,1]){const x=ex+s*es*.92;sh(c,'#fff',el(x,ey,es,es*(blink?.12:1.12)),1.4);if(!blink)sh(c,INK,el(x+lx,ey+ly*1.2,es*.42),0)}
  const b=mood==='peur'?-1.6:1.5;ln(c,INK,2,ex-es*1.75,ey-es-1.4-b*.2-(b<0?0:1),ex-es*.35,ey-es-.6+b*.5);ln(c,INK,2,ex+es*1.75,ey-es-1.4-b*.2-(b<0?0:1),ex+es*.35,ey-es-.6+b*.5)}
 const my=ey+es+3.4;
 if(talk)sh(c,'#7a1c22',el(ex,my,3.2,.8+abs(sin(t*.6))*2.6),1.3);else if(mood==='peur')sh(c,'#7a1c22',el(ex,my,2,1.5),1.2);else if(mood==='joie'){sh(c,'#7a1c22',c=>{c.arc(ex,my-1.5,3.6,0,PI);c.closePath()},1.3)}else ln(c,INK,1.5,ex-2.6,my+.4,ex+.6,my+.7,ex+2.8,my-.7);
}
 /* chapeau */
 if(hat&&ITM.ok&&ITM.m['h_'+hat]){const b=hat==='bandeau';c.translate(spr?-.3:0,hy+br+(spr?b?6:3.5:b?7:4));c.rotate(spr?.07:0);drawHat(c,hat,(spr?10.2:fam==='olive'?8.5:10.5)*(b?1:.98))}
 else if(hat){c.translate(0,hy+br);if(spr)c.rotate(.1);
  if(hat==='beret'){sh(c,'#27437e',el(-1.5,0,10,3.8,-.12));if(!spr)ln(c,INK,2,-1,-3.6,0,-6)}
  if(hat==='toque'){sh(c,'#fff',c=>{c.moveTo(-6,2);c.lineTo(-6,-4);c.bezierCurveTo(-14,-6,-8,-15,-2,-12);c.bezierCurveTo(2,-17,12,-12,7,-4);c.lineTo(6.5,2);c.closePath()});ln(c,'#b9c6cc',1,-6,-1.5,6.5,-1.5)}
  if(hat==='bandeau'){c.translate(0,spr?2:7);sh(c,'#e8402c',rr(-9.5,-2,18.5,4,1));sh(c,'#e8402c',poly(-9,-1,-17,-5+sin(t*.2)*2,-15,1+sin(t*.2)*2),1.2)}
  if(hat==='bonnet'){sh(c,'#d94f6b',c=>{c.moveTo(-8,3);c.quadraticCurveTo(-7,-10,1,-10);c.quadraticCurveTo(8,-9,9,3)});sh(c,'#fff',rr(-9.5,0,19.5,4.5,2));sh(c,'#fff',el(1,-11,3))}
  if(hat==='casserole'){sh(c,'#9fb0b8',rr(-9,-7,18,10,2));ln(c,INK,4,-9,-1,-18,-3);ln(c,'#9fb0b8',2,-9,-1,-17.5,-3)}
  if(hat==='couronne')sh(c,'#ffd34a',poly(-7.5,3,-8.5,-7,-4,-3,.5,-9,5,-3,9,-7,8,3))}
 c.restore()}
function drawJar(c,fam,k=1,o={}){c.save();c.scale(k,k);const G2=(x0,y0,x1,y1,...a)=>{const g=c.createLinearGradient(x0,y0,x1,y1);a.forEach(([p,q])=>g.addColorStop(p,q));return g},body=()=>{c.beginPath();c.roundRect(-13,-30,26,36,6)};
 const ink='#2a1c10';body();c.fillStyle=G2(-13,0,13,0,[0,'#b9d2c4aa'],[.35,'#f2fbf4aa'],[1,'#a9c6b8bb']);c.fill();
 if(fam){c.save();body();c.clip();c.fillStyle=G2(0,-25,0,6,[0,'#e9ee9a'],[1,'#a9ba3c']);c.fillRect(-14,-24,28,32);c.translate(-1,-3);drawFighter(c,{fam,mood:o.mood||'ko',k:SPR.mip[fam]?.7:.8,t:o.t||0,tint:o.tint});c.translate(1,3);c.fillStyle='#c0cf4a4d';c.fillRect(-14,-24,28,32);c.fillStyle='#f6f9bd';c.fillRect(-14,-25,28,1.4);c.restore()}
 body();c.lineWidth=2;c.strokeStyle=ink;c.stroke();c.globalAlpha=.8;c.fillStyle='#fff';c.beginPath();c.roundRect(-10.4,-25,2.6,17,1.3);c.fill();c.beginPath();c.roundRect(-10.4,-6,2.6,4,1.3);c.fill();c.globalAlpha=.35;c.beginPath();c.roundRect(8.6,-24,1.8,24,1);c.fill();c.globalAlpha=1;
 if(o.open){c.beginPath();c.roundRect(-12,-33.5,24,4.5,2);c.fillStyle='#e4f1ea';c.fill();c.lineWidth=2;c.stroke();c.restore();return}
 const L=o.lid||'#d23424';c.beginPath();c.roundRect(-14,-37,28,8,2.4);c.fillStyle=L;c.fill();c.fillStyle=G2(0,-37,0,-29,[0,'#ffffff80'],[.4,'#ffffff00'],[1,'#00000066']);c.fill();for(let i=-11;i<13;i+=3.6)ln(c,'#0000003d',1,i,-35,i,-31);c.beginPath();c.roundRect(-14,-37,28,8,2.4);c.lineWidth=2;c.strokeStyle=ink;c.stroke();c.restore()}
/* Objets solides posés sur le terrain, base à y=0 */
const PROPS={
 printemps:[c=>{sh(c,'#c8643a',poly(-26,-46,26,-46,19,0,-19,0),3);sh(c,'#dd7d4d',rr(-31,-58,62,15,3),3);for(const a of[-.7,-.2,.35,.8]){c.save();c.translate(a*18,-56);c.rotate(a);sh(c,'#5da637',el(0,-17,7,18),2.4);c.restore()}},
  c=>{sh(c,'#5fa8b8',rr(-24,-44,48,44,5),3);sh(c,'#5fa8b8',poly(22,-24,52,-52,58,-46,24,-10),3);c.beginPath();c.arc(-24,-26,17,PI/2,PI*1.5);c.lineWidth=9;c.strokeStyle=INK;c.stroke();c.lineWidth=4;c.strokeStyle='#5fa8b8';c.stroke();ln(c,'#a6d7e0',4,-15,-36,-15,-10)}],
 ete:[c=>{ln(c,INK,9,0,0,0,-78);ln(c,'#fff',5,0,0,0,-78);sh(c,'#e8402c',c=>{c.moveTo(-58,-60);c.quadraticCurveTo(0,-128,58,-60);c.closePath()},3);sh(c,'#fff3dc',c=>{c.moveTo(-22,-60);c.quadraticCurveTo(-8,-100,0,-94);c.quadraticCurveTo(8,-100,22,-60);c.closePath()},2)},
  c=>{ln(c,INK,6,-20,0,-10,-32);ln(c,INK,6,20,0,10,-32);sh(c,'#3a4146',c=>{c.moveTo(-34,-50);c.quadraticCurveTo(-30,-18,0,-18);c.quadraticCurveTo(30,-18,34,-50);c.closePath()},3);ln(c,'#c9d4d9',5,-36,-52,36,-52);for(const x of[-20,0,20])sh(c,'#b5452c',rr(x-9,-63,18,9,4),2.4)}],
 automne:[c=>{sh(c,'#f0dfc0',c=>{c.moveTo(-13,-40);c.quadraticCurveTo(-22,0,-16,0);c.lineTo(16,0);c.quadraticCurveTo(22,0,13,-40)},3);sh(c,'#cf3f2a',c=>{c.moveTo(-46,-36);c.bezierCurveTo(-42,-96,42,-96,46,-36);c.quadraticCurveTo(0,-26,-46,-36)},3);for(const[x,y,r]of[[-18,-58,7],[8,-68,8],[26,-48,5],[-2,-44,5]])sh(c,'#fff3dc',el(x,y,r),0)},
  c=>{sh(c,'#8a5a38',c=>{c.moveTo(-30,-44);c.lineTo(-34,0);c.lineTo(38,0);c.lineTo(30,-44)},3);sh(c,'#e8c188',el(0,-44,30,9),3);c.beginPath();c.ellipse(0,-44,19,5.5,0,0,PI*2);c.moveTo(9,-44);c.ellipse(0,-44,9,2.8,0,0,PI*2);c.lineWidth=1.6;c.strokeStyle='#a8743f';c.stroke()}],
 hiver:[c=>{sh(c,'#fff',el(0,-20,27,22),3);sh(c,'#fff',el(0,-54,18,17),3);sh(c,'#f08a24',poly(4,-56,24,-51,4,-49),2);sh(c,INK,el(-5,-60,2.6),0);sh(c,INK,el(5,-60,2.6),0);sh(c,'#27437e',rr(-14,-84,28,17,2),3);ln(c,INK,5,-21,-68,21,-68);sh(c,'#e8402c',rr(-17,-42,34,8,3),2.4)},
  c=>{sh(c,'#c9402a',c=>{c.moveTo(-34,-40);c.quadraticCurveTo(-34,-6,-12,-6);c.lineTo(12,-6);c.quadraticCurveTo(34,-6,34,-40)},3);ln(c,INK,8,-18,-3,18,-3);sh(c,'#ffd34a',el(0,-40,34,9),3);ln(c,INK,8,34,-30,54,-42);ln(c,'#c9402a',4,34,-30,53,-42)}]
};
/* Les mêmes, peints : [x0, y0, x1, bas, hauteur solide, hauteur en jeu] dans art/objets.png */
{const B={printemps:[[55,54,282,330,276,84],[361,82,648,327,245,68]],ete:[[700,58,980,328,270,112],[1052,36,1300,349,264,72]],automne:[[41,434,295,705,271,98],[363,479,645,704,225,58]],hiver:[[734,415,946,718,303,92],[1040,440,1313,702,250,70]]};
loadImg('@@OBJETS@@',im=>{for(const s in B)PROPS[s]=B[s].map(([x0,y0,x1,y1,h,H1])=>c=>{const k=H1/h,w=x1-x0;c.imageSmoothingQuality='high';c.drawImage(im,x0,y0,w,y1-y0,-w*k/2,-(y1-y0)*k+3,w*k,(y1-y0)*k)})})}
/* Décor de fond */
function drawTree(c,kind,x,y,s,col,col2){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=col;
 if(kind==='boule'){c.fillStyle=col2;c.fillRect(-3,-30,6,34);c.fillStyle=col;c.beginPath();c.arc(0,-44,20,0,7);c.arc(-13,-34,13,0,7);c.arc(14,-33,14,0,7);c.fill()}
 else if(kind==='parasol'){c.fillStyle=col2;c.fillRect(-1.5,-50,3,54);c.fillStyle=col;c.beginPath();c.moveTo(-28,-36);c.quadraticCurveTo(0,-74,28,-36);c.fill()}
 else if(kind==='champi'){c.fillStyle=col2;c.fillRect(-6,-26,12,30);c.fillStyle=col;c.beginPath();c.moveTo(-26,-22);c.bezierCurveTo(-22,-64,22,-64,26,-22);c.fill()}
 else{for(const[i,w]of[[0,20],[1,16],[2,11]]){c.beginPath();c.moveTo(-w,-i*17);c.lineTo(0,-34-i*17);c.lineTo(w,-i*17);c.fill()}}
 c.restore()}
const hillY=(x,i)=>sin(x*.0061+i*2.1)*34+sin(x*.0137+i*4.7)*17+sin(x*.027+i)*6;
function drawSky(c,w,h,sid,camx,camy,z,t){
 if(BG[sid]){const im=BG[sid],k=max(w*1.12/im.width,h*1.04/im.height),iw=im.width*k,ih=im.height*k,u=clamp(camx/(G?.lvl?W:1700),0,1);c.imageSmoothingQuality='high';c.drawImage(im,-(iw-w)*u,-(ih-h)*clamp(camy/900,0,1),iw,ih);return}
 const T=THEME[sid],g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,T.sky[0]);g.addColorStop(1,T.sky[1]);c.fillStyle=g;c.fillRect(0,0,w,h);
 const sx=w*.76,sy=h*.2,R=min(w,h)*.085;c.fillStyle=T.sun;c.globalAlpha=.22;c.beginPath();c.arc(sx,sy,R*2.1,0,7);c.fill();c.globalAlpha=.3;c.beginPath();c.arc(sx,sy,R*1.5,0,7);c.fill();c.globalAlpha=1;c.beginPath();c.arc(sx,sy,R,0,7);c.fill();
 c.fillStyle='#ffffffb0';for(let i=0;i<5;i++){const cw=w+300,x=((i*347+t*(.12+i*.03)*sign(G?.wind||1)-camx*.08)%cw+cw)%cw-150,y=h*(.1+((i*37)%30)/100),s=.7+(i%3)*.3;c.beginPath();c.ellipse(x,y,54*s,14*s,0,0,7);c.ellipse(x-16*s,y-11*s,22*s,17*s,0,0,7);c.ellipse(x+15*s,y-8*s,18*s,13*s,0,0,7);c.fill()}
 for(let i=0;i<2;i++){const p=.16+i*.17,base=h*(.6+i*.13)-camy*p*.4,s=.8+i*.35,off=camx*p*z;c.fillStyle=T.hill[i];
  const step=170/(1+i*.3),n0=floor((off-80)/step);for(let n=n0;n<n0+w/step+3;n++){if((n*7919%5+5)%5<2)continue;const wx=n*step+((n*31)%40);drawTree(c,T.tree,wx-off,base+hillY(wx,i)+4,s*(.8+((n*13%7)+7)%7*.07),T.hill[i],T.hill[i])}
  c.beginPath();c.moveTo(0,h);for(let x=0;x<=w+12;x+=12)c.lineTo(x,base+hillY(x+off,i));c.lineTo(w,h);c.fill()}
}
