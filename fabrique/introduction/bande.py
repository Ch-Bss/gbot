# bande-son de l'introduction : poste de radio, speaker, bombardiers, feu vert, parachutes, quatre caisses sur le V de la BBC (. . . _)
import sys, json; sys.path.insert(0, '/home/claude/essai/musique')
import orch; from orch import *; import soundfile as sf
from kokoro_onnx import Kokoro
orch.ACC[:] = [.928, .966]
T = dict(motif=[.35, .53, .71, .89], voix=[1.02, 2.20, 3.68], vol=2.05, porte=4.95, vert=5.70, coup=5.84, chute=6.10, voile=6.42, sol=7.22, caisses=[7.45, 7.70, 7.95, 8.20], titre=8.70, tampon=9.20, fin=10.5)
r = np.random.default_rng(9); N = int(11.6 * SR); ax = np.arange(N) / SR
def bruit(n): return r.standard_normal((n, 2)).astype(np.float32)
def env(pts): p = np.array(pts, float); return np.interp(ax, p[:, 0], p[:, 1]).astype(np.float32)[:, None]
def parle():
    k = Kokoro('/home/claude/tts/kokoro-v1.0.onnx', '/home/claude/tts/voices-v1.0.bin'); o = np.zeros(N, np.float32); D = []
    for t0, (tx, v) in zip(T['voix'], (("London calling.", 1.17), ("My tailor is rich.", 1.10), ("I repeat: my tailor is rich.", 1.17))):
        x, sr = k.create(tx, voice='bm_george', speed=v, lang='en-gb'); e = np.abs(x); i = np.where(e > .012)[0]; x = x[max(0, i[0] - 300):i[-1] + 1200]; x = resample_poly(x, SR, sr); i = int(t0 * SR); x = x[:N - i]; o[i:i + len(x)] += x / np.abs(x).max(); D.append(round(len(x) / SR, 2))
    print('voix', D); return o, D
v, DUR = parle(); T['dureeVoix'] = DUR
# voix passée dans un poste à lampes : bande étroite, légère saturation, évanouissements
w = np.repeat(v[:, None], 2, 1); w = biquad(biquad(biquad(biquad(w, 'haut', 380), 'haut', 420), 'bas', 3100), 'bas', 3600); w = np.tanh(w * 5.2) * .5; w = biquad(w, 'pic', 1500, .9, 4); w *= 1 + .10 * np.sin(2 * np.pi * .9 * ax + 1)[:, None]
grz = biquad(biquad(bruit(N), 'haut', 900), 'bas', 4200); craq = np.zeros((N, 2), np.float32)
for t in np.sort(r.uniform(0, 5.6, 70)): i = int(t * SR); n = int(r.uniform(.001, .006) * SR); craq[i:i + n] += (r.standard_normal((n, 1)) * r.uniform(.1, .7)).astype(np.float32)
rad = grz * env([(0, 0), (.02, .5), (.18, .28), (.34, .42), (.62, .16), (.95, .07), (2.0, .055), (5.2, .045), (5.6, 0), (12, 0)]) + biquad(craq, 'haut', 700) * .10
f = np.interp(ax, [0, .12, .30, .42, .60, .85], [2600, 900, 1700, 500, 260, 90]); sif = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.interp(ax, [0, .03, .5, .8, .9], [0, .10, .07, .03, 0]); rad += np.repeat(sif[:, None], 2, 1).astype(np.float32)
i = int(.004 * SR); n = int(.03 * SR); rad[i:i + n] += biquad(bruit(n), 'bande', 1900, 2) * np.exp(-np.arange(n) / SR / .005)[:, None] * 2.4
# moteurs : trois paires d'hélices légèrement désaccordées, l'avion de tête passe devant nous
mot = np.zeros(N)
for f0, a, dt in ((86, 1, 0), (87.3, .8, .4), (43.2, .9, .2), (91.5, .5, .7)):
    ff = f0 * (1 + .035 * np.clip((3.7 - ax) / 1.2, -1, 1)); ph = 2 * np.pi * np.cumsum(ff) / SR; s = sum(np.sin(ph * h + h * dt) / h ** .85 for h in range(1, 14)); mot += a * s * (1 + .32 * np.sin(2 * np.pi * (6.1 + dt) * ax + dt))
