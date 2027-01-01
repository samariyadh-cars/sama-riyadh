/* يخدم الموقع بسرعة: الصور من الذاكرة أولًا، والصفحات والبيانات من الشبكة أولًا */
var V="sama-v1",IMG=/\.(jpg|jpeg|png|webp|gif)$/i;
self.addEventListener("install",function(e){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
  var r=e.request;if(r.method!=="GET")return;var u=new URL(r.url);if(u.origin!==location.origin)return;
  if(/ops\.html$/.test(u.pathname)||/[?&]t=/.test(u.search))return;
  if(IMG.test(u.pathname)){e.respondWith(caches.open(V).then(function(c){return c.match(r).then(function(m){return m||fetch(r).then(function(n){if(n.ok)c.put(r,n.clone());return n})})}));return}
  e.respondWith(fetch(r).then(function(n){if(n.ok){var cp=n.clone();caches.open(V).then(function(c){c.put(r,cp)})}return n}).catch(function(){return caches.match(r)}))});

/* تنبيه الطلبات الجديدة: إشعار لكل طلب (tag فريد)، وعند الضغط تفتح لوحة المتابعة */
self.addEventListener("push",function(e){var d={};try{d=e.data.json()}catch(x){}
  e.waitUntil(Promise.all([self.registration.showNotification(d.t||"سماء الرياض",{body:d.b||"",tag:d.tag||"sama",renotify:true,icon:"icon-192.png",badge:"icon-192.png",dir:"rtl",lang:"ar",data:{u:"ops.html"}}),
    (self.navigator&&self.navigator.setAppBadge&&d.n)?self.navigator.setAppBadge(d.n).catch(function(){}):0]))});
self.addEventListener("notificationclick",function(e){e.notification.close();var u=new URL((e.notification.data&&e.notification.data.u)||"ops.html",self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(function(l){for(var i=0;i<l.length;i++){if(l[i].url.indexOf("ops.html")>-1&&"focus"in l[i])return l[i].focus()}return self.clients.openWindow(u)}))});
