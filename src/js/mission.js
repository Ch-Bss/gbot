/* ===== Mission du jour (V8) : un seul bouton, quatre étapes au plus =====
   1. Révision : les cartes dues, 20 au plus.          2. Bases : mots, une règle de grammaire, écoute de mots proches.
   3. Fiche méthode : une par mission tant qu'il en reste.   4. Questions au format de l'examen, sur la partie de la fiche d'abord.
   État : S.mission = { date, lv, sheet, focus, sheetDone, cards:{n,done}, base:[{k,id,…,sel,ok}], bi, done }
          S.mix     = { lv, log } : dosage bases / examen, réglé sur la réussite réelle des deux dernières missions
          S.words   = { id: [réponses, bonnes, dernière juste, jour] }   S.gramx = { id: { n: prochain exercice, a, c } } */
(function () {
  'use strict';
  /* [exercices de base, questions d'examen] du plus aidé au plus proche de l'examen */
  const MIX = [[16, 8], [12, 10], [6, 12], [4, 14], [0, 16]];
  const SPLIT = { 16: [7, 5, 4], 12: [5, 4, 3], 6: [2, 2, 2], 4: [2, 1, 1], 0: [0, 0, 0] };
  const LOW = 0.60, HIGH = 0.80;          // sous 60 % de réussite, plus de bases ; au-dessus de 80 %, plus de questions d'examen
  const CARDS = 20;
  const SHEETS = ['m-p2', 'm-p5', 'm-p1', 'm-p3', 'm-p7', 'm-p4', 'm-p6'];
  /* Objectif proposé : le palier suivant, pas un score hors de portée (modifiable dans l'onglet TOEIC) */
  const GOAL = { none: 550, a: 550, b: 550, c: 550, d: 785, e: 785, f: 945 };
  /* Dernier score officiel : [libellé, Listening, Reading] au milieu de chaque tranche */
  const BANDS = { none: ["Je n'en ai pas", 185, 150], a: ['Moins de 350', 160, 130], b: ['350 à 445', 215, 180], c: ['450 à 545', 265, 235], d: ['550 à 645', 315, 285], e: ['650 à 780', 375, 340], f: ['785 et plus', 440, 405] };
  const mixFrom = e => e == null ? 0 : e < 330 ? 0 : e < 430 ? 1 : e < 560 ? 2 : e < 700 ? 3 : 4;
  const pairOf = id => (BANK.drills && BANK.drills.pairs || []).find(p => p.id === id);
  const plural = (n, a, b) => n + '\u00a0' + (n > 1 ? (b || a + 's') : a);

  /* ---------- Entrée : dernier score officiel déclaré, à la place du test imposé ---------- */
  function declare(k) {
    const b = BANDS[k] || BANDS.none, t = dayStr();
    S.declared = { k, d: t }; S.est.L = b[1]; S.est.R = b[2]; S.sd = { L: k === 'none' ? 110 : 60, R: k === 'none' ? 110 : 60 };
    S.placement = { done: true, at: t, skipped: true, parts: {} }; S.start = null; S.nEst = 0; S.mix = null; S.mission = null; S.today = null; S.target = GOAL[k] || 550;
    save();
  }

  /* ---------- Dosage ---------- */
  function mix() { if (!S.mix) S.mix = { lv: mixFrom(totalEst()), log: [] }; return S.mix; }
  function tune(R) {
    const m = mission(), x = mix(); let n = 0, c = 0;
    m.base.forEach(b => { if (b.ok != null) { n++; c += b.ok; } });
    ((R && R.qids) || []).forEach(id => { if (R.ans[id] && !(R.retry || []).includes(id)) { n++; if (R.ans[id].ok) c++; } });
    if (!n) return;
    x.log = (x.log || []).concat(Math.round(c / n * 100) / 100).slice(-2);
    if (x.log.length < 2) return;
    const a = (x.log[0] + x.log[1]) / 2;
    if (a < LOW && x.lv > 0) { x.lv--; x.log = []; } else if (a > HIGH && x.lv < MIX.length - 1) { x.lv++; x.log = []; }
  }

  /* ---------- Composition ---------- */
  function nextSheet() {
    const seen = (S.method && S.method.seen) || {};
    const ids = SHEETS.filter(id => S.tests[PART[Number(id.slice(3))].s]).concat(S.tests.S ? ['m-s1', 'm-s2'] : [], S.tests.W ? ['m-w1', 'm-w2'] : []);
    return ids.map(id => (BANK.method || []).find(f => f.id === id)).find(f => f && !seen[f.id]) || null;
  }
  function mission() {
    const t = dayStr();
    if (S.mission && S.mission.date === t) return S.mission;
    const lv = mix().lv, sh = nextSheet(), due = window.GBOTReview ? GBOTReview.buildPool(CARDS).ids.length : 0;
    S.mission = { date: t, lv, sheet: sh ? sh.id : null, focus: sh && /^m-p\d$/.test(sh.id) ? Number(sh.id.slice(3)) : 0, sheetDone: false, cards: { n: due, done: !due }, base: null, bi: 0, done: false };
    S.mission.base = buildBase(MIX[lv][0], todaySet());
    save();
    return S.mission;
  }
  window.missionPlan = () => { const t = dayStr(), m = S.mission && S.mission.date === t ? S.mission : mission(); return { exam: MIX[m.lv][1], focus: m.focus }; };

  function unitText(u) {
    const o = [];
    if (u.conv) o.push(...u.conv.map(c => c[1])); if (u.talk) o.push(u.talk); if (u.docs) o.push(...u.docs.map(d => d.t)); if (u.text) o.push(u.text);
    u.qs.forEach(q => { o.push(q.q || ''); o.push(...q.o); });
    return o.join(' ').toLowerCase();
  }
  const rx = {};
  function inText(w, txt) {
    const k = w.toLowerCase();
    if (!rx[k]) { const b = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); const e = /[^aeiou]e$/.test(k) ? `(?:${b}(?:s|d)?|${b.slice(0, -1)}ing)` : /[^aeiou]y$/.test(k) ? `(?:${b}|${b.slice(0, -1)}ie(?:s|d)|${b}ing)` : `${b}(?:s|es|ed|ing)?`; rx[k] = new RegExp('(?:^|[^a-z])' + e + '(?![a-z])'); }
    return rx[k].test(txt);
  }
  /* Mots transparents (restaurant, session, strategy) : un francophone les connaît déjà, ils ne sont pas demandés en mission.
     Un mot qui a un piège (faux ami) n'en fait jamais partie. */
  let CLAIR = null;
  function transparent(v) {
    if (!CLAIR) {
      const n = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/^(?:an? |to |the |le |la |les |l'|un |une |des |se |s')/, '').trim();
      const near = (a, b, k) => { let r = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(r[j] + 1, q[j - 1] + 1, r[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); r = q; } return r[b.length] <= k; };
      CLAIR = new Set(BANK.vocab.filter(x => { if (x.fa) return false; const w = n(x.w), s = x.fr.replace(/\([^)]*\)/g, '').split(/[,;/]| ou /).map(n).filter(Boolean); return s.includes(w) || (w.length >= 5 && !!s[0] && near(w, s[0], w.length >= 8 ? 2 : 1)); }).map(x => x.id));
    }
    return CLAIR.has(v.id);
  }
  /* Mots : d'abord ceux que l'élève va rencontrer dans les questions du jour, puis les plus fréquents */
  function pickWords(n, T) {
    if (!n) return [];
    const txt = [...new Set(T.qids.map(id => Q[id].u))].map(unitText).join(' '), deck = new Set(S.deck || []);
    const hard = { A1: 0, A2: 0, B1: 1, B2: 2.5, C1: 4 }, easy = mix().lv <= 1 ? 1 : 0;
    return BANK.vocab.filter(v => !v.ai && !deck.has(v.id) && !(S.words[v.id] && S.words[v.id][2]) && !transparent(v))
      .map(v => { const hit = inText(v.w, txt); return { v, hit, k: (hit ? 0 : 10) + (3 - (v.freq || 1)) * 1.5 + (hard[v.lvl] || 1) * easy + Math.random() }; })
      .sort((a, b) => a.k - b.k).slice(0, n).map(x => ({ k: 'w', id: x.v.id, c: choices(x.v), hit: x.hit ? 1 : 0 }));
  }
  const stems = t => (t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z]{4,}/g) || []).map(x => x.slice(0, 5));
  /* Trois autres sens : même nature, autre thème, aucun mot commun, longueur voisine (la longueur ne doit rien trahir) */
  function choices(v) {
    const sv = new Set(stems(v.fr));
    const pool = shuffle(BANK.vocab.filter(x => !x.ai && x.id !== v.id && x.pos === v.pos && x.th !== v.th && x.fr !== v.fr && !stems(x.fr).some(s => sv.has(s)))).slice(0, 60)
      .sort((a, b) => Math.abs(a.fr.length - v.fr.length) - Math.abs(b.fr.length - v.fr.length));
    const out = [], used = new Set();
    for (const x of pool) { const s = stems(x.fr); if (s.some(y => used.has(y))) continue; s.forEach(y => used.add(y)); out.push(x.id); if (out.length === 3) break; }
    return shuffle([v.id, ...out]);
  }
  /* Grammaire : règles ratées récemment en Parts 5 et 6, puis l'ordre d'apprentissage ; cinq exercices par règle */
  function pickGram(n) {
    if (!n) return [];
    const t = dayStr(), need = [];
    for (const qid in S.seen) { const s = S.seen[qid], e = Q[qid]; if (!e || !e.u.gcat || s[0] <= s[1] || !s[2] || daysBetween(s[2], t) > 14) continue; const g = BANK.gramIdx[e.u.gcat] || BANK.grammar.find(g => g.cat === e.u.gcat); if (g && !need.includes(g.id)) need.push(g.id); }
    const order = ((window.GBOTReview && GBOTReview.gorder) || []).filter(id => BANK.gramIdx[id]);
    const all = BANK.grammar.map(g => g.id), out = [];
    for (const id of [...new Set([...need.slice(0, 1), ...order, ...all])]) {
      const g = BANK.gramIdx[id], L = (g.qs || []).length; let i = (S.gramx[id] && S.gramx[id].n) || 0;
      while (i < L && out.length < n) out.push({ k: 'g', id, i: i++ });
      if (out.length >= n) break;
    }
    return out;
  }
  function pickEar(n) {
    if (!n || !window.GBOTDrills) return [];
    return GBOTDrills.pickPairs('mix', n).map(p => ({ k: 'p', id: p.id, w: Math.random() < 0.5 ? 'a' : 'b', lg: GBOTDrills.lang() }));
  }
  function buildBase(n, T) {
    let [w, g, p] = SPLIT[n] || SPLIT[0];
    if (!S.tests.L) { w += Math.ceil(p / 2); g += Math.floor(p / 2); p = 0; }
    return pickWords(w, T).concat(pickGram(g), pickEar(p));
  }

  /* ---------- Étapes ---------- */
  const KN = { w: 'Mots', g: 'Grammaire', p: 'Écoute' };
  function minutes(T) {
    const us = [...new Set(T.qids.map(id => Q[id].u))];
    return us.filter(u => PART[u.p].s === 'L').reduce((s, u) => s + audioRef(u) + (isGroupPart(u) ? 12000 : 0), 0) / 60000 + T.qids.reduce((s, id) => s + benchFor(id) + 15000, 0) / 60000;
  }
  function steps() {
    const m = mission(), T = todaySet(), out = [], cnt = k => m.base.filter(x => x.k === k).length;
    if (m.cards.n) out.push({ k: 'cards', t: 'Révision', s: `${plural(m.cards.n, 'carte')} à revoir`, done: m.cards.done, min: m.cards.n * 8 / 60 });
    if (m.base.length) out.push({ k: 'base', t: 'Bases', s: [cnt('w') && plural(cnt('w'), 'mot'), cnt('g') && plural(cnt('g'), 'exercice') + ' de grammaire', cnt('p') && plural(cnt('p'), 'écoute')].filter(Boolean).join(' · '), done: m.bi >= m.base.length, at: m.bi, of: m.base.length, min: m.base.length * 20 / 60 });
    if (m.sheet) { const f = BANK.method.find(x => x.id === m.sheet); if (f) out.push({ k: 'sheet', t: 'Méthode', s: f.title, done: m.sheetDone, min: f.minutes || 2 }); }
    const a = Object.keys(T.ans).length;
    out.push({ k: 'exam', t: 'Questions', s: `${T.qids.length}\u00a0questions d'examen`, done: T.done, at: a, of: T.qids.length, min: minutes(T) });
    return out;
  }
  const minOf = s => Math.max(1, Math.round(s.min * 1.25));   /* un élève en difficulté va moins vite que le repère de l'examen */
  const totalMin = L => Math.max(10, Math.round(L.reduce((s, e) => s + minOf(e), 0) / 5) * 5);
  function missionGo() {
    const m = mission(), nx = steps().find(s => !s.done);
    if (!nx) { complete(null); go('today'); return; }
    if (nx.k === 'cards') { if (!GBOTReview.startSession(CARDS, { title: 'Révision du jour', back: 'today', mission: true })) { m.cards.done = true; save(); missionGo(); } return; }
    if (nx.k === 'base') { go('base'); playPair(); return; }
    if (nx.k === 'sheet') { msOpen(m.sheet, 'today', () => { m.sheetDone = true; const M = S.method || (S.method = {}); M.seen = M.seen || {}; M.seen[m.sheet] = M.seen[m.sheet] || dayStr(); save(); missionGo(); }, 'Continuer · les questions'); return; }
    const T = todaySet();
    startRun({ mode: 'today', title: 'Mission du jour', qids: T.qids, idx: T.idx, ans: T.ans, aide: T.aide || (T.aide = {}), retry: T.retry, K: 10, back: 'today', onDone: complete });   /* aide : questions où un mot a été traduit (js/mot.js) */
  }
  function stepDone(k) { UI.stepOf = k; go('mstep'); }
  window.missionCardsDone = () => { const m = mission(); if (!m.cards.done) { m.cards.done = true; save(); } };
  function complete(R) {
    /* une série finie après le changement de jour valide la journée où elle a commencé */
    const m = R && S.mission && S.today && S.mission.date === S.today.date ? S.mission : mission(); if (m.done) return; m.done = true;
    const t = m.date, dd = S.days[t] || (S.days[t] = { sets: 0, q: 0, c: 0 }); dd.sets++;
    tune(R);
    try { if (window.onTodayDone) onTodayDone(R || { qids: [], ans: {} }); } catch (e) { console.error(e); }
    save();
  }
  /* Le test de niveau remplace la mission du jour */
  window.missionByTest = () => { S.mix = null; S.mission = { date: dayStr(), lv: mix().lv, sheet: null, focus: 0, sheetDone: true, cards: { n: 0, done: true }, base: [], bi: 0, done: true, test: true }; };
  /* Un examen blanc terminé valide la journée ; il remplace la mission si elle n'est pas commencée. Ses erreurs reviennent dans les missions suivantes (sauf examens scellés). */
  window.missionByMock = R => {
    const t = dayStr(), m = S.mission && S.mission.date === t ? S.mission : null, T = S.today && S.today.date === t ? S.today : null, begun = m && (m.done || m.bi > 0 || (T && Object.keys(T.ans).length > 0));
    const bad = R.qids.filter(id => R.ans[id] && !R.ans[id].ok && !Q[id].u.mock); if (bad.length) { S.mockErr = bad.slice(-60); S.mockErrDay = t; }
    const dd = S.days[t] || (S.days[t] = { sets: 0, q: 0, c: 0 }); if (!dd.sets) dd.sets = 1;
    if (!begun) { S.today = null; S.mission = { date: t, lv: mix().lv, sheet: null, focus: 0, sheetDone: true, cards: { n: 0, done: true }, base: [], bi: 0, done: true, test: 'mock' }; }
    try { if (window.onTodayDone) onTodayDone({ qids: [], ans: {} }); } catch (e) { console.error(e); }
  };

  /* ---------- Compteurs de l'accueil : ce qui avance avec le travail ---------- */
  const missions = () => Object.values(S.days || {}).filter(d => d.sets > 0).length;
  function wordsKnown() {
    const ok = new Set(); for (const id in S.words) if (S.words[id][2]) ok.add(id);
    for (const id in S.srs || {}) if (id[0] === 'v') { const s = S.srs[id]; if (s.n) { const last = (s.h || []).slice(-1)[0]; if (last > 0) ok.add(id); else ok.delete(id); } }
    return ok.size;
  }
  window.missionCounts = () => ({ missions: missions(), get words() { return wordsKnown(); } });   /* words : pour les simulations seulement */

  /* ---------- Exercices de base ---------- */
  function answerBase(sel) {
    const m = mission(), x = m.base[m.bi]; if (!x || x.ok != null) return;
    const t = dayStr();
    if (x.k === 'w') { x.sel = Number(sel); x.ok = x.c[x.sel] === x.id ? 1 : 0; const w = S.words[x.id] || [0, 0, 0, '']; S.words[x.id] = [w[0] + 1, w[1] + x.ok, x.ok, t]; }
    else if (x.k === 'g') { x.sel = Number(sel); x.ok = BANK.gramIdx[x.id].qs[x.i].a === x.sel ? 1 : 0; const g = S.gramx[x.id] || (S.gramx[x.id] = { n: 0, a: 0, c: 0 }); g.n = Math.max(g.n, x.i + 1); g.a++; g.c += x.ok; }
    else { x.sel = sel; x.ok = sel === x.w ? 1 : 0; const d = GBOTDrills.store(), p = pairOf(x.id), st = d.pairs[p.cat] || (d.pairs[p.cat] = { n: 0, c: 0 }); st.n++; st.c += x.ok; const s = d.items[x.id] || [0, 0]; d.items[x.id] = [s[0] + 1, s[1] + x.ok]; if (!m.ear) { m.ear = 1; d.days[t] = (d.days[t] || 0) + 1; } }
    save(); render();
  }
  function playPair() {
    const m = mission(), x = m.base[m.bi]; if (!x || x.k !== 'p') return; const p = pairOf(x.id);
    const b = $('#m-play'); if (b) b.classList.add('on');
    drillAudio(x.w === 'a' ? p.sa : p.sb, x.lg, null, () => { const c = $('#m-play'); if (c) c.classList.remove('on'); });
  }
  const mark = ok => ok ? `<span class="e-mk ok">${ICON.check}<span>Bonne réponse</span></span>` : `<span class="e-mk ko">${ICON.cross}<span>Ta réponse</span></span>`;
  function optRow(x, k, label, right) {
    const done = x.ok != null; let cls = 'opt', mk = '';
    if (done && right) { cls += ' ok'; mk = mark(true); } else if (done && x.sel === k) { cls += ' ko'; mk = mark(false); }
    return `<button type="button" class="${cls}" data-act="mispick" data-k="${k}" ${done ? 'disabled' : ''}><span class="rv-ot">${label}</span>${mk}</button>`;
  }
  function viewWord(x) {
    const v = BANK.vocabIdx[x.id], done = x.ok != null;
    return `<div class="card m-q"><div class="m-qh"><span class="eyebrow navy">Que veut dire</span>${x.hit ? '<span class="pill navy">DANS TES QUESTIONS</span>' : ''}</div>
      <div class="m-wrow"><span class="m-word" lang="en"${done ? '' : ' data-sans-note'}>${esc(v.w)}</span><button type="button" class="play m-say" data-act="missay" aria-label="Écouter le mot">${ICON.speaker}</button></div>
      ${v.ipa_uk ? `<div class="rv-ipa">${esc(v.ipa_uk)}</div>` : ''}
      <div class="opts">${x.c.map((id, k) => optRow(x, k, esc(BANK.vocabIdx[id].fr), id === x.id)).join('')}</div>
      ${done ? `${v.ex ? `<div class="rv-exbox"><span class="eyebrow">Exemple</span><div class="rv-exen" lang="en">${esc(v.ex)}</div>${v.exfr ? `<div class="rv-exfr">${esc(v.exfr)}</div>` : ''}</div>` : ''}${v.fa ? eFlagCard('Piège', esc(eStripTrap(v.fa))) : ''}${Voc.bouton(v.id)}` : ''}</div>`;
  }
  function viewGram(x) {
    const m = mission(), g = BANK.gramIdx[x.id], q = g.qs[x.i], done = x.ok != null;
    const first = m.base.findIndex(b => b.k === 'g' && b.id === x.id) === m.bi;
    return `<details class="card m-rule" ${first && !done ? 'open' : ''}><summary><span class="eyebrow navy">${first ? 'La règle du jour' : 'Revoir la règle'}</span><b>${esc(g.title)}</b><span class="r-chev" aria-hidden="true">${ICON.chev}</span></summary><div class="md rv-rule">${g.rule || ''}</div></details>
      <div class="card m-q"><p class="stem" lang="en">${esc(q.q)}</p><div class="opts">${q.o.map((o, k) => optRow(x, k, `<span lang="en">${esc(o)}</span>`, k === q.a)).join('')}</div>
      ${done && q.x ? `<div class="expl">${q.x}</div>` : ''}${done && q.t ? eFlagCard('Piège', q.t) : ''}</div>`;
  }
  function viewEar(x) {
    const p = pairOf(x.id), done = x.ok != null;
    const b = w => { let c = 'dr-word', mk = ''; if (done) { if (w === x.w) { c += ' ok'; mk = `<small>${ICON.check}Entendu</small>`; } else if (w === x.sel) { c += ' ko'; mk = `<small>${ICON.cross}Ton choix</small>`; } else c += ' off'; } return `<button type="button" class="${c}" data-act="mispick" data-k="${w}" ${done ? 'disabled' : ''}>${mk}<span class="dr-ww" lang="en">${esc(p[w])}</span></button>`; };
    return `<div class="card m-q m-ear"><span class="eyebrow navy">Quel mot entends-tu ?</span>
      <button type="button" class="play dr-play dr-big soft" id="m-play" data-act="misplay">${ICON.speaker} Écouter la phrase</button>
      <p class="stem dr-frame" lang="en">${GBOTDrills.frame(p)}</p><div class="dr-words">${b('a')}${b('b')}</div>
      ${done ? `<div class="expl">${esc(p.tip)}</div>` : ''}</div>`;
  }
  VIEWS.base = () => {
    const m = mission(), n = m.base.length, x = m.base[m.bi]; if (!x) return VIEWS.today();
    const ks = m.base.filter(b => b.k === x.k), at = ks.indexOf(x) + 1;
    return `<div class="col r-run m-base"><header class="r-head"><button type="button" class="r-back" data-act="misquit" aria-label="Quitter">${ICON.back}</button>
      <div class="r-ttl"><strong>${KN[x.k]}</strong><span>Bases · ${KN[x.k].toLowerCase()} ${at} / ${ks.length}</span></div></header>
      <div class="r-prog"><div class="bar" role="progressbar" aria-label="Avancement" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${m.bi}"><i style="width:${Math.round(m.bi / n * 100)}%"></i></div><span class="r-clock num">${m.bi + 1} / ${n}</span></div>
      ${x.k === 'w' ? viewWord(x) : x.k === 'g' ? viewGram(x) : viewEar(x)}
      ${x.ok != null ? `<div class="fab"><button class="btn" data-act="misnextq">${m.bi === n - 1 ? 'Terminer les bases' : 'Suivant'}</button></div>` : ''}</div>`;
  };
  /* Pause entre deux étapes : ce qui est fait, ce qui vient */
  VIEWS.mstep = () => {
    const m = mission(), L = steps(), nx = L.find(s => !s.done), c = m.base.filter(b => b.ok).length;
    return `<div class="col m-step"><span class="stampx ok r m-ok">Étape faite</span>
      <h1 class="h1">Bases</h1><p class="m-res"><b class="num">${c} / ${m.base.length}</b> bonnes réponses. ${c === m.base.length ? 'Sans faute.' : 'Tes erreurs reviennent dès demain, quelques-unes par jour.'}</p>
      ${nx ? `<div class="mis now"><span class="dot">${L.indexOf(nx) + 1}</span><span class="grow"><b>${nx.t}</b><small>${esc(nx.s)} · ${minOf(nx)} min</small></span></div>` : ''}
      <button class="btn" data-act="misgo">Continuer</button><button class="btn ghost" data-act="go" data-to="today">Faire une pause</button></div>`;
  };

  /* ---------- Accueil ---------- */
  const head = stamp => `<div class="h-th"><div class="h-th-top"><span class="h-date">${hDateTag(dayNum())}</span><button class="close h-gear" data-act="go" data-to="settings" aria-label="Réglages">${ICON.gear}</button></div>
      <h1 class="h1">ORDRE DE MISSION</h1>${stamp ? `<div class="h-th-sub"><span></span>${stamp}</div>` : ''}</div>`;
  VIEWS.today = () => {
    if (!S.placement.done) return `<div class="col h-today">${head('<span class="stampx r h-tstamp">À EXÉCUTER</span>')}${askScore()}</div>`;
    const m = mission(), L = steps(), nx = L.find(s => !s.done), started = L.some(s => s.done || s.at), k = missionCounts();
    const city = window.nextCity ? nextCity() : null;
    /* L'ordre du jour est un formulaire rempli à la machine : l'étape en cours est entourée au crayon rouge, les étapes faites sont visées */
    const row = (s, i) => { const now = s === nx; const cls = s.done ? 'done' : now ? 'cur' : 'todo';
      return `<div class="pa-l ${cls}"><span class="pa-n num">${i + 1}</span><span class="pa-e"><b>${s.t}</b><small>${esc(s.s).replace(/ · /g, '\u00a0· ')}</small></span><span class="pa-d num">${s.at && !s.done ? s.at + '/' + s.of : minOf(s) + ' min'}</span><span class="pa-vi">${s.done ? '<span class="sr">fait</span>' : ''}</span></div>`; };
    const ordre = (sous, tampon, bas) => `<section class="pa-ordre" aria-labelledby="pa-t"><header class="pa-h"><div><h2 id="pa-t">Mission du jour</h2><p>N° ${dayNum()} · ${sous}</p></div>${tampon}</header>
        <div class="pa-tb"><div class="pa-l pa-th" aria-hidden="true"><span class="pa-n">N°</span><span class="pa-e">ÉTAPE</span><span class="pa-d">DURÉE</span><span class="pa-vi">VISA</span></div>${L.map(row).join('')}</div>${bas}</section>`;
    const card = m.test === 'mock' ? `<div class="card kraft h-done"><p>Examen blanc terminé : il compte comme mission du jour.${(S.mockErr || []).length ? ' Ses erreurs reviendront dans tes missions.' : ''}</p></div><button class="btn" data-act="go" data-to="mock">Voir mes examens</button><button class="btn ghost" data-act="misanyway">Faire quand même une mission</button>`
      : m.test ? `<div class="card kraft h-done"><p>Test de niveau terminé : il compte comme mission du jour.</p></div><button class="btn" data-act="go" data-to="plresult">Voir mon résultat</button>`
      : m.done ? ordre(`${L.length} étape${L.length > 1 ? 's' : ''} sur ${L.length}`, '', `<div class="pa-visa"><span class="stampx ok pa-fini">MISSION ACCOMPLIE</span><span class="pa-sign" aria-hidden="true"></span><small>Col. M. Tailor</small></div>`) + `<div class="grid2 m-after"><button class="btn line sm" data-act="reviewtoday">Revoir la correction</button><button class="btn line sm" data-act="bonusset">10 questions de plus</button></div>`
      : ordre(`environ ${totalMin(L)} min`, '<span class="stampx r">À EXÉCUTER</span>', `<button class="btn m-go" data-act="misgo">${started ? 'Continuer la mission' : 'Commencer la mission'}</button>`);
    const extra = swTodayCard() + hooks('today'), st = streak(), n = k.missions;
    const batons = Array.from({ length: Math.min(12, Math.ceil(n / 5)) }, (_, i) => `<i class="b${Math.min(5, n - 5 * i)}"></i>`).join('');
    return `<div class="col h-today m-home">${head('')}
      ${card}
      ${n ? `<div class="pa-compte"><div><span>Missions faites : ${n}</span>${st > 1 ? `<span>Série : ${st} jours</span>` : ''}</div><div class="pa-bat" aria-hidden="true">${batons}</div></div>` : ''}
      ${city ? `<span class="h-city">${ICON.flag}${m.done ? 'Demain, nouvelle étape' : 'Au bout de la mission'} : ${esc(city.name)}</span>` : ''}
      ${extra.trim() ? `<div class="h-extra">${extra}</div>` : ''}</div>`;
  };
  /* Première ouverture : un score officiel récent, un départ immédiat, ou le test de niveau pour qui veut se mesurer */
  function askScore() {
    const sv = window.plSaved ? plSaved() : null;
    return `<section class="card m-ask" aria-label="Ton niveau de départ"><div class="m-askh"><b>Ton dernier score officiel au TOEIC ?</b><small>Il sert seulement à régler le premier jour.</small></div>
      <div class="m-bands">${['a', 'b', 'c', 'd', 'e', 'f'].map(k => `<button type="button" class="chip num" data-act="declare" data-k="${k}">${BANDS[k][0]}</button>`).join('')}</div>
      <button type="button" class="btn m-none" data-act="declare" data-k="none">Je n'en ai pas, je commence</button>
      <div class="m-or" aria-hidden="true"><span>ou</span></div>
      <button type="button" class="btn line m-test" data-act="${sv ? 'plresume' : 'placement'}">${ICON.clock}<span>${sv ? `Reprendre le test · question ${sv.idx + 1}` : 'Passer le test de niveau · 30 min'}</span></button>
      <small class="m-askf">Conseillé si ton TOEIC a plus de deux ans.</small></section>`;
  }
  const LEGAL = 'TOEIC® is a registered trademark of ETS. This app is not endorsed or approved by ETS.';
  VIEWS.opening = () => {
    if (installWanted()) return viewInstall();
    const nw = !S.placement.done, k = missionCounts(), dl = window.daysLeft ? daysLeft() : null, meas = totalEst() != null && estMeasured();
    return `<div class="h-open m-open ${nw ? 'm-new' : ''} ${UI.anim ? 'anim' : ''}">
      <div class="h-file"><span>DOSSIER D'ENTRAÎNEMENT</span><span class="num">JOUR ${dayNum()}</span></div>
      <div class="h-title"><span class="stampx r h-stamp-p" aria-hidden="true">PERSONNEL</span><span class="h-op">OPÉRATION</span><h1>SAVING<br>PRIVATE<br>GBOT</h1>
        <p>Ta mission : gagner des points au TOEIC, <strong>20 minutes par jour</strong>, sans te perdre.</p></div>
      ${nw ? askScore() : plaque([['MISSIONS', k.missions], meas && ['NIVEAU ESTIMÉ', estRange()], dl != null && dl >= 0 && ['EXAMEN', dl ? 'J−' + dl : 'AUJ.']])}
      <div class="h-ctas">${nw ? `<button type="button" class="h-link" data-act="go" data-to="settings">J'ai un code de reprise</button>` : `<button class="btn" data-act="enter">${S.mission && S.mission.date === dayStr() && S.mission.done ? "Ouvrir l'ordre de mission" : 'Mission du jour'}</button>`}
        <p class="m-legal">${LEGAL}<br>Version ${APP_VERSION}</p></div></div>`;
  };

  /* ---------- Installation (site indépendant seulement : window.GBOT_SITE) ---------- */
  const standalone = () => navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
  const ios = () => /iPhone|iPad|iPod/.test(navigator.userAgent || '') || (/Mac/.test(navigator.platform || '') && navigator.maxTouchPoints > 1);
  let bip = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); bip = e; if (UI.screen === 'opening' || UI.screen === 'install') render(); });
  function installWanted() { return !!window.GBOT_SITE && !standalone() && !(S.install && S.install.no); }
  window.installPossible = () => !!window.GBOT_SITE && !standalone();
  const I_SHARE = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3.5M8 7l4-4 4 4"/><path d="M8 10H6.5A1.5 1.5 0 0 0 5 11.500V19.500A1.500 1.500 0 0 0 6.500 21H17.500A1.500 1.500 0 0 0 19 19.500V11.500A1.500 1.500 0 0 0 17.500 10H16"/></svg>';
  const I_PLUS = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.500v7M8.500 12h7"/></svg>';
  function viewInstall() {
    const f = UI.instOs || (ios() ? 'ios' : /Android/i.test(navigator.userAgent || '') ? 'android' : 'pc');
    const st = (n, t, ic) => `<li><span class="dot h-num">${n}</span><span class="grow">${t}</span>${ic ? `<span class="m-ic" aria-hidden="true">${ic}</span>` : ''}</li>`;
    const how = f === 'ios' ? st(1, 'Dans Safari, touche <b>Partager</b>. Il est parfois rangé sous <b>•••</b>.', I_SHARE) + st(2, "Choisis <b>Sur l'écran d'accueil</b>, puis <b>Ajouter</b>.", I_PLUS) + st(3, "Ferme Safari et ouvre l'icône <b>GBOT</b>.", '<span class="m-icon">GBOT</span>')
      : f === 'android' ? (bip ? '' : st(1, 'Dans Chrome, touche le menu <b>⋮</b> en haut à droite.') + st(2, "Choisis <b>Installer l'application</b> ou <b>Ajouter à l'écran d'accueil</b>.", I_PLUS)) + st(bip ? 1 : 3, "Ouvre ensuite l'icône <b>GBOT</b>.", '<span class="m-icon">GBOT</span>')
      : (bip ? '' : st(1, "Dans Chrome ou Edge, clique sur l'icône d'installation, à droite de la barre d'adresse.", I_PLUS)) + st(bip ? 1 : 2, 'Ouvre ensuite <b>Saving Private GBOT</b> comme un programme.', bip ? '<span class="m-icon">GBOT</span>' : '');
    const has = !!S.updatedAt && S.placement.done;
    return `<div class="h-open m-inst ${UI.anim ? 'anim' : ''}">
      <div class="h-file"><span>AVANT DE PARTIR</span><span>1 MINUTE</span></div>
      <div class="h-title"><span class="h-op">SAVING PRIVATE GBOT</span><h1 class="m-h1">INSTALLE<br>L'APPLI</h1><p>Une icône sur ton ${f === 'pc' ? 'ordinateur' : 'téléphone'}, sans compte et sans réseau. Et surtout : <strong>ta progression est gardée</strong>.</p></div>
      ${has ? `<div class="card m-has"><b>Tu as déjà une progression ici.</b><span>Copie ton code de reprise : tu le colleras dans l'application installée.</span><button class="btn line sm" data-act="copycode">Copier mon code de reprise</button></div>` : ''}
      ${bip && f !== 'ios' ? `<button class="btn" data-act="insprompt">Installer</button>` : ''}
      <ol class="card m-how">${how}</ol>
      <div class="m-os" role="group" aria-label="Mon appareil">${[['ios', 'iPhone'], ['android', 'Android'], ['pc', 'Ordinateur']].map(([k, l]) => `<button type="button" class="chip ${f === k ? 'on' : ''}" data-act="insos" data-k="${k}" aria-pressed="${f === k}">${l}</button>`).join('')}</div>
      <div class="h-ctas"><button type="button" class="h-link" data-act="insno">Continuer sans installer</button>
        <p class="m-legal">${f === 'ios' ? 'Sans installation, Safari peut effacer ta progression après 7 jours sans visite.' : 'Sans installation, ta progression dépend de ce navigateur.'}</p></div></div>`;
  }
  VIEWS.install = viewInstall;

  Object.assign(ACT, {
    declare: el => { declare(el.dataset.k); go('today'); },
    misgo: () => missionGo(),
    misanyway: () => { S.mission = null; S.today = null; save(); go('today'); },
    misquit: () => { Voice.stop(); go('today'); },
    mispick: el => answerBase(el.dataset.k),
    misplay: () => playPair(),
    missay: () => { const m = mission(), x = m.base[m.bi]; if (x) { const v = BANK.vocabIdx[x.id]; Voice.play([{ text: v.w, lang: S.settings.accent === 'us' ? 'en-US' : 'en-GB', pos: { 'n.': 'n', 'v.': 'v', 'adj.': 'a', 'adv.': 'r' }[v.pos], mot: true }]); } },
    misnextq: () => { const m = mission(); Voice.stop(); m.bi++; save(); if (m.bi >= m.base.length) { stepDone('base'); return; } render(); window.scrollTo(0, 0); playPair(); },
    insos: el => { UI.instOs = el.dataset.k; render(); },
    insno: () => { S.install = { no: true }; save(); if (window.Intro) Intro.siBesoin(true); go('opening'); if (window.gbotFill) gbotFill(); },   /* introduction d'abord : la musique des menus ne se télécharge pas en même temps que le film */
    insprompt: () => { if (!bip) return; const b = bip; bip = null; b.prompt(); Promise.resolve(b.userChoice).then(() => render()); },
    p7pick: el => p7answer(el.dataset.q, Number(el.dataset.k)),
    p7skip: el => p7answer(el.dataset.q, -1),
    p7go: el => { const t = document.getElementById(el.dataset.to); if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 12, behavior: document.documentElement.dataset.still ? 'auto' : 'smooth' }); }
  });
  /* Part 7 : réponse à une question de la page, sans quitter le texte */
  function p7answer(id, k) {
    if (!RUN || RUN.ans[id]) return;
    const ids = groupIds(Q[id].u);
    RUN.idx = RUN.qids.indexOf(id); answer(k); RUN.qt = Date.now();
    const left = ids.filter(x => !RUN.ans[x]);
    RUN.idx = RUN.qids.indexOf(left[0] || ids[ids.length - 1]);
    if (RUN.mode === 'today') { S.today.idx = RUN.qids.indexOf(ids[0]); save(); }
    render();
  }
  window.GBOTMission = { mission, steps, missionGo, complete, mix, MIX, declare, choices, inText, BANDS, transparent };
})();
/* Fourchette affichée après un test ou un examen blanc : jamais un chiffre seul */
function estRange() { const e = totalEst(); if (e == null) return ''; const p = estPm(); return `${clamp(r5(e - p), 10, 990)} à ${clamp(r5(e + p), 10, 990)}`; }
/* Même règle pour une section, sur 495 */
function secRange(k) { const e = S.est[k]; if (e == null) return ''; const p = 1.28 * ((S.sd && S.sd[k]) || 60); return `${clamp(r5(e - p), 5, 495)} à ${clamp(r5(e + p), 5, 495)}`; }
