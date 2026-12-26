# content/cityp.js : place sur la carte, titre de presse, légende et crédit de chaque photo
import json, re
s = open('/home/claude/essai/page/js/donnees.js').read(); L = json.loads(s[s.index('['):s.rindex(']') + 1]); assert len(L) == 60
o = ["/* ===== Villes : place sur la carte (0 à 1), titre du Daily Tailor, légende, et crédit de la photo (Wikimedia Commons ; recadrée et vieillie) =====\n   L'ordre des villes est celui du voyage (jour 1 à 60) : img/carte/zones.png et img/carte/vignettes.webp suivent le même ordre. */", "BANK.cityp = {"]
for v in L: o.append('  ' + json.dumps('c:' + v['id']) + ': ' + json.dumps(dict(x=v['x'], y=v['y'], img=v['id'], t=v['t'], l=v['l'], a=v['a'], li=v['li'], lu=v['lu'], u=v['u']), ensure_ascii=False) + ',')
o[-1] = o[-1][:-1]; o.append('};\n'); open('/home/claude/gbot/src/content/cityp.js', 'w', encoding='utf-8').write('\n'.join(o))
