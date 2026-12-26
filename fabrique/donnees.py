import json, re, sys, numpy as np, cv2, pickle; sys.path.insert(0, 'photos'); import choix; from titres import T; from pyproj import Transformer
V = json.load(open('villes.json')); F = json.load(open('photos/VILLES.fiches.json')); X0, X1, Y0, Y1 = -30000, 680000, -62000, 1045000; tr = Transformer.from_crs(4326, 27700, always_xy=True)
AUT = {'manchester': 'auteur inconnu', 'aberdeen': 'auteur non nommé', 'canterbury': 'Christopher Hilton', 'bath': 'Mike Peel (www.mikepeel.net)', 'chester': 'Mike Peel (www.mikepeel.net)', 'portsmouth': 'mattbuck', 'bristol': 'mattbuck', 'oxford': 'Julian Herzog', 'st-andrews': 'Fryslan0109', 'derry': 'NorthernCounties (Wikivoyage)', 'armagh': 'JohnArmagh, recadrée par Rabanus Flavus', 'exeter': None}
o = []; P = []
for c in V:
    k = c['id'][2:]; f = F[choix.VILLES[k]]; e, n = tr.transform(c['lon'], c['lat']); x, y = (e - X0) / (X1 - X0), (Y1 - n) / (Y1 - Y0); a = AUT.get(k, f['Artist']); 
    if k == 'exeter': a = "Markus Koljonen (Dilaudid), d'après Torsten Schneider"
    P.append((x, y)); L = f.get('LicenseShortName', ''); L = {'Public domain': 'domaine public'}.get(L, L)
    o.append(dict(id=k, n=c['n'].replace('~', '/'), r=c['region'], na=c['nation'], x=round(x, 5), y=round(y, 5), c=c['x']['chapo'], p=c['x']['pron'], t=T[k][0], l=T[k][1], a=re.sub(r'\s+', ' ', a).strip(), li=L, lu=f.get('LicenseUrl', ''), u=f['page']))
assert set(T) == {v['id'] for v in o}; open('page/js/donnees.js', 'w').write('// 60 villes : position sur la carte (0 à 1), chapô de la fiche, titre de presse, légende, crédit de la photo\nconst VILLES = [\n' + ',\n'.join(json.dumps(v, ensure_ascii=False) for v in o) + '\n];\n')
# zones : à quelle ville appartient chaque point (bords irréguliers), et à quelle distance
w, h = 400, round(400 * (Y1 - Y0) / (X1 - X0)); km = 710 / w; Y, X = np.mgrid[0:h, 0:w].astype(np.float32); r = np.random.default_rng(3)
def br(s): g = cv2.GaussianBlur(r.standard_normal((h, w)).astype(np.float32), (0, 0), s); return g / g.std()
wx, wy = X * km + 9 * br(9) + 4 * br(3), Y * km + 9 * br(9) + 4 * br(3); D = np.stack([np.hypot(wx - x * 710, wy - y * 1107) for x, y in P]); idx = D.argmin(0).astype(np.uint8); d = np.minimum(D.min(0), 255).astype(np.uint8)
cv2.imwrite('page/img/zones.png', np.dstack([np.zeros_like(d), d, idx * 4])); print('zones', w, h, 'distance max', D.min(0).max())
m = cv2.imread('geo/fond.png'); cv2.imwrite('page/img/carte.webp', m, [cv2.IMWRITE_WEBP_QUALITY, 80]); print(m.shape)
import importlib; sys.path.insert(0, 'photos'); import os; os.chdir('photos'); import journal
S = np.zeros((6 * 100, 10 * 150, 3), np.float32)
for i, v in enumerate(o):
    im = journal.presse(v['id'], 4.7, 0.0, .5, graine=1); im = cv2.resize(im, (150, 100), interpolation=cv2.INTER_AREA); im = np.clip(im + .5 * (im - cv2.GaussianBlur(im, (0, 0), 1)), 0, 1); S[(i // 10) * 100:(i // 10) * 100 + 100, (i % 10) * 150:(i % 10) * 150 + 150] = im
os.chdir('..'); cv2.imwrite('page/img/vignettes.webp', cv2.cvtColor((S * 255).astype(np.uint8), cv2.COLOR_RGB2BGR), [cv2.IMWRITE_WEBP_QUALITY, 74])
