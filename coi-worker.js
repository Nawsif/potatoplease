self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.cache === "only-if-cached" && e.request.mode !== "same-origin") return;
  e.respondWith((async () => {
    const r = await fetch(e.request);
    if (!r.status) return r;
    const h = new Headers(r.headers);
    h.set("Cross-Origin-Opener-Policy","same-origin");
    h.set("Cross-Origin-Embedder-Policy","require-corp");
    if (new URL(e.request.url).origin === self.location.origin) h.set("Cross-Origin-Resource-Policy","same-origin");
    return new Response(r.body,{status:r.status,statusText:r.statusText,headers:h});
  })());
});
