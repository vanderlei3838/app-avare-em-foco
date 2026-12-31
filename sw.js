const CACHE='avare-em-foco-app-v13';
const ARQUIVOS=['./','index.html','manifest.webmanifest','noticias.json','assets/bandeira-avare.jpg','assets/icon-bandeira-192.png','assets/icon-bandeira-512.png','assets/icon-bandeira-maskable-192.png','assets/icon-bandeira-maskable-512.png','assets/icon-bandeira-180.png','favicon.ico','assets/andreia.jpg','assets/bigbom.jpg','assets/status-que-vende.jpg','assets/narracao-manchete.mp3','assets/narracoes/ponto-facultativo.mp3','assets/narracoes/facilita.mp3','assets/narracoes/emergencia.mp3','assets/narracoes/pat-vagas.mp3','assets/narracoes/andreia.mp3','assets/narracoes/bigbom.mp3','assets/narracoes/status-que-vende.mp3','assets/narracoes/vitrine-cortesia.mp3','assets/narracoes/feira-lua.mp3','assets/narracoes/promocoes.mp3','assets/narracoes/policial-golpe-entrega.mp3','assets/narracoes/vacinacao-antirrabica.mp3','assets/narracoes/transito-capotamento-paranapanema.mp3','assets/narracoes/transito-bmw-paulo-novaes.mp3','assets/narracoes/temporal-vila-martins.mp3','assets/narracoes/santa-casa-cirurgia.mp3','assets/narracoes/policial-procurado-paraiba.mp3','assets/narracoes/policial-medida-protetiva.mp3','assets/narracoes/policial-fiacao-250mil.mp3','assets/narracoes/policial-dig-alimentos.mp3','assets/narracoes/operacao-ano-novo.mp3','assets/narracoes/falta-agua-vila-jardim.mp3','assets/narracoes/corrida-elias-ward.mp3','assets/narracoes/balanco-industria-comercio.mp3','assets/narracoes/arvore-vila-operaria.mp3','assets/narracoes/policial-faca-idosos.mp3','assets/narracoes/corrida-kids.mp3','assets/narracoes/ubs-costa-azul-furto.mp3','assets/narracoes/transito-caminhao-castello.mp3','assets/narracoes/pronto-socorro-desfibriladores.mp3','assets/narracoes/fampop-reconhecimento.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQUIVOS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  const redePrimeiro=url.origin===location.origin&&(url.pathname.endsWith('/')||url.pathname.endsWith('index.html')||url.pathname.endsWith('noticias.json')||url.pathname.endsWith('manifest.webmanifest')||url.pathname.endsWith('sw.js'));
  if(redePrimeiro){
    e.respondWith(fetch(e.request).then(r=>{const copia=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copia));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
  }else if(url.origin===location.origin){
    e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
  }
});
