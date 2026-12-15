const C='allarme-fc1e3e00',F=['./','index.html','manifest.webmanifest','icona-192.png','icona-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('allarme-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* prima la rete, per avere gli aggiornamenti; senza rete la copia salvata */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
