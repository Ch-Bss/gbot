"""Crayon gras de la note : le tour du mot touché (découpé en 9, il s'étire à la longueur du mot) et le trait sous la traduction."""
import sys; sys.path[:0] = ['/home/claude/papier', '/home/claude/plaque']
from petits import *
def tour(graine, coul, w=120, h=36):
    """un tour de crayon autour du mot, commencé en haut à gauche, refermé un peu au-delà du départ"""
    r = np.random.default_rng(graine); m, R = 4.2, 12.5; P = []; q = []
    def arc(cx, cy, a0, a1, n=14):
        for a in np.linspace(a0, a1, n): P.append((cx + R * math.cos(a), cy + R * math.sin(a)))
    d = math.pi / 2; P.append((m + R + 5, m + 1.0)); P += [(x, m + .5 * math.sin(x / 19)) for x in np.linspace(m + R + 9, w - m - R, 30)]; arc(w - m - R, m + R, -d, 0); P.append((w - m, h / 2)); arc(w - m - R, h - m - R, 0, d); P += [(x, h - m + .6 * math.sin(x / 17 + 1)) for x in np.linspace(w - m - R, m + R, 30)]; arc(m + R, h - m - R, d, 2 * d); P.append((m, h / 2)); arc(m + R, m + R - 1.6, 2 * d, 3 * d); P += [(m + R + 6, m - 1.9), (m + R + 15, m - 1.2)]
    P = np.array(P); t = np.linspace(0, 1, len(P)); P = P + np.stack([np.interp(t, np.linspace(0, 1, 12), r.normal(size=12) * .35), np.interp(t, np.linspace(0, 1, 12), r.normal(size=12) * .35)], 1); return crayon(P, 2.1, w, h, graine, coul, press=lambda t: .55 + .6 * min(1, t * 5) - .6 * max(0, t - .86) * 4)
def souligne(graine, coul, w=180, h=9):
    r = np.random.default_rng(graine); x = np.linspace(3, w - 4, 40); y = h / 2 + .9 * np.sin(x / 46 + 1.2) + np.interp(x, np.linspace(0, w, 9), r.normal(size=9) * .35) - (x - w / 2) / w * 1.2; return crayon(np.stack([x, y], 1), 2.3, w, h, graine, coul, press=lambda t: .6 + .6 * min(1, t * 6) - .7 * max(0, t - .8))
ROUGE, BLEU = '#A9322A', '#2F5276'
if __name__ == '__main__':
    import petits
    petits.S = '/home/claude/note/'
    for n, c in (('rouge', ROUGE), ('bleu', BLEU)): ex('tour-' + n, tour(8, c)); ex('trait-' + n, souligne(5, c))
