/* Site installable : copie hors ligne, progression protégée, mise à jour au prochain lancement */
(function () {
  if (!('serviceWorker' in navigator)) return;
  const sw = navigator.serviceWorker, mb = (window.GBOT_SITE && GBOT_SITE.mb) || 58;
  window.GBOT_MEDIA = null;
  /* Sons et photos : une fois l'application installée (sur iPhone, elle a son propre stockage) ou l'installation refusée.
     Jamais d'office en données mobiles, quand le téléphone le signale : ils se chargent alors au fur et à mesure. */
  const installed = () => navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  const mobile = () => { const c = navigator.connection; return !!c && (c.saveData === true || c.type === 'cellular'); };
  window.gbotFill = force => { if (!force && (mobile() || !(installed() || (typeof S !== 'undefined' && S.install && S.install.no)))) return; sw.ready.then(r => r.active && r.active.postMessage('media')); };
  const label = () => { const p = window.GBOT_MEDIA;
    return !p ? `Les sons et les photos se chargent au fur et à mesure. Pour travailler sans réseau, télécharge tout d'avance.<button type="button" class="btn line sm" data-act="fillmedia" style="margin-top:10px">Tout télécharger · ${mb} Mo</button>`
      : p.done >= p.total ? 'Prêt sans réseau : tous les sons et toutes les photos sont sur ton appareil.' : `Téléchargement pour le mode hors ligne : ${p.done} sur ${p.total}. Garde l'application ouverte, en wifi de préférence.`; };
  sw.addEventListener('message', e => { if (e.data && e.data.type === 'media') { window.GBOT_MEDIA = e.data; const el = document.getElementById('offline'); if (el) el.innerHTML = label(); } });
  if (window.HOOKS || typeof HOOKS !== 'undefined') HOOKS.settings.push(() => `<div class="card"><div class="h-ct"><span class="h-ci">${ICON.check}</span><span class="eyebrow">Sans réseau</span></div><div class="h-txt" id="offline">${label()}</div></div>`);
  if (typeof ACT !== 'undefined') ACT.fillmedia = () => { window.GBOT_MEDIA = { done: 0, total: 1 }; const el = document.getElementById('offline'); if (el) el.textContent = 'Téléchargement en cours…'; gbotFill(true); };
  addEventListener('load', async () => {
    try { if (sessionStorage.getItem('gbotBack') === 'today' && S.placement.done) go('today'); sessionStorage.removeItem('gbotBack'); } catch (e) { }
    try {
      const had = !!sw.controller; if (!had && window.Intro && Intro.ouverte) await Intro.charge;   /* premier passage : le film d'abord, la copie hors ligne ensuite */
      const reg = await sw.register('sw.js');
      if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
      const calm = () => typeof UI === 'undefined' || ['opening', 'today', 'install'].includes(UI.screen);
      /* rechargement seulement sur un écran calme ; sinon la nouvelle version servira au prochain lancement */
      let done = false; const redo = () => { if (done || !calm()) return; done = true; try { sessionStorage.setItem('gbotBack', UI.screen); } catch (e) { } location.reload(); };
      sw.addEventListener('controllerchange', () => { if (!had || done) return; if (window.Intro && Intro.ouverte) window.gbotReload = () => { window.gbotReload = null; redo(); return done; }; else redo(); });   /* introduction en cours : on attend la fin */
      gbotFill();
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => { }); });
    } catch (e) { /* sans service worker, le site marche avec le réseau */ }
  });
})();
