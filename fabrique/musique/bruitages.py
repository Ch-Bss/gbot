# petits sons de l'interface : passage d'avion, tampon, papier, signal « ville trouvée »
import orch, sys; from orch import *; import soundfile as sf, subprocess
r = np.random.default_rng(12)
def vide(s): return np.zeros((int(s * SR), 2), np.float32)
def bruit(n): return r.standard_normal((n, 2)).astype(np.float32)
def sort(y, nom, crete=.7, q='96k'): y = y / np.abs(y).max() * crete; sf.write(f'/tmp/{nom}.wav', y, SR, subtype='PCM_16'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'/tmp/{nom}.wav', '-c:a', 'libmp3lame', '-b:a', q, f'../page/son/{nom}.mp3'], check=True); print(nom, round(len(y) / SR, 2), 's')
import os; os.makedirs('../page/son', exist_ok=True)
# avion : 3 s, approche puis éloignement (effet Doppler léger)
D = 3.0; n = int(D * SR); t = np.arange(n) / SR; m = np.zeros(n)
for f0, a, d in ((84, 1, 0), (85.6, .8, .4), (42.4, .9, .2)):
    f = f0 * (1 + .05 * np.clip((1.5 - t) / .8, -1, 1)); ph = 2 * np.pi * np.cumsum(f) / SR; m += a * sum(np.sin(ph * h + h * d) / h ** .9 for h in range(1, 14)) * (1 + .3 * np.sin(2 * np.pi * (6 + d) * t))
e = np.exp(-((t - 1.45) / .75) ** 2) * np.clip(t / .3, 0, 1) * np.clip((D - t) / .5, 0, 1); p = np.clip((t - .3) / 2.4, 0, 1); y = np.repeat(m[:, None], 2, 1) * e[:, None] * np.stack([np.cos(p * np.pi / 2), np.sin(p * np.pi / 2)], 1); y = biquad(biquad(y.astype(np.float32), 'bas', 900), 'haut', 70); sort(y, 'avion', .55)
# tampon : choc sourd et claquement
n = int(.45 * SR); a = np.arange(n) / SR; y = biquad(bruit(n), 'bas', 520) * (np.exp(-a / .05) * 6)[:, None] + biquad(bruit(n), 'haut', 1800) * (np.exp(-a / .008) * .7)[:, None] + (np.sin(2 * np.pi * 95 * a) * np.exp(-a / .06) * .9)[:, None]; y *= np.clip(a / .0015, 0, 1)[:, None]; sort(y.astype(np.float32), 'tampon', .8)
# papier : froissement bref
n = int(.62 * SR); a = np.arange(n) / SR; g = np.zeros(n)
for _ in range(46): c = r.uniform(.02, .5); g += r.uniform(.2, 1) * np.exp(-((a - c) / r.uniform(.002, .014)) ** 2)
y = biquad(biquad(bruit(n), 'haut', 1500), 'bas', 7500) * (g * np.sin(np.pi * np.clip(a / .58, 0, 1)) ** .6)[:, None]; sort(y.astype(np.float32), 'papier', .42)
# ville trouvée : le V de la BBC, timbale et cors (3 brèves, 1 longue)
M = Mixage(3.2, 5); ir = salle(1.5, .012, 5600, 4); M.piste('timb', rev=.3, eq=(('haut', 45),)); M.piste('cors', pan=-.2, rev=.35, eq=(('haut', 90),)); M.piste('tp', pan=.2, rev=.33, eq=(('haut', 200),)); S = midi
for i, t0 in enumerate((.05, .23, .41)):
    timbale(M, 'timb', t0, S('F3'), .6, long=.4)
    for q in ('F3', 'F4'): bref(M, 'cors', 'cor_st', t0, S(q), .72, .16, humain=.002)
timbale(M, 'timb', .59, S('Bb2'), .8, long=1.8)
for q in ('Bb3', 'D4', 'F4'): tenu(M, 'cors', 'cor', .59, S(q), 1.15, .72, att=.015, fin=.5)
for q in ('Bb4', 'F4'): tenu(M, 'tp', 'tp_d', .59, S(q), 1.0, .6, att=.01, fin=.5)
y = M.rendu(ir, 1.0, {'timb': -21, 'cors': -19, 'tp': -21}); z, l, c = finition(y.astype(np.float32)[:int(2.9 * SR)], -18, -1.5, fondu=(.002, .5)); sort(z, 'trouvee', .62, '112k')
