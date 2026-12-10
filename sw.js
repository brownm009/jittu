// Service Worker: macht die App installierbar und offline nutzbar.
//
// Strategie:
// - Eigene App-Dateien (HTML, CSS, JS): zuerst Netz, damit Updates sofort ankommen.
//   Ohne Netz kommt die zuletzt gespeicherte Version aus dem Cache.
// - Schriften und Icons: zuerst Cache (ändern sich nie).
//
// Bei jeder Veröffentlichung CACHE_VERSION hochzählen, dann wird der alte Cache gelöscht.
// Neue Dateien in APP_FILES eintragen (der Test prüft das).

const CACHE_VERSION = "jittu-v8";

const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/styles.css",
  "./js/main.js",
  "./js/core/dates.js",
  "./js/core/progress.js",
  "./js/core/store.js",
  "./js/data/facts.js",
  "./js/data/texts.js",
  "./js/data/topics.js",
  "./js/ui/backup.js",
  "./js/ui/dom.js",
  "./js/ui/help.js",
  "./js/ui/insights.js",
  "./js/ui/intro.js",
  "./js/ui/knowledge.js",
  "./js/ui/ladder.js",
  "./js/ui/setup.js",
  "./js/ui/today.js",
  "./js/ui/week.js",
  "./icons/icon-192.png",
  "./icons/apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_VERSION)
      .then((cache) => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key))),
      )
      .then(() => self.clients.claim()),
  );
});

function putInCache(request, response) {
  const copy = response.clone();
  caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
}

async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response.ok) putInCache(request, response);
    return response;
  } catch {
    const cached = await caches.match(request, { ignoreSearch: true });
    if (cached) return cached;
    return request.mode === "navigate" ? caches.match("./index.html") : Response.error();
  }
}

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) putInCache(request, response);
  return response;
}

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  const isOwnFile = url.origin === location.origin;
  const isFont = url.host.endsWith("fonts.googleapis.com") || url.host.endsWith("fonts.gstatic.com");
  const isIcon = isOwnFile && url.pathname.includes("/icons/");

  if (isFont || isIcon) event.respondWith(cacheFirst(event.request));
  else if (isOwnFile) event.respondWith(networkFirst(event.request));
});
