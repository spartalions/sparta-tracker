// Service Worker: macht die App offline nutzbar.
// Eigene Dateien: erst Netz ohne Browser-Cache (max. 4 s), sonst Zwischenspeicher. So kommen Updates automatisch an.
// Die Update-Prüfung der App (Adresse mit ?u=) läuft am Zwischenspeicher vorbei.
// Firebase-Bibliothek und Schriften: aus dem Zwischenspeicher, damit die App auch offline startet.
const V = 'spartaner-v3';
const SHELL = ['./', './index.html', './foods.js', './config.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === self.location.origin) {
    if (u.searchParams.has('u')) return;
    e.respondWith(netFirst(r)); return;
  }
  if (u.hostname === 'www.gstatic.com' || u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith(cacheFirst(r));
  }
});

async function netFirst(r) {
  const c = await caches.open(V);
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 4000);
    const res = await fetch(r.mode === 'navigate' ? r.url : r, { signal: ctl.signal, cache: 'no-cache' });
    clearTimeout(t);
    if (res.ok) c.put(r, res.clone());
    return res;
  } catch (err) {
    return (await c.match(r, { ignoreSearch: true })) ||
      (r.mode === 'navigate' ? await c.match('./index.html') : undefined) ||
      Response.error();
  }
}

async function cacheFirst(r) {
  const c = await caches.open(V);
  const hit = await c.match(r);
  if (hit) return hit;
  const res = await fetch(r);
  if (res.ok || res.type === 'opaque') c.put(r, res.clone());
  return res;
}
