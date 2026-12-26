"""Rendu de la plaque dans Blender (Cycles).  scene.py <variante> <échelle> <échantillons> <sortie> [sec]
« campagne » est la finition de l'application ; « acier » (neuf) et « laiton » ont été proposées et non retenues. sec : sans l'ombre portée.
LIG='l1|l2|l3|l4' impose les quatre lignes de 18 signes ; NUIT=1 pose la plaque sur un papier sombre."""
import bpy, numpy as np, math, sys, time, os
from mathutils import Vector
from relief import *
VAR = {   # couleur du métal, rugosité, usure, crasse, teinte de la crasse, rayures
 'acier':  dict(c=(.60, .588, .568), r=.25, usure=.25, crasse=.85, tc=(.030, .025, .019), n=1200, graine=3, terni=.10),
 'campagne': dict(c=(.47, .45, .415), r=.34, usure=1., crasse=1.15, tc=(.020, .0135, .0075), n=3600, graine=8, terni=.62),
 'laiton': dict(c=(.50, .345, .165), r=.35, usure=.8, crasse=1.1, tc=(.022, .0125, .005), n=2600, graine=5, terni=.6),
}
LIG = ['MISSIONS        12', 'MOTS ACQUIS     85', 'NIVEAU     505-615', 'EXAMEN        J-60']
CSS = 50.8 / 342; LW, LH0, LH = 390, 252, 280; CY = -2.5; ROT = math.radians(-1.6)      # mm par pixel de la page ; cadre en pixels de la page, centré sur LH0 puis prolongé vers le bas jusqu'à LH pour que l'ombre s'éteigne
def noeud(t, k, **a):
    n = t.nodes.new(k)
    for x, v in a.items(): setattr(n, x, v)
    return n
def monde():
    w, h = 2048, 1024; u = (np.arange(w) + .5) / w; v = (np.arange(h) + .5) / h; az = -(u - .5) * 2 * np.pi; el = (v - .5) * np.pi; AZ, EL = np.meshgrid(az, el); dx, dy, dz = np.cos(EL) * np.cos(AZ), np.cos(EL) * np.sin(AZ), np.sin(EL)
    S = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
    def pan(azc, elc, l, hh, doux):   # panneau lumineux vu dans la direction azc, elc
        c = np.array([math.cos(elc) * math.cos(azc), math.cos(elc) * math.sin(azc), math.sin(elc)]); r = np.array([-math.sin(azc), math.cos(azc), 0]); up = np.cross(c, r); p = dx * c[0] + dy * c[1] + dz * c[2]; a = (dx * r[0] + dy * r[1]) / np.maximum(p, 1e-3); b = (dx * up[0] + dy * up[1] + dz * up[2]) / np.maximum(p, 1e-3); m = (1 - S(l - doux, l + doux, np.abs(a))) * (1 - S(hh - doux, hh + doux, np.abs(b))) * (p > .05); return m, a, b
    t = (-.62 * dx + .78 * dy); L = .05 + .74 * S(-.10, .34, t) * S(.2, .9, dz) + .05 * S(-.2, 1, dz)            # plafond éclairé du côté de la fenêtre
    m, a, b = pan(math.radians(128), math.radians(47), .62, .44, .03); barres = (1 - .92 * (np.abs(a) < .022)) * (1 - .92 * (np.abs(b - .02) < .018)); F = 7.5 * m * barres
    m2, _, _ = pan(math.radians(-28), math.radians(30), .16, .42, .06); m3, _, _ = pan(math.radians(-120), math.radians(22), .5, .1, .06)
    rgb = np.stack([L * 1.02 + F * 1.0 + m2 * 1.5 * 1.1 + m3 * .5, L * .985 + F * .985 + m2 * 1.5 * .93 + m3 * .46, L * .94 + F * .96 + m2 * 1.5 * .72 + m3 * .4, np.ones_like(L)], -1).astype(np.float32)
    im = bpy.data.images.new('ciel', w, h, float_buffer=True); im.pixels.foreach_set(rgb.ravel()); im.update(); W0 = bpy.data.worlds.new('m'); bpy.context.scene.world = W0; W0.use_nodes = True; t = W0.node_tree; t.nodes.clear(); e = noeud(t, 'ShaderNodeTexEnvironment', image=im); g = noeud(t, 'ShaderNodeBackground'); o = noeud(t, 'ShaderNodeOutputWorld'); t.links.new(e.outputs[0], g.inputs[0]); t.links.new(g.outputs[0], o.inputs[0])
def image(nom, a):
    h, w = a.shape; im = bpy.data.images.new(nom, w, h, float_buffer=True); im.colorspace_settings.name = 'Non-Color'; p = np.ones((h, w, 4), np.float32); p[..., :3] = a[..., None]; im.pixels.foreach_set(p.ravel()); im.update(); return im
