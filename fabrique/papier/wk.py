"""Les mêmes écrans dans WebKit, le moteur de Safari.  xvfb-run -a -s "-screen 0 1400x1100x24" python3 wk.py <préfixe> [nuit] écrans…"""
import sys, os, time, shutil, tempfile; sys.path[:0] = ['/home/claude/gbot/tests']; A = sys.argv; sys.argv = ['etat.py', '/x', A[1]]
import outils; from outils import *; from selenium import webdriver; from selenium.webdriver.webkitgtk.service import Service
src = open('/home/claude/papier/etat.py').read(); ns = {}; exec(src[src.index('PREP = '):src.index("if __name__")], ns)
for k in ('WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS', 'LIBGL_ALWAYS_SOFTWARE', 'WEBKIT_DISABLE_COMPOSITING_MODE', 'WEBKIT_DISABLE_DMABUF_RENDERER'): os.environ[k] = '1'
D = Path('/home/claude/papier/gbot/dist/site'); (D/'cadre.html').write_text('<!doctype html><meta charset=utf-8><style>body{margin:0;background:#888}iframe{border:0;display:block}</style><iframe id=f width=390 height=797 src="./"></iframe>')
outils.R = Path('/'); s, u = serveur(str(D).strip('/')); o = webdriver.WebKitGTKOptions(); o.binary_location = '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser'; o.add_argument('--automation'); d = webdriver.WebKitGTK(options=o, service=Service('/usr/bin/WebKitWebDriver')); J = d.execute_script
try:
    d.set_window_size(900, 1000); d.get(u + 'cadre.html'); time.sleep(.6); d.switch_to.frame(0); time.sleep(1.5); J("localStorage.setItem('gbot.intro','9999-12-31')"); J('(' + ns['PREP'] + ')()'); J('(' + ns['CARTES'] + ')()')
    if 'nuit' in A: J("S.settings.theme='dark';S.settings.nuit='oui';document.documentElement.dataset.theme='dark'")
    for k in [a for a in A[2:] if a != 'nuit']:
        J('(' + ns['ECR'][k] + ')()'); (J("document.documentElement.dataset.theme='dark'") if 'nuit' in A else None); time.sleep(1.2); J('window.scrollTo(0,0)'); d.switch_to.default_content(); f = f'/home/claude/papier/cap/{A[1]}_{k}{"_nuit" if "nuit" in A else ""}.png'; d.find_element('id', 'f').screenshot(f); d.switch_to.frame(0); print(f, J('return [innerWidth,document.documentElement.scrollWidth,document.documentElement.scrollHeight]'))
finally: d.quit(); (D/'cadre.html').unlink()
