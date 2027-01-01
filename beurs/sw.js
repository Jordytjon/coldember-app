const C='reistest-e9770bebd9',F=["./", "manifest.json", "img/R01.jpg", "img/R02.jpg", "img/R03.jpg", "img/R04.jpg", "img/R05.jpg", "img/R06.jpg", "img/R07.jpg", "img/R08.jpg", "img/R09.jpg", "img/R12.jpg", "img/R16.jpg", "img/icon-192.png", "img/icon-512.png", "img/kili.jpg", "img/logo.png", "img/mang.jpg", "img/nangma.jpg", "img/peak.jpg", "img/sil.jpg"];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('reistest-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(caches.open(C).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
