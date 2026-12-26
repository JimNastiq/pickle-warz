/* ---------- Moteur ---------- */
const H=900,DRY=H-56,CX=[],SY=[];for(let i=0;i<16;i++){CX.push(cos(i*PI/8));SY.push(sin(i*PI/8))}
let W=1700,mask=new Uint8Array(W*H),tcv=document.createElement('canvas'),tc=tcv.getContext('2d');
const TS=2;
const cam={x:850,y:450,z:.7,bz:1,tx:850,ty:450,shake:0,held:0};
const solid=(x,y)=>{x|=0;y|=0;return x>=0&&x<W&&y>=0&&y<H&&mask[y*W+x]===1};
const hit=(x,y,r)=>{for(let i=0;i<16;i++)if(solid(x+CX[i]*r,y+SY[i]*r))return true;return false};
const N={x:0,y:0};
function norm(x,y,r){let a=0,b=0,c=0;for(let i=0;i<16;i++)if(solid(x+CX[i]*r,y+SY[i]*r)){a-=CX[i];b-=SY[i];c++}if(!c)return false;const l=hypot(a,b);if(l<.01){N.x=0;N.y=-1}else{N.x=a/l;N.y=b/l}return true}
/* ----- Terrain ----- */
function buildTerrain(sid,shape,seed){
 const R=seeded(seed),T=THEME[sid],a=R()*9,b=R()*9;W=shape==='iles'?1850:1700;
 const wob=x=>sin(x*.0052+a)*.55+sin(x*.0131+b)*.3+sin(x*.031+a*3)*.13;
 const edge=x=>{const d=min(x-60,W-60-x);return d<130?(1-max(0,d)/130)**2*430:0};
 let hf;const solids=[],holes=[];
 if(shape==='collines')hf=x=>600+wob(x)*135+edge(x);
 if(shape==='canyon'){const g=150+R()*50;hf=x=>{const d=abs(x-W/2);return 560+wob(x)*105+edge(x)+(d<g+110?clamp((g+110-d)/110,0,1)**1.5*420:0)-(d>g+110&&d<g+300?40:0)}}
 if(shape==='plateau')hf=x=>{const q=round(wob(x)*2.4)/2.4,u=wob(x);return 570+lerp(q,u,.35)*130+edge(x)};
 if(shape==='pic')hf=x=>{const d=abs(x-W/2)/(W/2);return 330+d**.85*330+wob(x)*70+edge(x)*.8};
 if(shape==='cave')hf=x=>690+wob(x)*85+edge(x)*.3;
 if(shape==='iles')hf=x=>{const c=(x/W*3)%1,k=abs(c-.5)*2;return 700+wob(x)*40+k**3*320+edge(x)*.3};
 const gp=[[-5,H+20]];for(let x=0;x<=W;x+=10)gp.push([x,min(H+20,hf(x))]);gp.push([W+5,H+20]);solids.push(gp);
 const blob=(cx,cy,rx,ry,flat)=>{const p=[],s=R()*9;for(let i=0;i<40;i++){const t=i/40*PI*2,w=1+sin(t*3+s)*.09+sin(t*5+s*2)*.06;let y=sin(t)*ry*w;if(flat&&y<0)y*=.42;p.push([cx+cos(t)*rx*w,cy+y])}return p};
 if(shape==='iles'){const n=6;for(let i=0;i<n;i++)solids.push(blob(170+i*(W-340)/(n-1)+R()*50-25,(i%2?300:480)+R()*70,120+R()*50,62+R()*18,1))}
 if(shape==='collines'||shape==='plateau')for(let i=0;i<2;i++)solids.push(blob(W*(.3+.4*i)+R()*120-60,300+R()*60,95+R()*50,46+R()*14,1));
 if(shape==='pic'||shape==='plateau')for(let i=0;i<3;i++){const x=W*(.28+.22*i)+R()*60;holes.push(blob(x,hf(x)+120+R()*50,70+R()*30,36+R()*12))}
 if(shape==='cave'){const p=[[-5,-60]];for(let x=0;x<=W;x+=10)p.push([x,330+wob(x*1.3+500)*90-(x<120||x>W-120?120:0)]);p.push([W+5,-60]);solids.push(p);for(let i=0;i<3;i++)solids.push(blob(W*(.22+.28*i),505+R()*40,85,26,1))}
 const props=[];for(let i=0;i<4;i++){const x=W*(.14+.24*i)+R()*120-60,y=min(...[-20,0,20].map(d=>hf(x+d))),lo=max(...[-20,0,20].map(d=>hf(x+d)));if(lo<DRY-60&&lo-y<26&&shape!=='iles')props.push([floor(R()*2),x,lo+5,.8+R()*.35,R()<.5?-1:1])}
 const trace=(c,p)=>{c.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length-1;i++){const m=[(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2];c.quadraticCurveTo(p[i][0],p[i][1],m[0],m[1])}c.lineTo(...p[p.length-1]);c.closePath()};
 const doProps=c=>{for(const[k,x,y,s,f]of props){c.save();c.translate(x,y);c.scale(s*f,s);PROPS[sid][k](c);c.restore()}};
 /* masque 1x */
 const m=document.createElement('canvas');m.width=W;m.height=H;const mc=m.getContext('2d',{willReadFrequently:true});
 for(const p of solids){mc.beginPath();trace(mc,p);mc.fill()}mc.globalCompositeOperation='destination-out';for(const p of holes){mc.beginPath();trace(mc,p);mc.fill()}mc.globalCompositeOperation='source-over';
 const gd=mc.getImageData(0,0,W,H).data;const ground=new Uint8Array(W*H);for(let i=0;i<W*H;i++)ground[i]=gd[i*4+3]>127?1:0;
 doProps(mc);const pd=mc.getImageData(0,0,W,H).data;mask=new Uint8Array(W*H);for(let i=0;i<W*H;i++)mask[i]=pd[i*4+3]>127?1:0;
 /* rendu 2x */
 tcv.width=W*TS;tcv.height=H*TS;tc=tcv.getContext('2d');tc.setTransform(TS,0,0,TS,0,0);const c=tc;
 const tex=TEX[sid];let fillS=T.dirt;if(tex){fillS=c.createPattern(tex,'repeat');fillS.setTransform(new DOMMatrix().scale(.52))}
 for(const p of solids){c.beginPath();trace(c,p);c.fillStyle=fillS;c.fill()}
 c.globalCompositeOperation='source-atop';
 c.fillStyle=T.dirt2;for(let i=0;i<9;i++){c.globalAlpha=tex?.2:.32;c.beginPath();const y0=360+i*66;for(let x=0;x<=W;x+=20)c.lineTo(x,y0+wob(x*.8+i*300)*44);for(let x=W;x>=0;x-=20)c.lineTo(x,y0+24+wob(x*.8+i*300+60)*44);c.fill()}c.globalAlpha=1;
 for(let i=0;i<(tex?0:260);i++){c.fillStyle=i%3?T.spot:T.dirt2;c.beginPath();c.ellipse(R()*W,R()*H,3+R()*9,2+R()*5,R()*3,0,7);c.fill()}
 const junk=Object.keys(WD).filter(k=>['baguette','frigo','petitspois','meule','accordeon','cocotte','tirebouchon'].includes(k));
 for(let i=0;i<13;i++){c.save();c.translate(R()*W,560+R()*270);c.rotate(R()*6);c.scale(1.2,1.2);c.globalAlpha=tex?.62:.42;WD[junk[floor(R()*junk.length)]](c);c.restore()}
 for(const p of holes){c.beginPath();trace(c,p);c.lineWidth=16;c.strokeStyle=T.dirt2;c.stroke()}
 c.globalCompositeOperation='destination-out';for(const p of holes){c.beginPath();trace(c,p);c.fill()}
 /* bord sombre + dessus */
 c.globalCompositeOperation='source-atop';
 const tufts=[];for(let x=0;x<W;x++){for(let y=1;y<H;y++){const u=ground[(y-1)*W+x],v=ground[y*W+x];
   if(v&&!u){const h=9+sin(x*.35)*2.2+sin(x*.13+1)*2;c.fillStyle=T.top2;c.fillRect(x-.2,y-2,1.4,h+4);c.fillStyle=T.top1;c.fillRect(x-.2,y-2,1.4,h);if(x%6===0&&R()<.7)tufts.push([x,y])}
   else if(!v&&u){c.fillStyle=INK+'66';c.fillRect(x-.2,y-4,1.4,5)}}}
 c.globalCompositeOperation='source-over';
 for(const[x,y]of tufts){if(sid==='hiver'){c.fillStyle=T.top1;c.beginPath();c.arc(x,y+1,3+R()*2,0,7);c.fill()}else{c.fillStyle=R()<.5?T.top1:T.top2;const s=sid==='ete'?.45:1;c.beginPath();c.moveTo(x-3,y+3);c.quadraticCurveTo(x-2,y-3*s,x-5+R()*6,y-(6+R()*6)*s);c.quadraticCurveTo(x+2,y-2*s,x+3,y+3);c.fill()}}
 doProps(c)}
function dig(x,y,r){if(G&&G.digs)G.digs.push([round(x*10)/10,round(y*10)/10,r]);const c=tc;c.globalCompositeOperation='source-atop';c.fillStyle=INK+'70';c.beginPath();c.arc(x,y,r+5,0,7);c.fill();c.globalCompositeOperation='destination-out';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.globalCompositeOperation='source-over';
 const x0=max(0,floor(x-r)),x1=min(W-1,ceil(x+r)),y0=max(0,floor(y-r)),y1=min(H-1,ceil(y+r)),r2=r*r;for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++)if((i-x)**2+(j-y)**2<=r2)mask[j*W+i]=0}
