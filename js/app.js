/* ===== Navigation, écrans principaux, événements ===== */
/* Application installée sur iPhone : iOS 26 estompe une trentaine de points sous la barre d'état ; tout commence un peu plus bas (--haut, index.html) */
if (navigator.standalone === true) document.documentElement.classList.add('ios-app');
const UI = { screen: 'opening', anim: true, confirmReset: false, revFilter: 'all', word: null, wq: '', city: null };
const TABS = [['today', 'Mission', 'tMission'], ['review', 'Révision', 'tReview'], ['travel', 'Voyage', 'tTravel'], ['toeic', 'TOEIC', 'tToeic']];
const TAB_OF = { today: 'today', settings: 'today', review: 'review', words: 'review', travel: 'travel', city: 'travel', passport: 'travel', toeic: 'toeic' };
const VIEWS = {}, AFTER = {};   /* AFTER[écran] : ce qui se branche une fois l'écran affiché (carte du voyage) */
/* Points d'accroche des modules (vague 3) : chaque module pousse des fonctions qui renvoient du HTML.
   today (écran Today, sous le set), toeicTop (onglet TOEIC, sous « Écart à combler »), toeicBottom (bas de l'onglet TOEIC),
   settings (Réglages), expl (fn(qid) : sous la correction d'une question), sw (accueil Speaking/Writing). */
