"""Bas de la pile d'intercalaires (le même pour les trois)."""
import sys; sys.path.insert(0, '/home/claude/papier'); from plat import *; from matiere import *; import intercalaires as I
W, H, F = 390, 66, 6; BAS = [24, 27.2, 30.4]
def masque(rang):
    s = cairo.ImageSurface(cairo.FORMAT_A8, W * F, H * F); c = cairo.Context(s); c.scale(F, F); r = 6; x0, x1, y1 = I.GAU + I.DX[rang], I.DRO + I.DX[rang], BAS[rang]; c.move_to(x0, -40); c.line_to(x1, -40); c.line_to(x1, y1 - r); c.curve_to(x1, y1 - 1.6, x1 - 1.6, y1, x1 - r, y1); c.line_to(x0 + r, y1); c.curve_to(x0 + 1.6, y1, x0, y1 - 1.6, x0, y1 - r); c.close_path(); c.set_source_rgba(1, 1, 1, 1); c.fill(); return np.frombuffer(s.get_data(), np.uint8).reshape(H * F, s.get_stride())[:, :W * F].astype(np.float32) / 255
if __name__ == '__main__':
    P = Plat(W, H, 1.5, 48)
    for g in (2, 1, 0):
        n = nuage(W, H + 40, 70, 420, 31 + g, 1.4)
        P.feuille(f'i{g}', 0, 0, W, H, lambda x, y, g=g, n=n: I.ZZ[g] + .35 * cv2.remap(n, x.astype(np.float32), y.astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT) + (g == 0) * (.0016 * np.maximum(0, x - 330) ** 2 * np.clip(y / 24, 0, 1) + .0008 * np.maximum(0, 60 - x) ** 2 * np.clip(y / 24, 0, 1)), masque(g), pas=1.6)
    np.savez('mat/bas.npz', **{k + '_c': v[0] for k, v in P.lumiere(['sol', 'i2', 'i1', 'i0']).items()})