function plank(x,y,a,test){const L=46,T=7,ca=cos(a),sa=sin(a);if(test){for(let u=-L;u<=L;u+=4)for(const v of[-T,0,T])if(solid(x+u*ca-v*sa,y+u*sa+v*ca))return false;return !G.fighters.some(f=>!f.dead&&abs((f.x-x)*ca+(f.y-y)*sa)<L+f.r&&abs(-(f.x-x)*sa+(f.y-y)*ca)<T+f.r)&&y>20&&y<G.water-10}
 if(G.digs)G.digs.push([x,y,a,1]);tc.save();tc.translate(x,y);tc.rotate(a);sh(tc,'#c98a4b',rr(-L,-T,L*2,T*2,3),2);ln(tc,'#9a6330',1,-L+8,-1.5,L-14,-1.5);ln(tc,'#9a6330',1,-L+20,2.5,L-6,2.5);tc.restore();
 for(let u=-L;u<=L;u+=.5)for(let v=-T;v<=T;v+=.5){const i=round(x+u*ca-v*sa),j=round(y+u*sa+v*ca);if(i>=0&&i<W&&j>=0&&j<H)mask[j*W+i]=1}return true}
/* ----- Corps en mouvement ----- */
function stepBody(b){
 b.vy+=G.grav*(b.gk??1);if(b.wind)b.vx+=G.wind*.055;b.touch=false;b.imp=0;
 const n=max(1,ceil(hypot(b.vx,b.vy)/4));
 for(let i=0;i<n;i++){const nx=b.x+b.vx/n,ny=b.y+b.vy/n;
  if(norm(nx,ny,b.r)){b.touch=true;b.nx=N.x;b.ny=N.y;if(b.bounce===undefined){b.x=nx;b.y=ny;return true}
   const d=b.vx*N.x+b.vy*N.y;
   if(d<0){const tx=b.vx-d*N.x,ty=b.vy-d*N.y,k=b.fr??.86;b.vx=tx*k-d*b.bounce*N.x;b.vy=ty*k-d*b.bounce*N.y;b.imp=-d}else{b.x+=N.x*.8;b.y+=N.y*.8}
   return true}
  b.x=nx;b.y=ny}
 return false}
function airStep(e){
 e.bounce=e.wob??.22;e.fr=G.ice?.97:.78;const t=stepBody(e);
 if(t){e.tt=(e.tt||0)+1;if(e.imp>2.5&&e.sq!==undefined)e.sq=min(1,e.imp*.09);
  if((e.ny<-.45&&hypot(e.vx,e.vy)<1.5)||e.tt>40){let k=0;while(!hit(e.x,e.y+1,e.r)&&k++<3)e.y++;if(hit(e.x,e.y+1,e.r)||e.tt>60){e.ground=true;e.vx=G.ice&&e.fam?e.vx*.6:0;e.vy=0;e.tt=0}}
 }else if(e.tt)e.tt-=.25;
 return e.imp}
function walkStep(e,dir,sp){
 for(let k=0;k<2;k++){const nx=e.x+dir*sp/2;let up=0;while(up<4&&hit(nx,e.y-up,e.r))up++;if(up>=4)return false;e.x=nx;e.y-=up;let dn=0;while(dn<4&&!hit(e.x,e.y+1,e.r)){e.y++;dn++}if(dn>=4){e.ground=false;e.vx=dir*sp*.9;e.vy=.5;return true}}
 return true}
const jump=(f,back)=>{if(!f.ground)return false;f.ground=false;f.y-=1;f.vx=f.face*(back?-1.3:2.1);f.vy=back?-5.1:-4;f.flip=back?1:0;f.jumpT=0;sfx.hop();return true};
/* ----- Projectiles ----- */
const PD={
 moutarde:{r:4,wind:1,contact:1,boom:[40,50,8],d:'obus',rot:1,trail:'#f5b81c'},
 grenade:{r:5,bounce:.45,fuse:3,boom:[42,52,8]},
 petitspois:{r:6,bounce:.4,fuse:3,boom:[26,25,5],split:['petitpois',5]},petitpois:{r:4,contact:1,boom:[25,24,6]},
 pasteque:{r:8,bounce:.45,fuse:3,boom:[52,60,9],split:['quartier',5]},quartier:{r:6,bounce:.5,fuse:1.7,boom:[42,45,8]},
 cocotte:{r:9,bounce:.28,fuse:4,boom:[98,100,12]},
 fondue:{r:6,wind:1,contact:1,boom:[20,14,4],fire:24,trail:'#ffd34a'},
 frelon:{r:5,contact:1,home:1,boom:[40,50,8],gk:.9},
 meule:{r:9,bounce:.12,fr:1,roll:1,life:330,boom:[44,52,9]},
 tirebouchon:{r:5,contact:1,drill:115,boom:[30,36,7],rot:1},
 boule:{r:6,contact:1,boom:[32,34,7]},
 frigo:{r:14,contact:1,pound:6,boom:[54,48,8]},
 camembert:{r:6,bounce:.05,fr:.6,fuse:5,boom:[70,74,11],stink:1},
 oie:{r:8,walker:1,life:620,boom:[62,66,11]}
};
const spd=p=>2+13*p;
function mk(type,x,y,vx,vy,o={}){return{type,...PD[type],x,y,vx,vy,t:0,a:0,ground:false,...o}}
function launch(type,f,p,sim){const vx=f.face*cos(f.aim),vy=-sin(f.aim),v=spd(p),d=f.r+4;const o={own:f};if(PD[type].fuse)o.fuse=(ARM[type]?.fuse?(sim?3:G.fuse):PD[type].fuse);const q=mk(type,f.x+vx*d,f.y-5+vy*d,vx*v,vy*v,o);if(hit(q.x,q.y,q.r)){q.x=f.x;q.y=f.y-6}return q}
function explode(x,y,[R,dmg,push],own){
 dig(x,y,R);const big=R/50;sfx[R>30?'boom':'small'](min(1.4,big));cam.shake=max(cam.shake,R*.16);
 for(let i=0;i<8+R*.35;i++){const a=rnd(PI*2),s=rnd(1,R*.09);part(x+cos(a)*R*.4,y+sin(a)*R*.4,cos(a)*s,sin(a)*s-1,rnd(20,46),pick(['#fff3c4','#f5b81c','#ee7a2a','#e8402c']),rnd(3,R*.19),-.12,0)}
 for(let i=0;i<R*.3;i++)part(x+rnd(-R,R)*.6,y+rnd(-R,R)*.6,rnd(-4,4),rnd(-7,-1),rnd(40,80),THEME[G.sid].dirt,rnd(2,4.5),0,.22);
 G.rings.push({x,y,R,t:0});if(R>38)G.words.push({x,y:y-R*.5,t:0,s:pick(['SPLOTCH !','PAF !','SCROUTCH !','BAOUM !','PLOC !','KROK !']),k:R/46});
 for(const f of G.fighters){if(f.dead)continue;const dx=f.x-x,dy=f.y-4-y,d=hypot(dx,dy),k=1-d/(R*1.45+f.r);if(k<=0)continue;
  hurt(f,ceil(dmg*min(1,k*1.18)),own);const l=d||1,P=push*(.4+.6*k)*(f.boss?.5:1);f.vx+=dx/l*P;f.vy+=dy/l*P-2.2*(.4+k);f.ground=false;f.tt=0;f.y-=1;f.flip=0}
 for(const m of G.objs){const d=hypot(m.x-x,m.y-y);if(d<R*1.5+8&&!m.gone){if(m.k==='fut')m.trig=min(m.trig||99,12);else{m.trig=min(m.trig||99,40);m.vx+=(m.x-x)/(d||1)*5;m.vy+=(m.y-y)/(d||1)*5-2;m.ground=false}}}
 for(const c of G.crates)if(hypot(c.x-x,c.y-y)<R+8&&!c.gone){c.gone=1;G.queue.push({t:10,f:()=>explode(c.x,c.y,[34,30,7],own)})}
}
function hurt(f,n,own){if(f.dead||n<=0)return;f.pend+=n;f.mood='peur';f.moodT=90;f.hitBy=own;G.log.push([f,n]);if(f===G.cur&&G.state==='play')G.selfHit=true}
function part(x,y,vx,vy,l,c,r,gr=0,g=0){if(G.parts.length<380)G.parts.push({x,y,vx,vy,l,m:l,c,r,gr,g})}
function detonate(p){p.gone=1;
 if(p.fire)for(let i=0;i<p.fire;i++)G.fire.push({x:p.x-p.vx*.6,y:p.y-p.vy*.6-3,vx:rnd(-3,3)+p.vx*.12,vy:rnd(-5.5,-1),r:2,l:rnd(150,330),wind:1,own:p.own});
 if(p.stink){sfx.prout();G.clouds.push({x:p.x,y:p.y,r:95,l:200})}
 explode(p.x,p.y,p.boom,p.own);
 if(p.split)for(let i=0;i<p.split[1];i++)G.projs.push(mk(p.split[0],p.x,p.y-6,(i-(p.split[1]-1)/2)*1.35+rnd(-.4,.4),rnd(-7.5,-5),{own:p.own}));
 if(p.type==='oie'){G.goose=null;for(let i=0;i<14;i++)part(p.x,p.y,rnd(-3,3),rnd(-5,0),rnd(60,130),'#fff',rnd(2,4),0,.04)}}
