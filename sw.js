/* Railway Prep service worker — offline-first, versioned cache.
   Bump VERSION whenever any app file changes so clients get the new build. */
const VERSION = 'railway-prep-v5';
const CACHE = VERSION;
const ASSETS = [
  './',
  'index.html',
  'styles.css',
  'manifest.webmanifest',
  'data-app.js',
  'data-quiz-maths.js',
  'data-quiz-reasoning.js',
  'data-quiz-ga.js',
  'data-quiz-ca.js',
  'data-cards.js',
  'data-cards-ga.js',
  'data-cards-gk.js',
  'data-chapters.js',
  'lessons-core.js',
  'lessons-maths.js',
  'lessons-reasoning.js',
  'lessons-ga-01.js',
  'lessons-ga-02.js',
  'lessons-ga-03.js',
  'lessons-ga-04.js',
  'lessons-ga-05.js',
  'lessons-ga-06.js',
  'lessons-ga-07.js',
  'lessons-ga-08.js',
  'lessons-ga-09.js',
  'lessons-ga-10.js',
  'lessons-ga-11.js',
  'lessons-ga-12.js',
  'lessons-ga-13.js',
  'lessons-ga-14.js',
  'app.js',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png',
  'icons/favicon-32.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req, { ignoreSearch: true });
    if (cached) return cached;
    try {
      const res = await fetch(req);
      if (res && res.ok && (res.type === 'basic' || res.type === 'default')) {
        const copy = res.clone();
        cache.put(req, copy).catch(() => {});
      }
      return res;
    } catch (err) {
      if (req.mode === 'navigate') {
        const fallback = await cache.match('index.html');
        if (fallback) return fallback;
      }
      return new Response('You are offline and this file is not cached yet.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }
  })());
});
