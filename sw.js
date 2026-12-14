// TI Legends: guarda o jogo no aparelho para funcionar offline depois da primeira abertura.
// A versão abaixo é trocada sozinha a cada publicação (ferramentas/montar.js), para os celulares baixarem a atualização.
const CACHE='ti-legends-2b3e9917b0';
const ASSETS=['./','./index.html','./manifest.json','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||!r.url.startsWith(self.location.origin)) return;
  if(r.headers.has('range')||/\.mp4(\?|$)/.test(r.url)) return; // vídeo: deixa o navegador baixar direto (precisa de pedaços)
  if(r.mode==='navigate'){ // página: tenta a internet primeiro para pegar a versão nova
    e.respondWith(fetch(r).then(res=>{ const cp=res.clone(); caches.open(CACHE).then(c=>c.put('./index.html',cp)); return res; }).catch(()=>caches.match('./index.html')));
    return; }
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{ const cp=res.clone(); caches.open(CACHE).then(c=>c.put(r,cp)); return res; })));
});
