const CACHE_NAME = "tally-and-thyme-v12";
const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./data.js",
  "./planning.js",
  "./app.js",
  "./plan.html",
  "./planner.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./privacy-policy.html",
  "./screenshot-narrow.png",
  "./screenshot-wide.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
