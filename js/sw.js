/* ===== Étape 6 · Speaking et Writing : entraînement tâche par tâche, épreuve complète, correction =====
   Moteur d'exécution générique, partagé avec le test de niveau (placement.js : SW_PLACE, plTasks, swStore, swEst).
   Durées au format ETS (SW_ETS). Entraînement : chrono INDICATIF, il ne bloque jamais. Examen blanc : chrono imposé,
   la réponse se verrouille. Speaking Q8-10 : 45 s de lecture du document, puis chaque question est entendue (Q10 deux fois)
   avant 3 s de préparation. Writing Q1-5 : un seul compte à rebours de 8 minutes pour les 5 phrases (écran de groupe). */
TAB_OF.sw = 'toeic';
const SW_TYPES = {
  S: [
    { k: 'read', fr: 'Lire un texte à voix haute', en: 'Read a text aloud', q: [1, 2], max: 3 },
    { k: 'describe', fr: 'Décrire une image', en: 'Describe a picture', q: [3, 4], max: 3 },
    { k: 'questions', fr: 'Répondre à des questions', en: 'Respond to questions', q: [5, 7], max: 3 },
    { k: 'info', fr: 'Répondre à partir d\'un document', en: 'Respond using information provided', q: [8, 10], max: 3 },
    { k: 'opinion', fr: 'Donner son avis', en: 'Express an opinion', q: [11, 11], max: 5 }
  ],
  W: [
    { k: 'picture', fr: 'Phrase à partir d\'une image', en: 'Write a sentence based on a picture', q: [1, 5], max: 3 },
    { k: 'email', fr: 'Répondre à un e-mail', en: 'Respond to a written request', q: [6, 7], max: 4 },
    { k: 'essay', fr: 'Essai d\'opinion', en: 'Write an opinion essay', q: [8, 8], max: 5 }
  ]
};
const SW_NAME = { S: 'Speaking', W: 'Writing' };
const SW_DEF_CRIT = {
  read: ['Tous les mots sont lus', 'Les mots difficiles sont bien prononcés', 'Pauses aux virgules et aux points', 'Débit régulier'],
  describe: ['Je dis ce que je vois au premier plan', 'Je décris au moins deux détails', 'Je parle presque sans arrêt', 'Phrases complètes (sujet + verbe)'],
  questions: ['Je réponds à chaque question', 'Réponses complètes, avec une raison ou un détail', 'Peu d\'erreurs gênantes', 'Je parle sans longue pause'],
  info: ['Les informations du document sont exactes', 'Je réponds précisément à la question', 'Phrases complètes', 'Je parle sans longue pause'],
  opinion: ['Mon avis est clair dès le début', 'Au moins deux raisons', 'Un exemple concret', 'Connecteurs (first, also, for example)', 'Je parle presque toute la durée'],
  picture: ['J\'ai utilisé les deux mots imposés', 'Ma phrase décrit la scène', 'Ma phrase est grammaticalement correcte'],
  email: ['J\'ai répondu à tout ce qui est demandé', 'Formules d\'ouverture et de fin adaptées', 'Phrases claires et organisées', 'Peu d\'erreurs de grammaire'],
  essay: ['Mon avis est clair', 'Au moins deux raisons développées avec exemples', 'Introduction et conclusion', 'Connecteurs variés', 'Peu d\'erreurs de grammaire et de vocabulaire']
};
function swTypeInfo(t) { return (SW_TYPES[t.sk] || []).find(x => x.k === t.type) || { k: t.type, fr: t.en || t.type, en: t.en || '', q: [t.no || 1, t.no || 1], max: t.max || 3 }; }
function swMax(t) { return t.max || swTypeInfo(t).max; }
function swCrit(t) { return t.crit && t.crit.length ? t.crit : (SW_DEF_CRIT[t.type] || ['Ma réponse répond à la consigne']); }
/* Durées officielles ETS (secondes), prioritaires sur les données : read = lecture du document avant la 1re question,
   qs = [préparation, réponse] par question, twice = index de la question entendue deux fois (Q10),
   group = temps total des 5 phrases du Writing Q1-5 (un seul compte à rebours ; resp = repère par phrase isolée). */
const SW_ETS = {
  read: { prep: 45, resp: 45 }, describe: { prep: 45, resp: 30 }, opinion: { prep: 45, resp: 60 },
  questions: { qs: [[3, 15], [3, 15], [3, 30]] },
  info: { read: 45, qs: [[3, 15], [3, 15], [3, 30]], twice: 2 },
  picture: { prep: 0, resp: 96, group: 480 }, email: { prep: 0, resp: 600 }, essay: { prep: 0, resp: 1800 }
};
const SW_TIME_TXT = {
  read: 'Préparation 45 s · lecture 45 s', describe: 'Préparation 45 s · réponse 30 s', questions: 'Préparation 3 s · réponses 15 s, 15 s, 30 s',
  info: 'Lecture du document 45 s · puis 3 s et 15 s, 15 s, 30 s · Q10 entendue 2 fois', opinion: 'Préparation 45 s · réponse 60 s',
  picture: '8 min pour les 5 phrases', email: '10 min par e-mail', essay: '30 min'
};
function swSubs(t) {
  const e = SW_ETS[t.type] || {};
  if (t.qs && t.qs.length) return t.qs.map((q, i) => {
    const x = e.qs && e.qs.length === t.qs.length ? e.qs[i] : null;
    return { q: q.q, hear: true, twice: e.twice === i, read: i ? 0 : (e.read != null ? e.read : (t.read || 0)), prep: x ? x[0] : (q.prep || 0), resp: x ? x[1] : (q.resp || t.resp || 15) };
  });
  return [{ read: 0, prep: e.prep != null ? e.prep : (t.prep || 0), resp: e.resp != null ? e.resp : (t.resp || 0) }];
}
function swBench(t) { return swSubs(t).reduce((s, x) => s + (x.read || 0) + x.prep + x.resp, 0) * 1000; }
/* Consigne affichée : pour les phrases sur image, le repère de temps suit le format ETS (8 min pour les 5 phrases) */
function swFr(t, inGroup) {
  let f = t.fr || '';
  if (t.type === 'picture') { f = f.replace(/\s*Repère\s*:[^.]*\.\s*$/, ''); if (!inGroup) f += " Repère : à l'examen, tu as 8 minutes pour les 5 phrases (environ 1 min 30 par phrase)."; }
  return f;
}
function swQLabel(t) { const q = t.no ? [t.no, t.no + (t.qs ? t.qs.length - 1 : 0)] : swTypeInfo(t).q; return q[0] === q[1] ? 'Q' + q[0] : 'Q' + q[0] + '–' + q[1]; }
function swWords(s) { return (String(s || '').match(/\S+/g) || []).length; }
function swTasksOf(sk) { return ((sk === 'S' ? BANK.speaking : BANK.writing) || []).filter(t => t && t.id); }

/* ----- Historique et choix des tâches ----- */
function swHist(id) { return swStore().done[id] || []; }
function swLastT(t) { const h = swHist(t.id); if (!h.length) return 0; const l = h[h.length - 1]; return l.t || (l.d ? new Date(l.d + 'T12:00:00').getTime() : 1); }
/* priorité aux tâches jamais faites, puis aux plus anciennes */
function swPick(list) {
  if (!list.length) return null;
  return list.map(t => ({ t, n: swHist(t.id).length, l: swLastT(t), r: Math.random() })).sort((a, b) => (a.n ? 1 : 0) - (b.n ? 1 : 0) || a.l - b.l || a.r - b.r)[0].t;
}
function swPickSet(sk) {
  const m = {};
  swTasksOf(sk).forEach(t => { (m[t.set || 0] = m[t.set || 0] || []).push(t); });
  const sets = Object.keys(m).map(k => ({ set: Number(k), tasks: m[k].slice().sort((a, b) => (a.no || 0) - (b.no || 0)) }));
  if (!sets.length) return null;
  sets.forEach(s => { s.never = s.tasks.filter(t => !swHist(t.id).length).length; s.l = s.tasks.reduce((x, t) => x + swLastT(t), 0) / s.tasks.length; s.r = Math.random(); });
  return sets.sort((a, b) => b.never - a.never || a.l - b.l || a.r - b.r)[0];
}
/* Writing Q1-5 en entraînement : les 5 phrases d'une même série (jamais faites d'abord, puis les plus anciennes) */
function swPickGroup(list) {
  const m = {};
  list.forEach(t => { (m[t.set || 0] = m[t.set || 0] || []).push(t); });
  const gs = Object.values(m).map(ts => ({ ts: ts.slice().sort((a, b) => (a.no || 0) - (b.no || 0)), never: ts.filter(t => !swHist(t.id).length).length, l: ts.reduce((x, t) => x + swLastT(t), 0) / ts.length, r: Math.random() }));
  if (!gs.length) return null;
  return gs.sort((a, b) => b.never - a.never || a.l - b.l || a.r - b.r)[0].ts;
}
function swTypeStats(sk, type) {
  const ts = swTasksOf(sk).filter(t => t.type === type);
  const done = ts.filter(t => swHist(t.id).length);
  let last = null;
  done.forEach(t => { const h = swHist(t.id), e = h[h.length - 1]; if (!last || (e.t || 0) >= last.t) last = { t: e.t || 0, score: e.score, max: e.max }; });
  return { total: ts.length, done: done.length, last };
}

