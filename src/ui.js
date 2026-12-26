/* ---------- Interface ---------- */
const $=id=>document.getElementById(id);
const STAR='<svg viewBox="0 0 24 24" class="@"><path d="M12 2l3 6.6 7 .8-5.200 4.800 1.400 7L12 17.700 5.800 21.200l1.400-7L2 9.400l7-.8z"/></svg>';
const starRow=n=>'<div class="st">'+[1,2,3].map(i=>STAR.replace('@',i<=n?'y':'')).join('')+'</div>';
let scr='home',tab=0,sel=null,mt=0,hero={talk:0,s:'',st:999},enemyT=0;
const quick={sid:'ete',shape:'hasard',fam:'tomate',nb:4,hp:100,ai:2,...(S.quick||{})};
const unlocked=(s,l)=>s===0&&l===0||(l>0?S.win[s+'-'+(l-1)]>0:S.win[(s-1)+'-4']>0);
const curSeason=()=>{let s=0;while(s<3&&S.win[s+'-4']>0)s++;return s};
function resize(){const r=cv.getBoundingClientRect();VW=max(200,r.width);VH=max(200,r.height);DPR=min(2.5,window.devicePixelRatio||1);cv.width=round(VW*DPR);cv.height=round(VH*DPR);PADB=VW<VH?170:0;if(G)cam.bz=homeZ()}
/* ----- Écrans ----- */
function go(s){scr=s;$('home').hidden=s!=='home';$('panel').hidden=['home','game'].includes(s);$('hud').hidden=s!=='game';$('modal').hidden=true;$('sheet').hidden=true;$('panel').scrollTop=0;if(s==='home'){const m=!matchGet();$('res').hidden=m;$('car').style.gridColumn=m?'':'span 3'}
 if(s!=='game'){G=null;volumes();if(AC)windG.gain.setTargetAtTime(0,AC.currentTime,.2);if(canTalk)try{speechSynthesis.cancel()}catch(e){}}
 const I=$('in'),bg={career:null,shop:'#b8791f',team:'#3f7f86',quick:'#b5522c',duo:'#9c3a4a',opts:'#4d6b8a'}[s];
 if(s==='career'){$('panel').style.setProperty('--bg',['#5f8a3a','#c08a35','#96502a','#5577a3'][tab]);I.innerHTML=career()}
 else if(bg){$('panel').style.setProperty('--bg',bg);I.innerHTML={shop,team:teamS,quick:()=>quickS(0),duo:()=>quickS(1),opts}[s]()}
 fill(I)}
const bar=(t,coin=0,back='home')=>`<div class="bar"><button data-go="${back}">Retour</button><h2>${t}</h2>${coin?`<span class="coin" aria-label="${S.pep} pépins">${S.pep}</span>`:''}</div>`;
function fill(root){root.querySelectorAll('[data-ic]').forEach(e=>e.replaceWith(icon(e.dataset.ic,56)));
 root.querySelectorAll('canvas[data-jar]').forEach(e=>{const[f,st,l]=e.dataset.jar.split('|');const c=e.getContext('2d');c.scale(2,2);c.translate(55,112);c.scale(2.5,2.5);drawJarBig(c,f,st,+l)});
 root.querySelectorAll('canvas[data-face]').forEach(e=>{const c=e.getContext('2d'),f=e.dataset.face;c.translate(48,f==='tomate'||f==='radis'?122:138);drawFighter(c,{fam:f,k:4})});
 root.querySelectorAll('canvas[data-hero]').forEach(e=>{const[f,h,m]=e.dataset.hero.split('|');const c=e.getContext('2d');c.scale(2,2);c.translate(75,106);drawFighter(c,{fam:f,hat:h,mood:m,k:2.7})})}
function drawJarBig(c,f,st,boss){c.translate(0,-7);const o={tint:boss&&f==='radis',lid:boss?'#eaa91a':'#d23424'};if(st==='win')drawJar(c,f,1.05,o);else if(st==='open'){c.save();c.beginPath();c.roundRect(-13.6,-31,27.3,38,5);c.fillStyle='#ffffff66';c.fill();c.translate(0,1);drawFighter(c,{fam:f,tint:o.tint,k:.85*(boss?1.08:1)});c.restore();drawJar(c,null,1.05,{open:1});}
 else{drawJar(c,null,1.05,{lid:'#8b8f86'});c.fillStyle=INK+'b0';c.beginPath();c.roundRect(-6,-16,12,10,2);c.fill();c.beginPath();c.arc(0,-17,4,PI,0);c.lineWidth=2.4;c.strokeStyle=INK+'b0';c.stroke()}}
