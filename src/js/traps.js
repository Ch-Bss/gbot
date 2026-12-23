/* ===== Vague 3 · Mes pièges : statistiques par code de piège, écran « Mes pièges », entraînement ciblé, étiquette sous la correction =====
   Données : BANK.traps ('id#index' → code), S.seen[qid] = [vues, justes, dernier jour].
   Classement : taux d'erreur lissé (bayésien, a priori = taux d'erreur global de l'élève, poids TRAP_PRIOR réponses),
   classé dès TRAP_MIN réponses ; « Mes 3 pièges » = les plus grands écarts positifs au taux global. */
'use strict';
const TRAP_MIN = 8;      // réponses minimum pour classer un code
const TRAP_Z = 2.8;      // écart minimum, en écarts-types, avant d'annoncer un piège (réglé par simulation : tests/pieges.js)
const TRAP_LIFT = 0.12;  // et au moins 12 points d'erreurs de plus que prévu
const TRAP_PRIOR = 8;    // poids de l'a priori (en réponses fictives au taux global)
const TRAP_DISCOVER = 30;// réponses classées nécessaires avant d'afficher « Mes 3 pièges »
const TRAP_INFO = {
  /* Listening */
  son: { l: 'Le son repris', s: 'L', m: 'm-p2', parts: [2, 3, 4],
    d: "Une réponse reprend un mot ou un son de l'audio. Elle « sonne » juste, mais elle ne répond pas à la question.",
    c: "Méfie-toi de la réponse qui répète un mot de la question : c'est souvent le piège." },
  sens: { l: 'Même mot, autre sens', s: 'L', m: 'm-p2', parts: [2, 3, 4],
    d: "La réponse reprend un mot de l'audio, mais avec un autre sens (a check : un chèque ou une vérification).",
    c: "Demande-toi : est-ce que ce mot parle de la même chose que dans la question ?" },
  wh: { l: 'Le mot interrogatif', s: 'L', m: 'm-p2', parts: [2],
    d: "La réponse répond à une autre question : un lieu pour « When ? », un « Yes » pour « Why ? ».",
    c: 'Retiens le premier mot de la question (Where, When, Who, Why) et cherche la réponse qui va avec.' },
  detail: { l: 'Le détail hors sujet', s: 'LR', m: 'm-p3', parts: [3, 4, 7, 2],
    d: "L'option reprend une information vraie du texte ou de l'audio, mais elle ne répond pas à la question posée.",
    c: 'Avant de choisir, relis la question et son mot clé : pourquoi, quand, quel problème…' },
  moment: { l: 'Le mauvais moment', s: 'L', m: 'm-p3', parts: [3, 4],
    d: "L'option parle de ce qui s'est passé avant ou de ce qui est prévu plus tard, pas du moment demandé.",
    c: 'Repère les mots de temps : next week, yesterday, already, after the meeting.' },
  chiffre: { l: 'Le chiffre voisin', s: 'LR', m: 'm-p4', parts: [4, 7],
    d: "Plusieurs nombres, prix ou heures sont donnés. L'option en reprend un, mais pas celui qui répond.",
    c: "Associe chaque chiffre à ce qu'il désigne : un prix, une heure, une quantité." },
  personne: { l: 'La mauvaise personne', s: 'L', m: 'm-p3', parts: [3, 4],
    d: "L'option décrit ce que fait ou dit une autre personne que celle de la question.",
    c: 'Regarde qui la question vise (the man, the woman, the speaker) et écoute surtout cette voix.' },
  action: { l: "L'action mal décrite", s: 'L', m: 'm-p1', parts: [1],
    d: "La phrase cite un objet visible, mais avec une mauvaise action, une personne absente ou « is being » sans personne.",
    c: 'Vérifie le sujet et le verbe : un seul mot faux, et toute la phrase est fausse.' },
  infer: { l: 'La déduction de trop', s: 'LR', m: 'm-p3', parts: [3, 4, 7],
    d: "L'option va plus loin que ce qui est dit : elle invente une intention ou une conclusion.",
    c: "Choisis la réponse que tu peux prouver avec une phrase précise de l'audio ou du texte." },
  graphique: { l: 'Audio et graphique', s: 'L', m: 'm-p3', parts: [3, 4],
    d: "Il faut croiser ce que tu entends avec le graphique. Le mot entendu n'est presque jamais la réponse.",
    c: "Lis le graphique avant l'audio. Tu entends une case : la réponse est sur la même ligne, dans l'autre colonne." },
  /* Reading */
  forme: { l: 'La famille de mots', s: 'R', m: 'm-p5', parts: [5, 6],
    d: 'Il faut choisir entre le nom, le verbe, l\'adjectif ou l\'adverbe d\'une même famille (success, succeed, successful).',
    c: 'Regarde le mot juste avant et juste après le blanc : ils te disent quelle sorte de mot il faut.' },
  temps: { l: 'Le temps du verbe', s: 'R', m: 'm-p5', parts: [5, 6],
    d: "Il faut le bon temps (passé, présent, futur) ou la bonne voix : le sujet fait l'action, ou il la subit.",
    c: "Cherche un repère de temps (since, next month, last year) et demande-toi qui fait l'action." },
  accord: { l: 'Accord et pronom', s: 'R', m: 'm-p5', parts: [5, 6],
    d: 'Le mot doit aller avec le reste : singulier ou pluriel, bon pronom (his, their, it), bon déterminant (each, all, much).',
    c: 'Trouve le nom auquel le mot se rapporte, puis vérifie : singulier ou pluriel ?' },
  prep: { l: 'La préposition', s: 'R', m: 'm-p5', parts: [5, 6],
    d: 'Certains mots vont toujours avec la même préposition : responsible for, interested in, on time.',
    c: 'Apprends ces expressions en bloc, avec leur préposition, comme un seul mot.' },
  connect: { l: 'Le mot de liaison', s: 'R', m: 'm-p6', parts: [5, 6],
    d: 'Il faut le mot qui relie deux idées : opposition (however), cause (because), ajout (in addition).',
    c: "Lis les deux idées : elles s'opposent, elles s'ajoutent, ou l'une explique l'autre ?" },
  lexique: { l: 'Le mot proche', s: 'R', m: 'm-p5', parts: [5, 6, 7],
    d: 'Plusieurs mots ont un sens voisin ; un seul convient ici. Attention aux faux amis (actually veut dire « en fait »).',
    c: 'Lis toute la phrase, puis teste chaque mot : lequel dit exactement ce qui est voulu ?' },
  logique: { l: 'La suite logique', s: 'R', m: 'm-p6', parts: [6, 7],
    d: 'Il faut le mot ou la phrase qui suit logiquement ce qui précède et qui prépare ce qui suit.',
    c: "Lis la phrase d'avant et la phrase d'après le blanc avant de choisir." },
  negation: { l: 'La question NOT', s: 'R', m: 'm-p7', parts: [7],
    d: "La question demande ce qui n'est PAS dit. Trois options sont dans le texte, une seule n'y est pas.",
    c: 'Repère NOT. Retrouve chaque option dans le texte : celle que tu ne trouves pas est la réponse.' },
  multi: { l: 'Deux documents à croiser', s: 'R', m: 'm-p7', parts: [7],
    d: 'La réponse demande de rapprocher deux documents, par exemple un e-mail et une facture.',
    c: "Quand la question cite un détail, cherche l'information dans chaque document puis relie-les." }
};
window.TRAP_INFO = TRAP_INFO;
const trapCode = qid => (BANK.traps && BANK.traps[qid]) || null;
const trapPct = x => Math.round(x * 100) + ' %';

