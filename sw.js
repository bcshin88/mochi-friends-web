/* MOCHI FRIENDS service worker.
 * - The page (index.html) is network-first so a new deploy shows up on the next open; the cached copy keeps it playable offline.
 * - Icons and the manifest are cache-first.
 * - Saves live in localStorage, not in this cache, so bumping CACHE never touches player progress.
 * Bump CACHE on every release that changes these files. */
const CACHE = 'mochi-v1.23.0';
const CORE = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-180.png'];
/*PRECACHE_START*/const PRECACHE = ["./assets/i18n/de.json?v=2","./assets/i18n/es.json?v=2","./assets/i18n/fr.json?v=2","./assets/i18n/ja.json?v=2","./assets/i18n/pt-BR.json?v=2","./assets/i18n/vi.json?v=2","./assets/i18n/zh-CN.json?v=2","./assets/i18n/zh-TW.json?v=2","./assets/art/characters/icons/bunny-idle.webp?v=2","./assets/art/characters/icons/fairy-idle.webp?v=2","./assets/art/characters/icons/pepper-idle.webp?v=2","./assets/art/characters/icons/seal-idle.webp?v=2","./assets/art/characters/icons/tomato-idle.webp?v=2","./assets/art/characters/icons/wackball-idle.webp?v=2","./assets/art/characters/story/bunny-cheer.webp?v=2","./assets/art/characters/story/bunny-delighted.webp?v=2","./assets/art/characters/story/bunny-happy.webp?v=2","./assets/art/characters/story/bunny-idle.webp?v=2","./assets/art/characters/story/bunny-sad.webp?v=2","./assets/art/characters/story/bunny-sleepy.webp?v=2","./assets/art/characters/story/bunny-squish.webp?v=2","./assets/art/characters/story/bunny-surprised.webp?v=2","./assets/art/characters/story/bunny-wink.webp?v=2","./assets/art/characters/story/fairy-cheer.webp?v=2","./assets/art/characters/story/fairy-delighted.webp?v=2","./assets/art/characters/story/fairy-happy.webp?v=2","./assets/art/characters/story/fairy-idle.webp?v=2","./assets/art/characters/story/fairy-sad.webp?v=2","./assets/art/characters/story/fairy-sleepy.webp?v=2","./assets/art/characters/story/fairy-squish.webp?v=2","./assets/art/characters/story/fairy-surprised.webp?v=2","./assets/art/characters/story/fairy-wink.webp?v=2","./assets/art/characters/story/pepper-cheer.webp?v=2","./assets/art/characters/story/pepper-delighted.webp?v=2","./assets/art/characters/story/pepper-happy.webp?v=2","./assets/art/characters/story/pepper-idle.webp?v=2","./assets/art/characters/story/pepper-sad.webp?v=2","./assets/art/characters/story/pepper-sleepy.webp?v=2","./assets/art/characters/story/pepper-squish.webp?v=2","./assets/art/characters/story/pepper-surprised.webp?v=2","./assets/art/characters/story/pepper-wink.webp?v=2","./assets/art/characters/story/seal-cheer.webp?v=2","./assets/art/characters/story/seal-delighted.webp?v=2","./assets/art/characters/story/seal-happy.webp?v=2","./assets/art/characters/story/seal-idle.webp?v=2","./assets/art/characters/story/seal-sad.webp?v=2","./assets/art/characters/story/seal-sleepy.webp?v=2","./assets/art/characters/story/seal-squish.webp?v=2","./assets/art/characters/story/seal-surprised.webp?v=2","./assets/art/characters/story/seal-wink.webp?v=2","./assets/art/characters/story/tomato-cheer.webp?v=2","./assets/art/characters/story/tomato-delighted.webp?v=2","./assets/art/characters/story/tomato-happy.webp?v=2","./assets/art/characters/story/tomato-idle.webp?v=2","./assets/art/characters/story/tomato-sad.webp?v=2","./assets/art/characters/story/tomato-sleepy.webp?v=2","./assets/art/characters/story/tomato-squish.webp?v=2","./assets/art/characters/story/tomato-surprised.webp?v=2","./assets/art/characters/story/tomato-wink.webp?v=2","./assets/art/characters/story/wackball-cheer.webp?v=2","./assets/art/characters/story/wackball-delighted.webp?v=2","./assets/art/characters/story/wackball-happy.webp?v=2","./assets/art/characters/story/wackball-idle.webp?v=2","./assets/art/characters/story/wackball-sad.webp?v=2","./assets/art/characters/story/wackball-sleepy.webp?v=2","./assets/art/characters/story/wackball-squish.webp?v=2","./assets/art/characters/story/wackball-surprised.webp?v=2","./assets/art/characters/story/wackball-wink.webp?v=2","./assets/art/backgrounds/room-afternoon-glass.png?v=2","./assets/art/backgrounds/room-afternoon.webp?v=2","./assets/art/backgrounds/room-autumn-rain-glass.png?v=2","./assets/art/backgrounds/room-autumn-rain.webp?v=2","./assets/art/backgrounds/room-spring-morning-glass.png?v=2","./assets/art/backgrounds/room-spring-morning.webp?v=2","./assets/art/backgrounds/room-summer-afternoon-glass.png?v=2","./assets/art/backgrounds/room-summer-afternoon.webp?v=2","./assets/art/backgrounds/room-winter-night-glass.png?v=2","./assets/art/backgrounds/room-winter-night.webp?v=2","./assets/audio/sfx_break_glass_1.ogg","./assets/audio/sfx_break_glass_2.ogg","./assets/audio/sfx_break_plate_1.ogg","./assets/audio/sfx_break_plate_2.ogg","./assets/audio/sfx_mallet_plank_1.ogg","./assets/audio/sfx_mallet_plank_2.ogg","./assets/audio/sfx_mallet_wood_1.ogg","./assets/audio/sfx_mallet_wood_2.ogg","./assets/audio/sfx_mallet_wood_3.ogg","./assets/audio/sfx_touch_snow_1.ogg","./assets/audio/sfx_touch_snow_2.ogg","./assets/audio/sfx_touch_snow_3.ogg","./assets/audio/sfx_touch_soft_1.ogg","./assets/audio/sfx_touch_soft_2.ogg","./assets/audio/sfx_touch_soft_3.ogg","./assets/audio/sfx_ui_confirm_1.ogg","./assets/audio/sfx_ui_confirm_2.ogg","./assets/audio/sfx_ui_glass_1.ogg","./assets/audio/sfx_ui_glass_2.ogg","./assets/audio/sfx_ui_open_1.ogg","./assets/audio/sfx_ui_pluck_1.ogg","./assets/audio/sfx_ui_pluck_2.ogg"];/*PRECACHE_END*/

self.addEventListener('install', e => {
  // Core first (blocking); then art, language files and sounds (failures ignored) so the first offline session is complete.
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE).then(() => Promise.allSettled(PRECACHE.map(u => c.add(u))))).then(() => self.skipWaiting()));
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
    // Only the game page is stored as index.html; other pages (privacy policy) keep their own entry,
    // so opening them never replaces the game in the offline cache.
    const isApp = url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(isApp ? './index.html' : req, copy)); }
      return res;
    }).catch(() => (isApp ? caches.match('./index.html') : caches.match(req).then(r => r || caches.match('./index.html')))));
    return;
  }
  // On a cache miss, revalidate with the server (cache:'no-cache') so a new release never re-caches a stale HTTP-cached image.
  e.respondWith(caches.match(req).then(hit => hit || fetch(req, { cache: 'no-cache' }).then(res => {
    if (res.ok && (url.pathname.includes('/icons/') || url.pathname.includes('/assets/'))) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
