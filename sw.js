/* Offline support. The saved copy opens instantly, even with no signal.
   When online, a complete fresh copy is fetched in the background and
   used the next time the app is opened. It is all or nothing, so a weak
   signal can never leave a half-updated game. */
const CACHE = "checkride-flight";
const FILES = ["./", "index.html", "style.css", "questions.js", "app.js",
  "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable.png"];

async function fetchAll() {
  const got = await Promise.all(FILES.map(async f => {
    const r = await fetch(f, { cache: "no-cache" });
    if (!r.ok) throw new Error(f + " " + r.status);
    return [f, r];
  }));
  const c = await caches.open(CACHE);
  await Promise.all(got.map(([f, r]) => c.put(f, r)));
}
self.addEventListener("install", e => e.waitUntil(fetchAll().then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("message", e => {
  if (e.data === "refresh") e.waitUntil(fetchAll().catch(() => {}));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(e.request, { ignoreSearch: true });
    if (hit) return hit;
    try { return await fetch(e.request); }
    catch (err) {
      if (e.request.mode === "navigate") return c.match("index.html");
      throw err;
    }
  })());
});
