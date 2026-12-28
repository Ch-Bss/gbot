"""La planchette de campagne : panneau de fibres, pince en acier à ressort, l'ordre plié en quatre dessous."""
import sys; sys.path.insert(0, '/home/claude/papier'); import plat; from plat import *; from matiere import *; from marques import lisse; import ordre as O
W, H = 390, 520; BX0, BY0, BX1, BY1 = 5, 26, 385, 508; X0, Y0, X1, Y1 = 19, 62, 371, 494; CX = 195; F = 6; PW, PH = 210, 84; QX, QY = CX - PW / 2, 4      # cadre de la pince
def boite(x, y, cx, cy, hx, hy, r): qx, qy = np.abs(x - cx) - hx + r, np.abs(y - cy) - hy + r; return np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)) + np.minimum(np.maximum(qx, qy), 0) - r
def cyl(v, r): return np.sqrt(np.clip(r * r - v * v, 0, None))
def bord_doux(d, r=1.2): t = np.clip(-d / r, 0, 1); return np.sqrt(np.clip(1 - (1 - t) ** 2, 0, 1))      # arête arrondie : 0 au bord, 1 dedans
def pince():
    """hauteur de la pince, vue du dessus, en points ; masque ; creux où la crasse se loge"""
    w, h = PW * F, PH * F; y, x = np.mgrid[0:h, 0:w].astype(np.float32); x, y = (x + .5) / F - PW / 2, (y + .5) / F; z = np.full((h, w), -9., np.float32); cr = np.zeros((h, w), np.float32)
    # embase : longue barre plate, bouts arrondis, mors roulé vers le bas
    d = boite(x, y, 0, 58, 98, 11, 6); e = 3.2 * bord_doux(d, 2.2); e = np.where(d < 0, e + 1.0, -9); mors = np.where(np.abs(x) < 97, 1.6 + cyl(y - 66, 4.6), -9) * 1.0; mors = np.where((np.abs(y - 66) < 4.6) & (np.abs(x) < 97), mors, -9); z = np.maximum(z, np.maximum(e, mors)); cr = np.maximum(cr, .55 * np.exp(-((y - 60.6) / .8) ** 2) * (np.abs(x) < 97))
    # levier : trapèze galbé, nervure emboutie, œillet pour l'accrocher
    t = np.clip((y - 6) / 44, 0, 1); hx = 34 + 25 * t ** 1.5; dl = np.maximum(np.abs(x) - hx, np.maximum(4 - y, y - 51)); q = boite(x / hx * 40, y, 0, 28, 40, 24, 13); dl = np.maximum(dl, q * .9); lev = 9 + 8.5 * np.sin(np.clip((51 - y) / 47, 0, 1) * np.pi * .62) * 1.0; lev = np.where(dl < 0, lev - 2.2 * (1 - bord_doux(dl, 2.4)), -9)
    ner = boite(x / hx * 40, y, 0, 36, 27, 9.5, 5); lev = lev + np.where(dl < 0, 1.1 * lisse(1.2, -1.2, ner), 0); cr = np.maximum(cr, .30 * np.exp(-((ner - 1.4) / .7) ** 2) * (dl < -1)); tr = np.hypot(x, y - 15.5); lev = np.where(tr < 5.2, -9, lev + np.where(dl < 0, 1.0 * np.exp(-((tr - 6.4) / .9) ** 2), 0)); cr = np.maximum(cr, .5 * np.exp(-((tr - 8.2) / .8) ** 2) * (dl < -1)); z = np.where(lev > z, lev, z); cr = np.where(lev > e, cr * (dl < 0), cr)
    # charnière : axe et ressort à spires
    for a, b, spire in ((-52, -30, 1), (30, 52, 1), (-30, 30, 0)):
        m = (x > a) & (x < b) & (np.abs(y - 49) < 4.4); c = 6.5 + cyl(y - 49, 4.4); c = c + (.55 * np.abs(np.cos((x + .25 * (y - 49)) * np.pi / 1.9)) - .4 if spire else 0); z = np.where(m & (c > z), c, z); cr = np.where(m & (c >= z - 1e-3), (.75 * (np.abs(np.cos((x + .25 * (y - 49)) * np.pi / 1.9)) < .3) if spire else 0) + .5 * np.exp(-((np.abs(y - 49) - 4.2) / .5) ** 2), cr)
    for s in (-1, 1):
        r = np.hypot(x - s * 55.5, y - 49); c = 6 + 1.8 * np.sqrt(np.clip(1 - (r / 5.4) ** 2, 0, 1)); m = r < 5.2; z = np.where(m & (c > z), c, z)
        r = np.hypot(x - s * 78, y - 56); c = 3.9 + 1.9 * np.sqrt(np.clip(1 - (r / 4.6) ** 2, 0, 1)); m = r < 4.4; z = np.where(m, np.maximum(z, c), z); cr = np.maximum(cr, .8 * np.exp(-((r - 4.9) / .5) ** 2))
    n = nuage(w, h, 30 * F, 160 * F, 5, 1.2) * .16 + nuage(w, h, 5 * F, 30 * F, 6, .8) * .035; mas = (z > -5).astype(np.float32); return np.where(z > -5, z + n, 0.), mas, np.clip(cr, 0, 1)