def metal(nom, V, plaque=True):
    m = bpy.data.materials.new(nom); m.use_nodes = True; t = m.node_tree; L = t.links.new; t.nodes.clear(); o = noeud(t, 'ShaderNodeOutputMaterial'); p = noeud(t, 'ShaderNodeBsdfPrincipled'); L(p.outputs[0], o.inputs[0]); p.inputs['Metallic'].default_value = 1
    def math2(op, a, b): n = noeud(t, 'ShaderNodeMath', operation=op); [(L(v, n.inputs[i]) if hasattr(v, 'links') else setattr(n.inputs[i], 'default_value', v)) for i, v in enumerate((a, b))]; return n.outputs[0]
    if not plaque:
        p.inputs['Base Color'].default_value = (*[min(1, x * 1.02) for x in V['c']], 1); p.inputs['Roughness'].default_value = V['r'] * .62; n = noeud(t, 'ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 1.6; n.inputs['Detail'].default_value = 5; L(math2('ADD', math2('MULTIPLY', n.outputs[0], .22), V['r'] * .45), p.inputs['Roughness']); return m
    uv = noeud(t, 'ShaderNodeAttribute', attribute_name='uvm'); tex = lambda im: (lambda n: (L(uv.outputs['Vector'], n.inputs[0]), n)[1])(noeud(t, 'ShaderNodeTexImage', image=im, interpolation='Cubic', extension='EXTEND')).outputs[0]
    r1 = image('fines', np.clip(rayures(V['n'], V['graine'], (1, 9), fin=(.35, .8), op=(.1, .75)), 0, 1)); r2 = image('grosses', np.clip(rayures(int(10 + 55 * V['usure']), V['graine'] + 1, (2, 13), fin=(.7, 1.7), op=(.25, .95)), 0, 1)); gr = np.random.default_rng(1).normal(size=(int(H * PX), int(W * PX))).astype(np.float32); gr = cv2.GaussianBlur(gr, (0, 0), sigmaX=26, sigmaY=.75); gr = image('grain', np.clip(.5 + .16 * gr / gr.std(), 0, 1))
    F, Gr, Gn = tex(r1), tex(r2), tex(gr); cr = noeud(t, 'ShaderNodeAttribute', attribute_name='creux').outputs['Fac']; hl = noeud(t, 'ShaderNodeAttribute', attribute_name='lettre').outputs['Fac']
    pos = noeud(t, 'ShaderNodeAttribute', attribute_name='uvm').outputs['Vector']; n1 = noeud(t, 'ShaderNodeTexNoise'); L(pos, n1.inputs['Vector']); n1.inputs['Scale'].default_value = 7; n1.inputs['Detail'].default_value = 7; n1.inputs['Roughness'].default_value = .62; n2 = noeud(t, 'ShaderNodeTexNoise'); L(pos, n2.inputs['Vector']); n2.inputs['Scale'].default_value = 60; n2.inputs['Detail'].default_value = 4
    tache = noeud(t, 'ShaderNodeMapRange'); L(n1.outputs[0], tache.inputs[0]); tache.inputs[1].default_value = .42; tache.inputs[2].default_value = .72
    cr2 = math2('MULTIPLY', math2('MULTIPLY', cr, V['crasse']), math2('ADD', .55, math2('MULTIPLY', n2.outputs[0], .85))); cl = noeud(t, 'ShaderNodeClamp'); L(cr2, cl.inputs[0]); sale = cl.outputs[0]
    mx = noeud(t, 'ShaderNodeMix', data_type='RGBA'); L(sale, mx.inputs[0]); mx.inputs[7].default_value = (*V['tc'], 1); terni = noeud(t, 'ShaderNodeMix', data_type='RGBA'); L(math2('MULTIPLY', math2('MULTIPLY', tache.outputs[0], V['terni']), math2('SUBTRACT', 1, math2('MULTIPLY', hl, .85))), terni.inputs[0]); terni.inputs[6].default_value = (*V['c'], 1); terni.inputs[7].default_value = (*[x * k for x, k in zip(V['c'], (.46, .40, .33))], 1); L(terni.outputs[2], mx.inputs[6]); L(mx.outputs[2], p.inputs['Base Color'])
    L(math2('SUBTRACT', 1, math2('MULTIPLY', sale, .92)), p.inputs['Metallic'])
    ru = math2('ADD', V['r'], math2('MULTIPLY', math2('SUBTRACT', n1.outputs[0], .5), .26)); ru = math2('ADD', ru, math2('MULTIPLY', F, .1)); ru = math2('SUBTRACT', ru, math2('MULTIPLY', hl, V['r'] * .32)); ru = math2('ADD', ru, math2('MULTIPLY', sale, .45)); L(ru, p.inputs['Roughness'])
    ht = math2('ADD', math2('MULTIPLY', F, -.0022), math2('MULTIPLY', Gr, -.0045 - .0065 * V['usure'])); ht = math2('ADD', ht, math2('MULTIPLY', Gn, .0045)); ht = math2('ADD', ht, math2('MULTIPLY', n2.outputs[0], .006 + .01 * V['usure'])); bu = noeud(t, 'ShaderNodeBump'); bu.inputs['Strength'].default_value = 1; bu.inputs['Distance'].default_value = 1; L(ht, bu.inputs['Height']); L(bu.outputs[0], p.inputs['Normal']); return m
def plaque(V, lignes):
    z, m, h, cr, d = relief(lignes, V['usure'], V['graine']); I = np.arange(NX * NY).reshape(NY, NX); q = m[:-1, :-1] & m[1:, :-1] & m[:-1, 1:] & m[1:, 1:]; f = np.stack([I[:-1, :-1][q], I[:-1, 1:][q], I[1:, 1:][q], I[1:, :-1][q]], 1); ut, inv = np.unique(f, return_inverse=True); f = inv.reshape(f.shape).astype(np.int32)
    co = np.stack([X.ravel()[ut], Y.ravel()[ut], z.ravel()[ut]], 1).astype(np.float32); me = bpy.data.meshes.new('plaque'); me.vertices.add(len(co)); me.vertices.foreach_set('co', co.ravel()); me.loops.add(f.size); me.loops.foreach_set('vertex_index', f.ravel()); me.polygons.add(len(f)); me.polygons.foreach_set('loop_start', np.arange(0, f.size, 4, dtype=np.int32)); me.update(calc_edges=True); me.shade_smooth()
    for n, a in (('creux', cr), ('lettre', h)): me.attributes.new(n, 'FLOAT', 'POINT').data.foreach_set('value', a.ravel()[ut].astype(np.float32))
    uv = np.stack([(co[:, 0] + W / 2) / W, (co[:, 1] + H / 2) / H, np.zeros(len(co))], 1).astype(np.float32); me.attributes.new('uvm', 'FLOAT_VECTOR', 'POINT').data.foreach_set('vector', uv.ravel()); o = bpy.data.objects.new('plaque', me); bpy.context.collection.objects.link(o); me.materials.append(metal('metal', V)); return o
APPUI = 6.6; PENTE = math.atan2(2.44, APPUI + 25.4)      # la plaque repose à gauche sur le papier, à droite sur la chaînette qui passe dessous
CHAINE = [(20.7, .5, 2.6), (20.75, -.7, 4.7), (21.0, -2.6, 5.75), (21.7, -5.6, 5.65), (22.4, -8.9, 5.2), (22.6, -12.0, 3.9), (21.9, -15.1, 2.0), (19.4, -17.8, 1.2), (15.4, -19.2, 1.2), (11.2, -19.3, 1.2), (7.9, -17.9, 1.2), (6.5, -15.1, 1.2), (7.2, -11.8, 1.2), (10.6, -7.6, 1.2), (15.6, -3.6, 1.2), (19.8, -.9, 1.2), (20.65, .3, 2.2)]
def chaine(V, mat):
    P = np.array(CHAINE, float); C = []
    for i in range(len(P) - 1):
        p0, p1, p2, p3 = P[max(i - 1, 0)], P[i], P[i + 1], P[min(i + 2, len(P) - 1)]
        for u in np.linspace(0, 1, 60, endpoint=False): C.append(.5 * ((2 * p1) + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (-p0 + 3 * p1 - 3 * p2 + p3) * u ** 3))
    C = np.array(C); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]; at = lambda q: np.array([np.interp(q, s, C[:, k]) for k in range(3)]); pas, q, B = 3.12, .25, []
    while q < s[-1]: B.append((q, at(q))); q += pas
    fer = min(range(len(B)), key=lambda i: np.hypot(B[i][1][0] - 16.6, B[i][1][1] + 18.9)); bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, radius=1.2); mod = bpy.context.object; mod.data.shade_smooth(); mod.data.materials.append(mat); obs = []
    def tube(a, b, r):
        a, b = Vector(a), Vector(b); bpy.ops.mesh.primitive_cylinder_add(vertices=32, radius=r, depth=(b - a).length, location=(a + b) / 2, rotation=(b - a).to_track_quat('Z', 'Y').to_euler()); o = bpy.context.object; o.data.shade_smooth(); o.data.materials.append(mat); return o
    for i, (q, c) in enumerate(B):
        if i not in (fer, ): o = mod.copy(); o.location = c; o.rotation_euler = tuple(np.random.default_rng(i).uniform(0, 6, 3)); bpy.context.collection.objects.link(o); obs.append(o)
        if i + 1 < len(B): obs.append(tube(c, B[i + 1][1], .3))
    # fermoir : petit tube serré autour de deux billes
    a, b = B[fer - 1][1], B[fer + 1][1]; u = (b - a) / np.linalg.norm(b - a); c = (a + b) / 2; prof = [(-3.5, .55), (-3.42, 1.12), (-3.1, 1.36), (-1.5, 1.4), (-.75, 1.22), (0, 1.12), (.75, 1.22), (1.5, 1.4), (3.1, 1.36), (3.42, 1.12), (3.5, .55)]; n = 64; v, f = [], []
    pr = np.array(prof); zz = np.linspace(-3.5, 3.5, 90); rr = np.interp(zz, pr[:, 0], pr[:, 1])
    for z, r in zip(zz, rr): v += [(r * math.cos(2 * math.pi * k / n), r * math.sin(2 * math.pi * k / n), z) for k in range(n)]
    for j in range(len(zz) - 1): f += [(j * n + k, j * n + (k + 1) % n, (j + 1) * n + (k + 1) % n, (j + 1) * n + k) for k in range(n)]
    me = bpy.data.meshes.new('fermoir'); me.from_pydata(v, [], f); me.shade_smooth(); me.materials.append(mat); o = bpy.data.objects.new('fermoir', me); bpy.context.collection.objects.link(o); o.location = Vector(c) + Vector((0, 0, .22)); o.rotation_euler = Vector(u).to_track_quat('Z', 'Y').to_euler(); obs.append(o); bpy.data.objects.remove(mod); return obs
