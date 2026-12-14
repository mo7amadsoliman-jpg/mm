const C='mashhad-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./index.html'])))});
self.addEventListener('activate',e=>self.clients.claim());
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.endsWith('.html'))return;
  e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
});
