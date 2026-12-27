"""Range les mots enregistrés dans l'application : paquets de deux cents mots (src/audio/mots/gb-000.mp3…) et index (src/dico/sons.json).
Usage : python3 paquets.py liste.json dossier_des_sons <src>   (il faut le paquet lameenc)
Chaque mot est un petit MP3 complet (32 kbit/s, 24 kHz, comme les questions) ; ils sont mis bout à bout, et l'index donne la longueur de chacun."""
import json, sys, shutil, numpy as np, lameenc
from pathlib import Path
L, S, SRC = json.load(open(sys.argv[1], encoding='utf-8')), Path(sys.argv[2]), Path(sys.argv[3]); BLOC, PAQUET = 200, 200
def mp3(x):
    e = lameenc.Encoder(); e.set_bit_rate(32); e.set_in_sample_rate(24000); e.set_out_sample_rate(24000); e.set_channels(1); e.set_quality(2); e.silence(); return bytes(e.encode(x.tobytes()) + e.flush())
out = SRC / 'audio/mots'; shutil.rmtree(out, ignore_errors=True); out.mkdir(parents=True); ix = {'mots': [], 'gb': [], 'us': []}; n = 0; octets = 0
for b in range(0, len(L), BLOC):
    F = {a: S / f'{b // BLOC:04d}-{a}.npz' for a in ('gb', 'us')}
    if not all(f.exists() for f in F.values()): break
    D = {}
    for a, f in F.items():
        z = np.load(f); d = [0] + [int(v) for v in z['fins']]; son = z['son']; D[a] = {str(k): son[d[i]:d[i + 1]] for i, k in enumerate(z['cles'])}
    M = [o['k'] for o in L[b:b + BLOC]]
    for i in range(0, len(M), PAQUET):
        G = M[i:i + PAQUET]; ix['mots'].append('|'.join(k.replace('’', "'") for k in G))
        for a in ('gb', 'us'):
            T = [mp3(D[a][k]) if k in D[a] and len(D[a][k]) > 1500 else b'' for k in G]; ix[a].append([len(t) for t in T]); (out / f'{a}-{n:03d}.mp3').write_bytes(b''.join(T)); octets += sum(map(len, T))
        n += 1
(SRC / 'dico').mkdir(exist_ok=True); (SRC / 'dico/sons.json').write_text(json.dumps(ix, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
print(n * PAQUET, 'mots au plus,', n * 2, 'paquets,', round(octets / 1e6, 1), 'Mo, index', round((SRC / 'dico/sons.json').stat().st_size / 1e6, 2), 'Mo')
