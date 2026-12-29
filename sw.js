const C='basira-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// الشبكة أولاً حتى تصل التحديثات، والنسخة المخزنة عند انقطاع الإنترنت
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const c=res.clone();caches.open(C).then(k=>k.put(r,c))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||Response.error())))});
