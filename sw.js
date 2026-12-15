const CACHE_NAME = "ev-chargers-co-v1";
const SHELL_ASSETS = [
  "/EV-CHARGERS-CO/",
  "/EV-CHARGERS-CO/index.html",
  "/EV-CHARGERS-CO/manifest.json",
  "/EV-CHARGERS-CO/icon.png"
];

// Al instalar: pre-cachear el shell de la app
self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(c => c.addAll(SHELL_ASSETS))
  );
  self.skipWaiting();
});

// Al activar: limpiar caches viejas
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch: network-first para stations.json (datos frescos), cache-first para el shell
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);

  // stations.json → intentar red primero, fallback a cache si hay error
  if (url.pathname.endsWith("stations.json")) {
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

  // Shell y assets → cache-first
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
