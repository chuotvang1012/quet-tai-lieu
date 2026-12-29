// Lưu ứng dụng để mở được khi mất mạng. Có mạng thì luôn lấy bản mới nhất.
const C='quet-v1',FILES=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "fonts/be-vietnam-pro-latin-400-normal.woff2", "fonts/be-vietnam-pro-latin-600-normal.woff2", "fonts/be-vietnam-pro-latin-800-normal.woff2", "fonts/be-vietnam-pro-vietnamese-400-normal.woff2", "fonts/be-vietnam-pro-vietnamese-600-normal.woff2", "fonts/be-vietnam-pro-vietnamese-800-normal.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
if(r.mode==='navigate')e.respondWith((async()=>{const c=await caches.open(C);try{const f=await fetch(r,{signal:AbortSignal.timeout(4000)});if(f.ok&&!f.redirected)c.put('./',f.clone());return f}catch{return await c.match('./')||Response.error()}})());
else e.respondWith(caches.match(r).then(m=>m||fetch(r)))});
