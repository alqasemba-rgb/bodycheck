const C='bc-shell-v4';
const SHELL=['./','./index.html','./ort.wasm.min.js','./ort-wasm-simd-threaded.mjs','./ort-wasm-simd-threaded.wasm','./mp/vision_bundle.mjs','./mp/vision_wasm_internal.js','./mp/vision_wasm_internal.wasm','./luxe.css','./luxe.js','./emblem.svg','./fonts/fonts.css','./fonts/plex-arabic-400-normal.woff2','./fonts/plex-arabic-600-normal.woff2','./fonts/naskh-ar-600.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/models/'))return;
 const nav=q.mode==='navigate';
 e.respondWith(fetch(q).then(r=>{if(r.ok&&r.type==='basic'){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp))}return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||(nav?caches.match('./index.html'):new Response('offline',{status:503,headers:{'Content-Type':'text/plain'}})))))});
