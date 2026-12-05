const CACHE='protocol-0-shell-v4';
const FILES=['./','./index.html','./styles.css','./app.js','./ui.js','./storage.js','./progress.js','./timer.js','./manifest.webmanifest','./icons/icon.svg','./icons/icon-180.png','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('protocol-0-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin)return;
  event.respondWith(caches.match(request).then(cached=>{
    if(cached)return cached;
    return fetch(request).then(response=>{
      if(response.ok&&response.type==='basic')caches.open(CACHE).then(cache=>cache.put(request,response.clone()));
      return response;
    }).catch(()=>request.mode==='navigate'?caches.match('./index.html'):new Response('Офлайн: файл ещё не сохранён на устройстве.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}}));
  }));
});
