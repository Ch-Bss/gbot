/* ===== Examen blanc au rythme réel (8.1) =====
   Listening : une seule écoute, rythme imposé, pas de retour. Reading : libre dans le temps de la section, avec la grille des questions.
   Formats : 'std' 200 questions (ou sa moitié) ; 'msa' version adaptative, 90 questions en 1 h (manuel du candidat ETS) :
     Listening unité 1 = 3 photos, 4 questions-réponses, 3 conversations, 3 exposés ; unité 2 = 5, 3 et 2.
     Reading unité 1 = 5 phrases, 1 texte à trous, 16 questions de lecture en 23 min ; unité 2 = 7, 1 et 9 en 14 min.
     La difficulté de l'unité 2 dépend des réponses à l'unité 1 ; on ne revient pas sur une unité terminée.
   État : RUN.x = { fmt, blocks: [{ k, sec, ids, lim }], b, u, pg, sel, flag, tq, used, lv, ph, inter, grid, ask, paused } ; copie dans S.mockRun pour la reprise. */
(function () {
  'use strict';
  const PREP = { 1: 12, 2: 12, 3: 30, 4: 30 };                  // consignes en début de partie, en secondes
  const LEAD = { 1: 2, 2: 2, 3: 4, 4: 4 };                      // annonce de la question ou de l'extrait suivant
  const ANS = 5, READQ = 3, GAP = 8, GAPG = 12;                 // Parts 1-2 : 5 s ; Parts 3-4 : question lue (3 s) puis 8 s, 12 s avec un graphique
  const MSA = { L1: { 1: 3, 2: 4, 3: 3, 4: 3 }, L2: { 2: 5, 3: 3, 4: 2 }, R1: { 5: 5, 6: 1, s: 11, m: 1 }, R2: { 5: 7, 6: 1, s: 4, m: 1 } };
  const MIN = { std: 75, half: 37, R1: 23, R2: 14 };            // minutes de Reading
  const X = () => RUN && RUN.x, B = () => X().blocks[X().b];
  const on = () => !!(RUN && RUN.mode === 'mock' && !RUN.done && RUN.x);
  const unitsOf = ids => { const out = []; ids.forEach(id => { const u = Q[id].u; if (out[out.length - 1] !== u) out.push(u); }); return out; };
  /* Pages du Reading : cinq phrases en Part 5, sinon un texte et ses questions */
  const pagesOf = ids => { const out = []; ids.forEach(id => { const u = Q[id].u, last = out[out.length - 1], lu = last && Q[last[0]].u; if (last && (u.p === 5 ? lu.p === 5 && last.length < 5 : lu === u)) last.push(id); else out.push([id]); }); return out; };
  const num = id => RUN.qids.indexOf(id) + 1;
  const isG = id => /look at the graphic/i.test(Q[id].q.q || '');
  const windows = u => u.p <= 2 ? [{ q: u.id + '#0', s: ANS }] : unitQids(u).map(q => ({ q, s: READQ + (isG(q) ? GAPG : GAP) }));
  const audioOf = u => window.AUDIO_IDX && AUDIO_IDX.units && AUDIO_IDX.units[u.id];
  const audioS = u => { const v = String(audioOf(u) || '').split(':'); return v.length === 4 ? v[3] - v[2] : audioRef(u) / 1000; };
  const secs = L => L.reduce((s, u, i) => s + audioS(u) + windows(u).reduce((t, w) => t + w.s, 0) + (i === 0 || L[i - 1].p !== u.p ? PREP : LEAD)[u.p], 0);

  /* ---------- Composition de la version adaptative ---------- */
  /* difficulté (1 à 5) de l'unité 2 : niveau estimé sur les seules réponses de l'unité 1 */
  function level(ids) { let w = plNorm(PL_GRID.map(t => Math.exp(-((t - 250) ** 2) / (2 * 220 * 220)))); const nw = ids.filter(mockNew); (nw.length < 10 ? ids : nw).forEach(id => { w = plUpdate(w, Q[id].u.d, nopt(id), X().sel[id] === Q[id].q.a); }); return lvlFor(plStat(w).m); }
  function stage(k, lvl) {
    const q = MSA[k], used = mockUsed(), taken = new Set((on() ? RUN.qids : []).map(id => Q[id].u.id)), by = p => BANK.units.filter(u => u.p === p && !u.seal);
    const mix = lvl ? [lvl, lvl, clamp(lvl - 1, 1, 5), lvl, clamp(lvl + 1, 1, 5)] : null; let us = [];
    for (const p of [1, 2, 3, 4, 5, 6]) if (q[p]) us = us.concat(mockPick(by(p), q[p], used, taken, 0, mix).sort((a, b) => a.d - b.d));
    if (q.s) us = us.concat(mockPick(by(7).filter(u => u.docs.length === 1), 0, used, taken, q.s, mix).sort((a, b) => a.qs.length - b.qs.length || a.d - b.d), mockPick(by(7).filter(u => u.docs.length > 1 && u.qs.length === 5), q.m, used, taken, 0, mix));
    return us.flatMap(unitQids);
  }
  function blocksOf(fmt, half, qids) {
    if (fmt === 'msa') return [{ k: 'L1', sec: 'L', ids: stage('L1') }, { k: 'L2', sec: 'L', ids: null }, { k: 'R1', sec: 'R', ids: null, lim: MIN.R1 * 6e4 }, { k: 'R2', sec: 'R', ids: null, lim: MIN.R2 * 6e4 }];
    return [{ k: 'L', sec: 'L', ids: qids.filter(id => secOf(id) === 'L') }, { k: 'R', sec: 'R', ids: qids.filter(id => secOf(id) === 'R'), lim: MIN[half ? 'half' : 'std'] * 6e4 }];
  }

  /* ---------- Lancement, sauvegarde, reprise ---------- */
  function launch(o) {
    const x = o.x || { fmt: o.fmt || 'std', blocks: blocksOf(o.fmt, o.half, o.qids || []), b: 0, u: 0, pg: 0, sel: {}, flag: {}, tq: {}, used: {}, lv: {} };
    const inter = x.inter; Object.assign(x, { inter: null, ph: null, paused: false, grid: false, ask: false, ts: Date.now() });
    const title = o.seal ? 'Examen scellé n°' + o.seal : x.fmt === 'msa' ? "Examen blanc d'une heure" : o.half ? 'Demi-examen blanc' : 'Examen blanc';
    startRun({ mode: 'mock', title, half: !!o.half, seal: o.seal || 0, x, qids: x.blocks.flatMap(b => b.ids || []), t0: Date.now() - (o.el || 0), feedback: false, replay: false, K: 0, back: 'toeic', timeCard,
      onQuit: () => { keep(); toast("Examen mis en pause, chrono arrêté. Tu le retrouveras dans l'onglet TOEIC."); }, onDone: mockDone, summaryExtra: mockSummary });
    if (inter) between(); else if (B().sec === 'L') begin(x.u, o.x ? 6 : 0); else { render(); keep(); }
  }
  function keep() {
    if (!on()) return; const x = X();
    const c = { fmt: x.fmt, blocks: x.blocks, b: x.b, u: x.u, pg: x.pg, sel: x.sel, flag: x.flag, tq: x.tq, used: x.used, lv: x.lv, inter: !!x.inter };
    S.mockRun = { v: 2, fmt: x.fmt, half: RUN.half, seal: RUN.seal, qids: RUN.qids, idx: Object.keys(x.sel).length, el: Date.now() - RUN.t0, x: c }; save();
  }
  /* examen commencé avant la version 8.1 : converti, à la même question */
  function old(r) {
    const x = { fmt: 'std', blocks: blocksOf('std', r.half, r.qids), b: 0, u: 0, pg: 0, sel: {}, flag: {}, tq: {}, used: {}, lv: {} };
    for (const id in r.ans || {}) if (r.ans[id].c >= 0) x.sel[id] = r.ans[id].c;
    const at = r.qids[Math.min(r.idx || 0, r.qids.length - 1)];
    if (secOf(at) === 'L') x.u = Math.max(0, unitsOf(x.blocks[0].ids).indexOf(Q[at].u));
    else { x.b = 1; x.pg = Math.max(0, pagesOf(x.blocks[1].ids).findIndex(p => p.includes(at))); x.used.R = (r.used && r.used.R) || 0; }
    return x;
  }
  function resume(r) { launch({ x: r.v === 2 ? JSON.parse(JSON.stringify(r.x)) : old(r), half: r.half, seal: r.seal, el: r.el }); }

  /* ---------- Listening : consignes, écoute, réponse ---------- */
  function begin(i, prep) {
    const x = X(), L = unitsOf(B().ids), u = L[i], first = i === 0 || L[i - 1].p !== u.p; x.u = i; x.tok = (x.tok || 0) + 1; Voice.stop();
    const s = prep || (first ? PREP : LEAD)[u.p]; x.ph = { k: 'prep', s, note: first || !!prep, until: Date.now() + s * 1000 };
    render(); window.scrollTo(0, 0); keep();
    const nx = L[i + 1], src = nx && nx.p === 1 && photoSrc(nx); if (src) new Image().src = src;   /* photo suivante prête d'avance */
  }
  function listen(synth) {
    const x = X(), u = unitsOf(B().ids)[x.u], tok = x.tok = (x.tok || 0) + 1, t0 = Date.now(); Voice.stop();
    /* délai de sécurité : un son qui ne vient pas (réseau coupé) ne doit pas bloquer l'examen */
    x.ph = { k: 'audio', synth: !!synth, until: Date.now() + (audioS(u) * (synth ? 1.8 : 1) + 20) * 1000 }; paint();
    const fin = r => { if (!on() || X().tok !== tok || X().paused) return;
      /* « fini » bien trop tôt : le son n'est pas parti (refusé par le navigateur, coupé). L'examen se met en pause au lieu de défiler en silence ; au deuxième échec, le texte remplace le son. */
      if (r !== 'none' && Date.now() - t0 < audioS(u) * 400) { if (x.bad === u.id) r = 'none'; else { x.bad = u.id; x.nosound = x.paused = true; x.tok++; Voice.stop(); keep(); render(); return; } }
      if (r === 'none') { x.mute = u.id; x.ph = { k: 'lire', until: Date.now() + audioS(u) * 1000 }; render(); return; }
      slot(0); };
    if (x.mute === u.id) fin('none'); else if (audioOf(u) && !synth) Voice.playFiles([audioOf(u)], fin, 1, audioLines(u)); else Voice.play(audioLines(u), fin, true);
  }
  function slot(w) {
    const x = X(), u = unitsOf(B().ids)[x.u], W = windows(u);
    if (w >= W.length) { after(); return; }
    x.ph = { k: 'rep', w, q: W[w].q, until: Date.now() + W[w].s * 1000 }; paint();
    /* la question en cours reste visible, sans bouger la page sous le doigt ni quand elle a déjà sa réponse */
    const e = u.p > 2 && x.sel[W[w].q] == null && document.querySelector(`[data-qs="${W[w].q}"]`); if (e && Date.now() - (x.tap || 0) > 900) e.scrollIntoView({ block: 'nearest', behavior: document.documentElement.dataset.still ? 'auto' : 'smooth' });
  }
  function after() { const x = X(); if (x.u + 1 < unitsOf(B().ids).length) begin(x.u + 1); else close(); }

  /* ---------- Fin d'une section ou d'une unité ---------- */
  function close(late) {
    const x = X(); Voice.stop(); x.tok = (x.tok || 0) + 1; x.ph = null; x.grid = x.ask = false;
    if (x.b + 1 >= x.blocks.length) { if (late) toast("Temps écoulé : l'examen est terminé."); finish(); return; }
    const done = B(); x.b++; x.u = 0; x.pg = 0; const nb = B();
    if (!nb.ids) { const lv = nb.k[1] === '2' ? level(done.ids) : 0; if (lv) x.lv[nb.sec] = lv; nb.ids = stage(nb.k, lv); RUN.qids = x.blocks.flatMap(b => b.ids || []); }
    if (late) toast('Temps écoulé : on passe à la suite.');
    between();
  }
  function between() { const x = X(), s = B().k === 'L2' ? 6 : 30; x.inter = { until: Date.now() + s * 1000 }; render(); window.scrollTo(0, 0); keep(); }
  function go2() { const x = X(); x.inter = null; x.ts = Date.now(); if (B().sec === 'L') begin(0); else { render(); window.scrollTo(0, 0); keep(); } }
  function finish() {
    const x = X(); RUN.units = unitsOf(RUN.qids).map(u => u.id);
    RUN.qids.forEach(id => { const c = x.sel[id] == null ? -1 : x.sel[id]; RUN.ans[id] = { c, ok: c === Q[id].q.a, ms: Math.round(x.tq[id] || 0) }; });
    RUN.idx = RUN.qids.length; finishRun(); awake(false);
  }

  /* ---------- Horloge ---------- */
  const left = ms => { const e = $('#exleft'); if (e) e.textContent = Math.max(0, Math.ceil(ms / 1000)); };
  function tick() {
    if (!on() || UI.screen !== 'run') { awake(false); return; }
    const x = X(), now = Date.now(), gap = now - (x.ts || now), dt = Math.min(2000, gap); x.ts = now;
    RUN.t0 += gap - dt;                                          /* appareil en veille : ce temps ne compte pas */
    if (x.paused) { RUN.t0 += dt; awake(false); return; }
    awake(true);
    if (x.inter) { left(x.inter.until - now); if (now >= x.inter.until) go2(); return; }
    const b = B(), ph = x.ph;
    if (b.sec === 'L') {
      if (!ph) return; left(ph.until - now); if (now < ph.until) return;
      if (ph.k === 'prep') listen(); else if (ph.k === 'audio' && !ph.synth) listen(true); else if (ph.k === 'rep') slot(ph.w + 1); else { Voice.stop(); x.tok++; slot(0); }
      return;
    }
    x.used[b.k] = (x.used[b.k] || 0) + dt; const P = pagesOf(b.ids)[x.pg]; if (!x.grid) P.forEach(id => { x.tq[id] = (x.tq[id] || 0) + dt / P.length; });
    const c = $('#exclock'); if (c) { const l = b.lim - x.used[b.k]; c.textContent = fmtClock(l); c.classList.toggle('low', l < 3e5); }
    if (x.used[b.k] >= b.lim) close(true);
  }
  setInterval(tick, 250);
  /* L'écran ne s'éteint pas pendant l'examen (une veille l'arrêterait en plein audio) */
  let lock = null, asked = 0;
  function awake(v) {
    if (!v) { if (lock) { try { lock.release(); } catch (e) { } lock = null; } return; }
    if (lock || !navigator.wakeLock || Date.now() - asked < 20000) return; asked = Date.now();
    navigator.wakeLock.request('screen').then(l => { lock = l; l.addEventListener('release', () => { lock = null; asked = 0; }); }).catch(() => { });
  }
  document.addEventListener('visibilitychange', () => {
    if (!on() || UI.screen !== 'run' || document.visibilityState === 'visible') return;
    const x = X(); if (!x.paused) { x.paused = true; x.tok = (x.tok || 0) + 1; Voice.stop(); } keep(); render();
  });

  /* ---------- Écrans ---------- */
  const flagIc = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 21V4M6 5h11l-2.500 4L17 13H6"/></svg>';
  const gridIc = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></svg>';
  const span = ids => ids.length > 1 ? `Questions ${num(ids[0])} à ${num(ids[ids.length - 1])}` : `Question ${num(ids[0])}`;
  const total = () => X().fmt === 'msa' ? 90 : RUN.qids.length;
  const count = () => { const b = B(); return b.ids.filter(id => X().sel[id] != null).length + '/' + b.ids.length; };
  const SHORT = { 5: 'Phrases', 6: 'Textes', 7: 'Lecture' };
  function head(p, ids, pct, clock, extra) {
    return `<header class="r-head"><button type="button" class="r-back" data-act="quit" aria-label="Mettre l'examen en pause">${ICON.back}</button>
      <div class="r-ttl"><strong>Part ${p} · ${SHORT[p] || esc(PART[p].fr)}</strong><span>${span(ids)} / ${total()}</span></div>${extra || ''}</header>
      <div class="r-prog"><div class="bar" role="progressbar" aria-label="Avancement" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div><span class="r-clock num" id="exclock">${clock}</span></div>`;
  }
  const longO = u => u.qs.some(q => q.o.some(o => o.length > 40));
  function opts(id, letters) {
    const q = Q[id].q, s = X().sel[id], two = !letters && Q[id].u.p > 4 && q.o.every(o => o.length <= 16);
    return `<div class="opts r-opts${letters ? ' r-letters n' + q.o.length : two ? ' two' : ''}">${q.o.map((o, k) => `<button type="button" class="opt r-opt${s === k ? ' sel' : ''}" data-act="expick" data-q="${id}" data-k="${k}" aria-pressed="${s === k}"${letters ? ` aria-label="Réponse ${LETTERS[k]}"` : ''}>${optInner(k, letters ? null : esc(o))}</button>`).join('')}</div>`;
  }
  const sect = (id, stem, flag) => `<section class="r-q" id="q-${num(id)}" data-qs="${id}"><div class="ex-stem"><p class="stem r-stem"><span class="r-num num">${num(id)}.</span>${stem}</p>${flag ? `<button type="button" class="ex-flag${X().flag[id] ? ' on' : ''}" data-act="exflag" data-q="${id}" aria-pressed="${!!X().flag[id]}" aria-label="Marquer la question ${num(id)} pour la revoir">${flagIc}</button>` : ''}</div>${opts(id)}</section>`;
  const en = t => `<span lang="en">${esc(t)}</span>`;
  const NOTE = { 1: 'Tu entends quatre phrases, une seule fois. Choisis celle qui décrit la photo.', 2: "Rien n'est écrit : une question, puis trois réponses.", 3: 'Au vrai test, une voix lit les consignes. Profites-en pour lire les trois questions.', 4: "Un seul interlocuteur. Lis les trois questions avant l'audio." };
  function dock() {
    const x = X(), u = unitsOf(B().ids)[x.u], ph = x.ph || {}, cd = c => `<span class="ex-cd num${c}" id="exleft">${Math.max(0, Math.ceil(((ph.until || 0) - Date.now()) / 1000))}</span>`;
    if (ph.k === 'prep') return cd('') + `<span class="r-astat"><b>L'audio démarre tout seul</b><small>${u.p <= 2 ? 'une seule écoute' : 'lis les questions en attendant'}</small></span>`;
    if (ph.k === 'rep') return cd(' hot') + `<span class="r-astat"><b>${u.p <= 2 ? 'Réponds maintenant' : 'Question ' + num(ph.q)}</b><small>la suite arrive toute seule</small></span>`;
    if (ph.k === 'lire') return cd('') + `<span class="r-astat"><b>Lis le texte</b><small>aucune voix sur cet appareil</small></span>`;
    return `<span class="r-wait" aria-hidden="true">${ICON.tToeic}</span><span class="r-astat"><b>Écoute</b><small>une seule fois · tu peux déjà répondre</small></span>${R_EQ}`;
  }
  /* met à jour le bas de l'écran et la question en cours sans tout redessiner : un toucher ne se perd pas */
  function paint() {
    const d = $('#exdock'), ph = X().ph; if (!d) { render(); return; }
    d.innerHTML = dock(); nbspIn(d); d.classList.toggle('on', ph.k === 'audio'); const c = $('#exprep'); if (c) c.hidden = ph.k !== 'prep';
    document.querySelectorAll('[data-qs]').forEach(e => e.classList.toggle('ex-now', ph.k === 'rep' && e.dataset.qs === ph.q));
  }
  function photo(u) {
    const src = photoSrc(u);
    return src ? `<figure class="pic r-photo"><img class="r-photo-img" src="${esc(src)}" alt="Photo de la question" decoding="async">${u.svg ? `<span class="r-photo-fb" role="img" aria-label="Dessin de la question">${u.svg}</span>` : ''}</figure>` : u.svg ? `<figure class="pic">${u.svg}</figure>` : `<p class="r-inst">${esc(u.scene)}</p>`;
  }
  function viewL() {
    const x = X(), L = unitsOf(B().ids), u = L[x.u], ids = unitQids(u), ph = x.ph, rest = Math.max(1, Math.round(secs(L.slice(x.u)) / 60));
    const text = x.mute === u.id ? `<div class="doc r-novoice" lang="en"><h4 lang="fr">Pas de voix sur cet appareil · texte de l'audio</h4>${u.p <= 2 ? (u.p === 2 ? esc(u.qs[0].q) + '<br>' : '') + u.qs[0].o.map((o, k) => `(${LETTERS[k]}) ${esc(o)}`).join('<br>') : transcript(u)}</div>` : '';
    return `<div class="col r-run ex">${head(u.p, ids, Math.round(x.u / L.length * 100), `encore ≈ ${rest} min`)}
      ${ph && ph.k === 'prep' && ph.note ? `<div class="ex-prep" id="exprep"><strong>Part ${u.p}</strong><span>${NOTE[u.p]}</span></div>` : ''}
      ${u.p === 1 ? photo(u) : ''}${u.graphic ? `<figure class="graphic" lang="en">${u.graphic}</figure>` : ''}${text}
      ${u.p <= 2 ? `<section class="r-q" data-qs="${ids[0]}"><p class="r-inst">${u.p === 1 ? 'Quelle phrase décrit la photo ?' : 'Quelle est la meilleure réponse ?'}</p>${opts(ids[0], true)}</section>` : ids.map(id => sect(id, `<span lang="en">${esc(Q[id].q.q)}</span>`)).join('')}
      <div class="fab r-dock"><div class="r-audio${ph && ph.k === 'audio' ? ' on' : ''}" id="exdock">${dock()}</div></div></div>`;
  }
  function viewR() {
    const x = X(), b = B(), P = pagesOf(b.ids), ids = P[x.pg], u = Q[ids[0]].u, n = b.ids.filter(id => x.sel[id] != null).length, lg = u.p === 6 && u.qs.map(q => q.o.some(o => o.length > 40));
    const doc = u.p === 6 ? `<div class="doc r-doc" lang="en">${u.title ? `<h4 lang="fr">${esc(u.title)}</h4>` : ''}${esc(u.text).replace(/\[(\d)\]/g, (m, k) => { const id = u.id + '#' + (k - 1), s = x.sel[id]; return `<span class="blank" data-bl="${id}">${s != null && !lg[k - 1] ? esc(u.qs[k - 1].o[s]) : '— ' + num(id) + ' —'}</span>`; })}</div>` : u.p === 7 ? renderPassage(u, ids[0]) : '';
    const last = x.pg === P.length - 1;
    return `<div class="col r-run ex">${head(u.p, ids, Math.round(n / b.ids.length * 100), fmtClock(b.lim - (x.used[b.k] || 0)), `<button type="button" class="ex-grid" data-act="exgrid" aria-label="Toutes les questions">${gridIc}<span class="num" id="exn">${count()}</span></button>`)}
      ${doc ? `<div class="col" id="p7t">${doc}</div>` : ''}<span class="r-sub" id="p7q">${u.p === 5 ? 'Complète chaque phrase' : u.p === 6 ? 'Complète chaque blanc' : ids.length > 1 ? `Les ${ids.length} questions` : 'La question'}</span>
      ${ids.map(id => sect(id, u.p === 6 ? (lg[Q[id].i] ? 'Choisis la phrase' : 'Choisis le mot') : en(Q[id].q.q), true)).join('')}
      <div class="fab r-dock"><div class="ex-nav"><button type="button" class="btn line sm" data-act="exgo" data-d="-1" ${x.pg ? '' : 'disabled'} aria-label="Page précédente">${ICON.back}</button>
      ${doc ? `<button type="button" class="btn line sm" data-act="p7go" data-to="p7t">Texte</button><button type="button" class="btn line sm" data-act="p7go" data-to="p7q">Questions</button>` : ''}
      <button type="button" class="btn sm grow" data-act="${last ? 'exgrid' : 'exgo'}" data-d="1">${last ? 'Vérifier' : 'Suivant'}</button></div></div></div>`;
  }
  function viewGrid() {
    const x = X(), b = B(), ps = [...new Set(b.ids.map(id => Q[id].u.p))], blank = b.ids.filter(id => x.sel[id] == null).length, fl = b.ids.filter(id => x.flag[id]).length;
    const what = b.k === 'R1' ? "l'unité 1" : "l'examen";
    return `<div class="col r-run ex"><header class="r-head"><button type="button" class="r-back" data-act="exgrid" aria-label="Revenir aux questions">${ICON.back}</button><div class="r-ttl"><strong>Toutes les questions</strong><span>${blank ? blank + ' sans réponse' : 'Tout est répondu'}${fl ? ` · ${fl} à revoir` : ''}</span></div></header>
      <div class="r-prog"><div class="bar"><i style="width:${Math.round((1 - blank / b.ids.length) * 100)}%"></i></div><span class="r-clock num" id="exclock">${fmtClock(b.lim - (x.used[b.k] || 0))}</span></div>
      ${ps.map(p => `<div class="card"><span class="eyebrow">Part ${p} · ${esc(PART[p].fr)}</span><div class="ex-cells">${b.ids.filter(id => Q[id].u.p === p).map(id => `<button type="button" class="num${x.sel[id] != null ? ' ok' : ''}${x.flag[id] ? ' fl' : ''}" data-act="exjump" data-q="${id}" aria-label="Question ${num(id)}, ${x.sel[id] != null ? 'répondue' : 'sans réponse'}${x.flag[id] ? ', à revoir' : ''}">${num(id)}</button>`).join('')}</div></div>`).join('')}
      <div class="ex-leg"><span><i class="ok"></i>répondue</span><span><i></i>sans réponse</span><span><i class="fl"></i>à revoir</span></div>
      ${blank ? `<div class="card kraft"><b>Réponds partout avant de finir.</b><span class="h-txt">Au TOEIC, une mauvaise réponse ne retire aucun point. Une case vide n'a aucune chance.</span></div>` : ''}
      ${x.ask ? `<div class="alert" role="alertdialog" aria-label="Terminer"><div class="col grow" style="gap:10px"><b>Terminer ${what} ?</b><span class="h-txt">${b.k === 'R1' ? 'Tu ne pourras plus revenir sur ces questions.' : "Ton résultat s'affiche juste après."}</span><div class="grid2"><button class="btn sm" data-act="exend">Terminer</button><button class="btn line sm" data-act="exask">Continuer</button></div></div></div>`
        : `<button class="btn" data-act="exgrid">Revenir aux questions</button><button class="btn line" data-act="exask" data-v="1">Terminer ${what}</button>`}</div>`;
  }
  function viewInter() {
    const x = X(), b = B(), n = b.ids.length, m = Math.round((b.lim || 0) / 6e4);
    const T = { L2: ['LISTENING<br>UNITÉ 2', `${n} questions. Leur difficulté dépend de tes premières réponses.`], R: ['READING', `${n} questions en ${m} minutes. Tu avances librement : saute une question difficile, marque-la et reviens-y.`], R1: ['READING<br>UNITÉ 1', `${n} questions en ${m} minutes. Dans cette unité, tu peux revenir en arrière.`], R2: ['READING<br>UNITÉ 2', `${n} questions en ${m} minutes. L'unité 1 est fermée.`] }[b.k];
    return `<div class="col m-step ex"><span class="stampx ink r m-ok">${b.k[1] === '2' ? 'Unité 1 terminée' : 'Listening terminé'}</span><h1 class="h1">${T[0]}</h1><p class="m-res">${T[1]}</p>
      <p class="h-txt">Départ dans <b class="num" id="exleft">${Math.max(0, Math.ceil((x.inter.until - Date.now()) / 1000))}</b> s</p><button class="btn" data-act="exnow">Commencer</button><button class="btn ghost" data-act="quit">Mettre en pause</button></div>`;
  }
  const viewPause = () => X().nosound ? `<div class="col m-step ex"><span class="stampx r m-ok">En pause</span><h1 class="h1">LE SON N'EST PAS PARTI</h1><p class="m-res">Monte le volume, vérifie tes écouteurs et ta connexion, puis touche Reprendre. L'extrait repartira du début.</p><button class="btn" data-act="excont">Reprendre</button><button class="btn ghost" data-act="quit">Continuer plus tard</button></div>` : `<div class="col m-step ex"><span class="stampx r m-ok">En pause</span><h1 class="h1">EXAMEN EN PAUSE</h1><p class="m-res">Le chrono est arrêté. ${X().inter ? '' : B().sec === 'L' ? "L'extrait en cours repartira du début." : 'Tu reprends à la même page.'}</p><button class="btn" data-act="excont">Reprendre</button><button class="btn ghost" data-act="quit">Continuer plus tard</button></div>`;
  window.viewExam = () => { const x = X(); return x.paused ? viewPause() : x.inter ? viewInter() : B().sec === 'L' ? viewL() : x.grid ? viewGrid() : viewR(); };

  /* Débriefing : le temps passé par partie du Reading, là où l'examen se joue */
  function timeCard(R) {
    const ids = R.qids.filter(id => secOf(id) === 'R');
    const row = p => { const L = ids.filter(id => Q[id].u.p === p); if (!L.length) return ''; const t = L.reduce((s, id) => s + (R.ans[id] ? R.ans[id].ms : 0), 0), v = L.filter(id => !R.ans[id] || R.ans[id].c < 0).length;
      return `<div class="t-hrow"><span class="grow">Part ${p} · ${L.length} questions${v ? `<br><small class="ex-miss">${v} sans réponse</small>` : ''}</span><span class="ex-rep num">repère ${fmtDur(L.length * benchFor(L[0]))}</span><b class="num">${fmtDur(t)}</b></div>`; };
    return `<div class="card r-tcard"><span class="eyebrow">Ton temps en Reading</span><div class="t-hist">${[5, 6, 7].map(row).join('')}</div><div class="r-tnote">Garde plus de la moitié du temps pour la Part 7. En Listening, le rythme est imposé.</div></div>`;
  }
  /* Débriefing : relire le texte ou réécouter l'extrait d'une question */
  function review(id) {
    const u = Q[id].u;
    if (u.p === 6) return `<div class="doc r-doc" lang="en">${u.title ? `<h4 lang="fr">${esc(u.title)}</h4>` : ''}${esc(u.text).replace(/\[(\d)\]/g, (m, k) => `<b class="blank">${esc(u.qs[k - 1].o[u.qs[k - 1].a])}</b>`)}</div>`;
    if (u.p === 7) return renderPassage(u, id);
    return `${u.p === 1 ? photo(u) : ''}${u.graphic ? `<figure class="graphic" lang="en">${u.graphic}</figure>` : ''}<button type="button" class="btn line sm" data-act="exhear" data-u="${u.id}">${ICON.play} Réécouter</button><div class="doc r-doc" lang="en">${u.p <= 2 ? (u.p === 2 ? esc(u.qs[0].q) + '<br>' : '') + u.qs[0].o.map((o, k) => `(${LETTERS[k]}) ${esc(o)}`).join('<br>') : transcript(u)}</div>`;
  }

  Object.assign(ACT, {
    expick: el => {
      const id = el.dataset.q, k = Number(el.dataset.k), x = X(); if (!on()) return; x.sel[id] = k; x.tap = Date.now();
      el.closest('.opts').querySelectorAll('.opt').forEach(o => { const s = o === el; o.classList.toggle('sel', s); o.setAttribute('aria-pressed', s); });
      const o = Q[id].q.o, bl = document.querySelector(`[data-bl="${id}"]`); if (bl && !o.some(t => t.length > 40)) bl.textContent = o[k];
      const n = $('#exn'); if (n) n.textContent = count(); keep();
    },
    exflag: el => { const id = el.dataset.q, x = X(); if (x.flag[id]) delete x.flag[id]; else x.flag[id] = 1; const f = !!x.flag[id]; el.classList.toggle('on', f); el.setAttribute('aria-pressed', f); if (f && !x.told) { x.told = 1; toast('Question marquée : elle porte un point rouge dans la grille.'); } keep(); },
    exgo: el => { const x = X(); x.pg = clamp(x.pg + Number(el.dataset.d), 0, pagesOf(B().ids).length - 1); keep(); render(); window.scrollTo(0, 0); },
    exgrid: () => { const x = X(); x.grid = !x.grid; x.ask = false; render(); window.scrollTo(0, 0); },
    exjump: el => { const x = X(), id = el.dataset.q; x.pg = pagesOf(B().ids).findIndex(p => p.includes(id)); x.grid = false; keep(); render(); const e = document.getElementById('q-' + num(id)); if (e && Q[id].u.p === 5) e.scrollIntoView({ block: 'center' }); else window.scrollTo(0, 0); },
    exask: el => { X().ask = !!el.dataset.v; render(); if (X().ask) window.scrollTo(0, document.documentElement.scrollHeight); },
    exend: () => close(),
    exnow: () => go2(),
    excont: () => { const x = X(); x.paused = x.nosound = false; x.ts = Date.now(); if (x.inter) between(); else if (B().sec === 'L') begin(x.u, 6); else render(); },
    exsee: el => { const id = el.dataset.q, d = document.createElement('div'); d.className = 'col ex-see'; d.innerHTML = review(id); nbspIn(d); el.replaceWith(d); },
    exfilt: el => { const c = el.closest('.r-qcard'), ko = !!el.dataset.v; c.querySelector('.list').classList.toggle('ex-ko', ko); c.querySelectorAll('.ex-filt .chip').forEach(b => { const s = b === el; b.classList.toggle('on', s); b.setAttribute('aria-pressed', s); }); },
    exhear: el => { const u = BANK.units.find(v => v.id === el.dataset.u); if (Voice.playing) { Voice.stop(); return; } if (audioOf(u)) Voice.playFiles([audioOf(u)], null, null, audioLines(u)); else Voice.play(audioLines(u)); }
  });
  window.GBOTExam = { launch, resume, keep, unitsOf, pagesOf, stage, secs, tick, X, B, MIN, MSA };
})();
