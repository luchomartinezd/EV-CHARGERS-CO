const CACHE_NAME = "ev-chargers-co-v2";
const STATIC_ASSETS = [
  "/EV-CHARGERS-CO/manifest.json",
  "/EV-CHARGERS-CO/icon.png"
];

// Al instalar: pre-cachear solo assets verdaderamente estáticos (NO el HTML)
self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(c => c.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

// Al activar: eliminar caches antiguas (v1, etc.)
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => {
        console.log("[SW] Eliminando caché antigua:", k);
        return caches.delete(k);
      }))
    )
  );
  self.clients.claim();
});

// Fetch strategy:
// - HTML (.html o rutas sin extensión) → network-first (siempre fresco)
// - stations.json → network-first (datos siempre actuales)
// - Assets estáticos → cache-first
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  const path = url.pathname;

  // Ignorar peticiones a otros dominios (CDN, tiles de mapa, etc.)
  if (url.origin !== self.location.origin) return;

  // HTML y stations.json → network-first
  const isHtml = path.endsWith(".html") || path.endsWith("/") || !path.includes(".");
  const isData = path.endsWith("stations.json");

  if (isHtml || isData) {
    e.respondWith(
      fetch(e.request)
        .then(res => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(e.request, clone));
          return res;
        })
        .catch(() => caches.match(e.request))
    );
    return;
  }

  // Assets estáticos → cache-first
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request).then(res => {
      const clone = res.clone();
      caches.open(CACHE_NAME).then(c => c.put(e.request, clone));
      return res;
    }))
  );
});
