const CACHE_NAME = 'ny-perepoloh-v13';

const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './css/style.css',
  './js/core.js',
  './js/drag.js',
  './js/sfx.js',
  './js/particles.js',
  './js/finale.js',
  './js/levels/level1.js',
  './js/levels/level2.js',
  './js/levels/level3.js',
  './js/levels/level4.js',
  './js/levels/level5.js',
  './js/levels/level6.js',
  './js/levels/level7.js',
  './js/levels/level8.js',
  './js/levels/level9.js',
  './js/levels/level10.js',
  './js/levels/level11.js',
  './js/levels/level12.js',
  './js/levels/level13.js',
  './js/levels/level14.js',
  './js/levels/level15.js',
  './js/levels/level16.js',
  './js/levels/level17.js',
  './js/levels/level18.js',
  './js/levels/level19.js',
  './js/levels/level20.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  // Only cache same-origin local assets with Cache-First strategy
  if (url.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) {
        return cached;
      }
      return fetch(request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
