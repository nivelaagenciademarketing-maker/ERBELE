var C="erbele-v5",F=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-maskable-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C}).map(function(n){return caches.delete(n)}))}));self.clients.claim()});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;
if(r.mode==="navigate"||/index\.html$/.test(r.url)){e.respondWith(fetch(new Request(r.url,{cache:"no-store"})).then(function(n){var c=n.clone();caches.open(C).then(function(ch){ch.put(r,c)});return n}).catch(function(){return caches.match(r).then(function(x){return x||caches.match("./index.html")})}));return}
e.respondWith(caches.match(r).then(function(x){return x||fetch(r).then(function(n){var c=n.clone();caches.open(C).then(function(ch){ch.put(r,c)});return n})}))});
