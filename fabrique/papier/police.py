"""Police de machine à écrire : TT2020 style E (Fredrick R. Brennan, SIL OFL 1.1), réduite aux lettres du français, quatre variantes par lettre au lieu de huit.
   Le nom « TT2020 » est réservé par l'auteur aux fichiers d'origine : la version réduite s'appelle « GBOT Frappe ». Usage : police.py <TT2020StyleE-Regular.ttf> <sortie.woff2>"""
import sys, io; from fontTools import subset; from fontTools.ttLib import TTFont; from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
SRC, OUT = sys.argv[1:3]; VAR = 4; NOM = 'GBOT Frappe'
CAR = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .,;:!?'\"()/+-=%&#*_°«»ÀÂÄÇÈÉÊËÎÏÔÖÙÛÜŒÆàâäçèéêëîïôöùûüœæ’‘“”–—…·×−→\u00a0\u202f"
CAR += '$£€•@[]<>²½'   # 8.7 : la note du traducteur tape aussi des prix, des puces et des adresses
f = TTFont(SRC); cmap = f.getBestCmap(); base = sorted({cmap[ord(c)] for c in CAR if ord(c) in cmap}); print('absents de la police :', [c for c in CAR if ord(c) not in cmap])
G = f['GSUB'].table; calt = next(r.Feature for r in G.FeatureList.FeatureRecord if r.FeatureTag == 'calt'); M = []
for l in G.LookupList.Lookup:                                      # chaque substitution simple donne une variante de toutes les lettres
    st = [s.ExtSubTable if l.LookupType == 7 else s for s in l.SubTable]
    if hasattr(st[0], 'mapping') and sum(len(s.mapping) for s in st) > 100: M.append({k: v for s in st for k, v in s.mapping.items()})
V = [[b] + [m[b] for m in M[:VAR]] for b in base if all(b in m for m in M[:VAR])]; reste = [b for b in base if b not in {v[0] for v in V}]; print(len(V), 'lettres à', VAR + 1, 'formes ; sans variante :', reste)
o = subset.Options(); o.layout_features = []; o.name_IDs = [0, 13, 14]; o.notdef_outline = True; o.hinting = False; o.glyph_names = True; o.drop_tables += ['GSUB', 'GPOS', 'GDEF']; s = subset.Subsetter(o); s.populate(glyphs=[g for v in V for g in v] + reste, text=CAR); s.subset(f)
cl = lambda i: '[' + ' '.join(v[i] for v in V) + ']'
fea = 'languagesystem DFLT dflt; languagesystem latn dflt;\n' + ''.join(f'@V{i} = {cl(i)};\n' for i in range(VAR + 1)) + ''.join(f'lookup L{i} {{ sub @V0 by @V{i}; }} L{i};\n' for i in range(1, VAR + 1)) + 'feature calt {\n' + ''.join(f"  sub @V{i} @V0' lookup L{i + 1};\n" for i in range(VAR)) + '} calt;\n'      # chaque frappe prend la forme qui suit celle de la frappe d'avant
addOpenTypeFeaturesFromString(f, fea); n = f['name']
for i, t in ((1, NOM), (2, 'Regular'), (3, NOM + ' 1.0'), (4, NOM), (5, 'Version 1.0, d\'après TT2020 style E'), (6, 'GBOTFrappe-Regular')): n.setName(t, i, 3, 1, 0x409); n.setName(t, i, 1, 0, 0)
f['post'].formatType = 3.0; f.flavor = 'woff2'; f.save(OUT); import os; print(OUT, os.path.getsize(OUT) // 1024, 'Ko,', f['maxp'].numGlyphs, 'formes')
