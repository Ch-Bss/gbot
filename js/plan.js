/* ===== Vague 3 · Programme selon la date d'examen, objectifs de la semaine, rapport à copier =====
   S.plan (réservé à ce module) = { mq: { 'm-p2': 'AAAA-MM-JJ' }  date à laquelle un quiz de fiche a été vu réussi (≥ 2/3),
                                    traps: { 'AAAA-MM-JJ': n }      entraînements ciblés « Piège » terminés ce jour-là,
                                    init: 'AAAA-MM-JJ' }            premier affichage du programme
   Lit : S.examDate, S.days, S.method (seen, quiz), S.drills.days, S.mocks, S.sw.done. */
'use strict';
function planStore() {
  const P = S.plan || (S.plan = {});
  P.mq = P.mq || {}; P.traps = P.traps || {};
  return P;
}
window.planStore = planStore;
function planMethod() { const M = S.method || {}; return { seen: M.seen || {}, quiz: M.quiz || {} }; }
/* Semaine en cours, du lundi au dimanche */
function planWeek(ref = dayStr()) {
  const d = new Date(ref + 'T12:00:00'); const mon = addDays(ref, -((d.getDay() + 6) % 7));
  return [0, 1, 2, 3, 4, 5, 6].map(i => addDays(mon, i));
}
/* Quiz réussis : S.method.quiz n'a pas de date ; on date chaque réussite au premier affichage qui la constate */
function planSyncQuiz() {
  const M = planMethod(), P = planStore(); let ch = false;
  for (const id in M.quiz) {
    if (M.quiz[id] >= 2 && !(id in P.mq)) { P.mq[id] = P.init ? dayStr() : (M.seen[id] || ''); ch = true; }
  }
  if (!P.init) { P.init = dayStr(); ch = true; }
  if (ch) save();
}
function planPhase(dl) {
  if (dl == null) return { k: 'none' };
  if (dl < 0) return { k: 'past' };
  if (dl === 0) return { k: 'day' };
  if (dl <= 14) return { k: 3, name: 'Phase 3 · Sprint', short: 'Sprint', goal: "Conditions d'examen : examens blancs, chrono, et tes pièges en priorité." };
  if (dl <= 42) return { k: 2, name: 'Phase 2 · Méthode et pièges', short: 'Méthode', goal: 'Tu apprends les réflexes de chaque partie et tu chasses tes pièges.' };
  return { k: 1, name: 'Phase 1 · Les bases', short: 'Bases', goal: "Tu prends l'habitude : une mission par jour, le format de chaque partie, l'oreille." };
}
/* Chiffres de la semaine (tout est lu dans l'état, rien n'est saisi à la main) */
function planWeekStats(week) {
  const inW = d => d && week.includes(d);
  const M = planMethod(), P = planStore();
  let sets = 0, q = 0, c = 0, active = 0;
  week.forEach(d => { const x = S.days[d]; if (x) { sets += x.sets || 0; q += x.q || 0; c += x.c || 0; if (x.q) active++; } });
  const dd = (S.drills && S.drills.days) || {};
  const ear = week.filter(d => dd[d] > 0).length, earN = week.reduce((s, d) => s + (dd[d] || 0), 0);
  const read = Object.values(M.seen).filter(inW).length;
  const quizW = Object.keys(P.mq).filter(id => inW(P.mq[id])).length;
  const mastered = Object.keys(M.quiz).filter(id => M.quiz[id] >= 2).length;
  const readAll = Object.keys(M.seen).length;
  const traps = week.reduce((s, d) => s + (P.traps[d] || 0), 0);
  const mocks = (S.mocks || []).filter(m => inW(m.d));
  const sw = S.sw && S.sw.done && !Array.isArray(S.sw) ? Object.values(S.sw.done).reduce((s, h) => s + (h || []).filter(e => inW(e.d)).length, 0) : 0;
  return { sets, q, c, active, ear, earN, read, quizW, mastered, readAll, traps, full: mocks.filter(m => !m.half && m.fmt !== 'msa').length, half: mocks.length, sw };
}
const PLAN_SHEETS = () => (BANK.method || []).length || 11;
/* Objectifs de la semaine selon la phase. have/need, action pour s'y mettre. */
function planGoals(ph, w, dl, week) {
  const today = dayStr();
  /* jours disponibles cette semaine : la semaine de l'examen s'arrête la veille */
  const exIdx = S.examDate ? week.indexOf(S.examDate) : -1;
  const avail = exIdx >= 0 ? exIdx : 7;
  const cap = n => Math.max(1, Math.min(n, avail)), msa = S.examFmt === 'msa';
  const G = [];
  const sets = { 1: 5, 2: 5, 3: 6 }[ph.k];
  G.push({ id: 'sets', l: `${cap(sets)} missions`, h: 'Une par jour, environ 20 minutes.', have: w.sets, need: cap(sets), to: 'today' });
  const allRead = w.readAll >= PLAN_SHEETS(), allMastered = w.mastered >= PLAN_SHEETS();
  if (ph.k === 1) {
    G.push({ id: 'read', l: '2 fiches méthode lues', h: allRead ? 'Tu les as toutes lues : relis celle de ta partie la plus faible.' : "Une fiche = 2 minutes pour comprendre une partie de l'examen.", have: w.read, need: 2, to: 'method' });
    if (!allMastered) G.push({ id: 'quiz', l: "1 quiz de fiche réussi", h: 'Au moins 2 bonnes réponses sur 3 à la fin de la fiche.', have: w.quizW, need: 1, to: 'method' });
    G.push({ id: 'ear', l: "Oreille : 3 jours", h: '5 minutes de paires de sons ou de dictée.', have: w.ear, need: cap(3), to: 'listen' });
  } else if (ph.k === 2) {
    if (!allMastered) G.push({ id: 'quiz', l: '2 quiz de fiche réussis', h: 'Les réflexes de chaque partie : lis la fiche, puis réussis son quiz.', have: w.quizW, need: 2, to: 'method' });
    else G.push({ id: 'read', l: '1 fiche relue', h: 'Toutes tes fiches sont maîtrisées : relis celle de ta partie la plus faible.', have: w.read, need: 1, to: 'method' });
    G.push({ id: 'traps', l: '2 entraînements sur mes pièges', h: '10 questions ciblées sur un type de piège.', have: w.traps, need: 2, to: 'traps' });
    G.push({ id: 'mock', l: msa ? "1 examen blanc d'une heure" : '1 demi-examen blanc', h: `${msa ? 90 : 100} questions en 1 heure, au rythme de l'examen.`, have: w.half, need: 1, to: 'mock' });
    G.push({ id: 'ear', l: 'Oreille : 2 jours', h: '5 minutes de paires de sons ou de dictée.', have: w.ear, need: cap(2), to: 'listen' });
  } else {
    if (dl > 3) G.push(msa ? { id: 'mock', l: `${cap(2)} examen${cap(2) > 1 ? 's' : ''} blanc${cap(2) > 1 ? 's' : ''} d'une heure`, h: "90 questions : l'entraînement le plus proche du jour J.", have: w.half, need: cap(2), to: 'mock' }
      : { id: 'mock', l: '1 examen blanc complet', h: "200 questions en 2 heures : l'entraînement le plus proche du jour J.", have: w.full, need: 1, to: 'mock' });
    G.push({ id: 'traps', l: '2 entraînements sur mes pièges', h: 'Tes pièges en priorité : ce sont les points les plus rapides à gagner.', have: w.traps, need: 2, to: 'traps' });
    G.push({ id: 'ear', l: 'Oreille : 3 jours', h: "5 minutes pour garder l'oreille chaude.", have: w.ear, need: cap(3), to: 'listen' });
  }
  if (S.tests.S || S.tests.W) {
    const n = { 1: 1, 2: 2, 3: 2 }[ph.k];
    G.push({ id: 'sw', l: `${n} tâche${n > 1 ? 's' : ''} ${S.tests.S && S.tests.W ? 'Speaking ou Writing' : S.tests.S ? 'Speaking' : 'Writing'}`, h: 'Une tâche corrigée selon la grille ETS.', have: w.sw, need: n, to: 'sw' });
  }
  G.forEach(g => { g.done = g.have >= g.need; });
  return G;
}
function planState() {
  planSyncQuiz();
  const dl = daysLeft(); const ph = planPhase(dl); const week = planWeek();
  const w = planWeekStats(week);
  const goals = ph.k >= 1 ? planGoals(ph, w, dl, week) : [];
  return { dl, ph, week, w, goals, done: goals.filter(g => g.done).length };
}
const planDay = (s, m) => { const d = new Date(s + 'T12:00:00'); return d.getDate() + (d.getDate() === 1 ? 'er' : '') + (m ? ' ' + MOIS[d.getMonth()] : ''); };
const planRange = week => { const same = week[0].slice(5, 7) === week[6].slice(5, 7); return `${planDay(week[0], !same)} au ${planDay(week[6], true)}`; };

