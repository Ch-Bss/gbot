"""Montage : couleur et grain des papiers x lumière calculée, à 3 pixels par point."""
import sys; sys.path[:0] = ['/home/claude/papier', '/home/claude/plaque']; from matiere import *; from marques import *
import os; os.environ['OPENCV_IO_ENABLE_OPENEXR'] = '1'
def ton(rgb, expo, blanc=3.2): l = np.maximum((rgb * [.2126, .7152, .0722]).sum(-1, keepdims=True) * expo, 1e-6); m = l * (1 + l / blanc ** 2) / (1 + l * .92); return rgb * expo * m / l
def charge(f): return dict(np.load(f))
def grand(a, w, h): return cv2.resize(a, (w, h), interpolation=cv2.INTER_CUBIC)
def eclaire(couleur, c, k=1.): return srgb(lin(couleur) * np.clip(1 + (c - 1) * k, 0, 1.35))
def sur(fond, coul, al): return fond * (1 - al[..., None]) + coul * al[..., None]
def rect(w, h, x0, y0, x1, y1, tourne=0., r=0., irr=.0, graine=1):
    """masque d'une feuille, bords légèrement irréguliers"""
    y, x = np.mgrid[0:h, 0:w].astype(np.float32); x, y = (x + .5) / E, (y + .5) / E; cx, cy = (x0 + x1) / 2, (y0 + y1) / 2; a = math.radians(tourne); u, v = (x - cx) * math.cos(a) + (y - cy) * math.sin(a), -(x - cx) * math.sin(a) + (y - cy) * math.cos(a)
    qx, qy = np.abs(u) - (x1 - x0) / 2 + r, np.abs(v) - (y1 - y0) / 2 + r; d = np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)) + np.minimum(np.maximum(qx, qy), 0) - r; d = d + irr * nuage(w, h, 9, 120, graine, .9) + irr * .35 * nuage(w, h, 2, 9, graine + 1, .3); return np.clip(.5 - d * E, 0, 1), d
def metal_sur(fond, M):
    al = np.clip(M[..., 3:4], 0, 1); c = srgb(ton(np.maximum(M[..., :3] / np.maximum(al, 1e-4), 0), 1.35)); return fond * (1 - al) + c * al
def papier(w, h, couleur, graine=1, **k): return carton(w, h, couleur, graine, **k)[0]
def pli(w, h, x=None, y=None, force=1., graine=1):
    """un pli marqué : fibres cassées, plus claires, bordées d'un trait de crasse"""
    Y, X = np.mgrid[0:h, 0:w].astype(np.float32); d = (X / E - x if x is not None else Y / E - y) + .28 * nuage(w, h, 60, 600, graine, 1.1) + .05 * nuage(w, h, 5, 40, graine + 2, .6); m = np.clip(.72 + .35 * nuage(w, h, 30, 300, graine + 1, .8) + .12 * nuage(w, h, 3, 14, graine + 3, .3), .1, 1.4); return force * m * (.050 * np.exp(-(d / .40) ** 2) - .060 * np.exp(-((d - .70) / .50) ** 2) - .022 * np.exp(-np.abs(d) / 5))
