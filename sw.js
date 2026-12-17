/* Sortier-Spiel PWA Service Worker, Version 1.2.1
   Update-sicher: bei neuer Spiel-Version CACHE-Version erhöhen,
   alte Caches werden beim Aktivieren gelöscht. */
const CACHE = "sortier-spiel-v1.2.1";
const DATEIEN = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-192-any.png",
  "./icons/icon-512-any.png"
];
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(DATEIEN)).then(() => self.skipWaiting())
  );
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; /* fremde Ziele nie cachen */
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => {
      const netz = fetch(e.request).then((antwort) => {
        if (antwort && antwort.ok) {
          const kopie = antwort.clone();
          caches.open(CACHE).then((c) => c.put(e.request, kopie));
        }
        return antwort;
      }).catch(() => hit);
      /* Cache zuerst (offline sofort), Netz aktualisiert im Hintergrund */
      return hit || netz;
    })
  );
});
