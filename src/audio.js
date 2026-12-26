/* ---------- Sons : tout est synthétisé, rien à télécharger ---------- */
let AC=null,master,musG,noiseBuf,windG,windF;
function audioOn(){
 if(!AC){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
  AC=new A();const comp=AC.createDynamicsCompressor();comp.connect(AC.destination);
  master=AC.createGain();master.connect(comp);musG=AC.createGain();musG.connect(comp);
  noiseBuf=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const s=AC.createBufferSource();s.buffer=noiseBuf;s.loop=true;windF=AC.createBiquadFilter();windF.type='bandpass';windF.frequency.value=400;windF.Q.value=1.2;windG=AC.createGain();windG.gain.value=0;s.connect(windF).connect(windG).connect(master);s.start();
  volumes();music.next=AC.currentTime+.2}
 if(AC.state!=='running')AC.resume().catch(()=>{})}
function volumes(){if(!AC)return;master.gain.value=S.opt.sfx?.8:0;musG.gain.setTargetAtTime(S.opt.mus?(G&&!G.demo?.16:.34):0,AC.currentTime,.4)}
function tone(f,d,{t='sine',to=f,v=.3,at=0,a=.005,vib=0,out}={}){if(!AC)return;const s=AC.currentTime+at,o=AC.createOscillator(),g=AC.createGain();
 o.type=t;o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(max(20,to),s+d);
 if(vib){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=vib;lg.gain.value=f*.05;l.connect(lg).connect(o.frequency);l.start(s);l.stop(s+d)}
 g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+a);g.gain.exponentialRampToValueAtTime(.0008,s+d);o.connect(g).connect(out||master);o.start(s);o.stop(s+d+.02)}
function noise(d,{f=1000,to=f,q=.8,v=.4,at=0,type='lowpass',a=.003}={}){if(!AC)return;const s=AC.currentTime+at,b=AC.createBufferSource(),g=AC.createGain(),k=AC.createBiquadFilter();
 b.buffer=noiseBuf;b.loop=true;k.type=type;k.Q.value=q;k.frequency.setValueAtTime(f,s);k.frequency.exponentialRampToValueAtTime(max(30,to),s+d);
 g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+a);g.gain.exponentialRampToValueAtTime(.0008,s+d);b.connect(k).connect(g).connect(master);b.start(s,rnd(1.5));b.stop(s+d+.02)}
