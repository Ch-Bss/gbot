"""Liste des mots à enregistrer, du plus utile au moins utile, avec leurs sons dans les deux accents.
Usage : python liste.py vocab.json textes.json en.json fr.json cap.json liste.json   (il faut le paquet wordfreq)
1. nos fiches TOEIC ; 2. les mots de nos questions, les jours, mois et pays ; 3. les autres par fréquence, avec un avantage aux traductions des mots français courants."""
import sys, json, re, collections
from wordfreq import zipf_frequency as Z, top_n_list
from prononciation import sons, brut
vocab, textes, en, fr, cap = (json.load(open(f, encoding='utf-8')) for f in sys.argv[1:6]); N = {'noun': 'n', 'verb': 'v', 'adjective': 'a', 'adverb': 'r'}; P = {'n.': 'n', 'v.': 'v', 'adj.': 'a', 'adv.': 'r'}
def depuis_api(t, acc):
    """Sons d'après la phonétique d'une de nos fiches, pour les mots que le lexique ignore"""
    if not t: return None
    t = t.strip('/ ').replace('(', '').replace(')', '').replace('.', '').replace('ɚ', 'ər').replace('ɝː', 'ɜːr').replace('ɝ', 'ɜːr').replace('g', 'ɡ')
    for a, b in (('əʊ', 'Q'), ('oʊ', 'O'), ('eɪ', 'A'), ('aɪ', 'I'), ('aʊ', 'W'), ('ɔɪ', 'Y'), ('tʃ', 'ʧ'), ('dʒ', 'ʤ'), ('eə', 'ɛː'), ('l̩', 'ᵊl'), ('n̩', 'ᵊn'), ('e', 'ɛ'), ('r', 'ɹ')): t = t.replace(a, b)
    if acc == 'us': t = t.replace('ː', '').replace('Q', 'O').replace('ɒ', 'ɑ')
    else: t = t.replace('æ', 'a')
    # l'accent tonique se place juste avant la voyelle
    return ' '.join(re.sub(r'([ˈˌ])([^aeiouæɑɒɔəɛɜɪʊʌɐᵻAIOQWYᵊ ]*)', r'\2\1', m) for m in t.split())
GROS = re.compile(r'fuck|shit|cunt|nigg|faggot|\bfag|asshole|arsehole|\bwank|\bcum\b|jizz|\bslut|whore|\bbitch|motherf|blowjob|bollock|\bdildo|\bpussy|\btwat|\bprick\b|\btits?\b|\bboner|cocksuck|\bdyke|\bspic\b|\bkike|\bchink\b|\bwetback|\btranny')
vus, L = set(), []
def ajoute(w, pos=None, fiche=None, variante=''):
    k = w + variante
    if k in vus or GROS.search(k) or re.search(r"[./]|^'", k): return
    vus.add(k); a, b = (sons(w, c, pos) or (depuis_api(fiche.get('uk') if c == 'gb' else fiche.get('us') or fiche.get('uk'), c) if fiche else None) for c in ('gb', 'us'))
    if a or b: L.append({'k': k, 'gb': a, 'us': b})
def variantes(w, G):
    """« record », nom et verbe : deux sons quand le lexique les distingue"""
    p0 = N.get(G[0][0])
    for p in dict.fromkeys(N.get(g[0]) for g in G):
        if p and p != p0 and (brut(w, 'gb', p) != brut(w, 'gb', p0) or brut(w, 'us', p) != brut(w, 'us', p0)): ajoute(w, p, variante='#' + p)
def entree(w):
    v = en.get(w)
    if v: ajoute(w, N.get(v[0][0][0])); variantes(w, v[0])
for v in vocab:
    w = re.sub(r'^to ', '', v['w']); ajoute(w, P.get(v['pos']), v)
    if w in en: variantes(w, en[w][0])
n1 = len(L)
def formes(w, irr):
    yield w
    if w in irr: yield irr[w]
    for s, r in (("'s", ''), ('ies', 'y'), ('es', ''), ('s', ''), ('ied', 'y'), ('ed', ''), ('ed', 'e'), ('ing', ''), ('ing', 'e'), ('er', ''), ('er', 'e'), ('est', ''), ('est', 'e'), ('ier', 'y'), ('iest', 'y'), ('ly', '')):
        if w.endswith(s) and len(w) > len(s) + 1:
            b = w[:-len(s)] + r; yield b
            if len(b) > 2 and b[-1] == b[-2]: yield b[:-1]
irr = {}
for r in textes['irr']:
    b = re.sub(r'^to ', '', r[0].lower()).strip()
    for c in r[1:3]:
        for f in re.split(r'[/,]| ou ', c.lower()): irr.setdefault(f.strip(), b)
C = collections.Counter(m.lower().replace('’', "'").strip("'-") for t in textes['T'] for m in re.findall(r"[A-Za-z][A-Za-z'’-]*", t['t']))
for w, _ in C.most_common():
    b = next((f for f in formes(w, irr) if f in en), None)
    if b: entree(b)
tout = ' ' + re.sub(r'[^a-z\' -]+', ' ', ' '.join(t['t'] for t in textes['T']).lower().replace('’', "'")) + ' '
for w in en:
    if ' ' in w and f' {w} ' in tout: entree(w)
SIGLES = set('CEO TV UK USA US EU NATO PIN DVD CD GDP VAT HR PR ID PDF FAQ SUV MBA NGO VIP GPS DNA UN PhD BBC ETA ASAP CV IT AM PM'.split())
for w, v in sorted(cap.items(), key=lambda t: -Z(t[0], 'en')):
    if w in SIGLES or Z(w, 'en') >= 3.8 and re.match(r'^[A-Z][a-z]{2,}$', w) and w.lower() not in en and (len(v) > 2 or w in ('Internet', 'Paris')): ajoute(w)
n2 = len(L); trad = set()
for w in fr:
    if ' ' not in w and Z(w, 'fr') >= 3.6:
        for g in fr[w][:2]:
            for t in re.split(r'[,;]', re.sub(r'\([^)]*\)', '', g[1]))[:3]:
                t = re.sub(r'^(to|a|an|the) ', '', t.strip().lower())
                if t in en: trad.add(t)
PART = set('up out off on in down away back over through about around for to with into after along by forward apart aside together of from at'.split())
def poids(w):
    M = re.split('[ -]', w); b = .35 if w in trad else 0
    if len(M) == 1: return Z(w, 'en') + b
    return b + (min(Z(m, 'en') for m in M if m) - 1.7 if len(M) == 2 and M[1] in PART else min(Z(m, 'en') for m in M if m) - 2.6 if len(M) <= 3 else 0)
for w in sorted(en, key=lambda w: -poids(w)):
    if poids(w) >= 2.4: entree(w)
json.dump(L, open(sys.argv[6], 'w', encoding='utf-8'), ensure_ascii=False); print('fiches', n1, '· questions, jours, pays', n2 - n1, '· par fréquence', len(L) - n2, '· total', len(L), '· sans un des accents', sum(not (o['gb'] and o['us']) for o in L))
