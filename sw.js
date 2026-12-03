
const CACHE_NAME = "hamrah-yar-v2";

const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./assets/css/vazirmatn.css",
  "./assets/css/tailwind.css",
  "./assets/js/chart.umd.min.js",
  "./assets/fonts/vazirmatn-arabic-300-normal.woff2",
  "./assets/fonts/vazirmatn-arabic-400-normal.woff2",
  "./assets/fonts/vazirmatn-arabic-500-normal.woff2",
  "./assets/fonts/vazirmatn-arabic-600-normal.woff2",
  "./assets/fonts/vazirmatn-arabic-700-normal.woff2",
  "./assets/fonts/vazirmatn-arabic-800-normal.woff2",
  "./assets/fonts/vazirmatn-arabic-900-normal.woff2",
  "./assets/fonts/vazirmatn-latin-300-normal.woff2",
  "./assets/fonts/vazirmatn-latin-400-normal.woff2",
  "./assets/fonts/vazirmatn-latin-500-normal.woff2",
  "./assets/fonts/vazirmatn-latin-600-normal.woff2",
  "./assets/fonts/vazirmatn-latin-700-normal.woff2",
  "./assets/fonts/vazirmatn-latin-800-normal.woff2",
  "./assets/fonts/vazirmatn-latin-900-normal.woff2"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_FILES))
  );

  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith("hamrah-yar-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );

  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);

  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;

      return fetch(event.request).then((response) => {
        if (response.ok) {
          const responseClone = response.clone();

          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone);
          });
        }

        return response;
      });
    })
  );
});