const touching=(p,ign)=>{for(const f of G.fighters)if(!f.dead&&f!==ign&&hypot(f.x-p.x,f.y-5-p.y)<f.r+p.r+3)return f;return null};
function stepProj(p){p.t++;
 if(p.type==='oie'){const g=p;if(g.ground){g.wk=1;if(!hit(g.x,g.y+1,g.r))g.ground=false;else if(!walkStep(g,g.face,1.7)){g.blk=(g.blk||0)+1;if(g.blk>2){g.face*=-1;g.blk=0}else{g.ground=false;g.vy=-4.6;g.vx=g.face*2;g.y-=1}}else if(g.t%90===0)g.blk=0}else airStep(g);
  if(p.t%46===0)sfx.honk();if(--p.life<0)detonate(p);return}
 if(p.drilling){p.drill--;p.x+=p.vx;p.y+=p.vy;dig(p.x,p.y,10);p.a=atan2(p.vy,p.vx);if(p.t%6===0)sfx.drill();part(p.x,p.y,rnd(-2,2),rnd(-3,0),24,THEME[G.sid].dirt,3,0,.2);const f=touching(p,null);if(f&&!(p.did||(p.did=new Set)).has(f)){p.did.add(f);hurt(f,18,p.own);f.vy-=3;f.ground=false}if(p.drill<=0||(!hit(p.x+p.vx*4,p.y+p.vy*4,14)&&p.drill<100))detonate(p);return}
 if(p.home&&p.t>24&&p.tg){const dx=p.tg.x-p.x,dy=p.tg.y-p.y,l=hypot(dx,dy)||1;p.gk=0;p.vx=lerp(p.vx,dx/l*8.2,.075);p.vy=lerp(p.vy,dy/l*8.2,.075);if(p.t%7===0)sfx.buzz();if(p.t>420)return detonate(p)}
 const t=stepBody(p);p.a=p.rot?atan2(p.vy,p.vx):p.home?0:p.a+p.vx*(p.roll?.11:.05);
 if(p.trail&&p.t%2===0)part(p.x,p.y,rnd(-.4,.4),rnd(-.4,.4),22,p.trail,rnd(2,4),-.1);
 if(t&&p.bounce!==undefined&&p.imp>1.6)p.type==='cocotte'?sfx.clang():sfx.boing(.1);
 if(p.contact){const f=touching(p,p.t<14?p.own:null);
  if(t||f){if(p.drill){p.drilling=true;const v=hypot(p.vx,p.vy)||1;p.vx=p.vx/v*2.5;p.vy=p.vy/v*2.5;return}
   if(p.pound){explode(p.x,p.y+6,p.boom,p.own);sfx.clang();p.pound--;p.vy=-6;p.vx=rnd(-.5,.5);if(!p.pound)p.gone=1;return}
   return detonate(p)}}
 if(p.roll){if(t&&p.t>8)p.vx+=p.dir*.05;if(abs(p.vx)<.5&&hypot(p.vx,p.vy)<.9)p.stuck=(p.stuck||0)+1;if(--p.life<0||p.stuck>45||touching(p,p.t<20?p.own:null))return detonate(p)}
 if(p.fuse!==undefined){p.fuse-=1/60;if(p.type==='cocotte'&&p.fuse<1.2&&!p.wh){p.wh=1;sfx.kettle()}if(p.fuse<=0)return detonate(p);if(floor(p.fuse+1/60)!==floor(p.fuse))sfx.tick()}
 if(p.y>G.water){p.gone=1;splash(p.x)}if(p.x<-500||p.x>W+500||p.y>H+80)p.gone=1;
 if(p.gone&&p===G.goose)G.goose=null}
function splash(x){sfx.plouf();for(let i=0;i<16;i++)part(x+rnd(-8,8),G.water,rnd(-2.4,2.4),rnd(-7,-2),rnd(30,60),'#c7d64a',rnd(2,5),0,.25)}
/* ----- Partie ----- */
function newGame(cfg){ /* cfg:{sid,lvl,teams:[{n,fam,cpu,list:[{n,hp,hat,boss}],ammo}],mode,time} */
 const L=cfg.lvl;G={...cfg,ice:L.mod==='glace',grav:L.mod==='lune'?.1:.2,water:DRY,wind:0,fighters:[],projs:[],objs:[],crates:[],fire:[],clouds:[],parts:[],rings:[],tracers:[],words:[],floats:[],bub:[],queue:[],log:[],state:'intro',t:0,st:0,turn:0,ti:-1,fuse:3,cur:null,target:null,rot:0,tick:0,over:false,time:cfg.time||45};
 G.seed=cfg.seed||floor(rnd(1,1e9));buildTerrain(cfg.sid,L.shape,G.seed);G.digs=[];
 const spots=[];const free=(x,y,d)=>spots.every(s=>hypot(s[0]-x,s[1]-y)>d);
 const place=(r,d,lo=70,hi=W-70)=>{for(let k=0;k<900;k++){const x=rnd(lo,hi),ys=[];for(let y=70;y<G.water-34;y+=3)if(!solid(x,y)&&solid(x,y+3)&&!hit(x,y-r,r)&&!hit(x,y-r-26,r))ys.push(y);if(!ys.length)continue;let y=pick(ys)-r;const dd=k>500?d*.4:d;if(L.shape==='cave'&&y<250)continue;if(free(x,y,dd)&&abs(topAt(x-14,y)-topAt(x+14,y))<26){spots.push([x,y]);return[x,y]}}return[W/2,60]};
 const topAt=(x,y)=>{let k=0;while(k<60&&!solid(x,y+k))k++;return k};
 G.teams=cfg.teams.map((t,i)=>({...t,i,next:0}));
 G.teams.forEach((t,ti)=>t.list.forEach((m,mi)=>{const r=m.boss?14:9;const half=L.shape==='canyon'?(ti===0?[80,W/2-220]:[W/2+220,W-80]):[70,W-70];const[x,y]=place(r,95,...half);
  G.fighters.push({n:m.n,fam:t.fam,team:t,hp:m.hp,mhp:m.hp,shp:m.hp,hat:m.hat||'',boss:!!m.boss,x,y,r,vx:0,vy:0,ground:false,face:x<W/2?1:-1,aim:.5,pend:0,sq:0,t:floor(rnd(999)),mood:'',moodT:0,gk:1,dead:false})}));
 for(let i=0;i<L.mines;i++){const[x,y]=place(6,62);G.objs.push({k:'oursin',x,y,r:6,vx:0,vy:0,ground:false,seed:rnd(9)})}
 for(let i=0;i<3;i++){const[x,y]=place(11,70);G.objs.push({k:'fut',x,y:y,r:11,vx:0,vy:0,ground:false})}
 for(const f of G.fighters)for(let k=0;k<40&&!f.ground;k++)airStep(f);
 cam.x=W/2;cam.y=H*.55;cam.z=fitZ();cam.held=0;hudInit();volumes()}
const alive=t=>G.fighters.filter(f=>f.team===t&&!f.dead);
const teamHp=t=>alive(t).reduce((a,f)=>a+max(0,f.shp),0);
function nextTurn(){
 const left=G.teams.filter(t=>alive(t).length);
 if(left.length<2){matchDel();G.over=true;G.state='over';G.st=0;G.winner=left[0]||null;const f=G.winner&&pick(alive(G.winner));for(const g of G.fighters)if(!g.dead){g.mood='joie';g.moodT=9999}if(f)say(f,'win',1);S.opt.sfx&&(G.winner&&!G.winner.cpu?sfx.win():sfx.lose());return}
 G.turn++;do{G.ti=(G.ti+1)%G.teams.length}while(!alive(G.teams[G.ti]).length);
 const t=G.teams[G.ti],m=G.fighters.filter(f=>f.team===t);do{G.cur=m[t.next++%m.length]}while(G.cur.dead);
 const wm=G.lvl.wind??1;G.wind=clamp(rnd(-1,1)+rnd(-.35,.35),-1,1)*wm;if(abs(G.wind)<.05)G.wind=0;
 if(G.lvl.mod==='maree'&&G.turn>2)G.water-=11;if(G.turn>30)G.water-=18;
 startTurn();matchSave()}
function startTurn(){const t=G.teams[G.ti];
 Object.assign(G,{state:'ready',st:0,left:G.time*60,fired:false,shots:0,retreat:0,charge:0,charging:false,target:null,rot:0,selfHit:false,log:[],goose:null,jet:0,poisoned:false,ai:null});
 cam.held=0;cam.bz=homeZ();if(!t.arm||!t.ammo[t.arm])t.arm='moutarde';banner(G.cur);hud()}
const FK=['x','y','hp','mhp','face','aim','poison','dead','jar','jy','drown'];
function matchSave(){if(G.demo)return;const g=G,o={v:1,title:g.title,cfg:{sid:g.sid,lvl:g.lvl,mode:g.mode,seed:g.seed,teams:g.teams.map(({n,fam,col,cpu,list,ammo,ammo0,arm})=>({n,fam,col,cpu,list,ammo,ammo0,arm}))},
 next:g.teams.map(t=>t.next),water:g.water,turn:g.turn,ti:g.ti,cur:g.fighters.indexOf(g.cur),wind:g.wind,digs:g.digs,f:g.fighters.map(f=>FK.map(k=>f[k]??null)),objs:g.objs.map(({k,x,y,r,seed})=>({k,x,y,r,seed})),crates:g.crates.map(({x,y})=>({x,y}))};
 try{localStorage.setItem(MK,JSON.stringify(o))}catch(e){}}
