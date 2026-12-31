/* ===== Score officiel saisi et rappel quotidien (8.1) =====
   S.official = [{ d, L, R, app }] : scores officiels saisis par l'élève ; app = total estimé par l'application juste avant la saisie.
   Un score officiel vaut mieux que l'estimation : il la recale et réduit son incertitude.
   Erreur de mesure du TOEIC : environ 25 points par section (ETS, guide des scores, 14/01/2025). Un score ancien compte moins, et l'écart possible
   entre l'échelle de l'application et l'échelle officielle, jamais mesuré, est supposé de 80 points par section : un score officiel récent l'emporte donc presque entièrement. */
(function () {
  'use strict';
  const SEM = 25, DRIFT = 12, BIAS = 80;
  const list = () => S.official || (S.official = []);
  const latest = () => list().slice().sort((a, b) => a.d < b.d ? -1 : 1).slice(-1)[0] || null;
  function anchor(o) {
    const vo = SEM * SEM + DRIFT * DRIFT * Math.max(0, daysBetween(o.d, dayStr())) / 30.4; S.sd = S.sd || { L: null, R: null };
    ['L', 'R'].forEach(k => {
      const e = S.est[k], ve = ((S.sd[k] || 110) ** 2) + BIAS * BIAS, w = e == null ? 1 : ve / (ve + vo);
      S.est[k] = e == null ? o[k] : clamp(e * (1 - w) + o[k] * w, 5, 495); S.sd[k] = Math.max(SEM, Math.sqrt(e == null ? vo : vo * ve / (vo + ve)));
    });
  }
  function record(d, L, R) {
    const t = dayStr(), before = totalEst(), A = list(), i = A.findIndex(x => x.d === d);
    /* correction d'une saisie du même jour : on repart de l'estimation d'avant */
    if (i >= 0) { const p = A[i]; if (p.at === t && p.prev) { S.est.L = p.prev[0]; S.est.R = p.prev[1]; S.sd = { L: p.prev[2], R: p.prev[3] }; } A.splice(i, 1); }
    const o = { d, L, R, at: t, app: estMeasured() ? totalEst() : null, prev: [S.est.L, S.est.R, S.sd && S.sd.L, S.sd && S.sd.R] };
    A.push(o); while (A.length > 10) A.shift();
    if (latest() === o) { anchor(o); if (before != null && Math.abs(totalEst() - before) >= 100) S.mix = null; }   /* gros écart : le dosage des missions repart du nouveau niveau */
    if (!S.start) S.start = { d, total: L + R, L, R };
    snapshotHist(); save(); return o;
  }
  const dmy = d => { const x = new Date(d + 'T12:00:00'); return `${x.getDate() === 1 ? '1er' : x.getDate()} ${MOIS[x.getMonth()]} ${x.getFullYear()}`; };
  /* Bloc de la carte « Niveau estimé » (onglet TOEIC) */
  function block() {
    const o = latest(), e = UI.off;
    if (e) return `<div class="col of-form" id="offform"><b>Mon score officiel</b>
      <div class="grid2"><label for="ofL">Listening<input id="ofL" class="field num" type="number" inputmode="numeric" min="5" max="495" step="5" placeholder="5 à 495" value="${esc(e.L)}"></label><label for="ofR">Reading<input id="ofR" class="field num" type="number" inputmode="numeric" min="5" max="495" step="5" placeholder="5 à 495" value="${esc(e.R)}"></label></div>
      <label for="ofD">Date du test<input id="ofD" class="field" type="date" max="${dayStr()}" value="${esc(e.d)}"></label>
      ${e.err ? `<span class="of-err" role="alert">${esc(e.err)}</span>` : ''}
      <div class="grid2"><button type="button" class="btn sm" data-act="offsave">Enregistrer</button><button type="button" class="btn line sm" data-act="offclose">Annuler</button></div></div>`;
    if (!o) return `<div class="of-row"><span class="grow"><b>Tu as un score officiel ?</b><small>Saisis-le : ton niveau sera recalé dessus.</small></span><button type="button" class="btn line sm" data-act="offopen">Saisir</button></div>`;
    const gap = o.app == null ? null : o.L + o.R - o.app;
    return `<div class="of-row"><span class="grow"><b>Score officiel : <span class="num">${o.L + o.R}</span></b><small>Listening ${o.L} · Reading ${o.R} · ${dmy(o.d)}${gap == null ? '' : `<br>L'application estimait ${o.app}${gap ? `, soit ${Math.abs(gap)} points ${gap > 0 ? 'de moins' : 'de plus'}` : ''}.`}</small></span><button type="button" class="btn line sm" data-act="offopen">Nouveau</button></div>`;
  }

  /* ---------- Rappel quotidien : c'est le téléphone qui prévient, sans serveur (site indépendant seulement) ---------- */
  const HOURS = []; for (let m = 330; m <= 1380; m += 30) HOURS.push(pad2(Math.floor(m / 60)) + '-' + pad2(m % 60));
  const isIos = () => /iPhone|iPad|iPod/.test(navigator.userAgent || '') || (/Mac/.test(navigator.platform || '') && navigator.maxTouchPoints > 1);
  const hour = () => (S.rappel && S.rappel.h) || '20-00';
  const say = h => { const [a, b] = h.split('-').map(Number); return `${a} h${b ? ' ' + pad2(b) : ''}`; };
  /* Dans l'application installée sur iPhone, un fichier de calendrier de la même adresse s'ouvrirait dans une page blanche sans retour.
     L'adresse en http est hors de l'application : elle s'ouvre dans une fenêtre de Safari, avec un bouton pour fermer (le site renvoie aussitôt vers https). */
  const icsUrl = h => new URL('rappels/' + h + '.ics', location.href).href.replace(/^https:/, isIos() ? 'http:' : 'https:');
  function googleUrl(h) {
    const now = new Date(), d = '' + now.getFullYear() + pad2(now.getMonth() + 1) + pad2(now.getDate()), t = h.replace('-', '') + '00', [a, b] = h.split('-').map(Number), e = a * 60 + b + 20, end = S.examDate && S.examDate > dayStr() ? S.examDate : GBOT_SITE.fin;
    const q = { action: 'TEMPLATE', text: 'Mission GBOT · 20 minutes', dates: `${d}T${t}/${d}T${pad2(Math.floor(e / 60))}${pad2(e % 60)}00`, recur: `RRULE:FREQ=DAILY;UNTIL=${end.replace(/-/g, '')}T215959Z`, ctz: 'Europe/Paris', details: "Ouvre l'icône GBOT et fais ta mission du jour." };
    return 'https://calendar.google.com/calendar/render?' + Object.keys(q).map(k => k + '=' + encodeURIComponent(q[k])).join('&');
  }
  VIEWS.rappel = () => {
    const h = hour(), ios = isIos(), droid = /Android/i.test(navigator.userAgent || '');
    const g = c => `<a class="btn ${c}" href="${esc(googleUrl(h))}" target="_blank" rel="noopener" data-act="rappelok">Ajouter à Google Agenda</a>`, i = (c, t) => `<a class="btn ${c}" href="${esc(icsUrl(h))}" target="_blank" rel="noopener" data-act="rappelok">${t}</a>`;
    return `<div class="col h-set"><div class="h-bk"><button class="close" data-act="go" data-to="today" aria-label="Retour">${ICON.back}</button><div class="col" style="gap:2px"><span class="eyebrow">Paquetage</span><h1 class="h1">RAPPEL QUOTIDIEN</h1></div></div>
      <div class="card"><label class="h-lab" for="rph"><span>Mon heure</span></label><select id="rph" class="field num" data-onchange="rappelh">${HOURS.map(x => `<option value="${x}" ${x === h ? 'selected' : ''}>${say(x)}</option>`).join('')}</select>
        ${ios ? i('', 'Ajouter à mon calendrier') + g('line sm') : droid ? g('') : g('') + i('line sm', 'Autre calendrier (.ics)')}
        <span class="h-hint">Un rendez-vous de 20 minutes, chaque jour. Après ton examen, supprime-le.</span></div>
      <div class="card"><b>Encore plus simple</b><span class="h-txt">Dis à ${ios ? 'Siri' : 'ton téléphone'} : « Rappelle-moi tous les jours à ${say(h)} de faire ma mission GBOT. »</span></div>
      <span class="h-foot">L'application ne peut pas t'envoyer de notification elle-même : il faudrait un serveur et un compte.</span></div>`;
  };
  TAB_OF.rappel = 'today';
  const bell = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 21h4"/></svg>';
  HOOKS.settings.unshift(() => window.GBOT_SITE ? `<div class="card"><div class="h-ct"><span class="h-ci">${bell}</span><span class="eyebrow">Rappel quotidien</span></div><span class="h-txt">${S.rappel && S.rappel.h && S.rappel.ok ? `Ajouté à ton calendrier : ${say(S.rappel.h)}, chaque jour.` : 'Ton téléphone te prévient à ton heure, chaque jour.'}</span><button class="btn line sm" data-act="go" data-to="rappel">Choisir mon heure</button></div>` : '');
  /* Accueil, une fois la mission finie : proposé une seule fois */
  HOOKS.today.push(() => !window.GBOT_SITE || (S.rappel && (S.rappel.ok || S.rappel.no)) || !(S.mission && S.mission.done) ? '' : `<div class="mis todo rp-mis"><span class="dot todo">${bell.replace(/width="24" height="24"/, 'width="16" height="16"')}</span><span class="grow"><b>Un rappel chaque jour ?</b><small>Choisis ton heure, ton téléphone te prévient.</small></span><span class="rp-act"><button type="button" class="btn sm" data-act="go" data-to="rappel">Choisir</button><button type="button" class="btn ghost" data-act="rappelno">Non merci</button></span></div>`);

  /* ---------- Mode d'emploi : tout ce qu'un élève doit savoir, dans l'application ---------- */
  VIEWS.aide = () => {
    const site = !!window.GBOT_SITE, part = (t, h, open) => `<details class="card ex-more"${open ? ' open' : ''}><summary><b>${t}</b><span class="r-chev" aria-hidden="true">${ICON.chev}</span></summary><div class="col ex-morein ad-in">${h}</div></details>`, p = t => `<p>${t}</p>`;
    const pb = (q, r) => `<div class="ad-pb"><b>${q}</b><span>${r}</span></div>`;
    return `<div class="col h-set"><div class="h-bk"><button class="close" data-act="go" data-to="settings" aria-label="Retour">${ICON.back}</button><div class="col" style="gap:2px"><span class="eyebrow">Paquetage</span><h1 class="h1">MODE D'EMPLOI</h1></div></div>
      ${part('Chaque jour', p("Une mission d'environ 20 minutes : révision, bases, une fiche méthode, puis des questions d'examen. Elle s'adapte à tes réponses.") + p("Tu peux t'arrêter à tout moment : elle reprend au même endroit. La journée change à 4 h du matin."), true)}
      ${part('Un mot inconnu ?', p("Reste appuyé dessus : une note monte du bas de l'écran, avec sa traduction. Si la phrase te bloque encore, touche « Voir la phrase en français ».") + p("Une réponse donnée avec cette aide ne compte pas dans ton niveau estimé. Pendant le test de niveau et les examens blancs, la note ne s'ouvre pas : c'est comme le jour J."))}
      ${part('Le vocabulaire', p("Onglet Révision, dossier « Vocabulaire ». Cherche un mot, en anglais ou en français : le dictionnaire marche sans réseau.") + p("Touche le haut-parleur pour l'entendre, en accent britannique puis américain. Touche le signet pour le garder : il revient en révision, de plus en plus espacé.") + p("Les mots ratés en mission s'ajoutent tout seuls. Un mot réussi peut être gardé aussi : le bouton est dans sa correction."))}
      ${part('Les examens blancs', p("Onglet TOEIC, puis « Examen blanc ». Choisis la durée écrite sur ta convocation : 2 heures ou 1 heure.") + p("Prévois du calme et des écouteurs : l'audio s'enchaîne tout seul. Un examen blanc compte comme mission du jour, et ses erreurs reviennent ensuite."))}
      ${part('Le niveau affiché', p("C'est une estimation de l'application, jamais comparée à de vrais résultats.") + p("Tu as un score officiel ? Saisis-le dans l'onglet TOEIC : l'estimation se recale dessus."))}
      ${part('Speaking et Writing', p("À cocher dans l'onglet TOEIC, sous « Mon objectif ». Tu réponds, puis tu compares avec une grille et une réponse modèle.") + p("Pour parler, utilise le micro de ton clavier, réglé en anglais."))}
      ${part('Musique et introduction', p("Une marche dans les menus, un air plus calme sur la carte. Silence complet pendant les exercices, les tests et les examens.") + p("Le bouton rond en haut de l'écran règle le volume : normal, doux ou coupé.") + p("L'introduction passe à chaque ouverture. « Passer » la ferme. Dans les réglages, tu peux la limiter à une fois par jour ou la supprimer."))}
      ${part('Ma progression', p(`Elle reste sur ton appareil${site ? ', sans compte. Personne d\'autre ne la voit' : ''}.`) + p("Tu changes de téléphone ? Réglages, « Copier mon code de reprise », puis colle-le dans l'application du nouveau.") + (site ? p(`Une fois installée, l'application télécharge les sons et les photos (${GBOT_SITE.mb} Mo, de préférence en wifi). Ensuite, tout marche sans réseau.`) : ''))}
      ${part('Un problème ?', pb('Pas de son', 'Monte le volume pendant la lecture, vérifie tes écouteurs, puis touche « Tester la voix » dans les réglages.') + pb('Pas de musique', "Touche le bouton rond en haut de l'écran. Vérifie aussi que ton téléphone n'est pas en mode silencieux.") + (site ? pb('Ma progression a disparu', "Ouvre l'application par son icône : le navigateur et l'application installée gardent chacun leur progression.") : '') + pb("L'application est bloquée", 'Ferme-la complètement, puis rouvre-la. Ta mission reprend au même endroit.'))}
    </div>`;
  };
  TAB_OF.aide = 'today';
  HOOKS.settings.unshift(() => `<button type="button" class="card ad-open" data-act="go" data-to="aide"><span class="h-ci">${ICON.book}</span><span class="grow"><b>Mode d'emploi</b><small>Mission, examens blancs, sauvegarde, problèmes</small></span><span class="r-chev" aria-hidden="true">${ICON.chev}</span></button>`);

  Object.assign(ACT, {
    offopen: () => { UI.off = { L: '', R: '', d: dayStr() }; render(); const f = $('#ofL'); if (f) f.focus(); },
    offclose: () => { UI.off = null; render(); },
    offsave: () => {
      const L = Number($('#ofL').value), R = Number($('#ofR').value), d = $('#ofD').value, bad = v => !(v >= 5 && v <= 495 && v % 5 === 0);
      const err = bad(L) || bad(R) ? 'Chaque section va de 5 à 495, de 5 en 5.' : !d || d > dayStr() ? 'Indique la date du test, passée ou du jour.' : '';
      if (err) { UI.off = { L: $('#ofL').value, R: $('#ofR').value, d, err }; render(); return; }
      record(d, L, R); UI.off = null; render(); toast('Score officiel enregistré. Ton niveau estimé est recalé.');
    },
    rappelok: () => { S.rappel = { h: hour(), ok: dayStr() }; save(); },
    rappelno: () => { S.rappel = { no: true }; save(); render(); }
  });
  CHANGE.rappelh = el => { S.rappel = { h: el.value }; save(); setTimeout(render, 0); };
  window.officialBlock = block;
  window.GBOTSuivi = { record, latest, anchor, icsUrl, googleUrl, HOURS };
})();
