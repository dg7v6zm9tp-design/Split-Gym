const V='split-v6',FILES=['./','./index.html','./manifest.webmanifest','./app-icon-180.png','./app-icon-192.png','./app-icon-512.png','./fonts/fonts.css','./fonts/BarlowCondensed-latin-07c3c7.woff2','./fonts/BarlowCondensed-latin-eb4f37.woff2','./fonts/BarlowCondensed-latin-ext-ced6a5.woff2','./fonts/BarlowCondensed-latin-ext-e05ece.woff2','./fonts/Inter-latin-1ab1ad.woff2','./fonts/Inter-latin-ext-749a30.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put('./index.html',c));return r}).catch(()=>caches.match('./index.html')));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
