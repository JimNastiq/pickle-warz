/* ---------- Données du jeu ---------- */
let G=null;
const INK='#1c2a14';
const FAM={
 cornichon:{n:'Cornichons',c:'#93a52a',c2:'#6b7a1c',pitch:1.75,rate:1.25,start:['Je suis aigre, et je suis prêt.','Un cornichon, ça ne recule pas. Ça roule.','Poussez-vous, je vais croquer.']},
 radis:{n:'Radis',c:'#e8437c',c2:'#a82750',pitch:2,rate:1.4,start:['J’ai plus un radis, mais j’ai des munitions !','Ça va piquer un peu.','Je sors de terre pour ça, moi ?']},
 tomate:{n:'Tomates cerises',c:'#e8402c',c2:'#a92a18',pitch:1.45,rate:1.2,start:['Je vois rouge !','Fruit ou légume, je t’écrase pareil.','Attention, je suis bien mûre.']},
 champignon:{n:'Champignons',c:'#b5713c',c2:'#c9a873',pitch:.55,rate:.95,start:['Moi je pousse, toi tu tombes.','J’ai le pied ferme.','Je suis comestible, mais pas gentil.']},
 oignon:{n:'Oignons grelots',c:'#f4ecd6',c2:'#dcd2a4',pitch:1.15,rate:1.1,start:['Prépare tes mouchoirs.','Je vais te faire pleurer, mon grand.','J’ai plusieurs couches de rancune.']},
 olive:{n:'Olives',c:'#a3a53a',c2:'#76791f',pitch:.85,rate:1.15,start:['Dénoyautée, donc sans cœur.','Ça va baigner dans l’huile.','L’apéro commence.']}
};
const SAY={
 start:['C’est à bibi !','On va mettre du croquant.','Chaud devant !','Regardez bien, ça va être nul.','J’ai un plan. Il est mauvais.'],
 fire:['Avale ça !','Cadeau de la maison !','Dégustation gratuite !','Service en salle !','Bon appétit !','C’est tata qui régale !'],
 hurt:['Aïe, ma peau !','Ouille, mon peps !','C’est pas dans la recette, ça !','Je vais le dire au chef !','Mais ça va pas, non ?'],
 miss:['J’ai visé à côté exprès.','C’est la faute du vent.','Qui a bougé la planète ?','C’était un tir d’avertissement.','On ne dit rien à personne.'],
 good:['Et paf, dans la sauce !','Ça, c’est du fait maison !','Encore une part ?','Trois étoiles au guide !'],
 kill:['Et un de plus en bocal !','Il était périmé, de toute façon.','Au rayon frais, et que ça saute !'],
 friend:['Hé ! Même équipe, patate !','Traître ! Vinaigrier !','Mais t’es de quel côté ?'],
 self:['Personne n’a rien vu.','Je me suis assaisonné tout seul.','C’était prévu. Non.'],
 die:['Dites à maman que j’étais bio…','Je finis en garniture…','Gardez-moi au frais…','J’avais une date limite…','Adieu, monde de croque-monsieur…'],
 drown:['Glou glou glou…','Pas le vinaigre, j’en viens !','Je sais pas naaager !'],
 idle:['Tu digères ou tu joues ?','On va périmer, là.','Allô ? Y a quelqu’un ?','Je prends racine, moi.'],
 win:['À table !','Et c’est nous les plus croquants !','Champagne ! Enfin, vinaigre !'],
 stink:['Mais ça pue !','Qui a ouvert le frigo ?','Je vais tourner de l’œil !'],
 crate:['Oh, un colis !','C’est pour moi ? Fallait pas !','J’avais rien commandé, mais merci.'],
 mine:['Y a un truc qui fait bip.','Oh non. Un oursin.'],
 poke:['Eh, ça chatouille !','Bas les pattes !','Je suis pas une garniture !','Lave-toi les mains d’abord !','Tu veux ma photo ?','Encore une fois et je mords.']
};
/* mode : charge | tap | target | jet     am : munitions de base     pr : prix à l’Épicerie */
const ARMS=[
 {id:'moutarde',n:'Lance-moutarde',d:'Part droit, dérive avec le vent, explose au contact.',mode:'charge',am:1/0,pr:0},
 {id:'grenade',n:'Oignon minuteur',d:'Rebondit puis explose. Règle le délai avec le chrono.',mode:'charge',am:1/0,pr:0,fuse:1},
 {id:'pois',n:'Fusil à pois chiches',d:'Deux tirs directs, sans vent.',mode:'tap',am:1/0,pr:0},
 {id:'baguette',n:'Baguette de la veille',d:'Au corps à corps. Envoie très loin.',mode:'tap',am:1/0,pr:0},
 {id:'planche',n:'Planche à découper',d:'Un pont ou un abri. Haut et bas pour la tourner. Ne finit pas le tour.',mode:'target',am:2,pr:0,free:1},
 {id:'camembert',n:'Camembert oublié',d:'Pose-le et cours. Grosse explosion, odeur tenace.',mode:'tap',am:1,pr:60},
 {id:'petitspois',n:'Boîte de petits pois',d:'S’ouvre en cinq petites bombes.',mode:'charge',am:2,pr:70,fuse:1},
 {id:'meule',n:'Meule de Comté',d:'Roule sur le terrain et explose sur le premier venu.',mode:'charge',am:2,pr:80},
 {id:'oie',n:'Oie de garde',d:'Marche toute seule en râlant. Retouche FEU pour l’exploser.',mode:'tap',am:1,pr:100},
 {id:'chantilly',n:'Siphon à chantilly',d:'Vole avec Saut ou Haut. Ne finit pas le tour.',mode:'jet',am:1,pr:90,free:1},
 {id:'bocal',n:'Téléport-bocal',d:'Touche la carte, tu y es.',mode:'target',am:1,pr:80},
 {id:'tirebouchon',n:'Tire-bouchon',d:'Traverse la terre et explose au bout.',mode:'charge',am:1,pr:110},
 {id:'accordeon',n:'Accordéon de tonton',d:'Peu de dégâts, mais tout le monde s’envole.',mode:'tap',am:2,pr:90},
 {id:'fondue',n:'Fondue volante',d:'Du fromage brûlant partout, poussé par le vent.',mode:'charge',am:1,pr:140},
 {id:'frelon',n:'Frelon rancunier',d:'Touche une cible, il la poursuit.',mode:'targetcharge',am:1,pr:150},
 {id:'petanque',n:'Livraison de pétanque',d:'Un pigeon lâche cinq boules sur la cible.',mode:'target',am:1,pr:160},
 {id:'goutte',n:'Goutte de vinaigre',d:'Rend 40 points de vie et enlève l’odeur.',mode:'tap',am:1,pr:120},
 {id:'pasteque',n:'Pastèque à pépins',d:'Explose, puis ses tranches aussi.',mode:'charge',am:1,pr:0,boss:0,fuse:1},
 {id:'frigo',n:'Frigo de Mamie',d:'Tombe du ciel et rebondit jusqu’en bas.',mode:'target',am:1,pr:0,boss:1},
 {id:'cocotte',n:'La Sainte Cocotte',d:'Elle siffle. Éloigne-toi.',mode:'charge',am:1,pr:0,boss:2}
];
const ARM=Object.fromEntries(ARMS.map(a=>[a.id,a]));
const SEASONS=[
 {id:'printemps',n:'Printemps',lieu:'Le potager',fam:'radis',boss:'Colonel Radis Noir',gift:'pasteque',
  lv:[
   {n:'Premier croc',t:'Deux radis pas bien réveillés. Parfait pour s’échauffer.',shape:'collines',foes:2,hp:60,ai:1,wind:.25,mines:0},
   {n:'Le rang de salades',t:'Le vent se lève sur les laitues.',shape:'collines',foes:3,hp:70,ai:1,wind:.6,mines:2},
   {n:'Les deux buttes',t:'Un fossé de vinaigre vous sépare.',shape:'canyon',foes:3,hp:80,ai:2,wind:.7,mines:2},
   {n:'Colis du matin',t:'Le facteur passe à chaque tour.',shape:'iles',foes:4,hp:70,ai:2,wind:.7,mines:3,mod:'colis'},
   {n:'Colonel Radis Noir',t:'Il est gros, il est noir, il pique.',shape:'plateau',foes:2,hp:70,ai:2,wind:.8,mines:3,boss:170}]},
 {id:'ete',n:'Été',lieu:'Le barbecue',fam:'tomate',boss:'La Grosse Farcie',gift:'frigo',
  lv:[
   {n:'Sable dans le maillot',t:'Des dunes, du soleil et des tomates fâchées.',shape:'collines',foes:3,hp:85,ai:2,wind:.8,mines:3},
   {n:'Plage aux oursins',t:'Regarde où tu mets les pieds.',shape:'plateau',foes:3,hp:90,ai:3,wind:.6,mines:12,mod:'oursins'},
   {n:'L’archipel',t:'De petites îles et un long plongeon.',shape:'iles',foes:4,hp:85,ai:3,wind:1,mines:2},
   {n:'Marée de vinaigre',t:'Ça monte à chaque tour. Grimpe.',shape:'pic',foes:4,hp:90,ai:3,wind:.8,mines:2,mod:'maree'},
   {n:'La Grosse Farcie',t:'Farcie à quoi ? Personne n’ose demander.',shape:'canyon',foes:3,hp:85,ai:3,wind:1,mines:4,boss:220}]},
 {id:'automne',n:'Automne',lieu:'Le sous-bois',fam:'champignon',boss:'Maître Cèpe',gift:'cocotte',
  lv:[
   {n:'Tapis de feuilles',t:'Ils sont bien cachés, ils ont le temps.',shape:'collines',foes:4,hp:100,ai:3,wind:1,mines:4},
   {n:'La cave à champignons',t:'Un plafond, pas de ciel. Oublie la pétanque.',shape:'cave',foes:4,hp:95,ai:3,wind:.3,mines:4},
   {n:'Champignons légers',t:'La gravité a mangé quelque chose de bizarre.',shape:'iles',foes:4,hp:100,ai:4,wind:.7,mines:3,mod:'lune'},
   {n:'Tempête de feuilles',t:'Vent à décorner les escargots.',shape:'canyon',foes:4,hp:105,ai:4,wind:1.8,mines:4,mod:'tempete'},
   {n:'Maître Cèpe',t:'Quatre cents ans de rancune et un chapeau.',shape:'pic',foes:3,hp:100,ai:4,wind:1,mines:5,boss:270}]},
 {id:'hiver',n:'Hiver',lieu:'Le chalet à fondue',fam:'oignon',boss:'Mamie Oignon',gift:null,
  lv:[
   {n:'Première neige',t:'Ça glisse, et ils adorent ça.',shape:'collines',foes:4,hp:110,ai:4,wind:1,mines:4,mod:'glace'},
   {n:'Le glacier',t:'Une cave gelée pleine d’oignons.',shape:'cave',foes:4,hp:110,ai:4,wind:.4,mines:6,mod:'glace'},
   {n:'Blizzard',t:'Le vent change d’avis à chaque tour.',shape:'iles',foes:4,hp:115,ai:4,wind:1.9,mines:3,mod:'tempete'},
   {n:'Fonte des neiges',t:'Le vinaigre monte et la pente glisse.',shape:'pic',foes:4,hp:115,ai:5,wind:1.1,mines:4,mod:'maree'},
   {n:'Mamie Oignon',t:'Elle a fait pleurer trois générations.',shape:'plateau',foes:4,hp:110,ai:5,wind:1.1,mines:6,boss:320}]}
];
const MODN={colis:'Colis à chaque tour',oursins:'Oursins partout',maree:'Le vinaigre monte',lune:'Gravité légère',tempete:'Vent violent',glace:'Sol glissant'};
const THEME={
 printemps:{sky:['#6cc6ee','#e6f7c4'],hill:['#b4dd96','#86c46c'],dirt:'#7d5230',dirt2:'#54361f',spot:'#9b6b40',top1:'#8fb83c',top2:'#5b7d24',sun:'#fff6c0',tree:'boule'},
 ete:{sky:['#2aaee6','#ffe9a8'],hill:['#f8dc98','#efc068'],dirt:'#dca052',dirt2:'#bd7d34',spot:'#eebb72',top1:'#ffe7a6',top2:'#f0c25e',sun:'#fffbe0',tree:'parasol'},
 automne:{sky:['#f0884a','#ffe2a2'],hill:['#dd8a4c','#b9602f'],dirt:'#6b3f2c',dirt2:'#4e2a1d',spot:'#87543c',top1:'#e79530',top2:'#b8611c',sun:'#fff0b8',tree:'champi'},
 hiver:{sky:['#5f86cf','#e4eefb'],hill:['#c4d6f0','#9cb8e0'],dirt:'#5c6d92',dirt2:'#445375',spot:'#7587ad',top1:'#ffffff',top2:'#c9dcf6',sun:'#ffffff',tree:'sapin'}
};
const NAMES={
 cornichon:['Jean-Cornichon','Kévin Croquant','Aigrette','Malossol'],
 radis:['Rosette','Radis Man','Piquette','Gégé la Fane','Racine'],
 tomate:['Ketchupette','Pelée','Marmande','Coulis','Cerisette'],
 champignon:['Girolle','Spore-tif','Morille','Pied-Bleu','Truffo'],
 oignon:['Échalas','Larmichette','Grelot','Pelure','Ciboule'],
 olive:['Tapenade','Noyau Dur','Huguette','Picholine','Martini']
};
const HATS=[{id:'',n:'Rien',pr:0},{id:'beret',n:'Béret',pr:0},{id:'toque',n:'Toque',pr:40},{id:'bandeau',n:'Bandeau',pr:40},{id:'bonnet',n:'Bonnet',pr:60},{id:'casserole',n:'Casserole',pr:80},{id:'couronne',n:'Couronne',pr:250}];
/* ---------- Petits outils ---------- */
const {sin,cos,PI,hypot,min,max,abs,floor,ceil,round,atan2,sign}=Math;
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const pick=a=>a[floor(Math.random()*a.length)];
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function seeded(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* ---------- Sauvegarde ---------- */
const KEY='cornichons-v1';
const fresh=()=>({v:1,rev:0,pep:40,win:{},own:{},hp:0,hats:['','beret'],hat:'beret',team:'Les Croquants',names:[...NAMES.cornichon],opt:{sfx:1,mus:1,voice:'fr'},seen:0});
let S=fresh(),cloud=null;
const mix=o=>({...fresh(),...o,opt:{...fresh().opt,...(o.opt||{})}});
try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&o.v)S=mix(o)}catch(e){}
function save(){S.rev++;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
 if(cloud){clearTimeout(save.t);save.t=setTimeout(()=>cloud.set(JSON.parse(JSON.stringify(S))).catch(()=>{}),800)}}
