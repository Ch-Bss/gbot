"""Fabrique les images de la plaque à partir des rendus (rendus.sh) :
  jour.webp, nuit.webp   la tôle nue, son ombre et sa chaînette, sur papier clair puis sombre (1170 x 840 : trois pixels par point d'un iPhone de 390)
  signes.webp            les mots et les chiffres, en vignettes transparentes à poser sur la tôle, de jour comme de nuit (la nuit, la page baisse la lumière)
  content/plaque.js      leur place
Un signe est découpé dans un rendu complet, avec la crasse et la tôle qui l'entourent ; son bord s'efface en quelques pixels.
Usage : python3 planche.py <src de l'application>"""
import os, sys, json, math; os.environ.setdefault('OMBRE', 'out/ombre2')
import cv2, numpy as np
from PIL import Image
from compose import passe, pose
from relief import X0, PAS, LIGNES, CAP
from scene import CSS, CY, ROT, LW, LH0, LH
L, H, MM = LW * 3, LH * 3, 3 / CSS                       # image ; pixels par millimètre
CW, CH, BORD = 84, 120, 3                                # vignette d'un signe ; recouvrement entre deux voisins
VARIANTES = {'s': 2, 'd': 2, 'f': 2, 'm': 3}             # seul, début, fin, milieu d'un nombre
def px(x, y): c, s = math.cos(ROT), math.sin(ROT); X, Y = x * c - y * s, x * s + y * c; return (X / CSS + LW / 2) * 3, (LH0 / 2 - (Y - CY) / CSS) * 3
def centre(l, k): return px(X0 + PAS * (k + .5), LIGNES[l])
# les quatre lignes de 18 signes de chaque rendu ; « m » : la plaque validée, dont on garde les mots
R = {'a': '0000 0 1111 1 0-0 |2222 2 3333 3 5-8 |4444 4 5555 5 J-0 |6666 6 7777 7 AUJ.',
     'b': '8888 8 9999 9 J-6 |1111 1 0000 0 8-6 |3333 3 2222 2 AUJ.|5555 5 4444 4 J-9 ',
     'c': '7777 7 6666 6 3-0 |9999 9 8888 8 J-2 |8888 8 9999 9 4-7 |0000 0 1111 1 J-5 ',
     't': '- - - - J- J- J- -|- - J- J- J- J- - -|J- J- J- - - - J- -|- - - J- J- J- - - '}
FICHIERS = {'m': 'out/ombre2', 'a': 'out/g_a', 'b': 'out/g_b', 'c': 'out/g_c', 't': 'out/g_t'}
def bandes():
    """nom -> (rendu, ligne, première colonne, nombre de colonnes, un voisin à gauche ?, à droite ?)"""
    B = {'MISSIONS': ('m', 0, 0, 8, 0, 0), 'MOTS ACQUIS': ('m', 1, 0, 11, 0, 0), 'NIVEAU': ('m', 2, 0, 6, 0, 0), 'EXAMEN': ('m', 3, 0, 6, 0, 0), 'AUJ.': ('b', 2, 14, 4, 0, 0), 'J-': ('t', 3, 6, 2, 0, 0)}; n = {}
    for r, t in R.items():
        for l, s in enumerate(t.split('|')):
            for k, c in enumerate(s):
                if c not in '0123456789-' or (c == '-' and (r != 't' or (k and s[k - 1] == 'J'))) or (c != '-' and '-' in (s[k - 1] if k else ' ', s[k + 1] if k < 17 else ' ')): continue      # un tiret, court et bas, ne touche pas ses voisins : on le prend seul
                g, d = int(k > 0 and s[k - 1] != ' '), int(k < 17 and s[k + 1] != ' '); v = c + {(0, 0): 's', (0, 1): 'd', (1, 1): 'm', (1, 0): 'f'}[g, d]; i = n.get(v, 0)
                if i < VARIANTES[v[1]]: n[v] = i + 1; B[f'{v}{i}'] = (r, l, k, 1, g, d)
    return B
