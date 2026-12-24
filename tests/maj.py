"""Mise à jour du site installé : la nouvelle version arrive sans couper une série et sans perdre la progression. Usage : python3 tests/maj.py"""
import sys, shutil, tempfile
from outils import *
from playwright.sync_api import sync_playwright
KO = []
def ok(c, l):
    print(('  ok     ' if c else '  ÉCHEC  ') + l); KO.append(l) if not c else None
T = Path(tempfile.mkdtemp()) / 'site'; shutil.copytree(R/'dist/site', T)
s, u = serveur(str(T))
def publier(v):
    for f in ('js/core.js', 'index.html'): t = (T/f).read_text(encoding='utf-8'); (T/f).write_text(re.sub(r"(APP_VERSION = '|GBOT_SITE=\{v:\")[\d.]+", lambda m: m[1] + v, t), encoding='utf-8')
    t = (T/'sw.js').read_text(encoding='utf-8'); (T/'sw.js').write_text(re.sub(r"'gbot-[\d.]+-\w+'", f"'gbot-{v}-essai'", t), encoding='utf-8')
with sync_playwright() as p:
    b, c, g, err = tel(p); g.goto(u); g.wait_for_timeout(700); g.click('[data-act=insno]'); g.wait_for_function("window.GBOT_MEDIA&&GBOT_MEDIA.done>=GBOT_MEDIA.total", timeout=120000)
    g.click('[data-act=declare][data-k=b]'); g.reload(); g.wait_for_timeout(600); g.evaluate("go('today')"); g.click('[data-act=misgo]')
    for _ in range(3): g.click('[data-act=mispick] >> nth=0'); g.click('[data-act=misnextq]')
    av = g.evaluate("JSON.stringify(S.mission)"); V0 = g.evaluate('APP_VERSION'); publier('9.9')
    g.evaluate("navigator.serviceWorker.getRegistration().then(r=>r.update())"); g.wait_for_timeout(3500)
    ok(g.evaluate("APP_VERSION") == V0 and g.evaluate("UI.screen") == 'base', 'en plein exercice : la page ne se recharge pas'); ok(g.evaluate("caches.keys().then(k=>k.some(x=>x.includes('9.9')))"), 'la nouvelle version est prête')
    import time; g.goto(u); t = time.time(); v = ''
    while v != '9.9' and time.time() - t < 20:
        g.wait_for_timeout(250)
        try: v = g.evaluate("APP_VERSION")
        except Exception: pass
    ok(v == '9.9', f'au lancement suivant : nouvelle version en {time.time() - t:.1f} s'); g.wait_for_timeout(1500); ok(g.evaluate("JSON.stringify(S.mission)") == av, 'la mission en cours est intacte')
    ok(g.evaluate("caches.keys().then(k=>k.length)") == 2, "l'ancienne copie est effacée, les sons ne sont pas téléchargés de nouveau"); ok(not err, 'aucune erreur de programme')
    c.set_offline(True); g.reload(); g.wait_for_timeout(800); ok(g.evaluate("APP_VERSION") == '9.9', 'nouvelle version disponible sans réseau'); b.close()
shutil.rmtree(T.parent); print(f'\n{len(KO)} échec(s)' if KO else '\nTout passe'); sys.exit(bool(KO))
