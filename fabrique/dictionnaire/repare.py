"""Refait une partie des mots déjà enregistrés, par listes de huit, et remet les sons neufs à leur place.
Usage : python3 repare.py liste.json dossier <nombre de blocs> [mots.json [nom]]   (reprend où il s'est arrêté ; dossier/refaits garde les morceaux)
Sans mots.json : les mots qui finissent par une consonne brève ou soufflée, ceux dont le début est fort, et les accents manquants.
Avec mots.json, [["gb", "show"], …] : seulement ceux-là (voir controle.py, qui trouve les premières consonnes perdues ou étirées)."""
import json, sys, os, re, random, numpy as np
from pathlib import Path
import voix
L, S, N = json.load(open(sys.argv[1], encoding='utf-8')), Path(sys.argv[2]), int(sys.argv[3]); CHOIX = {tuple(x) for x in json.load(open(sys.argv[4], encoding='utf-8'))} if len(sys.argv) > 4 else None; T = S / (sys.argv[5] if len(sys.argv) > 5 else 'refaits'); T.mkdir(exist_ok=True); V = None
nu = lambda p: re.sub('[ˈˌː]', '', p)
for acc in ('gb', 'us'):
    ou, M = {}, []
    for b in range(N):
        z = np.load(S / f'{b:04d}-{acc}.npz'); d = [0] + [int(v) for v in z['fins']]; son = z['son'].astype(float); K = {str(k): son[d[i]:d[i + 1]] for i, k in enumerate(z['cles'])}
        for o in L[b * 200:(b + 1) * 200]:
            if not o.get(acc): continue
            y, p = K.get(o['k']), nu(o[acc]); ou[o['k']] = b
            if CHOIX is not None:
                if (acc, o['k']) in CHOIX: M.append(o)
                continue
            faible = y is None or len(y) < 1500
            if not faible: e = voix.enveloppe(y); m = e.max(); t = len(y) / 24000; faible = e[240] > .3 * m or e[-720] > .3 * m or t < .6 * (.18 + .062 * len(p.replace(' ', '')) + .06 * p.count(' '))
            if faible or p[-1] in 'ptkbdɡʧʤfθv': M.append(o)
    random.Random(acc).shuffle(M); G = voix.ordre(M, acc, 8); lots = [G[i:i + 25] for i in range(0, len(G), 25)]; print(acc, len(M), 'mots à refaire,', len(lots), 'lots', flush=True)
    for n, lot in enumerate(lots):
        f = T / f'{acc}-{n:03d}.npz'
        if f.exists(): continue
        V = V or voix.Voix(int(os.environ.get('FILS', 2))); R = {}
        for g in lot:
            for o, y in zip(g, V.liste([o[acc] for o in g], acc)): R[o['k']] = np.round(y * 32767).astype('int16')
        np.savez(str(f) + '.tmp.npz', cles=np.array(list(R)), fins=np.cumsum([len(y) for y in R.values()]), son=np.concatenate(list(R.values()))); os.replace(str(f) + '.tmp.npz', f); print(acc, n + 1, '/', len(lots), flush=True)
    neuf = {}
    for f in sorted(T.glob(f'{acc}-*.npz')):
        z = np.load(f); d = [0] + [int(v) for v in z['fins']]; son = z['son']      # lu une seule fois : chaque accès à z['son'] relit tout le fichier
        for i, k in enumerate(z['cles']): neuf.setdefault(ou[str(k)], {})[str(k)] = son[d[i]:d[i + 1]].copy()
    for b, D in neuf.items():
        f = S / f'{b:04d}-{acc}.npz'; z = np.load(f); d = [0] + [int(v) for v in z['fins']]; son = z['son']; K = {str(k): son[d[i]:d[i + 1]] for i, k in enumerate(z['cles'])}; K.update(D)
        np.savez(str(f) + '.tmp.npz', cles=np.array(list(K)), fins=np.cumsum([len(y) for y in K.values()]), son=np.concatenate(list(K.values()))); os.replace(str(f) + '.tmp.npz', f)
    print(acc, 'remis en place', sum(map(len, neuf.values())), flush=True)
