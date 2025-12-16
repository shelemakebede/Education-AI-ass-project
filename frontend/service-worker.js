self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open("edulift-cache").then((cache) =>
      cache.addAll(["/", "/index.html", "/src/main.jsx"])
    )
  );
});

self.addEventListener("fetch", (e) => {
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});
