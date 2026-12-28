/* ===== Marques du dossier (8.6) : rond de la tasse de café, gouttes d'encre, pouce =====
   Posées sous le contenu, une ou deux par menu, toujours aux mêmes endroits. Aucun exercice n'en porte : rien ne doit gêner la lecture.
   Sur l'ordre de mission, le rond de la tasse suit le bas de la planchette (css/papier.css, .pa-ordre::after). */
(function () {
  'use strict';
  /* [marque, x depuis le milieu, y du centre sur un iPhone de 797 points (négatif : depuis le bas de l'écran), rotation, opacité] */
  const M = {
    today: [['encre2', 178, 118, 0, .9]], review: [['encre', 100, 96, 12, .92]], toeic: [['encre2', 100, 92, 130, .85]], settings: [['encre2', 134, 94, 75, .85]],
    opening: [['encre2', 60, 128, 40, .9], ['tasse', -150, -97, 200, .75]], travel: [['pouce', 176, 760, 20, .5]]
  };
  const T = { tasse: [200, 200], encre: [70, 70], encre2: [40, 40], pouce: [30, 40] };
  window.marques = () => {
    let e = document.querySelector('.pa-marques'); if (!e) { e = document.createElement('div'); e.className = 'pa-marques'; e.setAttribute('aria-hidden', 'true'); document.body.prepend(e); }
    const L = (M[UI.screen] || []).concat(UI.screen === 'today' && !document.querySelector('.pa-ordre') ? [['tasse', 104, 672, 128, .95]] : []);   /* premier jour : pas encore de planchette */
    e.innerHTML = L.map(([k, x, y, r, o]) => `<i class="pa-${k}" style="margin-left:${x - T[k][0] / 2}px;top:calc(${y < 0 ? '100vh - env(safe-area-inset-bottom,0px)' : 'var(--haut,20px)'} + ${(y < 0 ? y : y - 38) - T[k][1] / 2}px);transform:rotate(${r}deg);opacity:${o}"></i>`).join('');
  };
  /* Images : l'usure des titres et des tampons se pose quand elle est là ; le reste est demandé d'avance, pour que chaque dossier s'ouvre complet */
  const vient = n => new Promise((ok, ko) => { const i = new Image(); i.onload = ok; i.onerror = ko; i.src = `papier/${n}.webp`; }), rien = () => {};
  const SEULES = ['tasse', 'encre', 'encre2', 'cercle', 'baton', 'barre', 'coche1', 'coche2', 'coche3', 'empreinte', 'signature'];
  const PAIRES = ['planchette', 'rabat', 'etiquette', 'bristol', 'pastille', 'haut-v', 'corps-v', 'bas-v', 'haut-g', 'corps-g', 'bas-g', 'haut-c', 'corps-c', 'bas-c'];
  const sombre = matchMedia('(prefers-color-scheme: dark)'), nuit = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : sombre.matches; }; let fait = {};
  const avance = () => { const s = nuit() ? '-nuit' : ''; if (fait[s]) return; fait[s] = 1; if (document.fonts) document.fonts.load("16px 'GBOT Frappe'", 'à').catch(rien); [...PAIRES.map(n => n + s), ...SEULES].reduce((p, n) => p.then(() => vient(n)).catch(rien), Promise.resolve()); };
  /* Pendant l'introduction, le réseau est à elle (ambiance.js) */
  addEventListener('load', () => (window.Intro ? Intro.finie() : Promise.resolve()).then(() => { Promise.all(['pochoir', 'tampon'].map(vient)).then(() => document.documentElement.classList.add('pa-usure'), rien); setTimeout(avance, 600); }));
  if (sombre.addEventListener) sombre.addEventListener('change', avance);
})();
