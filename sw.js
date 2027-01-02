const CACHE_NAME = 'nanha-guru-v7';
const AUDIO_FILES = ["animal_call_bee","animal_call_bird","animal_call_cat","animal_call_cow","animal_call_dog","animal_call_duck","animal_call_elephant","animal_call_frog","animal_call_horse","animal_call_lion","animal_call_monkey","animal_call_owl","animal_name_bee","animal_name_bird","animal_name_cat","animal_name_cow","animal_name_dog","animal_name_duck","animal_name_elephant","animal_name_frog","animal_name_horse","animal_name_lion","animal_name_monkey","animal_name_owl","animals_hint","animals_q","animals_q_prefix","animals_retry","animals_win","color_blue","color_brown","color_green","color_orange","color_pink","color_purple","color_red","color_yellow","colors_q","colors_q_prefix","conn_aur","conn_guna","conn_hain_gino","conn_kitna","conn_mese","conn_milakar","conn_nikal","conn_pahada","conn_yahan_kitne","draw_hint","fruit_apples","fruit_balloons","fruit_mangoes","fruit_oranges","fruit_stars","letter_en_0","letter_en_1","letter_en_10","letter_en_11","letter_en_12","letter_en_13","letter_en_14","letter_en_15","letter_en_16","letter_en_17","letter_en_18","letter_en_19","letter_en_2","letter_en_20","letter_en_21","letter_en_22","letter_en_23","letter_en_24","letter_en_25","letter_en_3","letter_en_4","letter_en_5","letter_en_6","letter_en_7","letter_en_8","letter_en_9","letter_hi_0","letter_hi_1","letter_hi_10","letter_hi_11","letter_hi_12","letter_hi_13","letter_hi_14","letter_hi_15","letter_hi_16","letter_hi_17","letter_hi_2","letter_hi_3","letter_hi_4","letter_hi_5","letter_hi_6","letter_hi_7","letter_hi_8","letter_hi_9","letters_learn_hint","letters_q","letters_retry","letters_win","master_goal","master_hattrick","master_question","master_retry","master_sleep","master_welcome","master_win","math_q_add","math_q_count","math_q_sub","math_q_table","math_retry","math_win","memory_hint","memory_win","num_0","num_1","num_10","num_11","num_12","num_13","num_14","num_15","num_16","num_17","num_18","num_19","num_2","num_20","num_21","num_22","num_23","num_24","num_25","num_26","num_27","num_28","num_29","num_3","num_30","num_31","num_32","num_33","num_34","num_35","num_36","num_37","num_38","num_39","num_4","num_40","num_41","num_42","num_43","num_44","num_45","num_46","num_47","num_48","num_49","num_5","num_50","num_6","num_7","num_8","num_9","ob_age_3","ob_age_4","ob_age_5","ob_age_6","ob_age_7","ob_age_8","ob_fav_animals","ob_fav_drawing","ob_fav_math","ob_fav_story","ob_puzzle_35","ob_puzzle_68","ob_q_age","ob_q_fav","ob_q_name","ob_q_puzzle","odd_item_1","odd_item_10","odd_item_11","odd_item_12","odd_item_13","odd_item_14","odd_item_15","odd_item_16","odd_item_17","odd_item_18","odd_item_19","odd_item_2","odd_item_20","odd_item_21","odd_item_22","odd_item_23","odd_item_24","odd_item_25","odd_item_26","odd_item_27","odd_item_28","odd_item_29","odd_item_3","odd_item_30","odd_item_31","odd_item_32","odd_item_4","odd_item_5","odd_item_6","odd_item_7","odd_item_8","odd_item_9","odd_q","odd_win_0","odd_win_1","odd_win_2","odd_win_3","odd_win_4","odd_win_5","odd_win_6","odd_win_7","opt_1","opt_2","opt_3","opt_4","opt_ya","plant_0","plant_1","plant_2","plant_3","plant_done","rain_0","rain_1","rain_2","rain_3","rain_done","sci_hint","sci_wrong","shape_circle","shape_diamond","shape_heart","shape_hexagon","shape_oval","shape_square","shape_star","shape_triangle","shapes_q","shapes_q_prefix","shapes_retry","shapes_win","story_crow_s0","story_crow_s0_bad","story_crow_s0_c1","story_crow_s0_c2","story_crow_s0_good","story_crow_s1","story_crow_s1_bad","story_crow_s1_c1","story_crow_s1_c2","story_crow_s1_good","story_diwali_s0","story_diwali_s0_bad","story_diwali_s0_c1","story_diwali_s0_c2","story_diwali_s0_good","story_diwali_s1","story_diwali_s1_bad","story_diwali_s1_c1","story_diwali_s1_c2","story_diwali_s1_good","story_done","story_earth_s0","story_earth_s0_bad","story_earth_s0_c1","story_earth_s0_c2","story_earth_s0_good","story_earth_s1","story_earth_s1_bad","story_earth_s1_c1","story_earth_s1_c2","story_earth_s1_good","story_morning_s0","story_morning_s0_bad","story_morning_s0_c1","story_morning_s0_c2","story_morning_s0_good","story_morning_s1","story_morning_s1_bad","story_morning_s1_c1","story_morning_s1_c2","story_morning_s1_good","story_rabbit_s0","story_rabbit_s0_bad","story_rabbit_s0_c1","story_rabbit_s0_c2","story_rabbit_s0_good","story_rabbit_s1","story_rabbit_s1_bad","story_rabbit_s1_c1","story_rabbit_s1_c2","story_rabbit_s1_good","story_sharing_s0","story_sharing_s0_bad","story_sharing_s0_c1","story_sharing_s0_c2","story_sharing_s0_good","story_sharing_s1","story_sharing_s1_bad","story_sharing_s1_c1","story_sharing_s1_c2","story_sharing_s1_good","story_truth_s0","story_truth_s0_bad","story_truth_s0_c1","story_truth_s0_c2","story_truth_s0_good","story_truth_s1","story_truth_s1_bad","story_truth_s1_c1","story_truth_s1_c2","story_truth_s1_good","story_water_s0","story_water_s0_bad","story_water_s0_c1","story_water_s0_c2","story_water_s0_good","story_water_s1","story_water_s1_bad","story_water_s1_c1","story_water_s1_c2","story_water_s1_good"];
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
