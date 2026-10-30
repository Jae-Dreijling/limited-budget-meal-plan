// Offline support. Network first: when online, every request goes to the
// server (revalidating the browser's HTTP cache), and the fresh copy is
// stored for offline use. The cache is only read when the network fails.
//
// This replaced a cache-first strategy, which could serve a mismatched mix
// of old and new files after an update (e.g. a new index.html with an old
// app.js), breaking the whole page until the cache was cleared.
const CACHE_NAME = "tally-and-thyme-v14";
const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./data.js",
  "./nutrition.js",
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
    caches.open(CACHE_NAME).then((cache) =>
      // cache: "reload" skips the browser's HTTP cache, so the offline copy
      // is always the version just deployed, never an older cached file.
      cache.addAll(ASSETS.map((url) => new Request(url, { cache: "reload" })))
    )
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
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  // Navigations can't be re-issued with extra fetch options; the browser
  // already revalidates them. Other files revalidate explicitly.
  const network = request.mode === "navigate" ? fetch(request) : fetch(request, { cache: "no-cache" });
  event.respondWith(
    network
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)));
        }
        return response;
      })
      .catch(() =>
        caches.match(request, { ignoreSearch: true })
          .then((cached) => cached || (request.mode === "navigate" ? caches.match("./index.html") : undefined))
          .then((cached) => cached || Response.error())
      )
  );
});