function career(){const s=tab,Se=SEASONS[s];if(sel===null||!unlocked(s,sel)){sel=0;for(let l=0;l<5;l++)if(unlocked(s,l))sel=l}
 const jar=l=>{const w=S.win[s+'-'+l]||0,u=unlocked(s,l);return`<button class="jar ${sel===l&&u?'on':''}" data-lv="${l}" ${u?'':'disabled'} aria-label="${esc(Se.lv[l].n)}${u?'':', verrouillé'}"><canvas width="220" height="250" data-jar="${Se.fam}|${w?'win':u?'open':'no'}|${l===4?1:0}"></canvas></button>`};
 const L=Se.lv[sel],w=S.win[s+'-'+sel]||0,ok=unlocked(s,sel);
 return bar(esc(Se.lieu),1)+`<div class="tabs">${SEASONS.map((x,i)=>`<button data-tab="${i}" class="${i===s?'on':''}">${x.n}</button>`).join('')}</div>
 <div class="shelf">${[0,1,2].map(jar).join('')}</div><div class="shelf">${[3,4].map(jar).join('')}</div>`+
 (ok?`<div class="card"><h3>${esc(L.n)}</h3><p>${esc(L.t)}</p><div class="tags"><span>${L.foes} ${FAM[Se.fam].n.toLowerCase()}</span>${L.boss?'<span>Chef</span>':''}${L.mod?`<span>${MODN[L.mod]}</span>`:''}<span>${['','Facile','Facile','Moyen','Difficile','Coriace'][L.ai]}</span></div>${w?starRow(w):''}<button class="big go" style="width:100%" data-play="1">${w?'Rejouer':'Au combat'}</button></div>`
 :`<div class="card"><h3>Saison fermée</h3><p>Mets d’abord en bocal le chef de la saison d’avant : ${esc(SEASONS[s-1].boss)}.</p></div>`)}
function shop(){const cost=(a,l)=>l===0?a.pr:(a.pr||200)+60*l;
 return bar('L’Épicerie',1)+`<div class="list"><div class="it"><span data-ic="goutte"></span><div><b>Peau plus épaisse</b><p>${S.hp<5?`+10 points de vie pour toute l’équipe. Niveau ${S.hp} sur 5.`:'Tes cornichons ne peuvent pas être plus coriaces.'}</p></div>${S.hp<5?`<button data-buy="hp" ${S.pep<80+S.hp*50?'disabled':''}>${80+S.hp*50}</button>`:''}</div>`+
 ARMS.filter(a=>isFinite(a.am)).map(a=>{const l=armLv(a.id);if(a.boss!==undefined&&!l)return`<div class="it"><span data-ic="${a.id}"></span><div><b>${a.n}</b><p>À gagner en battant ${SEASONS[a.boss].boss}.</p></div></div>`;const mx=l>=3;return`<div class="it"><span data-ic="${a.id}"></span><div><b>${a.n}</b><p>${l?`${a.am+l-1} par match.`:a.d}</p></div>${mx?'':`<button data-buy="${a.id}" ${S.pep<cost(a,l)?'disabled':''}>${l?'+1 : ':''}${cost(a,l)}</button>`}</div>`}).join('')+'</div>'}
function buy(id){if(id==='hp'){const c=80+S.hp*50;if(S.pep<c||S.hp>4)return sfx.no();S.pep-=c;S.hp++}
 else if(id.startsWith('hat:')){const h=HATS.find(h=>h.id===id.slice(4));if(!S.hats.includes(h.id)){if(S.pep<h.pr)return sfx.no();S.pep-=h.pr;S.hats.push(h.id);sfx.coin()}S.hat=h.id;save();sfx.click();return go('team')}
 else{const a=ARM[id],l=armLv(id),c=l===0?a.pr:(a.pr||200)+60*l;if(S.pep<c||l>2)return sfx.no();S.pep-=c;S.own[id]=l+1}
 sfx.coin();save();const y=$('panel').scrollTop;go('shop');$('panel').scrollTop=y}
function teamS(){return bar('Mon équipe',1)+`<div class="card"><div style="text-align:center"><canvas width="300" height="270" style="width:150px" data-hero="cornichon|${S.hat}|"></canvas></div>
 <label for="tn">Nom de l’équipe</label><input id="tn" type="text" maxlength="18" value="${esc(S.team)}"><div class="names">${S.names.map((n,i)=>`<div><label for="n${i}">Cornichon ${i+1}</label><input id="n${i}" type="text" maxlength="14" value="${esc(n)}"></div>`).join('')}</div>
 <span class="lab">Couvre-chef</span><div class="row">${HATS.map(h=>`<button data-buy="hat:${h.id}" class="${S.hat===h.id?'on':''}" ${!S.hats.includes(h.id)&&S.pep<h.pr?'disabled':''}>${h.n}${S.hats.includes(h.id)?'':' : '+h.pr}</button>`).join('')}</div></div>`}
