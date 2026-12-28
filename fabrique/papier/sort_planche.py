from feuilles import *; from petits import ex; import planchette as Q
D = charge('mat/planchette.npz'); w, h = Q.W * E, Q.H * E; V = []
def panneau(nuit):
    """panneau de fibres dures (isorel) : grain fin, brun, arêtes usées, traces de mains"""
    p = lin(hexa('#7A5735' if not nuit else '#3B2A1B')); f1, f2, f3 = nuage(w, h, 1., 4, 201, .1), nuage(w, h, 3, 16, 202, .5), nuage(w, h, 60, 600, 203, 1.1); fi = fibres(w, h, 16000, (5, 26), (.7, 1.7), (.1, .5), 204); fo = fibres(w, h, 9000, (5, 30), (.7, 1.8), (.1, .5), 205); l = 1 + .06 * f1 + .05 * f2 + .07 * f3 + .16 * fi - .22 * fo; return srgb(p[None, None] * np.clip(l, .3, 2)[..., None])
for mode in ('jour', 'nuit'):
    nuit = mode == 'nuit'; C, A = vide(w, h); C, A = pose_a(C, A, np.broadcast_to(np.array([.10, .07, .035], np.float32) * (not nuit), C.shape), bords(ombre(grand(D['sol_c'], w, h), 1.05 if not nuit else 1.3), w, h, 5))
    mb = cv2.resize(Q.planche_bois(), (w, h), interpolation=cv2.INTER_AREA); d = cv2.distanceTransform((mb > .5).astype(np.uint8), cv2.DIST_L2, 5) / E; n = nuage(w, h, 6, 60, 207, .7); b = panneau(nuit); b = b * (1 - .20 * np.exp(-d / 5)[..., None]) + (.16 * np.exp(-((d - 1.0) / .8) ** 2) * np.clip(.6 + .5 * n, 0, 1.5))[..., None] * np.array([1, .82, .6]); C, A = pose_a(C, A, np.clip(eclaire(np.clip(b, 0, 1), grand(D['bois_c'], w, h)), 0, 1), mb)
    m, dd = rect(w, h, Q.X0, Q.Y0, Q.X1, Q.Y1, -.35, irr=.045, graine=5); p = papier(w, h, '#F3EAD6' if not nuit else '#312C21', 4, fib=.55, buches=.10, tache=.75); bb = np.exp(-np.maximum(-dd, 0) / 9) * np.clip(1 + .4 * nuage(w, h, 60, 500, 77, 1), 0, 2); p = p * (1 - .055 * bb[..., None] * np.array([.55, 1, 1.8])); q = pli(w, h, y=282, graine=3) + pli(w, h, x=196, graine=8, force=.8); p = p + (q * (1 if not nuit else .45))[..., None]
    C, A = pose_a(C, A, np.clip(eclaire(np.clip(p, 0, 1), 1 + (grand(D['ordre_c'], w, h) - 1) * 1.25), 0, 1), m); M = D['metal']; al = np.clip(M[..., 3], 0, 1); c = srgb(ton(np.maximum(M[..., :3] / np.maximum(al[..., None], 1e-4), 0), 1.35 if not nuit else .95)); C, A = pose_a(C, A, c, al)
    im = np.concatenate([C / np.maximum(A[..., None], 1e-4), A[..., None]], -1); ex('planchette' + ('-nuit' if nuit else ''), im, 90, 1, 96); V.append(sur_papier(im, mode))
ecrit('mat/vue_planche.png', cv2.resize(np.concatenate(V, 1), None, fx=.6, fy=.6, interpolation=cv2.INTER_AREA))
