// Change the version after editing files so devices fetch the new copy.
const V='abc-v11';
const FILES=['./','index.html','data.js','images.js','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','apple-touch-icon.png','LICENSE-images.txt'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('abc-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  // The demo has its own service worker and cache.
  if(e.request.method!=='GET'||url.origin!==location.origin||url.pathname.startsWith(new URL('demo/',registration.scope).pathname))return;
  e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(err=>{
    if(e.request.mode==='navigate')return c.match('index.html');
    throw err;
  }))));
});
