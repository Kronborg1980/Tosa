/* Tosa service worker: appen virker offline.
   - App-filer: vis gemt version straks, hent ny i baggrunden.
   - Modeller, lydfiler og biblioteker (faste versioner): gem én gang, brug altid den gemte. */
const CACHE='tosa-v15';
const BIG='tosa-big-v1';
const SHELL=['./','./index.html','./content.js','./firebase-config.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==BIG).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||r.headers.get('range'))return;
  const u=new URL(r.url);
  const own=u.origin===location.origin;
  const big=(own&&/\/(models|audio)\//.test(u.pathname)&&!/index\.json$|meta\.json$/.test(u.pathname))||u.hostname==='cdn.jsdelivr.net';
  const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(big){
    e.respondWith(caches.open(BIG).then(async c=>{
      const hit=await c.match(r);if(hit)return hit;
      const res=await fetch(r);if(res&&res.status===200)c.put(r,res.clone()).catch(()=>{});return res;
    }));
    return;
  }
  if(!own&&!font)return; /* AI-kald o.l. går direkte til nettet */
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(r,{ignoreSearch:own});
    const net=fetch(r).then(res=>{if(res&&res.status===200||res.type==='opaque')c.put(r,res.clone()).catch(()=>{});return res}).catch(()=>hit);
    return hit||net;
  }));
});
