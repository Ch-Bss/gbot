"""Parcours automatique dans Chrome (téléphone simulé) : installation, entrée, mission, Part 7, test de niveau, examen blanc, code de reprise, hors ligne.
Usage : python3 tests/parcours.py   (après python3 tools/construire.py site)"""
import sys, json
from outils import *
from playwright.sync_api import sync_playwright
KO = []
def ok(c, l):
    print(('  ok     ' if c else '  ÉCHEC  ') + l); KO.append(l) if not c else None
JOUE = """(k)=>{const u=Q[curQid()].u;Voice.stop();const id=curQid();
 if(isGroupPart(u)||(u.p===7&&!RUN.feedback)){RUN.gp=null;RUN.gsel={};groupIds(u).forEach(q=>{RUN.gsel[q]=k<0?Q[q].q.a:k%Q[q].q.o.length});answerGroup();if(RUN&&RUN.feedback)nextQ()}
 else if(u.p===7){groupIds(u).forEach(q=>ACT.p7pick({dataset:{q,k:String(k<0?Q[q].q.a:k%4)}}));nextQ()}
 else if(RUN.feedback){ACT.pick({dataset:{k:String(k<0?Q[id].q.a:k%Q[id].q.o.length)}});nextQ()}
 else{RUN.sel=k<0?Q[id].q.a:k%Q[id].q.o.length;ACT.validate()}}"""
