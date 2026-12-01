/* Hydrosan service worker — app shell offline + cache library CDN */
importScripts('share-handler.js');   /* penerima file dari menu "Bagikan" Android (Web Share Target) */
const VER = 'hydrosan-v135';
const SHARE = 'hydrosan-shared-v1';  /* harus sama dengan HM_SHARE_CACHE di share-handler.js */
const SHELL = ['./', './index.html', './manifest.json', './share-handler.js', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VER).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER && k !== SHARE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;  /* POST share-target ditangani share-handler.js */
  const url = new URL(req.url);
  const sameOrigin = url.origin === location.origin;
  const isDoc = req.mode === 'navigate' || (sameOrigin && /\/(index\.html)?$/.test(url.pathname));
  if (isDoc) {                       // halaman: jaringan dulu (agar update cepat), cadangan dari cache
    e.respondWith(fetch(req).then(r => { const cp = r.clone(); caches.open(VER).then(c => c.put('./index.html', cp)); return r; })
      .catch(() => caches.match('./index.html', { ignoreSearch: true })));
    return;
  }
  // aset lain & pustaka CDN (Chart.js, docx, font): cache dulu, lalu perbarui di latar belakang
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) { const cp = r.clone(); caches.open(VER).then(c => c.put(req, cp)); } return r; }).catch(() => hit);
    return hit || net;
  }));
});