function quickS(duo){const o=(k,l)=>`<div class="row">${l.map(([v,n])=>`<button data-q="${k}:${v}" class="${String(quick[k])===String(v)?'on':''}">${n}</button>`).join('')}</div>`;
 return bar(duo?'2 joueurs':'Partie rapide')+`<div class="card">${duo?'<p>Vous jouez chacun votre tour, en vous passant le téléphone. Toutes les armes sont disponibles.</p>':'<p>Un match hors carrière, avec toutes les armes.</p>'}
 <span class="lab">${duo?'Joueur 2':'Adversaires'}</span>${o('fam',['radis','tomate','champignon','oignon','olive'].map(f=>[f,`<canvas width="102" height="102" data-face="${f}"></canvas>${FAM[f].n}`]))}
 <span class="lab">Décor</span>${o('sid',SEASONS.map(s=>[s.id,s.n]))}<span class="lab">Terrain</span>${o('shape',[['hasard','Au hasard'],['collines','Collines'],['canyon','Canyon'],['plateau','Plateau'],['pic','Pic'],['iles','Îles'],['cave','Cave']])}
 <span class="lab">Combattants par équipe</span>${o('nb',[[2,'2'],[3,'3'],[4,'4'],[5,'5']])}<span class="lab">Points de vie</span>${o('hp',[[60,'60'],[100,'100'],[150,'150']])}${duo?'':`<span class="lab">Niveau</span>${o('ai',[[1,'Facile'],[2,'Normal'],[4,'Difficile'],[5,'Coriace']])}`}
 <button class="big go" style="width:100%" data-quick="${duo}">Jouer</button></div>`}
function opts(){const o=(k,l)=>`<div class="row">${l.map(([v,n])=>`<button data-o="${k}:${v}" class="${String(S.opt[k])===String(v)?'on':''}">${n}</button>`).join('')}</div>`;
 return bar('Réglages')+`<div class="card" style="margin-bottom:14px"><span class="lab">Bruitages</span>${o('sfx',[[1,'Oui'],[0,'Non']])}<span class="lab">Musette</span>${o('mus',[[1,'Oui'],[0,'Non']])}<span class="lab">Voix</span>${o('voice',[['fr','Parlée'],['charabia','Charabia'],['off','Muette']])}<p>${S.opt.voice==='fr'&&!frVoice?'Aucune voix française trouvée ici : ils parleront charabia. ':''}Rien ne sort ? Vérifie que l’iPhone n’est pas en silencieux.</p></div>
 <div class="card" style="margin-bottom:14px"><h3>Comment jouer</h3><ul class="how"><li>Flèches gauche et droite pour marcher, Saut pour sauter.</li><li>Pour viser, glisse le doigt depuis ton cornichon, ou utilise haut et bas.</li><li>Maintiens Feu pour doser la puissance, relâche pour tirer.</li><li>Regarde le vent : il pousse la moutarde, la fondue et les colis.</li><li>Glisse ailleurs pour déplacer la vue, pince pour zoomer.</li><li>Après un tir, il te reste trois secondes pour t’enfuir.</li><li>Tomber dans le vinaigre, c’est fini.</li></ul></div>
 <div class="card" style="margin-bottom:14px"><h3>Sauvegarde</h3><p>Ta carrière et ton match en cours s’enregistrent tout seuls sur cet appareil. Pour emporter ta carrière sur un autre téléphone ou une autre version du jeu, utilise ce code.</p><input id="code" type="text" aria-label="Code de sauvegarde" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Colle un code ici"><div class="row"><button data-code="out">Copier mon code</button><button data-code="in">Charger ce code</button></div><p id="codem" role="status"></p></div>
 <div class="card"><h3>Repartir de zéro</h3><p>Efface la carrière, les pépins et les armes.</p><button data-wipe="1">Tout effacer</button></div><claude-share style="margin:14px 0"></claude-share>`}
