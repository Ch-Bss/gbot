"""Appui long sur un mot : la note du traducteur (js/mot.js), dans un téléphone simulé, avec de vrais événements tactiles.
Usage : python3 tests/mot.py [dossier de captures]"""
import sys, subprocess
from outils import *; from playwright.sync_api import sync_playwright
CAP = sys.argv[1] if len(sys.argv) > 1 else None; n = 0
def ok(c, t):
    global n; n += 1; print('  ok ' if c else '  ÉCHEC', t); assert c, t
ELEVE = "s=>{S.install={no:true};S.declared=s;S.est={L:s/2,R:s/2,S:null,W:null};S.sd={L:60,R:60};S.updatedAt=Date.now();S.start='x';save()}"
SERIE = "([ids,o])=>{startRun(Object.assign({mode:'practice',title:'Entraînement',qids:ids.flatMap(id=>unitQids(UNITS[id])),K:10,back:'today'},o||{}));RUN.gp=null;render();Voice.stop();scrollTo(0,0)}"
PLACE = """([sel,mot,n])=>{const L=[];for(const b of document.querySelectorAll(sel))L.push(...Mot.mots(b).filter(m=>m.t.toLowerCase()===mot.toLowerCase()));const m=L[n];if(!m)return null;const r=document.createRange();r.setStart(m.n,m.a);r.setEnd(m.n,m.b);
 let q=r.getClientRects()[0];if(q.top<60||q.bottom>innerHeight-150){scrollTo(0,scrollY+q.top-Math.min(260,innerHeight/3));q=r.getClientRects()[0]}return [q.left+q.width/2,q.top+q.height/2]}"""
# chaque mot de chaque texte : la phrase proposée est-elle bien celle où il se trouve ? et la note ne donne-t-elle qu'une traduction ?
JUSTE = """async()=>{await Mot.prepare();let n=0,faux=[],doubles=[],vides=[],exp=0;const ech=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
 for(const u of BANK.units){if(u.seal)continue;const E=Mot.phrases(u),T=Mot.phrasesFr(u.id);if(!T){faux.push(u.id+' : le compte de phrases ne tombe pas juste');continue}const fr=new Map(E.map((e,i)=>[e,T[i].fr||null]).reverse());
  for(const t of Mot.textes(u)){const x=document.createElement('div');x.lang='en';x.innerHTML=u.p===6?ech(t).replace(/\\[(\\d)\\]/g,'<b class="blank">$1</b>'):ech(t);const L=Mot.mots(x);let d=0;const B=Mot.coupe(t,1).map(p=>{const a=t.indexOf(p,d);d=a+p.length;return[a,d,p]}),
    deb=new Map();let k=0;for(const c of x.childNodes){const y=c.nodeType===3?c:c.firstChild;deb.set(y,k+(c.nodeType===3?0:1));k+=c.nodeType===3?c.data.length:3}
   L.forEach((m,i)=>{n++;const o=Mot.fiche(m.t,u.id,L,i),tr=o.e?Mot.trExpr(o.e.f,u.id):o.tr;if(o.e)exp++;if(/;/.test(tr))doubles.push(u.id+' '+m.t+' : '+tr);if(!tr||/n’est pas dans/.test(tr))vides.push(u.id+' '+m.t);
    const a=deb.get(m.n)+m.a,b=B.find(b=>a>=b[0]&&a<b[1]);if(!b)return;const f=Mot.phraseDe(u.id,L,i),v=fr.has(b[2])?fr.get(b[2]):null;if(f!==v&&!(f&&v&&f.slice(0,14)===v.slice(0,14)))faux.push(u.id+' '+m.t+' : '+f+' / '+v)})}}
 return {n,exp,faux,doubles,vides}}"""
