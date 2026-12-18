// Naikkan VERSION setiap kali index.html diubah agar pembaruan langsung masuk.
const VERSION = 'v1.0.2';
const CACHE = 'irob-' + VERSION;
const CORE = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE.map((u) => new Request(u, { cache: 'reload' })))));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith('irob-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // Online: ambil versi terbaru. Offline / lambat: pakai cache.
    e.respondWith(
      new Promise((resolve) => {
        const timer = setTimeout(() => caches.match('./index.html').then((r) => r && resolve(r)), 4000);
        fetch(req).then((res) => {
          clearTimeout(timer);
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('./index.html', copy));
          resolve(res);
        }).catch(() => {
          clearTimeout(timer);
          caches.match('./index.html').then((r) => resolve(r || Response.error()));
        });
      })
    );
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(req, copy));
    return res;
  })));
});
