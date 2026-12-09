// LASTREP offline cache: bump VERSION after editing files
const VERSION='lastrep-v2',FILES=['./','index.html','exercises.json','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const c=res.clone();if(res.ok&&new URL(e.request.url).origin===location.origin)caches.open(VERSION).then(x=>x.put(e.request,c));return res}).catch(()=>caches.match('index.html'))))});
