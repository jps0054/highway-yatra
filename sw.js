const C = 'yatra-764e50542f', F = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
addEventListener('install', e => { skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F.map(f => new Request(f, { cache: 'reload' }))))); });
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('yatra-') && n !== C).map(n => caches.delete(n)))).then(() => clients.claim())));
// newest page when online (3 s limit), saved copy otherwise
addEventListener('fetch', e => { const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') e.respondWith(Promise.race([fetch(r).then(x => x.ok ? x : Promise.reject()), new Promise((_, j) => setTimeout(j, 3000))]).catch(() => caches.match('./').then(x => x || fetch(r))));
  else e.respondWith(caches.match(r).then(x => x || fetch(r))); });
