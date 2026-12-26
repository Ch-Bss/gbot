# photo de ville -> photo de presse 1944 : recadrage, contraste, trame, papier jauni
import cv2, numpy as np, math, sys, json; cv2.setNumThreads(1); f32 = lambda a: a.astype(np.float32)
# cadrage : (x, y, largeur) du cadre 3:2, en fractions de l'image d'origine (960 px de large)
CADRE = {'london': (.0, .03, .86), 'shrewsbury': (.0, .02, .84), 'aberdeen': (.0, .02, .92), 'dundee': (.0, .0, .92), 'enniskillen': (.0, .10, 1), 'dover': (.02, .06, .96), 'oxford': (.0, .10, 1), 'belfast': (0, .0, .98), 'armagh': (.0, .0, .97), 'lincoln': (0, .05, 1), 'cardiff': (0, 0, 1), 'aberystwyth': (0, .04, 1), 'cambridge': (.0, .02, 1), 'birmingham': (0, .1, 1), 'manchester': (.0, .0, 1), 'exeter': (.0, .02, 1), 'st-andrews': (.02, .04, .96), 'sheffield': (0, .06, 1), 'perth': (0, .10, 1), 'durham': (0, .04, 1), 'nottingham': (.0, .0, 1), 'winchester': (0, .12, 1), 'salisbury': (0, .0, 1), 'inverness': (0, .1, 1), 'bangor': (0, .08, 1), 'derry': (0, .02, 1), 'portrush': (0, .06, 1), 'norwich': (0, .06, 1), 'stratford': (0, .02, 1), 'conwy': (0, .0, 1)}
R = 1.5; LG = 960; HG = 640
def bruit(r, w, h, s): q = max(1, int(s / 3)); n = cv2.GaussianBlur(f32(r.standard_normal((h // q + 9, w // q + 9))), (0, 0), s / q); n /= n.std(); return cv2.resize(n, (w + 8 * q, h + 8 * q), interpolation=cv2.INTER_CUBIC)[:h, :w]
def charge(nom):
    g = f32(cv2.imread(f'gris/{nom}.png', 0)); h, w = g.shape; x, y, l = CADRE.get(nom, (0, 0, 1)); lw = w * l; lh = lw / R
    if lh > h: lh = h; lw = h * R
    x0 = min(x * w, w - lw); y0 = min(y * h, h - lh)
    if nom not in CADRE: x0 = (w - lw) / 2; y0 = (h - lh) * .35
    M = np.float32([[LG / lw, 0, -x0 * LG / lw], [0, HG / lh, -y0 * HG / lh]]); return cv2.warpAffine(g, M, (LG, HG), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
def tons(g):
    a, b = np.percentile(g, (1.2, 98.6)); g = np.clip((g - a) / max(40, b - a), 0, 1); c = cv2.createCLAHE(1.5, (4, 3)).apply((g * 255).astype(np.uint8)); g = .45 * g + .55 * f32(c) / 255; m = float(np.median(g)); gam = np.clip(math.log(.50) / math.log(max(.12, min(.88, m))), .62, 1.5); g = g ** gam
    g = g + .85 * (g - cv2.GaussianBlur(g, (0, 0), 1.8)) + .25 * (g - cv2.GaussianBlur(g, (0, 0), 14)); g = np.clip(g, 0, 1); return np.clip(.5 + (g - .5) * 1.10, 0, 1)
def trame(g, pas, dose):
    h, w = g.shape; Y, X = np.mgrid[0:h, 0:w].astype(np.float32); u, v = (X + Y) / 1.41421 / pas, (Y - X) / 1.41421 / pas; s = .5 + .25 * (np.cos(2 * np.pi * u) + np.cos(2 * np.pi * v)); d = 1 / (1 + np.exp(-(g - (1 - s)) * 8)); return dose * d + (1 - dose) * g
def presse(nom, pas=5.4, dose=.62, age=1.0, graine=None):
    r = np.random.default_rng(abs(hash(nom)) % 9999 if graine is None else graine); g = tons(charge(nom)); g = trame(cv2.GaussianBlur(g, (0, 0), .7), pas, dose); e = 1 - g; e *= .90 - .10 * np.clip(bruit(r, LG, HG, 1.2) * .6 + bruit(r, LG, HG, 26) * .7 - .4, 0, 2) * age
    p = 1 + (.016 * bruit(r, LG, HG, 150) + .012 * bruit(r, LG, HG, 30) + .016 * bruit(r, LG, HG, .9)) * age; Y, X = np.mgrid[0:HG, 0:LG].astype(np.float32); d = np.minimum(np.minimum(X, LG - X), np.minimum(Y, HG - Y)); b = (np.exp(-d / 26) * .10 + np.exp(-d / 150) * .07) * age
    p = p - b; pap = np.stack([p * .925 - b * .02, p * .872 - b * .10, p * .755 - b * .22], 2); enc = np.array([.105, .094, .078], np.float32); im = pap * (1 - e[..., None] * .95) + enc * e[..., None] * .95
    return np.clip(im, 0, 1)
def ecrit(im, f, q=62): cv2.imwrite(f, cv2.cvtColor((im * 255 + .5).astype(np.uint8), cv2.COLOR_RGB2BGR), [cv2.IMWRITE_WEBP_QUALITY, q])
