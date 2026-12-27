"""Enregistre les mots avec les voix des questions (Kokoro : bf_emma pour l'accent britannique, af_heart pour l'accent américain).
Usage : python3 voix.py liste.json dossier   (reprend où il s'est arrêté)
Les mots passent par listes de huit, chacun suivi d'un point : l'intonation est plus naturelle que mot par mot, et le calcul deux fois plus court.
Le modèle dit la durée de chaque son (sortie « duree » ajoutée par prep_modele.py) : on sait donc où couper."""
import json, sys, os, random, numpy as np, onnxruntime as rt
from kokoro_onnx.tokenizer import Tokenizer
from scipy.signal import butter, sosfiltfilt
SR, TRAME = 24000, 600; VOIX = {'gb': 'bf_emma', 'us': 'af_heart'}
GRAVE, AIGU = butter(3, 1000, 'lowpass', fs=SR, output='sos'), butter(4, 2500, 'highpass', fs=SR, output='sos')
TTS, MODELE = os.environ.get('TTS', '/home/claude/tts/'), os.environ.get('MODELE', '/home/claude/dico/voix/kokoro-v1.0-duree.onnx')

class Voix:
    def __init__(s, fils=2):
        o = rt.SessionOptions(); o.intra_op_num_threads = fils
        s.m = rt.InferenceSession(MODELE, o, providers=['CPUExecutionProvider']); s.v = np.load(TTS + 'voices-v1.0.bin'); s.v = {a: s.v[n] for a, n in VOIX.items()}; s.t = Tokenizer()
    def liste(s, P, acc, vitesse=.9, pause=4):
        """P : sons de chaque mot. Rend un tableau par mot."""
        J, bornes, mini = [], [], []
        for i, p in enumerate(P):
            k = s.t.tokenize(p); a = len(J); J += k; mini += [0] * len(k); bornes.append((a, len(J))); suite = i + 1 < len(P)
            f = s.t.tokenize('.') + (s.t.tokenize(' ') if suite else []); J += f; mini += [pause if suite else 0] * len(f)      # sans durée imposée, le modèle enchaîne les mots presque sans silence
        x, d = s.m.run(None, {'tokens': np.array([[0, *J, 0]], dtype=np.int64), 'style': s.v[acc][min(len(J), 510) - 1].astype('float32').reshape(1, -1), 'speed': np.array([vitesse], dtype='float32'), 'mini': np.array([[0, *mini, 0]], dtype='float32')})
        bord = np.concatenate([[0], np.cumsum(d.ravel())]).astype(int) * TRAME          # bord[j+1] : début du j-ième son (le premier jeton est un blanc)
        x = x.ravel(); E, B = enveloppe(x), (enveloppe(sosfiltfilt(GRAVE, x)), enveloppe(sosfiltfilt(AIGU, x))); return [coupe(x, E, bord[a + 1], bord[b + 1], bord[bornes[i + 1][0] + 1] if i + 1 < len(P) else len(x) + 4 * TRAME, P[i], bord[b], B) for i, (a, b) in enumerate(bornes)]

def enveloppe(x, w=240): return np.convolve(np.abs(x), np.ones(w) / w, 'same')
MS = SR // 1000
OBS = 'ptkbdɡʧʤfθvðszʃʒʔɾ'
def parasite(E, B, c, h, m, tard):
    """Après une consonne finale, le modèle ajoute souvent une petite voyelle (« big » dit « bigue »). Rend la fin sans elle.
    c : début annoncé de cette consonne, qui tombe sur l'explosion d'un p, d'un t, d'un k ; h : fin trouvée jusqu'ici."""
    El, Eh = B; ms = MS
    if tard in 'ptkʧsʃfθʔɾ':      # consonne sourde : rien de grave ne doit durer après elle
        g = c + 8 * ms; r = (El[g:h] > .035 * m) & (El[g:h] > 1.3 * Eh[g:h]); n = 22 * ms
    elif tard in 'zʒʤ':      # souffle sonore : la voyelle revient quand l'aigu est retombé
        g = c + 30 * ms; r = (El[g:h] > .07 * m) & (El[g:h] > 2.5 * Eh[g:h]); n = 22 * ms
    elif tard in 'bdɡvð':      # tenue sonore, puis relâchement : on garde la tenue et un début de relâchement
        d, f = max(0, c - 45 * ms), min(h, c + 45 * ms)
        if f - d < 10 * ms: return h
        t = d + int(np.argmin(E[d:f])); return min(h, t + 38 * ms) if h - t > 50 * ms and E[t:h].max() > max(1.8 * E[t], .08 * m) else h
    else: return h
    if len(r) < n: return h
    k = np.where(np.convolve(r, np.ones(n), 'valid') >= n - .5)[0]      # première plage grave d'au moins 22 ms
    if not len(k): return h
    t = g + int(k[0]); d = max(c, t - 60 * ms); return min(h, d + int(np.argmin(E[d:t + 1])) + 6 * ms)

