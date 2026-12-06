// Réseau d'abord (pour recevoir les mises à jour), copie locale hors connexion.
const CACHE="diapolofx";
const FICHIERS=["./","index.html","manifest.webmanifest","icone-192.png","icone-512.png","icone-180.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS)));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);if(e.request.method!=="GET"||(u.origin!==location.origin&&!e.request.url.startsWith("https://www.gstatic.com/firebasejs/")))return;
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok){const copie=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copie))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))));
});
