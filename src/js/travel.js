/* ===== Travel : The Grand Tour, pause découverte du Royaume-Uni (sans image) ===== */
(function () {
  'use strict';
  /* Contour (lon, lat) : Grande-Bretagne et Irlande du Nord */
  const GB = [[-5.71,50.07],[-5.2,49.96],[-5.05,50.14],[-4.75,50.33],[-4.15,50.33],[-3.64,50.22],[-3.52,50.45],[-3.4,50.61],[-2.93,50.72],[-2.6,50.63],[-2.45,50.51],[-2.06,50.58],[-1.85,50.72],[-1.55,50.72],[-1.4,50.88],[-1.08,50.78],[-0.79,50.72],[-0.37,50.81],[-0.14,50.82],[0.25,50.73],[0.58,50.85],[0.97,50.91],[1.18,51.08],[1.37,51.14],[1.44,51.38],[1.02,51.36],[0.75,51.42],[0.45,51.48],[0.72,51.53],[0.95,51.62],[1.15,51.78],[1.29,51.87],[1.58,52.08],[1.76,52.48],[1.74,52.61],[1.3,52.93],[0.85,52.97],[0.49,52.95],[0.35,52.8],[0.1,52.88],[0.34,53.1],[0.26,53.34],[0.11,53.58],[-0.25,53.72],[-0.19,54.08],[-0.08,54.12],[-0.4,54.28],[-0.61,54.49],[-1.15,54.63],[-1.37,54.91],[-1.42,55.02],[-1.55,55.33],[-1.71,55.61],[-2,55.77],[-2.14,55.92],[-2.52,56],[-2.72,56.06],[-3.17,55.98],[-3.4,56],[-3.15,56.11],[-2.59,56.28],[-2.8,56.34],[-2.75,56.45],[-2.58,56.56],[-2.44,56.71],[-2.21,56.96],[-2.07,57.15],[-1.78,57.5],[-2,57.7],[-2.52,57.67],[-3.28,57.72],[-3.87,57.59],[-4.22,57.49],[-4.03,57.68],[-3.78,57.87],[-4.03,57.88],[-3.65,58.12],[-3.08,58.44],[-3.03,58.64],[-3.38,58.67],[-3.52,58.6],[-4.02,58.57],[-4.42,58.53],[-4.75,58.57],[-5,58.63],[-5.1,58.45],[-5.4,58.24],[-5.25,58.15],[-5.35,57.93],[-5.81,57.86],[-5.69,57.73],[-5.83,57.43],[-5.65,57.3],[-5.83,57],[-6.22,56.73],[-5.7,56.55],[-5.47,56.41],[-5.58,56.09],[-5.73,55.43],[-5.77,55.3],[-5.55,55.42],[-5.4,55.75],[-5.3,55.87],[-4.92,55.95],[-4.75,55.95],[-4.87,55.8],[-4.82,55.64],[-4.64,55.46],[-4.86,55.24],[-5.16,55],[-4.86,54.63],[-4.8,54.85],[-4.39,54.68],[-4.35,54.86],[-4.05,54.78],[-3.6,54.87],[-3.1,54.97],[-3.39,54.87],[-3.57,54.64],[-3.63,54.51],[-3.25,54.07],[-2.83,54.13],[-3.02,53.93],[-3.06,53.81],[-2.95,53.74],[-3.03,53.65],[-3.1,53.55],[-3.02,53.43],[-3.19,53.4],[-3.05,53.27],[-3.32,53.36],[-3.49,53.32],[-3.87,53.34],[-4.13,53.23],[-4.28,53.14],[-4.6,52.93],[-4.79,52.79],[-4.5,52.82],[-4.41,52.89],[-4.13,52.92],[-4.12,52.86],[-4.05,52.72],[-4.05,52.54],[-4.09,52.41],[-4.36,52.21],[-4.67,52.11],[-5.07,52.03],[-5.31,51.91],[-5.1,51.8],[-5.25,51.72],[-5.17,51.68],[-4.92,51.6],[-4.7,51.67],[-4.37,51.73],[-4.33,51.56],[-3.98,51.57],[-3.94,51.62],[-3.8,51.58],[-3.7,51.47],[-3.55,51.4],[-3.27,51.39],[-3.16,51.46],[-2.98,51.54],[-2.67,51.62],[-2.71,51.5],[-2.86,51.44],[-2.98,51.34],[-3,51.24],[-3.33,51.18],[-3.48,51.21],[-3.79,51.24],[-4.12,51.21],[-4.23,51.19],[-4.2,51.07],[-4.53,51.02],[-4.55,50.83],[-4.76,50.67],[-5.03,50.55],[-5.08,50.42],[-5.21,50.32],[-5.48,50.22],[-5.67,50.16]];
  const NI = [[-5.9,54.62],[-5.67,54.67],[-5.53,54.64],[-5.47,54.38],[-5.55,54.33],[-5.66,54.23],[-5.88,54.21],[-6,54.06],[-6.25,54.1],[-6.65,54.05],[-7.05,54.4],[-7.3,54.12],[-7.87,54.2],[-7.87,54.3],[-8.17,54.46],[-7.83,54.55],[-7.55,54.75],[-7.47,54.83],[-7.4,55],[-7.26,55.07],[-6.96,55.19],[-6.66,55.21],[-6.51,55.24],[-6.15,55.23],[-6.06,55.2],[-6.06,55.08],[-5.8,54.86],[-5.69,54.8],[-5.8,54.71]];
  const ISLES = [[[-5.73,57.27],[-5.9,57.24],[-6.02,57.02],[-6.11,57.14],[-6.3,57.19],[-6.79,57.42],[-6.71,57.51],[-6.63,57.6],[-6.37,57.59],[-6.35,57.7],[-6.2,57.63],[-6.13,57.42],[-6.05,57.31]],[[-5.7,56.47],[-6.07,56.62],[-6.33,56.6],[-6.3,56.5],[-6.37,56.32],[-5.98,56.3],[-5.85,56.35]],[[-1.59,50.66],[-1.3,50.77],[-1.16,50.73],[-1.07,50.69],[-1.3,50.58]],[[-6.26,58.52],[-6.33,58.21],[-6.6,57.9],[-6.97,57.74],[-7.1,57.99],[-7.03,58.24],[-6.67,58.35]],[[-5.3,55.71],[-5.14,55.58],[-5.11,55.44],[-5.33,55.5],[-5.36,55.62]],[[-4.04,53.31],[-4.35,53.42],[-4.57,53.4],[-4.69,53.32],[-4.52,53.22],[-4.4,53.13],[-4.2,53.2]],[[-6.1,55.94],[-6.02,55.68],[-6.33,55.58],[-6.52,55.7],[-6.45,55.85],[-6.2,55.93]],[[-5.7,56.1],[-5.95,55.8],[-6.1,55.88],[-5.98,56.02],[-5.75,56.15]]];
  const ROI = [[-6.25,54.1],[-6.35,53.98],[-6.22,53.72],[-6.05,53.38],[-6,52.96],[-6.2,52.56],[-6.36,52.17],[-6.93,52.12],[-7.55,52.05],[-7.85,51.94],[-8.3,51.8],[-9.6,51.5],[-9.6,55.3],[-8.28,55.15],[-7.63,55.27],[-7.37,55.38],[-6.93,55.23],[-7.26,55.07],[-7.4,55],[-7.47,54.83],[-7.55,54.75],[-7.83,54.55],[-8.17,54.46],[-7.87,54.3],[-7.87,54.2],[-7.3,54.12],[-7.05,54.4],[-6.65,54.05]];
  const proj = (lon, lat) => [(lon + 8.4) * 33 * 0.6, (59.0 - lat) * 39];
  const pathOf = pts => 'M' + pts.map(q => proj(q[0], q[1]).map(v => v.toFixed(1)).join(',')).join(' L') + ' Z';
  const BIG = ['London', 'Edinburgh', 'Glasgow', 'Cardiff', 'Belfast', 'Birmingham', 'Manchester', 'Inverness', 'Newcastle upon Tyne', 'Newcastle', 'Bristol'];

  /* Le passeport de tampons est retiré */
  try { delete TAB_OF.passport; delete VIEWS.passport; } catch (e) { }

  const cities = () => (BANK.cities || []).slice().sort((a, b) => (a.day || 0) - (b.day || 0));
  const byId = id => (BANK.cities || []).find(c => c.id === id);
  const hasGeo = c => typeof c.lat === 'number' && typeof c.lon === 'number';
  const tr = () => (S.travel = S.travel && Array.isArray(S.travel.unlocked) ? S.travel : { unlocked: [] });
  const fmtD = s => { const d = new Date(s + 'T12:00:00'); return d.getDate() + (d.getDate() === 1 ? 'er ' : ' ') + MOIS[d.getMonth()]; };

  /* Déblocage idempotent : un jour avec set terminé = la ville suivante, au plus une par jour */
  function sync() {
    const t = tr(), L = cities(); let ch = false;
    if (!L.length) return false;
    const used = new Set(t.unlocked.map(u => u.d));
    const today = dayStr();
    Object.keys(S.days || {}).sort().forEach(d => {
      if (d > today || !(S.days[d] && S.days[d].sets > 0) || used.has(d)) return;
      t.unlocked.push({ id: L[t.unlocked.length % L.length].id, d }); used.add(d); ch = true;
    });
    if (ch) save();
    return ch;
  }
  const doneToday = () => !!(S.days && S.days[dayStr()] && S.days[dayStr()].sets > 0);
  /* Prochaine ville à débloquer */
  function nextOf(k) { const L = cities(); if (!L.length) return null; return L[(tr().unlocked.length + (k || 0)) % L.length]; }
  window.nextCity = function () { const c = nextOf(0); return c ? { id: c.id, name: c.n } : null; };

  const prevDone = window.onTodayDone;
  window.onTodayDone = function (R) {
    let r; if (typeof prevDone === 'function') r = prevDone(R);
    try { sync(); } catch (e) { }
    return r;
  };

  /* Étiquettes sans chevauchement */
  function placeLabels(pts, vb, todayId) {
    const placed = [], out = {};
    const hit = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
    const dots = pts.map(p => ({ x: p.x - 4, y: p.y - 4, w: 8, h: 8 }));
    const order = pts.filter(p => p.c.id === todayId).concat(pts.filter(p => p.c.id !== todayId && BIG.indexOf(p.c.n) >= 0).sort((a, b) => BIG.indexOf(a.c.n) - BIG.indexOf(b.c.n)));
    order.forEach(p => {
      const w = p.c.n.length * 4.7 + 2, h = 9, x = p.x, y = p.y, isT = p.c.id === todayId;
      const off = isT ? 9 : 6;
      const cand = [
        { a: 'start', tx: x + off, ty: y + 3, r: { x: x + off, y: y - 6, w, h } },
        { a: 'end', tx: x - off, ty: y + 3, r: { x: x - off - w, y: y - 6, w, h } },
        { a: 'middle', tx: x, ty: y - off - 1, r: { x: x - w / 2, y: y - off - 8, w, h } },
        { a: 'middle', tx: x, ty: y + off + 8, r: { x: x - w / 2, y: y + off, w, h } }
      ];
      for (const c of cand) {
        const r = c.r;
        if (r.x < vb.x || r.x + r.w > vb.x + vb.w || r.y < vb.y || r.y + r.h > vb.y + vb.h) continue;
        if (placed.some(q => hit(r, q))) continue;
        if (!isT && dots.some((d, i) => pts[i] !== p && hit(r, d))) continue;
        placed.push(r); out[p.c.id] = c; return;
      }
      if (isT) { out[p.c.id] = cand[0]; placed.push(cand[0].r); }
    });
    return out;
  }

  function mapHtml(L, unlocked) {
    /* Seules les villes déjà visitées apparaissent, reliées par le tracé du voyage */
    const seq = []; const seenIds = new Set();
    unlocked.forEach(u => { const c = byId(u.id); if (c && hasGeo(c) && !seenIds.has(c.id)) { seenIds.add(c.id); seq.push(c); } });
    const last = unlocked.length ? byId(unlocked[unlocked.length - 1].id) : null;
    const todayId = last ? last.id : null;
    const pts = seq.map(c => { const q = proj(c.lon, c.lat); return { c, x: q[0], y: q[1] }; });
    const all = GB.concat(NI, ...ISLES).map(q => proj(q[0], q[1]));
    const pad = 10;
    const x0 = Math.min(...all.map(a => a[0])) - pad, x1 = Math.max(...all.map(a => a[0])) + pad;
    const y0 = Math.min(...all.map(a => a[1])) - pad, y1 = Math.max(...all.map(a => a[1])) + pad;
    const vb = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
    const labels = placeLabels(pts, vb, todayId);
    let svg = `<svg viewBox="${vb.x.toFixed(1)} ${vb.y.toFixed(1)} ${vb.w.toFixed(1)} ${vb.h.toFixed(1)}" role="img" aria-label="Carte du Royaume-Uni : ${pts.length} villes visitées sur ${L.length}" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<path class="tv-ctx" d="${pathOf(ROI)}"/><path class="tv-land" d="${pathOf(GB)}"/><path class="tv-land" d="${pathOf(NI)}"/>${ISLES.map(i => `<path class="tv-land" d="${pathOf(i)}"/>`).join('')}`;
    if (pts.length > 1) svg += `<path class="tv-route" d="M${pts.map(p => p.x.toFixed(1) + ',' + p.y.toFixed(1)).join(' L')}"/>`;
    pts.forEach(p => {
      const x = p.x.toFixed(1), y = p.y.toFixed(1);
      if (p.c.id === todayId) return;
      svg += `<circle class="tv-dot tv-seen" cx="${x}" cy="${y}" r="3"/>`;
    });
    const tp = pts.find(p => p.c.id === todayId);
    if (tp) svg += `<circle class="tv-halo" cx="${tp.x.toFixed(1)}" cy="${tp.y.toFixed(1)}" r="10"/><circle class="tv-dot tv-today" cx="${tp.x.toFixed(1)}" cy="${tp.y.toFixed(1)}" r="5"/>`;
    pts.forEach(p => {
      const l = labels[p.c.id]; if (!l) return;
      svg += `<text class="tv-lab${p.c.id === todayId ? ' tv-labt' : ''}" x="${l.tx.toFixed(1)}" y="${l.ty.toFixed(1)}" text-anchor="${l.a}">${esc(p.c.n)}</text>`;
    });
    svg += '</svg>';
    /* Cibles tactiles de 34 px, superposées en pourcentage */
    const hits = pts.map(p =>
      `<button type="button" class="tv-hit" data-act="tvCity" data-id="${esc(p.c.id)}" aria-label="Ouvrir la fiche de ${esc(p.c.n)}" style="left:${((p.x - vb.x) / vb.w * 100).toFixed(2)}%;top:${((p.y - vb.y) / vb.h * 100).toFixed(2)}%"></button>`).join('');
    return `<div class="tv-map" style="--ar:${(vb.w / vb.h).toFixed(4)}">${svg}${hits}</div>`;
  }

  /* Fiche enrichie (BANK.cityx) fusionnée avec la fiche de base */
  const xOf = c => (BANK.cityx && BANK.cityx[c.id]) || {};
  const wish = () => { const t = tr(); if (!Array.isArray(t.wish)) t.wish = []; return t.wish; };
  const SECS = [['histoire', 'History', 'Histoire'], ['culture', 'Culture', 'Culture'], ['societe', 'Society', 'Société'], ['fact', 'Did you know?', 'Le saviez-vous ?'], ['mots', 'Words', 'Mots de la ville']];
  const nb = t => esc(String(t || '')).replace(/ ([:;?!»])/g, ' $1').replace(/« /g, '« ');
  const paras = t => String(t || '').split(/\n\s*\n/).map(x => `<p>${nb(x.trim())}</p>`).join('');
  function readMin(c, x) {
    const txt = [x.chapo, x.histoire, x.culture, x.societe, x.fact || c.fact].concat((x.jour || []).map(j => j.d)).join(' ');
    return Math.max(1, Math.round(txt.split(/\s+/).length / 200));
  }


  VIEWS.travel = () => {
    sync();
    const L = cities(), un = tr().unlocked, N = L.length;
    const seen = new Set(un.filter(u => byId(u.id)).map(u => u.id)).size;
    const round = N ? Math.floor(un.length / N) + 1 : 1;
    const last = un.length ? byId(un[un.length - 1].id) : null;
    const dn = doneToday();
    const unToday = un.length && un[un.length - 1].d === dayStr();
    let card = '';
    if (!N) card = `<div class="card"><span class="small muted">Les étapes du voyage arrivent bientôt. Continue ta mission du jour : chaque jour réussi débloquera une ville.</span></div>`;
    else if (last) {
      const x = xOf(last), idx = L.findIndex(c => c.id === last.id) + 1;
      card = `<div class="card tv-cover"><div class="between" style="align-items:center"><span class="eyebrow">${unToday ? 'Ville du jour' : 'Dernière étape'}${un.length > N ? ' · Tour ' + round : ''}</span><span class="stampx r num">Étape ${idx}</span></div>
        <h2 class="tv-cname">${esc(last.n)}</h2>
        <span class="tv-cmeta">${esc(last.nation || '')}${last.region ? ' · ' + esc(last.region) : ''} · lecture ${readMin(last, x)} min</span>
        <button type="button" class="btn tv-read" data-act="tvCity" data-id="${esc(last.id)}">Lire la fiche</button></div>`;
    } else card = `<div class="card tv-cover"><div class="between" style="align-items:center"><span class="eyebrow">Le voyage commence</span><span class="stampx r">Départ</span></div><h2 class="tv-cname">60 villes à découvrir</h2><p class="tv-cchapo">Chaque jour où tu termines ta mission, une nouvelle ville du Royaume-Uni s'allume sur la carte, avec sa fiche à lire.</p></div>`;
    const todo = N && !dn ? `<button type="button" class="btn line tv-todo" data-act="go" data-to="today">${ICON.flag}<span>${last ? 'Termine la mission du jour pour débloquer la ville suivante' : 'Termine la mission du jour pour débloquer ta première ville'}</span></button>` : '';
    const W = wish().map(id => byId(id)).filter(Boolean);
    const wl = `<div class="card"><div class="between" style="align-items:baseline"><h2 class="h2 tv-h2">J'irai un jour</h2><span class="tv-meta">${W.length ? W.length + ' ville' + (W.length > 1 ? 's' : '') + ' gardée' + (W.length > 1 ? 's' : '') : ''}</span></div>
      ${W.length ? `<div class="row wrap" style="gap:8px">${W.map(c => `<button type="button" class="tv-wchip" data-act="tvCity" data-id="${esc(c.id)}">${ICON.flag}${esc(c.n)}</button>`).join('')}</div>` : `<span class="small muted">Garde ici les villes qui te donnent envie : le bouton est en bas de chaque fiche.</span>`}</div>`;
    /* Frise des villes débloquées, de la plus récente à la plus ancienne (pas de passeport de tampons : cahier des charges) */
    const order = []; const got = new Set();
    for (let i = un.length - 1; i >= 0; i--) { const c = byId(un[i].id); if (c && !got.has(c.id)) { got.add(c.id); order.push(c); } }
    const pass = order.length ? `<div class="card"><h2 class="h2 tv-h2">Villes débloquées</h2><div class="tv-frise">${order.map(c => `<button type="button" class="tv-wchip" data-act="tvCity" data-id="${esc(c.id)}"><b class="num">${L.findIndex(y => y.id === c.id) + 1}</b>${esc(c.n).replace(/~/g, '~<wbr>')}</button>`).join('')}</div></div>` : '';
    return `<div class="col tv-home">
      <header class="e-head"><div class="col" style="gap:4px"><span class="eyebrow">Carnet de voyage</span><h1 class="h1">The Grand Tour</h1></div></header>
      ${card}${todo}
      <div class="card tv-mapcard"><div class="tv-maphead"><span class="eyebrow">Carte · Royaume-Uni</span><span class="tv-meta num">${seen} ville${seen > 1 ? 's' : ''} sur ${N}</span></div>${mapHtml(L, un)}${seen ? '<span class="tv-maptip">Touche une ville pour relire sa fiche.</span>' : ''}</div>
      ${pass}
      ${N ? wl : ''}
    </div>`;
  };

  VIEWS.city = () => {
    sync();
    const L = cities(), un = tr().unlocked;
    const c = byId(UI.city), mine = c ? un.filter(u => u.id === c.id) : [];
    if (!c || !mine.length) return `<div class="col"><div class="e-bar"><button type="button" class="close" data-act="tvBack" aria-label="Retour à la carte">${ICON.back}</button><strong class="e-bar-t">Ville introuvable</strong></div></div>`;
    const x = xOf(c), lastU = mine[mine.length - 1], n = L.findIndex(y => y.id === c.id) + 1;
    let dom = '';
    if (/^https?:\/\//i.test(c.url || '')) { try { dom = new URL(c.url).hostname.replace(/^www\./, ''); } catch (e) { dom = ''; } }
    const fact = String(x.fact || c.fact || '').replace(/^Le saviez-vous\s*[:?]\s*/i, '').replace(/^./, m => m.toUpperCase()), mots = Array.isArray(x.mots) ? x.mots : [];
    const has = k => k === 'fact' ? !!fact : k === 'mots' ? mots.length > 0 : !!x[k];
    const secs = SECS.filter(([k]) => has(k));
    const flag = window.eFlagCard || ((l, h) => `<div class="card"><b>${l}</b>${h}</div>`);
    const secHTML = ([k, en, fr]) => {
      if (k === 'fact') return `<section class="tv-mame" id="tv-${k}">${flag('Le saviez-vous ?', `<p>${nb(fact)}</p>`, 'ok')}</section>`;
      const inner = k === 'mots' ? `<div class="col" style="gap:0">${mots.map((m, i) => `<div class="tv-word"><button type="button" class="tv-wplay" data-act="tvWord" data-id="${esc(c.id)}" data-k="${i}" aria-label="Écouter ${esc(m.w)}">${ICON.speaker}</button><div class="col grow" style="gap:0"><b class="tv-ww" lang="en">${esc(m.w)}</b><span class="tv-wi">${esc(m.ipa || '')}</span></div><span class="tv-wf">${esc(m.fr)}</span></div>`).join('')}</div>` : paras(x[k]);
      return `<section class="tv-sec" id="tv-${k}"><h2><span class="tv-en" lang="en">${en}</span>${fr}</h2>${inner}</section>`;
    };
    const jour = Array.isArray(x.jour) && x.jour.length ? `<div class="card tv-jour" id="tv-jour"><span class="eyebrow navy">Si tu n'as qu'une journée</span>${x.jour.map((j, i) => `<div class="tv-step"><span class="dot num">${i + 1}</span><div class="col grow" style="gap:2px"><span class="tv-h">${esc(j.h)}</span><b>${esc(j.n)}</b><span class="tv-sd2">${nb(j.d)}</span></div></div>`).join('')}</div>` : '';
    const old = !x.histoire ? `<div class="card"><p class="stem" style="font-size:16px">${esc(c.intro || '')}</p></div>${(c.see || []).length ? `<div class="card"><h2 class="h2">À voir</h2><ul class="tv-see">${c.see.map(s => `<li><b>${esc(s.n)}</b>${s.d ? ' · ' + esc(s.d) : ''}</li>`).join('')}</ul></div>` : ''}` : '';
    const inW = wish().indexOf(c.id) >= 0;
    const toc = secs.length > 1 ? `<nav class="tv-toc" aria-label="Sommaire">${secs.map(([k, en, fr]) => `<button type="button" data-act="tvJump" data-k="${k}">${fr.replace('Le saviez-vous ?', 'Anecdote').replace('Mots de la ville', 'Mots')}</button>`).join('')}${jour ? '<button type="button" data-act="tvJump" data-k="jour">Une journée</button>' : ''}</nav>` : '';
    return `<div class="col tv-city">
      <div class="e-bar"><button type="button" class="close" data-act="tvBack" aria-label="Retour à la carte">${ICON.back}</button><div class="col grow" style="gap:0"><strong class="e-bar-t">The Grand Tour</strong><span class="e-bar-s num">ÉTAPE ${n} · ${esc(c.nation || '').toUpperCase()}</span></div></div>
      <div class="card tv-banner">
        <span class="eyebrow">${esc(c.nation || '')}${c.region ? ' · ' + esc(c.region) : ''}</span>
        <h1 class="tv-name">${esc(c.n)}</h1>
        <div class="row wrap" style="gap:10px"><button type="button" class="play tv-say" data-act="tvName" data-id="${esc(c.id)}">${ICON.speaker} Écouter le nom</button>${x.pron ? `<span class="tv-pron">« ${esc(x.pron)} »</span>` : ''}</div>
        <div class="tv-bfoot"><span class="tv-bmeta">Lecture ${readMin(c, x)} min${mine.length > 1 ? ' · Tour ' + mine.length : ''}</span><span class="stampx r num" aria-label="Débloquée le ${fmtD(lastU.d)}">Débloquée · ${shortDate(lastU.d)}</span></div></div>
      ${x.chapo ? `<p class="tv-chapo">${nb(x.chapo)}</p>` : ''}
      <div class="card tv-facts"><div><span>Nation</span><b>${esc(c.nation || '—')}</b></div><div><span>Région</span><b>${esc(c.region || '—')}</b></div>${x.pop ? `<div><span>Habitants</span><b>${esc(x.pop)}</b></div>` : ''}</div>
      ${old}
      ${secs.map(secHTML).join('')}
      ${jour}
      <button type="button" class="btn line tv-wbtn" data-act="tvWish" data-id="${esc(c.id)}">${inW ? ICON.check + '<span>Dans « J\'irai un jour » · retirer</span>' : ICON.flag + '<span>Ajouter à « J\'irai un jour »</span>'}</button>
      ${dom ? `<a class="btn tv-link" href="${esc(c.url)}" target="_blank" rel="noopener">Office de tourisme officiel<span class="xs">${esc(dom)}</span></a>` : ''}
    </div>`;
  };

  Object.assign(ACT, {
    tvCity: el => {
      const id = el.dataset.id, u = tr().unlocked.some(x => x.id === id);
      if (!byId(id) || !u) { toast('Cette ville se débloquera plus tard.'); return; }
      go('city', { city: id });
    },
    tvBack: () => { try { Voice.stop(); } catch (e) { } go('travel'); },
    tvPlay: el => { const c = byId(el.dataset.id); if (c && c.en) Voice.play([{ text: c.en, lang: 'en-GB' }]); },
    tvName: el => { const c = byId(el.dataset.id); if (c) Voice.play([{ text: c.n.replace(/~/g, ' or ').replace(/\s*\(.*\)/, ''), lang: 'en-GB' }]); },
    tvWord: el => { const c = byId(el.dataset.id); const m = c && (xOf(c).mots || [])[Number(el.dataset.k)]; if (m) Voice.play([{ text: m.w, lang: 'en-GB' }]); },
    tvJump: el => { const t = document.getElementById('tv-' + el.dataset.k); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
    tvWish: el => { const w = wish(), id = el.dataset.id, i = w.indexOf(id); if (i >= 0) w.splice(i, 1); else w.push(id); save(); render(); }
  });
})();
