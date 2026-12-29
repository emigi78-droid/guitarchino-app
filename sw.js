/* 기타치노 앱 껍데기 — 껍데기 파일만 저장(오프라인에서도 첫 화면은 뜨게), 기타치노 화면 자체는 항상 인터넷에서 받음 */
var 판 = 'gtc-shell-v2';
var 파일 = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(판).then(function (c) { return c.addAll(파일); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== 판; }).map(function (k) { return caches.delete(k); })); }));
  self.clients.claim();
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return; // 구글(기타치노) 요청은 건드리지 않음
  e.respondWith(fetch(e.request).then(function (r) {
    var 복사 = r.clone(); caches.open(판).then(function (c) { c.put(e.request, 복사); }); return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }).then(function (m) { return m || caches.match('./index.html'); }); }));
});
