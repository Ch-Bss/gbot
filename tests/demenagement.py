"""Avis de déménagement posé sur l'ancienne page claude.ai : sauvegarde V7 -> code copié -> progression retrouvée dans la nouvelle application.
Usage : python3 tests/demenagement.py <dossier de la V7> [dossier de captures]"""
import sys, json, threading, http.server, functools
from outils import *
from playwright.sync_api import sync_playwright
KO = []
def ok(c, l):
    print(('  ok     ' if c else '  ÉCHEC  ') + l); KO.append(l) if not c else None
JOUE7 = """(good)=>{const id=curQid(),u=Q[id].u;Voice.stop();const k=q=>Math.random()<good?Q[q].q.a:(Q[q].q.a+1)%Q[q].q.o.length;
 if(isGroupPart(u)){RUN.gp=null;RUN.gsel={};groupIds(u).forEach(q=>{RUN.gsel[q]=k(q)});answerGroup();if(RUN&&RUN.feedback)nextQ()}
 else if(RUN.feedback){answer(k(id));nextQ()}else{RUN.sel=k(id);ACT.validate()}}"""
racine = Path(__file__).resolve().parent.parent; v7 = Path(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/rev/app'); CAP = sys.argv[2] if len(sys.argv) > 2 else None
s7 = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=str(v7))); threading.Thread(target=s7.serve_forever, daemon=True).start(); u7 = f'http://localhost:{s7.server_address[1]}/'
s8, u8 = serveur(); page = (racine/'claude/demenagement.html').read_text(encoding='utf-8')
PRESSE = "window.COPIE=null;Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:t=>window.REFUS?Promise.reject(new Error('non')):(window.COPIE=t,Promise.resolve())}})"
with sync_playwright() as p:
    b, c, g, err = tel(p); g.goto(u7); g.wait_for_timeout(900); g.evaluate("beginPlacement()"); n = 0
    while g.evaluate("UI.screen==='run'") and n < 90: g.evaluate(JOUE7, .55); n += 1
    g.evaluate("startRun({mode:'today',title:'Set',qids:todaySet().qids,idx:0,ans:{},retry:[],K:12,back:'today',onDone:window.onTodayDone})"); n = 0
    while g.evaluate("UI.screen==='run'") and n < 60: g.evaluate(JOUE7, .6); n += 1
    raw = g.evaluate("localStorage.getItem('gbot.v1')"); o = json.loads(raw); print(f"Sauvegarde V7 : {len(raw)//1024} Ko, {len(o['seen'])} questions, {len(o['deck'])} cartes")
    # la même adresse sert maintenant l'avis : même navigateur, même mémoire
    g.route(u7 + 'avis', lambda r: r.fulfill(body=page, content_type='text/html; charset=utf-8')); c.add_init_script(PRESSE)
    def ouvre(js=''):
        x = c.new_page(); e = []; x.on('pageerror', lambda m: e.append(str(m))); x.route(u7 + 'avis', lambda r: r.fulfill(body=page, content_type='text/html; charset=utf-8')); x.add_init_script(js) if js else None; x.goto(u7 + 'avis'); x.wait_for_timeout(600); return x, e
    x, e = ouvre(); ok(x.is_visible('#prog') and f"{len(o['seen'])}" in x.inner_text('#found') and not x.is_visible('#none'), 'progression trouvée : ' + x.inner_text('#found')); 
    if CAP: x.screenshot(path=CAP + '/avis_avec.png', full_page=True)
    x.click('#copy'); x.wait_for_timeout(150); code = x.evaluate('COPIE'); ok(code.startswith('GBOT2:') and 'copiée' in x.inner_text('#copy').lower(), f'code copié : {len(code)} caractères'); ok(x.evaluate("localStorage.getItem('gbot.v1')") == raw, "l'ancienne sauvegarde n'est pas touchée")
    ok(all(h == 'https://ch-bss.github.io/gbot/' for h in x.eval_on_selector_all('a', 'l=>l.map(a=>a.href)')), 'liens vers la nouvelle adresse'); ok(not e, 'aucune erreur ' + str(e))
    x, e = ouvre('window.REFUS=true;document.execCommand=()=>false'); x.click('#copy'); x.wait_for_timeout(150); ok(x.is_visible('#code') and x.input_value('#code').startswith('GBOT2:'), 'copie refusée : texte à sélectionner')
    x, e = ouvre('delete window.CompressionStream'); x.click('#copy'); x.wait_for_timeout(150); vieux = x.evaluate('COPIE'); ok(vieux.startswith('GBOT1:'), 'navigateur ancien : code non compressé')
    o2 = dict(o, updatedAt=o['updatedAt'] + 5000, seen=dict(o['seen'], **{'p5-001#0': [1, 1, '2026-11-20']})); BASE = "window.claude={use:async n=>n==='user'?{id:async()=>'moi'}:n==='db'?{doc:p=>({get:async()=>({exists:true,data:()=>({json:%s,updatedAt:1})})})}:null}" % json.dumps(json.dumps(o2))
    x, e = ouvre(BASE); ok(str(len(o2['seen'])) in x.inner_text('#found'), 'compte relié : la sauvegarde la plus récente est gardée'); b.close()
    b, c, g, err = tel(p); g.route(u7 + 'avis', lambda r: r.fulfill(body=page, content_type='text/html; charset=utf-8')); g.goto(u7 + 'avis'); g.wait_for_timeout(500); ok(not g.is_visible('#prog') and g.is_visible('#none'), 'aucune progression : seulement la nouvelle adresse')
    if CAP: g.screenshot(path=CAP + '/avis_sans.png', full_page=True)
    d = g.evaluate("[...document.querySelectorAll('main *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1).length"); ok(d == 0, 'aucun débordement'); b.close()
    b, c, g, err = tel(p, w=360, h=740, dark=True); g.route(u7 + 'avis', lambda r: r.fulfill(body=page, content_type='text/html; charset=utf-8')); g.goto(u7 + 'avis'); g.evaluate("t=>localStorage.setItem('gbot.v1',t)", raw); g.reload(); g.wait_for_timeout(500); ok(g.evaluate("[...document.querySelectorAll('main *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1).length") == 0, 'aucun débordement à 360 px')
    if CAP: g.screenshot(path=CAP + '/avis_sombre.png', full_page=True)
    b.close()
    for nom, k in (('GBOT2', code), ('GBOT1', vieux)):
        b, c, g, err = tel(p); g.goto(u8); g.wait_for_timeout(700); g.click('[data-act=insno]'); g.click("text=J'ai un code de reprise"); g.fill('#codein', k); g.click('text=Reprendre ma progression'); g.wait_for_timeout(500)
        ok(g.evaluate("Object.keys(S.seen).length") == len(o['seen']) and g.evaluate("S.deck.length") == len(o['deck']) and abs(g.evaluate("S.est.L+S.est.R") - o['est']['L'] - o['est']['R']) < .01, f'{nom} : questions, cartes et estimation retrouvées dans la nouvelle application'); ok(g.locator('.m-go').count() == 1 and not err, 'mission prête ' + str(err[:1])); b.close()
print(f'\n{len(KO)} échec(s)' if KO else '\nTout passe'); sys.exit(bool(KO))
