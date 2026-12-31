/* ===== Dictionnaire hors ligne : données (src/dico/), recherche, voix enregistrées des mots =====
   Rien à l'écran ici : l'affichage est dans words.js. Fabrication des données et des voix : fabrique/dictionnaire/. */
(function () {
  'use strict';
  /* Clé de recherche : sans majuscule, accent ni ponctuation. Les fichiers sont triés sur cette clé (même règle dans donnees.py). */
  const cle = s => String(s || '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const NAT = { n: 'n.', v: 'v.', a: 'adj.', r: 'adv.', p: 'prép.', c: 'conj.', o: 'pron.', d: 'dét.', i: 'interj.', u: 'num.', m: 'n. propre', x: 'expr.', b: 'sigle', t: 'particule', z: '' };
  const NATL = { n: 'Nom', v: 'Verbe', a: 'Adjectif', r: 'Adverbe', p: 'Préposition', c: 'Conjonction', o: 'Pronom', d: 'Déterminant', i: 'Interjection', u: 'Nombre', m: 'Nom propre', x: 'Expression', b: 'Sigle', t: 'Particule', z: 'Forme' };
  const D = { pret: false, err: false, en: null, fr: null, fen: new Map(), ffr: new Map(), irr: new Map(), v: {} };

  /* ---------- Chargement : à la première ouverture du dossier Vocabulaire ---------- */
  const lis = f => fetch('dico/' + f).then(r => { if (!r.ok) throw new Error(f); return r.json(); });
  let attente = null;
  function charge() {
    if (attente) return attente;
    D.err = false;
    attente = Promise.all(['en.json', 'fr.json', 'formes.json'].map(lis)).then(([en, fr, f]) => {
      D.en = { L: en, K: new Array(en.length) }; D.fr = { L: fr, K: new Array(fr.length) };
      const formes = (M, lignes) => lignes.forEach(l => { const [b, ...x] = l.split(' '), base = b.replace(/_/g, ' '); x.forEach(m => { const k = cle(m.replace(/_/g, ' ')); const a = M.get(k); if (a) { if (!a.includes(base)) a.push(base); } else M.set(k, [base]); }); });
      formes(D.fen, f.en); formes(D.ffr, f.fr); D.v = f.var || {};
      (f.irr || []).forEach(l => { const [b, ...x] = l.split(' '); D.irr.set(b, x); });
      D.pret = true;
    }).catch(e => { attente = null; D.err = true; throw e; });
    return attente;
  }

  /* ---------- Recherche ---------- */
  const mot = l => l.slice(0, l.indexOf('\t'));
  const K = (T, i) => T.K[i] === undefined ? (T.K[i] = cle(mot(T.L[i]))) : T.K[i];
  function borne(T, k) { let a = 0, b = T.L.length; while (a < b) { const m = (a + b) >> 1; if (K(T, m) < k) a = m + 1; else b = m; } return a; }
  const sens = s => s ? s.split('|').map(x => ({ p: x[0], t: x.slice(2) })) : [];
  function ficheEn(i) { const [w, s, uk, us, f] = D.en.L[i].split('\t'); return { w, s: sens(s), uk, us: us || uk, f: +f }; }
  function ficheFr(i) { const [w, s, f] = D.fr.L[i].split('\t'); return { w, s: sens(s), f: +f }; }
  function exacts(T, k, fiche) { const o = []; if (!k) return o; for (let i = borne(T, k); i < T.L.length && K(T, i) === k; i++) o.push(fiche(i)); return o; }
  function debuts(T, k, fiche, n) {
    const o = [];
    for (let i = borne(T, k); i < T.L.length && K(T, i).startsWith(k); i++) if (K(T, i) !== k) o.push([+T.L[i].slice(T.L[i].lastIndexOf('\t') + 1) - K(T, i).length * .25, i]);
    return o.sort((a, b) => b[0] - a[0]).slice(0, n).map(x => fiche(x[1]));
  }
  /* « invoices », « hired », « bigger » : terminaisons régulières de l'anglais */
  /* « rates » : rate, et non rat ; « dated » : date ; « boxes » : box. Une consonne après une seule voyelle aurait doublé (« hopped », hop ; « hoped », hope). */
  function bases(k) {
    const o = [], met = (s, r) => { if (k.endsWith(s) && k.length > s.length + 1) { const b = k.slice(0, -s.length) + r; o.push(b); if (b.length > 2 && b[b.length - 1] === b[b.length - 2]) o.push(b.slice(0, -1)); } };
    met('ies', 'y'); if (/(ss|x|z|ch|sh|o)es$/.test(k)) { met('es', ''); met('s', ''); } else { met('s', ''); if (/ses$/.test(k)) met('es', ''); }
    met('ied', 'y'); for (const s of ['ed', 'ing', 'er', 'est']) { const seul = /(^|[^aeiou])[aeiouy][^aeiouwxy]$/.test(k.slice(0, -s.length)); for (const r of seul ? ['e', ''] : ['', 'e']) met(s, r); }
    met('ier', 'y'); met('iest', 'y'); met('ly', ''); return o;
  }
  const anglais = w => { const k = cle(w), L = exacts(D.en, k, ficheEn); return L.find(f => f.w === w) || L.find(f => f.w.toLowerCase() === w.toLowerCase()) || L[0] || null; };
  /* Les mots anglais d'une traduction : « to put back; to put off » donne put back, put off ; la parenthèse devient une précision */
  function traductions(f) {
    const o = [], vus = new Set();
    for (const s of f.s) {
      const note = (/\(([^)]{3,28})\)/.exec(s.t) || [])[1] || '', L = s.t.replace(/\([^)]*\)/g, '').split(/[,;]/);
      for (const x of L) {
        const t = x.trim().replace(/^(to be|to|a|an|the) (?=\w)/i, m => /^to be /i.test(m) ? 'be ' : '').trim(); if (!t || t.split(' ').length > 5) continue;
        const e = anglais(t) || (/^be /.test(t) ? anglais(t.slice(3)) : null); if (!e || vus.has(e.w)) continue; vus.add(e.w); o.push({ e, p: e.s.some(x => x.p === s.p) ? s.p : e.s[0].p, note: L.length === 1 ? note : '' });
      }
    }
    return o;
  }
  /* Dans l'autre sens : les mots anglais dont ce mot français est une traduction (« améliorer » : enhance ; « tenir compte de » : take into account).
     Une frappe sans accent trouve aussi le mot accentué. Rend { e, p, i, j } : nature, rang du sens, place de la traduction dans ce sens. */
  const LETTRES = { a: '[aàâä]', c: '[cç]', e: '[eéèêë]', i: '[iîï]', o: '[oôö]', u: '[uùûü]', y: '[yÿ]', ' ': "[ '’.-]+" }, INV = new Map();
  function inverses(q) {
    const k = cle(q).replace(/^(?:une?|les?|la|du|des) (?=.)/, ''); if (k.length < 3 || !D.pret) return []; if (INV.has(k)) return INV.get(k);
    const corps = k.replace(/oe|[aceiouy ]/g, m => m === 'oe' ? '(?:œ|o[eéèê])' : LETTRES[m]), r = new RegExp("[:,;] ?(?:(?:une?|les?|la|du|des?) |[ld]['’])?" + corps + ' ?(?=[,;|\\t(])', 'i'), o = [];
    for (let n = 0; n < D.en.L.length; n++) {
      const l = D.en.L[n], m = r.exec(l), d = m ? l.indexOf('\t') : 0; if (!m || m.index < d) continue;
      const av = l.slice(d + 1, m.index + 1), i = av.split('|').length - 1, ici = av.slice(av.lastIndexOf('|') + 1).replace(/\([^)]*\)/g, ''); if (ici.includes('(')) continue;
      const e = ficheEn(n); if (e.s[i].p !== 'z') o.push({ e, p: e.s[i].p, i, j: ici.split(/[,;]/).length - 1 });
    }
    o.sort((a, b) => (a.i * 3 + a.j * 1.5 - a.e.f * .12) - (b.i * 3 + b.j * 1.5 - b.e.f * .12)); INV.set(k, o); if (INV.size > 12) INV.delete(INV.keys().next().value); return o;
  }
  /* Une ou deux fautes de frappe : mots courants proches */
  function dist(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return 9;
    let p = [], r = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const q = [i]; let m = i;
      for (let j = 1; j <= b.length; j++) { q[j] = Math.min(r[j] + 1, q[j - 1] + 1, r[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) q[j] = Math.min(q[j], p[j - 2] + 1); if (q[j] < m) m = q[j]; }
      if (m > max) return 9; p = r; r = q;
    }
    return r[b.length];
  }
  function proches(k) {
    if (k.length < 4 || k.length > 18) return [];
    const max = k.length < 6 ? 1 : 2, o = [];
    for (const [T, l] of [[D.en, 'en'], [D.fr, 'fr']]) for (const c of new Set([k[0], k[1]])) {
      if (!/[a-z]/.test(c)) continue;
      for (let i = borne(T, c); i < T.L.length && K(T, i)[0] === c; i++) {
        const x = K(T, i); if (Math.abs(x.length - k.length) > max) continue; const f = +T.L[i].slice(T.L[i].lastIndexOf('\t') + 1); if (f < 27) continue;
        const d = dist(k, x, max); if (d <= max) o.push([d * 20 - f * .5 + (x[0] === k[0] ? 0 : 8), mot(T.L[i]), l]);
      }
    }
    const vus = new Set(); return o.sort((a, b) => a[0] - b[0]).filter(x => !vus.has(x[1]) && vus.add(x[1])).slice(0, 5).map(x => ({ w: x[1], l: x[2] }));
  }
  /* « prendre rendez-vous » : l'expression n'y est pas, mais « rendez-vous » et « prendre » y sont */
  const PETITS = new Set('les des une aux sur sous par pour avec sans dans est son ses mes mon que qui pas the and for with from into are was his her its our you'.split(' '));
  function morceaux(k) {
    const M = k.split(' '), o = []; if (M.length < 2) return o;
    for (let n = Math.min(4, M.length - 1); n > 0 && o.length < 4; n--) for (let i = 0; i + n <= M.length && o.length < 4; i++) {
      const x = M.slice(i, i + n).join(' '); if ((n === 1 && (x.length < 3 || PETITS.has(x))) || o.some(m => (' ' + m.k + ' ').includes(' ' + x + ' '))) continue;
      const f = exacts(D.fr, x, ficheFr).sort((a, b) => b.f - a.f)[0] || exacts(D.en, x, ficheEn)[0]; if (f) o.push({ w: f.w, k: x });
    }
    return o;
  }
  /* Résultat : en (exacts, formes, débuts), fr (exacts, débuts), proches si rien d'autre */
  function cherche(q) {
    const k0 = cle(q), R = { k: k0, en: [], formes: [], enD: [], fr: [], frD: [], proches: [] }; if (!k0 || !D.pret) return R;
    const k = k0.replace(/^to (?=.)/, '');
    R.en = exacts(D.en, k, ficheEn); if (k !== k0 && !R.en.length) R.en = exacts(D.en, k0, ficheEn);
    const deja = new Set(R.en.map(f => f.w)), via = (D.fen.get(k) || []).concat(R.en.length ? [] : bases(k));
    for (const b of via) { const f = anglais(b); if (f && !deja.has(f.w) && cle(f.w) === cle(b)) { deja.add(f.w); R.formes.push(f); if (!D.fen.has(k)) break; } }
    let g = k0; R.fr = exacts(D.fr, g, ficheFr); if (!R.fr.length) { g = k0.replace(/^(?:l|d|le|la|les|un|une|des|du|se|s) (?=.)/, ''); if (g !== k0) R.fr = exacts(D.fr, g, ficheFr); }
    if (!R.fr.length) for (const b of D.ffr.get(g) || []) { const f = exacts(D.fr, cle(b), ficheFr).find(x => x.w === b); if (f) R.fr.push(f); }   /* « vais » : aller */
    R.fr = R.fr.sort((a, b) => b.f - a.f).slice(0, 2);
    R.enD = debuts(D.en, k, ficheEn, 40); R.frD = k0.length > 1 ? debuts(D.fr, g, ficheFr, 24) : [];
    if (!R.en.length && !R.formes.length && !R.fr.length && !R.enD.length && !R.frD.length) R.proches = proches(k0);
    return R;
  }
  /* « went » : prétérit de go ; « children » : pluriel de child */
  function forme(k, base) {
    const f = anglais(base), p = f ? f.s[0].p : '', n = q => !!f && f.s.some(s => s.p === q), x = D.irr.get(base), est = i => x && x[i].split('/').includes(k);
    if (/^(worse|better|further|farther|less|more)$/.test(k) || (/[ar]/.test(p) && /er$/.test(k))) return 'comparatif'; if (/^(worst|best|least|most)$/.test(k) || (/[ar]/.test(p) && /est$/.test(k))) return 'superlatif';
    if (x && est(0)) return est(1) ? 'prétérit et participe passé' : 'prétérit'; if (x && est(1)) return 'participe passé';
    if (/ing$/.test(k)) return 'forme en -ing'; if (/ed$/.test(k)) return 'prétérit ou participe passé';
    if (/s$/.test(k) && !/^(is|was|has|does)$/.test(k)) return n('v') ? (n('n') ? 'pluriel ou 3ᵉ personne' : '3ᵉ personne') : 'pluriel';
    return p === 'n' ? 'pluriel' : 'forme';
  }
  /* Expressions qui contiennent le mot, les plus courantes d'abord */
  function expressions(w, n) {
    const m = ' ' + w.toLowerCase() + ' ', o = [];
    for (const l of D.en.L) { const x = mot(l); if (x.length > m.length - 1 && x.indexOf(' ') > 0 && (' ' + x.toLowerCase() + ' ').indexOf(m) >= 0) o.push([+l.slice(l.lastIndexOf('\t') + 1) - x.length * .3, l]); }
    return o.sort((a, b) => b[0] - a[0]).slice(0, n).map(x => { const [e, s, uk, us, f] = x[1].split('\t'); return { w: e, s: sens(s), uk, us: us || uk, f: +f }; });
  }
  /* Les sens d'une seule nature ; ceux qui répondent à la recherche d'abord (« licencier » : fire, v., et non fire, « feu ») */
  function sensDe(f, p, q) {
    const L = f.s.filter(s => s.p === (p || f.s[0].p)), k = q ? cle(q) : '', a = k ? L.filter(s => (' ' + cle(s.t) + ' ').includes(' ' + k + ' ')) : [];
    return Object.assign({}, f, { s: L.length ? a.concat(L.filter(s => !a.includes(s))) : f.s });
  }
  /* « en dépit de, malgré » : les deux ou trois premiers sens, sur une ligne */
  function bref(f, n) { const p = f.s[0] && f.s[0].p; return f.s.filter(s => s.p !== 'z' || f.s.length === 1).filter(s => s.p === p || !p).slice(0, n || 3).map(s => s.t).join(' ; '); }

  /* ---------- Voix des mots : les mêmes que celles des questions, enregistrées par paquets (audio/mots/) ---------- */
  const SON = { ix: null, p: null, paquets: new Map(), urls: new Map() };
  function sons() {
    return SON.p || (SON.p = lis('sons.json').then(j => {
      const M = new Map();
      j.mots.forEach((L, b) => { const a = [0, 0]; L.split('|').forEach((w, i) => { const n = [j.gb[b][i], j.us[b][i]]; M.set(w, [b, a[0], n[0], a[1], n[1]]); a[0] += n[0]; a[1] += n[1]; }); });
      SON.ix = M;
    }).catch(() => { SON.p = null; }));
  }
  /* « Book » se dit comme « book », mais pas « US » comme « us », ni « Polish » comme « polish » */
  function memeSon(b) { const l = b.toLowerCase(); if (l === b || /^[A-Z&]{2,5}$/.test(b)) return false; if (!D.pret) return true; const e = anglais(b), f = anglais(l); return !e || !f || e.w === f.w || e.uk === f.uk; }
  /* Le son d'un mot, ou null s'il n'est pas enregistré. nature : « record » n'est pas dit pareil selon qu'il est nom ou verbe. */
  function son(texte, langue, nature) {
    if (!SON.ix) return null;
    const t = String(texte || '').replace(/’/g, "'").replace(/\s+/g, ' ').trim(), b = t.replace(/^to (?=.)/, '');
    if (nature == null && b !== t) nature = 'v';
    const us = langue === 'en-US', x = (nature && SON.ix.get(b + '#' + nature)) || SON.ix.get(b) || (memeSon(b) ? SON.ix.get(b.toLowerCase()) : null); if (!x) return null;
    const n = us ? x[4] : x[2]; return n ? { a: us ? 'us' : 'gb', b: x[0], d: us ? x[3] : x[1], n } : null;
  }
  const fichier = s => `audio/mots/${s.a}-${String(s.b).padStart(3, '0')}.mp3`;
  function adresse(s) {   /* un mot = un petit MP3 complet au milieu du paquet : on le découpe, sans rien décoder */
    const f = fichier(s), k = f + ':' + s.d; if (SON.urls.has(k)) return Promise.resolve(SON.urls.get(k));
    let p = SON.paquets.get(f);
    if (!p) { p = fetch(f).then(r => { if (!r.ok) throw new Error(f); return r.arrayBuffer(); }); SON.paquets.set(f, p); p.catch(() => SON.paquets.delete(f)); if (SON.paquets.size > 6) SON.paquets.delete(SON.paquets.keys().next().value); }
    return p.then(b => {
      if (s.d + s.n > b.byteLength) throw new Error('paquet incomplet');
      const u = URL.createObjectURL(new Blob([b.slice(s.d, s.d + s.n)], { type: 'audio/mpeg' })); SON.urls.set(k, u);
      if (SON.urls.size > 40) { const [a, v] = SON.urls.entries().next().value; SON.urls.delete(a); URL.revokeObjectURL(v); }
      return u;
    });
  }
  /* Phonétique d'un mot selon sa nature : [UK, US] entre barres */
  function phon(f, p) { const v = p && D.v[f.w] && D.v[f.w][p]; return v || [f.uk ? '/' + f.uk + '/' : '', f.us ? '/' + f.us + '/' : '']; }

  window.Dico = { cle, NAT, NATL, charge, cherche, forme, anglais, traductions, inverses, sensDe, morceaux, expressions, bref, phon, sons, son, adresse, irr: w => D.irr.get(w) || null, doubles: w => D.v[w] || null, get pret() { return D.pret; }, get panne() { return D.err; }, get enregistres() { return SON.ix ? SON.ix.size : 0; }, get taille() { return D.pret ? [D.en.L.length, D.fr.L.length] : [0, 0]; } };
  if (typeof fetch === 'function' && document.addEventListener) { const t = () => setTimeout(sons, 1200); if (document.readyState === 'complete') t(); else addEventListener('load', t); }
})();
