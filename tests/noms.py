"""Noms trop généraux : une classe de style sans préfixe, définie par un module, ne doit servir dans aucun autre (l'écran noir du 30/12 venait de là).
Vérifie aussi qu'aucune fonction globale n'est déclarée deux fois. Une seconde, sans navigateur. Usage : python3 tests/noms.py"""
import re, collections; from pathlib import Path
R = Path(__file__).resolve().parent.parent/'src'; J = {f.name: f.read_text(encoding='utf-8') for f in sorted((R/'js').glob('*.js'))}; KO = []
COMMUNES = set(re.findall(r'\.([A-Za-z]\w*)', re.search(r'<style[^>]*>(.*?)</style>', (R/'index.html').read_text(encoding='utf-8'), re.S)[1])) | {'plopt'}      # briques communes : fiche, bouton, réponse…
for f in sorted((R/'css').glob('*.css')):
    s = re.sub(r'/\*.*?\*/', '', f.read_text(encoding='utf-8'), flags=re.S)
    for m in re.finditer(r'([^{}]*)\{([^{}]*)\}', s):
        for sel in m[1].split('}')[-1].split(','):
            q = re.fullmatch(r'\s*\.([A-Za-z]\w*)(\.[\w-]+)*(::?[\w-]+(\([^)]*\))?)*\s*', sel)      # une classe sans tiret, sans ancêtre : elle s'applique partout
            if not q or q[1] in COMMUNES or f.name == 'papier.css': continue      # papier.css habille exprès les éléments communs
            chez = {n for n, t in J.items() if re.search(r'class(?:Name)?\s*=\s*["\'`][^"\'`]*(?<![\w$-])' + q[1] + r'(?![\w-])', t)}
            if len(chez) > 1 and f.name not in ('pic.css', 'sw.css'): KO.append(f'.{q[1]} de {f.name} : employée par {", ".join(sorted(chez))}')
D = collections.defaultdict(set)
for n, t in J.items():
    for m in re.finditer(r'^(?:async )?function\*? (\w+)', t, flags=re.M): D[m[1]].add(n)
KO += [f'fonction {k} déclarée dans {", ".join(sorted(v))}' for k, v in D.items() if len(v) > 1]
print('\n'.join(sorted(set(KO))) or 'Aucun nom en conflit'); assert not KO
