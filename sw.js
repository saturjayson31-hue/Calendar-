const C='class-schedule-7',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
// remove older versions so updates actually show
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('class')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 // keep the picture reader after its first download so it can work offline
 if(e.request.url.startsWith('https://cdn.jsdelivr.net/'))return e.respondWith(caches.open('ocr-1').then(async c=>{
  const hit=await c.match(e.request);if(hit)return hit;
  const r=await fetch(e.request);if(r.ok||r.type=='opaque')c.put(e.request,r.clone());return r}));
 e.respondWith(caches.open(C).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));
});
