/* ===== Plaque d'identité de l'écran d'ouverture =====
   Une plaque américaine de 1944, modelée puis calculée en 3D (fabrique/plaque). La tôle nue est une image ; chaque mot, chaque chiffre
   est une vignette transparente posée à sa place (content/plaque.js) : les valeurs changent sans qu'aucune image ne soit refaite.
   Le texte reste dans la page pour les lecteurs d'écran ; il redevient visible, dans l'ancien style, si une image manque. */
(function () {
  'use strict';
  const [LARG, HAUT] = PLAQUE.taille, [PL, PH] = PLAQUE.planche, [OX, OY, KX, KY, HX, HY] = PLAQUE.repere, G = PLAQUE.signes, COLS = 18, PAS = 5.6;   /* 18 signes par ligne ; interligne en millimètres */
  const la = {}, nuit = matchMedia('(prefers-color-scheme: dark)'); let rate = false;
  const mode = () => { const t = document.documentElement.dataset.theme; return (t ? t === 'dark' : nuit.matches) ? 'nuit' : 'jour'; };
  const refait = () => { if (UI.screen === 'opening' && document.querySelector('.h-tag')) render(); };
  function charge(m) {
    if (la[m]) return; la[m] = 'vient';
    Promise.all([m, 'signes'].map(f => new Promise((ok, ko) => { const i = new Image(); i.onload = ok; i.onerror = ko; i.src = `plaque/${f}.webp`; })))
      .then(() => { la[m] = 'pret'; const e = document.querySelector('.pl-m'); if (e && mode() === m) e.classList.add('pret'); }, () => { la[m] = ''; rate = true; refait(); });
  }
  if (nuit.addEventListener) nuit.addEventListener('change', refait);
  /* Tout est dessiné dans un seul SVG aux dimensions de l'image : mots et chiffres gardent leur place exacte à toutes les tailles d'écran (avec des fonds CSS, les navigateurs les décalent d'un pixel).
     n : nom de la vignette ; c : colonne de son milieu ; y : hauteur de la ligne, en millimètres depuis le milieu */
  function pose(n, c, y) {
    const [sx, sy, w, h, dx, dy] = G[n], x = Math.round(OX + KX * c + HX * y + dx), t = Math.round(OY + KY * c + HY * y + dy);
    return `<svg data-s="${n}" x="${x}" y="${t}" width="${w}" height="${h}" viewBox="${sx} ${sy} ${w} ${h}"><image href="plaque/signes.webp" width="${PL}" height="${PH}"/></svg>`;
  }
  /* Un chiffre n'a pas le même relief au début, au milieu, à la fin d'un nombre ou tout seul : la tôle est entraînée par ses voisins. Un tiret est trop court pour compter. */
  function valeur(t, y, l) {
    let s = '', de = COLS - t.length, i = 0; if (t === 'AUJ.') return pose(t, de + 1.5, y); if (t.startsWith('J-')) { s = pose('J-', de + .5, y); i = 2; }
    const touche = k => k >= 0 && k < t.length && t[k] !== '-';
    for (; i < t.length; i++) { const v = t[i] + (t[i] === '-' ? 's' : touche(i - 1) ? (touche(i + 1) ? 'm' : 'f') : touche(i + 1) ? 'd' : 's'); let n = 0; while (G[v + n]) n++; if (!n) return null; s += pose(v + (de + i + l) % n, de + i, y); }
    return s;
  }
  function metal(L) {
    let s = ''; for (const [l, [nom, v]] of L.entries()) {
      const mot = nom.split(' ESTIM')[0], t = String(v).replace(' à ', '-').replace('−', '-'), y = PLAQUE.milieu + PAS * ((L.length - 1) / 2 - l), b = G[mot] && mot.length + t.length < COLS && valeur(t, y, l); if (!b) return null;
      s += pose(mot, (mot.length - 1) / 2, y) + b;
    }
    return s;
  }
  window.plaque = lignes => {
    const L = lignes.filter(Boolean), s = rate ? null : metal(L), m = mode(); if (s) charge(m);
    return `<div class="h-tag${s ? ' pl' : ''}" role="group" aria-label="Plaque d'identité">${s ? `<span class="pl-m${la[m] === 'pret' ? ' pret' : ''}" aria-hidden="true"><svg viewBox="0 0 ${LARG} ${HAUT}">${s}</svg></span>` : '<span class="h-hole" aria-hidden="true"></span>'}${L.map(([l, v]) => `<div><span>${l}</span> <strong class="num">${v}</strong></div>`).join('')}</div>`;
  };
})();