/* ----- État d'une exécution ----- */
function swReset() {
  SW.texts = []; SW.qi = 0; SW.crit = new Set(); SW.grid = false; SW.err = ''; SW.partial = ''; SW.t0 = Date.now(); SW.locked = false; SW.askQuit = false; SW.ms = 0; SW.fixMs = 0; SW.grpMs = 0;
  SW.tm = null; SW.th = null; SW.hear = 0; SW.hearMax = 0;
  const t = SW.tasks[SW.i]; if (!t) return;
  const g = SW.pg;
  if (g && g.ids.includes(t.id)) {
    /* Writing Q1-5 : les 5 phrases se rédigent ensemble (écran de groupe), puis se corrigent une par une, réponse figée */
    if (g.end) { SW.texts = [g.txt[t.id] || '']; SW.locked = true; SW.fixMs = Math.round(g.ms / g.ids.length); SW.grpMs = g.ms; }
    return;
  }
  if (SW.full) swBegin();
}
/* Groupe des phrases sur image consécutives (Writing Q1-5) */
function swPicIds(tasks) {
  const ids = [];
  for (const t of tasks) { if (t.sk === 'W' && t.type === 'picture') ids.push(t.id); else if (ids.length) break; }
  return ids.length > 1 ? ids : null;
}
function swNew(tasks, mode, o) {
  const s = Object.assign({ tasks, mode, i: 0, res: {}, busy: false, listening: false, skipped: new Set(), full: false, back: 'sw' }, o || {});
  const ids = mode === 'place' ? null : swPicIds(tasks);
  s.pg = ids && tasks[0].id === ids[0] ? { ids, cur: 0, txt: {}, t0: s.full ? Date.now() : null, end: false, ms: 0, ask: false } : null;
  window.SW = s; swReset(); return s;
}
function swInPg() { return !!(window.SW && SW.pg && !SW.pg.end && SW.tasks[SW.i] && SW.pg.ids.includes(SW.tasks[SW.i].id)); }
function swCur() { return SW.texts[SW.qi] || ''; }
function swAnyText() { return SW.texts.some(x => (x || '').trim()) || (swInPg() && Object.values(SW.pg.txt).some(x => (x || '').trim())); }
function swAnswerText(t) {
  if (t.qs) return t.qs.map((q, i) => `Q${i + 1}. ${q.q}\nRéponse : ${(SW.texts[i] || '').trim() || '(aucune réponse)'}`).join('\n\n');
  return (SW.texts[0] || '').trim();
}
function swStopDict() { if (window.SW && SW.listening && Cloud.dictation) Cloud.dictation.stop().catch(() => {}); }
function startTrain(tasks, o) {
  if (!tasks || !tasks.length) { toast('Pas encore de tâche disponible.'); return; }
  swNew(tasks, 'train', o); go('swrun');
}

/* ----- Chrono : lecture du document (Q8-10), écoute de la question, préparation, réponse -----
   SW.tm = début de la séquence de la question en cours ; SW.hear = 0 pas encore écoutée, 1 en cours, 2 écoutée ;
   SW.th = début de la préparation (connu à la fin de l'écoute). Entraînement : indicatif. Examen blanc : imposé. */
function swSub() { const t = swTask(); return (t && swSubs(t)[SW.qi]) || { read: 0, prep: 0, resp: 0 }; }
function swCanHear() { if (Voice.synth && !Voice.list.length) Voice.load(); return !!((Voice.synth && Voice.list.length) || Cloud.tts); }
function swBegin() {
  SW.tm = Date.now(); SW.th = null; SW.hear = 0; SW.hearMax = 0;
  const s = swSub();
  if (!s.hear) SW.th = SW.tm; else if (!s.read) swHear();
}
/* Fait entendre la question (deux fois pour Q10), puis lance la préparation */
function swHear() {
  const s = swSub(); if (!s.q) { SW.hear = 2; SW.th = Date.now(); return; }
  const key = SW.tm, n = s.twice ? 2 : 1;
  const est = Math.max(3, swWords(s.q) * 0.42); /* durée d'une écoute, en secondes (garde-fou et lecture sans voix) */
  SW.hear = 1; SW.hearMax = Date.now() + (est * n + 15) * 1000;
  Voice.play(Array.from({ length: n }, () => ({ text: s.q, lang: 'en-US' })), why => {
    if (!window.SW || SW.tm !== key || SW.hear !== 1) return;
    SW.hear = 2; SW.th = Date.now() + (why === 'none' ? Math.ceil(est) * 1000 : 0); /* sans voix : le temps de lire la question affichée */
  });
}
function swTimerCalc() {
  const sub = swSub(), now = Date.now();
  if (SW.th == null || now < SW.th) {
    const el = (now - SW.tm) / 1000;
    if (sub.read && !SW.hear && el < sub.read) return { ph: 'read', label: 'Lis le document', val: fmtClock(Math.ceil(sub.read - el) * 1000) };
    if (SW.th != null) return { ph: 'listen', label: 'Lis la question', val: fmtClock(Math.ceil((SW.th - now) / 1000) * 1000) };
    return { ph: 'listen', label: sub.twice ? 'Écoute la question (2 fois)' : 'Écoute la question', val: '' };
  }
  const el = (now - SW.th) / 1000;
  if (el < sub.prep) return { ph: 'prep', label: 'Préparation', val: fmtClock(Math.ceil(sub.prep - el) * 1000) };
  if (el < sub.prep + sub.resp) return { ph: 'resp', label: 'Réponse', val: fmtClock(Math.ceil(sub.prep + sub.resp - el) * 1000) };
  return { ph: 'over', label: SW.full ? 'Temps écoulé' : 'Repère dépassé (tu peux continuer)', val: '+' + fmtClock((el - sub.prep - sub.resp) * 1000) };
}
function swSkipLbl(ph) { return ph === 'read' ? "J'ai fini de lire" : 'Passer à la réponse'; }
function swTimerHTML() {
  const sub = swSub();
  if (!sub.resp && !sub.prep) return '';
  const fmt = s => s >= 120 ? Math.round(s / 60) + ' min' : s + ' s';
  if (!SW.tm) {
    const seq = (sub.read ? 'lecture du document ' + fmt(sub.read) + ', ' : '') + (sub.hear ? (sub.twice ? 'écoute de la question (2 fois), ' : 'écoute de la question, ') : '') + (sub.prep ? 'préparation ' + fmt(sub.prep) + ', ' : '') + 'réponse ' + fmt(sub.resp);
    return `<div class="swtimer" id="swtimer" role="timer" data-ph="idle"><span class="sw-ti">${ICON.clock}</span><span class="sw-tseq"><b>Chrono indicatif</b>${seq}</span><button type="button" class="btn sm" data-act="swtstart">Démarrer</button></div>`;
  }
  const x = swTimerCalc();
  const skip = `<button type="button" class="btn sm line" id="swtskip" data-act="swtskip" ${x.ph === 'prep' || x.ph === 'read' ? '' : 'hidden'}>${swSkipLbl(x.ph)}</button>`;
  if (SW.full) return `<div class="swtimer" id="swtimer" role="timer" data-ph="${SW.locked ? 'over' : x.ph}"><span class="sw-tl" id="swtlbl">${SW.locked ? 'Temps écoulé · réponse verrouillée' : x.label}</span><span class="sw-tv num" id="swtval">${SW.locked ? '0:00' : x.val}</span>${SW.locked ? '' : `<span class="sw-tb">${skip}</span>`}</div>`;
  return `<div class="swtimer" id="swtimer" role="timer" data-ph="${x.ph}"><span class="sw-tl" id="swtlbl">${x.label}</span><span class="sw-tv num" id="swtval">${x.val}</span>
    <span class="sw-tb">${skip}<button type="button" class="btn sm ghost" data-act="swtstop">Arrêter</button></span></div>`;
}
setInterval(() => {
  if (!window.SW || !SW.tasks || !swTask()) return;
  if (swInPg()) { swPgTick(); return; }
  if (!SW.tm) return;
  const sub = swSub(), now = Date.now();
  if (sub.hear && !SW.hear && (now - SW.tm) / 1000 >= (sub.read || 0)) swHear(); /* fin de la lecture du document : la question arrive */
  if (SW.hear === 1 && now > SW.hearMax) { SW.hear = 2; SW.th = now; } /* garde-fou si la voix ne signale pas sa fin */
  const v = $('#swtval'); if (!v) return;
  const x = swTimerCalc();
  if (SW.full) {
    if (SW.locked) return;
    const tk = swTask();
    if (x.ph === 'over' && tk && !SW.res[tk.id] && !SW.grid && !SW.busy) { /* examen blanc : le temps est imposé */
      const ta = $('#swtext'); if (ta) SW.texts[SW.qi] = ta.value;
      SW.locked = true; swStopDict(); toast('Temps écoulé : ta réponse est verrouillée.'); render(); return;
    }
  }
  v.textContent = x.val; const l = $('#swtlbl'); if (l) l.textContent = x.label;
  const b = $('#swtimer'); if (b) b.dataset.ph = x.ph;
  const k = $('#swtskip'); if (k) { k.hidden = !(x.ph === 'prep' || x.ph === 'read'); if (!k.hidden && k.textContent !== swSkipLbl(x.ph)) k.textContent = swSkipLbl(x.ph); }
}, 250);

