# fond de carte : carte d'état-major en couleurs, d'après le vrai relief (Natural Earth) et les côtes GSHHG
import numpy as np, pickle, cv2, cairocffi as cairo, math, sys
from pyproj import Transformer
from scipy.ndimage import distance_transform_edt, gaussian_filter
D = pickle.load(open('geo.pkl', 'rb')); X0, X1, Y0, Y1 = D['cadre']; W = int(sys.argv[1]) if len(sys.argv) > 1 else 1800; H = round(W * (Y1 - Y0) / (X1 - X0)); K = W / (X1 - X0); U = W / 1800
hx = lambda s: np.array([int(s[i:i + 2], 16) for i in (1, 3, 5)], np.float32)
def surf(): s = cairo.ImageSurface(cairo.FORMAT_A8, W, H); return s, cairo.Context(s)
def tab(s): s.flush(); return np.frombuffer(s.get_data(), np.uint8).reshape(H, s.get_stride())[:, :W].astype(np.float32) / 255
def trace(c, P, ferme=True):
    x = (P[:, 0] - X0) * K; y = (Y1 - P[:, 1]) * K; c.move_to(x[0], y[0])
    for a, b in zip(x[1:], y[1:]): c.line_to(a, b)
    if ferme: c.close_path()
def masque(L, trous=()):
    s, c = surf(); c.set_fill_rule(cairo.FILL_RULE_EVEN_ODD)
    for P in L: trace(c, P); c.fill()
    c.set_operator(cairo.OPERATOR_CLEAR)
    for P in trous: trace(c, P); c.fill()
    return tab(s)
def traits(L, ep, ferme=True, tirets=None, cap=cairo.LINE_CAP_ROUND):
    s, c = surf(); c.set_line_join(cairo.LINE_JOIN_ROUND); c.set_line_cap(cap)
    if tirets: c.set_dash([t * U for t in tirets])
    for P in L:
        e = ep(P) if callable(ep) else ep; c.set_line_width(e * U); trace(c, P[0] if isinstance(P, tuple) else P, ferme); c.stroke()
    return tab(s)
