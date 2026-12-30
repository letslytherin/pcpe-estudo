const CACHE='pcpe-905e4807ec';
const CORE=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "3d-administrativo.html", "3d-constitucional.html", "3d-contabilidade.html", "3d-estatistica.html", "3d-informatica.html", "3d-legislacao-estadual.html", "3d-logica.html", "3d-penal.html", "3d-portugues.html", "3d-processo.html", "app.bin?v=d4b99e826062", "3d-administrativo.bin?v=8697c556e48d", "3d-constitucional.bin?v=52f91981b38f", "3d-contabilidade.bin?v=fa54ed65c023", "3d-estatistica.bin?v=5b5229848855", "3d-informatica.bin?v=243c4159d4bf", "3d-legislacao-estadual.bin?v=eece3574c324", "3d-logica.bin?v=b5f1d6ac9894", "3d-penal.bin?v=23bbefeb73a2", "3d-portugues.bin?v=817c13d7dc84", "3d-processo.bin?v=79d1aab1717f", "livros/contabilidade-geral.bin?v=60faf64b58dd", "livros/direito-administrativo.bin?v=e3875e4da1b9", "livros/direito-constitucional.bin?v=3d137bb1503a", "livros/direito-penal.bin?v=f49c1baa7159", "livros/direito-processual-penal.bin?v=55008e836aa5", "livros/estatistica.bin?v=ad4fe7f2bf83", "livros/informatica.bin?v=6705305907e9", "livros/legislacao-estadual.bin?v=579e23c4b0a5", "livros/portugues.bin?v=21e4e8f39f64", "livros/raciocinio-logico.bin?v=37f95d5d2b59"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('pcpe-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.pathname.includes('/podcast/'))return;
  if(r.mode==='navigate'){const pg=(u.pathname.match(/3d-[a-z-]+\.html$/)||['index.html'])[0];e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(pg,cp));}return res;}).catch(()=>caches.match(pg)));return;}
  /* arquivo trancado: o nome traz a versão, então o guardado sempre serve; sem internet, vale a versão que houver */
  if(u.origin===location.origin&&u.pathname.endsWith('.bin')&&u.search){e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));}return res;}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||Response.error()))));return;}
  if(u.origin===location.origin||u.hostname.endsWith('fonts.googleapis.com')||u.hostname.endsWith('fonts.gstatic.com')){
    e.respondWith(caches.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));}return res;}).catch(()=>hit);return hit||net;}));}
});