/* ----- Lancer un match ----- */
const fullAmmo=()=>Object.fromEntries(ARMS.map(a=>[a.id,a.am]));
const mkTeam=(n,fam,col,cpu,list,ammo)=>({n,fam,col,cpu,list,ammo,arm:'moutarde'});
function startCareer(s,l){const Se=SEASONS[s],L=Se.lv[l],n=s===0&&l<2?3:4,am={};for(const a of ARMS){const v=armLv(a.id);if(v)am[a.id]=isFinite(a.am)?a.am+v-1:a.am}
 const fo={moutarde:1/0,grenade:1/0,pois:1/0,baguette:1/0,petitspois:1};if(s>0)Object.assign(fo,{meule:2,petanque:1,goutte:1});if(s>1)Object.assign(fo,{fondue:1,petanque:2});if(s>2)Object.assign(fo,{pasteque:1,frigo:1});if(L.boss&&s>0)fo.cocotte=1;
 const nm=[...NAMES[Se.fam]],list=[];if(L.boss)list.push({n:Se.boss,hp:L.boss,boss:1,hat:s===3?'bonnet':'couronne'});for(let i=0;i<L.foes;i++)list.push({n:nm[i%nm.length],hp:L.hp,hat:rnd()<.25?pick(['bandeau','casserole']):''});
 begin({sid:Se.id,lvl:L,mode:{k:'c',s,l},teams:[mkTeam(S.team,'cornichon','#3f7d1f',false,S.names.slice(0,n).map(x=>({n:x,hp:100+S.hp*10,hat:S.hat})),am),mkTeam(FAM[Se.fam].n,Se.fam,'#c22f20',true,list,fo)]},L.n)}
function startQuick(duo){S.quick={...quick};save();const L={shape:quick.shape==='hasard'?pick(['collines','canyon','plateau','pic','iles','cave']):quick.shape,ai:+quick.ai,wind:1,mines:4};const nb=+quick.nb,ls=(f,h)=>Array.from({length:nb},(_,i)=>({n:f==='cornichon'?(S.names[i]||'Pickles'):NAMES[f][i],hp:+quick.hp,hat:h}));
 const fa=fullAmmo();if(!duo){for(const k of['planche','camembert','oie','chantilly','bocal','tirebouchon','accordeon','frelon'])delete fa[k];if(quick.ai<4)delete fa.cocotte}
 begin({sid:quick.sid,lvl:L,mode:{k:duo?'d':'q'},teams:[mkTeam(S.team,'cornichon','#3f7d1f',false,ls('cornichon',S.hat),fullAmmo()),mkTeam(FAM[quick.fam].n,quick.fam,'#c22f20',!duo,ls(quick.fam,''),fa)]},duo?'Duel':'Partie rapide')}
let last=null;
function begin(cfg,title,m){last=()=>begin({...cfg,seed:0,teams:cfg.teams.map(t=>({...t,ammo:{...t.ammo0||t.ammo},ammo0:t.ammo0||{...t.ammo},arm:'moutarde'}))},title);cfg.teams.forEach(t=>t.ammo0=t.ammo0||{...t.ammo});audioOn();go('game');newGame(cfg);G.title=title;for(const k in inp)inp[k]=0;if(m)matchLoad(m);else ban(title)}
function resume(){const m=matchGet();if(!m)return go('home');try{for(const t of m.cfg.teams)for(const k of['ammo','ammo0'])for(const a in t[k]||{})if(t[k][a]===null)t[k][a]=1/0;begin(m.cfg,m.title,m)}catch(e){matchDel();go('home')}}
/* ----- HUD ----- */
function hudInit(){$('bars').innerHTML=G.teams.map((t,i)=>`<div class="tb"><i id="tb${i}" style="background:${t.col}"></i><span id="tn${i}"></span></div>`).join('');G.teams.forEach((t,i)=>{t.max=t.list.reduce((a,m)=>a+m.hp,0)});hud()}
let hk='';
function hud(){if(!G||G.demo)return;const hum=G.cur&&!G.cur.team.cpu&&G.state==='play';$('hud').classList.toggle('wait',!hum);
 G.teams.forEach((t,i)=>{$('tn'+i).textContent=t.n+' '+ceil(teamHp(t))});
 if(hum){const t=G.cur.team,a=ARM[t.arm],n=t.ammo[a.id];const k=a.id+n;if(k!==hk||!$('arm').firstChild){hk=k;$('arm').replaceChildren(icon(a.id,46),Object.assign(document.createElement('span'),{textContent:a.n+(isFinite(n)?` (${n})`:'')}))}
  $('fuse').style.visibility=a.fuse?'':'hidden';$('fuse').textContent=G.fuse+' s';$('arm').disabled=G.fired||G.shots>0;
  const F=$('fire'),tg=a.mode==='target';F.classList.toggle('mou',tg||G.jet>0);F.textContent=G.goose?'Boum':G.jet>0?'Stop':a.id==='planche'?'Poser':a.id==='bocal'?'Y aller':a.mode==='jet'?'Voler':'Feu';F.style.opacity=G.fired&&!G.goose?.4:1}
 drawWind()}