def cadre(l, k, n): (xa, ya), (xb, yb) = centre(l, k), centre(l, k + n - 1); w, h = round(xb - xa + CW), CH + math.ceil(abs(yb - ya)); cx, cy = (xa + xb) / 2, (ya + yb) / 2; return round(cx - w / 2), round(cy - h / 2), w, h, cx, cy
def signe(T, N, l, k, n, g, d, ton=None):
    """Vignette d'un signe : T rendu complet, N tôle nue. Opaque sur le signe, de plus en plus transparente dans le creux qui l'entoure : la tôle d'arrivée,
    un peu plus claire ou plus sombre, garde sa teinte. Couleur telle que tôle x (1 - a) + couleur x a = rendu. ton : clarté moyenne de la tôle là où le signe ira"""
    x0, y0, w, h, cx, cy = cadre(l, k, n); t, b = T[y0:y0 + h, x0:x0 + w], N[y0:y0 + h, x0:x0 + w]
    if ton is not None: q = ton / cv2.GaussianBlur(N, (0, 0), 22)[y0:y0 + h, x0:x0 + w]; t, b = t * q, b * q
    e = t - b; A = np.where(e < 0, -e / np.maximum(b, .02), e / np.maximum(1 - b, .02)).max(-1).astype(np.float32)
    M = cv2.morphologyEx((cv2.GaussianBlur(A, (0, 0), 1.5) > .03).astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); _, Z = cv2.connectedComponents(M); u, v = np.arange(w)[None] + x0 + .5 - cx, np.arange(h)[:, None] + y0 + .5 - cy
    c = (np.abs(u) < PAS * MM * n / 2 - 2) & (np.abs(v + u * math.tan(ROT)) < (CAP / 2 + .3) * MM); M = np.isin(Z, [q for q in np.unique(Z[c]) if q]).astype(np.uint8)      # le creux d'un signe voisin, resté dans un coin, est écarté
    M = cv2.GaussianBlur(cv2.dilate(M, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))).astype(np.float32), (0, 0), 1.5); large = cv2.dilate(A * M, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))); S = np.clip(cv2.GaussianBlur(large, (0, 0), 2.2, borderType=cv2.BORDER_REPLICATE) * 1.12, 0, 1); C = np.clip(b + e / np.maximum(S, .02)[..., None], 0, 1)
    # au bord : fondu si la place est vide ; s'il y a un voisin, coupure nette à la limite de la case
    xs = np.arange(w) + x0 + .5; ys = np.arange(h)[:, None] + y0 + .5; axe = cy - (xs[None] - cx) * math.tan(ROT); demi = PAS * MM * n / 2
    fg = np.clip((xs - cx + demi + BORD) / (2 * BORD), 0, 1) if g else np.clip((xs - x0 - 1) / 8, 0, 1); fd = np.clip((cx + demi + BORD - xs) / (2 * BORD), 0, 1) if d else np.clip((x0 + w - 1 - xs) / 8, 0, 1); return np.concatenate([C, (S * (fg * fd)[None] * np.clip((CH / 2 - 1 - np.abs(ys - axe)) / 8, 0, 1))[..., None]], -1)
