const CACHE='ewb-toolkit-v1';
const FILES=['./index.html','./app.js','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
const entry=new URL('./index.html',self.registration.scope).href;
self.addEventListener('install',event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(FILES.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})));await self.skipWaiting();})());});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const key of await caches.keys()){if(key.startsWith('ewb-toolkit-')&&key!==CACHE)await caches.delete(key);}await self.clients.claim();})());});
self.addEventListener('fetch',event=>{const req=event.request;const url=new URL(req.url);if(req.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 if(req.mode==='navigate'){const root=new URL(self.registration.scope);if(url.pathname===root.pathname||url.pathname===new URL(entry).pathname){event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(entry))||fetch(req);})());}return;}
 if(FILES.some(path=>new URL(path,self.registration.scope).href===url.href)){event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(req))||fetch(req);})());}
});