const sfx={
 boom(k=1){noise(.5+.5*k,{f:1800,to:60,v:.9});tone(130,.5+.3*k,{to:28,v:.9});noise(.12,{f:5000,v:.35,type:'highpass'});if(k>.9){for(let i=0;i<5;i++)noise(.12,{f:900,to:300,v:.18,at:.35+i*.11+rnd(.05)})}},
 small(){noise(.25,{f:1500,to:120,v:.5});tone(180,.2,{to:50,v:.4})},
 fire(){tone(300,.18,{to:90,t:'square',v:.12});noise(.35,{f:700,to:2600,type:'bandpass',v:.35})},
 throw(){noise(.2,{f:500,to:2400,type:'bandpass',q:2,v:.35})},
 pois(){noise(.12,{f:4500,to:400,v:.8});tone(220,.1,{to:60,t:'square',v:.25})},
 bonk(){tone(520,.22,{to:140,t:'triangle',v:.7});noise(.06,{f:2500,v:.6});tone(900,.35,{to:300,v:.12,at:.08,vib:14})},
 hop(){tone(320,.14,{to:640,v:.18})},boing(v=.18){tone(180,.24,{to:420,t:'triangle',v,vib:18})},
 step(){noise(.04,{f:rnd(700,1100),type:'bandpass',q:3,v:.16})},
 plouf(){noise(.5,{f:2600,to:300,type:'bandpass',v:.6});tone(500,.25,{to:120,v:.3});for(let i=0;i<5;i++)tone(rnd(300,700),.08,{to:rnd(700,1200),v:.12,at:.35+i*.09})},
 prout(){if(!AC)return;const s=AC.currentTime,o=AC.createOscillator(),g=AC.createGain(),l=AC.createOscillator(),lg=AC.createGain(),k=AC.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(95,s);o.frequency.linearRampToValueAtTime(58,s+.5);o.frequency.linearRampToValueAtTime(120,s+.75);l.type='square';l.frequency.setValueAtTime(34,s);l.frequency.linearRampToValueAtTime(19,s+.7);lg.gain.value=.3;k.type='lowpass';k.frequency.value=650;g.gain.setValueAtTime(.45,s);g.gain.linearRampToValueAtTime(0,s+.8);l.connect(lg).connect(g.gain);o.connect(k).connect(g).connect(master);o.start(s);l.start(s);o.stop(s+.85);l.stop(s+.85)},
 honk(){for(const f of[310,465])tone(f*rnd(.95,1.08),.17,{to:f*.8,t:'sawtooth',v:.16});noise(.1,{f:1200,type:'bandpass',q:5,v:.2})},
 tick(){tone(1500,.03,{t:'square',v:.07})},bip(){tone(1900,.07,{t:'square',v:.12})},
 kettle(){tone(1700,1.1,{to:2500,v:.2,vib:28,a:.3});noise(1.1,{f:4000,type:'highpass',v:.12,a:.4})},
 accordeon(){[220,277,330,440,554].forEach(f=>{tone(f,1,{t:'sawtooth',v:.08,vib:6,a:.05});tone(f*1.01,1,{t:'square',v:.05,a:.05})});noise(.6,{f:300,to:1500,type:'bandpass',v:.4})},
 jar(){tone(1400,.3,{v:.25});tone(2350,.4,{v:.15});noise(.05,{f:3000,v:.4});tone(260,.1,{to:700,v:.4,at:.12})},
 crate(){tone(660,.1,{t:'triangle',v:.3});tone(880,.1,{t:'triangle',v:.3,at:.09});tone(1320,.2,{t:'triangle',v:.3,at:.18})},
 coin(){tone(1250,.07,{t:'square',v:.1});tone(1900,.2,{t:'square',v:.1,at:.07})},
 click(){tone(700,.05,{to:420,t:'triangle',v:.25})},no(){tone(170,.18,{t:'square',v:.12});tone(130,.22,{t:'square',v:.12,at:.12})},
 whistle(){tone(2100,1,{to:500,v:.13})},drill(){tone(rnd(100,140),.08,{t:'sawtooth',v:.16});noise(.07,{f:900,v:.2})},
 jet(){noise(.12,{f:2600,type:'bandpass',v:.2})},buzz(){tone(rnd(190,230),.1,{t:'sawtooth',v:.09})},
 tele(){tone(300,.4,{to:1800,v:.2,vib:20});tone(1800,.4,{to:300,v:.2,at:.4,vib:20})},heal(){[523,659,784,1046].forEach((f,i)=>tone(f,.25,{t:'triangle',v:.22,at:i*.08}))},
 coo(){for(let i=0;i<3;i++)tone(430,.16,{to:330,v:.2,at:i*.2,vib:24})},clang(){tone(310,.5,{t:'square',v:.2,to:290});tone(777,.5,{t:'triangle',v:.25});noise(.2,{f:3000,v:.5})},
 squeak(p=1){tone(500*p,.12,{to:900*p,t:'triangle',v:.2});tone(900*p,.12,{to:450*p,t:'triangle',v:.18,at:.1})},
 win(){[523,659,784,659,784,1046].forEach((f,i)=>{tone(f,.28,{t:'sawtooth',v:.1,at:i*.13});tone(f/2,.28,{t:'triangle',v:.2,at:i*.13})})},
 lose(){[392,370,349,330].forEach((f,i)=>tone(f,i===3?1.1:.32,{t:'sawtooth',v:.13,at:i*.33,vib:i===3?5:0}))}
};
/* Voix : synthèse vocale française du téléphone, sinon charabia */
let frVoice=null;const canTalk='speechSynthesis'in window;
function voices(){if(!canTalk)return;try{const l=speechSynthesis.getVoices().filter(v=>/^fr/i.test(v.lang));frVoice=l.find(v=>v.localService&&/FR/i.test(v.lang))||l.find(v=>v.localService)||l[0]||null}catch(e){}}
if(canTalk){voices();try{speechSynthesis.addEventListener('voiceschanged',voices)}catch(e){}}
function charabia(txt,p){if(!AC)return 0;const n=clamp(round(txt.length/3.4),2,11);let at=0;
 for(let i=0;i<n;i++){const d=rnd(.06,.13),f=230*p*rnd(.8,1.35)*(i===n-1?1.25:1),s=AC.currentTime+at,o=AC.createOscillator(),g=AC.createGain();
  o.type='sawtooth';o.frequency.setValueAtTime(f,s);o.frequency.linearRampToValueAtTime(f*rnd(.8,1.3),s+d);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.5,s+.015);g.gain.linearRampToValueAtTime(0,s+d);
  const[a,b]=pick([[750,1250],[400,2000],[300,2300],[450,900],[350,750]]);for(const F of[a,b]){const k=AC.createBiquadFilter();k.type='bandpass';k.frequency.value=F*(.75+p*.3);k.Q.value=6;o.connect(k).connect(g)}
  g.connect(master);o.start(s);o.stop(s+d+.02);at+=d*rnd(.85,1.25)}return at}
