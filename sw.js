const version='fieldwise-v5-2'
const shell=['index.html','app.js','journey.js','journey.css','style.css','valley.jpg','paths.jpg','life.js','languages.js','tools.css','config.js','updates.js','study-plus.js','states-plus.js','exams-plus.js','prep.js','prep.css','preparation.html','manifest.webmanifest','icon-192.png','icon-512.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(shell)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('fieldwise-v5-')&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return
 if(u.pathname.endsWith('/'))u.pathname+='index.html'
 u.search=''
 const task=caches.open(version).then(async cache=>{
 const cached=await cache.match(u.href)
 const next=fetch(e.request).then(async res=>{if(res.ok&&res.type==='basic')await cache.put(u.href,res.clone());return res}).catch(()=>cached||new Response('Open this guide online once to read it offline.',{status:503}))
 return {cached,next}
 })
 e.waitUntil(task.then(x=>x.next).then(()=>{}))
 e.respondWith(task.then(x=>x.cached||x.next))
})
