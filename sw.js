// Offline copy. The network wins when it answers in time, so a new version shows up without any bookkeeping.
// If you add a file the page needs, list it here too.
const CACHE = 'blame-the-sky', WAIT = 2500;
const FILES = [
  './',
  'manifest.webmanifest',
  'favicon.svg',
  'css/style.css',
  'vendor/astronomy.browser.min.js',
  'fonts/laila-latin-400-normal.woff2',
  'fonts/laila-latin-600-normal.woff2',
  'fonts/laila-latin-700-normal.woff2',
  'fonts/shrikhand-latin-400-normal.woff2',
  'img/chiron.webp',
  'img/earth.webp',
  'img/eclipse-moon.webp',
  'img/eclipse-sun.webp',
  'img/jupiter.webp',
  'img/mars.webp',
  'img/mercury.webp',
  'img/moon.webp',
  'img/neptune.webp',
  'img/pluto.webp',
  'img/retro.webp',
  'img/saturn.webp',
  'img/sun.webp',
  'img/uranus.webp',
  'img/venus.webp',
  'js/astro.js',
  'js/calendar.js',
  'js/causes.js',
  'js/chart.js',
  'js/chiron-data.js',
  'js/faces.js',
  'js/fmt.js',
  'js/glance.js',
  'js/glyphs.js',
  'js/i18n.js',
  'js/lang/en.js',
  'js/lang/es.js',
  'js/lang/pt.js',
  'js/lore.js',
  'js/main.js',
  'js/plan.js',
  'js/planner.js',
  'js/sky.js',
  'js/themes.js',
  'js/weather.js',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'no-cache' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || !url.href.startsWith(self.registration.scope)) return;
  const key = e.request.mode === 'navigate' ? './' : e.request; // every ?day= is the same page
  const fresh = fetch(e.request).then(async (r) => { if (r.status === 200) await (await caches.open(CACHE)).put(key, r.clone()); return r; });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith((async () => {
    const saved = async () => (await caches.open(CACHE)).match(key);
    const first = await Promise.race([fresh.catch(() => null), new Promise((r) => setTimeout(r, WAIT, null))]);
    return first || (await saved()) || fresh;
  })());
});
