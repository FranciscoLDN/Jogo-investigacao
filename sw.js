const CACHE='casos-meia-noite-v40-icone-3d';
const FILES=['./','./index.html','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png','./assets/final3d/fundo-01.webp','./assets/final3d/fundo-02.webp','./assets/final3d/fundo-03.webp','./assets/final3d/fundo-04.webp','./assets/final3d/fundo-05.webp','./assets/final3d/fundo-06.webp','./assets/final3d/fundo-07.webp','./assets/final3d/fundo-08.webp','./assets/final3d/fundo-09.webp','./assets/final3d/fundo-10.webp','./assets/final3d/fundo-11.webp','./assets/final3d/fundo-12.webp','./assets/final3d/fundo-13.webp','./assets/final3d/fundo-14.webp','./assets/final3d/fundo-15.webp','./assets/final3d/fundo-16.webp','./assets/final3d/fundo-17.webp','./assets/final3d/fundo-18.webp','./assets/final3d/fundo-19.webp','./assets/final3d/fundo-20.webp','./assets/final3d/inv-m-serio.webp','./assets/final3d/inv-f-serio.webp','./assets/final3d/delegada-serio.webp','./assets/final3d/culpado-m-surpreso.webp','./assets/final3d/inv-m-surpreso.webp','./assets/final3d/inv-f-surpreso.webp','./assets/final3d/culpado-m-raiva.webp','./assets/final3d/culpada-f-raiva.webp','./assets/final3d/culpado-m-preso.webp','./assets/final3d/culpada-f-preso.webp','./assets/final3d/inv-m-sorriso.webp','./assets/final3d/inv-f-sorriso.webp','./assets/final3d/delegada-sorriso.webp','./assets/personagens3d/suspeito-m1.webp','./assets/personagens3d/suspeito-m2.webp','./assets/personagens3d/suspeito-m3.webp','./assets/personagens3d/suspeito-m4.webp','./assets/personagens3d/suspeito-m5.webp','./assets/personagens3d/suspeito-m6.webp','./assets/personagens3d/suspeito-m7.webp','./assets/personagens3d/suspeito-m8.webp','./assets/personagens3d/suspeito-f1.webp','./assets/personagens3d/suspeito-f2.webp','./assets/personagens3d/suspeito-f3.webp','./assets/personagens3d/suspeito-f4.webp','./assets/personagens3d/suspeito-f5.webp','./assets/personagens3d/suspeito-f6.webp','./assets/personagens3d/suspeito-f7.webp','./assets/personagens3d/suspeito-f8.webp'];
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
