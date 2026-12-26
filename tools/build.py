"""Assemble le jeu. Depuis la racine : python3 tools/build.py
index.html      version installable (GitHub Pages)
sw.js           cache hors ligne, avec un numéro de version tiré du contenu
dist/claude.html version pour l'artefact Claude (sans service worker)"""
import base64,hashlib,os
b=lambda p:base64.b64encode(open('src/assets/'+p,'rb').read()).decode()
js='\n'.join(open('src/'+f+'.js').read() for f in('data','audio','draw','engine','ui'))
h=open('src/page.html').read().replace('@@JS@@',js)
for k,v in ({'ITEMS_JSON':open('src/assets/items.json').read(),'ITEMS':b('items.webp'),'OBJETS':b('objets.webp'),'CHANGO':b('fonts/chango.woff2'),'GRAND':b('fonts/grandstander.woff2')}|{'P_'+n.upper():b('perso_'+n+'.webp') for n in('cornichon','radis','tomate','champignon','oignon','olive')}|{k+'_'+s.upper():b(k.lower()+'_'+s+'.webp') for k in('BG','SOL') for s in('printemps','ete','automne','hiver')}|{'MATIERES':open('src/assets/matieres.css').read(),'HABILLAGE':open('src/habillage.css').read()}).items():h=h.replace('@@'+k+'@@',v)
SITE='''<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<link rel="icon" type="image/png" href="icons/icon-192.png">
<meta name="apple-mobile-web-app-title" content="Pickle Warz">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="mobile-web-app-capable" content="yes">
<meta name="theme-color" content="#f5b81c">'''
SW="<script>if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{})</script>"
site=h.replace('@@HEAD@@',SITE).replace('</body>',SW+'</body>')
open('index.html','w').write(site)
os.makedirs('dist',exist_ok=True);open('dist/claude.html','w').write(h.replace('@@HEAD@@','<link rel="artifact-thumbnail" href="thumb.png">'))
v=hashlib.sha1(site.encode()).hexdigest()[:10]
open('sw.js','w').write('''/* Écrit par tools/build.py : ne pas modifier à la main */
const V='cornichons-%s',F=['./','manifest.webmanifest','icons/apple-touch-icon.png','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('cornichons-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(async c=>await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await c.match('./'):null)||fetch(e.request)))});
'''%v)
print(len(site),v)