function hudTick(){if(!G)return;G.teams.forEach((t,i)=>{const e=$('tb'+i);if(e){e.style.transform=`scaleX(${clamp(teamHp(t)/t.max,0,1)})`;const s=t.n+' '+ceil(teamHp(t));if($('tn'+i).textContent!==s)$('tn'+i).textContent=s}});
 const s=G.state==='play'?(G.fired?ceil(max(0,G.retreat)/60):ceil(G.left/60)):'';const T=$('time');if(T.textContent!==String(s))T.textContent=s;T.classList.toggle('hot',G.state==='play'&&(G.fired||G.left<=600));
 if(G.goose&&$('fire').textContent!=='Boum'||!G.goose&&$('fire').textContent==='Boum')hud()}
function drawWind(){const c=$('wind').lastElementChild.getContext('2d'),w=G.wind;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,184,36);c.fillStyle='#1c2a1433';c.fillRect(90,2,4,32);const n=round(min(1,abs(w)/1.5)*7+(w?.6:0));$('wind').firstElementChild.textContent=w?`Vent ${round(abs(w)*20)}`:'Pas de vent';for(let i=0;i<n;i++){const x=92+sign(w)*(9+i*11.500);c.fillStyle=i>4?'#e8402c':'#2f86c9';c.beginPath();c.moveTo(x,6);c.lineTo(x+sign(w)*13,18);c.lineTo(x,30);c.lineTo(x+sign(w)*4,18);c.fill()}}
function toast(s,d=2600){const t=$('toast');t.textContent=s;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),d)}
function ban(s){const b=$('ban');b.textContent=s;b.classList.remove('on');void b.offsetWidth;b.classList.add('on')}
function banner(f){const t=f.team;ban(G.lvl.mod==='maree'&&G.turn===3?'Le vinaigre monte !':G.turn===31?'Mort subite !':`À ${f.n} !`);
 if(!t.cpu&&!S.seen){S.seen=1;save();const H=['Glisse le doigt depuis ton cornichon pour viser','Maintiens Feu, puis relâche','Le bouton au-dessus de Feu ouvre tes armes'];H.forEach((h,i)=>setTimeout(()=>G&&toast(h,4200),1800+i*4800))}}
function sheet(){if(!isHuman()||G.fired||G.shots)return;sfx.click();G.charging=false;const t=G.cur.team;$('grid').replaceChildren(...ARMS.filter(a=>t.ammo[a.id]>0).map(a=>{const b=document.createElement('button');b.className=t.arm===a.id?'on':'';b.append(icon(a.id,50),a.n);if(isFinite(t.ammo[a.id])){const i=document.createElement('i');i.textContent=t.ammo[a.id];b.append(i)}b.onclick=()=>{sfx.click();if(!G||G.fired)return;if(G.jet>0)G.jet=0;t.arm=a.id;G.target=null;G.rot=0;$('sheet').hidden=true;toast(a.d,3600);hud()};return b}));$('sheet').hidden=false}
function modal(h){$('modal').innerHTML=`<div class="card">${h}</div>`;$('modal').hidden=false;fill($('modal'))}
function pauseG(){if(!G||G.over)return;G.paused=true;for(const k in inp)inp[k]=0;G.charging=false;modal(`<h2>Pause</h2><p>${esc(G.lvl.t||'Le vinaigre n’attend pas.')}</p><div class="col"><button class="big go" data-m="res">Reprendre</button><button data-m="snd">${S.opt.sfx||S.opt.mus?'Couper le son':'Remettre le son'}</button><button data-m="again">Recommencer</button><button data-m="quit">Quitter, je reprendrai plus tard</button></div>`)}
function endMatch(){const g=G,w=g.winner,me=w===g.teams[0],m=g.mode;let h='';
 if(m.k==='c'){const L=SEASONS[m.s],k=m.s+'-'+m.l;if(me){const al=alive(w).length,st=1+(al>=w.list.length/2?1:0)+(al===w.list.length||g.turn<=8+g.teams[1].list.length*3?1:0),old=S.win[k]||0,gain=40+m.s*20+m.l*8+max(0,st-old)*25+(m.l===4&&!old?100:0);S.win[k]=max(old,st);S.pep+=gain;let gift='';if(m.l===4&&!old&&L.gift){S.own[L.gift]=1;gift=`<p>Nouvelle arme : <b>${ARM[L.gift].n}</b></p>`}save();
   const fin=m.s===3&&m.l===4;h=`<h2>${fin?'Champion du condiment':'En bocal !'}</h2><canvas width="300" height="300" data-hero="cornichon|${S.hat}|joie"></canvas>${starRow(st)}<p>${gain} pépins gagnés</p>${gift}${fin?'<p>Les quatre saisons sont à toi. L’étagère est pleine.</p>':''}<div class="col">${fin?'':'<button class="big go" data-m="next">Suivant</button>'}<button data-m="map">Retour à l’étagère</button></div>`}
  else{S.pep+=15;save();h=`<h2>${w?'Perdu':'Égalité'}</h2><canvas width="300" height="300" data-hero="${L.fam}||joie"></canvas><p>${w?'Tes cornichons finissent en rondelles.':'Tout le monde est en bocal.'} 15 pépins pour l’effort.</p><div class="col"><button class="big go" data-m="again">Réessayer</button><button data-m="shop">Passer à l’Épicerie</button><button data-m="map">Retour à l’étagère</button></div>`}}
 else h=`<h2>${w?esc(w.n)+(m.k==='d'?' gagnent !':me?', victoire !':' gagnent'):'Égalité'}</h2><canvas width="300" height="300" data-hero="${w?w.fam:'cornichon'}|${me?S.hat:''}|${w?'joie':'ko'}"></canvas><div class="col"><button class="big go" data-m="again">Revanche</button><button data-m="quit">Retour au menu</button></div>`;
 $('hud').hidden=true;modal(h)}
