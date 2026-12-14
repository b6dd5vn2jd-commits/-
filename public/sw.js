const CACHE='pylearn-v6';
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(['/','/index.html','/manifest.webmanifest','/icons/icon.svg','/icons/learning.svg','/content/index.json',...['pyodide.mjs','pyodide.asm.js','pyodide.asm.wasm','python_stdlib.zip','pyodide-lock.json'].map(x=>'/pyodide/'+x)]);
 const html=await (await cache.match('/index.html')).text();
 await cache.addAll([...html.matchAll(/(?:src|href)=["'](\/assets\/[^"']+)["']/g)].map(m=>m[1]));
 const index=await (await cache.match('/content/index.json')).json();
 await cache.addAll(index.levels.flatMap(l=>l.modules.flatMap(m=>m.lessons.map(x=>'/content/'+x.file))));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('pylearn-')&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{const r=event.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const res=await fetch(r);if(res.ok)await cache.put(r,res.clone());return res;}catch{return await cache.match(r)||(r.mode==='navigate'?await cache.match('/index.html'):null)||new Response('Офлайн',{status:503});}})());});