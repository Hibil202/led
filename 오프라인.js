// 한 번 열어 두면 인터넷이 안 되는 공연장에서도 켜지게 한다. 인터넷이 느리면 2초만 기다린다.
const 보관함 = 'led-1', 파일 = ['./', '아이콘.png', '앱정보.json'];
self.addEventListener('install', e => e.waitUntil(caches.open(보관함).then(c => c.addAll(파일)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(보관함), 저장본 = await c.match(e.request, { ignoreSearch: true });
    const 새것 = fetch(e.request).then(r => { if (r.ok) e.waitUntil(c.put(e.request, r.clone())); return r; });
    if (!저장본) return 새것;
    새것.catch(() => {});
    return Promise.race([새것.catch(() => 저장본), new Promise(ok => setTimeout(() => ok(저장본), 2000))]);
  })());
});
