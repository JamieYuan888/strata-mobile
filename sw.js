const resources=["index.html","engine.js","game.js","room.html","collection.js","gallery.js","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest"];
const root=self.registration.scope,prefix='strata-mobile:'+root+':',current=prefix+'495c4e94b2302ce3';
const urls=resources.map(p=>new URL(p,root).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(current);
 await cache.addAll(urls.map(u=>new Request(u,{cache:'reload'})));
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==current)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 u.search='';u.hash='';
 const key=u.href===root?new URL('index.html',root).href:u.href;
 if(!urls.includes(key))return;
 e.respondWith(caches.open(current).then(c=>c.match(key)).then(cached=>cached||fetch(e.request)));
});
