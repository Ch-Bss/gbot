/* ===== Ambiance : musiques des menus, silence partout où l'on travaille, bruitages, introduction du jour =====
   Musiques originales : « En route » (menus et résultats), « Quelque part en Angleterre » (carte et villes).
   Tout passe par Web Audio, en session « ambient » : sur iPhone, le bouton silencieux coupe la musique sans couper les voix.
   Les voix des exercices ne passent jamais par ici (core.js, Player et Voice) : elles gardent la main et font taire la musique. */
(function () {
  'use strict';
  const DOS = 'audio/musique/', NIVEAUX = { normale: 1, douce: .38, coupee: 0 };
  /* Écrans où l'on circule. Tout écran absent de cette liste est silencieux : exercices, fiches à étudier, tests, examens. */
  const PISTE = { opening: 'marche', today: 'marche', settings: 'marche', aide: 'marche', rappel: 'marche', review: 'marche', words: 'marche', toeic: 'marche', plan: 'marche', traps: 'marche', method: 'marche', listen: 'marche', lpairs: 'marche', ldict: 'marche', mock: 'marche', sw: 'marche', plchoice: 'marche', travel: 'angleterre', city: 'angleterre' };
  const RESULTATS = ['summary', 'plresult', 'ldone', 'swres'];   /* la marche y repart du début */
  const niveau = () => { const n = S.settings && S.settings.musique; return n in NIVEAUX ? n : 'normale'; };

  /* ---------- Moteur ---------- */
  let ctx = null, maitre = null, cour = null, charge = null, voulu = null, jeton = 0, geste = false, parle = false, veille = 0, dort = 0, repos = 0, duDebut = false; const cache = {}, reprise = {};
  /* « ambient » : muet si le téléphone est en silencieux, se mêle aux autres sons. « auto » : réglage d'origine, pour les voix des exercices. */
  const session = t => { try { if (navigator.audioSession && navigator.audioSession.type !== t) navigator.audioSession.type = t; } catch (e) { } };
  function ouvre() {
    if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; try { ctx = new C(); } catch (e) { return null; } maitre = ctx.createGain(); maitre.gain.value = NIVEAUX[niveau()]; maitre.connect(ctx.destination); }
    clearTimeout(dort); session('ambient'); if (ctx.state !== 'running') { const p = ctx.resume(); if (p && p.catch) p.catch(() => { }); } return ctx;
  }
  const decode = d => new Promise((ok, ko) => { const p = ctx.decodeAudioData(d, ok, ko); if (p && p.catch) p.catch(ko); });
  async function tampon(nom, garde) { if (cache[nom]) return cache[nom]; const r = await fetch(DOS + nom + '.mp3'); if (!r.ok) throw new Error('son ' + r.status); const b = await decode(await r.arrayBuffer()); if (garde) cache[nom] = b; return b; }
  function source(b, vol, quand, decalage) { const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; g.gain.value = vol; s.connect(g); g.connect(maitre); s.start(quand || 0, decalage || 0); return { s, g }; }
  function fondu(g, v, d) { const t = ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(v, t + d); }
  const place = p => (p.de + ctx.currentTime - p.t0) % p.duree;
  function arrete(p, d) { if (!p || p.fin) return; p.fin = true; if (p.nom) reprise[p.nom] = place(p); fondu(p.g, 0, d); try { p.s.stop(ctx.currentTime + d + .05); } catch (e) { } }
  /* Fait le silence, puis endort le moteur : la musique reprendra où elle en était, et les voix retrouvent leur réglage d'origine */
  function silence(d) { if (!ctx) return; if (cour && !cour.fin) { fondu(cour.g, 0, d); cour.bas = true; } clearTimeout(dort); dort = setTimeout(() => { if (ctx && ctx.state === 'running' && !Intro.ouverte) ctx.suspend().catch(() => { }); }, d * 1000 + 60); }
  function joue(nom, b, de) {
    const p = source(b, .0001, 0, de); Object.assign(p, { nom, de, t0: ctx.currentTime, duree: b.duration }); fondu(p.g, 1, de ? .8 : .3); cour = p;
    p.s.onended = () => { if (p.fin || cour !== p) return; p.fin = true; cour = null; reprise[nom] = 0; setTimeout(() => { if (!cour && !charge && voulu === nom && doit()) joue(nom, b, 0); }, 2600); };   /* fin du morceau : un souffle, puis il recommence */
  }
  async function lance(nom, debut) {
    if (!debut && cour && !cour.fin && cour.nom === nom) { if (cour.bas) { cour.bas = false; fondu(cour.g, 1, .5); } return; }   /* déjà là : il continue où il en était */
    if (!debut && charge === nom) return;
    const j = ++jeton; charge = nom; if (cour) { arrete(cour, cour.nom === nom ? .3 : .6); cour = null; } if (debut) reprise[nom] = 0;
    let b; try { b = await tampon(nom); } catch (e) { if (j === jeton) charge = null; return; }
    if (j !== jeton) return; charge = null; if (voulu === nom && doit()) joue(nom, b, reprise[nom] || 0);
  }
  const doit = () => !!voulu && geste && !parle && !document.hidden && NIVEAUX[niveau()] > 0 && !Intro.ouverte && performance.now() >= repos;
  /* Met le son en accord avec l'écran, le réglage et les voix */
  function accorde(debut) {
    if (debut) duDebut = true;
    if (!doit()) { if (!parle && !Intro.ouverte && performance.now() >= finEffet) session('auto'); silence(parle ? .12 : .45); return; }
    if (ouvre()) { lance(voulu, duDebut); duDebut = false; }
  }
  let finEffet = 0;

  window.Son = {
    effet(nom, vol, retard) { if (NIVEAUX[niveau()] === 0 || !geste || document.hidden || !ouvre()) return; finEffet = performance.now() + 3200; tampon(nom, true).then(b => source(b, vol == null ? 1 : vol, ctx.currentTime + (retard || 0))).catch(() => { }); },
    niveau(n) { S.settings.musique = n; save(); if (ctx) fondu(maitre, NIVEAUX[n], .12); accorde(); },
    get etat() { return { voulu, joue: !!(cour && !cour.fin && !cour.bas && ctx && ctx.state === 'running'), nom: cour && !cour.fin ? cour.nom : null, place: cour && !cour.fin ? place(cour) : 0, parle, ctx: ctx ? ctx.state : 'aucun', niveau: niveau() }; }
  };

  /* Une voix commence : la musique se tait aussitôt, et revient une demi-seconde après la fin */
  const enVoix = () => Voice.playing || !!(Player.el && !Player.el.paused && !Player.el.ended && !/^data:/.test(Player.el.getAttribute('src') || ''));
  function voix() {
    if (!parle) { parle = true; session('auto'); if (voulu) silence(.12); } clearInterval(veille); let calme = 0;
    veille = setInterval(() => { calme = enVoix() ? 0 : calme + 1; if (calme >= 3) { clearInterval(veille); parle = false; if (voulu) accorde(); } }, 200);
  }
  ['play', 'playFiles'].forEach(k => { const f = Voice[k]; Voice[k] = function () { voix(); return f.apply(this, arguments); }; });

  /* Appelée après chaque affichage (app.js, render) */
  let avant = null;
  window.ambiance = () => {
    const e = UI.screen, r = RESULTATS.includes(e), etude = (e === 'words' && (UI.word || UI.dmot)) || (window.Voc && Voc.occupe()), neuf = r && avant !== e; let p = r ? 'marche' : etude ? null : PISTE[e] || null;
    if (document.querySelector('.m-inst')) p = null; voulu = p; avant = e; bouton(p); accorde(neuf);
  };
  /* Le son d'une page n'est permis qu'après un premier toucher */
  ['pointerup', 'touchend', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, () => { geste = true; if (doit() && (!ctx || ctx.state !== 'running' || (!cour && !charge))) accorde(); }, { capture: true, passive: true }));
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (ctx) ctx.suspend().catch(() => { }); } else if (doit()) accorde(); });

  /* ---------- Bouton du son, en haut des écrans où il y a de la musique ---------- */
  const NOM = { normale: 'Musique : normale', douce: 'Musique : douce', coupee: 'Musique : coupée' }, SUIV = { normale: 'douce', douce: 'coupee', coupee: 'normale' };
  const icone = n => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500h3.500L12 5.500v13l-4.500-4H4z"/>${n === 'coupee' ? '<path d="M16 9.500l5 5m0-5l-5 5"/>' : '<path d="M15.500 9.500a3.600 3.600 0 0 1 0 5"/>' + (n === 'normale' ? '<path d="M18.300 7a7.200 7.200 0 0 1 0 10"/>' : '')}</svg>`;
  function bouton(p) {
    const app = $('#app'), la = !!p && UI.screen !== 'settings', deja = app.querySelector('.son-btn'); if (deja) deja.remove(); app.classList.toggle('a-son', la); if (!la) return; const n = niveau();
    app.insertAdjacentHTML('beforeend', `<button type="button" class="son-btn" data-act="musique" aria-label="${NOM[n]}. Changer.">${icone(n)}</button>`);
    /* À hauteur du bouton voisin (réglages, retour), sinon du titre */
    const tete = app.querySelector('.h-th-top .close,.h-bk .close,.sw-head .close,.ms-top .close,.dr-top .close,.tp-topbar .close,.pl-top .close,.e-bar .close,.e-head,.t-head,.h-file,.r-shead,.sw-rhead'); if (!tete) return;
    const r = tete.getBoundingClientRect(), y = r.top - app.getBoundingClientRect().top + (r.height > 90 ? 22 : r.height / 2) - 22; if (y < 130) app.lastElementChild.style.top = Math.max(6, Math.round(y)) + 'px';
  }
  ACT.musique = el => { const n = SUIV[niveau()]; geste = true; Son.niveau(n); el.innerHTML = icone(n); el.setAttribute('aria-label', NOM[n] + '. Changer.'); toast(NOM[n] + '.'); };

  /* ---------- Introduction : à chaque ouverture de l'application ----------
     Le film ne commence qu'une fois entier sur l'appareil, et rien d'autre ne se télécharge avant sa fin (site.js attend Intro.finie).
     Démarré trop tôt, il se figeait à la toute première ouverture pendant que le son continuait (8.3, corrigé en 8.3.1). */
  const CLE = 'gbot.intro', IMG = 'img/intro/', FILM = IMG + 'intro.mp4', delai = ms => new Promise(ok => setTimeout(ok, ms));
  let boite = null, piste = null, jet = 0, teintes = null, attente = [], avance = 0, film = null, filmLa = null, parCopie = false, bande = null, bandeLa = null;
  const vue = () => { try { return localStorage.getItem(CLE) || ''; } catch (e) { return ''; } }, note = () => { try { localStorage.setItem(CLE, dayStr()); } catch (e) { } };
  const reglage = () => { const r = S.settings.intro; return r === 'jamais' || r === 'unefois' ? r : 'toujours'; };
  const barre = noir => { if (noir) { teintes = [...document.querySelectorAll('meta[name=theme-color]')].map(m => [m, m.content]); teintes.forEach(([m]) => { m.content = '#050504'; }); } else if (teintes) { teintes.forEach(([m, c]) => { m.content = c; }); teintes = null; } };
  const fond = d => document.querySelectorAll('body > :not(.intro):not(script)').forEach(e => { e.inert = d; });   /* rien n'est accessible derrière l'introduction */
  async function prend(u, dit) {
    const r = await fetch(u); if (!r.ok) throw new Error('introduction ' + r.status); const n = Number(r.headers.get('Content-Length')) || 0; if (!dit || !n || !r.body || !r.body.getReader) return r.arrayBuffer();
    const l = r.body.getReader(), T = []; let o = 0; for (;;) { const { done, value } = await l.read(); if (done) break; T.push(value); o += value.length; dit(Math.min(1, o / n)); }
    const s = new Uint8Array(o); let p = 0; T.forEach(x => { s.set(x, p); p += x.length; }); return s.buffer;
  }
  /* Décodage sans attendre le premier toucher ; en cas d'échec, les données brutes seront décodées au toucher */
  const decodeTot = d => new Promise(ok => { const brut = d.slice(0), C = window.OfflineAudioContext || window.webkitOfflineAudioContext; try { const p = new C(2, 1, 44100).decodeAudioData(d, ok, () => ok(brut)); if (p && p.catch) p.catch(() => ok(brut)); } catch (e) { ok(brut); } });
  const tenue = () => !!(navigator.serviceWorker && navigator.serviceWorker.controller);
  const prendFilm = () => { if (!film) { parCopie = tenue(); film = prend(FILM, p => { avance = p; if (boite) boite.jauge(); }).then(d => filmLa = new Blob([d], { type: 'video/mp4' })).catch(e => { film = null; throw e; }); } return film; };
  const prendBande = () => bande = bande || prend(DOS + 'intro.mp3').then(decodeTot).then(b => bandeLa = b).catch(e => { bande = null; throw e; });
  const Intro = window.Intro = {
    montree: false,
    get ouverte() { return !!boite; },
    get etat() { const v = boite && boite.querySelector('video'); return { film: v ? v.currentTime : null, son: piste ? piste.de + ctx.currentTime - piste.t0 : null }; },
    finie: () => boite ? new Promise(ok => attente.push(ok)) : Promise.resolve(),
    /* entre : l'écran d'installation vient d'être quitté mais il est encore affiché */
    siBesoin(entre) {
      const c = navigator.connection, r = reglage(), d = vue(); let saut = false; try { saut = sessionStorage.getItem('gbotSansIntro') === '1'; sessionStorage.removeItem('gbotSansIntro'); } catch (e) { }   /* rechargement après une mise à jour : déjà vue */
      if (saut || boite || r === 'jamais' || (r === 'unefois' && d >= dayStr()) || d === '9999-12-31' /* essais automatiques */ || (!entre && document.querySelector('.m-inst')) || matchMedia('(prefers-reduced-motion: reduce)').matches || (c && c.saveData)) return false;
      Intro.lance(); return true;
    },
    lance() {
      if (boite) return; const j = ++jet, ici = () => j === jet, b = boite = document.createElement('div'); Intro.montree = true; b.className = 'intro'; b.tabIndex = -1; b.setAttribute('role', 'dialog'); b.setAttribute('aria-modal', 'true'); b.setAttribute('aria-label', 'Introduction');
      b.innerHTML = `<img class="i-fixe" src="${IMG}poste.webp" fetchpriority="high" alt="Un vieux poste de radio, éteint"><video class="i-film" muted playsinline webkit-playsinline preload="auto" disableremoteplayback></video><img class="i-une" alt="Une du Daily Tailor : Saving Private GBOT"><button type="button" class="i-allume"><span>Touche le poste<br>pour l'allumer</span><i class="i-jauge" aria-hidden="true"><b></b></i></button><button type="button" class="i-passe">Passer</button>`;
      const v = b.querySelector('video'), al = b.querySelector('.i-allume'), poste = b.querySelector('.i-fixe'), une = b.querySelector('.i-une'), muet = NIVEAUX[niveau()] === 0; let objet = '', parti = false; v.muted = true;
      b.jauge = () => { b.querySelector('.i-jauge b').style.width = Math.round((filmLa ? 1 : avance) * 100) + '%'; }; b.jauge(); b.libere = () => { if (objet) URL.revokeObjectURL(objet); };
      document.body.append(b); document.documentElement.classList.add('plein'); fond(true); barre(true); if (ctx) silence(.2);
      b.querySelector('.i-passe').onclick = () => { geste = true; note(); Intro.ferme(); }; poste.onerror = () => { if (ici()) Intro.ferme(); };   /* sans réseau et pas encore copiée : on passe */
      b.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target === b) { e.preventDefault(); al.click(); } }; try { b.focus({ preventScroll: true }); } catch (e) { }
      /* Dans l'ordre : le poste, puis le film et sa bande-son, puis la une (secours, et dernière image plus nette) */
      Promise.race([poste.decode ? poste.decode().catch(() => { }) : delai(300), delai(1500)]).then(() => Promise.all([prendFilm(), muet ? null : prendBande()].map(p => p && p.catch(() => { })))).then(() => { if (ici()) une.src = IMG + 'une.webp'; });
      const fin = ms => { if (!ici() || b.classList.contains('fin')) return; b.classList.remove('attend'); b.classList.add('fin'); const la = une.naturalWidth > 0; if (la) b.classList.add('une'); setTimeout(() => { if (ici()) Intro.ferme(true); }, la || parti ? ms : 250); };
      /* Deux façons de lire le fichier déjà là : par la copie hors ligne si c'est elle qui l'a apporté, sinon d'un bloc en mémoire. L'autre prend le relais si rien ne vient. */
      const essaie = u => new Promise(ok => { let m = 0; const rend = r => { clearTimeout(m); v.onloadeddata = v.onerror = null; ok(r); }; m = setTimeout(() => rend(v.readyState >= 2), 2500); v.onloadeddata = () => rend(true); v.onerror = () => rend(false); v.src = u; try { v.load(); } catch (e) { } const p = v.play(); if (p && p.catch) p.catch(() => { }); });
      const branche = async f => { const memoire = () => objet = objet || URL.createObjectURL(f), copie = () => FILM, L = parCopie ? [copie, memoire] : [memoire, copie]; for (const u of L) { if (!ici()) return true; if (await essaie(u())) return true; } return false; };
      const joue = async (f, s) => {
        if (!ici()) return; if (s instanceof ArrayBuffer) s = ctx ? await decode(s).catch(() => null) : null; if (!ici()) return;
        const cale = () => { if (piste) arrete(piste, .04); const t = Math.max(0, v.currentTime); piste = s && ctx ? source(s, 1, 0, t) : null; if (piste) { piste.de = t; piste.t0 = ctx.currentTime; } };
        v.addEventListener('playing', () => {
          if (parti || !ici()) return; parti = true; b.classList.remove('attend'); b.classList.add('joue'); cale(); let der = v.currentTime, fige = 0, ecart = 0;
          /* Le son suit l'image : il s'arrête si elle se fige, et repart avec elle */
          const garde = setInterval(() => {
            if (!ici() || v.ended || b.classList.contains('fin')) { clearInterval(garde); return; } if (document.hidden) return; const t = v.currentTime;
            if (t > der + .005) { der = t; fige = 0; ecart = piste && Math.abs(piste.de + ctx.currentTime - piste.t0 - t) > .2 ? ecart + 1 : 0; if ((s && ctx && !piste) || ecart > 2) { ecart = 0; cale(); } }
            else { fige += 100; if (fige >= 400 && piste) { arrete(piste, .08); piste = null; } if (v.paused) v.play().catch(() => { }); if (fige > 5000) { clearInterval(garde); fin(900); } }
          }, 100);
        });
        v.addEventListener('ended', () => fin(1500), { once: true }); if (!await branche(f)) fin(2200); else setTimeout(() => { if (ici() && !parti) fin(2200); }, 4000);
      };
      al.onclick = () => {
        if (al.disabled) return; al.disabled = true; geste = true; note(); al.firstChild.textContent = 'Le poste chauffe…'; b.classList.add('attend'); if (!muet) ouvre();
        if (filmLa && (muet || bandeLa)) { joue(filmLa, bandeLa); return; }   /* tout est là : le film part dans le geste même */
        const p = v.play(); if (p && p.catch) p.catch(() => { });   /* autorise la lecture dès le toucher, même si le film arrive encore */
        Promise.race([Promise.all([prendFilm(), muet ? null : prendBande().catch(() => null)]), delai(20000).then(() => null)]).then(r => r ? joue(r[0], r[1]) : fin(2200)).catch(() => fin(2200));
      };
    },
    /* fini : l'introduction est allée au bout ; la marche des menus attend alors un souffle de plus */
    ferme(fini) {
      if (!boite) return; jet++; const b = boite; boite = null; if (piste) { arrete(piste, .35); piste = null; } b.classList.add('part'); fond(false); barre(false); document.documentElement.classList.remove('plein');
      setTimeout(() => { const v = b.querySelector('video'); try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) { } b.libere(); b.remove(); }, 650); attente.splice(0).forEach(f => f());
      if (window.gbotReload && gbotReload()) return; const d = fini ? 1300 : 600; repos = performance.now() + d; setTimeout(() => accorde(), d + 30);
      if (UI.screen === 'opening') { UI.anim = true; render(); } else accorde();
    }
  };
  /* Application rouverte après une demi-heure ou plus, restée en mémoire : c'est aussi une ouverture. Jamais par-dessus un exercice ou un examen. */
  let parti = 0; document.addEventListener('visibilitychange', () => { if (document.hidden) { parti = Date.now(); return; } if (parti && Date.now() - parti >= 18e5 && (PISTE[UI.screen] || RESULTATS.includes(UI.screen)) && !(UI.screen === 'words' && (UI.word || UI.dmot)) && !(window.Voc && Voc.occupe())) Intro.siBesoin(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && boite) { note(); Intro.ferme(); } });

  /* ---------- Réglages (carte affichée par app.js) ---------- */
  Son.reglages = () => {
    const n = niveau(), seg = (nom, L, act, cur, large) => `<span class="h-lab"><span>${nom}</span></span><div class="h-seg${large ? ' i-seg' : ''}" role="group" aria-label="${nom}">${L.map(([k, l]) => `<button type="button" class="chip ${cur === k ? 'on' : ''}" data-act="${act}" data-k="${k}" aria-pressed="${cur === k}">${cur === k ? ICON.check : ''}${l}</button>`).join('')}</div>`;
    return `<div class="card"><div class="h-ct"><span class="h-ci">${icone('normale')}</span><span class="eyebrow">Musique et introduction</span></div>
      ${seg('Musique des menus', [['normale', 'Normale'], ['douce', 'Douce'], ['coupee', 'Coupée']], 'musiqueset', n)}
      <span class="h-hint">Elle se tait toute seule pendant les exercices, les tests et les examens.</span>
      ${seg('Introduction', [['toujours', 'Toujours'], ['unefois', 'Une fois par jour'], ['jamais', 'Jamais']], 'introset', reglage(), true)}
      <span class="h-hint">Toujours : à chaque ouverture de l'application.</span>
      <button type="button" class="btn line sm" data-act="introvoir">${ICON.play} Revoir l'introduction</button></div>`;
  };
  Object.assign(ACT, { musiqueset: el => { geste = true; Son.niveau(el.dataset.k); render(); }, introset: el => { S.settings.intro = el.dataset.k; save(); render(); }, introvoir: () => Intro.lance() });
})();