DEB = "(()=>{const w=document.documentElement.clientWidth;return [...document.querySelectorAll('#app *')].filter(e=>{const r=e.getBoundingClientRect();if(!(r.right>w+1&&r.width>0))return false;for(let p=e.parentElement;p;p=p.parentElement){const o=getComputedStyle(p).overflowX;if(o==='auto'||o==='scroll'||o==='hidden')return false}return true}).slice(0,3).map(e=>(e.className&&e.className.baseVal!==undefined?'svg':e.className||e.tagName)+' '+Math.round(e.getBoundingClientRect().right-w)+'px')})()"
s, u = serveur()
with sync_playwright() as p:
    print('Installation et entrée'); b, c, g, err = tel(p); g.goto(u); g.wait_for_timeout(1000)
    ok('INSTALLE' in g.inner_text('#app'), "l'écran d'installation passe en premier sur iPhone"); ok('Sur l' in g.inner_text('#app'), 'étapes iPhone affichées')
    g.click('[data-act=insno]'); ok('score officiel' in g.inner_text('#app'), 'question sur le dernier score officiel'); ok('not endorsed or approved by ETS' in g.inner_text('#app'), 'mention ETS sur l\'écran d\'ouverture')
    g.click('[data-act=declare][data-k=a]'); ok(g.evaluate('UI.screen') == 'today', 'un toucher mène à la mission'); g.click('[data-act=misgo]'); ok(g.evaluate('UI.screen') == 'base', 'deuxième toucher : premier exercice')
    print('Mission'); n = 0
    while g.evaluate('UI.screen') == 'base': g.click('[data-act=mispick] >> nth=0'); ok(g.locator('.opt.ok,.dr-word.ok').count() == 1, 'correction visible') if n in (0, 8) else None; g.click('[data-act=misnextq]'); n += 1
    ok(n == 16, f'16 exercices de base ({n})'); g.click('[data-act=misgo]'); ok(g.evaluate('UI.screen') == 'msheet', 'fiche méthode'); g.click('[data-act=mcont][data-read]'); ok(g.evaluate('UI.screen') == 'run', 'questions juste après la fiche')
    foc = g.evaluate("RUN.qids.filter(id=>Q[id].u.p===S.mission.focus).length"); ok(foc >= 2, f'la partie de la fiche est travaillée ({foc} questions)')
    g.evaluate(JOUE, 1); idx = g.evaluate('S.today.idx'); g.reload(); g.wait_for_timeout(700); g.evaluate("go('today')"); ok('Continuer' in g.inner_text('.m-go'), 'fermeture en pleine série : la mission reprend'); g.click('[data-act=misgo]'); ok(g.evaluate('RUN.idx') == idx, 'au même endroit')
    k = 0
    while g.evaluate('UI.screen') == 'run' and k < 40: g.evaluate(JOUE, k % 3 - 1); k += 1
    ok(g.evaluate('UI.screen') == 'summary', 'débriefing'); g.evaluate("go('today')"); ok('ACCOMPLIE' in g.inner_text('#app'), 'mission accomplie'); ok(g.evaluate("S.travel.unlocked.length") == 1, 'une ville débloquée'); ok(0 < g.evaluate("S.deck.length") <= 4, 'quatre nouvelles cartes au plus')
    ok(not re.search(r'\d{3} ± |score estimé', g.inner_text('#app'), re.I), "pas de score sur l'accueil")
    print('Part 7 sur une page')
    g.evaluate("(()=>{const u=BANK.units.find(u=>u.p===7&&u.qs.length===3&&!u.mock);startRun({mode:'practice',title:'t',qids:unitQids(u).concat(unitQids(BANK.units.find(v=>v.p===7&&v!==u&&!v.mock))),K:10,back:'toeic'})})()")
    ok(g.locator('.r-q').count() == 3, 'les trois questions sont sous le texte'); g.click('[data-act=p7go][data-to=p7q]'); g.wait_for_timeout(900); y = g.evaluate('scrollY'); ok(y > 200, 'le bouton Questions descend aux questions')
    g.click('[data-act=p7pick] >> nth=0'); g.wait_for_timeout(200); ok(abs(g.evaluate('scrollY') - y) < 4, 'la page ne remonte pas après une réponse'); ok(g.locator('.r-expl').count() == 1, 'correction sous la question')
    g.click('.r-q:nth-of-type(2) [data-act=p7skip]'); g.evaluate("document.querySelectorAll('[data-act=p7pick]:not([disabled])')[1].click()"); ok(g.locator('.r-foot .btn').count() == 1, 'bouton Question suivante quand tout est répondu'); g.click('.r-foot .btn'); ok(g.evaluate('RUN.idx') == 3, 'passage au texte suivant')
    print('Test de niveau'); g.evaluate("beginPlacement()"); k = 0
    while g.evaluate('UI.screen') == 'run' and k < 80: g.evaluate(JOUE, -1 if k % 2 else 1); k += 1
    ok(g.evaluate('UI.screen') == 'plresult', f'résultat du test ({k} écrans)'); ok(re.search(r'\d+ à \d+', g.inner_text('#app')) is not None, 'résultat donné en fourchette'); g.evaluate("go('toeic')"); ok('jamais comparée' in g.inner_text('#app'), "avertissement sur l'estimation")
    print('Test proposé à l\'entrée, pause et reprise'); b3, c3, g3, e3 = tel(p); g3.goto(u); g3.wait_for_timeout(800); g3.click('[data-act=insno]')
    ok('Passer le test de niveau' in g3.inner_text('#app'), "le test de 30 minutes est proposé à l'entrée"); g3.click('.m-test'); ok(g3.evaluate('UI.screen') == 'plchoice', 'il explique la formule avant de commencer'); g3.click('[aria-label=Retour]'); ok(g3.evaluate('UI.screen') == 'opening', "retour à l'entrée")
    g3.click('.m-test'); g3.click('[data-act=plformula][data-f=lr]'); k = 0
    while g3.evaluate('RUN.idx') < 7: g3.evaluate(JOUE, -1 if k % 2 else 1); k += 1
    q = g3.evaluate('curQid()'); r = g3.evaluate('plRange()'); g3.reload(); g3.wait_for_timeout(700); g3.evaluate("go('opening')"); ok('Reprendre le test' in g3.inner_text('.m-test'), 'application fermée en plein test : ' + g3.inner_text('.m-test'))
    g3.click('.m-test'); ok(g3.evaluate('curQid()') == q and abs(g3.evaluate('plRange().m') - r['m']) < .01, 'reprise à la même question, même estimation')
    g3.click('[data-act=quit]'); ok('pause' in g3.inner_text('#toast') and 'Reprendre' in g3.inner_text('#app'), 'pause volontaire : reprise proposée'); g3.click('.m-test'); k = 0
    while g3.evaluate('UI.screen') == 'run' and k < 80: g3.evaluate(JOUE, -1 if k % 2 else 1); k += 1
    ok(g3.evaluate('UI.screen') == 'plresult' and g3.evaluate('S.plRun') is None, 'test terminé après deux reprises'); g3.evaluate("go('today')"); ok('ACCOMPLIE' in g3.inner_text('#app') or 'compte comme mission' in g3.inner_text('#app'), 'il compte comme mission du jour'); ok(not e3, 'aucune erreur de programme ' + str(e3[:1])); b3.close()
    print('Examens blancs (le rythme est contrôlé par examen.py)')
    for act, nb in (('mocksealed', 200), ('mockstart', 200), ('mockmsa', 90)):
        g.evaluate("startMock();document.querySelectorAll('details').forEach(d=>d.open=true)"); g.locator(f'[data-act={act}]').first.click(); n = g.evaluate("""(()=>{let n=0;while(RUN&&!RUN.done&&RUN.x&&n++<9){const X=RUN.x;X.blocks[X.b].ids.forEach((id,i)=>{X.sel[id]=i%3?Q[id].q.a:0});ACT.exend();if(RUN&&!RUN.done&&RUN.x.inter)ACT.exnow()}return n})()"""); ok(g.evaluate('UI.screen') == 'summary' and g.evaluate("(m=>m.raw.L[1]+m.raw.R[1])(S.mocks.at(-1))") == nb, f'{act} : {nb} questions, score ' + str(g.evaluate('S.mocks.at(-1).total')))
    print('Score officiel'); g.evaluate("go('toeic')"); g.click('[data-act=offopen]'); g.fill('#ofL', '400'); g.fill('#ofR', '333'); g.click('[data-act=offsave]'); ok('de 5 en 5' in g.inner_text('.of-err'), 'saisie impossible refusée'); g.fill('#ofR', '380'); g.fill('#ofD', '2026-12-10'); av = g.evaluate('totalEst()'); g.click('[data-act=offsave]'); ap = g.evaluate('totalEst()')
    ok('780' in g.inner_text('.of-row') and abs(ap - 780) < abs(av - 780) and abs(ap - 780) <= 40, f'niveau recalé : {av} puis {ap} pour un officiel à 780'); g.reload(); g.wait_for_timeout(700); g.evaluate("go('toeic')"); ok('780' in g.inner_text('.of-row'), 'score officiel conservé')
    print('Rappel quotidien'); g.evaluate("S.rappel=null;save();go('today')"); g.click('[data-act=go][data-to=rappel]'); g.select_option('#rph', '07-30'); g.wait_for_timeout(100); h = g.get_attribute('text=Ajouter à mon calendrier', 'href'); ok(h.startswith('http:') and h.endswith('/rappels/07-30.ics'), 'fichier de 7 h 30, ouvert hors de l\'application sur iPhone'); r = g.evaluate("fetch('rappels/07-30.ics').then(async r=>[r.status,r.headers.get('content-type'),(await r.text()).slice(0,15)])"); ok(r[0] == 200 and r[2] == 'BEGIN:VCALENDAR', 'fichier de calendrier servi tel quel, pas la page : ' + str(r[1]))
    print('Code de reprise'); code = g.evaluate('packCode()'); av = g.evaluate("JSON.stringify([S.days,S.deck.length,S.est])"); ok(code.startswith('GBOT2:'), f'code compressé, {len(code)} caractères (ancien format : {len(g.evaluate("exportCode()"))})')
    b2, c2, g2, e2 = tel(p); g2.goto(u); g2.wait_for_timeout(700); g2.click('[data-act=insno]'); g2.click('text=J\'ai un code de reprise'); g2.fill('#codein', code[:40] + ' \n' + code[40:]); g2.click('[data-act=importcode]'); g2.wait_for_timeout(500)
    ok(g2.evaluate("JSON.stringify([S.days,S.deck.length,S.est])") == av, "progression identique sur l'autre téléphone, même avec des espaces dans le code"); g2.evaluate("go('settings')"); g2.fill('#codein', code[:200]); g2.click('[data-act=importcode]'); g2.wait_for_timeout(300); ok('pas complet' in g2.inner_text('#toast'), 'code tronqué : message clair'); b2.close()
    ok(not err, 'aucune erreur de programme ' + str(err[:3])); b.close()
    print('Changement de jour'); import datetime
    b, c, g, err = tel(p); g.clock.install(time=datetime.datetime(2027, 1, 7, 23, 40)); g.goto(u); g.clock.run_for(800); g.click('[data-act=insno]'); g.click('[data-act=declare][data-k=a]'); g.click('[data-act=misgo]'); g.click('[data-act=mispick] >> nth=0'); g.click('[data-act=misnextq]')
    J = "(()=>document.dispatchEvent(new Event('visibilitychange')))()"
    g.clock.fast_forward(50 * 60 * 1000); g.evaluate(J); ok(g.evaluate("dayStr()") == '2027-01-07' and g.evaluate('S.mission.bi') == 1 and g.evaluate('UI.screen') == 'base', 'à minuit et demi : la mission commencée le soir continue')
    n = 0
    while g.evaluate('UI.screen') == 'base': g.click('[data-act=mispick] >> nth=0'); g.click('[data-act=misnextq]')
    g.click('[data-act=misgo]'); g.click('[data-act=mcont][data-read]')
    while g.evaluate('UI.screen') == 'run' and n < 40: g.evaluate(JOUE, -1); n += 1
    ok(g.evaluate("S.days['2027-01-07'].sets") == 1, 'mission finie à 0 h 30 : comptée le bon jour'); g.evaluate("go('today')"); ok('ACCOMPLIE' in g.inner_text('#app'), 'mission accomplie affichée')
    g.clock.fast_forward(9 * 3600 * 1000); g.evaluate(J); g.evaluate("go('today')"); ok(g.evaluate("S.mission.date") == '2027-01-08' and 'ACCOMPLIE' not in g.inner_text('#app'), "réveil le lendemain matin, sans fermer l'application : nouvelle mission")
    ok(g.evaluate("S.mission.cards.n") >= 1 and 'SÉRIE' not in g.inner_text('#app') or g.evaluate('streak()') == 1, f"cartes de la veille à revoir : {g.evaluate('S.mission.cards.n')}"); ok(not err, 'aucune erreur de programme ' + str(err[:1])); b.close()
    print('Débordements'); vues = ['opening', 'today', 'review', 'words', 'travel', 'toeic', 'plan', 'traps', 'method', 'listen', 'lpairs', 'ldict', 'settings', 'plchoice', 'sw', 'install']
    for w in (360, 390):
        b, c, g, err = tel(p, w=w, h=740); g.goto(u); g.wait_for_timeout(600); g.click('[data-act=insno]'); g.click('[data-act=declare][data-k=c]')
        D = {v: g.evaluate("(v)=>{go(v);return " + DEB + "}", v) for v in vues}; D = {k: v for k, v in D.items() if v}; ok(not D, f'{w} px : aucun débordement {D}'); b.close()
    print('Hors ligne'); b, c, g, err = tel(p); g.goto(u); g.wait_for_timeout(1500); ok(g.evaluate("window.GBOT_MEDIA") is None, "rien n'est téléchargé d'avance tant que l'application n'est pas installée"); g.click('[data-act=insno]'); g.wait_for_function("window.GBOT_MEDIA&&GBOT_MEDIA.done>=GBOT_MEDIA.total", timeout=120000); g.evaluate("S.settings.theme='dark';save()"); g.evaluate("go('settings')"); ok('Prêt sans réseau' in g.inner_text('#offline'), 'réglages : « Prêt sans réseau »'); s.shutdown(); s.server_close(); c.set_offline(True)
    g.reload(); g.wait_for_timeout(900); ok(g.evaluate("S.settings.theme") == 'dark', 'sans réseau : ouverture et réglage gardés')
    A = g.evaluate("""async()=>{const r=[];for(const id of ['p1-001','p2-134','p3-211','p4-101']){const ix=AUDIO_IDX.units[id];if(!ix){r.push([id,'absent']);continue}const [,n,a]=ix.split(':');r.push(await new Promise(k=>{const x=new Audio('audio/'+n+'.mp3');x.onerror=()=>k([id,'erreur']);x.onloadedmetadata=()=>{x.currentTime=+a+1};x.onseeked=()=>k([id,Math.abs(x.currentTime-a-1)<.2?'ok':'décalé']);x.load()}))}const i=new Image();r.push(await new Promise(k=>{i.onload=()=>k(['photo','ok']);i.onerror=()=>k(['photo','erreur']);i.src='img/p1/p1-001.jpg'}));return r}""")
    ok(all(x[1] == 'ok' for x in A), 'sons et photos sans réseau ' + str(A)); b.close()
print(f'\n{len(KO)} échec(s)' if KO else '\nTout passe'); sys.exit(bool(KO))
