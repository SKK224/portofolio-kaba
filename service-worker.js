
const CACHE="sk-v6-4-visuals-translations";
const ASSETS=["assets/images/gbis-poster.webp","assets/images/gbis-icon.webp","assets/images/sekou-avatar.webp","assets/images/sekou-pink-suit.webp","assets/images/sekou-studio.webp","assets/images/sekou-vision.webp","assets/images/sekou-blue-suit.webp","operations-pulse.html","clientflow.html","schoolflow.html","404.html", "about.html", "admin.html", "assistant.html", "contact.html", "demo.html", "downloads.html", "experience.html", "gbis-services.html", "gbis-solutions.html", "gbis-vision.html", "gbis.html", "index.html", "journal.html", "projects.html", "resources.html", "services.html", "skills.html", "style.css", "design-v6.css", "script.js", "analytics-config.js", "manifest.webmanifest", "assets/images/sekou-office.webp", "assets/images/sekou-gbis.webp", "assets/images/gbis-icon.jpg", "assets/images/gbis-horizontal.webp", "assets/images/gbis-resources-hero.webp", "assets/images/gbis-services-hero.webp", "assets/images/gbis-projects-hero.webp", "assets/images/gbis-clientflow-case.webp", "assets/images/gbis-schoolflow-case.webp", "assets/images/gbis-operations-case.webp", "assets/images/gbis-digital-skills.webp", "assets/documents/sekou-kaba-cv.pdf"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET") return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(response=>{
    const copy=response.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return response;
  }).catch(()=>caches.match("404.html"))));
});
