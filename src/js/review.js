/* ===== Review : répétition espacée (mots, grammaire, conjugaison, questions ratées) + session plein écran ===== */
(function () {
  'use strict';
  const MAXS = 20, EXPRESS = 10, WEAK = 60;
  const NEW_MAX = 4; /* nouvelles cartes par jour : au-delà, 20 révisions par jour ne suffisent plus (contrôle du 23/12) */
  const FILT = [['v', 'Vocabulaire'], ['g', 'Grammaire'], ['c', 'Conjugaison']];
  const FNAME = { v: 'Vocabulaire', g: 'Grammaire', c: 'Conjugaison' };
  /* Ordre d'apprentissage des fiches : des bases vers les structures avancées */
  const GORDER = ["pron-personnels", "det-articles", "det-some-any-no", "det-denombrables", "det-much-many", "det-each-every-all-most", "det-other-another", "acc-there-is-are", "present-simple-continuous", "stative-verbs", "past-simple-present-perfect", "since-for-ago", "present-perfect-continuous", "past-continuous-simple", "past-perfect", "futures-will-going-to", "future-time-clauses", "time-markers-toeic", "modals-ability", "modals-polite-requests", "modals-obligation", "modals-advice", "modals-probability", "modals-past", "comp-comparatif", "comp-superlatif", "comp-as-as", "comp-the-more", "prep-temps-at-on-in", "prep-by-until", "prep-during-for-while", "prep-lieu-mouvement", "prep-apres-adjectifs", "prep-apres-verbes", "prep-apres-noms", "prep-locutions", "forms-place-dans-phrase", "forms-suffixes-noms", "forms-suffixes-adjectifs", "forms-adverbes-ly", "forms-ed-ing", "forms-noms-composes", "forms-participes-adjectifs", "forms-familles-toeic", "ger-verbes-ing", "ger-verbes-to", "ger-double-construction", "ger-preposition-ing", "ger-infinitif-but", "passive-formation", "passive-tenses", "passive-by-agent", "passive-modals", "passive-progressive-perfect", "have-something-done", "conn-addition", "conn-opposition", "conn-cause-consequence", "conn-but", "conn-condition", "conn-temps", "conn-paires", "conditional-zero-first", "conditional-second", "conditional-third", "conditional-unless-provided", "conditional-inversion", "rel-who-which-that-whose", "rel-where-when-prep", "rel-reduites", "acc-sujets-longs", "acc-every-number", "reported-say-tell", "reported-backshift", "reported-questions", "reporting-verbs-structures", "be-have-do-auxiliaries", "third-person-s", "do-did-questions-negations", "short-answers", "ing-ed-spelling", "question-tags", "irregular-same-forms", "irregular-same-pret-pp", "irregular-t-endings", "irregular-ought-aught-old", "irregular-en-participles", "irregular-i-a-u", "irregular-abc-mixed", "irregular-compound-business"];
  const GRANK = {}; GORDER.forEach((k, i) => { GRANK['g:' + k] = i; });
  const grank = id => GRANK[id] == null ? 999 : GRANK[id];
  const QMAX = 3; /* questions ratées glissées dans une session */
  const isConj = g => g.cat === 'Conjugaison' || g.cat === 'Verbes irréguliers';
  const thName = k => (BANK.themes[k] && BANK.themes[k].fr) || k;
  let SES = null;

  /* ---------- Charte V4 (agent E) : icônes et petits composants partagés par Révision, Mots, Voyage ---------- */
  const SV = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  Object.assign(ICON, {
    eSearch: SV + '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>',
    eWave: SV + '<path d="M3 12c2.5-3.5 5.5-3.5 9 0s6.5 3.5 9 0"/></svg>',
    eTurn: SV + '<path d="M4 9h13a3 3 0 0 1 0 6H8"/><path d="M11 12l-3 3 3 3"/></svg>'
  });
  /* Carte à tampon posé sur le bord (maquette « PIÈGE : MOT ENTENDU ») : cls = '' (rouge), 'ok' (kaki), 'ink' */
  const flagCard = (label, html, cls) => `<div class="e-flag"><span class="stampx ${cls || ''}">${label}</span><div class="e-flag-b">${html}</div></div>`;
  const stripTrap = t => String(t || '').replace(/^\s*Piège\s*:\s*/i, '');
  const eMark = ok => ok ? `<span class="e-mk ok">${ICON.check}<span>Bonne réponse</span></span>` : `<span class="e-mk ko">${ICON.cross}<span>Ta réponse</span></span>`;
  window.eFlagCard = flagCard; window.eStripTrap = stripTrap; window.eMark = eMark;

  /* ---------- État ---------- */
  function ens() {
    if (!Array.isArray(S.deck)) S.deck = [];
    if (!S.srs || typeof S.srs !== 'object') S.srs = {};
    if (!S.rev || typeof S.rev !== 'object') S.rev = { init: false };
    if (typeof window.dictSync === 'function') window.dictSync();
  }
  const newSrs = d => ({ n: 0, c: 0, due: addDays(dayStr(), d || 0), iv: 0, h: [], x: 0 });
  function addCards(ids, d) {
    ens(); const set = new Set(S.deck); let k = 0;
    for (const id of ids) { if (set.has(id)) continue; set.add(id); S.deck.push(id); if (!S.srs[id]) S.srs[id] = newSrs(d); k++; }
    if (k) save();
    return k;
  }
  function inReview(id) { ens(); return S.deck.indexOf(id) >= 0; }
  function addToReview(id) {
    const k = addCards([id]);
    if (k) toast('Ajouté à ta révision.');
    return k > 0;
  }

  /* ---------- Cartes ---------- */
  function qTitle(qid, e) {
    const u = e.u, q = e.q; let t = q.q || u.scene || u.title || '';
    if (u.p === 6) t = (u.title || 'Texte') + ' · blanc ' + (e.i + 1);
    t = String(t).replace(/\s+/g, ' ');
    return 'P' + u.p + ' · ' + (t.length > 46 ? t.slice(0, 44) + '…' : t);
  }
  function info(id) {
    const k = id.charAt(0);
    if (k === 'v') { const v = BANK.vocabIdx && BANK.vocabIdx[id]; return v ? { id, kind: 'v', t: v.w, th: v.th, o: v } : null; }
    if (k === 'g') { const g = BANK.gramIdx && BANK.gramIdx[id]; return g ? { id, kind: 'g', conj: isConj(g), t: g.title, o: g } : null; }
    if (k === 'q') { const qid = id.slice(2), e = Q[qid]; return e ? { id, kind: 'q', t: qTitle(qid, e), th: e.u.th, o: e, qid } : null; }
    return null;
  }
  const pctOf = s => (s && s.n > 0) ? Math.round(100 * s.c / s.n) : null;
  const isWeak = s => !!s && ((s.n > 0 && s.c / s.n * 100 < WEAK) || s.x > 0);
  const colorOf = p => p == null ? 'var(--line)' : p >= 80 ? 'var(--green)' : p >= WEAK ? 'var(--amber)' : 'var(--red)';

  /* ---------- Alimentation du deck ----------
     Au plus NEW_MAX nouvelles cartes par jour, à revoir dès le lendemain. Dans l'ordre : mots ratés aujourd'hui, questions d'examen ratées
     à la portée de l'élève (une par extrait), règles de grammaire ratées, puis mots vus aujourd'hui. */
  function room() { ens(); const t = dayStr(), a = S.rev.add; return NEW_MAX - (a && a.d === t ? a.n : 0); }
  function feed(ids) {
    const n = room(); if (n <= 0) return 0;
    const have = new Set(S.deck), take = [];
    for (const id of ids) { if (take.length >= n) break; if (!have.has(id) && info(id)) { have.add(id); take.push(id); } }
    const k = addCards(take, 1), t = dayStr();
    S.rev.add = { d: t, n: (S.rev.add && S.rev.add.d === t ? S.rev.add.n : 0) + k };
    if (k) save();
    return k;
  }
  /* Questions d'examen ratées dans une série : d'abord les plus proches du niveau, une seule par extrait */
  function missed(R) {
    const seen = new Set();
    return ((R && R.qids) || []).filter(id => R.ans[id] && !R.ans[id].ok && Q[id])
      .map(id => { const u = Q[id].u, lv = lvlFor(S.est[PART[u.p].s]); return { id, u, k: Math.max(0, u.d - lv) }; })
      .sort((a, b) => a.k - b.k).filter(x => x.k <= 1 && !seen.has(x.u.id) && seen.add(x.u.id)).map(x => 'q:' + x.id);
  }
  function gramOf(R) {
    const out = [];
    ((R && R.qids) || []).forEach(id => { const e = Q[id]; if (!e || !R.ans[id] || R.ans[id].ok || !e.u.gcat) return;
      const g = BANK.grammar.find(g => g.id === e.u.gcat) || BANK.grammar.find(g => g.cat === e.u.gcat); if (g && !out.includes(g.id)) out.push(g.id); });
    return out;
  }
  function afterMission(R) {
    const m = S.mission || {}, base = m.base || [];
    const bad = base.filter(x => x.ok === 0 && x.k === 'w').map(x => x.id), gbad = [...new Set(base.filter(x => x.ok === 0 && x.k === 'g').map(x => x.id))];
    const good = base.filter(x => x.ok === 1 && x.k === 'w').map(x => x.id);
    const q = missed(R);
    feed([...bad.slice(0, 3), ...q.slice(0, 2), ...gbad.concat(gramOf(R)).slice(0, 1), ...bad.slice(3), ...good, ...q.slice(2)]);
  }
  function sync() { ens(); }

  /* ---------- Répétition espacée ---------- */
  function rate(id, r) { /* 0 raté, 1 hésité, 2 su */
    ens(); const s = S.srs[id] || (S.srs[id] = newSrs());
    if (S.deck.indexOf(id) < 0) S.deck.push(id);
    const t = dayStr();
    s.n++; if (r > 0) s.c++;
    s.h = (s.h || []).concat(r).slice(-8);
    let iv = s.iv > 0 ? s.iv : 1;
    if (r === 0) iv = 1; else if (r === 1) iv = clamp(iv * 1.2, 1, 60); else iv = clamp(iv * 2.5, 1, 60);
    s.iv = iv; s.due = addDays(t, Math.max(1, Math.round(iv)));
    if (s.x > 0) s.x--;
    if (r === 0 && s.c / s.n * 100 < WEAK) s.x = 3;
    save();
  }
  const kindOk = (o, kind) => !kind || (kind === 'v' && o.kind === 'v') || (kind === 'g' && o.kind === 'g' && !o.conj) || (kind === 'c' && o.kind === 'g' && o.conj);
  function buildPool(max, fill, kind) {
    ens(); const t = dayStr(), due = [], rep = [], soon = [], qs = [];
    for (const id of S.deck) {
      const s = S.srs[id]; if (!s) continue; const o = info(id); if (!o) continue;
      if (kind && o.kind === 'q') { if (s.due <= t || s.x > 0) qs.push(id); continue; }
      if (!kindOk(o, kind)) continue;
      if (s.due <= t) due.push(id); else if (s.x > 0) rep.push(id); else soon.push(id);
    }
    const byDue = (a, b) => S.srs[a].due < S.srs[b].due ? -1 : S.srs[a].due > S.srs[b].due ? 1 : 0;
    due.sort(byDue); rep.sort((a, b) => S.srs[b].x - S.srs[a].x); qs.sort(byDue);
    let ids = due.concat(rep);
    if (fill && ids.length < max) ids = ids.concat(soon.sort(byDue).slice(0, max - ids.length));
    if (fill && ids.length < max && (kind === 'g' || kind === 'c')) { /* fiches jamais testées */
      const have = new Set(S.deck);
      for (const g of BANK.grammar.slice().sort((a, b) => grank(a.id) - grank(b.id))) { if (ids.length >= max) break; if (!have.has(g.id) && g.qs && g.qs.length && isConj(g) === (kind === 'c')) ids.push(g.id); }
    }
    ids = ids.slice(0, max);
    if (kind && ids.length) ids = ids.concat(qs.slice(0, QMAX));
    return { ids, due: due.length, rep: rep.length, deck: due.length + rep.length + soon.length };
  }

  /* ---------- Session ---------- */
  function enter() {
    if (!SES) return; SES.rev = false; SES.sel = null; SES.qi = null;
    const id = SES.ids[SES.i]; if (!id) return;
    const o = info(id);
    if (o && o.kind === 'g' && o.o.qs && o.o.qs.length) SES.qi = SES.drill ? SES.drill[SES.i] : Math.floor(Math.random() * o.o.qs.length);
  }
  function startSession(max, o) {
    o = o || {};
    sync();
    const P = buildPool(max, !!o.fill, o.kind);
    if (!P.ids.length) { toast(P.deck ? 'Rien à réviser pour le moment. Reviens demain.' : 'Ta révision est vide pour le moment.'); go(o.back === 'today' ? 'today' : 'review'); return false; }
    SES = { ids: P.ids, i: 0, res: {}, kind: o.kind || '', title: o.title || (o.kind ? 'Session · ' + FNAME[o.kind] : 'Session de révision'), back: o.back || 'review', mission: !!o.mission, rev: false, sel: null, qi: null };
    enter(); go('session'); return true;
  }
  function startDrill(id) { /* tous les exercices d'une fiche, à la suite */
    const o = info(id); if (!o || o.kind !== 'g' || !o.o.qs || !o.o.qs.length) return false;
    const order = shuffle(o.o.qs.map((q, i) => i));
    SES = { ids: order.map(() => id), drill: order, i: 0, res: {}, kind: '', title: 'Entraînement · ' + o.t, back: 'revdetail', rev: false, sel: null, qi: null };
    enter(); go('session'); return true;
  }
  function startExpress() { return startSession(EXPRESS, { fill: true, title: 'Révision express', back: 'today' }); }
  if (!window.startExpress) window.startExpress = startExpress;

  const accentLang = () => S.settings.accent === 'us' ? 'en-US' : 'en-GB';
  function stemHTML(e) { /* texte de la question ratée */
    const { u, q, i } = e; let h = '';
    if (PART[u.p].s === 'L') {
      h += `<span class="pill amber" style="align-self:flex-start">Question d'écoute · transcription affichée</span>`;
      if (u.p === 1) h += `<div class="doc" style="font-size:14px"><h4>Photo</h4>${esc(u.scene)}</div>`;
      else if (typeof transcript === 'function') h += `<div class="doc" style="font-size:14px"><h4>Transcription</h4>${transcript(u)}</div>`;
    }
    if (u.p === 6) {
      const txt = esc(u.text).replace(/\[(\d)\]/g, (m, n) => Number(n) - 1 === i ? `<span class="blank">— ${n} —</span>` : '…');
      h += `<div class="doc">${u.title ? `<h4>${esc(u.title)}</h4>` : ''}${txt}</div><p class="small muted" style="margin:0">Choisis ce qui complète le blanc ${i + 1}.</p>`;
    } else if (u.p === 7) {
      h += u.docs.map(d => `<div class="doc">${d.h ? `<h4>${esc(d.h)}</h4>` : ''}${esc(d.t)}</div>`).join('');
    }
    if (u.p === 1) h += `<p class="small muted" style="margin:0">Quelle phrase décrit le mieux la photo ?</p>`;
    else if (u.p === 2) { /* la phrase entendue est dans la transcription */ h += `<p class="small muted" style="margin:0">Choisis la réponse la plus logique.</p>`; }
    else if (u.p !== 6 && q.q) h += `<p class="stem">${esc(q.q)}</p>`;
    return h;
  }
  function mcq(id, kind, qq, stem, label) {
    const done = SES.sel != null, ok = done && SES.sel === qq.a;
    const opts = qq.o.map((o, k) => {
      let cls = 'opt', mark = '';
      if (done) { if (k === qq.a) { cls += ' ok'; mark = eMark(true); } else if (k === SES.sel) { cls += ' ko'; mark = eMark(false); } }
      return `<button type="button" class="${cls}" data-act="rvPick" data-k="${k}" ${done ? 'disabled' : ''}><span class="rv-ot">${label ? `<b class="rv-l">${LETTERS[k]}</b>` : ''}<span lang="en">${esc(o)}</span></span>${mark}</button>`;
    }).join('');
    const expl = done ? `<div class="expl rv-expl" role="status"><span class="rv-verdict ${ok ? 'ok' : 'ko'}">${ok ? ICON.check + 'Bonne réponse' : ICON.cross + `Réponse : ${label ? `(${LETTERS[qq.a]}) ` : ''}${esc(qq.o[qq.a])}`}</span>${qq.x ? `<div>${qq.x}</div>` : ''}</div>${qq.t ? flagCard('Piège', qq.t) : ''}` : '';
    return `<div class="card rv-q">${stem}<div class="opts">${opts}</div>${expl}</div>`;
  }
  function sesHead() {
    const N = SES.ids.length, n = Math.min(SES.i + 1, N);
    return `<div class="e-bar"><button class="close" data-act="rvQuit" aria-label="Quitter la session">${ICON.cross}</button>
      <div class="col grow" style="gap:0"><strong class="e-bar-t">${esc(SES.title)}</strong><span class="e-bar-s num">${SES.i >= N ? 'TERMINÉ · ' + N + ' CARTE' + (N > 1 ? 'S' : '') : 'CARTE ' + n + ' / ' + N}</span></div></div>
      <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${N}" aria-valuenow="${SES.i}"><i style="width:${Math.round(SES.i / N * 100)}%"></i></div>`;
  }
  /* Auto-évaluation : trois gros boutons avec icône + mot (jamais la couleur seule) */
  const rateBar = q => `<span class="rv-ask">${q}</span><div class="rate3 rv-rate"><button type="button" class="r-ko" data-act="rvRate" data-r="0">${ICON.cross}<span>Raté</span></button><button type="button" class="r-mid" data-act="rvRate" data-r="1">${ICON.eWave}<span>Hésité</span></button><button type="button" class="r-ok" data-act="rvRate" data-r="2">${ICON.check}<span>Su</span></button></div>`;
  function viewSession() {
    if (!SES || !SES.ids.length) return `<div class="col"><div class="card"><span class="small">Aucune session en cours.</span></div><button class="btn" data-act="go" data-to="review">Retour à la révision</button></div>`;
    if (SES.i >= SES.ids.length) return viewBilan();
    const id = SES.ids[SES.i], o = info(id);
    if (!o) { SES.i++; return viewSession(); }
    const s = S.srs[id], x3 = s && s.x > 0 ? `<span class="pill red num" title="Revient ${s.x} fois">×${s.x}</span>` : '';
    let body, foot;
    if (o.kind === 'v') {
      const v = o.o, rev = SES.rev;
      const ipa = v.ipa_uk ? esc(v.ipa_uk) + (v.ipa_us && v.ipa_us !== v.ipa_uk ? ' · US ' + esc(v.ipa_us) : '') : '';
      body = `<div class="flash rv-card ${rev ? 'is-back' : ''}"><div class="rv-card-top"><span class="eyebrow navy">Mot${v.pos ? ' · ' + esc(v.pos) : ''}</span><span class="row" style="gap:6px">${x3}<span class="rv-side">${rev ? 'VERSO' : 'RECTO'}</span></span></div>
        <div class="word" lang="en">${esc(v.w)}</div>${ipa ? `<div class="rv-ipa">${ipa}</div>` : ''}
        <button type="button" class="play" data-act="rvAudio" aria-label="Écouter le mot">${ICON.speaker} Écouter</button>
        ${rev ? `<hr class="rule rv-fold">
        <div class="rv-tr"><span class="eyebrow">Traduction</span><div class="rv-fr">${esc(v.fr)}</div></div>
        ${v.ex ? `<div class="rv-exbox"><span class="eyebrow">Exemple</span><div class="rv-exen" lang="en">${esc(v.ex)}</div>${v.exfr ? `<div class="rv-exfr">${esc(v.exfr)}</div>` : ''}</div>` : ''}
        ${v.fa ? flagCard('Piège', esc(stripTrap(v.fa))) : ''}` : `<span class="rv-hint">Cherche le sens dans ta tête, puis retourne la carte.</span>`}</div>`;
      foot = rev ? rateBar('Tu connaissais ce mot ?')
        : `<button type="button" class="btn rv-turn" data-act="rvShow">${ICON.eTurn}Voir la réponse</button>`;
    } else if (o.kind === 'g') {
      const g = o.o, qq = SES.qi != null && g.qs ? g.qs[SES.qi] : null;
      const head = `<div class="rv-card-top"><span class="eyebrow navy">${o.conj ? 'Conjugaison' : 'Grammaire'} · ${esc(g.cat)}</span>${x3}</div><h2 class="h2">${esc(g.title)}</h2>`;
      if (qq) {
        body = mcq(id, 'g', qq, head + `<p class="stem" lang="en">${esc(qq.q)}</p>`, false);
        foot = SES.sel != null ? `<button type="button" class="btn" data-act="rvNext">Suivant</button>` : '';
      } else {
        body = `<div class="card rv-sheet">${head}${gramSheet(g)}</div>`;
        foot = rateBar('Tu maîtrises cette règle ?');
      }
    } else {
      const e = o.o;
      body = mcq(id, 'q', e.q, `<div class="rv-card-top"><span class="eyebrow navy">Question ratée · Part ${e.u.p}</span>${x3}</div>${stemHTML(e)}`, e.u.p <= 2);
      foot = SES.sel != null ? `<button type="button" class="btn" data-act="rvNext">Suivant</button>` : '';
    }
    return `<div class="col rv-ses">${sesHead()}${body}<div class="fab col" style="gap:6px">${foot}</div></div>`;
  }
  function viewBilan() {
    const ids = SES.ids, cnt = [0, 0, 0];
    ids.forEach((id, i) => { if (SES.res[i] != null) cnt[SES.res[i]]++; });
    const tot = cnt[0] + cnt[1] + cnt[2], pc = tot ? Math.round(100 * (cnt[1] + cnt[2]) / tot) : 0;
    if (SES.mission && window.missionCardsDone) missionCardsDone();
    const back = Array.from(new Set(ids)).filter(id => S.srs[id] && S.srs[id].x > 0).map(id => info(id)).filter(Boolean);
    const more = SES.drill || SES.mission ? { ids: [] } : buildPool(MAXS, false, SES.kind);
    const cell = (cls, ic, lab, n) => `<div class="rv-cnt ${cls}">${ic}<b class="num">${n}</b><span>${lab}</span></div>`;
    return `<div class="col rv-ses">${sesHead()}
      <div class="card rv-bilan"><div class="between" style="align-items:center"><span class="eyebrow">Bilan</span><span class="stampx ${pc >= 60 ? 'ok' : ''} r">${pc >= 60 ? 'Mission accomplie' : 'À revoir'}</span></div>
        <div class="big-score num">${pc} %</div><span class="rv-sum-l">de cartes sues ou hésitées · ${tot} carte${tot > 1 ? 's' : ''} revue${tot > 1 ? 's' : ''}</span>
        <div class="grid3">${cell('ko', ICON.cross, 'Raté', cnt[0])}${cell('mid', ICON.eWave, 'Hésité', cnt[1])}${cell('ok', ICON.check, 'Su', cnt[2])}</div></div>
      ${back.length ? `<div class="card"><span class="eyebrow">Reviendront dans les prochaines sessions</span><div class="list">${back.map(o => `<div class="between" style="align-items:center"><span class="rv-bt">${esc(o.t)}</span><span class="pill red num">×${S.srs[o.id].x}</span></div>`).join('')}</div></div>` : ''}
      <div class="col" style="gap:8px">${more.ids.length && SES.title !== 'Révision express' ? `<button class="btn" data-act="rvAgain">Encore une session · ${more.ids.length} cartes</button>` : ''}${SES.mission ? '<button class="btn" data-act="misgo">Continuer la mission</button>' : `<button class="btn ${more.ids.length ? 'line' : ''}" data-act="rvQuit">Terminer</button>`}</div></div>`;
  }
  VIEWS.session = viewSession;

  /* ---------- Fiches ---------- */
  function gramSheet(g) {
    const ex = (g.ex || []).map(e => `<div class="rv-ex"><span class="rv-exen" lang="en">${esc(e[0])}</span>${e[1] ? `<span class="rv-exfr">${esc(e[1])}</span>` : ''}</div>`).join('');
    const tb = g.table && g.table.length ? (() => {
      const irr = g.cat === 'Verbes irréguliers' && g.table[0].length === 4;
      return `<div class="scroll-x rv-tb"><table class="t">${irr ? '<thead><tr><th scope="col">Base</th><th scope="col">Prétérit</th><th scope="col">Part. passé</th><th scope="col">Français</th></tr></thead>' : ''}<tbody>${g.table.map(r => `<tr>${r.map((c, j) => `<td${irr && j < 3 ? ' lang="en"' : ''}>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    })() : '';
    return `<div class="md rv-rule">${g.rule || ''}</div>${ex ? `<div class="rv-exs"><span class="eyebrow">Exemples</span>${ex}</div>` : ''}${g.trap ? flagCard('Piège', g.trap) : ''}${tb}`;
  }
  function srsLine(id) {
    const s = S.srs[id]; const t = dayStr();
    if (!s || !s.n) return `<div class="row wrap" style="gap:6px"><span class="pill out">Pas encore testée</span></div>`;
    const p = pctOf(s);
    return `<div class="row wrap" style="gap:6px"><span class="pill ${p >= 80 ? 'green' : p >= WEAK ? 'amber' : 'red'} num">Réussite ${p} %</span>
      <span class="pill out num">${s.n} essai${s.n > 1 ? 's' : ''}</span><span class="pill out">${s.due <= t ? 'À revoir aujourd\'hui' : 'Prochaine : ' + shortDate(s.due)}</span>${s.x > 0 ? `<span class="pill red num">×${s.x}</span>` : ''}</div>`;
  }
  VIEWS.revdetail = () => {
    const o = UI.revCard && info(UI.revCard);
    const back = `<div class="e-bar"><button class="close" data-act="rvBack" aria-label="Retour">${ICON.back}</button><div class="col grow" style="gap:0"><strong class="e-bar-t">Fiche de révision</strong><span class="e-bar-s">${o ? (o.kind === 'v' ? 'VOCABULAIRE' : o.kind === 'g' ? (o.conj ? 'CONJUGAISON' : 'GRAMMAIRE') : 'QUESTION RATÉE') : 'RÉVISION'}</span></div></div>`;
    if (!o) return `<div class="col">${back}<div class="card"><span class="small">Cette fiche n'existe plus.</span></div></div>`;
    let body;
    if (o.kind === 'v') body = typeof window.wordSheet === 'function' ? window.wordSheet(o.o) : `<div class="card"><h2 class="h2">${esc(o.o.w)}</h2><span>${esc(o.o.fr)}</span></div>`;
    else if (o.kind === 'g') body = `<div class="card rv-sheet"><span class="eyebrow navy">${esc(o.o.cat)}${o.o.lvl ? ' · ' + esc(o.o.lvl) : ''}</span><h2 class="h2">${esc(o.o.title)}</h2>${gramSheet(o.o)}</div>${o.o.qs && o.o.qs.length ? `<div class="fab col"><button type="button" class="btn" data-act="rvDrill" data-id="${esc(o.id)}">S'entraîner · ${o.o.qs.length} exercice${o.o.qs.length > 1 ? 's' : ''}</button></div>` : ''}`;
    else {
      const e = o.o, q = e.q;
      body = `<div class="card rv-q"><span class="eyebrow navy">Question ratée · Part ${e.u.p}</span>${stemHTML(e)}<div class="opts">${q.o.map((t, k) => `<div class="opt ${k === q.a ? 'ok' : ''}"><span class="rv-ot"><b class="rv-l">${LETTERS[k]}</b><span lang="en">${esc(t)}</span></span>${k === q.a ? eMark(true) : ''}</div>`).join('')}</div>${q.x ? `<div class="expl rv-expl">${q.x}</div>` : ''}${q.t ? flagCard('Piège', q.t) : ''}</div>`;
    }
    return `<div class="col rv-detail">${back}${srsLine(o.id)}${body}</div>`;
  };
  TAB_OF.revdetail = 'review';

  /* ---------- Écran Review ---------- */
  VIEWS.review = () => {
    ens();
    const t = dayStr(), f = FNAME[UI.revFilter] ? UI.revFilter : 'v', th = f === 'v' ? (UI.revTheme || '') : '', max = UI.revMax || 60;
    const all = []; let dueN = 0, sc = 0, sn = 0; const themes = {}; const inDeck = new Set();
    const push = (o, s) => { o.s = s; o.p = pctOf(s); o.due = s.due <= t; o.weak = isWeak(s); all.push(o); };
    for (const id of S.deck) {
      const o = info(id); if (!o) continue;
      const s = S.srs[id] || newSrs(); inDeck.add(id);
      if (s.due <= t) dueN++; if (s.n) { sc += s.c; sn += s.n; }
      if (o.kind === 'v' && o.th) themes[o.th] = (themes[o.th] || 0) + 1;
      if (o.kind !== 'q') push(o, s);
    }
    /* Grammaire et conjugaison : toutes les fiches sont visibles, testées ou non */
    for (const g of BANK.grammar) if (!inDeck.has(g.id)) { const o = info(g.id); if (o) { o.fresh = true; push(o, newSrs()); o.due = false; } }
    const gp = sn ? Math.round(100 * sc / sn) : null;
    /* Une fiche de synthèse (comme la carte du score de l'Ordre de mission) : deux chiffres, une info chacun */
    const tiles = `<div class="card rv-sum">
      <div class="rv-sum-c"><span class="eyebrow">Aujourd'hui</span><b class="rv-big num">${dueN}</b><span class="rv-sum-l">carte${dueN > 1 ? 's' : ''} à réviser</span></div>
      <div class="rv-sum-c"><span class="eyebrow">Réussite</span><b class="rv-big num">${gp == null ? '—' : gp + ' %'}</b><span class="rv-sum-l">${sn ? 'sur ' + sn + ' réponse' + (sn > 1 ? 's' : '') : 'pas encore de réponse'}</span></div></div>`;
    const head = `<header class="e-head"><div class="col" style="gap:4px"><span class="eyebrow">Répétition espacée</span><h1 class="h1">Révision</h1></div>${dueN ? `<span class="stampx r">À réviser</span>` : `<span class="stampx ok r">À jour</span>`}</header>`;
    if (!all.length) {
      return `<div class="col">${head}${tiles}<div class="card"><span class="b">Ta révision est vide.</span><span class="small muted">Aucun contenu de vocabulaire ou de grammaire n'est encore chargé dans l'application. Reviens plus tard.</span></div></div>`;
    }
    let list = all.filter(o => kindOk(o, f) && !(th && o.th !== th));
    const rank = o => o.fresh ? 2 : o.due ? 0 : 1;
    if (f === 'v') list.sort((a, b) => (rank(a) - rank(b)) || ((a.p == null ? 101 : a.p) - (b.p == null ? 101 : b.p)));
    else list.sort((a, b) => grank(a.id) - grank(b.id));
    const shown = f === 'v' ? list.slice(0, max) : list;
    /* Sections en onglets de classeur */
    const chips = `<div class="rv-tabs" role="group" aria-label="Sections">${FILT.map(([k, l]) => `<button type="button" class="rv-tab ${f === k ? 'on' : ''}" aria-pressed="${f === k}" data-act="rvFilter" data-k="${k}">${l}</button>`).join('')}</div>`;
    const thKeys = Object.keys(themes).sort((a, b) => thName(a).localeCompare(thName(b), 'fr'));
    const sel = f === 'v' && thKeys.length ? `<select class="field rv-sel" aria-label="Thème" data-onchange="revTheme"><option value="">Tous les thèmes</option>${thKeys.map(k => `<option value="${esc(k)}" ${k === th ? 'selected' : ''}>${esc(thName(k))} (${themes[k]})</option>`).join('')}</select>` : '';
    const sq = p => `<i class="rv-dot" style="background:${colorOf(p)}"></i>`;
    /* Tuile = une fiche cartonnée : le mot, puis un seul état (nouveau / à revoir / réussite) */
    const grid = shown.map(o => {
      const p = o.p, s = o.s, long = o.t.length > 14;
      const st = p == null ? (o.kind === 'g' ? 'à tester' : 'nouveau') : o.due ? sq(p) + 'à revoir' : sq(p) + p + ' %';
      return `<button type="button" class="rv-tile ${o.weak ? 'weak' : ''} ${o.due && p != null ? 'due' : ''} ${long ? 'rv-long' : ''}" data-act="rvOpen" data-id="${esc(o.id)}" aria-label="${esc(o.t)}${p == null ? (o.kind === 'g' ? ', pas encore testée' : ', nouvelle carte') : ', réussite ' + p + ' pour cent' + (o.due ? ', à revoir' : '')}">
        <span class="w" lang="en">${esc(o.t)}</span>${s.x > 0 ? `<span class="x3 num">×${s.x}</span>` : ''}
        <span class="f">${st}</span></button>`;
    }).join('');
    let prevCat = '';
    const rows = f === 'v' ? '' : shown.map((o, i) => {
      const p = o.p, s = o.s, cat = o.o.cat; const headCat = cat !== prevCat ? `<span class="eyebrow rv-cat">${esc(cat)}</span>` : ''; prevCat = cat;
      const st = p == null ? 'à tester' : p + ' %' + (o.due ? ' · à revoir' : '');
      return `${headCat}<button type="button" class="rv-row ${o.weak ? 'weak' : ''} ${p == null ? 'fresh' : ''}" data-act="rvOpen" data-id="${esc(o.id)}" aria-label="${esc(o.t)}, ${p == null ? 'pas encore testée' : 'réussite ' + p + ' pour cent'}">
        <span class="dot ${p != null && p >= 80 ? 'done' : p == null ? 'todo' : ''} num">${p != null && p >= 80 ? ICON.check : i + 1}</span><span class="rv-t">${esc(o.t)}</span>${s.x > 0 ? `<span class="x3 num">×${s.x}</span>` : ''}
        <span class="rv-s num" style="color:${p == null ? 'var(--muted)' : p >= 80 ? 'var(--green-ink)' : p >= WEAK ? 'var(--amber-ink)' : 'var(--red-ink)'}">${p == null ? '' : sq(p)}${st}</span></button>`;
    }).join('');
    const rest = list.length - shown.length;
    const hint = f === 'v' ? '' : `<span class="small muted">Fiches dans l'ordre d'apprentissage. Touche une fiche pour lire la règle et t'entraîner.</span>`;
    const legend = `<div class="rv-legend"><span>${sq(80)} 80 % et plus</span><span>${sq(60)} 60 à 79 %</span><span>${sq(0)} moins de 60 %</span><span><b class="x3i">×3</b> revient 3 fois</span></div>`;
    const P0 = buildPool(MAXS, false, f), n0 = P0.ids.length, lab = FNAME[f];
    let btn = '';
    if (n0) btn = `<button class="btn" data-act="rvStart">Session ${lab} · ${n0} carte${n0 > 1 ? 's' : ''}</button>`;
    else { const n1 = buildPool(EXPRESS, true, f).ids.length; if (n1) btn = `<button class="btn line" data-act="rvStart" data-fill="1">${f === 'v' ? 'Rien de dû · réviser en avance' : 'Session ' + lab} · ${n1} carte${n1 > 1 ? 's' : ''}</button>`; }
    return `<div class="col rv-home">${head}${tiles}<div class="rv-folder">${chips}<div class="rv-sheetw col">${sel}${hint}
      ${list.length ? (f === 'v' ? `<div class="rv-grid">${grid}</div>` : `<div class="col rv-rows">${rows}</div>`) : `<div class="card"><span class="small muted">${f === 'v' ? 'Tes mots arrivent ici après chaque mission : quatre nouvelles cartes par jour au plus.' : 'Aucune carte dans cette section pour le moment.'}</span></div>`}
      ${rest > 0 ? `<button type="button" class="btn line sm" data-act="rvMore">Afficher plus (${rest} restantes)</button>` : ''}
      ${legend}</div></div>
      ${btn ? `<div class="fab col">${btn}</div>` : ''}</div>`;
  };

  /* ---------- Actions ---------- */
  const rerender = () => { render(); };
  Object.assign(ACT, {
    rvFilter: el => { UI.revFilter = el.dataset.k; UI.revMax = 60; rerender(); },
    rvMore: () => { UI.revMax = (UI.revMax || 60) + 60; rerender(); },
    rvOpen: el => go('revdetail', { revCard: el.dataset.id }),
    rvBack: () => go('review'),
    rvAdd: el => { addToReview(el.dataset.id); rerender(); },
    rvStart: el => { const k = FNAME[UI.revFilter] ? UI.revFilter : 'v', fill = !!el.dataset.fill; startSession(fill ? EXPRESS : MAXS, { fill, kind: k }); },
    rvAgain: () => { startSession(MAXS, { kind: SES && SES.kind || '' }); },
    rvDrill: el => { startDrill(el.dataset.id); },
    rvQuit: () => { Voice.stop(); const b = SES && SES.back || 'review'; go(b); },
    rvShow: () => { if (SES) { SES.rev = true; rerender(); } },
    rvAudio: () => { if (!SES) return; const o = info(SES.ids[SES.i]); if (o && o.kind === 'v') Voice.play([{ text: o.o.w, lang: accentLang() }]); },
    rvRate: el => {
      if (!SES) return; const id = SES.ids[SES.i], r = Number(el.dataset.r);
      rate(id, r); SES.res[SES.i] = r; SES.i++; Voice.stop(); enter(); rerender(); window.scrollTo(0, 0);
    },
    rvPick: el => {
      if (!SES || SES.sel != null) return; const id = SES.ids[SES.i], o = info(id); if (!o) return;
      const qq = o.kind === 'g' ? o.o.qs[SES.qi] : o.o.q; const k = Number(el.dataset.k);
      SES.sel = k; const ok = k === qq.a; rate(id, ok ? 2 : 0); SES.res[SES.i] = ok ? 2 : 0; rerender();
    },
    rvNext: () => { if (!SES) return; SES.i++; enter(); rerender(); window.scrollTo(0, 0); }
  });
  window.CHANGE = window.CHANGE || {};
  CHANGE.revTheme = el => { UI.revTheme = el.value; UI.revMax = 60; rerender(); };

  /* ---------- Branchements ---------- */
  const prevDone = window.onTodayDone;
  window.onTodayDone = function (R) {
    let r;
    try { if (typeof prevDone === 'function') r = prevDone.apply(this, arguments); }
    finally { try { afterMission(R); } catch (e) { /* ne bloque jamais la fin de la mission */ } }
    return r;
  };
  window.addToReview = addToReview; window.inReview = inReview;
  window.GBOTReview = { sync, startSession, startExpress, rate, buildPool, info, addCards, feed, missed, gorder: GORDER.map(k => 'g:' + k), gramSheet };
})();
