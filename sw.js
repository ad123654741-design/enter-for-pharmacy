// Lightweight PWA Service Worker for Pharmacy Tools
// Keeps all network requests fresh (no stale HTML/API caching) while enabling Add to Home Screen support.
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});
