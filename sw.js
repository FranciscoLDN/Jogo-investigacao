const CACHE='casos-meia-noite-v50-elenco-pronto';
const FILES=["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png", "./assets/elenco/m1.webp", "./assets/elenco/m2.webp", "./assets/elenco/m3.webp", "./assets/elenco/m4.webp", "./assets/elenco/m5.webp", "./assets/elenco/m6.webp", "./assets/elenco/f1.webp", "./assets/elenco/f2.webp", "./assets/elenco/f3.webp", "./assets/elenco/f4.webp", "./assets/elenco/f5.webp", "./assets/elenco/f6.webp", "./assets/final3d/culpada-f-preso.webp", "./assets/final3d/culpada-f-raiva.webp", "./assets/final3d/culpado-m-preso.webp", "./assets/final3d/culpado-m-raiva.webp", "./assets/final3d/culpado-m-surpreso.webp", "./assets/final3d/delegada-serio.webp", "./assets/final3d/delegada-sorriso.webp", "./assets/final3d/fundo-01.webp", "./assets/final3d/fundo-02.webp", "./assets/final3d/fundo-03.webp", "./assets/final3d/fundo-04.webp", "./assets/final3d/fundo-05.webp", "./assets/final3d/fundo-06.webp", "./assets/final3d/fundo-07.webp", "./assets/final3d/fundo-08.webp", "./assets/final3d/fundo-09.webp", "./assets/final3d/fundo-10.webp", "./assets/final3d/fundo-11.webp", "./assets/final3d/fundo-12.webp", "./assets/final3d/fundo-13.webp", "./assets/final3d/fundo-14.webp", "./assets/final3d/fundo-15.webp", "./assets/final3d/fundo-16.webp", "./assets/final3d/fundo-17.webp", "./assets/final3d/fundo-18.webp", "./assets/final3d/fundo-19.webp", "./assets/final3d/fundo-20.webp", "./assets/final3d/inv-f-serio.webp", "./assets/final3d/inv-f-sorriso.webp", "./assets/final3d/inv-f-surpreso.webp", "./assets/final3d/inv-m-serio.webp", "./assets/final3d/inv-m-sorriso.webp", "./assets/final3d/inv-m-surpreso.webp", "./assets/final3d/inv-f-curto.webp", "./assets/final3d/inv-f-coque.webp", "./assets/final3d/inv-f-careca.webp", "./assets/final3d/inv-m-longo.webp", "./assets/final3d/inv-m-coque.webp", "./assets/final3d/inv-m-careca.webp", "./assets/personagens3d/caso01-s1.webp", "./assets/personagens3d/caso01-s2.webp", "./assets/personagens3d/caso01-s3.webp", "./assets/personagens3d/caso01-s4.webp", "./assets/personagens3d/caso02-s1.webp", "./assets/personagens3d/caso02-s2.webp", "./assets/personagens3d/caso02-s3.webp", "./assets/personagens3d/caso02-s4.webp", "./assets/personagens3d/caso03-s1.webp", "./assets/personagens3d/caso03-s2.webp", "./assets/personagens3d/caso03-s3.webp", "./assets/personagens3d/caso03-s4.webp", "./assets/personagens3d/caso04-s1.webp", "./assets/personagens3d/caso04-s2.webp", "./assets/personagens3d/caso04-s3.webp", "./assets/personagens3d/caso04-s4.webp", "./assets/personagens3d/caso05-s1.webp", "./assets/personagens3d/caso05-s2.webp", "./assets/personagens3d/caso05-s3.webp", "./assets/personagens3d/caso05-s4.webp", "./assets/personagens3d/caso06-s1.webp", "./assets/personagens3d/caso06-s2.webp", "./assets/personagens3d/caso06-s3.webp", "./assets/personagens3d/caso06-s4.webp", "./assets/personagens3d/caso07-s1.webp", "./assets/personagens3d/caso07-s2.webp", "./assets/personagens3d/caso07-s3.webp", "./assets/personagens3d/caso07-s4.webp", "./assets/personagens3d/caso08-s1.webp", "./assets/personagens3d/caso08-s2.webp", "./assets/personagens3d/caso08-s3.webp", "./assets/personagens3d/caso08-s4.webp", "./assets/personagens3d/caso09-s1.webp", "./assets/personagens3d/caso09-s2.webp", "./assets/personagens3d/caso09-s3.webp", "./assets/personagens3d/caso09-s4.webp", "./assets/personagens3d/caso10-s1.webp", "./assets/personagens3d/caso10-s2.webp", "./assets/personagens3d/caso10-s3.webp", "./assets/personagens3d/caso10-s4.webp", "./assets/personagens3d/caso11-s1.webp", "./assets/personagens3d/caso11-s2.webp", "./assets/personagens3d/caso11-s3.webp", "./assets/personagens3d/caso11-s4.webp", "./assets/personagens3d/caso12-s1.webp", "./assets/personagens3d/caso12-s2.webp", "./assets/personagens3d/caso12-s3.webp", "./assets/personagens3d/caso12-s4.webp", "./assets/personagens3d/caso13-s1.webp", "./assets/personagens3d/caso13-s2.webp", "./assets/personagens3d/caso13-s3.webp", "./assets/personagens3d/caso13-s4.webp", "./assets/personagens3d/caso14-s1.webp", "./assets/personagens3d/caso14-s2.webp", "./assets/personagens3d/caso14-s3.webp", "./assets/personagens3d/caso14-s4.webp", "./assets/personagens3d/caso15-s1.webp", "./assets/personagens3d/caso15-s2.webp", "./assets/personagens3d/caso15-s3.webp", "./assets/personagens3d/caso15-s4.webp", "./assets/personagens3d/caso16-s1.webp", "./assets/personagens3d/caso16-s2.webp", "./assets/personagens3d/caso16-s3.webp", "./assets/personagens3d/caso16-s4.webp", "./assets/personagens3d/caso17-s1.webp", "./assets/personagens3d/caso17-s2.webp", "./assets/personagens3d/caso17-s3.webp", "./assets/personagens3d/caso17-s4.webp", "./assets/personagens3d/caso18-s1.webp", "./assets/personagens3d/caso18-s2.webp", "./assets/personagens3d/caso18-s3.webp", "./assets/personagens3d/caso18-s4.webp", "./assets/personagens3d/caso19-s1.webp", "./assets/personagens3d/caso19-s2.webp", "./assets/personagens3d/caso19-s3.webp", "./assets/personagens3d/caso19-s4.webp", "./assets/personagens3d/caso20-s1.webp", "./assets/personagens3d/caso20-s2.webp", "./assets/personagens3d/caso20-s3.webp", "./assets/personagens3d/caso20-s4.webp"];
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
