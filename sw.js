const CACHE = 'jianwen-changsheng-v14';
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  // Network-first so every deploy updates immediately without stale cache glitches
  e.respondWith(
    fetch(e.request).then((res) => {
      if (res.ok && (e.request.url.includes('/models/') || e.request.url.includes('/ui/'))) {
        const clone = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, clone));
      }
      return res;
    }).catch(() => caches.match(e.request))
  );
});
