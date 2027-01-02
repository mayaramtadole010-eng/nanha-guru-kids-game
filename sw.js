const CACHE_NAME = 'nanha-guru-v13';
const CORE_ASSETS = [
  './',
  './index.html',
  './play.html',
  './manifest.json',
  './icon.svg'
];
const TAILWIND_CDN = 'https://www.gstatic.com/antigravity/web/dev/tailwindcss.min.js';

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE_ASSETS);
    try {
      const req = new Request(TAILWIND_CDN, { mode: 'no-cors' });
      const res = await fetch(req);
      if (res) await cache.put(TAILWIND_CDN, res);
    } catch (_) {}
    self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)));
    self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = event.request.url;
  if (url.includes('abacus.jasoncameron.dev')) return;

  // Navigation / HTML: Network-first with offline cache fallback
  if (event.request.mode === 'navigate' || url.endsWith('/index.html') || url.endsWith('/play.html') || url.endsWith('/nanha-guru-kids-game/')) {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(event.request, { cache: 'no-cache' });
        if (fresh && fresh.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put(event.request, fresh.clone());
        }
        return fresh;
      } catch (_) {
        const fallbackKey = url.includes('play.html') ? './play.html' : './index.html';
        const cached = await caches.match(event.request) || await caches.match(fallbackKey) || await caches.match('./');
        return cached || Response.error();
      }
    })());
    return;
  }

  // Audio MP3s, icons, manifest, Tailwind CDN: Cache-first, then network & store
  event.respondWith((async () => {
    const cached = await caches.match(event.request);
    if (cached) return cached;
    try {
      const fresh = await fetch(event.request);
      if (fresh && (fresh.ok || fresh.type === 'opaque')) {
        const cache = await caches.open(CACHE_NAME);
        cache.put(event.request, fresh.clone());
      }
      return fresh;
    } catch (_) {
      return cached || Response.error();
    }
  })());
});