def pose(im, m, coul, a=1.0): m = (m * a)[..., None]; im *= 1 - m; im += hx(coul) * m
rng = np.random.default_rng(4)
terre = masque([t[0] for t in D['terre']]); lac = masque(D['lacs']) * terre
uk = masque(sum((D['pays'].get(k, []) for k in ('England', 'Scotland', 'Wales', 'Northern Ireland', 'Isle of Man')), [])); hors = masque(sum((D['pays'].get(k, []) for k in ('Ireland', 'France', 'Netherlands', 'Flemish Region', 'Walloon Region', 'Norway')), []))
# appartenance de chaque point de terre, d'après le contour le plus proche (les deux sources n'ont pas la même finesse)
du, dh = distance_transform_edt(uk < .5), distance_transform_edt(hors < .5); ruk = ((du <= dh) & (terre > 0)).astype(np.float32); ruk = gaussian_filter(ruk, .8)
# relief : lecture des tableaux d'une minute d'arc à la projection de la carte
sr, hyp = np.load('sr.npy').astype(np.float32), np.load('hyp.npy').astype(np.float32)
rg = cv2.GaussianBlur(hyp[..., 0], (0, 0), .9) / cv2.GaussianBlur(hyp[..., 1], (0, 0), .9); alt0 = np.clip((rg - .755) / .36, 0, 1); alt0[hyp.min(2) > 247] = 0
inv = Transformer.from_crs(27700, 4326, always_xy=True); gx, gy = np.meshgrid(np.linspace(0, W - 1, W // 8), np.linspace(0, H - 1, H // 8)); lon, lat = inv.transform(X0 + gx / K, Y1 - gy / K)
mx = cv2.resize(((lon + 12.5) * 60 - .5).astype(np.float32), (W, H), interpolation=cv2.INTER_CUBIC); my = cv2.resize(((61.2 - lat) * 60 - .5).astype(np.float32), (W, H), interpolation=cv2.INTER_CUBIC)
omb = cv2.remap(sr, mx, my, cv2.INTER_CUBIC, borderValue=205) / 205.5; alt = cv2.remap(alt0, mx, my, cv2.INTER_CUBIC); alt = np.clip(gaussian_filter(alt, 1.6 * U), 0, 1); omb = gaussian_filter(omb, .9 * U)
np.save('alt.npy', alt[::4, ::4])
# mer : fond, profondeur, lignes d'eau parallèles à la côte
mer = np.empty((H, W, 3), np.float32); mer[:] = hx('#B7CDC6'); g = np.linspace(0, 1, H)[:, None]; mer += (g[..., None] - .5) * np.array([6, 5, -2], np.float32)
prof = gaussian_filter(masque(D['bat']), 34 * U); pose(mer, prof, '#93B4B1', .6)
dist = distance_transform_edt(terre < .5) / U; pose(mer, np.exp(-dist / 26), '#DDE6D6', .85)
for d, a, e in ((3.2, .60, .75), (7.2, .46, .7), (12.2, .35, .65), (18.4, .25, .6), (26, .17, .6), (35.5, .11, .55)): pose(mer, np.clip(1.0 - np.abs(dist - d) / e, 0, 1), '#3F6E76', a)
# terre : teintes par altitude
P = [(0, '#D8DCB0'), (.10, '#E2DEB0'), (.22, '#E9D9A6'), (.38, '#E0C189'), (.58, '#C99E67'), (.80, '#B0825A'), (1, '#E9DECB')]; q = np.array([p[0] for p in P]); c = np.stack([hx(p[1]) for p in P])
sol = np.stack([np.interp(alt, q, c[:, i]) for i in range(3)], -1).astype(np.float32); n = gaussian_filter(rng.standard_normal((H, W)).astype(np.float32), 7 * U); sol += (n / n.std())[..., None] * np.array([1.6, 1.8, 1.4], np.float32)
niv = gaussian_filter(alt, 2.2 * U)
for l in np.arange(.08, .98, .085): gy1, gx1 = np.gradient(niv); pose(sol, np.clip(1.05 - np.abs(niv - l) / (np.hypot(gx1, gy1) + 1e-4) / (.75 * U), 0, 1) * np.clip(np.hypot(gx1, gy1) * 220 / U, 0, 1), '#8A5A33', .34)
gris = np.empty_like(sol); gris[:] = hx('#DDD8C4'); m = ruk[..., None]; sol = sol * m + gris * (1 - m)
f = np.clip((omb - 1) * (1.0 + .5 * ruk), -1, .35); sol = np.where(f[..., None] < 0, sol * (1 + f[..., None] * np.array([1.25, 1.38, 1.5], np.float32)), sol + (255 - sol) * f[..., None] * 1.5)
pose(sol, np.exp(-distance_transform_edt(terre > .5) / (5.5 * U)) * ruk, '#8E9A62', .28)
im = mer * (1 - terre[..., None]) + sol * terre[..., None]
urb = masque([P for P, s in D['urb']]); urb = (distance_transform_edt(urb > .5) > 1.6 * U).astype(np.float32) * terre * ruk; yy, xx = np.mgrid[:H, :W]; hach = np.clip(1.2 - np.abs(((xx + yy) / U) % 5.2 - 2.6) / .75, 0, 1).astype(np.float32); pose(im, gaussian_filter(urb, .7), '#A4553F', .10); pose(im, gaussian_filter(urb, .7) * hach, '#8E3B2B', .42)
riv = traits([(P, s) for P, nn, s in D['riv']], lambda p: 1.9 if (p[1] or 9) <= 6 else 1.4, False) * terre; pose(im, riv, '#3F7482', .85)
rail = traits([(P, s) for P, s in D['rail']], .85, False) * terre * ruk; pose(im, rail, '#2A2620', .50)
pose(im, lac, '#8FB3B4'); pose(im, traits(D['lacs'], .8) * terre, '#2F5A64', .8)
fr = traits(sum((D['pays'].get(k, []) for k in ('Scotland', 'Wales', 'Northern Ireland')), []), 1.5, True, [9, 4, 1.5, 4], cairo.LINE_CAP_BUTT) * np.clip(distance_transform_edt(terre > .5) / U / 5 - .7, 0, 1); large = traits(sum((D['pays'].get(k, []) for k in ('Scotland', 'Wales', 'Northern Ireland')), []), 7) * np.clip(distance_transform_edt(terre > .5) / U / 5 - .7, 0, 1); pose(im, large, '#B5493C', .20); pose(im, fr, '#7E211D', .8)
pose(im, traits([t[0] for t in D['terre']], 1.35), '#22302F', .88)
# papier : fibres, plis de la carte, usure
fib = gaussian_filter(rng.standard_normal((H, W)).astype(np.float32), (.6, 2.4)); fib += gaussian_filter(rng.standard_normal((H, W)).astype(np.float32), (2.4, .6)); im += (fib / fib.std())[..., None] * 1.5
tache = gaussian_filter(rng.standard_normal((H // 8, W // 8)).astype(np.float32), 9 * U); tache = cv2.resize(tache / tache.std(), (W, H)); im *= (1 + .012 * tache)[..., None]
pli = np.zeros((H, W), np.float32)
for i in range(1, 4): d = (np.arange(W) - W * i / 4) / U; s = -1 if i % 2 else 1; pli += (s * np.sign(d) * np.exp(-np.abs(d) / 16) * .055 - np.exp(-(d / 1.1) ** 2) * .10)[None]
for i in range(1, 6): d = (np.arange(H) - H * i / 6) / U; s = 1 if i % 2 else -1; pli += (s * np.sign(d) * np.exp(-np.abs(d) / 16) * .05 - np.exp(-(d / 1.1) ** 2) * .10)[:, None]
im *= (1 + pli)[..., None]
for i in range(1, 4):
    for j in range(1, 6): yy, xx = np.ogrid[:H, :W]; r = np.hypot(xx - W * i / 4, yy - H * j / 6) / U; pose(im, np.exp(-(r / 5.5) ** 2) * .55, '#EFE7CF')
im = np.clip(im, 0, 255).astype(np.uint8); cv2.imwrite('fond.png', im[..., ::-1]); print(W, H)
cv2.imwrite('fond_vue.jpg', cv2.resize(im[..., ::-1], (760, round(760 * H / W)), interpolation=cv2.INTER_AREA), [1, 86])
