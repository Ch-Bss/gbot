"""Assemble l'application à partir de src/.  Usage : python3 tools/construire.py [site|claude|essai|tout]
- dist/site   : site installable et hors ligne (GitHub Pages) ; polices, icônes, manifeste et service worker viennent de site/
- dist/claude : version pour claude.ai (mêmes fichiers, sans service worker)
- dist/essai  : même version en une trentaine de fichiers (programme et photos regroupés), pour une page d'essai privée """
import os, re, json, shutil, hashlib, sys
from pathlib import Path
R = Path(__file__).resolve().parent.parent; SRC, SITE, DIST = R/'src', R/'site', R/'dist'
VERSION = re.search(r"APP_VERSION = '([^']+)'", (SRC/'js/core.js').read_text(encoding='utf-8')).group(1)
BASE = ":root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0}img{max-width:100%}[hidden]{display:none!important}"
FACES = [('CourierPrime-Regular', 'Courier Prime', '400', 'normal'), ('CourierPrime-Bold', 'Courier Prime', '700', 'normal'), ('CourierPrime-Italic', 'Courier Prime', '400', 'italic'), ('StardosStencil-Regular', 'Stardos Stencil', '400', 'normal'), ('StardosStencil-Bold', 'Stardos Stencil', '700', 'normal'), ('SourceSans3-var', 'Source Sans 3', '200 900', 'normal'), ('SourceSans3-Italic-var', 'Source Sans 3', '200 900', 'italic'),
         ('LeagueGothic', 'League Gothic', '400', 'normal'), ('Consent', 'Manufacturing Consent', '400', 'normal'), ('OldStandard', 'Old Standard TT', '400', 'normal'), ('OldStandard-I', 'Old Standard TT', '400', 'italic'), ('Hammersmith', 'Hammersmith One', '400', 'normal')]

FIN = '2027-06-30'                                              # dernier rappel quotidien des fichiers de calendrier (fin de l'année scolaire)
def rappels(out):
    """Un événement quotidien de 20 minutes par demi-heure, de 5 h 30 à 23 h, heure locale du téléphone"""
    d = out/'rappels'; d.mkdir()
    for m in range(330, 1381, 30):
        h, n = divmod(m, 60); f = divmod(m + 20, 60); t = lambda a, b: f'20270104T{a:02d}{b:02d}00'
        L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//GBOT//Rappel quotidien//FR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT', f'UID:rappel-{h:02d}{n:02d}@ch-bss.github.io', 'DTSTAMP:20261224T000000Z', f'DTSTART:{t(h, n)}', f'DTEND:{t(*f)}', f"RRULE:FREQ=DAILY;UNTIL={FIN.replace('-', '')}T235959",
             'SUMMARY:Mission GBOT · 20 minutes', "DESCRIPTION:Ouvre l'icône GBOT et fais ta mission du jour.", 'TRANSP:TRANSPARENT', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Mission GBOT', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', '']
        (d/f'{h:02d}-{n:02d}.ics').write_bytes('\r\n'.join(L).encode('utf-8'))

def copie(out):
    shutil.rmtree(out, ignore_errors=True); shutil.copytree(SRC, out)

def claude():
    out = DIST/'claude'; copie(out); print('claude.ai :', sum(1 for _ in out.rglob('*') if _.is_file()), 'fichiers')

def site():
    out = DIST/'site'; copie(out)
    for d in ('fonts', 'icons'): shutil.copytree(SITE/d, out/d)
    h = (out/'index.html').read_text(encoding='utf-8')
    faces = ''.join(f"@font-face{{font-family:'{fam}';src:url(fonts/{f}.woff2) format('woff2');font-weight:{w};font-style:{s};font-display:swap}}" for f, fam, w, s in FACES)
    h = re.sub(r'<link rel="preconnect"[^>]*>\n?', '', h); h = re.sub(r'<link rel="stylesheet" href="https://fonts\.googleapis[^>]*>\n?', '', h); h = re.sub(r'<meta name="claude:[^>]*>\n?', '', h)
    i = h.index('<div id="app"'); tete, corps = h[:i], h[i:]
    MB = round(sum(p.stat().st_size for d in ('audio', 'img', 'dico') for p in (out/d).rglob('*') if p.is_file()) / 1e6)
    page = f'''<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="description" content="Entraînement quotidien à l'examen d'anglais professionnel : une mission de 20 minutes par jour.">
<meta name="robots" content="noindex"><meta name="theme-color" content="#E9DFC7" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#16150F" media="(prefers-color-scheme: dark)">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="GBOT"><meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icons/icon-180.png"><link rel="icon" href="icons/icon-192.png">
<style>{BASE}{faces}</style>
<script>window.GBOT_SITE={{v:"{VERSION}",mb:{MB},fin:"{FIN}"}}</script>
{tete}</head><body>
{corps}<script src="site.js"></script>
</body></html>
'''
    (out/'index.html').write_text(page, encoding='utf-8'); shutil.copy(SITE/'site.js', out/'site.js')
    json.dump({"id": "./", "name": "Saving Private GBOT", "short_name": "GBOT", "lang": "fr", "start_url": "./", "scope": "./", "display": "standalone", "background_color": "#E9DFC7", "theme_color": "#E9DFC7", "icons": [{"src": f"icons/icon-{n}.png", "sizes": f"{n}x{n}", "type": "image/png", "purpose": p} for n in (192, 512) for p in ("any", "maskable")]}, open(out/'manifest.webmanifest', 'w'), ensure_ascii=False)
    (out/'.nojekyll').write_text('')
    rappels(out)
    F = sorted(str(p.relative_to(out)) for p in out.rglob('*') if p.is_file() and p.name != '.nojekyll' and p.suffix != '.ics')
    # copie hors ligne dans l'ordre d'utilité : introduction et musiques, dictionnaire, carte, voix des mots, sons des exercices, photos
    rang = lambda f: next((i for i, d in enumerate(('img/intro/', 'audio/musique/', 'dico/', 'img/carte/', 'audio/mots/', 'audio/', 'img/')) if f.startswith(d)), 9)
    media = sorted((f for f in F if f.startswith(('audio/', 'img/', 'dico/'))), key=lambda f: (rang(f), f)); core = [f for f in F if f not in media]
    sha = lambda f: hashlib.sha1((out/f).read_bytes()).hexdigest()[:8]
    ver = hashlib.sha1(''.join(sha(f) for f in core).encode()).hexdigest()[:8]
    sw = (SITE/'sw.js').read_text(encoding='utf-8').replace('__VERSION__', f'{VERSION}-{ver}').replace('__CORE__', json.dumps(['./'] + core)).replace('__MEDIA__', json.dumps([[f, sha(f)] for f in media]))
    (out/'sw.js').write_text(sw, encoding='utf-8')
    t = lambda L: sum((out/f).stat().st_size for f in L) / 1e6
    print(f'site {VERSION}-{ver} : {len(core)} fichiers au premier chargement ({t(core):.1f} Mo), {len(media)} sons et photos ({t(media):.1f} Mo)')