/* Statistiques : par code, réponses n, erreurs e, erreurs par partie ; taux lissé r et écart au taux global */
function trapStats() {
  const by = {}; let N = 0, E = 0;
  for (const qid in S.seen) {
    const code = trapCode(qid); if (!code || !TRAP_INFO[code] || !Q[qid]) continue;
    /* première réponse à chaque question ; anciennes sauvegardes sans ce détail : toutes les réponses */
    const s = S.seen[qid]; if (!s[0]) continue;
    const n = s[3] != null ? 1 : s[0], e = s[3] != null ? 1 - s[3] : Math.max(0, s[0] - (s[1] || 0));
    const x = by[code] || (by[code] = { code, n: 0, e: 0, m: 0, v: 0, pe: {} });
    const u = Q[qid].u, p = u.p, th = S.est[PART[p].s];
    /* erreurs attendues à ce niveau sur cette question : un piège fréquent dans les questions difficiles n'est pas un point faible */
    const q = th == null ? null : 1 - pCorrect(th, u.d, nopt(qid)); if (q != null) { x.m += n * q; x.v += n * q * (1 - q); }
    x.n += n; x.e += e; x.pe[p] = (x.pe[p] || 0) + e;
    N += n; E += e;
  }
  const g = N ? E / N : 0;
  const rows = Object.values(by).map(x => {
    const r = (x.e + TRAP_PRIOR * g) / (x.n + TRAP_PRIOR);
    const z = x.v > 0 ? (x.e - x.m) / Math.sqrt(x.v) : 0, over = x.v > 0 ? (x.e - x.m) / x.n : 0;
    return Object.assign(x, { raw: x.e / x.n, r, lift: r - g, z, over, ok: x.n >= TRAP_MIN });
  });
  const ranked = rows.filter(x => x.ok).sort((a, b) => b.z - a.z || b.n - a.n);
  const top = N >= TRAP_DISCOVER ? ranked.filter(x => x.z >= TRAP_Z && x.over >= TRAP_LIFT).slice(0, 3) : [];
  const rest = rows.filter(x => !x.ok).sort((a, b) => b.n - a.n);
  return { N, E, g, ranked, top, rest };
}
/* Fiche liée : la partie où l'élève fait le plus d'erreurs sur ce code (si la fiche existe), sinon la fiche par défaut */
function trapSheet(code, row) {
  const info = TRAP_INFO[code]; const has = id => (BANK.method || []).some(m => m.id === id);
  if (row && row.pe) {
    const best = Object.entries(row.pe).filter(([p]) => info.parts.includes(Number(p))).sort((a, b) => b[1] - a[1])[0];
    if (best && best[1] > 0 && has('m-p' + best[0])) return 'm-p' + best[0];
  }
  return has(info.m) ? info.m : null;
}
const trapSheetPart = id => id ? id.replace('m-p', '') : '';

