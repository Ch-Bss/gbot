"""Élève maladroit : touche au hasard tout ce qui se voit, écran après écran, et s'arrête au premier écran bloqué, à la première erreur ou au premier débordement. Il reste aussi appuyé sur des mots anglais.
Toutes les 40 touches, il est placé à un point de départ (examen, dictée, oral, bases…) pour ne rien laisser de côté.
Quatre élèves : nouveau, moyen, avancé avec l'oral et l'écrit, moyen la nuit sur un petit téléphone. Les gestes déjà faits sont moins tirés que les autres.
Usage : python3 tests/explore.py [gestes par élève, 500] [graine, 1] [élève]"""
import sys, random, collections; from outils import *; from playwright.sync_api import sync_playwright
N = int(sys.argv[1]) if len(sys.argv) > 1 else 500; G0 = int(sys.argv[2]) if len(sys.argv) > 2 else 1; SEUL = sys.argv[3] if len(sys.argv) > 3 else ''
MOYEN = """()=>{S.install={no:true};GBOTMission.declare('c');for(let i=1;i<16;i++)S.days[addDays(dayStr(),-i)]={sets:1,q:26,c:17};S.created=addDays(dayStr(),-16);S.examDate=addDays(dayStr(),53);
 BANK.vocab.slice(0,12).forEach((v,i)=>{S.deck.push(v.id);S.srs[v.id]={n:3,c:i%3,due:addDays(dayStr(),i%4-1),iv:2,h:[1,0,2],x:0}});save();go('today')}"""
