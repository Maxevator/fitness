'use strict';
const CACHE='formhub-v1',PREFIX='formhub-';
const ROOT=['./','./index.html','./hub.css','./hub.js','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
const MODULE=['./calisthenics/','./calisthenics/index.html','./calisthenics/style.css','./calisthenics/data.js','./calisthenics/app.js','./calisthenics/manifest.webmanifest','./calisthenics/icon.svg','./calisthenics/icon-192.png','./calisthenics/icon-512.png','./calisthenics/apple-touch-icon.png'];
async function fill(){const c=await caches.open(CACHE);await c.addAll(ROOT);const results=await Promise.allSettled(MODULE.map(path=>c.add(path)));return results.every(r=>r.status==='fulfilled')}
self.addEventListener('install',e=>e.waitUntil(fill().then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data?.type==='PREPARE_OFFLINE')e.waitUntil(fill().then(ready=>e.ports[0]?.postMessage({ready})).catch(()=>e.ports[0]?.postMessage({ready:false})))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const url=new URL(e.request.url),scope=new URL(self.registration.scope);if(url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
e.respondWith((async()=>{const cache=await caches.open(CACHE);try{const r=await fetch(e.request);if(r.ok)await cache.put(e.request,r.clone());return r}catch{const hit=await cache.match(e.request);if(hit)return hit;if(e.request.mode==='navigate'){const relative=url.pathname.slice(scope.pathname.length);if(relative===''||relative==='index.html')return await cache.match('./index.html')||Response.error();if(relative==='calisthenics'||relative==='calisthenics/'||relative==='calisthenics/index.html')return await cache.match('./calisthenics/index.html')||Response.error()}return Response.error()}})());
});
