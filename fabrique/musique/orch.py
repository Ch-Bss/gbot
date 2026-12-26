# orchestre : cuivres, bois, cordes et tambours libres (CC0), sur le moteur de mixage de l'application japonaise
import sys, glob, re, os; sys.path.insert(0, '/home/claude/outils/musique')
import instr; instr.B = '/home/claude/essai/ech/'
import atelier; atelier.B = instr.B
from atelier import *
V3 = {'v1': .33, 'v2': .62, 'v3': .9, 'v4': 1.0, 'pp': .2, 'p': .3, 'mp': .4, 'mf': .55, 'f': .75, 'ff': .95, 'soft': .3, 'medium': .6, 'hard': .9}
DEF = {'tp': ('VSCO/Brass/Trumpet/susvib/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'tp_d': ('VSCO/Brass/Trumpet/sus/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'tp_st': ('VSCO/Brass/Trumpet/stac/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'tp_h': ('VSCO/Brass/Trumpet/harmonM-sus/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'tp_s': ('VSCO/Brass/Trumpet/straightM-sus/*.wav', r'_([A-G]#?\d)_(v\d)', 1),
 'cor': ('VSCO/Brass/F Horn/sus/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'cor_st': ('VSCO/Brass/F Horn/stac/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'tb': ('VSCO/Brass/Tenor Trombone/sus/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'tb_v': ('VSCO/Brass/Tenor Trombone/vib/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'tb_st': ('VSCO/Brass/Tenor Trombone/stac/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'tuba': ('VSCO/Brass/Tuba/sus/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'tuba_st': ('VSCO/Brass/Tuba/stac/*.wav', r'_([A-G]#?\d)_(v\d)', 1),
 'cl': ('VSCO/Woodwinds/Clarinet/susLong/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'cl_st': ('VSCO/Woodwinds/Clarinet/stac/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'picc': ('VSCO/Woodwinds/Piccolo/Sus/*.wav', r'_([A-G]#?\d)_()', 1), 'picc_st': ('VSCO/Woodwinds/Piccolo/Stac/*.wav', r'_([A-G]#?\d)_()', 1), 'bn_st': ('VSCO/Woodwinds/Bassoon/stac/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'fl': ('VSCO/Woodwinds/Flute/susvib/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'fl_x': ('VSCO/Woodwinds/Flute/expvib/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'fl_st': ('VSCO/Woodwinds/Flute/stac/*.wav', r'_([A-G]#?\d)_(v\d)', 1),
 'harpe': ('VSCO/Strings/Harp/*.wav', r'_([A-G]#?\d)_([a-z]+)', 0), 'cb': ('VSCO/Strings/Solo Contrabass/Pizz/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'cb_a': ('VSCO/Strings/Solo Contrabass/SusVib/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'vl': ('VSCO/Strings/Violin Section/susVib/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'vl_sp': ('VSCO/Strings/Violin Section/Spic/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'vl_tr': ('VSCO/Strings/Violin Section/Trem/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'vl_pz': ('VSCO/Strings/Violin Section/Pizz/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'al': ('VSCO/Strings/Viola Section/susvib/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'al_sp': ('VSCO/Strings/Viola Section/spic/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'al_tr': ('VSCO/Strings/Viola Section/trem/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'vc': ('VSCO/Strings/Cello Section/susvib/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'vc_sp': ('VSCO/Strings/Cello Section/spic/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'vc_tr': ('VSCO/Strings/Cello Section/trem/*.wav', r'_([A-G]#?\d)_(v\d)', 1), 'vc_pz': ('VSCO/Strings/Cello Section/pizzT/*.wav', r'_([A-G]#?\d)_(v\d)', 1),
 'glock': ('VCSL/Idiophones/Struck Idiophones/Glockenspiel/*.wav', r'_([A-G]#?\d)_?()', 1), 'vibra': ('VCSL/Idiophones/Struck Idiophones/Vibraphone/Soft Mallets/*.wav', r'_([A-G]#?\d)_(v\d)', 1)}
def J(nom):
    if nom in atelier._I: return atelier._I[nom]
    m, rx, o = DEF[nom]; s = Notes.__new__(Notes); s.z = []
    for f in sorted(glob.glob(instr.B + m)):
        q = re.search(rx, os.path.basename(f))
        if q: s.z.append([midi(q[1]) + 12 * o, V3.get(q[2], .6), f, None])
    if not s.z: raise ValueError((nom, sorted(os.listdir(instr.B + os.path.dirname(m)))[:4]))
    atelier._I[nom] = s; return s
def _piano():
    if 'piano' not in atelier._I:
        s = Notes.__new__(Notes); s.z = []
        for f in sorted(glob.glob(instr.B + 'VSCO/Keys/Upright Piano/Player_dyn*_rr1_*.wav')):
            q = re.search(r'dyn(\d)_rr1_(\d+)', f); s.z.append([21 + 2 * int(q[2]), {'1': .3, '2': .6, '3': .95}[q[1]], f, (hz(21 + 2 * int(q[2])), 1)])
        atelier._I['piano'] = s
    return atelier._I['piano']
def seq(txt):
    """« D5:1 Bb4:.75 r:1 C5+E5:2 » -> [(début, durée, [notes])] en temps"""
    o, b = [], 0.0
    for w in txt.replace('|', ' ').split():
        n, d = w.split(':'); d = float(d)
        if n != 'r': o.append((b, d, [midi(k) for k in n.split('+')]))
        b += d
    return o, b
def _son(inst, m, v, alt=0):
    s = _piano() if inst == 'piano' else J(inst); z = s.choisit(m, v, alt); f, q = z[3]; return lit(z[2]), (f if q > .955 else hz(z[0]))
_DEP = {}
def _depart(inst, m, v, x):
    """certains enregistrements s'installent lentement : on entre là où le son atteint la moitié de sa force"""
    k = (inst, m, round(v, 1))
    if k not in _DEP: h = int(.01 * SR); e = np.sqrt((x[:int(1.2 * SR)][:len(x[:int(1.2 * SR)]) // h * h].reshape(-1, h, 2) ** 2).mean((1, 2))); e = np.convolve(e, np.ones(3) / 3, 'same'); i = int(np.argmax(e > .5 * e[:90].max())); _DEP[k] = max(0, i - 3) * h
    return _DEP[k]
def _niveau(y, a=.06, b=.5): h = y[int(a * SR):int(b * SR)]; h = h if len(h) > 500 else y; return np.sqrt((h ** 2).mean()) * 3 + 1e-6
def tenu(M, piste, inst, t, m, d, v=.6, att=.006, fin=.11, vib=None, amp=None, g=1.0, humain=.006, saut=0.0):
    """note tenue : l'attaque de l'enregistrement est gardée, la partie stable prolongée au besoin"""
    t += M.r.normal(0, humain); v = float(np.clip(v * (1 + M.r.normal(0, .04)), .05, 1.2)); x, f = _son(inst, m, v); x = x[_depart(inst, m, v, x):]; n = int((d + fin) * SR); T = np.arange(n) / SR; r = np.full(n, hz(m) / f * 2 ** (M.r.normal(0, 2.5) / 1200))
    if vib: r = r * 2 ** (vib[1] / 1200 * np.sin(2 * np.pi * vib[0] * T + M.r.uniform(0, 6)) * np.clip((T - vib[2]) / .5, 0, 1))
    y = lecture(x, r)
    if len(y) < n:
        L = len(y); a, b = int(L * .35), int(L * .80); c = min(int(.35 * SR), (b - a) // 3); q = y[:b]
        while len(q) < n: w = np.linspace(0, 1, c)[:, None]; q = np.concatenate([q[:-c], q[-c:] * np.sqrt(1 - w) + y[a:a + c] * np.sqrt(w), y[a + c:b]])
        y = q[:n]
    y = y[:n]; T = T[:len(y)]; e = np.clip(T / att, 0, 1) * np.clip((d + fin - T) / fin, 0, 1) ** 1.6
    if amp is not None: e = e * np.interp(T / d, np.linspace(0, 1, len(amp)), amp)
    M.pose(piste, t, (y / _niveau(y) * e[:, None] * v ** 1.2 * .80).astype(np.float32), g)
def bref(M, piste, inst, t, m, v=.6, d=None, fin=.07, g=1.0, humain=.006, declin=None):
    """note courte : enregistrement piqué ou pincé, laissé à sa résonance"""
    t += M.r.normal(0, humain); v = float(np.clip(v * (1 + M.r.normal(0, .06)), .05, 1.2)); x, f = _son(inst, m, v, int(M.r.integers(0, 2))); n = int(min(len(x) / SR * 1.5, (d + fin) if d else 5) * SR); y = lecture(x, np.full(n, hz(m) / f * 2 ** (M.r.normal(0, 3) / 1200))); T = np.arange(len(y)) / SR; e = np.ones(len(y))
    if d: e = np.clip((d + fin - T) / fin, 0, 1) ** 1.5
    if declin: e = e * np.exp(-T / declin)
    M.pose(piste, t, (y / (np.abs(y[:int(.5 * SR)]).max() + 1e-6) * e[:, None] * v ** 1.25 * .8).astype(np.float32), g)
CAISSE = 'VSCO/VSCO 1 Percussion/drums/snare/drum3_marching/snare3_'; CORDE = 'VCSL/Membranophones/Struck Membranophones/Snare Drum, Rope Tension/Low/RopeSnare_low_sn_Main_'; GC = 'VCSL/Membranophones/Struck Membranophones/Bass Drum 2/bassdrum_hit_'; CY = 'VSCO/VSCO 1 Percussion/varMetal/Cymbals/'
def frappe(M, piste, motif, t, v=.7, h=1.0, declin=None, long=None, g=1.0, humain=.004, debut=0.0):
    F = sorted(f for q in motif.split('|') for f in glob.glob(instr.B + q)); assert F, motif
    x = lit(F[int(M.r.integers(0, len(F)))])[int(debut * SR):]; t += M.r.normal(0, humain); n = int(min(len(x) / h, (long or 9) * SR)); y = lecture(x, np.full(n, h * 2 ** (M.r.normal(0, 10) / 1200))); T = np.arange(len(y)) / SR; y = y / (np.abs(x).max() + 1e-6) * v ** 1.3
    if declin: y = y * np.exp(-T / declin)[:, None]
    if long: y = y * np.clip((long - T) / .08, 0, 1)[:, None]
    M.pose(piste, t, y.astype(np.float32), g)
ACC = [1.0, 1.04]   # accord du tambour : sa note propre (fa dièse) est ramenée dans le ton du morceau
def caisse(M, p, t, v=.6, g=1.0, fla=False, dra=False):
    """caisse claire de parade : tambour à cordes et caisse de marche mêlés ; fla et ra de deux avant l'accent"""
    k = 'f_*' if v > .72 else 'mp_*' if v > .5 else 'p_*' if v > .28 else 'pp_*'; c = 'vl3*' if v > .72 else 'vl2*' if v > .4 else 'vl1*'
    if fla: caisse(M, p, t - .028, v * .42, g)
    if dra: caisse(M, p, t - .075, v * .36, g); caisse(M, p, t - .036, v * .42, g)
    frappe(M, p, CAISSE + k, t, v, ACC[0], declin=.16, g=g * .8, humain=.003); frappe(M, p, CORDE + c, t, v, ACC[1], declin=.13, g=g * .55, humain=.003)
def roule(M, p, t, d, v0=.2, v1=.6, g=1.0, debit=22):
    n = max(3, int(d * debit)); 
    for i in range(n): u = i / n; caisse(M, p, t + d * u, (v0 + (v1 - v0) * u ** 1.3) * (1 if i % 2 == 0 else .82), g)
def grosse(M, p, t, v=.6, g=1.0): frappe(M, p, GC + ('ff.wav' if v > .85 else 'f.wav' if v > .65 else 'mf*.wav' if v > .42 else 'mp*.wav'), t, v, 1.0, declin=.55, g=g)
TIMB = {1: 41.5, 2: 46.8, 3: 49.4, 4: 52.3, 5: 54.9}
def timbale(M, p, t, m, v=.7, g=1.0, long=None, roulis=False):
    k = min(TIMB, key=lambda q: abs(TIMB[q] - m)); h = 2 ** ((m - TIMB[k]) / 12); f = f'VSCO/Percussion/Timpani/Rolls/Timpani{k}_Roll_v{"5" if v > .6 and k < 5 else "3"}*' if roulis else f'VSCO/Percussion/Timpani/Timpani{k}_Hit_v{"4" if v > .75 and k > 1 else "3" if v > .3 else "1"}*'; frappe(M, p, f, t, v, h, long=long, g=g)
if __name__ == '__main__':
    for k in DEF:
        try: s = J(k)
        except Exception as e: print(k, '??', e); continue
        L = []
        for z in s.z[::max(1, len(s.z) // 6)]:
            x = lit(z[2]); y = x[int(.1 * SR):int(.9 * SR)].mean(1); n = 1 << 17; F = np.abs(np.fft.rfft(y * np.hanning(len(y)), n)); hzs = np.arange(len(F)) * SR / n; f0 = hz(z[0]); e = []
            for o in (.25, .5, 1, 2, 4): b = [(np.abs(hzs - f0 * o * h) < f0 * o * h * .03) for h in (1, 2, 3)]; e.append(sum(F[q].max() for q in b if q.any()) if f0 * o * 3 < 20000 else 0)
            f, q = hauteur(x, f0); L.append(f"{z[0]}:{1200 * np.log2(f / f0):+.0f}c/{q:.2f}")
        print(k, len(s.z), 'de', min(z[0] for z in s.z), 'à', max(z[0] for z in s.z), ' '.join(L))
