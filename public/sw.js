/* PRADEEP.OS service worker — network-first for documents,
   cache-first for static assets. New versions activate immediately. */
const CACHE = 'pradeep-os-v2';
const ASSET_RE = /\.(js|css|woff2?|ttf|png|jpg|svg|webmanifest)$/;

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(() => null));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (ASSET_RE.test(url.pathname)) {
    e.respondWith(
      caches.match(request).then((hit) => {
        const fetched = fetch(request).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(request, copy));
          }
          return res;
        }).catch(() => hit);
        return hit || fetched;
      }),
    );
  } else {
    // HTML navigations: network first, cache fallback for offline
    e.respondWith(
      fetch(request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(request, copy));
          return res;
        })
        .catch(() => caches.match(request).then((hit) => hit || caches.match('./'))),
    );
  }
});
