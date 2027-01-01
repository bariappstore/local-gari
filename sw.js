// নেট থাকলে নতুন পেজ, না থাকলে সংরক্ষিত পেজ
const C="local-gari-1";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","manifest.webmanifest","icon-192.png","icon-512.png"])))});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||e.request.url.includes("goatcounter.com"))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==="opaque"){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r})
 .catch(()=>caches.match(e.request,{ignoreSearch:e.request.mode==="navigate"})))});
