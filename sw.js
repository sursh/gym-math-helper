// Keeps the app working with no signal. Tries the network first, so updates show up
// on the next visit; falls back to the saved copy after 3 seconds or when offline.
const CACHE = 'weights-helper';
const FILES = ['./', 'index.html', 'barlow-condensed-700.woff2', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const saved = () => caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true }));
  const fresh = fetch(e.request).then(async res => {
    if (res.ok) await (await caches.open(CACHE)).put(e.request, res.clone());
    return res;
  });
  e.waitUntil(fresh.catch(() => {}));
  const slow = new Promise(r => setTimeout(r, 3000)).then(saved).then(hit => hit || fresh);
  e.respondWith(Promise.race([fresh, slow]).catch(async () => (await saved()) || Response.error()));
});
