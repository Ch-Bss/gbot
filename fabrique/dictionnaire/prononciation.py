"""Prononciation d'un mot ou d'une expression, d'après le lexique de misaki (Apache 2.0) : sons du moteur Kokoro et phonétique affichée.
Usage : from prononciation import sons, api   ;   sons('record', 'us', 'v') -> 'ɹəkˈɔɹd'   ;   api(...) -> '/rəˈkɔːrd/'"""
import json, re, os
D = os.environ.get('MISAKI', '/home/claude/dico/misaki9/misaki/data/')
LEX = {a: [json.load(open(D + a + n, encoding='utf-8')) for n in ('_gold.json', '_silver.json')] for a in ('us', 'gb')}
POS = {'n': 'NOUN', 'v': 'VERB', 'a': 'ADJ', 'r': 'ADV'}
VOY = set('aeiouæɑɒɔəɛɜɪʊʌɐᵻAIOQWYyᵊ')

def brut(w, acc, pos=None):
    """Une forme du lexique, telle quelle"""
    for d in LEX[acc]:
        for k in dict.fromkeys((w, w.lower(), w.capitalize())):
            v = d.get(k)
            if v is None: continue
            if isinstance(v, dict): v = v.get(POS.get(pos), v.get('DEFAULT'))
            if v: return v
    return None

def flexion(w, acc, pos=None):
    """-s, -'s, -ed, -ing d'un mot connu (mêmes règles que misaki)"""
    def fin_s(p): return p + ('s' if p[-1] in 'ptkfθ' else 'ᵻz' if p[-1] in 'szʃʒʧʤ' and acc == 'us' else 'ɪz' if p[-1] in 'szʃʒʧʤ' else 'z')
    def fin_ed(p): return p + ('t' if p[-1] in 'pkfθʃsʧ' else ('ᵻd' if acc == 'us' else 'ɪd') if p[-1] in 'td' else 'd')
    for suf, bases, f in (("'s", lambda b: [b], fin_s), ('ies', lambda b: [b + 'y'], fin_s), ('es', lambda b: [b, b + 'e'], fin_s), ('s', lambda b: [b], fin_s), ('ied', lambda b: [b + 'y'], fin_ed), ('ed', lambda b: [b, b + 'e'] + ([b[:-1]] if len(b) > 2 and b[-1] == b[-2] else []), fin_ed),
                          ('ing', lambda b: [b, b + 'e'] + ([b[:-1]] if len(b) > 2 and b[-1] == b[-2] else []), lambda p: p + 'ɪŋ')):
        if w.endswith(suf) and len(w) > len(suf) + 1:
            for b in bases(w[:-len(suf)]):
                p = brut(b, acc, pos)
                if p: return f(p)
    return None

def un(w, acc, pos=None): return brut(w, acc, pos) or flexion(w, acc, pos)

def appuye(p):
    """Un mot dit seul porte toujours un accent tonique (« go », « to »)"""
    if 'ˈ' in p: return p
    if 'ˌ' in p: return p.replace('ˌ', 'ˈ', 1)
    i = next((i for i, c in enumerate(p) if c in VOY), None); return p if i is None else p[:i] + 'ˈ' + p[i:]

FAIBLES = {'a': 'ɐ', 'an': 'ɐn', 'of': 'əv', 'and': 'ənd'}
# mots absents du lexique, ou que la règle générale dit mal : (accent britannique, accent américain)
CORR = {'sommelier': ('sˈɒməljˌA', 'sˌʌməljˈA'), 'hotelier': ('hQtˈɛlɪˌA', 'hˌOtəljˈA'), 'wear and tear': ('wˈɛːɹ ənd tˈɛː', 'wˈɛɹ ənd tˈɛɹ'), 'router': (None, 'ɹˈWɾəɹ'), 'contents': ('kˈɒntɛnts', 'kˈɑntɛnts'),
        'have to': ('hˈaf tə', 'hˈæf tə'), 'used to': ('jˈuːst tə', 'jˈust tə'), 'Wi-Fi': ('wˈIfI', 'wˈIfI'), 'DVD': ('dˌiːviːdˈiː', 'dˌividˈi'), 'USB': ('jˌuːɛsbˈiː', 'jˌuɛsbˈi'), 'non-profit': ('nˌɒnpɹˈɒfɪt', 'nˌɑnpɹˈɑfət'), 'flyswatter': ('flˈIswˌɒtə', 'flˈIswˌɑɾəɹ'),
        'enrollment': ('ɪnɹˈQlmᵊnt', None), 'enrolment': (None, 'ɪnɹˈOlmənt'), 'lasagna': ('ləzˈanjə', None), 'bookshop': (None, 'bˈʊkʃˌɑp'), 'withdrew': (None, 'wɪðdɹˈu'), 'undergone': (None, 'ˌʌndəɹɡˈɔn'), 'Elizabeth': ('ɪlˈɪzəbəθ', None), 'northwest': ('nˌɔːθwˈɛst', None), 'southwest': ('sˌWθwˈɛst', None),
        'blonde': (None, 'blˈɑnd'), 'lamppost': ('lˈampQst', None), 'lawnmower': (None, 'lˈɔnmˌOəɹ'), 'layoff': ('lˈAɒf', None), 'foldable': ('fˈQldəbᵊl', None), 'secondhand': ('sˌɛkəndhˈand', None), 'someday': ('sˈʌmdA', None), 'nonfiction': ('nɒnfˈɪkʃᵊn', None), 'roommate': ('ɹˈuːmmAt', None), 'longtime': ('lˈɒŋtIm', None)}
