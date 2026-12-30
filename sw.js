const CACHE = 'epopee-v22';
const SHELL = ['./', 'index.html', 'app.js', 'content.js', 'content-est.js', 'content-magie.js', 'content-smalls.js', 'content-goodall.js', 'content-pirates.js', 'content-jane.js', 'content-rats.js', 'content-coree.js', 'content-courage.js', 'content-berlin.js', 'content-semaines.js', 'content-terre.js', 'content-blob.js', 'content-conflit.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // réseau d'abord, sans le cache HTTP du navigateur (GitHub Pages garde les fichiers 10 min), cache si hors ligne
  e.respondWith(fetch(e.request.mode === 'navigate' ? e.request.url : e.request, { cache: 'no-cache' }).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
