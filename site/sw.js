/* Copie locale de l'application : cœur au premier chargement, sons et photos ensuite. Répond aux demandes partielles (Range), indispensables à l'audio sur iPhone. */
const V = 'gbot-__VERSION__', M = 'gbot-media', CORE = __CORE__, MEDIA = __MEDIA__;
const at = f => new URL(f, registration.scope).href;
/* Prend la main dès qu'elle est complète : la page ouverte a déjà tout son programme en mémoire, elle n'est rechargée que sur un écran calme (site.js) */
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(CORE.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k !== V && k !== M) await caches.delete(k); await self.clients.claim(); })()));
/* Un son ou une photo modifié est repris : son empreinte fait partie de la clé */
const key = ([f, h]) => at(f) + '?h=' + h;
async function fill(port) {
  const c = await caches.open(M), have = new Set((await c.keys()).map(r => r.url)), want = new Set(MEDIA.map(key));
  for (const u of have) if (!want.has(u)) await c.delete(u);
  let done = MEDIA.filter(m => have.has(key(m))).length; const say = () => port && port.postMessage({ type: 'media', done, total: MEDIA.length }); say();
  for (const m of MEDIA) { if (have.has(key(m))) continue; try { const r = await fetch(at(m[0]), { cache: 'no-cache' }); if (r.ok) { await c.put(key(m), r); done++; say(); } } catch (x) { return; } }
}
self.addEventListener('message', e => { if (e.data === 'media') e.waitUntil(fill(e.source)); });
async function part(r, h) {
  const b = await r.arrayBuffer(), n = b.byteLength, m = /bytes=(\d*)-(\d*)/.exec(h);
  const s = m && m[1] ? +m[1] : m && m[2] ? Math.max(0, n - +m[2]) : 0, t = m && m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1;
  return new Response(b.slice(s, t + 1), { status: 206, headers: { 'Content-Type': r.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': `bytes ${s}-${t}/${n}`, 'Content-Length': String(t - s + 1), 'Accept-Ranges': 'bytes' } });
}
const HASH = new Map(MEDIA.map(m => [at(m[0]), key(m)]));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('.ics')) return;   /* rappels de calendrier : toujours le vrai fichier */
  e.respondWith((async () => {
    const plain = u.origin + u.pathname, k = HASH.get(plain);
    let r = k ? await (await caches.open(M)).match(k) : await (await caches.open(V)).match(e.request.mode === 'navigate' ? at('index.html') : plain);
    if (!r) { r = await fetch(plain); if (k && r.ok && r.status === 200) (await caches.open(M)).put(k, r.clone()); }
    const g = e.request.headers.get('range'); return g && r.status === 200 ? part(r, g) : r;
  })());
});
