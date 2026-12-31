"""Le sens montré est-il celui de la phrase traduite ? Croise chaque mot anglais avec la traduction, écrite à la main, de sa phrase.
   node fabrique/traductions/releve.js /tmp/releve.jsonl && python3 fabrique/traductions/croise.py /tmp/releve.jsonl [exercice…]
   Une ligne par désaccord : le mot, ce que dit la note, puis le sens que la phrase semble employer. Tous ne sont pas des erreurs (« compagnie » pour « société ») :
   c'est une liste à relire. « --compte » : seulement les totaux."""
import collections, json, os, re, sys, unicodedata
ICI = os.path.dirname(os.path.abspath(__file__)); F = sys.argv[1]; SEUL = [a for a in sys.argv[2:] if a[0] != '-']
R = [json.loads(l) for l in open(F)]; C = json.load(open(re.sub(r'\.jsonl$', '', F) + '.sens.json')); PF = json.load(open(ICI + '/phrases-fr.json'))
na = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s.lower().replace('œ', 'oe')) if not unicodedata.combining(c))
VIDE = set('de du des la le les un une et ou en au aux se son sa ses pour par sur avec dans que qui quelque quelqu quelqun chose d l s a pas ne plus etre avoir faire tres sans soi'.split())
IRR = {k: v.split() for k, v in {'prendre': 'pren pris', 'tenir': 'ten tien tint', 'venir': 'ven vien vin', 'obtenir': 'obten obtien obtint', 'recevoir': 'recev reco recu', 'devoir': 'dev doi du', 'pouvoir': 'pouv peu pui',
       'vouloir': 'voul veu voudr', 'savoir': 'sav sai saur su', 'voir': 'voi voy ver vu', 'aller': 'all va ir vont', 'etre': 'est son ser eta', 'avoir': 'av a ont aur eu', 'faire': 'fai fass fer fon', 'dire': 'dir dit dis', 'mettre': 'mett met mis',
       'partir': 'part par', 'rendre': 'rend', 'vendre': 'vend', 'lire': 'lir lis lit lu', 'ecrire': 'ecri', 'suivre': 'suiv sui', 'vivre': 'viv vi vec', 'boire': 'boi buv bu', 'croire': 'croi croy cru', 'connaitre': 'connai connu', 'conduire': 'condui',
       'construire': 'constru', 'produire': 'produi', 'ouvrir': 'ouvr ouver', 'offrir': 'offr offer', 'courir': 'cour', 'sortir': 'sort sor', 'dormir': 'dorm dor', 'servir': 'serv ser', 'sentir': 'sent sen', 'envoyer': 'envo enver', 'payer': 'pay pai',
       'essayer': 'essa', 'appeler': 'appel', 'jeter': 'jet', 'acheter': 'achet', 'joindre': 'joi', 'rejoindre': 'rejoi', 'peindre': 'pei', 'craindre': 'crai', 'resoudre': 'resou', 'convaincre': 'convain', 'perdre': 'perd', 'attendre': 'atten',
       'repondre': 'repon', 'apprendre': 'appren appri', 'comprendre': 'compren compri', 'maintenir': 'maint', 'retenir': 'reten retien', 'contenir': 'conten contien', 'convenir': 'conven convien', 'prevoir': 'prev', 'permettre': 'permet permi',
       'promettre': 'promet promi', 'admettre': 'admet admi', 'remettre': 'remet remi', 'inscrire': 'inscri', 'decrire': 'decri', 'elire': 'eli elu', 'plaire': 'plai plu', 'reduire': 'redui', 'traduire': 'tradui', 'interdire': 'interdi',
       'naitre': 'nai ne', 'mourir': 'mour meur mort', 'vieux': 'vieu vieil', 'nouveau': 'nouve', 'beau': 'beau bel', 'travail': 'trava', 'journal': 'journa', 'oeil': 'oeil yeux', 'ciel': 'ciel cieux'}.items()}
def racines(mot):
    m = na(mot)
    if m in IRR: return IRR[m]
    if len(m) <= 4: return [m]
    m2 = re.sub(r'(issement|issant|ement|ment|ation|ition|euse|eur|rice|ier|iere|er|ir|re|oir|es|e|s|x)$', '', m); return [m2 if len(m2) >= 4 else m[:4]]
def present(tr, jet):   # une des traductions, séparées par « , » ou « ; », est-elle dans la phrase ?
    for p in re.split(r'[,;/]', re.sub(r'\([^)]*\)|«[^»]*»', '', tr)):
        ms = [x for x in re.findall(r'[a-zà-ÿœ]+', p.lower()) if na(x) not in VIDE]
        if ms and all(any((j.startswith(r) if len(r) > 3 else (j in (r, r + 's') or (len(r) >= 2 and len(na(x)) > 4 and j.startswith(r)))) for r in racines(x) for j in jet) for x in ms): return p.strip()
    return None
PH = {(r[0], r[1]): r[10] for r in R if r[10]}; G = collections.defaultdict(list); n = collections.Counter()
for u, s, i, mot, base, p, tr, sous, forme, ex, _, trex in R:
    if (SEUL and u not in SEUL) or ex or not base or sous == 'auxiliaire' or p not in ('n', 'v', 'a', 'r'): continue
    l = PH[(u, s)]; fr = PF.get(l)
    if not fr: continue
    n['mots'] += 1; jet = re.findall(r'[a-z]+', na(fr))
    if present(tr, jet): n['confirmés'] += 1; continue
    w = re.sub(r"'s$|'$", '', mot.replace('’', "'").lower())
    cand = next(((b, cp, a) for b, cp, S, m in C.get(w, []) for sens in ([m] if m else []) + S for t in re.split(r' ?; ?', sens) if t != tr for a in [present(t, jet)] if a), None)
    if not cand: n['sans preuve'] += 1; continue
    n['à relire'] += 1; G[(base.lower(), p, tr) + cand].append((u, mot, l))
print(', '.join(f'{v} {k}' for k, v in n.items()))
if '--compte' not in sys.argv:
    for (b, p, tr, cb, cp, ct), V in sorted(G.items(), key=lambda g: -len(g[1])):
        ou = lambda v: v[0] + ' …' + v[2][max(0, v[2].lower().find(v[1].lower()) - 20):v[2].lower().find(v[1].lower()) + 24].replace('\n', ' ')
        print(f"{b} {p} « {tr} » → {'' if cb.lower() == b else cb + ' '}{cp} {ct} ×{len(V)} : " + ' | '.join(ou(v) for v in V[:3]))
