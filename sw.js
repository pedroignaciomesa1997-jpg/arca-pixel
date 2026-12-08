/* guarda en el dispositivo las imagenes y scripts (tienen nombre por contenido) para que abra rapido;
   el juego igual exige conexion para jugar */
const V='arca-7467ed6a27',FILES=["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./g00-125f0077.js", "./avgem-2449fb15.js", "./decoimg-bb556ac7.js", "./g04-c4643ee6.js", "./g05-0e55e155.js", "./g06-78abaa41.js", "./texdata-5e81c955.js", "./uiimg-a9c9860b.js", "./g09-16644c65.js", "./imgspr-ac589778.json", "./spr-54f302f8.webp", "./spr-593dc7da.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(/-[0-9a-f]{8}\.(js|json|webp)$/.test(u.pathname)){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const cl=res.clone();caches.open(V).then(c=>c.put(e.request,cl));return res})));return}
 e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
