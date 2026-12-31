/* Phrases traduites : phrases-fr.json (anglais → français, relu à la main) → src/dico/phrases.json (français seul, par exercice).
   Usage, depuis la racine : node fabrique/traductions/range.js          range et signale ce qui manque
                             node fabrique/traductions/range.js --voir   liste les phrases sans traduction, prêtes à traduire
                             node fabrique/traductions/range.js --juste  dit seulement si src/dico/phrases.json est à jour (tests/mot.py)
   Le découpeur est celui de l'application (Mot.phrases, src/js/mot.js) : l'ordre des lignes est donc forcément le bon.
   Les examens scellés sont laissés de côté : on ne les voit qu'à l'examen, où la note ne s'ouvre pas. */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..', '..') + '/', { ctx, BANK } = require(R + 'tests/eleve.js').make(1);
const F = JSON.parse(fs.readFileSync(__dirname + '/phrases-fr.json', 'utf8')), O = {}, manque = [], vus = new Set();
/* rien à traduire : en-têtes d'e-mail, formules d'adresse, adresses postales */
const vide = x => /^(To|From|Date|Cc|CC)\s*:/.test(x) || /^Dear (Mr|Ms|Mrs|Dr)s?\.? [\w' -]+[,:]?$/.test(x) || /^\d+[\w ,.-]*(Street|Road|Avenue|Lane|Drive)[\w ,.-]*$/.test(x);
for (const u of BANK.units) {
  if (u.seal) continue;
  O[u.id] = ctx.Mot.phrases(u).map(e => { if (!(e in F)) { if (!vide(e)) manque.push([u.id, e]); return ''; } vus.add(e); return F[e].replace(/'/g, '’').replace(/\n/g, ' ').replace(/^• /, ''); }).join('\n');
}
if (process.argv.includes('--voir')) { let v = ''; for (const [u, e] of manque) { if (u !== v) console.log('#' + (v = u)); console.log(e); } }
else if (process.argv.includes('--juste')) { const ok = !manque.length && fs.readFileSync(R + 'src/dico/phrases.json', 'utf8') === JSON.stringify(O); console.log(ok ? 'à jour' : `à refaire (${manque.length} phrases à traduire)`); process.exit(ok ? 0 : 1); }
else {
  fs.writeFileSync(R + 'src/dico/phrases.json', JSON.stringify(O));
  const n = Object.values(O).reduce((s, x) => s + x.split('\n').length, 0), v = Object.values(O).reduce((s, x) => s + x.split('\n').filter(y => !y).length, 0);
  console.log(Object.keys(O).length, 'exercices,', n, 'phrases dont', v, 'sans rien à traduire ;', manque.length, 'à traduire ;', Object.keys(F).filter(e => !vus.has(e)).length, 'traductions qui ne servent plus');
}