mot = np.repeat(mot[:, None], 2, 1).astype(np.float32); mot = biquad(biquad(mot, 'bas', 620), 'haut', 60); pan = np.clip((ax - 2.0) / 3.2, 0, 1); mot *= np.stack([np.cos((1 - pan) * np.pi / 2 * .8 + .1), np.sin((1 - pan) * np.pi / 2 * .8 + .1)], 1).astype(np.float32) * 1.3
mot *= env([(0, 0), (1.5, 0), (2.1, .30), (3.6, 1), (4.9, .62), (5.0, .8), (5.68, .8), (5.72, .55), (6.1, .5), (6.6, .16), (7.4, .05), (8.2, 0), (12, 0)])
# vent, claquement de la toile
air = bruit(N); air = biquad(biquad(air, 'bande', 620, .6), 'bas', 2600) * env([(0, 0), (4.95, 0), (5.1, .12), (5.7, .16), (5.95, .55), (6.35, 1), (6.55, .42), (7.3, .16), (8.0, .04), (9.5, 0), (12, 0)])
def sourd(t, d, c, g): n = int(.5 * SR); a = np.arange(n) / SR; y = biquad(bruit(n), 'bas', c) * (np.clip(a / .012, 0, 1) * np.exp(-a / d))[:, None] * g; i = int(t * SR); eff[i:i + n] += y[:N - i]
eff = np.zeros((N, 2), np.float32); sourd(T['voile'] - .03, .09, 900, 2.6); sourd(T['voile'] + .06, .05, 2600, .9)
for i, t in enumerate(T['caisses']): sourd(t, .06, 420, 5.0); sourd(t + .004, .02, 3000, .8)
sourd(T['coup'], .03, 700, 3.0); sourd(T['titre'], .025, 1800, 1.6); sourd(T['tampon'], .035, 900, 3.4)
# éclair du photographe de presse, au moment où l'image se fige
n = int(.32 * SR); a_ = np.arange(n) / SR; fl = biquad(bruit(n), 'haut', 2400) * (np.exp(-a_ / .030) * 1.0 + np.exp(-a_ / .11) * .22)[:, None]; i = int(7.215 * SR); eff[i:i + n] += fl * 1.5; sourd(7.215, .02, 1500, 2.2)  # flash
M = Mixage(11.6, 17); ir = salle(1.9, .016, 5200, 5)
M.piste('timb', rev=.35, eq=(('haut', 40),)); M.piste('caisse', pan=.1, rev=.28, eq=(('haut', 150),)); M.piste('grosse', rev=.25, eq=(('haut', 34),)); M.piste('cordes', rev=.40, eq=(('haut', 110),), larg=1.25); M.piste('graves', pan=.1, rev=.3, eq=(('haut', 38),)); M.piste('cors', pan=-.3, rev=.42, eq=(('haut', 80),)); M.piste('tp', pan=.15, rev=.36, eq=(('haut', 190), ('pic', 3000, 1, -2))); M.piste('trb', pan=.3, rev=.34, eq=(('haut', 60),)); M.piste('metal', pan=-.1, rev=.35, eq=(('haut', 300),)); M.piste('sifflet', pan=.25, rev=.4, eq=(('haut', 900),)); M.piste('bois', pan=.3, rev=.4, eq=(('haut', 300),))
S = midi
for i, t in enumerate(T['motif']): timbale(M, 'timb', t, S('F3') - 0, .62 if i < 3 else .80, long=1.7 if i == 3 else .5)
# le vol : pédale de fa, tambour qui monte, appel des cors
for n in ('F2', 'F3'): tenu(M, 'graves', 'vc_tr' if n == 'F3' else 'cb_a', 2.05, S(n), 3.55, .55, att=.5, fin=.10, amp=(.35, .6, .85, 1.1))
for n, a in (('Ab3', 2.7), ('C4', 3.7)): tenu(M, 'cordes', 'al_tr', a, S(n), 5.62 - a, .42, att=.4, fin=.08, amp=(.5, .8, 1.15))
B = lambda k: 5.70 - .5 * k
for k in range(7, 0, -1):
    u = 1 - k / 8; t = B(k); 
    for d, v2, o in ((0, .74, 'f'), (.25, .42, ''), (.375, .46, '')) if k % 2 else ((0, .62, 'd'), (.125, .36, ''), (.25, .46, ''), (.375, .5, '')): caisse(M, 'caisse', t + d, v2 * (.42 + .62 * u), fla=o == 'f', dra=o == 'd')
    if k % 2: grosse(M, 'grosse', t, .4 + .35 * u)
