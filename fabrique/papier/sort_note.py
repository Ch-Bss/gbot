"""Images de la note : couleur, grain, bord arraché, ombre ; jour et nuit.  Usage : python3 sort_note.py lumiere.npz sortie/ [préfixe=#couleurjour,#couleurnuit …]"""
import sys; sys.path[:0] = ['/home/claude/papier', '/home/claude/plaque']
from monte import *; from feuilles import pose_a, ombre, vide; import note as N
from PIL import Image
JOUR, NUIT = '#F1DFA8', '#43381F'
def note(D, mode, couleur, ech=1., relief=1.5):
    nuit = mode == 'nuit'; w, h = N.W * E, N.H * E; C, A = vide(w, h); m, d = N.masque(); mw, mh = m.shape[1], m.shape[0]; x0, y0 = N.X0 * E, N.Y0 * E
    al = np.zeros((h, w), np.float32); dist = np.full((h, w), 99, np.float32); al[y0:, x0:x0 + mw] = m[:h - y0]; dist[y0:, x0:x0 + mw] = d[:h - y0]
    # ombre portée : celle du calcul, plus un flou large au-dessus du bord arraché, pour détacher la note du texte qu'elle recouvre
    s = ombre(grand(D['sol_c'], w, h), 1. if not nuit else 1.3); fl = cv2.copyMakeBorder(al, 0, 200, 0, 0, cv2.BORDER_REPLICATE); s2 = .30 * cv2.GaussianBlur(fl, (0, 0), 5.5 * E)[:h] + .22 * cv2.GaussianBlur(fl, (0, 0), 1.6 * E)[:h]; o = 1 - (1 - np.clip(s, 0, 1)) * (1 - np.clip(s2 * (1 if not nuit else 1.6), 0, 1))
    y, x = np.mgrid[0:h, 0:w].astype(np.float32); o = o * np.clip(y / (12 * E), 0, 1) ** 1.5 * np.clip(np.minimum(x, w - 1 - x) / (5 * E), 0, 1); C, A = pose_a(C, A, np.broadcast_to(np.array([.10, .07, .035], np.float32) * (0 if nuit else 1), C.shape), o)
    p = papier(w, h, couleur, 23, fib=.6, buches=.08, tache=.8); b = np.exp(-np.maximum(dist, 0) / 5) * np.clip(1 + .4 * nuage(w, h, 60, 500, 77, 1), 0, 2); p = p * (1 - .05 * b[..., None] * np.array([.55, 1, 1.8]))
    # au bord arraché, la surface du papier s'est décollée : pâte plus claire, sur une largeur irrégulière
    coeur = np.clip(1.5 + .85 * nuage(w, h, 8, 70, 91, .7) + .3 * nuage(w, h, 1.5, 8, 92, .4) - np.maximum(dist - .1, 0), 0, 1) * (dist < 4.5); p = p + (coeur * (.10 if not nuit else .11) * np.clip(1 + .5 * nuage(w, h, 1, 4, 93, .1), 0, 2))[..., None]
    L = grand(D['note_c'], w, h); L = 1 + (L - 1) * relief; C, A = pose_a(C, A, np.clip(eclaire(np.clip(p, 0, 1), L), 0, 1), al); im = np.concatenate([C / np.maximum(A[..., None], 1e-4), A[..., None]], -1)
    return cv2.resize(im, None, fx=ech, fy=ech, interpolation=cv2.INTER_AREA) if ech != 1 else im
def ecris(im, f, q=82):
    u = np.clip(im * 255 + .5, 0, 255).astype(np.uint8); Image.fromarray(u).save(f, quality=q, alpha_quality=80, method=6); print(os.path.basename(f), u.shape, round(os.path.getsize(f) / 1024), 'Ko')
if __name__ == '__main__':
    D = charge(sys.argv[1]); S = sys.argv[2]
    for v in [x for x in sys.argv[3:] if '=' in x] or [f'note={JOUR},{NUIT}']:
        n, c = v.split('='); j, k = c.split(',')
        if j: ecris(note(D, 'jour', j, 5 / 6), f'{S}{n}.webp')
        if k: ecris(note(D, "nuit", k, 5 / 6), f"{S}{n}-nuit.webp", 90)
