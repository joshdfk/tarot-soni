// Guarda en el teléfono lo que ya se ha descargado, para que abra al instante y funcione sin conexión
const C = 'trifolio-1', FIJO = /\/(img|fuentes|musica|voz)\//;
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x != C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method != 'GET' || u.origin != location.origin) return;
  const guarda = r => { if (r.ok && r.status == 200) { const c = r.clone(); caches.open(C).then(k => k.put(e.request, c)).catch(() => { }) } return r };
  e.respondWith(FIJO.test(u.pathname) && !u.pathname.endsWith('.json') ? caches.match(e.request).then(r => r || fetch(e.request).then(guarda)) : fetch(e.request).then(guarda).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
