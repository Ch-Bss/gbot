# « En route » : petite marche en si bémol, fifres, clarinettes, cuivres doux et tambour. Musique originale.
from orch import *
import orch; orch.ACC[:] = [.928, .966]; BPM = 112; Q = 60 / BPM
def morceau():
    M = Mixage((40 * 4 + 6) * Q, 11); ir = salle(1.5, .014, 5200, 5)
    M.piste('flute', pan=.22, rev=.30, eq=(('haut', 240), ('aigu', 7000, .7, -2))); M.piste('picc', pan=.30, rev=.34, eq=(('haut', 500), ('aigu', 6500, .7, -4))); M.piste('clar', pan=-.28, rev=.26, eq=(('haut', 130),)); M.piste('clar2', pan=-.40, rev=.26, eq=(('haut', 130),)); M.piste('trompette', pan=.06, rev=.34, eq=(('haut', 170), ('pic', 2900, 1.0, -2.5)))
    M.piste('cors', pan=-.34, rev=.40, eq=(('haut', 90), ('pic', 420, .9, -1.5))); M.piste('trb', pan=.34, rev=.32, eq=(('haut', 70),)); M.piste('tuba', pan=.10, rev=.18, eq=(('haut', 36), ('pic', 700, .9, 2.0))); M.piste('basson', pan=.16, rev=.2, eq=(('haut', 60),)); M.piste('cordes', pan=0, rev=.36, eq=(('haut', 150),), larg=1.25)
    M.piste('caisse', pan=.12, rev=.30, eq=(('haut', 150), ('aigu', 7000, .7, -2))); M.piste('grosse', pan=-.05, rev=.22, eq=(('haut', 34), ('pic', 160, .8, 1.5))); M.piste('metal', pan=.2, rev=.3, eq=(('haut', 380),)); M.piste('glock', pan=-.15, rev=.36, eq=(('haut', 500),))
    m = lambda bar, b=0: (bar * 4 + b) * Q
    A = "D5:1 Bb4:.75 C5:.25 D5:1 F5:1 | Eb5:1.5 D5:.5 C5:1 r:1 | C5:1 A4:.75 Bb4:.25 C5:1 Eb5:1 | D5:1.5 C5:.5 Bb4:1 r:.5 F4:.25 A4:.25 | D5:1 Bb4:.75 C5:.25 D5:1 F5:1 | G5:1.5 F5:.5 Eb5:1 G5:1 | F5:.75 Eb5:.25 D5:.75 C5:.25 C5:.75 Eb5:.25 A4:1 | Bb4:2 r:2"
    A2 = "Bb4:1 F4:.75 A4:.25 Bb4:1 D5:1 | C5:1.5 Bb4:.5 A4:1 r:1 | A4:1 F4:.75 G4:.25 A4:1 C5:1 | Bb4:1.5 A4:.5 F4:1 r:1 | Bb4:1 F4:.75 A4:.25 Bb4:1 D5:1 | Eb5:1.5 D5:.5 C5:1 Eb5:1 | D5:.75 C5:.25 Bb4:.75 A4:.25 A4:.75 C5:.25 F4:1 | F4:2 r:2"
    CT = "F4:2 Bb4:2 | G4:2 A4:2 | F4:3 G4:1 | F4:2 D4:2 | F4:2 Bb4:2 | Bb4:2 G4:2 | Bb4:2 A4:2 | Bb4:2 F4:2"
    OB = "r:2 F6:.5 G6:.5 F6:.5 D6:.5 | Eb6:1 r:1 C6:.25 D6:.25 Eb6:.25 F6:.25 G6:1 | r:2 Eb6:.5 F6:.5 Eb6:.5 C6:.5 | D6:1 r:1 Bb5:.25 C6:.25 D6:.25 Eb6:.25 F6:1 | r:2 F6:.5 G6:.5 A6:.5 F6:.5 | Bb6:1 G6:1 r:1 Eb6:.5 G6:.5 | F6:.5 D6:.5 Bb5:.5 D6:.5 C6:.5 Eb6:.5 A5:.5 C6:.5 | Bb5:1 r:3"
    B = "Bb3:1 Eb4:2 G4:1 | Ab4:2 G4:.5 F4:.5 Eb4:1 | D4:1 F4:2 Ab4:1 | G4:3 Eb4:1 | C4:1 Eb4:2 G4:1 | Ab4:1.5 Bb4:.5 C5:2 | Bb4:1 Ab4:1 F4:1 D4:1 | Eb4:2 r:2"
    BC = "r:3 Bb5:.5 G5:.5 | r:3 Eb5:.5 C5:.5 | r:3 D5:.5 F5:.5 | Eb5:.5 F5:.5 G5:.5 Bb5:.5 Eb6:1 r:1 | r:3 G5:.5 Eb5:.5 | r:3 Ab5:.5 F5:.5 | D5:.5 Eb5:.5 F5:.5 G5:.5 Ab5:.5 F5:.5 D5:.5 Bb4:.5 | Eb5:1 r:3"
    HA = [[('Bb1', 'F2', 'D4 F4 Bb4')] * 2, [('C2', 'G2', 'Eb4 G4 Bb4'), ('F1', 'C2', 'Eb4 F4 A4')], [('F1', 'C2', 'Eb4 F4 A4')] * 2, [('Bb1', 'F2', 'D4 F4 Bb4')] * 2, [('Bb1', 'D2', 'D4 F4 Bb4')] * 2, [('Eb2', 'Bb1', 'Eb4 G4 Bb4')] * 2, [('F1', 'F2', 'D4 F4 Bb4'), ('F1', 'C2', 'Eb4 F4 A4')], [('Bb1', 'F1', 'D4 F4 Bb4')] * 2]
    HB = [[('Eb2', 'Bb1', 'Eb4 G4 Bb4')] * 2, [('Ab1', 'Eb2', 'Eb4 Ab4 C5')] * 2, [('Bb1', 'F2', 'D4 F4 Ab4')] * 2, [('Eb2', 'Bb1', 'Eb4 G4 Bb4')] * 2, [('C2', 'G1', 'Eb4 G4 C5')] * 2, [('F1', 'C2', 'F4 Ab4 C5')] * 2, [('Bb1', 'F2', 'D4 F4 Ab4')] * 2, [('Eb2', 'Bb1', 'Eb4 G4 Bb4'), ('F1', 'C2', 'Eb4 F4 A4')]]
    def chante(p, inst, txt, bar, v, tr=0, leg=.93, court=None, **k):
        for b, d, N in seq(txt)[0]:
            a = 1.0 + (.10 if b % 4 == 0 else .04 if b % 2 == 0 else -.05)
            for n in N:
                if court and d <= .5: bref(M, p, court, m(bar, b), n + tr, v * a * .9, d * Q * .85)
                else: tenu(M, p, inst, m(bar, b), n + tr, d * Q * leg, v * a, **k)
    def pompe(bar, H, vb, va, cl=True, cor=True, basson=True):
        for i, h in enumerate(H):
            for k in (0, 1):
                b0, b1, ac = h[k]; note = midi(b0 if k == 0 else b1) if h[0] == h[1] else midi(b0)
                bref(M, 'tuba', 'tuba_st', m(bar + i, 2 * k), note + 12, vb * (1.08 if k == 0 else .92), .62 * Q)
                if basson: bref(M, 'basson', 'bn_st', m(bar + i, 2 * k), note + 12, vb * .8, .5 * Q)
                for j, n in enumerate(ac.split()):
                    if cor and j < 2: bref(M, 'cors', 'cor_st', m(bar + i, 2 * k + 1), midi(n), va * .9, .34 * Q)
                    if cl: bref(M, 'clar2', 'cl_st', m(bar + i, 2 * k + 1), midi(n), va, .30 * Q)
    P1 = [(0, .74, 'f'), (.75, .34, ''), (1, .52, ''), (1.5, .30, ''), (1.75, .36, ''), (2, .66, 'f'), (2.75, .34, ''), (3, .54, ''), (3.25, .28, ''), (3.5, .34, ''), (3.75, .40, '')]
    P2 = [(0, .70, 'f'), (.5, .32, ''), (.75, .36, ''), (1, .56, 'd'), (1.5, .32, ''), (2, .64, 'f'), (2.5, .32, ''), (2.75, .36, ''), (3, .58, 'd'), (3.5, .34, ''), (3.75, .40, '')]
    P3 = [(0, .80, 'f'), (1, .62, 'd'), (1.5, .36, ''), (2, .30, ''), (2.25, .34, ''), (2.5, .40, ''), (2.75, .46, ''), (3, .82, 'f')]
    def tambour(b0, n, k=1.0, fin=True):
        for i in range(n):
            for b, v, o in (P3 if fin and i % 8 == 7 else P2 if i % 2 else P1): caisse(M, 'caisse', m(b0 + i, b), v * k, fla=o == 'f', dra=o == 'd')
            grosse(M, 'grosse', m(b0 + i, 0), .62 * k); grosse(M, 'grosse', m(b0 + i, 2), .50 * k)
    # entrée : le tambour seul
    for b, v, o in P2: caisse(M, 'caisse', m(0, b), v * .72, fla=o == 'f', dra=o == 'd')
    for b, v, o in P3: caisse(M, 'caisse', m(1, b), v * .82, fla=o == 'f', dra=o == 'd')
    grosse(M, 'grosse', m(0, 0), .46); grosse(M, 'grosse', m(0, 2), .4); grosse(M, 'grosse', m(1, 0), .5); grosse(M, 'grosse', m(1, 3), .5)
    # A : flûtes sur le pas ; A' : clarinettes à la sixte et chant des cors
    s = 2; tambour(s, 8, .74); pompe(s, HA, .50, .34, cor=False); chante('flute', 'fl_x', A, s, .60, court='fl_st', vib=(5.2, 9, .25)); chante('picc', 'picc', A, s, .22, 12, .8, court='picc_st')
    s = 10; tambour(s, 8, .80); pompe(s, HA, .54, .34, cl=False); chante('flute', 'fl_x', A, s, .56, court='fl_st', vib=(5.2, 9, .25)); chante('clar', 'cl', A, s, .60, 0, .92, court='cl_st'); chante('clar', 'cl', A2, s, .46, 0, .92, court='cl_st'); chante('cors', 'cor', CT, s, .42, -0, .97)
    # B : trio en mi bémol, chant des cors et des trombones, réponses des flûtes
    s = 18; [grosse(M, 'grosse', m(s + i, 0), .40) for i in range(8)]; [caisse(M, 'caisse', m(s + i, b), v * .5, dra=o) for i in range(8) for b, v, o in ((1, .5, 0), (2, .38, 0), (3, .52, 0), (3.5, .34, 0), (3.75, .4, 0))]
    chante('cors', 'cor', B, s, .60, 0, .99, fin=.16); chante('trb', 'tb', B, s, .30, -12, .98, fin=.16); chante('flute', 'fl', BC, s, .40, 0, .85, court='fl_st'); chante('glock', 'glock', BC, s, .20, 12, .5)
    for i, h in enumerate(HB):
        for k in (0, 1):
            b0, b1, ac = h[k]; same = h[0] == h[1]; bref(M, 'tuba', 'tuba_st', m(s + i, 2 * k), midi(b1 if same and k else b0) + 12, .42, .8 * Q)
            if not same or k == 0:
                for j, n in enumerate(ac.split()): tenu(M, 'cordes', ('al', 'al', 'vl')[j], m(s + i, 2 * k), midi(n), (4 if same else 2) * Q * .98, .34, att=.22, fin=.35)
    # B' : même chant, cordes et clarinettes
    s = 26; tambour(s, 8, .66, False); roule(M, 'caisse', m(s + 7, 2), 2 * Q, .14, .55); chante('clar', 'cl', B, s, .54, 12, .97); chante('cors', 'cor', B, s, .56, 0, .99, fin=.16); chante('flute', 'fl', BC, s, .44, 0, .85, court='fl_st')
    for i, h in enumerate(HB):
        for k in (0, 1):
            b0, b1, ac = h[k]; same = h[0] == h[1]; bref(M, 'tuba', 'tuba_st', m(s + i, 2 * k), midi(b1 if same and k else b0) + 12, .50, .7 * Q)
            for j, n in enumerate(ac.split()): bref(M, 'trb', 'tb_st', m(s + i, 2 * k + 1), midi(n) - 12, .30, .32 * Q); bref(M, 'cordes', ('al_sp', 'al_sp', 'vl_sp')[j], m(s + i, 2 * k + 1), midi(n), .36)
    # A'' : tout l'orchestre, trompette en tête, fifre brodé
    s = 34 - 0; 
    tambour(s, 6, .92, False); 
    # quatre mesures de tête et la cadence, pour revenir au tambour
    AF = "D5:1 Bb4:.75 C5:.25 D5:1 F5:1 | Eb5:1.5 D5:.5 C5:1 r:1 | D5:1 Bb4:.75 C5:.25 D5:1 F5:1 | G5:1.5 F5:.5 Eb5:1 G5:1 | F5:.75 Eb5:.25 D5:.75 C5:.25 C5:.75 Eb5:.25 A4:1 | Bb4:2.5 r:1.5"
    AG = "Bb4:1 F4:.75 A4:.25 Bb4:1 D5:1 | C5:1.5 Bb4:.5 A4:1 r:1 | Bb4:1 F4:.75 A4:.25 Bb4:1 D5:1 | Eb5:1.5 D5:.5 C5:1 Eb5:1 | D5:.75 C5:.25 Bb4:.75 A4:.25 A4:.75 C5:.25 F4:1 | F4:2.5 r:1.5"
    OF = "r:2 F6:.5 G6:.5 F6:.5 D6:.5 | Eb6:1 r:1 C6:.25 D6:.25 Eb6:.25 F6:.25 G6:1 | r:2 F6:.5 G6:.5 A6:.5 F6:.5 | Bb6:1 G6:1 r:1 Eb6:.5 G6:.5 | F6:.5 D6:.5 Bb5:.5 D6:.5 C6:.5 Eb6:.5 A5:.5 C6:.5 | Bb5:1 r:3"
    HF = [HA[0], HA[1], HA[4], HA[5], HA[6], HA[7]]
    chante('trompette', 'tp', AF, s, .52, 0, .90, court='tp_st'); chante('clar', 'cl', AG, s, .46, 0, .9, court='cl_st'); chante('cors', 'cor', "F4:2 Bb4:2 | G4:2 A4:2 | F4:2 Bb4:2 | Bb4:2 G4:2 | Bb4:2 A4:2 | Bb4:2.5 r:1.5", s, .5, 0, .97); chante('picc', 'picc', OF, s, .30, 0, .7, court='picc_st'); chante('flute', 'fl', OF, s, .42, 0, .8, court='fl_st'); chante('glock', 'glock', AF, s, .16, 12, .5); pompe(s, HF, .60, .36); chante('trb', 'tb', "D3+F3:2 F3+Bb3:2 | Eb3+G3:2 Eb3+A3:2 | D3+F3:2 F3+Bb3:2 | Eb3+Bb3:2 G3+Bb3:2 | F3+Bb3:2 Eb3+A3:2 | D3+Bb3:2.5 r:1.5", s, .36, 0, .95)
    frappe(M, 'metal', CY + 'susp/susp_hit_softmall_p.wav', m(s, 0), .30, long=2.2); frappe(M, 'metal', CY + 'susp/susp_hit_softmall_mp.wav', m(s + 4, 0), .30, long=2.2)
    # sortie : le tambour s'éloigne
    return M, M.rendu(ir, 1.0, {'flute': -23, 'picc': -36, 'clar': -26, 'clar2': -32, 'trompette': -25.5, 'cors': -26, 'trb': -29, 'tuba': -25, 'basson': -31, 'cordes': -30, 'caisse': -29, 'grosse': -28, 'metal': -38, 'glock': -36})
if __name__ == '__main__':
    import soundfile as sf, time; t = time.time(); M, y = morceau(); fin = int((40 * 4 + 3.2) * Q * SR); z, l, c = finition(y[:fin], -20, fondu=(.004, 1.2)); sf.write('marche.wav', z, SR, subtype='PCM_16'); print('marche', round(len(z) / SR, 1), 's', round(l, 1), 'LUFS crête', round(float(c), 1), 'calcul', round(time.time() - t), 's', {k: round(float(v), 1) for k, v in M.niv.items()})
