const V='koine-__BUILD__',CORE=['./','./app.css?v=__BUILD__','./inicio.js?v=__BUILD__','./app.js?v=__BUILD__'];
/* al actualizar se vuelven a bajar los territorios que ya usaba este teléfono; si falta alguno, se queda la versión anterior, que sí abre sin internet */
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil((async()=>{const c=await caches.open(V);await c.addAll(CORE);const T=new Set();
 for(const k of await caches.keys())if(k.indexOf('koine-')===0&&k!=='koine-tiles')for(const r of await (await caches.open(k)).keys()){const m=/datos\/(\w+)\.js/.exec(r.url);if(m)T.add(m[1])}
 for(const t of T)await c.add('./datos/'+t+'.js?v=__BUILD__')})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.indexOf('koine-')===0&&k!==V&&k!=='koine-tiles').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
function race(p,ms){return new Promise((res,rej)=>{const t=setTimeout(()=>rej(new Error('t')),ms);p.then(r=>{clearTimeout(t);res(r)},e=>{clearTimeout(t);rej(e)})})}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.hostname==='tile.openstreetmap.org'){e.respondWith(caches.open('koine-tiles').then(c=>c.match(r)).then(h=>h||fetch(r).then(n=>{if(n.ok){const cp=n.clone();caches.open('koine-tiles').then(c=>c.put(r,cp))}return n})).catch(()=>fetch(r)));return}
 if(u.origin!==location.origin)return;
 const scope=new URL(self.registration.scope).pathname;
 if(r.mode==='navigate'&&(u.pathname===scope||u.pathname===scope+'index.html')){
  const net=fetch(r).then(n=>{if(n.ok&&!n.redirected){const cp=n.clone();caches.open(V).then(c=>c.put('./',cp))}return n});
  e.respondWith(caches.match('./').then(h=>h?race(net,3000).catch(()=>h):net).catch(()=>fetch(r)));return}
 if(u.search.indexOf('v=__BUILD__')>=0){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(n=>{if(n.ok){const cp=n.clone();caches.open(V).then(c=>c.put(r,cp))}return n})).catch(()=>fetch(r)))}
});