"""Assemble les passes : objets (couleur, alpha) et ombre portée -> PNG transparent, puis aperçus sur le papier de l'application."""
import os; os.environ['OPENCV_IO_ENABLE_OPENEXR'] = '1'
import cv2, numpy as np, sys
import OpenEXR
def lit(f):
    c = OpenEXR.File(f).parts[0].channels; k = next(iter(c)); p = c[k].pixels
    return p.astype(np.float32) if p.ndim == 3 else np.stack([c[n].pixels for n in 'RGBA' if n in c], -1).astype(np.float32)
def srgb(x): x = np.clip(x, 0, 1); return np.where(x <= .0031308, 12.92 * x, 1.055 * x ** (1 / 2.4) - .055)
def ton(rgb, expo, blanc=3.2, gamma=1.):   # hautes lumières adoucies, sans virer
    l = np.maximum((rgb * [.2126, .7152, .0722]).sum(-1, keepdims=True) * expo, 1e-6); m = l * (1 + l / blanc ** 2) / (1 + l * .92); r = m / l; c = rgb * expo * r; return c ** gamma
def passe(base, expo=1.35, ombre=1.0, gamma=1., blanc=3.2):
    o = lit(base + '_objets.exr'); ob = base if os.path.exists(base + '_ombre.exr') else os.environ['OMBRE']; s = lit(ob + '_ombre.exr')[..., :3].mean(-1); hs = round(s.shape[0] * o.shape[1] / s.shape[1]); s = cv2.resize(s, (o.shape[1], hs), interpolation=cv2.INTER_CUBIC) if s.shape != (hs, o.shape[1]) else s; o = np.concatenate([o, np.zeros((max(0, hs - o.shape[0]), *o.shape[1:]), o.dtype)])[:hs]; p = lit(ob + '_papier.exr')[..., :3].mean(-1); p = cv2.resize(cv2.GaussianBlur(p, (0, 0), 6), (s.shape[1], s.shape[0]), interpolation=cv2.INTER_CUBIC)
    a = np.clip(o[..., 3:4], 0, 1); c = o[..., :3] / np.maximum(a, 1e-4); c = srgb(ton(np.maximum(c, 0), expo, blanc, gamma)); f = np.clip(s / np.maximum(p, 1e-5), 0, 1)[..., None]; f = f ** (1 / 2.2) if ombre else np.ones_like(f); f = 1 - (1 - f) * ombre
    b = np.minimum(1, np.minimum.reduce([np.arange(f.shape[1])[None, :, None] / (.05 * f.shape[1]) * np.ones_like(f), (f.shape[1] - 1 - np.arange(f.shape[1]))[None, :, None] / (.05 * f.shape[1]) * np.ones_like(f), np.arange(f.shape[0])[:, None, None] / (.05 * f.shape[0]) * np.ones_like(f), (f.shape[0] - 1 - np.arange(f.shape[0]))[:, None, None] / (.05 * f.shape[0]) * np.ones_like(f)])); f = 1 - (1 - f) * b      # l'ombre s'éteint avant le bord de l'image
    sa = 1 - f; A = a + sa * (1 - a); teinte = np.array([.10, .075, .04]); C = (c * a + teinte * sa * (1 - a)) / np.maximum(A, 1e-5); return np.concatenate([C, A], -1)
def pose(rgba, fond):
    f = np.array([int(fond[i:i + 2], 16) for i in (1, 3, 5)]) / 255; return rgba[..., :3] * rgba[..., 3:] + f * (1 - rgba[..., 3:])
if __name__ == '__main__':
    b, e = sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 1.35; r = passe(b, e); cv2.imwrite(b + '.png', (r[..., [2, 1, 0, 3]] * 255 + .5).astype(np.uint8)); v = pose(r, '#E9DFC7'); cv2.imwrite(b + '_vue.png', (np.clip(v[..., ::-1], 0, 1) * 255 + .5).astype(np.uint8)); print(v.shape)
