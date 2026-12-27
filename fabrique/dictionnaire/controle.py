"""Contrôle des mots enregistrés : la première consonne est-elle là, ni perdue ni étirée ?
Usage : python3 controle.py liste.json dossier <nombre de blocs> [a-refaire.json]
On mesure le temps entre le début du son et la voyelle (ou la fermeture du p, du t, du k qui suit un s). Médiane : 100 à 135 ms. a-refaire.json se donne ensuite à repare.py."""
import json, re, sys, numpy as np, collections
from scipy.signal import butter, sosfilt
L, S, N, SR = json.load(open(sys.argv[1], encoding='utf-8')), sys.argv[2], int(sys.argv[3]), 24000; VOY = set('aæɑɒɔəɛɜɪiʊuʌɐᵻAIOQWY')
bande = lambda a, b: butter(4, [a, b], 'bandpass', fs=SR, output='sos'); bas, haut, aigu = bande(200, 1000), bande(600, 4000), butter(4, 2500, 'highpass', fs=SR, output='sos')
env = lambda y: np.sqrt(np.convolve(y * y, np.ones(192) / 192, 'same')); R = collections.defaultdict(list)
def premier(y, p):
    """Durée de la première consonne, en ms ; None si la mesure ne s'applique pas"""
    c, d = p[0], p[1]; y = y[:int(.45 * SR)]
    if c in 'sʃfθ' and d not in VOY:
        if d in 'ptk':      # s + occlusive : un souffle aigu, puis le silence de la fermeture
            e = env(y); g = np.where(e > .1 * e.max())[0][0]; k = np.where(e[g:] < .05 * e.max())[0]; f = g + (k[0] if len(k) else len(e) - g); a = sosfilt(aigu, y)
            return (f - g) / SR * 1000 if (a[g:f] ** 2).sum() > .5 * (y[g:f] ** 2).sum() else 0
        h = env(sosfilt(bas, y))
    elif c in 'sʃfθzhvðʒmnlɹwj' and d in VOY: h = env(sosfilt(bas if c in 'sʃfθzhʒ' else haut, y))
    else: return None
    return np.where(h > .35 * h.max())[0][0] / SR * 1000
for b in range(N):
    for a in ('gb', 'us'):
        try: z = np.load(f'{S}/{b:04d}-{a}.npz')
        except FileNotFoundError: continue
        d = [0] + [int(v) for v in z['fins']]; son = z['son'].astype(float); I = {str(k): i for i, k in enumerate(z['cles'])}
        for o in L[b * 200:(b + 1) * 200]:
            p = re.sub('[ˈˌː ]', '', o.get(a) or '')
            if o['k'] not in I or len(p) < 2: continue
            i = I[o['k']]; y = son[d[i]:d[i + 1]]; t = premier(y, p) if len(y) >= 3000 else 0
            if t is not None: R[p[0] + (p[1] if p[1] not in VOY else ''), a].append((round(t), o['k']))
F = []; n = 0
for (c, a), v in sorted(R.items()):
    lim = max(25, .58 * np.median([x[0] for x in v])) if len(v) >= 8 else 40; court = [x for x in v if x[0] < lim]; long = [x for x in v if x[0] > (165 if c[0] in 'mnlɹwjvð' else 280)]; F += [(a, x[1]) for x in court + long]; n += len(v)
    if len(v) >= 8 or court or long: print(f'{c:3}{a} {len(v):4} mots, médiane {int(np.median([x[0] for x in v])):3} ms · perdues {len(court)}', [x[1] for x in sorted(court)[:8]], f'· étirées {len(long)}', [x[1] for x in sorted(long)[-3:]])
print(n, 'mots mesurés,', len(F), 'à refaire')
if len(sys.argv) > 4: json.dump(F, open(sys.argv[4], 'w', encoding='utf-8'), ensure_ascii=False)