def acier(P, cr, mas):
    """même acier que la plaque d'identité, un peu plus lisse"""
    h, w = cr.shape; V = VAR['campagne']; f1, f2, f3 = nuage(w, h, 8 * F, 60 * F, 41, 1), nuage(w, h, 1.2 * F, 8 * F, 42, .6), nuage(w, h, .3 * F, 1.2 * F, 43, .2); s = cairo.ImageSurface(cairo.FORMAT_A8, w, h); c = cairo.Context(s); r = np.random.default_rng(7); c.set_line_cap(1)
    for _ in range(420): a = r.uniform(0, 6.28) if r.uniform() < .5 else r.normal(0, .12); L = r.uniform(4, 34) * F; px, py = r.uniform(0, w), r.uniform(0, h); c.set_source_rgba(1, 1, 1, r.uniform(.1, .8) ** 1.6); c.set_line_width(r.uniform(.6, 1.7)); c.move_to(px, py); c.line_to(px + math.cos(a) * L, py + math.sin(a) * L); c.stroke()
    ray = np.frombuffer(s.get_data(), np.uint8).reshape(h, s.get_stride())[:, :w].astype(np.float32) / 255
    def im(nom, a):
        i = bpy.data.images.new(nom, w, h, float_buffer=True); i.colorspace_settings.name = 'Non-Color'; p = np.ones((h, w, 4), np.float32); p[..., :3] = (a if a.ndim == 3 else a[..., None])[::-1]; i.pixels.foreach_set(p.ravel()); i.update(); return i
    m = bpy.data.materials.new('acier'); m.use_nodes = True; t = m.node_tree; b = t.nodes['Principled BSDF']; L = t.links.new; uv = noeud(t, 'ShaderNodeAttribute', attribute_name='uvm'); tex = lambda i: (lambda n: (L(uv.outputs['Vector'], n.inputs[0]), n)[1])(noeud(t, 'ShaderNodeTexImage', image=i, interpolation='Cubic', extension='EXTEND')).outputs[0]
    sale = np.clip(cr * (.75 + .3 * f2) + .05 * lisse(.9, 2.2, f1 + .4 * f2), 0, 1)[..., None]; col = np.array([.50, .485, .455], np.float32) * (1 - .055 * np.clip(f1, -1, 2) - .025 * f2)[..., None]; col = col * (1 - sale) + np.array([.030, .021, .013], np.float32) * sale; rou = lisse(2.0, 2.8, f1 * .7 + f2 * .9)[..., None] * .4; col = col * (1 - rou) + np.array([.16, .065, .025], np.float32) * rou
    L(tex(im('c', np.clip(col, 0, 1))), b.inputs['Base Color']); L(tex(im('m', np.clip(1 - .9 * sale[..., 0] - .8 * rou[..., 0], 0, 1))), b.inputs['Metallic']); L(tex(im('r', np.clip(.28 + .035 * f1 + .025 * f2 + .10 * ray + .4 * sale[..., 0], .12, .95))), b.inputs['Roughness'])
    bu = noeud(t, 'ShaderNodeBump'); bu.inputs['Strength'].default_value = 1; bu.inputs['Distance'].default_value = 1; L(tex(im('h', .5 - .030 * ray + .004 * f3 + .005 * f2)), bu.inputs['Height']); L(bu.outputs[0], b.inputs['Normal']); L(tex(im('a', mas)), b.inputs['Alpha']); return m
def planche_bois():
    s = cairo.ImageSurface(cairo.FORMAT_A8, W * F, H * F); c = cairo.Context(s); c.scale(F, F); r = 9; a, b, C, D = BX0, BY0, BX1, BY1; c.new_path(); c.arc(a + r, b + r, r, math.pi, 1.5 * math.pi); c.arc(C - r, b + r, r, 1.5 * math.pi, 2 * math.pi); c.arc(C - r, D - r, r, 0, .5 * math.pi); c.arc(a + r, D - r, r, .5 * math.pi, math.pi); c.close_path(); c.set_source_rgba(1, 1, 1, 1); c.fill(); return np.frombuffer(s.get_data(), np.uint8).reshape(H * F, s.get_stride())[:, :W * F].astype(np.float32) / 255
if __name__ == '__main__':
    P = Plat(W, H, 1.5, 48); b1 = O.bosse(3, .6, W, H); P.feuille('bois', 0, 0, W, H, lambda x, y: 5 + 0 * x, planche_bois(), pas=8, refl=.35)
    def zf(x, y):
        z = 6.4 + b1(x, y) + 3.2 * np.exp(-np.abs(y - 282) / 26) + 2.1 * np.exp(-np.abs(x - 196) / 22) + O.coin(x, y, X1, Y1, .77, .64, -48, .0060) + O.coin(x, y, X0, Y1, -.7, .7, -32, .0032); p = np.exp(-((x - CX) / 120) ** 4 - (np.maximum(y - 70, 0) / 16) ** 2); return np.maximum(z * (1 - p) + 5.6 * p, 5.5)
    P.feuille('ordre', X0, Y0, X1, Y1, zf, tourne=-.35); z, mas, cr = pince(); Z = cv2.GaussianBlur(z, (0, 0), 1.0).astype(np.float32)
    o = P.feuille('pince', QX, QY, QX + PW, QY + PH, lambda x, y: 6 + cv2.remap(Z, ((x - QX) * F - .5).astype(np.float32), ((y - QY) * F - .5).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE), pas=.34); m = acier(P, cr, mas); o.data.materials.clear(); o.data.materials.append(m)
    if len(sys.argv) > 1: M = P.metaux(['pince'], 2, 32); np.savez('mat/planchette_essai.npz', metal=M); sys.exit()
    R = P.lumiere(['sol', 'bois', 'ordre']); M = P.metaux(['pince'], 3, 96); np.savez('mat/planchette.npz', **{k + '_c': v[0] for k, v in R.items()}, metal=M)
