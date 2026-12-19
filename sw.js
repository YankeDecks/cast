/* CAST service worker. Cache name matches the version badge. */
var CACHE = 'lomarkup-v0.8.0';
var FILES = ['./', 'index.html', 'fo.html', 'afo.html', 'logo.svg', 'logo-rev.svg', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(FILES); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k.indexOf('lomarkup-') === 0 && k !== CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e){
  var req = e.request;
  if(req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  /* the update check asks with no-store; let it fail honestly when offline */
  if(req.cache === 'no-store') return;
  /* network first so a new upload lands right away, cache when offline */
  e.respondWith(fetch(req).then(function(res){
    if(res && res.ok){ var copy = res.clone(); caches.open(CACHE).then(function(c){ c.put(req, copy); }); }
    return res;
  }).catch(function(){
    return caches.match(req, {ignoreSearch:true}).then(function(hit){ return hit || caches.match('index.html'); });
  }));
});