AVANCE = MOYEN.replace("save();go('today')", "S.tests.S=S.tests.W=true;S.placement.done=true;Object.keys(S.est).forEach(k=>{const e=S.est[k];if(e&&typeof e==='object'&&'m' in e)e.m=1.5});S.examDate=addDays(dayStr(),10);save();go('toeic')")
ELEVES = {'nouveau': ('', 0, 390, 797), 'moyen': (MOYEN, 0, 390, 797), 'avance': (AVANCE, 0, 412, 860), 'nuit': (MOYEN, 1, 360, 640)}
# Ce qui se touche à l'écran : centre visible, au premier plan ; ni lien vers l'extérieur, ni fichier à télécharger
# Points de départ : toutes les 40 touches, l'élève est placé là où le hasard mène rarement (sauf le nouveau, laissé à lui-même)
SCELLE = "startMock();document.querySelectorAll('details').forEach(d=>d.open=true);const b=document.querySelector('[data-act=mocksealed]:not([disabled])');if(b)b.click();"
HASARD = "const au=L=>L[Math.floor(Math.random()*L.length)];"
DEPARTS = {
 'bases': "S.deck=[];S.mission=S.today=null;go('today');S.mission.cards&&(S.mission.cards.done=true);GBOTMission.missionGo()",
 'examen': SCELLE,
 'examen corrigé': SCELLE + "let n=0;while(RUN&&!RUN.done&&RUN.x&&n++<9){const X=RUN.x;X.blocks[X.b].ids.forEach((id,i)=>{X.sel[id]=i%3?Q[id].q.a:0});ACT.exend();if(RUN&&!RUN.done&&RUN.x.inter)ACT.exnow()}",
 'examen, pause': SCELLE + "if(RUN&&RUN.x)ACT.exend()",
 'examen, lecture': SCELLE + "if(RUN&&RUN.x){ACT.exend();if(RUN&&!RUN.done&&RUN.x.inter)ACT.exnow()}",
 'Part 7': "const L=BANK.units.filter(u=>u.p===7&&!u.mock),u=au(L),v=au(L.filter(x=>x!==u));startRun({mode:'practice',title:'Mission du jour',qids:unitQids(u).concat(unitQids(v)),K:10,back:'toeic'})",
 'paires': "go('lpairs');au([...document.querySelectorAll('[data-act=drPairs]')]).click()",
 'dictée': "go('ldict');au([...document.querySelectorAll('[data-act=drDict]')]).click()",
 'photos': "swNew(BANK.writing.filter(t=>t.type==='picture').slice(0,5),'train',{back:'sw'});go('swrun')",
 'oral': "swNew([au(BANK.speaking.concat(BANK.writing))],'train',{back:'sw'});go('swrun')",
 'mission finie': "go('today');const m=S.mission;if(m.cards)m.cards.done=true;m.bi=m.base.length;m.sheetDone=true;S.today.done=true;m.done=true;S.rappel=null;save();go('today')",
 'ville': "const t=dayStr();S.travel={unlocked:BANK.cities.map((c,i)=>({id:c.id,d:addDays(t,i-60)})),vu:60};go('city',{city:au(BANK.cities).id})",
 'pièges': "BANK.units.filter(u=>!u.mock).slice(0,700).forEach(u=>unitQids(u).forEach((q,i)=>{S.seen[q]=[1,i%3?0:1,addDays(dayStr(),-3),i%3?0:1]}));go('traps')",
 'session passée': "S.examDate=addDays(dayStr(),-1);go('plan')",
 'rappel': "S.examDate=addDays(dayStr(),40);S.rappel=null;go('rappel')",
 'ouverture': "go('opening')",
 'thème': "go('words');ACT.wdTheme({dataset:{th:au(Object.keys(BANK.themes))}})",
 'révision': "BANK.vocab.slice(20,120).forEach(v=>{if(!S.deck.includes(v.id))S.deck.push(v.id);S.srs[v.id]={n:2,c:1,due:dayStr(),iv:1,h:[1],x:0}});go('review',{revFilter:''})",
}
VU = """()=>{const W=innerWidth,H=innerHeight,L=[];document.querySelectorAll('button:not([disabled]),[data-act],summary,input,textarea,select,a[href]').forEach(e=>{if(e.tagName==='A'&&!(e.getAttribute('href')||'').startsWith('#'))return;const r=e.getBoundingClientRect();if(r.width<3||r.height<3)return;const x=Math.min(W-2,Math.max(2,r.left+r.width/2)),y=r.top+Math.min(r.height/2,60);if(r.left+r.width/2<0||r.left+r.width/2>W||y<0||y>H)return;const t=document.elementFromPoint(x,y);if(!t||!(e.contains(t)||t.contains(e)))return;L.push([e.tagName,e.dataset.act||e.dataset.input||e.id||e.className,e.dataset.to||e.dataset.k||e.dataset.f||'',x,y,(e.innerText||e.getAttribute('aria-label')||'').trim().replace(/\\s+/g,' ').slice(0,40)])});return L}"""
MOT = "k=>{const L=[];if(!window.Mot)return null;document.querySelectorAll('[lang=\"en\"]').forEach(b=>{if(b.matches('textarea,input'))return;const r=b.getBoundingClientRect();if(r.bottom<60||r.top>innerHeight-60)return;Mot.mots(b).forEach(m=>{const q=document.createRange();q.setStart(m.n,m.a);q.setEnd(m.n,m.b);const z=q.getClientRects()[0];if(z&&z.top>10&&z.bottom<innerHeight-10&&z.width)L.push([z.left+z.width/2,z.top+z.height/2,m.t])})});return L.length?L[Math.floor(k*L.length)]:null}"
ETAT = "()=>({e:UI.screen,l:document.documentElement.scrollWidth,h:location.host})"
MOTS = ['', 'charge', 'meeting', 'délai', 'recieve', '450', 'The report is on the desk.', '2027-02-15', 'x']
s, u = serveur(); FAIT = collections.Counter(); ACTES = set(); TOUS = set(); KO = []
with sync_playwright() as p:
    for nom, (prep, nuit, w, h) in ELEVES.items():
        if SEUL and nom != SEUL: continue
        rd = random.Random(G0 * 1000 + len(nom)); b, c, g, err = tel(p, w=w, h=h, dark=bool(nuit), service_workers='block'); c.add_init_script(f"(()=>{{let a={G0 * 7919 + len(nom)};Math.random=()=>{{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}}})()")
        g.on('dialog', lambda d: d.accept() if rd.random() < .4 else d.dismiss()); c.on('page', lambda x: x.close() if x is not g else None); g.goto(u); g.wait_for_timeout(700); TOUS |= set(g.evaluate('Object.keys(ACT)'))
        if prep: g.evaluate(prep)
        cdp = c.new_cdp_session(g); doigt = lambda k, *q: cdp.send('Input.dispatchTouchEvent', {'type': k, 'touchPoints': [{'x': q[0], 'y': q[1]}] if q else []}); notes = 0
        J = collections.deque(maxlen=12); E = collections.Counter(); vide = 0
        for i in range(N):
            e = g.evaluate(ETAT); E[e['e']] += 1; bl = bloque(g)
            pb = bl or (f'déborde : {e["l"]} pour {w}' if e['l'] > w else '') or (err[0] if err else '')
            if pb: KO.append((nom, i, e['e'], pb, list(J))); g.screenshot(path=f'/tmp/explore-{nom}-{len(KO)}.png'); print(f'  ÉCHEC {nom}, geste {i}, écran {e["e"]} : {pb}\n        ' + '\n        '.join(J)); err.clear(); g.reload(); g.wait_for_timeout(600); g.evaluate("go('today')"); J.clear(); continue
            if nom != 'nouveau' and i % 40 == 20:
                d = list(DEPARTS)[(i // 40 + G0) % len(DEPARTS)]; J.append(f'— départ : {d} —'); g.evaluate('()=>{UI.mcont=null;RUN=null;' + HASARD + DEPARTS[d] + '}'); g.wait_for_timeout(120); continue
            t = rd.random()
            if t < .16: g.evaluate('y=>scrollBy(0,y)', rd.choice([-500, 350, 500, 900, 5000])); J.append(f'{e["e"]} : défile'); g.wait_for_timeout(20); continue
            if t < .18: g.evaluate('v=>go(v)', rd.choice(['today', 'review', 'travel', 'toeic', 'opening', 'settings', 'method', 'words'])); J.append('change d\'onglet'); g.wait_for_timeout(60); continue
            if t < .27:   # appui long sur un mot anglais
                q = g.evaluate(MOT, rd.random())
                if q: J.append(f'{e["e"]} : appui long sur « {q[2]} »'); doigt('touchStart', q[0], q[1]); g.wait_for_timeout(500); doigt('touchEnd'); g.wait_for_timeout(rd.choice([30, 280])); notes += g.evaluate("!!document.querySelector('.mo-feuille')"); continue
            L = g.evaluate(VU)
            if not L: g.evaluate('y=>scrollBy(0,y)', rd.choice([-400, 400])); vide += 1; continue
            P = [1 / (1 + 2 * FAIT[(e['e'], x[1], x[2])]) ** 1.5 * (.15 if x[1] == 'go' else .3 if x[1] in ('quit', 'son', 'introvoir', 'reset') else 1) for x in L]; x = rd.choices(L, P)[0]; FAIT[(e['e'], x[1], x[2])] += 1; ACTES.add(x[1]); J.append(f'{e["e"]} : {x[0].lower()} {x[1]} {x[2]} « {x[5]} »')
            try:
                if x[0] in ('INPUT', 'TEXTAREA') and rd.random() < .8: g.evaluate("([x,y,t])=>{const e=document.elementFromPoint(x,y);if(!e||!('value' in e)||['checkbox','radio','range','file'].includes(e.type))return e&&e.click&&e.click();e.focus();e.value=t;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}", [x[3], x[4], rd.choice(MOTS)])
                elif x[0] == 'SELECT': g.evaluate("([x,y,k])=>{const e=document.elementFromPoint(x,y);if(e&&e.options){e.selectedIndex=Math.floor(k*e.options.length);e.dispatchEvent(new Event('change',{bubbles:true}))}}", [x[3], x[4], rd.random()])
                else: g.touchscreen.tap(x[3], x[4])
            except Exception as x2: KO.append((nom, i, e['e'], str(x2)[:200], list(J))); print('  ÉCHEC', nom, i, str(x2)[:200]); break
            g.wait_for_timeout(rd.choice([25, 40, 90]) if x[1] != 'introvoir' else 900)
            if g.evaluate("!!document.querySelector('body>.intro')"): g.wait_for_timeout(300); g.evaluate("(document.querySelector('.i-passe')||{click(){}}).click()"); g.wait_for_timeout(900)
        print(f'  ok  {nom} : {N} gestes, dont {notes} notes du traducteur, {len(E)} écrans ({", ".join(k for k, _ in E.most_common(40))})' if not [k for k in KO if k[0] == nom] else f'  {nom} : {len([k for k in KO if k[0] == nom])} problème(s)'); b.close()
print(f'{len(FAIT)} gestes différents ; actions du programme essayées : {len(ACTES & TOUS)} sur {len(TOUS)}. Jamais touchées : {", ".join(sorted(TOUS - ACTES))}'); print(f'\n{len(KO)} problème(s)' if KO else '\nAucun écran bloqué'); sys.exit(1 if KO else 0)
