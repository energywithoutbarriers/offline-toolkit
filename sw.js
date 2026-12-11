'use strict';
const CACHE='ewb-toolkit-v0982-20261210-1';
const FILES=['index.html','app.js','translations.js','emergency.js','accessibility.js','readaloud.js','accessibility.css','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const scope=self.registration.scope;
const urls=FILES.map(p=>new URL(p,scope).href), entry=urls[0], root=new URL(scope);
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})))})()));
self.addEventListener('message',event=>{if(event.data?.type==='EWB_APPLY_UPDATE')event.waitUntil(self.skipWaiting())});
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const name of await caches.keys())if(name.startsWith('ewb-toolkit-')&&name!==CACHE)await caches.delete(name);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const req=event.request,url=new URL(req.url);if(req.method!=='GET'||url.origin!==root.origin||!url.pathname.startsWith(root.pathname))return;const isEntry=req.mode==='navigate'&&(url.pathname===root.pathname||url.pathname===new URL(entry).pathname);const canonical=urls.find(u=>new URL(u).pathname===url.pathname);if(!isEntry&&!canonical)return;event.respondWith((async()=>{const c=await caches.open(CACHE);return (await c.match(isEntry?entry:canonical))||fetch(req)})())});
