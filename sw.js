const CACHE='lilium-shell-1';
const base=self.registration.scope;
const asset=p=>new URL(p,base).href;
const FILES=['index.html','style.css','app.js','core.mjs','manifest.webmanifest','assets/lily.svg','assets/icon-192.png','assets/icon-512.png'].map(asset);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('lilium-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||!r.url.startsWith(base))return;
 if(r.mode==='navigate'&&[base,asset('index.html')].includes(u.origin+u.pathname)){event.respondWith(caches.open(CACHE).then(c=>c.match(asset('index.html'))).then(hit=>hit||fetch(r)));return;}
 if(FILES.includes(r.url))event.respondWith(caches.open(CACHE).then(c=>c.match(r)).then(hit=>hit||fetch(r)));
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(xs=>xs.find(x=>x.url.startsWith(base))?.focus()||self.clients.openWindow(base+'#review')))});
