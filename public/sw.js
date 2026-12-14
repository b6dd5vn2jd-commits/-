const CACHE='pylearn-__BUILD_ID__';
const PRECACHE=/*__PRECACHE__*/[];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(['/',...PRECACHE]);await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('pylearn-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 const r=event.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);
  if(new URL(r.url).pathname.startsWith('/assets/')||new URL(r.url).pathname.startsWith('/pyodide/')){const hit=await cache.match(r);if(hit)return hit}
  try{const res=await fetch(r);if(res.ok){await cache.put(r,res.clone());return res}return (await cache.match(r))||res}
  catch{return await cache.match(r)||(r.mode==='navigate'?await cache.match('/index.html'):null)||new Response('Офлайн',{status:503})}
 })())
});
