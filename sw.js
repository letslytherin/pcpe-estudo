const CACHE='pcpe-56760f425c';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','livros/contabilidade-geral.json','livros/direito-administrativo.json','livros/direito-constitucional.json','livros/direito-penal.json','livros/direito-processual-penal.json','livros/estatistica.json','livros/informatica.json','livros/legislacao-estadual.json','livros/portugues.json','livros/raciocinio-logico.json','3d-administrativo.html','3d-constitucional.html','3d-contabilidade.html','3d-estatistica.html','3d-informatica.html','3d-legislacao-estadual.html','3d-logica.html','3d-penal.html','3d-portugues.html','3d-processo.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('pcpe-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.pathname.endsWith('.mp3'))return;
  if(r.mode==='navigate'){const pg=(u.pathname.match(/3d-[a-z-]+\.html$/)||['index.html'])[0];e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(pg,cp));}return res;}).catch(()=>caches.match(pg)));return;}
  if(u.origin===location.origin||u.hostname.endsWith('fonts.googleapis.com')||u.hostname.endsWith('fonts.gstatic.com')){
    e.respondWith(caches.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));}return res;}).catch(()=>hit);return hit||net;}));}
});