/* ----- Événements ----- */
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;audioOn();const d=b.dataset;
 if(d.go){sfx.click();if(d.go==='career'&&scr==='home'){tab=curSeason();sel=null}return go(d.go)}
 if(d.tab){sfx.click();tab=+d.tab;sel=null;return go('career')}
 if(d.lv){sfx.squeak(FAM[SEASONS[tab].fam].pitch*.6);sel=+d.lv;return go('career')}
 if(d.play){return startCareer(tab,sel)}
 if(d.buy!==undefined)return buy(d.buy);
 if(d.q){const[k,v]=d.q.split(':');quick[k]=v;sfx.click();const y=$('panel').scrollTop;go(scr);$('panel').scrollTop=y;return}
 if(d.quick!==undefined)return startQuick(+d.quick);
 if(d.o){const[k,v]=d.o.split(':');S.opt[k]=k==='voice'?v:+v;save();volumes();sfx.click();if(k==='voice')speak('Bonjour, je suis un cornichon.','cornichon');return go('opts')}
 if(b.id==='res'){sfx.click();return resume()}
 if(d.code){const I=$('code'),M=$('codem');if(d.code==='out'){I.value=saveCode();const no=()=>{I.focus();I.select();M.textContent='Maintiens le doigt sur le code pour le copier.'};try{navigator.clipboard.writeText(I.value).then(()=>M.textContent='Code copié. Garde-le dans tes Notes.',no)}catch(x){no()}return}const n=readCode(I.value);if(!n){sfx.no();M.textContent='Ce code n’est pas valide. Vérifie qu’il est complet.';return}n.opt=S.opt;n.rev=max(n.rev,S.rev);S=n;save();sfx.heal();M.textContent=`Carrière chargée : ${stars()} étoiles, ${S.pep} pépins.`;return}
 if(d.wipe){if(d.wipe==='1'){d.wipe='2';b.textContent='Toucher encore pour confirmer';return}const o=S.opt,r=S.rev;S={...fresh(),opt:o,rev:r};S.wiped=Date.now();matchDel();save();sfx.prout();return go('home')}
 if(d.m){sfx.click();const m=d.m;if(m==='res'){G.paused=false;$('modal').hidden=true}else if(m==='snd'){const v=S.opt.sfx||S.opt.mus?0:1;S.opt.sfx=S.opt.mus=v;save();volumes();pauseG()}else if(m==='again')last();else if(m==='quit')go(G.mode.k==='c'?'career':'home');else if(m==='map')go('career');else if(m==='shop')go('shop');else if(m==='next'){let{s,l}=G.mode;l++;if(l>4){l=0;s++}tab=s;sel=l;go('career')}return}
 if(b.id==='pause'){sfx.click();return pauseG()}if(b.id==='arm')return sheet();if(b.id==='shx'){$('sheet').hidden=true;return}
 if(b.id==='fuse'&&canAct()){G.fuse=G.fuse%5+1;sfx.tick();hud()}});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='tn')S.team=t.value.trim()||'Les Croquants';else if(/^n\d$/.test(t.id))S.names[+t.id[1]]=t.value.trim()||NAMES.cornichon[+t.id[1]];else return;save()});
