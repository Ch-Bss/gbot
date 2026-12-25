/* ===== Examens blancs L&R : composition au format officiel, score, écran d'accueil (déroulement : js/exam.js) ===== */
/* Un examen est composé au lancement à partir de la banque, selon les quotas officiels par partie.
   Priorité aux unités jamais vues, ni en examen ni à l'entraînement, avec un mélange de difficultés proche de l'examen.
   Quand il n'en reste plus assez, des questions déjà vues complètent l'examen mais ne comptent pas dans le score. */
const MOCK_FULL = { 1: 6, 2: 25, 3: 13, 4: 10, 5: 30, 6: 4, p7multi: 5, p7single: 29 };   // 100 + 100 questions
const MOCK_HALF = { 1: 3, 2: 14, 3: 6, 4: 5, 5: 15, 6: 2, p7multi: 1, p7single: 22 };     // 50 + 50 questions
const MOCK_DMIX = [1, 2, 3, 4, 5, 2, 3, 4, 3, 2, 3, 4, 1, 5, 2, 3, 4, 3, 2, 5];         // ≈ 10 % d1, 25 % d2, 30 % d3, 20 % d4, 15 % d5
TAB_OF.mock = 'toeic';

function mockUsed() { const m = {}; (S.mocks || []).forEach(x => (x.units || []).forEach(id => { m[id] = (m[id] || 0) + 1; })); return m; }
function mockSeen(u) { return unitQids(u).reduce((s, id) => s + (S.seen[id] ? S.seen[id][0] : 0), 0); }
/* Seule une question jamais vue mesure le niveau (contrôle du 25/12 : 80 à 110 points de trop après dix semaines en comptant les autres) */
const mockNew = id => !(S.seen[id] && S.seen[id][0]);
function mockPick(pool, n, used, taken, qTarget, mix) {
  /* n unités (ou, si qTarget est donné, des unités totalisant exactement qTarget questions) ; mix : difficultés visées, tour à tour */
  const D = mix || MOCK_DMIX;
  const out = []; let k = 0, left = qTarget || 0;
  while (qTarget ? left > 0 : out.length < n) {
    const dT = D[k++ % D.length];
    let best = null, bs = 1e9;
    for (const u of pool) {
      if (taken.has(u.id)) continue;
      if (qTarget) { const r = left - u.qs.length; if (r < 0 || r === 1) continue; if ((r === 2 || r === 3 || r === 4) && !pool.some(v => v !== u && !taken.has(v.id) && v.qs.length === r) && !(r === 4 && pool.filter(v => v !== u && !taken.has(v.id) && v.qs.length === 2).length >= 2)) continue; }
      const seen = mockSeen(u), sc = (used[u.id] || 0) * 100 + (seen ? 8 + Math.min(seen, 6) : 0) + Math.abs(u.d - dT) * 2 + Math.random();
      if (sc < bs) { bs = sc; best = u; }
    }
    if (!best) break;
    taken.add(best.id); out.push(best); left -= best.qs.length;
  }
  return out;
}
function mockCompose(half) {
  const quota = half ? MOCK_HALF : MOCK_FULL, used = mockUsed(), taken = new Set();
  const byPart = p => BANK.units.filter(u => u.p === p && !u.seal);
  let units = [];
  for (const p of [1, 2, 3, 4, 5, 6]) units = units.concat(mockPick(byPart(p), quota[p], used, taken).sort((a, b) => a.d - b.d || (a.id < b.id ? -1 : 1)));
  const p7 = byPart(7);
  const singles = mockPick(p7.filter(u => u.docs.length === 1), 0, used, taken, quota.p7single).sort((a, b) => a.qs.length - b.qs.length || a.d - b.d);
  const multi = mockPick(p7.filter(u => u.docs.length > 1 && u.qs.length === 5), quota.p7multi, used, taken).sort((a, b) => a.docs.length - b.docs.length || a.d - b.d);
  units = units.concat(singles, multi);
  return { units: units.map(u => u.id), qids: units.flatMap(unitQids) };
}
/* Examen scellé n (V5) : les unités seal === n, dans l'ordre de l'examen (P1 → P7 ; en P7, documents simples puis multiples) */
function sealUnits(n) { return BANK.units.filter(u => u.seal === n); }
function sealCompose(n) {
  const us = sealUnits(n).slice().sort((a, b) => a.p - b.p || (a.p === 7 ? (a.docs.length > 1) - (b.docs.length > 1) || (a.docs.length - b.docs.length) : 0) || (a.id < b.id ? -1 : 1));
  return { units: us.map(u => u.id), qids: us.flatMap(unitQids) };
}
function sealDone(n) { return (S.mocks || []).filter(m => m.seal === n).slice(-1)[0] || null; }
const MOCK_MSA = { 1: 3, 2: 9, 3: 6, 4: 5, 5: 12, 6: 2, p7multi: 2, p7single: 15 };       // version adaptative : 45 + 45 questions, deux unités par section
function mockCapacity(q = MOCK_FULL) {
  /* nombre d'examens de ce format encore possibles sans aucune question déjà vue */
  const left = BANK.units.filter(u => !u.seal && !mockSeen(u)), free = f => left.filter(f);
  return Math.floor(Math.min(free(u => u.p === 1).length / q[1], free(u => u.p === 2).length / q[2], free(u => u.p === 3).length / q[3], free(u => u.p === 4).length / q[4],
    free(u => u.p === 5).length / q[5], free(u => u.p === 6).length / q[6], free(u => u.p === 7 && u.docs.length > 1 && u.qs.length === 5).length / q.p7multi,
    free(u => u.p === 7 && u.docs.length === 1).reduce((s, u) => s + u.qs.length, 0) / q.p7single));
}
/* Résultat d'une section : même modèle que le test de niveau, appliqué aux questions jamais vues. S'il y en a moins de 20, toutes servent,
   en supposant qu'une question déjà vue est retrouvée de mémoire une fois sur deux, et le résultat le dit.
   Deux lectures des mêmes réponses, à partir de l'estimation du moment : score, où cette estimation pèse peu ; est, la nouvelle estimation, où elle pèse
   selon sa précision (une section d'examen complet compte alors pour environ 60 %, celle de l'examen d'une heure pour 45 %).
   Médiane et non moyenne : avec des questions trop dures, la moyenne tire le score vers le bas (contrôle : tests/redites.js). */
