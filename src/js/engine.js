/* ===== Moteur de questions : estimation du score, choix des items, déroulé, correction ===== */
const DIFF_B = [0, 150, 235, 315, 390, 450];  // niveau de section (sur 495) où un item de difficulté d est réussi ~1 fois sur 2 hors hasard
function nopt(qid) { return Q[qid].q.o.length; }
function pCorrect(theta, d, n) { const c = 1 / (n || 4); return c + (1 - c) / (1 + Math.exp(-(theta - DIFF_B[d]) / 45)); }
function secOf(qid) { return PART[Q[qid].u.p].s; }
function lvlFor(theta) {
  if (theta == null) return 2;
  let best = 1, bd = 1e9;
  for (let d = 1; d <= 5; d++) { const g = Math.abs(pCorrect(theta, d, 4) - 0.68); if (g < bd) { bd = g; best = d; } }
  return best;
}
function totalEst() { return (S.est.L != null && S.est.R != null) ? r5(S.est.L) + r5(S.est.R) : null; }
/* Marge d'erreur du score total (80 %) : chaque section a son écart-type ; il ne descend pas sous 30 points
   tant que les difficultés des questions n'ont pas été étalonnées sur de vrais candidats. */
const SD_FLOOR = 30;
function estPm() { const a = (S.sd && S.sd.L) || 110, b = (S.sd && S.sd.R) || 110; return r5(1.28 * Math.sqrt(a * a + b * b)); }
function estMeasured() { return !(S.placement && S.placement.skipped) || (S.mocks && S.mocks.length > 0) || (S.official && S.official.length > 0); }
function estLabel() { const e = totalEst(); if (e == null) return ''; return estMeasured() ? `${e} ± ${estPm()}` : `≈ ${e} · non mesuré`; }
function partAcc(p) { const x = S.parts[p]; return x.n >= 4 ? x.c / x.n : null; }

/* Enregistre une réponse (stats, révision des erreurs, estimation).
   Seule la PREMIÈRE réponse à une question compte dans l'estimation et dans les statistiques par partie :
   une question déjà vue ne dit plus rien du niveau (contrôle du 23/12 : +40 points en un mois sans progrès).
   Une réponse donnée après avoir fait traduire un mot ou une phrase (RUN.aide, js/mot.js) n'y compte pas non plus. */
const K_FAST = 40;   // les premières réponses comptent davantage quand le départ est déclaré et non mesuré
function recordAnswer(qid, ok, ms, K, skipped) {
  const u = Q[qid].u, p = u.p;
  const s = S.seen[qid] || [0, 0, '']; const fresh = !s[0] && !(RUN && RUN.aide && RUN.aide[qid]);
  if (fresh) { S.parts[p].n++; if (ok) S.parts[p].c++; S.parts[p].ms += ms; s[3] = ok ? 1 : 0; }
  s[0]++; if (ok) s[1]++; s[2] = dayStr(); S.seen[qid] = s;
  const sec = PART[p].s;
  if (K && fresh && S.est[sec] != null) {
    const n = nopt(qid), pr = pCorrect(S.est[sec], u.d, n);
    /* « Je ne sais pas » vaut une réponse au hasard : ne pas deviner ne doit pas faire baisser l'estimation */
    const got = ok ? 1 : skipped ? 1 / n : 0;
    const k = K * (!estMeasured() && (S.nEst || 0) < K_FAST ? 1.8 : 1);
    S.est[sec] = clamp(S.est[sec] + k * (got - pr), 5, 495); S.nEst = (S.nEst || 0) + 1;
    if (S.sd && S.sd[sec] != null) S.sd[sec] = Math.max(SD_FLOOR, S.sd[sec] * 0.996);
  }
  const t = dayStr(); const dd = S.days[t] || (S.days[t] = { sets: 0, q: 0, c: 0 }); dd.q++; if (ok) dd.c++;
}
function snapshotHist() {
  const t = dayStr(); if (S.est.L == null) return;
  const last = S.hist[S.hist.length - 1];
  const row = { d: t, L: r5(S.est.L), R: r5(S.est.R) };
  if (last && last.d === t) S.hist[S.hist.length - 1] = row; else S.hist.push(row);
  if (S.hist.length > 400) S.hist.shift();
}

/* Choix d'une unité dans une partie : jamais vue et proche de la difficulté visée. Plutôt que de monter trop haut, une unité ratée
   il y a au moins RETEST jours peut revenir (elle ne compte pas dans l'estimation). Une question réussie ne revient que s'il ne reste rien. */
const RETEST = 14;
function unitCost(u, dT) {
  const t = dayStr(); let seen = 0, failed = 0, recent = 0;
  unitQids(u).forEach(id => { const s = S.seen[id]; if (s && s[0]) { seen++; if (s[1] < s[0]) failed++; if (s[2] && daysBetween(s[2], t) < RETEST) recent = 1; } });
  const up = Math.max(0, u.d - dT), down = Math.max(0, dT - u.d);
  return up * 2 + (up > 1 ? 1.5 : 0) + down * 1.6 + (!seen ? 0 : failed && !recent ? 3 : 100);
}
function pickUnit(part, dT, used) {
  let best = null, bs = 1e9;
  for (const u of BANK.units) {
    if (u.p !== part || used.has(u.id) || u.mock) continue;
    const c = unitCost(u, dT) + Math.random() * 1.2;
    if (c < bs) { bs = c; best = u; }
  }
  return best;
}
/* Composition d'une série : quota par section ; parties pondérées par leur poids à l'examen, les points faibles,
   et ce qu'il leur reste à la portée de l'élève */
