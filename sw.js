// ሁልጊዜ አዲሱን ከኢንተርኔት ያመጣል፤ ኢንተርኔት ከሌለ የተቀመጠውን ያሳያል
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open("enat").then(c => c.put("./", copy)); }
    return r;
  }).catch(() => caches.match("./")));
});
