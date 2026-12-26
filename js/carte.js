/* ===== Carte d'état-major du voyage (js/travel.js) =====
   Fond en relief (Natural Earth, GSHHG), régions voilées tant que la ville n'est pas débloquée, photos épinglées, vol du Dakota.
   Tout est dessiné sur une seule toile, recréée à chaque affichage de l'onglet ; les positions sont en pixels du fond (2160 x 3368).
   Une ville est désignée par son rang dans le voyage (0 à 59), le même que dans zones.png et vignettes.webp. */
window.Carte = (() => {
  'use strict';
  const W = 2160, H = 3368, ZW = 400, ZH = 624, KM = W / 710, ENCRE = '#26231b', ROUGE = '#b32a22', PAPIER = '244,235,213', DOS = 'img/carte/';
  const calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let P = [], NOMS = [], vues = new Set(), route = [];
  let cnv, x, dpr = 1, vw = 0, vh = 0, cx = W / 2, cy = H / 2, s = .1, smin = .1, smax = 1, base, demi, vign, voile, vx, vd, zI, zD, brume, img = {}, demande = 0, inertie = null, film = null, surVille = () => { }, boites = [], pret = false, obs = null, chargement = null;
  const tete = () => route.length ? route[route.length - 1] : -1;
  const borne = (v, a, b) => Math.max(a, Math.min(b, v)), lisse = u => { u = borne(u, 0, 1); return u * u * (3 - 2 * u); }, frein = u => 1 - Math.pow(1 - borne(u, 0, 1), 3), mix = (a, b, u) => a + (b - a) * u;
  const charge = u => new Promise((ok, ko) => { const i = new Image(); i.onload = () => (i.decode ? i.decode().catch(() => { }) : Promise.resolve()).then(() => ok(i)); i.onerror = ko; i.src = u; });
  const ex = X => (X - cx) * s + vw / 2, ey = Y => (Y - cy) * s + vh / 2;

  /* --- le voile : une petite image étirée, transparente là où le voyage est passé --- */
  function prepare(z) {
    const c = document.createElement('canvas'); c.width = ZW; c.height = ZH; const k = c.getContext('2d', { willReadFrequently: true }); k.drawImage(z, 0, 0, ZW, ZH);
    const d = k.getImageData(0, 0, ZW, ZH).data; zI = new Uint8Array(ZW * ZH); zD = new Uint8Array(ZW * ZH); for (let i = 0; i < zI.length; i++) { zI[i] = Math.round(d[i * 4] / 4); zD[i] = d[i * 4 + 1]; }
    voile = document.createElement('canvas'); voile.width = ZW; voile.height = ZH; vx = voile.getContext('2d'); vd = vx.createImageData(ZW, ZH);
    /* brume : bruit lissé, pour que la partie inconnue ait l'air d'un vieux papier et non d'un aplat */
    brume = new Float32Array(ZW * ZH); let g = 7; const al = () => (g = (g * 16807) % 2147483647) / 2147483647;
    [[46, .55], [17, .3], [6, .15]].forEach(([pas, a]) => { const l = Math.ceil(ZW / pas) + 2, h = Math.ceil(ZH / pas) + 2, t = Array.from({ length: l * h }, al); for (let j = 0; j < ZH; j++) for (let i = 0; i < ZW; i++) { const u = i / pas, v = j / pas, a0 = u | 0, b0 = v | 0, p = lisse(u - a0), q = lisse(v - b0), r = b0 * l + a0; brume[j * ZW + i] += a * mix(mix(t[r], t[r + 1], p), mix(t[r + l], t[r + l + 1], p), q); } });
  }
  function peintVoile(k, rayon) {
    const N = ZW * ZH, m = new Float32Array(N), t = new Float32Array(N), R = 4, f = 1 / (2 * R + 1);
    for (let i = 0; i < N; i++) { const c = zI[i]; m[i] = vues.has(c) ? 1 : c === k && rayon > 0 ? lisse((rayon - zD[i]) / 26) : 0; }
    for (let j = 0; j < ZH; j++) { let a = 0; const o = j * ZW; for (let i = -R; i <= R; i++) a += m[o + borne(i, 0, ZW - 1)]; for (let i = 0; i < ZW; i++) { t[o + i] = a * f; a += m[o + Math.min(ZW - 1, i + R + 1)] - m[o + Math.max(0, i - R)]; } }
    for (let i = 0; i < ZW; i++) { let a = 0; for (let j = -R; j <= R; j++) a += t[borne(j, 0, ZH - 1) * ZW + i]; for (let j = 0; j < ZH; j++) { m[j * ZW + i] = a * f; a += t[Math.min(ZH - 1, j + R + 1) * ZW + i] - t[Math.max(0, j - R) * ZW + i]; } }
    const D = vd.data; for (let i = 0; i < N; i++) { const b = brume[i], o = i * 4; D[o] = 226 + b * 22; D[o + 1] = 215 + b * 22; D[o + 2] = 190 + b * 24; D[o + 3] = 255 * (1 - m[i]) * (.60 + .26 * b); }
    vx.putImageData(vd, 0, 0);
  }

  /* --- textes de la carte --- */
  function espace(t, X, Y, taille, police, esp, coul, angle) {
    x.save(); x.translate(X, Y); if (angle) x.rotate(angle); x.font = police.replace('$', taille); x.fillStyle = coul; x.textBaseline = 'middle'; x.textAlign = 'left'; const L = [...t].map(c => x.measureText(c).width + esp * taille); let a = -(L.reduce((p, q) => p + q, 0) - esp * taille) / 2;
    [...t].forEach((c, i) => { x.fillText(c, a, 0); a += L[i]; }); x.restore();
  }
  const HAM = '$px "Hammersmith One", "Gill Sans", sans-serif', OLD = 'italic $px "Old Standard TT", Georgia, serif';
  function noms(z) {   /* deux lignes séparées par | ; le corps suit la taille de la carte à l'écran, pour que rien ne se touche sur un petit téléphone */
    const e = Math.pow(z, .55) * borne(smin / .165, .62, 1.15), mer = 'rgba(38,84,96,.78)', fond = borne(1.25 - z * .28, .12, 1);
    const ecrit = (t, a, b, c, police, esp, coul, r) => t.split('|').forEach((l, i, L) => espace(l, ex(a * W), ey(b * H) + (i - (L.length - 1) / 2) * c * e * 1.04, c * e, police, esp, coul, r));
    [['North|Sea', .80, .3855, 21], ['Irish Sea', .322, .551, 12.5], ['English Channel', .575, .916, 14, -.05], ['Atlantic|Ocean', .108, .2945, 14], ['Celtic|Sea', .245, .8215, 13]].forEach(([t, a, b, c, r]) => ecrit(t, a, b, c, OLD, .12, mer, r));
    [['SCOTLAND', .43, .262, 14], ['ENGLAND', .705, .655, 16], ['WALES', .462, .690, 12], ['NORTHERN|IRELAND', .168, .4553, 7.6]].forEach(([t, a, b, c]) => ecrit(t, a, b, c, HAM, .42, `rgba(58,40,20,${.44 * fond})`));
    [['IRELAND', .092, .612, 9], ['FRANCE', .925, .957, 9]].forEach(([t, a, b, c]) => ecrit(t, a, b, c, HAM, .34, 'rgba(58,48,36,.36)'));
  }
  function cartouche() {
    const u = s * W / 390, X = ex(.829 * W), Y = ey(.150 * H); if (Y < -160 * u || X > vw + 90 * u) return; x.save(); x.translate(X, Y); x.scale(u, u);
    x.fillStyle = 'rgba(243,234,212,.93)'; x.strokeStyle = ENCRE; x.lineWidth = .9; x.beginPath(); x.rect(-57, -40, 114, 80); x.fill(); x.stroke(); x.lineWidth = .4; x.strokeRect(-54.4, -37.4, 108.8, 74.8);
    x.fillStyle = ENCRE; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.font = '9.4px "Hammersmith One", sans-serif'; x.fillText('UNITED KINGDOM', 0, -23); x.font = 'italic 7.4px "Old Standard TT", serif'; x.fillText('Great Britain & N. Ireland', 0, -12.5); x.fillText('Sheet 1 · sixty towns', 0, -3);
    const k = 390 / 710, l = 100 * k, a = -l / 2 - 5; for (let i = 0; i < 4; i++) { x.fillStyle = i % 2 ? 'rgba(243,234,212,1)' : ENCRE; x.fillRect(a + i * l / 4, 9, l / 4, 2.6); } x.lineWidth = .5; x.strokeRect(a, 9, l, 2.6); x.fillStyle = ENCRE; x.font = '6.2px "Hammersmith One", sans-serif'; x.fillText('0', a, 19); x.fillText('50', a + l / 2, 19); x.fillText('100 km', a + l + 3, 19);
    x.font = 'italic 6.4px "Old Standard TT", serif'; x.fillText('If found, please return to G. BOT', 0, 31); x.restore();
    /* nord */
    x.save(); x.translate(X, Y + 76 * u); x.scale(u, u); x.strokeStyle = 'rgba(38,35,27,.75)'; x.fillStyle = 'rgba(38,35,27,.8)'; x.lineWidth = .7; x.beginPath(); x.arc(0, 0, 11, 0, 7); x.stroke(); x.beginPath(); x.moveTo(0, -20); x.lineTo(3.4, 0); x.lineTo(0, -2.5); x.lineTo(-3.4, 0); x.closePath(); x.fill(); x.beginPath(); x.moveTo(0, 17); x.lineTo(2.6, 0); x.lineTo(0, 1.6); x.lineTo(-2.6, 0); x.closePath(); x.stroke(); x.font = '8px "Hammersmith One", sans-serif'; x.textAlign = 'center'; x.fillText('N', 0, -23); x.restore();
  }

  /* --- route au crayon gras : courbe légère entre deux étapes --- */
  function courbe(de, vers, j) { const b = P[vers], a = de >= 0 ? P[de] : { x: b.x - 330 * KM, y: b.y + 120 * KM }, dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, c = (j % 2 ? 1 : -1) * Math.min(.17 * d, 46 * KM); return { a, b, q: { x: (a.x + b.x) / 2 - dy / d * c, y: (a.y + b.y) / 2 + dx / d * c } }; }
  const point = (c, u) => ({ x: (1 - u) * (1 - u) * c.a.x + 2 * u * (1 - u) * c.q.x + u * u * c.b.x, y: (1 - u) * (1 - u) * c.a.y + 2 * u * (1 - u) * c.q.y + u * u * c.b.y });
  function segment(c, u) { x.beginPath(); x.moveTo(ex(c.a.x), ey(c.a.y)); if (u >= 1) x.quadraticCurveTo(ex(c.q.x), ey(c.q.y), ex(c.b.x), ey(c.b.y)); else for (let i = 1; i <= 24; i++) { const p = point(c, u * i / 24); x.lineTo(ex(p.x), ey(p.y)); } x.stroke(); }
  function trace(z) {
    x.lineCap = 'round'; const e = borne(z, 1, 2);
    for (let j = 1; j < route.length; j++) { const r = route.length - 1 - j; x.globalAlpha = r < 6 ? .95 - r * .09 : .42; x.setLineDash([5 * e, 5 * e]); x.lineWidth = 1.5 * e; x.strokeStyle = ROUGE; segment(courbe(route[j - 1], route[j], j), 1); }
    if (film && film.trait > 0 && !film.pose && film.de >= 0) { x.globalAlpha = 1; x.lineWidth = 2 * e; x.strokeStyle = ROUGE; x.setLineDash([5 * e, 5 * e]); segment(film.c, film.trait); }
    x.setLineDash([]); x.globalAlpha = 1;
  }
  function cercle(X, Y, r, u, graine) { /* cercle au crayon, un peu irrégulier, qui se dessine */ x.beginPath(); const N = 40, tot = 1.13 * Math.PI * 2; for (let i = 0; i <= N * u; i++) { const a = -2.2 + tot * i / N, d = r * (1 + .055 * Math.sin(a * 2 + graine) + .05 * (i / N - .5)); x[i ? 'lineTo' : 'moveTo'](X + d * Math.cos(a), Y + d * .93 * Math.sin(a)); } x.lineWidth = 2.4; x.lineCap = 'round'; x.strokeStyle = ROUGE; x.stroke(); }

  /* --- villes : photos épinglées tant qu'il y a la place, sinon simple repère --- */
  const touche = (a, b, m) => a.x < b.x + b.w + m && b.x < a.x + a.w + m && a.y < b.y + b.h + m && b.y < a.y + a.h + m;
  function villes(z) {
    boites = []; const pris = [], vus = [], e = borne(.8 + .2 * z, 1, 1.5); const T = tete();
    vues.forEach(k => { const X = ex(P[k].x), Y = ey(P[k].y); if (X > -60 && X < vw + 60 && Y > -20 && Y < vh + 80) vus.push({ k, X, Y }); });
    vus.sort((a, b) => (b.k === T) - (a.k === T)); if (vus.length > 2) { const reste = vus.slice(1), ordre = [vus[0]]; reste.forEach(v => { v.d = Math.hypot(v.X - vus[0].X, v.Y - vus[0].Y); }); while (reste.length) { let m = 0; reste.forEach((v, i) => { if (v.d > reste[m].d) m = i; }); const v = reste.splice(m, 1)[0]; ordre.push(v); reste.forEach(o => { o.d = Math.min(o.d, Math.hypot(o.X - v.X, o.Y - v.Y)); }); } vus.length = 0; vus.push(...ordre); }
    vus.forEach(v => pris.push({ x: v.X - 4, y: v.Y - 4, w: 8, h: 8 }));
    pris.push({ x: 10, y: vh - 172, w: 54, h: 160 }, { x: ex(.829 * W) - 60 * s * W / 390, y: ey(.150 * H) - 43 * s * W / 390, w: 120 * s * W / 390, h: 86 * s * W / 390 }); const photos = [], noms = []; const maxi = Math.round(borne(11 * z * z, 11, 60));
    vus.forEach((v, r) => {
      const tete = v.k === T, w = (tete ? 66 : 45) * e, h = w / 1.5, bx = { x: v.X - w / 2, y: v.Y - h - 15 * e, w, h }; if (photos.length >= maxi) return;
      if (!tete && (bx.x < 6 || bx.x + w > vw - 6 || bx.y < 8 || pris.some((q, i) => q !== pris[r] && touche(bx, q, 3)))) return; pris.push(bx); v.photo = bx; photos.push(v);
    });
    x.font = `${12.5}px "Hammersmith One", "Gill Sans", sans-serif`; x.textBaseline = 'middle';
    vus.forEach((v, r) => {
      const t = NOMS[v.k], w = x.measureText(t).width; const tete = v.k === T, o = tete ? 21 : 8, c = [[v.X + o, v.Y, 'left', v.X + o], [v.X - o, v.Y, 'right', v.X - o - w], [v.X, v.Y + o + 5, 'center', v.X - w / 2]]; if (!tete && z < 1.25 && !v.photo) return;
      for (const q of c) { const b = { x: q[3], y: q[1] - 7, w, h: 14 }; if (b.x < Math.max(11, ex(0) + 3) || b.x + w > Math.min(vw - 11, ex(W) - 3) || q[1] < 16 || q[1] > vh - 16) continue; if (pris.some((o, i) => o !== pris[r] && o !== v.photo && touche(b, o, 1))) continue; pris.push(b); noms.push([t, q, tete]); v.nom = b; break; }
    });
    vus.forEach(v => { const tete = v.k === T; x.beginPath(); x.arc(v.X, v.Y, tete ? 4.6 : 3.3, 0, 7); x.fillStyle = ROUGE; x.fill(); x.lineWidth = 1.3; x.strokeStyle = 'rgba(250,243,226,.95)'; x.stroke(); });
    photos.slice().reverse().forEach(v => {
      const b = v.photo, t = ((v.k * 37) % 9 - 4) * .010, f = b.w / 150; x.save(); x.translate(v.X, b.y + b.h / 2); x.rotate(t); x.beginPath(); x.moveTo(0, b.h / 2); x.lineTo(0, v.Y - b.y - b.h / 2 - 4); x.lineWidth = 1.1; x.strokeStyle = 'rgba(38,35,27,.7)'; x.stroke();
      x.drawImage(tirage(v.k), -95 * f, -70 * f, 190 * f, 140 * f); x.restore();
    });
    noms.forEach(([t, q, tete]) => { x.textAlign = q[2]; x.lineJoin = 'round'; x.lineWidth = 3.4; x.strokeStyle = 'rgba(248,241,222,.92)'; x.strokeText(t, q[0], q[1]); x.fillStyle = tete ? '#8f1d17' : ENCRE; x.fillText(t, q[0], q[1]); });
    boites = vus;
  }

  const tirages = {}; function tirage(k) {
    if (tirages[k]) return tirages[k]; const c = document.createElement('canvas'); c.width = 380; c.height = 280; const y = c.getContext('2d'); y.scale(2, 2); y.translate(95, 70);
    y.shadowColor = 'rgba(20,16,8,.5)'; y.shadowBlur = 20; y.shadowOffsetY = 8; y.fillStyle = '#f3ead4'; y.fillRect(-81, -56, 162, 112); y.shadowColor = 'transparent'; y.drawImage(vign, (k % 10) * 150 + 1, (k / 10 | 0) * 100 + 1, 148, 98, -75, -50, 150, 100);
    y.beginPath(); y.arc(0, -51, 7, 0, 7); y.fillStyle = '#c23a30'; y.fill(); y.beginPath(); y.arc(-2, -53, 2.4, 0, 7); y.fillStyle = 'rgba(255,230,220,.85)'; y.fill(); return tirages[k] = c;
  }
  /* --- le Dakota vu de dessus (envergure : 100) --- */
  function dakota(X, Y, a, t, ombre) {
    x.save(); x.translate(X, Y); x.rotate(a + Math.PI / 2); x.scale(t / 100, t / 100); const poly = p => { x.beginPath(); p.forEach((q, i) => x[i ? 'lineTo' : 'moveTo'](q[0], q[1])); x.closePath(); x.fill(); };
    const aile = m => poly([[2 * m, -15], [15 * m, -14.5], [47 * m, -3.5], [50 * m, -.5], [48.5 * m, 2], [15 * m, 3], [2 * m, 3]]), queue = m => poly([[1.5 * m, 27], [16 * m, 31], [17.5 * m, 33.5], [16 * m, 35.5], [1.5 * m, 35.5]]), fus = () => { x.beginPath(); x.moveTo(0, -35); x.bezierCurveTo(5.2, -33, 5, -22, 4.9, -10); x.bezierCurveTo(4.8, 8, 3.2, 26, .9, 39); x.lineTo(-.9, 39); x.bezierCurveTo(-3.2, 26, -4.8, 8, -4.9, -10); x.bezierCurveTo(-5, -22, -5.2, -33, 0, -35); x.fill(); }, mot = m => { x.beginPath(); x.ellipse(14 * m, -15.5, 3.5, 9, 0, 0, 7); x.fill(); };
    if (ombre) { x.fillStyle = 'rgba(24,20,8,.30)'; [1, -1].forEach(m => { aile(m); queue(m); mot(m); }); fus(); x.restore(); return; }
    x.fillStyle = '#4c5130'; [1, -1].forEach(aile); x.fillStyle = '#575d38';[1, -1].forEach(queue); [[22, 25], [28, 31], [34, 37]].forEach(([p, q]) => [1, -1].forEach(m => { const f = d => -14.5 + (d - 15) * 11 / 32; x.fillStyle = '#efe7d0'; poly([[p * m, f(p) + .4], [q * m, f(q) + .4], [q * m, 2.4], [p * m, 2.6]]); }));
    x.fillStyle = '#3f4427'; [1, -1].forEach(mot); x.fillStyle = '#5d643c'; fus(); x.fillStyle = '#efe7d0'; [14, 19, 24].forEach(j => x.fillRect(-3.3 + (j - 14) * .05, j, 6.6 - (j - 14) * .1, 2.5)); x.fillStyle = 'rgba(200,222,226,.85)'; poly([[-3, -28], [3, -28], [3.4, -25.5], [-3.4, -25.5]]); x.fillStyle = 'rgba(255,250,232,.30)'; [1, -1].forEach(m => { x.beginPath(); x.ellipse(14 * m, -24.5, 9, 2.2, 0, 0, 7); x.fill(); }); x.strokeStyle = 'rgba(30,32,16,.6)'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(0, 26); x.lineTo(0, 39); x.stroke(); x.restore();
  }
  function parachute(X, Y, t, roulis) {
    x.save(); x.translate(X, Y); x.rotate(roulis); x.scale(t / 40, t / 40); x.strokeStyle = 'rgba(38,35,27,.75)'; x.lineWidth = .9; [-17, -8.5, 0, 8.5, 17].forEach(a => { x.beginPath(); x.moveTo(a, -26); x.lineTo(0, -5); x.stroke(); });
    x.beginPath(); x.moveTo(-18, -26); x.bezierCurveTo(-17, -48, 17, -48, 18, -26); for (let i = 0; i < 4; i++) { const a = 18 - i * 9; x.quadraticCurveTo(a - 4.5, -30, a - 9, -26); } x.closePath(); const g = x.createLinearGradient(-18, 0, 18, 0); g.addColorStop(0, '#fbf4e2'); g.addColorStop(.6, '#e6d9b8'); g.addColorStop(1, '#b5a680'); x.fillStyle = g; x.fill(); x.strokeStyle = ENCRE; x.lineWidth = .9; x.stroke();
    x.fillStyle = '#3d4226'; x.beginPath(); x.arc(0, -5, 2.6, 0, 7); x.fill(); x.fillRect(-2.4, -3, 4.8, 7); x.fillRect(-2.4, 4, 1.8, 4.5); x.fillRect(.6, 4, 1.8, 4.5); x.restore();
  }

  function cadre() { /* filet gradué tous les 50 km, autour de la carte ou au bord de l'écran quand elle le dépasse */
    const p = 50 * KM, g = Math.max(0, Math.round(ex(0)) - 7), d = Math.min(vw, Math.round(ex(W)) + 7), h = Math.max(0, Math.round(ey(0)) - 7), f = Math.min(vh, Math.round(ey(H)) + 7);
    x.clearRect(0, 0, g, vh); x.clearRect(d, 0, vw - d, vh); x.clearRect(0, 0, vw, h); x.clearRect(0, f, vw, vh - f);
    x.fillStyle = `rgb(${PAPIER})`; x.fillRect(g, h, d - g, 7); x.fillRect(g, f - 7, d - g, 7); x.fillRect(g, h, 7, f - h); x.fillRect(d - 7, h, 7, f - h); x.fillStyle = ENCRE;
    for (let i = Math.floor((cx - vw / 2 / s) / p); ex(i * p) < d; i++) if (((i % 2) + 2) % 2) { const q = Math.max(g + 7, ex(i * p)), r = Math.min(d - 7, ex((i + 1) * p)); if (r > q) { x.fillRect(q, h + 2, r - q, 3); x.fillRect(q, f - 5, r - q, 3); } }
    for (let i = Math.floor((cy - vh / 2 / s) / p); ey(i * p) < f; i++) if (((i % 2) + 2) % 2) { const q = Math.max(h + 7, ey(i * p)), r = Math.min(f - 7, ey((i + 1) * p)); if (r > q) { x.fillRect(g + 2, q, 3, r - q); x.fillRect(d - 5, q, 3, r - q); } }
    x.strokeStyle = ENCRE; x.lineWidth = 1; x.strokeRect(g + 7.5, h + 7.5, d - g - 15, f - h - 15); x.strokeRect(g + .5, h + .5, d - g - 1, f - h - 1);
  }
  function dessine() {
    demande = 0; if (!pret || !vw || !x) return; x.setTransform(dpr, 0, 0, dpr, 0, 0); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.clearRect(0, 0, vw, vh); const z = s / smin, X = ex(0), Y = ey(0);
    x.drawImage(s * dpr < .62 ? demi : base, X, Y, W * s, H * s); /* demi-taille quand on voit de loin : relief plus doux */ x.drawImage(voile, X, Y, W * s, H * s); noms(z); cartouche(); trace(z); cadre(); villes(z);
    if (film) {
      const f = film, c = f.c; if (f.rond > 0) cercle(ex(P[f.k].x), ey(P[f.k].y), 15, f.rond, f.k);
      if (f.para != null && f.para < 1) { const u = f.para, h = (1 - u) * 74; x.globalAlpha = .28 + .3 * u; x.fillStyle = '#18140a'; x.beginPath(); x.ellipse(ex(c.b.x), ey(c.b.y), 4 + 5 * (1 - u), 2 + 2 * (1 - u), 0, 0, 7); x.fill(); x.globalAlpha = 1; parachute(ex(c.b.x) + Math.sin(u * 7) * 5 * (1 - u) - 14 * (1 - u), ey(c.b.y) - h, 30 + 16 * (1 - u), Math.sin(u * 7 + .8) * .16 * (1 - u)); }
      if (f.vol != null && f.vol < 1.45) { const u = Math.min(1, f.vol), p = point(c, u), q = point(c, Math.min(1, u + .02)), r = point(c, Math.max(0, u - .02)), a = Math.atan2(q.y - r.y, q.x - r.x), o = Math.max(0, f.vol - 1) * f.long; const X1 = ex(p.x) + Math.cos(a) * o, Y1 = ey(p.y) + Math.sin(a) * o, t = 62; x.globalAlpha = borne((1.45 - f.vol) / .2, 0, 1); dakota(X1 + 13, Y1 + 20, a, t * .94, true); dakota(X1, Y1, a, t, false); x.globalAlpha = 1; }
    } else if (tete() >= 0) cercle(ex(P[tete()].x), ey(P[tete()].y), 15, 1, tete());
    
  }
  const redessine = () => { if (!demande) demande = requestAnimationFrame(dessine); };
  function cale() { s = borne(s, smin, smax); if (cnv) { const t = s > smin * 1.04 ? 'none' : 'pan-y'; if (cnv.style.touchAction !== t) cnv.style.touchAction = t; } /* carte entière : un doigt vertical fait défiler la page */ const a = vw / 2 / s, b = vh / 2 / s; cx = W * s <= vw ? W / 2 : borne(cx, a, W - a); cy = H * s <= vh ? H / 2 : borne(cy, b, H - b); }
  function taille() {
    if (!cnv) return; const r = cnv.getBoundingClientRect(); if (!r.width) return; const z = pret && smin ? s / smin : 1; vw = Math.round(r.width); vh = Math.round(r.height); dpr = Math.min(2.5, window.devicePixelRatio || 1); cnv.width = Math.round(vw * dpr); cnv.height = Math.round(vh * dpr); smin = Math.min((vw - 16) / W, (vh - 16) / H); smax = Math.max(1.15, smin * 4.6); s = smin * z; cale(); redessine();
  }
  function zoome(f, X, Y) { X = X == null ? vw / 2 : X; Y = Y == null ? vh / 2 : Y; const a = cx + (X - vw / 2) / s, b = cy + (Y - vh / 2) / s; s = borne(s * f, smin, smax); cx = a - (X - vw / 2) / s; cy = b - (Y - vh / 2) / s; cale(); redessine(); }
  function glisse(vers, duree) { /* caméra */ const d = { cx, cy, l: Math.log(s) }, l1 = Math.log(borne(vers.s, smin, smax)); return u => { const e = lisse(u); s = Math.exp(mix(d.l, l1, e)); cx = mix(d.cx, vers.cx, e); cy = mix(d.cy, vers.cy, e); cale(); }; }
  function vaVers(vers, duree) { if (inertie) cancelAnimationFrame(inertie); const g = glisse(vers), t0 = performance.now(); const pas = t => { if (!cnv) return; const u = calme() ? 1 : (t - t0) / (duree || 450); g(u); dessine(); inertie = u < 1 ? requestAnimationFrame(pas) : null; }; inertie = requestAnimationFrame(pas); }

  /* --- doigts et souris --- */
  /* Ville sous le doigt : la photo touchée, sinon le point ou le nom le plus proche, sinon la photo voisine */
  function sous(X, Y) {
    const dans = (q, m) => q && X >= q.x - m && X <= q.x + q.w + m && Y >= q.y - m && Y <= q.y + q.h + m, p = boites.find(b => dans(b.photo, 0)); if (p) return p.k;
    let k = null, d = 24; boites.forEach(b => { const e = dans(b.nom, 3) ? 5 : Math.hypot(b.X - X, b.Y - Y); if (e < d) { d = e; k = b.k; } }); if (k != null) return k; const v = boites.find(b => dans(b.photo, 12)); return v ? v.k : null;
  }
  function gestes() {
    const cnv0 = cnv, D = new Map(); let bouge = 0, vit = [0, 0], tps = 0, der = 0, dep = null;
    cnv0.addEventListener('pointerdown', e => { if (cnv !== cnv0) return; if (film) { film.vite = true; return; } if (inertie) { cancelAnimationFrame(inertie); inertie = null; } try { cnv0.setPointerCapture(e.pointerId); } catch (x) { } D.set(e.pointerId, [e.offsetX, e.offsetY]); if (D.size === 1) { bouge = 0; vit = [0, 0]; dep = [e.offsetX, e.offsetY]; } tps = performance.now(); });
    cnv0.addEventListener('pointermove', e => {
      const a = D.get(e.pointerId); if (cnv !== cnv0) return; if (!a) { if (e.pointerType === 'mouse') cnv0.style.cursor = sous(e.offsetX, e.offsetY) != null ? 'pointer' : ''; return; } const b = [e.offsetX, e.offsetY]; if (D.size === 1) { const dx = b[0] - a[0], dy = b[1] - a[1]; bouge += Math.abs(dx) + Math.abs(dy); cx -= dx / s; cy -= dy / s; const t = performance.now(), dt = Math.max(8, t - tps); vit = [mix(vit[0], dx / dt, .5), mix(vit[1], dy / dt, .5)]; tps = t; cale(); redessine(); }
      else if (D.size === 2) { const o = [...D.entries()].find(q => q[0] !== e.pointerId)[1], d0 = Math.hypot(a[0] - o[0], a[1] - o[1]), d1 = Math.hypot(b[0] - o[0], b[1] - o[1]); bouge = 99; cx -= (b[0] - a[0]) / 2 / s; cy -= (b[1] - a[1]) / 2 / s; if (d0 > 8) zoome(d1 / d0, (b[0] + o[0]) / 2, (b[1] + o[1]) / 2); } D.set(e.pointerId, b);
    });
    const fin = e => {
      if (!D.delete(e.pointerId) || D.size || cnv !== cnv0) return; if (e.type === 'pointerup' && bouge < 9) { const t = performance.now(), m = sous(e.offsetX, e.offsetY), X = e.offsetX, Y = e.offsetY; if (m != null) { surVille(m); return; } if (t - der < 320) { const f = s > smin * 2.6 ? smin : s * 2; vaVers({ s: f, cx: cx + (X - vw / 2) / s * .5, cy: cy + (Y - vh / 2) / s * .5 }, 300); der = 0; return; } der = t; return; }
      if (calme() || performance.now() - tps > 60 || Math.hypot(...vit) < .06) return; let t0 = performance.now(); const pas = t => { if (!cnv) return; const dt = Math.min(40, t - t0); t0 = t; cx -= vit[0] * dt / s; cy -= vit[1] * dt / s; const f = Math.exp(-dt / 190); vit = [vit[0] * f, vit[1] * f]; cale(); dessine(); inertie = cnv && Math.hypot(...vit) > .015 ? requestAnimationFrame(pas) : null; }; inertie = requestAnimationFrame(pas);
    };
    /* deux doigts : le navigateur ne doit pas prendre le geste pour un défilement de la page */
    ['touchstart', 'touchmove'].forEach(n => cnv0.addEventListener(n, e => { if (e.touches.length > 1 && e.cancelable) e.preventDefault(); }, { passive: false }));
    cnv0.addEventListener('pointerup', fin); cnv0.addEventListener('pointercancel', fin); cnv0.addEventListener('wheel', e => { if (!e.ctrlKey && s <= smin * 1.04) return; /* carte entière : la molette fait défiler la page */ e.preventDefault(); if (!film) zoome(Math.exp(-e.deltaY * .0016), e.offsetX, e.offsetY); }, { passive: false });
    cnv0.addEventListener('keydown', e => { const f = { ArrowLeft: [-60, 0], ArrowRight: [60, 0], ArrowUp: [0, -60], ArrowDown: [0, 60] }[e.key]; if (f) { cx += f[0] / s; cy += f[1] / s; cale(); redessine(); e.preventDefault(); } else if (e.key === '+' || e.key === '=') zoome(1.4); else if (e.key === '-') zoome(1 / 1.4); else if (e.key === 'Enter' && tete() >= 0) surVille(tete()); });
  }

  /* --- débloquer une ville : la caméra cadre l'étape, le Dakota passe, le parachute tombe, la zone prend ses couleurs --- */
  function vol(k) {
    if (film || !pret || !P[k]) return Promise.resolve(false); const de = tete(), neuve = !vues.has(k), arrive = () => { vues.add(k); if (route.length >= P.length) route = []; route.push(k); }; if (inertie) { cancelAnimationFrame(inertie); inertie = null; }
    if (calme()) { arrive(); peintVoile(-1, 0); dessine(); return Promise.resolve(true); }
    return new Promise(ok => {
      const c = courbe(de, k, route.length), a = de >= 0 ? c.a : { x: c.b.x - 120 * KM, y: c.b.y + 40 * KM }, dx = Math.abs(a.x - c.b.x), dy = Math.abs(a.y - c.b.y), S = borne(Math.min((vw - 150) / Math.max(1, dx), (vh - 260) / Math.max(1, dy)), smin * 1.25, smin * 2.7); const cam = glisse({ cx: (a.x + c.b.x) / 2, cy: (a.y + c.b.y) / 2 - 18 / S, s: S });
      const f = film = { k, de, c, trait: 0, vol: null, para: null, rond: 0, pose: false, long: 330, t: 0, ok }; let t0 = performance.now(); const sons = {}, un = (q, g) => { if (!sons[q]) { sons[q] = 1; g(); } }, bruit = (n, v, r) => { if (window.Son) Son.effet(n, v, r); };
      const pas = t => {
        if (film !== f) return; const dt = borne(t - t0, 0, 50); t0 = t; f.t += dt / 1000 * (f.vite ? 5 : 1); const T = f.t; if (T < .75) cam(T / .7);
        if (T > .45) { un('avion', () => { if (!f.vite) bruit('avion', .85); }); const u = (T - .45) / 1.75; f.vol = u < 1 ? mix(u, lisse(u), .45) : 1 + (u - 1) * 1.0; f.trait = Math.min(1, f.vol); }
        if (T > 1.95) f.para = frein((T - 1.95) / 1.05) * .55 + borne((T - 1.95) / 1.05, 0, 1) * .45;
        if (neuve && T > 2.9) { const u = borne((T - 2.9) / .95, 0, 1); if (f.pose) vues.delete(k); peintVoile(k, 6 + 330 * u * u); if (f.pose) vues.add(k); }
        if (T > 2.98) { un('sol', () => { f.pose = true; arrive(); bruit('tampon', .8); bruit('trouvee', .8, .08); }); f.rond = borne((T - 2.98) / .32, 0, 1); }
        dessine(); if (T < 3.95) requestAnimationFrame(pas); else { film = null; peintVoile(-1, 0); dessine(); ok(true); }
      }; requestAnimationFrame(pas);
    });
  }
  /* L'onglet est quitté : plus rien ne tourne. La position est gardée le temps de lire une fiche ; tout : la carte sera de nouveau montrée en entier */
  function range(tout) { if (tout) { s = smin; cx = W / 2; cy = H / 2; } if (obs) { obs.disconnect(); obs = null; } if (inertie) { cancelAnimationFrame(inertie); inertie = null; } if (demande) { cancelAnimationFrame(demande); demande = 0; } if (film) { const f = film; film = null; f.ok(false); } cnv = x = null; }
  function charger() {
    return chargement = chargement || (async () => {
      const [b, v, z] = await Promise.all([charge(DOS + 'carte.webp'), charge(DOS + 'vignettes.webp'), charge(DOS + 'zones.png')]); base = b; vign = v; demi = document.createElement('canvas'); demi.width = W / 2; demi.height = H / 2; const y = demi.getContext('2d'); y.imageSmoothingQuality = 'high'; y.drawImage(b, 0, 0, W / 2, H / 2); prepare(z);
      try { await Promise.race([Promise.all(['16px "Hammersmith One"', 'italic 16px "Old Standard TT"'].map(q => document.fonts.load(q))), new Promise(ok => setTimeout(ok, 1500))]); } catch (e) { }
      pret = true;
    })().catch(e => { chargement = null; throw e; });
  }
  return {
    /* toile : l'élément canvas ; o : { villes: [{x, y, n}], vues: [rangs], route: [rangs], ville: rang => … } */
    async monte(toile, o) {
      range(); cnv = toile; x = toile.getContext('2d'); surVille = o.ville || surVille; P = o.villes.map(v => ({ x: v.x * W, y: v.y * H })); NOMS = o.villes.map(v => v.n); vues = new Set(o.vues); route = o.route.slice();
      await charger(); if (cnv !== toile) return false; peintVoile(-1, 0); gestes(); obs = new ResizeObserver(taille); obs.observe(toile); taille(); return true;
    },
    vol, range, zoome: f => { if (!film && pret && cnv) vaVers({ cx, cy, s: s * f }, 240); }, entier: () => { if (!film && pret && cnv) vaVers({ cx: W / 2, cy: H / 2, s: smin }, 500); },
    montre: k => { if (!film && pret && cnv && P[k]) vaVers({ cx: P[k].x, cy: P[k].y - 40 / s, s: smin * 2.4 }, 600); }, get occupe() { return !!film; }, get pret() { return pret && !!cnv; },
    vue() { return { cx: cx / W, cy: cy / H, z: s / smin, n: vues.size, tete: tete() }; }, ecran(k) { return { x: ex(P[k].x), y: ey(P[k].y) }; }
  };
})();
