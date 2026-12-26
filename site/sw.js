/* Copie locale de l'application : cœur au premier chargement, sons et photos ensuite. Répond aux demandes partielles (Range), indispensables à l'audio sur iPhone. */
const V = 'gbot-__VERSION__', M = 'gbot-media', CORE = __CORE__, MEDIA = __MEDIA__;
const at = f => new URL(f, registration.scope).href;
/* Prend la main dès qu'elle est complète : la page ouverte a déjà tout son programme en mémoire, elle n'est rechargée que sur un écran calme (site.js) */
/* no-cache : chaque fichier est vérifié auprès du serveur, mais ce que la page vient de recevoir n'est pas retéléchargé */
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(CORE.map(f => new Request(f, { cache: 'no-cache' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k !== V && k !== M) await caches.delete(k); await self.clients.claim(); })()));
/* Un son ou une photo modifié est repris : son empreinte fait partie de la clé */
const key = ([f, h]) => at(f) + '?h=' + h;
/* Un fichier n'est demandé qu'une fois au réseau, même si la page, la lecture par morceaux et la copie hors ligne le veulent en même temps */
const encours = new Map();
function entier(m) {
  const k = key(m); if (!encours.has(k)) encours.set(k, (async () => { const r = await fetch(at(m[0]), { cache: 'no-cache' }); if (r.status !== 200) throw new Error(String(r.status)); await (await caches.open(M)).put(k, r); })().finally(() => encours.delete(k)));
  return encours.get(k);
}
async function fill(port) {
  const c = await caches.open(M), have = new Set((await c.keys()).map(r => r.url)), want = new Set(MEDIA.map(key));
  for (const u of have) if (!want.has(u)) await c.delete(u);
  let done = MEDIA.filter(m => have.has(key(m))).length; const say = () => port && port.postMessage({ type: 'media', done, total: MEDIA.length }); say();
  for (const m of MEDIA) { if (have.has(key(m))) continue; try { if (!await c.match(key(m))) await entier(m); done++; say(); } catch (x) { if (/^\d+$/.test(x && x.message)) continue; return; } }   /* fichier refusé : on continue ; réseau perdu : on s'arrête */
}
self.addEventListener('message', e => { if (e.data === 'media') e.waitUntil(fill(e.source)); });
async function part(r, h) {
  const b = await r.arrayBuffer(), n = b.byteLength, m = /bytes=(\d*)-(\d*)/.exec(h);
  const s = m && m[1] ? +m[1] : m && m[2] ? Math.max(0, n - +m[2]) : 0, t = m && m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1;
  return new Response(b.slice(s, t + 1), { status: 206, headers: { 'Content-Type': r.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': `bytes ${s}-${t}/${n}`, 'Content-Length': String(t - s + 1), 'Accept-Ranges': 'bytes' } });
}
const QUI = new Map(MEDIA.map(m => [at(m[0]), m]));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('.ics')) return;   /* rappels de calendrier : toujours le vrai fichier */
  e.respondWith((async () => {
    const plain = u.origin + u.pathname, m = QUI.get(plain), g = e.request.headers.get('range');
    if (!m) { const r = await (await caches.open(V)).match(e.request.mode === 'navigate' ? at('index.html') : plain) || await fetch(plain); return g && r.status === 200 ? part(r, g) : r; }
    const c = await caches.open(M), k = key(m); let r = await c.match(k);
    if (!r && (g || encours.has(k))) { await entier(m).catch(() => { }); r = await c.match(k); }   /* demande partielle : il faut le fichier entier */
    if (!r) {   /* demande simple : on rend le fichier au fil du réseau, et on en garde une copie */
      let fini; encours.set(k, new Promise(ok => { fini = () => { encours.delete(k); ok(); }; }));
      try { r = await fetch(plain); } catch (x) { fini(); throw x; }
      if (r.status === 200) e.waitUntil(c.put(k, r.clone()).catch(() => { }).finally(fini)); else fini();
    }
    return g && r.status === 200 ? part(r, g) : r;
  })());
});