function matchLoad(m){const g=G,D=m.digs;for(const d of D)d[3]?plank(d[0],d[1],d[2]):dig(d[0],d[1],d[2]);g.digs=D;
 m.f.forEach((v,i)=>{const f=g.fighters[i];FK.forEach((k,j)=>f[k]=v[j]??undefined);f.dead=!!f.dead;f.shp=f.hp;f.vx=f.vy=0;f.ground=false});
 g.objs=m.objs.map(o=>({...o,vx:0,vy:0,ground:false}));g.crates=m.crates.map(c=>({...c,land:1}));g.teams.forEach((t,i)=>t.next=m.next[i]);
 Object.assign(g,{water:m.water,turn:m.turn,ti:m.ti,wind:m.wind,cur:g.fighters[m.cur]});for(const f of g.fighters)if(!f.dead)for(let k=0;k<40&&!f.ground;k++)airStep(f);startTurn()}
function say(f,cat,force){if(!f||(f.dead&&cat!=='die'&&cat!=='drown'))return;if(!force&&(G.tick-(G.lastSay||-999)<100))return;const l=cat==='start'&&rnd()<.55?FAM[f.fam].start:SAY[cat];let s=pick(l);if(s===G.lastTxt)s=pick(l);G.lastTxt=s;G.lastSay=G.tick;G.bub=G.bub.filter(b=>b.f!==f);G.bub.push({f,s,t:0,d:70+s.length*2.6});f.talk=40+s.length*2;speak(s,f.fam,f.boss)}
const isHuman=()=>G&&G.state==='play'&&!G.cur.team.cpu&&!G.paused;
const canAct=()=>G&&G.state==='play'&&!G.paused&&!G.fired;
function spend(id){const t=G.cur.team;t.lastArm=id;t.ammo[id]--;if(!t.ammo[id])t.arm='moutarde'}
function endShot(){G.fired=true;G.retreat=G.cur.team.cpu?110:200;G.charging=false;G.charge=0;hud()}
function release(p){ /* tir chargé */
 const f=G.cur,id=f.team.arm,q=launch(id,f,p);if(id==='meule')q.dir=f.face;if(id==='frelon')q.tg=G.target;
 G.projs.push(q);(['moutarde','fondue','tirebouchon'].includes(id)?sfx.fire:sfx.throw)();f.sq=.5;spend(id);if(rnd()<.6)say(f,'fire');endShot();cam.held=0}
function trigger(){ /* armes sans charge */
 const f=G.cur,id=f.team.arm,dx=f.face*cos(f.aim),dy=-sin(f.aim);
 if(id==='pois'){sfx.pois();let x=f.x,y=f.y-5;const a=atan2(dy,dx)+rnd(-.015,.015),cx=cos(a),cy=sin(a);let i=0;for(;i<260;i++){x+=cx*3;y+=cy*3;if(i>4){if(solid(x,y))break;if(G.fighters.some(g=>!g.dead&&g!==f&&hypot(g.x-x,g.y-5-y)<g.r+3))break;const o=G.objs.find(o=>!o.gone&&hypot(o.x-x,o.y-y)<o.r+2);if(o){o.trig=min(o.trig||99,8);break}}}
  G.tracers.push({x0:f.x+dx*14,y0:f.y-5+dy*14,x1:x,y1:y,t:0});if(i<260)explode(x,y,[14,27,5],f);f.sq=.4;G.shots++;if(G.shots===1){say(f,'fire');hud()}if(G.shots>=2){spend(id);endShot()}return}
 if(id==='baguette'){f.swing=16;let n=0;for(const g of G.fighters)if(g!==f&&!g.dead&&hypot(g.x-(f.x+f.face*16),g.y-f.y)<25+g.r){n++;hurt(g,30,f);const e=clamp(f.aim,.25,1.4);g.vx=f.face*cos(e)*9.4*(g.boss?.55:1);g.vy=-sin(e)*9-1;g.ground=false;g.y-=2}for(const o of G.objs)if(!o.gone&&hypot(o.x-(f.x+f.face*16),o.y-f.y)<26){o.trig=min(o.trig||99,60);o.vx=f.face*7;o.vy=-5;o.ground=false}n?sfx.bonk():sfx.throw();if(n){cam.shake=6;G.words.push({x:f.x+f.face*20,y:f.y-20,t:0,s:'BONK !',k:1})}say(f,'fire');spend(id);return endShot()}
 if(id==='camembert'){G.projs.push(mk(id,f.x+f.face*10,f.y-2,f.face*.6,-1,{own:f}));sfx.boing();spend(id);endShot();G.retreat=300;say(f,'stink',1);return}
 if(id==='oie'){const g=mk(id,f.x+f.face*6,f.y-6,f.face*2,-2.5,{own:f,face:f.face});G.projs.push(g);G.goose=g;sfx.honk();spend(id);endShot();return}
 if(id==='accordeon'){sfx.accordeon();G.rings.push({x:f.x,y:f.y,R:150,t:0,c:'#fff'});for(const g of G.fighters)if(g!==f&&!g.dead){const x=g.x-f.x,y=g.y-f.y,d=hypot(x,y);if(d<165){const k=1-d/210,l=d||1;hurt(g,8,f);g.vx+=x/l*12*k*(g.boss?.5:1);g.vy+=y/l*6*k-6*k-1;g.ground=false;g.y-=2}}for(const o of G.objs)if(hypot(o.x-f.x,o.y-f.y)<150){o.vx+=sign(o.x-f.x)*6;o.vy-=4;o.ground=false}for(let i=0;i<14;i++)part(f.x,f.y-10,rnd(-5,5),rnd(-5,1),60,pick(['#c43a4e','#fff3dc','#f5b81c']),4,0,0);spend(id);return endShot()}
 if(id==='goutte'){f.hp=min(f.mhp+40,f.hp+40);f.shp=f.hp;f.poison=0;sfx.heal();float(f,'+40','#4f9a34');spend(id);return endShot()}
}
function aimAt(){ /* armes à cible */
 const f=G.cur,id=f.team.arm,T=G.target;if(!T){sfx.no();toast('Touche la carte pour choisir la cible');return}
 if(id==='bocal'){if(hit(T.x,T.y,f.r)||T.y>G.water-10){sfx.no();return toast('Pas la place d’apparaître ici')}sfx.tele();for(let i=0;i<20;i++)part(f.x,f.y-6,rnd(-2,2),rnd(-3,1),40,'#a6d868',4);f.x=T.x;f.y=T.y;f.vx=f.vy=0;f.ground=false;f.tt=0;f.pvy=0;spend(id);cam.held=0;return endShot()}
 if(id==='planche'){if(hypot(T.x-f.x,T.y-f.y)>330){sfx.no();return toast('Trop loin, pose-la plus près')}if(!plank(T.x,T.y,G.rot,1)){sfx.no();return toast('Il y a déjà quelque chose ici')}plank(T.x,T.y,G.rot);sfx.bonk();G.target=null;spend(id);hud();return}
 if(id==='petanque'){sfx.coo();G.pigeon={x:T.x-900,y:max(-40,T.y-560),tx:T.x,n:0,own:f};spend(id);say(f,'fire');return endShot()}
 if(id==='frigo'){sfx.whistle();G.projs.push(mk('frigo',T.x,-160,0,3,{own:f}));spend(id);say(f,'fire',1);return endShot()}
}
function fireDown(){if(!isHuman())return;audioOn();if(G.goose){detonate(G.goose);return}if(!canAct())return;const a=ARM[G.cur.team.arm];if(a.mode==='tap')trigger();else if(a.mode==='target')aimAt();else if(a.mode==='jet'){if(!G.jet){G.jet=420;spend('chantilly');say(G.cur,'fire');toast('Maintiens Saut pour monter, les flèches pour diriger')}else G.jet=0;hud()}else{if(a.mode==='targetcharge'&&!G.target){sfx.no();return toast('Touche d’abord une cible sur la carte')}if(!G.cur.ground&&!G.jet)return;G.charging=true;G.charge=0}}
function fireUp(){if(G&&G.charging&&!G.paused){const p=G.charge;G.charging=false;G.charge=0;if(canAct())release(max(.06,p))}}
const float=(f,s,c)=>G.floats.push({x:f.x,y:f.y-38*f.r/9,s,c,t:0});
const inp={l:0,r:0,u:0,d:0,j:0};
/* un pas de simulation (60 Hz) */
function step(){
 const g=G;g.tick++;g.st++;g.t++;g.tracers=g.tracers||[];
 ambience(g.sid,g.wind);
 for(const q of[...g.queue])if(--q.t<=0){g.queue.splice(g.queue.indexOf(q),1);q.f()}
 const human=isHuman();
 if(g.state==='intro'&&g.st>110)nextTurn();
 else if(g.state==='ready'&&g.st>(g.cur.team.cpu?45:55)){g.state='play';g.st=0;say(g.cur,'start',1);hud()}
 else if(g.state==='play')play(human);
 else if(g.state==='settle')settle();
 else if(g.state==='dmg'&&g.st>58)deaths();
 else if(g.state==='over'&&g.st===170&&!g.demo)endMatch();
 for(const f of g.fighters)stepFighter(f);
 for(const p of[...g.projs])stepProj(p);g.projs=g.projs.filter(p=>!p.gone);
 const P=g.pigeon;if(P){P.x+=9;if(P.n<5&&P.x>P.tx-60+P.n*26-140){g.projs.push(mk('boule',P.x,P.y+10,4.2,1,{own:P.own}));P.n++;sfx.whistle()}if(P.x>P.tx+900)g.pigeon=null}
 for(const o of g.objs)stepObj(o);g.objs=g.objs.filter(o=>!o.gone);
 for(const c of g.crates)stepCrate(c);g.crates=g.crates.filter(c=>!c.gone);
 for(const q of g.fire){q.l--;if(!q.st){if(stepBody(q))q.st=1;q.vx*=.99}else{if(g.tick%10===floor(q.l)%10){dig(q.x,q.y,4.5);if(!hit(q.x,q.y+2,2))q.st=0,q.vx=0,q.vy=0;for(const f of g.fighters)if(!f.dead&&hypot(f.x-q.x,f.y-q.y)<f.r+7&&(f.burn||0)<34){hurt(f,2,q.own);f.burn=(f.burn||0)+2;if(f.ground&&rnd()<.25){f.vy=-2;f.vx=rnd(-1,1);f.ground=false}}}}if(q.y>g.water)q.l=0}
 g.fire=g.fire.filter(q=>q.l>0);
 for(const c of g.clouds){c.l--;c.x+=g.wind*.35;if(g.tick%4===0)part(c.x+rnd(-c.r,c.r)*.8,c.y+rnd(-c.r,c.r)*.5,rnd(-.3,.3),-.4,60,'#9fbf3aaa',rnd(6,13),.05);for(const f of g.fighters)if(!f.dead&&!f.poison&&hypot(f.x-c.x,f.y-c.y)<c.r){f.poison=1;say(f,'stink')}}g.clouds=g.clouds.filter(c=>c.l>0);
 for(const p of g.parts){p.l--;p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.vx*=.985;p.r=max(.1,p.r+p.gr)}g.parts=g.parts.filter(p=>p.l>0);
 for(const a of['rings','words','floats','bub','tracers'])for(const o of g[a])o.t++;
 g.rings=g.rings.filter(o=>o.t<18);g.words=g.words.filter(o=>o.t<50);g.floats=g.floats.filter(o=>o.t<75);g.bub=g.bub.filter(o=>o.t<o.d);g.tracers=g.tracers.filter(o=>o.t<7);
 if(g.tick%6===0)hudTick()}
