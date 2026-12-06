/* ترياق - service worker حقيقي (مش نسخة من المانيفست)
   بيحفظ قشرة الموقع علشان الصفحات تفتح من غير نت،
   وبيجيب بيانات سوبابيز من الشبكة على طول. */
var CACHE = 'teryaq-v18';
var SHELL = [
  'finder.html', 'map.html', 'orders.html', 'login.html', 'reset.html', 'receipt.html',
  'pharmacist.html', 'admin.html', 'health.html', 'shortages.html', 'about.html', 'contact.html',
  'style.css', 'assistant.css', 'app.js', 'assistant.js', 'data.js', 'logo.png', 'favicon.png',
  'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png',
  'offline.html'
];

self.addEventListener('install', function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function(c){
    return Promise.all(SHELL.map(function(u){
      return c.add(new Request(u, {cache:'reload'})).catch(function(){ return null; });
    }));
  }));
});

self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.map(function(k){ return k === CACHE ? null : caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});

self.addEventListener('fetch', function(e){
  var req = e.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch(x){ return; }
  /* بيانات سوبابيز وأي حاجة بره الموقع: شبكة بس */
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate'){
    e.respondWith(
      fetch(req).then(function(r){
        var cp = r.clone();
        caches.open(CACHE).then(function(c){ c.put(req, cp); });
        return r;
      }).catch(function(){
        return caches.match(req).then(function(hit){
          return hit || caches.match('offline.html');
        });
      })
    );
    return;
  }

  /* الملفات الثابتة: الشبكة الأول (علشان التحديثات توصل)، والكاش لو مفيش نت */
  e.respondWith(
    fetch(req).then(function(r){
      if (r && r.status === 200 && r.type === 'basic'){
        var cp = r.clone();
        caches.open(CACHE).then(function(c){ c.put(req, cp); });
      }
      return r;
    }).catch(function(){
      return caches.match(req).then(function(hit){
        return hit || new Response('', {status: 504, statusText: 'offline'});
      });
    })
  );
});

/* ---- إشعارات الموبايل ("بلغني لما يرجع") ---- */
self.addEventListener('push', function(e){
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : '' }; }
  var title = d.title || 'ترياق';
  var body = d.body || '';
  e.waitUntil(self.registration.showNotification(title, {
    body: body,
    icon: 'icons/icon-192.png',
    badge: 'icons/icon-192.png',
    dir: 'rtl',
    lang: 'ar',
    tag: d.tag || 'teryaq',
    data: { url: d.url || 'finder.html' }
  }));
});

self.addEventListener('notificationclick', function(e){
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || 'finder.html';
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].url.indexOf(url.split('?')[0]) > -1) { return list[i].focus(); }
    }
    return clients.openWindow(url);
  }));
});
