"""Fabrique le dictionnaire de l'application (src/dico/) : anglais-français, français-anglais, formes conjuguées, phonétique, fréquence.
Usage : python donnees.py <dossier de travail> <src/dico>
Le dossier de travail contient en.json, cap.json, fr.json (paquets npm @langle/en-fr et @langle/fr-en, CC BY-SA 4.0, d'après les Wiktionnaires anglais et français)
et formes-fr.tsv (« French-English Wiktionary dictionary.tsv » de Vuizur/Wiktionary-Dictionaries, CC BY-SA). Il faut le paquet wordfreq.

en.json    : ["mot \\t sens \\t phonétique UK \\t phonétique US (vide si identique) \\t fréquence", …]   sens : « n:problème|v:publier », nature sur une lettre
fr.json    : ["mot \\t sens anglais \\t fréquence", …]
formes.json: {"en": ["go went goes gone", …], "fr": ["aller vais va allons…", …], "var": {"record": {"v": ["/rɪˈkɔːd/", "/rəˈkɔːrd/"]}}}"""
import sys, json, re, collections, unicodedata, os
from pathlib import Path
from wordfreq import zipf_frequency as Z
from prononciation import sons, api, brut
T, OUT = Path(sys.argv[1]), Path(sys.argv[2]); en, cap, fr = (json.loads((T / f).read_text(encoding='utf-8')) for f in ('en.json', 'cap.json', 'fr.json'))
cle = lambda s: re.sub(r"[^a-z0-9]+", ' ', re.sub('[\u0300-\u036f]', '', unicodedata.normalize('NFD', s.lower().replace('œ', 'oe').replace('æ', 'ae')))).strip()      # même règle que dans js/dico.js
NAT = {'noun': 'n', 'verb': 'v', 'adjective': 'a', 'adverb': 'r', 'preposition': 'p', 'postposition': 'p', 'conjunction': 'c', 'pronoun': 'o', 'determiner': 'd', 'article': 'd', 'interjection': 'i', 'numeral': 'u', 'proper noun': 'm', 'phrase': 'x', 'prepositional phrase': 'x', 'proverb': 'x', 'abbreviation': 'b', 'auxiliary': 'v', 'particle': 't', 'contraction': 'x', 'onomatopoeia': 'i'}
GROS = re.compile(r"fuck|\bshit|bullshit|cunt|nigg|faggot|\bfag\b|\bfags\b|asshole|arsehole|\bwank|\bcum\b|cumshot|jizz|\bslut|whore|\bbitch|motherf|blow ?job|hand ?job|rim ?job|bollock|\bdildo|\bpussy\b|\btwat|\bprick\b|\btits?\b|\btitty|\bboner|cocksuck|\bdyke\b|\bspic\b|\bkike|\bchink\b|\bwetback|\btranny|\bcock\b|\bdick\b|dickhead|gang ?bang|bukkake|\bpiss|\bturd\b|\bclit\b|\bqueef|\bgook\b|\bcoon\b|\bpaki\b|towelhead|raghead|\bsperm dump|\bbutt ?hole|\bbutt ?plug|creampie|\bmilf\b|\bdogging\b|\bfelch|\bsnatch\b.*vag|\bhorny\b|\bskank|\bpimp\b|doggy style|doggystyle|\brape\b(?!seed)|anal sex|oral sex|sixty-nine", re.I)
GROSFR = re.compile(r"encul|\bputain|\bputes?\b|\bsalope|connard|connasse|\bcon\b|\bconne\b|\bcouille|\bbite\b|\bchatte\b|\bniqu|\bbais(er|é|ée|age)\b|\bbranl|\bmerd|\bpétasse|\bpédé|\btapette\b|\bnègre|négresse|\bbougnoul|\byoupin|\bgouine|\btantouze|\bgougnott|\bfoutre\b|\bsuceu|\bcul\b|\bchiott|\bchier\b|\bchieu|\bpouffiasse|\bgarce\b|\bnichon|\bzob\b|\bburnes\b|\bbicot\b|\braton\b", re.I)
SALE = re.compile(r"\bvagin|\bpénis|\bsperme|\béjacul|\bfellation|cunniling|\bcoït|\borgasm|sodomi|pornograph|masturb|prostitu|\bverge\b|testicul|\banus\b|enculer|baiser \(|baiser,|vulgaire|\binjure raciale|raciste\)|\bsexe masculin|\bsexe féminin|\bchatte\b|\bbite\b|\bcouille|\bputain|\bsalope|\bcunt\b|\bpussy|\bfuck|\bprick\b|\bpenis|\bvagina|\bejaculat|\bsemen\b|blow job|\bslut\b|\bwhore|fils de pute|\bencul|\benfoir|\bsalopard|\bsalaud|\bchiant|\bemmerd|\bbaise\b|\bniquer|\bbordel\b|\bconnard", re.I)

