/* MOCHI FRIENDS service worker.
 * - The page (index.html) is network-first so a new deploy shows up on the next open; the cached copy keeps it playable offline.
 * - Icons and the manifest are cache-first.
 * - Saves live in localStorage, not in this cache, so bumping CACHE never touches player progress.
 * Bump CACHE on every release that changes these files. */
const CACHE = 'mochi-v1.12.0';
const CORE = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-180.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('mochi-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // analytics and other third-party requests go straight to the network
  const isPage = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html');
  if (isPage) {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); }
      return res;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  // On a cache miss, revalidate with the server (cache:'no-cache') so a new release never re-caches a stale HTTP-cached image.
  e.respondWith(caches.match(req).then(hit => hit || fetch(req, { cache: 'no-cache' }).then(res => {
    if (res.ok && (url.pathname.includes('/icons/') || url.pathname.includes('/assets/'))) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