function stepFighter(f){f.t++;const v=hypot(f.vx,f.vy);if(v>9.5){f.vx*=9.5/v;f.vy*=9.5/v}f.sq*=.86;if(f.talk>0)f.talk--;if(f.moodT>0&&--f.moodT===0)f.mood='';if(f.swing>0)f.swing--;if(f.dead)return;
 if(f.shp>f.hp)f.shp=max(f.hp,f.shp-1.2);
 const jet=G.jet>0&&f===G.cur&&G.state==='play';
 if(f.ground){if(!hit(f.x,f.y+1,f.r)){f.ground=false;f.vx=f.vx||0;f.vy=0}else if(G.ice&&abs(f.vx)>.1){walkStep(f,sign(f.vx),abs(f.vx));f.vx*=.95}else f.vx=0}
 else{f.jumpT=(f.jumpT||0)+1;airStep(f);if(jet){f.vx*=.97;f.vy=clamp(f.vy,-4,5)}
  if(f.imp>1&&!jet){f.flip=0;if(f.imp>7.4){const d=min(45,ceil((f.imp-7.4)*7+3));hurt(f,d,f.hitBy);sfx.squeak(FAM[f.fam].pitch*.7)}else if(f.imp>2.4)sfx.boing(.08)}}
 if(f.y>G.water+4){f.dead=true;f.hp=f.shp=0;f.drown=1;G.log.push([f,60,'k']);splash(f.x);say(f,'drown',1);if(f===G.cur)G.selfHit=true}}
function stepObj(o){if(!o.ground)airStep(o);else if(!hit(o.x,o.y+1,o.r))o.ground=false;if(o.y>G.water){o.gone=1;splash(o.x);return}
 if(o.k==='oursin'&&!o.trig&&G.turn>0&&G.fighters.some(f=>!f.dead&&hypot(f.x-o.x,f.y-o.y)<34)){o.trig=110;const f=G.fighters.find(f=>!f.dead&&hypot(f.x-o.x,f.y-o.y)<34);say(f,'mine')}
 if(o.trig){o.trig--;if(o.k==='oursin'&&o.trig%(o.trig>50?18:8)===0)sfx.bip();if(o.trig<=0){o.gone=1;explode(o.x,o.y,o.k==='fut'?[54,50,9]:[38,40,8],null);if(o.k==='fut')for(let i=0;i<8;i++)G.fire.push({x:o.x,y:o.y-4,vx:rnd(-3,3),vy:rnd(-5,-1),r:2,l:rnd(90,200),wind:1})}}}
function stepCrate(c){if(!c.land){c.vy=1.7;c.x+=G.wind*.3;c.y+=c.vy;if(hit(c.x,c.y+1,9)){c.land=1;sfx.boing()}}else if(!hit(c.x,c.y+1,9))c.land=0;if(c.y>G.water){c.gone=1;splash(c.x)}
 const f=G.fighters.find(f=>!f.dead&&hypot(f.x-c.x,f.y-c.y)<f.r+13);if(f&&!c.gone){c.gone=1;const r=rnd();
  if(r<.12){sfx.no();float(f,'Piégé !','#e8402c');G.queue.push({t:25,f:()=>explode(c.x,c.y,[34,28,7],null)})}
  else if(r<.5){f.hp+=25;f.shp=f.hp;f.poison=0;sfx.heal();float(f,'+25','#4f9a34')}
  else{const a=pick(ARMS.filter(a=>isFinite(a.am)&&(a.pr<150||rnd()<.35)));f.team.ammo[a.id]=(f.team.ammo[a.id]||0)+1;sfx.crate();float(f,'+1 '+a.n,INK)}
  say(f,'crate');hud()}}
function dropCrate(){for(let k=0;k<60;k++){const x=rnd(90,W-90);let y=0;while(y<G.water&&!solid(x,y))y+=6;if(y<G.water-20&&(y>60||G.lvl.shape==='cave')){let sy=-30;if(G.lvl.shape==='cave'){sy=0;while(sy<H&&solid(x,sy))sy+=4;sy+=14;if(sy>G.water-80)continue}const c={x,y:sy,land:0};G.crates.push(c);G.look=c;return}}}
function play(human){const g=G,f=g.cur;
 if(f.dead||g.selfHit)return toSettle();
 if(g.fired){if(!g.goose&&--g.retreat<=0)return toSettle()}else{g.left--;if(g.left<=0)return toSettle();if(g.left<=300&&g.left%60===0)sfx.tick()}
 if(human&&!g.fired&&g.left%60===0&&g.t-(g.act||0)>900){g.act=g.t;say(f,'idle')}
 if(f.team.cpu)return aiStep(f);
 const a=ARM[f.team.arm],mv=(inp.r?1:0)-(inp.l?1:0);if(mv||inp.u||inp.d||inp.j||g.charging)g.act=g.t;
 if(g.jet>0){g.jet--;const th=inp.j||inp.u;if(th)f.vy-=.42;if(mv){f.vx+=mv*.16;f.face=mv}if((th||mv)&&g.t%4===0){sfx.jet();part(f.x-f.face*6,f.y+4,-mv*1.5+rnd(-.6,.6),2+rnd(1),36,'#fff',rnd(3,6),.03)}f.vx=clamp(f.vx,-4.2,4.2);if(th&&f.ground){f.ground=false;f.y-=2}if(!g.jet)hud()}
 else{if(!g.charging)moveF(f,mv);if(inp.j&&!g.jl){jump(f);cam.held=0}g.jl=inp.j}
 const ud=(inp.u?1:0)-(inp.d?1:0);if(ud&&!g.jet){if(a.id==='planche'){g.rot-=ud*.03}else{g.aimT=(g.aimT||0)+1;f.aim=clamp(f.aim+ud*(g.aimT<14?.008:.026),-1.35,1.5)}}else g.aimT=0;
 if(g.charging){g.charge+=1/72;if(g.t%5===0)tone(200+g.charge*500,.06,{t:'triangle',v:.08});if(g.charge>=1)fireUp()}}
function moveF(f,mv){f.wk=0;if(mv&&f.ground){cam.held=0;f.face=mv;if(walkStep(f,mv,f.boss?.95:1.25)){f.wk=1;if(G.t%14===0)sfx.step()}else f.wk=.4;if(G.ice)f.vx=mv*1.25}}
function toSettle(){const g=G;g.state='settle';g.st=0;g.calm=0;g.charging=false;g.jet=0;g.cur.wk=0;if(g.goose)detonate(g.goose);hud()}
function settle(){const g=G,busy=g.projs.length||g.fire.length||g.clouds.length||g.queue.length||g.pigeon||g.crates.some(c=>!c.land)||g.objs.some(o=>!o.ground||o.trig)||g.fighters.some(f=>!f.dead&&!f.ground);
 g.calm=busy?0:g.calm+1;if(g.calm<16&&g.st<1500)return;
 if(!g.poisoned){g.poisoned=true;for(const f of g.fighters)if(!f.dead&&f.poison&&f.hp-f.pend>1)f.pend+=min(6,f.hp-f.pend-1)}
 let any=0;for(const f of g.fighters){f.burn=0;if(f.pend&&!f.dead){any=1;f.hp=max(0,round(f.hp-f.pend));float(f,'-'+round(f.pend),'#e8402c');f.pend=0}else f.pend=0}
 g.state='dmg';g.st=any?0:45;if(any)comment()}
