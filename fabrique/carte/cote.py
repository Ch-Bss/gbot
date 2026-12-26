# côtes GSHHG pleine résolution, projetées sur la grille nationale britannique (EPSG:27700)
import numpy as np, json, pickle
from pyproj import Transformer
from shapely.geometry import Polygon, LineString, box, shape, MultiPolygon
from shapely.ops import unary_union
from shapely.validation import make_valid
T = Transformer.from_crs(4326, 27700, always_xy=True)
X0, X1, Y0, Y1 = -30000, 680000, -62000, 1045000
F = box(X0 - 60000, Y0 - 60000, X1 + 60000, Y1 + 60000)
def gshhs(res, niv, aire=0):
    P = []; f = open(f'gshhs_{res}.dat', 'rb')
    for l in open(f'gshhsmeta_{res}.dat'):
        s = l.split(); typ, area, npts, sud, nord, deb, nb = int(s[0]), float(s[1]), int(s[2]), float(s[3]), float(s[4]), int(s[5]), int(s[6])
        if typ != niv or nord < 47 or sud > 62.5 or area < aire: continue
        f.seek(deb); b = np.frombuffer(f.read(nb), '<f4').reshape(-1, 2).astype(float); lon = b[:, 0].copy(); lon[lon > 180] -= 360
        if lon.min() > 6 or lon.max() < -14: continue
        if area > 1e6: # continent : on découpe avant de projeter
            k = make_valid(Polygon(np.c_[lon, b[:, 1]])).intersection(box(-14, 47, 6, 62.5)); G = [k] if k.geom_type == 'Polygon' else [g for g in k.geoms if g.geom_type == 'Polygon']
            for g in G: x, y = T.transform(*np.array(g.exterior.coords).T); P.append(Polygon(np.c_[x, y]))
        else: x, y = T.transform(lon, b[:, 1]); P.append(Polygon(np.c_[x, y]))
    return [q for q in (make_valid(p).intersection(F) for p in P) if not q.is_empty]
def polys(g): return [g] if g.geom_type == 'Polygon' else [h for k in getattr(g, 'geoms', []) for h in polys(k)] if g.geom_type != 'LineString' else []
if __name__ == '__main__':
    terre = [q for g in gshhs('f', 1, .15) for q in polys(g)]; lacs = [q for g in gshhs('f', 2, .6) for q in polys(g)]
    print(len(terre), 'terres', len(lacs), 'lacs'); terre.sort(key=lambda p: -p.area); print([round(p.area / 1e6) for p in terre[:8]])
    def lignes(f, filtre=lambda p: True):
        L = []
        for o in json.load(open(f + '.geojson'))['features']:
            if not o['geometry'] or not filtre(o['properties']): continue
            g = shape(o['geometry']); a = g.bounds
            if a[0] > 5 or a[2] < -13 or a[1] > 62 or a[3] < 47.5: continue
            for l in ([g] if g.geom_type in ('LineString', 'Polygon') else g.geoms):
                c = np.array(l.exterior.coords if l.geom_type == 'Polygon' else l.coords)[:, :2]; x, y = T.transform(c[:, 0], c[:, 1]); L.append((np.c_[x, y], o['properties']))
        return L
    riv = [(c, p.get('name'), p.get('scalerank')) for f in ('ne_10m_rivers_lake_centerlines', 'ne_10m_rivers_europe') for c, p in lignes(f)]
    rail = [(c, p.get('scalerank')) for c, p in lignes('ne_10m_railroads')]; urb = [(c, p.get('scalerank')) for c, p in lignes('ne_10m_urban_areas')]
    pays = {}
    for c, p in lignes('ne_10m_admin_0_map_subunits'): pays.setdefault(p.get('SUBUNIT') or p.get('subunit'), []).append(c)
    bat = [c for c, p in lignes('ne_10m_bathymetry_K_200')]
    print(len(riv), 'rivières', len(rail), 'rails', len(urb), 'villes', {k: len(v) for k, v in pays.items()}, len(bat))
    pickle.dump(dict(terre=[(np.array(p.exterior.coords), [np.array(i.coords) for i in p.interiors]) for p in terre], lacs=[np.array(p.exterior.coords) for p in lacs], riv=riv, rail=rail, urb=urb, pays=pays, bat=bat, cadre=(X0, X1, Y0, Y1)), open('geo.pkl', 'wb'))
