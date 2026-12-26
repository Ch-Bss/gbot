# « Quelque part en Angleterre » : cor, cordes et harpe, ré majeur, lent. Musique originale.
from orch import *
BPM = 69; Q = 60 / BPM
def morceau():
    M = Mixage((28 * 4 + 6) * Q, 21); ir = salle(3.1, .024, 4300, 9)
    M.piste('cor', pan=-.18, rev=.55, eq=(('haut', 90), ('pic', 380, .9, -1.5))); M.piste('cor2', pan=.22, rev=.6, eq=(('haut', 90),)); M.piste('vl', pan=-.30, rev=.42, eq=(('haut', 190), ('aigu', 6500, .7, -3)), larg=1.2); M.piste('al', pan=.10, rev=.42, eq=(('haut', 120),), larg=1.2); M.piste('vc', pan=.32, rev=.38, eq=(('haut', 55),), larg=1.1); M.piste('cb', pan=.05, rev=.30, eq=(('haut', 34),))
    M.piste('harpe', pan=-.42, rev=.48, eq=(('haut', 100),)); M.piste('fl', pan=.26, rev=.52, eq=(('haut', 230),)); M.piste('tb', pan=.3, rev=.5, eq=(('haut', 60),)); M.piste('timb', pan=0, rev=.42, eq=(('haut', 36),)); M.piste('tp', pan=.5, rev=1.1, eq=(('haut', 380), ('bas', 3600))); M.piste('caisse', pan=-.5, rev=.8, eq=(('haut', 220), ('bas', 4200)))
    m = lambda bar, b=0: (bar * 4 + b) * Q
    AC = [('D2', 'D3 A3 D4 F#4'), ('D2', 'D3 A3 E4 F#4'), ('D2', 'D3 B3 D4 G4'), ('D2', 'D3 A3 D4 F#4'), ('B1', 'B2 F#3 A3 D4'), ('G1', 'G2 D3 B3 D4'), ('E2', 'E3 G3 B3 D4'), ('A1', 'A2 E3 A3 D4|A2 E3 A3 C#4')]
    BC = [('D2', 'D3 A3 D4 F#4'), ('C#2', 'C#3 A3 C#4 E4'), ('B1', 'B2 F#3 B3 D4'), ('F#1', 'F#2 C#3 A3 C#4'), ('G1', 'G2 D3 B3 D4'), ('F#1', 'F#2 A3 D4 F#4'), ('E2', 'E3 G3 B3 E4'), ('A1', 'A2 G3 D4 E4|A2 G3 C#4 E4')]
    CC = [('D2', 'D3 A3 D4 F#4'), ('D2', 'D3 A3 E4 F#4'), ('G1', 'D3 B3 D4 G4'), ('D2', 'D3 A3 D4 F#4'), ('B1', 'B2 F#3 A3 D4'), ('G1', 'G2 D3 B3 D4'), ('A1', 'A2 E3 G3 C#4'), ('D2', 'D3 A3 D4 F#4')]
    DC = [('D2', 'D3 B3 D4 G4'), ('D2', 'D3 A3 D4 F#4'), ('D2', 'D3 B3 D4 G4'), ('D2', 'D3 A3 D4 F#4')]
    TH = "A3:1 | D4:2 E4:1 F#4:1 | A4:3 F#4:1 | G4:1.5 F#4:.5 E4:1 D4:1 | F#4:3 B3:1 | D4:2 E4:1 F#4:1 | B4:2 A4:1 G4:1 | G4:1 F#4:1 E4:1 D4:1 | E4:4"
    TB = "F#5:2 E5:1 D5:1 | E5:1.5 D5:.5 C#5:2 | D5:2 C#5:1 B4:1 | A4:3 C#5:1 | B4:1 D5:1 G5:2 | F#5:2 E5:1 D5:1 | E5:1.5 F#5:.5 G5:1 E5:1 | D5:2 C#5:1.5 A4:.5"
    TC = "D5:2 E5:1 F#5:1 | A5:3 F#5:1 | G5:1.5 F#5:.5 E5:1 D5:1 | F#5:3 B4:1 | D5:2 E5:1 F#5:1 | B5:2 A5:1 G5:1 | E5:1 F#5:1 G5:1 E5:1 | D5:4"
    CX = "F#4:4 | E4:2 A4:2 | B4:2 G4:2 | A4:4 | F#4:2 A4:2 | G4:2 D4:2 | C#4:2 E4:2 | F#4:4"
    def tapis(b0, L, v, att=.55):
        for i, (b, ac) in enumerate(L):
            h = ac.split('|'); d = 4 / len(h)
            tenu(M, 'cb', 'cb_a', m(b0 + i), midi(b), 4 * Q * .99, v * .8, att=.30, fin=.6)
            for k, a in enumerate(h):
                for j, n in enumerate(a.split()): tenu(M, ('vc', 'vc', 'al', 'vl')[j], ('vc', 'vc', 'al', 'vl')[j], m(b0 + i, k * d), midi(n), d * Q, v * (1 if j else .9), att=att, fin=.9, amp=(.82, 1, 1, .86), humain=.02)
    def harpe(b0, L, v):
        for i, (b, ac) in enumerate(L):
            A = [midi(n) for n in ac.split('|')[0].split()]; P = [midi(b) + (12 if midi(b) < 36 else 0), A[1], A[2], A[3], A[1] + 12, A[3], A[2], A[1]]
            for k, n in enumerate(P): bref(M, 'harpe', 'harpe', m(b0 + i, k * .5), n, v * (1.15 if k == 0 else .85 + .1 * (k == 4)), humain=.012)
    def chante(p, inst, txt, bar, v, tr=0, dec=0, **k):
        for b, d, N in seq(txt)[0]:
            for n in N: tenu(M, p, inst, m(bar, b - dec), n + tr, d * Q * 1.0, v * (1.06 if (b - dec) % 4 == 0 else 1), **k)
    tapis(0, AC, .42); harpe(0, AC, .30); chante('cor', 'cor', TH, 0, .52, 0, 1, att=.05, fin=.22, vib=(4.6, 6, .8))
    tapis(8, BC, .46); harpe(8, BC, .34); chante('fl', 'fl', TB, 8, .54, 0, att=.04, fin=.18); chante('cor', 'cor', "A3:4 | A3:4 | F#3:2 B3:2 | C#4:4 | D4:2 B3:2 | A3:4 | B3:4 | A3:4", 8, .30, 0, att=.2, fin=.4)
    timbale(M, 'timb', m(15, 0), 45, .30, long=4 * Q, roulis=True)
    tapis(16, CC, .56); harpe(16, CC, .36); chante('vl', 'vl', TC, 16, .62, 0, att=.10, fin=.30, vib=(5.2, 8, .3)); chante('vc', 'vc', TC, 16, .50, -12, att=.10, fin=.30); chante('cor', 'cor', CX, 16, .46, 0, att=.08, fin=.3); chante('tb', 'tb', "D3+A3:4 | D3+A3:4 | D3+G3:4 | D3+A3:4 | B2+F#3:4 | B2+G3:4 | A2+E3:4 | D3+A3:4", 16, .24, 0, att=.25, fin=.5); timbale(M, 'timb', m(16, 0), 50, .34)
    timbale(M, 'timb', m(20, 0), 47, .26); timbale(M, 'timb', m(22, 0), 45, .30, long=4 * Q, roulis=True); timbale(M, 'timb', m(23, 0), 50, .32)
    tapis(24, DC, .36); harpe(24, DC, .28); chante('cor', 'cor', "r:1 B3:1 D4:1 E4:1 | D4:4 | r:1 B3:1 D4:1 G4:1 | F#4:4", 24, .40, 0, att=.06, fin=.6)
    chante('tp', 'tp_d', "r:2 A4:.75 A4:.25 D5:1 | A4:3 r:1 | r:2 D5:.75 D5:.25 F#5:1 | D5:3 r:1", 24, .40, 0, att=.02, fin=.25)
    for b, v in ((0, .3), (1.5, .16), (1.75, .2), (2, .26), (3, .18), (3.5, .14), (3.75, .18)):
        for i in range(4): caisse(M, 'caisse', m(24 + i, b), v * (1 - i * .15))
    return M, M.rendu(ir, 1.0, {'cor': -23, 'vl': -25.5, 'al': -28.5, 'vc': -26, 'cb': -28, 'harpe': -29, 'fl': -24.5, 'tb': -32, 'timb': -31, 'tp': -35, 'caisse': -42})
if __name__ == '__main__':
    import soundfile as sf, time; t = time.time(); M, y = morceau(); z, l, c = finition(y[:int((28 * 4 + 4.5) * Q * SR)], -21, fondu=(.05, 2.6)); sf.write('angleterre.wav', z, SR, subtype='PCM_16'); print('angleterre', round(len(z) / SR, 1), 's', round(l, 1), 'LUFS crête', round(float(c), 1), 'calcul', round(time.time() - t), 's', {k: round(float(v), 1) for k, v in M.niv.items()})
