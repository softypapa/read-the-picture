const CACHE="read-the-picture-v2";
const FILES=["./", "./index.html", "./style.css?v=2", "./cards.js", "./app.js?v=2", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./art/11122.jpg", "./art/11140.jpg", "./art/11145.jpg", "./art/11417.jpg", "./art/435702.jpg", "./art/435809.jpg", "./art/435868.jpg", "./art/435997.jpg", "./art/436012.jpg", "./art/436524.jpg", "./art/436528.jpg", "./art/436535.jpg", "./art/436947.jpg", "./art/437549.jpg", "./art/437658.jpg", "./art/437749.jpg", "./art/437881.jpg", "./art/437980.jpg", "./art/438817.jpg", "./art/459112.jpg"];

self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('read-the-picture-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;
 e.respondWith(caches.open(CACHE).then(async c=>await c.match(e.request) || (e.request.mode==='navigate'?await c.match('./index.html') || fetch(e.request):fetch(e.request))));
});
