/* ===== Appui long sur un mot anglais : une note monte du bas et donne sa traduction =====
   Le geste vient de 日本語 (480 ms, 10 points de tremblement au plus). Ici, les réponses sont des boutons où « un toucher = une réponse » :
   le clic qui suit un appui long est donc avalé, et la note se ferme sans répondre.
   Un seul modèle pour tous les niveaux (demande du 31/12) : une traduction et une seule, puis la phrase entière si on la demande.
   Rien pendant un examen blanc ni pendant le test de niveau : conditions réelles.
   Données : dico.js (dictionnaire), dico/natures.json (nature du mot dans la phrase, calculée d'avance), dico/phrases.json (phrases traduites, dans l'ordre du découpeur ci-dessous). Fabrication et contrôle : fabrique/traductions/. Le papier : css/mot.css et fabrique/papier/note.py. */
(function () {
  'use strict';
  const ATTEND = 420, TREMBLE = 10, PRES = 16, RX = /[ap]\.m\.|[A-Za-zÀ-ÖØ-öø-ÿ]+(?:['’\-][A-Za-zÀ-ÖØ-öø-ÿ]+)*/gi;
  const cle = Dico.cle, serie = () => (typeof RUN !== 'undefined' && RUN && UI.screen === 'run' && curQid() ? RUN : null);

  /* ---------- Formes contractées ---------- */
  const CONTR = { "could've": ['could have', 'aurait pu'], "would've": ['would have', 'aurait (conditionnel passé)'], "should've": ['should have', 'aurait dû'], "who've": ['who have', 'qui ont'], "i'm": ['I am', 'je suis'], "you're": ['you are', 'tu es, vous êtes'], "he's": ['he is / he has', 'il est, il a'], "she's": ['she is / she has', 'elle est, elle a'], "it's": ['it is / it has', 'c’est, il est'], "we're": ['we are', 'nous sommes'], "they're": ['they are', 'ils sont, elles sont'], "that's": ['that is', 'c’est, cela est'], "there's": ['there is', 'il y a'], "here's": ['here is', 'voici'], "what's": ['what is', 'quel est, qu’est-ce que'], "where's": ['where is', 'où est'], "who's": ['who is', 'qui est'], "let's": ['let us', 'faisons… (proposer d’agir ensemble)'],
    "won't": ['will not', 'ne … pas (futur)'], "can't": ['cannot', 'ne peut pas'], "don't": ['do not', 'ne … pas'], "doesn't": ['does not', 'ne … pas (il, elle)'], "didn't": ['did not', 'ne … pas (passé)'], "isn't": ['is not', 'n’est pas'], "aren't": ['are not', 'ne sont pas'], "wasn't": ['was not', 'n’était pas'], "weren't": ['were not', 'n’étaient pas'], "haven't": ['have not', 'n’ont pas, ne … pas'], "hasn't": ['has not', 'n’a pas, ne … pas'], "hadn't": ['had not', 'n’avait pas'], "wouldn't": ['would not', 'ne … pas (conditionnel)'], "shouldn't": ['should not', 'ne devrait pas'], "couldn't": ['could not', 'ne pouvait pas, ne pourrait pas'], "mustn't": ['must not', 'ne doit pas'], "needn't": ['need not', 'n’a pas besoin de'] };
  const FIN = [["'ll", 'will', 'futur'], ["'ve", 'have', 'avoir (passé composé)'], ["'d", 'would / had', 'conditionnel ou passé'], ["'re", 'are', 'être']];
  function contraction(w) {
    const k = w.toLowerCase(); if (CONTR[k]) return CONTR[k];
    for (const [f, a, t] of FIN) if (k.endsWith(f)) { const p = w.slice(0, -f.length), PR = { i: 'je', you: 'tu, vous', he: 'il', she: 'elle', it: 'il, cela', we: 'nous', they: 'ils, elles', that: 'cela', there: 'il y a' }[p.toLowerCase()]; if (PR) return [p + ' ' + a, PR + ' + ' + t]; }
    return null;
  }

  /* ---------- Nature du mot dans sa phrase ---------- */
  let NAT = null, PHR = null, RARE = null; const lisJ = f => fetch(f).then(r => r.ok ? r.json() : null).catch(() => null);
  /* Sans ces deux tables (fichier pas encore copié et réseau coupé), le dictionnaire seul répond, et on les redemande à l'appui suivant */
  function prepare() { return Promise.all([Dico.charge(), NAT ? 0 : lisJ('dico/natures.json').then(j => { NAT = j; LUES.clear(); RARE = null; }), PHR ? 0 : lisJ('dico/phrases.json').then(j => { PHR = j; FR.clear(); })]); }
  /* « left=leave:v;notice=n » : base et nature quand le premier sens du dictionnaire n'est pas le bon ;
     « to work on=v » : la règle ne vaut qu'entre ces deux voisins, quand le mot change de nature ou de sens dans l'unité ;
     « time=n2 » : le deuxième sens de la ligne « temps ; heure ; fois ». La note n'en montre jamais qu'un : le premier, sauf avis contraire. */
  const LUES = new Map();
  function voulu(unite, w, M, i) {
    if (!NAT || !NAT[unite]) return null;
    let R = LUES.get(unite); if (!R) { R = new Map(NAT[unite].split(';').map(x => { const [k, v] = x.split('='); return [k, v.includes(':') ? v.split(':') : [k.includes(' ') ? k.split(' ')[1] : k, v]]; })); LUES.set(unite, R); }
    const v = (M && R.get((M[i - 1] ? M[i - 1].t.toLowerCase() : '') + ' ' + w + ' ' + (M[i + 1] ? M[i + 1].t.toLowerCase() : ''))) || R.get(w); return v ? { b: v[0], p: v[1][0], n: +v[1].slice(1) } : null;
  }
  /* une ligne du dictionnaire énumère les synonymes : deux suffisent, un seul s'ils sont longs */
  const court = t => { const P = t.split(PARTS).map(x => x.trim()).filter(Boolean), d = P.slice(0, 2).join(', '); return d.length <= 34 ? d : P[0]; };
  const sens = (t, n) => { const P = t.split(/ ?; ?(?![^(]*\))/); return P[Math.min(n || 1, P.length) - 1]; };
  const memeMot = (f, w) => f.w === w || (f.w.toLowerCase() === w && f.w !== f.w.toLowerCase() && !Dico.cherche(w).en.some(x => x.w === w));

  /* ---------- Phrases d'une unité ----------
     dico/phrases.json ne contient que le français, une ligne par phrase, dans l'ordre exact où ce découpeur trouve les phrases anglaises :
     tours de parole, exposé, texte, documents, puis pour chaque question l'énoncé et ses réponses. Moins de trois mots : pas de phrase.
     Si le compte ne tombe pas juste (question corrigée depuis), aucune phrase n'est proposée plutôt qu'une fausse. */
  const ABR = /(?:^|[\s(“"])(?:Mr|Ms|Mrs|Dr|St|No|Nos|Inc|Ltd|Co|Corp|vs|approx|Ave|Rd|Blvd|Dept|Jr|Sr|[A-Z])\.$/, HEURE = /[ap]\.m\.$/i, SUITE = /^(?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|^(?:Jan|Feb|Mar|Apr|May|June?|July?|Aug|Sep|Oct|Nov|Dec)|^\d|^[A-Z]{2,4}\b/;
  function coupe(t, tout) {   /* tout : garde aussi les phrases d'un ou deux mots (essais) */
    const o = [];
    for (let l of String(t || '').split('\n')) {
      l = l.replace(/^[^[\]\n]{2,40}\[\d{1,2}:\d\d [AP]\.M\.\]:\s*/, '').trim(); if (!l) continue;
      let d = 0; const r = /[.!?…]+["”’')\]]*\s+(?=["“‘(\[]*[A-Z0-9$£€•])/g; let m;
      while ((m = r.exec(l))) { const fin = m.index + m[0].length, av = l.slice(d, fin).trim(), ap = l.slice(fin); if (/\.$/.test(av) && (ABR.test(av) || (HEURE.test(av) && SUITE.test(ap)))) continue; o.push(av); d = fin; }
      o.push(l.slice(d).trim());
    }
    return tout ? o : o.filter(x => (x.replace(/\[\d\]|_{2,}/g, ' ').match(/[A-Za-zÀ-ÿ]+(?:['’\-.][A-Za-zÀ-ÿ]+)*/g) || []).length > 2);
  }
  const textes = u => { const L = []; if (u.conv) u.conv.forEach(c => L.push(c[1])); L.push(u.talk, u.text); (u.docs || []).forEach(d => L.push(d.t)); u.qs.forEach(q => { if (u.p !== 6) L.push(q.q); (q.o || []).forEach(o => L.push(o)); }); return L.filter(Boolean); };
  const phrases = u => textes(u).flatMap(t => coupe(t));
  /* les mots d'un texte, avec leur place : les suffixes collés à un chiffre (« 5th ») ne comptent pas */
  const jetons = t => { const L = []; let m; RX.lastIndex = 0; while ((m = RX.exec(t))) if (!(m[0].length < 3 && /\d/.test(t[m.index - 1] || ''))) L.push(m); return L; };
  const FR = new Map();
  const serre = t => t.toLowerCase().replace(/[^a-z0-9$£€%]+/g, '');   /* lettres et chiffres seulement : « At 2 p.m. tomorrow » n'est pas « At 1 p.m. tomorrow » */
  function phrasesFr(id) {   /* [{ k : les mots de la phrase anglaise, s : la même en lettres et chiffres, fr }] ou null */
    if (!PHR || !PHR[id]) return null; if (FR.has(id)) return FR.get(id);
    const u = BANK.units.find(x => x.id === id), E = u ? phrases(u) : [], T = PHR[id].split('\n'), R = E.length === T.length ? E.map((en, n) => ({ k: jetons(en).map(m => cle(m[0])), s: serre(u.p === 6 ? en.replace(/\[\d\]/g, '') : en), fr: T[n] })) : null;
    FR.set(id, R); return R;
  }

  /* ---------- La plus longue expression du dictionnaire qui contient le mot : « carried out » donne carry out ---------- */
  const connue = new Map(); const expr = k => { if (!connue.has(k)) { const f = Dico.anglais(k); connue.set(k, f && f.w.includes(' ') && cle(f.w) === k ? f : null); } return connue.get(k); };
  const FAUX = { has: k => !!(NAT && NAT['-'] && NAT['-'].includes(k)) };   /* deux mots qui se suivent sans former l'expression du dictionnaire : liste relue à la main (dico/natures.json, « - ») */
  /* « carried » : carry ; « offices » : office ; mais « least » reste least, « closest » reste closest, « let's » n'est pas let */
  function base(w) { const k = w.toLowerCase(); if (contraction(w) || /^(least|less|more|most|better|best|worse|worst|further|farther|later|latest)$/.test(k)) return k; const f = Dico.cherche(k).formes[0]; return f && !(/(er|est)$/.test(k) && f.s[0].p === 'a') ? f.w.toLowerCase() : k; }
  function expression(M, i, unite) {   /* M : les mots de la phrase, dans l'ordre ; rend { f, a, n } ; « ~used to=x9 » dans la table : ici, ce n'est pas l'expression */
    for (let n = Math.min(5, M.length); n >= 2; n--) for (let a = Math.max(0, i - n + 1); a <= i && a + n <= M.length; a++) {
      const S = M.slice(a, a + n); if (S.some((x, j) => j && x.coupe)) continue;
      const L = S.map(x => x.t.replace(/’/g, "'").toLowerCase()), B = j => { const v = voulu(unite, L[j], M, a + j); return v && v.p === 'v' && v.b !== L[j] ? v.b.toLowerCase() : base(L[j]); },   /* « logging in » : logging est aussi un nom, la table dit qu'ici c'est log */
        essais = [L, [B(0), ...L.slice(1)], [...L.slice(0, -1), B(n - 1)]];
      for (const e of essais) { const k = cle(e.join(' ')), f = FAUX.has(k) ? null : expr(k); if (f && (voulu(unite, '~' + f.w) || {}).n !== 9) return { f, a, n }; }
    }
    return null;
  }

  /* « tuyau (de métal), tube (plutôt comme tube en anglais) » : tuyau, tube */
  const sansP = x => x.replace(/\([^)]*\)/g, ''), PARTS = /[,;](?![^(]*\))/;   /* virgules hors parenthèses */
  function net(s) {
    s = s.replace(/\s*\([^)]*(?:anglais|comme|traduit|note|généralement|dialect|preceding)[^)]*\)/g, '').replace(/\s*\([^)]{26,}\)/g, '').replace(/\s*\((?:de|en) [^)]{2,12}\)/g, '').replace(/^\(Turn[^)]*\)\) ?/, '').replace(/\. (?=[A-ZÊÀÉ]).*$/, '');
    if (!RARE || !RARE.size) RARE = new Set((NAT && NAT.$) || []); const P = s.split(PARTS).map(x => x.trim()).filter(Boolean), B = P.filter(x => cle(sansP(x)) && !RARE.has(cle(sansP(x)))); return (B.length ? B.length < P.length ? B.join(', ') : s : RARE.size && P.length > 1 ? P[0] : s).trim();
  }

  /* ---------- Ce que dit la feuille ---------- */
  function fiche(mot, unite, M, i) {
    const w = mot.replace(/’/g, "'"), k = w.toLowerCase(), c = contraction(w), e = M && expression(M, i, unite), o = { mot: w, e };
    if (c) return Object.assign(o, { titre: w, sous: 'contraction de ' + c[0], tr: c[1], son: w });
    let q = k; if (/'s$|s'$/.test(k)) { q = k.replace(/'s$|'$/, ''); o.poss = true; }
    if (/^[ap]\.m\.$/.test(k)) return Object.assign(o, { titre: k, sous: 'heure', tr: k[0] === 'a' ? 'du matin' : 'de l’après-midi, du soir', son: k });
    const ici = M && M[i] && M[i].n ? M[i].n.data.slice(Math.max(0, M[i].a - 1), M[i].b + 2) : '';
    if (/^@|@.?$|^\.(com|org|net|co|gov|edu|example)\b|\.[a-z]$/i.test(ici) && !/^[ap]\.m/i.test(ici.trim())) return Object.assign(o, { titre: w, sous: 'adresse Internet', tr: 'Rien à traduire.', dit: 1 });
    /* mots composés et mots absents du dictionnaire : lignes écrites à la main */
    const libre = NAT && NAT['%'] && NAT['%'][q + ':-']; if (libre) return Object.assign(o, { titre: w, sous: q.includes('-') ? 'mot composé' : '', tr: libre, son: w });
    const v = voulu(unite, q, M, i), petit = q !== 'it' || w !== 'IT' ? NAT && NAT._ && NAT._[q] : null;
    /* petits mots : une ligne écrite à la main pour chaque nature (dico/natures.json, « _ ») */
    if (petit && !(q === 'us' && w === 'US')) { const n = v && petit[v.p] ? v.p : Object.keys(petit)[0]; return Object.assign(o, { titre: q === 'i' ? 'I' : n === 'm' ? w : q, base: q, p: Dico.NATL[n] ? n : n === 'A' ? 'v' : 'n', petit: 1, id: Voc.idMot(q), son: q, tr: sens(petit[n], v && v.n), sous: n === 'A' ? 'auxiliaire' : n === 'C' ? 'nom' : (Dico.NATL[n] || '').toLowerCase(), forme: '', irr: '' }); }
    /* un sens absent du dictionnaire mais écrit à la main (« fit », verbe) */
    const ecrit = v && NAT['%'] && NAT['%'][v.b.toLowerCase() + ':' + v.p], entree = ecrit && Dico.anglais(v.b);
    if (ecrit && !(entree && entree.s.some(s => s.p === v.p))) { const fo = v.b !== q ? Dico.forme(q, v.b).replace(/^pluriel( ou 3ᵉ personne)?$/, v.p === 'v' ? '3ᵉ personne' : 'pluriel') : ''; return Object.assign(o, { titre: w, base: v.b, p: v.p, id: Voc.idMot(v.b, v.p), son: v.b, tr: sens(ecrit, v.n), sous: Dico.NATL[v.p].toLowerCase(), forme: fo ? `${fo} de ${v.p === 'v' ? 'to ' : ''}${v.b}` : '', irr: '' }); }
    if (v && (v.p === 'm' || v.p === 'M')) return Object.assign(o, { titre: w, sous: v.p === 'm' ? 'nom de personne' : 'nom propre', tr: 'Rien à traduire.', dit: 1 });
    const R = Dico.cherche(q), F = R.en.filter(f => memeMot(f, q)).concat(R.formes);
    const vise = v && Dico.anglais(v.b); let f = v && (F.find(x => x.w.toLowerCase() === v.b.toLowerCase()) || (vise && vise.w.toLowerCase() === v.b.toLowerCase() ? vise : null)) || F[0], p = f && (v && f.s.some(s => s.p === v.p) ? v.p : f.s[0].p);
    if (!f) {
      const D = q.split('-').filter(Boolean); if (D.length > 1) { const T = D.map(x => { const r = Dico.cherche(x), y = r.en[0] || r.formes[0]; return y ? Dico.bref(y, 1).replace(/\s*\([^)]*\)/g, '').split(/[,;]/)[0] : x; }); return Object.assign(o, { titre: w, sous: 'mot composé', tr: T.join(' + '), son: w }); }
      return Object.assign(o, /^[A-Z]/.test(w) ? { titre: w, sous: 'nom propre', tr: 'Rien à traduire.', dit: 1 } : { titre: w, sous: '', tr: 'Ce mot n’est pas dans le dictionnaire.', dit: 1 });
    }
    if (f.s[0].p === 'm') return Object.assign(o, { titre: w, sous: 'nom propre', tr: (NAT && NAT['%'] && NAT['%'][f.w.toLowerCase() + ':m']) || court(Dico.bref(f, 1)), son: w });
    /* nos fiches TOEIC d'abord : leur traduction est celle de l'examen */
    const t = window.Voc && Voc.ficheToeic(f.w, p), N = { 'n.': 'n', 'v.': 'v', 'adj.': 'a', 'adv.': 'r' }, notre = t && N[t.pos] === p ? t : null, S = Dico.sensDe(f, p).s.map(s => net(s.t));
    const main = NAT && NAT['%'] && NAT['%'][f.w.toLowerCase() + ':' + p], ns = v && v.p === p && v.n, tr = main ? sens(main, ns) : court(sens(notre ? net(notre.fr) : S[0], ns));
    const forme = f.w.toLowerCase() !== q ? Dico.forme(q, f.w).replace(/^pluriel ou 3ᵉ personne$/, p === 'v' ? '3ᵉ personne' : p === 'n' ? 'pluriel' : '$&') : '', irr = p === 'v' && Dico.irr(f.w);
    return Object.assign(o, { titre: forme ? w : f.w, base: f.w, p, id: Voc.idMot(f.w, p), son: f.w, tr, sous: Dico.NATL[p].toLowerCase(), forme: forme ? `${forme} de ${p === 'v' ? 'to ' : ''}${f.w}` : '', irr: irr && forme ? [f.w, irr[0], irr[1]].join(' · ').replace(/\//g, ' ou ') : '', poss: o.poss });
  }

  /* une expression : la ligne écrite à la main, sinon le premier sens du dictionnaire */
  const trExpr = (f, unite) => { const v = voulu(unite, '~' + f.w), main = NAT && NAT['+'] && NAT['+'][f.w]; return main ? sens(main, v && v.n) : court(net(Dico.bref(f, 1))); };

  /* ---------- Le mot sous le doigt ---------- */
  const parent = n => n.parentElement || n;
  function mots(bloc) {   /* tous les mots anglais d'un bloc, avec leur place dans la page, et le texte lui-même (L.txt) ; ni titre français (lang="fr") ni étiquette de l'application (« Q3 », « Graphique ») */
    const w = document.createTreeWalker(bloc, NodeFilter.SHOW_TEXT), L = []; let n, avant = ''; L.txt = '';
    while ((n = w.nextNode())) {
      const t = n.data, e = parent(n), l = e.closest && e.closest('[lang],.r-qref,.r-gtag'); if (l && l.lang !== 'en') { avant += '\n'; continue; } const blanc = !!(e.closest && e.closest('.blank')); let fin = 0; L.txt += (blanc ? '' : t) + ' ';
      for (const m of jetons(t)) { const entre = avant + t.slice(fin, m.index); L.push({ n, a: m.index, b: m.index + m[0].length, t: m[0], coupe: /[.!?:;,()\n—\d]|_{2}/.test(entre), blanc }); fin = m.index + m[0].length; avant = ''; } avant += t.slice(fin);
    }
    return L;
  }
  const rect = m => { const r = document.createRange(); r.setStart(m.n, m.a); r.setEnd(m.n, m.b); return [...r.getClientRects()]; };
  function sous(x, y) {
    const el = document.elementFromPoint(x, y); if (!el) return null;
    /* une réponse déjà corrigée est un bouton désactivé : Safari ne lui envoie aucun geste, c'est son cadre qui le reçoit (mot.css) */
    const dans = b => { const r = b.getBoundingClientRect(); return x > r.left - 12 && x < r.right + 12 && y > r.top - 8 && y < r.bottom + 8; };
    const bloc = el.closest('[lang="en"]') || [...el.querySelectorAll('[lang="en"]')].find(dans); if (!bloc || bloc.closest('[data-sans-note]')) return null;   /* carte de mot pas encore retournée : la note donnerait la réponse */
    const L = mots(bloc); let best = null, d0 = PRES;
    L.forEach((m, i) => rect(m).forEach(r => { const d = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom)); if (d < d0) { d0 = d; best = i; } }));
    return best == null ? null : { bloc, L, i: best };
  }

  /* ---------- Affichage ---------- */
  let feuille = null, surl = [];
  /* Le papier de la note est décodé pendant l'appui : la feuille monte complète. S'il manque, une feuille unie la remplace (mot.css). */
  const papiers = {}, nuit = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; };
  function papier() { const n = nuit() ? 'note-nuit' : 'note'; if (!papiers[n]) { const i = papiers[n] = new Image(); i.onerror = () => { papiers[n] = null; }; i.src = `papier/${n}.webp`; } const H = document.documentElement.classList, i = papiers[n]; (i.decode ? i.decode() : Promise.resolve()).then(() => H.add('pa-note'), () => { if (!i.naturalWidth) H.remove('pa-note'); }); }
  function marque(L) {   /* un tour de crayon par ligne, même pour une expression de plusieurs mots */
    surl.forEach(e => e.remove()); surl = []; const B = [];
    L.forEach(m => rect(m).forEach(r => { const d = B[B.length - 1]; if (d && Math.abs(d.top - r.top) < 4 && r.left - d.right < 14) d.right = Math.max(d.right, r.right); else B.push({ left: r.left, right: r.right, top: r.top, h: r.height }); }));
    B.forEach(r => { const d = document.createElement('div'); d.className = 'mo-tour'; const l = Math.max(38, r.right - r.left + 16), h = Math.max(32, r.h + 8); d.style.cssText = `left:${(r.left + r.right - l) / 2 + scrollX}px;top:${r.top + (r.h - h) / 2 + scrollY}px;width:${l}px;height:${h}px`; document.body.append(d); surl.push(d); });
  }
  function ferme(vite) { if (!feuille) return; const [fond, f] = feuille; feuille = null; marque([]); fond.remove(); f.classList.remove('on'); setTimeout(() => f.remove(), vite ? 0 : 240); }
  /* La phrase traduite où se trouve le mot touché : tous ses mots doivent se suivre à cet endroit du texte affiché.
     Le mot mis dans un blanc n'est pas dans la phrase d'origine : on part alors du mot voisin. Deux phrases aux mêmes mots se départagent par leurs chiffres. */
  function phraseDe(id, L, i) {
    const P = phrasesFr(id); if (!P) return null;
    let j = i; if (L[i].blanc) { j = i - 1; while (j >= 0 && L[j].blanc) j--; if (j < 0 || L.slice(j + 1, i + 1).some(m => m.coupe)) { j = i + 1; while (j < L.length && L[j].blanc) j++; } if (!L[j]) return null; }
    const V = L.filter(m => !m.blanc), K = V.map(m => cle(m.t)), c = V.indexOf(L[j]), C = P.filter(p => p.k.some((x, n) => x === K[c] && p.k.every((y, q) => y === K[c - n + q])));
    if (!C.length) return null; const T = serre(L.txt), D = C.filter(p => T.includes(p.s)).sort((a, b) => b.s.length - a.s.length);
    return D.length && D[0].fr || null;
  }
  /* L'exercice affiché : celui de la série en cours ; dans une correction ou une révision, celui que son cadre annonce (data-mu) */
  const unite = bloc => { const e = bloc.closest && bloc.closest('[data-mu]'); return e ? e.dataset.mu : serie() ? Q[curQid()].u.id : ''; };
  function ouvre(c) {
    const { bloc, L, i } = c, u = unite(bloc), o = fiche(L[i].t, u, L, i), e = o.e, ph = bloc.classList.contains('r-intro') ? (/ and /.test(L.txt) ? 'Les questions portent sur les documents suivants.' : 'Les questions portent sur le document suivant.') : phraseDe(u, L, i);
    ferme(true); S.settings.motVu = 1;   /* l'astuce ne reviendra pas à la question suivante */
    marque(e ? L.slice(e.a, e.a + e.n) : [L[i]]);
    const fond = document.createElement('div'), f = document.createElement('div'); fond.className = 'mo-fond'; f.className = 'mo-feuille'; f.setAttribute('role', 'dialog'); f.setAttribute('aria-label', 'Traduction');
    const tr = e ? trExpr(e.f, u) : o.tr, dit = e ? e.f.w : o.son, son = dit ? `<button type="button" class="vo-son" data-act="voSon" data-w="${esc(dit)}" data-p="${e ? '' : o.p || ''}" aria-label="Écouter">${ICON.speaker}<small aria-hidden="true">UK</small></button>` : '';
    const id = e ? Voc.idMot(e.f.w) : o.id, sig = id ? `<button type="button" class="vo-sig ${Voc.garde(id) ? 'on' : ''}" data-act="voGarde" data-id="${esc(id)}" data-p="${e ? e.f.s[0].p : o.p}" data-t="${esc(tr)}" aria-label="Garder dans mes mots">${Voc.garde(id) ? ICON.signetp : ICON.signet}</button>` : '';
    /* une expression passe devant le mot seul : « shut off », couper */
    const details = e ? 'expression' : o.forme || o.sous, tete = e ? e.f.w : o.titre, long = Math.max(...tete.split(/[ -]/).map(x => x.length));
    f.innerHTML = `<button type="button" class="mo-poignee" aria-label="Fermer"></button><div class="mo-in">
      <div class="mo-ent" aria-hidden="true"><span>Note du traducteur</span><span>Anglais-français</span></div>
      <div class="mo-tete"><div class="mo-mot"><b lang="en"${long > 13 ? ` style="font-size:${Math.max(16, Math.floor(336 / long))}px"` : ''}>${esc(tete)}</b><span>${esc(details)}</span></div>${son}${sig}</div>
      <p class="mo-tr${!e && o.dit ? ' mo-dit' : tr.length > 40 ? ' mo-long' : ''}"><span>${esc(tr)}</span></p>
      ${!e && o.irr ? `<p class="mo-irr" lang="en">${esc(o.irr)}</p>` : ''}
      ${ph ? '<button type="button" class="mo-voir">Voir la phrase en français</button>' : ''}</div>`;
    document.body.append(fond, f); feuille = [fond, f]; if (window.nbspIn) nbspIn(f);
    /* le mot reste visible au-dessus de la note */
    const degage = () => { document.documentElement.style.setProperty('--mo-h', f.offsetHeight + 'px'); const r = rect(L[i])[0], lim = innerHeight - f.offsetHeight - 30; if (r && r.bottom > lim) scrollBy({ top: r.bottom - lim, behavior: 'smooth' }); }; degage();
    requestAnimationFrame(() => f.classList.add('on'));
    const inn = f.querySelector('.mo-in'), v = f.querySelector('.mo-voir');
    /* l'étiquette se décolle, la phrase est tapée dessous ; la note remonte d'autant */
    if (v) v.onclick = () => {
      const p = document.createElement('p'), h = f.offsetHeight, y = v.offsetTop, calme = matchMedia('(prefers-reduced-motion: reduce)').matches; p.className = 'mo-ph'; p.textContent = ph; if (window.nbspIn) nbspIn(p); v.replaceWith(p); note();
      if (!calme && f.animate) { v.disabled = true; v.classList.add('mo-decolle'); v.style.top = y + 'px'; inn.append(v); setTimeout(() => v.remove(), 260); f.animate([{ transform: `translateY(${f.offsetHeight - h}px) rotate(-.5deg)` }, { transform: 'rotate(-.5deg)' }], { duration: 220, easing: 'cubic-bezier(.2,.8,.2,1)' }); }
      degage();
    };
    f.querySelector('.mo-poignee').onclick = () => ferme();
    /* tirée vers le bas, la note suit le doigt ; lâchée assez loin, elle redescend */
    let y0 = null; const tire = d => { f.classList.toggle('mo-tire', d > 0); f.style.transform = d > 0 ? `translateY(${d}px) rotate(-.5deg)` : ''; };
    f.addEventListener('touchstart', ev => { y0 = inn.scrollTop > 0 ? null : ev.touches[0].clientY; }, { passive: true });
    f.addEventListener('touchmove', ev => { if (y0 != null) tire(ev.touches[0].clientY - y0); }, { passive: true });
    f.addEventListener('touchend', ev => { const d = y0 == null ? 0 : ev.changedTouches[0].clientY - y0; tire(0); if (d > 60) ferme(); y0 = null; });
    note(); Voc.note(e ? { k: 'e', w: e.f.w, p: Dico.NAT[e.f.s[0].p], t: tr } : o.base ? { k: 'e', w: o.base, p: Dico.NAT[o.p], t: o.tr } : null);
  }
  /* Une réponse donnée après une aide ne prouve rien du niveau : elle ne compte pas dans l'estimation (engine.js, recordAnswer).
     Un texte sert à toutes ses questions : l'aide vaut pour celles qui restent à faire. */
  function note() { if (!serie()) return; const u = Q[curQid()].u, A = RUN.aide = RUN.aide || {}; RUN.qids.forEach(q => { if (Q[q].u === u && !RUN.ans[q]) A[q] = 1; }); save(); }

  /* ---------- Le geste ---------- */
  const permis = () => { const r = serie(), o = window.SW; if (o && (UI.screen === 'swrun' || UI.screen === 'plsw') && (o.full || o.mode === 'place')) return false; return !(r && (r.x || r.mode === 'mock' || r.mode === 'placement')); };
  let t = 0, p0 = null, avale = false;
  const annule = () => { clearTimeout(t); t = 0; document.documentElement.classList.remove('mo-appui'); };
  function debut(x, y, cible) {
    annule(); avale = false; if (!permis() || !cible || cible.closest('input,textarea,.mo-feuille')) return; if (feuille && !cible.closest('.mo-fond')) return;
    papier(); p0 = { x, y }; t = setTimeout(() => {
      if (feuille) ferme(true); const c = sous(x, y); if (!c) return; avale = true;
      const go = () => { try { ouvre(c); } catch (e) { console.error('mot', e); } }; if (Dico.pret && NAT && PHR) go(); else prepare().then(go, () => toast('Le dictionnaire n’est pas encore sur ton téléphone.'));
    }, ATTEND);
  }
  document.addEventListener('touchstart', e => { if (e.touches.length > 1) return annule(); const a = e.touches[0]; debut(a.clientX, a.clientY, document.elementFromPoint(a.clientX, a.clientY)); }, { passive: true, capture: true });
  document.addEventListener('touchmove', e => { const a = e.touches[0]; if (p0 && Math.hypot(a.clientX - p0.x, a.clientY - p0.y) > TREMBLE) annule(); }, { passive: true, capture: true });
  document.addEventListener('touchend', e => { annule(); if (avale) { if (e.cancelable) e.preventDefault(); setTimeout(() => { avale = false; }, 400); } }, { passive: false, capture: true });
  document.addEventListener('touchcancel', annule, true);
  document.addEventListener('mousedown', e => { if (e.button || avale || ('ontouchstart' in window && navigator.maxTouchPoints > 0)) return; debut(e.clientX, e.clientY, e.target); }, true);
  document.addEventListener('mousemove', e => { if (t && p0 && Math.hypot(e.clientX - p0.x, e.clientY - p0.y) > TREMBLE) annule(); }, true);
  document.addEventListener('mouseup', annule, true);
  document.addEventListener('contextmenu', e => { if (avale || (e.target.closest && e.target.closest('[lang="en"],.r-opt'))) e.preventDefault(); }, true);
  document.addEventListener('click', e => {
    if (avale) { avale = false; e.preventDefault(); e.stopPropagation(); return; }
    if (feuille && e.target.closest('.mo-fond')) { e.preventDefault(); e.stopPropagation(); ferme(); }
  }, true);
  addEventListener('keydown', e => { if (e.key === 'Escape') ferme(); });
  const rendu = window.render; if (rendu) window.render = function () { ferme(true); const r = rendu.apply(this, arguments); astuce(); return r; };
  /* Le geste ne se devine pas : une ligne le dit au-dessus de la question, jusqu'au premier essai */
  function astuce() {
    const t = document.querySelector('.r-run .r-prog'); if (!t || S.settings.motVu || !serie() || !permis() || !document.querySelector('.r-run [lang="en"]')) return;
    const p = document.createElement('p'); p.className = 'mo-astuce'; p.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 13V6.5a1.75 1.75 0 0 1 3.5 0V12m0-1a1.6 1.6 0 0 1 3.2 0v1.3m0-.6a1.6 1.6 0 0 1 3.2 0V16a5.5 5.5 0 0 1-5.5 5.5h-1.3a5 5 0 0 1-3.9-1.9L5 15.4a1.6 1.6 0 0 1 2.4-2.1L9 15"/><path d="M6.6 8.6a4.6 4.6 0 1 1 8.3-.9" opacity=".55"/></svg><span>Un mot inconnu ?<br>Reste appuyé dessus.</span>';
    t.after(p); if (window.nbspIn) nbspIn(p);
  }
  window.Mot = { prepare, coupe, textes, phrases, phrasesFr, trExpr, ficheDe: (w, p) => { LUES.set('?', new Map([[w, [w, p]]])); if (NAT) NAT['?'] = '?=?'; return fiche(w, '?'); }, fiche, expression, mots, sous, ouvre, ferme, phraseDe, voulu, get ouverte() { return !!feuille; }, ATTEND };
  /* le dictionnaire est lu en mémoire dès la première série, pour que la première feuille s'ouvre sans attendre */
  if (document.addEventListener) addEventListener('load', () => setTimeout(() => { if (typeof S !== 'undefined' && S.updatedAt) prepare().catch(() => { }); }, 2500));
})();