/* Match en cours : écrit au début de chaque tour */
const MK='cornichons-match';
const matchGet=()=>{try{const m=JSON.parse(localStorage.getItem(MK));return m&&m.v===1&&m.cfg?m:null}catch(e){return null}};
const matchDel=()=>{try{localStorage.removeItem(MK)}catch(e){}};
/* Code de sauvegarde : tout ce qui entre est revérifié champ par champ */
function clean(o){const f=fresh(),n=(v,a,b,d)=>Number.isFinite(+v)?min(b,max(a,floor(+v))):d,t=(v,l,d)=>typeof v==='string'&&v.trim()?v.trim().slice(0,l):d;
 f.pep=n(o.pep,0,999999,40);f.hp=n(o.hp,0,5,0);f.seen=1;f.rev=n(o.rev,0,1e9,0);
 for(const k in o.win||{})if(/^[0-3]-[0-4]$/.test(k))f.win[k]=n(o.win[k],1,3,1);
 for(const a of ARMS)if(o.own&&o.own[a.id])f.own[a.id]=n(o.own[a.id],1,3,1);
 f.hats=HATS.map(h=>h.id).filter(h=>f.hats.includes(h)||(Array.isArray(o.hats)&&o.hats.includes(h)));f.hat=f.hats.includes(o.hat)?o.hat:'beret';
 f.team=t(o.team,18,f.team);f.names=f.names.map((d,i)=>t(o.names&&o.names[i],14,d));return f}
const saveCode=()=>{const{pep,hp,win,own,hats,hat,team,names,rev}=S,b=new TextEncoder().encode(JSON.stringify({pep,hp,win,own,hats,hat,team,names,rev}));return'CORNI1.'+btoa(String.fromCharCode(...b))};
function readCode(s){s=String(s).replace(/\s/g,'');if(!s.startsWith('CORNI1.'))return null;try{return clean(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.slice(7)),c=>c.charCodeAt(0)))))}catch(e){return null}}
const stars=()=>Object.values(S.win).reduce((a,b)=>a+b,0);
const armLv=id=>{const a=ARM[id];return a.pr===0&&a.boss===undefined?1:(S.own[id]||0)};
