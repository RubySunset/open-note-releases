// Keeps the viewer itself on the phone, so that it opens without a
// connection. Notes are not its business: the page keeps those, and
// requests to GitHub pass by here untouched.
//
// The build fills in the version and the list of files.

const CACHE = "open-note-viewer-28ee2b980e1b";
const FILES = ["./assets/PageEditor-FGWl2xr3.js","./assets/index-B-nu-_e2.js","./assets/index-B2RHRRX3.css","./assets/opennote_merge_web-pxQnUVbi.wasm","./icon-180.png","./icon-192.png","./icon-512.png","./","./manifest.webmanifest"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: "reload" }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(names.filter((name) => name.startsWith("open-note-viewer-") && name !== CACHE).map((name) => caches.delete(name))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  const wanted = request.mode === "navigate" ? "./" : request;
  event.respondWith(
    caches
      .open(CACHE)
      .then((cache) => cache.match(wanted, { ignoreSearch: true }))
      .then((saved) => saved ?? fetch(request)),
  );
});
