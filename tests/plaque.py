"""La plaque de l'écran d'ouverture : valeurs, lignes absentes, tailles d'écran, nuit, chute, image manquante, lecteurs d'écran, sans réseau, marge du haut sur iPhone.
Usage : python3 tests/plaque.py"""
from outils import *; from playwright.sync_api import sync_playwright
import io, struct, zlib
n = 0
def ok(c, t):
    global n; n += 1; print('  ok ' if c else '  ÉCHEC', t); assert c, t
# Un élève déjà entré ; les valeurs de la plaque sont imposées
ETAT = """([m,w,e,j])=>{S.install={no:true};S.placement.done=true;S.examDate=j==null?null:addDays(dayStr(),j);window.missionCounts=()=>({missions:m,words:w});estRange=()=>e||'';estMeasured=()=>!!e;totalEst=()=>e?700:null;UI.anim=false;go('opening')}"""
LU = """()=>{const T=document.querySelector('.h-tag'),R=[...T.querySelectorAll('.pl-m [data-s]')].map(i=>({s:i.dataset.s}));let l=[],t='';R.forEach(r=>{if(/^[A-Z]{3,}/.test(r.s)&&r.s!=='AUJ.'){if(t)l.push(t);t=r.s+' '}else t+=/^[0-9-][sdmf]\\d$/.test(r.s)?r.s[0]:r.s});l.push(t);
 return {plaque:l,texte:[...T.querySelectorAll(':scope>div')].map(d=>d.textContent),voisins:R.map(r=>r.s).join(' ')}}"""
CAS = [((2, 0, '505 à 615', 60), ['MISSIONS 2', 'MOTS ACQUIS 0', 'NIVEAU 505-615', 'EXAMEN J-60'], ['MISSIONS 2', 'MOTS ACQUIS 0', 'NIVEAU ESTIMÉ 505 à 615', 'EXAMEN J−60']),
       ((0, 0, None, None), ['MISSIONS 0', 'MOTS ACQUIS 0'], ['MISSIONS 0', 'MOTS ACQUIS 0']), ((41, 163, None, 7), ['MISSIONS 41', 'MOTS ACQUIS 163', 'EXAMEN J-7'], None), ((9, 88, '10 à 90', None), ['MISSIONS 9', 'MOTS ACQUIS 88', 'NIVEAU 10-90'], None),
       ((365, 1360, '905 à 990', 400), ['MISSIONS 365', 'MOTS ACQUIS 1360', 'NIVEAU 905-990', 'EXAMEN J-400'], None), ((3, 25, '5 à 95', 0), ['MISSIONS 3', 'MOTS ACQUIS 25', 'NIVEAU 5-95', 'EXAMEN AUJ.'], None)]
MESURE = """()=>{const q=s=>{const r=document.querySelector(s).getBoundingClientRect();return {g:r.left,h:r.top,d:r.right,b:r.bottom}};return {large:document.documentElement.scrollWidth,haut:document.documentElement.scrollHeight,p:q('.h-tag'),b:q('.h-ctas .btn'),t:q('.h-title p'),s:q('.son-btn')}}"""
def png(o):
    """Pixels d'une capture PNG (RVB, 8 bits)"""
    w, h = struct.unpack('>II', o[16:24]); c = o[25]; k = 4 if c == 6 else 3; d, i = b'', 8
    while i < len(o): l = struct.unpack('>I', o[i:i + 4])[0]; d += o[i + 8:i + 8 + l] if o[i + 4:i + 8] == b'IDAT' else b''; i += 12 + l
    d = zlib.decompress(d); L, p, s = [], bytearray(w * k), w * k + 1
    for y in range(h):
        f, r = d[y * s], bytearray(d[y * s + 1:(y + 1) * s])
        for x in range(w * k):
            a, b, e = r[x - k] if x >= k else 0, p[x], p[x - k] if x >= k else 0
            if f == 1: v = a
            elif f == 2: v = b
            elif f == 3: v = (a + b) // 2
            elif f == 4: q = a + b - e; v = min((abs(q - a), 0, a), (abs(q - b), 1, b), (abs(q - e), 2, e))[2]
            else: v = 0
            r[x] = (r[x] + v) & 255
        L.append(r); p = r
    return w, h, k, L
def clarte(g, sel):
    """Clarté moyenne et contraste d'une zone de l'écran : une plaque absente ou un rectangle uni se verraient"""
    r = g.evaluate("s=>{const r=document.querySelector(s).getBoundingClientRect();return {x:r.left+30,y:r.top+20,width:r.width-110,height:r.width*.42}}", sel); w, h, k, L = png(g.screenshot(clip=r)); V = [sum(l[i:i + 3]) / 3 for l in L[::3] for i in range(0, w * k, 3 * k)]; m = sum(V) / len(V); return m, (sum((v - m) ** 2 for v in V) / len(V)) ** .5
