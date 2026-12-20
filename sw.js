/* Money Bag service worker: network-first, falls back to the cache when offline */
const V='mb-v2',CORE=['./','index.html','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png','privacy.html','terms.html','fonts/baloo-da-2-bengali-600-normal.woff2','fonts/baloo-da-2-bengali-800-normal.woff2','fonts/baloo-da-2-latin-600-normal.woff2','fonts/baloo-da-2-latin-800-normal.woff2','fonts/fonts.css','fonts/hind-siliguri-bengali-400-normal.woff2','fonts/hind-siliguri-bengali-500-normal.woff2','fonts/hind-siliguri-bengali-600-normal.woff2','fonts/hind-siliguri-latin-400-normal.woff2','fonts/hind-siliguri-latin-500-normal.woff2','fonts/hind-siliguri-latin-600-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return; /* Google sign-in, Drive and fonts always go straight to the network */
  e.respondWith(
    fetch(r).then(res=>{
      if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}
      return res;
    }).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error())))
  );
});
