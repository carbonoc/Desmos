const CACHE = "demo-offline-v3";

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE).then(cache =>
      cache.addAll([
        "./index.html",
        "./White Shield on Dark Gray App Icon (1).png"
      ])
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);

    try {
      const response = await fetch(event.request);

      if (response.ok) {
        await cache.put(event.request, response.clone());
      }

      return response;
    } catch {
      const cached = await cache.match(
        event.request, { ignoreSearch: true }
      );

      if (cached) return cached;

      if (event.request.mode === "navigate") {
        const page = await cache.match("./index.html");
        if (page) return page;
      }

      return new Response("Offline content unavailable", {
        status: 503
      });
    }
  })());
});