/* ===== Rapport de la semaine (texte à coller dans le groupe de la promo) ===== */
function planReport() {
  const st = planState(); const w = st.w;
  const est = totalEst();
  const L = [];
  L.push('SAVING PRIVATE GBOT · rapport du front');
  L.push(`Semaine du ${planRange(st.week)}${st.dl != null && st.dl > 0 ? ` · J−${st.dl} avant le TOEIC` : st.dl === 0 ? ' · jour J' : ''}`);
  L.push(`Missions : ${w.sets}${w.q ? ` · ${w.q} questions · ${Math.round(w.c / w.q * 100)} % de bonnes réponses` : ' · aucune question cette semaine'}`);
  if (est != null) {
    if (estMeasured()) {
      L.push(`Niveau estimé : ${estRange()}`);
    }
  }
  L.push(`Fiches méthode : ${w.read} lue${w.read > 1 ? 's' : ''} cette semaine · ${w.mastered} / ${PLAN_SHEETS()} maîtrisée${w.mastered > 1 ? 's' : ''}`);
  L.push(`Oreille : ${w.ear} jour${w.ear > 1 ? 's' : ''}${w.earN ? ` · ${w.earN} exercice${w.earN > 1 ? 's' : ''}` : ''}`);
  if (w.half) L.push(`Examen blanc : ${(S.mocks || []).filter(m => st.week.includes(m.d)).map(m => (m.fmt === 'msa' ? '1 h ' : m.half ? 'demi ' : 'complet ') + m.total).join(' · ')}`);
  if (st.goals.length) L.push(`Objectifs de la semaine : ${st.done} / ${st.goals.length}`);
  if (window.trapStats) { const t = trapStats().top[0]; if (t) L.push(`Piège n°1 à abattre : ${TRAP_INFO[t.code].l.toLowerCase()}`); }
  const allDone = st.goals.length && st.done === st.goals.length;
  L.push(allDone ? 'Mission de la semaine accomplie. Aucun GBOT ne sera laissé derrière.'
    : !w.q ? 'Silence radio cette semaine. Je reviens au front demain.'
    : w.active >= 5 ? 'Le soldat tient la ligne. Aucun GBOT ne sera laissé derrière.'
    : 'Je progresse, une mission après l\'autre. Aucun GBOT ne sera laissé derrière.');
  return L.join('\n');
}

