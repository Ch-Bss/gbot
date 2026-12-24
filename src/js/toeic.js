/* ===== Étape 3 · onglet TOEIC : cible, date de session, épreuves, écart par section, entraînement par partie ===== */
function secTargets(total) {
  const L = Math.min(495, r5(total * 0.535)); const R = Math.min(495, Math.max(5, total - L));
  const sw = total >= 945 ? [180, 200] : total >= 785 ? [160, 150] : total >= 550 ? [120, 120] : [90, 70];
  return { L, R, S: sw[0], W: sw[1] };
}
function daysLeft() { if (!S.examDate) return null; return daysBetween(dayStr(), S.examDate); }
function gapBar(name, est, max, tgt, range) {
  const e = est == null ? null : (max === 495 ? r5(est) : est);
  const pct = e == null ? 0 : e / max * 100, tp = Math.min(99, tgt / max * 100);
  const gap = e == null ? null : tgt - e;
  return `<div class="t-gap">
    <div class="t-gap-h"><span class="t-gap-n">${name}</span><span class="t-gap-v num">${e == null ? '<span class="t-na">non évalué</span>' : range ? `<b>${range}</b>` : `<b>${e}</b> / ${max}`}</span></div>
    <div class="t-track" role="img" aria-label="${name} : ${e == null ? 'non évalué' : e} sur ${max}, cible ${tgt}"><i style="width:${pct}%"></i><span class="t-tgt" style="left:${tp}%"></span></div>
    <div class="t-gap-f num"><span class="t-gap-c"><span class="t-tick" aria-hidden="true"></span>cible ${tgt}</span>${gap == null ? '' : gap > 0 ? `<span class="t-gap-g">${range ? 'environ ' : '+'}${gap} points à gagner</span>` : `<span class="t-gap-ok">${ICON.check}objectif atteint dans cette section</span>`}</div>
  </div>`;
}
function weakParts() {
  const rows = [1, 2, 3, 4, 5, 6, 7].filter(p => S.tests[PART[p].s]).map(p => ({ p, acc: partAcc(p) }));
  const diag = (Array.isArray(S.placement.parts) ? S.placement.parts : []).filter(g => g.lvl === 'fragile').flatMap(g => g.parts);
  return rows.filter(r => (r.acc != null && r.acc < 0.6) || (r.acc == null && diag.includes(r.p))).sort((a, b) => (a.acc ?? 0.5) - (b.acc ?? 0.5)).map(r => r.p);
}
/* V4 (agent D) : icônes propres à l'onglet TOEIC, même style que core.js */
Object.assign(ICON, {
  dRead: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h7"/></svg>',
  dMock: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M10 2h4M12 2v3"/></svg>'
});
function tPartState(p, weak) {
  const acc = partAcc(p), x = S.parts[p], on = S.tests[PART[p].s];
  if (!on) return { cls: 'off', st: 'non choisie' };
  if (acc == null) return { cls: 'new', st: x.n ? `${x.c}/${x.n} · à confirmer` : 'à faire' };
  if (weak.includes(p)) return { cls: 'weak', st: Math.round(acc * 100) + ' % · à travailler' };
  if (acc >= .75) return { cls: 'ok', st: Math.round(acc * 100) + ' % · solide' };
  return { cls: 'mid', st: Math.round(acc * 100) + ' % · à consolider' };
}
/* Ligne compacte de l'onglet TOEIC (aussi utilisée par plan.js, traps.js, method-ui.js, drills.js via les accroches toeicTop/toeicBottom) */
function tRow(o) {
  return `<button type="button" class="t2-row ${o.cls || ''}" data-act="${o.act}" ${o.attrs || ''}>
    <span class="t2-ic" aria-hidden="true">${o.ico || ''}</span>
    <span class="t2-tx"><b>${o.title}</b>${o.sub ? `<small>${o.sub}</small>` : ''}</span>
    ${o.end ? `<span class="t2-end">${o.end}</span>` : ''}<span class="t2-chev" aria-hidden="true">${ICON.chev}</span></button>`;
}
function tPartRow(p, weak) {
  const { cls, st } = tPartState(p, weak);
  return `<button type="button" class="t2-row t2-part t2-${cls}" data-act="drill" data-p="${p}">
    <span class="t2-pn" aria-hidden="true">P${p}</span>
    <span class="t2-tx"><b><span class="sr">Part ${p} : </span>${PART[p].fr}</b><small>${PART[p].name} · ${PART[p].n} Q</small></span>
    <span class="t2-st">${cls === 'ok' ? ICON.check : cls === 'weak' ? ICON.target : ''}${st}</span><span class="t2-chev" aria-hidden="true">${ICON.chev}</span></button>`;
}
VIEWS.toeic = () => {
  const est = totalEst(); const meas = est != null && estMeasured(); const tgt = S.target || 785; const T = secTargets(tgt);
  const preset = [550, 785, 945].includes(tgt);
  const dl = daysLeft();
  const toBtn = (on, html, attrs, cls) => `<button type="button" class="t-opt ${cls || ''} ${on ? 'on' : ''}" ${attrs} aria-pressed="${on}">${html}</button>`;
  const tests = ['L', 'R', 'S', 'W'].map(k => toBtn(!!S.tests[k], `<span class="t-box" aria-hidden="true">${S.tests[k] ? ICON.check : ''}</span>${{ L: 'Listening', R: 'Reading', S: 'Speaking', W: 'Writing' }[k]}`, `data-act="ttest" data-k="${k}"`, 't-chk')).join('');
  const tg = [[550, 'B1'], [785, 'B2'], [945, 'C1']].map(([v, c]) => toBtn(tgt === v, `<b class="num">${v}</b><small>${c}</small>`, `data-act="target" data-v="${v}"`)).join('')
    + toBtn(!preset || UI.freeTarget, `<b class="num">${!preset ? tgt : 'Autre'}</b><small>libre</small>`, 'data-act="freetarget"');
  let countdown = '';
  if (dl != null) {
    const need = meas ? tgt - est : null; const weeks = Math.max(1, dl / 7);
    countdown = dl < 0 ? `<p class="t-cd t-cd-none">Session passée. Mets à jour la date si tu repasses le TOEIC.</p>`
      : `<div class="t-cd"><b class="t-jj num">J−${dl}</b><span>${dl === 0 ? "C'est aujourd'hui, bonne chance !" : need != null && need > 0 ? `environ <b class="num">${Math.ceil(need / weeks)}</b> points à gagner par semaine` : need != null && need <= 0 ? 'Objectif déjà atteint, vise plus haut' : 'avant ta session'}</span></div>`;
  }
  const weak = weakParts();
  const swLines = ['S', 'W'].filter(k => S.tests[k]).map(k => gapBar(k === 'S' ? 'Speaking' : 'Writing', S.est[k], 200, T[k])).join('');
  const prio = [];
  if (weak.length) prio.push(weak.slice(0, 2).map(p => 'Part ' + p + ' (' + PART[p].fr.toLowerCase() + ')').join(', '));
  if (meas && S.tests.L && S.tests.R) { const gL = T.L - r5(S.est.L), gR = T.R - r5(S.est.R); if (Math.max(gL, gR) > 0) prio.push((gL >= gR ? 'Listening' : 'Reading') + ' : le plus gros écart'); }
  const lastMock = S.mocks.length ? S.mocks[S.mocks.length - 1] : null;
  const mockTile = `<button type="button" class="t-mock" data-act="mock"><span class="t-mic">${ICON.dMock}</span><span class="grow"><span class="t-mtag">${S.examFmt === 'msa' ? '90 Q · 1 H' : '200 Q · 2 H'} · RYTHME RÉEL</span><b>Examen blanc L&amp;R</b><small>${lastMock ? 'Dernier : <b class="num">' + lastMock.total + '</b> / 990 · le ' + shortDate(lastMock.d) : window.startMock ? ((typeof sealUnits === 'function' && sealUnits(1).length) ? 'Dont 2 examens scellés aux questions jamais vues' : 'Le format complet, comme le jour J') : "arrive à l'étape 7"}</small></span><span class="t-chev">${ICON.chev}</span></button>`;
  const stamp = est == null ? '' : !estMeasured() ? '<span class="stampx r">À mesurer</span>' : est >= tgt ? '<span class="stampx ok r">Objectif atteint</span>' : dl != null && dl >= 0 ? `<span class="stampx ink r num">J−${dl}</span>` : '';
  const kick = dl == null ? 'SESSION À FIXER' : dl < 0 ? 'SESSION PASSÉE' : 'SESSION LE ' + shortDate(S.examDate).toUpperCase();
  const swIc = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
  const group = (s, title) => { const ps = [1, 2, 3, 4, 5, 6, 7].filter(p => PART[p].s === s); return `<section class="card t2-list" aria-label="${title}"><span class="t2-gh">${s === 'L' ? ICON.tToeic : ICON.dRead}<span class="eyebrow">${title}</span>${S.tests[s] ? '' : '<span class="t2-off">non choisie</span>'}</span>${ps.map(p => tPartRow(p, weak)).join('')}</section>`; };
  const swRows = (S.tests.S || S.tests.W) ? [tRow({ act: 'go', attrs: 'data-to="sw"', ico: swIc, title: 'Speaking &amp; Writing', sub: 'Tâche par tâche, corrigé selon la grille ETS', end: `<span class="num">S ${S.est.S != null ? S.est.S : '—'} · W ${S.est.W != null ? S.est.W : '—'}</span>` })]
    .concat(['S', 'W'].filter(k => S.tests[k]).map(k => { const ps = typeof swPickSet === 'function' ? swPickSet(k) : null; if (!ps) return ''; const mins = Math.round(ps.tasks.reduce((s, t) => s + swBench(t), 0) / 60000); const ls = swStore().sets.filter(x => x.sk === k).slice(-1)[0];
      return tRow({ act: 'swfull', attrs: `data-sk="${k}" data-back="toeic"`, ico: ICON.dMock, title: `Examen blanc ${k === 'S' ? 'Speaking' : 'Writing'}`, sub: `${ps.tasks.length} tâches · ${mins} min · chrono imposé`, end: ls ? `<span class="num">${ls.raw}/200</span>` : '' }); })).join('') : '';
  const setOpen = !!UI.tSet;
  const setSum = `${dl == null ? '<b class="t2-warn2">Session à fixer</b>' : dl < 0 ? 'Session passée' : 'Session le ' + shortDate(S.examDate)}${S.examFmt ? (S.examFmt === 'msa' ? ' · 1 h' : ' · 2 h') : ''} · ${['L', 'R', 'S', 'W'].filter(k => S.tests[k]).join('+')} · cible ${tgt}`;
  return `<div class="col t-toeic t2">
    <div class="t-head"><span class="t-kick">DOSSIER TOEIC · ${kick}</span><h1 class="h1">OBJECTIF TOEIC</h1></div>
    <section class="card t-fiche" aria-label="Score et objectif">
      <div class="t-fl"><span class="eyebrow">Niveau estimé</span>${countdown && dl >= 0 ? `<span class="t-fobj num">J−${dl}</span>` : ''}</div>
      ${meas ? `<div class="t-score"><strong class="t-big m-trange num">${estRange()}</strong><span class="t-to num">→ ${tgt}</span>${stamp}</div>
      <span class="t-pm">${S.official && S.official.length ? 'Estimation recalée sur ton score officiel.' : "Estimation de l'application, jamais comparée à de vrais résultats."}</span>` : `<div class="t-score"><strong class="t-big m-tna">Pas encore mesuré</strong><span class="t-to num">→ ${tgt}</span></div>
      <span class="t-pm">Tes missions s'adaptent déjà à tes réponses. Pour avoir une estimation, fais le test de niveau ou un examen blanc.</span><button class="btn line sm" data-act="placement">Faire le test · 30 min</button>`}
      ${meas ? `<hr class="rule">
      ${S.tests.L ? gapBar('Listening', S.est.L, 495, T.L, secRange('L')) : ''}
      ${S.tests.R ? gapBar('Reading', S.est.R, 495, T.R, secRange('R')) : ''}
      ${swLines}
      ${prio.length ? `<div class="t-prio">${ICON.target}<span><b>Priorité :</b> ${esc(prio.join(' · '))}</span></div>` : ''}` : ''}
      ${window.officialBlock ? officialBlock() : ''}
    </section>
    <span class="eyebrow t-sect">S'entraîner · 10 questions par partie</span>
    ${group('L', 'Listening · Parts 1 à 4')}
    ${group('R', 'Reading · Parts 5 à 7')}
    ${mockTile}
    ${swRows ? `<span class="eyebrow t-sect">Speaking &amp; Writing</span><section class="card t2-list">${swRows}</section>` : ''}
    <span class="eyebrow t-sect">Mon suivi</span>
    <section class="card t2-list" aria-label="Mon suivi">${hooks('toeicTop')}${hooks('toeicBottom')}</section>
    <section class="card t2-set${setOpen ? ' open' : ''}">
      <button type="button" class="t2-sethead" data-act="tset" aria-expanded="${setOpen}"><span class="t2-ic" aria-hidden="true">${ICON.gear}</span><span class="t2-tx"><b>Mon objectif</b><small>${setSum}</small></span><span class="t2-chev" aria-hidden="true">${ICON.chev}</span></button>
      ${setOpen ? `<div class="col t2-setbody">
      <div class="t-date"><label for="examdate" class="eyebrow">Ma session</label>
        <input id="examdate" class="field t-dinput" type="date" value="${esc(S.examDate)}" min="${dayStr()}" data-onchange="examdate"></div>
      ${countdown}
      ${window.fmtCard ? fmtCard() : ''}
      <hr class="rule">
      <div class="col" style="gap:8px"><span class="eyebrow">Épreuves que je prépare</span><div class="grid2 t-seg">${tests}</div></div>
      <div class="col" style="gap:8px"><span class="eyebrow">Mon score cible · L&amp;R sur 990</span><div class="grid4 t-seg">${tg}</div>
        ${!preset || UI.freeTarget ? `<div class="row"><label for="tgtfree" class="small b">Score libre</label><input id="tgtfree" type="number" min="100" max="990" step="5" value="${tgt}" data-onchange="target" class="field t-free"></div>` : ''}</div>
      </div>` : ''}
    </section>
  </div>`;
};
Object.assign(ACT, {
  tset: () => { UI.tSet = !UI.tSet; render(); },
  ttest: el => {
    const k = el.dataset.k; const nx = !S.tests[k];
    if (!nx && ['L', 'R'].filter(s => S.tests[s] && s !== k).length === 0 && (k === 'L' || k === 'R')) { toast('Garde au moins Listening ou Reading : la mission du jour en dépend.'); return; }
    S.tests[k] = nx; if (S.today && !S.today.done && S.today.date === dayStr() && !Object.keys(S.today.ans).length) { S.today = null; S.mission = null; }
    save(); render();
  },
  target: el => { S.target = Number(el.dataset.v); UI.freeTarget = false; save(); render(); },
  freetarget: () => { UI.freeTarget = true; render(); const i = $('#tgtfree'); if (i) i.focus(); },
  drill: el => {
    const p = Number(el.dataset.p);
    if (window.beforeDrill && !el.dataset.force && beforeDrill(p, () => ACT.drill({ dataset: { p: String(p), force: '1' } }))) return;
    const qids = buildSet(10, [PART[p].s], { parts: [p] });
    if (!qids.length) { toast('Pas encore de questions pour cette partie.'); return; }
    startRun({ mode: 'practice', title: `Part ${p} · ${PART[p].name}`, qids: qids.slice(0, 12), K: 10, back: 'toeic' });
  },
  mock: () => { if (window.startMock) startMock(); else toast("L'examen blanc arrive à l'étape 7, avec la banque complète de 200 questions."); }
});
window.CHANGE = window.CHANGE || {};
CHANGE.examdate = el => { const v = el.value || ''; if (v === S.examDate) return; S.examDate = v; save(); setTimeout(render, 0); };
CHANGE.target = el => { const v = clamp(r5(Number(el.value) || 0), 100, 990); if (v === S.target) return; S.target = v; save(); setTimeout(render, 0); };