function buildSet(n, sections, opts = {}) {
  const used = new Set(opts.exclude || []);
  const out = [];
  const secs = sections.length ? sections : ['L', 'R'];
  const quota = {}; secs.forEach((s, i) => { quota[s] = Math.round(n / secs.length) + (i === 0 ? n - Math.round(n / secs.length) * secs.length : 0); });
  for (const sec of secs) {
    const parts = Object.keys(PART).map(Number).filter(p => PART[p].s === sec && (!opts.parts || opts.parts.includes(p)));
    let got = 0, guard = 0;
    while (got < quota[sec] && parts.length && guard++ < 60) {
      let dT = lvlFor(S.est[sec]); if (Math.random() < .3) dT = clamp(dT + (Math.random() < .5 ? -1 : 1), 1, 5);
      const best = {}; parts.forEach(p => { best[p] = pickUnit(p, dT, used); });
      parts.slice().forEach(p => { if (!best[p]) parts.splice(parts.indexOf(p), 1); }); if (!parts.length) break;
      const w = parts.map(p => { const acc = partAcc(p), weak = acc == null ? 1.2 : 1 + Math.max(0, 0.85 - acc) * 2.5, c = unitCost(best[p], dT); return [p, Math.sqrt(PART[p].n) * weak / (1 + c * c / 4)]; });
      /* partie de la fiche méthode du jour : au moins la moitié des questions de sa section */
      const foc = opts.focus && parts.includes(opts.focus) && got < quota[sec] * 0.5;
      const p = opts.parts && opts.parts.length === 1 ? opts.parts[0] : foc ? opts.focus : pickW(w);
      const u = best[p];
      if (got + u.qs.length > quota[sec] + 2 && got > 0) { used.add(u.id); continue; }
      used.add(u.id);
      unitQids(u).forEach(id => out.push(id)); got += u.qs.length;
    }
  }
  return out.sort((a, b) => Q[a].u.p - Q[b].u.p);
}

/* Rattrapage : au plus n erreurs, en alternant Reading et Listening, d'abord celles qui sont à la portée de l'élève.
   Une place va aux erreurs du dernier examen blanc tant qu'il en reste (S.mockErr) ; les autres viennent de la veille. */
function pickRetry(n) {
  const t = dayStr(), ex = S.mockErrDay && S.mockErrDay < t ? retryFrom(S.mockErr, n) : [], hier = S.retryDay && S.retryDay < t ? retryFrom(S.retry, n) : [];
  const used = new Set(), out = [], add = id => { if (id && out.length < n && !used.has(Q[id].u.id)) { used.add(Q[id].u.id); out.push(id); } };
  add(ex[0]); hier.forEach(add); ex.slice(1).forEach(add);
  if (ex.length) S.mockErr = S.mockErr.filter(id => !out.includes(id));
  return out;
}
function retryFrom(list, n) {
  const by = { R: [], L: [] };
  (list || []).filter(id => Q[id] && S.tests[secOf(id)]).forEach(id => by[secOf(id)].push(id));
  for (const s in by) by[s] = shuffle(by[s]).sort((a, b) => Math.max(0, Q[a].u.d - lvlFor(S.est[s])) - Math.max(0, Q[b].u.d - lvlFor(S.est[s])));
  const out = [], used = new Set();
  for (let k = 0; out.length < n && (by.R.length || by.L.length); k++) {
    const id = by[k % 2 ? 'L' : 'R'].shift();
    if (id && !used.has(Q[id].u.id)) { used.add(Q[id].u.id); out.push(id); }
  }
  return out;
}
/* ===== Questions d'examen de la mission du jour (nombre et partie travaillée : js/mission.js) ===== */
function todaySet() {
  const t = dayStr();
  if (S.today && S.today.date === t) return S.today;
  const secs = ['L', 'R'].filter(s => S.tests[s]);
  const pl = window.missionPlan ? missionPlan() : { exam: 12, focus: 0 };
  const retry = pickRetry(pl.exam >= 12 ? 3 : 2);
  const qids = buildSet(pl.exam - retry.length, secs, { exclude: retry.map(id => Q[id].u.id), focus: pl.focus });
  const all = retry.concat(qids.filter(q => !retry.includes(q))).sort((a, b) => Q[a].u.p - Q[b].u.p);
  S.today = { date: t, retry, qids: all, idx: 0, ans: {}, t0: 0, ms: 0, done: false };
  save();
  return S.today;
}

