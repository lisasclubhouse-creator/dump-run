const CACHE='dump-run-v3';
const FILES=['./','./index.html','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(FILES);await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)));await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 if(event.request.mode==='navigate'||event.request.url.endsWith('/index.html')){
  event.respondWith((async()=>{try{const fresh=await fetch(event.request,{cache:'no-store'});const cache=await caches.open(CACHE);cache.put(event.request,fresh.clone());return fresh}catch(error){return (await caches.match(event.request))||caches.match('./index.html')}})());
 }else{
  event.respondWith(caches.match(event.request).then(hit=>hit||fetch(event.request)));
 }
});