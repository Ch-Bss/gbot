"""Toute première ouverture sur un réseau de téléphone : le film démarre-t-il vite, se fige-t-il, et le réseau lui est-il réservé ?
Usage : python3 tests/premiere.py [chrome|webkit]   (webkit : sous xvfb-run, comme tests/webkit.py)"""
import sys, os, time, shutil, tempfile; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from outils import tel, R; from lent import lent
MOTEUR = sys.argv[1] if len(sys.argv) > 1 else 'chrome'; KO = []
def ok(c, l):
    print(('  ok     ' if c else '  ÉCHEC  ') + l, flush=True); KO.append(l) if not c else None
SUIVI = "(()=>{window.LOG=[];const t0=performance.now(),f=()=>{const b=document.querySelector('.intro'),v=document.querySelector('.i-film'),e=window.Intro?Intro.etat:{};LOG.push(b&&v?[Math.round(performance.now()-t0),b.className.replace('intro','').trim(),+v.currentTime.toFixed(2),e.son==null?-1:+e.son.toFixed(2)]:[Math.round(performance.now()-t0),'fermee',0,-1]);if(performance.now()-t0<40000&&LOG.at(-1)[1]!=='fermee')setTimeout(f,50)};f()})()"
def bilan(L, J, nom, borne):
    dep = next((x[0] for x in L if x[1].startswith('joue')), None); F = [x for x in L if x[1] == 'joue']; gel = m = 0; d = None
    for a, b in zip(F, F[1:]):
        d = a[0] if b[2] <= a[2] + .001 and d is None else d
        if b[2] > a[2] + .001 and d is not None: gel = max(gel, a[0] - d); d = None
    m = max((abs(x[3] - x[2]) for x in F[6:] if x[3] >= 0), default=9)
    ok(dep is not None and dep / 1000 <= borne, f'{nom} : film lancé ' + (f'{dep / 1000:.1f} s après le toucher' if dep is not None else 'jamais')); ok(F and gel <= 250 and F[-1][2] > 10, f'  il va au bout ({F[-1][2] if F else 0} s) sans se figer (plus long arrêt : {gel} ms)'); ok(m < .3, f'  son et image ensemble (plus grand écart : {m:.2f} s)')
    V = [e for e in J if e['f'].endswith('intro.mp4') and e['r'] != '304']; o = sum(e['o'] for e in V); n = os.path.getsize(R/'dist/site/img/intro/intro.mp4'); ok(o < n * 1.1 or MOTEUR == 'webkit', f'  film téléchargé une seule fois ({o / 1e6:.1f} Mo)')
CAS = ((True, 'application installée'), (False, 'navigateur, sans installer'))
if MOTEUR == 'chrome':
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        for mb, bornes in ((4, (4.5, 8)), (8, (2, 4)), (20, (1, 1))):
            for (inst, nom), borne in zip(CAS, bornes):
                s, u, J, _ = lent(R/'dist/site', mb); b, c, g, err = tel(p, intro=True); c.add_init_script("Object.defineProperty(navigator,'standalone',{get:()=>true})") if inst else None
                g.goto(u, wait_until='commit')
                if not inst: g.wait_for_selector('[data-act=insno]', timeout=60000); g.wait_for_timeout(4000); g.click('[data-act=insno]')
                g.wait_for_selector('.i-allume', timeout=60000); g.wait_for_timeout(1500); g.evaluate(SUIVI); g.click('.i-allume'); g.wait_for_function("LOG.length&&LOG.at(-1)[1]==='fermee'", timeout=60000); bilan(g.evaluate('LOG'), J, f'{mb} Mbit/s, {nom}', borne)
                # deuxième ouverture, pendant que la copie hors ligne continue : le film est déjà sur l'appareil
                g.wait_for_function("caches.open('gbot-media').then(c=>c.keys()).then(k=>k.some(r=>/intro[.]mp4/.test(r.url)))", timeout=90000); J.clear(); g.reload(wait_until='commit'); g.wait_for_selector('.i-allume', timeout=60000); g.wait_for_timeout(400); g.evaluate(SUIVI); g.click('.i-allume'); g.wait_for_function("LOG.length&&LOG.at(-1)[1]==='fermee'", timeout=60000); bilan(g.evaluate('LOG'), J, '  deuxième ouverture', 1)
                ok(not err, '  aucune erreur ' + str(err[:2])) if err else None; b.close(); s.shutdown()
else:
    from selenium import webdriver; from selenium.webdriver.webkitgtk.service import Service
    for k in ('WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS', 'LIBGL_ALWAYS_SOFTWARE', 'WEBKIT_DISABLE_COMPOSITING_MODE', 'WEBKIT_DISABLE_DMABUF_RENDERER'): os.environ[k] = '1'
    T = tempfile.mkdtemp() + '/site'; shutil.copytree(R/'dist/site', T); i = open(T + '/index.html', encoding='utf-8').read(); open(T + '/app.html', 'w', encoding='utf-8').write(i.replace('<head>', "<head><script>Object.defineProperty(navigator,'standalone',{get:()=>true})</script>", 1))
    for mb, bornes in ((4, (12, 14)), (12, (6, 6))):
        for (inst, nom), borne in zip(CAS, bornes):
            s, u, J, _ = lent(T, mb); o = webdriver.WebKitGTKOptions(); o.binary_location = '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser'; o.add_argument('--automation'); d = webdriver.WebKitGTK(options=o, service=Service('/usr/bin/WebKitWebDriver')); X = d.execute_script
            try:
                d.set_page_load_timeout(120); d.set_window_size(420, 900); d.get(u + ('app.html' if inst else '')); t = time.time()
                if not inst: X("document.querySelector('[data-act=insno]').click()")
                while time.time() - t < 30 and not X("return !!document.querySelector('.i-allume')"): time.sleep(.1)
                time.sleep(1.5); X(SUIVI); d.find_element('css selector', '.i-allume').click(); t = time.time()
                while time.time() - t < 45 and X("return LOG.at(-1)[1]") != 'fermee': time.sleep(.4)
                bilan(X('return LOG'), J, f'WebKit, {mb} Mbit/s, {nom}', borne)
            finally: d.quit(); s.shutdown()
print(f'\n{len(KO)} échec(s)' if KO else '\nTout passe'); sys.exit(bool(KO))
