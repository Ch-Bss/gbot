"""Ce que dit la note pour chaque mot d'un exercice, et la phrase proposée. Usage : python3 fabrique/traductions/dire.py p7-102 [p3-107…]   (après python3 tools/construire.py site)"""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parents[2]/'tests'))
from outils import *; from playwright.sync_api import sync_playwright
JS = """async id=>{await Mot.prepare();const u=UNITS[id];if(!u)return null;return Mot.textes(u).map(t=>{const x=document.createElement('div');x.lang='en';x.textContent=t;const L=Mot.mots(x),R=[];L.forEach((m,i)=>{const o=Mot.fiche(m.t,id,L,i),e=o.e;if(e&&i>e.a)return;R.push([e?L.slice(e.a,e.a+e.n).map(x=>x.t).join(' '):m.t,e?Mot.trExpr(e.f,id):o.tr,e?'expression':o.forme||o.sous])});const F=Mot.phrases(u),P=Mot.phrasesFr(id)||[];return [Mot.coupe(t).map(p=>[p,(P[F.indexOf(p)]||{}).fr||'—']),R]})}"""
with sync_playwright() as p:
    s, url = serveur(); b, c, g, err = tel(p); g.goto(url); g.wait_for_timeout(900)
    for i in sys.argv[1:]:
        r = g.evaluate(JS, i); print(f'\n===== {i}' if r else f'{i} : exercice inconnu')
        for ph, m in r or []: [print(f'\n{a}\n   {f}') for a, f in ph]; print('  ', ' | '.join(f'{x} = {t} ({d})' if d else f'{x} = {t}' for x, t, d in m))
    b.close(); s.shutdown()
