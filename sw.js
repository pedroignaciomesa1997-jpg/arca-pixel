/* guarda en el dispositivo las imagenes y scripts (tienen nombre por contenido) para que abra rapido;
   el juego igual exige conexion para jugar */
const V='arca-fd7930d16c',FILES=["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./ship-45f2167c.js", "./g01-a598029c.js", "./avgem-2449fb15.js", "./decoimg-bb556ac7.js", "./g05-c4643ee6.js", "./g06-912a8e9c.js", "./g07-305908b5.js", "./g08-903d3f4a.js", "./g09-78abaa41.js", "./texdata-5e81c955.js", "./g11-88990a24.js", "./uiimg-a9c9860b.js", "./g13-16644c65.js", "./imgspr-92572da6.json", "./spr-7806306e.webp", "./spr-72f6f4c2.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(/-[0-9a-f]{8}\.(js|json|webp)$/.test(u.pathname)){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const cl=res.clone();caches.open(V).then(c=>c.put(e.request,cl));return res})));return}
 e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
