const CACHE_NAME = 'khanh-ngan-world-v3';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './unified-spaces.css',
  './script.js',
  './unified-spaces.js',
  './manifest.json',
  './assets/icon.svg',
  './assets/heart-qr.png',
  './assets/music/music.mp3',
  './assets/images/bg-scenery.png',
  './assets/images/comic_1_ride.png',
  './assets/images/comic_2_hug.png',
  './assets/images/comic_3_enter.png',
  './assets/images/comic_4_gift.png',
  './assets/images/comic_5_letter.png',
  './assets/images/comic_6_wallet.png',
  './assets/images/pic1.png',
  './assets/images/pic2.png',
  './assets/images/pic3.png',
  './assets/images/pic4.png',
  './assets/images/pic5.png',
  './assets/images/pic6.png',
  './assets/video-birthday.webm',
  './assets/scene-01.png',

  './assets/scene-02.png',
  './assets/scene-03.png',
  './assets/scene-04.png',
  './assets/scene-05.png',
  './assets/scene-06.png',
  './assets/scene-07.png',
  './assets/scene-08.png',
  './assets/scene-09.png',
  './assets/scene-10.png',
  './assets/scene-11.png',
  './assets/scene-12.png',
  './assets/scene-13.png',
  './assets/scene-14.png'
];

// Install Service Worker and Cache Assets
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    }).then(() => self.skipWaiting())
  );
});

// Activate and clean old caches
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Strategy: Network First falling back to Cache
self.addEventListener('fetch', (e) => {
  // Only handle GET requests and local assets
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) {
    return;
  }
  
  e.respondWith(
    fetch(e.request)
      .then((response) => {
        // Cache new responses
        const clone = response.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(e.request, clone);
        });
        return response;
      })
      .catch(() => {
        // Fallback to cache if offline
        return caches.match(e.request);
      })
  );
});