def rends(chemin, ech, n):
    s = bpy.context.scene; s.render.engine = 'CYCLES'; c = s.cycles; c.device = 'CPU'; c.samples = n; c.use_adaptive_sampling = True; c.adaptive_threshold = .012; c.use_denoising = True
    try: c.denoiser = 'OPENIMAGEDENOISE'; c.denoising_input_passes = 'RGB_ALBEDO_NORMAL'; c.denoising_prefilter = 'ACCURATE'
    except Exception as e: print('débruitage :', e)
    c.max_bounces = 6; c.glossy_bounces = 5; c.diffuse_bounces = 3; c.sample_clamp_indirect = 6; c.caustics_reflective = False; s.render.film_transparent = True; s.render.resolution_x = int(LW * 3 * ech); s.render.resolution_y = int(LH * 3 * ech); s.render.resolution_percentage = 100; s.render.threads_mode = 'FIXED'; s.render.threads = 2
    s.view_settings.view_transform = 'Raw'; im = s.render.image_settings; 
    try: im.media_type = 'IMAGE'
    except Exception: pass
    im.file_format = 'OPEN_EXR'; im.color_mode = 'RGBA'; im.color_depth = '32'; s.render.filepath = chemin; t = time.time(); bpy.ops.render.render(write_still=True); print(chemin, round(time.time() - t), 's', flush=True)
