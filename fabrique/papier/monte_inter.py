from monte import *; from textes import textes; import intercalaires as I
W, H = I.W, I.H; w, h = W * E, H * E; NOMS = ['VOCABULAIRE', 'GRAMMAIRE', 'CONJUGAISON']
COUL = {'jour': ['#B3B58D', '#D8BD84', '#D5AB8C'], 'nuit': ['#2C301F', '#3A2F1A', '#3A271E']}; FOND = {'jour': '#DFCFAA', 'nuit': '#1B1912'}
def etiquette(larg, haut, texte, graine=1, nuit=False, f=6):
    """étiquette gommée à liseré rouge, coins coupés, titre tapé à la machine"""
    m = 5; w0, h0 = int((larg + 2 * m) * f), int((haut + 2 * m) * f); s = cairo.ImageSurface(cairo.FORMAT_A8, w0, h0)
    def trait(ret, ep, cou=3.6):
        c = cairo.Context(s); c.set_operator(cairo.OPERATOR_CLEAR); c.paint(); c.set_operator(cairo.OPERATOR_OVER); c.scale(f, f); c.translate(m, m); a, b, C, D, k = ret, ret, larg - ret, haut - ret, max(cou - ret * .59, .4); c.move_to(a + k, b); [c.line_to(*p) for p in ((C - k, b), (C, b + k), (C, D - k), (C - k, D), (a + k, D), (a, D - k), (a, b + k))]; c.close_path()
        c.set_source_rgba(1, 1, 1, 1); c.fill() if ep is None else (c.set_line_width(ep), c.stroke()); return np.frombuffer(s.get_data(), np.uint8).reshape(h0, s.get_stride())[:, :w0].astype(np.float32) / 255
    M = trait(0, None); us = nuage(w0, h0, 5, 40, graine + 60, .6); us2 = nuage(w0, h0, 1.5, 6, graine + 61, .3); usure = np.clip(.90 + .10 * us + .06 * us2, .35, 1); L1, L2 = trait(2.5, 1.25), trait(4.3, .42)
    pap = papier(w0, h0, '#EFE4CB' if not nuit else '#2A261C', graine + 3, fib=.5, buches=.05, tache=1.4); rouge = hexa('#A33A2F') if not nuit else hexa('#B4594C'); c = sur(pap, rouge, np.clip((L1 + L2) * usure, 0, 1) * .9)
    b = cv2.GaussianBlur(M, (0, 0), 1.1 * f); c = c * (1 - (.16 if not nuit else .10) * lisse(1, .55, b)[..., None] * np.array([.7, 1, 1.6]) * M[..., None])
    t = texte; th, tw = t.shape; q = np.zeros((h0, w0), np.float32); yy, xx = (h0 - th) // 2 + int(.4 * f), (w0 - tw) // 2; q[max(yy, 0):yy + th, max(xx, 0):xx + tw] = t[max(-yy, 0):, max(-xx, 0):][:h0 - max(yy, 0), :w0 - max(xx, 0)]
    q = cv2.warpAffine(q, cv2.getRotationMatrix2D((w0 / 2, h0 / 2), (-.35, .25, -.15)[graine % 3], 1), (w0, h0)); q = cv2.GaussianBlur(q, (0, 0), .06 * f) * np.clip(.93 + .10 * us + .10 * us2, .45, 1); c = sur(c, hexa('#24201C') if not nuit else hexa('#EDE5CF'), np.clip(q * (.96 if not nuit else .92), 0, 1)); return c, M
def pose6(fond, c, M, x, y, tourne, f=6):
    """pose l'étiquette (6 px/pt) sur le fond (3 px/pt), avec le petit relief d'un papier collé"""
    h0, w0 = M.shape; T = cv2.getRotationMatrix2D((w0 / 2, h0 / 2), tourne, E / f); T[0, 2] += x * E - w0 / 2; T[1, 2] += y * E - h0 / 2; g = lambda a: cv2.warpAffine(a, T, (fond.shape[1], fond.shape[0]), flags=cv2.INTER_AREA)
    c2, M2 = cv2.GaussianBlur(c * M[..., None], (0, 0), 1), cv2.GaussianBlur(M, (0, 0), 1); C, A = g(c2), g(M2); o = np.roll(cv2.GaussianBlur(A, (0, 0), 1.5), (2, 2), (0, 1)); fond = fond * (1 - .34 * np.clip(o - A, 0, 1)[..., None]); hl = np.clip(A - np.roll(A, (1, 1), (0, 1)), 0, 1); return fond * (1 - A[..., None]) + np.clip(C + .05 * hl[..., None], 0, 1)
from feuilles import vide, pose_a, ombre, bords
TH = 1200      # le carton se répète tous les 400 points
def grime(d, n, onglet=None): s = .085 * np.exp(-d / 6.5) * np.clip(1 + .45 * n, 0, 2); return s if onglet is None else s + .06 * onglet * np.clip(1 + .55 * n, 0, 2)
def tranche(p, d, mode): return p + (.075 if mode == 'jour' else .05) * np.exp(-((d - .35) / .34) ** 2)[..., None]
TEX = {}
def tex(k, mode):
    if (k, mode) not in TEX: TEX[k, mode] = papier(w, TH, COUL[mode][k], 20 + k, buches=1.2, tache=1.1)
    return TEX[k, mode]