document.querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k,off=e=>{inp[k]=0};b.addEventListener('pointerdown',e=>{e.preventDefault();audioOn();try{b.setPointerCapture(e.pointerId)}catch(x){}inp[k]=1});for(const n of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,off)});
{const F=$('fire');F.addEventListener('pointerdown',e=>{e.preventDefault();try{F.setPointerCapture(e.pointerId)}catch(x){}fireDown()});F.addEventListener('pointerup',fireUp);F.addEventListener('pointercancel',fireUp)}
document.addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('gesturestart',e=>e.preventDefault());
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(G&&!G.paused&&!G.over)pauseG();if(AC)AC.suspend()}else if(AC)AC.resume().catch(()=>{})});
const KM={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d',Enter:'j'};
addEventListener('keydown',e=>{if(!G||e.target.tagName==='INPUT'||!$('modal').hidden)return;if(KM[e.key]){inp[KM[e.key]]=1;e.preventDefault()}else if(e.key===' '){e.preventDefault();if(!e.repeat)fireDown()}else if(e.key==='Escape')$('sheet').hidden?pauseG():$('sheet').hidden=true;else if(e.key==='Tab'){e.preventDefault();$('sheet').hidden?sheet():$('sheet').hidden=true}});
addEventListener('keyup',e=>{if(KM[e.key])inp[KM[e.key]]=0;else if(e.key===' ')fireUp()});
/* toucher : viser, déplacer, zoomer, cibler */
const pts=new Map;let drag=null;
function aimTo(x,y){const f=G.cur,w=toWorld(x,y),dx=w.x-f.x,dy=w.y-(f.y-5);if(hypot(dx,dy)<14)return;f.face=dx<0?-1:1;f.aim=clamp(atan2(-dy,abs(dx)),-1.35,1.5);G.act=G.t}
function canvasInput(){cv.addEventListener('pointerdown',e=>{audioOn();try{cv.setPointerCapture(e.pointerId)}catch(x){}pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(!G){homeTap(e.clientX,e.clientY);return}
  if(pts.size===2){const[a,b]=[...pts.values()];drag={k:'z',d:hypot(a.x-b.x,a.y-b.y),z:cam.z};return}
  drag={k:'pan',x:e.clientX,y:e.clientY,mv:0};
  if(isHuman()&&!G.fired){const f=G.cur,sx=(f.x-cam.x)*cam.z+VW/2,sy=(f.y-8-cam.y)*cam.z+midY();if(hypot(e.clientX-sx,e.clientY-sy)<max(52,48*cam.z)&&!ARM[f.team.arm].mode.startsWith('target'))drag.k='aim'}});
 cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p||!G||!drag)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
  if(drag.k==='z'&&pts.size===2){const[a,b]=[...pts.values()];cam.z=clamp(drag.z*hypot(a.x-b.x,a.y-b.y)/drag.d,fitZ()*.9,2.6);cam.bz=cam.z;cam.x-=dx/2/cam.z;cam.y-=dy/2/cam.z;cam.held=240;clampCam();return}
  drag.mv=(drag.mv||0)+hypot(dx,dy);if(drag.k==='aim'){if(isHuman()&&!G.fired)aimTo(p.x,p.y)}else if(drag.k==='pan'&&drag.mv>7){cam.x-=dx/cam.z;cam.y-=dy/cam.z;cam.held=240;clampCam()}});
 const up=e=>{const had=pts.delete(e.pointerId);if(!had||!G||!drag)return;if(e.type==='pointerup'&&drag.k!=='z'&&(drag.mv||0)<8){const w=toWorld(e.clientX,e.clientY);if(isHuman()&&!G.fired&&ARM[G.cur.team.arm].mode.startsWith('target')){G.target=w;sfx.click();cam.held=150}else{const f=G.fighters.find(f=>!f.dead&&hypot(f.x-w.x,f.y-8-w.y)<26);if(f){f.sq=.7;sfx.squeak(FAM[f.fam].pitch*.6);say(f,'poke',1)}}}if(!pts.size)drag=null;else drag={k:'n'}};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('wheel',e=>{if(!G)return;e.preventDefault();cam.z=clamp(cam.z*(e.deltaY>0?.92:1.08),fitZ()*.9,2.6);cam.bz=cam.z;cam.held=200;clampCam()},{passive:false})}