if __name__ == '__main__':
    v, ech, n, out = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), sys.argv[4]; V = VAR[v]; LIG = os.environ['LIG'].split('|') if 'LIG' in os.environ else LIG; bpy.ops.wm.read_factory_settings(use_empty=True); monde(); t0 = time.time()
    pl = plaque(V, LIG); a = PENTE; pl.rotation_euler = (math.radians(.35), -a, 0); pl.location = (0, 0, 25.4 * math.sin(a) + .02); mc = metal('bille', V, False); ch = chaine(V, mc); racine = bpy.data.objects.new('racine', None); bpy.context.collection.objects.link(racine)
    for o in [pl, *ch]: o.parent = racine
    racine.rotation_euler = (0, 0, ROT); bpy.ops.mesh.primitive_plane_add(size=400); pa = bpy.context.object; mp = bpy.data.materials.new('papier'); mp.use_nodes = True; b = mp.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (.0075, .0070, .0050, 1) if 'NUIT' in os.environ else (.807, .738, .571, 1); b.inputs['Roughness'].default_value = .9; pa.data.materials.append(mp)
    cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); bpy.context.collection.objects.link(co); D = 330; co.location = (0, CY, D); cam.sensor_fit = 'HORIZONTAL'; cam.angle = 2 * math.atan(LW * CSS / 2 / (D - 2)); cam.clip_end = 2000; cam.shift_y = -(LH - LH0) / 2 / LW; bpy.context.scene.camera = co; print('scène', round(time.time() - t0, 1), 's', flush=True)
    pa.visible_camera = False; rends(out + '_objets.exr', ech, n)
    if len(sys.argv) > 5: sys.exit()      # essai de matière : pas d'ombre
    pa.visible_camera = True
    for o in [pl, *ch]: o.visible_camera = False
    rends(out + '_ombre.exr', ech, max(48, n // 4))
    for o in [pl, *ch]: o.hide_render = True
    rends(out + '_papier.exr', ech / 4, 32)
