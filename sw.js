// Con conexión se usa siempre la última versión publicada; sin conexión (o si tarda), la guardada.
// Aquí solo se guardan los archivos de la app: los entrenos viven en localStorage y no se tocan.
const PREFIX = 'repup-', CACHE = PREFIX + 'v1';
const FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())
));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));

self.addEventListener('fetch', e => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  const key = request.mode === 'navigate' ? './' : request;
  const net = fetch(request.url, { cache: 'no-cache' }).then(async res => {
    if (res.ok) await (await caches.open(CACHE)).put(key, res.clone());
    return res;
  });
  e.waitUntil(net.catch(() => {}));
  e.respondWith((async () => {
    const saved = await (await caches.open(CACHE)).match(key);
    if (!saved) return net;
    const slow = new Promise(r => setTimeout(r, 2500, saved));
    return Promise.race([net.then(r => r.ok ? r : saved, () => saved), slow]);
  })());
});