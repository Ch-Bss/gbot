"""Les trois intercalaires : lumière du haut (onglets) pour chaque dossier ouvert, puis du bas."""
import sys; sys.path.insert(0, '/home/claude/papier'); from plat import *; from matiere import *; from marques import lisse
W, H = 390, 210; GAU, DRO = 9, 381; HAUT = [50, 46.6, 43.2]; DX = [0, 2.6, -2.2]; ROT = [0, .22, -.28]; ZZ = [6.2, 3.8, 1.7]; F = 6
def trace(c, k, x0, x1, yh, bas, ht=42, dt=54, db=60, r=8, rp=7, rc=5):
    """contour d'un intercalaire dont l'onglet est à la place k (0, 1, 2)"""
    m = x0 + (x1 - x0) * (k + .5) / 3; a, b, A, B, yt = m - db, m + db, m - dt, m + dt, yh - ht
    c.new_path()
    if k == 0: a = x0; c.move_to(x0, bas); c.line_to(x0, yh - ht + 12); c.curve_to(x0 + .2, yt + 3, x0 + 3, yt, x0 + r + 1, yt)
    else: c.move_to(x0, bas); c.line_to(x0, yh + rc); c.curve_to(x0, yh + 1.5, x0 + 1.5, yh, x0 + rc, yh); c.line_to(a - rp, yh); c.curve_to(a - 1, yh, a + .6, yh - 2, a + 1.6, yh - rp); c.line_to(A - 1.2, yt + r); c.curve_to(A, yt + 2, A + 2, yt, A + r, yt)
    if k == 2: c.line_to(x1 - r - 1, yt); c.curve_to(x1 - 3, yt, x1 - .2, yt + 3, x1, yt + 12); c.line_to(x1, bas)
    else: c.line_to(B - r, yt); c.curve_to(B - 2, yt, B, yt + 2, B + 1.2, yt + r); c.line_to(b - 1.6, yh - rp); c.curve_to(b - .6, yh - 2, b + 1, yh, b + rp, yh); c.line_to(x1 - rc, yh); c.curve_to(x1 - 1.5, yh, x1, yh + 1.5, x1, yh + rc); c.line_to(x1, bas)
    c.close_path()
def masque(k, rang, w=W, h=H + 40, f=F):
    s = cairo.ImageSurface(cairo.FORMAT_A8, w * f, h * f); c = cairo.Context(s); c.scale(f, f); c.translate(W / 2, 120); c.rotate(math.radians(ROT[rang])); c.translate(-W / 2 + DX[rang], -120); trace(c, k, GAU, DRO, HAUT[rang], h + 60); c.set_source_rgba(1, 1, 1, 1); c.fill(); return np.frombuffer(s.get_data(), np.uint8).reshape(h * f, s.get_stride())[:, :w * f].astype(np.float32) / 255
def ordre(ouvert): return [ouvert] + [k for k in (0, 1, 2) if k != ouvert]
if __name__ == '__main__':
    R = {}
    for ouvert in (0, 1, 2):
        P = Plat(W, H, 1.5, 48)
        for rang, k in reversed(list(enumerate(ordre(ouvert)))):
            n = nuage(W, H + 40, 70, 420, 11 + k, 1.4); xm = GAU + (DRO - GAU) * (k + .5) / 3
            def z(x, y, rang=rang, n=n, xm=xm, k=k):
                b = cv2.remap(n, x.astype(np.float32), y.astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT); t = np.clip((HAUT[rang] - y) / 42, 0, 1.2); g = np.exp(-((x - xm) / 62) ** 4)
                return ZZ[rang] + .38 * b + g * t ** 2 * (3.2, 2.2, 2.6)[k] - g * .45 * np.exp(-((y - HAUT[rang] + 2) / 9) ** 2) + np.maximum(0, x - 340) ** 2 * .0009 * (rang == 0) + .0012 * np.maximum(0, 40 - x) ** 2 * (rang == 0)
            P.feuille(f'i{rang}', 0, 0, W, H + 40, z, masque(k, rang)[:, :], pas=1.6)
        for q, v in P.lumiere(['sol', 'i2', 'i1', 'i0']).items(): R[f'{ouvert}_{q}_c'], R[f'{ouvert}_{q}_a'] = v
    np.savez('/home/claude/papier/mat/intercalaires.npz', **R)