def propre(t, n=110):
    t = re.sub(r"\s+", ' ', t.replace("'", '’')).strip(); t = re.split(r"\s*\.?\s*Note d’usage|\s*Remarque\s*:", t)[0].strip(' ;,'); t = re.sub(r"\((?:1|2) ?: ?", '(', t); t = re.sub(r"\s*\.\s*(Superlatif|Comparatif|Pronom|Relatif|Titre)\b.*$", '', t)
    if re.search(r"[a-zéè)]\.$", t) and len(t) > 12: t = t[:-1]
    t = re.sub(r"\s*\(?[Dd]éfinition manquante ou à compléter\.?\s*(?:\(Ajouter\))?\)?\s*|\s*Étymologie manquante.*$|\((?:nomenclature|nom) UICPA\)\s*|\\[^\\]*\\\*?\s*(?:\([A-Z][a-zé]+\)\s*)?|\s*#[0-9A-F]{3,6}\b|\s*\(\d+\)|\bbitransitif\s+|[\[\]~]|\s*→ voir.*$|\s*[;.]\s*[Vv]oir aussi .*$|\s*\((?:mais )?voir [^)]*\)|(?<=,) ≈ in \w+,", '', t).replace('≈ ', '').strip(' ;,'); t = t[:-1] if t.endswith('.') and not t.endswith('..') and t.count('.') == 1 and len(t) > 12 else t
    t = re.sub(r"\s*\((?:voir aussi|see also|cf\.?)[^)]*\)", '', t); t = re.sub(r"\s*—\s*(?:voir aussi|see also).*$", '', t)
    if len(t) > n: t = t[:n].rsplit(' ', 1)[0].rstrip(' ,;:(—') + '…'; t = t if t.count('(') <= t.count(')') else t.rsplit('(', 1)[0].rstrip(' ,;') or t
    return t.replace('|', '/').replace('\t', ' ')

MOTSGROS = re.compile(r"\bputes?\b|\bputain|\bsalope|\bencul|connard|connasse|\bcon\b|\bconne\b|\bcouille|\bbite\b|(?<!pique-)\bniqu|\bbranl(?!ant)|\bmerd|-merde\b|\bpétasse|\bpédé|\btapette\b(?! à)|\bnègre\b|négresse|\bfoutre\b|\bcul\b(?!-| sec| de )|\bchiott|\bchier\b|\bchieu|\bnichon|\bzob\b|membre viril", re.I)
def poli(t):   # retire les mots grossiers d'une traduction, garde le reste du sens
    return ', '.join(y for y in (x.strip() for x in re.split(r",\s(?![^(]*\))", t)) if not MOTSGROS.search(y)) if MOTSGROS.search(t) else t
def sens(G, mx, gros, francais=False):
    """Sens nettoyés, sans doublon ; renvois (« prétérit de ») à part"""
    out, vus, renvois = [], collections.defaultdict(set), []
    for g in G:
        p = NAT.get(g[0])
        if not p: continue
        if len(g) > 3 and g[3]: renvois.append((g[3], propre(g[1]))); continue
        if SALE.search(g[1]) or gros.search(g[1]): continue
        t = propre(g[1]); t = poli(t) if gros is GROS and francais else t; parts = {cle(x) for x in re.split(r"[,;]", re.sub(r"\([^)]*\)", '', t)) if cle(x)}
        if not t or not parts or parts <= vus[p] or re.match(r":|→|[Vv]oir \w+$", t): continue
        vus[p] |= parts; out.append((p, t))
        if len(out) >= mx: break
    return out, renvois

SIGLES = set('CEO TV UK USA US EU NATO PIN DVD CD GDP VAT HR PR ID PDF FAQ SUV MBA NGO VIP GPS DNA UN PhD BBC ETA ASAP CV IT AM PM ATM CFO COO CTO B2B HQ IPO KPI R&D RSVP PTO'.split())
CAPITALES = json.loads((Path(__file__).parent / 'sigles.json').read_text(encoding='utf-8')) if (Path(__file__).parent / 'sigles.json').exists() else {}
E, FORMES, VAR = {}, collections.defaultdict(list), {}
def freq(w):
    M = [m for m in re.split(r"[ \-]", w) if m]
    if len(M) == 1: return Z(w, 'en')
    return max(0, min(Z(m, 'en') for m in M) - (1.7 if len(M) == 2 and M[1] in PART else 2.6 if len(M) <= 3 else 3.4))
PART = set('up out off on in down away back over through about around for to with into after along by forward apart aside together of from at'.split())
ALPHA = re.compile(r"^[A-Za-zÀ-ÿœæ0-9][A-Za-zÀ-ÿœæ0-9'’ .&-]*$")
for w, v in en.items():
    if not ALPHA.match(w) or GROS.search(w) or w.endswith('.') and len(w) > 6: continue
    S, R = sens(v[0], 7, GROS, True)
    if S: E[w] = S + ([('z', R[0][1])] if R else [])
    elif R: FORMES[R[0][0]].append((w, R[0][1]))
