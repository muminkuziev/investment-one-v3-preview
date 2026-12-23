const CACHE_NAME = "investment-one-v3-hybrid-v3-real-uzb";
const ASSETS = [
  "./",
  "./index.html",
  "./fonts.css",
  "./styles.css",
  "./app.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./media/hero_01_tashkent_city.webp",
  "./media/hero_02_samarkand_airport.webp",
  "./media/hero_03_jizzax_afrosiyob.webp",
  "./media/hero_04_navoiy_ies.webp",
  "./media/hero_05_olmaliq_okmk.webp",
  "./media/hero_06_tashkent_city_night.webp",
  "./data/public_investors.json",
  "./data/public_regions_14.json",
  "./data/public_countries_67.json",
  "./data/public_projects.json",
  "./data/public_analytics.json",
  "./data/uzbekistan_adm1_svg.json",
  "./data/media_provenance.json"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url);
  if (u.pathname.startsWith("/api/") || u.pathname.startsWith("/private_data")) return;
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request).then((resp) => {
      if (resp.ok && u.origin === self.location.origin) {
        const clone = resp.clone();
        caches.open(CACHE_NAME).then((c) => c.put(e.request, clone));
      }
      return resp;
    }).catch(() => caches.match("./index.html")))
  );
});
