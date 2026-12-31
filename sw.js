// Giữ sẵn bản mới nhất để mạng yếu vẫn mở được. Có mạng thì luôn lấy bản mới trước.
const KHO='md-1',NGOAI='md-ngoai-1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const so=u=>{const m=/\/ban-(\d+)\.html$/.exec(new URL(u).pathname);return m?+m[1]:0};
async function giu(r,p){const c=await caches.open(KHO),k=new URL(r.url);k.search='';k.hash='';await c.put(k.href,p.clone());const n=so(k.href);if(n){const cu=await c.match('so-moi');const s=cu?+(await cu.text()):0;if(n>=s){await c.put('so-moi',new Response(String(n)));await c.put('moi',p.clone());for(const q of await c.keys()){const m=so(q.url);if(m&&m<n)await c.delete(q)}}}}
const cho=ms=>new Promise((_,k)=>setTimeout(()=>k(new Error('cham')),ms));
async function trang(e){const r=e.request;
 try{const p=await Promise.race([fetch(r),cho(r.mode==='navigate'?9000:15000)]);if(p.ok&&r.method==='GET')e.waitUntil(giu(r,p.clone()));return p}
 catch(x){const c=await caches.open(KHO),u=new URL(r.url);u.search='';u.hash='';
  if(r.mode==='navigate'){const p=await c.match('moi');if(p)return p}
  const p=await c.match(u.href);if(p)return r.method==='HEAD'?new Response(null,{status:200}):p;
  if(r.method==='HEAD')return new Response(null,{status:404});throw x}}
async function ngoai(r){const c=await caches.open(NGOAI),p=await c.match(r);if(p)return p;const q=await fetch(r);if(q.ok||q.type==='opaque')c.put(r,q.clone());return q}
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'&&r.method!=='HEAD')return;
 if(u.origin===location.origin)return e.respondWith(trang(e));
 if(/^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net)$/.test(u.hostname))e.respondWith(ngoai(r))});