for w, v in cap.items():
    if w in CAPITALES: continue
    if not (w in SIGLES or Z(w, 'en') >= 3.0 and re.match(r"^[A-Z][a-zé]{2,}(?: [A-Z][a-z]+)?$", w) and (len(v) > 2 or w in ('Internet', 'Paris'))) or w.lower() in E and Z(w, 'en') < 4: continue
    S, R = sens(v[0], 3, GROS, True)
    if S and not re.search(r"nom de famille|prénom|chanteu|acteur|actrice|écrivain|footballeur|joueur|album|film|série|groupe de", S[0][1]): E[w] = S
for w, t in CAPITALES.items(): E[w] = [('b', t)]
E['I'] = [('o', 'je')]
def minuscule(w, p, t):   # « D’abord », « S’occuper de » : majuscule de phrase dans la source ; les noms propres gardent la leur
    if w[0].isupper() or p in 'mzb' or not re.match(r"[A-ZÉÈÊÀÇÔÎ][a-zéèêàçôîûœ’-]", t): return t
    if p == 'n': return t[0].lower() + t[1:] if re.match(r"(L’|D’|N’|Quelqu’un|Sous-|(Page|Navigateur|Clé|Adresse|Un|Ticket|Pause|Sauce|Capteur|Grammaire|Accusation|Fermeture|Abréviation)\b)", t) else t
    if re.match(r"(Noël|Jésus|Dieu|Doux Jésus|Pâques|Arizona)\b", t): return t
    return t.lower() if p == 'a' and ' ' not in t else t[0].lower() + t[1:]
E = {w: [(p, minuscule(w, p, t)) for p, t in S] for w, S in E.items()}
morceaux = lambda t: [x.strip() for x in re.split(r"[,;](?![^(]*\))", t) if x.strip()]
mc = lambda x: cle(re.sub(r"\([^)]*\)", '', x))
for l in (Path(__file__).parent / 'corrections.txt').read_text(encoding='utf-8').splitlines():
    if not l.strip() or l[0] == '#': continue
    op, (w, *N) = l[0], [x.strip() for x in l[1:].replace("'", '’').split('|')]; w = w.replace('’', "'")
    if op == '-': E.pop(w, None); continue
    N = [(x[0], x[2:].strip()) for x in N]; S = E.get(w, [])
    if op == '=': S = N
    for p, t in N if op != '=' else []:
        if op == '<':   # en tête de sa nature, sans changer la nature principale du mot
            neuf = {mc(x) for x in morceaux(t)}; i = next((n for n, (q, _) in enumerate(S) if q == p), len(S) - (bool(S) and S[-1][0] == 'z')); S = S[:i] + [(p, t)] + [(q, u) for q, u in S[i:] if not (q == p and {mc(x) for x in morceaux(u)} <= neuf)]
        else:
            deja = {mc(x) for q, u in S if q == p for x in morceaux(u)}; t = ', '.join(x for x in morceaux(t) if mc(x) not in deja)
            if t: i = max([n for n, (q, _) in enumerate(S) if q == p] or [len(S) - 1 - (bool(S) and S[-1][0] == 'z')]) + 1; S = S[:i] + [(p, t)] + S[i:]
    E[w] = S
# formes irrégulières
IRR = {}; part = 'verbes'
for l in (Path(__file__).parent / 'irreguliers.txt').read_text(encoding='utf-8').splitlines():
    if l.startswith('#') or not l.strip(): continue
    if l.startswith('='): part = l[1:].strip(); continue
    b, *f = l.split(); IRR.setdefault(b, []).extend(x for c in f for x in c.split('/') if x != b)
LIGNES = []
for w, S in E.items():
    p0 = S[0][0]; g, u = (sons(w, a, p0) for a in ('gb', 'us')); g, u = api(g, 'gb') if g else '', api(u, 'us') if u else ''
    if ' ' not in w:
        for p in dict.fromkeys(p for p, _ in S):
            if p in 'nvar' and p != p0 and p0 in 'nvar' and (brut(w, 'gb', p) != brut(w, 'gb', p0) or brut(w, 'us', p) != brut(w, 'us', p0)): VAR.setdefault(w, {})[p] = [api(sons(w, 'gb', p), 'gb'), api(sons(w, 'us', p), 'us')]
    LIGNES.append((cle(w), w, '\t'.join([w, '|'.join(p + ':' + t for p, t in S), g.strip('/'), '' if u == g else u.strip('/'), str(round(freq(w) * 10))])))