function comment(){const s=G.cur;if(!s||G.said===G.turn)return;G.said=G.turn;const L=G.log,en=L.filter(l=>l[0].team!==s.team),me=L.find(l=>l[0]===s),al=L.find(l=>l[0].team===s.team&&l[0]!==s);
 if(me)say(s,'self',1);else if(en.some(l=>l[2]||l[0].hp<=0))say(s,'kill',1);else if(al)say(al[0],'friend',1);else if(en.length)rnd()<.5?say(s,'good',1):say(pick(en)[0],'hurt',1)}
function deaths(){const g=G,f=g.fighters.find(f=>!f.dead&&f.hp<=0);g.st=0;
 if(f){g.look=f;f.mood='ko';f.moodT=999;say(f,'die',1);g.state='dying';const d=f.boss?110:80;
  g.queue.push({t:d,f:()=>{f.dead=true;f.shp=0;f.jar=1;sfx.jar();explode(f.x,f.y+4,[24,14,4],null);f.jy=f.y;g.queue.push({t:30,f:()=>{g.state='settle';g.st=0;g.calm=0}})}});return}
 if(g.log.length===0&&g.fired&&g.said!==g.turn&&!g.cur.dead){g.said=g.turn;const a=g.cur.team.lastArm;if(!['planche','bocal','goutte'].includes(a))say(g.cur,'miss',1);g.state='dmg';g.log=[0];g.st=-20;return}
 g.look=null;
 if(!g.crated&&g.turn>0&&g.teams.filter(t=>alive(t).length).length>1&&(g.lvl.mod==='colis'||rnd()<.26)&&g.crates.length<5){g.crated=1;dropCrate();g.state='settle';g.st=0;g.calm=0;return}
 g.crated=0;nextTurn()}
/* ----- Intelligence des condiments ----- */
function score(f,x,y,[R,dmg]){let s=0,near=1e9;for(const g of G.fighters){if(g.dead)continue;const d=hypot(g.x-x,g.y-4-y);if(g.team!==f.team)near=min(near,d);const k=1-d/(R*1.45+g.r);if(k<=0)continue;const dm=dmg*min(1,k*1.18);if(g.team===f.team)s-=dm*(g===f?1.8:1.3);else s+=min(dm,g.hp)+(dm>=g.hp?35:0)}return s||-near/60}
function sim(p){for(let i=0;i<360;i++){p.t++;const t=stepBody(p);if(p.y>G.water||p.x<-300||p.x>W+300)return null;if(p.contact){if(t||touching(p,p.t<14?p.own:null))return p}else{if(p.roll){if(t&&p.t>8)p.vx+=p.dir*.05;if(touching(p,p.t<20?p.own:null)||(t&&abs(p.vx)<.3))return p}if(p.fuse!==undefined&&(p.fuse-=1/60)<=0)return p}}return p}
function*think(f){const l=f.boss?5:G.lvl.ai,am=f.team.ammo,foes=G.fighters.filter(g=>!g.dead&&g.team!==f.team),out=[],face=f.face,aim=f.aim;
 for(const g of foes){const dx=g.x-f.x,dy=g.y-f.y,d=hypot(dx,dy);
  if(abs(dx)<34+g.r&&abs(dy)<24)out.push({id:'baguette',face:sign(dx)||1,aim:.7,s:62});
  if(d<560){let ok=1;for(let i=16;i<d-g.r-6;i+=4)if(solid(f.x+dx/d*i,f.y-5+dy/d*i)){ok=0;break}if(ok&&d>24)out.push({id:'pois',face:sign(dx)||1,aim:clamp(atan2(-dy,abs(dx)),-1.35,1.5),s:(g.hp<=54?70:44)-d/45})}
  if(am.petanque&&l>=3){let y=0;while(y<g.y-14&&!solid(g.x,y))y+=5;if(y>=g.y-14)out.push({id:'petanque',tg:{x:g.x,y:g.y},s:48})}
  if(am.frigo&&l>=4&&G.lvl.shape!=='cave')out.push({id:'frigo',tg:{x:g.x+rnd(-8,8),y:g.y},s:hypot(dx,dy)>170?75:-50})}
 if(am.goutte&&f.hp<f.mhp*.35)out.push({id:'goutte',s:46});
 const arms=['moutarde','grenade','petitspois','fondue','meule','pasteque','cocotte'].filter(a=>am[a]);let n=0;
 for(const id of arms)for(const fc of[-1,1])for(let e=-.3;e<1.5;e+=.13)for(let p=.22;p<=1.001;p+=.098){f.face=fc;f.aim=e;const q=launch(id,f,p,1);if(id==='meule')q.dir=fc;f.face=face;f.aim=aim;const r=sim(q);if(r){let s=score(f,r.x,r.y,PD[id].boom);if(s>0){if(PD[id].split)s*=1.25;if(id==='fondue')s*=1.6;if(id==='cocotte'&&hypot(r.x-f.x,r.y-f.y)<210)s=-40}out.push({id,face:fc,aim:e,p,s:s+rnd(2)})}if(++n%7===0)yield}
 out.sort((a,b)=>b.s-a.s);
 /* affinage */
 const b=out[0];if(b&&b.p&&l>=3)for(let i=0;i<40;i++){const e=b.aim+rnd(-.07,.07),p=clamp(b.p+rnd(-.05,.05),.1,1);f.face=b.face;f.aim=e;const q=launch(b.id,f,p,1);if(b.id==='meule')q.dir=b.face;f.face=face;f.aim=aim;const r=sim(q);if(r){const s=score(f,r.x,r.y,PD[b.id].boom);if(s>b.s){b.s=s;b.aim=e;b.p=p}}if(i%7===0)yield}
 return l<=2&&out.length>5&&out[4].s>0?out[floor(rnd(l===1?5:3))]:b}
const safeAhead=(f,d)=>{for(const k of[14,26]){let y=f.y;while(y<G.water&&!solid(f.x+d*k,y))y+=4;if(y>=G.water-4||y-f.y>105)return false}return !G.objs.some(o=>o.k==='oursin'&&hypot(o.x-f.x-d*30,o.y-f.y)<44)};
function aiStep(f){const g=G,A=g.ai||(g.ai={st:'walk',t:0,tries:0,dur:rnd()<.45?rnd(30,110):0,dir:0});A.t++;
 if(g.fired){if(!A.fl)A.fl=rnd()<.5?1:-1;const p=g.projs[0];if(p&&hypot(p.x-f.x,p.y-f.y)<120)A.fl=sign(f.x-p.x)||1;moveF(f,g.retreat>30&&g.retreat<100&&safeAhead(f,A.fl)&&f.ground?A.fl:0);return}
 if(A.st==='walk'){if(A.t<20)return;if(!A.dir){const e=G.fighters.filter(x=>!x.dead&&x.team!==f.team).sort((a,b)=>hypot(a.x-f.x,a.y-f.y)-hypot(b.x-f.x,b.y-f.y))[0];A.dir=e?sign(e.x-f.x)||1:1}
  if(A.t>20+A.dur){f.wk=0;if(f.ground){A.st='think';A.g=think(f);A.t=0}return}
  if(f.ground){if(safeAhead(f,A.dir)){const x=f.x;moveF(f,A.dir);if(abs(f.x-x)<.1){f.face=A.dir;if(rnd()<.3)jump(f);A.b=(A.b||0)+1;if(A.b>25)A.t=1e4}}else A.t=1e4}return}
 if(A.st==='think'){f.wk=0;const t0=performance.now();let r;do{r=A.g.next();if(r.done)break}while(performance.now()-t0<5);if(!r.done)return;
  const b=r.value;if((!b||b.s<8)&&A.tries<2&&g.left>900){A.tries++;A.st='walk';A.t=20;A.dur=rnd(80,170);A.dir=A.tries===2?-A.dir:0;A.b=0;return}
  A.b=b||{id:'moutarde',face:f.face,aim:1,p:.7};const er=[0,.12,.08,.045,.024,.01][f.boss?4:g.lvl.ai];const gs=()=>rnd(-1,1)+rnd(-1,1);
  if(A.b.aim!==undefined){A.b.aim=clamp(A.b.aim+gs()*er*(A.b.id==='pois'?.5:1),-1.35,1.5);f.face=A.b.face}if(A.b.p)A.b.p=clamp(A.b.p+gs()*er*.45,.08,1);
  f.team.arm=A.b.id;if(A.b.tg)g.target={x:A.b.tg.x+gs()*er*300,y:A.b.tg.y};A.st='aim';A.t=0;hud();return}
 if(A.st==='aim'){const d=(A.b.aim??f.aim)-f.aim;f.aim+=clamp(d,-.035,.035);if(abs(d)<.01&&A.t>32){A.t=0;const m=ARM[A.b.id].mode;if(m==='charge'){A.st='charge';g.charging=true;g.charge=0}else if(m==='target')aimAt(),A.st='x';else{trigger();if(!g.fired)A.t=0;else A.st='x'}}if(A.t>400)toSettle();return}
 if(A.st==='charge'){g.charge+=1/60;if(g.charge>=A.b.p){g.charging=false;g.charge=0;release(A.b.p);A.st='x'}}}
