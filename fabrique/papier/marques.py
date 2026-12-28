"""Marques d'un dossier qui a vécu : tasse, encre, rouille de trombone, pli, empreinte. Chaque marque est une image RVBA à poser sur n'importe quel papier."""
import sys; sys.path.insert(0, '/home/claude/papier'); from matiere import *
E = 3
def cercle1(n, bas, haut, graine):      # bruit périodique le long d'un cercle
    r = np.random.default_rng(graine); t = np.linspace(0, 2 * np.pi, n, endpoint=False); a = sum(r.normal() / k ** .7 * np.cos(k * t + r.uniform(0, 6.28)) for k in range(bas, haut + 1)); return (a - a.mean()) / a.std()
def lisse(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def tasse(R=78, graine=1, cote=200):
    """fond de tasse mouillé : l'eau s'évapore plus vite aux bords, le café s'y dépose ; d'où un liseré sombre des deux côtés, irrégulier, interrompu"""
    n = cote * E; y, x = np.mgrid[0:n, 0:n].astype(np.float32); d1, d2 = nuage(n, n, 6, 40, graine + 50, .6), nuage(n, n, 1.2, 6, graine + 51, .3); out = np.zeros((n, n), np.float32)
    def anneau(cx, cy, R, larg, force, g, trou):
        dx, dy = (x - cx * E) / E, (y - cy * E) / E; an = np.arctan2(dy, dx); q = ((an + np.pi) / (2 * np.pi) * 4096).astype(int) % 4096; N = 4096
        r = np.hypot(dx, dy * 1.012) + .22 * d1 + .10 * d2 - .55 * cercle1(N, 1, 4, g)[q]; w = np.clip(larg * (1 + .55 * cercle1(N, 1, 7, g + 1)), .7, 9)[q]; pr = lisse(-trou, .9 - trou, cercle1(N, 1, 5, g + 2) + .35 * cercle1(N, 6, 22, g + 3))[q]
        ext = R - r; dedans = lisse(-.25, .3, ext) * (1 - lisse(-.5, .7, ext - w)); bord = np.exp(-((ext - .45) / .55) ** 2) + .55 * np.exp(-((ext - w + .3) / .8) ** 2) * lisse(1.2, 2.6, w)
        return force * pr * (.30 * dedans * (1 + .25 * d1) + .72 * bord * np.clip(1 + .35 * d1 + .2 * d2, .2, 2))
    c = cote / 2; out = np.maximum(out, anneau(c, c, R, 3.4, 1, graine, .55)); out = out + .55 * anneau(c + 5.2, c - 3.4, R - .6, 2.0, .8, graine + 20, -.75)
    r0 = np.hypot((x / E - c), (y / E - c)); out += .020 * lisse(R + .5, R - 14, r0) * (1 + .25 * d1)                                       # voile très léger dans le rond
    rg = np.random.default_rng(graine + 9)
    for _ in range(11):                                                                                                      # éclaboussures : petites taches au bord marqué
        a = rg.normal(.9, .55); D = R + rg.exponential(7) + 2; rr = rg.uniform(.5, 1.0) if _ else 2.7; px, py = c + D * math.cos(a), c + D * math.sin(a); q = np.hypot(x / E - px, (y / E - py) * rg.uniform(.85, 1.15)) + .12 * d1; out = np.maximum(out, .35 * lisse(rr + .2, rr - .2, q) + .6 * np.exp(-((q - rr + .25) / .28) ** 2))
    out = cv2.GaussianBlur(np.clip(out, 0, 1.4), (0, 0), .7); T = np.exp(-out[..., None] * np.array([.52, 1.02, 1.95], np.float32)); return multiplie(T)
def multiplie(T):
    """transmission par couleur -> image à poser normalement : donne le même résultat sur un papier clair"""
    al = 1 - T.min(-1); al = np.clip(al, 0, 1); P = np.array([.80, .70, .50], np.float32); C = (P * T - P * (1 - al[..., None])) / np.maximum(al[..., None], 1e-3); return np.concatenate([np.clip(C, 0, 1), al[..., None]], -1).astype(np.float32)
def encre(cote=70, graine=3, R=6.2, gouttes=16, dire=(1, .4)):
    """goutte de stylo-plume tombée de haut : bord festonné, couronne de petites gouttes, encre plus dense où elle a séché en dernier"""
    n = cote * E; y, x = np.mgrid[0:n, 0:n].astype(np.float32) / E; rg = np.random.default_rng(graine); d1, d2 = nuage(n, n, 5, 26, graine + 50, .5), nuage(n, n, 1, 4, graine + 51, .2); m = np.zeros((n, n), np.float32); dens = np.zeros((n, n), np.float32); c = cote / 2
    def goutte(px, py, r, fest, g, al=1., ang=0.):
        nonlocal m, dens
        dx, dy = x - px, y - py; u, v = dx * math.cos(ang) + dy * math.sin(ang), -dx * math.sin(ang) + dy * math.cos(ang); u /= al; q = ((np.arctan2(v, u) + np.pi) / (2 * np.pi) * 2048).astype(int) % 2048; pr = cercle1(2048, 5, 17, g)[q]; rr = r * (1 + fest * np.where(pr > .4, (pr - .4) * 1.2, pr * .25)); D = np.hypot(u, v) + min(.05, r * .025) * d1 + min(.05, r * .02) * d2; k = lisse(.22, -.22, D - rr); m = np.maximum(m, k); dens = np.maximum(dens, k * (.90 + .10 * np.exp(-((D - rr + .45) / .5) ** 2) - .10 * lisse(rr, 0, D) * (1 + .5 * d1)))
    goutte(c, c, R, .11, graine)
    for i in range(gouttes):
        a = math.atan2(dire[1], dire[0]) + rg.normal() * 1.25; D = R + 1.5 + rg.exponential(R * .95); r = R * .17 * rg.uniform(.35, 1.25) * math.exp(-(D - R) / (R * 7)); goutte(c + D * math.cos(a), c + D * math.sin(a), max(r, .32), .04, graine + 10 + i, 1 + rg.uniform(0, .9), a)
    halo = cv2.GaussianBlur(m, (0, 0), 2.2) * (1 - m) * .10; al = np.clip(dens * .95 + halo, 0, 1); col = np.array([.060, .085, .165], np.float32) * (1 + .45 * (1 - dens[..., None])) ; return np.concatenate([np.broadcast_to(col, (n, n, 3)) * np.where(dens[..., None] > .02, 1, 1.0), al[..., None]], -1).astype(np.float32)
def chemin_trombone(L=66, l=15, n=40):
    """trombone « Gem », vertical, sommet en haut : brin libre, grande boucle en bas, remontée, demi-tour du sommet, petite boucle, second brin libre. Renvoie les points et, pour chacun, 1 devant la feuille, 0 derrière"""
    R1, R2, R3 = l / 2, l / 2 - .95, l / 2 - 2.0; P = []; D = []
    arc = lambda cx, cy, r, a0, a1: [(cx + r * math.cos(a), cy + r * math.sin(a)) for a in np.linspace(a0, a1, n)]; brin = lambda x, y0, y1: [(x, y) for y in np.linspace(y0, y1, n)]
    def ajoute(Q, d): P.extend(Q); D.extend(d if hasattr(d, '__len__') else [d] * len(Q))
    ajoute(brin(-R1, L * .30, L - R1), 1); ajoute(arc(0, L - R1, R1, math.pi, 0), 1); ajoute(brin(R1, L - R1, R2 + 1), 1); xg = R1 - 2 * R2; ajoute(arc(R1 - R2, R2, R2, 0, -math.pi), np.linspace(1, 0, n)); ajoute(brin(xg, R2, L * .80 - R3), 0); ajoute(arc(xg + R3, L * .80 - R3, R3, math.pi, 0), 0); ajoute(brin(xg + 2 * R3, L * .80 - R3, L * .26), 0); return np.array(P), np.array(D)
def rouille(graine=5, L=66, l=15, cote=(40, 86)):
    """ombre de rouille laissée par un trombone oublié"""
    w, h = cote[0] * E, cote[1] * E; s = cairo.ImageSurface(cairo.FORMAT_A8, w, h); c = cairo.Context(s); c.set_line_cap(1); c.set_line_join(1); c.scale(E, E); c.translate(cote[0] / 2, (cote[1] - L) / 2); P, _ = chemin_trombone(L, l); c.move_to(*P[0]); [c.line_to(*p) for p in P[1:]]; c.set_line_width(1.5); c.set_source_rgba(1, 1, 1, 1); c.stroke()
    a = np.frombuffer(s.get_data(), np.uint8).reshape(h, s.get_stride())[:, :w].astype(np.float32) / 255; n1, n2 = nuage(w, h, 8, 60, graine, .8), nuage(w, h, 1.2, 8, graine + 1, .4); net = cv2.GaussianBlur(a, (0, 0), 1.5) * lisse(-1.3, 1.2, n1 + .15 * n2); hal = cv2.GaussianBlur(a, (0, 0), 6) * (1 + .5 * n1); D = np.clip(.95 * net * (1 + .16 * n2) + .45 * hal, 0, 2); return multiplie(np.exp(-D[..., None] * np.array([.42, .95, 1.75], np.float32)))
def empreinte(cote=(30, 40), graine=4, periode=1.45):
    """empreinte de pouce : crêtes obtenues en filtrant un bruit le long d'un champ d'orientation (boucle)"""
    w, h = cote[0] * E, cote[1] * E; y, x = np.mgrid[0:h, 0:w].astype(np.float32); cx, cy = w * .52, h * .47; an = .5 * (np.arctan2(y - cy + 2, x - cx) - np.arctan2(y - cy - 30, x - cx + 9)) + math.pi / 2 + .12 * np.sin(y / h * 3); a = np.random.default_rng(graine).normal(size=(h, w)).astype(np.float32); per = periode * E; K = []; NA = 24
    for k in range(NA):
        t = math.pi * k / NA; yy, xx = np.mgrid[-10:11, -10:11].astype(np.float32); u = -xx * math.sin(t) + yy * math.cos(t); g = np.exp(-(xx ** 2 + yy ** 2) / (2 * 3.4 ** 2)) * np.cos(2 * math.pi * u / per); K.append(g - g.mean())
    idx = np.round((an % math.pi) / math.pi * NA).astype(int) % NA
    for _ in range(14):
        L = np.stack([cv2.filter2D(a, -1, k) for k in K]); a = np.take_along_axis(L, idx[None], 0)[0]; a = np.tanh(a / (a.std() + 1e-6) * 1.5)
    n = nuage(w, h, 5, 50, graine + 7, .8); n2 = nuage(w, h, 1, 4, graine + 8, .2); q = np.hypot((x - w / 2) / (w * .40), (y - h / 2) / (h * .43)); m = lisse(1.06, .74, q + .07 * n) * np.clip(.78 + .30 * n, .1, 1.1); c = lisse(-.15, .55, a + .25 * n2) * m; al = np.clip(c * .62, 0, 1); return np.concatenate([np.broadcast_to(np.array([.10, .12, .19], np.float32), (h, w, 3)), al[..., None]], -1).astype(np.float32)
def pose(fond, im, x, y, op=1., tourne=0., ech=1.):
    """pose une marque, son centre en (x, y) points"""
    h, w = im.shape[:2]; pm = im.copy(); pm[..., :3] *= pm[..., 3:]; M = cv2.getRotationMatrix2D((w / 2, h / 2), tourne, ech); M[0, 2] += x * E - w / 2; M[1, 2] += y * E - h / 2; o = cv2.warpAffine(pm, M, (fond.shape[1], fond.shape[0]), flags=cv2.INTER_CUBIC); return fond * (1 - op * o[..., 3:]) + op * o[..., :3]
if __name__ == '__main__':
    a, _ = carton(1170, 1500, '#DFCFAA', 1); a = pose(a, tasse(), 275, 120, .9, 20); a = pose(a, encre(), 70, 110); a = pose(a, encre(40, 8, 2.6, 9, (-1, .6)), 110, 175); a = pose(a, rouille(), 60, 280, .9, -8); a = pose(a, empreinte(), 170, 290, .8, 15); a = pose(a, tasse(78, 31), 270, 380, .55, 140); a = pose(a, encre(90, 21, 9, 26, (.3, 1)), 80, 430); ecrit('/home/claude/papier/mat/essai_marques.png', a)