LIGNES.sort(key=lambda t: (t[0], t[1])); OUT.mkdir(parents=True, exist_ok=True)
def ecrit(nom, o):
    t = '[\n' + ',\n'.join(json.dumps(x, ensure_ascii=False) for x in o) + '\n]\n' if isinstance(o, list) else json.dumps(o, ensure_ascii=False, separators=(',', ':')); (OUT / nom).write_text(t, encoding='utf-8'); print(nom, len(o), 'entrées', round(len(t.encode()) / 1e6, 2), 'Mo')
ecrit('en.json', [l for _, _, l in LIGNES])
# français
F = {}
for w, v in fr.items():
    if not ALPHA.match(w) or GROSFR.search(w): continue
    S, R = sens([[g[0], re.sub(r"^\((?:transitive|intransitive|reflexive|figurative|figuratively|literally|informal|colloquial|dated|archaic)\) ", '', g[1])] for g in v if g[0] not in ('character', 'symbol')], 6, GROS)
    S = [(p, t.replace('’', "'")) for p, t in S if not re.match(r"(alternative (form|spelling|letter-case form)|nonstandard spelling|misspelling|obsolete (form|spelling)|plural|feminine|masculine) (plural )?of ", t)]
    if S and all(p == 'm' for p, _ in S): w = re.sub(r"(^|[ -])([a-zà-ÿ])(?!(?:e|u|es|a|t|ur)\b)", lambda m: m[1] + m[2].upper(), w)      # « allemagne » : la source écrit les noms propres sans majuscule
    if S and w not in F: F[w] = S
# pays, villes : repris du sens anglais-français (« Germany : Allemagne »)
for w, S in E.items():
    if w[0].isupper() and S[0][0] in 'm' and Z(w, 'en') >= 3.3:
        t = re.split(r"[,;(]", S[0][1])[0].strip().replace('’', "'")
        if re.match(r"^[A-ZÉÈÎÔ][\w' -]{2,24}$", t) and t not in F and t not in ('Ville', 'Fumée', 'Bête', 'Coupe', 'Fils', 'Déesse', 'Sagesse'): F[t] = [('m', w)]
ecrit('fr.json', [l for _, l in sorted((cle(w), '\t'.join([w, '|'.join(p + ':' + t for p, t in S), str(round(Z(w, 'fr') * 10 if ' ' not in w else max(0, min(Z(m, 'fr') for m in w.split(' ')) - 2.6) * 10))])) for w, S in F.items())])
# formes : français d'après le Wiktionnaire (formes courantes seulement), anglais d'après irreguliers.txt et les renvois du dictionnaire
G = collections.defaultdict(list); vus = set()
for l in (T / 'formes-fr.tsv').read_text(encoding='utf-8').splitlines():
    t = l.split('\t')[0].split('|'); b = t[0]
    if b not in F: continue
    for f in t[1:]:
        if re.match(r"^[a-zà-ÿœæ'’-]+$", f) and f not in F and f != b and (f, b) not in vus and Z(f, 'fr') >= 2.3: vus.add((f, b)); G[b].append(f)
H = {b: list(dict.fromkeys(x for x in f if x not in E or x in ('was', 'were', 'went', 'better', 'worse', 'left', 'found', 'felt', 'fell', 'saw', 'ground', 'wound', 'bound', 'lay', 'born', 'lit', 'shot', 'shed', 'spoke', 'rose', 'wore', 'wove', 'dove', 'lives', 'leaves', 'people', 'has', 'does', 'is', 'are', 'am', 'been', 'had', 'did', 'done', 'known', 'lost', 'given', 'built', 'made', 'paid', 'told', 'best', 'least', 'less', 'more', 'most', 'worst', 'further', 'farther')) ) for b, f in IRR.items()}
H = {b: list(dict.fromkeys(f)) for b, f in IRR.items()}
for b, L in FORMES.items():
    b = re.sub(r"^to ", '', b)
    if b in E:
        for f, _ in L:
            if f not in H.get(b, []) and f not in E: H.setdefault(b, []).append(f)
ecrit('formes.json', {'en': [b + ' ' + ' '.join(f.replace(' ', '_') for f in L) for b, L in sorted(H.items()) if L], 'fr': [b.replace(' ', '_') + ' ' + ' '.join(L) for b, L in sorted(G.items())], 'irr': [' '.join([b] + f) for b, *f in (l.split() for l in (Path(__file__).parent / 'irreguliers.txt').read_text(encoding='utf-8').split('= pluriels')[0].splitlines() if l and l[0] != '#')], 'var': VAR})
print('anglais', len(E), '· avec phonétique', sum(1 for _, _, l in LIGNES if l.split('\t')[2]), '· français', len(F), '· formes françaises', sum(map(len, G.values())), '· formes anglaises', sum(map(len, H.values())), '· prononciations doubles', len(VAR))
