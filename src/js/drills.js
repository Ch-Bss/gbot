/* ===== Entraîner l'oreille : paires minimales et dictées (vague 3, agent 3) =====
   Données : BANK.drills.pairs (paires minimales, catégorie cat) et BANK.drills.dict (dictées, niveaux 1-3).
   État : S.drills = { pairs: { cat: { n, c } }, dict: { 1: { n, pct } }, days: { 'AAAA-MM-JJ': nbSéries }, items: { id: [n, c] | pct } }.
   Écrans : listen (accueil), lpairs (choix du son), ldict (choix du niveau), ldrill (série), ldone (bilan). */
(function () {
  'use strict';

  /* ===================================================================
     1. Correction tolérante des dictées (fonctions pures, testées par node)
     =================================================================== */
  const UNITS = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19 };
  const TENS = { twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
  const ORDS = { first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10, eleventh: 11, twelfth: 12, thirteenth: 13, fourteenth: 14, fifteenth: 15, sixteenth: 16, seventeenth: 17, eighteenth: 18, nineteenth: 19, twentieth: 20, thirtieth: 30, fortieth: 40, fiftieth: 50, sixtieth: 60, seventieth: 70, eightieth: 80, ninetieth: 90 };
  const CUR = { '$': 'dollars', '€': 'euros', '£': 'pounds' };
  /* Contractions écrites sans apostrophe : acceptées (avec une remarque) quand elles ne forment pas un autre mot anglais.
     Exclues car ambiguës : ill, well, were, its, hell, shell, wed, hed, id. */
  const NOAPOS = { dont: "don't", doesnt: "doesn't", didnt: "didn't", cant: "can't", couldnt: "couldn't", wont: "won't", wouldnt: "wouldn't", shouldnt: "shouldn't", isnt: "isn't", arent: "aren't", wasnt: "wasn't", werent: "weren't", hasnt: "hasn't", havent: "haven't", hadnt: "hadn't", mustnt: "mustn't", im: "i'm", ive: "i've", youre: "you're", youve: "you've", youll: "you'll", youd: "you'd", theyre: "they're", theyve: "they've", theyll: "they'll", theyd: "they'd", weve: "we've", hes: "he's", shes: "she's", itll: "it'll", thats: "that's", theres: "there's", whats: "what's", lets: "let's", oclock: "o'clock" };
  const IRREG = { "can't": ['can', 'not'], cannot: ['can', 'not'], "won't": ['will', 'not'], "shan't": ['shall', 'not'], "ain't": ['am', 'not'], "let's": ['let', 'us'], "o'clock": ['oclock'] };
  /* Graphies britanniques et américaines : toutes deux justes */
  const SPELL = { centre: 'center', theatre: 'theater', metre: 'meter', litre: 'liter', colour: 'color', favourite: 'favorite', neighbour: 'neighbor', labour: 'labor', organise: 'organize', organised: 'organized', organisation: 'organization', realise: 'realize', cancelled: 'canceled', cancelling: 'canceling', travelled: 'traveled', travelling: 'traveling', programme: 'program', catalogue: 'catalog', cheque: 'check', okay: 'ok', 'e-mail': 'email' };

  const clean = w => String(w || '').normalize('NFKC').replace(/[’‘`´ʼ′]/g, "'").toLowerCase();
  const bare = w => clean(w).replace(/[^\p{L}\p{N}$€£:']/gu, '').replace(/^'+|'+$/g, '');

  /* Un mot affiché → morceaux (chaînes) ; info.noapos reçoit les contractions écrites sans apostrophe */
  function pieces(word, info) {
    let w = clean(word).replace(/^[^\p{L}\p{N}$€£']+|[^\p{L}\p{N}$€£%']+$/gu, '').replace(/^'+|'+$/g, '');
    if (!w) return [];
    let m;
    if ((m = /^([$€£])(\d[\d,]*(?:\.\d+)?)$/.exec(w)) || (m = /^(\d[\d,]*(?:\.\d+)?)([$€£])$/.exec(w))) {
      const num = /\d/.test(m[1]) ? m[1] : m[2], cur = /\d/.test(m[1]) ? m[2] : m[1];
      return [numStr(num), CUR[cur]];
    }
    if ((m = /^(\d{1,2})[h:.](\d{2})$/.exec(w))) return [Number(m[1]) + ':' + m[2]];
    if ((m = /^(\d{1,2})h$/.exec(w))) return [Number(m[1]) + ':00'];
    if ((m = /^(\d+)(st|nd|rd|th)$/.exec(w))) return [Number(m[1]) + 'th'];
    if (/^\d[\d,]*(?:\.\d+)?$/.test(w)) return [numStr(w)];
    if (SPELL[w]) return [SPELL[w]];
    const out = [];
    for (let p of w.split(/[-–—/]+/)) {
      p = p.replace(/[^\p{L}\p{N}':]/gu, '').replace(/^'+|'+$/g, '');
      if (!p) continue;
      if (NOAPOS[p]) { if (info) info.noapos = (info.noapos || []).concat(p); p = NOAPOS[p]; }
      if (SPELL[p]) p = SPELL[p];
      out.push(...expand(p));
    }
    return out;
  }
  function numStr(s) { const n = Number(String(s).replace(/,/g, '')); return Number.isFinite(n) ? String(n) : s; }
  /* Contractions → formes pleines. 's = is ou has, 'd = would ou had : jetons « souples » §s et §d */
  function expand(p) {
    if (IRREG[p]) return IRREG[p].slice();
    let m;
    if ((m = /^(.+)n't$/.exec(p))) return [m[1], 'not'];
    if ((m = /^(.+)'ll$/.exec(p))) return [m[1], 'will'];
    if ((m = /^(.+)'ve$/.exec(p))) return [m[1], 'have'];
    if ((m = /^(.+)'re$/.exec(p))) return [m[1], 'are'];
    if ((m = /^(.+)'m$/.exec(p))) return [m[1], 'am'];
    if ((m = /^(.+)'d$/.exec(p))) return [m[1], '§d'];
    if ((m = /^(.+)'s$/.exec(p))) return [m[1], '§s'];
    return [p.replace(/'/g, '')];
  }
  /* Nombres en lettres → chiffres ; heures → H:MM */
  function numbers(toks) {
    const isN = t => t && /^\d+$/.test(t.t);
    const small = i => {
      const a = toks[i]; if (!a) return null;
      if (/^\d+$/.test(a.t)) return { v: Number(a.t), len: 1 };
      if (TENS[a.t] != null) {
        const b = toks[i + 1];
        if (b && UNITS[b.t] != null && UNITS[b.t] > 0 && UNITS[b.t] < 10) return { v: TENS[a.t] + UNITS[b.t], len: 2 };
        if (b && ORDS[b.t] != null && ORDS[b.t] < 10) return { v: TENS[a.t] + ORDS[b.t], len: 2, ord: true };
        return { v: TENS[a.t], len: 1 };
      }
      if (UNITS[a.t] != null) return { v: UNITS[a.t], len: 1 };
      if (ORDS[a.t] != null) return { v: ORDS[a.t], len: 1, ord: true };
      return null;
    };
    const out = [];
    for (let i = 0; i < toks.length;) {
      const s = small(i);
      if (!s) { out.push(toks[i]); i++; continue; }
      let v = s.v, len = s.len, ord = s.ord;
      if (!ord) {
        for (const [word, mult] of [['hundred', 100], ['thousand', 1000]]) {
          const t = toks[i + len];
          if (t && t.t === word) {
            v *= mult; len++;
            let j = i + len; if (toks[j] && toks[j].t === 'and' && small(j + 1)) j++;
            const r = small(j);
            if (r && r.v < mult) { v += r.v; ord = r.ord; len = j - i + r.len; }
          }
        }
      }
      const src = new Set(); for (let k = i; k < i + len; k++) toks[k].src.forEach(x => src.add(x));
      out.push({ t: v + (ord ? 'th' : ''), src, num: ord ? null : v });
      i += len;
    }
    /* heures */
    const res = [];
    const hr = t => t && t.num != null && t.num >= 1 && t.num <= 12;
    const merge = (arr, t) => { const src = new Set(); arr.forEach(x => x.src.forEach(y => src.add(y))); return { t, src }; };
    for (let i = 0; i < out.length;) {
      const a = out[i], b = out[i + 1], c = out[i + 2], d = out[i + 3];
      const two = m => String(m).padStart(2, '0');
      if (a.t === 'a' && b && b.t === 'quarter' && c && (c.t === 'past' || c.t === 'to') && hr(d)) { res.push(merge([a, b, c, d], (c.t === 'past' ? d.num : (d.num + 10) % 12 + 1) + ':' + (c.t === 'past' ? '15' : '45'))); i += 4; continue; }
      if (a.t === 'quarter' && b && (b.t === 'past' || b.t === 'to') && hr(c)) { res.push(merge([a, b, c], (b.t === 'past' ? c.num : (c.num + 10) % 12 + 1) + ':' + (b.t === 'past' ? '15' : '45'))); i += 3; continue; }
      if (a.t === 'half' && b && b.t === 'past' && hr(c)) { res.push(merge([a, b, c], c.num + ':30')); i += 3; continue; }
      if (a.num != null && a.num >= 1 && a.num <= 30 && b && b.t === 'past' && hr(c)) { res.push(merge([a, b, c], c.num + ':' + two(a.num))); i += 3; continue; }
      if (hr(a) && b && b.t === 'oclock') { res.push(merge([a, b], a.num + ':00')); i += 2; continue; }
      if (hr(a) && b && b.num != null && b.num >= 10 && b.num <= 59 && !(c && /^(minutes?|hours?|days?|years?|people|dollars|euros|pounds)$/.test(c.t))) { res.push(merge([a, b], a.num + ':' + two(b.num))); i += 2; continue; }
      res.push(a); i++;
    }
    return res.map(t => ({ t: /^\d{1,2}:\d{2}$/.test(t.t) ? Number(t.t.split(':')[0]) + ':' + t.t.split(':')[1] : t.t, src: t.src }));
  }
  /* Texte → { words: mots affichés, toks: [{ t, src:Set(index des mots) }], noapos } */
  function canon(text) {
    const words = String(text || '').replace(/[“”«»"]/g, ' ').split(/\s+/).filter(Boolean);
    let toks = []; const noapos = {};
    words.forEach((w, i) => {
      const info = {};
      if (w[0] === '\u2063') { w = w.slice(1); info.noapos = [w.replace(/'/g, '')]; words[i] = w.replace(/'/g, ''); }
      pieces(w, info).forEach(t => toks.push({ t, src: new Set([i]) })); if (info.noapos) noapos[i] = info.noapos; });
    toks = numbers(toks);
    return { words, toks, noapos };
  }
  const eq = (a, b) => a === b || (a === '§s' && (b === 'is' || b === 'has')) || (b === '§s' && (a === 'is' || a === 'has')) || (a === '§d' && (b === 'would' || b === 'had')) || (b === '§d' && (a === 'would' || a === 'had'));
  /* Mots collés ou séparés (email / e mail, online / on line) : on aligne le découpage de l'élève sur celui de la phrase */
  function compounds(R, I) {
    const has = new Set(R.map(t => t.t));
    const pairs = new Set(); for (let j = 0; j + 1 < R.length; j++) pairs.add(R[j].t + R[j + 1].t);
    const out = [];
    for (let i = 0; i < I.length; i++) {
      const a = I[i], b = I[i + 1];
      if (!has.has(a.t) && pairs.has(a.t)) {
        const j = R.findIndex((r, k) => R[k + 1] && r.t + R[k + 1].t === a.t);
        out.push({ t: R[j].t, src: a.src }, { t: R[j + 1].t, src: a.src }); continue;
      }
      if (b && has.has(a.t + b.t) && (!has.has(a.t) || !has.has(b.t))) { out.push({ t: a.t + b.t, src: new Set([...a.src, ...b.src]) }); i++; continue; }
      out.push(a);
    }
    return out;
  }
  function lev(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  /* Faute d'orthographe proche (tomorow / tomorrow) : demi-point. Pas pour une terminaison manquante (walk / walked, send / sent) */
  function near(r, x) {
    if (!/^\p{L}+$/u.test(r) || !/^\p{L}+$/u.test(x) || r.length < 5) return false;
    if (r[0] !== x[0] || r.startsWith(x) || x.startsWith(r)) return false;
    if (r.length === x.length && r.slice(0, -1) === x.slice(0, -1)) return false;
    return lev(r, x) <= (r.length <= 7 ? 1 : 2);
  }
  /* Mots ambigus sans apostrophe (ill, were, its, well…) : acceptés comme I'll, we're, it's, we'll… seulement si la phrase
     contient cette forme et pas le mot sans apostrophe. Marqués d'un * pour la remarque « écris-le avec l'apostrophe ». */
  function homophones(ref, input) {
    const rw = String(ref).split(/\s+/).map(bare), cnt = {};
    rw.forEach(w => { if (w.includes("'")) { const k = w.replace(/'/g, ''); cnt[k] = (cnt[k] || 0) + 1; } });
    rw.forEach(w => { if (!w.includes("'") && cnt[w]) cnt[w] = 0; });
    return String(input || '').split(/(\s+)/).map(tok => {
      const b = bare(tok);
      if (b && !b.includes("'") && cnt[b] > 0) { cnt[b]--; const form = rw.find(w => w.includes("'") && w.replace(/'/g, '') === b); return '\u2063' + form; }
      return tok;
    }).join('');
  }
  /* Correction : alignement par plus longue sous-séquence commune sur les jetons canoniques */
  function grade(ref, input) {
    const A = canon(ref), B = canon(homophones(ref, input));
    const R = A.toks, I = compounds(R, B.toks);
    const n = R.length, m = I.length;
    const L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = eq(R[i].t, I[j].t) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const ops = []; let i = 0, j = 0;
    while (i < n || j < m) {
      if (i < n && j < m && eq(R[i].t, I[j].t)) { ops.push({ k: 'ok', r: i++, x: j++ }); }
      else if (j < m && (i >= n || L[i][j + 1] > L[i + 1][j])) ops.push({ k: 'extra', x: j++ });
      else ops.push({ k: 'miss', r: i++ });
    }
    /* entre deux mots justes : une faute d'orthographe proche remplace la paire manqué + en trop */
    for (let s = 0; s < ops.length;) {
      let e = s; while (e < ops.length && ops[e].k !== 'ok') e++;
      const miss = ops.slice(s, e).filter(o => o.k === 'miss'), ext = ops.slice(s, e).filter(o => o.k === 'extra');
      for (const mo of miss) { const xo = ext.find(o => !o.used && near(R[mo.r].t, I[o.x].t)); if (xo) { xo.used = true; mo.k = 'near'; mo.x = xo.x; } }
      ext.forEach(o => { if (o.used) o.k = 'used'; });
      s = e + 1;
    }
    /* Statut par mot affiché de la phrase */
    const W = A.words.map(w => ({ w, tot: 0, ok: 0, near: 0, typed: new Set() }));
    for (const o of ops) {
      if (o.r == null) continue;
      for (const wi of R[o.r].src) {
        const st = W[wi]; st.tot++;
        if (o.k === 'ok') { st.ok++; I[o.x].src.forEach(x => st.typed.add(x)); }
        if (o.k === 'near') { st.near++; I[o.x].src.forEach(x => st.typed.add(x)); }
      }
    }
    W.forEach(st => { st.st = st.tot === 0 ? 'ok' : st.ok === st.tot ? 'ok' : st.ok + st.near === st.tot && st.near ? 'near' : st.ok + st.near ? 'part' : 'miss'; });
    /* Suite à afficher : mots de la phrase dans l'ordre, mots en trop de l'élève à leur place */
    const seq = [], shownW = new Set(), shownX = new Set(), usedX = new Set();
    ops.forEach(o => { if (o.k === 'ok' || o.k === 'near') I[o.x].src.forEach(x => usedX.add(x)); });
    for (const o of ops) {
      if (o.r != null) { for (const wi of [...R[o.r].src].sort((a, b) => a - b)) if (!shownW.has(wi)) { shownW.add(wi); seq.push({ k: 'w', i: wi }); } }
      else if (o.k === 'extra') { for (const x of I[o.x].src) if (!shownX.has(x) && !usedX.has(x)) { shownX.add(x); seq.push({ k: 'x', w: B.words[x] }); } }
    }
    A.words.forEach((w, wi) => { if (!shownW.has(wi)) { /* mot sans jeton (ponctuation seule) */ let p = seq.findIndex(s => s.k === 'w' && s.i > wi); seq.splice(p < 0 ? seq.length : p, 0, { k: 'w', i: wi }); } });
    const items = seq.map(s => s.k === 'x' ? { k: 'extra', w: s.w } : { k: W[s.i].st, w: W[s.i].w, typed: W[s.i].st === 'near' || W[s.i].st === 'part' ? [...W[s.i].typed].sort((a, b) => a - b).map(x => B.words[x]).join(' ') : '' });
    /* Score */
    const scored = W.filter(st => st.tot);
    const got = scored.reduce((s, st) => s + (st.st === 'ok' ? 1 : st.st === 'near' ? (st.ok + st.near * 0.5) / st.tot : 0), 0); /* mot en partie juste (can pour can't, I pour I'll) : 0 */
    const extras = items.filter(x => x.k === 'extra').length, missed = scored.filter(st => st.st === 'miss').length;
    const den = scored.length + Math.max(0, extras - missed);
    const pct = den ? clampN(Math.round(100 * got / den), 0, 100) : 0;
    /* Équivalences acceptées (à expliquer à l'élève) */
    const notes = [];
    const groups = [];
    W.forEach((st, wi) => {
      if (st.st !== 'ok' || !st.typed.size) return;
      const key = [...st.typed].sort((a, b) => a - b).join(',');
      const g = groups[groups.length - 1];
      if (g && g.key === key && g.last === wi - 1) { g.ref.push(st.w); g.last = wi; } else groups.push({ key, ref: [st.w], last: wi, typed: [...st.typed].sort((a, b) => a - b) });
    });
    const fullX = new Set(B.words.map((_, x) => x).filter(x => ops.every(o => o.x == null || !I[o.x].src.has(x) || o.k === 'ok')));
    for (const g of groups) {
      if (!g.typed.every(x => fullX.has(x))) continue;
      g.typed.forEach(x => (B.noapos[x] || []).forEach(p => { if (!notes.some(n => n.ap && n.typed === p)) notes.push({ ap: true, typed: p, ref: (NOAPOS[p] || '').replace(/^i'/, "I'") || (g.ref.find(w => bare(w).replace(/'/g, '') === p) || p).replace(/[.,!?;:]+$/, '') }); }));
      const typed = g.typed.map(x => B.words[x]).join(' ');
      const r = g.ref.join(' ');
      const flat = arr => arr.map(w => bare(w).replace(/'/g, '')).join(' ');
      if (flat(g.typed.map(x => B.words[x])) !== flat(g.ref) && flat(g.typed.map(x => B.words[x])).replace(/ /g, '') !== flat(g.ref).replace(/ /g, '')) notes.push({ typed: typed.replace(/[.,!?;]+$/, ''), ref: r.replace(/[.,!?;]+$/, '') });
    }
    return { pct, items, notes, okWords: scored.filter(st => st.st === 'ok').length, nWords: scored.length, extras, empty: !B.toks.length };
  }
  function clampN(x, a, b) { return Math.max(a, Math.min(b, x)); }
  window.DictGrade = { grade, canon };

  /* ===================================================================
     2. Audio : point unique (des fichiers audio naturels remplaceront la synthèse)
     =================================================================== */
  function drillAudio(text, lang, rate, onend) {
    const line = { text, lang: lang || 'en-GB' };
    if (rate) line.rate = rate;
    return Voice.play([line], onend);
  }
  window.drillAudio = drillAudio;

  /* ===================================================================
     3. État et données
     =================================================================== */
  function D() {
    const d = S.drills || (S.drills = {});
    d.pairs = d.pairs || {}; d.dict = d.dict || {}; d.days = d.days || {}; d.items = d.items || {};
    return d;
  }
  const PAIRS = () => (BANK.drills && BANK.drills.pairs) || [];
  const DICTS = () => (BANK.drills && BANK.drills.dict) || [];
  const CATS = [
    ['nombres', 'Les nombres', 'fifteen ou fifty, quarter past ou quarter to'],
    ['can', "can ou can't", 'Phrase positive ou négative ?'],
    ['voyelles', 'Les voyelles', 'ship ou sheep, walk ou work'],
    ['th', 'Le son th', 'three ou free, thin ou tin'],
    ['h', 'Le h soufflé', 'heat ou eat, hair ou air'],
    ['finales', 'Les fins de mots', 'walk ou walked, send ou sent'],
    ['contractions', 'Les contractions', "I'll ou I'd, he's ou he"],
    ['confusions', 'Mots qui se ressemblent', 'contract ou contact, lunch ou launch'],
    ['liaisons', 'Les mots liés', 'sign it ou sign in, an order ou orders']
  ];
  const catName = k => (CATS.find(c => c[0] === k) || [k, k])[1];
  const LEVELS = { 1: ['Niveau 1 · phrases courtes', '6 à 9 mots, vie de bureau'], 2: ['Niveau 2 · phrases moyennes', '9 à 13 mots, heures et nombres'], 3: ['Niveau 3 · phrases longues', '13 à 18 mots, comme en Part 3 et 4'] };
  const today = () => D().days[dayStr()] || 0;
  function pairStats() { const d = D(); let n = 0, c = 0; for (const k in d.pairs) { n += d.pairs[k].n || 0; c += d.pairs[k].c || 0; } return { n, c }; }
  function dictStats() { const d = D(); let n = 0, s = 0; for (const k in d.dict) { n += d.dict[k].n || 0; s += (d.dict[k].pct || 0) * (d.dict[k].n || 0); } return { n, pct: n ? Math.round(s / n) : null }; }
  const pctCol = p => p == null ? 'var(--muted)' : p >= 80 ? 'var(--green)' : p >= 60 ? 'var(--amber)' : 'var(--red)';
  const pctInk = p => p == null ? 'var(--muted)' : p >= 80 ? 'var(--green-ink)' : p >= 60 ? 'var(--amber-ink)' : 'var(--red-ink)';
  /* Priorité : jamais vu, puis raté, puis le reste ; au hasard à priorité égale */
  function pickPairs(cat, n) {
    const it = D().items;
    const pool = PAIRS().filter(p => cat === 'mix' || p.cat === cat);
    const score = p => { const s = it[p.id]; if (!s) return 0; return s[1] < s[0] ? 1 : 2 + s[0]; };
    let picked = shuffle(pool).sort((a, b) => score(a) - score(b)).slice(0, n);
    if (cat === 'mix') { /* au plus 2 paires de la même catégorie dans un mélange */
      const cnt = {}; const keep = [], rest = [];
      shuffle(pool).sort((a, b) => score(a) - score(b)).forEach(p => { if ((cnt[p.cat] || 0) < 2 && keep.length < n) { keep.push(p); cnt[p.cat] = (cnt[p.cat] || 0) + 1; } else rest.push(p); });
      picked = keep.concat(rest).slice(0, n);
    }
    return shuffle(picked);
  }
  function pickDicts(lvl, n) {
    const it = D().items;
    const pool = DICTS().filter(x => x.lvl === lvl);
    const score = x => it[x.id] == null ? -1 : it[x.id];
    return shuffle(pool).sort((a, b) => score(a) - score(b)).slice(0, n);
  }
  function lang() { return accentPair()[0]; }
  /* Phrase à trous : la partie commune aux deux phrases, le mot ciblé remplacé par un blanc */
  function frame(p) {
    const A = p.sa.split(/\s+/), B = p.sb.split(/\s+/);
    const same = (x, y) => x.toLowerCase().replace(/[^a-z0-9']/g, '') === y.toLowerCase().replace(/[^a-z0-9']/g, '');
    let s = 0; while (s < A.length && s < B.length && same(A[s], B[s])) s++;
    let e = 0; while (e < A.length - s && e < B.length - s && same(A[A.length - 1 - e], B[B.length - 1 - e])) e++;
    const pre = A.slice(0, s).join(' '), post = A.slice(A.length - e).join(' ');
    return `${esc(pre)} <span class="dr-blank" aria-label="mot à trouver">&nbsp;</span> ${esc(post)}`;
  }

  /* ===================================================================
     4. Séries
     =================================================================== */
  let DR = null; /* série en cours */
  function startPairs(cat) {
    const items = pickPairs(cat, 10);
    if (!items.length) { toast('Pas encore de paires pour ce son.'); return; }
    DR = { kind: 'pairs', cat, items: items.map(p => ({ p, w: Math.random() < 0.5 ? 'a' : 'b', lang: lang(), ans: null })), i: 0, counted: false };
    go('ldrill'); playCur();
  }
  function startDict(lvl) {
    const items = pickDicts(lvl, 5);
    if (!items.length) { toast('Pas encore de dictées à ce niveau.'); return; }
    DR = { kind: 'dict', lvl, items: items.map(x => ({ x, lang: lang(), plays: 0, text: '', res: null })), i: 0, counted: false };
    go('ldrill'); playCur();
  }
  function cur() { return DR && DR.items[DR.i]; }
  function setPlaying(id, on) {
    document.querySelectorAll('.dr-play').forEach(b => { b.classList.toggle('on', on && b.id === id); });
  }
  function noVoice(r) { if (r === 'none' && DR) { DR.novoice = true; const n = $('#dr-novoice'); if (n) n.hidden = false; } }
  function playCur(slow) {
    const it = cur(); if (!it) return;
    const text = DR.kind === 'pairs' ? (it.w === 'a' ? it.p.sa : it.p.sb) : it.x.text;
    if (DR.kind === 'dict' && !it.res) { it.plays++; const c = $('#dr-count'); if (c) c.textContent = playsLabel(it.plays); }
    const id = slow ? 'dr-slow' : 'dr-listen';
    setPlaying(id, true);
    const r = drillAudio(text, it.lang, slow ? 0.7 : null, x => { setPlaying(id, false); noVoice(x); });
    if (r === false) { setPlaying(id, false); noVoice('none'); }
  }
  const playsLabel = n => n ? `${n} écoute${n > 1 ? 's' : ''}` : 'pas encore écoutée';
  function countDay() {
    if (!DR || DR.counted) return;
    const d = D(); const k = dayStr(); d.days[k] = (d.days[k] || 0) + 1; DR.counted = true;
  }
  function answerPair(w) {
    const it = cur(); if (!it || it.ans) return;
    it.ans = w; const ok = w === it.w;
    const d = D(); const st = d.pairs[it.p.cat] || (d.pairs[it.p.cat] = { n: 0, c: 0 });
    st.n++; if (ok) st.c++;
    const s = d.items[it.p.id] || [0, 0]; d.items[it.p.id] = [s[0] + 1, s[1] + (ok ? 1 : 0)];
    if (DR.items.filter(x => x.ans).length >= Math.ceil(DR.items.length / 2)) countDay();
    save(); render();
  }
  function correctDict() {
    const it = cur(); if (!it || it.res) return;
    const f = $('#dr-input'); if (f) it.text = f.value;
    if (!it.text.trim()) { toast("Écris ce que tu as entendu, même quelques mots. Sinon, touche « Je ne trouve pas »."); if (f) f.focus(); return; }
    Voice.stop();
    it.res = grade(it.x.text, it.text);
    record(it);
  }
  function giveUp() { const it = cur(); if (!it || it.res) return; Voice.stop(); const f = $('#dr-input'); if (f) it.text = f.value; it.res = grade(it.x.text, it.text); it.gaveup = true; record(it); }
  function record(it) {
    const d = D(); const st = d.dict[DR.lvl] || (d.dict[DR.lvl] = { n: 0, pct: 0 });
    st.pct = Math.round(((st.pct || 0) * st.n + it.res.pct) / (st.n + 1)); st.n++;
    d.items[it.x.id] = it.res.pct;
    if (DR.items.filter(x => x.res).length >= Math.ceil(DR.items.length / 2)) countDay();
    save(); render();
  }
  function next() {
    Voice.stop();
    if (DR.i < DR.items.length - 1) { DR.i++; render(); window.scrollTo(0, 0); playCur(); }
    else { countDay(); save(); go('ldone'); }
  }
  function quit() { Voice.stop(); DR = null; go('listen'); }

  /* ===================================================================
     5. Écrans
     =================================================================== */
  const ic = (name, px, sw) => { let s = String(ICON[name] || '').replace(/width="\d+" height="\d+"/, `width="${px}" height="${px}"`); if (sw) s = s.replace(/stroke-width="[\d.]+"/, `stroke-width="${sw}"`); return s; };
  const back = to => `<button class="close" data-act="go" data-to="${to}" aria-label="Retour">${ICON.back}</button>`;
  const head = (to, eyebrow, title) => `<div class="dr-top">${to ? back(to) : ''}<div class="col" style="gap:2px;min-width:0"><span class="eyebrow">${eyebrow}</span><h1 class="h1">${title}</h1></div></div>`;
  const bar = (p, col) => `<div class="bar dr-bar"><i style="width:${p == null ? 0 : clampN(p, 2, 100)}%;background:${col || pctCol(p)}"></i></div>`;
  const pIco = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 10v4M7 7v10M11 4v16M15 8v8M19 11v2"/></svg>';
  const dIco = ic('pen', 22);
  const pctTxt = p => p == null ? '<span class="ms-st todo">Nouveau</span>' : `<span class="dr-pv num" style="color:${pctInk(p)}">${p}&nbsp;%</span>`;
  /* ligne de progrès : nom, valeur écrite, barre */
  const prow = (name, p, extra) => `<div class="dr-prow"><span class="dr-pn">${esc(name)}</span><span class="dr-pv num" style="color:${pctInk(p)}">${p == null ? 'à faire' : p + '&nbsp;%' + (extra || '')}</span>${bar(p)}</div>`;

  VIEWS.listen = () => {
    const d = D(); const P = pairStats(), Dd = dictStats(); const t = today();
    const backTo = UI.lsBack || 'today';
    const catRows = CATS.filter(([k]) => PAIRS().some(p => p.cat === k)).map(([k, name]) => {
      const s = d.pairs[k]; return prow(name, s && s.n ? Math.round(s.c / s.n * 100) : null);
    }).join('');
    const lvlRows = [1, 2, 3].map(l => {
      const s = d.dict[l]; const p = s && s.n ? s.pct : null;
      return prow('Niveau ' + l, p, p == null ? '' : ` · ${s.n} dictée${s.n > 1 ? 's' : ''}`);
    }).join('');
    return `<div class="col dr">
      ${head(backTo, 'Listening · Parts 1 à 4', 'TON OREILLE')}
      <div class="card kraft dr-tip">
        <div class="between" style="align-items:center;gap:10px"><span class="eyebrow">5 minutes par jour</span>${t ? `<span class="ms-st ok">${ic('check', 14, 3)}Fait · ${t} série${t > 1 ? 's' : ''}</span>` : '<span class="ms-st todo">Pas encore fait</span>'}</div>
        <span class="ms-p">Une série courte chaque jour fait plus de progrès qu'une heure le dimanche. Mets des écouteurs, écoute sans lire, puis vérifie.</span>
      </div>
      <button type="button" class="dr-act" data-act="go" data-to="lpairs">
        <span class="dot dr-ico">${pIco}</span>
        <span class="col grow" style="gap:3px"><span class="dr-at">Paires de sons</span><span class="ms-p">Deux phrases presque pareilles : un seul mot change. Trouve celui que tu entends.</span><span class="dr-meta">10 phrases · 3 min${P.n ? ` · ${Math.round(P.c / P.n * 100)}&nbsp;% de réussite` : ''}</span></span>
        <span class="dr-chev" aria-hidden="true">${ic('chev', 22, 2.4)}</span>
      </button>
      <button type="button" class="dr-act" data-act="go" data-to="ldict">
        <span class="dot dr-ico">${dIco}</span>
        <span class="col grow" style="gap:3px"><span class="dr-at">Dictées</span><span class="ms-p">Écoute une phrase et écris-la. La correction accepte les chiffres, les majuscules oubliées et les formes courtes.</span><span class="dr-meta">5 phrases · 5 min${Dd.n ? ` · ${Dd.pct}&nbsp;% des mots en moyenne` : ''}</span></span>
        <span class="dr-chev" aria-hidden="true">${ic('chev', 22, 2.4)}</span>
      </button>
      <div class="card dr-prog">
        <span class="eyebrow">Tes progrès · paires de sons</span>
        <div class="col" style="gap:12px">${catRows}</div>
      </div>
      <div class="card dr-prog">
        <span class="eyebrow">Tes progrès · dictées</span>
        <div class="col" style="gap:12px">${lvlRows}</div>
      </div>
    </div>`;
  };

  VIEWS.lpairs = () => {
    const d = D();
    const rows = CATS.filter(([k]) => PAIRS().some(p => p.cat === k)).map(([k, name, ex]) => {
      const s = d.pairs[k]; const p = s && s.n ? Math.round(s.c / s.n * 100) : null;
      return `<button type="button" class="dr-choice" data-act="drPairs" data-cat="${k}">
        <span class="col grow" style="gap:2px"><span class="dr-cn">${esc(name)}</span><span class="dr-cx" lang="en">${esc(ex)}</span></span>
        ${pctTxt(p)}<span class="dr-chev" aria-hidden="true">${ic('chev', 18, 2.4)}</span></button>`;
    }).join('');
    return `<div class="col dr">
      ${head('listen', 'Paires de sons · 10 phrases', 'CHOISIS UN SON')}
      <button type="button" class="dr-mix" data-act="drPairs" data-cat="mix"><span class="col grow" style="gap:2px"><span class="dr-mixt">Mélange</span><span class="dr-mixs">Un peu de tout. Les phrases ratées reviennent en premier.</span></span>${ic('chev', 22, 2.6)}</button>
      <div class="card dr-list">${rows}</div>
      <p class="dr-note">${ic('target', 18)}<span>Commence par « Les nombres » et « can ou can't » : ce sont les pièges les plus fréquents en Part 2 et 3.</span></p>
    </div>`;
  };

  VIEWS.ldict = () => {
    const d = D();
    const rows = [1, 2, 3].map(l => {
      const s = d.dict[l]; const p = s && s.n ? s.pct : null; const tot = DICTS().filter(x => x.lvl === l).length;
      const done = DICTS().filter(x => x.lvl === l && d.items[x.id] != null).length;
      return `<button type="button" class="dr-choice" data-act="drDict" data-lvl="${l}">
        <span class="dot dr-lvl">${l}</span>
        <span class="col grow" style="gap:2px"><span class="dr-cn">${LEVELS[l][0].replace(/^Niveau \d · /, '').replace(/^./, c => c.toUpperCase())}</span><span class="dr-cx">${LEVELS[l][1]} · ${done} / ${tot} faites</span></span>
        ${pctTxt(p)}<span class="dr-chev" aria-hidden="true">${ic('chev', 18, 2.4)}</span></button>`;
    }).join('');
    return `<div class="col dr">
      ${head('listen', 'Dictées · 5 phrases', 'CHOISIS UN NIVEAU')}
      <div class="card dr-list">${rows}</div>
      <div class="card dr-howto"><span class="eyebrow">Comment ça marche</span>
        <div class="dr-step"><span class="dot">1</span><span class="ms-p">Écoute la phrase, autant de fois que tu veux. «&nbsp;Lentement&nbsp;» la lit plus doucement.</span></div>
        <div class="dr-step"><span class="dot">2</span><span class="ms-p">Écris ce que tu entends. Tu peux écrire les nombres en chiffres : 15, 9:30, $45.</span></div>
        <div class="dr-step"><span class="dot">3</span><span class="ms-p">Corrige : les mots justes sont en vert, les mots manqués encadrés en rouge, les mots en trop barrés.</span></div></div>
    </div>`;
  };

  function headDrill(title) {
    const n = DR.items.length;
    return `<div class="dr-run-h">
      <button class="close" data-act="drQuit" aria-label="Quitter la série">${ICON.back}</button>
      <div class="col grow" style="gap:6px;min-width:0"><div class="between" style="align-items:baseline"><span class="dr-rt">${esc(title)}</span><span class="dr-pos num">${DR.i + 1} / ${n}</span></div>
      <div class="dr-steps">${DR.items.map((it, k) => { const done = DR.kind === 'pairs' ? it.ans : it.res; const ok = DR.kind === 'pairs' ? it.ans === it.w : it.res && it.res.pct >= 80; return `<i class="${done ? (ok ? 'ok' : 'ko') : k === DR.i ? 'cur' : ''}"></i>`; }).join('')}</div></div>
    </div>`;
  }
  const noVoiceBox = () => `<div class="dr-novoice" id="dr-novoice" ${DR.novoice ? '' : 'hidden'}>Pas de voix anglaise sur cet appareil : cet exercice a besoin du son. Essaie sur un autre navigateur ou téléphone.</div>`;

  function viewPair() {
    const it = cur(); const p = it.p; const done = !!it.ans; const ok = it.ans === it.w;
    const btn = w => {
      let cls = 'dr-word', mark = '';
      if (done) {
        if (w === it.w) { cls += ' ok'; mark = `<small>${ic('check', 14, 3)}Entendu</small>`; }
        else if (w === it.ans) { cls += ' ko'; mark = `<small>${ic('cross', 14, 3)}Ton choix</small>`; }
        else cls += ' off';
      }
      return `<button type="button" class="${cls}" data-act="drPick" data-w="${w}" ${done ? 'disabled' : ''}>${mark}<span class="dr-ww" lang="en">${esc(p[w])}</span></button>`;
    };
    const last = DR.i === DR.items.length - 1;
    return `<div class="col dr">${headDrill(DR.cat === 'mix' ? 'Paires · mélange' : 'Paires · ' + catName(DR.cat))}
      <div class="card dr-card">
        <div class="between" style="align-items:center;gap:10px"><span class="eyebrow">${esc(catName(p.cat))}</span><span class="dr-hint">Réécoute autant que tu veux</span></div>
        <button type="button" class="play dr-play dr-big soft" id="dr-listen" data-act="drPlay">${ic('speaker', 20, 2.2)} Réécouter la phrase</button>
        ${noVoiceBox()}
        <p class="stem dr-frame" lang="en">${frame(p)}</p>
        <span class="dr-ask">Quel mot as-tu entendu ?</span>
        <div class="dr-words">${btn('a')}${btn('b')}</div>
        ${done ? `<div class="dr-verdict ${ok ? 'ok' : 'ko'}">${ok ? ic('check', 18, 3) : ic('cross', 18, 3)}<span><b>${ok ? 'Bien entendu !' : 'Pas tout à fait.'}</b> La phrase disait «&nbsp;<span lang="en">${esc(p[it.w])}</span>&nbsp;».</span></div>
        <div class="expl">${esc(p.tip)}</div>
        <div class="dr-both">
          <button type="button" class="play dr-play" id="dr-both" data-act="drBoth">${ic('speaker', 18, 2.2)} Écouter les deux phrases</button>
          <div class="dr-sent"><button type="button" class="play dr-play dr-mini" id="dr-sa" data-act="drSay" data-k="sa" aria-label="Écouter la phrase 1">${ic('speaker', 18, 2.2)}</button><span class="ms-p" lang="en"><b>1.</b> ${esc(p.sa)}</span></div>
          <div class="dr-sent"><button type="button" class="play dr-play dr-mini" id="dr-sb" data-act="drSay" data-k="sb" aria-label="Écouter la phrase 2">${ic('speaker', 18, 2.2)}</button><span class="ms-p" lang="en"><b>2.</b> ${esc(p.sb)}</span></div>
        </div>` : ''}
      </div>
      ${done ? `<div class="fab"><button class="btn" data-act="drNext">${last ? 'Voir mon score' : 'Phrase suivante'}</button></div>` : ''}
    </div>`;
  }

  /* Correction de dictée : chaque statut a sa forme (pas la couleur seule) — juste : fond vert ; manqué : encadré rouge, gras ;
     presque : souligné en vagues, avec ce que l'élève a écrit ; en trop : barré */
  function resultHtml(res) {
    const line = res.items.map(x => {
      if (x.k === 'extra') return `<del class="dr-x" title="mot en trop">${esc(x.w)}</del>`;
      if (x.k === 'ok') return `<span class="dr-ok">${esc(x.w)}</span>`;
      if (x.k === 'near') return `<span class="dr-near" title="presque : tu as écrit ${esc(x.typed)}">${esc(x.w)}<small>${esc(x.typed)}</small></span>`;
      return `<span class="dr-miss" title="mot manqué">${esc(x.w)}${x.k === 'part' && x.typed ? `<small>${esc(x.typed)}</small>` : ''}</span>`;
    }).join(' ');
    const nMiss = res.items.filter(x => x.k === 'miss' || x.k === 'part').length, nNear = res.items.filter(x => x.k === 'near').length;
    const legend = `<div class="dr-legend"><span><i class="dr-ok">juste</i> ${res.okWords}</span><span><i class="dr-miss">manqué</i> ${nMiss}</span>${nNear ? `<span><i class="dr-near">presque</i> ${nNear}</span>` : ''}${res.extras ? `<span><del class="dr-x">en trop</del> ${res.extras}</span>` : ''}</div>`;
    const notes = res.notes.slice(0, 4).map(n => n.ap
      ? `<li>« ${esc(n.typed)} » accepté, mais écris « ${esc(n.ref)} » avec l'apostrophe.</li>`
      : `<li>« ${esc(n.typed)} » = « ${esc(n.ref)} » : accepté.</li>`).join('');
    return `<div class="dr-corr"><span class="dr-ch">La phrase · corrigée</span><p class="dr-line" lang="en">${line}</p>${legend}</div>${notes ? `<ul class="dr-notes">${notes}</ul>` : ''}`;
  }

  function viewDict() {
    const it = cur(); const res = it.res; const last = DR.i === DR.items.length - 1;
    const verdict = res ? (res.pct >= 90 ? 'Excellent !' : res.pct >= 70 ? 'Bien joué.' : res.pct >= 40 ? 'Pas mal, continue.' : 'Phrase difficile : réécoute-la avec le texte.') : '';
    return `<div class="col dr">${headDrill('Dictée · niveau ' + DR.lvl)}
      <div class="card dr-card">
        <div class="between" style="align-items:center"><span class="eyebrow">Écoute et écris</span><span class="dr-hint num" id="dr-count">${playsLabel(it.plays)}</span></div>
        <div class="dr-listen2">
          <button type="button" class="play dr-play dr-big" id="dr-listen" data-act="drPlay">${ic('speaker', 20, 2.2)} Écouter</button>
          <button type="button" class="play dr-play dr-big soft" id="dr-slow" data-act="drPlay" data-slow="1">${ic('speaker', 20, 2.2)} Lentement</button>
        </div>
        ${noVoiceBox()}
        ${res ? `<div class="dr-typed"><span class="dr-ch">Ta réponse</span><span lang="en">${it.text.trim() ? esc(it.text) : '<i class="muted">rien</i>'}</span></div>`
        : `<label class="sr" for="dr-input">Ce que tu entends</label>
        <textarea id="dr-input" class="field dr-input" rows="3" placeholder="Écris la phrase ici…" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" data-input="drText" lang="en">${esc(it.text)}</textarea>
        <span class="dr-hint">Nombres en chiffres ou en lettres, majuscules et ponctuation : comme tu veux.</span>`}
        ${res ? `<div class="dr-score"><span class="dr-pct num" style="color:${pctInk(res.pct)}">${res.pct}<small>&nbsp;%</small></span><span class="col" style="gap:2px"><b class="dr-vt">${verdict}</b><span class="dr-hint">${res.okWords} mot${res.okWords > 1 ? 's' : ''} juste${res.okWords > 1 ? 's' : ''} sur ${res.nWords} · ${playsLabel(it.plays)}</span></span></div>
        ${resultHtml(res)}
        <div class="expl">${esc(it.x.tip)}</div>` : ''}
      </div>
      <div class="fab col" style="gap:4px">${res ? `<button class="btn" data-act="drNext">${last ? 'Voir mon bilan' : 'Phrase suivante'}</button>`
        : `<button class="btn" data-act="drCorrect">Corriger</button><button class="btn ghost" data-act="drGiveup">Je ne trouve pas · voir la phrase</button>`}</div>
    </div>`;
  }

  VIEWS.ldrill = () => {
    if (!DR) return VIEWS.listen();
    return DR.kind === 'pairs' ? viewPair() : viewDict();
  };

  VIEWS.ldone = () => {
    if (!DR) return VIEWS.listen();
    let score, rows, again, good;
    if (DR.kind === 'pairs') {
      const c = DR.items.filter(x => x.ans === x.w).length, n = DR.items.filter(x => x.ans).length;
      good = n && c / n >= 0.8;
      score = `<span class="dr-bignum num">${c}<small> / ${n}</small></span><span class="ms-p muted">phrases bien entendues</span>`;
      rows = DR.items.filter(x => x.ans).map(x => { const ok = x.ans === x.w; return `<div class="dr-rrow"><span class="dot ${ok ? 'dr-rok' : 'dr-rko'}" aria-label="${ok ? 'juste' : 'raté'}">${ok ? ic('check', 15, 3) : ic('cross', 15, 3)}</span><span class="ms-p grow" lang="en"><b>${esc(x.p[x.w])}</b> <span class="muted">/ ${esc(x.p[x.w === 'a' ? 'b' : 'a'])}</span></span><span class="dr-hint">${esc(catName(x.p.cat))}</span></div>`; }).join('');
      again = `data-act="drPairs" data-cat="${DR.cat}"`;
    } else {
      const done = DR.items.filter(x => x.res); const avg = done.length ? Math.round(done.reduce((s, x) => s + x.res.pct, 0) / done.length) : 0;
      good = avg >= 80;
      score = `<span class="dr-bignum num">${avg}<small>&nbsp;%</small></span><span class="ms-p muted">des mots justes en moyenne</span>`;
      rows = done.map(x => `<div class="dr-rrow"><span class="dr-rpct num" style="color:${pctInk(x.res.pct)}">${x.res.pct}&nbsp;%</span><span class="ms-p grow" lang="en">${esc(x.x.text)}</span><button type="button" class="play dr-play dr-mini" id="dr-r-${x.x.id}" data-act="drSayText" data-id="${x.x.id}" aria-label="Écouter">${ic('speaker', 18, 2.2)}</button></div>`).join('');
      again = `data-act="drDict" data-lvl="${DR.lvl}"`;
    }
    const t = today();
    return `<div class="col dr">
      ${head('listen', DR.kind === 'pairs' ? 'Paires de sons' : 'Dictée · niveau ' + DR.lvl, 'SÉRIE TERMINÉE')}
      <div class="card dr-sum"><span class="ms-st ${good ? 'ok' : 'ko'} dr-stamp">${good ? 'Bien entendu' : 'À retravailler'}</span>${score}<span class="dr-hint">Aujourd'hui : ${t} série${t > 1 ? 's' : ''} d'oreille.${t >= 1 ? ' Tes 5 minutes sont faites.' : ''}</span></div>
      <div class="card dr-list">${rows}</div>
      <button class="btn" ${again}>Encore une série</button>
      <button class="btn line" data-act="go" data-to="listen">Retour à l'oreille</button>
    </div>`;
  };

  /* ===================================================================
     6. Actions et accroches
     =================================================================== */
  Object.assign(ACT, {
    drOpen: el => { UI.lsBack = el.dataset.back || 'today'; go('listen'); },
    drPairs: el => startPairs(el.dataset.cat),
    drDict: el => startDict(Number(el.dataset.lvl)),
    drPlay: el => playCur(!!el.dataset.slow),
    drPick: el => answerPair(el.dataset.w),
    drSay: el => { const it = cur(); if (!it) return; const id = el.id; setPlaying(id, true); drillAudio(it.p[el.dataset.k], it.lang, null, x => { setPlaying(id, false); noVoice(x); }); },
    drBoth: () => {
      const it = cur(); if (!it) return;
      setPlaying('dr-both', true);
      drillAudio(it.p.sa, it.lang, null, x => {
        if (x === 'none') { setPlaying('dr-both', false); noVoice(x); return; }
        setTimeout(() => { if (!DR || cur() !== it) return; setPlaying('dr-both', true); drillAudio(it.p.sb, it.lang, null, () => setPlaying('dr-both', false)); }, 450);
      });
    },
    drSayText: el => { const x = DICTS().find(d => d.id === el.dataset.id); if (!x) return; const id = el.id; setPlaying(id, true); drillAudio(x.text, lang(), null, r => { setPlaying(id, false); noVoice(r); }); },
    drCorrect: () => correctDict(),
    drGiveup: () => giveUp(),
    drNext: () => next(),
    drQuit: () => quit()
  });
  window.INPUT = window.INPUT || {};
  INPUT.drText = el => { const it = cur(); if (it && !it.res) it.text = el.value; };
  /* Ctrl/Cmd + Entrée corrige (ordinateur) */
  document.addEventListener('keydown', e => { if (e.target && e.target.id === 'dr-input' && e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); correctDict(); } });

  /* Today : ligne de mission (faite / à faire) ; onglet TOEIC : carte */
  function hookSub() { const P = pairStats(), Dd = dictStats(); return P.n || Dd.n ? [P.n ? `Paires ${Math.round(P.c / P.n * 100)}&nbsp;%` : '', Dd.n ? `Dictées ${Dd.pct}&nbsp;%` : ''].filter(Boolean).join(' · ') : 'Paires de sons et dictées'; }
  function P0() { return pairStats().n || dictStats().n; }
  function hookMis() {
    const t = today();
    if (t) return `<button type="button" class="mis done dr-mis" data-act="drOpen" data-back="today"><span class="dot done">${ic('check', 16, 3)}</span><span class="grow"><b>Oreille · paires de sons ou dictée</b><small>${t} série${t > 1 ? 's' : ''} aujourd'hui · ${hookSub()}</small></span><span class="mis-end">FAIT</span></button>`;
    return `<button type="button" class="mis todo dr-mis" data-act="drOpen" data-back="today"><span class="dot todo">${ic('ear', 17)}</span><span class="grow"><b>Oreille · paires de sons ou dictée</b><small>${P0() ? hookSub() : 'Entraîne ton écoute'} · 5 min</small></span><span class="mis-end" aria-hidden="true">${ic('chev', 18, 2.4)}</span></button>`;
  }
  function hookCard(backTo) {
    const t = today();
    return `<button type="button" class="card dr-hook" data-act="drOpen" data-back="${backTo}">
      <span class="ms-card-h"><span class="dot ms-ico">${ic('ear', 18)}</span><span class="col grow" style="gap:0;min-width:0"><span class="eyebrow">Oreille · 5 min par jour</span><span class="ms-card-t">Paires de sons et dictées</span></span><span class="ms-go">${ic('chev', 18, 2.4)}</span></span>
      <span class="between" style="width:100%;align-items:center;gap:10px"><span class="ms-p muted">${hookSub()}</span>${t ? `<span class="ms-st ok">${ic('check', 14, 3)}Fait · ${t} série${t > 1 ? 's' : ''}</span>` : '<span class="ms-st todo">À faire</span>'}</span></button>`;
  }
  window.GBOTDrills = { pickPairs, frame, catName, lang, store: D };
  HOOKS.toeicBottom.push(() => { if (!S.tests.L) return ''; const t = today(); return tRow({ act: 'drOpen', attrs: 'data-back="toeic"', ico: ic('ear', 20), title: 'Oreille · 5 min par jour', sub: hookSub(), end: t ? 'FAIT' : '', cls: t ? 't2-done' : '' }); });
})();
