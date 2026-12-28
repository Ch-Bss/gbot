"""Images de la feuille d'ordre et de la planchette, avec leur ombre, sur fond transparent."""
from monte import *
def vide(w, h): return np.zeros((h, w, 3), np.float32), np.zeros((h, w), np.float32)
def pose_a(C, A, coul, al):      # C prémultipliée
    return C * (1 - al[..., None]) + coul * al[..., None], A * (1 - al) + al
def ombre(E_, force=1.): e = np.clip(E_.mean(-1), 0, 1); return np.clip((1 - e ** (1 / 2.2)) * force, 0, 1)
def bords(al, w, h, marge=9):      # l'ombre s'éteint avant le bord de l'image
    y, x = np.mgrid[0:h, 0:w].astype(np.float32); m = np.minimum(np.minimum(x, w - 1 - x), np.minimum(y, h - 1 - y)) / (marge * E); return al * np.clip(m, 0, 1)
def feuille_ordre(D, mode, w, h, rects, trombone=True, plis=(230, 196), dessous=None):
    nuit = mode == 'nuit'; C, A = vide(w, h); o = bords(ombre(grand(D['sol_c'], w, h), 1. if not nuit else 1.25), w, h); C, A = pose_a(C, A, np.broadcast_to(np.array([.10, .07, .035], np.float32) * (0 if nuit else 1), C.shape), o)
    if dessous: C, A = dessous(C, A)
    for nom, (x0, y0, x1, y1, t) in rects:
        m, d = rect(w, h, x0, y0, x1, y1, t, irr=.045, graine=len(nom)); L = grand(D[nom + '_c'], w, h)
        if nom == 'double': p = papier(w, h, '#EAD9A2' if not nuit else '#3A331D', 6, fib=.5, buches=.05, tache=1.2)
        else:
            p = papier(w, h, '#F3EAD6' if not nuit else '#312C21', 4, fib=.55, buches=.10, tache=.75); b = np.exp(-np.maximum(-d, 0) / 9) * np.clip(1 + .4 * nuage(w, h, 60, 500, 77, 1), 0, 2); p = p * (1 - .055 * b[..., None] * np.array([.55, 1, 1.8])); q = pli(w, h, y=plis[0], graine=3) + pli(w, h, x=plis[1], graine=8, force=.8); p = p + (q * (1 if not nuit else .45))[..., None]
            rel = lambda L: 1 + (L - 1) * 1.25; L = rel(L)
        C, A = pose_a(C, A, np.clip(eclaire(p, L), 0, 1), m)
    M = D['metal']; al = np.clip(M[..., 3], 0, 1); c = srgb(ton(np.maximum(M[..., :3] / np.maximum(al[..., None], 1e-4), 0), 1.35 if not nuit else .95)); C, A = pose_a(C, A, c, al); return np.concatenate([C / np.maximum(A[..., None], 1e-4), A[..., None]], -1)
def sur_papier(im, mode='jour'): h, w = im.shape[:2]; f = papier(w, h, {'jour': '#DFCFAA', 'nuit': '#1B1912'}[mode], 1); return f * (1 - im[..., 3:]) + im[..., :3] * im[..., 3:]
if __name__ == '__main__':
    import ordre as O
    D = charge('mat/ordre.npz'); w, h = O.W * E, O.H * E; r = [('double', (O.X0 + 3, O.Y0 + 2, O.X1 + 3, O.Y1 + 5, .8)), ('ordre', (O.X0, O.Y0, O.X1, O.Y1, 0))]; V = []
    for mode in ('jour', 'nuit'): im = feuille_ordre(D, mode, w, h, r, plis=(O.PY, O.PX_)); np.save(f'mat/ordre_{mode}.npy', im); V.append(sur_papier(im, mode))
    ecrit('mat/vue_ordre.png', np.concatenate(V, 1))