/* ----- Affiche d’accueil ----- */
function homePos(){const land=VW>VH&&VH<=560;return land?{x:VW*.24,y:VH*.93,k:VH/84,land}:{x:VW*.5,y:VH*(VH<700?.6:.635),k:min(VW/62,VH/88),land}}
function homeTap(x,y){if(scr!=='home')return;const p=homePos();if(abs(x-p.x)<p.k*26&&y<p.y+20&&y>p.y-p.k*48){hero.s=pick([...SAY.poke,...SAY.start,...SAY.idle,...FAM.cornichon.start]);hero.st=0;hero.talk=70;hero.sq=1;sfx.squeak(1);speak(hero.s,'cornichon')}}
function drawHome(){mt++;const c=cx,sid=SEASONS[curSeason()].id,T=THEME[sid];c.setTransform(DPR,0,0,DPR,0,0);drawSky(c,VW,VH,sid,mt*.25,60,1,mt);const p=homePos(),gy=p.y;
 const F=SEASONS[curSeason()].fam;const pk=(x,f,k,face,ph)=>{const u=max(0,sin(mt*.021+ph));c.save();c.translate(x,gy+p.k*(SPR.mip[f]?6:13)-u*p.k*k*(SPR.mip[f]?9:17));drawFighter(c,{fam:f,k:p.k*k,face,t:mt,talk:u>.93,look:.3});c.restore()};
 const sp=p.land?p.k*24:min(VW*.38,p.k*26);pk(p.x-sp,F,.52,1,0);pk(p.x+sp,F,.52,-1,2.4);
 c.beginPath();c.moveTo(-9,VH+9);c.lineTo(-9,gy+8);const w=p.land?VW*.55:VW;for(let x=0;x<=w+20;x+=10)c.lineTo(x,gy+sin(x*.02)*7+(p.land?max(0,x-w*.72)**1.6*.05:0));c.lineTo(w+20,VH+9);c.closePath();c.fillStyle=T.dirt;if(TEX[sid]){const f=c.createPattern(TEX[sid],'repeat');f.setTransform(new DOMMatrix().scale(.5));c.fillStyle=f}c.fill();c.lineWidth=20;c.strokeStyle=T.top2;c.stroke();c.lineWidth=13;c.strokeStyle=T.top1;c.stroke();
 c.save();c.beginPath();c.rect(0,gy+26,p.land?0:VW,VH);c.clip();for(let i=0;i<(TEX[sid]?0:9);i++){c.fillStyle=i%2?T.dirt2:T.spot;c.beginPath();c.ellipse((i*97+40)%VW,gy+60+(i*67)%max(80,VH-gy),16,9,i,0,7);c.fill()}c.restore();
 hero.sq=(hero.sq||0)*.88;if(hero.talk>0)hero.talk--;hero.st++;c.save();c.translate(p.x,gy-p.k*8.5);drawFighter(c,{fam:'cornichon',k:p.k,t:mt,talk:hero.talk>0,look:sin(mt*.012)*.8,hat:S.hat,blink:mt%170<7,sq:hero.sq});c.scale(p.k,p.k);c.translate(9,-3);c.rotate(-.35+sin(mt*.05)*.05);c.scale(.8,.8);WD.moutarde(c);c.restore();
 c.save();c.translate(p.x,gy-p.k*8.5);if(!ITM.ok)sh(c,FAM.cornichon.c2,el(p.k*9.5,-p.k*1.5,p.k*2.7),p.k*1.2);c.restore();
 if(hero.st<150){const sG=G,oc={x:cam.x,z:cam.z};G={water:1e6,t:mt};cam.x=VW/2;cam.z=1;bubble(c,{f:{x:p.x+p.k*4,y:gy-p.k*39+74,r:9},s:hero.s,t:hero.st},1);G=sG;cam.x=oc.x;cam.z=oc.z}}
/* ----- Boucle ----- */
let lt=0,acc=0;
function frame(t){requestAnimationFrame(frame);const dt=min(100,t-lt);lt=t;music.tick();
 if(G){if(!G.paused){acc+=dt;let n=0;while(acc>=16.6&&n<5&&G){step();if(!G)break;camStep();acc-=16.6667;n++}if(n===5)acc=0}if(G)render()}
 else if(scr==='home'){acc+=dt;if(acc>15){acc=0;drawHome()}}}
cv=$('c');cx=cv.getContext('2d');resize();new ResizeObserver(resize).observe(cv);canvasInput();go('home');try{navigator.storage?.persist?.().catch(()=>{})}catch(e){}
requestAnimationFrame(frame);
document.fonts?.load?.('20px Chango').catch(()=>{});
/* Sauvegarde en ligne si le compte est joignable ; le jeu n’en dépend pas */
(async()=>{try{const[db,user]=await Promise.all([window.claude?.use?.('db'),window.claude?.use?.('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;const doc=db.doc('data/users/'+id+'/partie'),s=await doc.get();if(s.metadata?.fromCache)return;const o=s.exists?s.data():null;if(o&&o.v&&(o.rev||0)>S.rev){S=mix(JSON.parse(JSON.stringify(o)));try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(scr!=='game')go(scr)}cloud=doc;if(!o||(o.rev||0)<S.rev)save()}catch(e){}})();
