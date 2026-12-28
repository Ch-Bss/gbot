"""Matières : cartons et papiers vieillis, calculés. Unité : pixel de texture (3 par point d'écran, sauf mention). Tout est périodique, donc raccordable."""
import numpy as np, cv2, math, cairocffi as cairo
def srgb(l): l = np.clip(l, 0, 1); return np.where(l <= .0031308, l * 12.92, 1.055 * l ** (1 / 2.4) - .055)
def lin(s): s = np.asarray(s, np.float32); return np.where(s <= .04045, s / 12.92, ((s + .055) / 1.055) ** 2.4)
def hexa(h): h = h.lstrip('#'); return np.array([int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)], np.float32)
def nuage(w, h, bas, haut, graine, pente=1., etire=1.):
    """bruit périodique dont les motifs mesurent de bas à haut pixels ; etire > 1 : motifs allongés dans le sens horizontal ; moyenne 0, écart type 1"""
    r = np.random.default_rng(graine); f = np.fft.rfft2(r.normal(size=(h, w)).astype(np.float32)); fy = np.fft.fftfreq(h)[:, None]; fx = np.fft.rfftfreq(w)[None] * etire; k = np.hypot(fx, fy); k[0, 0] = 1
    g = np.exp(-(k * bas) ** 2 * 1.2) * (1 - np.exp(-(k * haut) ** 2 * 1.2)) / k ** pente; g[0, 0] = 0; a = np.fft.irfft2(f * g, s=(h, w)).astype(np.float32); return (a - a.mean()) / a.std()
def fibres(w, h, n, long, larg, op, graine, sens=None, courbe=.18):
    s = cairo.ImageSurface(cairo.FORMAT_A8, w, h); c = cairo.Context(s); c.set_line_cap(cairo.LINE_CAP_ROUND); r = np.random.default_rng(graine)
    for _ in range(n):
        L = r.uniform(*long) if long[1] < 3 * long[0] else long[0] * (long[1] / long[0]) ** r.uniform(); a = r.uniform(0, math.pi) if sens is None else r.normal(sens, .5); x, y = r.uniform(0, w), r.uniform(0, h); dx, dy = math.cos(a) * L, math.sin(a) * L; k1, k2 = r.normal(size=2) * courbe * L
        c.set_line_width(r.uniform(*larg)); c.set_source_rgba(1, 1, 1, r.uniform(*op))
        for ox in {0, -w if x + abs(dx) > w - 4 else 0, w if x - abs(dx) < 4 else 0}:
            for oy in {0, -h if y + abs(dy) > h - 4 else 0, h if y - abs(dy) < 4 else 0}:
                X, Y = x + ox, y + oy; c.move_to(X, Y); c.curve_to(X + dx * .33 - math.sin(a) * k1, Y + dy * .33 + math.cos(a) * k1, X + dx * .66 - math.sin(a) * k2, Y + dy * .66 + math.cos(a) * k2, X + dx, Y + dy); c.stroke()
    return np.frombuffer(s.get_data(), np.uint8).reshape(h, s.get_stride())[:, :w].astype(np.float32) / 255
def relief(z, force, az=128):
    """ombrage d'un relief éclairé en lumière rasante depuis le haut à gauche"""
    zx = (np.roll(z, -1, 1) - np.roll(z, 1, 1)) / 2; zy = (np.roll(z, -1, 0) - np.roll(z, 1, 0)) / 2; a = math.radians(az); return 1 + force * -(zx * math.cos(a) - zy * math.sin(a))
def carton(w, h, couleur, graine=1, fib=1., tache=1., grain=1., buches=1., vif=1.):
    """carton de chemise : pâte nuageuse, fibres claires et foncées, bûchettes. Renvoie des sRGB 0-1 et le relief."""
    S = w * h / (1170 * 2400); base = lin(hexa(couleur)); g = graine * 100
    gros = nuage(w, h, 90, 700, g + 1, 1.2); moy = nuage(w, h, 14, 90, g + 2, .8); fin = nuage(w, h, 2.2, 14, g + 3, .5); bru = nuage(w, h, .8, 3, g + 4, 0)
    fs = fibres(w, h, int(9000 * S * fib), (8, 46), (.6, 1.3), (.10, .42), g + 5); fc = fibres(w, h, int(11000 * S * fib), (8, 60), (.6, 1.5), (.10, .45), g + 6); b1 = fibres(w, h, int(420 * S * buches), (3, 15), (.9, 2.3), (.25, .8), g + 7, courbe=.06); b2 = fibres(w, h, int(1500 * S * buches), (1.2, 4), (.8, 1.7), (.2, .7), g + 8, courbe=0)
    z = .55 * fin + .5 * bru + 2.2 * fc + 1.3 * fs + .8 * moy; e = relief(cv2.GaussianBlur(z, (0, 0), .6), .034 * grain * vif)
    l = (1 + .016 * tache * gros + .010 * moy + .018 * vif * fin + .020 * vif * bru * grain) * e; c = base[None, None] * l[..., None]
    brun = lambda m, k: 1 - m[..., None] * k * np.array([.62, .82, 1.], np.float32)      # une fibre foncée est brune : elle retient surtout le bleu
    c = c * brun(fs, .36 * vif) * brun(b1, .66) * brun(b2, .50) * (1 + .17 * vif * fc)[..., None]
    jaune = .012 * tache * nuage(w, h, 60, 500, g + 9, 1.1); c = c * (1 + jaune[..., None] * np.array([.25, -.05, -1.1], np.float32)); return srgb(c).astype(np.float32), z
def ecrit(p, a, q=None):
    a = np.clip(np.asarray(a) * 255 + .5, 0, 255).astype(np.uint8); b = a[..., ::-1] if a.shape[-1] == 3 else a[..., [2, 1, 0, 3]] if a.ndim == 3 else a
    cv2.imwrite(p, b, [cv2.IMWRITE_WEBP_QUALITY, q] if q else [])
