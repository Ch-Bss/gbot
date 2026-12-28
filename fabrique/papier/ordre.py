"""La feuille d'ordre de mission : pliée en quatre, tenue par un trombone sur son double en papier pelure."""
import sys; sys.path.insert(0, '/home/claude/papier'); from plat import *; from matiere import *; from marques import chemin_trombone, lisse
W, H = 390, 480; X0, Y0, X1, Y1 = 14, 18, 376, 440; PY, PX_ = 230, 196; TX, TY = 62, 8      # plis ; trombone
def bosse(gr, a, w=W, h=H): n = nuage(w, h, 60, 400, gr, 1.4) * a; return lambda x, y: cv2.remap(n, x.astype(np.float32), y.astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
b1, b2 = bosse(3, .6), bosse(9, .5)
def coin(x, y, cx, cy, ax, ay, D, k): t = np.maximum(0, (x - cx) * ax + (y - cy) * ay - D); return k * t ** 2
def serre(x, y): return np.exp(-((x - TX) / 30) ** 2 - ((y - TY - 26) / 36) ** 2)      # sous le trombone, les feuilles sont pincées un peu au-dessus de la petite boucle, qui repose sur le dossier
def zd(x, y): p = serre(x, y); return (.5 + .3 * np.abs(b2(x, y)) + coin(x, y, X1, Y1, .77, .64, -30, .0035)) * (1 - p) + 2.25 * p
def zf(x, y):
    z = 1.9 + b1(x, y) + 3.4 * np.exp(-np.abs(y - PY) / 26) + 2.2 * np.exp(-np.abs(x - PX_) / 22) + coin(x, y, X1, Y1, .77, .64, -48, .0062) + coin(x, y, X1, Y0, .8, -.6, -34, .0036) + coin(x, y, X0, Y1, -.7, .7, -30, .0032)
    p = serre(x, y); return np.maximum(z * (1 - p) + 2.7 * p, zd(x, y) + .4)
def trombone(P, cx, cy, ang, zhaut, L=64, l=15.5, r=.95):
    c, dev = chemin_trombone(L, l); a = math.radians(ang); x = cx + c[:, 0] * math.cos(a) - c[:, 1] * math.sin(a); y = cy + c[:, 0] * math.sin(a) + c[:, 1] * math.cos(a); z = np.where(dev > .5, zhaut + r + .1, 0) ; z = (zhaut + r + .15) * dev + (r + .02) * (1 - dev); k = np.ones(9) / 9; z = np.convolve(np.pad(z, 4, 'edge'), k, 'valid'); mc = metal('fil', dict(VAR['campagne'], c=(.62, .61, .59), r=.20), False); return P.fil('trombone', np.stack([x, y, z], 1), r, mc)
if __name__ == '__main__':
    P = Plat(W, H, 1.5, 48); P.feuille('double', X0 + 3, Y0 + 2, X1 + 3, Y1 + 5, zd, tourne=.8); P.feuille('ordre', X0, Y0, X1, Y1, zf); trombone(P, TX, TY, -5, 2.75)
    R = P.lumiere(['sol', 'double', 'ordre']); M = P.metaux(['trombone'], 3, 96); np.savez('mat/ordre.npz', **{k + '_c': v[0] for k, v in R.items()}, metal=M)
