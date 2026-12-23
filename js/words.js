/* ===== Words : dictionnaire (recherche EN/FR, thèmes, fiche mot) ===== */
(function () {
  'use strict';
  const LIMIT = 50;
  const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const thName = k => (BANK.themes[k] && BANK.themes[k].fr) || k;
  const IDX = { src: null, n: -1, arr: [], themes: {} };
  /* Mots cherchés avec Claude : conservés dans S.dict, rebranchés dans la banque */
  const MINE = 'mine', DMAX = 400;
  function dictSync() {
    const d = S && S.dict; if (!d || typeof d !== 'object') return;
    for (const id in d) {
      if (BANK.vocabIdx[id]) continue;
      const v = d[id]; if (!v || !v.w || !v.fr) continue;
      v.id = id; v.th = MINE; v.ai = true; v.freq = 0;
      BANK.vocab.push(v); BANK.vocabIdx[id] = v;
    }
    if (!BANK.themes[MINE]) BANK.themes[MINE] = { fr: 'Mes mots cherchés', en: 'My words' };
  }
  window.dictSync = dictSync;
  const aiOn = () => !!(Cloud.sample && S.settings && S.settings.ai !== false);
  const LOOK = { busy: false, err: '' };
  function lookPrompt(q) {
    return `Tu es un lexicographe anglais-français pour des francophones qui préparent le TOEIC.
Mot ou expression cherché : « ${q} »
Si c'est du français, traite son équivalent anglais le plus courant. Si ce n'est ni un mot anglais ni un mot français reconnaissable (faute de frappe trop forte, suite de lettres), réponds {"ok":false}.
Réponds uniquement par un objet JSON, sans texte autour :
{"ok":true,"w":"mot anglais à la forme de base (verbe précédé de to)","pos":"n.|v.|adj.|adv.|prep.|conj.|expr.","fr":"traduction(s) française(s) principales, séparées par des virgules","ipa_uk":"/API britannique/","ipa_us":"/API américaine/","lvl":"A1|A2|B1|B2|C1|C2","ex":"une phrase d'exemple en anglais, contexte professionnel ou courant","exfr":"sa traduction française","col":["2 à 4 collocations fréquentes"],"fa":"faux ami ou piège pour un francophone, sinon chaîne vide"}`;
  }
  const str = (x, n) => String(x == null ? '' : x).replace(/\s+/g, ' ').trim().slice(0, n);
  async function lookup(q) {
    q = str(q, 60); if (!q || LOOK.busy) return;
    if (!aiOn()) { toast('La recherche avec Claude n\'est pas disponible ici.'); return; }
    LOOK.busy = true; LOOK.err = ''; refresh();
    try {
      const o = await Cloud.sample.json(lookPrompt(q), { modelTier: 'default' });
      if (!o || o.ok === false || !str(o.w, 60) || !str(o.fr, 200)) LOOK.err = `Claude ne reconnaît pas « ${q} ». Vérifie l'orthographe.`;
      else {
        const w = str(o.w, 60); let id = 'v:' + w;
        const ex = BANK.vocabIdx[id] || index().arr.map(e => e.v).find(v => norm(v.w) === norm(w));
        if (ex) id = ex.id;
        else {
          const v = { w, pos: str(o.pos, 12), fr: str(o.fr, 200), ipa_uk: str(o.ipa_uk, 60), ipa_us: str(o.ipa_us, 60), lvl: /^[ABC][12]$/.test(str(o.lvl, 2)) ? str(o.lvl, 2) : '', ex: str(o.ex, 300), exfr: str(o.exfr, 300), col: Array.isArray(o.col) ? o.col.slice(0, 4).map(c => str(c, 60)).filter(Boolean) : [], fa: str(o.fa, 300) };
          if (!S.dict || typeof S.dict !== 'object') S.dict = {};
          const keys = Object.keys(S.dict);
          if (keys.length >= DMAX) { const out = keys.find(k => !(typeof window.inReview === 'function' && window.inReview(k))); if (out) delete S.dict[out]; }
          S.dict[id] = v; save(); dictSync();
        }
        LOOK.busy = false; UI.wq = ''; go('words', { word: id }); return;
      }
    } catch (e) {
      LOOK.err = e && e.code === 'not_granted' ? 'Recherche avec Claude refusée.' : e && e.code === 'rate_limited' ? 'Claude est très sollicité. Réessaie dans un moment.' : 'La recherche n\'a pas abouti. Vérifie ta connexion et réessaie.';
      if (e && e.code === 'not_granted') Cloud.sample = null;
    }
    LOOK.busy = false; refresh();
  }
  function askBox(q, none) {
    const qq = esc(str(q, 60));
    if (!aiOn()) return none ? `<div class="card dash wd-none"><span class="stampx flat ink">Introuvable</span><span class="small">Aucun mot ne correspond à « ${qq} ». Essaie un autre mot, en anglais ou en français.</span></div>` : '';
    return `<div class="card ${none ? '' : 'dash'} wd-ask">${none ? `<span class="small">« ${qq} » n'est pas dans les ${BANK.vocab.filter(v => !v.ai).length} mots TOEIC de l'application.</span>` : `<span class="small muted">Pas le mot que tu cherches ?</span>`}
      <button type="button" class="btn ${none ? '' : 'line'}" data-act="wdAsk" ${LOOK.busy ? 'disabled' : ''}>${LOOK.busy ? 'Recherche en cours…' : 'Chercher « ' + qq + ' » avec Claude'}</button>
      ${LOOK.err ? `<span class="small" style="color:var(--red-ink)" role="alert">${esc(LOOK.err)}</span>` : `<span class="xs muted">Claude rédige la fiche (traduction, phonétique, exemple). Elle est gardée dans « Mes mots cherchés ».</span>`}</div>`;
  }
  function index() {
    dictSync();
    if (IDX.src === BANK.vocab && IDX.n === BANK.vocab.length) return IDX;
    IDX.src = BANK.vocab; IDX.n = BANK.vocab.length; IDX.themes = {};
    IDX.arr = BANK.vocab.map(v => {
      const w = norm(v.w);
      const t = v.th || '_'; (IDX.themes[t] = IDX.themes[t] || []).push(v);
      return { v, w, bare: w.replace(/^to /, ''), fr: norm(v.fr), segs: norm(v.fr).split(/[,;\/]/).map(s => s.trim()) };
    }).sort((a, b) => (b.v.freq || 0) - (a.v.freq || 0));
    for (const k in IDX.themes) IDX.themes[k].sort((a, b) => (b.freq || 0) - (a.freq || 0) || (a.w < b.w ? -1 : 1));
    return IDX;
  }
  function search(q) {
    q = norm(q); if (!q) return [];
    const B = [[], [], [], []], ix = index().arr;
    for (let i = 0; i < ix.length; i++) {
      const e = ix[i]; let b = -1;
      if (e.bare.startsWith(q)) b = 0;
      else if (e.w.indexOf(q) >= 0) b = 1;
      else if (e.segs.some(s => s.startsWith(q))) b = 2;
      else if (e.fr.indexOf(q) >= 0) b = 3;
      if (b >= 0 && B[b].length < LIMIT) B[b].push(e.v);
    }
    return B[0].concat(B[1], B[2], B[3]).slice(0, LIMIT);
  }
  const star = on => `<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="${on ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>`;
  const stars = f => `<span class="wd-stars" role="img" aria-label="Fréquence TOEIC ${f || 0} sur 3">${[1, 2, 3].map(i => star(i <= (f || 0))).join('')}</span>`;
  const inRev = id => typeof window.inReview === 'function' && window.inReview(id);

  function row(v) {
    return `<button type="button" class="wd-row" data-act="wdOpen" data-id="${esc(v.id)}">
      <span class="grow"><span class="wd-rw"><b lang="en">${esc(v.w)}</b>${v.pos ? ` <span class="wd-pos">${esc(v.pos)}</span>` : ''}</span><span class="wd-fr">${esc(v.fr)}</span></span>
      <span class="wd-re">${v.ai ? '<span class="wd-pos">Claude</span>' : stars(v.freq)}${inRev(v.id) ? '<span class="wd-in">En révision</span>' : ''}</span>${ICON.chev}</button>`;
  }
  function body() {
    const bank = index();
    if (!BANK.vocab.length) return `<div class="card"><span class="b">Le dictionnaire est vide.</span><span class="small muted">Aucun mot n'est encore chargé dans l'application. Reviens plus tard.</span></div>`;
    const q = UI.wq || '';
    if (norm(q)) {
      const r = search(q);
      if (!r.length) return askBox(q, true);
      return `<span class="wd-count" aria-live="polite">${r.length}${r.length >= LIMIT ? '+' : ''} résultat${r.length > 1 ? 's' : ''}${r.length >= LIMIT ? ' · précise ta recherche' : ''}</span><div class="card wd-list">${r.map(row).join('')}</div>${norm(q).length >= 3 && !r.some(v => norm(v.w).replace(/^to /, '') === norm(q).replace(/^to /, '')) ? askBox(q, false) : ''}`;
    }
    if (UI.wtheme) {
      const L = bank.themes[UI.wtheme] || [], max = UI.wmax || LIMIT;
      return `<div class="wd-thead"><button type="button" class="wd-tback" data-act="wdThemeBack">${ICON.back}<span>Thèmes</span></button><div class="col grow" style="gap:0"><span class="wd-tname">${esc(thName(UI.wtheme))}</span><span class="wd-count num">${L.length} mot${L.length > 1 ? 's' : ''}</span></div></div>
        <div class="card wd-list">${L.slice(0, max).map(row).join('')}</div>${L.length > max ? `<button type="button" class="btn line sm" data-act="wdMore">Afficher plus (${L.length - max})</button>` : ''}`;
    }
    const keys = Object.keys(bank.themes).sort((a, b) => thName(a).localeCompare(thName(b), 'fr'));
    return `<span class="eyebrow">Parcourir par thème · ${keys.length} classeurs</span><div class="wd-themes">${keys.map(k => `<button type="button" class="wd-theme" data-act="wdTheme" data-th="${esc(k)}"><span class="wd-tn">${esc(thName(k))}</span><span class="wd-tc num">${bank.themes[k].length} mot${bank.themes[k].length > 1 ? 's' : ''}</span></button>`).join('')}</div>`;
  }

  /* Fiche mot : fiche de dictionnaire cartonnée */
  function wordSheet(v) {
    const us = v.ipa_us || v.ipa_uk;
    const inr = inRev(v.id);
    const flag = window.eFlagCard || ((l, h) => `<div class="card"><b>${l}</b> ${h}</div>`);
    const fa = window.eStripTrap ? window.eStripTrap(v.fa) : v.fa;
    return `<div class="card wd-sheet">
      <div class="wd-top"><span class="eyebrow navy">Fiche mot${v.lvl ? ' · niveau ' + esc(v.lvl) : ''}</span>
        ${v.ai ? '<span class="wd-pos">Rédigée par Claude</span>' : `<span class="wd-freq">${stars(v.freq)}<span>Fréquence TOEIC</span></span>`}</div>
      <h2 class="wd-w" lang="en">${esc(v.w)}</h2>
      <div class="row wrap" style="gap:6px">${v.pos ? `<span class="pill navy">${esc(v.pos)}</span>` : ''}${v.th && !v.ai ? `<span class="pill out">${esc(thName(v.th))}</span>` : ''}</div>
      <div class="wd-say">
        <button type="button" class="wd-play" data-act="wdPlay" data-id="${esc(v.id)}" data-lang="en-GB" aria-label="Écouter en accent britannique">${ICON.speaker}<span><b>Écouter UK</b><span class="wd-ipa">${esc(v.ipa_uk || '')}</span></span></button>
        <button type="button" class="wd-play" data-act="wdPlay" data-id="${esc(v.id)}" data-lang="en-US" aria-label="Écouter en accent américain">${ICON.speaker}<span><b>Écouter US</b><span class="wd-ipa">${esc(us || '')}</span></span></button></div>
      <hr class="rule">
      <div class="col" style="gap:2px"><span class="eyebrow">Traduction</span><div class="wd-tr">${esc(v.fr)}</div></div>
      ${v.ex ? `<div class="wd-ex"><span class="eyebrow">Exemple</span><div class="wd-exen" lang="en">${esc(v.ex)}</div>${v.exfr ? `<div class="wd-exfr">${esc(v.exfr)}</div>` : ''}</div>` : ''}
      ${v.col && v.col.length ? `<div class="col" style="gap:4px"><span class="eyebrow">Collocations · s'emploie avec</span><ul class="wd-col" lang="en">${v.col.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>` : ''}
      ${v.fam && v.fam.length ? `<div class="col" style="gap:6px"><span class="eyebrow">Famille de mots</span><div class="row wrap" style="gap:6px">${v.fam.map(c => `<span class="wd-fam" lang="en">${esc(c)}</span>`).join('')}</div></div>` : ''}
      ${v.fa ? flag('Piège', esc(fa)) : ''}
      ${inr ? `<div class="wd-inrev"><span class="stampx ok">Dans ta révision</span><button type="button" class="btn line" disabled>${ICON.check} Déjà ajouté</button></div>` : `<button type="button" class="btn" data-act="wdAdd" data-id="${esc(v.id)}">Ajouter à la révision</button>`}
    </div>`;
  }
  window.wordSheet = wordSheet;

  VIEWS.words = () => {
    dictSync();
    const v = UI.word && BANK.vocabIdx && BANK.vocabIdx[UI.word];
    if (v) return `<div class="col wd-page"><div class="e-bar"><button class="close" data-act="wdBack" aria-label="Retour">${ICON.back}</button><div class="col grow" style="gap:0"><strong class="e-bar-t">Dictionnaire</strong><span class="e-bar-s">FICHE MOT${v.th ? ' · ' + esc(thName(v.th)).toUpperCase() : ''}</span></div></div>${wordSheet(v)}</div>`;
    const nb = BANK.vocab.filter(x => !x.ai).length;
    return `<div class="col wd-page"><header class="e-head"><div class="col" style="gap:4px"><span class="eyebrow">Anglais ↔ français</span><h1 class="h1">Dictionnaire</h1></div>${nb ? `<span class="stampx r num">${nb} mots</span>` : ''}</header>
      <div class="wd-search"><label class="wd-sbox"><span class="wd-sico">${ICON.eSearch || ""}</span><input class="field" type="search" id="wq" data-input="wq" value="${esc(UI.wq || '')}" placeholder="Un mot : postpone, reporter…" aria-label="Rechercher un mot" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="search"></label></div>
      <div id="wbody" class="col">${body()}</div></div>`;
  };
  const refresh = () => { const b = $('#wbody'); if (b) b.innerHTML = body(); };
  window.INPUT = window.INPUT || {};
  INPUT.wq = el => { UI.wq = el.value; LOOK.err = ''; refresh(); };
  Object.assign(ACT, {
    wdAsk: () => { lookup(UI.wq || ''); },
    wdOpen: el => go('words', { word: el.dataset.id }),
    wdBack: () => go('words', { word: null }),
    wdTheme: el => { UI.wtheme = el.dataset.th; UI.wmax = LIMIT; refresh(); window.scrollTo(0, 0); },
    wdThemeBack: () => { UI.wtheme = null; refresh(); },
    wdMore: () => { UI.wmax = (UI.wmax || LIMIT) + LIMIT; refresh(); },
    wdPlay: el => { const v = BANK.vocabIdx[el.dataset.id]; if (v) Voice.play([{ text: v.w, lang: el.dataset.lang }]); },
    wdAdd: el => { if (typeof window.addToReview === 'function') window.addToReview(el.dataset.id); render(); }
  });
})();
