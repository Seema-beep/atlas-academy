const CACHE = "atlas-academy-v74";
const ASSETS = [
  "./",
  "./index.html",
  "./pay.html",
  "./razorpay.html",
  "./styles.css",
  "./icon.svg",
  "./manifest.json",
  "./firebase-config.js",
  "./auth.js",
  "./receipts.js",
  "./voice-engine.js",
  "./voiceover-studio.js",
  "./famous-upgrade.js",
  "./v40-worldclass.js",
  "./course-platform.js",
  "./teachers-run.js",
  "./ncert-hub.js",
  "./jee-models.js",
  "./neet-models.js",
  "./app.js",
  "./director.js",
  "./ambassador.js",
  "./ultimate.js",
  "./ultimate-2.js",
  "./ai-brain.js",
  "./ai-hub.js",
  "./atlas-studios.js",
  "./atlas-arena.js",
  "./atlas-future.js",
  "./atlas-institute.js",
  "./atlas-universe.js",
  "./atlas-intelligence.js",
  "./atlas-simulators.js",
  "./atlas-global.js",
  "./atlas-ventures.js",
  "./atlas-campus-admin.js",
  "./atlas-access.js",
  "./atlas-pathways.js",
  "./world-class.js",
  "./labs-mega.js",
  "./labs-ncert.js",
  "./labs.js",
  "./labs-extra.js",
  "./labs-upgrade.js",
  "./abacus-cert.js",
  "./my-lab.js",
  "./pptx-studio.js",
  "./videos-courses.js",
  "./assets/kaaji-teacher.jpg",
  "./assets/kaaji-lab.jpg",
  "./assets/kaaji-space.jpg",
  "./assets/tejash-bhuyan.jpg",
  "./assets/manvik-talukdar.jpg",
  "./data/curriculum.js",
  "./data/elements.js",
  "./data/solar.js",
  "./data/quizzes.js",
  "./data/flashcards.js",
  "./data/expansion.js",
  "./data/expansion-2.js",
  "./data/expansion-3.js",
  "./data/expansion-4.js",
  "./data/expansion-5.js",
  "./data/expansion-6.js",
  "./data/courses.js",
  "./data/ncert.js"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.pathname.includes("/api/") || url.pathname.includes("/.netlify/")) return;
  // Network-first for HTML, JS & CSS so all visitors get updates immediately!
  if (e.request.mode === "navigate" || /\.(html|js|css)$/i.test(url.pathname) || url.pathname.endsWith("/")) {
    e.respondWith(
      fetch(e.request).then((res) => {
        if (res.ok && url.origin === self.location.origin) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      }).catch(() => caches.match(e.request).then((hit) => hit || caches.match("./index.html")))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
      if (res.ok && url.origin === self.location.origin) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match("./index.html")))
  );
});
