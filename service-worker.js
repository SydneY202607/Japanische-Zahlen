const CACHE_NAME = 'japanese-numbers-cache-v1';
const ASSETS = [
  './',
  './index.html',
  './game.js',
  './Scipt.js',
  './seite2.html',
  './seite2-options.html',
  './seite3.html',
  './seite3-options.html',
  './seite4.html',
  './seite4-options.html',
  './seite5.html',
  './seite5-options.html',
  './manifest.json',
  './background.mp4',
  './music.mp3',
  './DrumSound.mp3'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))));
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(fetch(event.request).catch(() => caches.match(event.request).then(cached => cached || caches.match('./index.html'))));
});
