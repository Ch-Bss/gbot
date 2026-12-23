"""Passage d'une sauvegarde V7 (application en ligne) à la V8 : rien ne doit se perdre.
Usage : python3 tests/migration.py <dossier de la V7>"""
import sys, json
from outils import *
from playwright.sync_api import sync_playwright
KO = []
def ok(c, l):
    print(('  ok     ' if c else '  ÉCHEC  ') + l); KO.append(l) if not c else None
# horloge fictive, toujours à midi : la V7 change de jour à minuit, la V8 à 4 h
CLOCK = "(()=>{const D=Date;const n0=new D(),m0=new D(n0);m0.setHours(12,0,0,0);const midi=m0-n0;let off=midi+Number(sessionStorage.off||0);window.__jump=n=>{off+=n*864e5;sessionStorage.off=off-midi};class X extends D{constructor(...a){if(a.length)super(...a);else super(D.now()+off)}static now(){return D.now()+off}}window.Date=X})()"
JOUE7 = """(good)=>{const id=curQid(),u=Q[id].u;Voice.stop();const k=q=>Math.random()<good?Q[q].q.a:(Q[q].q.a+1)%Q[q].q.o.length;
 if(isGroupPart(u)){RUN.gp=null;RUN.gsel={};groupIds(u).forEach(q=>{RUN.gsel[q]=k(q)});answerGroup();if(RUN&&RUN.feedback)nextQ()}
 else if(RUN.feedback){answer(k(id));nextQ()}else{RUN.sel=k(id);ACT.validate()}}"""
src = Path(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/rev/app')
import http.server, functools, threading
s7 = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=str(src))); threading.Thread(target=s7.serve_forever, daemon=True).start(); u7 = f'http://localhost:{s7.server_address[1]}/'
s8, u8 = serveur()
with sync_playwright() as p:
    print('Utilisateur V7 : test de niveau puis neuf jours de pratique')
    b, c, g, err = tel(p); c.add_init_script(CLOCK); g.goto(u7); g.wait_for_timeout(900)
    g.evaluate("beginPlacement()"); n = 0
    while g.evaluate("UI.screen==='run'") and n < 90: g.evaluate(JOUE7, .55); n += 1
    for d in range(9):
        g.evaluate("startRun({mode:'today',title:'Set',qids:todaySet().qids,idx:0,ans:{},retry:[],K:12,back:'today',onDone:window.onTodayDone})"); n = 0
        while g.evaluate("UI.screen==='run'") and n < 60: g.evaluate(JOUE7, .6); n += 1
        g.evaluate("go('review')"); g.evaluate("__jump(1)"); g.reload(); g.wait_for_timeout(350)
    g.evaluate("startRun({mode:'today',title:'Set',qids:todaySet().qids,idx:0,ans:todaySet().ans,retry:[],K:12,back:'today'})")
    for _ in range(3): g.evaluate(JOUE7, .6)
    raw = g.evaluate("localStorage.getItem('gbot.v1')"); code = g.evaluate("exportCode()"); o = json.loads(raw)
    print(f"   sauvegarde V7 : {len(raw)//1024} Ko, {len(o['days'])} jours, {len(o['deck'])} cartes, estimation {o['est']['L']:.0f}+{o['est']['R']:.0f}, {len((o.get('travel') or {}).get('unlocked') or [])} villes, set en cours : {len(o['today']['ans'])} réponses")
    off = g.evaluate("sessionStorage.off"); b.close()
    def resume(g, how):
        ok(g.evaluate("Object.keys(S.days).length") == len(o['days']), how + ' : tous les jours de pratique'); ok(g.evaluate("S.deck.length") == len(o['deck']), how + ' : toutes les cartes'); ok(abs(g.evaluate("S.est.L+S.est.R") - o['est']['L'] - o['est']['R']) < .01, how + ' : même estimation'); ok(g.evaluate("(S.travel&&S.travel.unlocked||[]).length") == len((o.get('travel') or {}).get('unlocked') or []), how + ' : mêmes villes')
        ok(g.evaluate("S.placement.done&&!S.placement.skipped") , how + ' : test de niveau conservé')
    print('Ouverture directe par la V8 (même navigateur)')
    b, c, g, err = tel(p); c.add_init_script(CLOCK); c.add_init_script(f"if(!localStorage.getItem('gbot.v1')&&!sessionStorage.seed){{sessionStorage.seed=1;sessionStorage.off={off};localStorage.setItem('gbot.v1',{json.dumps(raw)})}}")
    g.goto(u8); g.wait_for_timeout(300); g.reload(); g.wait_for_timeout(800)
    resume(g, 'direct'); ok('déjà une progression' in g.inner_text('#app'), "écran d'installation : propose de copier le code"); g.click('[data-act=insno]'); g.click('[data-act=enter]')
    m = g.evaluate("({lv:S.mix.lv,cards:S.mission.cards,base:S.mission.base.length,q:S.today.qids.length,ans:Object.keys(S.today.ans).length,sheet:S.mission.sheet})"); print('   mission', m)
    ok(m['ans'] == 3 or m['ans'] == len(o['today']['ans']), 'les réponses déjà données aujourd\'hui sont gardées'); ok(g.locator('.m-go').count() == 1, 'bouton de mission présent')
    for v in ['review', 'words', 'travel', 'toeic', 'plan', 'traps', 'method', 'settings', 'plresult', 'today']: g.evaluate("v=>go(v)", v)
    ok(not err, 'aucune erreur de programme ' + str(err[:2]))
    g.click('.m-go'); print('   premier écran', g.evaluate('UI.screen')); b.close()
    print('Import du code de reprise V7 (GBOT1)')
    b, c, g, err = tel(p); c.add_init_script(CLOCK); c.add_init_script(f"sessionStorage.off={off}"); g.goto(u8); g.wait_for_timeout(700); g.click('[data-act=insno]'); g.click("text=J'ai un code de reprise"); g.fill('#codein', code); g.click('[data-act=importcode]'); g.wait_for_timeout(500)
    resume(g, 'code'); b.close()
    print('Retour arrière : la V7 rouvre une sauvegarde V8')
    b, c, g, err = tel(p); g.goto(u8); g.wait_for_timeout(700); g.click('[data-act=insno]'); g.click('[data-act=declare][data-k=b]'); n = 0; g.click('[data-act=misgo]')
    while g.evaluate("UI.screen==='base'"): g.click('[data-act=mispick] >> nth=0'); g.click('[data-act=misnextq]')
    v8 = g.evaluate("localStorage.getItem('gbot.v1')"); nb = g.evaluate("Object.keys(S.words).length"); b.close()
    b, c, g, err = tel(p); c.add_init_script(f"if(!localStorage.getItem('gbot.v1'))localStorage.setItem('gbot.v1',{json.dumps(v8)})"); g.goto(u7); g.wait_for_timeout(800)
    for v in ['today', 'review', 'words', 'travel', 'toeic', 'settings']: g.evaluate("v=>go(v)", v)
    ok(not [e for e in err if 'fonts.g' not in e and 'ERR_' not in e], 'aucune erreur de programme ' + str(err[:1])); g.evaluate('save()'); ok(g.evaluate("Object.keys(S.words||{}).length") == nb, 'les données propres à la V8 sont conservées pour un retour à la V8'); b.close()
print(f'\n{len(KO)} échec(s)' if KO else '\nTout passe'); sys.exit(bool(KO))
