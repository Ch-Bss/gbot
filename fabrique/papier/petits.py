"""Petites pièces : fond, marques, encres de tampon et de pochoir, traits de crayon gras, étiquette, pastille à cercle d'acier, rabat."""
from monte import *; from textes import textes
S = 'gbot/src/papier/'
from PIL import Image
def ex(nom, a, q=78, ech=1., qa=70):
    a = cv2.resize(np.asarray(a, np.float32), None, fx=ech, fy=ech, interpolation=cv2.INTER_AREA) if ech != 1 else np.asarray(a); u = np.clip(a * 255 + .5, 0, 255).astype(np.uint8); Image.fromarray(u).save(S + nom + '.webp', quality=q, alpha_quality=qa, method=6, exact=False); print(nom, a.shape, round(os.path.getsize(S + nom + '.webp') / 1024), 'Ko', flush=True)
def crayon(pts, larg, w, h, graine, coul, f=E, press=None):
    """trait de crayon gras : la mine saute sur le grain du papier"""
    s = cairo.ImageSurface(cairo.FORMAT_A8, w * f, h * f); c = cairo.Context(s); c.scale(f, f); c.set_line_cap(1); c.set_line_join(1); P = np.array(pts, float); t = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; N = int(t[-1] * 3); u = np.linspace(0, t[-1], N); X = np.stack([np.interp(u, t, P[:, k]) for k in (0, 1)], 1); k = np.ones(9) / 9; X = np.stack([np.convolve(np.pad(X[:, j], 4, 'edge'), k, 'valid') for j in (0, 1)], 1); r = np.random.default_rng(graine); br = np.convolve(np.pad(r.normal(size=N // 12 + 3), 0), [.25, .5, .25], 'same'); br = np.interp(np.arange(N), np.linspace(0, N, len(br)), br)
    for i in range(N - 1): q = (press(i / N) if press else 1) * (1 + .10 * br[i]); c.set_line_width(larg * (.72 + .28 * q)); c.set_source_rgba(1, 1, 1, 1); c.move_to(*X[i]); c.line_to(*X[i + 1]); c.stroke()
    a = np.frombuffer(s.get_data(), np.uint8).reshape(h * f, s.get_stride())[:, :w * f].astype(np.float32) / 255; g = .62 * nuage(w * f, h * f, 1.1, 5, graine + 3, .2) + .5 * nuage(w * f, h * f, 4, 22, graine + 4, .5); a2 = cv2.GaussianBlur(a, (0, 0), .8); al = a2 * lisse(-1.15, .75, g + 1.3 * (cv2.GaussianBlur(a, (0, 0), 2.2) - .55)) * .92; return np.concatenate([np.broadcast_to(hexa(coul), (*al.shape, 3)) * (1 + .05 * g[..., None]), al[..., None]], -1)
def coche(graine, coul):
    r = np.random.default_rng(graine); j = lambda k: r.normal() * k; P = [(5 + j(.6), 15 + j(.8)), (7.5 + j(.4), 19 + j(.5)), (10.5 + j(.5), 25 + j(.6)), (12.5, 23), (17 + j(.5), 14.5 + j(.6)), (23 + j(.6), 7 + j(.6)), (30 + j(1), 2.6 + j(.8))]; return crayon(P, 2.7, 34, 30, graine, coul, press=lambda t: .6 + .6 * min(1, t * 3) - .5 * max(0, t - .7))
def cercle(graine, coul, w=40, h=38):
    r = np.random.default_rng(graine); a = np.linspace(-1.15, -1.15 - 2 * math.pi * 1.13, 90); q = np.linspace(0, 1, 90); P = np.stack([w / 2 + (14.6 + 1.4 * q + .5 * np.sin(2 * a + 1)) * np.cos(a), h / 2 + (13.6 + 1.2 * q + .5 * np.sin(2 * a)) * np.sin(a) * 1.0 - 1.2 * q], 1); return crayon(P, 2.2, w, h, graine, coul, press=lambda t: .5 + .7 * min(1, t * 4) - .6 * max(0, t - .8))
def baton(graine, coul, bar=False):
    r = np.random.default_rng(graine); j = lambda k: r.normal() * k; return crayon([(2 + j(.5), 22 + j(.8)), (16 + j(.4), 14 + j(.6)), (31 + j(.6), 5 + j(1))], 2.2, 33, 27, graine, coul, press=lambda t: .8 + .3 * t) if bar else crayon([(4 + j(.7), 3 + j(.9)), (3.7 + j(.3), 13), (3.6 + j(.7), 24 + j(.9))], 2.2, 8, 27, graine, coul, press=lambda t: 1.1 - .4 * t)
def tampon():
    """encre de tampon : pression inégale, manques là où le caoutchouc ne touche pas, grain du papier"""
    n = 660; a = .80 + .17 * nuage(n, n, 60, 500, 1, 1.2) + .10 * nuage(n, n, 8, 60, 2, .8); g = nuage(n, n, 1.1, 5, 3, .2); f = nuage(n, n, 2.5, 14, 4, .5); a = a * lisse(-2.35, -.75, g * .8 + f * .7) - .55 * lisse(1.55, 2.6, f + .5 * nuage(n, n, 14, 90, 5, .9)); return np.clip(.30 + .74 * a, .28, 1)
def pochoir():
    n = 660; a = .94 + .06 * nuage(n, n, 40, 400, 11, 1.1) ; g = nuage(n, n, 1.1, 5, 13, .2); f = nuage(n, n, 3, 20, 14, .6); return np.clip(a * (1 - .60 * lisse(1.5, 2.7, g * .8 + f * .8)), .25, 1)
def pastille(nuit=False, R=22.5, cote=52):
    """étiquette ronde cerclée d'acier"""
    f = E; n = cote * f; y, x = np.mgrid[0:n, 0:n].astype(np.float32); x, y = (x + .5) / f - cote / 2, (y + .5) / f - cote / 2 + 1; r = np.hypot(x, y); an = np.arctan2(y, x); T = 1.55; u = np.clip((r - (R - T)) / T, -1, 1); nx, ny, nz = u * x / np.maximum(r, 1e-3), u * y / np.maximum(r, 1e-3), np.sqrt(np.clip(1 - u * u, 0, 1)); rx, ry, rz = 2 * nz * nx, 2 * nz * ny, 2 * nz * nz - 1
    fen = np.exp(-(((rx + .45) / .28) ** 2 + ((ry + .52) / .22) ** 2)) * 1.5; ciel = .16 + .55 * lisse(-.1, .9, -.6 * rx - .75 * ry + .2 * rz); contre = .28 * np.exp(-(((rx - .75) / .22) ** 2 + ((ry - .5) / .3) ** 2)); l = (ciel + fen + contre) * (1 + .06 * nuage(n, n, 2, 14, 9, .4)); met = np.clip(l[..., None] * np.array([.80, .78, .73], np.float32), 0, 1) ** (1 / 1.9)
    pap = papier(n, n, '#EFE5CD' if not nuit else '#2E2A20', 41, fib=.5, buches=.05); om = lisse(R - T * 2 - 2.2, R - T * 2 + .1, r + .55 * (x + y) / np.maximum(r, 1e-3) * -1); pap = pap * (1 - .20 * om[..., None] * np.array([.8, 1, 1.3])); C = np.where((np.abs(r - (R - T)) <= T)[..., None], met * (1 if not nuit else .82), pap); al = np.clip((R - r) * f + .5, 0, 1); s = np.clip((R + .5 - np.hypot(x - 1.2, y - 1.8)) / 3.2 + .5, 0, 1) * .42; s = cv2.GaussianBlur(s.astype(np.float32), (0, 0), 2.2); A = al + s * (1 - al); return np.concatenate([(C * al[..., None] + np.array([.10, .07, .03]) * (s * (1 - al))[..., None]) / np.maximum(A[..., None], 1e-4), A[..., None]], -1)
def etiq9(nuit=False, W0=150, H0=80, m=8):
    """étiquette gommée vide, à découper en neuf : liseré rouge, coins coupés, ombre d'un papier collé"""
    import monte_inter as MI; f = 6; c, M = MI.etiquette(W0, H0, np.zeros((6, 6), np.float32), 2, nuit); w, h = (W0 + 2 * m) * E, (H0 + 2 * m) * E; g = lambda a: cv2.resize(a, ((W0 + 10) * E, (H0 + 10) * E), interpolation=cv2.INTER_AREA); C, A = g(c * M[..., None]), g(M); k = (m - 5) * E; C = np.pad(C, ((k, k), (k, k), (0, 0))); A = np.pad(A, k); o = np.maximum(cv2.GaussianBlur(np.roll(A, (2, 2), (0, 1)), (0, 0), 1.4) * .42, cv2.GaussianBlur(np.roll(A, (4, 3), (0, 1)), (0, 0), 4.5) * .22) * (1 - A); T = A + o; return np.concatenate([(C + np.array([.10, .07, .03]) * o[..., None]) / np.maximum(T[..., None], 1e-4), T[..., None]], -1)
if __name__ == '__main__':
    f = carton(1170, 2400, '#DFCFAA', 1)[0]; ex('fond', f, 94, 2 / 3); print(f.mean((0, 1)) * 255); n = carton(1170, 2400, '#1B1912', 1, tache=1.6)[0]; ex('fond-nuit', n, 94, 2 / 3); print(n.mean((0, 1)) * 255)
    r = carton(1170, 300, '#D2BF93', 7, tache=1.2)[0]; ex('rabat', r, 93, 2 / 3); r = carton(1170, 300, '#24211A', 7, tache=1.2)[0]; ex('rabat-nuit', r, 93, 2 / 3)
    r = carton(660, 660, '#F6EFDE', 17, fib=.6, buches=.12, tache=.7, vif=.8)[0]; ex('bristol', r, 92, 2 / 3); r = carton(660, 660, '#302B20', 17, fib=.6, buches=.12, tache=.7, vif=.9)[0]; ex('bristol-nuit', r, 92, 2 / 3)
    ex('tasse', tasse(), 80); ex('encre', encre(), 85); ex('encre2', encre(40, 8, 2.6, 9, (-1, .6)), 85); ex('empreinte', empreinte(), 82)
    a = tampon(); ex('tampon', np.dstack([a * 0, a * 0, a * 0, a]), 40, 2 / 3, 30); a = pochoir(); ex('pochoir', np.dstack([a * 0, a * 0, a * 0, a]), 40, 2 / 3, 30)
    for i in range(3): ex(f'coche{i + 1}', coche(3 + i, '#A9342A'), 85)
    ex('cercle', cercle(5, '#A9342A'), 85); L = [baton(20 + i, '#33476B') for i in range(4)]; bar = baton(31, '#33476B', True); T = np.zeros((27 * E, 36 * E, 4), np.float32)
    for i in range(4): b = L[i]; x = int((3 + i * 7) * E); T[:, x:x + b.shape[1]] = np.where(b[..., 3:] > T[:, x:x + b.shape[1], 3:], b, T[:, x:x + b.shape[1]])
    ex('baton', T, 85); q = np.zeros_like(T); q[:, int(1 * E):int(1 * E) + bar.shape[1]] = bar[:, :q.shape[1] - E]; ex('barre', q, 85)
    sg = textes([('M. Tailor', 'SI', 46, '')], 6)[0]; sg = np.pad(sg, 40); H0, W0 = sg.shape; n1 = nuage(W0, H0, 20, 160, 3, .9); sg = cv2.warpAffine(sg, cv2.getRotationMatrix2D((W0 / 2, H0 / 2), 5, 1), (W0, H0)); sg = np.clip(cv2.GaussianBlur(sg, (0, 0), 1.6) * 1.5, 0, 1) * np.clip(.80 + .16 * n1, .4, 1); sg = cv2.resize(sg, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA); yy, xx = np.where(sg > .05); sg = sg[yy.min():yy.max() + 1, xx.min():xx.max() + 1]; ex('signature', np.concatenate([np.broadcast_to(hexa('#22304F'), (*sg.shape, 3)), sg[..., None]], -1), 85)
    ex('pastille', pastille(), 85); ex('pastille-nuit', pastille(True), 85); ex('etiquette', etiq9(), 82); ex('etiquette-nuit', etiq9(True), 82)
