// 앱 화면(HTML·CSS·이미지)을 기기에 저장해 두어, 홈 화면에 설치했을 때 빠르게 뜨고 오프라인에서도 열리게 한다.
// 일기 내용은 여기서 다루지 않는다 — 일기장이 직접 암호화해 기기와 클라우드에 저장한다.
const CACHE = 'paran-v1';
const SHELL = ['./', './index.html', './style.css', './script.js', './diary/', './manifest.webmanifest',
  './assets/monster.svg', './assets/favicon.svg', './assets/icon-192.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const keep = (res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res; };

  if (url.origin === location.origin) {
    // 네트워크 우선: 새로 배포한 내용이 바로 보이고, 연결이 끊겼을 때만 저장본을 쓴다
    e.respondWith(
      fetch(req).then((res) => (res.ok ? keep(res) : res))
        .catch(() => caches.match(req, { ignoreSearch: true })
          .then((hit) => hit || (req.mode === 'navigate' ? caches.match('./') : Response.error())))
    );
  } else if (/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    // 글꼴은 저장본 우선
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then(keep)));
  }
});
