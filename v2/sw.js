// The preview has moved to the root: this worker clears its own caches and steps aside.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(k => k.startsWith('sunburst-v2-')).map(k => caches.delete(k)));
  await self.registration.unregister();
})()));
