/* ===== Étape 2 · test de niveau adaptatif (L&R, puis Speaking et Writing facultatifs) et écran de résultat ===== */
/* Estimation : grille bayésienne par section (5 à 495) avec le modèle pCorrect du moteur ; sélection en escalier
   (difficulté +1 après une bonne réponse, −1 après une erreur). Une section s'arrête quand sa fourchette fait
   moins de 50 points ou quand son plan de parties est épuisé (≈ 25 questions L&R au total). */
const PL_GRID = []; for (let t = 5; t <= 495; t += 5) PL_GRID.push(t);
const PL_PLAN = { L: [1, 2, 2, 2, 3, 2, 2, 4, 2, 1, 2], R: [5, 5, 5, 6, 5, 5, 7, 5, 5, 5, 5] };   // 14 + 16 = 30 questions
const PL_PRIOR = { L: 230, R: 200 };     // public GBOT : a priori sous la moyenne, très large
const PL_Z = 1.28;                       // fourchette à 80 %
let PL = null;
function plPrior(mu) { return PL_GRID.map(t => Math.exp(-((t - mu) ** 2) / (2 * 140 * 140))); }
function plNorm(w) { const s = w.reduce((a, b) => a + b, 0) || 1; return w.map(x => x / s); }
function plStat(w) { const m = w.reduce((s, p, i) => s + p * PL_GRID[i], 0); const v = w.reduce((s, p, i) => s + p * (PL_GRID[i] - m) ** 2, 0); return { m, sd: Math.sqrt(v) }; }
function plUpdate(w, d, n, ok) { return plNorm(w.map((p, i) => { const pc = pCorrect(PL_GRID[i], d, n); return p * (ok ? pc : 1 - pc); })); }
function plRange() {
  const a = plStat(PL.post.L), b = plStat(PL.post.R);
  const m = a.m + b.m, sd = Math.sqrt(a.sd ** 2 + b.sd ** 2);
  return { lo: clamp(r5(m - PL_Z * sd), 10, 990), hi: clamp(r5(m + PL_Z * sd), 10, 990), m, sd };
}
function plSecWidth(sec) { return 2 * PL_Z * plStat(PL.post[sec]).sd; }
function plPick(part, d) {
  let best = null, bs = 1e9;
  for (const u of BANK.units) {
    if (u.p !== part || u.mock || PL.used.has(u.id)) continue;
    const sc = Math.abs(u.d - d) + Math.random() * 0.4;
    if (sc < bs) { bs = sc; best = u; }
  }
  return best;
}
/* Unité suivante : on avance dans le plan de la section en cours, puis on passe au Reading */
function plNext() {
  for (const sec of ['L', 'R']) {
    const plan = PL_PLAN[sec];
    const enough = PL.n[sec] >= 6 && plSecWidth(sec) < 50;
    while (PL.step[sec] < plan.length && !enough) {
      const part = plan[PL.step[sec]++];
      const u = plPick(part, PL.lvl[sec]);
      if (u) { PL.used.add(u.id); PL.sec = sec; return unitQids(u); }
    }
  }
  return null;
}
function plTotalPlanned() {
  /* estimation du nombre total de questions pour l'affichage « environ N » */
  const c = p => p === 3 || p === 4 ? 3 : p === 6 ? 4 : p === 7 ? 3 : 1;
  return PL_PLAN.L.reduce((s, p) => s + c(p), 0) + PL_PLAN.R.reduce((s, p) => s + c(p), 0);
}
function startPlacement() { go('plchoice'); }
/* Test interrompu (appel, application fermée) : gardé 24 h, repris à la même question */
function plSave() { if (!PL || !RUN || RUN.mode !== 'placement' || RUN.done) return; S.plRun = { at: Date.now(), PL: Object.assign({}, PL, { used: [...PL.used] }), qids: RUN.qids, ans: RUN.ans, idx: RUN.idx, el: Date.now() - RUN.t0 }; save(); }
function plSaved() { const p = S.plRun; return p && p.PL && p.idx > 0 && p.idx < p.qids.length && Date.now() - p.at < 864e5 && p.qids.every(id => Q[id]) ? p : null; }
function resumePlacement() { const p = plSaved(); if (!p) { go('plchoice'); return; } PL = Object.assign({}, p.PL, { used: new Set(p.PL.used) }); plLaunch({ qids: p.qids, ans: p.ans, idx: p.idx, t0: Date.now() - p.el }); }
function beginPlacement() {
  S.plRun = null;
  PL = { post: { L: plNorm(plPrior(PL_PRIOR.L)), R: plNorm(plPrior(PL_PRIOR.R)) }, lvl: { L: 2, R: 2 }, step: { L: 0, R: 0 }, n: { L: 0, R: 0 }, used: new Set(), sec: 'L', lastMove: 0, t0: Date.now() };
  plLaunch({ qids: plNext() });
}
function plLaunch(o) {
  startRun(Object.assign({
    mode: 'placement', title: 'Test de niveau', feedback: false, K: 0, back: 'today', replay: true,
    countLabel: () => { const sec = secOf(curQid()); const k = RUN.qids.slice(0, RUN.idx + 1).filter(id => secOf(id) === sec).length; return `${sec === 'L' ? 'Listening' : 'Reading'} · question ${k} · environ ${Math.round(plTotalPlanned() / 2)}`; },
    progress: () => Math.min(0.98, RUN.idx / plTotalPlanned()),
    headExtra: plHead,
    onAnswer: (qid, ok) => { plOnAnswer(qid, ok); setTimeout(plSave, 0); },
    onDone: plOnDone,
    onQuit: () => { const n = Object.keys(RUN.ans).length; plSave(); PL = null; toast(n ? 'Test en pause. Tu peux le reprendre pendant 24 heures.' : 'Test non commencé.'); }
  }, o));
}
window.startPlacement = startPlacement; window.plSaved = plSaved;
/* Choix de la formule avant le test : L&R seul ou les 4 épreuves */
function plTasks(sk) {
  const b = (sk === 'S' ? BANK.speaking : BANK.writing) || [];
  const pl = b.filter(t => t.pl).sort((x, y) => (x.no || 0) - (y.no || 0));
  return pl.length ? pl : SW_PLACE[sk];
}
VIEWS.plchoice = () => {
  const nS = plTasks('S').length, nW = plTasks('W').length, sv = plSaved();
  return `<div class="col h-plc">
    <div class="h-bk"><button class="close" data-act="go" data-to="${S.placement.done ? 'toeic' : 'opening'}" aria-label="Retour">${ICON.back}</button><div class="col" style="gap:2px"><span class="eyebrow">Facultatif · 30 minutes</span><h1 class="h1">TEST DE NIVEAU</h1></div></div>
    ${sv ? `<div class="card hot m-plsv"><b>Tu as un test en pause.</b><span class="h-txt">Question ${sv.idx + 1}. Tu peux le reprendre là où tu t'es arrêté.</span><button class="btn" data-act="plresume">Reprendre le test</button></div>` : ''}
    <p class="h-txt" style="margin:0">${sv ? 'Ou recommence' : 'Choisis ta formule'}. À la fin, tu connais ton niveau et tes points faibles. Le test compte comme mission du jour.</p>
    <button type="button" class="plopt h-opt" data-act="plformula" data-f="lr">
      <span class="h-opt-top"><span class="dot">A</span><b>Listening &amp; Reading</b><span class="pill navy">~30 min</span></span>
      <span class="h-opt-txt">Environ 30 questions qui s'adaptent à tes réponses. Le plus court pour connaître ton score de départ sur 990.</span></button>
    <button type="button" class="plopt h-opt" data-act="plformula" data-f="all">
      <span class="h-opt-top"><span class="dot">B</span><b>Listening, Reading, Speaking &amp; Writing</b><span class="pill navy">~50 min</span></span>
      <span class="h-opt-txt">Le test L&amp;R, puis ${nS} tâche${nS > 1 ? 's' : ''} Speaking et ${nW} tâche${nW > 1 ? 's' : ''} Writing pour estimer aussi tes scores sur 200. Pour le Speaking, tu dictes ta réponse avec le micro de ton clavier.</span></button>
    <span class="h-hint">${ICON.clock}Mets des écouteurs. Pas de chrono bloquant, et tu peux t'arrêter puis reprendre dans les 24 heures.</span>
  </div>`;
};
Object.assign(ACT, {
  plresume: () => resumePlacement(),
  plformula: el => { const all = el.dataset.f === 'all'; S.tests = { L: true, R: true, S: all, W: all }; save(); beginPlacement(); }
});
function plOnAnswer(qid, ok) {
  const u = Q[qid].u, sec = PART[u.p].s;
  PL.post[sec] = plUpdate(PL.post[sec], u.d, nopt(qid), ok);
  PL.n[sec]++;
  const before = PL.lvl[sec];
  if (PL.n[sec] < 2) PL.lvl[sec] = clamp(PL.lvl[sec] + (ok ? 1 : -1), 1, 5);
  else {
    /* après 2 réponses : le niveau le plus informatif, c'est-à-dire le plus proche de l'estimation en cours */
    const m = plStat(PL.post[sec]).m; let b = 1, bd = 1e9;
    for (let d = 1; d <= 5; d++) { const x = Math.abs(DIFF_B[d] + 10 - m); if (x < bd) { bd = x; b = d; } }
    PL.lvl[sec] = b;
  }
  PL.lastMove = PL.lvl[sec] - before;
  if (RUN.idx === RUN.qids.length - 1) { const nx = plNext(); if (nx) RUN.qids = RUN.qids.concat(nx); }
}
function diffBars(d, move) {
  return `<div class="diff h-diff" role="img" aria-label="Difficulté : niveau ${d} sur 5">${[1, 2, 3, 4, 5].map(k => `<i class="${k <= d ? 'on' : ''}" style="height:${5 + k * 3}px"></i>`).join('')}<span class="h-diff-t">${move > 0 ? 'difficulté ↑' : move < 0 ? 'difficulté ↓' : 'difficulté'}</span></div>`;
}
function plHead() {
  const r = plRange();
  const left = (r.lo - 10) / 980 * 100, width = Math.max(2, (r.hi - r.lo) / 980 * 100);
  const sec = secOf(curQid());
  const d = Q[curQid()].u.d;
  const chip = (k, name) => {
    const on = k === sec, done = (k === 'L' && sec === 'R');
    const off = !S.tests[k] && (k === 'S' || k === 'W');
    return `<span class="h-plchip ${on ? 'on' : done ? 'done' : off ? 'off' : ''}">${done ? ICON.check : ''}${name}${off ? '<span class="sr"> (non choisi)</span>' : on ? '<span class="sr"> (en cours)</span>' : ''}</span>`;
  };
  return `<div class="card h-plh">
    <div class="h-plh-top"><span class="eyebrow">Fourchette estimée</span><span class="h-plh-r num">${r.lo} – ${r.hi} <small>L&amp;R</small></span></div>
    <div class="range" aria-hidden="true"><div class="track"></div><div class="win" style="left:${left}%;width:${width}%"></div></div>
    <div class="h-plh-scale num" aria-hidden="true"><span>10</span><span>495</span><span>990</span></div>
    <div class="h-plchips" aria-label="Compétences testées">${chip('L', 'Listening')}${chip('R', 'Reading')}${chip('S', 'Speaking')}${chip('W', 'Writing')}</div>
    <div class="h-plh-bot"><span>Les questions s'adaptent à tes réponses.</span>${diffBars(d, RUN.idx ? PL.lastMove : 0)}</div>
  </div>`;
}

/* ===== Fin du L&R : estimation, diagnostic, puis S/W ou résultat ===== */
const PL_GROUPS = [
  { parts: [1, 2], name: 'Part 1–2 · photos, questions-réponses' },
  { parts: [3, 4], name: 'Part 3–4 · conversations, exposés' },
  { parts: [5], name: 'Part 5 · grammaire, vocabulaire' },
  { parts: [6], name: 'Part 6 · textes à compléter' },
  { parts: [7], name: 'Part 7 · lecture, rythme' }
];
function plDiagnose(qids, ans, est) {
  return PL_GROUPS.map(g => {
    const ids = qids.filter(id => g.parts.includes(Q[id].u.p) && ans[id]);
    if (!ids.length) return { name: g.name, parts: g.parts, n: 0 };
    const sec = PART[g.parts[0]].s;
    /* niveau de la partie : a priori centré sur le niveau de la section, mis à jour par les seuls items de la partie */
    let w = plNorm(PL_GRID.map(t => Math.exp(-((t - est[sec]) ** 2) / (2 * 70 * 70))));
    ids.forEach(id => { w = plUpdate(w, Q[id].u.d, nopt(id), ans[id].ok); });
    const th = plStat(w).m, gap = th - est[sec];
    const c = ids.filter(id => ans[id].ok).length;
    const lvl = gap >= 20 ? 'solide' : gap <= -20 ? 'fragile' : 'moyen';
    return { name: g.name, parts: g.parts, n: ids.length, c, lvl, gap: Math.round(gap) };
  });
}
function plOnDone(R) {
  const a = plStat(PL.post.L), b = plStat(PL.post.R);
  const est = { L: clamp(a.m, 5, 495), R: clamp(b.m, 5, 495) };
  const rg = plRange();
  const t = dayStr();
  S.est.L = est.L; S.est.R = est.R; S.sd = { L: a.sd, R: b.sd };
  const total = r5(est.L) + r5(est.R);
  S.start = { d: t, total, L: r5(est.L), R: r5(est.R) }; S.plRun = null;
  const diag = plDiagnose(R.qids, R.ans, est);
  S.placement = { done: true, at: t, skipped: false, parts: diag, range: [rg.lo, rg.hi], pm: Math.round(PL_Z * rg.sd / 5) * 5, n: R.qids.length, ms: R.ms, S: null, W: null };
  /* le test remplace le set du jour : il compte comme set, ses erreurs reviennent demain en rattrapage */
  S.today = { date: t, retry: [], qids: R.qids.slice(), idx: R.qids.length, ans: R.ans, t0: 0, ms: R.ms, done: true, placement: true };
  S.retry = R.qids.filter(id => R.ans[id] && !R.ans[id].ok); S.retryDay = t;
  const dd = S.days[t] || (S.days[t] = { sets: 0, q: 0, c: 0 }); if (!dd.sets) dd.sets = 1;
  if (window.missionByTest) missionByTest();
  snapshotHist();
  PL = null;
  const tasks = [];
  if (S.tests.S) tasks.push(...plTasks('S'));
  if (S.tests.W) tasks.push(...plTasks('W'));
  save();
  if (tasks.length) startSWPlacement(tasks); else go('plresult');
  return 'handled';
}

/* ===== Tâches Speaking et Writing du test (contenu original au format ETS) ===== */
const SW_PLACE = {
  S: [
    { id: 'pl-s1', sk: 'S', type: 'read', max: 3, en: 'Read a text aloud', prep: 45, resp: 45,
      fr: "Lis ce texte à voix haute, comme une annonce. Tu as 45 secondes pour te préparer, puis 45 secondes pour lire.",
      text: "Welcome to the Harbourside Business Centre. Our reception desk is open from eight a.m. to six p.m., Monday through Friday. Meeting rooms on the second and third floors can be reserved online or by phone. Visitors are kindly asked to sign in at the front desk and to wear their badge at all times. Free coffee, tea and water are available in the lounge next to the elevators.",
      crit: ['Tous les mots sont lus, sans en sauter ni en ajouter', 'Les mots difficiles (reception, reserved, kindly, elevators) sont bien prononcés', 'Pauses aux virgules et aux points', 'Intonation de liste : montante puis descendante (coffee, tea and water)', 'Débit régulier, ni trop lent ni trop rapide'],
      criteria: "prononciation, intonation et accent de phrase (Q1-2 du TOEIC Speaking, échelle 0 à 3)",
      model: "Lis lentement la première fois. Accentue les mots porteurs de sens : WELcome, reCEPtion, eight a.m., SIX p.m., reSERVED, BADGE, FREE coffee. Laisse ta voix monter sur « coffee, tea » et descendre sur « and water »." },
    { id: 'pl-s2', sk: 'S', type: 'opinion', max: 5, en: 'Express an opinion', prep: 45, resp: 60,
      fr: "Donne ton avis et justifie-le avec des raisons et un exemple. 45 secondes de préparation, 60 secondes de réponse.",
      text: "Some companies allow employees to work from home two or three days a week. Do you think this is a good idea? Give specific reasons and examples to support your opinion.",
      crit: ['Mon avis est clair dès la première phrase', 'Je donne au moins deux raisons', 'Je donne un exemple concret', 'J’utilise des connecteurs (first, also, for example, so)', 'Je parle presque sans arrêt pendant 60 secondes', 'Peu d’erreurs qui gênent la compréhension'],
      criteria: "ETS Q11 (express an opinion), échelle 0 à 5 : opinion claire, raisons et exemples développés, cohérence, grammaire, vocabulaire, aisance",
      model: "In my opinion, working from home a few days a week is a good idea. First, employees save time because they don't have to commute. For example, my cousin spends two hours a day on the train, so working from home gives her more time to work and rest. Also, it's easier to concentrate on reports at home, without noise. However, I think people should come to the office some days to meet their colleagues. So, a mix of home and office is the best solution." }
  ],
  W: [
    { id: 'pl-w1', sk: 'W', type: 'picture', max: 3, en: 'Write a sentence based on a picture', prep: 0, resp: 90,
      fr: "Écris UNE phrase qui décrit la photo en utilisant les deux mots donnés, dans l'ordre que tu veux. Tu peux changer leur forme.",
      scene: "Un homme en tenue de travail porte des cartons vers une camionnette garée devant un magasin.", words: ['carry', 'into'],
      text: "Mots à utiliser : carry / into",
      crit: ['J’ai utilisé les deux mots (carry et into)', 'Ma phrase décrit vraiment la scène', 'Ma phrase est grammaticalement correcte (sujet + verbe conjugué)'],
      criteria: "ETS Writing Q1-5, échelle 0 à 3 : les deux mots utilisés correctement, phrase grammaticale, en lien avec l'image",
      model: "A man is carrying some boxes into a van." },
    { id: 'pl-w2', sk: 'W', type: 'email', max: 4, en: 'Respond to a written request', prep: 0, resp: 600,
      fr: "Réponds à cet e-mail en tant que gérant(e) de Fresh Table Catering. Dans ta réponse, pose DEUX questions et fais UNE proposition. Repère : 10 minutes.",
      text: "From: Lena Hoffmann, Office Manager, Brightline Events\nTo: Fresh Table Catering\nSubject: End-of-year staff party\n\nHello,\n\nWe are organizing our end-of-year party for about 60 employees on Friday, December 12. We are looking for a caterer to provide food and drinks in our offices. Could you tell me what services you offer?\n\nBest regards,\nLena Hoffmann",
      crit: ['J’ai posé deux questions', 'J’ai fait une proposition', 'Formule d’ouverture et de fin adaptées (Dear…, Best regards)', 'Phrases claires et organisées', 'Peu d’erreurs de grammaire ou d’orthographe'],
      criteria: "ETS Writing Q6-7 (respond to a written request), échelle 0 à 4 : les trois éléments demandés (2 questions, 1 proposition), organisation, ton professionnel, qualité de la langue",
      model: "Dear Ms. Hoffmann,\n\nThank you for contacting Fresh Table Catering. We would be happy to help with your party on December 12.\n\nCould you tell me what time the party will start? Also, do any of your employees have special dietary needs, such as vegetarian or gluten-free meals?\n\nI suggest a buffet with hot and cold dishes, which works very well for groups of 60 people. I can send you a detailed menu and a price list by Wednesday.\n\nBest regards,\nTom Barnes\nFresh Table Catering" }
  ]
};
window.SW = null;
function startSWPlacement(tasks) { window.SW = swNew(tasks, 'place'); go('plsw'); }
function swTask() { return SW.tasks[SW.i]; }
/* Historique S/W : S.sw = {done:{taskId:[{d, score, max}]}, sets:[…]} ; l'ancien format (tableau) est converti */
function swStore() {
  const old = Array.isArray(S.sw) ? S.sw : null;
  if (!S.sw || old) S.sw = { done: {}, sets: [] };
  S.sw.done = S.sw.done || {}; S.sw.sets = S.sw.sets || [];
  if (old) old.forEach(e => { if (e && e.id) (S.sw.done[e.id] = S.sw.done[e.id] || []).push({ d: e.d, t: 0, score: e.score, max: e.max, by: e.by, text: e.text }); });
  return S.sw;
}
function swLog(e) {
  const st = swStore(); const h = st.done[e.id] = st.done[e.id] || [];
  h.push({ d: e.d, t: Date.now(), score: e.score, max: e.max, by: e.by, ms: e.ms || 0, text: (e.text || '').slice(0, 800) });
  if (h.length > 12) h.shift();
}
/* Estimation sur 200 : moyenne pondérée des scores/max (poids du test de niveau, sinon le barème de la tâche) */
const SW_W = { 'pl-s1': 0.4, 'pl-s2': 0.6, 'pl-w1': 0.35, 'pl-w2': 0.65 };
function swEst(tasks, res, countMissing) {
  let num = 0, den = 0;
  tasks.forEach(t => { const r = res[t.id]; if (!r && !countMissing) return; const w = SW_W[t.id] || t.max; num += w * (r ? r.score / t.max : 0); den += w; });
  return den ? clamp(Math.round(num / den * 200 / 10) * 10, 0, 200) : null;
}
function swScoreOf(sk) { return swEst(SW.tasks.filter(t => t.sk === sk), SW.res, false); }
function swFinishPlace() {
  if (window.SW) {
    const s = swScoreOf('S'), w = swScoreOf('W');
    if (s != null) { S.est.S = s; S.placement.S = s; S.placement.nS = SW.tasks.filter(t => t.sk === 'S' && SW.res[t.id]).length; }
    if (w != null) { S.est.W = w; S.placement.W = w; S.placement.nW = SW.tasks.filter(t => t.sk === 'W' && SW.res[t.id]).length; }
    if (S.start) { S.start.S = S.est.S; S.start.W = S.est.W; }
    save();
  }
  window.SW = null; go('plresult');
}
/* L'écran d'exécution (tâche, chrono, dictée, correction) est générique : voir sw.js */
VIEWS.plsw = () => window.SW ? swScreen() : VIEWS.plresult();

/* ===== Écran de résultat ===== */
function cecrl(total) { return total >= 945 ? 'C1' : total >= 785 ? 'B2' : total >= 550 ? 'B1' : total >= 225 ? 'A2' : 'A1'; }
VIEWS.plresult = () => {
  const P = S.placement;
  const total = totalEst();
  if (!P.done || total == null) return VIEWS.today();
  const diag = (Array.isArray(P.parts) ? P.parts : []).filter(g => g.n);
  const lvlCls = { solide: 'ok', moyen: 'ink', fragile: '' };
  const weak = diag.filter(g => g.lvl === 'fragile').sort((a, b) => a.gap - b.gap);
  const focus = (weak.length ? weak : diag.slice().sort((a, b) => a.gap - b.gap)).slice(0, 2).map(g => g.parts.map(p => 'Part ' + p).join(' et '));
  const next = total < 550 ? 550 : total < 785 ? 785 : 945;
  const tile = (name, v, max, sub) => `<div class="card tight h-rt"><span class="eyebrow">${name}</span><span class="h-rt-v num">${v}${max === 495 ? '' : ` <small>/ ${max}</small>`}</span>${sub ? `<span class="h-rt-s">${sub}</span>` : ''}</div>`;
  const swTile = (k, name) => { if (S.est[k] == null) return ''; const nn = (k === 'S' ? P.nS : P.nW) || 2; return tile(name, S.est[k], 200, `${nn} tâche${nn > 1 ? 's' : ''} · estimation`); };
  const sw = swTile('S', 'Speaking') + swTile('W', 'Writing');
  return `<div class="col h-plr">
    <div class="h-file"><span>RÉSULTAT · TEST DE NIVEAU</span><span class="num">${P.at ? shortDate(P.at).toUpperCase() : ''}</span></div>
    <div class="card h-plr-score">
      <span class="eyebrow">Ton niveau de départ</span>
      <span class="big-score m-range">${P.range ? `${P.range[0]} à ${P.range[1]}` : estRange()}</span>
      <span class="h-plr-sub">sur 990, estimation de l'application</span>
      <span class="stampx h-plr-st">NIVEAU ${cecrl(total)}</span>
      <span class="h-plr-meta mono num"><span>${P.n} QUESTIONS${P.ms >= 60000 ? ' · ' + fmtDur(P.ms).toUpperCase() : ''}</span></span>
    </div>
    <div class="grid2">${tile('Listening', secRange('L'), 495, 'sur 495')}${tile('Reading', secRange('R'), 495, 'sur 495')}${sw}</div>
    ${diag.length ? `<div class="card h-diag"><span class="eyebrow">Points forts et à travailler</span>
      <div class="list">${diag.map(g => `<div class="h-dg"><span class="grow">${esc(g.name)} <span class="h-dg-n num">· ${g.c}/${g.n}</span></span><span class="stampx flat ${lvlCls[g.lvl]} h-dg-l">${esc(g.lvl)}</span></div>`).join('')}</div>
      <span class="h-hint">Comparé à ton propre niveau : « fragile » signale la partie qui te coûte le plus de points.</span></div>` : ''}
    <div class="card hot h-plan">
      <span class="eyebrow navy">Ton plan</span>
      <span class="h-txt">Une mission par jour, environ 20 minutes${focus.length ? `, avec un effort sur <strong>${focus.join('</strong>, puis <strong>')}</strong>` : ''}. Prochain palier : <strong>${next} (${cecrl(next)})</strong>. Des erreurs du test reviennent dès demain.</span>
    </div>
    <span class="h-foot">Cette estimation n'a jamais été comparée à de vrais résultats : seul un score officiel fait foi.</span>
    <div class="col" style="gap:10px">
      <button class="btn" data-act="go" data-to="toeic">Choisir mon score cible</button>
      <button class="btn line" data-act="go" data-to="today">Rejoindre le front · ordre de mission</button>
      <button class="btn ghost" data-act="reviewtoday">Revoir la correction du test</button>
    </div>
  </div>`;
};
