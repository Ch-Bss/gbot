/* ===== Vocabulaire : le dossier « Vocabulaire » de Révision (recherche, mots recherchés, mes mots), les fiches TOEIC par thème, la fiche d'un mot =====
   Données et voix : dico.js. Un mot enregistré devient une carte de révision : « v:mot » pour nos fiches TOEIC, « v:~mot » pour le dictionnaire (copie dans S.dict). */
(function () {
  'use strict';
  const LIMIT = 50, JOUR = 10, RECENTS = 30, MINE = 'mine', cle = Dico.cle;   /* JOUR : mots enregistrés qui commencent leur révision le même jour, au plus */
  const thName = k => (BANK.themes[k] && BANK.themes[k].fr) || k;
  const nu = w => String(w || '').replace(/^to /, '');
  const milliers = n => String(n).replace(/(\d)(\d{3})$/, '$1\u00a0$2');   /* 1 360 */
  Object.assign(ICON, {
    signet: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M6.500 3.500h11v17l-5.500-4.500-5.500 4.500z"/></svg>',
    signetp: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M6.500 3.500h11v17l-5.500-4.500-5.500 4.500z"/></svg>'
  });

  /* ---------- Nos fiches TOEIC ---------- */
  const AUSSI = { 'v:deadline': 'délai,' };   /* autres mots français qui doivent mener à une fiche */
  const IDX = { src: null, n: -1, arr: [], themes: {}, par: new Map() };
  /* Mots du dictionnaire enregistrés par l'élève : rebranchés dans la banque pour la révision, jamais proposés en mission (ai) */
  function dictSync() {
    const d = S && S.dict; if (!d || typeof d !== 'object') return;
    for (const id in d) {
      if (BANK.vocabIdx[id]) continue;
      const v = d[id]; if (!v || !v.w || !v.fr) continue;
      const o = Object.assign({}, v, { id, th: MINE, ai: true, freq: 0 }); BANK.vocab.push(o); BANK.vocabIdx[id] = o;
    }
  }
  window.dictSync = dictSync;
  function index() {
    if (IDX.src === BANK.vocab && IDX.n) return IDX;
    IDX.src = BANK.vocab; IDX.themes = {}; IDX.par = new Map();
    IDX.arr = BANK.vocab.filter(v => !v.ai).map(v => {
      const bare = cle(nu(v.w)), t = v.th || '_'; (IDX.themes[t] = IDX.themes[t] || []).push(v); if (!IDX.par.has(bare)) IDX.par.set(bare, []); IDX.par.get(bare).push(v);
      return { v, w: cle(v.w), bare, fr: cle(v.fr), segs: ((AUSSI[v.id] || '') + v.fr.replace(/\([^)]*\)/g, '')).split(/[,;\/]/).map(cle).filter(Boolean) };
    }).sort((a, b) => (b.v.freq || 0) - (a.v.freq || 0));
    IDX.n = IDX.arr.length;
    for (const k in IDX.themes) IDX.themes[k].sort((a, b) => (b.freq || 0) - (a.freq || 0) || (a.w < b.w ? -1 : 1));
    return IDX;
  }
  /* Fiches qui répondent à la recherche : le mot même, puis les débuts de mot, puis le reste */
  function fichesDe(q) {
    let k = cle(q).replace(/^to (?=.)/, ''); if (!k) return [];
    const f = k.replace(/^(?:l|d|le|la|les|un|une|des|du) (?=.)/, ''), B = [[], [], [], [], []];
    for (const e of index().arr) {
      const b = e.bare === k ? 0 : e.segs.includes(f) ? 1 : e.bare.startsWith(k) ? 2 : e.segs.some(s => s.startsWith(f)) ? 3 : k.length > 2 && ((' ' + e.w).indexOf(' ' + k) >= 0 || (' ' + e.fr).indexOf(' ' + f) >= 0) ? 4 : -1;
      if (b >= 0) B[b].push(e.v);
    }
    return Object.assign(B[0].concat(B[1], B[2], B[3], B[4]).slice(0, LIMIT), { exact: B[0].length + B[1].length });
  }
  /* Ce que le dictionnaire ajoute à une de nos fiches : les sens qu'elle ne donne pas déjà */
  function autresSens(f, v) { const deja = new Set(v.fr.replace(/\([^)]*\)/g, '').split(/[,;]/).map(cle)); return f.s.filter(s => s.p !== 'z' && !s.t.replace(/\([^)]*\)/g, '').split(/[,;]/).some(x => deja.has(cle(x)))); }
  const NATDE = { 'n.': 'n', 'v.': 'v', 'adj.': 'a', 'adv.': 'r' };
  /* La fiche TOEIC d'un mot du dictionnaire, si nous en avons une (même nature d'abord) */
  function ficheToeic(w, p) { const L = index().par.get(cle(w)); return L ? L.find(v => NATDE[v.pos] === p) || (p ? null : L[0]) || L[0] : null; }

  /* ---------- Mes mots : enregistrer, retirer ---------- */
  const garde = id => (S.deck || []).indexOf(id) >= 0;
  const idMot = (w, p) => { const t = ficheToeic(w, p); return t && (!p || !NATDE[t.pos] || NATDE[t.pos] === p) ? t.id : 'v:~' + w; };
  function premierJour() {
    const n = {}; for (const id of S.deck || []) { const s = S.srs[id]; if (s && s.u && !s.n) n[s.due] = (n[s.due] || 0) + 1; }
    let d = dayStr(); while ((n[d] || 0) >= JOUR) d = addDays(d, 1); return d;
  }
  function enregistre(id, p, q, vu) {   /* p, q : nature affichée et mot cherché ; vu : traduction de la note (mot.js) ; la carte garde le sens que l'élève avait sous les yeux */
    if (!BANK.vocabIdx[id]) {
      const w = id.slice(3), f = Dico.anglais(w); if (!f) return false; if (!f.s.some(s => s.p === p)) p = f.s[0].p;
      const [uk, us] = Dico.phon(f, p), t = vu || Dico.bref(Dico.sensDe(f, p, q), 3); if (!S.dict || typeof S.dict !== 'object') S.dict = {};
      S.dict[id] = { w: f.w, pos: Dico.NAT[p] || '', p, fr: t.length > 120 ? t.slice(0, 118) + '…' : t, ipa_uk: uk, ipa_us: us === uk ? undefined : us }; dictSync();
    }
    const d = premierJour(); GBOTReview.addCards([id]); const s = S.srs[id]; s.u = 1; if (!s.n) s.due = d; save(); return true;
  }
  function retire(id) { S.deck = (S.deck || []).filter(x => x !== id); if (S.srs[id]) delete S.srs[id].u; if (S.dict && S.dict[id]) { delete S.dict[id]; const i = BANK.vocab.indexOf(BANK.vocabIdx[id]); if (i >= 0) BANK.vocab.splice(i, 1); delete BANK.vocabIdx[id]; } save(); }

  /* ---------- Mots recherchés récemment : simple mémoire, jamais révisée ---------- */
  function note(o) {   /* o : { k: 'e' (mot anglais) ou 'f' (mot français), w, p, t } */
    if (!o || !o.w) return; const L = Array.isArray(S.rech) ? S.rech : [];
    S.rech = [{ k: o.k, w: o.w, p: o.p || '', t: String(o.t || '').slice(0, 90) }].concat(L.filter(x => x.w !== o.w || x.k !== o.k)).slice(0, RECENTS); save();
  }
  const noteE = w => { const v = ficheToeic(w), f = Dico.pret && Dico.anglais(w); note(v ? { k: 'e', w: nu(v.w), p: v.pos, t: v.fr } : f ? { k: 'e', w: f.w, p: Dico.NAT[f.s[0].p], t: Dico.bref(f) } : null); };

  /* ---------- Écoute : UK puis US, à chaque toucher ---------- */
  const SUIV = new Map();
  const accent = w => S.settings.accent === 'us' ? 'en-US' : S.settings.accent === 'uk' ? 'en-GB' : SUIV.get(w) || 'en-GB';
  function dis(w, lang, p, fini) { return Voice.play([{ text: w, lang, pos: p || undefined, mot: true }], fini); }
  function ecoute(el) {
    const w = el.dataset.w, lang = accent(w); document.querySelectorAll('.vo-son.on').forEach(b => b.classList.remove('on')); el.classList.add('on');
    dis(w, lang, el.dataset.p, () => { el.classList.remove('on'); });
    if (S.settings.accent !== 'uk' && S.settings.accent !== 'us') { const n = lang === 'en-US' ? 'en-GB' : 'en-US'; SUIV.set(w, n); const s = el.querySelector('small'); setTimeout(() => { if (s) s.textContent = n === 'en-US' ? 'US' : 'UK'; el.setAttribute('aria-label', 'Écouter ' + w + ', accent ' + (n === 'en-US' ? 'américain' : 'britannique')); }, 350); }
  }
  const boutonSon = (w, p) => { const us = accent(w) === 'en-US'; return `<button type="button" class="vo-son" data-act="voSon" data-w="${esc(w)}" data-p="${p || ''}" aria-label="Écouter ${esc(w)}, accent ${us ? 'américain' : 'britannique'}">${ICON.speaker}<small aria-hidden="true">${us ? 'US' : 'UK'}</small></button>`; };
  const boutonSignet = (id, p, q, vu) => { const on = garde(id); return `<button type="button" class="vo-sig ${on ? 'on' : ''}" data-act="voGarde" data-id="${esc(id)}" data-p="${p || ''}" data-q="${esc(q || '')}"${vu ? ` data-t="${esc(vu)}"` : ''} aria-pressed="${on}" aria-label="${on ? 'Retirer de mes mots' : 'Enregistrer dans mes mots'}">${on ? ICON.signetp : ICON.signet}</button>`; };

  /* ---------- Lignes de résultat ---------- */
  /* Un mot anglais : écouter, ouvrir la fiche, enregistrer */
  function ligne(o) { return `<div class="vo-row">${boutonSon(o.w, o.p)}<button type="button" class="vo-txt" data-act="voOuvre" data-id="${esc(o.id)}" data-w="${esc(o.w)}" data-p="${o.p || ''}"><span class="wd-rw"><b lang="en">${esc(o.aff || o.w)}</b>${o.pos ? ` <span class="wd-pos">${esc(o.pos)}</span>` : ''}</span><span class="wd-fr">${esc(o.fr)}</span>${o.plus ? `<span class="wd-pos vo-plus">${o.plus}</span>` : ''}</button>${boutonSignet(o.id, o.p, o.q)}</div>`; }
  const ligneToeic = v => ligne({ id: v.id, w: nu(v.w), aff: v.w, p: NATDE[v.pos], pos: v.pos, fr: v.fr });
  function ligneDico(f, plus, p, q) { p = p || f.s[0].p; return ligne({ id: idMot(f.w, p), w: f.w, p, pos: Dico.NAT[p], fr: Dico.bref(Dico.sensDe(f, p, q)), plus: plus ? esc(plus) : '', q }); }
  /* Un mot français à préciser : relance la recherche */
  const ligneFr = (w, pos, t) => `<button type="button" class="vo-row vo-fr" data-act="voMot" data-w="${esc(w)}"><span class="vo-txt"><span class="wd-rw"><b>${esc(w)}</b>${pos ? ` <span class="wd-pos">${esc(pos)}</span>` : ''}</span><span class="wd-fr" lang="en">${esc(t)}</span></span>${ICON.chev}</button>`;
  const groupe = (titre, L, plus) => L.length ? `<div class="vo-h"><b>${titre}</b></div><div class="card wd-list">${L.join('')}</div>${plus || ''}` : '';
  const traduit = f => { const p = f.s[0].p; return f.s.filter(s => s.p === p).slice(0, 2).map(s => s.t.replace(/\s*\([^)]*\)/g, '')).join(' ; ').slice(0, 90); };

  /* « délai » en anglais : les traductions du dictionnaire, complétées par les mots courants dont c'est un des premiers sens (« candidat » : applicant).
     Une de nos fiches a le dernier mot : « delay » y est « retard », il ne répond donc pas à « délai ». */
  function enAnglais(q, f, vus) {
    const T = f ? Dico.traductions(f) : [], deja = new Set(T.map(t => cle(t.e.w))), nats = f && new Set(f.s.map(s => s.p)), k = cle(q), kf = f ? cle(f.w) : k, C = [];
    for (const x of Dico.inverses(q).concat(kf !== k ? Dico.inverses(f.w) : [])) {
      const w = cle(x.e.w); if (deja.has(w) || (f && (x.e.f < 30 || x.i > 1 || x.i + x.j > 2 || !nats.has(x.p)))) continue;
      const v = (index().par.get(w) || []).find(v => NATDE[v.pos] === x.p); if (v && ![k, kf].some(m => (' ' + cle(v.fr) + ' ').includes(' ' + m + ' '))) continue;
      deja.add(w); C.push({ e: x.e, p: x.p, note: '' });
    }
    const rare = T.filter((t, i) => i && t.e.f < 27), tout = T.filter(t => !rare.includes(t)).concat(C.slice(0, f ? 4 : 8), rare), L = tout.filter(t => !vus.has(cle(t.e.w))).slice(0, 6);
    return { L, suite: !!tout.length && tout[0] !== L[0], tout };
  }

  /* ---------- Résultats ---------- */
  function resultats() {
    const q = UI.vq || '', T = fichesDe(q), R = Dico.cherche(q), n = UI.vmax || 6; let h = '';
    const seul = !(R.en.length + R.formes.length + R.fr.length) && enAnglais(q, null, new Set()).tout.length > 0;   /* absent du français → anglais, mais traduction d'un mot anglais */
    const exact = R.en.length + R.formes.length + R.fr.length + (seul ? 1 : 0), nt = UI.vtoeic ? LIMIT : exact ? Math.max(1, Math.min(3, T.exact || 1)) : 4, vus = new Set();
    let gT = ''; if (T.length) { const L = T.slice(0, nt), r = T.length - nt; L.forEach(v => vus.add(cle(nu(v.w)))); gT = groupe(L.length > 1 ? 'Fiches TOEIC' : 'Fiche TOEIC', L.map(ligneToeic), r > 0 ? `<button type="button" class="vo-suite" data-act="voToeic">${r > 1 ? `Voir ${r} autres fiches` : 'Voir une autre fiche'}</button>` : ''); }
    const avant = T.exact || !exact; if (avant) h = gT;   /* nos fiches d'abord quand elles répondent exactement, sinon après le dictionnaire */
    if (!Dico.pret) {
      if (!avant) h = gT;
      if (Dico.panne) return h + `<div class="card dash vo-info"><span class="small">Le dictionnaire n'a pas pu s'ouvrir. Vérifie ta connexion, puis réessaie.</span><button type="button" class="btn line sm" data-act="voCharge">Réessayer</button></div>`;
      return h + `<div class="card dash vo-info"><span class="small muted" role="status">Ouverture du dictionnaire…</span></div>`;
    }
    /* même mot qu'une de nos fiches affichées : seulement les sens qu'elle n'a pas */
    const memes = [], an = R.en.filter(f => { const v = vus.has(cle(f.w)) && ficheToeic(f.w, f.s[0].p); if (!v) return true; const s = autresSens(f, v); if (s.length) memes.push(ligneDico(Object.assign({}, f, { s }))); return false; }).map(f => ligneDico(f)).concat(R.formes.map(f => ligneDico(f, `« ${q.trim()} » : ${Dico.forme(cle(q), f.w)} de ${f.w}`)));
    let fr = '';
    R.fr.slice(0, 3).forEach(f => {
      const { L, suite, tout } = enAnglais(q, f, vus); L.forEach(t => vus.add(cle(t.e.w)));
      fr += L.length ? groupe(`« ${esc(f.w)} » en anglais${suite ? ' : autres sens' : ''}`, L.map(t => ligneDico(t.e, t.note, t.p, f.w))) : tout.length ? '' : groupe('Français → anglais', [ligneFr(f.w, Dico.NAT[f.s[0].p], traduit(f)).replace('data-act="voMot"', 'disabled')]);
    });
    if (seul) { const { L, suite } = enAnglais(q, null, vus); L.forEach(t => vus.add(cle(t.e.w))); fr = groupe(`« ${esc(q.trim())} » en anglais${suite ? ' : autres sens' : ''}`, L.map(t => ligneDico(t.e, '', t.p, q))); }
    h += groupe('Autres sens · dictionnaire', memes) + groupe('Anglais → français', an) + fr + (avant ? '' : gT);
    const enD = R.enD.filter(f => !vus.has(cle(f.w)) || !T.length), frD = R.frD, plus = (L, k) => L.length > n ? `<button type="button" class="vo-suite" data-act="voPlus">Afficher plus</button>` : '';
    const gE = groupe(exact ? 'Mots anglais voisins' : 'Mots anglais', enD.slice(0, n).map(f => ligneDico(f)), plus(enD)), gF = groupe(exact ? 'Mots français voisins' : 'Mots français', frD.slice(0, n).map(f => ligneFr(f.w, Dico.NAT[f.s[0].p], traduit(f))), plus(frD));
    h += frD.length && (!enD.length || frD[0].f > enD[0].f + 3 || (R.fr.length && !R.en.length)) ? gF + gE : gE + gF;
    if (h) return h;
    const M = Dico.morceaux(cle(q)), P = M.length ? M : R.proches;
    return `<div class="card dash wd-none"><span class="stampx flat ink">Introuvable</span><span class="small">« ${esc(q.trim().slice(0, 40))} » n'est ni dans nos fiches ni dans le dictionnaire.${M.length ? ' Essaie :' : P.length ? ' Tu cherchais peut-être :' : ' Vérifie l\'orthographe.'}</span>${P.length ? `<div class="vo-puces">${P.map(p => `<button type="button" class="vo-puce" data-act="voMot" data-w="${esc(p.w)}">${esc(p.w)}</button>`).join('')}</div>` : ''}</div>`;
  }
  /* Un résultat exact resté à l'écran entre dans les mots recherchés */
  let minuterie = null;
  function retiens() {
    const q = UI.vq || ''; if (!cle(q)) return; const T = fichesDe(q), k = cle(q).replace(/^to (?=.)/, ''), v = T.find(x => cle(nu(x.w)) === k), R = Dico.cherche(q);
    if (v) noteE(nu(v.w)); else if (R.en.length) noteE(R.en[0].w); else if (R.formes.length) noteE(R.formes[0].w); else { const f = R.fr[0], L = Dico.pret ? enAnglais(q, f || null, new Set()).tout : []; if (f || L.length) note({ k: 'f', w: f ? f.w : q.trim(), p: f ? Dico.NAT[f.s[0].p] : '', t: L.slice(0, 3).map(t => t.e.w).join(', ') || traduit(f) }); }
  }

  /* ---------- Le dossier ---------- */
  const champ = () => `<div class="wd-search vo-search"><label class="wd-sbox"><span class="wd-sico">${ICON.eSearch || ''}</span><input class="field" type="search" id="vq" data-input="vq" value="${esc(UI.vq || '')}" placeholder="Un mot, anglais ou français" aria-label="Chercher un mot, en anglais ou en français" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="search"></label><button type="button" class="vo-x" data-act="voVide" aria-label="Effacer la recherche" ${UI.vq ? '' : 'hidden'}>${ICON.cross}</button></div>`;
  function recents() {
    const L = Array.isArray(S.rech) ? S.rech : []; if (!L.length) return ''; const n = UI.vrec ? RECENTS : 2;
    return `<div class="vo-h"><b>Recherchés récemment</b>${L.length > 2 ? `<button type="button" data-act="voRecents">${UI.vrec ? 'Réduire' : 'Tout voir'}</button>` : ''}</div><div class="card wd-list">${L.slice(0, n).map(o => { if (o.k === 'f') return ligneFr(o.w, o.p, o.t); const id = idMot(o.w), v = BANK.vocabIdx[id]; return ligne({ id, w: o.w, pos: o.p, fr: v ? v.fr : o.t }); }).join('')}</div>`;
  }
  /* mots : cartes de vocabulaire de la révision, déjà triées ({ id, t, s, p, due, weak }) */
  function mesMots(mots, tuile) {
    const moi = mots.filter(o => o.s.u), mis = mots.filter(o => o.s.r || !o.s.u), f = UI.vf === 'moi' && moi.length ? 'moi' : UI.vf === 'mis' && mis.length ? 'mis' : '', L = f === 'moi' ? moi : f === 'mis' ? mis : mots, max = UI.revMax || 60;
    const puce = (k, l, n) => `<button type="button" class="vo-chip ${f === k ? 'on' : ''}" data-act="voFiltre" data-k="${k}" aria-pressed="${f === k}">${l} <span class="num">${n}</span></button>`;
    return `<div class="vo-h"><b>Mes mots</b></div>${mots.length ? `${moi.length && mis.length ? `<div class="vo-chips" role="group" aria-label="Filtrer mes mots">${puce('', 'Tous', mots.length)}${puce('moi', 'Enregistrés', moi.length)}${puce('mis', 'Ratés en mission', mis.length)}</div>` : ''}<div class="rv-grid">${L.slice(0, max).map(tuile).join('')}</div>${L.length > max ? `<button type="button" class="btn line sm" data-act="rvMore">Afficher plus (${L.length - max})</button>` : ''}` : `<div class="card dash vo-info"><span class="small muted">Touche ${ICON.signet} à côté d'un mot : il est gardé ici et revient en révision. Les mots ratés en mission arrivent ici aussi.</span></div>`}`;
  }
  const liens = () => `<button type="button" class="vo-lien" data-act="voThemes"><span>Nos <span class="num">${milliers(index().n)}</span> fiches TOEIC par thème</span>${ICON.chev}</button>`;
  function corps() { return norme() ? resultats() : recents() + mesMots(UI.vmots || [], UI.vtuile || (() => '')) + liens(); }
  const norme = () => !!cle(UI.vq || '');
  function dossier(mots, tuile) {
    UI.vmots = mots; UI.vtuile = tuile; if (!Dico.pret && !Dico.panne) Dico.charge().then(refais, refais);
    return champ() + `<div id="vocorps" class="col vo-corps">${corps()}</div>`;
  }
  function refais() { if (UI.screen !== 'review') return; const b = document.getElementById('vocorps'); if (b) { b.innerHTML = corps(); if (window.nbspIn) nbspIn(b); } const x = document.querySelector('.vo-x'), h = document.querySelector('.rv-home'); if (x) x.hidden = !UI.vq; if (h) h.classList.toggle('vo-cherche', norme()); }
  /* Pendant la frappe, le champ se place en haut de l'écran, et la liste juste dessous : le clavier laisse alors voir plusieurs résultats */
  function monte() {
    const f = document.querySelector('.rv-sheetw'); if (!f) return; const haut = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--haut')) || 0, y = Math.max(0, Math.round(f.getBoundingClientRect().top + window.scrollY - haut + 2));
    if (Math.abs(window.scrollY - y) > 3) window.scrollTo(0, y);
  }
  function cherche(q) { const a = norme(); UI.vq = q; UI.vmax = 6; UI.vtoeic = false; clearTimeout(minuterie); refais(); if (norme()) { monte(); minuterie = setTimeout(retiens, 1600); } if (a !== norme() && window.ambiance) ambiance(); }   /* silence pendant une recherche */

  /* ---------- Fiches TOEIC par thème ---------- */
  const star = on => `<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="${on ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>`;
  const stars = f => `<span class="wd-stars" role="img" aria-label="Fréquence TOEIC ${f || 0} sur 3">${[1, 2, 3].map(i => star(i <= (f || 0))).join('')}</span>`;
  function themes() {
    const bank = index(), titre = (t, s, act) => `<div class="e-bar"><button class="close" data-act="${act}" aria-label="Retour">${ICON.back}</button><div class="col grow" style="gap:0"><strong class="e-bar-t">${t}</strong><span class="e-bar-s">${s}</span></div></div>`;
    if (UI.wtheme && bank.themes[UI.wtheme]) {
      const L = bank.themes[UI.wtheme], max = UI.wmax || LIMIT;
      return titre(esc(thName(UI.wtheme)), `${L.length} FICHES`, 'wdThemeBack') + `<div class="card wd-list">${L.slice(0, max).map(ligneToeic).join('')}</div>${L.length > max ? `<button type="button" class="btn line sm" data-act="wdMore">Afficher plus (${L.length - max})</button>` : ''}`;
    }
    const keys = Object.keys(bank.themes).sort((a, b) => thName(a).localeCompare(thName(b), 'fr'));
    return titre('Nos fiches TOEIC', `${milliers(bank.n)} MOTS PAR THÈME`, 'wdFin') + `<div class="wd-themes">${keys.map(k => `<button type="button" class="wd-theme" data-act="wdTheme" data-th="${esc(k)}"><span class="wd-tn">${esc(thName(k))}</span><span class="wd-tc num">${bank.themes[k].length} mots</span></button>`).join('')}</div>`;
  }

  /* ---------- Fiche d'un mot ---------- */
  const boutonLire = (w, p, lang, ph) => `<button type="button" class="wd-play" data-act="voLire" data-w="${esc(w)}" data-p="${p || ''}" data-lang="${lang}" aria-label="Écouter en accent ${lang === 'en-GB' ? 'britannique' : 'américain'}">${ICON.speaker}<span><b>Écouter ${lang === 'en-GB' ? 'UK' : 'US'}</b><span class="wd-ipa">${esc(ph || '')}</span></span></button>`;
  const lire = (w, p, uk, us) => `<div class="wd-say">${boutonLire(w, p, 'en-GB', uk)}${boutonLire(w, p, 'en-US', us || uk)}</div>${Dico.enregistres && !Dico.son(w, 'en-GB', p) && !Dico.son(w, 'en-US', p) ? '<span class="xs muted">Ce mot est lu par la voix de ton téléphone.</span>' : ''}`;
  const pied = (id, p) => garde(id) ? `<div class="wd-inrev"><span class="stampx ok">Dans mes mots</span><button type="button" class="btn line vo-btn" data-act="voGarde" data-id="${esc(id)}" data-tout="1">${ICON.signetp}Retirer de mes mots</button></div>` : `<button type="button" class="btn vo-btn" data-act="voGarde" data-id="${esc(id)}" data-p="${p || ''}" data-tout="1">${ICON.signet}Enregistrer dans mes mots</button>`;
  /* Petit bouton, dans la correction d'un mot en mission : l'élève garde ce qu'il veut retenir */
  const bouton = id => `<button type="button" class="vo-lien vo-garde ${garde(id) ? 'on' : ''}" data-act="voGarde" data-id="${esc(id)}" data-tout="1" aria-pressed="${garde(id)}"><span>${garde(id) ? 'Dans mes mots' : 'Garder dans mes mots'}</span>${garde(id) ? ICON.signetp : ICON.signet}</button>`;
  function exemple(w) {   /* une phrase de nos fiches où le mot apparaît, avec sa traduction */
    const f = window.GBOTMission && GBOTMission.inText; if (!f || w.length < 3) return ''; const v = index().arr.map(e => e.v).find(v => v.ex && v.exfr && f(w, v.ex.toLowerCase()));
    return v ? `<div class="wd-ex"><span class="eyebrow">Exemple</span><div class="wd-exen" lang="en">${esc(v.ex)}</div><div class="wd-exfr">${esc(v.exfr)}</div></div>` : '';
  }
  function expressions(w) {
    if (!Dico.pret || w.indexOf(' ') > 0) return ''; const L = Dico.expressions(w, 8);
    return L.length ? `<div class="col" style="gap:6px"><span class="eyebrow">Expressions</span><div class="vo-puces">${L.map(f => `<button type="button" class="vo-puce" lang="en" data-act="voFiche" data-w="${esc(f.w)}">${esc(f.w)}</button>`).join('')}</div></div>` : '';
  }
  function parNature(f, p0) {
    const G = []; f.s.forEach(s => { if (s.p === 'z') return; let g = G.find(x => x.p === s.p); if (!g) G.push(g = { p: s.p, L: [] }); g.L.push(s.t); }); const db = Dico.doubles(f.w); if (p0) G.sort((a, b) => (b.p === p0) - (a.p === p0));
    return G.map((g, n) => `<div class="vo-nat"><div class="vo-nath"><span class="eyebrow">${Dico.NATL[g.p]}</span>${db && db[g.p] ? `<span class="vo-db">${boutonSon(f.w, g.p)}<span class="wd-ipa">${esc(db[g.p][accent(f.w) === 'en-US' ? 1 : 0])}</span></span>` : ''}</div><ol class="${g.L.length > 1 ? '' : 'un'}">${g.L.map((t, i) => `<li${i || n ? '' : ' class="prem"'}>${esc(t)}</li>`).join('')}</ol></div>`).join('');
  }
  const FREQ = f => f >= 50 ? 'Très courant' : f >= 40 ? 'Courant' : f >= 30 ? 'Assez courant' : 'Rare';
  function irreg(w) { const x = Dico.irr(w); return x ? `<div class="vo-irr"><span class="eyebrow">Verbe irrégulier</span><span lang="en"><b>${esc(w)}</b> · ${esc(x[0].replace(/\//g, ' ou '))} · ${esc(x[1].replace(/\//g, ' ou '))}</span></div>` : ''; }
  /* Mot du dictionnaire */
  function ficheDico(f, p0) {   /* p0 : nature choisie par l'élève, montrée d'abord */
    const p = p0 && f.s.some(s => s.p === p0) ? p0 : f.s[0].p, [uk, us] = Dico.phon(f, p), nats = [...new Set(f.s.map(s => s.p))].filter(x => x !== 'z'), z = f.s.find(s => s.p === 'z');
    return `<div class="card wd-sheet"><div class="wd-top"><span class="eyebrow navy">Dictionnaire</span><span class="wd-pos">${f.f && !/[ -]/.test(f.w) ? FREQ(f.f) : ''}</span></div>
      <h2 class="wd-w" lang="en">${esc(f.w)}</h2><div class="row wrap" style="gap:6px">${nats.map(n => `<span class="pill navy">${Dico.NAT[n]}</span>`).join('')}</div>
      ${lire(f.w, p, uk, us)}<hr class="rule">${parNature(f, p)}${z ? `<span class="small muted">${esc(z.t[0].toUpperCase() + z.t.slice(1))}.</span>` : ''}${nats.includes('v') ? irreg(f.w) : ''}${exemple(f.w)}${expressions(f.w)}${pied('v:~' + f.w, p)}</div>`;
  }
  /* Fiche TOEIC cartonnée ; un mot enregistré depuis le dictionnaire reprend la fiche du dictionnaire */
  function wordSheet(v) {
    if (v.ai) { if (Dico.pret) { const f = Dico.anglais(v.w); if (f && f.w === v.w) return ficheDico(f, v.p); } else if (!Dico.panne) Dico.charge().then(render, () => { }); }
    const us = v.ipa_us || v.ipa_uk, w = nu(v.w), p = NATDE[v.pos] || v.p, flag = window.eFlagCard || ((l, h) => `<div class="card"><b>${l}</b> ${h}</div>`), fa = window.eStripTrap ? window.eStripTrap(v.fa) : v.fa;
    const f = !v.ai && Dico.pret ? Dico.anglais(w) : null, autres = f ? autresSens(f, v).slice(0, 5) : [];
    if (!v.ai && !Dico.pret && !Dico.panne) Dico.charge().then(() => { if (UI.word === v.id || UI.revCard === v.id) render(); }, () => { });
    return `<div class="card wd-sheet">
      <div class="wd-top"><span class="eyebrow navy">${v.ai ? 'Dictionnaire' : 'Fiche TOEIC' + (v.lvl ? ' · niveau ' + esc(v.lvl) : '')}</span>${v.ai ? '' : `<span class="wd-freq">${stars(v.freq)}<span>Fréquence TOEIC</span></span>`}</div>
      <h2 class="wd-w" lang="en">${esc(v.w)}</h2>
      <div class="row wrap" style="gap:6px">${v.pos ? `<span class="pill navy">${esc(v.pos)}</span>` : ''}${v.th && !v.ai ? `<span class="pill out">${esc(thName(v.th))}</span>` : ''}</div>
      ${lire(w, p, v.ipa_uk, us)}
      <hr class="rule">
      <div class="col" style="gap:2px"><span class="eyebrow">Traduction</span><div class="wd-tr">${esc(v.fr)}</div></div>
      ${v.ex ? `<div class="wd-ex"><span class="eyebrow">Exemple</span><div class="wd-exen" lang="en">${esc(v.ex)}</div>${v.exfr ? `<div class="wd-exfr">${esc(v.exfr)}</div>` : ''}</div>` : ''}
      ${v.fa ? flag('Piège', esc(fa)) : ''}
      ${v.col && v.col.length ? `<div class="col" style="gap:4px"><span class="eyebrow">Collocations · s'emploie avec</span><ul class="wd-col" lang="en">${v.col.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>` : ''}
      ${v.fam && v.fam.length ? `<div class="col" style="gap:6px"><span class="eyebrow">Famille de mots</span><div class="row wrap" style="gap:6px">${v.fam.map(c => `<span class="wd-fam" lang="en">${esc(c)}</span>`).join('')}</div></div>` : ''}
      ${p === 'v' ? irreg(w) : ''}
      ${autres.length ? `<div class="vo-nat"><span class="eyebrow">Autres sens · dictionnaire</span><ol class="${autres.length > 1 ? '' : 'un'}">${autres.map(s => `<li>${s.p !== p ? `<span class="wd-pos">${Dico.NAT[s.p]}</span> ` : ''}${esc(s.t)}</li>`).join('')}</ol></div>` : ''}
      ${pied(v.id)}</div>`;
  }
  window.wordSheet = wordSheet;

  VIEWS.words = () => {
    dictSync(); const v = UI.word && BANK.vocabIdx[UI.word], f = !v && UI.dmot && Dico.pret ? Dico.anglais(UI.dmot) : null;
    if (v || f) return `<div class="col wd-page"><div class="e-bar"><button class="close" data-act="wdBack" aria-label="Retour">${ICON.back}</button><div class="col grow" style="gap:0"><strong class="e-bar-t">Vocabulaire</strong><span class="e-bar-s">${v && !v.ai ? 'FICHE TOEIC' + (v.th ? ' · ' + esc(thName(v.th)).toUpperCase() : '') : 'DICTIONNAIRE'}</span></div></div>${v ? wordSheet(v) : ficheDico(f, UI.dnat)}</div>`;
    return `<div class="col wd-page">${themes()}</div>`;
  };
  const ouvre = (id, w, p) => { UI.wpile = (UI.wpile || []).concat({ s: UI.screen, w: UI.word, d: UI.dmot, p: UI.dnat, y: window.scrollY }).slice(-12); const v = BANK.vocabIdx[id]; noteE(w || (v && nu(v.w))); go('words', { word: v ? id : null, dmot: v ? null : w, dnat: v ? null : p || null }); };

  /* ---------- Actions ---------- */
  window.INPUT = window.INPUT || {};
  INPUT.vq = el => cherche(el.value);
  document.addEventListener('focusin', e => { if (e.target && e.target.id === 'vq') { const h = document.querySelector('.rv-home'); if (h) h.classList.add('vo-saisie'); setTimeout(monte, 60); } });
  document.addEventListener('focusout', e => { if (e.target && e.target.id === 'vq') setTimeout(() => { const h = document.querySelector('.rv-home'); if (h && (document.activeElement || {}).id !== 'vq') h.classList.remove('vo-saisie'); }, 250); });
  document.addEventListener('keydown', e => { if (e.target && e.target.id === 'vq' && e.key === 'Enter') { e.preventDefault(); e.target.blur(); clearTimeout(minuterie); retiens(); } });
  Object.assign(ACT, {
    voSon: el => { ecoute(el); if (norme() && UI.screen === 'review') noteE(el.dataset.w); },
    voLire: el => dis(el.dataset.w, el.dataset.lang, el.dataset.p),
    voOuvre: el => ouvre(el.dataset.id, el.dataset.w, el.dataset.p),
    voFiche: el => { const w = el.dataset.w; ouvre(idMot(w), w); },
    voMot: el => { const w = el.dataset.w, i = document.getElementById('vq'); if (i) i.value = w; cherche(w); },
    voGarde: el => {
      const id = el.dataset.id, on = garde(id); if (on) retire(id); else if (!enregistre(id, el.dataset.p, el.dataset.q, el.dataset.t)) return; toast(on ? 'Retiré de tes mots.' : 'Enregistré dans tes mots.');
      if (!on && norme() && UI.screen === 'review') noteE(nu(BANK.vocabIdx[id].w));
      if (el.dataset.tout) { if (on && !BANK.vocabIdx[id] && UI.word === id) { UI.word = null; UI.dmot = id.slice(3); } if (on && UI.screen === 'revdetail') { go('review'); return; } const y = window.scrollY; render(); window.scrollTo(0, y); return; }
      document.querySelectorAll('.vo-sig').forEach(b => { if (b.dataset.id === id) b.outerHTML = boutonSignet(id, b.dataset.p, b.dataset.q, b.dataset.t); });
      if (UI.screen === 'review' && !norme()) { const y = window.scrollY; render(); window.scrollTo(0, y); }
    },
    voVide: () => { retiens(); clearTimeout(minuterie); UI.vq = ''; render(); const i = document.getElementById('vq'); if (i) i.focus(); },
    voPlus: () => { UI.vmax = 40; refais(); }, voToeic: () => { UI.vtoeic = true; refais(); }, voCharge: () => { Dico.charge().then(refais, refais); refais(); },
    voRecents: () => { UI.vrec = !UI.vrec; refais(); }, voFiltre: el => { UI.vf = el.dataset.k; UI.revMax = 60; refais(); },
    voThemes: () => { UI.wpile = []; go('words', { word: null, dmot: null, wtheme: null }); },
    wdBack: () => { const p = (UI.wpile || []).pop(); if (!p || p.s === 'review') { go('review', { word: null, dmot: null }); if (p) window.scrollTo(0, p.y); } else { go(p.s, { word: p.w, dmot: p.d, dnat: p.p }); window.scrollTo(0, p.y); } },
    wdFin: () => go('review'),
    wdTheme: el => { UI.wtheme = el.dataset.th; UI.wmax = LIMIT; render(); window.scrollTo(0, 0); },
    wdThemeBack: () => { UI.wtheme = null; render(); window.scrollTo(0, 0); },
    wdMore: () => { UI.wmax = (UI.wmax || LIMIT) + LIMIT; render(); }
  });
  window.Voc = { dossier, bouton, occupe: () => UI.screen === 'review' && norme(), enregistre, retire, garde, fichesDe, ficheToeic, idMot, note, cherche };
})();
