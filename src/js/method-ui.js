/* ===== Vague 3 · Fiches méthode : interface =====
   Écrans : VIEWS.method (les 11 fiches groupées) et VIEWS.msheet (une fiche : UI.msheet = 'm-p2').
   État : S.method = { seen: { id: 'AAAA-MM-JJ' }, quiz: { id: meilleur score sur 3 }, shown: { id: jour } }
   quizAt: { id: 'AAAA-MM-JJ' } (dernier quiz terminé) ;
   (shown : fiche déjà proposée avant un entraînement, pour ne pas l'imposer deux fois) ; S.settings.mfr (traductions).
   Accès : mission du jour (js/mission.js), HOOKS.toeicBottom (carte Méthode), HOOKS.expl (après une erreur), HOOKS.sw, beforeDrill. */

function M() {
  const m = S.method || (S.method = { seen: {}, quiz: {} });
  if (!m.seen) m.seen = {}; if (!m.quiz) m.quiz = {}; if (!m.shown) m.shown = {};
  return m;
}
const MS_GROUPS = [
  ['L', 'Listening', "Parts 1 à 4 · comprendre l'oral"],
  ['R', 'Reading', "Parts 5 à 7 · comprendre l'écrit"],
  ['S', 'Speaking', 'Parler · 11 tâches'],
  ['W', 'Writing', 'Écrire · 8 tâches']
];
/* Icônes V4 (core.js) à la taille voulue ; trait plus épais pour les coches et croix */
function msI(name, px, sw) {
  let s = String(ICON[name] || '').replace(/width="\d+" height="\d+"/, `width="${px}" height="${px}"`);
  if (sw) s = s.replace(/stroke-width="[\d.]+"/, `stroke-width="${sw}"`);
  return s;
}
const MS_ICO = {
  clock: msI('clock', 20),
  check: msI('check', 14, 3),
  cross: msI('cross', 14, 3),
  book: msI('book', 20),
  chev: msI('chev', 18, 2.4),
  speaker: msI('speaker', 20, 2.2),
  target: msI('target', 18)
};

/* ----- Données ----- */
function msList() { return (typeof BANK !== 'undefined' && Array.isArray(BANK.method) ? BANK.method : []).filter(f => f && f.id); }
function msGet(id) { return msList().find(f => f.id === id) || null; }
function msArr(x) { return Array.isArray(x) ? x.filter(Boolean) : (x ? [x] : []); }
function msChecks(f) { return msArr(f && f.check).filter(c => c && Array.isArray(c.o) && c.o.length && c.a >= 0 && c.a < c.o.length); }
/* 'todo' : à lire · 'read' : lue · 'ok' : quiz réussi (2/3 ou plus) */
function msState(id) { const m = M(); if ((m.quiz[id] || 0) >= 2) return 'ok'; return m.seen[id] ? 'read' : 'todo'; }
function msName(f) { const i = f.title.indexOf(' · '); return i < 0 ? { k: f.title, n: f.title } : { k: f.title.slice(0, i), n: f.title.slice(i + 3) }; }
function msBadge(f) { return f.sk === 'L' || f.sk === 'R' ? 'P' + f.part : String(f.part || f.sk); }
function msDate(s) { const d = new Date(s + 'T12:00:00'); return d.getDate() === 1 ? '1er ' + MOIS[d.getMonth()] : d.getDate() + ' ' + MOIS[d.getMonth()]; }
function msSkName(sk) { return { L: 'Listening', R: 'Reading', S: 'Speaking', W: 'Writing' }[sk] || ''; }
function msCounts() { const L = msList(); const st = L.map(f => msState(f.id)); return { n: L.length, read: st.filter(s => s !== 'todo').length, ok: st.filter(s => s === 'ok').length }; }
/* État d'une fiche en tampon : « À lire » (pointillés), « Lue » (encre), « Maîtrisée » (kaki, coche) */
function msPill(id) {
  const s = msState(id);
  if (s === 'ok') return `<span class="ms-st ok">${MS_ICO.check}Maîtrisée</span>`;
  if (s === 'read') return '<span class="ms-st read">Lue</span>';
  return '<span class="ms-st todo">À lire</span>';
}
/* Score du quiz, écrit en clair sous le titre (le tampon reste court) */
function msQuizNote(id) { const q = M().quiz[id]; return q != null && msState(id) !== 'ok' ? ` · quiz ${q}/3` : ''; }
function msSegs() {
  return `<div class="ms-segs" aria-hidden="true">${msList().map(f => { const s = msState(f.id); return `<i class="${s}">${s === 'ok' ? msI('check', 10, 3.5) : ''}</i>`; }).join('')}</div>`;
}
/* Fiche conseillée : non lue, de la partie la plus faible, sinon la plus pratiquée ; puis Speaking / Writing */
function msSuggest() {
  const m = M();
  const weak = typeof weakParts === 'function' ? weakParts() : [];
  const parts = [1, 2, 3, 4, 5, 6, 7].filter(p => S.tests[PART[p].s]).sort((a, b) => {
    const wa = weak.indexOf(a), wb = weak.indexOf(b);
    if ((wa >= 0) !== (wb >= 0)) return wa >= 0 ? -1 : 1;
    if (wa >= 0) return wa - wb;
    return ((S.parts[b] || {}).n || 0) - ((S.parts[a] || {}).n || 0) || a - b;
  });
  for (const p of parts) { const f = msGet('m-p' + p); if (f && !m.seen[f.id]) return f; }
  return msList().find(f => (f.sk === 'S' || f.sk === 'W') && S.tests[f.sk] && !m.seen[f.id]) || null;
}