/* ----- Caméra et rendu ----- */
let cv,cx,VW=390,VH=700,DPR=2,PADB=0,PADT=0;
const homeZ=()=>VW<VH?clamp(VW/430,.75,1.7):clamp(VH/430,.72,1.8);
const fitZ=()=>max(.24,min(VW/(W+60),(VH-PADB*.6)/(H*.8)));
function camStep(){const g=G;if(cam.held>0)cam.held--;let tx,ty,z=cam.bz;const p=g.goose||g.projs.find(p=>!p.gone);
 if(g.state==='intro'){tx=W/2;ty=H*.52;z=fitZ()}
 else if(g.pigeon&&!p){tx=g.pigeon.tx;ty=g.target?g.target.y-120:300}
 else if(p){tx=p.x+p.vx*7;ty=p.y+p.vy*4;cam.held=0}
 else if(g.state==='settle'||g.state==='dying'||g.state==='dmg'){const m=g.look&&!g.look.gone?g.look:g.fighters.find(f=>!f.dead&&!f.ground)||(g.fire[0])||null;if(m){tx=m.x;ty=m.y-10}else{tx=cam.tx;ty=cam.ty}}
 else if(g.cur){tx=g.cur.x+g.cur.face*30;ty=g.cur.y-30}else{tx=W/2;ty=H/2}
 if(!cam.held){cam.tx=tx;cam.ty=ty;const k=p?.13:.07;cam.x=lerp(cam.x,tx,k);cam.y=lerp(cam.y,ty,k);cam.z=lerp(cam.z,z,.06)}
 clampCam();cam.shake*=.88}
function clampCam(){cam.z=clamp(cam.z,fitZ()*.9,2.6);const hw=VW/2/cam.z,mx=130;cam.x=W+mx*2<hw*2?W/2:clamp(cam.x,hw-mx,W+mx-hw);const ht=(VH-PADB)/2/cam.z,bot=H+30;cam.y=clamp(cam.y,-260+ht,max(-260+ht,bot-ht))}
const midY=()=>(VH-PADB)/2;
const toWorld=(x,y)=>({x:(x-VW/2)/cam.z+cam.x,y:(y-midY())/cam.z+cam.y});
const flakes=Array.from({length:34},(_,i)=>({x:rnd(1),y:rnd(1),s:rnd(.5,1.2),p:rnd(7)}));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function txt(c,s,x,y,size,fill,line=0,font='Chango'){c.font=(font==='Chango'?'400 ':'800 ')+size+'px '+font+',Marker Felt,sans-serif';c.textAlign='center';c.textBaseline='middle';if(line){c.lineWidth=line;c.lineJoin='round';c.strokeStyle=INK;c.strokeText(s,x,y)}c.fillStyle=fill;c.fillText(s,x,y)}
function render(){const g=G,c=cx,z=cam.z;c.setTransform(DPR,0,0,DPR,0,0);drawSky(c,VW,VH,g.sid,cam.x,cam.y,z,g.t);
 const s=still?0:cam.shake;c.save();c.translate(VW/2+rnd(-s,s),midY()+rnd(-s,s));c.scale(z,z);c.translate(-cam.x,-cam.y);
 wave(c,g.water+2,0,'#8d9c2c',.75);
 c.drawImage(tcv,0,0,W,H);
 for(const f of g.fighters)if(f.dead&&f.jar){if(!f.jg){if(hit(f.x,f.jy+7,3))f.jg=1;else{f.jv=(f.jv||0)+.2;f.jy+=min(5,f.jv)}}else if(!solid(f.x,f.jy+12))f.jg=0;c.save();c.translate(f.x,f.jy+3);drawJar(c,f.fam,.62*f.r/9,{t:g.t,tint:f.boss&&f.fam==='radis'});c.restore()}
 for(const o of g.objs){c.save();c.translate(o.x,o.y);if(ITM.ok){const F=o.k==='fut';if(o.trig){c.fillStyle=o.trig%16<8?'#e8402ccc':'#ffd34a99';c.beginPath();c.arc(0,0,F?17:15,0,7);c.fill()}if(!F)c.rotate(sin(g.t*.03+o.seed)*.12);drawItem(c,F?'fut':'oursin',F?SIZE.fut:SIZE.oursin)}else if(o.k==='fut'){c.translate(0,1);sh(c,'#a8643a',c=>{c.moveTo(-8,-12);c.quadraticCurveTo(-13,-1,-8,10);c.lineTo(8,10);c.quadraticCurveTo(13,-1,8,-12);c.closePath()},1.8);ln(c,'#d9b04a',2.2,-9.8,-5,9.8,-5);ln(c,'#d9b04a',2.2,-9.8,4,9.8,4);sh(c,o.trig?'#ffd34a':'#e8402c',poly(0,-5,4,2,-4,2),1)}
  else{for(let i=0;i<11;i++){const a=i/11*PI*2+o.seed;ln(c,INK,1.7,cos(a)*4,sin(a)*4,cos(a)*(9+sin(g.t*.1+i)),sin(a)*(9+sin(g.t*.1+i)))}sh(c,o.trig&&o.trig%16<8?'#e8402c':'#4a2f63',el(0,0,6),1.5);sh(c,'#fff',el(-2,-1,1.7),.7);sh(c,'#fff',el(2.2,-1,1.7),.7);sh(c,INK,el(-1.8,-.8,.7),0);sh(c,INK,el(2.4,-.8,.7),0)}c.restore()}
 for(const k of g.crates){c.save();c.translate(k.x,k.y);if(!k.land){c.rotate(sin(g.t*.05)*.12);ln(c,INK,1.2,-8,-8,-20,-34);ln(c,INK,1.2,8,-8,20,-34);sh(c,'#fff3dc',c=>{c.moveTo(-24,-32);c.quadraticCurveTo(0,-66,24,-32);c.quadraticCurveTo(16,-37,8,-32);c.quadraticCurveTo(0,-37,-8,-32);c.quadraticCurveTo(-16,-37,-24,-32)},1.8)}if(ITM.ok){drawItem(c,'caisse',SIZE.caisse);c.restore();continue}sh(c,'#d9a45c',rr(-10,-9,20,18,2),1.8);ln(c,'#f0d6a4',4,0,-8,0,8);ln(c,'#f0d6a4',4,-9,0,9,0);ln(c,INK,1,-10,-3,-4,-9);c.restore()}
 const cur=g.cur,on=cur&&!cur.dead&&(g.state==='play'||g.state==='ready');
 for(const f of g.fighters){if(f.dead)continue;const act=on&&f===cur;c.save();c.translate(f.x,f.y);if(f.flip&&!f.ground)c.rotate(-f.face*min(1,f.jumpT/42)*PI*2);else if(!f.ground&&hypot(f.vx,f.vy)>5)c.rotate(f.t*.2*sign(f.vx||1));
  drawFighter(c,{fam:f.fam,t:f.t,face:f.face,look:act?f.aim:sin(f.t*.013)*.5,walk:f.wk||0,talk:f.talk>0,sq:f.sq,mood:f.mood||(f.poison?'peur':''),hat:f.hat,blink:f.t%190<6,air:!f.ground,tint:f.boss&&f.fam==='radis',k:f.r/9});
  if(f.poison&&f.t%14===0)part(f.x+rnd(-8,8),f.y-20,0,-.6,40,'#9fbf3a',4,.02);
  if(act&&!g.fired||f.swing>0)held(c,f,f.swing>0);c.restore();if(f===cur)f.wk=g.state==='play'?f.wk:0}
 for(const p of g.projs){c.save();c.translate(p.x,p.y);if(p.type==='oie')c.scale(p.face*.85,.85+(p.ground?sin(p.t*.5)*.06:0));else{c.rotate(p.a);const k=p.d||p.type==='boule'||p.type==='petitpois'||p.type==='quartier'?1:ITM.ok?max(.62,p.r/9*.95):p.r/9*1.05;if(p.home&&p.vx<0)c.scale(-1,1);c.scale(k,k)}(WD[p.d||p.type])(c);c.restore();
  if(p.fuse!==undefined&&p.fuse<9)txt(c,ceil(p.fuse),p.x,p.y-20,13,'#fff',4)}
 if(g.pigeon){const P=g.pigeon;c.save();c.translate(P.x,P.y);const w=sin(g.t*.5)*12;sh(c,'#8f9fb0',c=>{c.moveTo(-24,0);c.quadraticCurveTo(-4,-14,16,-8);c.quadraticCurveTo(28,-10,27,-2);c.quadraticCurveTo(10,16,-24,0)},2);sh(c,'#f08a24',poly(27,-5,35,-2,27,0),1.4);sh(c,'#fff',el(20,-5,2.6),1);sh(c,'#c3cfda',poly(-6,-6,8,-6,-4,-8-w*1.6),2);c.restore()}
 for(const q of g.fire){const r=3.5+sin(q.l*.6)*1.4;c.fillStyle='#ee7a2a';c.beginPath();c.ellipse(q.x,q.y-r*.6,r,r*1.7,0,0,7);c.fill();c.fillStyle='#ffe27a';c.beginPath();c.ellipse(q.x,q.y,r*.6,r,0,0,7);c.fill()}
 for(const p of g.parts){c.globalAlpha=min(1,p.l/p.m*1.6);c.fillStyle=p.c;c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill()}c.globalAlpha=1;
 for(const r of g.rings){c.globalAlpha=1-r.t/18;c.strokeStyle=r.c||'#fff3c4';c.lineWidth=9*(1-r.t/18)+1;c.beginPath();c.arc(r.x,r.y,r.R*(.5+r.t/20),0,7);c.stroke()}c.globalAlpha=1;
 for(const r of g.tracers)ln(c,'#fff3c4',3.5-r.t*.4,r.x0,r.y0,r.x1,r.y1);
 if(on&&g.state==='play'&&!g.fired&&!g.jet)aimUI(c,cur);
 wave(c,g.water+9,2,'#c7d64a',.82);
 for(const f of g.fighters){if(f.dead)continue;const k=1/max(z,.55),y=f.y-(f.hat?56:49)*f.r/9-4;c.save();c.translate(f.x,y);c.scale(k*.92,k*.92);const cl=f.team.col,hp=ceil(f.shp)+'';
   if(z>.5&&!(on&&f===cur&&g.st>150)){txt(c,f.n,0,-13,11,'#fff',3.2,'Grandstander')}
   const w=c.measureText(hp).width*1.25+13;sh(c,cl,rr(-w/2,-6,w,14,5),1.6);txt(c,hp,0,1.7,11.5,'#fff',0,'Grandstander');if(on&&f===cur&&g.st<150){const b=-30-abs(sin(g.t*.12))*9;sh(c,'#f5b81c',poly(-9,b,9,b,0,b+12),2)}c.restore()}
 for(const w of g.words){const k=w.t<8?w.t/8*1.2:1.2-min(.2,(w.t-8)*.03);c.save();c.globalAlpha=w.t>36?1-(w.t-36)/14:1;c.translate(w.x,w.y-w.t*.4);c.rotate(-.12);c.scale(k*w.k,k*w.k);txt(c,w.s,0,0,24,'#ffd34a',7);c.restore()}
 for(const f of g.floats){c.globalAlpha=f.t>55?1-(f.t-55)/20:1;txt(c,f.s,f.x,f.y-16-f.t*.45,17/max(.7,z),f.c===INK?'#fff':f.c==='#e8402c'?'#ff7a62':'#b6ec6a',5/max(.7,z));c.globalAlpha=1}
 for(const b of g.bub)bubble(c,b,z);
 c.restore();weather(c,g)}