# des mots à plusieurs sens, chacun dans sa phrase : exercice, mot, bout de la phrase (« = » : la réponse isolée), début de la traduction attendue
SENS = [x.split(' | ') for x in """p1-107 | plant | watering | plante
p2-189 | plants | shut down | usine
p1-004 | board | written | tableau
p5-001 | board | review | conseil
p1-202 | board | sawing | planche
p2-012 | close | the store | fermer
p2-108 | left | on the left | gauche
p2-222 | quarter | past four | quart
p2-132 | mine | It's mine | le mien
p2-158 | safe | empty | coffre-fort
p1-119 | glasses | cleaned | verre
p1-246 | Leaves | raked | feuille
p1-232 | floor | sweeping | sol
p1-204 | steps | walking up | marche
p3-222 | trial | began | procès
p4-125 | back | pain | dos
p5-187 | platform | online | plateforme
p1-133 | platform | train | quai
p7-c09 | coach | on board | autocar
p7-c03 | sheets | towels | drap
p7-207 | live | music | en direct
p7-d24 | fair | coordinator | foire
p7-108 | Monitor | inventory | contrôler
p7-108 | résumés | paper | CV
p6-c03 | yellow | reader | jaune
p2-003 | handles | accounting | gérer
p2-227 | down | the server | tomber en panne
p1-255 | hanging | on a wall | accrocher
p1-209 | hanging | some coats | accrocher
p4-112 | logging | begin with | se connecter
p1-141 | lining | outside | faire la queue
p7-c03 | get | 20% off | obtenir
p7-c08 | Garner | Street | Rien à traduire
p7-103 | following | best belong | suivant
p5-101 | checks | = | vérifier
p5-180 | schedule | = | planifier
p5-213 | pool | = | mettre en commun
p6-001 | patiently | = | patiemment
p3-206 | provided | the guests agree | à condition que""".split('\n')]
SENSJS = """async L=>{await Mot.prepare();const ko=[],ech=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');for(const [id,mot,bout,veut] of L){let vu='introuvable';
 for(const t of Mot.textes(UNITS[id])){const x=document.createElement('div');x.lang='en';x.innerHTML=ech(t);const M=Mot.mots(x);if(bout==='='?t.trim()!==mot:!t.includes(bout))continue;
  for(const l of Mot.coupe(t,1)){if(bout!=='='&&!l.includes(bout))continue;const d=t.indexOf(l),i=M.findIndex(m=>m.a>=d&&m.a<d+l.length&&m.t===mot);if(i<0)continue;const o=Mot.fiche(mot,id,M,i);vu=o.e?Mot.trExpr(o.e.f,id):o.tr;if(vu.startsWith(veut))break}if(vu.startsWith(veut))break}
 if(!vu.startsWith(veut))ko.push(id+' '+mot+' : '+vu)}return ko}"""
