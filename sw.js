var C="erbele-v7",F=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-maskable-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C&&n!=="erbele-dados"}).map(function(n){return caches.delete(n)}))}));self.clients.claim()});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;if(/version\.json/.test(r.url))return;
if(r.mode==="navigate"||/index\.html$/.test(r.url)){e.respondWith(fetch(new Request(r.url,{cache:"no-store"})).then(function(n){var c=n.clone();caches.open(C).then(function(ch){ch.put(r,c)});return n}).catch(function(){return caches.match(r).then(function(x){return x||caches.match("./index.html")})}));return}
e.respondWith(caches.match(r).then(function(x){return x||fetch(r).then(function(n){var c=n.clone();caches.open(C).then(function(ch){ch.put(r,c)});return n})}))});

var DN={pt:["ERBELE · Desafio","Dia {i} de {n}: guarde {v} hoje!"],en:["ERBELE · Challenge","Day {i} of {n}: save {v} today!"],es:["ERBELE · Desafío","Día {i} de {n}: ¡ahorra {v} hoy!"]};
function dnum(s){return Math.round(Date.parse(s+"T12:00:00Z")/864e5)}
self.addEventListener("periodicsync",function(e){if(e.tag==="erbele-desafio")e.waitUntil(lembrar());if(e.tag==="erbele-update")e.waitUntil(checarUpd())});
function lembrar(){return caches.open("erbele-dados").then(function(c){return c.match("desafio.json").then(function(r){if(!r)return;return r.json().then(function(d){
var hoje=new Date().toLocaleDateString("sv-SE",{timeZone:"America/Sao_Paulo"}),hm=new Date().toLocaleTimeString("pt-BR",{timeZone:"America/Sao_Paulo",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
var i=dnum(hoje)-dnum(d.inicio)+1;if(i<1||i>d.dias||d.feitos[i]||hm<d.hora)return;
return c.match("ult.json").then(function(u){return u?u.json():{}}).then(function(u){if(u.d===hoje)return;
var v=d.modo==="cresc"?d.meta/(d.dias*(d.dias+1)/2)*i:d.meta/d.dias;v=Math.round(v*100)/100;
var L=DN[d.lang]||DN.pt,vs=v.toLocaleString(d.lang==="en"?"en-US":"pt-BR",{style:"currency",currency:"BRL"});
return self.registration.showNotification(L[0],{body:L[1].replace("{i}",i).replace("{n}",d.dias).replace("{v}",vs),icon:"icon-192.png",badge:"icon-192.png",tag:"erbele-desafio"}).then(function(){return c.put("ult.json",new Response(JSON.stringify({d:hoje})))})})})})})}
self.addEventListener("notificationclick",function(e){e.notification.close();e.waitUntil(self.clients.matchAll({type:"window"}).then(function(l){for(var k=0;k<l.length;k++)if("focus" in l[k])return l[k].focus();return self.clients.openWindow("./")}))});

var UN={pt:["ERBELE · Nova atualização","Uma nova versão do app está disponível. Abra para atualizar."],en:["ERBELE · New update","A new version of the app is available. Open it to update."],es:["ERBELE · Nueva actualización","Hay una nueva versión de la app. Ábrela para actualizar."]};
function checarUpd(){return caches.open("erbele-dados").then(function(c){return c.match("ver.json").then(function(r){if(!r)return;return r.json().then(function(v){if(!v.on)return;
return fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(function(x){return x.ok?x.json():null}).then(function(d){if(!d||!(d.v>v.v))return;
return c.match("upd.json").then(function(u){return u?u.json():{}}).then(function(u){if(u.v===d.v)return;var L=UN[v.lang]||UN.pt;
return self.registration.showNotification(L[0],{body:L[1],icon:"icon-192.png",badge:"icon-192.png",tag:"erbele-update"}).then(function(){return c.put("upd.json",new Response(JSON.stringify({v:d.v})))})})})})})})}