function speak(txt,fam,boss){if(!S.opt.sfx||S.opt.voice==='off')return;const F=FAM[fam];const p=boss?.3:F.pitch;
 if(S.opt.voice==='fr'&&frVoice){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt.replace(/…/g,'.'));u.voice=frVoice;u.lang=frVoice.lang;u.pitch=clamp(p,.1,2);u.rate=boss?.85:F.rate;speechSynthesis.speak(u);return}catch(e){}}
 charabia(txt,max(.45,p))}
/* Petite valse musette originale */
const music={next:0,bar:0,season:0,
 tick(){if(!AC||!S.opt.mus||document.hidden){if(AC)music.next=max(music.next,AC.currentTime+.1);return}
  while(music.next<AC.currentTime+.35){music.play(music.bar++,music.next-AC.currentTime);music.next+=1.02}},
 play(b,at){const pr=[[45,0],[45,0],[50,0],[45,0],[52,1],[52,1],[45,0],[45,0],[50,0],[43,1],[48,1],[41,1],[50,0],[52,1],[45,0],[45,0]][b%16];
  const hz=m=>440*2**((m-69)/12),[r,maj]=pr,ch=[r+12,r+12+(maj?4:3),r+19],q=.34;
  tone(hz(b%2?r+7-12:r),.45,{t:'triangle',v:.5,at,out:musG});
  for(const k of[1,2])for(const n of ch){tone(hz(n),.16,{t:'sawtooth',v:.07,at:at+k*q,a:.01,out:musG})}
  if(b%32>=16&&b%32<18)return;
  const R=seeded(7+(b%8)*13+(b%32>=16?99:0)),sc=[...ch.map(n=>n+12),ch[0]+24,ch[1]+24],pat=pick2(R,[[0,1,2],[0,.5,1,1.5,2],[0,1.5,2],[0,.5,1,2],[0]]);
  let i=floor(R()*5);for(const x of pat){i=clamp(i+(R()<.5?-1:1),0,4);const n=sc[i]+(x%1&&R()<.4?1:0),d=pat.length===1?.95:.32;for(const det of[1,1.006,.994])tone(hz(n)*det,d,{t:'square',v:.045,at:at+x*q,a:.02,vib:5.5,out:musG})}}};
const pick2=(R,a)=>a[floor(R()*a.length)];
let ambT=0;
function ambience(sid,wind){if(!AC)return;windG.gain.setTargetAtTime(min(.16,abs(wind)*.09),AC.currentTime,.5);windF.frequency.setTargetAtTime(300+abs(wind)*350,AC.currentTime,.8);
 if(--ambT>0)return;
 if(sid==='printemps'){const f=rnd(2200,3600);for(let i=0;i<floor(rnd(2,6));i++)tone(f,.07,{to:f*rnd(.8,1.35),v:.035,at:i*.1});ambT=rnd(60,220)}
 else if(sid==='ete'){for(let i=0;i<14;i++)noise(.05,{f:5200,type:'bandpass',q:9,v:.05,at:i*.07});ambT=rnd(70,130)}
 else if(sid==='automne'){tone(390,.3,{to:340,v:.05});tone(370,.5,{to:300,v:.05,at:.45});ambT=rnd(260,600)}
 else{tone(rnd(1800,2600),.5,{v:.02});ambT=rnd(150,400)}}