/* ----- Traductions : réglage global S.settings.mfr, sinon selon le niveau ; bouton par bloc ----- */
function mfrOn() {
  if (S.settings.mfr != null) return !!S.settings.mfr;
  let e = null; try { e = totalEst(); } catch (x) { }
  return e == null || e < 550; /* débutant (sous le niveau B1) : français affiché d'office */
}
function msFrShown(key, dflt) { const b = UI.mfrB || {}; return key in b ? b[key] : (dflt != null ? dflt : mfrOn()); }
function msFrBtn(key, shown) { return `<button type="button" class="ms-frbtn" data-act="mfrb" data-k="${key}" data-v="${shown ? 0 : 1}" aria-pressed="${shown}"><span class="ms-frk" aria-hidden="true">FR</span>${shown ? 'Masquer le français' : 'Voir en français'}</button>`; }

/* ----- Voix ----- */
function msLang(i) { const a = S.settings.accent; if (a === 'uk') return 'en-GB'; if (a === 'us') return 'en-US'; return i % 2 ? 'en-GB' : 'en-US'; }
function msPlay(texts, o = {}) {
  const t = msArr(texts).map(x => String(x).trim()).filter(Boolean); if (!t.length) return '';
  return `<button type="button" class="ms-play${o.cls ? ' ' + o.cls : ''}" data-act="msay" data-say="${esc(JSON.stringify(t))}"${o.rate ? ` data-rate="${o.rate}"` : ''} aria-label="${esc(o.aria || 'Écouter : ' + t.join(' '))}"><span class="ms-pi">${MS_ICO.speaker}</span>${o.label ? `<span>${o.label}</span>` : ''}</button>`;
}
function msPlayReset() { document.querySelectorAll('.ms-play.on').forEach(b => { b.classList.remove('on'); const i = b.querySelector('.ms-pi'); if (i) i.innerHTML = MS_ICO.speaker; }); }

