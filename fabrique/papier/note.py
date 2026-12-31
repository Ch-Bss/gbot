"""La note du traducteur (appui long) : un feuillet arraché d'un bloc, qui monte du bas de l'écran et continue dessous.
   Lumière calculée une fois dans Blender (plat.py), couleur et grain ajoutés ensuite (sort_note.py). Unité : le point d'écran, sur 390 de large.
   Usage : python3 note.py sortie.npz"""
import sys; sys.path[:0] = ['/home/claude/papier', '/home/claude/plaque']
import os, math, numpy as np
W, H = 390, 660; X0, X1, Y0 = 8, 382, 24; Y1 = H + 40; TOUR = 0      # le feuillet dépasse du bas ; son inclinaison est donnée par la page, avec le texte
M = 3      # pixels par point du masque
def dechire(n, graine=5, pas=5.35, R=1.45):
    """bord supérieur : une ligne de trous de perforation, arrachée ; renvoie, pour chaque abscisse, la hauteur du bord sous le haut du feuillet"""
    r = np.random.default_rng(graine); x = np.arange(n) / M; k = np.floor(x / pas).astype(int); u = (x / pas - k - .5) * pas; K = k.max() + 2
    trou = np.where(np.abs(u) < R, np.sqrt(np.maximum(R * R - u * u, 0)), 0) * r.uniform(.8, 1.1, K)[k]      # demi-cercles laissés par l'aiguille
    dent = r.normal(size=K) * .42 + (r.random(K) < .18) * r.uniform(.5, 1.7, K); lang = np.where(np.abs(u) >= R, dent[k + (u > 0)], 0); f = np.convolve(np.pad(lang, 2, 'edge'), [.1, .25, .3, .25, .1], 'valid')
    q = np.interp(x, np.linspace(0, n / M, 24), np.cumsum(r.normal(size=24)) * .12); fin = np.convolve(np.pad(r.normal(size=n), 2), [.2, .2, .2, .2, .2], 'valid') * .22; return trou + f + q + fin
def masque():
    from matiere import nuage
    w, h = int((X1 - X0) * M), int((Y1 - Y0) * M); y, x = np.mgrid[0:h, 0:w].astype(np.float32); b = dechire(w) * M; d = y - (4 * M + b)[None]; a = np.clip(d + .5, 0, 1)
    irr = .10 * M * nuage(w, h, 9, 140, 31, .9); a = a * np.clip(x - 1.2 - irr + .5, 0, 1) * np.clip(w - 2.2 - x - irr + .5, 0, 1); bord = d / M
    return a, bord
if __name__ == '__main__':
    from plat import *; from matiere import *
    m, d = masque(); n = nuage(W, H + 60, 70, 420, 12, 1.4) * .8; b1 = lambda x, y: cv2.remap(n, np.asarray(x, np.float32), np.asarray(y, np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    def coin(x, y, cx, cy, ax, ay, D, k): t = np.maximum(0, (x - cx) * ax + (y - cy) * ay - D); return k * t ** 2
    def z(x, y):      # arraché du bloc, le haut rebique, le coin droit plus que l'autre ; le reste ondule à peine
        haut = np.maximum(0, 84 - (y - Y0)); u = (x - X0) / (X1 - X0); return 2.8 + b1(x, y) + .00125 * haut ** 2 * (.7 + .5 * np.clip(u, 0, 1)) + coin(x, y, X1, Y0, .8, -.6, -62, .0050) + coin(x, y, X0, Y0, -.8, -.6, -34, .0036) + 1.3 * np.sin((x - 40) / 66 + y / 210) * np.clip((y - Y0) / 60, 0, 1) + 3.2 * np.clip(u - .82, 0, 1) ** 2 / .0324
    P = Plat(W, H, 1.5, 64); P.feuille('note', X0, Y0, X1, Y1, z, masque=m); R = P.lumiere(['sol', 'note']); np.savez(sys.argv[1], **{k + '_c': v[0] for k, v in R.items()}, note_a=R['note'][1])
