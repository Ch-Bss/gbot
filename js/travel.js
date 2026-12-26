/* ===== Travel : The Grand Tour, pause découverte du Royaume-Uni. Carte : js/carte.js ; photos, titres et crédits : content/cityp.js ===== */
(function () {
  'use strict';
  /* Le passeport de tampons est retiré */
  try { delete TAB_OF.passport; delete VIEWS.passport; } catch (e) { }

  const cities = () => (BANK.cities || []).slice().sort((a, b) => (a.day || 0) - (b.day || 0));
  const byId = id => (BANK.cities || []).find(c => c.id === id);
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

  /* Photo, titre de presse et place sur la carte (BANK.cityp) */
  const pOf = c => (BANK.cityp && BANK.cityp[c.id]) || null;
  const court = n => n.replace(' (County Down)', '');
  /* Ce que montre la carte : les villes déjà vues, le trajet du tour en cours, et l'étape à révéler par un vol.
     t.vu : nombre d'étapes déjà montrées. Sauvegarde d'avant la 8.3 : tout est montré, sauf la dernière étape. */
  function etat() {
    const t = tr(), L = cities(), N = L.length, r = t.unlocked.map(u => L.findIndex(c => c.id === u.id)).filter(i => i >= 0);
    if (typeof t.vu !== 'number') t.vu = Math.max(0, r.length - 1); t.vu = Math.min(t.vu, r.length);
    const neuf = t.vu < r.length ? r[r.length - 1] : -1, m = neuf >= 0 ? r.slice(0, -1) : r, tour = m.length ? Math.floor((m.length - 1) / N) * N : 0;
    return { vues: [...new Set(m)], route: m.slice(tour), neuf };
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
    const L = cities(), un = tr().unlocked, N = L.length, E = etat(), attend = E.neuf >= 0;   /* attend : une ville vient d'être gagnée, le vol va la révéler */
    const seen = E.vues.length, round = N ? Math.floor(Math.max(0, un.length - 1) / N) + 1 : 1;
    const last = E.route.length ? L[E.route[E.route.length - 1]] : null, dn = doneToday(), unToday = un.length && un[un.length - 1].d === dayStr();
    const carte = `<div class="tv-carte" id="tv-carte"><canvas id="tv-toile" role="img" tabindex="0" aria-label="Carte du Royaume-Uni : ${seen} ville${seen > 1 ? 's' : ''} visitée${seen > 1 ? 's' : ''} sur ${N}. La liste des villes est plus bas."></canvas><p class="tv-attente">On déplie la carte…</p>
        <div class="tv-zoom"><button type="button" data-act="tvZoom" data-k="1.6" aria-label="Agrandir la carte">+</button><button type="button" data-act="tvZoom" data-k="0.625" aria-label="Réduire la carte">−</button><button type="button" data-act="tvEntier" aria-label="Voir toute la carte"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button></div></div>
      <div class="tv-etat"><p><b class="num">${seen}</b> ville${seen > 1 ? 's' : ''} sur ${N}</p><p>${attend ? 'Le Dakota décolle' : last ? esc(court(last.n)) : 'Départ'}</p><div class="tv-jauge" aria-hidden="true"><i style="width:${N ? (seen / N * 100).toFixed(1) : 0}%"></i></div></div>`;
    let card = '';
    if (attend) card = '';
    else if (last) {
      const x = xOf(last), idx = E.route[E.route.length - 1] + 1;
      card = `<div class="card tv-cover"><div class="between" style="align-items:center"><span class="eyebrow">${unToday ? 'Ville du jour' : 'Dernière étape'}${un.length > N ? ' · Tour ' + round : ''}</span><span class="stampx r num">Étape ${idx}</span></div>
        <h2 class="tv-cname">${esc(last.n).replace(/~/g, '~<wbr>')}</h2>
        <span class="tv-cmeta">${esc(last.nation || '')}${last.region ? ' · ' + esc(last.region) : ''} · lecture ${readMin(last, x)} min</span>
        <button type="button" class="btn tv-read" data-act="tvCity" data-id="${esc(last.id)}">Lire la fiche</button></div>`;
    } else card = `<div class="card tv-cover"><div class="between" style="align-items:center"><span class="eyebrow">Le voyage commence</span><span class="stampx r">Départ</span></div><h2 class="tv-cname">60 villes à fouiller</h2><p class="tv-cchapo">Le soldat GBOT a sauté, mais personne ne sait où il est tombé. Chaque mission terminée ouvre une nouvelle ville du Royaume-Uni.</p></div>`;
    const todo = N && !dn ? `<button type="button" class="btn line tv-todo" data-act="go" data-to="today">${ICON.flag}<span>${last ? 'Termine la mission du jour pour débloquer la ville suivante' : 'Termine la mission du jour pour débloquer ta première ville'}</span></button>` : '';
    const W = wish().map(id => byId(id)).filter(Boolean);
    const wl = `<div class="card"><div class="between" style="align-items:baseline"><h2 class="h2 tv-h2">J'irai un jour</h2><span class="tv-meta">${W.length ? W.length + ' ville' + (W.length > 1 ? 's' : '') + ' gardée' + (W.length > 1 ? 's' : '') : ''}</span></div>
      ${W.length ? `<div class="row wrap" style="gap:8px">${W.map(c => `<button type="button" class="tv-wchip" data-act="tvCity" data-id="${esc(c.id)}">${ICON.flag}${esc(c.n)}</button>`).join('')}</div>` : `<span class="small muted">Garde ici les villes qui te donnent envie : le bouton est en bas de chaque fiche.</span>`}</div>`;
    /* Frise des villes débloquées, de la plus récente à la plus ancienne (pas de passeport de tampons : cahier des charges) */
    const order = []; const got = new Set(); if (attend) got.add(L[E.neuf].id);
    for (let i = un.length - 1; i >= 0; i--) { const c = byId(un[i].id); if (c && !got.has(c.id)) { got.add(c.id); order.push(c); } }
    const pass = order.length ? `<div class="card"><h2 class="h2 tv-h2">Villes débloquées</h2><div class="tv-frise">${order.map(c => { const p = pOf(c); return `<button type="button" class="tv-vue" data-act="tvCity" data-id="${esc(c.id)}">${p ? `<img src="img/villes/${p.img}.webp" width="960" height="640" alt="" loading="lazy" decoding="async">` : ''}<span><b class="num">${L.findIndex(y => y.id === c.id) + 1}</b> ${esc(court(c.n)).replace(/~/g, '~<wbr>')}</span></button>`; }).join('')}</div></div>` : '';
    return `<div class="col tv-home">
      <header class="e-head"><div class="col" style="gap:4px"><span class="eyebrow">Carnet de voyage</span><h1 class="h1">The Grand Tour</h1></div></header>
      ${N ? carte : ''}
      ${card}${attend ? '' : todo}
      ${pass}
      ${N ? wl : ''}
    </div>`;
  };
  /* Une fois l'onglet affiché : la carte se déplie, puis le Dakota révèle la ville gagnée et la coupure de presse s'ouvre */
  AFTER.travel = () => {
    const toile = $('#tv-toile'), boite = $('#tv-carte'); if (!toile || !window.Carte) return;
    const L = cities(), E = etat(), ici = () => UI.screen === 'travel' && $('#tv-toile') === toile;
    const fiche = i => { if (L[i]) go('city', { city: L[i].id }); };
    const rate = () => { boite.classList.add('rate'); $('.tv-attente', boite).textContent = 'La carte ne s\'est pas chargée. Tes villes sont juste en dessous.'; if (E.neuf >= 0) { tr().vu = tr().unlocked.length; save(); render(); } };
    Carte.monte(toile, { villes: L.map(c => ({ x: (pOf(c) || {}).x || 0, y: (pOf(c) || {}).y || 0, n: court(c.n) })), vues: E.vues, route: E.route, ville: fiche }).then(async ok => {
      if (!ok || !ici()) return; boite.classList.add('pret'); if (E.neuf < 0) { if (UI.tvRecul) { UI.tvRecul = false; setTimeout(() => { if (ici()) Carte.entier(); }, 650); } return; }   /* retour de la ville gagnée : la carte s'élargit et montre tout le voyage */
      const pause = ms => new Promise(r => setTimeout(r, ms)); boite.classList.add('vole'); await pause(500); while (window.Intro && Intro.ouverte) await pause(300); if (!ici()) return;
      const fini = await Carte.vol(E.neuf); boite.classList.remove('vole'); if (!fini || !ici()) return; const t = tr(); t.vu = t.unlocked.length; save();   /* vol interrompu : il sera rejoué à la prochaine visite */
      await new Promise(r => setTimeout(r, 450)); if (ici()) go('city', { city: L[E.neuf].id, tvNeuve: true, tvRecul: true });
    }).catch(() => { if (ici()) rate(); });
  };

  /* Coupure du Daily Tailor : bords déchirés, propres à chaque ville */
  function dechire(g) { g = g * 97 + 13; const al = () => (g = (g * 16807) % 2147483647) / 2147483647, p = [], N = 26; for (let i = 0; i <= N; i++) p.push([i / N * 100, al() * .55]); for (let i = 1; i < N; i++) p.push([100 - al() * .7, i / N * 100]); for (let i = N; i >= 0; i--) p.push([i / N * 100, 100 - al() * .55]); for (let i = N - 1; i > 0; i--) p.push([al() * .7, i / N * 100]); return 'polygon(' + p.map(q => q[0].toFixed(2) + '% ' + q[1].toFixed(2) + '%').join(',') + ')'; }
  function coupure(c, n) {
    const p = pOf(c); if (!p) return '';
    return `<figure class="tv-press${UI.tvNeuve ? ' neuve' : ''}"><div class="tv-ombre"><div class="tv-coupure" lang="en" style="clip-path:${dechire(n)}"><p class="tv-pt">The Daily Tailor</p><p class="tv-pd"><span>No. ${n}</span><span>${esc(c.nation || '').toUpperCase()}</span><span>ONE PENNY</span></p><p class="tv-pg${p.t.length > 30 ? ' long' : ''}">${esc(p.t)}</p><img src="img/villes/${p.img}.webp" width="960" height="640" alt="${esc(p.l)}"><p class="tv-pl">${esc(p.l)}</p></div></div>
      <figcaption>Photo : <a href="${esc(p.u)}" target="_blank" rel="noopener">${esc(p.a)}</a>, ${p.lu ? `<a href="${esc(p.lu)}" target="_blank" rel="noopener">${esc(p.li)}</a>` : esc(p.li)}. Recadrée et vieillie.</figcaption></figure>`;
  }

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
      ${coupure(c, n)}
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

  /* La coupure arrive avec un bruit de papier quand la ville vient d'être gagnée */
  AFTER.city = () => { if (UI.tvNeuve) { UI.tvNeuve = false; if (window.Son) Son.effet('papier', .7); } };

  Object.assign(ACT, {
    tvCity: el => {
      const id = el.dataset.id, u = tr().unlocked.some(x => x.id === id);
      if (!byId(id) || !u) { toast('Cette ville se débloquera plus tard.'); return; }
      go('city', { city: id });
    },
    tvZoom: el => { if (window.Carte) Carte.zoome(Number(el.dataset.k)); },
    tvEntier: () => { if (window.Carte) Carte.entier(); },
    tvBack: () => { try { Voice.stop(); } catch (e) { } go('travel'); },
    tvPlay: el => { const c = byId(el.dataset.id); if (c && c.en) Voice.play([{ text: c.en, lang: 'en-GB' }]); },
    tvName: el => { const c = byId(el.dataset.id); if (c) Voice.play([{ text: c.n.replace(/~/g, ' or ').replace(/\s*\(.*\)/, ''), lang: 'en-GB' }]); },
    tvWord: el => { const c = byId(el.dataset.id); const m = c && (xOf(c).mots || [])[Number(el.dataset.k)]; if (m) Voice.play([{ text: m.w, lang: 'en-GB' }]); },
    tvJump: el => { const t = document.getElementById('tv-' + el.dataset.k); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
    tvWish: el => { const w = wish(), id = el.dataset.id, i = w.indexOf(id); if (i >= 0) w.splice(i, 1); else w.push(id); save(); render(); }
  });
})();
