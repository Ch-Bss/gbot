/* Relève tout ce que la note montre, mot par mot, avec le vrai code de l'application et sans navigateur.
   node fabrique/traductions/releve.js /tmp/releve.jsonl
   Une ligne par mot : exercice, n° de phrase, n° du mot, mot, mot du dictionnaire, nature, traduction, ligne du dessous, forme, expression, phrase (au premier mot), traduction de l'expression.
   À côté, releve.sens.json : tous les sens possibles de chaque mot. Les deux servent à croise.py. */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '../../'), SRC = R + 'src/', x = require(R + 'tests/eleve.js').make(1), ctx = x.ctx, sortie = process.argv[2] || '/tmp/releve.jsonl';
ctx.fetch = f => Promise.resolve({ ok: true, json: () => Promise.resolve(JSON.parse(fs.readFileSync(SRC + f, 'utf8'))), arrayBuffer: () => Promise.resolve(fs.readFileSync(SRC + f).buffer) });
(async () => {
  await ctx.Dico.charge(); const ch = ctx.Dico.cherche, vus = new Map(); ctx.Dico.cherche = w => { if (!vus.has(w)) vus.set(w, ch(w)); return vus.get(w); };
  await ctx.Mot.prepare(); const O = [], RX = /[ap]\.m\.|[A-Za-zÀ-ÖØ-öø-ÿ]+(?:['’\-][A-Za-zÀ-ÖØ-öø-ÿ]+)*/gi, TE = new Map(), mots = new Set(), N = JSON.parse(fs.readFileSync(SRC + 'dico/natures.json', 'utf8'));
  const tre = (f, u) => { const k = u + f.w; if (!TE.has(k)) TE.set(k, ctx.Mot.trExpr(f, u)); return TE.get(k); };
  for (const u of x.BANK.units) { if (u.seal) continue; let s = 0;   /* examens scellés : pas de phrase traduite, rien à croiser */
    for (const t of ctx.Mot.textes(u)) for (const l of ctx.Mot.coupe(t, true)) { const J = []; let m, fin = 0; RX.lastIndex = 0;
      while ((m = RX.exec(l))) if (!(m[0].length < 3 && /\d/.test(l[m.index - 1] || ''))) { J.push({ t: m[0], a: m.index, b: m.index + m[0].length, n: { data: l }, coupe: /[.!?:;,()\n—\d]|_{2}/.test(l.slice(fin, m.index)) }); fin = m.index + m[0].length; }
      J.forEach((j, i) => { const f = ctx.Mot.fiche(j.t, u.id, J, i); mots.add(j.t.replace(/’/g, "'").toLowerCase().replace(/'s$|'$/, '')); O.push(JSON.stringify([u.id, s, i, j.t, f.base || '', f.p || '', f.tr || '', f.sous || '', f.forme || '', f.e ? f.e.f.w : '', i === 0 ? l : 0, f.e ? tre(f.e.f, u.id) : ''])); }); s++; } }
  const S = {};
  for (const w of mots) { const r = ctx.Dico.cherche(w), L = [], vu = new Set();
    for (const f of r.en.filter(z => z.w.toLowerCase() === w && !(z.s[0] && z.s[0].p === 'm')).concat(r.formes)) for (const p of new Set(f.s.map(z => z.p))) { const k = f.w.toLowerCase() + ':' + p; if (p === 'z' || vu.has(k)) continue; vu.add(k); L.push([f.w, p, ctx.Dico.sensDe(f, p).s.map(z => z.t).slice(0, 12), N['%'][k] || '']); }
    for (const k in N['%']) if (k.startsWith(w + ':') && !vu.has(k)) L.push([w, k.split(':')[1], [], N['%'][k]]);
    if (L.length) S[w] = L; }
  fs.writeFileSync(sortie, O.join('\n') + '\n'); fs.writeFileSync(sortie.replace(/\.jsonl$/, '') + '.sens.json', JSON.stringify(S)); console.log(O.length, 'mots relevés');
})();
