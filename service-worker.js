const CACHE_NAME = "pp-photo-cache-v1";
const urlsToCache = [
  "/",
  "/index.html",
  "/WA0070.jpg",
  "/WA00071.jpg",
  "/WA0076.jpg",
  "/WA0033.jpg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});