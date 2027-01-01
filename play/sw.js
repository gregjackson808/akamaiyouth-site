// Keeps the game playable without internet. Newest version first; saved copy when offline.
const CACHE='toaster-1';
const FILES=['./','privacy.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','fonts/nunito-latin-wght-normal.woff2','fonts/nunito-latin-ext-wght-normal.woff2','fonts/baloo-2-latin-wght-normal.woff2','fonts/baloo-2-latin-ext-wght-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('toaster-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))));
});
