"""Objets posés à plat sur le dossier, vus du dessus, éclairés comme la plaque d'identité (même fenêtre, en haut à gauche).
   On ne calcule en 3D que la lumière : chaque feuille est rendue blanche, seule visible, les autres projetant leur ombre. La couleur et le grain sont ajoutés ensuite, à pleine définition.
   Unité : le point d'écran, sur 390 de large. y descend, comme à l'écran."""
import bpy, sys, math, time, os, tempfile, numpy as np, cv2
os.environ['OPENCV_IO_ENABLE_OPENEXR'] = '1'; sys.path[:0] = ['/home/claude/papier', '/home/claude/plaque']
from scene import monde, noeud, metal, VAR
import OpenEXR
def lit(f):
    c = OpenEXR.File(f).parts[0].channels; k = next(iter(c)); p = c[k].pixels
    return p.astype(np.float32) if p.ndim == 3 else np.stack([c[n].pixels for n in 'RGBA' if n in c], -1).astype(np.float32)
class Plat:
    def __init__(s, w, h, ech=1.5, n=64):
        bpy.ops.wm.read_factory_settings(use_empty=True); monde(); s.w, s.h, s.ech, s.n, s.objets = w, h, ech, n, {}; s.tmp = tempfile.mkdtemp()
        cam = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', cam); bpy.context.collection.objects.link(o); cam.type = 'ORTHO'; cam.ortho_scale = max(w, h); cam.sensor_fit = 'AUTO'; o.location = (0, 0, 400); cam.clip_end = 1000; bpy.context.scene.camera = o
        bpy.ops.mesh.primitive_plane_add(size=6000); s.sol = bpy.context.object; s.sol.data.materials.append(s.blanc('sol')); s.objets['sol'] = s.sol
        r = bpy.context.scene; r.render.engine = 'CYCLES'; c = r.cycles; c.device = 'CPU'; c.samples = n; c.use_adaptive_sampling = True; c.adaptive_threshold = .01; c.use_denoising = True; c.max_bounces = 4; c.diffuse_bounces = 3; c.transparent_max_bounces = 24; c.sample_clamp_indirect = 6; c.caustics_reflective = False
        try: c.denoiser = 'OPENIMAGEDENOISE'
        except Exception: pass
        r.render.film_transparent = True; r.view_settings.view_transform = 'Raw'; r.render.threads_mode = 'FIXED'; r.render.threads = 2; i = r.render.image_settings
        try: i.media_type = 'IMAGE'
        except Exception: pass
        i.file_format = 'OPEN_EXR'; i.color_mode = 'RGBA'; i.color_depth = '32'
    def X(s, x): return np.asarray(x) - s.w / 2
    def Y(s, y): return s.h / 2 - np.asarray(y)
    def blanc(s, nom, masque=None, refl=.62, teinte=(1, .97, .9)):
        m = bpy.data.materials.new(nom); m.use_nodes = True; t = m.node_tree; b = t.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*[refl * k for k in teinte], 1); b.inputs['Roughness'].default_value = .85; b.inputs['Specular IOR Level'].default_value = .2
        if masque is not None:
            h, w = masque.shape; im = bpy.data.images.new(nom, w, h, float_buffer=True); im.colorspace_settings.name = 'Non-Color'; p = np.ones((h, w, 4), np.float32); p[..., :3] = masque[::-1, :, None]; im.pixels.foreach_set(p.ravel()); im.update(); n = noeud(t, 'ShaderNodeTexImage', image=im, interpolation='Linear', extension='CLIP'); u = noeud(t, 'ShaderNodeAttribute', attribute_name='uvm'); t.links.new(u.outputs['Vector'], n.inputs[0]); t.links.new(n.outputs[0], b.inputs['Alpha'])
        return m
    def feuille(s, nom, x0, y0, x1, y1, z, masque=None, pas=1.5, tourne=0., refl=.62):
        """z(x, y) : hauteur en points ; masque : image 0-1 couvrant exactement le rectangle"""
        nx, ny = int((x1 - x0) / pas) + 2, int((y1 - y0) / pas) + 2; gx, gy = np.meshgrid(np.linspace(x0, x1, nx), np.linspace(y0, y1, ny)); gz = z(gx, gy); cx, cy = (x0 + x1) / 2, (y0 + y1) / 2; a = math.radians(tourne); px = cx + (gx - cx) * math.cos(a) - (gy - cy) * math.sin(a); py = cy + (gx - cx) * math.sin(a) + (gy - cy) * math.cos(a)
        co = np.stack([s.X(px).ravel(), s.Y(py).ravel(), gz.ravel()], 1).astype(np.float32); I = np.arange(nx * ny).reshape(ny, nx); f = np.stack([I[:-1, :-1].ravel(), I[1:, :-1].ravel(), I[1:, 1:].ravel(), I[:-1, 1:].ravel()], 1).astype(np.int32)
        me = bpy.data.meshes.new(nom); me.vertices.add(len(co)); me.vertices.foreach_set('co', co.ravel()); me.loops.add(f.size); me.loops.foreach_set('vertex_index', f.ravel()); me.polygons.add(len(f)); me.polygons.foreach_set('loop_start', np.arange(0, f.size, 4, dtype=np.int32)); me.update(calc_edges=True); me.shade_smooth()
        uv = np.stack([((gx - x0) / (x1 - x0)).ravel(), 1 - ((gy - y0) / (y1 - y0)).ravel(), np.zeros(nx * ny)], 1).astype(np.float32); me.attributes.new('uvm', 'FLOAT_VECTOR', 'POINT').data.foreach_set('vector', uv.ravel()); o = bpy.data.objects.new(nom, me); bpy.context.collection.objects.link(o); me.materials.append(s.blanc(nom, masque, refl)); s.objets[nom] = o; return o
    def fil(s, nom, P, r, mat, lisse=3):
        """fil métallique : tube de rayon r le long de points (x, y, z)"""
        cu = bpy.data.curves.new(nom, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = 8; cu.use_fill_caps = True; sp = cu.splines.new('POLY'); sp.points.add(len(P) - 1)
        for q, p in zip(sp.points, P): q.co = (float(s.X(p[0])), float(s.Y(p[1])), float(p[2]), 1)
        sp.use_smooth = True; o = bpy.data.objects.new(nom, cu); bpy.context.collection.objects.link(o); cu.materials.append(mat); s.objets[nom] = o; return o
    def rends(s, nom, ech=None, n=None):
        r = bpy.context.scene; e = ech or s.ech; r.render.resolution_x = round(s.w * e); r.render.resolution_y = round(s.h * e); r.render.resolution_percentage = 100; r.cycles.samples = n or s.n; r.render.filepath = f'{s.tmp}/{nom}.exr'; t = time.time(); bpy.ops.render.render(write_still=True); a = lit(r.render.filepath); print(nom, a.shape, round(time.time() - t, 1), 's', flush=True); return a
    def lumiere(s, noms=None, ech=None, n=None):
        """éclairement de chaque feuille, relatif à celui d'un papier seul au milieu d'un bureau vide : 1 = la couleur du papier telle quelle"""
        for o in s.objets.values(): o.hide_render = o is not s.sol
        ref = s.rends('vide', .1, 64)[..., :3].mean((0, 1)); ref = ref / .62
        for o in s.objets.values(): o.hide_render = False
        R = {}
        for k in noms or list(s.objets):
            for q, o in s.objets.items(): o.visible_camera = q == k
            a = s.rends(k, ech, n); al = a[..., 3:4]; c = a[..., :3] / np.maximum(al, 1e-4) / (.62 * ref); R[k] = (etale(c, al[..., 0]), al[..., 0])
        return R
    def metaux(s, noms, ech=3, n=128, expo=1.35):
        """objets métalliques, avec les feuilles qui les masquent et s'y reflètent"""
        for q, o in s.objets.items(): o.visible_camera = True; o.is_holdout = q not in noms
        a = s.rends('metal', ech, n)
        for o in s.objets.values(): o.is_holdout = False
        return a
def etale(c, al, seuil=.6):
    """prolonge les couleurs hors de l'objet, pour qu'un agrandissement ne ramène pas de noir sur les bords"""
    m = (al > seuil).astype(np.float32); c = c * m[..., None]; d = c.copy(); w = m.copy()
    for k in (1, 2, 4, 8, 16, 32): b, bw = cv2.GaussianBlur(c, (0, 0), k), cv2.GaussianBlur(m, (0, 0), k); q = (w < 1e-3) & (bw > 1e-3); d[q] = b[q] / bw[q][:, None]; w[q] = 1
    return d
def agrandit(a, w, h): return cv2.resize(a, (w, h), interpolation=cv2.INTER_CUBIC)
