/* Keeps a full copy of the game on the phone so it opens and plays with no internet.
   Pages: newest version when online, saved copy when offline or the connection is too slow.
   Everything in STEADY: saved copy first. If you change one of those files, raise VERSION. */
const VERSION = 'bar-darts-1';
const PAGES = ['./', 'index.html', 'scorekeeper.html', 'emotes.js', 'manifest.webmanifest'];
const STEADY = ['lib/three.min.js', 'lib/peerjs.min.js', 'fonts/fonts.css', 'fonts/bowlby-one.woff2', 'fonts/archivo-narrow.woff2', 'fonts/figtree.woff2',
  'icons/wall.jpg', 'icons/icon-48.png', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
const SLOW = 3500;
const steady = new Set(STEADY.map(p => new URL(p, self.registration.scope).href));

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(VERSION);
  await c.addAll([...PAGES, ...STEADY].map(p => new Request(p, { cache: 'reload' })));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('bar-darts-') && k !== VERSION) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || !url.href.startsWith(self.registration.scope)) return;
  const saved = async () => (await caches.open(VERSION)).match(url.origin + url.pathname);
  const fresh = async () => {
    const r = await fetch(url.origin + url.pathname + url.search, { cache: 'no-cache' });
    if (r.ok) await (await caches.open(VERSION)).put(url.origin + url.pathname, r.clone());
    return r;
  };
  if (steady.has(url.origin + url.pathname)) return e.respondWith(saved().then(r => r || fresh()));
  e.respondWith((async () => {
    const copy = await saved(), net = fresh();
    if (!copy) return net;
    e.waitUntil(net.catch(() => {}));
    const late = new Promise(ok => setTimeout(ok, SLOW, copy));
    return Promise.race([net.then(r => r.ok ? r : copy, () => copy), late]);
  })());
});
