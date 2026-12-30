"""Tout le contenu, une fois : chaque question avant et après la réponse, chaque exercice des bases, chaque fiche de mot, de grammaire et de ville, chaque tâche orale ou écrite.
À chaque écran : pas d'erreur, pas d'écran bloqué, rien qui déborde à 360 points, aucun « undefined ». Usage : python3 tests/tout.py"""
from outils import *; from playwright.sync_api import sync_playwright
import time, sys
OUTILS = """()=>{Voice.playFiles=()=>true;Voice.play=()=>true;UI.anim=false;S.install={no:true};GBOTMission.declare('c');S.tests.S=S.tests.W=true;window.scrollTo=()=>{};const bl=%s;
 window.__P=[];window.__n=0;window.__vu=t=>{__n++;const b=bl();if(b)__P.push(t+' : '+b);const l=document.documentElement.scrollWidth;if(l>innerWidth)__P.push(t+' : déborde ('+l+')');const m=document.querySelector('#app').innerText.match(/.{0,30}(undefined|\\bNaN\\b|\\[object ).{0,20}/);if(m)__P.push(t+' : « '+m[0]+' »')};
 window.__rend=()=>{const r=[__P.slice(0,12),__P.length,__n];__P=[];__n=0;return r}}""" % BLOQUE
UNITES = """L=>{for(const id of L){const u=UNITS[id];startRun({mode:'practice',title:'x',qids:unitQids(u),K:0,back:'toeic'});let k=0;
  while(RUN&&!RUN.done&&UI.screen==='run'&&k++<12){const q=curQid();if(!q)break;__vu(id+' question');
   if(isGroupPart(u)){RUN.gp=null;RUN.gsel={};groupIds(u).forEach((x,i)=>{RUN.gsel[x]=(Q[x].q.a+(k+i)%2)%Q[x].q.o.length});answerGroup();if(RUN&&UI.screen==='run')__vu(id+' corrigé')}
   else if(u.p===7){groupIds(u).forEach((x,i)=>ACT.p7pick({dataset:{q:x,k:String((Q[x].q.a+i%2)%4)}}));if(UI.screen==='run')__vu(id+' corrigé')}
   else{ACT.pick({dataset:{k:String((Q[q].q.a+k%2)%Q[q].q.o.length)}});if(UI.screen==='run')__vu(id+' corrigé')}
   nextQ()}
  if(UI.screen==='summary')__vu(id+' bilan');RUN=null}return __rend()}"""
s, u = serveur(); TOT = 0; KO = []
def bilan(nom, r):
    global TOT; TOT += r[2]; KO.extend(r[0]); print(f'  {"ok " if not r[1] else "ÉCHEC"} {nom} : {r[2]} écrans' + (f', {r[1]} problème(s)\n      ' + '\n      '.join(r[0]) if r[1] else ''))