for t, d, n in ((2.2, .95, 'F3 C4'), (3.2, .95, 'Ab3 Db4'), (4.2, .70, 'Bb3 Eb4'), (4.95, .70, 'C4 F4')):
    for q in n.split(): tenu(M, 'cors', 'cor', t, S(q), d, .50 + .08 * (t - 2.2), att=.03, fin=.10)
for q in ('F2', 'C3'): tenu(M, 'trb', 'tb', 4.95, S(q), .68, .55, att=.02, fin=.06, amp=(.5, 1.2))
frappe(M, 'metal', CY + 'susp/susp_hit_softmall_roll2_cresc.wav', 4.35, .5, long=1.38)
frappe(M, 'sifflet', 'VCSL/Aerophones/Edge-blown Aerophones/Ball Whistle/Main_BallWhistle_Short*', T['vert'] + .02, .55, long=.5)
# la chute : montée des cordes et des cors vers la dominante
for i, n in enumerate('Bb3 C4 D4 Eb4 F4 G4 A4 Bb4 C5 D5'.split()): bref(M, 'cordes', 'vl_sp', 6.10 + i * .125, S(n) + 12, .5 + .035 * i, humain=.003); bref(M, 'cordes', 'al_sp', 6.10 + i * .125, S(n), .5 + .03 * i, humain=.003); bref(M, 'bois', 'fl_st', 6.10 + i * .125, S(n) + 12, .42 + .03 * i, .11, humain=.003)
for t, d, n, b in ((6.20, .50, 'G3 Bb3 Eb4', 'Eb2'), (6.70, .66, 'F3 A3 Eb4', 'F2')):
    for q in n.split(): tenu(M, 'cors', 'cor', t, S(q), d, .62, att=.02, fin=.08)
    tenu(M, 'graves', 'tuba', t, S(b), d, .62, att=.02, fin=.08); grosse(M, 'grosse', t, .55)
roule(M, 'caisse', 6.75, .62, .25, .62)
# G, B, O : trois croches à l'unisson ; T : si bémol majeur
for t in T['caisses'][:3]:
    for p, ins, n in (('trb', 'tb_st', 'F2'), ('trb', 'tb_st', 'F3'), ('cors', 'cor_st', 'F3'), ('cors', 'cor_st', 'F4'), ('tp', 'tp_st', 'F4'), ('tp', 'tp_st', 'F5'), ('graves', 'tuba_st', 'F2')): bref(M, p, ins, t, S(n), .82, .20, humain=.003)
    timbale(M, 'timb', t, S('F3'), .78, long=.45); grosse(M, 'grosse', t, .74); caisse(M, 'caisse', t, .8, fla=True)