/* ----- Writing Q1-5 : un seul compte à rebours de 8 minutes pour les 5 phrases, navigation libre ----- */
function swPgCalc() {
  const g = SW.pg, tot = SW_ETS.picture.group, el = (Date.now() - g.t0) / 1000, left = tot - el;
  if (left > 60) return { ph: 'resp', label: 'Temps restant · 5 phrases', val: fmtClock(Math.ceil(left) * 1000), left };
  if (left > 0) return { ph: 'over', label: 'Dernière minute : relis tes phrases', val: fmtClock(Math.ceil(left) * 1000), left };
  return { ph: 'over', label: SW.full ? 'Temps écoulé' : 'Repère de 8 min dépassé (tu peux continuer)', val: '+' + fmtClock(-left * 1000), left };
}
function swPgSave() { const ta = $('#swtext'); const g = SW.pg; if (ta && g && !g.end) g.txt[g.ids[g.cur]] = ta.value; }
function swPgTick() {
  const g = SW.pg; if (!g.t0) return;
  const v = $('#swgval'); if (!v) return;
  const x = swPgCalc();
  if (SW.full && x.left <= 0) { swPgSave(); toast('Temps écoulé : tes 5 phrases sont verrouillées.'); swPgEnd(); return; }
  v.textContent = x.val; const l = $('#swglbl'); if (l) l.textContent = x.label;
  const b = $('#swgtimer'); if (b) b.dataset.ph = x.ph;
}
/* Fin de la rédaction : on passe à la correction phrase par phrase */
function swPgEnd() {
  const g = SW.pg; swPgSave();
  g.end = true; g.ask = false; g.ms = Date.now() - (g.t0 || SW.t0);
  SW.i = SW.tasks.findIndex(t => t.id === g.ids[0]); swReset(); render(); window.scrollTo(0, 0);
}
function swPgScreen() {
  const g = SW.pg, id = g.ids[g.cur], t = SW.tasks.find(x => x.id === id), n = g.ids.length;
  const filled = g.ids.filter(k => (g.txt[k] || '').trim()).length;
  const nav = g.ids.map((k, i) => { const ok = (g.txt[k] || '').trim(); return `<button type="button" class="sw-pgb ${ok ? 'done' : ''} ${i === g.cur ? 'on' : ''}" data-act="swpggo" data-k="${i}" aria-pressed="${i === g.cur}" aria-label="Phrase ${i + 1}${ok ? ', écrite' : ', vide'}"><span class="num">${i + 1}</span>${ok ? ICON.check : ''}</button>`; }).join('');
  let timer;
  if (!g.t0) timer = `<div class="swtimer" id="swgtimer" role="timer" data-ph="idle"><span class="sw-ti">${ICON.clock}</span><span class="sw-tseq"><b>Chrono indicatif</b>8 min pour les 5 phrases, comme à l'examen</span><button type="button" class="btn sm" data-act="swpgstart">Démarrer</button></div>`;
  else { const x = swPgCalc(); timer = `<div class="swtimer" id="swgtimer" role="timer" data-ph="${x.ph}"><span class="sw-tl" id="swglbl">${x.label}</span><span class="sw-tv num" id="swgval">${x.val}</span>${SW.full ? '' : '<span class="sw-tb"><button type="button" class="btn sm ghost" data-act="swpgstop">Arrêter</button></span>'}</div>`; }
  const ask = g.ask ? `<div class="alert" role="alertdialog" aria-label="Terminer"><div class="col grow" style="gap:6px"><span class="small b">${n - filled} phrase${n - filled > 1 ? 's' : ''} vide${n - filled > 1 ? 's' : ''}</span><span class="xs muted">Une phrase vide compte 0. Tu veux vraiment terminer ?</span><div class="grid2"><button type="button" class="btn sm" data-act="swpgendok">Terminer</button><button type="button" class="btn sm line" data-act="swpgendno">Continuer</button></div></div></div>` : '';
  const quit = SW.askQuit ? `<div class="alert" role="alertdialog" aria-label="Quitter"><div class="col grow" style="gap:6px"><span class="small b">Quitter ?</span><span class="xs muted">Tes phrases seront perdues.</span><div class="grid2"><button type="button" class="btn sm" data-act="swquitok">Quitter</button><button type="button" class="btn sm line" data-act="swquitno">Continuer</button></div></div></div>` : '';
  const title = SW.full ? `Examen blanc · Writing${SW.set ? ' · série ' + SW.set : ''}` : 'Writing · ' + swTypeInfo(t).fr;
  return `<div class="col sw-run">
    <div class="sw-top"><button class="close" data-act="swquit" aria-label="Quitter">${ICON.cross}</button>
      <div class="col grow" style="gap:2px"><strong class="sw-tt">${esc(title)}</strong><span class="sw-ts num">Questions 1 à ${n} · ${filled} / ${n} écrite${filled > 1 ? 's' : ''}</span></div></div>
    <div class="sw-prog"><div class="bar grow"><i style="width:${Math.round(filled / n * 100)}%"></i></div><span class="pill out num">${SW.full ? 'Chrono imposé' : 'Indicatif'}</span></div>
    ${quit}
    ${timer}
    <div class="sw-pgnav" role="group" aria-label="Choisir la phrase">${nav}</div>
    <span class="sw-note">Tu peux passer d'une phrase à l'autre et revenir en arrière tant que le temps n'est pas fini.</span>
    <div class="card sw-task">
      <div class="sw-th"><span class="sw-qn num">${swQLabel(t)}</span><div class="col grow" style="gap:2px"><span class="eyebrow navy">Writing · ${esc(t.en || swTypeInfo(t).en)}</span><span class="sw-tim num">Phrase ${g.cur + 1} / ${n}</span></div></div>
      <p class="sw-cons">${esc(swFr(t, true))}</p>
      ${swSupport(t)}
      <label class="eyebrow sw-lab" for="swtext">Ta phrase</label>
      <textarea class="field" id="swtext" data-input="swgtext" lang="en" spellcheck="false" autocapitalize="sentences" placeholder="Write one sentence in English…" style="min-height:70px">${esc(g.txt[id] || '')}</textarea>
      <div class="grid2"><button type="button" class="btn sm line sw-nb" data-act="swpggo" data-k="${g.cur - 1}" ${g.cur ? '' : 'disabled'}>${ICON.back}Précédente</button><button type="button" class="btn sm line sw-nb" data-act="swpggo" data-k="${g.cur + 1}" ${g.cur < n - 1 ? '' : 'disabled'}>Suivante${ICON.chev}</button></div>
    </div>
    ${ask}
    <div class="fab col" style="gap:4px"><button class="btn" data-act="swpgend">J'ai fini les ${n} phrases</button></div>
  </div>`;
}