with sync_playwright() as p:
    b, c, g, err = tel(p, w=360, h=700, service_workers='block'); g.goto(u); g.wait_for_timeout(800); g.evaluate(OUTILS)
    for P in range(1, 8):
        L = g.evaluate('p=>BANK.units.filter(u=>u.p===p).map(u=>u.id)', P); R0 = [[], 0, 0]
        for i in range(0, len(L), 40): r = g.evaluate(UNITES, L[i:i + 40]); R0[0] += r[0]; R0[1] += r[1]; R0[2] += r[2]
        bilan(f'Part {P}, {len(L)} questions ou groupes', R0)
    bilan('bases : mots', g.evaluate("()=>{go('today');const m=S.mission;for(const v of BANK.vocab){m.base=[{k:'w',id:v.id,c:[v.id].concat(BANK.vocab.filter(x=>x.id!==v.id&&x.pos===v.pos).slice(0,3).map(x=>x.id))}];m.bi=0;go('base');__vu('mot '+v.w);const x=document.querySelector('[data-act=mispick]');if(x){x.click();__vu('mot '+v.w+' corrigé')}else __P.push('mot '+v.w+' : pas de réponse à toucher')}return __rend()}"))
    bilan('bases : grammaire', g.evaluate("()=>{const m=S.mission;for(const q of BANK.grammar)(q.qs||[]).forEach((_,i)=>{m.base=[{k:'g',id:q.id,i}];m.bi=0;go('base');__vu('règle '+q.id+' '+i);const x=document.querySelectorAll('[data-act=mispick]');if(x.length){x[x.length-1].click();__vu('règle '+q.id+' '+i+' corrigé')}else __P.push('règle '+q.id+' '+i+' : pas de réponse à toucher')});return __rend()}"))
    bilan('bases : paires', g.evaluate("()=>{const m=S.mission;for(const q of BANK.drills.pairs||[]){m.base=[{k:'p',id:q.id}];m.bi=0;go('base');__vu('paire '+q.id);const x=document.querySelector('[data-act=mispick]');if(x){x.click();__vu('paire '+q.id+' corrigé')}else __P.push('paire '+q.id+' : pas de réponse à toucher')}S.mission=null;return __rend()}"))
    bilan('fiches de mots', g.evaluate("()=>{for(const v of BANK.vocab){go('revdetail',{revCard:v.id});__vu('fiche '+v.w)}return __rend()}")); bilan('fiches de grammaire', g.evaluate("()=>{for(const k of GBOTReview.gorder){go('revdetail',{revCard:k});__vu('fiche '+k)}return __rend()}"))
    bilan('villes', g.evaluate("()=>{const t=dayStr();S.travel={unlocked:BANK.cities.map((c,i)=>({id:c.id,d:addDays(t,i-60)})),vu:60};for(const c of BANK.cities){go('city',{city:c.id});__vu('ville '+c.name)}return __rend()}"))
    bilan('oral et écrit', g.evaluate("()=>{for(const t of BANK.speaking.concat(BANK.writing)){swNew([t],'train',{back:'sw'});go('swrun');__vu('tâche '+t.id)}window.SW=null;return __rend()}"))
    bilan('oreille', g.evaluate("()=>{go('lpairs');[...document.querySelectorAll('[data-act=drPairs]')].map(e=>e.dataset.cat).forEach(c=>{ACT.drPairs({dataset:{cat:c}});__vu('paires '+c)});go('ldict');[...document.querySelectorAll('[data-act=drDict]')].map(e=>e.dataset.lvl).forEach(l=>{ACT.drDict({dataset:{lvl:l}});__vu('dictée '+l)});return __rend()}"))
    if err: KO += err[:8]; print('  ÉCHEC erreurs :\n      ' + '\n      '.join(err[:8]))
    # Gestes que le hasard atteint rarement : on y va directement, on touche, l'écran reste libre
    SC = "startMock();document.querySelectorAll('details').forEach(d=>d.open=true);document.querySelector('[data-act=mocksealed]').click();"
    RARES = [('dictée finie : réécouter une phrase', "S.mission=null;ACT.drDict({dataset:{lvl:1}});let n=0;while(UI.screen==='ldrill'&&n++<60){const c=document.querySelector('[data-act=drCorrect]'),t=document.querySelector('#app textarea,#app input');if(t){t.value='the report is on the desk';t.dispatchEvent(new Event('input',{bubbles:true}))}if(c)c.click();const x=document.querySelector('[data-act=drNext]');if(x)x.click()}", '[data-act=drSayText]', 'ldone'),
     ('carte de mot : écouter', "S.deck=BANK.vocab.slice(0,8).map(v=>v.id);S.deck.forEach(i=>S.srs[i]={n:2,c:1,due:dayStr(),iv:1,h:[1],x:0});GBOTReview.startSession(8,{kind:'v'})", '[data-act=rvAudio]', 'session'),
     ('oral : quitter, puis rester', "swNew(BANK.writing.filter(t=>t.type==='picture').slice(0,5),'train',{back:'sw'});SW.askQuit=true;go('swrun')", '[data-act=swquitno]', 'swrun'),
     ('oral : quitter pour de bon', "swNew([BANK.speaking[0]],'train',{back:'sw'});SW.askQuit=true;go('swrun')", '[data-act=swquitok]', None),
     ('examen corrigé : seulement les erreurs', SC + "let n=0;while(RUN&&!RUN.done&&RUN.x&&n++<9){const X=RUN.x;X.blocks[X.b].ids.forEach((id,i)=>{X.sel[id]=i%3?Q[id].q.a:0});ACT.exend();if(RUN&&!RUN.done&&RUN.x.inter)ACT.exnow()}", '[data-act=exfilt][data-v]:not([data-v=""])', 'summary'),
     ('examen : demander à rendre', SC + "ACT.exend();if(RUN.x.inter)ACT.exnow();if(!document.querySelector('[data-act=exask]'))ACT.exgrid()", '[data-act=exask]', 'run'),
     ('thème : la suite de la liste', "RUN=null;go('words');ACT.wdTheme({dataset:{th:Object.keys(BANK.themes)[0]}})", '[data-act=wdMore]', 'words'),
     ('dictionnaire en panne : réessayer', "UI.wtheme=null;Object.defineProperty(Dico,'pret',{value:false,configurable:true});Object.defineProperty(Dico,'panne',{value:true,configurable:true});UI.vq='zebra';go('review',{revFilter:'v'});const q=document.querySelector('#vq');if(q){q.value='zebra';q.dispatchEvent(new Event('input',{bubbles:true}))}", '[data-act=voCharge]', 'review'),
     ('réglages : effacer, annuler', "go('settings');ACT.askreset()", '[data-act=noreset]', 'settings'), ('réglages : tout effacer', "go('settings');ACT.askreset()", '[data-act=reset]', None)]
    n0 = len(KO)
    for nom, js, sel, ecran in RARES:
        err.clear()
        try: g.evaluate('()=>{RUN=null;UI.mcont=null;' + js + '}'); g.wait_for_timeout(350); e = g.locator(sel).first; e.scroll_into_view_if_needed(timeout=2500); e.tap(timeout=2500); g.wait_for_timeout(250)
        except Exception as x: KO.append(f'{nom} : {str(x)[:160]}'); continue
        pb = bloque(g) or (err[0] if err else '') or ('' if not ecran or g.evaluate('UI.screen') == ecran else 'écran ' + g.evaluate('UI.screen')); TOT += 1
        if pb: KO.append(f'{nom} : {pb}')
    print(f'  {"ÉCHEC" if len(KO) > n0 else "ok "} gestes rares : {len(RARES)}' + ''.join('\n      ' + k for k in KO[n0:]))
    b.close()
print(f'\n{TOT} écrans affichés, ' + (f'{len(KO)} problème(s)' if KO else 'aucun problème')); sys.exit(1 if KO else 0)