/* ===== Déroulé générique (Today, entraînement, mini-set de ville, examen blanc) ===== */
let RUN = null;
function startRun(o) {
  RUN = Object.assign({ mode: 'practice', title: 'Entraînement', qids: [], idx: 0, ans: {}, feedback: true, K: 10, ms: 0, retry: [], replay: true }, o);
  RUN.qt = Date.now(); RUN.audioEnd = null; RUN.sel = null;
  if (!RUN.t0) RUN.t0 = Date.now();
  go('run');
  autoAudio();
}
function curQid() { return RUN && RUN.qids[RUN.idx]; }
function isFirstOfGroup(qid) { return Q[qid].i === 0 || RUN.qids[RUN.idx - 1] == null || Q[RUN.qids[RUN.idx - 1]].u !== Q[qid].u; }
function audioLines(u) {
  const [a1, a2] = accentPair();
  if (u.p === 1) return u.qs[0].o.map((o, i) => ({ text: LETTERS[i] + '. ' + o, lang: a1 }));
  if (u.p === 2) return [{ text: u.qs[0].q, lang: a1 }].concat(u.qs[0].o.map((o, i) => ({ text: LETTERS[i] + '. ' + o, lang: a2 })));
  if (u.p === 3) { const spk = {}; let k = 0; return u.conv.map(([who, text]) => { if (!(who in spk)) spk[who] = k++; const n = spk[who]; return { text, lang: n % 2 ? a2 : a1, alt: n >= 2 }; }); }
  if (u.p === 4) return [{ text: u.talk, lang: a1 }];
  return [];
}
function audioRef(u) { const L = audioLines(u); return L.reduce((s, l) => s + l.text.split(/\s+/).length, 0) / 2.4 * 1000; }
let AUDIO_STATE = { qid: null, playing: false, plays: 0 };
function playUnit(qid) {
  const u = Q[qid].u;
  if (!RUN.replay && AUDIO_STATE.qid === u.id && AUDIO_STATE.plays > 0) { toast('Examen blanc : une seule écoute, comme le jour J.'); return; }
  if (AUDIO_STATE.qid !== u.id) AUDIO_STATE = { qid: u.id, playing: false, plays: 0 };
  AUDIO_STATE.playing = true; AUDIO_STATE.plays++;
  renderAudioBtn();
  const onAudioEnd = r => { AUDIO_STATE.playing = false; if (RUN) RUN.audioEnd = Date.now(); if (r === 'none' && !AUDIO_STATE.none) { AUDIO_STATE.none = true; render(); } else renderAudioBtn(); };
  if (window.AUDIO_IDX && AUDIO_IDX.units && AUDIO_IDX.units[u.id]) { const ix = AUDIO_IDX.units[u.id]; Voice.playFiles([typeof ix === 'string' ? ix : 'audio/l/' + u.id + '.mp3'], onAudioEnd, RUN && (RUN.mode === 'mock' || RUN.mode === 'placement') ? 1 : null, audioLines(u)); }   /* examens et test : toujours à la vitesse naturelle */
  else Voice.play(audioLines(u), onAudioEnd);
}
function autoAudio() {
  const qid = curQid(); if (!qid || RUN.x) return;
  const u = Q[qid].u;
  if (PART[u.p].s !== 'L' || !isFirstOfGroup(qid) || RUN.ans[qid]) return;
  if (isGroupPart(u)) { RUN.gp = { uid: u.id, until: Date.now() + PREVIEW_S * u.qs.length * 1000 }; if (UI.screen === 'run') render(); return; }
  setTimeout(() => { if (RUN && UI.screen === 'run' && curQid() === qid) playUnit(qid); }, 250);   /* question déjà quittée : son extrait ne part pas */
}
/* ===== Parts 3 et 4 : lecture préalable, réponses groupées ===== */
const PREVIEW_S = 4;   // secondes de lecture par question avant l'audio (l'examen laisse lire pendant les consignes et les réponses précédentes)
function isGroupPart(u) { return u.p === 3 || u.p === 4; }
/* Unités affichées sur une seule page : Parts 3 et 4 (une écoute) et Part 7 (un texte) */
function isPageUnit(u) { return isGroupPart(u) || u.p === 7; }
function groupIds(u) { return RUN.qids.filter(id => Q[id].u === u); }
function previewLeft() { const g = RUN && RUN.gp; const qid = curQid(); if (!g || !qid || Q[qid].u.id !== g.uid) return 0; return Math.max(0, g.until - Date.now()); }
function startGroupAudio() { const qid = curQid(); if (!qid) return; RUN.gp = null; playUnit(qid); render(); }
setInterval(() => {
  if (!RUN || RUN.done || UI.screen !== 'run' || !RUN.gp) return;
  const left = previewLeft(); const el = $('#prevleft');
  if (left <= 0) { startGroupAudio(); return; }
  if (el) el.textContent = Math.ceil(left / 1000) + ' s';
}, 250);
function answerGroup() {
  const qid = curQid(); const u = Q[qid].u; const ids = groupIds(u);
  const from = (RUN.audioEnd && RUN.audioEnd > RUN.qt) ? RUN.audioEnd : RUN.qt;
  const each = Math.round(Math.max(0, Date.now() - from) / ids.length);
  const sel = RUN.gsel || {};
  ids.forEach(id => { RUN.idx = RUN.qids.indexOf(id); answer(sel[id] != null ? sel[id] : -1, each); });
  RUN.gsel = {};
  if (RUN.feedback) { RUN.idx = RUN.qids.indexOf(ids[0]); render(); }
  else nextQ();
}
function renderAudioBtn() {
  const b = $('#playbtn'); if (!b) return;
  b.classList.toggle('on', AUDIO_STATE.playing);
  b.innerHTML = AUDIO_STATE.playing ? ICON.stop + ' Arrêter' : ICON.play + (AUDIO_STATE.plays ? ' Réécouter' : ' Écouter');
}
function answer(choice, msOver) {
  const qid = curQid(); if (!qid || RUN.ans[qid]) return;
  const q = Q[qid].q;
  const from = (RUN.audioEnd && RUN.audioEnd > RUN.qt) ? RUN.audioEnd : RUN.qt;
  const ms = msOver != null ? msOver : Math.max(0, Date.now() - from);
  const ok = choice === q.a;
  RUN.ans[qid] = { c: choice, ok, ms };
  if (RUN.mode !== 'mock') recordAnswer(qid, ok, ms, RUN.K, choice < 0);
  if (RUN.onAnswer) RUN.onAnswer(qid, ok);
  if (RUN.mode === 'today') { S.today.ans = RUN.ans; }
  save();
}
function nextQ() {
  Voice.stop();
  const cq = curQid();
  if (cq && isPageUnit(Q[cq].u)) { const ids = groupIds(Q[cq].u); RUN.idx = Math.max(RUN.idx, RUN.qids.indexOf(ids[ids.length - 1])); }
  RUN.idx++; RUN.sel = null; RUN.gsel = {}; RUN.gp = null;
  if (RUN.mode === 'today') { S.today.idx = RUN.idx; save(); }   /* sans quoi une fermeture faisait revenir à la question précédente */
  if (RUN.idx >= RUN.qids.length) { finishRun(); return; }
  RUN.qt = Date.now(); RUN.audioEnd = null;
  render(); window.scrollTo(0, 0);
  autoAudio();
}
function finishRun() {
  RUN.ms = Date.now() - RUN.t0; RUN.done = true;
  const wrong = RUN.qids.filter(id => RUN.ans[id] && !RUN.ans[id].ok);
  if (RUN.mode === 'today') {
    S.today.done = true; S.today.ms = RUN.ms; S.today.idx = RUN.idx;
    S.retry = wrong; S.retryDay = dayStr();
    snapshotHist();   /* la journée (ville, série) est validée par complete(), js/mission.js */
  }
  const handled = RUN.onDone ? RUN.onDone(RUN) : null;
  save();
  if (handled !== 'handled') go('summary');
}