/* ----- Mise en forme des exemples ----- */
function msNorm(s) {
  return String(s ?? '').replace(/<[^>]+>/g, ' ').replace(/&#39;|&rsquo;|[’‘]/g, "'").replace(/&nbsp;|&#160;| | /g, ' ').replace(/&amp;/g, '&')
    .replace(/[“”"«».,!?;:()|/…–—·$]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
}
function msLines(html) {
  return String(html || '').split(/<br\s*\/?>/i).map(s => s.trim()).filter(Boolean).map(s => {
    let k = 'ctx', m;
    if ((m = s.match(/^Faux\s*:\s*/i))) { k = 'ko'; s = s.slice(m[0].length); }
    else if ((m = s.match(/^(Bon|Juste|Correct)\s*:\s*/i))) { k = 'ok'; s = s.slice(m[0].length); }
    return { k, h: s };
  });
}
/* Rattache chaque phrase à écouter (say) à la ligne de l'exemple qui lui correspond, dans l'ordre :
   1) ligne qui la contient (une ligne « Bon » de préférence) ; 2) ligne qui partage au moins la moitié de ses mots ;
   3) sinon, prochaine ligne en anglais (chiffres écrits en lettres pour la voix : « At two thirty » ↔ « At 2:30 »).
   Renvoie un tableau par ligne, plus en dernier les phrases non rattachées. */
function msAttach(L, say) {
  const per = L.map(() => []), left = [];
  const N = L.map(l => msNorm(l.h)), W = N.map(n => new Set(n.split(' ')));
  const eng = L.map(l => l.k !== 'ctx' || /<(i|b)>/i.test(l.h));
  const exact = (n, from) => { const c = []; for (let i = from; i < L.length; i++) if (N[i].includes(n)) c.push(i); return c.find(i => L[i].k === 'ok') ?? c.find(i => L[i].k === 'ctx') ?? c[0] ?? -1; };
  let ptr = 0;
  say.forEach((s, k) => {
    const n = msNorm(s); if (!n) return;
    let j = exact(n, ptr);
    /* les recherches approchées restent avant la ligne de la prochaine phrase reconnue avec certitude */
    let nx = -1; for (let q = k + 1; q < say.length && nx < 0; q++) { const e = exact(msNorm(say[q]), ptr); if (e >= 0) nx = e; }
    const hi = nx >= 0 ? nx : L.length - 1;
    if (j < 0) { const t = n.split(' '); let best = -1, sc = 0; for (let i = ptr; i <= hi; i++) { const x = t.filter(w => W[i].has(w)).length / t.length; if (x > sc) { sc = x; best = i; } } if (sc >= 0.5) j = best; }
    if (j < 0) {
      for (let i = ptr + 1; i < hi && j < 0; i++) if (eng[i] && !per[i].length) j = i;
      if (j < 0 && nx < 0) for (let i = ptr + 1; i <= hi && j < 0; i++) if (eng[i]) j = i;
      if (j < 0) for (let i = ptr; i <= hi && j < 0; i++) if (eng[i]) j = i;
    }
    if (j < 0) left.push(s); else { per[j].push(s); ptr = j; }
  });
  per.push(left); return per;
}
function msExample(ex, exfr, say, key) {
  const L = msLines(ex); if (!L.length) return '';
  const F = exfr ? msLines(exfr) : null;
  const per = msAttach(L, msArr(say)), left = per.pop();
  const fr = !!F && msFrShown(key);
  const inter = fr && F.length >= L.length;
  const rows = L.map((l, i) => {
    const f = inter && msNorm(F[i].h) !== msNorm(l.h) ? `<div class="ms-fr">${F[i].h}</div>` : '';
    const tagged = /<(i|b)>/i.test(l.h);
    const note = l.k === 'ctx' && !tagged && !per[i].length ? ' note' : '';
    /* Faux : croix + mot « Faux » + phrase barrée ; Bon : coche + mot « Bon » (jamais la couleur seule) */
    const tag = l.k === 'ko' ? `<span class="ms-tag">${msI('cross', 16, 3)}Faux</span>` : l.k === 'ok' ? `<span class="ms-tag">${msI('check', 16, 3)}Bon</span>` : '';
    return `<div class="ms-l ${l.k}${note}"><div class="ms-lt">${tag}<div class="ms-en${tagged ? '' : ' raw'}">${l.h}</div>${f}</div>${msPlay(per[i])}</div>`;
  }).join('');
  return `<div class="ms-ex">${rows}
    ${fr && !inter ? `<div class="ms-frblock">${exfr}</div>` : ''}
    ${inter && F.length > L.length ? `<div class="ms-frblock">${F.slice(L.length).map(x => x.h).join('<br>')}</div>` : ''}
    ${left.length ? `<div class="ms-left">${left.map(s => `<div class="ms-l ctx"><div class="ms-lt"><div class="ms-en">${esc(s)}</div></div>${msPlay([s])}</div>`).join('')}</div>` : ''}
    ${F ? `<div class="ms-exfoot">${msFrBtn(key, fr)}</div>` : ''}
  </div>`;
}
/* raisonnement de la démo : une ligne par option (A), (B)… puis la réponse */
function msWalk(walk, a) {
  const raw = String(walk || '').split(/\s(?=\([A-D]\)\s)|\s(?=Réponse [A-D]\b)/).map(s => s.trim()).filter(Boolean);
  /* « (A) et (D) ne sont pas dits » : on regroupe les lettres liées par « et », « ou » ou une virgule */
  const parts = [];
  raw.forEach(s => { const last = parts[parts.length - 1]; if (last && /^(\([A-D]\)\s*(et|ou|,)?\s*)+$/.test(last)) parts[parts.length - 1] = last + ' ' + s; else parts.push(s); });
  return `<ol class="ms-walk">${parts.map(s => {
    const m = s.match(/^(\([A-D]\)\s*(?:(?:et|ou|,)\s*(?=\([A-D]\)))?)+/);
    if (m) {
      const ls = (m[0].match(/[A-D]/g) || []).map(x => LETTERS.indexOf(x)); const ok = ls.includes(a);
      const rest = s.slice(m[0].length);
      const lead = ls.length > 1 ? ls.map(k => LETTERS[k]).join(' et ') + ' ' : '';
      return `<li class="${ok ? 'ok' : 'ko'}">${ls.map(k => `<span class="ms-wl" aria-label="Option ${LETTERS[k]}${k === a ? ', la bonne' : ', éliminée'}">${LETTERS[k]}</span>`).join('')}<span>${lead ? `<b>${lead}</b>` : ''}${rest}</span></li>`;
    }
    if (/^Réponse [A-D]\b/.test(s)) return `<li class="ans"><span class="ms-wl">${msI('check', 16, 3)}</span><span>${s}</span></li>`;
    return `<li class="ms-avant"><span>${s}</span></li>`;
  }).join('')}</ol>`;
}
function msSentences(t) { return String(t || '').split(/(?<=[.!?…])\s+(?=[A-ZÀ-ÝÉ0-9«“(])/).map(s => s.trim()).filter(Boolean); }

/* ----- Écran : liste des fiches ----- */
VIEWS.method = () => {
  const L = msList(); const c = msCounts(); const sug = msSuggest();
  const back = UI.mlistFrom && VIEWS[UI.mlistFrom] && UI.mlistFrom !== 'msheet' && UI.mlistFrom !== 'method' && (RUN || (UI.mlistFrom !== 'run' && UI.mlistFrom !== 'summary')) ? UI.mlistFrom : 'toeic';
  const weak = typeof weakParts === 'function' ? weakParts() : [];
  const row = f => {
    const nm = msName(f); const st = msState(f.id);
    const isWeak = (f.sk === 'L' || f.sk === 'R') && weak.includes(f.part);
    return `<button type="button" class="ms-row ${st}" data-act="mopen" data-id="${f.id}" data-from="method">
      <span class="ms-badge ${f.sk === 'L' || f.sk === 'R' ? '' : 'sw'}">${esc(msBadge(f))}</span>
      <span class="ms-rt"><span class="ms-rn">${esc(nm.n)}</span><span class="ms-rsub">${esc(nm.k)} · ${f.minutes || 2} min${msQuizNote(f.id)}</span>${isWeak ? `<span class="ms-weak">${msI('target', 14)}À travailler</span>` : ''}</span>
      <span class="ms-rs">${msPill(f.id)}</span></button>`;
  };
  const groups = MS_GROUPS.map(([sk, name, sub]) => {
    const fs = L.filter(f => f.sk === sk); if (!fs.length) return '';
    const on = !!S.tests[sk];
    return `<section class="ms-group${on ? '' : ' off'}"><div class="ms-gh"><h2 class="ms-gtab">${name}</h2>${on ? '' : '<span class="ms-st todo ms-off">Non préparée</span>'}</div>
      <div class="ms-rows"><span class="ms-gsub">${sub}</span>${fs.map(row).join('')}</div></section>`;
  }).join('');
  return `<div class="col ms">
    <div class="ms-top"><button class="close" data-act="go" data-to="${back}" aria-label="Retour">${ICON.back}</button><div class="col" style="gap:2px;min-width:0"><span class="eyebrow">Méthode · le classeur</span><h1 class="h1">LES FICHES</h1></div></div>
    <div class="card ms-intro">
      <div class="ms-count"><span>Lues <b class="num">${c.read}</b>/${c.n}</span><span>Maîtrisées <b class="num">${c.ok}</b>/${c.n}</span></div>
      ${msSegs()}
      <p class="ms-p" style="margin:0">Une fiche se lit en 2 à 4 minutes. Lis-la avant de t'entraîner sur la partie. Ensuite, fais le petit quiz : avec 2 bonnes réponses sur 3, la fiche est maîtrisée.</p>
      ${sug ? `<button class="btn" data-act="mopen" data-id="${sug.id}" data-from="method">Commencer par : ${esc(msName(sug).n)}</button>` : c.n && c.read === c.n ? `<span class="ms-allread">${msI('check', 18, 3)}Toutes les fiches sont lues. Refais les quiz pour garder les réflexes.</span>` : ''}
    </div>
    ${L.length ? groups : '<div class="card"><span class="small">Les fiches arrivent bientôt.</span></div>'}
  </div>`;
};

/* ----- Écran : une fiche ----- */
function msHead(id, eyebrow, title, extra) {
  const t = `<span class="eyebrow">${eyebrow}</span><h2 class="h2">${title}</h2>`;
  return extra ? `<div class="ms-sh row-x" id="ms-${id}"><div class="col" style="gap:2px;min-width:0">${t}</div>${extra}</div>` : `<div class="ms-sh" id="ms-${id}">${t}</div>`;
}
/* Option de réponse : lettre en évidence ; après la réponse, coche « Bonne réponse » ou croix « Ta réponse » (texte barré) */
function msOpt(k, html, done, a, pick, attrs) {
  let cls = 'opt ms-opt', mark = '';
  if (done) {
    if (k === a) { cls += ' ok'; mark = `<span class="ms-om">${msI('check', 15, 3)}Bonne réponse</span>`; }
    else if (k === pick) { cls += ' ko'; mark = `<span class="ms-om">${msI('cross', 15, 3)}Ta réponse</span>`; }
  }
  return `<button type="button" class="${cls}" ${attrs} ${done ? 'disabled' : ''}><span class="ms-ol">${LETTERS[k]}</span><span class="ms-ot">${mark}<span class="ms-otx">${html}</span></span></button>`;
}
function msDemo(f) {
  const d = f.demo; if (!d) return '';
  if (!UI.mdemo || UI.mdemo.id !== f.id) UI.mdemo = { id: f.id, pick: null, show: false };
  const st = UI.mdemo;
  /* « Question ? A. … B. … C. … » : une ligne par option, pour une petite pause entre les réponses */
  const say = msArr(d.say).flatMap(x => /(^|\s)A\.\s/.test(x) ? String(x).split(/\s(?=[A-D]\.\s)/) : [x]);
  const listen = say.length ? `<div class="ms-listen">${msPlay(say, { label: 'Écouter', cls: 'big', aria: "Écouter l'exemple" })}${msPlay(say, { label: 'Lentement', cls: 'big soft', rate: 0.7, aria: "Écouter l'exemple lentement" })}</div>` : '';
  const qcm = Array.isArray(d.o) && d.o.length && d.a >= 0;
  if (qcm) {
    const done = st.pick != null;
    /* avant de répondre : traduction sur demande (on essaie d'abord en anglais) ; après : selon le réglage */
    const fr = d.fr ? msFrShown('demo', done ? mfrOn() : false) : false;
    const scene = f.part === 1;
    const opts = d.o.map((o, k) => msOpt(k, esc(o), done, d.a, st.pick, `data-act="mdemo" data-k="${k}"`)).join('');
    const verdict = !done ? '' : st.pick === d.a
      ? `<div class="ms-verdict ok"><span class="ms-vk" aria-hidden="true">${msI('check', 18, 3)}</span><span><b>Bien vu.</b> Lis quand même le raisonnement : c'est lui qui servira le jour de l'examen.</span></div>`
      : `<div class="ms-verdict ko"><span class="ms-vk" aria-hidden="true">${msI('cross', 18, 3)}</span><span><b>Pas tout à fait : la bonne réponse est ${LETTERS[d.a]}.</b> Regarde comment on élimine les autres.</span></div>`;
    return `<div class="card ms-demo">
      <p class="ms-how">${f.sk === 'L' ? (f.part <= 2 ? "À l'examen, rien n'est écrit : écoute d'abord, puis lis si besoin." : "Lis la question, écoute, puis réponds.") : 'Lis et choisis la bonne réponse, comme à l\'examen.'}</p>
      ${scene ? `<div class="scene ms-scene">${ICON.photo}<div>${d.q}</div></div>` : `<div class="ms-q ${f.sk === 'R' ? 'read' : ''}"><span class="ms-qh">${f.sk === 'R' ? 'À lire' : 'Tu entends'}</span>${d.q}</div>`}
      ${listen}
      ${d.fr ? `${fr ? `<div class="ms-frblock">${d.fr}</div>` : ''}<div>${msFrBtn('demo', fr)}</div>` : ''}
      <div class="opts">${opts}</div>
      ${verdict}
      ${done && d.walk ? `<div class="ms-why"><span class="eyebrow">Le raisonnement</span>${msWalk(d.walk, d.a)}</div><button type="button" class="btn line sm" data-act="mdemo" data-k="-1">${ICON.retry}Recommencer l'exemple</button>` : ''}
    </div>`;
  }
  /* Speaking / Writing : consigne, puis réponse modèle */
  const fr = d.fr ? msFrShown('demo') : false;
  return `<div class="card ms-demo">
    <div class="ms-q"><span class="ms-qh">Consigne</span>${d.q || ''}</div>
    ${!st.show ? `<p class="ms-how">Prépare ta réponse dans ta tête (ou à voix haute), puis compare avec la réponse modèle.</p><button type="button" class="btn line sm" data-act="mmodel">Voir la réponse modèle</button>` : `
      <div class="ms-model"><span class="ms-qh">Réponse modèle</span>${d.model || ''}</div>
      ${listen}
      ${d.fr ? `${fr ? `<div class="ms-frblock">${d.fr}</div>` : ''}<div>${msFrBtn('demo', fr)}</div>` : ''}
      ${d.walk ? `<div class="ms-why"><span class="eyebrow">Pourquoi ça marche</span><ul class="ms-ticks">${msSentences(d.walk).map(s => `<li><span class="ms-tick">${MS_ICO.check}</span><span>${s}</span></li>`).join('')}</ul></div>` : ''}`}
  </div>`;
}
function msQuiz(f) {
  const C = msChecks(f); if (!C.length) return '';
  if (!UI.mq || UI.mq.id !== f.id) UI.mq = { id: f.id, ans: {} };
  const st = UI.mq; const nAns = Object.keys(st.ans).length; const all = nAns === C.length;
  const score = C.filter((c, i) => st.ans[i] === c.a).length;
  const need = Math.min(2, C.length);
  const best = M().quiz[f.id];
  const qs = C.map((c, i) => {
    const a = st.ans[i]; const done = a != null;
    const opts = c.o.map((o, k) => msOpt(k, o, done, c.a, a, `data-act="mqa" data-i="${i}" data-k="${k}"`)).join('');
    return `<div class="ms-qz"><p class="ms-qq"><span class="dot${done ? (a === c.a ? ' ms-qok' : ' ms-qko') : ''}">${done ? (a === c.a ? msI('check', 16, 3) : msI('cross', 16, 3)) : i + 1}</span><span>${c.q}</span></p><div class="opts">${opts}</div>
      ${done ? `<div class="ms-qx ${a === c.a ? 'ok' : 'ko'}"><b>${a === c.a ? 'Oui.' : 'Non.'}</b> ${c.x || ''}</div>` : ''}</div>`;
  }).join('');
  const res = all ? `<div class="ms-res ${score >= need ? 'ok' : 'ko'}" role="status"><span class="ms-score num">${score}<small> / ${C.length}</small></span>
      <span class="col" style="gap:6px;min-width:0"><span class="ms-st ${score >= need ? 'ok' : 'ko'}">${score >= need ? MS_ICO.check + 'Fiche maîtrisée' : 'À revoir'}</span>
      <span class="ms-p">${score >= need ? (score === C.length ? 'Parfait. Tous les réflexes sont là.' : 'Relis la question ratée.') : "Pas encore. Relis les réflexes et les pièges, puis recommence."}</span></span></div>
      <button type="button" class="btn line sm" data-act="mqreset">${ICON.retry}Refaire le quiz</button>` : (best != null ? `<span class="ms-best">Meilleur score : ${best} / 3</span>` : '');
  return `${msHead('quiz', `${C.length} questions · réponse immédiate`, 'Vérifie que tu as compris')}<div class="card ms-quiz">${qs}${res}</div>`;
}
VIEWS.msheet = () => {
  const f = msGet(UI.msheet) || msList()[0];
  if (!f) return `<div class="col"><div class="ms-top"><button class="close" data-act="mback" aria-label="Retour">${ICON.back}</button><h1 class="h1">Méthode</h1></div><div class="card"><span class="small">Cette fiche n'existe pas encore.</span></div></div>`;
  UI.msheet = f.id;
  /* retour : UI.msheetBack posé par l'appelant (ex. écran traps), consommé à l'entrée ; sinon la liste des fiches */
  if (UI.msheetBack) { UI.msFrom = UI.msheetBack; delete UI.msheetBack; }
  if (!UI.msFrom) UI.msFrom = 'method';
  const nm = msName(f); const m = M(); const isLR = f.sk === 'L' || f.sk === 'R';
  /* « … Ton réflexe : … » : la 2e partie va dans l'encadré « Ton réflexe » */
  const g = String(f.goal || '').split(/\s*(?:Ton\s+)?réflexe\s*:\s*/i);
  const steps = msArr(f.steps), traps = msArr(f.traps), words = msArr(f.words).filter(w => w.en), terms = msArr(f.terms).filter(t => t.t);
  const checks = msChecks(f);
  const hasFr = !!((f.demo && f.demo.fr) || traps.some(t => t.exfr));
  const cont = UI.mcont && UI.mcontP === f.part;
  const nav = [['steps', 'Réflexes', steps.length], ['traps', 'Pièges', traps.length], ['demo', 'Exemple', f.demo], ['words', 'Mots', words.length], ['quiz', 'Quiz', checks.length]].filter(x => x[2]);
  const fmt = msSentences(f.format);
  const facts = isLR && PART[f.part] ? `${PART[f.part].n} questions` : '';
  const L = msList(); const nx = L[(L.indexOf(f) + 1) % L.length];
  const seen = m.seen[f.id];
  const foot = cont
    ? `<div class="fab col" style="gap:4px"><button class="btn" data-act="mcont" data-read="1">${UI.mcontL || `Lancer l'entraînement · Part ${f.part}`}</button></div>`
    : `<div class="col ms-foot">
        ${seen ? `<div class="ms-done"><span class="ms-st ok">${MS_ICO.check}Lue le ${msDate(seen)}</span>${checks.length && msState(f.id) !== 'ok' ? `<span class="ms-p">${m.quiz[f.id] != null ? 'Refais le quiz : avec 2 bonnes réponses sur 3, elle est maîtrisée.' : 'Fais le quiz pour la maîtriser.'}</span>` : ''}</div>` : `<button class="btn" data-act="mread">J'ai lu cette fiche</button>`}
        ${nx && nx !== f ? `<button class="btn line" data-act="mopen" data-id="${nx.id}" data-from="${esc(UI.msFrom || 'method')}">Fiche suivante : ${esc(msName(nx).n)}</button>` : ''}
        <button class="btn ghost" data-act="mlist" data-from="${esc(UI.msFrom === 'method' ? (UI.mlistFrom || 'toeic') : (UI.msFrom || 'toeic'))}">Toutes les fiches</button>
      </div>`;
  return `<div class="col ms ms-sheet">
    <div class="between" style="align-items:center"><button class="close" data-act="mback" aria-label="Retour">${ICON.back}</button>
      ${hasFr ? `<button type="button" class="ms-sw" data-act="mfr" aria-pressed="${mfrOn()}"><span>Traductions</span><span class="ms-sw-t" aria-hidden="true"><i></i></span></button>` : ''}</div>
    ${cont ? `<div class="ms-gate"><span class="ms-gate-h">${UI.mcontL ? 'Mission du jour · la méthode' : `Avant ta première série · Part ${f.part}`}</span><span class="ms-p">${f.minutes || 2} minutes de méthode pour éviter les pièges les plus fréquents${UI.mcontL && isLR ? ' : tu t\'en sers juste après' : ''}.</span>${UI.mcontL ? '' : `<button type="button" class="ms-link" data-act="mcont">Passer et lancer l'entraînement ${MS_ICO.chev}</button>`}</div>` : ''}
    <header class="ms-hero">
      <div class="ms-file"><span>FICHE MÉTHODE</span><span>N° ${esc(msBadge(f))}</span></div>
      <span class="eyebrow navy">${esc(nm.k)} · ${msSkName(f.sk)}</span>
      <h1 class="h1">${esc(nm.n)}</h1>
      <div class="ms-facts"><span class="ms-fact">${msI('clock', 16)}${f.minutes || 2} min</span>${facts ? `<span class="ms-fact">${facts}</span>` : ''}<span class="ms-hst">${msPill(f.id)}</span></div>
    </header>
    ${g[0] ? `<p class="ms-goal">${g[0]}</p>` : ''}
    ${g[1] ? `<div class="ms-reflex"><span class="ms-rx-h">${MS_ICO.target}Ton réflexe</span><p>${g[1].charAt(0).toUpperCase() + g[1].slice(1)}</p></div>` : ''}
    ${nav.length > 2 ? `<nav class="ms-nav" aria-label="Aller à">${nav.map(([k, l]) => `<button type="button" class="ms-tab" data-act="mjump" data-to="ms-${k}">${l}</button>`).join('')}</nav>` : ''}
    ${fmt.length ? `<details class="card ms-exam" data-mkey="exam-${f.id}" ${(UI.mdet || {})['exam-' + f.id] ? 'open' : ''}><summary><span class="col" style="gap:2px"><span class="ms-exam-h">À l'examen</span><span class="ms-rsub">Le format${facts ? ' · ' + facts : ''} · touche pour lire</span></span><span class="ms-chev" aria-hidden="true">${MS_ICO.chev}</span></summary>
      <ul class="ms-dots">${fmt.map(s => `<li>${s}</li>`).join('')}</ul></details>` : ''}
    ${steps.length ? `${msHead('steps', `${steps.length} étapes`, 'Les réflexes')}
      <ol class="card ms-steps">${steps.map((s, i) => `<li><span class="dot ms-dn">${i + 1}</span><div><b>${s.h || ''}</b><p>${s.t || ''}</p></div></li>`).join('')}</ol>` : ''}
    ${traps.length ? `${msHead('traps', `${traps.length} pièges`, 'Les pièges à éviter')}
      ${traps.map((t, i) => `<article class="card ms-trap"><span class="ms-tn">Piège ${i + 1}</span><h3>${t.h || ''}</h3>${t.t ? `<p>${t.t}</p>` : ''}${msExample(t.ex, t.exfr, t.say, 'trap' + i)}</article>`).join('')}` : ''}
    ${f.demo ? `${msHead('demo', isLR ? 'À toi de jouer' : 'Exemple commenté', isLR ? 'Essaie sur un exemple' : 'Une réponse qui marche')}${msDemo(f)}` : ''}
    ${words.length ? `${msHead('words', `${words.length} expressions`, 'Les mots utiles', words.length > 1 ? msPlay(words.map(w => w.en), { label: 'Tout écouter', cls: 'soft', aria: 'Écouter tous les mots' }) : '')}
      <div class="card ms-words" role="table" aria-label="Les mots utiles"><div class="ms-wh" role="row"><span role="columnheader">Anglais<span class="ms-whm"> · français</span></span><span class="ms-whd" role="columnheader">Français</span><span role="columnheader">Écouter</span></div>${words.map(w => `<div class="ms-w" role="row"><div class="ms-wt"><span class="ms-wen" role="cell" lang="en">${esc(w.en)}</span><span class="ms-wfr" role="cell">${esc(w.fr || '')}</span></div><span role="cell">${msPlay([w.en])}</span></div>`).join('')}</div>` : ''}
    ${f.time ? `<div class="ms-time"><span class="ms-ti">${MS_ICO.clock}</span><div><span class="eyebrow">Ton repère de temps</span><p>${f.time}</p></div></div>` : ''}
    ${terms.length ? `${msHead('terms', `Petit lexique · ${terms.length} mots`, 'Les mots techniques expliqués', '')}
      <div class="card ms-terms"><div class="ms-wh"><span>Touche un mot pour lire son explication</span></div>${terms.map((t, i) => { const k = 'term-' + f.id + '-' + i; return `<details data-mkey="${k}" ${(UI.mdet || {})[k] ? 'open' : ''}><summary><span>${t.t}</span><span class="ms-chev" aria-hidden="true">${MS_ICO.chev}</span></summary><p>${t.d || ''}</p></details>`; }).join('')}</div>` : ''}
    ${msQuiz(f)}
    ${foot}
  </div>`;
};

/* ----- Navigation ----- */
function msOpen(id, from, cont, label) {
  UI.mcontL = cont ? label || '' : '';
  Voice.stop();
  if (UI.msheet !== id) { UI.mdemo = null; UI.mq = null; }
  UI.msheet = id; UI.msheetBack = from || UI.screen; UI.msFrom = null; UI.mcont = cont || null; UI.mcontP = cont ? (msGet(id) || {}).part : null;
  go('msheet');
}
function msMarkRead(id) { const m = M(); if (!m.seen[id]) { m.seen[id] = dayStr(); save(); return true; } return false; }
Object.assign(ACT, {
  mlist: el => { Voice.stop(); UI.mlistFrom = el.dataset.from || UI.screen; UI.mcont = null; UI.msFrom = null; go('method'); },
  mopen: el => msOpen(el.dataset.id, el.dataset.from),
  mback: () => {
    Voice.stop(); UI.mcont = null;
    let to = UI.msFrom || 'method';
    if ((to === 'run' || to === 'summary') && !RUN) to = 'today';
    if (!VIEWS[to] || to === 'msheet') to = 'method';
    UI.msFrom = null; go(to);
  },
  mread: () => { msMarkRead(UI.msheet); toast('Fiche lue. Fais le quiz pour vérifier tes réflexes.'); render(); },
  mcont: el => {
    const c = UI.mcont; const id = UI.msheet; const m = M();
    if (el.dataset.read) msMarkRead(id); else { m.shown[id] = dayStr(); save(); }
    Voice.stop(); UI.mcont = null; UI.msFrom = null;
    if (typeof c === 'function') c(); else go('toeic');
  },
  mfr: () => { S.settings.mfr = !mfrOn(); UI.mfrB = {}; save(); render(); },
  mfrb: el => { UI.mfrB = UI.mfrB || {}; UI.mfrB[el.dataset.k] = el.dataset.v === '1'; render(); },
  msay: el => {
    const was = el.classList.contains('on');
    Voice.stop(); msPlayReset(); if (was) return;
    let t; try { t = JSON.parse(el.dataset.say); } catch (e) { return; }
    const rate = Number(el.dataset.rate) || undefined;
    el.classList.add('on'); const i = el.querySelector('.ms-pi'); if (i) i.innerHTML = ICON.stop;
    Voice.play(t.map((x, k) => ({ text: x, lang: msLang(k), rate })), () => msPlayReset());
  },
  mdemo: el => {
    const k = Number(el.dataset.k);
    UI.mdemo = { id: UI.msheet, pick: k < 0 ? null : k, show: false };
    if (k < 0 && UI.mfrB) delete UI.mfrB.demo;
    render();
  },
  mmodel: () => { UI.mdemo = { id: UI.msheet, pick: null, show: true }; render(); },
  mqa: el => {
    const f = msGet(UI.msheet); if (!f) return;
    const C = msChecks(f); const st = UI.mq && UI.mq.id === f.id ? UI.mq : (UI.mq = { id: f.id, ans: {} });
    const i = Number(el.dataset.i); if (st.ans[i] != null) return;
    st.ans[i] = Number(el.dataset.k);
    if (Object.keys(st.ans).length === C.length) {
      const sc = C.filter((c, j) => st.ans[j] === c.a).length; const m = M();
      m.quiz[f.id] = Math.max(m.quiz[f.id] || 0, sc);
      m.quizAt = m.quizAt || {}; m.quizAt[f.id] = dayStr(); /* date du dernier quiz terminé */
      if (sc >= Math.min(2, C.length)) m.seen[f.id] = m.seen[f.id] || dayStr();
      save();
    }
    render();
  },
  mqreset: () => { UI.mq = { id: UI.msheet, ans: {} }; render(); const q = document.getElementById('ms-quiz'); if (q) q.scrollIntoView({ block: 'start' }); },
  mjump: el => { const t = document.getElementById(el.dataset.to); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
});
/* garde l'état ouvert/fermé des blocs repliables à travers les render() */
document.addEventListener('toggle', e => { const d = e.target; if (d && d.dataset && d.dataset.mkey) { UI.mdet = UI.mdet || {}; UI.mdet[d.dataset.mkey] = d.open; } }, true);

/* ----- Accès ----- */
/* Avant le premier entraînement d'une partie : la fiche, avec « Lancer l'entraînement » en bas */
window.beforeDrill = (p, cont) => {
  const id = 'm-p' + p; const f = msGet(id); const m = M();
  if (!f || m.seen[id] || m.shown[id]) return false;
  msOpen(id, 'toeic', cont);
  return true;
};
/* Onglet TOEIC, en bas : carte Méthode (le classeur) */
HOOKS.toeicBottom.push(() => {
  const L = msList(); if (!L.length) return '';
  const c = msCounts(); const sug = msSuggest(); const nm = sug ? msName(sug) : null;
  return tRow({ act: 'mlist', attrs: 'data-from="toeic"', ico: msI('book', 20), title: `Méthode · ${c.n} fiches`, sub: nm ? `À lire : ${esc(nm.n)}` : 'Toutes les fiches sont lues', end: `<span class="num">${c.read}/${c.n}</span>`, cls: c.read === c.n ? 't2-done' : '' });
});
/* Correction d'une question ratée : lien vers la fiche de la partie (Parts 3-4 : une fois par extrait) */
HOOKS.expl.push(qid => {
  const x = Q[qid]; if (!x || typeof RUN === 'undefined' || !RUN || !RUN.ans) return '';
  const a = RUN.ans[qid]; if (!a || a.ok) return '';
  const p = x.u.p; const f = msGet('m-p' + p); if (!f) return '';
  if (typeof isPageUnit === 'function' && isPageUnit(x.u)) {
    const wrong = RUN.qids.filter(id => Q[id].u === x.u && RUN.ans[id] && !RUN.ans[id].ok);
    if (wrong[wrong.length - 1] !== qid) return '';
  }
  return `<button type="button" class="ms-xlink" data-act="mopen" data-id="${f.id}" data-from="run">${msI('book', 18)}<span>Fiche méthode · Part ${p}</span>${msI('chev', 16, 2.4)}</button>`;
});
/* Accueil Speaking & Writing : fiches de l'épreuve affichée */
HOOKS.sw.push(() => {
  const sk = UI.swSk === 'W' ? 'W' : UI.swSk === 'S' ? 'S' : null;
  const fs = msList().filter(f => sk ? f.sk === sk : (f.sk === 'S' || f.sk === 'W')); if (!fs.length) return '';
  return `<div class="card ms-swcard"><span class="eyebrow">Méthode${sk ? ' · ' + msSkName(sk) : ''}</span>
    <div class="ms-rows">${fs.map(f => { const nm = msName(f); return `<button type="button" class="ms-row ${msState(f.id)}" data-act="mopen" data-id="${f.id}" data-from="sw"><span class="ms-badge sw">${esc(msBadge(f))}</span><span class="ms-rt"><span class="ms-rn">${esc(nm.n)}</span><span class="ms-rsub">${f.minutes || 2} min${msQuizNote(f.id)}</span></span><span class="ms-rs">${msPill(f.id)}</span></button>`; }).join('')}</div>
  </div>`;
});