/* Entraînement ciblé : questions du code dans les épreuves préparées, jamais vues ou ratées d'abord ; unité entière pour les Parts 3, 4, 6, 7 */
function trapQids(code, n = 10) {
  const secs = ['L', 'R'].filter(s => S.tests[s]);
  const t = dayStr(); const cand = [];
  for (const u of BANK.units) {
    if (u.mock || !secs.includes(PART[u.p].s)) continue;
    const ids = unitQids(u); const hits = ids.filter(id => trapCode(id) === code); if (!hits.length) continue;
    let pri = 9;
    hits.forEach(id => {
      const s = S.seen[id];
      const v = !s || !s[0] ? 0 : s[1] < s[0] ? 1 + (s[2] && daysBetween(s[2], t) < 1 ? 1.5 : 0) : 3 + Math.min(s[0], 4);
      pri = Math.min(pri, v);
    });
    const dT = lvlFor(S.est[PART[u.p].s]);
    const sc = pri * 2 - (hits.length - 1) * 0.6 + Math.abs(u.d - dT) * 0.5 + (ids.length > hits.length ? (ids.length - hits.length) * 0.15 : 0) + Math.random() * 1.2;
    cand.push({ u, ids, hits, sc });
  }
  cand.sort((a, b) => a.sc - b.sc);
  const pick = []; let tot = 0;
  for (const c of cand) {
    if (tot >= n) break;
    if (tot && tot + c.ids.length > n + 3) continue;
    pick.push(c); tot += c.ids.length;
  }
  pick.sort((a, b) => a.u.p - b.u.p);
  return { qids: pick.flatMap(c => c.ids), hits: pick.reduce((s, c) => s + c.hits.length, 0), pool: cand.length };
}
function startTrapRun(code) {
  const info = TRAP_INFO[code]; if (!info) return;
  const T = trapQids(code);
  if (!T.qids.length) { toast(info.s === 'R' ? 'Ce piège est en Reading : ajoute le Reading à tes épreuves pour t\'entraîner dessus.' : info.s === 'L' ? 'Ce piège est en Listening : ajoute le Listening à tes épreuves pour t\'entraîner dessus.' : 'Pas de question disponible pour ce piège.'); return; }
  startRun({
    mode: 'practice', title: 'Piège · ' + info.l, qids: T.qids, K: 10, back: 'traps', trap: code,
    headExtra: () => `<div class="tp-head"><span class="tp-chip">Piège visé : ${esc(info.l)}</span>${RUN.idx === 0 ? `<span class="tp-adv">${esc(info.c)}</span>` : ''}</div>`,
    summaryExtra: R => {
      const ids = R.qids.filter(id => trapCode(id) === code); const c = ids.filter(id => R.ans[id] && R.ans[id].ok).length;
      return `<div class="card tp-sum"><span class="tp-chip">Piège visé : ${esc(info.l)}</span>
        <span class="tp-d"><b class="num">${c} / ${ids.length}</b> question${ids.length > 1 ? 's' : ''} de ce piège réussie${c > 1 ? 's' : ''}${ids.length < R.qids.length ? ` (les ${R.qids.length - ids.length} autres viennent des mêmes extraits)` : ''}.</span>
        <div class="tp-tip"><span class="tp-tiph">À retenir</span>${esc(info.c)}</div>
        <button class="btn line sm" data-act="trapgo" data-code="${code}">Encore 10 questions sur ce piège</button></div>`;
    },
    onDone: () => { if (window.planStore) { const P = planStore(); const d = dayStr(); P.traps[d] = (P.traps[d] || 0) + 1; } }
  });
}