/* ===== Rendu d'une question (V4 « dossier de campagne ») ===== */
/* Affichage seulement : en-tête de série, fiche du graphique, options en un toucher, correction, bandeau de lecture préalable, barre du bas.
   Classes préfixées .r- (css/v4-run.css) ; illustrations et graphiques dans css/pic.css. */
function qCount() {
  const u = Q[curQid()].u;
  if (isPageUnit(u)) { const ids = groupIds(u); const a = RUN.qids.indexOf(ids[0]) + 1, b = RUN.qids.indexOf(ids[ids.length - 1]) + 1; return `Questions ${a} à ${b} / ${RUN.qids.length}`; }
  return `Question ${RUN.idx + 1} / ${RUN.qids.length}`;
}
function qHeader() {
  const qid = curQid(); const u = Q[qid].u;
  const pct = Math.round((RUN.progress ? RUN.progress() : RUN.idx / RUN.qids.length) * 100);
  /* le nom de la partie est déjà en titre : on ne le répète pas quand la série porte ce nom (entraînement « Part 3 · … ») */
  const title = /^Part \d/.test(RUN.title || '') ? '' : esc(RUN.title) + ' · ';
  return `<header class="r-head">
    <button type="button" class="r-back" data-act="quit" aria-label="Quitter">${ICON.back}</button>
    <div class="r-ttl"><strong>Part ${u.p} · ${esc(PART[u.p].name)}</strong><span>${title}${RUN.countLabel ? String(RUN.countLabel()).replace(' · Part ' + u.p, '') : qCount()}</span></div>
  </header>
  <div class="r-prog"><div class="bar" role="progressbar" aria-label="Avancement de la série" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
    <span class="r-clock num" id="clock">${RUN.clock ? RUN.clock() : fmtClock(Date.now() - RUN.t0) + ' · indicatif'}</span></div>
  ${RUN.headExtra ? RUN.headExtra() : ''}`;
}
/* Part 1 : vraie photo si l'unité a un champ img qui est un chemin d'image relatif (ex. img/p1/p1-001.jpg) ; sinon le dessin */
function photoSrc(u) {
  const s = u && u.img;
  return typeof s === 'string' && /^[\w-][\w\-./]*\.(jpe?g|png|webp|avif|gif)$/i.test(s) && s.indexOf('..') < 0 && s.indexOf('//') < 0 ? s : null;
}
document.addEventListener('error', e => {
  const t = e.target; if (!t || !t.classList || !t.classList.contains('r-photo-img')) return;
  const f = t.closest('figure'); if (f) f.classList.add('r-noimg');
}, true);
function renderPassage(u, qid) {
  const i = Q[qid].i;
  if (u.p === 1) {
    const src = photoSrc(u);
    const fig = src ? `<figure class="pic r-photo"><img class="r-photo-img" src="${esc(src)}" alt="${esc(u.scene)}" decoding="async">${u.svg ? `<span class="r-photo-fb" role="img" aria-label="${esc(u.scene)}">${u.svg}</span>` : ''}</figure>`
      : u.svg ? `<figure class="pic" role="img" aria-label="${esc(u.scene)}">${u.svg}</figure>` : '';
    return fig + `<details class="scene"${src || u.svg ? '' : ' open'}><summary>${ICON.photo} <b>Description de la photo</b><span class="r-chev" aria-hidden="true">${ICON.chev}</span></summary><div>${esc(u.scene)}</div></details>`;
  }
  if (u.p === 3 || u.p === 4) return '';
  if (u.p === 6) {
    const html = esc(u.text).replace(/\[(\d)\]/g, (m, n) => {
      const idx = Number(n) - 1; const id = u.id + '#' + idx; const a = RUN.ans[id];
      const fill = a && a.c >= 0 ? esc(u.qs[idx].o[a.c]) : '— ' + n + ' —';
      return `<span class="blank${idx === i ? ' r-cur' : ''}">${fill}</span>`;
    });
    return `<div class="doc r-doc" lang="en">${u.title ? `<h4 lang="fr">${esc(u.title)}</h4>` : ''}${html}</div>`;
  }
  if (u.p === 7) {
    const names = u.docs.map(d => docName(d.h));
    const intro = `<p class="r-intro" lang="en">Questions refer to the following ${names.length === 1 ? names[0] : names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1]}.</p>`;
    return intro + u.docs.map(d => `<div class="doc r-doc" lang="en">${u.docs.length > 1 ? `<h4>${esc(docName(d.h).replace(/^./, c => c.toUpperCase()))}</h4>` : ''}${esc(d.t)}</div>`).join('');
  }
  return '';
}
/* Part 7 : le type de document est annoncé en anglais, comme dans le livret ETS (« Questions refer to the following e-mail. ») */
const DOC_EN = { 'messagerie instantanée': 'text-message chain', 'échange de sms': 'text-message chain', 'chat en ligne': 'online chat discussion', 'avis aux locataires': 'notice', 'avis public': 'notice', 'avis interne': 'notice', 'avis aux clients': 'notice', 'avis affiché': 'notice', 'annonce': 'notice', 'avis du service informatique': 'notice', 'avis de la compagnie aérienne': 'notice',
  'e-mail': 'e-mail', 'e-mail de confirmation': 'e-mail', 'e-mail de convocation': 'e-mail', 'e-mail de réclamation': 'e-mail', 'e-mail de commande': 'e-mail', 'réponse par e-mail': 'e-mail', 'réponse': 'e-mail', 'réponse du magasin': 'e-mail', 'réponse du fournisseur': 'e-mail',
  'publicité': 'advertisement', 'facture': 'invoice', 'article de presse': 'article', 'article': 'article', "offre d'emploi": 'job advertisement', "annonce d'emploi": 'job advertisement', 'programme': 'schedule', 'programme de conférence': 'program', 'itinéraire': 'itinerary',
  'lettre': 'letter', 'lettre de candidature': 'letter', 'lettre au rédacteur': 'letter to the editor', 'avis client': 'customer review', 'note interne': 'memo', 'formulaire rempli': 'form', 'communiqué de presse': 'press release', 'page web': 'Web page', 'note de frais': 'expense report', "fiche d'information": 'information sheet', 'dépliant': 'brochure' };