def ecrit(I, f, q, niveaux=0):
    """Enregistre en allégeant ce qui ne se voit pas : la couleur est lissée là où l'image est presque transparente"""
    A, C = I[..., 3].astype(np.float32), I[..., :3].astype(np.float32); p = np.clip(A * 6, .001, 1); moy = lambda s: cv2.GaussianBlur(C * p[..., None], (0, 0), s) / np.maximum(cv2.GaussianBlur(p, (0, 0), s), 1e-4)[..., None]
    t = np.clip(A / .12, 0, 1)[..., None]; D = C * t + moy(7) * (1 - t)
    if niveaux: u = np.clip((A - .15) / .25, 0, 1)[..., None]; D = D * u + (moy(1.6) * t + moy(7) * (1 - t)) * (1 - u); A = np.round(A * niveaux) / niveaux
    Image.fromarray((np.concatenate([np.clip(D, 0, 1), A[..., None]], -1) * 255 + .5).astype(np.uint8), 'RGBA').save(f, quality=q, method=6, alpha_quality=100); print(f, os.path.getsize(f) // 1024, 'Ko')
def planche(B, T, N, larg=1688):
    P, x, y, h = {}, 0, 0, 0
    for nom in sorted(B, key=lambda k: (B[k][3] == 1, -B[k][3], k)):
        _, _, w, hh, *_ = cadre(*B[nom][1:4])
        if x + w > larg: x, y, h = 0, y + h, 0
        P[nom] = (x, y, w, hh); x += w; h = max(h, hh)
    S = np.zeros((y + h, larg, 4), np.float32); S[..., :3] = .6
    zone = [centre(l, k) for l in range(4) for k in range(11, 18)]; ton = np.mean([N[int(y) - 30:int(y) + 30, int(x) - 20:int(x) + 20].mean((0, 1)) for x, y in zone], 0)      # tôle moyenne sous les valeurs
    for nom, (r, l, k, n, g, d) in B.items(): x, y, w, hh = P[nom]; S[y:y + hh, x:x + w] = signe(T[r], N, l, k, n, g, d, ton if r != 'm' else None)
    return S, P
if __name__ == '__main__':
    src = sys.argv[1]; B = bandes(); nue = passe('out/g_vide', 1.0); N = pose(nue, '#E9DFC7'); T = {r: pose(passe(f, 1.0), '#E9DFC7') for r, f in FICHIERS.items()}; S, P = planche(B, T, N); np.save('out/planche.npy', S); os.makedirs(f'{src}/plaque', exist_ok=True)
    # nuit : même tôle (elle ne voit pas le papier), mais les bords et la chaînette reflètent un papier sombre
    n = passe('out/n_campagne', 1.0); x = np.arange(L)[None] / 1.0; y = np.arange(H)[:, None] / 1.0; c, s = math.cos(ROT), math.sin(ROT); X = (x / 3 - LW / 2) * CSS; Y = CY + (LH0 / 2 - y / 3) * CSS; u, v = X * c + Y * s, -X * s + Y * c      # coordonnées sur la plaque
    m = np.clip(np.minimum(np.minimum(u + 23.2, 18.0 - u), 12.4 - np.abs(v)) / .5, 0, 1)[..., None]; n = n * (1 - m) + nue * m
    ecrit(nue, f'{src}/plaque/jour.webp', 88); ecrit(n, f'{src}/plaque/nuit.webp', 88); ecrit(S, f'{src}/plaque/signes.webp', 80, 31)
    G = {}
    for nom, (r, l, k, nb, *_) in B.items(): x0, y0, w, h, cx, cy = cadre(l, k, nb); G[nom] = [*P[nom], round(x0 - cx, 2), round(y0 - cy, 2)]
    o, a, b = px(X0 + PAS * .5, 0), px(X0 + PAS * 1.5, 0), px(X0 + PAS * .5, 1); rep = [round(q, 4) for q in (*o, a[0] - o[0], a[1] - o[1], b[0] - o[0], b[1] - o[1])]
    open(f'{src}/content/plaque.js', 'w', encoding='utf-8').write('/* Place des mots et des chiffres de la plaque sur plaque/signes.webp. Écrit par fabrique/plaque/planche.py, ne pas modifier à la main.\n   signes : nom -> x, y, largeur, hauteur, puis décalage par rapport au centre. Chiffres : s seul, d début, m milieu, f fin d\'un nombre ; puis la variante. */\nconst PLAQUE = ' + json.dumps({'taille': [L, H], 'planche': [S.shape[1], S.shape[0]], 'repere': rep, 'milieu': round(sum(LIGNES) / 4, 3), 'signes': G}, ensure_ascii=False, separators=(',', ':')) + ';\n'); print(len(G), 'vignettes', S.shape)