function mockSection(R, sec) {
  const ids = R.qids.filter(id => secOf(id) === sec), good = id => !!(R.ans[id] && R.ans[id].ok), nw = ids.filter(mockNew), all = nw.length < 20;
  const m = S.est[sec] == null ? 250 : S.est[sec], sd = S.est[sec] == null ? 220 : (S.sd && S.sd[sec]) || 110;
  const fit = s => {
    let w = plNorm(PL_GRID.map(t => Math.exp(-((t - m) ** 2) / (2 * s * s))));
    for (const id of all ? ids : nw) { const k = mockNew(id) ? 0 : .5, d = Q[id].u.d, n = nopt(id), ok = good(id); w = plNorm(w.map((p, i) => { const c = k + (1 - k) * pCorrect(PL_GRID[i], d, n); return p * (ok ? c : 1 - c); })); }
    let a = 0, i = 0; while (i < w.length - 1 && a + w[i] < .5) a += w[i++]; return { m: PL_GRID[i], sd: plStat(w).sd };
  };
  return { n: ids.length, c: ids.filter(good).length, nw: nw.length, all, score: fit(clamp(sd * 2, 60, 220)).m, est: fit(clamp(sd * 1.25, 40, 220)) };
}
function mockDone(R) {
  const L = mockSection(R, 'L'), Rd = mockSection(R, 'R');
  const fmt = R.x && R.x.fmt === 'msa' ? 'msa' : 'std';
  const row = { d: dayStr(), fmt, half: !!R.half, seal: R.seal || 0, total: L.score + Rd.score, L: L.score, R: Rd.score, raw: { L: [L.c, L.n], R: [Rd.c, Rd.n] }, ms: R.ms, units: R.units };
  S.mocks = S.mocks || []; S.mocks.push(row); if (S.mocks.length > 30) S.mocks.shift();
  if (fmt === 'msa') row.lv = R.x.lv;
  row.old = R.qids.length - L.nw - Rd.nw; if (L.all || Rd.all) row.all = 1;   /* questions déjà vues ; all : trop nombreuses, elles comptent quand même */
  S.sd = S.sd || { L: null, R: null };
  for (const [s, E] of [['L', L], ['R', Rd]]) { S.est[s] = E.est.m; S.sd[s] = Math.max(SD_FLOOR - 8, E.est.sd); }
  if (S.placement && S.placement.skipped && !S.start) S.start = { d: dayStr(), total: r5(S.est.L) + r5(S.est.R), L: r5(S.est.L), R: r5(S.est.R) };
  /* les questions de l'examen comptent comme vues, et les erreurs partent en révision */
  R.qids.forEach(id => { const a = R.ans[id]; const s = S.seen[id] || (S.seen[id] = [0, 0, '']); s[0]++; if (a && a.ok) s[1]++; s[2] = dayStr(); });
  R.mockRow = row; S.mockRun = null; if (window.missionByMock) missionByMock(R); snapshotHist(); save();
}
function mockSummary(R) {
  const m = R.mockRow; if (!m) return '';
  const parts = [1, 2, 3, 4, 5, 6, 7].map(p => { const ids = R.qids.filter(id => Q[id].u.p === p); const c = ids.filter(id => R.ans[id] && R.ans[id].ok).length; const r = ids.length ? c / ids.length : 0;
    const lv = r >= .75 ? ['solid', 'solide'] : r >= .55 ? ['mid', 'moyen'] : ['weak', 'fragile'];
    return `<div class="t-mrow t-lv-${lv[0]}"><span class="t-mp num">P${p}</span><span class="grow"><span class="t-mn">${PART[p].fr}</span><span class="t-mbar" aria-hidden="true"><i style="width:${Math.round(r * 100)}%"></i></span></span><span class="t-mv"><b class="num lvl-${lv[0]}">${c} / ${ids.length}</b><small class="lvl-${lv[0]}">${lv[1]}</small></span></div>`; }).join('');
  /* fourchette élargie quand des questions déjà vues sont mises de côté */
  const nq = m.raw.L[1] + m.raw.R[1], gap = S.target ? S.target - m.total : null, pm = r5((m.half || m.fmt === 'msa' ? 50 : 35) / Math.sqrt(m.all ? .5 : Math.max(.4, 1 - (m.old || 0) / nq)));
  return `<div class="card t-fiche t-mres"><div class="t-fl"><span class="eyebrow">${m.half ? 'Demi-examen · score estimé' : m.fmt === 'msa' ? "Examen d'une heure · score estimé" : 'Score estimé à l\'examen blanc'}</span>${gap != null ? (gap > 0 ? '<span class="stampx r">À revoir</span>' : '<span class="stampx ok r">Objectif atteint</span>') : ''}</div>
    <div class="t-score"><strong class="t-big m-trange num">${clamp(m.total - pm, 10, 990)} à ${clamp(m.total + pm, 10, 990)}</strong><span class="t-to num">/ 990</span></div>
    <div class="grid2 t-lr"><div><span class="eyebrow">Listening</span><b class="num">≈ ${m.L}</b><small class="num">sur 495</small></div><div><span class="eyebrow">Reading</span><b class="num">≈ ${m.R}</b><small class="num">sur 495</small></div></div>
    ${gap != null ? `<p class="t-mgap">${gap > 0 ? `${ICON.target}<span>Encore environ <b class="num">${gap}</b> points pour atteindre ${S.target}</span>` : `${ICON.check}<span>Objectif ${S.target} atteint sur cet examen</span>`}</p>` : ''}
    ${m.lv && (m.lv.L || m.lv.R) ? `<span class="t-pm">Difficulté de ta deuxième unité : <b class="num">${m.lv.L || '—'}/5</b> en Listening, <b class="num">${m.lv.R || '—'}/5</b> en Reading.</span>` : ''}
    ${m.all ? '<span class="t-pm"><b>Beaucoup de ces questions avaient déjà été vues :</b> ce score est moins sûr.</span>' : m.old ? `<span class="t-pm"><b class="num">${m.old}</b> question${m.old > 1 ? 's' : ''} déjà vue${m.old > 1 ? 's' : ''} : ${m.old > 1 ? 'elles ne comptent' : 'elle ne compte'} pas dans ce score.</span>` : ''}
    <span class="t-pm">Estimation calculée à partir de la difficulté de chaque question. Elle n'a jamais été comparée à de vrais résultats : seul un score officiel fait foi.</span></div>
  <div class="card t-mparts"><span class="eyebrow">Par partie</span>${parts}</div>`;
}
/* ---------- Écran d'accueil des examens ---------- */
const mockName = m => m.seal ? 'Examen scellé n°' + m.seal : m.fmt === 'msa' ? "Examen d'une heure" : m.half ? 'Demi-examen' : 'Examen complet';
VIEWS.mock = () => {
  const r = S.mockRun, msa = S.examFmt === 'msa', last = (S.mocks || []).slice(-5).reverse(), off = r ? 'disabled' : '';
  const n = r ? r.fmt === 'msa' ? 90 : r.qids.length : 0;
  const pause = r ? `<div class="card t-pause"><div class="t-fl"><span class="eyebrow">Examen en pause</span><span class="stampx r">En pause</span></div>
    <span class="t-pm"><b>${mockName(r)}</b> · <b class="num">${r.v === 2 ? r.idx : Math.min(r.idx, n)}</b> réponses sur ${n} · ${fmtDur(r.el || 0)} écoulées</span>
    <div class="bar"><i style="width:${Math.round(Math.min(r.idx, n) / n * 100)}%"></i></div>
    <button class="btn" data-act="mockresume">Reprendre</button><button class="btn ghost" data-act="mockdrop">Abandonner cet examen</button></div>` : '';
  const hist = last.length ? `<div class="card"><span class="eyebrow">Mes derniers examens</span><div class="t-hist">${last.map(m => `<div class="t-hrow"><span class="mono num">${shortDate(m.d)}</span><span class="grow">${mockName(m)} · ${fmtDur(m.ms || 0)}</span><b class="num">${m.total}</b></div>`).join('')}</div></div>` : '';
  const rules = [['1', "Mets tes écouteurs : l'audio passe une seule fois et s'enchaîne tout seul, au rythme de l'examen."], ['2', 'En Reading, tu vas et viens librement dans le temps prévu.'], ['3', 'Aucune correction avant la fin.'], ['4', "Si tu quittes, l'examen se met en pause et le chrono s'arrête."]];
  const split = (a, b, c, d) => `<span class="t-msplit"><span><span class="eyebrow">Listening</span>${a} Q · ${b} min</span><span><span class="eyebrow">Reading</span>${c} Q · ${d} min</span></span>`;
  const oneH = `<button type="button" class="plopt t-mopt" data-act="mockmsa" ${off}><span class="t-mtag">90 QUESTIONS · 1 H · VERSION ADAPTATIVE</span><b>Examen d'une heure</b>${split(45, 20, 45, 37)}
      <small>Deux unités par section. La seconde s'adapte à tes réponses, comme au vrai test.</small></button>`;
  const sealed = [1, 2].filter(k => sealUnits(k).length).map(k => { const dn = sealDone(k), nq = sealCompose(k).qids.length;
    return `<button type="button" class="plopt t-mopt" data-act="mocksealed" data-n="${k}" ${off}>
      <span class="t-mtag">${nq} QUESTIONS · 2 H · JAMAIS VUES</span><b>Examen scellé n°${k}</b>
      ${dn ? `<small>Passé le ${shortDate(dn.d)} · <b class="num">${dn.total}</b> / 990. Le refaire donnera un score moins sûr.</small>` : `<small>${k === 1 ? 'Pour savoir où tu en es vraiment.' : 'Pour mesurer ton progrès avant le jour J.'}</small>`}</button>`; }).join('');
  const composed = `<button type="button" class="plopt t-mopt" data-act="mockstart" data-half="0" ${off}><span class="t-mtag">200 QUESTIONS · 2 H</span><b>Examen complet</b>${split(100, 40, 100, 75)}</button>
    <button type="button" class="plopt t-mopt" data-act="mockstart" data-half="1" ${off}><span class="t-mtag">100 QUESTIONS · 1 H</span><b>Demi-examen</b>${split(50, 20, 50, 37)}<small>Les mêmes proportions. Estimation un peu moins précise.</small></button>`;
  const cap = mockCapacity(msa ? MOCK_MSA : MOCK_FULL), s = cap > 1 ? 's' : '';
  const stock = `<span class="sw-note">${cap > 0 ? `Il reste de quoi composer ${cap} examen${s} de ce format sans aucune question déjà vue. Tes missions puisent dans la même réserve.` : 'Les prochains examens contiendront des questions déjà vues : elles ne comptent pas dans le score.'} Conseil : les six dernières semaines, ${msa ? 'un par semaine' : 'un examen complet toutes les deux semaines'} ; le dernier, une semaine avant le jour J.</span>`;
  const sealNote = `<span class="sw-note">Leurs questions n'apparaissent jamais à l'entraînement : ton score n'est pas gonflé par des questions déjà vues. Passe le n°1 pour te situer, le n°2 dans les deux dernières semaines avant ta session.</span>`;
  const more = (t, h) => `<details class="card ex-more"><summary><b>${t}</b><span class="r-chev" aria-hidden="true">${ICON.chev}</span></summary><div class="col ex-morein">${h}</div></details>`;
  return `<div class="col t-mockv">
    <div class="sw-head"><button class="close" data-act="go" data-to="toeic" aria-label="Retour">${ICON.back}</button><div class="col grow" style="gap:2px"><span class="t-kick">LISTENING &amp; READING · RYTHME RÉEL</span><h1 class="h1">EXAMEN BLANC</h1></div></div>
    ${pause}
    ${fmtCard()}
    <div class="t-rules"><span class="eyebrow">Les règles</span>${rules.map(([k, t]) => `<div class="t-rule"><span class="dot">${k}</span><span>${t}</span></div>`).join('')}</div>
    ${msa ? `<span class="eyebrow t-sect">Ton format</span>${oneH}${stock}${more('Examens de 2 heures, format classique', `${sealNote}${sealed}${composed}`)}`
      : `${sealed ? `<span class="eyebrow t-sect">Examens scellés · la mesure la plus fiable</span>${sealNote}${sealed}<span class="eyebrow t-sect">Examens composés</span>` : ''}${composed}${stock}${more("Version adaptative d'une heure", oneH)}`}
    ${hist}
  </div>`;
};
/* Format de l'examen : deux versions officielles, choisies par l'organisme qui fait passer le test */
function fmtCard() {
  const f = S.examFmt || '', b = (k, t, s) => `<button type="button" class="t-opt ${f === k ? 'on' : ''}" data-act="examfmt" data-v="${k}" aria-pressed="${f === k}"><b>${t}</b><small>${s}</small></button>`;
  return `<div class="col ex-fmt"><span class="eyebrow">Le format de ton examen</span><div class="grid2 t-seg" role="group" aria-label="Format de mon examen">${b('std', '2 heures', '200 questions')}${b('msa', '1 heure', '90 questions')}</div>
    ${f ? '' : '<span class="pl-hint">Ta convocation indique la durée. Sans réponse, tu t\'entraînes sur le format de 2 heures.</span>'}</div>`;
}
window.startMock = () => go('mock');
Object.assign(ACT, {
  examfmt: el => { const v = el.dataset.v; S.examFmt = S.examFmt === v ? '' : v; save(); render(); },
  mockstart: el => { const half = el.dataset.half === '1'; const c = mockCompose(half); if (c.qids.length < (half ? 90 : 180)) { toast('La banque ne contient pas assez de questions pour cet examen.'); return; } GBOTExam.launch({ half, qids: c.qids }); },
  mockmsa: () => GBOTExam.launch({ fmt: 'msa' }),
  mocksealed: el => { const n = Number(el.dataset.n); const c = sealCompose(n); if (c.qids.length < 180) { toast('Cet examen scellé est incomplet.'); return; } GBOTExam.launch({ seal: n, qids: c.qids }); },
  mockresume: () => { const r = S.mockRun; if (!r) return; const ids = r.v === 2 ? r.x.blocks.flatMap(b => b.ids || []) : r.qids; if (!ids.length || !ids.every(id => Q[id])) { S.mockRun = null; save(); toast('Cet examen ne peut plus être repris.'); render(); return; } GBOTExam.resume(r); },
  mockdrop: () => { S.mockRun = null; save(); render(); }
});
