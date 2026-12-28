/* ===== Saving Private GBOT · noyau : utilitaires, état, stockage, audio ===== */
'use strict';
const APP_VERSION = '8.6.1';
const RATE_NAT = 0.9;   // réglage qui correspond à la vitesse naturelle des enregistrements
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const pad2 = n => String(n).padStart(2, '0');
const r5 = x => Math.round(x / 5) * 5;
/* La journée d'entraînement change à 4 h du matin : une mission commencée à 23 h 50 reste celle du jour */
const nowDay = () => new Date(Date.now() - 4 * 36e5);
function dayStr(d = nowDay()) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
function daysBetween(a, b) { const A = new Date(a + 'T12:00:00'), B = new Date(b + 'T12:00:00'); return Math.round((B - A) / 864e5); }
function addDays(s, n) { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return dayStr(d); }
function fmtClock(ms) { const s = Math.max(0, Math.round(ms / 1000)); return pad2(Math.floor(s / 60)) + ':' + pad2(s % 60); }
function fmtSec(ms) { const s = Math.round(ms / 1000); return s < 90 ? s + ' s' : Math.floor(s / 60) + ' min ' + pad2(s % 60) + ' s'; }
function fmtDur(ms) { const m = Math.round(ms / 60000); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h ' + pad2(m % 60); }
const JOURS = ['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
const MOIS = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
function longDate(d = new Date()) { const s = JOURS[d.getDay()] + ' ' + d.getDate() + ' ' + MOIS[d.getMonth()]; return s[0].toUpperCase() + s.slice(1); }
const MOIS_COURT = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
function shortDate(s) { const d = new Date(s + 'T12:00:00'); return d.getDate() + ' ' + MOIS_COURT[d.getMonth()]; }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function pickW(entries) { const tot = entries.reduce((s, e) => s + e[1], 0); let r = Math.random() * tot; for (const e of entries) { if ((r -= e[1]) <= 0) return e[0]; } return entries[entries.length - 1][0]; }
const LETTERS = ['A', 'B', 'C', 'D'];

/* ===== Banque de contenu (remplie par les fichiers content-*.js) ===== */
const BANK = { units: [], speaking: [], writing: [], vocab: [], grammar: [], cities: [], themes: {} };
const Q = {};          // qid -> {u, i, q}
const UNITS = {};      // id -> unit
const PART = {
  1: { s: 'L', name: 'Photographs', fr: 'Photos', n: 6, bench: 5, opts: 4 },
  2: { s: 'L', name: 'Question-Response', fr: 'Questions-réponses', n: 25, bench: 5, opts: 3 },
  3: { s: 'L', name: 'Conversations', fr: 'Conversations', n: 39, bench: 8, opts: 4 },
  4: { s: 'L', name: 'Talks', fr: 'Exposés', n: 30, bench: 8, opts: 4 },
  5: { s: 'R', name: 'Incomplete Sentences', fr: 'Phrases à compléter', n: 30, bench: 25, opts: 4 },
  6: { s: 'R', name: 'Text Completion', fr: 'Textes à compléter', n: 16, bench: 30, opts: 4 },
  7: { s: 'R', name: 'Reading Comprehension', fr: 'Compréhension écrite', n: 54, bench: 55, opts: 4 }
};
function indexBank() {
  for (const u of BANK.units) {
    if (!u.qs) u.qs = [{ q: u.q, o: u.o, a: u.a, x: u.x, t: u.t }];
    if (u.seal) u.mock = true; /* examens scellés (V5) : jamais proposés à l'entraînement, au test de niveau ni aux examens aléatoires */
    UNITS[u.id] = u;
    u.qs.forEach((q, i) => { Q[u.id + '#' + i] = { u, i, q }; });
  }
  BANK.vocabIdx = {}; BANK.vocab.forEach(v => { v.id = v.id || 'v:' + v.w; BANK.vocabIdx[v.id] = v; if (v.ipa_us) v.ipa_us = v.ipa_us.replace(/ɚ/g, 'ər').replace(/ɝː?/g, 'ɜːr'); });   /* une seule notation du r américain */
  BANK.gramIdx = {}; BANK.grammar.forEach(g => { BANK.gramIdx[g.id] = g; });
}
const unitQids = u => u.qs.map((_, i) => u.id + '#' + i);

/* ===== État persistant ===== */
const KEY = 'gbot.v1';
function freshState() {
  const t = dayStr();
  return {
    v: 1, updatedAt: 0, created: t,
    tests: { L: true, R: true, S: false, W: false },
    target: 785, examDate: '', examFmt: '',   /* format : 'std' 2 h, 'msa' 1 h adaptatif, '' inconnu */
    est: { L: null, R: null, S: null, W: null }, sd: { L: null, R: null }, start: null,
    placement: { done: false, at: null, skipped: false, parts: {} },
    parts: { 1: { n: 0, c: 0, ms: 0 }, 2: { n: 0, c: 0, ms: 0 }, 3: { n: 0, c: 0, ms: 0 }, 4: { n: 0, c: 0, ms: 0 }, 5: { n: 0, c: 0, ms: 0 }, 6: { n: 0, c: 0, ms: 0 }, 7: { n: 0, c: 0, ms: 0 } },
    seen: {},              // qid -> [n, c, lastDay]
    days: {},              // jour -> {sets, q, c}
    today: null,           // set du jour en cours
    retry: [],             // qids ratés au dernier set terminé (rattrapage)
    retryDay: '',
    mockErr: [], mockErrDay: '',   // erreurs du dernier examen blanc, reprises peu à peu en mission
    hist: [],              // [{d, L, R}]
    srs: {},               // cardId -> {n, c, due, iv, h:[...last results]}
    deck: [],              // cartes ajoutées à la révision
    cities: [],            // [{id, d}] villes débloquées dans l'ordre
    bonus: [],             // semaines complètes
    mocks: [],             // examens blancs
    sw: [],                // productions Speaking / Writing corrigées
    mission: null,         // mission du jour (js/mission.js)
    mix: null,             // dosage bases / questions d'examen
    words: {},             // mots vus en mission : id -> [réponses, bonnes, dernière juste, jour]
    gramx: {},             // exercices de grammaire en mission : id -> { n, a, c }
    nEst: 0,               // réponses à des questions jamais vues prises en compte dans l'estimation
    declared: null,        // dernier score officiel déclaré à l'entrée
    official: [],          // scores officiels saisis : [{ d, L, R, app }]
    install: { no: false },
    rappel: null,          // rappel quotidien : { h: '20-00', ok: jour } ou { no: true }
    plRun: null,           // test de niveau en pause (reprise pendant 24 h)
    settings: { rate: 0.9, accent: 'mix', ai: true, theme: 'auto', musique: 'normale', intro: 'toujours' }
  };
}
let S = freshState();
function migrate(o) {
  const f = freshState();
  for (const k in f) if (!(k in o)) o[k] = f[k];
  for (const k in f.settings) if (!(k in o.settings)) o.settings[k] = f.settings[k];
  for (const k in f.parts) if (!o.parts[k]) o.parts[k] = f.parts[k];
  /* incertitude du score (écart-type par section) : reconstituée pour les sauvegardes antérieures */
  if (o.est && o.est.L != null && (!o.sd || o.sd.L == null)) {
    const P = o.placement || {}; const s = P.skipped ? 110 : P.pm ? Math.max(30, P.pm / 1.28 / Math.SQRT2) : 60;
    o.sd = { L: s, R: s };
  }
  return o;
}
function loadLocal() {
  try { const raw = localStorage.getItem(KEY); if (raw) S = migrate(JSON.parse(raw)); } catch (e) { /* stockage indisponible */ }
}
function saveLocal() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
let saveTimer = null;
function save() {
  S.updatedAt = Date.now();
  saveLocal();
  clearTimeout(saveTimer); saveTimer = setTimeout(pushCloud, 1500);
}

/* Stockage par utilisateur via la base de l'artifact (sous-arbre privé data/users/<id>) */
const Cloud = { db: null, uid: null, status: 'local', busy: false, again: false, sample: null, dictation: null, tts: null };
function cloudRef() { return Cloud.db.doc('data/users/' + Cloud.uid + '/state'); }
async function pushCloud() {
  if (!Cloud.db || !Cloud.uid) return;
  if (Cloud.busy) { Cloud.again = true; return; }
  Cloud.busy = true;
  try { await cloudRef().set({ json: JSON.stringify(S), updatedAt: S.updatedAt }); Cloud.status = 'cloud'; }
  catch (e) { Cloud.status = 'local'; }
  Cloud.busy = false;
  if (Cloud.again) { Cloud.again = false; pushCloud(); }
}
async function initCloud() {
  if (!window.claude || !window.claude.use) return;
  claude.use('sample').then(s => { Cloud.sample = s; }).catch(() => {});
  claude.use('dictation').then(d => { Cloud.dictation = d; }).catch(() => {});
  claude.use('tts').then(t => { Cloud.tts = t; }).catch(() => {});
  try {
    const user = await claude.use('user'); if (!user) return;
    const id = await user.id(); if (!id) return;
    const db = await claude.use('db'); if (!db) return;
    Cloud.db = db; Cloud.uid = id;
    const snap = await cloudRef().get();
    if (snap.exists) {
      const d = snap.data();
      if (d && d.json && (d.updatedAt || 0) > (S.updatedAt || 0)) {
        S = migrate(JSON.parse(d.json)); saveLocal(); render();
      } else if ((S.updatedAt || 0) > (d.updatedAt || 0)) pushCloud();
    } else if (S.updatedAt) pushCloud();
    Cloud.status = 'cloud';
  } catch (e) { Cloud.status = 'local'; }
}
/* Code de sauvegarde (export / import) */
function exportCode() { return 'GBOT1:' + btoa(unescape(encodeURIComponent(JSON.stringify(S)))); }
/* Code de reprise : le même contenu, compressé (GBOT2, environ 9 000 caractères après trois semaines au lieu de 65 000).
   Repli sur GBOT1 si le navigateur ne sait pas compresser. */
const b64u = b => { let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode.apply(null, b.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const unb64u = t => { const s = atob(t.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((t.length + 3) % 4)); const b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b; };
function slimState() { const o = JSON.parse(JSON.stringify(S)); if (o.today && o.today.done) o.today.ans = o.today.ans || {}; if (o.hist && o.hist.length > 90) o.hist = o.hist.slice(-90); return o; }
async function packCode() {
  if (!window.CompressionStream) return exportCode();
  const st = new Blob([JSON.stringify(slimState())]).stream().pipeThrough(new CompressionStream('deflate-raw'));
  return 'GBOT2:' + b64u(new Uint8Array(await new Response(st).arrayBuffer()));
}
async function importCode(code) {
  const c = String(code || '').replace(/\s+/g, ''); let json;
  if (/^GBOT2:/.test(c)) {
    if (!window.DecompressionStream) throw new Error('navigateur');
    const st = new Blob([unb64u(c.slice(6))]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    json = await new Response(st).text();
  } else json = decodeURIComponent(escape(atob(c.replace(/^GBOT1:/, ''))));
  const o = JSON.parse(json);
  if (!o || o.v !== 1) throw new Error('code');
  S = migrate(o); save();
}

/* ===== Audio : synthèse vocale du navigateur, voix Claude en secours ===== */
/* ===== Fichiers audio naturels (voix neuronales générées hors ligne) =====
   content/audio-index.js définit AUDIO_IDX = { units: { id: 1 }, text: { "texte": "audio/x/y.mp3" } }.
   Un seul élément <audio>, débloqué au premier toucher (exigence d'iOS) ; repli sur la synthèse si un fichier manque. */
function audioKey(t) { return String(t || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
const Player = {
  el: null, seq: null,
  get() { if (!this.el) { try { this.el = new Audio(); this.el.preload = 'auto'; } catch (e) { this.el = null; } } return this.el; },
  unlock() { const a = Player.get(); if (!a || Player.unlocked) return; Player.unlocked = true; try { a.src = 'data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//OEwAAAAAAAAAAAAEluZm8AAAAPAAAABwAAA2AAVVVVVVVVVVVVVVVVVVVxcXFxcXFxcXFxcXFxcY6Ojo6Ojo6Ojo6Ojo6Oqqqqqqqqqqqqqqqqqqqqx8fHx8fHx8fHx8fHx8fj4+Pj4+Pj4+Pj4+Pj4///////////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQEIAAAAAAAAANgmVBi7QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//NExAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExFMAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKYAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKwAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKwAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV'; const p = a.play(); if (p && p.catch) p.catch(() => { }); } catch (e) { } },
  stop() { this.seq = null; clearInterval(this.tick); clearTimeout(this.wait); const a = this.el; if (a) { try { a.pause(); a.onended = a.onerror = a.onloadedmetadata = null; } catch (e) { } } },
  /* files : chemins ; rate : vitesse ; done(raison) ; fail() si un fichier ne se charge pas */
  play(files, rate, done, fail) {
    const a = this.get(); if (!a) { fail(); return; }
    this.stop(); const seq = this.seq = { files: files.slice(), i: 0 };
    const next = () => {
      if (this.seq !== seq) return;
      if (seq.i >= seq.files.length) { this.seq = null; clearInterval(this.tick); done(); return; }   /* terminé : plus rien ne peut relancer cet extrait */
      const f = seq.files[seq.i];
      const fail1 = () => { if (this.seq === seq) { clearInterval(this.tick); this.seq = null; fail(); } };
      a.onerror = fail1;
      const go = () => { try { a.playbackRate = rate; a.defaultPlaybackRate = rate; a.preservesPitch = true; } catch (e) { } const p = a.play(); if (p && p.catch) p.catch(e => { if (!e || e.name !== 'AbortError') fail1(); }); };   /* AbortError : coupure voulue (fin d'extrait, arrêt), pas une panne. Sans ce tri, Safari pouvait relire tout l'extrait en voix de synthèse. */
      if (f.slice(0, 2) === 's:') {
        /* extrait d'une planche : audio/<nom>.mp3, de début à fin (secondes), avec un peu de marge dans le silence de 0,6 s qui sépare deux extraits.
           Safari peut ignorer un saut demandé trop tôt (bugs WebKit 201216 et 219490) : la lecture partirait du début de la planche, donc d'une autre question.
           La position est donc vérifiée avant de lancer le son, puis pendant la lecture : au mauvais endroit, on coupe et on recommence. */
        const [, name, st, en] = f.split(':'), A = Number(st), B = Number(en), src = 'audio/' + name + '.mp3'; let essais = 0;
        const vivant = () => this.seq === seq, juste = () => a.currentTime > A - .5 && a.currentTime < B + .8;
        const place = () => { try { a.currentTime = Math.max(0, A - .15); } catch (e) { } };
        const fini = () => { clearInterval(this.tick); seq.i++; next(); };
        a.onended = () => { if (vivant() && juste()) fini(); };
        const lire = () => { go(); clearInterval(this.tick);
          this.tick = setInterval(() => {
            if (!vivant()) { clearInterval(this.tick); return; }
            if (a.seeking) return;
            if (!juste()) { clearInterval(this.tick); a.pause(); if (++essais > 6) fail1(); else caler(); return; }
            if (a.currentTime >= B + .12) { a.pause(); fini(); }
          }, 40); };
        const caler = () => { let n = 0; place();
          const voir = () => { if (!vivant()) return; if ((!a.seeking && juste()) || ++n > 10) { lire(); return; } if (!a.seeking) place(); this.wait = setTimeout(voir, 40); };
          voir(); };
        if (a.getAttribute('src') !== src) { a.src = src; try { a.load(); } catch (e) { } }
        if (a.readyState >= 1) caler(); else a.onloadedmetadata = () => { a.onloadedmetadata = null; if (vivant()) caler(); };
      } else {
        clearInterval(this.tick);
        a.onended = () => { seq.i++; next(); };
        a.src = f; go();
      }
    };
    next();
  }
};
['pointerdown', 'touchend', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, () => Player.unlock(), { capture: true, once: true }));
function audioRate(r) { return r || ((S.settings && S.settings.rate) || 0.9) / 0.9; }
const Voice = {
  synth: ('speechSynthesis' in window) ? window.speechSynthesis : null,
  list: [], playing: false, token: 0,
  load() { if (!this.synth) return; try { this.list = this.synth.getVoices() || []; } catch (e) { this.list = []; } },
  pick(lang, alt) {
    const L = this.list.filter(v => (v.lang || '').replace('_', '-').toLowerCase().startsWith(lang.toLowerCase()));
    if (!L.length) return this.list.find(v => /^en/i.test(v.lang)) || null;
    const good = L.filter(v => /natural|premium|enhanced|google|neural/i.test(v.name));
    const pool = good.length ? good : L;
    return pool[alt ? Math.min(1, pool.length - 1) : 0];
  },
  stop() { this.token++; this.playing = false; Player.stop(); try { this.synth && this.synth.cancel(); } catch (e) { } try { Cloud.tts && Cloud.tts.stop(); } catch (e) { } },
  /* fichiers audio : files = chemins ; lines = repli en synthèse si un fichier manque */
  playFiles(files, onend, rate, lines) {
    this.stop(); const tok = this.token; this.playing = true;
    Player.play(files, audioRate(rate), () => { if (tok !== this.token) return; this.playing = false; onend && onend(); }, () => { if (tok !== this.token) return; if (lines) this.play(lines, onend, true); else { this.playing = false; onend && onend('error'); } });
    return true;
  },
  /* lines : [{text, lang:'en-GB'|'en-US', alt}] */
  play(lines, onend, noFiles) {
    if (!noFiles && lines.length) {
      const IDX = (window.AUDIO_IDX && AUDIO_IDX.text) || {}, f = lines.map(l => IDX[audioKey(l.text)]), planche = f.every(Boolean);
      /* mots isolés, enregistrés avec les voix des questions dans les deux accents (dico.js) ; mot : passent avant les planches */
      const m = window.Dico && (lines[0].mot || !planche) ? lines.map(l => Dico.son(l.text, l.lang, l.pos)) : [null];
      if (m.every(Boolean)) {
        this.stop(); const tok = this.token, vif = () => tok === this.token, repli = () => { if (vif()) this.play(lines, onend, true); }; this.playing = true;
        Promise.all(m.map(Dico.adresse)).then(u => { if (vif()) Player.play(u, audioRate(lines[0].rate), () => { if (vif()) { this.playing = false; onend && onend(); } }, repli); }, repli);
        return true;
      }
      if (planche) return this.playFiles(f, onend, lines[0].rate, lines);
    }
    this.stop();
    const tok = this.token; this.playing = true;
    const done = () => { if (tok !== this.token) return; this.playing = false; onend && onend(); };
    if (!this.list.length) this.load();
    if (this.synth && this.list.length) {
      lines.forEach((l, i) => {
        const u = new SpeechSynthesisUtterance(l.text);
        const v = this.pick(l.lang || 'en-US', l.alt);
        if (v) u.voice = v; u.lang = (v && v.lang) || l.lang || 'en-US';
        u.rate = l.rate || S.settings.rate || 0.9;
        if (i === lines.length - 1) { u.onend = done; u.onerror = done; }
        this.synth.speak(u);
      });
      return true;
    }
    if (Cloud.tts) {
      Cloud.tts.speak(lines.map(l => ({ text: l.text, voice: l.lang === 'en-GB' ? (l.alt ? 'glassy' : 'airy') : (l.alt ? 'rounded' : 'buttery'), language: 'en', rate: l.rate || S.settings.rate || 0.9 }))).then(done, done);
      return true;
    }
    this.playing = false; toast('Aucune voix anglaise disponible sur cet appareil. Le texte est affiché.'); onend && onend('none');
    return false;
  },
  say(text, lang) { return this.play([{ text, lang: lang || 'en-GB' }]); }
};
if (Voice.synth) { Voice.load(); try { Voice.synth.onvoiceschanged = () => Voice.load(); } catch (e) { } }
function accentPair() { const a = S.settings.accent; if (a === 'uk') return ['en-GB', 'en-GB']; if (a === 'us') return ['en-US', 'en-US']; return Math.random() < .5 ? ['en-GB', 'en-US'] : ['en-US', 'en-GB']; }

/* ===== Petits composants ===== */
let toastTimer;
function toast(msg) {
  let t = $('#toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 3200);
}
const ICON = {
  /* Icônes au trait V4 (24 px, currentColor) : onglets t*, puis usage général */
  tMission: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="1.5"/><rect x="9" y="2.5" width="6" height="3" rx="1"/><path d="M8.5 10h7M8.5 14h7M8.5 18h4"/></svg>',
  tReview: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="13" height="13" rx="1.5"/><path d="M7 7V5.5A1.5 1.5 0 0 1 8.5 4H19.5A1.5 1.5 0 0 1 21 5.5v10a1.5 1.5 0 0 1-1.5 1.5H16"/><path d="M6.5 12.5l2 2 4-4.5"/></svg>',
  tWords: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z"/></svg>',
  tTravel: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>',
  tToeic: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/></svg>',
  check: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12l6 6L20 6"/></svg>',
  cross: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  target: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><path d="M12 1.5V5M12 19v3.5M1.5 12H5M19 12h3.5"/></svg>',
  book: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z"/></svg>',
  ear: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-5.5 1.6"/><path d="M10 9a2 2 0 0 1 4 0"/></svg>',
  speaker: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
  medal: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="5"/><path d="M8.5 13L7 22l5-2.5 5 2.5-1.5-9"/></svg>',
  clock: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  flag: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>',
  chev: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
  back: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  pen: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/></svg>',
  chart: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20V4M4 20h16"/><path d="M7 15l4-4 3 3 5-6"/></svg>',
  retry: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>',
  play: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>',
  stop: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  photo: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M8 5l1.5-2h5L16 5"/></svg>',
  mic: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  gear: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>'
};