/* ===== Écran « Mes pièges » ===== */
const tpI = (name, px, sw) => { let s = String(ICON[name] || '').replace(/width="\d+" height="\d+"/, `width="${px}" height="${px}"`); if (sw) s = s.replace(/stroke-width="[\d.]+"/, `stroke-width="${sw}"`); return s; };
/* Barre : taux d'erreurs de l'élève sur ce piège ; trait encre = sa moyenne. Les valeurs sont aussi écrites à côté. */
function trapBar(x, g) {
  const w = Math.round(x.raw * 100), gp = Math.round(g * 100);
  const cls = !x.ok ? 'mute' : x.lift > 0.05 ? 'hi' : x.lift < -0.05 ? 'lo' : '';
  return `<div class="tp-bar ${cls}" role="img" aria-label="${w} % d'erreurs, ta moyenne ${gp} %"><i style="width:${Math.max(2, w)}%"></i><span style="left:${gp}%"></span></div>`;
}
function trapSheetBtn(code, row, cls) {
  const id = trapSheet(code, row); if (!id) return '';
  return `<button class="btn ${cls || 'line'} sm" data-act="trapsheet" data-id="${id}">${tpI('book', 18)} Revoir la fiche ${/^m-p\d$/.test(id) ? 'Part ' + trapSheetPart(id) : 'méthode'}</button>`;
}
function trapTopCard(x, k, g) {
  const info = TRAP_INFO[x.code]; const T = trapQids(x.code);
  return `<div class="card tp-top">
    <span class="tp-stamp">Piège : ${esc(info.l)}</span>
    <div class="tp-toph"><span class="tp-rank">N°${k + 1}</span><span class="tp-big num">${Math.round(x.raw * 100)}<small>&nbsp;%</small></span><span class="tp-bigl">d'erreurs sur ce piège<br>ta moyenne : ${trapPct(g)}</span></div>
    <p class="tp-d">${esc(info.d)}</p>
    <div class="tp-tip"><span class="tp-tiph">${tpI('target', 16)}Conseil</span>${esc(info.c)}</div>
    ${trapBar(x, g)}
    <span class="tp-cnt num">${x.e} erreur${x.e > 1 ? 's' : ''} sur ${x.n} réponses</span>
    ${T.qids.length ? `<button class="btn sm" data-act="trapgo" data-code="${x.code}">S'entraîner sur ce piège · 10 questions</button>` : `<span class="tp-cnt">Pas de question de ce piège dans les épreuves que tu prépares.</span>`}
    ${trapSheetBtn(x.code, x)}
  </div>`;
}
function trapRow(x, g) {
  const info = TRAP_INFO[x.code]; const T = trapQids(x.code);
  return `<details class="tp-row"><summary>
      <span class="tp-rh"><span class="tp-rn">${esc(info.l)}</span><span class="tp-rv num ${x.ok ? '' : 'muted'}">${x.ok ? trapPct(x.raw) : 'à confirmer'}</span><span class="tp-chev" aria-hidden="true">${tpI('chev', 18, 2.4)}</span></span>
      ${trapBar(x, g)}<span class="tp-cnt num">${x.n} réponse${x.n > 1 ? 's' : ''}${x.ok ? ` · ${x.e} erreur${x.e > 1 ? 's' : ''}` : ` · classé à partir de ${TRAP_MIN}`}</span></summary>
    <div class="col" style="gap:10px;padding:4px 0 6px">
      <p class="tp-d">${esc(info.d)}</p>
      <div class="tp-tip"><span class="tp-tiph">${tpI('target', 16)}Conseil</span>${esc(info.c)}</div>
      <div class="grid2">${T.qids.length ? `<button class="btn sm" data-act="trapgo" data-code="${x.code}">S'entraîner</button>` : ''}${trapSheetBtn(x.code, x)}</div>
    </div></details>`;
}
VIEWS.traps = () => {
  const st = trapStats();
  const back = `<div class="tp-topbar"><button class="close" data-act="go" data-to="toeic" aria-label="Retour">${ICON.back}</button><div class="col" style="gap:2px;min-width:0"><span class="eyebrow">TOEIC · tes erreurs</span><h1 class="h1">MES PIÈGES</h1></div></div>`;
  const intro = `<p class="tp-intro">Chaque question du TOEIC cache un piège : la mauvaise réponse qui attire. Ici, tu vois les pièges où tu tombes plus souvent que d'habitude.</p>`;
  if (st.N < TRAP_DISCOVER || !st.ranked.length) {
    const left = Math.max(0, TRAP_DISCOVER - st.N);
    return `<div class="col tp">${back}${intro}
      <div class="card tp-disc"><span class="eyebrow">Encore un peu de terrain</span>
        <span class="tp-d">Réponds à <b>${TRAP_DISCOVER} questions</b> pour découvrir tes pièges.${left ? ` Il t'en reste <b class="num">${left}</b>.` : ' Encore quelques réponses par type de piège.'}</span>
        <div class="tp-prog"><div class="bar"><i style="width:${Math.min(100, st.N / TRAP_DISCOVER * 100)}%"></i></div><span class="tp-cnt num">${Math.min(st.N, TRAP_DISCOVER)} / ${TRAP_DISCOVER}</span></div>
        <button class="btn sm" data-act="go" data-to="today">Faire la mission du jour</button></div>
      ${st.rest.length ? `<div class="card tp-list"><span class="eyebrow">Déjà rencontrés</span><div class="list">${st.rest.map(x => trapRow(x, st.g)).join('')}</div></div>` : ''}
    </div>`;
  }
  const top = st.top.length ? st.top.map((x, k) => trapTopCard(x, k, st.g)).join('')
    : `<div class="card"><span class="ms-st ok" style="align-self:flex-start">${tpI('check', 14, 3)}Pas de piège dominant</span><span class="tp-d">Aucun type de piège ne te fait perdre nettement plus de points que prévu à ton niveau. On refait le point après chaque mission.</span></div>`;
  const others = st.ranked.filter(x => !st.top.includes(x)).concat(st.rest);
  return `<div class="col tp">${back}${intro}
    <div class="card kraft tp-avg"><span class="tp-d">Ta moyenne : <b class="num">${trapPct(st.g)}</b> d'erreurs sur <b class="num">${st.N}</b> réponses.</span><span class="tp-legend"><span class="tp-mk" aria-hidden="true"></span>Le trait vertical sur chaque barre = ta moyenne. Barre plus longue = piège où tu tombes plus que d'habitude.</span></div>
    ${st.top.length ? `<span class="eyebrow">${st.top.length > 1 ? 'Mes ' + st.top.length + ' pièges' : 'Mon piège n°1'}</span>` : ''}
    ${top}
    ${others.length ? `<div class="card tp-list"><span class="eyebrow">Tous les pièges rencontrés</span><div class="list">${others.map(x => trapRow(x, st.g)).join('')}</div></div>` : ''}
    <p class="tp-foot">Comment c'est calculé : on compte ta première réponse à chaque question et on la compare à ce qui est attendu à ton niveau. Un piège n'est annoncé qu'à partir de ${TRAP_MIN} réponses et si l'écart est net. Sinon, on préfère ne rien dire.</p>
  </div>`;
};
TAB_OF.traps = 'toeic';

/* ===== Accroches ===== */
HOOKS.toeicTop.push(() => {
  if (!S.tests.L && !S.tests.R) return '';
  const st = trapStats(); const o = { act: 'go', attrs: 'data-to="traps"', ico: tpI('target', 20), title: 'Mes pièges' };
  if (st.N < TRAP_DISCOVER || !st.ranked.length) return tRow({ ...o, sub: `Visibles après ${TRAP_DISCOVER} réponses`, end: `<span class="num">${Math.min(st.N, TRAP_DISCOVER)}/${TRAP_DISCOVER}</span>` });
  if (!st.top.length) return tRow({ ...o, sub: 'Aucun piège ne ressort : erreurs bien réparties' });
  return tRow({ ...o, title: 'Mes pièges · n°1', sub: `${esc(TRAP_INFO[st.top[0].code].l)} · ${trapPct(st.top[0].raw)} d'erreurs (moyenne ${trapPct(st.g)})`, end: '<span class="t2-warn">À TRAVAILLER</span>' });
});
/* Sous une correction : tampon « PIÈGE : … » (avant le lien vers la fiche méthode), et le conseil si la réponse est fausse */
HOOKS.expl.unshift(qid => {
  const code = trapCode(qid); const info = code && TRAP_INFO[code]; if (!info) return '';
  const a = typeof RUN !== 'undefined' && RUN && RUN.ans && RUN.ans[qid]; const wrong = a && !a.ok;
  return `<div class="tp-tag"><span class="tp-chip ${wrong ? '' : 'ok'}">Piège${wrong ? '' : ' évité'} : ${esc(info.l)}</span>${wrong ? `<span class="tp-adv">${esc(info.c)}</span>` : ''}</div>`;
});
Object.assign(ACT, {
  trapgo: el => startTrapRun(el.dataset.code),
  trapsheet: el => { if (!VIEWS.msheet) { toast('Les fiches méthode arrivent bientôt.'); return; } UI.msheet = el.dataset.id; UI.msheetBack = UI.screen; go('msheet'); }
});
