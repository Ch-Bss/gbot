// Examens blancs : composition, unité 2 adaptée, précision du score, reprise.  Usage : node tests/examens.js [nombre d'élèves par niveau]
const { make, pick } = require('./eleve.js');
const N = Number(process.argv[2]) || 60, KO = []; const ok = (c, l) => { if (!c) { KO.push(l); console.log('   ÉCHEC : ' + l); } };
const avg = L => L.reduce((a, b) => a + b, 0) / L.length, sd = L => { const m = avg(L); return Math.sqrt(avg(L.map(v => (v - m) ** 2))); };
function play(x, start, ab) {   // déroule l'examen section par section, comme le ferait l'horloge
  start(); let g = 0; const lv = {};
  while (x.RUN && !x.RUN.done && g++ < 9) { const X = x.RUN.x, b = X.blocks[X.b]; b.ids.forEach(id => { X.sel[id] = pick(x, id, ab, {}); }); x.ACT.exend(); if (x.RUN && !x.RUN.done && x.RUN.x.inter) x.ACT.exnow(); }
  return x.RUN.mockRow;
}
const F = { 'une heure (adaptatif)': x => x.ACT.mockmsa(), 'demi-examen': x => x.ACT.mockstart({ dataset: { half: '1' } }), 'complet': x => x.ACT.mockstart({ dataset: { half: '0' } }), 'scellé n°1': x => x.ACT.mocksealed({ dataset: { n: '1' } }) };
{ const x = make(3); x.S = x.freshState(); x.GM.declare('c'); const E = x.ctx.GBOTExam;
  x.ACT.mockmsa(); const X = x.RUN.x; const cnt = ids => ids.reduce((o, id) => { const p = x.Q[id].u.p; o[p] = (o[p] || 0) + 1; return o; }, {});
  const same = (a, b, l) => ok(JSON.stringify(a) === JSON.stringify(b), l + ' : ' + JSON.stringify(a));
  same(cnt(X.blocks[0].ids), { 1: 3, 2: 4, 3: 9, 4: 9 }, 'Listening unité 1'); x.ACT.exend(); x.ACT.exnow(); same(cnt(X.blocks[1].ids), { 2: 5, 3: 9, 4: 6 }, 'Listening unité 2'); x.ACT.exend(); x.ACT.exnow(); same(cnt(X.blocks[2].ids), { 5: 5, 6: 4, 7: 16 }, 'Reading unité 1'); x.ACT.exend(); x.ACT.exnow(); same(cnt(X.blocks[3].ids), { 5: 7, 6: 4, 7: 9 }, 'Reading unité 2');
  ok(x.RUN.qids.length === 90 && new Set(x.RUN.qids).size === 90, '90 questions différentes'); ok(!x.RUN.qids.some(id => x.Q[id].u.seal), 'aucune question scellée');
  ok(X.lv.L === 1 && X.lv.R === 1, 'aucune réponse juste : unité 2 facile ' + JSON.stringify(X.lv)); x.ACT.exend(); ok(x.S.mocks.length === 1 && x.S.mocks[0].fmt === 'msa' && x.S.mockRun === null, 'examen enregistré');
  console.log('Composition de la version adaptative : 25 + 20 et 25 + 20 questions'); }
{ const x = make(5); x.S = x.freshState(); x.GM.declare('c'); const t = {}; for (const k in F) { const L = []; for (let i = 0; i < 12; i++) { F[k](x); const E = x.ctx.GBOTExam, X = x.RUN.x; let s = E.secs(E.unitsOf(X.blocks[0].ids)); if (X.fmt === 'msa') { X.blocks[0].ids.forEach(id => { X.sel[id] = x.Q[id].q.a; }); x.ACT.exend(); s += E.secs(E.unitsOf(X.blocks[1].ids)); } L.push(s / 60); } t[k] = avg(L).toFixed(1); } console.log('Durée du Listening, en minutes :', JSON.stringify(t)); }
for (const [L, R] of [[160, 130], [265, 235], [375, 340], [440, 405]]) {
  const line = []; for (const k in F) { const e = [], lv = [0, 0]; for (let i = 0; i < N; i++) { const x = make(1000 + i * 7 + L); x.S = x.freshState(); x.GM.declare('c'); const m = play(x, () => F[k](x), { L, R }), nq = m.raw.L[1] + m.raw.R[1]; ok(nq === (/heure/.test(k) ? 90 : /demi/.test(k) ? 100 : 200), `${k} : ${nq} questions`); e.push(m.total - L - R); if (m.lv) { lv[0] += m.lv.L; lv[1] += m.lv.R; } } line.push(`${k} ${avg(e) >= 0 ? '+' : ''}${avg(e).toFixed(0)} ± ${sd(e).toFixed(0)}${lv[0] ? ` (unité 2 : ${(lv[0] / N).toFixed(1)} et ${(lv[1] / N).toFixed(1)}/5)` : ''}`); ok(Math.abs(avg(e)) < 25 + 2 * sd(e) / Math.sqrt(N), `biais ${k} au niveau ${L + R}`); }
  console.log(`Niveau vrai ${L + R} · écart du score : ${line.join(' · ')}`);
}
{ const x = make(9); x.S = x.freshState(); x.GM.declare('c'); let used = new Set(), n = 0; for (let i = 0; i < 12; i++) { const m = play(x, () => x.ACT.mockmsa(), { L: 300, R: 300 }); if (m.units.some(u => used.has(u))) break; m.units.forEach(u => used.add(u)); n++; } console.log('Examens d\'une heure entièrement inédits à la suite :', n); ok(n >= 5, 'au moins cinq examens inédits'); }
console.log(KO.length ? `\n${KO.length} contrôle(s) en échec` : '\nTous les contrôles passent'); process.exit(KO.length ? 1 : 0);