function wave(c,y,ph,col,al){const x0=cam.x-VW/cam.z,x1=cam.x+VW/cam.z;c.globalAlpha=al;const vg=c.createLinearGradient(0,y-6,0,y+190);vg.addColorStop(0,ph?'#dbe56a':'#a9b63c');vg.addColorStop(.12,col);vg.addColorStop(1,ph?'#76861c':'#5f6d18');c.fillStyle=vg;c.beginPath();const yb=max(H+700,cam.y+VH*1.5/cam.z);c.moveTo(x0,yb);for(let x=x0;x<=x1;x+=14)c.lineTo(x,y+sin(x*.03+G.t*.035+ph)*4+sin(x*.013-G.t*.02+ph)*3);c.lineTo(x1,yb);c.fill();c.globalAlpha=1;
 if(ph){for(const[o,w,k,al2]of[[0,3,'#f8fbc0',.95],[11,2,'#f1f6a2',.4],[27,2,'#f1f6a2',.25]]){c.globalAlpha=al2;c.lineWidth=w;c.strokeStyle=k;c.lineCap='round';c.setLineDash(o?[46,70]:[]);c.lineDashOffset=o*9;c.beginPath();for(let x=floor(x0/14)*14;x<=x1+14;x+=14)c.lineTo(x,y+o+sin(x*.03+G.t*.035+ph)*4+sin(x*.013-G.t*.02+ph)*3);c.stroke()}c.setLineDash([]);c.globalAlpha=1}
 if(ph)for(let i=floor(x0/90);i<x1/90;i++){const x=i*90+sin(i*7)*30,b=y+8+sin(x*.03+G.t*.035+ph)*4;sh(c,i%3?'#3a2f2a':'#e8402c',el(x,b,i%3?2.6:4,i%3?2.6:2.4),i%3?0:1)}}
function held(c,f,sw){const id=sw?'baguette':f.team.arm,A=ARM[id];c.scale(f.r/9,f.r/9);c.translate(f.face*7,-5);c.scale(f.face,1);
 if(id==='planche'||id==='chantilly'&&G.jet){if(G.jet){c.translate(-15,0);c.scale(.7,.7);WD.chantilly(c)}return}
 c.rotate(sw?-1.8+(16-f.swing)*.2:-f.aim);c.translate(ITM.ok?4:5,0);c.scale(.68,.68);if(f.aim>PI/2)c.scale(1,-1);(WD[id])(c);c.restore();c.save();c.translate(f.x,f.y);sh(c,FAM[f.fam].c2,el(f.face*8*f.r/9,-4*f.r/9,2.6),1.2)}
function aimUI(c,f){const id=f.team.arm,A=ARM[id],T=G.target;
 if(A.mode.startsWith('target')&&T&&!f.team.cpu){if(id==='planche'){c.save();c.translate(T.x,T.y);c.rotate(G.rot);c.globalAlpha=.75;const ok=plank(T.x,T.y,G.rot,1)&&hypot(T.x-f.x,T.y-f.y)<=330;sh(c,ok?'#e9b46e':'#e8402c',rr(-46,-7,92,14,3),2);c.restore()}else{const r=15+sin(G.t*.15)*3;c.strokeStyle=INK;c.lineWidth=6;c.beginPath();c.arc(T.x,T.y,r,0,7);c.stroke();c.strokeStyle='#e8402c';c.lineWidth=3;c.stroke();for(const a of[0,PI/2,PI,PI*1.5])ln(c,'#e8402c',3,T.x+cos(a)*(r-5),T.y+sin(a)*(r-5),T.x+cos(a)*(r+7),T.y+sin(a)*(r+7))}}
 if(!A.mode.includes('charge')&&id!=='pois'&&id!=='baguette')return;
 const a=atan2(-sin(f.aim),f.face*cos(f.aim)),x=f.x,y=f.y-5,d=74;
 if(G.charging){const L=20+G.charge*66;for(let i=16;i<L;i+=5){c.fillStyle=`hsl(${52-i*.62},95%,55%)`;c.strokeStyle=INK;c.lineWidth=1.2;c.beginPath();c.arc(x+cos(a)*i,y+sin(a)*i,2+i*.085,0,7);c.fill();c.stroke()}}
 else for(let i=26;i<d-10;i+=9){c.fillStyle='#ffffffcc';c.beginPath();c.arc(x+cos(a)*i,y+sin(a)*i,1.7,0,7);c.fill()}
 const X=x+cos(a)*(G.charging?d+26:d),Y=y+sin(a)*(G.charging?d+26:d);c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.arc(X,Y,7,0,7);c.stroke();c.strokeStyle='#fff';c.lineWidth=2.4;c.stroke();c.fillStyle='#e8402c';c.beginPath();c.arc(X,Y,2.4,0,7);c.fill()}
function bubble(c,b,z){const f=b.f,k=1/max(z,.6);c.save();c.translate(f.dead&&f.drown?f.x:f.x,min(f.y,G.water)-(74*f.r/9)-10*k);const p=min(1,b.t/7);c.scale(k*p,k*p);c.font='800 14px Grandstander,Marker Felt,sans-serif';
 const ws=b.s.split(' '),L=[''];for(const w of ws){const t=L[L.length-1];if(t&&c.measureText(t+' '+w).width>150)L.push(w);else L[L.length-1]=t?t+' '+w:w}
 const w=max(...L.map(l=>c.measureText(l).width))+22,h=L.length*17+13;const sx=(f.x-cam.x)*z/ (k*z)/1,lim=VW/2-w/2-8,off=clamp(sx/1*1,-lim,lim)-sx;c.translate(lim>0?off:0,0);
 c.beginPath();c.roundRect(-w/2,-h,w,h,11);c.fillStyle='#fff';c.lineWidth=2.4;c.strokeStyle=INK;c.stroke();c.fill();const q=clamp(-off,-w/2+16,w/2-16);c.beginPath();c.moveTo(q-6,-1.5);c.lineTo(q,10);c.lineTo(q+6,-1.5);c.fill();c.stroke();c.fillRect(q-5.5,-4,11,4);
 L.forEach((l,i)=>txt(c,l,0,-h+16+i*17,14,INK,0,'Grandstander'));c.restore()}
function weather(c,g){if(still)return;const s=g.sid,w=g.wind;for(const f of flakes){f.p+=.03;f.x+=(w*.0065+sin(f.p)*.0006)*f.s;f.y+=(s==='ete'?-.0006:s==='hiver'?.0028:.0017)*f.s;f.x=(f.x+1)%1;f.y=(f.y+1)%1;const x=f.x*VW,y=f.y*VH;
  if(s==='hiver'){c.fillStyle='#ffffffdd';c.beginPath();c.arc(x,y,2.4*f.s,0,7);c.fill()}
  else{c.save();c.translate(x,y);c.rotate(f.p);c.fillStyle=s==='automne'?(f.s>.85?'#c9502a':'#f0b03a'):s==='ete'?'#fff8d8aa':'#ffc4d8';c.beginPath();c.ellipse(0,0,(s==='ete'?2:5)*f.s,2.2*f.s,0,0,7);c.fill();c.restore()}}}
