// Service worker de «Avril y Matías»: app disponible sin conexión y capítulos guardados servidos desde la caché.
// Al cambiar index.html o agregar capítulos, sube SHELL a la siguiente versión (v2, v3…).
const SHELL = "ayM-shell-v3";
const AUDIO = "ayM-audio-v1";
const FILES = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];

self.addEventListener("install", ev => {
  ev.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", ev => {
  ev.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== SHELL && k !== AUDIO).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function audioResponse(req) {
  const cached = await (await caches.open(AUDIO)).match(req.url);
  if (!cached) return fetch(req);
  const range = req.headers.get("range");
  if (!range) return cached;
  const buf = await cached.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
  const size = buf.byteLength;
  let start = m[1] ? parseInt(m[1], 10) : 0;
  let end = m[2] ? parseInt(m[2], 10) : size - 1;
  if (!m[1] && m[2]) { start = size - parseInt(m[2], 10); end = size - 1; }
  end = Math.min(end, size - 1);
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {"Content-Type": "audio/mpeg", "Content-Range": `bytes ${start}-${end}/${size}`,
              "Content-Length": String(end - start + 1), "Accept-Ranges": "bytes"}
  });
}

self.addEventListener("fetch", ev => {
  const req = ev.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.pathname.endsWith(".mp3")) { ev.respondWith(audioResponse(req)); return; }
  if (url.origin === location.origin) {
    // Red primero (para recibir capítulos nuevos); sin conexión, la copia guardada.
    ev.respondWith(fetch(req).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(SHELL).then(c => c.put(req, copy)); }
      return r;
    }).catch(() => caches.match(req, {ignoreSearch: true}).then(r => r || caches.match("index.html"))));
    return;
  }
  // Fuentes de Google: caché primero.
  ev.respondWith(caches.match(req).then(r => r || fetch(req).then(resp => {
    const copy = resp.clone(); caches.open(SHELL).then(c => c.put(req, copy)); return resp;
  })));
});
