const CACHE_NAME = 'nanha-guru-v6';
const AUDIO_FILES = [
  'master_welcome', 'master_question', 'master_win', 'master_retry', 'master_hattrick', 'master_goal', 'master_sleep',
  'ob_q_age', 'ob_q_fav', 'ob_q_puzzle',
  'math_q_count', 'math_q_add', 'math_q_sub', 'math_win', 'math_retry',
  'num_1', 'num_2', 'num_3', 'num_4', 'num_5', 'num_6', 'num_7', 'num_8', 'num_9', 'num_10',
  'sci_hint', 'plant_0', 'plant_1', 'plant_2', 'plant_3', 'plant_done',
  'rain_0', 'rain_1', 'rain_2', 'rain_3', 'rain_done', 'sci_wrong',
  'story_morning_s0', 'story_morning_s0_good', 'story_morning_s0_bad', 'story_morning_s1', 'story_morning_s1_good', 'story_morning_s1_bad',
  'story_water_s0', 'story_water_s0_good', 'story_water_s0_bad', 'story_water_s1', 'story_water_s1_good', 'story_water_s1_bad',
  'story_sharing_s0', 'story_sharing_s0_good', 'story_sharing_s0_bad', 'story_sharing_s1', 'story_sharing_s1_good', 'story_sharing_s1_bad',
  'story_truth_s0', 'story_truth_s0_good', 'story_truth_s0_bad', 'story_truth_s1', 'story_truth_s1_good', 'story_truth_s1_bad',
  'story_earth_s0', 'story_earth_s0_good', 'story_earth_s0_bad', 'story_earth_s1', 'story_earth_s1_good', 'story_earth_s1_bad',
  'story_done',
  'letters_learn_hint', 'letters_q', 'letters_win', 'letters_retry',
  'shapes_q', 'colors_q', 'shapes_win', 'shapes_retry',
  'memory_hint', 'memory_win', 'draw_hint',
  'animals_hint', 'animals_q', 'animals_win', 'animals_retry'
];
const CORE_ASSETS = [
  './',
  './index.html',
  './play.html',
  './manifest.json',
  './icon.svg',
  ...AUDIO_FILES.map(id => `./audio/${id}.mp3`)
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
  if (event.request.mode === 'navigate' || url.endsWith('/index.html') || url.endsWith('/nanha-guru-kids-game/')) {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(event.request);
        if (fresh && fresh.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put(event.request, fresh.clone());
        }
        return fresh;
      } catch (_) {
        const cached = await caches.match('./index.html') || await caches.match('./');
        return cached || Response.error();
      }
    })());
    return;
  }

  // Other assets (icon, manifest, Tailwind CDN): Cache-first, then network
  event.respondWith((async () => {
    const cached = await caches.match(event.request);
    if (cached) return cached;
    try {
      const fresh = await fetch(event.request);
      if (fresh) {
        const cache = await caches.open(CACHE_NAME);
        cache.put(event.request, fresh.clone());
      }
      return fresh;
    } catch (_) {
      return cached || Response.error();
    }
  })());
});