with sync_playwright() as p:
    print('Fichiers'); r = subprocess.run(['node', 'fabrique/traductions/range.js', '--juste'], cwd=R, capture_output=True, text=True); ok(r.returncode == 0, 'phrases traduites : ' + (r.stdout.strip() or r.stderr[:200]))
    P, N = (json.loads((R/f'src/dico/{f}.json').read_text(encoding='utf-8')) for f in ('phrases', 'natures'))
    try:
        from fontTools.ttLib import TTFont
        m = TTFont(R/'src/papier/frappe.woff2').getBestCmap(); T = ''.join(P.values()) + ''.join(v if isinstance(v, str) else ' '.join(v.values()) if k in '%+' else '' for k, v in N.items() if k in ('%', '+')); ko = sorted({c for c in T if ord(c) not in m and c not in '\n\u202f'}); ok(not ko, f'la machine à écrire a tous les signes des traductions {ko}')
    except ImportError: print('  (fonttools absent : signes de la police non vérifiés)')
    ok(all(re.fullmatch(r"[^=;]+=(?:[^=;:]+:)?[a-zA-Z]\d*", x) for k, v in N.items() if re.match(r'p\d', k) for x in v.split(';')), 'table des sens bien écrite')
    s, url = serveur(); b, c, g, err = tel(p, service_workers='block'); g.goto(url); g.wait_for_timeout(700); cdp = c.new_cdp_session(g); g.evaluate(ELEVE, 300); vues = [0]
    doigt = lambda k, *q: cdp.send('Input.dispatchTouchEvent', {'type': k, 'touchPoints': [{'x': q[0], 'y': q[1]}] if q else []})
    def appuie(sel, mot, i=0, ms=560, glisse=0):
        q = g.evaluate(PLACE, [sel, mot, i]); assert q, f'« {mot} » introuvable dans {sel}'; g.wait_for_timeout(60); doigt('touchStart', *q)
        if glisse: g.wait_for_timeout(80); doigt('touchMove', q[0], q[1] - glisse)
        g.wait_for_timeout(ms); doigt('touchEnd'); g.wait_for_timeout(330); return q
    def cap(nom):
        if CAP: g.screenshot(path=f'{CAP}/mot-{nom}.png')
    note = lambda: g.evaluate("(()=>{const f=document.querySelector('.mo-feuille.on');return f?{mot:f.querySelector('.mo-mot b').textContent,det:f.querySelector('.mo-mot span').textContent,tr:f.querySelector('.mo-tr').textContent,voir:!!f.querySelector('.mo-voir'),ph:(f.querySelector('.mo-ph')||{textContent:''}).textContent.replace(/\\u00a0/g,' ')}:null})()")
    ferme = lambda: (g.evaluate('Mot.ferme(true)'), g.wait_for_timeout(60)); rep = lambda: g.evaluate('Object.keys(RUN.ans).length')
    print('Le geste'); g.evaluate(SERIE, [['p7-102'], None]); g.wait_for_timeout(200); ok(g.locator('.mo-astuce').count() == 1, 'première question : une étiquette dit de rester appuyé')
    appuie('.r-doc', 'repair'); f = note(); ok(f and f['mot'] == 'repair' and f['tr'] == 'réparer' and f['voir'] and not f['ph'], f'la note donne la traduction, la phrase est proposée {f}'); ok(g.locator('.mo-tour').count() == 1, 'le mot est entouré'); cap('mot')
    g.tap('.mo-voir'); g.wait_for_timeout(400); f = note(); ok('réparer un tuyau' in f['ph'] and not f['voir'], 'la phrase s\'affiche à la demande : ' + f['ph']); cap('phrase')
    g.touchscreen.tap(195, 90); g.wait_for_timeout(350); ok(not note() and rep() == 0, 'toucher à côté : la note se ferme, rien n\'est répondu'); g.evaluate('render()'); ok(g.locator('.mo-astuce').count() == 0, 'l\'étiquette ne revient plus')
    q = appuie('.r-txt', 'pipe'); f = note(); ok(f and f['tr'] == 'tuyau' and rep() == 0, 'appui long sur une réponse : traduite, pas choisie'); g.tap('.mo-voir'); g.wait_for_timeout(300); ok(note()['ph'] == 'Pour réparer un tuyau', 'la réponse entière se traduit aussi')
    y = g.evaluate("document.querySelector('.mo-feuille').getBoundingClientRect().top") + 30; doigt('touchStart', 195, y); [(doigt('touchMove', 195, y + k), g.wait_for_timeout(16)) for k in range(10, 121, 10)]; doigt('touchEnd'); g.wait_for_timeout(350); ok(not note(), 'tirée vers le bas, elle redescend')
    appuie('.r-doc', 'tenants', glisse=30); ok(not note(), 'un doigt qui fait défiler n\'ouvre rien'); appuie('.r-doc', 'tenants', ms=200); ok(not note(), 'un toucher court non plus')
    q = g.evaluate(PLACE, ['.r-txt', 'pipe', 0]); g.touchscreen.tap(*q); g.wait_for_timeout(300); ok(rep() == 1, 'un toucher court sur une réponse répond toujours'); appuie('.r-txt', 'showers'); ok((note() or {}).get('tr', '').startswith('douche'), 'après la correction, les réponses se traduisent encore'); g.keyboard.press('Escape'); g.wait_for_timeout(300); ok(not note(), 'Échap la ferme')
    appuie('.r-intro', 'following'); g.tap('.mo-voir'); g.wait_for_timeout(300); ok('portent sur le document' in note()['ph'], 'la consigne d\'examen se traduit'); ferme()
    print('Un seul modèle'); L = []
    for score in (250, 800): g.evaluate(ELEVE, score); g.evaluate(SERIE, [['p7-102'], None]); appuie('.r-doc', 'repair'); L.append(note()); ferme()
    ok(L[0] == L[1], 'même note à 250 et à 800 points'); g.evaluate(ELEVE, 300)
    print('Le niveau estimé'); E = "JSON.stringify([S.est,S.parts,S.nEst||0])"; g.evaluate(SERIE, [['p7-102', 'p5-101'], None]); g.evaluate("S.seen={}"); e0 = g.evaluate(E); appuie('.r-doc', 'repair'); ferme(); ok(g.evaluate("Object.keys(RUN.aide).join()") == 'p7-102#0,p7-102#1', 'l\'aide vaut pour toutes les questions du texte')
    g.evaluate("['p7-102#0','p7-102#1'].forEach(q=>ACT.p7pick({dataset:{q,k:String(Q[q].q.a)}}))"); ok(g.evaluate(E) == e0 and g.evaluate("S.seen['p7-102#0'][0]") == 1, 'réponses aidées : question vue, estimation inchangée'); g.evaluate("nextQ();answer(Q[curQid()].q.a)"); ok(g.evaluate(E) != e0, 'réponse sans aide : elle compte')
    g.evaluate("()=>{S.today={date:dayStr(),retry:[],qids:unitQids(UNITS['p7-102']),idx:0,ans:{},t0:0,ms:0,done:false};const T=S.today;startRun({mode:'today',title:'Mission du jour',qids:T.qids,idx:0,ans:T.ans,aide:T.aide||(T.aide={}),retry:[],K:10,back:'today'})}"); appuie('.r-doc', 'repair'); ferme(); ok(g.evaluate("JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>{try{return JSON.parse(localStorage.getItem(k)).today}catch(e){return false}}))).today.aide['p7-102#1']") == 1, 'mission interrompue : l\'aide est retenue'); g.evaluate('()=>{S.today=null;save()}')
    print('Toutes les parties'); FIN = "u=>{const I=unitQids(UNITS[u]);RUN.gp=null;if(UNITS[u].p===3||UNITS[u].p===4){RUN.gsel={};I.forEach(q=>RUN.gsel[q]=Q[q].q.a);answerGroup()}else if(UNITS[u].p===7)I.forEach(q=>ACT.p7pick({dataset:{q,k:String(Q[q].q.a)}}));else answer(Q[curQid()].q.a);render();Voice.stop()}"
    for u, sel, mot, bout in (('p1-101', '.r-txt', 'typing', 'tape sur un ordinateur'), ('p2-002', '.r-lines', 'training', 'commence la formation'), ('p3-107', '.r-lines', 'renewing', 'ne renouvellent pas'), ('p4-104', '.r-lines', 'interview', 'à onze heures à notre siège'), ('p5-101', '.r-stem', None, ''), ('p6-101', '.r-doc', 'printer', 'imprimante')):
        g.evaluate(SERIE, [[u], None]); g.evaluate(FIN, u); g.wait_for_timeout(80); mot = mot or g.evaluate("Mot.mots(document.querySelector('.r-stem')).map(m=>m.t).sort((a,b)=>b.length-a.length)[0]"); appuie(sel, mot); f = note(); v = bool(f and f['voir'])
        if v: g.tap('.mo-voir'); g.wait_for_timeout(280)
        ok(v and bout in note()['ph'], f"{u}, « {mot} » : {f and f['tr']} · {note() and note()['ph'][:80]}"); ferme()
    ok(' a.m. ' in g.evaluate("(()=>{startRun({mode:'practice',title:'x',qids:unitQids(UNITS['p4-104']),K:0});RUN.gp=null;RUN.gsel={};unitQids(UNITS['p4-104']).forEach(q=>RUN.gsel[q]=0);answerGroup();Voice.stop();return document.querySelector('.r-lines').textContent})()"), 'transcription : « a.m. » d\'un seul tenant')
    g.evaluate(SERIE, [['p6-101'], None]); g.evaluate(FIN, 'p6-101'); q = g.evaluate("(()=>{const e=document.querySelector('.r-doc .blank'),r=e.getBoundingClientRect();return e.textContent})()"); appuie('.r-doc .blank', q.split()[0]) if g.evaluate("!!document.querySelector('.r-doc .blank[lang]')") else appuie('.r-doc', q.split()[0]); f = note(); ok(f and f['voir'], f'mot mis dans un blanc (« {q} ») : sa phrase est retrouvée'); ferme()
    print('Corrections et révision'); g.evaluate(SERIE, [['p7-102'], None]); g.evaluate("()=>{unitQids(UNITS['p7-102']).forEach(q=>ACT.p7pick({dataset:{q,k:'0'}}));finishRun()}"); g.wait_for_timeout(250); g.evaluate("document.querySelectorAll('.r-row').forEach(d=>d.open=true)"); appuie('.r-rq', 'water'); f = note(); ok(f and f['voir'], 'débriefing : le mot et la phrase'); ferme()
    g.evaluate("()=>{const id='q:p7-102#0';S.srs[id]=S.srs[id]||{n:1,c:0,due:dayStr(),iv:1,h:[0],x:1};GBOTReview.startSession&&go('review')}")
    r = g.evaluate("(()=>{const k=Object.keys(S.srs).find(k=>/p7-102#0/.test(k));if(!k)return 0;UI.revCard=k;go('revdetail');return document.querySelectorAll('.rv-q .doc[lang=en]').length})()"); ok(r > 0, 'révision d\'une question ratée : le texte anglais est reconnu'); appuie('.rv-q .doc', 'repair'); f = note(); ok(f and f['tr'] == 'réparer' and f['voir'], 'la note s\'y ouvre, avec la phrase'); ferme()
    g.evaluate("()=>{const v=BANK.vocab[3];S.deck=[v.id];S.srs={[v.id]:{n:1,c:0,due:dayStr(),iv:1,h:[1],x:0}};GBOTReview.startSession(5,{title:'x',back:'today'})}"); g.wait_for_timeout(150); m = g.evaluate("Mot.mots(document.querySelector('.rv-card .word'))[0].t"); appuie('.rv-card .word', m); ok(not note(), 'carte de mot, côté question : rien ne s\'ouvre'); g.evaluate("ACT.rvShow&&ACT.rvShow()"); g.wait_for_timeout(120); appuie('.rv-card .word', m); ok(bool(note()), 'carte retournée : la note s\'ouvre'); ferme()
    g.evaluate("()=>{S.mission=null;S.today=null;const m=GBOTMission.mission();m.cards.done=true;m.bi=m.base.findIndex(b=>b.k==='w');go('base')}"); g.wait_for_timeout(150); w = g.evaluate("Mot.mots(document.querySelector('.m-word'))[0].t"); appuie('.m-word', w); ok(not note(), '« Que veut dire » : la note ne donne pas la réponse')
    print('Conditions d\'examen')
    for m in ('placement', 'mock'): g.evaluate("()=>{S.settings.motVu=0}"); g.evaluate(SERIE, [['p7-102'], {'mode': m, 'feedback': False, 'K': 0}]); appuie('.r-doc', 'repair'); ok(not note() and g.locator('.mo-astuce').count() == 0, {'placement': 'test de niveau', 'mock': 'examen blanc'}[m] + ' : ni note ni étiquette')
    g.evaluate("()=>{RUN=null;S.settings.motVu=1;S.examFmt='msa';startMock&&startMock()}"); g.evaluate("()=>{const r=sealCompose(1);GBOTExam.launch({seal:1,qids:r.qids});RUN.x.b=1}"); ok(g.evaluate("(()=>{const e=document.createElement('p');e.lang='en';return !!RUN.x})()"), 'vrai examen scellé lancé'); g.evaluate("()=>{const d=document.createElement('p');d.lang='en';d.id='xx';d.textContent='The water supply will be shut off.';document.querySelector('#app').prepend(d);scrollTo(0,0)}"); appuie('#xx', 'water'); ok(not note(), 'aucune note pendant l\'examen'); g.evaluate("()=>{RUN=null;S.mockRun=null;save();go('today')}")
    print('Tailles d\'écran, jour et nuit')
    for w, h, d in ((320, 568, 'light'), (375, 667, 'dark'), (390, 797, 'light'), (430, 932, 'dark'), (820, 1180, 'light'), (844, 390, 'dark')):
        g.set_viewport_size({'width': w, 'height': h}); g.emulate_media(color_scheme=d); g.evaluate(SERIE, [['p4-c07'], None]); g.evaluate(FIN, 'p4-c07'); g.wait_for_timeout(150); appuie('.r-lines', 'complaining'); g.tap('.mo-voir'); g.wait_for_timeout(700)
        r = g.evaluate("""()=>{const f=document.querySelector('.mo-feuille'),i=f.querySelector('.mo-in'),R=f.getBoundingClientRect(),t=document.querySelector('.mo-tour').getBoundingClientRect(),P=getComputedStyle(f,'::before').backgroundImage;return {g:R.left,d:R.right,h:R.top,tour:t.bottom,large:document.documentElement.scrollWidth,fin:(i.scrollTop=9999,f.querySelector('.mo-ph').getBoundingClientRect().bottom),b:[...f.querySelectorAll('.vo-son,.vo-sig')].every(e=>e.getBoundingClientRect().width>=44),nuit:/note-nuit/.test(P),corps:i.scrollWidth<=i.clientWidth+1}}""")
        ok(r['g'] >= -4 and r['d'] <= w + 4 and r['h'] > 0 and r['large'] <= w and r['b'] and r['corps'], f'{w} x {h} : la note tient dans l\'écran'); ok(r['fin'] <= h and r['tour'] <= r['h'] + 12, f'    la plus longue phrase se lit jusqu\'au bout, le mot reste visible ({r["h"] - r["tour"]:.0f} points)'); ok(r['nuit'] == (d == 'dark'), '    papier de ' + ('nuit' if d == 'dark' else 'jour')); cap(f'{w}-{d}'); ferme()
    g.set_viewport_size({'width': 390, 'height': 844}); g.emulate_media(color_scheme='light')
    print('Garder un mot'); g.evaluate("S.dict={};S.deck=[]"); g.evaluate(SERIE, [['p7-c09'], None]); appuie('.r-doc', 'coach'); f = note(); g.tap('.mo-feuille .vo-sig'); g.wait_for_timeout(150)
    r = g.evaluate("Object.values(S.dict||{}).map(d=>d.fr||d.t)"); ok(f['tr'] == 'autocar' and r == ['autocar'], f'la carte garde la traduction de la note {r}'); ferme()
    print('Le sens de la phrase'); r = g.evaluate(SENSJS, SENS); ok(not r, f'{len(SENS)} mots à plusieurs sens, chacun dans le sien {r[:6]}')
    print('Tous les mots, toutes les phrases'); r = g.evaluate(JUSTE); print(f"      {r['n']} mots, dont {r['exp']} dans une expression"); ok(not r['faux'], f"la phrase proposée est toujours celle du mot {r['faux'][:4]}"); ok(not r['doubles'], f"jamais deux sens à la fois {r['doubles'][:4]}"); ok(not r['vides'], f"aucun mot sans réponse {r['vides'][:6]}")
    ok(not err, 'aucune erreur ' + ' | '.join(err[:3])); b.close()
    print('Images introuvables'); b, c, g, err = tel(p, service_workers='block'); c.route('**/papier/*.webp', lambda r: r.abort()); g.goto(url); g.wait_for_timeout(700); cdp = c.new_cdp_session(g); g.evaluate(ELEVE, 300); g.evaluate(SERIE, [['p7-102'], None]); appuie('.r-doc', 'repair'); ok(note() and not g.evaluate("document.documentElement.classList.contains('pa-note')") and g.evaluate("getComputedStyle(document.querySelector('.mo-feuille'),'::before').backgroundColor") not in ('rgba(0, 0, 0, 0)', 'transparent'), 'sans le papier, une feuille unie'); b.close()
    print('Sans réseau'); b, c, g, err = tel(p); g.goto(url); g.wait_for_timeout(500); g.evaluate(ELEVE, 300); g.evaluate("go('opening')"); g.wait_for_function('!!navigator.serviceWorker.controller', timeout=30000); g.reload(); la = "caches.open('gbot-media').then(c=>c.keys()).then(k=>k.some(r=>/dico\\/phrases/.test(r.url))&&k.some(r=>/dico\\/natures/.test(r.url)))"
    for _ in range(300):
        if g.evaluate(la): break
        g.wait_for_timeout(200)
    c.set_offline(True); g.reload(); g.wait_for_timeout(900); cdp = c.new_cdp_session(g); g.evaluate(SERIE, [['p7-102'], None]); appuie('.r-doc', 'repair', ms=900); g.wait_for_timeout(600); f = note(); ok(f and f['tr'] == 'réparer' and f['voir'], 'réseau coupé dès la deuxième ouverture : la note et la phrase sont là'); b.close(); s.shutdown()
print(f'\n{n} contrôles, tous bons')
