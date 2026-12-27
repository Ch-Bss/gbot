"""Réordonne la fin de la liste à enregistrer, sans toucher aux blocs déjà enregistrés.
Usage : python suite.py liste.json <mots déjà enregistrés> <src/dico> priorites.txt liste-neuve.json   (il faut le paquet wordfreq)
D'abord les mots de priorites.txt (un par ligne) et de corrections.txt, puis ceux que l'élève verra en cherchant un mot français courant, puis les autres par fréquence."""
import sys, json, re, collections
from pathlib import Path
from prononciation import sons, brut
L, n, D = json.load(open(sys.argv[1], encoding='utf-8')), int(sys.argv[2]), Path(sys.argv[3])
E = {l.split('\t')[0]: l.split('\t') for l in json.loads((D / 'en.json').read_text(encoding='utf-8'))}; F = [l.split('\t') for l in json.loads((D / 'fr.json').read_text(encoding='utf-8'))]
fait, reste = L[:n], {o['k']: o for o in L[n:]}; deja = {o['k'] for o in fait}
corr = [l.split('|')[0][1:].strip() for l in (Path(__file__).parent / 'corrections.txt').read_text(encoding='utf-8').splitlines() if l[:1] in tuple('=<+')]
P = [w.strip() for w in open(sys.argv[4], encoding='utf-8') if w.strip()]
def objet(w):
    """Mot que la première liste n'avait pas : sons d'après le lexique"""
    if w in reste: return reste[w]
    p = E[w][1][0]; a, b = (sons(w, c, p if p in 'nvar' else None) for c in ('gb', 'us')); return {'k': w, 'gb': a, 'us': b} if a or b else None
S = list(fait)
def ajoute(w):
    for k in [w] + [w + '#' + p for p in 'nvar']:
        if k in deja or '#' in k and k not in reste or w not in E: continue
        o = objet(k) if '#' not in k else reste[k]
        if o: deja.add(k); S.append(o)
for w in dict.fromkeys(corr + P): ajoute(w)
n1 = len(S); note = collections.defaultdict(lambda: -9.)
for w, s, f in F:
    f = int(f)
    if f < 28 or ' ' in w: continue
    for i, x in enumerate(s.split('|')[:3]):
        for j, t in enumerate(re.split('[,;]', re.sub(r'\([^)]*\)', '', x[2:]))[:3]):
            t = re.sub(r"^(to be|to|a|an|the) ", '', t.strip())
            if t in E: note[t] = max(note[t], f - 4 * i - 3 * j)
FAM = re.compile(r'argot|familier|vulgaire|péjoratif|injur|gigolo|sex', re.I)
def poids(w):
    f = int(E[w][4]); return max(f, min(f + 6, note[w] - 4)) - (6 if FAM.search(E[w][1]) else 0) - (5 if w[0].isupper() else 0) - (4 if E[w][1][0] in 'imb' else 0) - (3 if ' ' in w and note[w] < 0 else 0)
for w in sorted((w for w in E if w in reste), key=lambda w: -poids(w)): ajoute(w)
json.dump(S, open(sys.argv[5], 'w', encoding='utf-8'), ensure_ascii=False); print('enregistrés', n, '· priorités', n1 - n, '· total', len(S))
