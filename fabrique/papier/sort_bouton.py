from feuilles import *; from petits import ex; import bouton as B
def bouton(expo, om=1.):
    D = charge('mat/bouton.npz'); w, h = B.W * E, B.H * E; C, A = vide(w, h); C, A = pose_a(C, A, np.broadcast_to(np.array([.10, .07, .035], np.float32), C.shape), bords(ombre(grand(D['sol_c'], w, h), om), w, h, 6)); M = D['tole']; al = np.clip(M[..., 3], 0, 1); c = srgb(np.maximum(M[..., :3] / np.maximum(al[..., None], 1e-4), 0) * expo); C, A = pose_a(C, A, c, al); return np.concatenate([C / np.maximum(A[..., None], 1e-4), A[..., None]], -1)
ex('bouton', bouton(np.array([1.02, .96, .72]) * .86), 88, 1, 94); ex('bouton-nuit', bouton(np.array([1.06, 1., .74]) * .86, 1.2), 88, 1, 94)