def sons(w, acc, pos=None):
    """Mot seul ou expression ; None si un des mots est inconnu"""
    w = w.replace('’', "'").strip()
    if w in CORR and CORR[w][acc == 'us']: return CORR[w][acc == 'us']
    M = [m for m in re.split(r"[ \-,/]+", re.sub(r'[.!?]', '', w)) if m]
    if not M: return None
    if len(M) == 1: p = un(M[0], acc, pos); return p and appuye(p)
    P = [un(m, acc, pos if i == 0 and pos in ('v',) else None) for i, m in enumerate(M)]
    if not all(P): return None
    for i, m in enumerate(M):
        s = P[i + 1] if i + 1 < len(M) else ''; v = bool(s) and next((c for c in s if c not in 'ˈˌ'), '') in VOY
        m = m.lower()
        if i + 1 < len(M):
            if m in FAIBLES: P[i] = FAIBLES[m]
            elif m == 'the': P[i] = 'ði' if v else 'ðə'
            elif m == 'to': P[i] = 'tʊ' if v else 'tə'
        elif m == 'a': P[i] = 'ˈA'
    return ' '.join(P)

# ---------- phonétique affichée, dans la notation de nos fiches : /ˈtɜːnəʊvə/, /ˈtɜːrnoʊvər/ ----------
COMMUN = {'A': 'eɪ', 'I': 'aɪ', 'W': 'aʊ', 'Y': 'ɔɪ', 'O': 'oʊ', 'Q': 'əʊ', 'ʤ': 'dʒ', 'ʧ': 'tʃ', 'ɹ': 'r', 'ᵊ': 'ə', 'ɾ': 't', 'ʔ': 't', 'ᵻ': 'ɪ', 'ɐ': 'ə', 'ɛ': 'e', 'g': 'ɡ'}
ATTAQUES = set('p b t d k ɡ f v θ ð s z ʃ ʒ h m n l r w j tʃ dʒ pr br tr dr kr ɡr fr θr ʃr pl bl kl ɡl fl sl sp st sk sm sn sw tw dw kw ɡw pj bj tj dj kj ɡj fj vj mj nj hj lj sj zj θj spr str skr spl skw stj spj skj sf θw ʃl ʃm ʃn ʃw hw'.split())
def api(p, acc):
    if not p: return ''
    out = []
    for mot in p.split(' '):
        if 'ˈ' in mot: a, b = mot.split('ˈ', 1); mot = a + 'ˈ' + b.replace('ˌ', '')      # comme nos fiches : pas d'accent secondaire après l'accent principal
        if acc == 'us':
            mot = re.sub(r'i(?!ː)', 'iː', mot); mot = re.sub(r'(?<![ˈˌ])iː$', 'i', mot); mot = re.sub(r'(?<![ˈˌ])iː(?=[əɪᵊæɑoAO])', 'i', mot)
            mot = mot.replace('u', 'uː').replace('ɑ', 'ɑː').replace('ɔ', 'ɔː').replace('ɜ', 'ɜː')
        else: mot = mot.replace('ɛː', 'eə').replace('a', 'æ')
        s = ''.join(COMMUN.get(c, c) for c in mot).replace('tt', 't')
        # l'accent tonique remonte au début de la syllabe
        L, i = [], 0; U = re.findall(r'tʃ|dʒ|.', s)
        for u in U:
            if u in 'ˈˌ':
                j = len(L); k = j
                while k > 0 and L[k - 1] not in 'ˈˌː' and not re.match(r'[aeiouæɑɒɔəɜɪʊʌ]', L[k - 1]): k -= 1
                while k < j and k > 0 and ''.join(L[k:j]) not in ATTAQUES: k += 1
                L.insert(k, u)
            else: L.append(u)
        out.append(''.join(L))
    r = ' '.join(out)
    if ' ' not in r and len(re.findall(r'eɪ|aɪ|aʊ|ɔɪ|oʊ|əʊ|eə|ɪə|ʊə|iː|uː|ɑː|ɔː|ɜː|[aeiouæɒəɪʊʌ]', r)) == 1: r = r.replace('ˈ', '')
    return '/' + r + '/'

if __name__ == '__main__':
    for w, p in (('deadline', 'n'), ('turnover', 'n'), ('schedule', 'n'), ('record', 'n'), ('record', 'v'), ('advertisement', 'n'), ('distribute', 'v'), ('increase', 'v'), ('increase', 'n'), ('look forward to', 'v'), ('take into account', 'v'), ('issue', 'n'), ('go', 'v'), ('debt', 'n'), ('grievance', 'n'), ('reduce', 'v'), ('apartment', 'n'), ('happy', 'a'), ('area', 'n'), ('comfortable', 'a'), ('exhibition', 'n'), ('there', 'r'), ('beer', 'n'), ('tour', 'n'), ('extra', 'a'), ('employee', 'n')):
        print(w, p, '|', sons(w, 'gb', p), api(sons(w, 'gb', p), 'gb'), '|', sons(w, 'us', p), api(sons(w, 'us', p), 'us'))
