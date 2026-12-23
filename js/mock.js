/* ===== Examens blancs L&R : composition au format officiel, reprise, score ===== */
/* Un examen est composé au lancement à partir de la banque, selon les quotas officiels par partie.
   Priorité aux unités jamais utilisées dans un examen blanc précédent, puis aux moins vues à l'entraînement,
   avec un mélange de difficultés proche de l'examen. Deux examens successifs sont donc différents. */
const MOCK_FULL = { 1: 6, 2: 25, 3: 13, 4: 10, 5: 30, 6: 4, p7multi: 5, p7single: 29 };   // 100 + 100 questions
const MOCK_HALF = { 1: 3, 2: 14, 3: 6, 4: 5, 5: 15, 6: 2, p7multi: 1, p7single: 22 };     // 50 + 50 questions
const MOCK_DMIX = [1, 2, 3, 4, 5, 2, 3, 4, 3, 2, 3, 4, 1, 5, 2, 3, 4, 3, 2, 5];         // ≈ 10 % d1, 25 % d2, 30 % d3, 20 % d4, 15 % d5
TAB_OF.mock = 'toeic';

function mockUsed() { const m = {}; (S.mocks || []).forEach(x => (x.units || []).forEach(id => { m[id] = (m[id] || 0) + 1; })); return m; }
function mockSeen(u) { return unitQids(u).reduce((s, id) => s + (S.seen[id] ? S.seen[id][0] : 0), 0); }
function mockPick(pool, n, used, taken, qTarget) {
  /* n unités (ou, si qTarget est donné, des unités totalisant exactement qTarget questions) */
  const out = []; let k = 0, left = qTarget || 0;
  while (qTarget ? left > 0 : out.length < n) {
    const dT = MOCK_DMIX[k++ % MOCK_DMIX.length];
    let best = null, bs = 1e9;
    for (const u of pool) {
      if (taken.has(u.id)) continue;
      if (qTarget) { const r = left - u.qs.length; if (r < 0 || r === 1) continue; if ((r === 2 || r === 3 || r === 4) && !pool.some(v => v !== u && !taken.has(v.id) && v.qs.length === r) && !(r === 4 && pool.filter(v => v !== u && !taken.has(v.id) && v.qs.length === 2).length >= 2)) continue; }
      const sc = (used[u.id] || 0) * 100 + Math.min(mockSeen(u), 6) * 3 + Math.abs(u.d - dT) * 2 + Math.random();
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
function mockCapacity() {
  /* nombre d'examens complets entièrement inédits encore possibles */
  const used = mockUsed(); const free = (f) => BANK.units.filter(u => !u.seal && f(u) && !used[u.id]);
  const q = MOCK_FULL;
  return Math.floor(Math.min(free(u => u.p === 1).length / q[1], free(u => u.p === 2).length / q[2], free(u => u.p === 3).length / q[3], free(u => u.p === 4).length / q[4],
    free(u => u.p === 5).length / q[5], free(u => u.p === 6).length / q[6], free(u => u.p === 7 && u.docs.length > 1 && u.qs.length === 5).length / q.p7multi,
    free(u => u.p === 7 && u.docs.length === 1).reduce((s, u) => s + u.qs.length, 0) / q.p7single));
}
/* Score de section : même modèle que le test de niveau, appliqué à toutes les réponses de la section */
function mockSection(R, sec) {
  let w = plNorm(PL_GRID.map(t => Math.exp(-((t - 250) ** 2) / (2 * 220 * 220))));
  let n = 0, c = 0;
  R.qids.forEach(id => { if (secOf(id) !== sec) return; const a = R.ans[id]; const ok = !!(a && a.ok); n++; if (ok) c++; w = plUpdate(w, Q[id].u.d, nopt(id), ok); });
  return { n, c, score: clamp(r5(plStat(w).m), 5, 495) };
}
/* Chrono imposé : Listening 45 min puis Reading 75 min (23 et 37 pour un demi-examen). Le temps non utilisé ne se reporte pas. */
const mockLimit = (half, sec) => (half ? { L: 23, R: 37 } : { L: 45, R: 75 })[sec] * 60000;
function mockTime() { /* met à jour le temps consommé de la section en cours et renvoie le temps restant */
  const now = Date.now(), id = curQid(), sec = id ? secOf(id) : RUN.tsec;
  if (RUN.tsec) RUN.used[RUN.tsec] += now - RUN.ts;
  RUN.tsec = sec; RUN.ts = now;
  return { sec, left: mockLimit(RUN.half, sec) - RUN.used[sec] };
}
function mockClock() { const x = mockTime(); return fmtClock(Math.max(0, x.left)) + ' · ' + (x.sec === 'L' ? 'Listening' : 'Reading'); }
function mockTimeUp(sec) {
  Voice.stop();
  if (sec === 'L') {
    const k = RUN.qids.findIndex(id => secOf(id) === 'R');
    if (k > RUN.idx) { RUN.idx = k; RUN.sel = null; RUN.qt = Date.now(); RUN.audioEnd = null; mockTime(); mockSave(); toast('Fin du temps de Listening : tu passes au Reading.'); render(); window.scrollTo(0, 0); return; }
  }
  toast('Temps écoulé : l\'examen est terminé.');
  RUN.idx = RUN.qids.length; finishRun();
}
setInterval(() => {
  if (!RUN || RUN.mode !== 'mock' || RUN.done || UI.screen !== 'run' || !curQid()) return;
  const x = mockTime(); if (x.left <= 0) mockTimeUp(x.sec);
}, 1000);
function mockSave() { if (!RUN || RUN.mode !== 'mock') return; if (!RUN.done && curQid()) mockTime(); S.mockRun = { half: RUN.half, seal: RUN.seal || 0, units: RUN.units, qids: RUN.qids, ans: RUN.ans, idx: RUN.idx, el: Date.now() - RUN.t0, used: { L: RUN.used.L, R: RUN.used.R } }; save(); }
function mockLaunch(o) {
  startRun({
    mode: 'mock', title: o.seal ? 'Examen scellé n°' + o.seal : o.half ? 'Demi-examen blanc' : 'Examen blanc', half: o.half, seal: o.seal || 0, units: o.units, qids: o.qids, ans: o.ans || {}, idx: o.idx || 0,
    t0: Date.now() - (o.el || 0), used: { L: (o.used && o.used.L) || 0, R: (o.used && o.used.R) || 0 }, tsec: null, ts: Date.now(), clock: mockClock, feedback: false, replay: false, K: 0, back: 'toeic',
    countLabel: () => { const id = curQid(); const p = Q[id].u.p; return `Question ${RUN.idx + 1} / ${RUN.qids.length} · Part ${p}`; },
    headExtra: mockHead,
    onAnswer: () => { setTimeout(mockSave, 0); },
    onQuit: () => { mockSave(); toast('Examen mis en pause, chrono arrêté. Tu le retrouveras dans l\'onglet TOEIC.'); },
    onDone: mockDone,
    summaryExtra: mockSummary
  });
}
function mockHead() {
  const id = curQid(); const sec = secOf(id);
  const first = RUN.idx === 0 || secOf(RUN.qids[RUN.idx - 1]) !== sec;
  const ref = RUN.half ? { L: '23 min', R: '37 min' } : { L: '45 min', R: '75 min' };
  return first ? `<div class="t-mhead" role="note"><div class="t-mhl"><strong>${sec === 'L' ? 'Listening' : 'Reading'}</strong><span class="num">${ref[sec]} · temps imposé</span></div><span>${sec === 'L' ? 'Chaque audio ne passe qu\'une fois, comme le jour J. Mets des écouteurs. À la fin du temps, tu passes au Reading.' : 'À la fin du temps, l\'examen s\'arrête et les questions sans réponse comptent comme fausses.'}</span></div>` : '';
}
function mockDone(R) {
  const L = mockSection(R, 'L'), Rd = mockSection(R, 'R');
  const row = { d: dayStr(), half: !!R.half, seal: R.seal || 0, total: L.score + Rd.score, L: L.score, R: Rd.score, raw: { L: [L.c, L.n], R: [Rd.c, Rd.n] }, ms: R.ms, units: R.units };
  S.mocks = S.mocks || []; S.mocks.push(row); if (S.mocks.length > 30) S.mocks.shift();
  /* l'examen blanc pèse lourd dans l'estimation : 60 % (40 % pour un demi-examen) */
  const k = R.half ? 0.4 : 0.6;
  S.est.L = S.est.L == null ? L.score : S.est.L * (1 - k) + L.score * k;
  S.est.R = S.est.R == null ? Rd.score : S.est.R * (1 - k) + Rd.score * k;
  /* incertitude après l'examen blanc : moyenne pondérée de deux estimations indépendantes */
  const msd = R.half ? 30 : 22; S.sd = S.sd || { L: null, R: null };
  ['L', 'R'].forEach(s => { const o = S.sd[s] == null ? 110 : S.sd[s]; S.sd[s] = Math.max(SD_FLOOR - 8, Math.sqrt(((1 - k) * o) ** 2 + (k * msd) ** 2)); });
  if (S.placement && S.placement.skipped && !S.start) S.start = { d: dayStr(), total: r5(S.est.L) + r5(S.est.R), L: r5(S.est.L), R: r5(S.est.R) };
  /* les questions de l'examen comptent comme vues, et les erreurs partent en révision */
  R.qids.forEach(id => { const a = R.ans[id]; const s = S.seen[id] || (S.seen[id] = [0, 0, '']); s[0]++; if (a && a.ok) s[1]++; s[2] = dayStr(); });
  R.mockRow = row; S.mockRun = null; snapshotHist(); save();
}
function mockSummary(R) {
  const m = R.mockRow; if (!m) return '';
  const parts = [1, 2, 3, 4, 5, 6, 7].map(p => { const ids = R.qids.filter(id => Q[id].u.p === p); const c = ids.filter(id => R.ans[id] && R.ans[id].ok).length; const r = ids.length ? c / ids.length : 0;
    const lv = r >= .75 ? ['solid', 'solide'] : r >= .55 ? ['mid', 'moyen'] : ['weak', 'fragile'];
    return `<div class="t-mrow t-lv-${lv[0]}"><span class="t-mp num">P${p}</span><span class="grow"><span class="t-mn">${PART[p].fr}</span><span class="t-mbar" aria-hidden="true"><i style="width:${Math.round(r * 100)}%"></i></span></span><span class="t-mv"><b class="num lvl-${lv[0]}">${c} / ${ids.length}</b><small class="lvl-${lv[0]}">${lv[1]}</small></span></div>`; }).join('');
  const gap = S.target ? S.target - m.total : null;
  return `<div class="card t-fiche t-mres"><div class="t-fl"><span class="eyebrow">${m.half ? 'Demi-examen · score estimé' : 'Score estimé à l\'examen blanc'}</span>${gap != null ? (gap > 0 ? '<span class="stampx r">À revoir</span>' : '<span class="stampx ok r">Objectif atteint</span>') : ''}</div>
    <div class="t-score"><strong class="t-big m-trange num">${clamp(m.total - (m.half ? 50 : 35), 10, 990)} à ${clamp(m.total + (m.half ? 50 : 35), 10, 990)}</strong><span class="t-to num">/ 990</span></div>
    <div class="grid2 t-lr"><div><span class="eyebrow">Listening</span><b class="num">≈ ${m.L}</b><small class="num">sur 495</small></div><div><span class="eyebrow">Reading</span><b class="num">≈ ${m.R}</b><small class="num">sur 495</small></div></div>
    ${gap != null ? `<p class="t-mgap">${gap > 0 ? `${ICON.target}<span>Encore environ <b class="num">${gap}</b> points pour atteindre ${S.target}</span>` : `${ICON.check}<span>Objectif ${S.target} atteint sur cet examen</span>`}</p>` : ''}
    <span class="t-pm">Estimation calculée à partir de la difficulté de chaque question. Elle n'a jamais été comparée à de vrais résultats : seul un score officiel fait foi.</span></div>
  <div class="card t-mparts"><span class="eyebrow">Par partie</span>${parts}</div>`;
}
VIEWS.mock = () => {
  const r = S.mockRun, cap = mockCapacity(), last = (S.mocks || []).slice(-5).reverse();
  const resume = r ? `<div class="card t-pause"><div class="t-fl"><span class="eyebrow">Examen en pause</span><span class="stampx r">En pause</span></div>
    <span class="t-pm"><b>${r.seal ? 'Examen scellé n°' + r.seal : r.half ? 'Demi-examen' : 'Examen complet'}</b> · question <b class="num">${Math.min(r.idx + 1, r.qids.length)}</b> sur ${r.qids.length} · ${fmtDur(r.el || 0)} écoulées</span>
    <div class="bar"><i style="width:${Math.round(Math.min(r.idx, r.qids.length) / r.qids.length * 100)}%"></i></div>
    <button class="btn" data-act="mockresume">Reprendre</button><button class="btn ghost" data-act="mockdrop">Abandonner cet examen</button></div>` : '';
  const hist = last.length ? `<div class="card"><span class="eyebrow">Mes derniers examens</span><div class="t-hist">${last.map(m => `<div class="t-hrow"><span class="mono num">${shortDate(m.d)}</span><span class="grow">${m.seal ? 'scellé n°' + m.seal : m.half ? 'demi-examen' : 'complet'} · ${fmtDur(m.ms || 0)}</span><b class="num">${m.total}</b></div>`).join('')}</div></div>` : '';
  const rules = [['1', 'Mêmes parties et mêmes proportions que le vrai TOEIC.'], ['2', 'Une seule écoute, aucune correction avant la fin.'], ['3', 'Chrono imposé, section par section, comme le jour J.'], ['4', 'Si tu quittes, l\'examen se met en pause et le chrono s\'arrête.']];
  return `<div class="col t-mockv">
    <div class="sw-head"><button class="close" data-act="go" data-to="toeic" aria-label="Retour">${ICON.back}</button><div class="col grow" style="gap:2px"><span class="t-kick">LISTENING &amp; READING · FORMAT RÉEL</span><h1 class="h1">EXAMEN BLANC</h1></div></div>
    <div class="t-rules"><span class="eyebrow">Les règles</span>${rules.map(([n, t]) => `<div class="t-rule"><span class="dot">${n}</span><span>${t}</span></div>`).join('')}</div>
    ${resume}
    ${[1, 2].some(n => sealUnits(n).length) ? `<span class="eyebrow t-sect">Examens scellés · la mesure la plus fiable</span>
    <span class="sw-note">Leurs questions n'apparaissent jamais à l'entraînement : ton score n'est pas gonflé par des questions déjà vues. Passe le n°1 pour te situer, le n°2 dans les deux dernières semaines avant ta session.</span>
    ${[1, 2].filter(n => sealUnits(n).length).map(n => { const dn = sealDone(n); const nq = sealCompose(n).qids.length;
      return `<button type="button" class="plopt t-mopt" data-act="mocksealed" data-n="${n}" ${r ? 'disabled' : ''}>
      <span class="t-mtag">${nq} QUESTIONS · 2 H · JAMAIS VUES</span><b>Examen scellé n°${n}</b>
      ${dn ? `<small>Passé le ${shortDate(dn.d)} · <b class="num">${dn.total}</b> / 990. Le refaire donnera un score gonflé.</small>` : `<small>${n === 1 ? 'Pour savoir où tu en es vraiment.' : 'Pour mesurer ton progrès avant le jour J.'}</small>`}</button>`; }).join('')}
    <span class="eyebrow t-sect">Examens composés</span>` : ''}
    <button type="button" class="plopt t-mopt" data-act="mockstart" data-half="0" ${r ? 'disabled' : ''}>
      <span class="t-mtag">200 QUESTIONS · 2 H</span><b>Examen complet</b>
      <span class="t-msplit"><span><span class="eyebrow">Listening</span>100 Q · 45 min</span><span><span class="eyebrow">Reading</span>100 Q · 75 min</span></span></button>
    <button type="button" class="plopt t-mopt" data-act="mockstart" data-half="1" ${r ? 'disabled' : ''}>
      <span class="t-mtag">100 QUESTIONS · 1 H</span><b>Demi-examen</b>
      <span class="t-msplit"><span><span class="eyebrow">Listening</span>50 Q · 23 min</span><span><span class="eyebrow">Reading</span>50 Q · 37 min</span></span>
      <small>Les mêmes proportions. Estimation un peu moins précise.</small></button>
    <span class="sw-note">${cap > 0 ? `Encore ${cap} examen${cap > 1 ? 's' : ''} complet${cap > 1 ? 's' : ''} entièrement inédit${cap > 1 ? 's' : ''}. Ensuite, les questions les plus anciennes reviennent.` : 'Tu as épuisé les examens entièrement inédits : les prochains reprennent les questions les plus anciennes.'} Conseil : un examen complet toutes les deux semaines, et un dernier une semaine avant le jour J.</span>
    ${hist}
  </div>`;
};
window.startMock = () => go('mock');
Object.assign(ACT, {
  mockstart: el => { const half = el.dataset.half === '1'; const c = mockCompose(half); if (c.qids.length < (half ? 90 : 180)) { toast('La banque ne contient pas assez de questions pour cet examen.'); return; } mockLaunch({ half, units: c.units, qids: c.qids }); mockSave(); },
  mockresume: () => { const r = S.mockRun; if (!r) return; const ok = r.qids.every(id => Q[id]); if (!ok) { S.mockRun = null; save(); toast('Cet examen ne peut plus être repris.'); render(); return; } if (r.idx >= r.qids.length) r.idx = r.qids.length - 1; mockLaunch(r); },
  mocksealed: el => { const n = Number(el.dataset.n); const c = sealCompose(n); if (c.qids.length < 180) { toast('Cet examen scellé est incomplet.'); return; } mockLaunch({ half: false, seal: n, units: c.units, qids: c.qids }); mockSave(); },
  mockdrop: () => { S.mockRun = null; save(); render(); }
});
