// CACHE est remplacé automatiquement à chaque déploiement par le workflow GitHub Pages.
// En local, l'incrémenter à la main pour forcer la mise à jour.
const CACHE = 'cosamangio-v9';
const SETTINGS = 'cm-settings'; // réglages du rappel, écrits par la page, à ne jamais effacer
const ASSETS = ['./','index.html','style.css','recipes.js','recipes2.js','recipes3.js','mine.js','fx.js','onboard.js','app.js','pitch.js','manifest.webmanifest',
  'icons/icon.svg','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== SETTINGS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Cache d'abord (ouverture instantanée, même avec un mauvais réseau), puis mise à jour en arrière-plan.
// Une nouvelle version déployée change CACHE : le nouveau service worker recharge tout à l'installation.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, {ignoreSearch: true});
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net.catch(() => c.match('index.html'));
  }));
});

// ---- rappel de 17h30 quand l'app est fermée (synchro périodique : Chrome Android, app installée) ----
const dayKey = d => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
async function remindCheck() {
  const c = await caches.open(SETTINGS), r = await c.match('/__remind'); if (!r) return;
  const cfg = await r.json(); if (!cfg.on) return;
  const now = new Date(), m = now.getHours() * 60 + now.getMinutes(), day = dayKey(now);
  if (m < 17 * 60 + 30 || m > 21 * 60 || cfg.last === day) return;
  const open = await self.clients.matchAll({type: 'window'});
  if (open.some(w => w.visibilityState === 'visible')) return; // la page affiche son propre bandeau
  cfg.last = day;
  await c.put('/__remind', new Response(JSON.stringify(cfg), {headers: {'content-type': 'application/json'}}));
  await self.registration.showNotification(cfg.title || 'Cosa Mangio?', {body: cfg.body, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'remind'});
}
self.addEventListener('periodicsync', e => { if (e.tag === 'remind') e.waitUntil(remindCheck()); });
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(ws => {
    const w = ws[0]; return w ? w.focus() : self.clients.openWindow('./');
  }));
});
