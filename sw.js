const C = 'pdp-tracker-v5';
const ASSETS = ["./", "fa.css", "icon-192.png", "icon-512.png", "index.html", "manifest.json"];
oninstall = e => { skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(ASSETS))); };
onactivate = e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('pdp-') && n !== C).map(n => caches.delete(n)))).then(() => clients.claim()));
onfetch = e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  const own = u.origin === location.origin, font = u.host === 'fonts.cdnfonts.com';
  if (!own && !font) return;
  const net = () => fetch(r).then(res => { if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(C).then(c => c.put(r, copy)); } return res; });
  e.respondWith(own ? net().catch(() => caches.match(r, { ignoreSearch: true })) : caches.match(r).then(m => m || net()));
};