/* ----- Écran d'exécution (test de niveau et entraînement) ----- */
function swSupport(t) {
  const ph = typeof photoSrc === 'function' ? photoSrc(t) : null;
  const fig = ph ? `<figure class="pic r-photo"><img class="r-photo-img" src="${esc(ph)}" alt="${esc(t.scene || 'Photo')}" decoding="async"></figure>` : t.svg ? `<figure class="pic" role="img" aria-label="${esc(t.scene || 'Image')}">${t.svg}</figure>` : (t.scene ? `<div class="scene">${ICON.photo}<div><b>Photo.</b> ${esc(t.scene)}</div></div>` : '');
  const det = (ph || t.svg) && t.scene ? `<details class="scene"><summary>${ICON.photo} <b>Description de l'image (texte)</b></summary><div>${esc(t.scene)}</div></details>` : '';
  const words = t.words && t.words.length ? `<div class="sw-words"><span class="eyebrow">Mots imposés</span>${t.words.map(w => `<span class="sw-word">${esc(w)}</span>`).join('')}</div>` : '';
  if (t.type === 'picture' || t.type === 'describe') return fig + det + words + (t.text && t.type === 'describe' ? `<div class="doc">${esc(t.text)}</div>` : '');
  if (t.type === 'info') return `<div class="doc">${esc(t.doc || t.text || '')}</div>`;
  if (t.type === 'questions') return t.text ? `<div class="doc">${esc(t.text)}</div>` : '';
  return `<div class="doc">${esc(t.text || '')}</div>`;
}
function swScreen() {
  if (swInPg()) return swPgScreen();
  const t = swTask(); const r = SW.res[t.id]; const place = SW.mode === 'place';
  const name = SW_NAME[t.sk], ti = swTypeInfo(t), subs = swSubs(t), multi = !!t.qs;
  const same = SW.tasks.filter(x => x.sk === t.sk);
  const k = place ? same.indexOf(t) + 1 : SW.i + 1, of = place ? same.length : SW.tasks.length;
  const title = place ? 'Test de niveau · ' + name : SW.full ? `Examen blanc · ${name}${SW.set ? ' · série ' + SW.set : ''}` : name + ' · ' + ti.fr;
  const sub = subs[SW.qi] || subs[0];
  const done = !!r;
  const pgDone = !!(SW.pg && SW.pg.end && SW.pg.ids.includes(t.id));
  const dict = t.sk === 'S' && Cloud.dictation;
  const isRead = t.type === 'read';
  const readTip = isRead ? (dict ? `<span class="sw-note"><b>Pour la lecture, préfère la dictée intégrée</b> (bouton ci-dessous) : elle est en général plus fidèle à ce que tu dis vraiment que le micro du clavier.</span>`
    : `<span class="sw-note">Après la correction, l'app compare mot à mot le texte et ce que la dictée a compris. Le micro du clavier corrige souvent tes erreurs : la comparaison repère surtout les mots sautés ou mal compris.</span>`) : '';
  const mic = t.sk === 'S' && !done ? `<div class="alert swhow"><div class="col grow" style="gap:8px"><span class="sw-howt">${ICON.mic}Réponds à voix haute avec le micro de ton clavier</span>
      <ol class="sw-steps"><li>Touche le champ « Ta réponse » ci-dessous.</li><li>Passe ton clavier en <b>anglais</b> (touche globe), puis touche le <b>micro</b> du clavier.</li><li>Parle en anglais : ta réponse s'écrit toute seule.${isRead ? ' Ne la corrige pas : on veut voir ce que la machine a compris.' : ' Corrige-la si besoin.'}</li></ol>
      <span class="sw-note">Sur ordinateur, tape ta réponse ou utilise la dictée de ton système.</span>${readTip}
      ${dict ? `<button type="button" class="play ${SW.listening ? 'on' : ''}" style="align-self:flex-start" data-act="swmic">${ICON.mic} ${SW.listening ? 'Arrêter la dictée' : (isRead ? 'Dictée intégrée (conseillée)' : 'Autre méthode : dictée intégrée')}</button><span class="xs muted" id="swpartial">${esc(SW.partial || '')}</span>` : ''}</div></div>` : '';
  const curQ = multi ? t.qs[SW.qi] : null;
  /* examen blanc : les questions Q5-10 passent toutes seules (Q10 deux fois), sans réécoute ; Q8-10 ne sont pas écrites à l'examen */
  const autoQ = multi && SW.full;
  const listenable = !done && (t.type === 'opinion' || (multi && !autoQ));
  const listen = listenable ? `<button type="button" class="play" data-act="swlisten">${ICON.play} ${multi && sub.twice ? 'Écouter la question (2 fois, comme à l\'examen)' : 'Écouter la question'}</button>` : '';
  const hideQ = autoQ && t.type === 'info' && swCanHear();
  const qNo = (t.no || swTypeInfo(t).q[0]) + SW.qi;
  const qHead = multi && !done ? `<div class="sw-qh"><span class="sw-qdots" aria-hidden="true">${t.qs.map((q, i) => `<i class="${i < SW.qi ? 'done' : i === SW.qi ? 'on' : ''}"></i>`).join('')}</span><span class="eyebrow">Question ${SW.qi + 1} / ${t.qs.length} · Q${qNo}</span>${sub.twice ? '<span class="pill amber">Entendue 2 fois</span>' : ''}</div>
      ${hideQ ? `<details class="sw-det"><summary>Voir le texte de la question</summary><p class="stem" style="font-size:17px;margin-top:6px">${esc(curQ.q)}</p></details><span class="sw-note">À l'examen, cette question n'est pas écrite : tu l'entends seulement${sub.twice ? ', deux fois' : ''}.</span>`
        : `<p class="stem" style="font-size:17px">${esc(curQ.q)}</p>`}` : '';
  const timing = multi ? (sub.read || subs[0].read ? `Lecture ${subs[0].read} s · ${subs.length} questions` : `${subs.length} questions`) : (t.type === 'picture' ? '8 min pour 5 phrases' : sub.prep ? `Préparation ${sub.prep} s · réponse ${sub.resp} s` : `Réponse ${sub.resp >= 120 ? Math.round(sub.resp / 60) + ' min' : sub.resp + ' s'}`);
  const lastSub = SW.qi >= subs.length - 1;
  const essay = t.type === 'essay';
  const ph = t.sk === 'S' ? 'Touche ici, puis le micro de ton clavier (en anglais)…' : 'Write your answer in English…';
  const prevAns = multi && SW.qi > 0 && !done ? `<details class="sw-det"><summary>Tes réponses précédentes</summary><div class="doc sw-ans" style="margin-top:6px">${t.qs.slice(0, SW.qi).map((q, i) => `<b>Q${i + 1}.</b> ${esc(SW.texts[i] || '—')}`).join('\n')}</div></details>` : '';
  const area = done || SW.grid || pgDone
    ? (pgDone && !done && !SW.grid ? `<div class="doc sw-ans"><b>Ta phrase :</b> ${esc(SW.texts[0] || '') || '<i>(vide)</i>'}</div><span class="sw-note">Phrase écrite pendant les 8 minutes : elle ne peut plus changer. Fais-la corriger.</span>`
      : swAnyText() ? `<div class="doc sw-ans"><b>Ta réponse :</b> ${esc(multi ? t.qs.map((q, i) => 'Q' + (i + 1) + '. ' + (SW.texts[i] || '—')).join('\n') : SW.texts[0])}</div>` : '')
    : `<label class="eyebrow sw-lab" for="swtext">Ta réponse</label>
      <textarea class="field ${essay ? 'swessay' : ''}" id="swtext" ${SW.locked ? 'readonly' : ''} data-input="swtext" lang="en" spellcheck="false" placeholder="${ph}" style="${t.type === 'picture' ? 'min-height:70px' : ''}">${esc(swCur())}</textarea>
      ${t.sk === 'W' && (essay || t.type === 'email') ? `<span class="sw-wc num" id="swwc">${swWords(swCur())} mots${essay ? ' · repère ≈ 300 mots' : ''}</span>` : ''}`;
  let fb = '';
  if (r) fb = swResultBlock(t, r, true);
  const grid = SW.grid && !r ? `<div class="card sw-grid"><span class="eyebrow">Auto-évaluation · grille ETS simplifiée</span>
      <span class="sw-note">${SW.err ? esc(SW.err) + ' ' : ''}Compare ta réponse au modèle, puis coche ce qui est vrai.</span>
      <span class="eyebrow sw-lab">Réponse modèle</span><div class="doc sw-model" lang="en">${esc(t.model || '')}</div>
      ${isRead && swCur().trim() ? swDiffHTML(swReadDiff(t.text, swCur())) : ''}
      <span class="eyebrow sw-lab">Ce que j'ai réussi</span><div class="col" style="gap:8px">${swCrit(t).map((c, i) => `<button type="button" class="opt sw-crit ${SW.crit.has(i) ? 'sel' : ''}" data-act="swcrit" data-k="${i}" aria-pressed="${SW.crit.has(i)}"><span class="sw-box" aria-hidden="true">${SW.crit.has(i) ? ICON.check : ''}</span><span class="grow">${esc(c)}</span></button>`).join('')}</div>
      <button class="btn sm" data-act="swself">Valider mon auto-évaluation</button></div>` : '';
  const last = SW.i === SW.tasks.length - 1;
  const aiOn = Cloud.sample && S.settings.ai;
  let foot;
  if (r) foot = `<button class="btn" data-act="swnext">${last ? (place ? 'Voir mon résultat' : 'Voir la correction') : 'Tâche suivante'}</button>`;
  else if (SW.grid) foot = '';
  else if (multi && !lastSub) foot = `<button class="btn" data-act="swqnext">Question suivante</button>`;
  else foot = `<button class="btn" data-act="swgrade" ${SW.busy ? 'disabled' : ''}>${SW.busy ? 'Correction en cours…' : (aiOn ? 'Faire corriger par Claude' : 'Passer à l\'auto-évaluation')}</button>${SW.tasks.length > 1 ? '<button class="btn ghost" data-act="swskip">Passer cette tâche</button>' : ''}`;
  const quit = SW.askQuit ? `<div class="alert" role="alertdialog" aria-label="Quitter"><div class="col grow" style="gap:6px"><span class="small b">Quitter ?</span><span class="xs muted">${place ? 'Le test s\'arrête ici.' : 'Ta réponse en cours sera perdue.'}</span><div class="grid2"><button type="button" class="btn sm" data-act="swquitok">Quitter</button><button type="button" class="btn sm line" data-act="swquitno">Continuer</button></div></div></div>` : '';
  return `<div class="col sw-run">
    <div class="sw-top"><button class="close" data-act="swquit" aria-label="Quitter">${ICON.cross}</button>
      <div class="col grow" style="gap:2px"><strong class="sw-tt">${esc(title)}</strong><span class="sw-ts num">${pgDone && !done ? 'Correction · phrase ' + (SW.pg.ids.indexOf(t.id) + 1) + ' / ' + SW.pg.ids.length : 'Tâche ' + k + ' / ' + of}</span></div></div>
    <div class="sw-prog"><div class="bar grow"><i style="width:${Math.round(SW.i / SW.tasks.length * 100)}%"></i></div><span class="pill out num" id="swclock">${SW.full ? 'Chrono imposé' : fmtClock(Date.now() - SW.t0) + ' · indicatif'}</span></div>
    ${quit}
    <div class="card sw-task">
      <div class="sw-th"><span class="sw-qn num">${swQLabel(t)}</span><div class="col grow" style="gap:2px"><span class="eyebrow navy">${name} · ${esc(t.en || ti.en)}</span><span class="sw-tim num">${timing}</span></div></div>
      <p class="sw-cons">${esc(swFr(t, pgDone))}</p>
      ${swSupport(t)}${qHead}${listen}
      ${done || pgDone ? '' : swTimerHTML()}
      ${prevAns}${area}
      ${mic}
      ${fb}
    </div>
    ${grid}
    <div class="fab col" style="gap:4px">${foot}</div>
  </div>`;
}
VIEWS.swrun = () => window.SW ? swScreen() : VIEWS.sw();

/* Bloc de résultat d'une tâche (exécution et correction) */
function swResultBlock(t, r, openModel) {
  const ul = (cls, label, a) => a && a.length ? `<div class="sw-fb ${cls}"><b>${cls === 'green' ? ICON.check : ICON.cross}${label}</b><ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '';
  const bench = swBench(t), gb = SW_ETS.picture.group * 1000;
  const tline = s => `<span class="time sw-time">${ICON.clock}<span>${s}</span></span>`;
  const time = r.grp ? tline(`Temps pour les 5 phrases : ${fmtSec(r.grp)} · examen : 8 min${r.grp > gb ? ' · à accélérer' : ''}`)
    : r.ms ? tline(`Ton temps : ${fmtSec(r.ms)}${bench ? ' · repère examen ≈ ' + fmtSec(bench) : ''}${bench && r.ms > bench * 1.4 ? ' · à accélérer' : ''}`) : '';
  const diff = t.type === 'read' && (r.ans || '').trim() ? swDiffHTML(swReadDiff(t.text, r.ans)) : '';
  const model = r.better || t.model || '';
  const speak = t.sk === 'S' && (t.type === 'read' ? t.text : model);
  const q = r.score / swMax(t);
  const stamp = q >= .7 ? '<span class="stampx ok">Validé</span>' : q >= .45 ? '<span class="stampx ink">À consolider</span>' : '<span class="stampx">À revoir</span>';
  return `<div class="expl sw-res" role="status"><div class="sw-rh"><div class="col" style="gap:0"><span class="sw-sc num"><b>${r.score}</b> / ${swMax(t)}</span><span class="sw-by">${r.by === 'claude' ? 'corrigé par Claude selon la grille ETS' : 'auto-évaluation'}</span></div>${stamp}</div>
    ${ul('green', 'Points forts', r.forts)}${ul('red', 'À corriger', r.fix)}${time}</div>
    ${diff}
    ${model ? `<details class="sw-det" ${openModel && r.by !== 'claude' ? 'open' : ''}><summary>${t.type === 'read' ? 'Conseils de lecture' : 'Réponse modèle'}</summary><div class="doc sw-model" ${t.type === 'read' ? '' : 'lang="en"'}>${esc(model)}</div></details>` : ''}
    ${t.type !== 'read' && t.model && r.better && r.by === 'claude' ? `<details class="sw-det"><summary>Réponse modèle du manuel</summary><div class="doc sw-model" lang="en">${esc(t.model)}</div></details>` : ''}
    ${t.type === 'read' && t.model ? `<details class="sw-det"><summary>Repères d'accentuation</summary><div class="doc sw-model">${esc(t.model)}</div></details>` : ''}
    ${speak ? `<button type="button" class="play" data-act="swmodel" data-id="${esc(t.id)}">${ICON.play} ${t.type === 'read' ? 'Écouter une lecture modèle' : 'Écouter la réponse modèle'}</button>` : ''}`;
}

/* ----- Lecture à voix haute : comparaison mot à mot texte / transcription -----
   Normalisation tolérante appliquée des deux côtés : casse, ponctuation, accents, apostrophes, contractions,
   nombres et heures en chiffres (9:30 = nine thirty, 24 = twenty-four, 30% = thirty percent, 11 a.m. = eleven am),
   orthographes britannique et américaine (centre = center, colour = color, organise = organize), traits d'union.
   Alignement par programmation dynamique (distance d'édition sur les mots, fusion « check-out » = « checkout »). */
const SW_N1 = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const SW_N10 = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
function swNum(n) {
  if (n < 20) return SW_N1[n];
  if (n < 100) return SW_N10[Math.floor(n / 10)] + (n % 10 ? ' ' + SW_N1[n % 10] : '');
  if (n < 1000) return SW_N1[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' ' + swNum(n % 100) : '');
  return swNum(Math.floor(n / 1000)) + ' thousand' + (n % 1000 ? ' ' + swNum(n % 1000) : '');
}
const SW_ORD = { one: 'first', two: 'second', three: 'third', five: 'fifth', eight: 'eighth', nine: 'ninth', twelve: 'twelfth' };
function swOrd(n) { const w = swNum(n).split(' '), l = w.pop(); w.push(SW_ORD[l] || (/y$/.test(l) ? l.slice(0, -1) + 'ieth' : l + 'th')); return w.join(' '); }
const SW_SPELL = { travelled: 'traveled', travelling: 'traveling', cancelled: 'canceled', cancelling: 'canceling', dialled: 'dialed', dialling: 'dialing', labelled: 'labeled', jewellery: 'jewelry', cheque: 'check', programme: 'program', programmes: 'programs', catalogue: 'catalog', dialogue: 'dialog', grey: 'gray', enrol: 'enroll', enrolment: 'enrollment', aluminium: 'aluminum', tyre: 'tire', tyres: 'tires', okay: 'ok', dr: 'doctor', mr: 'mister', email: 'email' };
function swCanon(x) {
  if (!x) return '';
  if (SW_SPELL[x]) return SW_SPELL[x];
  return x.replace(/([a-z]{3})our/, '$1or').replace(/([a-z]{2})tre(s?)$/, '$1ter$2').replace(/([a-z]{3})is(e|es|ed|ing|ation|ations)$/, '$1iz$2');
}
function swNormWord(raw) {
  let w = String(raw).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’‘`´]/g, "'");
  w = w.replace(/^[^a-z0-9$£€]+/, '').replace(/[^a-z0-9%]+$/, '');
  if (!w) return [];
  const sp = s => s.split(' ');
  let m;
  if ((m = w.match(/^(\d{1,2})[:.h](\d{2})(a\.?m|p\.?m)?$/))) { const h = +m[1], mi = +m[2]; return [...sp(swNum(h)), ...(mi ? (mi < 10 ? ['oh', SW_N1[mi]] : sp(swNum(mi))) : []), ...(m[3] ? [m[3][0] + 'm'] : [])]; }
  if ((m = w.match(/^[$£€](\d[\d,]*)$/))) return [...sp(swNum(+m[1].replace(/,/g, '') % 1e6)), ({ '$': 'dollars', '£': 'pounds', '€': 'euros' })[w[0]]];
  if ((m = w.match(/^(\d[\d,]*)%$/))) return [...sp(swNum(+m[1].replace(/,/g, '') % 1e6)), 'percent'];
  if ((m = w.match(/^(\d+)(st|nd|rd|th)$/))) return +m[1] < 1e6 ? sp(swOrd(+m[1])) : [w];
  if (/^\d[\d,]*$/.test(w)) { const n = +w.replace(/,/g, ''); return n < 1e6 ? sp(swNum(n)) : [w]; }
  if ((m = w.match(/^(\d+)([a-z]+)$/))) return [...swNormWord(m[1]), ...swNormWord(m[2])];
  if (w === 'e-mail') w = 'email';
  if (/[-/–—]/.test(w)) return w.split(/[-/–—]+/).flatMap(swNormWord);
  w = w.replace(/^(can't|cannot)$/, 'can not').replace(/^won't$/, 'will not').replace(/^shan't$/, 'shall not').replace(/n't$/, ' not').replace(/'re$/, ' are').replace(/'ll$/, ' will').replace(/'ve$/, ' have').replace(/^i'm$/, 'i am').replace(/^(it|that|there|here|what|where|who|he|she)'s$/, '$1 is');
  return w.split(' ').map(x => swCanon(x.replace(/['.]/g, ''))).filter(Boolean);
}
function swLev(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 9;
  let p = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
  return p[b.length];
}
function swReadDiff(src, hyp) {
  const words = String(src || '').split(/\s+/).filter(Boolean);
  const A = [];
  words.forEach((d, k) => {
    const cap = /^[A-Z]/.test(d) && k > 0 && !/[.!?:]["»”)]*$/.test(words[k - 1]); /* nom propre probable : on tolère une petite différence d'orthographe */
    swNormWord(d).forEach(t => A.push({ t, k, cap }));
  });
  const B = String(hyp || '').split(/\s+/).flatMap(swNormWord);
  const n = A.length, m = B.length;
  const eq = (a, b) => a.t === b || (a.cap && a.t.length >= 4 && a.t + 's' !== b && b + 's' !== a.t && swLev(a.t, b) <= (a.t.length >= 8 ? 2 : 1));
  /* substitution : bon marché entre mots proches (teach / teaches), sinon presque le prix d'un mot manqué + un mot en plus,
     pour que les erreurs restent à leur place dans le texte */
  const subCost = (a, b) => (a.slice(0, 2) === b.slice(0, 2) || swLev(a, b) <= Math.max(1, Math.floor(a.length / 3))) ? 1 : 2.01;
  const D = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0)), P = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(''));
  for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) {
    if (!i && !j) continue;
    let best = Infinity, op = '';
    const tryOp = (c, o) => { if (c < best) { best = c; op = o; } };
    if (i && j) { const e = eq(A[i - 1], B[j - 1]); tryOp(D[i - 1][j - 1] + (e ? 0 : subCost(A[i - 1].t, B[j - 1])), e ? 'ok' : 'sub'); }
    if (i >= 2 && j && A[i - 2].t + A[i - 1].t === B[j - 1]) tryOp(D[i - 2][j - 1], 'm21');
    if (i && j >= 2 && A[i - 1].t === B[j - 2] + B[j - 1]) tryOp(D[i - 1][j - 2], 'm12');
    if (i) tryOp(D[i - 1][j] + (A[i - 1].t === 'oclock' ? 0.4 : 1), 'miss');
    if (j) tryOp(D[i][j - 1] + 1, 'extra');
    D[i][j] = best; P[i][j] = op;
  }
  const st = new Array(n).fill('ok'), heard = new Array(n).fill(''), extra = [];
  for (let i = n, j = m; i || j;) {
    const op = P[i][j];
    if (op === 'ok') { i--; j--; }
    else if (op === 'sub') { st[i - 1] = 'sub'; heard[i - 1] = B[j - 1]; i--; j--; }
    else if (op === 'm21') { i -= 2; j--; }
    else if (op === 'm12') { i--; j -= 2; }
    else if (op === 'miss') { st[i - 1] = A[i - 1].t === 'oclock' && m ? 'ok' : 'miss'; i--; }
    else { extra.unshift({ w: B[j - 1], p: i }); j--; }
  }
  /* un mot en plus juste à côté d'un mot manqué = ce que la dictée a compris à sa place */
  const extraW = [];
  extra.forEach(x => {
    const L = x.p - 1;
    if (L >= 0 && st[L] === 'sub') heard[L] += ' ' + x.w; /* « cloakroom » compris « clock room » */
    else if (L >= 0 && st[L] === 'miss') { st[L] = 'sub'; heard[L] = x.w; }
    else if (x.p < n && st[x.p] === 'miss') { st[x.p] = 'sub'; heard[x.p] = x.w; }
    else extraW.push(x.w);
  });
  const W = words.map(d => ({ d, st: 'ok', heard: [] }));
  A.forEach((a, i) => { if (st[i] !== 'ok') { W[a.k].st = 'bad'; if (heard[i]) W[a.k].heard.push(heard[i]); } });
  W.forEach(w => { if (!swNormWord(w.d).length) w.st = 'ok'; });
  const counted = W.filter(w => swNormWord(w.d).length);
  const ok = counted.filter(w => w.st === 'ok').length;
  return { words: W, n: counted.length, ok, pct: counted.length ? Math.round(ok / counted.length * 100) : 0, bad: W.filter(w => w.st === 'bad'), extra: extraW };
}
function swBare(d) { return String(d).replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''); }
function swDiffHTML(df) {
  if (!df || !df.n) return '';
  const cls = df.pct >= 90 ? 'green' : df.pct >= 75 ? 'amber' : 'red';
  const txt = df.words.map(w => w.st === 'ok' ? esc(w.d) : `<mark class="sw-miss">${esc(w.d)}</mark>`).join(' ');
  const seen = new Set(), bad = df.bad.filter(w => { const k = swBare(w.d).toLowerCase(); if (!k || seen.has(k)) return false; seen.add(k); return true; });
  const list = bad.length ? `<span class="eyebrow sw-lab">Mots à retravailler · touche pour écouter</span>
      <div class="row wrap" style="gap:6px">${bad.slice(0, 12).map(w => `<button type="button" class="play sw-wbtn" data-act="swsayw" data-w="${esc(swBare(w.d))}">${ICON.play} ${esc(swBare(w.d))}<span style="font-weight:500">${w.heard.length ? ' · compris « ' + esc(w.heard.join(' ')) + ' »' : ' · manqué'}</span></button>`).join('')}${bad.length > 12 ? `<span class="xs muted" style="align-self:center">+ ${bad.length - 12} autre${bad.length > 13 ? 's' : ''}</span>` : ''}</div>
      ${df.pct < 50 ? `<span class="xs" style="color:var(--amber-ink)">Beaucoup de mots manquent : vérifie que la dictée a bien enregistré toute ta lecture, puis relis le texte plus lentement.</span>` : ''}`
    : `<span class="small" style="color:var(--green-ink);font-weight:600">Tous les mots du texte ont été reconnus.</span>`;
  return `<div class="card tight" style="gap:8px">
      <div class="between"><span class="eyebrow">Comparaison mot à mot</span><span class="pill ${cls} num">${df.pct} % reconnus</span></div>
      <span class="small"><b class="num">${df.ok} / ${df.n}</b> mots du texte reconnus dans ta transcription. Les mots surlignés manquent ou ont été compris autrement.</span>
      <div class="doc sw-difftxt" lang="en">${txt}</div>
      ${list}
      ${df.extra.length ? `<span class="xs muted">Mots en plus dans ta transcription : ${esc(df.extra.slice(0, 12).join(', '))}${df.extra.length > 12 ? '…' : ''}</span>` : ''}
      <span class="xs muted">Limite : la dictée corrige souvent ta prononciation, donc un mot reconnu n'est pas forcément bien prononcé ; un mot surligné, lui, est à retravailler.${Cloud.dictation ? ' La dictée intégrée est en général plus fidèle que le micro du clavier.' : ''}</span>
    </div>`;
}
function swDiffPrompt(t, text) {
  const df = swReadDiff(t.text, text); if (!df.n) return '';
  const miss = df.bad.filter(w => !w.heard.length).map(w => swBare(w.d));
  const chg = df.bad.filter(w => w.heard.length).map(w => swBare(w.d) + ' → ' + w.heard.join(' '));
  return `\nComparaison automatique mot à mot (texte à lire / transcription) : ${df.ok} mots reconnus sur ${df.n} (${df.pct} %).
Mots du texte manqués : ${miss.length ? miss.join(', ') : 'aucun'}.
Mots changés (texte → transcription) : ${chg.length ? chg.join(' ; ') : 'aucun'}.
Mots en plus : ${df.extra.length ? df.extra.join(', ') : 'aucun'}.
Attention : la transcription vient d'une dictée automatique qui corrige souvent la prononciation. Un mot reconnu n'est pas une preuve de bonne prononciation, mais un mot manqué ou changé est un indice fort de difficulté : cite les plus importants dans "a_corriger" avec un conseil de prononciation simple.`;
}

/* ----- Correction par Claude ----- */
function swPrompt(t, text) {
  const sk = SW_NAME[t.sk];
  let sup;
  if (t.type === 'picture') sup = 'Photo : ' + (t.scene || '') + ' Mots imposés : ' + (t.words || []).join(' / ');
  else if (t.type === 'describe') sup = 'Image (description de référence) : ' + (t.scene || '');
  else if (t.type === 'info') sup = 'Document :\n' + (t.doc || t.text || '');
  else if (t.type === 'questions') sup = (t.text ? t.text + '\n' : '') + 'Les questions figurent dans la réponse ci-dessous.';
  else sup = t.text || '';
  const extra = (t.type === 'essay' ? `\nLe texte compte ${swWords(text)} mots (consigne : environ 300 mots, 30 minutes).` : '') + (t.type === 'read' ? swDiffPrompt(t, text) : '');
  const crit = t.criteria || ({ read: 'prononciation, intonation et accent de phrase (échelle 0 à 3)', describe: 'prononciation, intonation, grammaire, vocabulaire, cohérence, description de l\'image (échelle 0 à 3)', questions: 'prononciation, grammaire, vocabulaire, cohérence, contenu (échelle 0 à 3)', info: 'exactitude des informations du document, grammaire, vocabulaire, cohérence (échelle 0 à 3)', opinion: 'opinion claire, raisons et exemples développés, grammaire, vocabulaire, aisance (échelle 0 à 5)', picture: 'les deux mots utilisés correctement, phrase grammaticale, en lien avec l\'image (échelle 0 à 3)', email: 'réponse à toutes les demandes, organisation, ton professionnel, qualité de la langue (échelle 0 à 4)', essay: 'opinion étayée, organisation, développement, grammaire, vocabulaire (échelle 0 à 5)' }[t.type] || '');
  return `Tu es un correcteur certifié du TOEIC Speaking and Writing (grille officielle ETS). Le candidat est un étudiant francophone plutôt débutant. Sois exigeant sur la note mais bienveillant et concret dans les commentaires, rédigés en français simple.

Tâche : ${t.en || swTypeInfo(t).en} (${sk}).
Critères et échelle : ${crit}. La note est un entier de 0 à ${swMax(t)}.
Consigne donnée au candidat : ${swFr(t)}
Support : ${sup}
${t.sk === 'S' ? "La réponse ci-dessous est une transcription automatique ou saisie de l'oral : ne pénalise pas la ponctuation ; pour la lecture à voix haute, les mots manquants ou changés indiquent des problèmes de prononciation ou de fluidité." : ''}${extra}
Réponse du candidat :
"""
${text}
"""
Si la réponse est vide, hors sujet ou écrite en français, la note est 0.
Réponds uniquement avec un objet JSON de cette forme :
{"score": <entier>, "points_forts": ["…", "…"], "a_corriger": ["erreur → correction : explication courte", "…"], "version_amelioree": "${t.type === 'read' ? 'conseils précis de prononciation et d\'intonation pour ce texte' : 'la réponse du candidat réécrite en anglais correct, au niveau B1-B2, en gardant ses idées'}"}
Au plus 3 points forts et 4 points à corriger.`;
}

/* ----- Actions ----- */
window.INPUT = window.INPUT || {};
INPUT.swgtext = el => { if (swInPg()) SW.pg.txt[SW.pg.ids[SW.pg.cur]] = el.value; };
INPUT.swtext = el => { if (!window.SW) return; SW.texts[SW.qi] = el.value; const w = $('#swwc'); if (w) w.textContent = swWords(el.value) + ' mots' + (swTask().type === 'essay' ? ' · repère ≈ 300 mots' : ''); };
let SWR = null;
let DICT_OBJ = null;
function swBindDict(d) {
  if (DICT_OBJ === d) return; DICT_OBJ = d;
  d.onPartial(({ text }) => { if (!window.SW) return; SW.partial = text; const p = $('#swpartial'); if (p) p.textContent = text; });
  d.onFinal(({ text }) => { if (!window.SW) return; const cur = swCur(); SW.texts[SW.qi] = (cur ? cur.replace(/\s+$/, '') + ' ' : '') + text.trim(); SW.partial = ''; const ta = $('#swtext'); if (ta) ta.value = SW.texts[SW.qi]; const p = $('#swpartial'); if (p) p.textContent = ''; });
  d.onState(({ state, reason }) => { if (!window.SW) return; const was = SW.listening; SW.listening = state !== 'idle'; if (was !== SW.listening) render(); if (state === 'idle' && reason === 'not_granted') { Cloud.dictation = null; toast('Micro refusé : utilise le micro de ton clavier ou écris ta réponse.'); render(); } });
}
Object.assign(ACT, {
  swlisten: () => {
    const t = swTask(), s = swSub(); const txt = t.qs ? s.q : t.text;
    if (SW.tm && SW.hear === 1) return; /* la question est déjà en train de passer */
    Voice.play(Array.from({ length: t.qs && s.twice ? 2 : 1 }, () => ({ text: txt, lang: 'en-US' })));
  },
  swsayw: el => { if (el.dataset.w) Voice.say(el.dataset.w, 'en-US'); },
  swmodel: el => {
    const id = el.dataset.id; const t = (SWR && SWR.tasks.find(x => x.id === id)) || (window.SW && SW.tasks.find(x => x.id === id));
    if (!t) return; const r = (SWR && SWR.res[id]) || (window.SW && SW.res[id]);
    Voice.say(t.type === 'read' ? t.text : ((r && r.better) || t.model || ''), 'en-US');
  },
  swmic: () => {
    const d = Cloud.dictation; if (!d) return;
    if (SW.listening) { d.stop().catch(() => {}); return; }
    swBindDict(d);
    d.start({ language: 'en' }).catch(e => { if (e && e.code === 'not_granted') { Cloud.dictation = null; render(); } else if (e && e.code !== 'dismissed') toast('La dictée intégrée ne démarre pas. Utilise le micro de ton clavier.'); });
  },
  swtstart: () => { if (SW.full) return; swBegin(); render(); },
  swtskip: () => {
    if (!SW.tm) return; const s = swSub(), x = swTimerCalc();
    if (x.ph === 'read') { SW.tm = Date.now() - s.read * 1000; swHear(); }
    else if (x.ph === 'prep') SW.th = Date.now() - s.prep * 1000;
    render();
  },
  swtstop: () => { if (SW.full) return; if (SW.hear === 1) Voice.stop(); SW.tm = null; SW.th = null; SW.hear = 0; render(); },
  swqnext: () => {
    swStopDict(); const run = !!SW.tm; if (SW.hear === 1) Voice.stop();
    SW.qi++; SW.locked = false; SW.partial = ''; SW.tm = null; SW.th = null; SW.hear = 0;
    if (SW.full || run) swBegin(); /* la question suivante s'enchaîne si le chrono tourne */
    render(); window.scrollTo(0, 0);
  },
  /* Writing Q1-5 groupées */
  swpggo: el => { const g = SW.pg; const k = Number(el.dataset.k); if (!g || k < 0 || k >= g.ids.length) return; swPgSave(); g.cur = k; g.ask = false; render(); },
  swpgstart: () => { if (SW.pg && !SW.pg.t0) { SW.pg.t0 = Date.now(); swPgSave(); render(); } },
  swpgstop: () => { if (SW.pg && !SW.full) { SW.pg.t0 = null; swPgSave(); render(); } },
  swpgend: () => { const g = SW.pg; if (!g) return; swPgSave(); if (g.ids.some(k => !(g.txt[k] || '').trim())) { g.ask = true; render(); } else swPgEnd(); },
  swpgendok: () => swPgEnd(),
  swpgendno: () => { if (SW.pg) { SW.pg.ask = false; render(); } },
  swgrade: async () => {
    const t = swTask(); const ms = SW.fixMs || (Date.now() - SW.t0), grp = SW.grpMs || 0;
    if (SW.listening && Cloud.dictation) { try { await Cloud.dictation.stop(); } catch (e) { } }
    const text = swAnswerText(t); const empty = !swAnyText();
    if (empty && SW.locked) { SW.res[t.id] = { score: 0, by: 'self', ms, grp, ans: '', forts: [], fix: ['Aucune réponse dans le temps imparti.'], better: t.model || '' }; swLog({ d: dayStr(), id: t.id, score: 0, max: swMax(t), by: 'self', ms, text: '' }); save(); render(); return; }
    if (!(Cloud.sample && S.settings.ai)) { SW.grid = true; SW.err = ''; SW.ms = ms; render(); return; }
    if (empty) { toast(t.sk === 'S' ? 'Ta réponse est vide : dicte-la avec le micro de ton clavier ou écris-la.' : 'Écris ta réponse avant de la faire corriger.'); return; }
    SW.busy = true; SW.ms = ms; render();
    try {
      const o = await Cloud.sample.json(swPrompt(t, text), { modelTier: 'default' });
      const sc = clamp(Math.round(Number(o && o.score) || 0), 0, swMax(t));
      SW.res[t.id] = { score: sc, by: 'claude', ms, grp, ans: text, forts: (o.points_forts || []).slice(0, 3).map(String), fix: (o.a_corriger || []).slice(0, 4).map(String), better: o.version_amelioree ? String(o.version_amelioree) : '' };
      swLog({ d: dayStr(), id: t.id, score: sc, max: swMax(t), by: 'claude', ms, text });
    } catch (e) {
      SW.grid = true;
      SW.err = e && e.code === 'not_granted' ? 'Correction par Claude refusée.' : e && e.code === 'rate_limited' ? 'Claude est très sollicité en ce moment.' : 'La correction automatique n\'a pas abouti.';
      if (e && e.code === 'not_granted') Cloud.sample = null;
    }
    SW.busy = false; save(); render();
  },
  swcrit: el => { const k = Number(el.dataset.k); SW.crit.has(k) ? SW.crit.delete(k) : SW.crit.add(k); render(); },
  swself: () => {
    const t = swTask(); const cr = swCrit(t); const ms = SW.fixMs || SW.ms || (Date.now() - SW.t0), grp = SW.grpMs || 0;
    const sc = Math.round(swMax(t) * SW.crit.size / cr.length);
    const text = swAnswerText(t);
    SW.res[t.id] = { score: sc, by: 'self', ms, grp, ans: text, forts: [], fix: cr.filter((c, i) => !SW.crit.has(i)), better: t.model || '' };
    swLog({ d: dayStr(), id: t.id, score: sc, max: swMax(t), by: 'self', ms, text });
    save(); render();
  },
  swskip: () => { SW.skipped.add(swTask().id); ACT.swnext(); },
  swnext: () => {
    swStopDict(); if (SW.hear === 1) Voice.stop();
    SW.i++; swReset();
    if (SW.i >= SW.tasks.length) { SW.mode === 'place' ? swFinishPlace() : swFinishTrain(false); return; }
    render(); window.scrollTo(0, 0);
  },
  swquit: () => {
    const t = swTask(); const pending = t && !SW.res[t.id] && swAnyText();
    if (SW.mode === 'place' || pending) { SW.askQuit = true; render(); } else ACT.swquitok();
  },
  swquitno: () => { SW.askQuit = false; render(); },
  swquitok: () => { swStopDict(); if (SW.hear === 1) Voice.stop(); SW.mode === 'place' ? swFinishPlace() : swFinishTrain(true); }
});

/* ----- Fin d'une exécution d'entraînement ----- */
function swFinishTrain(quit) {
  const tasks = SW.tasks, res = SW.res, sk = tasks[0].sk;
  const R = { tasks, res, full: SW.full, sk, set: SW.set, back: SW.back || 'sw', partial: false, skipped: SW.skipped, est: null };
  const graded = tasks.filter(t => res[t.id]).length;
  const handled = tasks.filter(t => res[t.id] || SW.skipped.has(t.id)).length;
  if (SW.full) {
    if (!quit && handled === tasks.length && graded) {
      const raw = swEst(tasks, res, true), old = S.est[sk];
      const nw = old == null ? raw : clamp(Math.round((old * 0.6 + raw * 0.4) / 10) * 10, 0, 200);
      S.est[sk] = nw;
      const st = swStore(); st.sets.push({ d: dayStr(), sk, set: SW.set || 0, raw, est: nw, pts: tasks.map(t => [t.id, res[t.id] ? res[t.id].score : 0, swMax(t)]) });
      if (st.sets.length > 60) st.sets.shift();
      R.est = { raw, old, nw };
    } else R.partial = true;
  }
  window.SW = null; save();
  if (!graded) { go(R.back); return; }
  SWR = R; go('swres');
}

/* ----- Menu Speaking / Writing ----- */
VIEWS.sw = () => {
  if (!UI.swSk) UI.swSk = (S.tests.S || !S.tests.W) ? 'S' : 'W';
  const sk = UI.swSk;
  const any = swTasksOf('S').length + swTasksOf('W').length;
  const tabs = ['S', 'W'].map(k => `<button type="button" class="sw-seg ${sk === k ? 'on' : ''}" data-act="swsk" data-k="${k}" aria-pressed="${sk === k}">${SW_NAME[k]}${S.est[k] != null ? ` <span class="num">· ${S.est[k]}</span>` : ''}</button>`).join('');
  const head = `<div class="sw-head"><button class="close" data-act="go" data-to="toeic" aria-label="Retour">${ICON.back}</button><div class="col grow" style="gap:2px"><span class="t-kick">DOSSIER TOEIC · PRODUCTION</span><h1 class="h1">SPEAKING &amp; WRITING</h1></div></div>`;
  const tabsRow = `<div class="sw-segs" role="group" aria-label="Épreuve">${tabs}</div>`;
  if (!any) return `<div class="col sw-home">${head}<div class="card"><span class="small">Les tâches Speaking et Writing arrivent bientôt dans la banque de contenu. Reviens plus tard.</span></div></div>`;
  const ts = swTasksOf(sk);
  const ps = swPickSet(sk);
  const cnt = ps ? ps.tasks.length : 0;
  const mins = ps ? Math.round(ps.tasks.reduce((s, t) => s + swBench(t), 0) / 60000) : 0;
  const lastSet = swStore().sets.filter(x => x.sk === sk).slice(-1)[0];
  const full = ps ? `<button type="button" class="plopt sw-full" data-act="swfull"><span class="t-mic">${ICON.dMock}</span><span class="grow"><span class="t-mtag">${cnt} TÂCHE${cnt > 1 ? 'S' : ''} · ${mins} MIN · CHRONO IMPOSÉ</span><b>Examen blanc ${SW_NAME[sk]}</b>
      <small>${ps.set ? 'Série ' + ps.set + ' · ' : ''}toutes les tâches dans l'ordre de l'examen${lastSet ? ' · dernière épreuve : <b class="num">' + lastSet.raw + '</b> / 200' : ''}. Met à jour ton score estimé sur 200.</small></span><span class="t-chev">${ICON.chev}</span></button>` : '';
  const rows = (SW_TYPES[sk]).map(ty => {
    const st = swTypeStats(sk, ty.k);
    const lastTxt = st.last ? `dernier : <b class="num">${st.last.score} / ${st.last.max}</b>` : 'pas encore fait';
    const stc = !st.total ? 'none' : st.done >= st.total ? 'all' : st.done ? 'some' : 'zero';
    return `<button type="button" class="plopt sw-type sw-${stc}" data-act="swtype" data-type="${ty.k}" ${st.total ? '' : 'disabled'}>
      <span class="sw-q num">${ty.q[0] === ty.q[1] ? 'Q' + ty.q[0] : 'Q' + ty.q[0] + '–' + ty.q[1]}</span>
      <span class="sw-tyb"><b>${ty.fr}</b><span class="sw-en" lang="en">${ty.en}</span>
      ${SW_TIME_TXT[ty.k] ? `<span class="sw-tt2">${ICON.clock}${SW_TIME_TXT[ty.k]}</span>` : ''}
      <span class="sw-tst">${stc === 'all' ? ICON.check : ''}${st.total ? `${st.done} / ${st.total} faite${st.done > 1 ? 's' : ''} · ${lastTxt}` : 'aucune tâche pour l\'instant'}</span></span><span class="t-chev">${ICON.chev}</span></button>`;
  }).join('');
  return `<div class="col sw-home">${head}
    ${tabsRow}
    ${hooks('sw')}
    <div class="card sw-sccard"><div class="col" style="gap:2px"><span class="eyebrow">Score estimé ${SW_NAME[sk]}</span><span class="sw-big num">${S.est[sk] != null ? S.est[sk] : '<span class="sw-na">— — —</span>'} <small>/ 200</small></span></div><span class="sw-bank num">${ts.length} tâche${ts.length > 1 ? 's' : ''}<br>dans la banque</span></div>
    ${full}
    <span class="eyebrow t-sect">S'entraîner par type de tâche</span>
    <div class="col" style="gap:10px">${rows}</div>
    <span class="sw-note">${Cloud.sample && S.settings.ai ? 'Ta réponse est corrigée par Claude selon la grille ETS.' : (window.GBOT_SITE ? 'Tu t\'auto-évalues' : 'La correction par Claude n\'est pas disponible ici : tu t\'auto-évalues') + ' avec une grille et une réponse modèle.'} En entraînement, le chrono est un repère. En examen blanc, il est imposé : la réponse se verrouille à la fin du temps.</span>
  </div>`;
};
Object.assign(ACT, {
  swsk: el => { UI.swSk = el.dataset.k; render(); },
  swtype: el => {
    const sk = UI.swSk || 'S'; const list = swTasksOf(sk).filter(x => x.type === el.dataset.type);
    if (el.dataset.type === 'picture') { const g = swPickGroup(list); if (g && g.length > 1) { startTrain(g, { sk, back: 'sw' }); return; } }
    const t = swPick(list);
    if (t) startTrain([t], { sk, back: 'sw' });
  },
  swfull: el => {
    const sk = (el && el.dataset.sk) || UI.swSk || 'S'; UI.swSk = sk; const ps = swPickSet(sk); if (!ps) return;
    startTrain(ps.tasks, { sk, full: true, set: ps.set, back: (el && el.dataset.back) || 'sw' });
  },
  swdaily: () => { const t = swDailyTask(); if (t) startTrain([t], { sk: t.sk, back: 'today' }); }
});

/* ----- Correction ----- */
VIEWS.swres = () => {
  const R = SWR; if (!R) return VIEWS.sw();
  const tot = R.tasks.reduce((s, t) => s + (R.res[t.id] ? R.res[t.id].score : 0), 0), mx = R.tasks.reduce((s, t) => s + swMax(t), 0);
  const nSelf = R.tasks.filter(t => R.res[t.id] && R.res[t.id].by === 'self').length;
  const rows = R.tasks.map(t => {
    const r = R.res[t.id]; const ti = swTypeInfo(t);
    if (!r) return `<div class="sw-rrow sw-rnone"><span class="pill out">${R.skipped && R.skipped.has(t.id) ? 'passée · 0' : 'non faite'}</span><span class="grow"><b>${swQLabel(t)}</b> · ${esc(ti.fr)}</span></div>`;
    const cls = r.score / swMax(t) >= .7 ? 'green' : r.score / swMax(t) >= .45 ? 'amber' : 'red';
    return `<details class="sw-rrow" ${R.tasks.length === 1 ? 'open' : ''}><summary><span class="pill ${cls} num">${r.score} / ${swMax(t)}</span><span class="grow"><b>${swQLabel(t)}</b> · ${esc(ti.fr)}</span><span class="sw-chev" aria-hidden="true">${ICON.chev}</span></summary>
      <div class="col" style="gap:10px;margin-top:10px">${r.ans ? `<div class="doc sw-ans" lang="en"><b lang="fr">Ta réponse</b>\n${esc(r.ans)}</div>` : ''}${swResultBlock(t, r, false)}</div></details>`;
  }).join('');
  const est = R.est ? `<div class="card t-fiche"><span class="eyebrow">Score estimé ${SW_NAME[R.sk]}</span>
      <span class="sw-big num">${R.est.nw} <small>/ 200</small></span>
      <span class="sw-note">Cette épreuve : ${R.est.raw} / 200${R.est.old != null ? ' · ancienne estimation ' + R.est.old + ', lissée avec la nouvelle (60 % / 40 %)' : ''}.${nSelf ? ' ' + nSelf + ' tâche' + (nSelf > 1 ? 's' : '') + ' en auto-évaluation : estimation moins fiable.' : ''}</span></div>`
    : R.full ? `<div class="card dash"><span class="small">Épreuve interrompue : ton score estimé n'est pas modifié.</span></div>` : '';
  const ratio = mx ? tot / mx : 0;
  return `<div class="col sw-resv">
    <div class="sw-rhead"><div class="col" style="gap:4px"><span class="t-kick">${SW_NAME[R.sk].toUpperCase()}${R.full ? ' · ÉPREUVE COMPLÈTE' : ' · ENTRAÎNEMENT'}</span><h1 class="h1">CORRECTION</h1></div>
    <span class="stampx r num ${ratio >= .7 ? 'ok' : ratio >= .45 ? 'ink' : ''}">${tot} / ${mx}</span></div>
    ${est}
    <div class="card"><span class="eyebrow">Tâche par tâche</span><div class="col sw-rows">${rows}</div></div>
    <span class="sw-note" style="text-align:center">Estimation indicative, non officielle. Le chrono n'est qu'un repère.</span>
    <div class="col" style="gap:6px"><button class="btn" data-act="go" data-to="${R.back === 'today' ? 'today' : 'sw'}">${R.back === 'today' ? 'Retour à la mission' : 'Retour à la liste'}</button>${R.back === 'today' ? '<button class="btn line" data-act="go" data-to="sw">Autres tâches</button>' : ''}</div>
  </div>`;
};

/* ----- Tâche du jour (carte pour Today) ----- */
function swDailyTask() {
  const skills = ['S', 'W'].filter(k => S.tests[k] && swTasksOf(k).length);
  if (!skills.length) return null;
  const st = swStore(); const today = dayStr();
  if (st.daily && st.daily.d === today && skills.includes(st.daily.sk)) {
    const t = swTasksOf(st.daily.sk).find(x => x.id === st.daily.id); if (t) return t;
  }
  const prev = st.daily && st.daily.sk;
  const sk = skills.length === 1 ? skills[0] : (prev === 'S' ? 'W' : 'S');
  const t = swPick(swTasksOf(sk)); if (!t) return null;
  st.daily = { d: today, sk, id: t.id }; save();
  return t;
}
function swTodayCardImpl() {
  const t = swDailyTask(); if (!t) return '';
  const ti = swTypeInfo(t); const h = swHist(t.id); const e = h[h.length - 1];
  const doneToday = e && e.d === dayStr();
  const mins = Math.max(1, Math.round(swBench(t) / 60000));
  const lbl = t.sk === 'S' ? 'Speaking' : 'Writing';
  if (doneToday) return `<button type="button" class="mis done sw-mis" data-act="go" data-to="sw" aria-label="Tâche ${lbl} du jour faite, ${e.score} sur ${e.max}. Autres tâches"><span class="dot done">${ICON.check}</span><span class="grow"><b>Tâche ${lbl} · ${esc(ti.fr)}</b><small>Faite · ${e.score} / ${e.max} · autres tâches</small></span><span class="mis-end">FAIT</span></button>`;
  return `<button type="button" class="mis todo sw-mis" data-act="swdaily"><span class="dot todo">${t.sk === 'S' ? ICON.mic : ICON.pen}</span><span class="grow"><b>Tâche ${lbl} · ${esc(ti.fr)}</b><small><span lang="en">${esc(ti.en)}</span> · ${swQLabel(t)} · ~${mins} min</small></span><span class="mis-end">${ICON.chev}</span></button>`;
}
window.swTodayCardImpl = swTodayCardImpl;
window.swTodayCard = swTodayCardImpl;