def pile(noms, L, mode, h, masques, dec, etiq=None):
    """empile les cartons : L(nom) lumière, masques[nom] = (masque, couleur) ; dec : décalage vertical du grain"""
    nuit = mode == 'nuit'; C, A = vide(w, h); o = ombre(L('sol'), 1. if not nuit else 1.3); y, x = np.mgrid[0:h, 0:w]; o = o * np.clip(np.minimum(x, w - 1 - x) / (7. * E), 0, 1); C, A = pose_a(C, A, np.broadcast_to(np.array([.10, .07, .035], np.float32) * (not nuit), C.shape), o)
    for nom in noms:
        m, k, ong = masques[nom]; d = cv2.distanceTransform(np.pad((m > .5).astype(np.uint8), ((60, 60), (0, 0)), 'edge'), cv2.DIST_L2, 5)[60:-60] / E; n = nuage(w, max(h, 300), 40, 420, 60 + k, 1.1)[:h] + .25 * nuage(w, max(h, 300), 2, 12, 61 + k, .3)[:h]; p = np.take(tex(k, mode), (np.arange(h) + dec) % TH, 0); p = tranche(p * (1 - grime(d, n, ong)[..., None] * np.array([.75, 1, 1.45])), d, mode)
        if etiq and nom in etiq: p = etiq[nom](p)
        C, A = pose_a(C, A, np.clip(eclaire(np.clip(p, 0, 1), 1 + (L(nom) - 1) * (1.15 if not nuit else 1.4)), 0, 1), m)
    return np.concatenate([C / np.maximum(A[..., None], 1e-4), A[..., None]], -1)
def jeu(ouvert, mode, D, B, T):
    """haut, corps répété et bas pour un dossier ouvert"""
    O = I.ordre(ouvert); y = np.mgrid[0:h, 0:w][0] / E; prof = {q: D[f'{ouvert}_{q}_c'][-46:-10].mean(0, keepdims=True) for q in ('sol', 'i2', 'i1', 'i0')}; f = lisse(150, 205, y)[..., None]
    def L(q): return grand(D[f'{ouvert}_{q}_c'], w, h) * (1 - f) + grand(np.repeat(prof[q], 2, 0), w, h) * f
    mk = {f'i{r}': (cv2.resize(I.masque(k, r)[:I.H * I.F], (w, h), interpolation=cv2.INTER_AREA), k, lisse(I.HAUT[r] + 8, I.HAUT[r] - 36, y)) for r, k in enumerate(O)}; et = {}
    for r, k in enumerate(O): c, M = etiquette(103, 26, T[k], k, mode == 'nuit'); xm = I.GAU + (I.DRO - I.GAU) * (k + .5) / 3 + I.DX[r]; et[f'i{r}'] = (lambda p, c=c, M=M, xm=xm, r=r, k=k: pose6(p, c, M, xm, I.HAUT[r] - 20.5, (.7, -.5, .35)[k]))
    haut = pile(('i2', 'i1', 'i0'), L, mode, h, mk, 0, et); mc = {q: (np.repeat(v[0][-90:-89], TH, 0), v[1], None) for q, v in mk.items()}; corps = pile(('i2', 'i1', 'i0'), lambda q: grand(np.repeat(prof[q], 2, 0), w, TH), mode, TH, mc, h)
    import bas as Z; hb = Z.H * E; mb = {f'i{r}': (cv2.resize(Z.masque(r), (w, hb), interpolation=cv2.INTER_AREA), k, None) for r, k in enumerate(O)}; fb = lisse(0, 14, np.mgrid[0:hb, 0:w][0] / E)[..., None]; b = pile(('i2', 'i1', 'i0'), lambda q: grand(np.repeat(prof[q], 2, 0), w, hb) * (1 - fb) + grand(B[q + '_c'], w, hb) * fb, mode, hb, mb, 0); yb = np.mgrid[0:hb, 0:w][0]; b[..., 3] *= np.clip((hb - 1 - yb) / (8. * E), 0, 1); return haut, corps, b
if __name__ == '__main__':
    from petits import ex; import sys
    D, B = charge('mat/intercalaires.npz'), charge('mat/bas.npz'); T = textes([(t, 'M', 13.2, 'letter-spacing:-.1px') for t in NOMS]); V = []
    for mode in ('jour', 'nuit'):
        L = []
        for o in (0, 1, 2):
            a, c, b = jeu(o, mode, D, B, T); n = 'vgc'[o] + ('' if mode == 'jour' else '-nuit'); ex('haut-' + n, a, 90, 1, 94); ex('corps-' + n, c, 92, 2 / 3, 94); ex('bas-' + n, b, 88, 2 / 3, 94); L.append(np.concatenate([a, c[:240], b], 0))
        im = np.concatenate(L, 1); f = np.tile(papier(w, im.shape[0], FOND[mode], 1), (1, 3, 1)); V.append(f * (1 - im[..., 3:]) + im[..., :3] * im[..., 3:])
    ecrit('mat/vue_inter.png', cv2.resize(np.concatenate(V, 0), None, fx=.6, fy=.6, interpolation=cv2.INTER_AREA))
