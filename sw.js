// Service worker versionado (2026-12-23): offline da cesta.
// Cache-first mesmo-origin, somente GET; navegacao cai para o
// index em cache quando a rede falha. Sem dado do usuario no cache:
// so o casco estatico do painel.
const CACHE = "cesta-que-troca-v1";
const CASCO = [
  "./", "./index.html", "./styles.css", "./manifest.webmanifest",
  "./src/app.mjs", "./src/analytics.mjs", "./src/data.mjs",
  "./src/pipeline.mjs",
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CASCO)));
  self.skipWaiting();
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(
    ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  if (new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)
    .then((r) => {
      const copia = r.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copia));
      return r;
    })
    .catch(() => caches.match("./index.html"))));
});
