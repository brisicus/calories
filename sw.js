// Garde l'app sur le téléphone. La version et la liste des fichiers sont remplies à la compilation (vite.config.ts).
const CACHE = "calories-73a93d0253", LECTURE = "calories-lecture-7";
// « reload » : l'hébergeur fait garder les fichiers 10 minutes, une mise à jour prendrait sinon l'ancienne page d'accueil
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./","./ciqual.json","./manifest.webmanifest","./icone-180.png","./icone-192.png","./icone-512.png","./assets/index-Cr-cCoTU.js","./assets/lecture-BWg6BGTh.js","./assets/reader-3AoHesbB.js","./assets/index-Aoa4EjUk.css","./assets/zxing_reader-xXr49bmf.wasm"].map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith("calories-") && k !== CACHE && k !== LECTURE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  // Lecture d'étiquettes (plusieurs Mo) : gardée à la première utilisation
  const lecture = u.pathname.includes("/ocr/");
  e.respondWith(caches.match(e.request, { ignoreSearch: true, ignoreVary: true }).then(r => r || fetch(e.request).then(n => {
    if (n.ok && lecture) { const c = n.clone(); e.waitUntil(caches.open(LECTURE).then(k => k.put(e.request, c))); }
    return n;
  })));
});