function docName(h) { const k = (h || '').toLowerCase().trim(); return DOC_EN[k] || (/^[\x00-\x7F]+$/.test(h || '') && h ? h : 'document'); }
function optLabel(u, q, i, revealed) {
  if ((u.p === 1 || u.p === 2) && !revealed) return `(${LETTERS[i]})`;
  return `(${LETTERS[i]}) ${esc(q.o[i])}`;
}
/* Contenu d'une option : lettre en évidence, texte, et en correction icône + mention (jamais la couleur seule) */
function optInner(k, text, st, mine) {
  const tag = st === 'ok' ? (mine ? 'Ta réponse · juste' : 'Bonne réponse') : st === 'ko' ? 'Ta réponse' : '';
  const mk = st === 'ok' ? ICON.check : st === 'ko' ? ICON.cross : '';
  return `<span class="r-let">${LETTERS[k]}</span>${text != null ? `<span class="r-txt" lang="en">${text}</span>` : ''}${mk ? `<span class="r-mk">${mk}</span>` : ''}${tag ? `<span class="r-tag">${tag}</span>` : ''}`;
}
function optState(show, k, q, a) { return !show ? null : k === q.a ? 'ok' : a && k === a.c ? 'ko' : null; }
function transcript(u) {
  if (u.p === 1) return '';
  if (u.p === 2) return `<b>Question :</b> ${esc(u.qs[0].q)}`;
  if (u.p === 3) return u.conv.map(([w, t]) => `<b>${esc(w)} :</b> ${esc(t)}`).join('<br>');
  if (u.p === 4) return esc(u.talk);
  return '';
}
/* Phrase utile : l'app la connaît quand l'explication cite l'audio entre « » (ou en gras) et que la citation se retrouve dans la transcription */
function normTxt(s) { return String(s || '').replace(/<[^>]+>/g, ' ').toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
function keyQuotes(x) {
  const src = String(x || '');
  const raw = [...src.matchAll(/«\s*([^»]+?)\s*»/g)].map(m => m[1]).concat([...src.matchAll(/<b>([^<]+)<\/b>/g)].map(m => m[1]));
  return raw.flatMap(s => s.split(/\.\.\.|…/)).map(normTxt).filter(s => s.length >= 10 && s.split(' ').length >= 3);
}
function trLines(u) {
  if (u.p === 3) return u.conv.map(([w, t]) => ({ w, t }));
  if (u.p === 4) return Mot.coupe(u.talk, 1).map(t => ({ t }));   /* phrases entières : « 8 a.m. » ne coupe pas (js/mot.js) */
  if (u.p === 2) return [{ w: 'Question', t: u.qs[0].q }];
  return [];
}
function transcriptBlock(u, ids) {
  const lines = trLines(u); if (!lines.length) return '';
  const keys = lines.map(() => []);
  (ids || []).forEach(id => {
    const qs = keyQuotes(Q[id].q.x); if (!qs.length) return;
    lines.forEach((l, n) => { const t = normTxt(l.t); if (qs.some(s => t.includes(s)) && !keys[n].includes(id)) keys[n].push(id); });
  });
  const any = keys.some(k => k.length);
  const ref = k => k.length ? `<span class="r-qref">Q${k.map(id => RUN.qids.indexOf(id) + 1).join(' · Q')}</span>` : '';
  const body = u.p === 4
    ? `<p>${lines.map((l, n) => keys[n].length ? `<mark class="hl r-key">${esc(l.t)}</mark>${ref(keys[n])}` : esc(l.t)).join(' ')}</p>`
    : lines.map((l, n) => `<p${keys[n].length ? ' class="r-keyl"' : ''}>${keys[n].length ? '<mark class="hl r-key">' : ''}<b>${esc(l.w)}:</b> ${esc(l.t)}${keys[n].length ? '</mark>' + ref(keys[n]) : ''}</p>`).join('');
  return `<section class="r-trans"><span class="eyebrow">Transcription${any ? (keys.filter(k => k.length).length > 1 ? ' · phrases clés surlignées' : ' · phrase clé surlignée') : ''}</span><div class="r-lines" lang="en">${body}</div></section>`;
}
function benchFor(qid) { return PART[Q[qid].u.p].bench * 1000; }
function timeLine(qid, ms) {
  const u = Q[qid].u, p = u.p, b = benchFor(qid), L = PART[p].s === 'L';
  const slow = ms > b * 1.4;
  return `<p class="r-time">${ICON.clock}<span>Ton temps${L ? ' de réflexion' : ''} : <b class="num">${fmtSec(ms)}</b> · repère examen ≈ ${fmtSec(b)}${slow ? ' · <b class="r-slow">à accélérer</b>' : ''}${diffLabel(u, true)}</span></p>`;
}
function explBlock(qid, noTranscript) {
  const { u, q } = Q[qid]; const a = RUN.ans[qid];
  const good = `(${LETTERS[q.a]}) <span lang="en">${esc(q.o[q.a])}</span>`;
  const stamp = a.ok ? '<span class="stampx ok r-verd">Juste</span>' : a.c < 0 ? '<span class="stampx ink r-verd">Sans réponse</span>' : '<span class="stampx r-verd">Faux</span>';
  return `<div class="r-expl" role="status">${stamp}
    ${a.ok ? '' : `<p class="r-good">${ICON.check}<span>Bonne réponse : <b>${good}</b></span></p>`}
    ${q.x ? `<p class="r-x">${q.x}</p>` : ''}
    ${q.t ? `<p class="r-trap"><span class="r-trapk">Le piège ici</span> ${q.t}</p>` : ''}
    ${timeLine(qid, a.ms)}</div>
  ${(() => { const h = hooks('expl', qid); return h ? `<div class="r-hooks">${h}</div>` : ''; })()}
  ${!noTranscript ? transcriptBlock(u, [qid]) : ''}`;
}
function diffLabel(u, show) { return show && RUN.mode !== 'mock' ? ` · <span class="r-diff num">difficulté ${u.d}/5</span>` : ''; }
function metaRow(retry) { return retry ? '<div class="r-meta"><span class="stampx r-retry">Rattrapage d\'hier</span></div>' : ''; }
/* Barre du bas : lecteur audio (Listening) puis bouton principal */
const R_EQ = '<span class="r-eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>';
function audioDock(title, sub) {
  return `<div class="r-audio"><button type="button" class="play" id="playbtn" data-act="play">${ICON.play} Écouter</button>
    <span class="r-astat"><b>${title}</b><small>${sub}</small></span>${R_EQ}</div>`;
}
function ratePct() { return Math.round(((S.settings && S.settings.rate) || RATE_NAT) / RATE_NAT * 100); }
function rateLabel() { const p = ratePct(); return p === 100 ? 'vitesse naturelle' : 'vitesse ' + p + ' %'; }
/* Parts 3 et 4 : les questions de l'extrait sont toutes affichées, comme dans le livret de l'examen */
function viewGroup() {
  const qid = curQid(); const u = Q[qid].u; const ids = groupIds(u);
  const answered = ids.every(id => RUN.ans[id]);
  const show = RUN.feedback && answered;
  const sel = RUN.gsel || (RUN.gsel = {});
  const left = previewLeft();
  const preview = !answered && left > 0;
  const listening = !answered && !preview && AUDIO_STATE.qid === u.id && AUDIO_STATE.playing;
  const blocks = ids.map(id => {
    const q = Q[id].q; const a = RUN.ans[id];
    const short = q.o.every(o => o.length <= 16);
    const opts = q.o.map((o, k) => {
      const st = optState(show, k, q, a);
      const cls = 'opt r-opt' + (st ? ' ' + st : !show && sel[id] === k ? ' sel' : '');
      return `<button type="button" class="${cls}" data-act="gpick" data-q="${id}" data-k="${k}" ${show || answered ? 'disabled' : ''}>${optInner(k, esc(o), st, a && a.c === k)}</button>`;
    }).join('');
    const gtag = u.graphic && /look at the graphic/i.test(q.q) ? '<span class="r-gtag">Graphique</span>' : '';
    return `<section class="r-q">
      <p class="stem r-stem"><span class="r-num num">${RUN.qids.indexOf(id) + 1}.</span><span lang="en">${gtag}${esc(q.q)}</span></p>
      <div class="opts r-opts${short ? ' two' : ''}${show ? ' r-shown' : ''}">${opts}</div>${show ? explBlock(id, true) : ''}</section>`;
  }).join('');
  const nSel = ids.filter(id => sel[id] != null).length;
  const total = PREVIEW_S * ids.length * 1000;
  const brief = preview ? `<div class="r-brief" role="status">
      <div class="r-brief-h"><strong>Lecture préalable</strong><span class="num" id="prevleft">${Math.ceil(left / 1000)} s</span></div>
      <span class="r-brief-s">Lis les ${ids.length} questions${u.graphic ? ' et le graphique' : ''} avant l'audio : c'est ce que tu feras le jour J.</span>
      <span class="r-brief-bar" aria-hidden="true"><i style="animation-duration:${total}ms;animation-delay:-${Math.max(0, total - left)}ms"></i></span></div>` : '';
  const kind = u.p === 3 ? 'Conversation' : 'Exposé';
  const audio = preview
    ? `<div class="r-audio"><span class="r-wait" aria-hidden="true">${ICON.tToeic}</span><span class="r-astat"><b>L'audio démarre tout seul</b><small>${RUN.replay ? rateLabel() : 'une seule écoute · ' + rateLabel()}</small></span><button type="button" class="btn line sm r-now" data-act="gstart">${ICON.play} Écouter</button></div>`
    : audioDock(kind, show ? 'réécoute possible' : listening ? 'écoute en cours · tu peux déjà répondre' : `réponds aux ${ids.length} questions`);
  const noVoice = AUDIO_STATE.none && AUDIO_STATE.qid === u.id && !show ? `<div class="doc r-novoice" lang="en"><h4 lang="fr">Pas de voix sur cet appareil · texte de l'audio</h4>${transcript(u)}</div>` : '';
  let foot;
  if (show) foot = `<button class="btn" data-act="next">${RUN.qids.indexOf(ids[ids.length - 1]) === RUN.qids.length - 1 ? 'Voir la correction' : 'Question suivante'}</button>`;
  else if (RUN.feedback) foot = `<button class="btn ghost" data-act="gvalidate">${nSel ? 'Je ne sais pas pour les autres' : 'Je ne sais pas'}</button>`;
  else foot = `<button class="btn" data-act="gvalidate">${nSel === ids.length ? 'Valider mes réponses' : `Valider · ${nSel} / ${ids.length} répondue${nSel > 1 ? 's' : ''}`}</button>`;
  return `<div class="col r-run">${qHeader()}
  ${brief}
  ${metaRow(RUN.retry && ids.some(id => RUN.retry.includes(id)))}
  ${u.graphic ? `<figure class="graphic" lang="en">${u.graphic}</figure>` : ''}
  ${noVoice}
  ${blocks}
  ${show ? transcriptBlock(u, ids) : ''}
  <div class="fab r-dock">${audio}<div class="r-foot">${foot}</div></div></div>`;
}
function viewRun() {
  if (RUN.x) return viewExam();   /* examen blanc : js/exam.js */
  const qid = curQid(); const { u, i, q } = Q[qid];
  if (isGroupPart(u)) return viewGroup();
  if (u.p === 7) return viewPage7();
  const a = RUN.ans[qid]; const L = PART[u.p].s === 'L';
  const show = RUN.feedback && a;
  const revealed = show;
  const lettersOnly = (u.p === 1 || u.p === 2) && !revealed;
  const twoCol = (u.p === 5 && q.o.every(o => o.length < 18));
  const isRetry = RUN.retry && RUN.retry.includes(qid);
  const opts = q.o.map((o, k) => {
    const st = optState(show, k, q, a);
    const cls = 'opt r-opt' + (st ? ' ' + st : !show && RUN.sel === k ? ' sel' : '');
    return `<button type="button" class="${cls}" data-act="pick" data-k="${k}" ${show ? 'disabled' : ''}${lettersOnly ? ` aria-label="Réponse ${LETTERS[k]}"` : ''}>${optInner(k, lettersOnly ? null : esc(o), st, a && a.c === k)}</button>`;
  }).join('');
  const groupInfo = u.qs.length > 1 ? ` · question ${i + 1} sur ${u.qs.length}` : '';
  const stem = (u.p === 1 || u.p === 2) ? `<p class="r-inst">${u.p === 1 ? 'Écoute les 4 phrases et choisis celle qui décrit le mieux la photo.' : 'Écoute la question puis les 3 réponses. Choisis la réponse la plus logique.'}</p>`
    : (u.p === 6 ? `<p class="r-inst">Choisis ce qui complète le blanc ${i + 1}.</p>` : `<p class="stem r-stem" lang="en">${esc(q.q)}</p>`);
  const audio = L ? audioDock(u.p === 1 ? 'Photo · 4 phrases' : 'Question · 3 réponses', show ? 'réécoute pour vérifier' : 'rien n\'est écrit') : '';
  const noVoice = L && AUDIO_STATE.none && AUDIO_STATE.qid === u.id && !show
    ? `<div class="doc r-novoice" lang="en"><h4 lang="fr">Pas de voix sur cet appareil · texte de l'audio</h4>${u.p === 1 || u.p === 2 ? (u.p === 2 ? esc(u.qs[0].q) + '<br>' : '') + u.qs[0].o.map((o, k) => `(${LETTERS[k]}) ${esc(o)}`).join('<br>') : transcript(u)}</div>` : '';
  const last = RUN.idx === RUN.qids.length - 1;
  let foot;
  if (RUN.feedback) foot = a ? `<button class="btn" data-act="next">${last ? 'Voir la correction' : 'Question suivante'}</button>` : `<button class="btn ghost" data-act="skip">Je ne sais pas</button>`;
  else foot = `<button class="btn" data-act="validate" ${RUN.sel == null ? 'disabled' : ''}>Valider</button><button class="btn ghost" data-act="skip">Je ne sais pas</button>`;
  return `<div class="col r-run">${qHeader()}
  ${metaRow(isRetry)}
  ${renderPassage(u, qid)}
  ${noVoice}
  ${u.qs.length > 1 && u.p !== 6 ? `<span class="r-sub">${u.p === 7 ? 'Document' : 'Extrait'}${groupInfo}</span>` : ''}
  ${stem}
  <div class="opts r-opts${lettersOnly ? ' r-letters n' + q.o.length : twoCol ? ' two' : ''}${show ? ' r-shown' : ''}">${opts}</div>
  ${show ? explBlock(qid) : ''}
  <div class="fab r-dock">${audio}<div class="r-foot">${foot}</div></div></div>`;
}

/* Part 7 : le texte puis toutes ses questions sur une seule page.
   En entraînement, un toucher = une réponse et la correction s'ouvre sous la question ; au test et à l'examen blanc, on valide la page. */
function viewPage7() {
  const qid = curQid(); const u = Q[qid].u; const ids = groupIds(u);
  const fb = RUN.feedback; const sel = RUN.gsel || (RUN.gsel = {});
  const open = ids.filter(id => !RUN.ans[id]); const done = fb && !open.length;
  const blocks = ids.map(id => {
    const q = Q[id].q, a = RUN.ans[id], show = fb && a;
    const opts = q.o.map((o, k) => {
      const st = optState(show, k, q, a);
      const cls = 'opt r-opt' + (st ? ' ' + st : !show && sel[id] === k ? ' sel' : '');
      return `<button type="button" class="${cls}" data-act="${fb ? 'p7pick' : 'gpick'}" data-q="${id}" data-k="${k}" ${a ? 'disabled' : ''}>${optInner(k, esc(o), st, a && a.c === k)}</button>`;
    }).join('');
    return `<section class="r-q">
      <p class="stem r-stem"><span class="r-num num">${RUN.qids.indexOf(id) + 1}.</span><span lang="en">${esc(q.q)}</span></p>
      <div class="opts r-opts${show ? ' r-shown' : ''}">${opts}</div>
      ${show ? explBlock(id, true) : fb ? `<button type="button" class="r-dk" data-act="p7skip" data-q="${id}">Je ne sais pas</button>` : ''}</section>`;
  }).join('');
  const nSel = ids.filter(id => sel[id] != null).length, n = ids.length;
  const last = RUN.qids.indexOf(ids[n - 1]) === RUN.qids.length - 1;
  const foot = fb ? (done ? `<button class="btn" data-act="next">${last ? 'Voir la correction' : 'Question suivante'}</button>` : '')
    : `<button class="btn" data-act="gvalidate">${nSel === n ? 'Valider mes réponses' : `Valider · ${nSel} / ${n} répondue${nSel > 1 ? 's' : ''}`}</button>`;
  const jump = `<div class="r-jump" role="group" aria-label="Aller au texte ou aux questions"><button type="button" data-act="p7go" data-to="p7t">${ICON.dRead || ''}Texte</button><button type="button" data-act="p7go" data-to="p7q">${ICON.tMission}Questions${fb && !done ? ` <b class="num">${open.length}</b>` : ''}</button></div>`;
  return `<div class="col r-run r-p7">${qHeader()}
  ${metaRow(RUN.retry && ids.some(id => RUN.retry.includes(id)))}
  <p class="r-inst" id="p7t">${n > 1 ? `${n} questions sous le texte` : 'Une question sous le texte'}. Regarde-${n > 1 ? 'les' : 'la'} d'abord : tu sauras quoi chercher.</p>
  ${renderPassage(u, qid)}
  <span class="r-sub" id="p7q">${n > 1 ? `Les ${n} questions` : 'La question'}</span>
  ${blocks}
  <div class="fab r-dock">${jump}${foot ? `<div class="r-foot">${foot}</div>` : ''}</div></div>`;
}

/* ===== Correction de fin de série ===== */
function viewSummary() {
  const R = RUN; const ids = R.qids;
  const n = ids.length, c = ids.filter(id => R.ans[id] && R.ans[id].ok).length;
  const bySec = { L: [0, 0], R: [0, 0] };
  ids.forEach(id => { const s = secOf(id); bySec[s][1]++; if (R.ans[id] && R.ans[id].ok) bySec[s][0]++; });
  const think = ids.reduce((s, id) => s + (R.ans[id] ? R.ans[id].ms : 0), 0);
  const bench = ids.reduce((s, id) => s + benchFor(id), 0);
  const audio = [...new Set(ids.map(id => Q[id].u))].filter(u => PART[u.p].s === 'L').reduce((s, u) => s + audioRef(u), 0);
  const rows = ids.map((id, k) => {
    const { u, q } = Q[id]; const a = R.ans[id];
    const ok = a && a.ok;
    const st = ok ? 'ok' : a && a.c >= 0 ? 'ko' : 'skip';
    return `<details class="r-row ${st}" data-mu="${u.id}"><summary>
      <span class="r-ico" aria-hidden="true">${ok ? ICON.check : ICON.cross}</span>
      <span class="grow"><b>Q${k + 1}</b> · Part ${u.p} · <span class="r-st">${ok ? 'juste' : a && a.c >= 0 ? 'faux' : 'sans réponse'}</span>${R.x && secOf(id) === 'L' ? '' : `<small class="num">${a ? `${fmtSec(a.ms)} · repère ${fmtSec(benchFor(id))}` : 'pas de temps'}</small>`}</span>
      <span class="r-chev" aria-hidden="true">${ICON.chev}</span></summary>
      <div class="r-rowx">${u.p !== 1 && u.p !== 2 && u.p !== 6 ? `<p class="r-rq" lang="en">${esc(q.q)}</p>` : ''}
        <p class="r-good">${ICON.check}<span>Bonne réponse : <b>(${LETTERS[q.a]}) <span lang="en">${esc(q.o[q.a])}</span></b></span></p>
        ${a && !a.ok && a.c >= 0 ? `<p class="r-bad">${ICON.cross}<span>Ta réponse : <s lang="en">(${LETTERS[a.c]}) ${esc(q.o[a.c])}</s></span></p>` : ''}
        ${q.x ? `<p class="r-x">${q.x}</p>` : ''}${q.t ? `<p class="r-trap"><span class="r-trapk">Le piège ici</span> ${q.t}</p>` : ''}${R.x && u.p !== 5 ? `<button type="button" class="btn line sm" data-act="exsee" data-q="${id}">${PART[u.p].s === 'L' ? "Revoir l'extrait" : 'Relire le texte'}</button>` : ''}</div></details>`;
  }).join('');
  const extra = R.summaryExtra ? R.summaryExtra(R) : '';
  const rate = n ? c / n : 0;
  const stamp = R.mode === 'mock' ? '<span class="stampx ink r-sstamp">Examen terminé</span>'
    : rate >= .7 ? '<span class="stampx ok r-sstamp">Mission accomplie</span>' : '<span class="stampx r-sstamp">À revoir</span>';
  const sec = (k, name) => bySec[k][1] ? `<div class="r-sec"><span class="eyebrow">${name}</span><b class="num">${bySec[k][0]} / ${bySec[k][1]}</b></div>` : '';
  return `<div class="col r-sum">
  <header class="r-shead"><span class="eyebrow">${esc(R.title)} · ${n} question${n > 1 ? 's' : ''}</span><h1 class="h1">Débriefing</h1></header>
  <div class="r-score">
    ${stamp}
    <span class="eyebrow">Bonnes réponses</span>
    <span class="r-big num">${c}<small> / ${n}</small></span>
    <span class="r-pct">${Math.round(rate * 100)} % de réussite${R.mode === 'mock' ? '' : rate >= .7 ? ' · objectif 70 % atteint' : ' · objectif 70 %'}</span>
    ${bySec.L[1] || bySec.R[1] ? `<div class="r-secs">${sec('L', 'Listening')}${sec('R', 'Reading')}</div>` : ''}
  </div>
  ${extra}
  ${R.timeCard ? R.timeCard(R) : `<div class="card r-tcard">
    <span class="eyebrow">Temps · indicatif</span>
    <div class="r-tline">Temps total : <b class="num">${fmtDur(R.ms)}</b>. Temps de réflexion cumulé : <b class="num">${fmtSec(think)}</b> pour un repère examen d'environ <b class="num">${fmtSec(bench)}</b>${audio ? ` (plus ${fmtDur(audio)} d'écoute)` : ''}.</div>
    <div class="r-tnote">Repères : Part 1 et 2 ≈ 5 s de réflexion, Parts 3 et 4 ≈ 8 s par question, Part 5 ≈ 25 s, Part 6 ≈ 30 s, Part 7 ≈ 55 s par question.</div>
  </div>`}
  <div class="card r-qcard"><span class="eyebrow">Question par question</span><span class="r-tnote">Touche une ligne pour voir la correction.</span>${R.x && c && c < n ? `<div class="grid2 ex-filt" role="group" aria-label="Questions affichées"><button type="button" class="chip on" data-act="exfilt" data-v="ko" aria-pressed="true">À corriger · ${n - c}</button><button type="button" class="chip" data-act="exfilt" data-v="" aria-pressed="false">Toutes · ${n}</button></div>` : ''}<div class="list${R.x && c && c < n ? ' ex-ko' : ''}">${rows}</div></div>
  <div class="col" style="gap:8px">${R.mode === 'today' ? '<button class="btn" data-act="go" data-to="travel">Voir ma nouvelle ville</button>' : ''}<button class="btn ${R.mode === 'today' ? 'line' : ''}" data-act="go" data-to="${R.back || 'today'}">Terminer</button></div>
  </div>`;
}