s, u = serveur()
with sync_playwright() as p:
    b, c, g, err = tel(p, h=797, service_workers='block'); g.goto(u); g.wait_for_timeout(500); print('Valeurs')
    for e, attendu, texte in CAS:
        g.evaluate(ETAT, list(e)); r = g.evaluate(LU); ok(r['plaque'] == attendu, ' / '.join(attendu)); ok(texte is None or r['texte'] == texte, 'le même texte pour les lecteurs d\'écran') if texte else None
    g.evaluate(ETAT, [118, 1360, '385 à 495', 60]); v = g.evaluate(LU)['voisins'].split(); ok([x[1] for x in v if x[0].isdigit()] == list('dmf' 'dmmf' 'dmf' 'dmf' 'df'), 'chaque chiffre prend le relief de sa place : début, milieu, fin'); ok(all(len({x for x in v if x[:2] == k}) == sum(x[:2] == k for x in v) or k[1] != 'm' for k in {x[:2] for x in v}), 'deux chiffres semblables ne sont pas des copies')
    print('Image'); g.wait_for_selector('.pl-m.pret'); g.wait_for_timeout(400); m, d = clarte(g, '.h-tag'); ok(120 < m < 190 and d > 14, f'du métal gravé à l\'écran (clarté {m:.0f}, contraste {d:.0f})')
    g.evaluate("()=>{S.settings.theme='dark';render()}"); g.wait_for_selector('.pl-m.pret'); g.wait_for_timeout(400); m2, d2 = clarte(g, '.h-tag'); ok(m2 < m - 12 and d2 > 12 and 'nuit.webp' in g.evaluate("getComputedStyle(document.querySelector('.pl-m')).backgroundImage"), f'la nuit, plus sombre (clarté {m2:.0f})')
    g.evaluate("()=>{S.settings.theme='auto';render()}"); g.emulate_media(color_scheme='dark'); g.wait_for_timeout(500); ok('nuit.webp' in g.evaluate("getComputedStyle(document.querySelector('.pl-m')).backgroundImage") and g.evaluate("!!document.querySelector('.pl-m.pret')"), 'elle suit le téléphone quand il passe en mode sombre'); g.emulate_media(color_scheme='light'); g.wait_for_timeout(300)
    g.evaluate("()=>{UI.anim=true;render()}"); g.wait_for_timeout(60); ok(g.evaluate("getComputedStyle(document.querySelector('.h-tag')).animationName") == 'pl-chute', 'elle tombe à l\'ouverture'); L = []
    for _ in range(12): L.append(g.evaluate('document.documentElement.scrollWidth')); g.wait_for_timeout(50)
    ok(max(L) <= 390, 'sans que la page puisse défiler de côté'); g.wait_for_timeout(1200); ok(g.evaluate("getComputedStyle(document.querySelector('.h-tag')).transform") in ('none', 'matrix(1, 0, 0, 1, 0, 0)'), 'et se pose')
    print('Tailles d\'écran')
    for w, h in ((320, 568), (360, 640), (375, 667), (390, 664), (360, 740), (390, 797), (412, 780), (430, 873), (440, 894), (768, 1024), (1280, 800)):
        g.set_viewport_size({'width': w, 'height': h}); g.evaluate(ETAT, [118, 1360, '505 à 615', 60]); r = g.evaluate(MESURE); ok(r['large'] <= w and r['p']['g'] >= 0 and r['p']['d'] <= w and r['p']['h'] >= r['t']['b'] and r['b']['h'] >= r['p']['b'] and r['b']['b'] <= h and (r['haut'] <= h or w == 320), f"{w} x {h} : rien ne se chevauche ni ne déborde, bouton visible{', sans défiler' if r['haut'] <= h else ''}")
    ok(not err, 'aucune erreur ' + ' | '.join(err[:3])); b.close()
    print('iPhone, application installée'); b, c, g, err = tel(p, h=797, service_workers='block'); c.add_init_script("Object.defineProperty(navigator,'standalone',{value:true})"); g.goto(u); g.wait_for_timeout(500); g.evaluate(ETAT, [2, 0, '505 à 615', 60]); r = g.evaluate(MESURE); ok(r['s']['h'] >= 33 and r['haut'] <= 797, f"le bouton du son commence à {r['s']['h']:.0f} points, sous la zone qu'iOS estompe (33)")
    b.close(); b, c, g, err = tel(p, h=797, service_workers='block'); c.add_init_script("Object.defineProperty(navigator,'standalone',{value:true})"); g.goto(u); g.wait_for_timeout(500); g.click('[data-act=declare][data-k=c]'); g.wait_for_timeout(300); Y = {}
    for v in ('today', 'review', 'words', 'travel', 'toeic', 'plan', 'mock', 'method', 'listen', 'sw'): g.evaluate('v=>go(v)', v); g.wait_for_timeout(200); Y[v] = g.evaluate("document.querySelector('.son-btn').getBoundingClientRect().top")
    ok(min(Y.values()) >= 33, f'de même sur les {len(Y)} autres écrans à musique (au plus haut {min(Y.values()):.0f})'); b.close()
    print('Image introuvable'); b, c, g, err = tel(p, h=797, service_workers='block'); c.route('**/plaque/signes.webp', lambda r: r.abort()); g.goto(u); g.wait_for_timeout(500); g.evaluate(ETAT, [2, 0, '505 à 615', 60]); g.wait_for_timeout(600); ok(not g.query_selector('.pl-m') and '505 à 615' in g.inner_text('.h-tag') and g.evaluate("document.querySelector('.h-tag div').offsetHeight") > 12, 'le texte revient à l\'écran, dans l\'ancien style'); b.close()
    print('Sans réseau'); b, c, g, err = tel(p, h=797); g.goto(u); g.wait_for_timeout(500); g.evaluate("()=>{S.install={no:true};save();go('opening')}")
    g.wait_for_function("navigator.serviceWorker.controller&&caches.keys().then(k=>k.some(x=>/^gbot-8/.test(x)))", timeout=20000); g.wait_for_timeout(500); c.set_offline(True); g.reload(); g.wait_for_timeout(800); g.evaluate(ETAT, [2, 0, '505 à 615', 60]); g.wait_for_selector('.pl-m.pret', timeout=4000); ok(True, 'la plaque est là dès la première ouverture hors ligne'); b.close()
print(f'\n{n} contrôles, tous bons')