def essai():
    import base64
    out = DIST/'essai'; shutil.rmtree(out, ignore_errors=True); out.mkdir(parents=True); shutil.copytree(SRC/'audio', out/'audio'); shutil.copytree(SRC/'plaque', out/'plaque'); shutil.copytree(SRC/'dico', out/'dico')
    lire = lambda p: (SRC/p).read_text(encoding='utf-8')
    h = lire('index.html'); noms = re.findall(r'<script src="((?:js|content)/[^"]+)"></script>', h)
    h = re.sub(r'<link rel="stylesheet" href="(css/[^"]+)">', lambda m: '<style>' + lire(m[1]).replace('url(../', 'url(') + '</style>', h); h = re.sub(r'<script src="(?:js|content)/[^"]+"></script>\n?', '', h)
    photo = "(function(){const f=photoSrc;photoSrc=u=>{const p=f(u);return p&&window.GBOT_IMG&&GBOT_IMG[p]||p}})();"
    h = re.sub(r'<title>[^<]*</title>', '<title>Saving Private GBOT · essai</title>\n<meta name="claude:search" content="Page d\'essai d\'une application de préparation au TOEIC pour francophones : une mission de vingt minutes par jour, avec mots, grammaire, écoute et questions au format de l\'examen. Style dossier de campagne de 1944, papier kraft et tampons rouges.">', h, count=1)
    blocs = []
    for n in noms:
        t = lire(n); assert '</script' not in t.lower(), n
        if n == 'js/core.js': t = t.replace(f"APP_VERSION = '{VERSION}'", f"APP_VERSION = '{VERSION} · essai'")
        blocs.append(f'<script>/* {n} */\n{t}\n</script>' + (f'<script>{photo}</script>' if n == 'js/engine.js' else ''))
    F, L, taille = [], [], 0
    for d in ('intro', 'carte', 'villes'): shutil.copytree(SRC/'img'/d, out/'img'/d)          # fichiers à part : vidéo, carte et photos des villes
    for p in sorted(q for q in (SRC/'img').rglob('*.*') if q.parent.name not in ('intro', 'carte', 'villes')) + [None]:
        if p is None or taille > 3e6: F.append(L); L, taille = [], 0
        if p: d = 'data:image/' + ('jpeg' if p.suffix == '.jpg' else p.suffix[1:]) + ';base64,' + base64.b64encode(p.read_bytes()).decode(); L.append((str(p.relative_to(SRC)), d)); taille += len(d)
    for i, L in enumerate(F, 1): (out/f'photos-{i}.js').write_text('Object.assign(window.GBOT_IMG=window.GBOT_IMG||{},' + json.dumps(dict(L)) + ');', encoding='utf-8')
    (out/'index.html').write_text(h.rstrip() + '\n' + '\n'.join(blocs) + ''.join(f'\n<script src="photos-{i}.js" async></script>' for i in range(1, len(F) + 1)) + '\n', encoding='utf-8')
    T = [p for p in out.rglob('*') if p.is_file()]; print(f'essai : {len(T)} fichiers, {sum(p.stat().st_size for p in T) / 1e6:.1f} Mo, page {(out/"index.html").stat().st_size / 1e6:.1f} Mo')

if __name__ == '__main__':
    q = sys.argv[1] if len(sys.argv) > 1 else 'tout'
    if q in ('tout', 'claude'): claude()
    if q in ('tout', 'site'): site()
    if q == 'essai': essai()
