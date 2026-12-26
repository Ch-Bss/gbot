"""Relief de la plaque (mm) : contour, bord roulé, trou, encoche, lettres, ondulations, coups. Textures : rayures, crasse."""
import numpy as np, cv2, math, sys
import cairocffi as cairo
from lettres import G
PX = 40; W, H = 50.8, 28.6; NX, NY = int(W * PX) + 1, int(H * PX) + 1; R_COIN = 10.4; EP = .64
TROU = (20.7, 0, 1.62); COLS = 18; X0 = -20.4; PAS = 2.055; CAP = 3.0; LARG = 1.4; LIGNES = [8.55, 2.95, -2.65, -8.25]
x = (np.arange(NX) / PX - W / 2).astype(np.float32); y = (np.arange(NY) / PX - H / 2).astype(np.float32); X, Y = np.meshgrid(x, y)
def flou(a, mm): return cv2.GaussianBlur(a, (0, 0), mm * PX)
def bruit(rng, mm, oct=1): 
    o = np.zeros((NY, NX), np.float32)
    for k in range(oct): p = mm / 2 ** k; g = rng.normal(size=(int(H / p) + 4, int(W / p) + 4)).astype(np.float32); o += cv2.resize(g, (NX, NY), interpolation=cv2.INTER_CUBIC) / 2 ** k
    return o
def texte(lignes, seed=3, trait=.5):
    s = cairo.ImageSurface(cairo.FORMAT_A8, NX, NY); c = cairo.Context(s); c.set_antialias(cairo.ANTIALIAS_BEST); c.set_line_cap(cairo.LINE_CAP_ROUND); c.set_line_join(cairo.LINE_JOIN_ROUND); 
    # le décalage de chaque lettre dépend de sa case, pas du caractère : un chiffre peut en remplacer un autre
    for l, t in enumerate(lignes):
        for k, ch in enumerate(t):
            if ch == ' ' or ch not in G: continue
            r = np.random.default_rng((seed, l, k)); c.save(); c.translate((X0 + PAS * (k + .5) + r.normal() * .045 + W / 2) * PX, (LIGNES[l] + r.normal() * .06 + H / 2) * PX); c.rotate(r.normal() * .011); c.scale(LARG / 4 * PX, CAP / 6 * PX); c.translate(-2, -3)
            for tr in G[ch]:
                c.move_to(*tr[0]); [c.line_to(*p) for p in tr[1:]]; c.save(); c.identity_matrix(); c.set_line_width(trait * PX * (1 + r.normal() * .03)); c.stroke(); c.restore()
            c.restore()
    a = np.frombuffer(s.get_data(), np.uint8).reshape(NY, s.get_stride())[:, :NX].astype(np.float32) / 255; return a.copy()
def relief(lignes, usure=.5, seed=3, liser=1.):
    rng = np.random.default_rng(seed); qx, qy = np.abs(X) - (W / 2 - R_COIN), np.abs(Y) - (H / 2 - R_COIN); d = -(np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)) + np.minimum(np.maximum(qx, qy), 0) - R_COIN)      # distance au bord, positive dedans
    d0 = d; u, w = X + W / 2, np.abs(Y); dn = np.where(u < 1.5, w - 1.55 + .62 * u, np.hypot(np.maximum(u - 1.5, 0), w) - .62); dn = np.where(u < 1.5, dn * .85, dn); d = np.minimum(d, dn)      # encoche en V à fond rond
    dt = np.hypot(X - TROU[0], Y - TROU[1]) - TROU[2]; dedans = (d > .075) & (dt > .03)      # la tranche verticale est coupée : vue de dessus, elle ne donnait qu'un liseré en escalier
    z = np.full_like(X, EP); R = .62; b = np.clip(d, 0, R); z += -R + np.sqrt(np.maximum(R * R - (R - b) ** 2, 0)); rt = .3; bt = np.clip(dt, 0, rt); z += -rt + np.sqrt(np.maximum(rt * rt - (rt - bt) ** 2, 0))
    z += liser * .2 * np.exp(-((d0 - .85) / .42) ** 2)                                        # bourrelet du bord roulé
    z += .09 * np.exp(-((dt - .55) / .4) ** 2)
    t = texte(lignes, seed); h = flou(t, .085); h = h * h * (3 - 2 * h); z += .34 * h + .05 * flou(t, .5)     # lettre poussée par-dessous, tôle entraînée autour
    on = bruit(rng, 13, 2); on = flou((on - on.mean()) / on.std(), 1.2); z += (.028 + .02 * usure) * on                 # tôle jamais plane
    for _ in range(int(5 + 9 * usure)): a, bb, r, p = rng.uniform(-23, 23), rng.uniform(-12, 12), rng.uniform(.5, 2.6), rng.uniform(.01, .045) * (.5 + usure); z -= p * np.exp(-((X - a) ** 2 + (Y - bb) ** 2) / r ** 2)
    irr = bruit(rng, 5, 4); irr = np.clip(.62 + .34 * (irr - irr.mean()) / irr.std(), .12, 1.15); creux = np.clip((flou(z, .27) - z) / .085, 0, 1) ** 1.25; creux = np.clip((creux * 1.15 + .16 * flou(t, .3)) * irr, 0, 1) * (1 - h)          # où la crasse se loge
    creux = np.maximum(creux, .9 * np.exp(-((dt - .12) / .3) ** 2)); creux = np.maximum(creux, .55 * np.exp(-((d0 - 1.7) / .38) ** 2) * liser)
    return z, dedans, h, np.clip(creux, 0, 1), d
def rayures(n, seed, l=(1.5, 14), ang=None, ech=2, fin=(.5, 1.1), op=(.15, .8)):
    w, hh = int(W * PX * ech), int(H * PX * ech); s = cairo.ImageSurface(cairo.FORMAT_A8, w, hh); c = cairo.Context(s); r = np.random.default_rng(seed); c.set_line_cap(cairo.LINE_CAP_ROUND)
    for _ in range(n):
        a = r.uniform(0, math.pi) if ang is None else r.normal(ang, .05); L = r.uniform(*l) ** 1 * PX * ech; px, py = r.uniform(-.1, 1.1) * w, r.uniform(-.1, 1.1) * hh; k = r.normal() * .06 * L
        c.set_source_rgba(1, 1, 1, r.uniform(*op) ** 1.7); c.set_line_width(r.uniform(*fin) * ech * .8); c.move_to(px, py); c.curve_to(px + math.cos(a) * L * .33 - math.sin(a) * k, py + math.sin(a) * L * .33 + math.cos(a) * k, px + math.cos(a) * L * .66 - math.sin(a) * k, py + math.sin(a) * L * .66 + math.cos(a) * k, px + math.cos(a) * L, py + math.sin(a) * L); c.stroke()
    return np.frombuffer(s.get_data(), np.uint8).reshape(hh, s.get_stride())[:, :w].astype(np.float32) / 255
