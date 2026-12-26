# compare la force d'une note tenue et d'une note courte pour chaque instrument (dB, 25 à 180 ms)
from orch import *
def niv(f):
    M = Mixage(3, 3); M.piste('x'); f(M); y = M.p['x']['b'][int(.5 * SR):]; a = y[int(.02 * SR):int(.16 * SR)]; return 20 * np.log10(np.sqrt((a ** 2).mean()) + 1e-9)
for lo, st, notes in (('fl_x', 'fl_st', (72, 79, 84, 91)), ('picc', 'picc_st', (86, 91, 96)), ('cl', 'cl_st', (62, 67, 74, 79)), ('tp', 'tp_st', (65, 70, 74, 79)), ('cor', 'cor_st', (53, 58, 63, 68)), ('tb', 'tb_st', (46, 53, 58)), ('vl', 'vl_sp', (67, 74, 79)), ('tp_h', 'tp_st', (65, 72, 77))):
    print(lo, ' '.join(f"{n}: {niv(lambda M: tenu(M, 'x', lo, .5, n, .6, .6, humain=0)):.0f}/{niv(lambda M: bref(M, 'x', st, .5, n, .6, .25, humain=0)):.0f}" for n in notes))
