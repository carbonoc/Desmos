
self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    fetch(event.request).catch(async () => {
      const cached = await caches.match(
        event.request, { ignoreSearch: true }
      );
      if (cached) return cached;
      if (event.request.mode === "navigate") {
        return caches.match("./index.html");
      }
      return Response.error();
    })
  );
});
