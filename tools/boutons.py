"""Peint les matières de l'interface : planches, papier, couvercles, mur. Depuis la racine : python3 tools/boutons.py (Playwright)"""
import asyncio,base64,io
from PIL import Image
from playwright.async_api import async_playwright as P
JS=r"""()=>{const INK='#2a1c10',PI=Math.PI,out={};
const mk=(w,h)=>{const v=document.createElement('canvas');v.width=w;v.height=h;return[v,v.getContext('2d')]};
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const box=(c,x,y,w,h,r,R,j)=>{const p=[],e=(a,b,n)=>{for(let i=0;i<n;i++)p.push([a[0]+(b[0]-a[0])*i/n+(R()-.5)*j,a[1]+(b[1]-a[1])*i/n+(R()-.5)*j])};const q=(cx,cy,a)=>{for(let i=0;i<=4;i++)p.push([cx+Math.cos(a+i*PI/8)*r,cy+Math.sin(a+i*PI/8)*r])};
 q(x+r,y+r,PI);e([x+r,y],[x+w-r,y],7);q(x+w-r,y+r,-PI/2);q(x+w-r,y+h-r,0);e([x+w-r,y+h],[x+r,y+h],7);q(x+r,y+h-r,PI/2);
 c.beginPath();p.forEach((a,i)=>{const b=p[(i+1)%p.length];i?c.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2):c.moveTo((a[0]+b[0])/2,(a[1]+b[1])/2)});c.closePath()};
function plank(n,[hi,mid,lo,edge],seed,o={}){const w=o.w||540,h=o.h||156,[v,c]=mk(w,h);let R=rng(seed);const T=o.t||15;
 R=rng(seed);box(c,6,6+T,w-12,h-12-T,20,R,3);c.fillStyle=edge;c.fill();c.lineWidth=9;c.strokeStyle=INK;c.stroke();
 R=rng(seed);box(c,6,6,w-12,h-12-T,20,R,3);c.stroke();const g=c.createLinearGradient(0,0,0,h-T);g.addColorStop(0,hi);g.addColorStop(.35,mid);g.addColorStop(1,lo);c.fillStyle=g;c.fill();c.save();c.clip();
 for(let i=0;i<(o.g||34);i++){const y=R()*h,a=2+R()*5,p=R()*9,d=R()<.62;c.beginPath();for(let x=-10;x<=w+10;x+=18)c.lineTo(x,y+Math.sin(x*.011+p)*a+Math.sin(x*.027+p*2)*a*.4);c.lineWidth=1.5+R()*7;c.strokeStyle=d?edge:hi;c.globalAlpha=(d?.13:.17)+R()*.16;c.stroke()}
 for(let i=0;i<(o.k??2);i++){const x=w*(.25+R()*.5),y=(h-T)*(.3+R()*.4);for(let r=16;r>2;r-=5){c.beginPath();c.ellipse(x,y,r*1.9,r*.75,.05,0,7);c.lineWidth=2.5;c.strokeStyle=edge;c.globalAlpha=.32;c.stroke()}}
 c.globalAlpha=.75;c.lineWidth=7;c.strokeStyle=o.shine||'#fff3cf';c.beginPath();c.moveTo(24,15);c.lineTo(w-34,15);c.lineCap='round';c.globalAlpha=.5;c.stroke();c.globalAlpha=.28;c.lineWidth=12;c.strokeStyle=INK;c.beginPath();c.moveTo(18,h-T-13);c.lineTo(w-18,h-T-13);c.stroke();c.restore();c.globalAlpha=1;
 if(!o.nonail)for(const x of[31,w-31])for(const y of[29,h-T-20]){c.beginPath();c.arc(x,y,6.5,0,7);c.fillStyle='#8d9aa0';c.fill();c.lineWidth=3.2;c.strokeStyle=INK;c.stroke();c.beginPath();c.arc(x-2,y-2,2,0,7);c.fillStyle='#eef6f8';c.fill()}
 out[n]=v.toDataURL()}
plank('bois',['#b97a45','#955a30','#7b4623','#4e2b14'],3);
plank('clair',['#f3d6a0','#e2b877','#cd9c5a','#8f6031'],11);
plank('vert',['#8fbb3f','#5c8a22','#47701a','#2d4a10'],21,{shine:'#e9ffb0',k:1});
plank('moutarde',['#ffdc62','#f3b526','#dc9514','#94600a'],31,{shine:'#fffbd8',k:1});
for(const[n,p,s,o]of[['boisnu',['#b97a45','#955a30','#7b4623','#4e2b14'],4,{}],['clairnu',['#f3d6a0','#e2b877','#cd9c5a','#8f6031'],12,{}],['vertnu',['#8fbb3f','#5c8a22','#47701a','#2d4a10'],22,{shine:'#e9ffb0'}],['moutardenu',['#ffdc62','#f3b526','#dc9514','#94600a'],32,{shine:'#fffbd8'}]])plank(n,p,s,{...o,nonail:1,k:0,g:16,w:360});
plank('etagere',['#b97a45','#955a30','#7b4623','#4e2b14'],8,{w:900,h:84,nonail:1,t:20,g:20,k:3});
{const w=420,h=320,[v,c]=mk(w,h);let R=rng(5);box(c,8,8,w-16,h-16,26,R,6);c.lineWidth=9;c.strokeStyle=INK;c.stroke();c.fillStyle='#f8ebc8';c.fill();c.save();c.clip();
 for(let i=0;i<70;i++){c.globalAlpha=.05+R()*.06;c.fillStyle=R()<.5?'#c99a55':'#fffdf0';c.beginPath();c.ellipse(R()*w,R()*h,20+R()*60,10+R()*26,R()*3,0,7);c.fill()}
 for(let i=0;i<7;i++){c.globalAlpha=.09;c.lineWidth=44-i*6;c.strokeStyle='#a86d2c';c.strokeRect(8,8,w-16,h-16)}c.restore();c.globalAlpha=.75;box(c,25,25,w-50,h-50,16,R,2);c.lineWidth=3.5;c.strokeStyle='#8a6a34';c.stroke();out.papier=v.toDataURL()}
function lid(n,[hi,mid,lo,edge]){const s=300,[v,c]=mk(s,s),m=s/2;c.translate(m,m);
 c.beginPath();c.arc(0,9,m-14,0,7);c.fillStyle=edge;c.fill();c.lineWidth=10;c.strokeStyle=INK;c.stroke();c.beginPath();c.arc(0,-5,m-14,0,7);c.stroke();let g=c.createLinearGradient(-90,-120,80,130);g.addColorStop(0,hi);g.addColorStop(.45,mid);g.addColorStop(1,lo);c.fillStyle=g;c.fill();
 c.save();c.translate(0,-5);for(let i=0;i<44;i++){const a=i/44*PI*2;c.beginPath();c.moveTo(Math.cos(a)*(m-31),Math.sin(a)*(m-31));c.lineTo(Math.cos(a)*(m-18),Math.sin(a)*(m-18));c.lineWidth=5;c.lineCap='round';c.strokeStyle=edge;c.globalAlpha=.55;c.stroke()}
 c.globalAlpha=1;c.beginPath();c.arc(0,0,m-38,0,7);c.lineWidth=6;c.strokeStyle=edge;c.stroke();g=c.createRadialGradient(-38,-48,8,0,0,m-30);g.addColorStop(0,hi);g.addColorStop(.6,mid);g.addColorStop(1,lo);c.fillStyle=g;c.fill();
 c.globalAlpha=.35;c.beginPath();c.arc(0,0,m-56,0,7);c.lineWidth=4;c.strokeStyle=edge;c.stroke();c.globalAlpha=.75;c.lineCap='round';c.strokeStyle='#fff';c.lineWidth=9;c.beginPath();c.arc(0,0,m-48,PI*1.08,PI*1.42);c.stroke();c.beginPath();c.arc(0,0,m-48,PI*1.5,PI*1.54);c.stroke();c.restore();out[n]=v.toDataURL()}
lid('couvrouge',['#ff7a5c','#de3a26','#a81f15','#6d120c']);lid('couvvert',['#b5dc5c','#6c9f28','#4a7518','#2d4a10']);lid('couvcreme',['#fffdf2','#f0e2bd','#d3ba85','#8f7442']);
{const s=480,[v,c]=mk(s,s);let R=rng(77);const B=4;for(let b=0;b<B;b++){const x0=b*s/B;c.fillStyle='#000';c.globalAlpha=[.05,.13,0,.1][b];c.fillRect(x0,0,s/B,s);
  for(let i=0;i<9;i++){const x=x0+8+R()*(s/B-16),p=R()*7,a=1+R()*4;c.beginPath();for(let y=0;y<=s;y+=16)c.lineTo(x+Math.sin(y/s*PI*4+p)*a,y);c.lineWidth=1.5+R()*6;const d=R()<.6;c.strokeStyle=d?'#000':'#fff';c.globalAlpha=d?.07+R()*.07:.05+R()*.05;c.stroke()}
  c.globalAlpha=.42;c.fillStyle='#1a0f06';c.fillRect(x0,0,5,s);c.globalAlpha=.2;c.fillStyle='#fff';c.fillRect(x0+5,0,3,s)}out.mur=v.toDataURL()}
return out}"""
async def main():
 async with P() as p:
  b=await p.chromium.launch();pg=await b.new_page();o=await pg.evaluate(JS);await b.close()
 css=':root{'
 for n,d in o.items():
  i=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1])));f=io.BytesIO();i.save(f,'WEBP',quality=86,alpha_quality=90,method=6);css+=f"--{n}:url(data:image/webp;base64,{base64.b64encode(f.getvalue()).decode()});"
 open('src/assets/matieres.css','w').write(css+'}');print(len(css))
asyncio.run(main())
