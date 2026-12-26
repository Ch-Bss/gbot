# Introduction « Saving Private GBOT » : poste de radio, film d'actualités de juin 1944, une du journal. 1080 x 1920, 24 i/s
import cv2, numpy as np, json, sys, subprocess, math; from PIL import Image, ImageDraw, ImageFont
cv2.setNumThreads(2); W, H, FPS = 1080, 1920, 24; T = json.load(open('temps.json')); FIN = 10.5; rg = np.random.default_rng(44)
f32 = lambda a: a.astype(np.float32); lisse = lambda x: np.clip(x, 0, 1) ** 2 * (3 - 2 * np.clip(x, 0, 1)); sortie = lambda x: 1 - (1 - np.clip(x, 0, 1)) ** 3
# --- grain, vignette, papier
grains = []
for k in range(7):
    n = f32(rg.standard_normal((H // 2 + 40, W // 2 + 40))); n = cv2.GaussianBlur(n, (0, 0), .75); n = cv2.resize(n / n.std(), None, fx=2, fy=2, interpolation=cv2.INTER_LINEAR); grains.append(n)
def grain(k): g = grains[k % 7]; a, b = rg.integers(0, 70, 2); g = g[a:a + H, b:b + W]; return g[:, ::-1] if k % 2 else g
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); vig = 1 - .42 * np.clip((((xx - W / 2) / (W * .72)) ** 2 + ((yy - H / 2) / (H * .66)) ** 2) - .35, 0, 1)
def papier(w, h, graine=3):
    r = np.random.default_rng(graine); p = np.zeros((h, w), np.float32)
    for s, a in ((420, .9), (110, .6), (28, .42), (5, .42), (1.1, .55)):
        q = max(1, int(s / 4)); n = f32(r.standard_normal((h // q + 9, w // q + 9))); n = cv2.GaussianBlur(n, (0, 0), s / q); n /= n.std(); p += a * cv2.resize(n, (w + 8 * q, h + 8 * q), interpolation=cv2.INTER_CUBIC)[:h, :w]
    fib = np.zeros((h, w), np.float32)
    for _ in range(w * h // 5200):
        x, y, a, l = r.uniform(0, w), r.uniform(0, h), r.uniform(0, math.pi), r.uniform(6, 26); cv2.line(fib, (int(x), int(y)), (int(x + l * math.cos(a)), int(y + l * math.sin(a))), float(r.choice([-1, 1.0])), 1, cv2.LINE_AA)
    p = p * .012 + cv2.GaussianBlur(fib, (0, 0), .7) * .030; Y, X = np.mgrid[0:h, 0:w].astype(np.float32); d = np.minimum(np.minimum(X, w - X), np.minimum(Y, h - Y)); bord = np.exp(-d / (.035 * w)) * .20 + np.exp(-d / (.14 * w)) * .08
    pli = lambda u, c, s: np.exp(-((u - c) / s) ** 2); plis = -.10 * pli(Y, h * .502, 3) + .06 * pli(Y, h * .502 + 6, 5) - .05 * pli(X, w * .5, 3) + .03 * pli(X, w * .5 + 6, 5)
    l = 1 + p + plis - bord; c = np.stack([l * .908 - bord * .02, l * .856 - bord * .09, l * .742 - bord * .20], 2); return np.clip(c, 0, 1)
ENCRE = np.array([.098, .090, .078], np.float32)
def toile():
    r = np.random.default_rng(21); f = np.zeros((H, W), np.float32); nx = cv2.resize(f32(r.standard_normal((H // 40 + 2, W // 3 + 2))), (W, H), interpolation=cv2.INTER_LINEAR); ny = cv2.resize(f32(r.standard_normal((H // 3 + 2, W // 40 + 2))), (W, H), interpolation=cv2.INTER_LINEAR)
    sx, sy = np.sin(xx * 2 * np.pi / 6), np.sin(yy * 2 * np.pi / 6); f = .5 + .20 * np.where(((xx // 6 + yy // 6) % 2) > 0, sx, sy) + .10 * nx + .10 * ny; g = cv2.GaussianBlur(f32(r.standard_normal((H // 20, W // 20))), (0, 0), 6); g = cv2.resize(g / g.std(), (W, H), interpolation=cv2.INTER_CUBIC); f = cv2.GaussianBlur(f32(f), (0, 0), .8) * (1 + .13 * g)
    return f[..., None] * np.array([.245, .240, .150], np.float32)
TOILE = toile()
# --- la une : papier 2000 x 3720, calques d'encre, photo tramée
def encre(nom, graine=0, usure=.10):
    m = 1 - f32(cv2.imread(f'calque_{nom}.png', 0)) / 255; r = np.random.default_rng(graine); h, w = m.shape; n = cv2.GaussianBlur(f32(r.standard_normal((h // 2, w // 2))), (0, 0), 1.1); n = cv2.resize(n / n.std(), (w, h)); g = cv2.GaussianBlur(f32(r.standard_normal((h // 8, w // 8))), (0, 0), 5); g = cv2.resize(g / g.std(), (w, h))
    m = cv2.GaussianBlur(m, (0, 0), .9); return np.clip(m * (.93 - usure * np.clip(n * .8 + g * .7 - .5, 0, 2.2)), 0, 1)
UNE = papier(2000, 3720, 5); PH = [int(round(2 * v)) for v in json.load(open('boites.json'))['ph']]
def trame(g, pas=7.4, angle=45, dose=.80):
    h, w = g.shape; Y, X = np.mgrid[0:h, 0:w].astype(np.float32); a = math.radians(angle); u, v = (X * math.cos(a) + Y * math.sin(a)) / pas, (-X * math.sin(a) + Y * math.cos(a)) / pas; s = .5 + .25 * (np.cos(2 * np.pi * u) + np.cos(2 * np.pi * v)); g = np.clip(g, 0, 1); d = 1 / (1 + np.exp(-(g - (1 - s)) * 9)); return dose * d + (1 - dose) * g
def photo43(nom, noir=30, blanc=205, gam=.92): g = f32(cv2.imread(f'{nom}43.png', 0)); g = np.clip((g - noir) / (blanc - noir), 0, 1) ** gam; return g
ph = photo43('para', 24, 168); ph = cv2.resize(ph, (PH[2] - 8, PH[3] - 8), interpolation=cv2.INTER_CUBIC); ph = np.clip(ph + .5 * (ph - cv2.GaussianBlur(ph, (0, 0), 2.2)), 0, 1); pht = trame(cv2.GaussianBlur(ph, (0, 0), 1.2))
CAL = {n: encre(n, i) for i, n in enumerate(('base', 'sp', 'G', 'B', 'O', 'T'))}; TAMP = encre('st', 9, .20)
def pose_encre(P, m, c=ENCRE): return P * (1 - m[..., None]) + P * c * m[..., None] * 1.0
base = pose_encre(UNE, CAL['base'])
def met_photo(P, g, dose=1.0): Q = P.copy(); y, x = PH[1] + 4, PH[0] + 4; h, w = g.shape; z = Q[y:y + h, x:x + w]; e = 1 - g[..., None]; Q[y:y + h, x:x + w] = z * (1 - e * .93) + z * ENCRE * e * .93; return Q
# teinte film : même papier et même encre que le journal
def teinte(g, coul=None, k=0):
    lo, mi, ha = np.array([.055, .050, .040]), np.array([.505, .449, .365]), np.array([.960, .912, .812]); x = np.linspace(0, 1, 256)[:, None]; L = np.where(x < .5, lo + (mi - lo) * x * 2, mi + (ha - mi) * (x - .5) * 2)
    if coul is not None: L = L * (1 - k) + k * (np.array(coul[0]) + (np.array(coul[1]) - np.array(coul[0])) * x)
    return f32(L)[np.clip(g * 255, 0, 255).astype(np.uint8)]
ROUGE = ([.10, .010, .008], [1.0, .20, .12]); VERT = ([.008, .07, .02], [.55, 1.0, .50])
# --- plans : (début, première image, nombre, noir, blanc, gamma, zoom)
PLANS = [(2.05, 0, 25, 34, 150, 1.0, (1.02, 1.06)), (3.20, 25, 29, 30, 168, 1.0, (1.02, 1.08)), (4.20, 54, 16, 30, 205, .95, (1.02, 1.06)), (4.95, 70, 18, 28, 190, .85, (1.03, 1.10)), (5.70, 88, 8, 28, 205, .88, (1.10, 1.18)), (6.02, 96, 9, 28, 200, .85, (1.04, 1.12)), (6.40, 105, 14, 30, 160, .95, (1.02, 1.05)), (7.02, 119, 16, 26, 172, .92, (1.0, 1.0))]
cache = {}
def source(i):
    if i not in cache:
        g = f32(cv2.imread(f'film/{i:03d}.png', 0)); g = cv2.resize(g, (W, H), interpolation=cv2.INTER_CUBIC); g = g + .7 * (g - cv2.GaussianBlur(g, (0, 0), 3)); cache.clear(); cache[i] = g
    return cache[i]
def plan(t, k):
    j = max(i for i, p in enumerate(PLANS) if t >= p[0] - 1e-6); d, i0, n, no, bl, gam, z = PLANS[j]; fin = PLANS[j + 1][0] if j + 1 < len(PLANS) else 7.69; u = (t - d) / (fin - d); i = i0 + min(n - 1, int((t - d) * min(24, n / (fin - d)) + .02))
    g = np.clip((source(i) - no) / (bl - no), 0, 1) ** gam; e = z[0] + (z[1] - z[0]) * u; dx, dy = rg.normal(0, 1.1, 2)
    if j == 4: a = 9 * math.exp(-(t - d) * 6); dx += rg.normal(0, a); dy += rg.normal(0, a)
    M = np.float32([[e, 0, W / 2 * (1 - e) + dx], [0, e, H / 2 * (1 - e) + dy]]); g = cv2.warpAffine(g, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    cou, q = None, 0
    if j == 3: cou, q = ROUGE, .86 * min(1, (t - d) * 9)
    if j == 4: cou, q = VERT, .82 * math.exp(-(t - d) * 4.5)
    im = teinte(np.clip(g * (1 + rg.normal(0, .012)), 0, 1), cou, q); return im * vig[..., None] + (grain(k) * .030)[..., None]
# --- le poste
RAD = f32(cv2.cvtColor(cv2.imread('radio.png'), cv2.COLOR_BGR2RGB)) / 255; RH, RW = RAD.shape[:2]; RAD = np.clip(RAD, 0, 1) ** 1.12; mk = np.zeros((RH, RW), np.uint8); cv2.ellipse(mk, ((776, 748), (1404, 1374), 0), 255, -1, cv2.LINE_AA)
for P in ([(366, 1300), (470, 1366), (446, 1408), (420, 1426), (384, 1426), (370, 1404)], [(1176, 1322), (1070, 1380), (1096, 1426), (1124, 1446), (1156, 1446), (1174, 1420)]): cv2.fillPoly(mk, [np.array(P, np.int32)], 255, cv2.LINE_AA)
mk = cv2.GaussianBlur(f32(mk) / 255, (0, 0), 1.6); YR, XR = np.mgrid[0:RH, 0:RW].astype(np.float32); ray = np.hypot(XR - 772, (YR - 792)); CX, CY = 772, 792
jaune = np.clip((RAD[..., 0] - .55) * 4, 0, 1) * np.clip((RAD[..., 0] - RAD[..., 2] - .12) * 6, 0, 1) * (ray > 385) * (ray < 603) * (YR < 815); jaune = cv2.GaussianBlur(cv2.morphologyEx(f32(jaune), cv2.MORPH_CLOSE, np.ones((9, 9))), (0, 0), 1.5)
halo1, halo2 = cv2.GaussianBlur(jaune, (0, 0), 34), cv2.GaussianBlur(jaune, (0, 0), 150); bord = np.clip((XR - 776) / 706, -1, 1); lune = np.clip((np.hypot((XR - 776) / 702, (YR - 748) / 687) - .86) * 7, 0, 1) * (.55 - .45 * bord)
def poste(t, k):
    lampe = np.interp(t, [0, .03, .10, .34, .35, .40, .52, .53, .58, .70, .71, .76, .885, .90, 1.0, 9], [0, 0, .22, .30, .30, .95, .34, .34, .98, .38, .38, 1.0, .46, .46, 1.12, 1.0]) * (1 + rg.normal(0, .012))
    ang = np.interp(t, [0, .10, .30, .42, .62, .78, .90, .98, 1.1], [52, 52, 20, 31, 2, -6, -16.5, -12.2, -13.4]); a = math.radians(ang); ai = np.zeros((RH, RW), np.float32); omb = ai.copy(); p = lambda r, d=0: (int(CX + r * math.sin(a) + d), int(CY - r * math.cos(a) + d)); cv2.line(omb, p(392, 7), p(598, 7), 1.0, 9, cv2.LINE_AA); cv2.line(ai, p(390), p(600), 1.0, 4, cv2.LINE_AA)
    cad = RAD * (1 - .45 * cv2.GaussianBlur(omb, (0, 0), 4)[..., None]); cad = cad * (1 - ai[..., None]) + np.array([.62, .05, .03], np.float32) * ai[..., None]
    amb = 1 + 1.9 * math.exp(-max(0, t - .02) / .30); lum = ((.085 + .26 * lune) * amb)[..., None] * np.array([.80, .92, 1.15], np.float32) + lampe * (halo1 * .75 + halo2 * 1.75)[..., None] * np.array([1.12, .86, .50], np.float32); im = RAD * lum * 1.5; im = im * (1 - jaune[..., None]) + cad * jaune[..., None] * (.07 * amb + .90 * lampe) * np.array([1.0, .93, .74], np.float32); im = im * mk[..., None] + (1 - mk[..., None]) * (halo2 * .10 * lampe)[..., None] * np.array([1.0, .62, .30], np.float32) + (halo1 * .10 * lampe)[..., None] * np.array([1.0, .7, .3], np.float32)
    u = lisse(t / 2.35); s = .610 + (1.16 - .610) * u; cx, cy = 776 + (668 - 776) * u, 770 + (520 - 770) * u; M = np.float32([[s, 0, W / 2 - s * cx], [0, s, H * .47 - s * cy]]); o = cv2.warpAffine(im, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0))
    fond = np.array([.016, .014, .011], np.float32) + (.030 * lampe * np.exp(-(((xx - W / 2) / 620) ** 2 + ((yy - H * .47) / 760) ** 2)))[..., None] * np.array([1, .66, .36], np.float32); return np.maximum(o, fond) + (grain(k) * .016)[..., None]
# --- sous-titres tapés à la machine
F = ImageFont.truetype('../polices/CourierPrime-Bold.ttf', 58); ST = [(T['voix'][0], T['voix'][1] - .06, 'London calling.'), (T['voix'][1], T['voix'][2] - .06, 'My tailor is rich.'), (T['voix'][2], 5.70, 'I repeat:\nmy tailor is rich.')]
def sous_titre(im, t):
    for i, (a, b, s) in enumerate(ST):
        if a <= t < b:
            n = int((t - a) / (T['dureeVoix'][i] * .82) * len(s)) + 1; vu = s[:n]; m = Image.new('L', (W, 300), 0); d = ImageDraw.Draw(m); L = s.split('\n'); r = n
            for q, l in enumerate(L): w = d.textlength(l, font=F); d.text(((W - w) / 2, 150 + (q - (len(L) - 1) / 2) * 72 - 34), l[:max(0, r)], font=F, fill=255); r -= len(l) + 1
            m = f32(np.asarray(m)) / 255; o = np.clip(cv2.GaussianBlur(m, (0, 0), 7) * 2.2, 0, 1)[..., None] * .82; y = 1500; z = im[y:y + 300]; z[:] = z * (1 - o); z[:] = z * (1 - m[..., None]) + np.array([.97, .93, .82], np.float32) * m[..., None]
    return im
# --- la une : recul de la caméra depuis la photo
def une(t, k):
    lettres = [n for n, a in zip('GBOT', T['caisses']) if t >= a - 1e-3]; t0 = 7.22; u = 1 - (1 - min(1, (t - t0) / .74)) ** 3.2; cadre = PH[3] - 8; s0, s1 = H / cadre, .432; s = math.exp(math.log(s0) + (math.log(s1) - math.log(s0)) * u); fx = PH[0] + 4 + .70 * (PH[2] - 8); fx = min(fx, PH[0] + 4 + PH[2] - 8 - W / s0 / 2); X0, Y0 = fx, PH[1] + PH[3] / 2; X1, Y1 = 1000, 1862; v = (1 / s - 1 / s0) / (1 / s1 - 1 / s0); cx, cy = X0 + (X1 - X0) * v, Y0 + (Y1 - Y0) * v; s *= 1 + .006 * max(0, t - 8.24); ang = -1.1 * lisse((t - t0) / 1.15)
    ch = [a for a in T['caisses'] + [T['titre'], T['tampon']] if t >= a - 1e-3]; dx = dy = 0
    if ch: q = t - ch[-1]; am = {T['titre']: 9, T['tampon']: 15}.get(ch[-1], 13) * math.exp(-q * 13); dx, dy = am * math.cos(q * 95), am * math.sin(q * 80 + 1)
    M = cv2.getRotationMatrix2D((cx, cy), ang, s); M[0, 2] += W / 2 - cx + dx; M[1, 2] += H / 2 - cy + dy; M = np.float32(M); tr = np.clip((t - 7.26) / .42, 0, 1); cle = tuple(lettres) + (t >= T['titre'] - 1e-3, round(float(tr), 2), t >= T['tampon'] - 1e-3)
    if une.cle != cle:
        P = met_photo(base, ph * (1 - tr) + pht * tr)
        for n in lettres: P = pose_encre(P, CAL[n])
        if t >= T['titre'] - 1e-3: P = pose_encre(P, CAL['sp'])
        if t >= T['tampon'] - 1e-3: P = pose_encre(P, TAMP * .90, np.array([.74, .13, .10], np.float32))
        une.cle, une.P = cle, P
    im = cv2.warpAffine(une.P, M, (W, H), flags=cv2.INTER_AREA if s < .9 else cv2.INTER_CUBIC, borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0)) if s >= 1 else reduit(une.P, M, s)
    # table sombre sous le journal
    m = cv2.warpAffine(np.ones((3720, 2000), np.float32), M, (W, H), flags=cv2.INTER_LINEAR); o = cv2.GaussianBlur(np.roll(m, (14, 10), (0, 1)), (0, 0), 22); fond = TOILE * (1 - .78 * o[..., None]); im = im * m[..., None] + fond * (1 - m[..., None])
    im = im * (vig ** .55)[..., None] * (1 - .14 * tr * (1 - lisse((t - 7.6) / .5))) + (grain(k) * (.030 * (1 - tr) + .010))[..., None]; fl = math.exp(-(t - t0) * 11); return im * (1 - fl) + fl * np.array([1.05, 1.02, .95], np.float32)
une.cle = None; une.P = None
def reduit(P, M, s):
    f = max(1, int(1 / s)); 
    if f > 1: P = reduit.c[1] if reduit.c[0] is P else cv2.resize(P, None, fx=1 / f, fy=1 / f, interpolation=cv2.INTER_AREA); 
    reduit.c = (une.P, P); N = M.copy(); N[:, :2] *= f; N[:, 2] += (f - 1) / 2 * M[:, :2].sum(1); return cv2.warpAffine(P, N, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT)
reduit.c = (None, None)
def image(k):
    t = k / FPS + .001
    if t < 2.05: im = poste(t, k)
    elif t < 7.22: im = plan(t, k)
    else: im = une(t, k)
    if 2.05 <= t < 2.26: q = (t - 2.05) / .21; im = im * q + poste(t, k) * (1 - q) * 1.0 + .10 * (1 - q)
    im = sous_titre(im, t); return np.clip(im * 255 + .5, 0, 255).astype(np.uint8)
if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == 'test':
        ts = [float(v) for v in sys.argv[2:]]; S = []
        for t in ts: S.append(cv2.resize(image(int(round(t * FPS))), (270, 480), interpolation=cv2.INTER_AREA))
        c = 7; L = [np.hstack(S[i:i + c] + [np.zeros_like(S[0])] * (c - len(S[i:i + c]))) for i in range(0, len(S), c)]; cv2.imwrite('test.jpg', cv2.cvtColor(np.vstack(L), cv2.COLOR_RGB2BGR), [1, 84])
    else:
        n = int(FIN * FPS); p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', '14', '-pix_fmt', 'yuv420p', 'maitre.mp4'], stdin=subprocess.PIPE)
        for k in range(n): p.stdin.write(image(k).tobytes())
        p.stdin.close(); p.wait(); print('images', n)
