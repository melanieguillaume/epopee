// Version à partager : cache à part, on ne touche jamais à celui de l'app de Melanie (epopee-vN).
const PREFIXE = 'partage-';
const CACHE = PREFIXE + 'v1';
const COMMUNS = ['est', 'magie', 'smalls', 'goodall', 'jane', 'rats', 'coree', 'courage', 'berlin', 'semaines', 'terre', 'blob', 'conflit'].map(n => '../content-' + n + '.js');
const SHELL = ['./', 'index.html', 'app.js', 'content.js', 'content-pirates.js', 'manifest.webmanifest', '../icons/icon-192.png', '../icons/icon-512.png', '../icons/apple-touch-icon.png'].concat(COMMUNS);
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIXE) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // réseau d'abord, cache si hors ligne
  e.respondWith(fetch(e.request.mode === 'navigate' ? e.request.url : e.request, { cache: 'no-cache' }).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: e.request.mode === 'navigate' }))));
});
