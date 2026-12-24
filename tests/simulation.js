// Contrôle chiffré de la mission : élèves simulés, 54 jours. Usage : node tests/simulation.js [nombre d'élèves par niveau]
const { make, day } = require('./eleve.js'); const N = Number(process.argv[2] || 12), DAYS = 54;
const avg = a => a.length ? a.reduce((p, c) => p + c, 0) / a.length : 0, pc = v => Math.round(100 * v);
const LV = [[140, 110], [165, 135], [200, 150], [250, 200], [330, 290], [400, 385], [460, 450]];
const band = t => t < 350 ? 'a' : t < 450 ? 'b' : t < 550 ? 'c' : t < 650 ? 'd' : t < 785 ? 'e' : 'f';
/* réussite aux bases : hypothèse prudente, qui dépend du niveau (62 % à 250, 80 % à 500) ; l'écoute de paires est plus facile à deviner */
const PB = t => k => Math.min(.95, .44 + t * .00072 + (k === 'p' ? .08 : 0));
function run([L, R], o = {}) {
  const out = { suc: [[], [], []], ex: [], ba: [], est: {}, lv: {}, first: [], over: {}, min: [], words: [], gram: [], cardsDay: [], re: [], sess: 0 }; const marks = [0, 7, 14, 28, 42, 54]; marks.forEach(m => { out.est[m] = []; out.lv[m] = []; out.over[m] = []; });
  for (let i = 0; i < (o.n || N); i++) {
    const x = make(500 + i * 37 + L), t = L + R; x.GM.declare(o.start || band(t)); out.est[0].push(x.totalEst()); out.lv[0].push(x.GM.mix().lv); let first = 0, ses = 0;
    for (let d = 1; d <= DAYS; d++) {
      if (!(o.week && (d - 1) % 7 >= o.week)) { ses++; const r = day(x, { L, R }, { pb: o.pb || PB(t), mem: .3 }); if (r.reok && !first) first = ses; out.re.push(r.rep); const w = d <= 7 ? 0 : d <= 21 ? 1 : 2; out.suc[w].push((r.base[0] + r.exam[0]) / Math.max(1, r.base[1] + r.exam[1])); out.ex.push(r.exam[0] / Math.max(1, r.exam[1])); if (r.base[1]) out.ba.push(r.base[0] / r.base[1]); out.min.push(r.min); out.cardsDay.push(r.cards); }
      if (out.est[d]) { out.est[d].push(x.totalEst()); out.lv[d].push(x.GM.mix().lv); const D = x.dayStr(); out.over[d].push(x.S.deck.filter(id => x.S.srs[id].due <= D).length); }
      x.clk.off += 864e5;
      if (d === 42) { out.words.push(x.missionCounts().words); out.gram.push(Object.keys(x.S.gramx).length); }
    }
    out.first.push(first); out.sess = ses;
  }
  return out;
}
module.exports = { run, LV, PB, avg };
if (require.main === module) {
  let bad = 0; const check = (ok, l) => { if (!ok) { bad++; console.log('   ÉCHEC :', l); } };
  for (const ab of LV) {
    const t = ab[0] + ab[1], r = run(ab);
    console.log(`\nNiveau ${t} · réussite mission S1 ${pc(avg(r.suc[0]))} %, S2-3 ${pc(avg(r.suc[1]))} %, ensuite ${pc(avg(r.suc[2]))} % (examen ${pc(avg(r.ex))} %, bases ${pc(avg(r.ba))} %)`);
    console.log('   dosage J0→J54', Object.values(r.lv).map(a => avg(a).toFixed(1)).join(' '), '· niveau estimé', Object.values(r.est).map(a => Math.round(avg(a))).join(' → '));
    console.log('   durée', avg(r.min).toFixed(0), 'min · cartes/jour', avg(r.cardsDay).toFixed(0), '· en retard J14/28/42/54', [14, 28, 42, 54].map(d => Math.round(avg(r.over[d]))).join('/'), '· reprises d\'erreurs', avg(r.re).toFixed(1) + '/j', '· question réussie qui revient', r.first.filter(Boolean).length ? 'dès la séance ' + Math.min(...r.first.filter(Boolean)) : 'aucune', '· mots acquis J42', Math.round(avg(r.words)), '· règles', Math.round(avg(r.gram)));
    { const e = r.est[54], m = avg(e), se = Math.sqrt(avg(e.map(v => (v - m) ** 2)) / e.length); check(Math.abs(m - t) <= 15 + 2 * se, 'dérive du niveau estimé'); }   /* 15 points, plus la marge due au petit nombre d'élèves simulés */ check(avg(r.over[42]) <= 60, 'cartes en retard'); check(!r.first.some(f => f && f < 30), 'redite trop tôt');
    if (t <= 450) check(avg(r.suc[2]) >= .54, 'mission trop dure'); check(avg(r.min) <= 20, 'mission trop longue');
  }
  console.log('\nDépart « Je n\'en ai pas »'); for (const ab of [[140, 110], [250, 200], [330, 290]]) { const r = run(ab, { start: 'none', n: 8 }); console.log('  ', ab[0] + ab[1], '· estimé J0/7/14/28', [0, 7, 14, 28].map(d => Math.round(avg(r.est[d]))).join(' → '), '· dosage', [0, 7, 14, 28].map(d => avg(r.lv[d]).toFixed(1)).join(' '), '· réussite S1', pc(avg(r.suc[0])), '% puis', pc(avg(r.suc[1])), '%'); }
  console.log('\nTrois séances par semaine'); for (const ab of [[165, 135], [250, 200]]) { const r = run(ab, { week: 3, n: 8 }); console.log('  ', ab[0] + ab[1], '· séances', r.sess, '· réussite', pc(avg(r.suc[2])), '% · en retard J42', Math.round(avg(r.over[42])), '· mots', Math.round(avg(r.words))); }
  console.log(bad ? `\n${bad} contrôle(s) en échec` : '\nTous les contrôles passent');
}
