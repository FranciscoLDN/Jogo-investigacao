const CACHE='casos-meia-noite-v24-acessorios-cores-nome-capitulo';
const FILES=['./','./index.html','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',e=>{
 e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys()
  .then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);
 const isPage=e.request.mode==='navigate'||url.pathname.endsWith('/')||url.pathname.endsWith('/index.html');
 if(isPage){
  // Página sempre da rede primeiro: versão nova entra sem precisar limpar
  // cache nem fechar e reabrir o app. Sem internet, usa a cópia guardada.
  e.respondWith(
   fetch(e.request).then(res=>{
    const copy=res.clone();
    caches.open(CACHE).then(c=>c.put('./index.html',copy));
    return res;
   }).catch(()=>caches.match('./index.html').then(r=>r||caches.match('./')))
  );
  return;
 }
 // Demais arquivos: cópia guardada na hora, atualizando por trás.
 e.respondWith(
  caches.match(e.request).then(cached=>{
   const network=fetch(e.request).then(res=>{
    const copy=res.clone();
    caches.open(CACHE).then(c=>c.put(e.request,copy));
    return res;
   }).catch(()=>cached);
   return cached||network;
  })
 );
});
