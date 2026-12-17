// SAADI app service worker: network first (so price, term and timetable changes show at once), cache as a fallback offline.
const CACHE = 'saadi-app-v3';
const SHELL = ['./', 'index.html', 'data.js', 'timetable.js', 'manifest.webmanifest', 'img/icon-192.png', 'img/icon-512.png',
  'img/saadi-logo-512.png', 'img/bg-logo-white.png', 'img/ngl-logo-white.png', 'img/home/hero-app.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
