// Élève simulé : fait tourner le vrai code de l'application dans Node, avec une horloge et un hasard reproductibles
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..', 'src') + '/';
function make(seed) {
  let s = seed >>> 0; const rnd = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const RD = Date, base = new RD(2027, 0, 6, 9).getTime(), clk = { off: 0 };
  class FD extends RD { constructor(...a) { if (a.length) super(...a); else super(base + clk.off); } static now() { return base + clk.off; } }
  const srcs = [...fs.readFileSync(root + 'index.html', 'utf8').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
  const store = {};
  const el = () => ({ classList: { toggle() { }, add() { }, remove() { }, contains() { return false; } }, dataset: {}, style: {}, setAttribute() { }, removeAttribute() { }, hasAttribute() { return false; }, appendChild() { }, after() { }, remove() { }, querySelector() { return null; }, querySelectorAll() { return []; }, addEventListener() { }, innerHTML: '', scrollIntoView() { }, focus() { }, select() { } });
  const M = Object.create(Math); for (const k of Object.getOwnPropertyNames(Math)) M[k] = Math[k]; M.random = rnd;
  const ctx = { console, Date: FD, Math: M, setInterval: () => 0, setTimeout: () => 0, clearTimeout: () => 0, clearInterval: () => 0, navigator: {}, matchMedia: () => ({ matches: false }), NodeFilter: { SHOW_TEXT: 4 }, location: { hash: '' }, history: { replaceState() { } }, localStorage: { getItem: k => store[k] ?? null, setItem(k, v) { store[k] = v; } }, btoa: x => Buffer.from(x, 'binary').toString('base64'), atob: x => Buffer.from(x, 'base64').toString('binary'), escape, unescape, URL, performance: { now: () => clk.off } };
  ctx.document = { querySelector: () => el(), querySelectorAll: () => [], getElementById: () => null, createElement: () => el(), createTreeWalker: () => ({ nextNode: () => null }), addEventListener() { }, body: el(), documentElement: Object.assign(el(), { dataset: {} }) };
  ctx.window = ctx; ctx.scrollTo = () => { }; ctx.addEventListener = () => { }; ctx.Audio = function () { return { play() { }, pause() { } }; }; ctx.Image = function () { };
  vm.createContext(ctx);
  if (!make.code) {
    let c = ''; for (const f of srcs) { if (f === 'js/boot.js') continue; c += '\n;' + fs.readFileSync(root + f, 'utf8').replace(/^'use strict';/m, ''); }
    c += '\n;indexBank(); globalThis.__x={BANK,Q,UNITS,PART,pCorrect,get S(){return S},set S(v){S=v},freshState,todaySet,startRun,answer,nextQ,answerGroup,isGroupPart,groupIds,curQid,beginPlacement,totalEst,estPm,unitQids,sealCompose,exportCode,packCode,importCode,trapStats,trapCode,VIEWS,ACT,UI,dayStr,secOf,nopt,get RUN(){return RUN},migrate,GM:window.GBOTMission,R:window.GBOTReview,missionCounts:window.missionCounts,audioRef,PARTS:PART,estRange,lvlFor};';
    make.code = new vm.Script(c, { filename: 'gbot.js' });
  }
  make.code.runInContext(ctx);
  const x = ctx.__x; x.clk = clk; x.rnd = rnd; x.ctx = ctx; return x;
}
// Réponse à une question d'examen : modèle de l'application ; weak = { code de piège : facteur }
function pick(x, qid, ab, o) {
  const { u, q } = x.Q[qid]; let p = x.pCorrect(ab[x.PART[u.p].s], u.d, q.o.length); const c = 1 / q.o.length;
  if (o.weak && x.trapCode(qid) === o.weak) p = c + (p - c) * 0.35;
  if (x.S.seen[qid] && x.S.seen[qid][0] && x.rnd() < (o.mem || 0)) p = 1;
  if (x.rnd() < p) return q.a; let k; do { k = Math.floor(x.rnd() * q.o.length); } while (k === q.a); return k;
}
function playRun(x, ab, o = {}) {
  let g = 0;
  while (x.RUN && !x.RUN.done && g++ < 900) {
    const id = x.curQid(); if (!id) break; const u = x.Q[id].u;
    if (x.isGroupPart(u) || (u.p === 7 && !x.RUN.feedback)) { const ids = x.groupIds(u); x.RUN.gsel = {}; ids.forEach(q => { x.RUN.gsel[q] = pick(x, q, ab, o); }); x.answerGroup(); if (x.RUN && x.RUN.feedback) x.nextQ(); }
    else if (u.p === 7) { x.groupIds(u).forEach(q => { if (!x.RUN.ans[q]) x.ACT.p7pick({ dataset: { q, k: String(pick(x, q, ab, o)) } }); }); x.nextQ(); }
    else { x.answer(pick(x, id, ab, o)); x.nextQ(); }
  }
}
// Une journée : cartes, bases, fiche, questions. pb(k) = réussite aux exercices de base
function day(x, ab, o = {}) {
  const m = x.GM.mission(), r = { cards: m.cards.n, base: [0, 0], exam: [0, 0], lv: m.lv, sheet: m.sheet };
  if (m.cards.n) { const ids = x.R.buildPool(20).ids; ids.forEach(id => x.R.rate(id, x.rnd() < (o.pc || .85) ? 2 : 0)); m.cards.done = true; }
  m.base.forEach((b, i) => { m.bi = i; const ok = x.rnd() < o.pb(b.k); let k; if (b.k === 'p') k = ok ? b.w : b.w === 'a' ? 'b' : 'a'; else { const n = b.k === 'w' ? b.c.length : x.BANK.gramIdx[b.id].qs[b.i].o.length, a = b.k === 'w' ? b.c.indexOf(b.id) : x.BANK.gramIdx[b.id].qs[b.i].a; k = a; if (!ok) do { k = Math.floor(x.rnd() * n); } while (k === a); } x.ACT.mispick({ dataset: { k: String(k) } }); r.base[0] += m.base[i].ok; r.base[1]++; });
  m.bi = m.base.length;
  if (m.sheet) { const M = x.S.method || (x.S.method = {}); M.seen = M.seen || {}; M.seen[m.sheet] = x.dayStr(); m.sheetDone = true; }
  const T = x.todaySet(); r.n = T.qids.length; r.rep = T.qids.filter(id => x.S.seen[id] && !T.retry.includes(id)).length; r.reok = [...new Set(T.qids.filter(id => !T.retry.includes(id)).map(id => x.Q[id].u))].filter(u => x.unitQids(u).every(id => { const e = x.S.seen[id]; return e && e[1] === e[0]; })).length; r.qids = T.qids.slice(); r.retry = T.retry.slice();
  r.min = x.GM.steps().reduce((s, e) => s + e.min, 0);
  x.GM.missionGo(); playRun(x, ab, o);
  T.qids.forEach(id => { if (T.retry.includes(id)) return; r.exam[1]++; if (T.ans[id] && T.ans[id].ok) r.exam[0]++; });
  return r;
}
module.exports = { make, playRun, day, pick };
