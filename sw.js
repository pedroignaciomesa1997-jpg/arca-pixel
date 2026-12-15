/* guarda en el dispositivo las imagenes y scripts (tienen nombre por contenido) para que abra rapido;
   el juego igual exige conexion para jugar */
const V='arca-23258f50ff',FILES=["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./g00-6494a2ac.js", "./avgem-2449fb15.js", "./decoimg-bb556ac7.js", "./g03-e4ecab26.js", "./g04-c2dd4efb.js", "./g05-0341e29d.js", "./g06-f07769e5.js", "./g07-4b8a099d.js", "./g08-c0a424c7.js", "./texdata-5e81c955.js", "./g10-d91e29e9.js", "./uiimg-a9c9860b.js", "./g12-711db173.js", "./boost-0b56099f.js", "./weather-d6dfb214.js", "./anim50-bf01bda5.js", "./persp-cb2a2f1a.js", "./menutex-0b927b84.js", "./brand-6c03a223.js", "./snork-decb0c20.js", "./desk-5ddb7514.js", "./outfit-549a7dcf.js", "./pdolldata-f8affb45.js", "./pdoll-7f167bad.js", "./terwx-ddf7cd58.js", "./imgspr-92572da6.json", "./spr-7806306e.webp", "./spr-72f6f4c2.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(/-[0-9a-f]{8}\.(js|json|webp)$/.test(u.pathname)){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const cl=res.clone();caches.open(V).then(c=>c.put(e.request,cl));return res})));return}
 e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
