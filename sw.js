/* Eve × Velvet Rebellion demo, scope /eve-band-demo/.
   Only page navigations go through here (network-first) so the Eve-site worker can never serve a stale page.
   Assets are content-hashed / versioned and use the normal HTTP cache. */
self.addEventListener('install', (e) => e.waitUntil(self.skipWaiting()));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter((k) => k.startsWith('eve-band-demo-')).map((k) => caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request, { cache: 'no-store' }).catch(() => caches.match(e.request)));
});
