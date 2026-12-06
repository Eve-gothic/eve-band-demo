/* Eve × Velvet Rebellion demo — scope /eve-band-demo/. Network-first so we are not stuck on a stale Eve-site cache. */
const SCOPE_HINT = '/eve-band-demo/';
self.addEventListener('install', (e) => e.waitUntil(self.skipWaiting()));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter((k) => k.startsWith('eve-band-demo-')).map((k) => caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.includes(SCOPE_HINT) && !url.pathname.endsWith('/eve-band-demo')) return;
  e.respondWith(fetch(req).catch(() => caches.match(req)));
});
