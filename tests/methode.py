"""Fiches méthode : répondre à l'exemple de chaque fiche (toutes les réponses), au quiz (tout juste, tout faux), voir les réponses modèles ; puis la même chose dans la mission du jour.
Écrit après l'écran noir signalé le 30/12 : la première ligne du raisonnement prenait le style plein écran de l'introduction. Usage : python3 tests/methode.py"""
from outils import *; from playwright.sync_api import sync_playwright
n = 0
def ok(c, t):
    global n; n += 1; print('  ok ' if c else '  ÉCHEC', t) if not c or not t.startswith('·') else None; assert c, t
PLACE = """()=>{const w=document.querySelector('.ms-why'),c=document.querySelector('.ms-demo');if(!w)return 'raisonnement absent';const C=c.getBoundingClientRect();
 for(const e of w.querySelectorAll('li')){const r=e.getBoundingClientRect(),s=getComputedStyle(e);if(s.position==='fixed'||s.position==='absolute')return 'ligne hors du texte : '+e.className;if(r.height<8||r.left<C.left-1||r.right>C.right+1||r.top<C.top||r.bottom>C.bottom+1)return 'ligne mal placée : '+e.textContent.slice(0,40)}return ''}"""
def touche(g, s): e = g.locator(s).first; e.scroll_into_view_if_needed(); e.tap(); g.wait_for_timeout(60)
def libre(g, t): b = bloque(g); ok(not b, t + (' : ' + b if b else ''))
def fiche(g, f):
    nom = f['id']; libre(g, f'· {nom} ouverte')
    if f['n']:
        for k in range(f['n']):
            touche(g, f'[data-act=mdemo][data-k="{k}"]'); libre(g, f'· {nom}, réponse {"ABCD"[k]} : écran libre'); r = g.evaluate(PLACE); ok(not r, f'· {nom}, réponse {"ABCD"[k]} : raisonnement en place {r}')
            ok(('Bien vu' in g.inner_text('.ms-demo')) == (k == f['a']) and g.locator('.ms-demo .opt.ok').count() == 1, f'· {nom}, réponse {"ABCD"[k]} : bonne correction')
            if g.locator('.ms-demo .ms-frbtn').count(): touche(g, '.ms-demo .ms-frbtn'); libre(g, f'· {nom} : traduction')
            touche(g, '[data-act=mdemo][data-k="-1"]'); ok(g.locator('.ms-why').count() == 0, f'· {nom} : recommencer')
    elif f['demo']: touche(g, '[data-act=mmodel]'); libre(g, f'· {nom} : réponse modèle'); ok(g.locator('.ms-model').count() == 1, f'· {nom} : réponse modèle affichée')
    for juste in (1, 0):
        for i, c in enumerate(f['quiz']): touche(g, f'[data-act=mqa][data-i="{i}"][data-k="{c["a"] if juste else (c["a"] + 1) % c["n"]}"]'); libre(g, f'· {nom}, quiz {i + 1}')
        if f['quiz']: ok(g.locator('.ms-res.' + ('ok' if juste else 'ko')).count() == 1, f'· {nom} : quiz {"réussi" if juste else "raté"}'); touche(g, '[data-act=mqreset]')
s, u = serveur()
with sync_playwright() as p:
    for nuit, larg in ((0, 390), (1, 360)):
        b, c, g, err = tel(p, w=larg, h=797, dark=bool(nuit), service_workers='block'); g.goto(u); g.wait_for_timeout(700); g.evaluate("()=>{S.install={no:true};GBOTMission.declare('c');S.tests.S=S.tests.W=true;save()}")
        F = g.evaluate("()=>BANK.method.map(f=>({id:f.id,demo:!!f.demo,n:(f.demo&&f.demo.o||[]).length,a:f.demo&&f.demo.a,quiz:msChecks(f).map(c=>({a:c.a,n:c.o.length}))}))"); print('Nuit, 360 points' if nuit else 'Jour, 390 points')
        for f in F: g.evaluate("id=>msOpen(id,'method')", f['id']); g.wait_for_timeout(80); fiche(g, f); print('  ok ', f['id'])
        ok(not err, 'aucune erreur ' + ' | '.join(err[:3])); b.close()
    print('Dans la mission'); b, c, g, err = tel(p, h=797, service_workers='block'); g.goto(u); g.wait_for_timeout(700)
    for i in range(7):      # une fiche par jour, dans l'ordre où l'élève les reçoit
        g.evaluate("""i=>{S.install={no:true};if(!S.placement.done)GBOTMission.declare('c');if(i){S.days[addDays(dayStr(),-i)]={sets:1,q:20,c:14};S.mission=null;S.today=null}go('today');const m=S.mission;if(m.cards)m.cards.done=true;m.bi=m.base.length;go('today')}""", i); touche(g, '.m-go'); ok(g.evaluate('UI.screen') == 'msheet', f'jour {i + 1} : la mission ouvre la fiche'); f = next(x for x in F if x['id'] == g.evaluate('UI.msheet'))
        touche(g, f'[data-act=mdemo][data-k="{(f["a"] + i) % f["n"]}"]'); libre(g, f'   {f["id"]} : exemple répondu, écran libre'); k = g.evaluate("(()=>{const r=document.querySelector('[data-act=mcont][data-read]').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()"); g.touchscreen.tap(*k); g.wait_for_timeout(250)
        ok(g.evaluate('UI.screen') == 'run' and g.evaluate('S.mission.sheetDone===true||!!S.today'), '   « Continuer · les questions » lance la série'); libre(g, '   série ouverte')
    ok(not err, 'aucune erreur ' + ' | '.join(err[:3]))
    print('Retours et filet'); ecran = lambda: g.evaluate('UI.screen')
    for de in ('run', 'summary'): g.evaluate("v=>{RUN=null;UI.mlistFrom=v;go('method')}", de); touche(g, '.ms-top .close'); ok(ecran() == 'toeic', f'   liste des fiches ouverte depuis une série finie ({de}) : « Retour » répond'); libre(g, '   onglet TOEIC')
    g.evaluate("()=>{S.examDate=addDays(dayStr(),60);go('plan');ACT.plango({dataset:{to:'method'}})}"); touche(g, '.ms-top .close'); ok(ecran() == 'plan', '   liste ouverte depuis le programme : « Retour » y revient'); libre(g, '   programme')
    for v in ('run', 'summary', 'inconnu'): g.evaluate("v=>{RUN=null;go(v)}", v); ok(ecran() == 'today', f'   écran « {v} » sans contenu : la mission'); libre(g, '   mission')
    ok(not err, 'aucune erreur ' + ' | '.join(err[:3]))
    g.evaluate("()=>{VIEWS.essai=()=>{throw new Error('essai')};go('essai')}"); ok(ecran() == 'today' and len(err) >= 1, '   un écran qui échoue ramène à la mission, et l\'erreur est notée'); libre(g, '   mission'); err.clear()
    g.evaluate("()=>{S.mission={d:dayStr()};S.today={d:dayStr()};go('today')}"); ok(ecran() == 'today' and g.evaluate("!!(S.mission&&S.mission.base&&S.mission.base.length)") and g.locator('[data-act=misgo]').count() >= 1, '   mission du jour abîmée : elle est refaite'); libre(g, '   mission refaite'); err.clear()
    touche(g, '[data-act=misgo]'); ok(ecran() == 'base', '   et elle démarre'); ok(not err, 'aucune erreur ' + ' | '.join(err[:3])); b.close()
print(f'\n{n} contrôles, tous bons')
