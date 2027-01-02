const CACHE_NAME = "samuel-ofensiva-v9";
const FILES = ["/Ofensiva-Samuel/", "/Ofensiva-Samuel/index.html", "/Ofensiva-Samuel/manifest.webmanifest", "/Ofensiva-Samuel/icon-192.png", "/Ofensiva-Samuel/icon-512.png", "/Ofensiva-Samuel/apple-touch-icon.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(FILES.map((url) => new Request(url, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key.startsWith("samuel-ofensiva-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  // A consulta de hora online e outros endereços passam direto pela rede
  if (request.method !== "GET" || url.origin !== self.location.origin || !url.pathname.startsWith("/Ofensiva-Samuel/")) return;

  event.respondWith(
    caches.match(request, { cacheName: CACHE_NAME, ignoreSearch: true })
      .then((cached) => cached || fetch(request))
      .catch(() => caches.match("/Ofensiva-Samuel/index.html", { cacheName: CACHE_NAME }))
  );
});
