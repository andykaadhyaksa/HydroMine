/* Hydrosan — penerima file dari menu "Bagikan" Android (Web Share Target).
   Cara pasang: tambahkan satu baris di PALING ATAS sw.js:
       importScripts('share-handler.js');
   lalu naikkan nomor versi cache di sw.js (mis. v131 → v132) dan masukkan
   'share-handler.js' ke daftar file yang di-cache (bila sw.js memakai daftar). */
const HM_SHARE_CACHE = 'hydrosan-shared-v1';

self.addEventListener('fetch', function (event) {
  const req = event.request;
  if (req.method !== 'POST') return;
  const url = new URL(req.url);
  if (!url.pathname.endsWith('/share-target')) return;

  event.respondWith((async function () {
    const back = function (ok) {
      return Response.redirect(new URL('./?shared=' + (ok ? '1' : '0'), self.registration.scope).href, 303);
    };
    try {
      const fd = await req.formData();
      const files = fd.getAll('project').filter(function (f) { return f && f.name; });
      if (!files.length) return back(false);
      const f = files[0];
      const cache = await caches.open(HM_SHARE_CACHE);
      for (const k of await cache.keys()) await cache.delete(k);
      await cache.put(
        new URL('shared-project', self.registration.scope).href,
        new Response(f, { headers: { 'Content-Type': 'application/octet-stream', 'X-Filename': encodeURIComponent(f.name) } })
      );
      return back(true);
    } catch (e) {
      return back(false);
    }
  })());
});
