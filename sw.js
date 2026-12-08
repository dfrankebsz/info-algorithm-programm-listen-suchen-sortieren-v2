const CACHE = "sonnenbad-listen-suchen-sortieren-v3";
const ASSETS = [
  "./", "./index.html", "./styles.css", "./script.js", "./account.js", "./patch-course.js", "./course-extras.js", "./material/kiosk_algorithmen.py",
  "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png",
  "./assets/uml/00_allgemeines_listenschema.svg", "./assets/uml/01_liste_lesen.svg", "./assets/uml/02_werte_erfassen.svg", "./assets/uml/05_parallele_listen.svg", "./assets/uml/03_liste_durchlaufen.svg",
  "./assets/uml/04_liste_auswerten.svg", "./assets/uml/01_verfahrenswahl.svg",
  "./assets/uml/04_linear.svg", "./assets/uml/05_binaer.svg", "./assets/uml/02_bubble.svg",
  "./assets/uml/03_selection.svg"
];
self.addEventListener("install", event => { event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener("activate", event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))); self.clients.claim(); });
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if(url.origin!==location.origin) return;
  if (url.pathname.startsWith("/.netlify/functions/")) return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response.ok && url.origin === location.origin) { const clone = response.clone(); caches.open(CACHE).then(cache => cache.put(event.request, clone)); }
    return response;
  }).catch(() => caches.match("./index.html"))));
});
