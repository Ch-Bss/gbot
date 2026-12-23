// « Mes pièges » : fausses alertes sur des élèves sans point faible, détection d'un vrai point faible
const { make, day } = require('./eleve.js'); const N = Number(process.argv[2] || 20); const PB = () => .72;
function go(ab, weak, seed) { const x = make(seed); x.GM.declare(ab[0] + ab[1] < 350 ? 'a' : ab[0] + ab[1] < 550 ? 'b' : 'd'); const r = {}; for (let d = 1; d <= 30; d++) { day(x, { L: ab[0], R: ab[1] }, { pb: PB, weak }); if (d === 14 || d === 30) r[d] = x.trapStats().top.map(t => t.code); x.clk.off += 864e5; } return r; }
let fa14 = 0, fa30 = 0, n = 0; const LV = [[165, 135], [250, 200], [330, 290]];
for (const ab of LV) for (let i = 0; i < N; i++) { const r = go(ab, null, 9000 + i * 13 + ab[0]); n++; if (r[14].length) fa14++; if (r[30].length) fa30++; }
console.log(`Sans point faible : piège annoncé à tort chez ${Math.round(100 * fa14 / n)} % des élèves à J14, ${Math.round(100 * fa30 / n)} % à J30 (${n} élèves)`);
const x = make(1), cnt = {}; for (const k in x.BANK.traps) { if (!x.Q[k] || x.Q[k].u.mock) continue; const c = x.BANK.traps[k]; cnt[c] = (cnt[c] || 0) + 1; } const codes = Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 6);
console.log('codes les plus fréquents', codes.map(c => c.join(' ')).join(', '));
for (const [code] of codes) { let a = 0, b = 0, m = 0; for (const ab of LV.slice(1)) for (let i = 0; i < Math.ceil(N / 3); i++) { const r = go(ab, code, 4000 + i * 17 + ab[0]); m++; if (r[14].includes(code)) a++; if (r[30].includes(code)) b++; } console.log(`  vrai point faible « ${code} » : repéré ${a}/${m} à J14, ${b}/${m} à J30`); }
