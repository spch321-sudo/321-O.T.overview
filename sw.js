var VER='20261205-120649',PRE='ot321-',CN=PRE+VER;
var CORE=['./','index.html','sc.html','manifest.json','cover-tc.jpg','cover-sc.jpg','cover-en.jpg','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(CN).then(function(c){return Promise.all(CORE.map(function(u){return c.add(new Request(u,{cache:'reload'}))['catch'](function(){})}))}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf(PRE)==0&&k!=CN}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!='GET')return;var u=new URL(r.url);if(u.origin!=location.origin)return;
 if(u.pathname.slice(-12)=='version.json')return;
 var net=r.mode=='navigate'||/\.(html|js|json)$/.test(u.pathname);
 if(net){e.respondWith(fetch(r,{cache:'no-cache'}).then(function(x){var y=x.clone();caches.open(CN).then(function(c){c.put(r,y)});return x},function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||caches.match('index.html')})}))}
 else{e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(x){var y=x.clone();caches.open(CN).then(function(c){c.put(r,y)});return x})}))}});
