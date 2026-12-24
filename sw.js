// Shift Hours web app: works offline. Only the page and icons are cached here; the data comes from the GitHub API
// (another origin, never cached by this worker) and the page keeps its own encrypted copy for offline use.
const CACHE = "shift-hours-v3";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  // network first, so updates to the page show up; the cached copy when offline or when the network is slow (> 2.5 s)
  const net = fetch(e.request).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(CACHE).then(cache => cache.put(e.request, c)); }
    return r;
  });
  const slow = new Promise(res => setTimeout(res, 2500)).then(() => caches.match(e.request, { ignoreSearch: true }));
  e.respondWith(Promise.race([net.catch(() => caches.match(e.request, { ignoreSearch: true })), slow.then(c => c || net)])
    .then(r => r || net).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
