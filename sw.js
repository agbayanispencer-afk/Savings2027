/* Service worker for Rocky's 2027 Savings.
   It saves a copy of the app on the phone so it opens without internet.
   To send an update to the phone: change any app file, then raise the number
   at the end of CACHE below by one and upload both files. */
const CACHE = "savings-v2";

const SHELL = ["./", "./index.html", "./manifest.webmanifest",
  "./icons/icon-180.png", "./icons/icon-192.png", "./icons/icon-512.png"];
const FONTS_CSS = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700&family=Manrope:wght@400;500;600;700&display=swap";
const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];

async function cacheFonts(cache) {
  // Best effort: the app still works with system fonts if this fails.
  try {
    const res = await fetch(FONTS_CSS);
    if (!res.ok) return;
    const css = await res.clone().text();
    await cache.put(FONTS_CSS, res);
    const urls = [...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g)].map(m => m[1]);
    await Promise.all([...new Set(urls)].map(u =>
      fetch(u).then(r => r.ok ? cache.put(u, r) : null).catch(() => null)));
  } catch (e) { /* offline during install: fonts get cached on next online visit */ }
}

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(SHELL.map(u => new Request(u, { cache: "reload" })));
    await cacheFonts(cache);
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith("savings-") && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

// The page asks the waiting update to take over when Rocky taps "Update".
self.addEventListener("message", event => {
  if (event.data === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Opening the app: always answer with the saved copy of index.html.
  if (req.mode === "navigate" && url.origin === self.location.origin) {
    event.respondWith((async () => {
      const hit = await caches.match(new URL("index.html", self.registration.scope).href, { ignoreSearch: true });
      return hit || fetch(req);
    })());
    return;
  }

  // App files and Google Fonts: use the saved copy, otherwise download and save it.
  if (url.origin === self.location.origin || FONT_HOSTS.includes(url.hostname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const hit = await cache.match(req, { ignoreVary: true, ignoreSearch: url.origin === self.location.origin });
      if (hit) return hit;
      const res = await fetch(req);
      if (res && (res.ok || res.type === "opaque") && FONT_HOSTS.includes(url.hostname)) cache.put(req, res.clone());
      return res;
    })());
  }
});
