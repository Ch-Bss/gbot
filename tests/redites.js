// Redites et examens tardifs : que revoit un élève simulé, et le score d'examen reste-t-il juste quand la banque s'use ?
// Usage : node tests/redites.js [élèves par niveau] [semaines] [mission|plus10|exam1h|exam2h, plusieurs séparés par une virgule]
const { make, day, pick, playRun } = require('./eleve.js'), { PB } = require('./simulation.js');
const N = Number(process.argv[2]) || 4, W = Number(process.argv[3]) || 10, MODES = (process.argv[4] || 'mission,exam1h').split(',');
const avg = a => a.length ? a.reduce((p, c) => p + c, 0) / a.length : 0, sd = a => { const m = avg(a); return Math.sqrt(avg(a.map(v => (v - m) ** 2))); };
const band = t => t < 350 ? 'a' : t < 450 ? 'b' : t < 550 ? 'c' : t < 650 ? 'd' : t < 785 ? 'e' : 'f', KO = [];
const ok = (c, l) => { if (!c) { KO.push(l); console.log('   ÉCHEC : ' + l); } };
/* neuve : aucune question du document déjà vue ; veille : erreur de la veille ; ratee : ratée il y a plus de 14 jours ; juste : déjà réussie */
function cat(x, id, T) { if (T && T.retry.includes(id)) return 'veille'; const s = x.unitQids(x.Q[id].u).map(q => x.S.seen[q]).filter(Boolean); return !s.length ? 'neuve' : s.some(e => e[1] < e[0]) ? 'ratee' : 'juste'; }
function exam(x, ab, long) {   // à l'examen, une question déjà vue est retrouvée de mémoire une fois sur deux
  const before = new Set(Object.keys(x.S.seen).filter(q => x.S.seen[q][0])); long ? x.ACT.mockstart({ dataset: { half: '0' } }) : x.ACT.mockmsa(); let g = 0;
  while (x.RUN && !x.RUN.done && g++ < 9) { const X = x.RUN.x; X.blocks[X.b].ids.forEach(id => { X.sel[id] = pick(x, id, ab, { mem: .5 }); }); x.ACT.exend(); if (x.RUN && !x.RUN.done && x.RUN.x.inter) x.ACT.exnow(); }
  const q = x.RUN.qids; return { total: x.RUN.mockRow.total, vu: q.filter(id => before.has(id)).length / q.length };
}
for (const mode of MODES) for (const [L, R] of [[140, 110], [250, 200], [330, 290], [400, 385]]) {
  const ab = { L, R }, t = L + R, wk = Array.from({ length: W }, () => ({ neuve: 0, veille: 0, ratee: 0, juste: 0, q: 0 })), first = [], ex = [];
  for (let i = 0; i < N; i++) { const x = make(900 + i * 41 + t); x.GM.declare(band(t)); let f = 0;
    for (let d = 1; d <= W * 7; d++) { const w = wk[Math.floor((d - 1) / 7)], count = (ids, T) => ids.forEach(id => { const k = cat(x, id, T); w[k]++; w.q++; if (k === 'juste' && !f) f = d; });
      x.GM.mission(); const T = x.todaySet(); count(T.qids, T); day(x, ab, { pb: PB(t), mem: .3 });
      if (mode === 'plus10') { x.ACT.bonusset(); count(x.RUN.qids); playRun(x, ab, { mem: .3 }); }
      if ((mode === 'exam1h' && d % 7 === 0) || (mode === 'exam2h' && d % 14 === 0)) { const r = exam(x, ab, mode === 'exam2h'); (ex[d / 7] = ex[d / 7] || []).push(r); }
      x.clk.off += 864e5; }
    first.push(f); }
  const jours = first.filter(Boolean); console.log(`\nNiveau ${t} · ${mode} · ${(wk.reduce((s, w) => s + w.q, 0) / N / W / 7).toFixed(0)} questions par jour · déjà réussie reposée : ${jours.length ? `dès le jour ${Math.min(...jours)} (${jours.length} élèves sur ${N})` : `jamais en ${W} semaines`}`);
  for (const [k, l] of [['neuve', 'jamais vues %'], ['veille', 'erreurs de la veille %'], ['ratee', 'ratées, 14 jours et + %'], ['juste', 'déjà réussies %']]) console.log('   ' + l.padEnd(24) + wk.map(w => (100 * w[k] / Math.max(1, w.q)).toFixed(0).padStart(4)).join(''));
  if (ex.length) console.log('   examens : ' + ex.map((e, i) => { if (!e) return ''; const b = e.map(r => r.total - t), m = avg(b); ok(Math.abs(m) < 45 + 2 * sd(b) / Math.sqrt(N), `score faussé au niveau ${t}, semaine ${i}`); return `S${i} ${m >= 0 ? '+' : ''}${m.toFixed(0)} ± ${sd(b).toFixed(0)} (vues ${(100 * avg(e.map(r => r.vu))).toFixed(0)} %)`; }).filter(Boolean).join(' · '));
  if (mode === 'mission') ok(!jours.length, `question déjà réussie reposée au niveau ${t}`);
}
console.log(KO.length ? `\n${KO.length} contrôle(s) en échec` : '\nTous les contrôles passent'); process.exit(KO.length ? 1 : 0);