/* ===== Carte programme (onglet TOEIC) ===== */
const plI = (name, px, sw) => { let s = String(ICON[name] || '').replace(/width="\d+" height="\d+"/, `width="${px}" height="${px}"`); if (sw) s = s.replace(/stroke-width="[\d.]+"/, `stroke-width="${sw}"`); return s; };
function planDateInput(id) {
  return `<input id="${id}" type="date" class="field pl-date" value="${esc(S.examDate)}" min="${dayStr()}" data-onchange="examdate" aria-label="Date de ma session TOEIC">`;
}
/* Les 3 phases en lignes de mission : passée (faite), en cours (encre), à venir (pointillés) */
function planTrack(ph, dl) {
  const steps = [[1, 'Les bases', 'plus de 6 semaines avant'], [2, 'Méthode et pièges', '6 à 3 semaines avant'], [3, 'Sprint', 'les 2 dernières semaines']];
  return `<div class="pl-track">${steps.map(([k, l, d]) => {
    const st = k < ph.k ? 'done' : k === ph.k ? 'now' : 'todo';
    return `<div class="mis ${st} pl-ph"><span class="dot ${st === 'done' ? 'done' : st === 'todo' ? 'todo' : ''}">${st === 'done' ? plI('check', 15, 3) : k}</span><span class="grow"><b>Phase ${k} · ${l}</b><small>${d}</small></span><span class="mis-end">${st === 'done' ? 'FAIT' : st === 'now' ? 'EN COURS' : ''}</span></div>`;
  }).join('')}</div>`;
}
function planGoalRow(g) {
  const action = g.done ? '' : g.act ? `data-act="${g.act}"` : `data-act="plango" data-to="${g.to}"`;
  return `<button type="button" class="mis ${g.done ? 'done' : 'todo'} pl-goal" ${action} ${g.done ? 'aria-disabled="true"' : ''}>
    <span class="dot ${g.done ? 'done' : 'todo'}" aria-hidden="true">${g.done ? plI('check', 15, 3) : ''}</span>
    <span class="grow"><b>${esc(g.l)}</b><small>${esc(g.h)}</small></span>
    <span class="mis-end num">${Math.min(g.have, g.need)} / ${g.need}${g.done ? '<span class="sr"> · fait</span>' : ''}</span>
  </button>`;
}
function planReportBlock() {
  const fb = UI.planReport;
  return `<div class="pl-report">
    <button class="btn line sm" data-act="plancopy">Copier mon rapport de la semaine</button>
    <span class="pl-hint">Un texte court à coller dans le groupe WhatsApp de la promo.</span>
    ${fb ? `<textarea class="field pl-rep" id="plrep" readonly aria-label="Mon rapport de la semaine">${esc(fb)}</textarea><span class="pl-hint">Le texte est sélectionné : copie-le (appui long, puis Copier).</span>` : ''}
  </div>`;
}
const planHead = (eyebrow, title, right) => `<div class="pl-head"><span class="dot ms-ico pl-ico">${plI('flag', 18)}</span><span class="col grow" style="gap:0;min-width:0"><span class="eyebrow">${eyebrow}</span><span class="ms-card-t">${title}</span></span>${right || ''}</div>`;
function planCard() {
  const st = planState(); const { ph, dl } = st;
  if (ph.k === 'none') {
    return `<div class="card pl-card" id="plan">
      ${planHead('Mon programme', 'Quand passes-tu le TOEIC ?')}
      <span class="pl-p">Donne la date de ta session : tu auras un programme en 3 phases et des objectifs chaque semaine, cochés tout seuls.</span>
      ${planDateInput('plandate')}
      ${fmtCard()}
      <button class="btn ghost" data-act="plan8">Pas encore de date ? Viser dans 8 semaines</button>
    </div>`;
  }
  if (ph.k === 'past') {
    return `<div class="card pl-card" id="plan">
      ${planHead('Mon programme', 'Session passée')}
      <span class="pl-p">Ta session du <b>${planDay(S.examDate, true)}</b> est passée. Bravo pour le travail fait. Si tu repasses le TOEIC, indique la nouvelle date.</span>
      ${planDateInput('plandate')}
      <button class="btn line sm" data-act="offgo">Saisir mon score officiel</button>
      ${planReportBlock()}
    </div>`;
  }
  if (ph.k === 'day') {
    return `<div class="card pl-card pl-dday" id="plan">
      <span class="ms-st ko pl-jj">Jour J</span>
      <span class="h2">C'est aujourd'hui. Tu es prêt.</span>
      <ul class="pl-list"><li>Pièce d'identité et convocation dans le sac.</li><li>Arrive 30 minutes en avance.</li><li>Part 2 : retiens le premier mot de la question.</li><li>Reading : ne reste pas bloqué, avance et reviens.</li></ul>
      <span class="pl-p b">Aucun GBOT ne sera laissé derrière.</span>
    </div>`;
  }
  const tip = ph.k === 3 && dl <= 3 ? `<div class="pl-tip">Derniers jours : une mission légère par jour, relis tes pièges, dors bien. Pas de nouvel examen blanc.</div>` : '';
  const all = st.done === st.goals.length;
  return `<div class="card pl-card" id="plan">
    ${planHead(`Mon programme · J−${dl}`, esc(ph.name), `<span class="ms-st ${all ? 'ok' : 'read'} num">${all ? plI('check', 14, 3) : ''}${st.done} / ${st.goals.length}</span>`)}
    <span class="pl-p">${esc(ph.goal)}</span>
    ${S.examFmt ? '' : fmtCard()}
    ${planTrack(ph, dl)}
    ${tip}
    <div class="col" style="gap:8px"><span class="eyebrow pl-wk">Objectifs · semaine du ${planRange(st.week)}</span>
      <div class="pl-goals">${st.goals.map(planGoalRow).join('')}</div>
      <span class="pl-hint">Cochés tout seuls à partir de ce que tu fais dans l'app. Remise à zéro chaque lundi.</span></div>
    ${planReportBlock()}
  </div>`;
}
/* Le programme passe avant « Mes 3 pièges » (traps.js est chargé avant ce fichier) */
/* Onglet TOEIC : une ligne « Mon programme » ; le programme complet a son écran (VIEWS.plan) */
HOOKS.toeicTop.unshift(() => {
  const st = planState(); const { ph, dl } = st;
  const o = { act: 'plangoto', ico: plI('flag', 20) };
  if (ph.k === 'none') return tRow({ ...o, title: 'Mon programme', sub: 'Fixe la date de ton TOEIC', end: '<span class="t2-warn">À FIXER</span>' });
  if (ph.k === 'past') return tRow({ ...o, title: 'Mon programme', sub: 'Session passée · indique la nouvelle date si tu repasses' });
  if (ph.k === 'day') return tRow({ ...o, title: 'Jour J', sub: "C'est aujourd'hui : bonne chance, soldat." });
  const all = st.goals.length && st.done === st.goals.length;
  return tRow({ ...o, cls: all ? 't2-done' : '', title: `Programme · J−${dl}`, sub: `${esc(ph.name)} · objectifs de la semaine`, end: `<span class="num">${st.done}/${st.goals.length}</span>` });
});
VIEWS.plan = () => `<div class="col pl-view">
  <div class="row pl-top"><button class="close" data-act="go" data-to="toeic" aria-label="Retour à l'onglet TOEIC">${ICON.back}</button><span class="eyebrow">Dossier TOEIC</span></div>
  <h1 class="h1">MON PROGRAMME</h1>
  ${planCard()}
</div>`;
TAB_OF.plan = 'toeic';
/* Today : une ligne de mission « Programme » */
HOOKS.today.push(() => {
  const st = planState(); const { ph, dl } = st;
  if (ph.k === 'none') return `<button type="button" class="mis todo pl-mis" data-act="plangoto"><span class="dot todo">${plI('flag', 16)}</span><span class="grow"><b>Mon programme · choisir ma date</b><small>Indique la date de ton TOEIC pour avoir tes objectifs de la semaine · 1 min</small></span><span class="mis-end" aria-hidden="true">${plI('chev', 18, 2.4)}</span></button>`;
  if (ph.k === 'past') return '';
  if (ph.k === 'day') return `<div class="mis now pl-mis"><span class="dot">${plI('flag', 16)}</span><span class="grow"><b>Jour J · bonne chance, soldat.</b><small>Pièce d'identité, convocation, 30 minutes d'avance.</small></span></div>`;
  const all = st.goals.length && st.done === st.goals.length;
  return `<button type="button" class="mis ${all ? 'done' : 'todo'} pl-mis" data-act="plangoto">
    <span class="dot ${all ? 'done' : 'todo'}">${all ? plI('check', 15, 3) : plI('flag', 16)}</span>
    <span class="grow"><b>Programme · J−${dl} avant le TOEIC</b><small>${esc(ph.name)} · ${st.done} / ${st.goals.length} objectifs cette semaine</small></span>
    <span class="mis-end num">${all ? 'FAIT' : st.done + '/' + st.goals.length}</span></button>`;
});
Object.assign(ACT, {
  plango: el => {
    const to = el.dataset.to;
    if (!VIEWS[to]) { toast('Cet écran arrive bientôt.'); return; }
    if (to === 'mock' && window.startMock) { startMock(); return; }
    if (to === 'method') UI.mlistFrom = 'plan';   /* « Retour » revient au programme */
    go(to);
  },
  plangoto: () => go('plan'),
  offgo: () => { UI.off = { L: '', R: '', d: S.examDate && S.examDate <= dayStr() ? S.examDate : dayStr() }; go('toeic'); const f = $('#offform'); if (f) f.scrollIntoView({ block: 'center' }); },
  plan8: () => { S.examDate = addDays(dayStr(), 56); save(); render(); toast('Date cible fixée dans 8 semaines. Tu peux la changer à tout moment.'); },
  plancopy: () => {
    const txt = planReport();
    const fallback = () => { UI.planReport = txt; render(); const t = $('#plrep'); if (t) { t.focus(); t.select(); try { t.setSelectionRange(0, txt.length); } catch (e) { } } };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => { UI.planReport = null; toast('Rapport copié. Colle-le dans le groupe de la promo.'); }, fallback);
        return;
      }
    } catch (e) { }
    fallback();
  }
});
