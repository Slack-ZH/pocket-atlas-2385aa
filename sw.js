const base=self.registration.scope, prefix='offline-atlas:'+new URL(base).pathname+':', current=prefix+'87fe8624aef8707', index=new URL('./',base).href, icon=new URL('icon.png',base).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(current);
 const r=await fetch(index,{cache:'reload',credentials:'omit',referrerPolicy:'no-referrer'});
 if(!r.ok||!r.headers.get('content-type')?.includes('text/html'))throw new Error('Waiting for itinerary');
 await c.put(index,r);
 try{const ic=await fetch(icon,{cache:'reload',credentials:'omit'});if(ic.ok)await c.put(icon,ic)}catch{}
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==current)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);u.hash='';u.search='';
 if(u.href!==index&&u.href!==icon&&u.href!==new URL('index.html',base).href)return;
 e.respondWith((async()=>{const c=await caches.open(current);return(await c.match(u.href===icon?icon:index))||fetch(e.request)})())
});
