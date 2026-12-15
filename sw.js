// Temporary kill-switch while the real server is down: replaces the cached
// app SW so installed PWAs load the maintenance page from the network.
// No fetch handler = everything goes to network. Registration is kept, so
// push subscriptions survive; the real /sw.js replaces this once restored.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k)
  await self.clients.claim()
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url)
})()))