const HOOKS = window.HOOKS = window.HOOKS || {};
['today', 'toeicTop', 'toeicBottom', 'settings', 'expl', 'sw'].forEach(k => { HOOKS[k] = HOOKS[k] || []; });
function hooks(name, ...args) { return (HOOKS[name] || []).map(f => { try { return f(...args) || ''; } catch (e) { console.error('hook', name, e); return ''; } }).join(''); }
function go(screen, opts) {
  UI.screen = screen; if (opts) Object.assign(UI, opts);
  if (TAB_OF[screen] && screen !== 'settings') { try { history.replaceState(null, '', '#' + screen); } catch (e) { } }
  render(); window.scrollTo(0, 0);
}
/* Mode nuit : S.settings.theme = 'auto' (suit le téléphone), 'light' (non) ou 'dark' (oui) */
function applyTheme() {
  const t = (S.settings && S.settings.theme) || 'auto'; const r = document.documentElement;
  if (t === 'auto') { if (r.hasAttribute('data-theme')) r.removeAttribute('data-theme'); }
  else if (r.dataset.theme !== t) r.dataset.theme = t;
  /* Barre d'état du téléphone : la couleur du carton, même quand le mode est imposé ici (l'introduction pose la sienne) */
  if (!(window.Intro && Intro.ouverte)) document.querySelectorAll('meta[name=theme-color]').forEach((m, i) => { const c = (t === 'auto' ? i : t === 'dark') ? '#1B1912' : '#DFCDA6'; if (m.content !== c) m.content = c; });
}
/* Typographie française : jamais « : » ou « ? » seul en début de ligne sur un petit écran */
function nbspIn(root) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) if (/ [:;?!»%]|« /.test(n.data) && n.parentNode.nodeName !== 'TEXTAREA') n.data = n.data.replace(/ ([:;?!»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
}
/* Filet (8.6.2) : un écran qui n'a plus de quoi s'afficher (série finie entre-temps) ou qui échoue ramène à la mission ; l'élève ne reste jamais devant un bouton mort */
function contenu() {
  if (!VIEWS[UI.screen] || ((UI.screen === 'run' || UI.screen === 'summary') && !RUN)) UI.screen = 'today';
  const essaie = () => { try { return VIEWS[UI.screen](); } catch (e) { console.error('écran ' + UI.screen, e); return null; } };
  let h = essaie(); if (h != null) return h;
  UI.screen = 'today'; h = essaie(); if (h != null) return h;
  S.mission = S.today = null; h = essaie(); if (h != null) return h;      /* mission du jour abîmée : elle est refaite */
  return '<div class="col"><div class="card"><p class="stem">Un souci empêche l\'affichage. Ferme l\'application, puis rouvre-la. Ta progression est gardée.</p><button class="btn" data-act="go" data-to="settings">Ouvrir les réglages</button></div></div>';
}
function render() {
  applyTheme();
  const app = $('#app'), h = contenu();
  app.className = TAB_OF[UI.screen] ? '' : 'full';
  app.innerHTML = h; nbspIn(app);
  const nav = $('#tabs');
  if (TAB_OF[UI.screen]) {
    nav.hidden = false;
    nav.innerHTML = '<div>' + TABS.map(([k, t, ic]) => `<button type="button" data-act="go" data-to="${k}" ${TAB_OF[UI.screen] === k ? 'aria-current="page"' : ''}>${ICON[ic]}<span>${t}</span></button>`).join('') + '</div>';
  } else nav.hidden = true;
  if (UI.screen === 'run') renderAudioBtn();
  UI.anim = false;
  if (window.Carte && UI.screen !== 'travel') Carte.range(UI.screen !== 'city');
  if (AFTER[UI.screen]) { try { AFTER[UI.screen](); } catch (e) { console.error(e); } }
  if (window.marques) marques();
  if (window.ambiance) ambiance();
}
setInterval(() => { const c = $('#clock'); if (c && RUN && !RUN.done) c.textContent = RUN.clock ? RUN.clock() : fmtClock(Date.now() - RUN.t0) + ' · indicatif'; const c2 = $('#swclock'); if (c2 && window.SW && SW.t0 && !SW.full) c2.textContent = fmtClock(Date.now() - SW.t0) + ' · indicatif'; }, 1000);

function dayNum() { return daysBetween(S.created, dayStr()) + 1; }
function streak() {
  let n = 0, d = dayStr();
  if (!(S.days[d] && S.days[d].sets)) d = addDays(d, -1);
  while (S.days[d] && S.days[d].sets) { n++; d = addDays(d, -1); }
  return n;
}

/* L'ouverture (VIEWS.opening) et l'ordre de mission (VIEWS.today) sont dans js/mission.js */
function hDateTag(n) { const d = nowDay(); return (JOURS[d.getDay()] + ' ' + d.getDate() + ' ' + MOIS_COURT[d.getMonth()]).toUpperCase() + ' · JOUR ' + n; }
function swTodayCard() { return window.swTodayCardImpl ? swTodayCardImpl() : ''; }

/* ===== Réglages et sauvegarde ===== */
VIEWS.settings = () => {
  return `<div class="col h-set">
    <div class="h-bk"><button class="close" data-act="go" data-to="today" aria-label="Retour">${ICON.back}</button><div class="col" style="gap:2px"><span class="eyebrow">Paquetage</span><h1 class="h1">RÉGLAGES</h1></div></div>
    <div class="card">
      <div class="h-ct"><span class="h-ci"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg></span><span class="eyebrow">Mode nuit</span></div>
      <div class="h-seg" role="group" aria-label="Mode nuit">${[['light', 'Non'], ['dark', 'Oui'], ['auto', 'Auto']].map(([k, l]) => `<button type="button" class="chip ${(S.settings.theme || 'auto') === k ? 'on' : ''}" data-act="theme" data-k="${k}" aria-pressed="${(S.settings.theme || 'auto') === k}">${(S.settings.theme || 'auto') === k ? ICON.check : ''}${l}</button>`).join('')}</div>
      <span class="h-hint">Auto : suit le réglage clair ou sombre de ton téléphone.</span>
    </div>
    ${window.Son ? Son.reglages() : ''}
    <div class="card">
      <div class="h-ct"><span class="h-ci">${ICON.speaker}</span><span class="eyebrow">Voix anglaise</span></div>
      <label class="h-lab" for="rate"><span>Vitesse de lecture</span><b class="num" id="ratev">${ratePct()} %</b></label>
      <input id="rate" class="h-range" type="range" min="0.6" max="1.2" step="0.05" value="${S.settings.rate}" data-change="rate">
      <span class="h-hint">100 % : la vitesse naturelle des enregistrements, celle de l'examen.</span>
      <span class="h-lab"><span>Accent</span></span>
      <div class="h-seg" role="group" aria-label="Accent">${[['mix', 'UK et US'], ['uk', 'UK'], ['us', 'US']].map(([k, l]) => `<button type="button" class="chip ${S.settings.accent === k ? 'on' : ''}" data-act="accent" data-k="${k}" aria-pressed="${S.settings.accent === k}">${S.settings.accent === k ? ICON.check : ''}<span>${l}</span></button>`).join('')}</div>
      <button class="btn line sm" data-act="testvoice">${ICON.play} Tester la voix</button>
      <span class="h-hint">Les questions utilisent des voix enregistrées. ${(() => { const n = Voice.list.filter(v => /^en/i.test(v.lang)).length; return n ? 'Les mots courants aussi. Les mots rares et les villes utilisent la voix anglaise de ton appareil.' : "Les mots courants aussi. Aucune voix anglaise n'est installée sur cet appareil : les mots rares et les villes restent muets."; })()}</span>
    </div>
    <div class="card">
      <div class="h-ct"><span class="h-ci">${ICON.book}</span><span class="eyebrow">Sauvegarde de ta progression</span></div>
      <span class="h-txt">${Cloud.status === 'cloud' ? 'Ta progression est enregistrée dans ton espace personnel de l\'application (visible de toi seul) et sur cet appareil.' : 'Ta progression est enregistrée sur cet appareil. Pour la retrouver ailleurs, copie ton code de reprise.'}</span>
      <button class="btn line sm" data-act="copycode">Copier mon code de reprise</button>
      ${UI.codeOut ? `<textarea class="field h-code" id="codeout" readonly aria-label="Mon code de reprise" style="min-height:90px">${esc(UI.codeOut)}</textarea>` : ''}
      <span class="h-hint">Garde-le dans tes notes ou envoie-le-toi par message : il remet ta progression sur un autre appareil.</span>
      <hr class="rule">
      <label class="h-lab" for="codein"><span>J'ai un code de reprise</span></label>
      <textarea class="field h-code" id="codein" placeholder="Colle ici ton code GBOT…" style="min-height:70px"></textarea>
      <button class="btn line sm" data-act="importcode">Reprendre ma progression</button>
    </div>
    <div class="card h-danger">
      <div class="h-ct"><span class="h-ci">${ICON.retry}</span><span class="eyebrow">Recommencer à zéro</span></div>
      ${UI.confirmReset ? `<span class="h-txt"><strong>Attention :</strong> toute ta progression sera effacée sur cet appareil et dans ton espace. Confirmer ?</span><div class="grid2"><button class="btn sm red" data-act="reset">Tout effacer</button><button class="btn line sm" data-act="noreset">Annuler</button></div>` : `<button class="btn line sm h-del" data-act="askreset">Effacer ma progression</button>`}
    </div>
    ${window.installPossible && installPossible() ? `<div class="card"><div class="h-ct"><span class="h-ci">${ICON.flag}</span><span class="eyebrow">Installer l'application</span></div><span class="h-txt">Une icône sur ton appareil, sans réseau, avec ta progression gardée.</span><button class="btn line sm" data-act="go" data-to="install">Voir comment faire</button></div>` : ''}
    ${hooks('settings')}
    <details class="card ex-more"><summary><b>Crédits</b><span class="r-chev" aria-hidden="true">${ICON.chev}</span></summary><div class="col ex-morein ad-in">
      <p>Film de l'introduction : <a href="https://commons.wikimedia.org/wiki/File:D-Day_1944_Office_of_War_Information.webm" target="_blank" rel="noopener">« D-Day »</a>, actualités United News, 1944, Archives nationales des États-Unis, domaine public. Poste de radio : photo de Daderot, CC0.</p>
      <p>Villes : photos de Wikimedia Commons, recadrées et vieillies ; l'auteur et la licence sont sous chaque photo.</p>
      <p>Carte : Natural Earth, côtes GSHHG. Musiques originales, avec les instruments de VSCO 2 Community Edition et VCSL (Versilian Studios, CC0).</p>
      <p>Exercices : photos de Pexels. Voix de synthèse : Kokoro.</p>
      <p>Caractères de machine à écrire : d'après <a href="https://github.com/ctrlcctrlv/TT2020" target="_blank" rel="noopener">TT2020</a>, de Fredrick R. Brennan, licence SIL OFL 1.1. Papiers, intercalaires et planchette : calculés en 3D pour l'application.</p>
      <p>Dictionnaire : d'après le <a href="https://fr.wiktionary.org/" target="_blank" rel="noopener">Wiktionnaire</a> et <a href="https://en.wiktionary.org/" target="_blank" rel="noopener">Wiktionary</a> (leurs contributeurs), extraits par kaikki.org, Langle et Vuizur, puis triés, abrégés et corrigés. Ces données restent sous licence <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.fr" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Une partie des traductions a été rédigée ou classée par une IA. Phonétique du dictionnaire : misaki.</p></div></details>
    <span class="h-foot">Version ${APP_VERSION}. Contenu original, au format de l'examen.<br>TOEIC® est une marque déposée d'ETS. Cette application n'est ni approuvée ni soutenue par ETS.</span>
  </div>`;
};

/* Écrans des étapes suivantes (remplacés par leurs modules) */
const soon = (title, step) => () => `<div class="col"><h1 class="h1">${title}</h1><div class="card"><span class="small">Cet écran arrive à l'étape ${step} du chantier.</span></div></div>`;
VIEWS.review = VIEWS.review || soon('Review · Révision', 4);
VIEWS.words = VIEWS.words || soon('Words · Dictionnaire', 4);
VIEWS.travel = VIEWS.travel || soon('Travel · Voyage', 5);
VIEWS.toeic = VIEWS.toeic || soon('TOEIC · Objectif', 3);
VIEWS.run = viewRun;
VIEWS.summary = viewSummary;

/* ===== Actions ===== */
const ACT = {
  go: el => go(el.dataset.to),
  enter: () => go('today'),
  express: () => { if (window.startExpress) startExpress(); else go('today'); },
  placement: () => { if (window.startPlacement) startPlacement(); },
  reviewtoday: () => { const T = S.today; RUN = { mode: 'today', title: 'Mission du jour', qids: T.qids, idx: T.qids.length, ans: T.ans, ms: T.ms, done: true, back: 'today', retry: T.retry, summaryExtra: window.todayExtra }; go('summary'); },
  bonusset: () => { const secs = ['L', 'R'].filter(s => S.tests[s]); startRun({ mode: 'practice', title: '10 questions de plus', qids: buildSet(10, secs), K: 10, back: 'today' }); },
  play: () => { if (AUDIO_STATE.playing) { Voice.stop(); AUDIO_STATE.playing = false; renderAudioBtn(); } else playUnit(curQid()); },
  pick: el => {
    const k = Number(el.dataset.k);
    if (RUN.feedback) { answer(k); render(); }
    else { RUN.sel = k; render(); }
  },
  validate: () => { if (RUN.sel == null) return; answer(RUN.sel); nextQ(); },
  /* Parts 3 et 4 : en entraînement, la correction s'affiche dès que toutes les questions ont une réponse */
  gpick: el => {
    RUN.gsel = RUN.gsel || {}; RUN.gsel[el.dataset.q] = Number(el.dataset.k);
    const ids = groupIds(Q[curQid()].u);
    if (RUN.feedback && ids.every(id => RUN.gsel[id] != null)) answerGroup(); else render();
  },
  gvalidate: () => answerGroup(),
  gstart: () => startGroupAudio(),
  skip: () => { answer(-1); if (RUN.feedback) render(); else nextQ(); },
  next: () => nextQ(),
  quit: () => { Voice.stop(); const b = RUN && RUN.back || 'today'; if (RUN && RUN.onQuit) RUN.onQuit(RUN); RUN = null; go(b); },
  accent: el => { S.settings.accent = el.dataset.k; save(); render(); },
  theme: el => { S.settings.theme = el.dataset.k; save(); render(); },
  testvoice: () => Voice.play([{ text: 'Good morning. The shuttle to the conference centre leaves at nine fifteen.', lang: 'en-GB' }, { text: 'Thanks. Could you tell me where I can buy a ticket?', lang: 'en-US' }]),
  copycode: () => {
    packCode().then(txt => {
      const show = m => { UI.codeOut = txt; if (UI.screen === 'settings') render(); const t = $('#codeout'); if (t) { t.focus(); t.select(); } toast(m); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(() => toast('Code de reprise copié.'), () => show('Sélectionne le code et copie-le.'));
      else show('Sélectionne le code et copie-le.');
    }, () => toast("Le code n'a pas pu être créé. Réessaie."));
  },
  importcode: () => {
    const v = $('#codein').value; if (!v.trim()) { toast('Colle ton code dans la case.'); return; }
    importCode(v).then(() => { UI.codeOut = ''; toast('Progression retrouvée.'); go('today'); }, e => toast(e && e.message === 'navigateur' ? 'Ce navigateur est trop ancien pour lire ce code. Mets-le à jour.' : "Ce code n'est pas complet. Copie-le en entier, du début GBOT jusqu'à la fin."));
  },
  askreset: () => { UI.confirmReset = true; render(); },
  noreset: () => { UI.confirmReset = false; render(); },
  reset: () => { S = freshState(); UI.confirmReset = false; save(); RUN = null; go('opening'); }
};
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el || el.disabled) return;
  const f = ACT[el.dataset.act]; if (f) { if (!el.href) e.preventDefault(); f(el, e); }
});
document.addEventListener('input', e => {
  const el = e.target;
  if (el.dataset.change === 'rate') { S.settings.rate = Number(el.value); const v = $('#ratev'); if (v) v.textContent = ratePct() + ' %'; save(); }
  if (el.dataset.input && window.INPUT && INPUT[el.dataset.input]) INPUT[el.dataset.input](el, e);
});
document.addEventListener('change', e => { const el = e.target; if (el.dataset.onchange && window.CHANGE && CHANGE[el.dataset.onchange]) CHANGE[el.dataset.onchange](el, e); });
window.addEventListener('hashchange', () => { const h = location.hash.slice(1); if (TAB_OF[h] && UI.screen !== h && UI.screen !== 'run') go(h); });