def coupe(x, E, a, b, suiv, p='', c=None, B=None):
    """Le mot seul, de a à b (durées annoncées), bords adoucis, même volume pour tous.
    Mesuré : la voyelle commence sur la borne a, et la consonne qui la précède, environ 105 ms plus tôt (75 pour une voyelle initiale).
    Début : dernier silence avant le mot. Le modèle étire parfois un n, un m ou un l sur toute la pause : la consonne est alors ramenée à sa longueur normale.
    Fin : premier silence, puis l'explosion d'un t, d'un k, d'un d… qui vient après sa tenue silencieuse, si elle est là."""
    m = E[max(0, a - TRAME):b].max()
    if m < 1e-4: return np.zeros(0, 'float32')
    q = p.replace('ˈ', '').replace('ˌ', '').replace('ː', ''); tot, tard = q[:1], q[-1:]; seuil = max(.0025, m * .015)
    g = max(0, a - 7 * TRAME); av = np.where(E[g:max(g + 1, a - TRAME // 2)] < seuil)[0]; force = False
    if len(av): g += int(av[-1])
    elif tot in 'ptkbdɡʧʤ': g += int(np.argmin(E[g:max(g + 1, a - TRAME // 2)]))
    elif tot in 'aæɑɒɔəɛɜɪiʊuʌɐᵻAIOQWY': g = max(0, a - 110 * MS); g += int(np.argmin(E[g:max(g + 1, a - 40 * MS)]))
    else: g, force = max(0, a - 105 * MS), True
    if tot in 'nmlɹwjvð' and g < a - 130 * MS: g, force = a - 105 * MS, True
    lim = min(len(x), max(b + TRAME, suiv - 95 * MS)); d = max(a, b - TRAME); ap = np.where(E[d:lim] < seuil)[0]; doux = False
    if len(ap):
        h = d + int(ap[0]); long = 75 if tard in 'ptkbdɡʧʤʔɾ' else 170 if tard in 'fθvðszʃʒ' else 0
        for _ in range(2 if long else 0):
            u = np.where(E[h:min(lim, h + 125 * MS)] >= seuil * 1.6)[0]
            if not len(u): break
            u = h + int(u[0]); v = np.where(E[u:lim] < seuil)[0]
            if not len(v) or v[0] > long * MS or E[u:u + v[0] + 1].max() < m * .03: break      # sans silence ensuite, c'est déjà le mot suivant
            h = u + int(v[0])
    else: h, doux = max(a, b) + int(np.argmin(E[max(a, b):lim])) if lim > max(a, b) else lim, True
    if c is not None and h > c:
        h2 = parasite(E, B, c, h, m, tard)
        if h2 < h: h, doux = h2, E[h2 - 1] > seuil * 2
    fin = np.where(E[g:h] > seuil)[0]
    if len(fin): h = min(h, g + int(fin[-1]) + 10 * MS)      # silence de fin
    y = x[g if force else max(0, g - 12 * MS):min(len(x), h + (8 if doux and tard in OBS else 30) * MS)].copy(); n, k = (22 if force else 8) * MS, (45 if doux and tard not in OBS else 25) * MS; y[:n] *= np.linspace(0, 1, n); y[-k:] *= np.linspace(1, 0, k)
    w = 20 * MS; q = len(y) // w; r = np.sqrt((y[:q * w].reshape(q, w) ** 2).mean(1)); v = r[r > r.max() * .15].mean(); return (y * min(.1 / v, .92 / np.abs(y).max())).astype('float32')

def ordre(M, acc, lot):
    """Listes de huit : un mot en n, m ou l passe en tête quand il y en a un, là où le modèle ne peut pas l'étirer"""
    f = lambda o: o[acc].replace('ˈ', '').replace('ˌ', '')[0] in 'nml'; A, B = [o for o in M if f(o)], [o for o in M if not f(o)]; T = []
    while A or B: G = [A.pop() if A else B.pop()]; G += [B.pop() if B else A.pop() for _ in range(min(lot - 1, len(A) + len(B)))]; T.append(G)
    return T

def main(liste, out, lot=8):
    L = json.load(open(liste, encoding='utf-8')); os.makedirs(out, exist_ok=True); V = Voix(int(os.environ.get('FILS', 2))); BLOC = 200
    for b in range(0, len(L), BLOC):
        for acc in ('gb', 'us'):
            f = f'{out}/{b // BLOC:04d}-{acc}.npz'
            if os.path.exists(f): continue
            M = [o for o in L[b:b + BLOC] if o.get(acc)]; random.Random(b).shuffle(M); S = {}
            for G in ordre(M, acc, lot):
                for o, y in zip(G, V.liste([o[acc] for o in G], acc)): S[o['k']] = np.round(y * 32767).astype('int16')
            np.savez(f + '.tmp.npz', cles=np.array(list(S)), fins=np.cumsum([len(y) for y in S.values()]), son=np.concatenate(list(S.values()))); os.replace(f + '.tmp.npz', f)
        print(b + BLOC, '/', len(L), flush=True)
if __name__ == '__main__': main(sys.argv[1], sys.argv[2])
