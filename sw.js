/* Parole service worker: keeps the app working with no internet.
   When you change any file, bump VERSION so tablets pick up the update. */
const VERSION = 'parole-v1.11.1';
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './Icons/icon-192.png',
  './Icons/icon-512.png',
  './Icons/apple-touch-icon.png',
  './Fonts/AtkinsonHyperlegible-Regular.ttf',
  './Fonts/AtkinsonHyperlegible-Bold.ttf',
  './Data/frequences-fr.js',
  './Data/frequences-en.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(e.request).catch(() =>
        e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error()
      );
    })
  );
});