t = T['caisses'][3]; dfin = 10.15 - t
for p, ins, n in (('graves', 'tuba', 'Bb1'), ('graves', 'cb_a', 'Bb1'), ('graves', 'vc', 'Bb2'), ('trb', 'tb', 'Bb2'), ('trb', 'tb', 'F3'), ('trb', 'tb', 'D4'), ('cors', 'cor', 'Bb3'), ('cors', 'cor', 'D4'), ('cors', 'cor', 'F4'), ('cordes', 'al_tr', 'D4'), ('cordes', 'vl_tr', 'F5'), ('cordes', 'vl_tr', 'Bb5')): tenu(M, p, ins, t, S(n), dfin, .80, att=.012, fin=.35, amp=(1.12, .80, .80, .95, 1.05))
for a, d, n, h in ((8.20, .46, 'Bb4', 'F4'), (8.70, .22, 'D5', 'Bb4'), (8.95, .22, 'F5', 'D5'), (9.20, .95, 'Bb5', 'F5')): tenu(M, 'tp', 'tp_d', a, S(n), d, .86, att=.008, fin=.10 if d < .9 else .3); tenu(M, 'tp', 'tp_d', a, S(h), d, .62, att=.008, fin=.10 if d < .9 else .3)
timbale(M, 'timb', t, S('Bb2'), .92, long=2.4); grosse(M, 'grosse', t, .9); frappe(M, 'metal', CY + 'clash/crash_hit_ff_loose.wav', t, .8, long=2.6); caisse(M, 'caisse', t, .9, fla=True)
for a, v2 in ((8.70, .7), (8.95, .55), (9.075, .55)): caisse(M, 'caisse', a, v2, dra=v2 > .6)
timbale(M, 'timb', 9.20, S('Bb2'), .95, long=1.6); grosse(M, 'grosse', 9.20, .95); caisse(M, 'caisse', 9.20, .9, fla=True); frappe(M, 'metal', CY + 'clash/crash_hit_f*|' + CY + 'clash/crash_hit_ff_loose.wav', 9.20, .75, long=2.2)
for i, n in enumerate('F5 Bb5 D6 F6'.split()): bref(M, 'bois', 'fl_st', 9.20 + i * .055, S(n) + 0, .6, .12)
mus = M.rendu(ir, 1.0, {'timb': -22, 'caisse': -25, 'grosse': -22, 'cordes': -23.5, 'graves': -21, 'cors': -20.5, 'tp': -19.5, 'trb': -20.5, 'metal': -28, 'sifflet': -24, 'bois': -29})
nv = lambda y, a, b: 20 * np.log10(np.sqrt((y[int(a * SR):int(b * SR)] ** 2).mean()) + 1e-9)
def regle(y, a, b, cible): return y * db(cible - nv(y, a, b))
duck = 1 - .55 * np.clip(fftconvolve(np.abs(v), np.ones(int(.12 * SR)) / int(.12 * SR), 'same') * 6, 0, 1)[:, None]
tot = mus * np.where(ax[:, None] < 5.0, duck, 1) + regle(w, 1.06, 5.4, -20.5) + regle(rad, 0, .6, -27) + regle(mot, 3.2, 4.2, -26) * (.75 + .25 * duck) + regle(air, 6.1, 6.6, -27) + eff * .10
for k, y in (('musique', mus), ('voix', w), ('radio', rad), ('moteurs', mot)): print(k, [round(float(nv(y, a, b)), 1) for a, b in ((0, 1), (1.06, 2), (2.2, 3.5), (3.6, 5.6), (5.7, 7.2), (7.4, 8.1), (8.2, 9.2), (9.2, 10.2))])
z, l, c = finition(tot.astype(np.float32), -15.5, -1.0, fondu=(.002, .9)); sf.write('intro.wav', z, SR, subtype='PCM_16'); json.dump(T, open('temps.json', 'w')); print('intro', round(len(z) / SR, 2), 's', round(l, 1), 'LUFS', T)
