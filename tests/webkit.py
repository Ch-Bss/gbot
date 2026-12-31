"""Le même parcours dans WebKit, le moteur de Safari (WebKitGTK sous Linux : proche d'un iPhone, sans le remplacer).
Il faut : apt-get install webkit2gtk-driver xvfb ; pip install selenium.   Usage : xvfb-run -a -s "-screen 0 1400x1100x24" python3 tests/webkit.py [dossier de captures]"""
import sys, os, time, json, shutil, tempfile
from outils import *
from selenium import webdriver
from selenium.webdriver.webkitgtk.service import Service
for k in ('WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS', 'LIBGL_ALWAYS_SOFTWARE', 'WEBKIT_DISABLE_COMPOSITING_MODE', 'WEBKIT_DISABLE_DMABUF_RENDERER'): os.environ[k] = '1'
CAP = sys.argv[1] if len(sys.argv) > 1 else None
KO = []
def ok(c, l):
    print(('  ok     ' if c else '  ÉCHEC  ') + l, flush=True); KO.append(l) if not c else None
JOUE = """const k=arguments[0],u=Q[curQid()].u,id=curQid();Voice.stop();
 if(isGroupPart(u)||(u.p===7&&!RUN.feedback)){RUN.gp=null;RUN.gsel={};groupIds(u).forEach(q=>{RUN.gsel[q]=k<0?Q[q].q.a:k%Q[q].q.o.length});answerGroup();if(RUN&&RUN.feedback)nextQ()}
 else if(u.p===7){groupIds(u).forEach(q=>ACT.p7pick({dataset:{q,k:String(k<0?Q[q].q.a:k%4)}}));nextQ()}
 else if(RUN.feedback){ACT.pick({dataset:{k:String(k<0?Q[id].q.a:k%Q[id].q.o.length)}});nextQ()}
 else{RUN.sel=k<0?Q[id].q.a:k%Q[id].q.o.length;ACT.validate()}"""
DEB = """const w=document.documentElement.clientWidth;return [...document.querySelectorAll('#app *')].filter(e=>{const r=e.getBoundingClientRect();if(!(r.right>w+1&&r.width>0))return false;for(let p=e.parentElement;p;p=p.parentElement){const o=getComputedStyle(p).overflowX;if(o==='auto'||o==='scroll'||o==='hidden')return false}return true}).slice(0,3).map(e=>(e.className&&e.className.baseVal!==undefined?'svg':e.className||e.tagName)+' '+Math.round(e.getBoundingClientRect().right-w)+'px')"""
T = Path(tempfile.mkdtemp())/'site'; shutil.copytree(R/'dist/site', T)
i = (T/'index.html').read_text(encoding='utf-8'); (T/'index.html').write_text(i.replace('<head>', "<head><script>window.__err=[];addEventListener('error',e=>__err.push(e.message+' '+(e.filename||'').split('/').pop()+':'+e.lineno));addEventListener('unhandledrejection',e=>__err.push('promesse '+e.reason))</script>", 1), encoding='utf-8')
(T/'cadre.html').write_text('<!doctype html><meta charset=utf-8><style>body{margin:0;background:#888}iframe{border:0;display:block}</style><iframe id=f width=390 height=844 src="./"></iframe>')
s, u = serveur(str(T)); o = webdriver.WebKitGTKOptions(); o.binary_location = '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser'; o.add_argument('--automation')
d = webdriver.WebKitGTK(options=o, service=Service('/usr/bin/WebKitWebDriver')); J = d.execute_script
def cadre(att=1.5): d.switch_to.default_content(); d.get(u + 'cadre.html'); time.sleep(.6); d.switch_to.frame(0); time.sleep(att)
def cap(n):
    if CAP: d.switch_to.default_content(); d.find_element('id', 'f').screenshot(f'{CAP}/{n}.png'); d.switch_to.frame(0)
def clic(q, i=0): J("document.querySelectorAll(arguments[0])[arguments[1]].click()", q, i)
def attend(x, s=6):
    t = time.time()
    while time.time() - t < s:
        if J(x): return True
        time.sleep(.1)
    return False
def film(l):
    a = attend("return !!document.querySelector('.intro.joue')", 14); time.sleep(1.6); v = J("const v=document.querySelector('.i-film');return v?[+v.currentTime.toFixed(2),v.src.slice(0,5),v.videoWidth,v.error&&v.error.code]:null"); ok(a and v and v[0] > .5 and v[2] == 720, f'{l} : le film avance {v}, moteur du son ' + str(J('return Son.etat.ctx')))
txt = lambda: J("return document.getElementById('app').innerText")
try:
    d.set_window_size(900, 1000); cadre(); print('Moteur', J("return navigator.userAgent.match(/AppleWebKit\\/[\\d.]+/)[0]"), '· largeur', J('return innerWidth'))
    print('Installation et entrée'); ok('INSTALLE' in txt(), "écran d'installation"); cap('01-installation'); clic('[data-act=insno]'); time.sleep(.6)
    ok(J('return Intro.ouverte'), "introduction à l'entrée"); cap('02-poste'); d.find_element('css selector', '.i-allume').click(); film('introduction'); cap('02-film'); ok(attend("return !Intro.ouverte", 18), "elle va jusqu'au bout et se ferme seule"); ok(attend("return Son.etat.joue&&Son.etat.nom==='marche'", 5), 'la marche prend le relais'); cap('02-entree'); clic('[data-act=declare][data-k=a]'); ok(J('return UI.screen') == 'today', 'un toucher mène à la mission'); time.sleep(.2); cap('03-mission')
    clic('[data-act=misgo]'); n = 0
    while J('return UI.screen') == 'base': clic('[data-act=mispick]'); n += 1; cap(f'04-base{n}') if n in (1, 8, 13) else None; clic('[data-act=misnextq]')
    ok(n == 16, f'{n} exercices de base'); clic('[data-act=misgo]'); ok(J('return UI.screen') == 'msheet', 'fiche méthode'); time.sleep(.2); cap('05-fiche')
    clic('[data-act=mdemo][data-k="1"]'); time.sleep(.2); r = J("const l=document.querySelector('.ms-why li');if(!l)return null;const b=l.getBoundingClientRect();return [getComputedStyle(l).position,Math.round(b.height),document.querySelector('.ms-demo').contains(l)]")
    ok(r and r[0] == 'static' and r[1] < 200 and r[2], f"exemple répondu : le raisonnement reste dans la fiche {r}"); cap('05-exemple'); clic('[data-act=mcont][data-read]'); k = 0
    while J('return UI.screen') == 'run' and k < 40: J(JOUE, k % 3 - 1); k += 1
    ok(J('return UI.screen') == 'summary', 'débriefing'); cap('06-debrief'); J("go('today')"); ok('ACCOMPLIE' in txt(), 'mission accomplie'); cap('07-accomplie')
    J("S.examDate=addDays(dayStr(),95);go('opening')"); ok(attend("return !!document.querySelector('.pl-m.pret')", 5) and J("return [...document.querySelectorAll('.pl-m [data-s]')].map(i=>i.dataset.s[0]).join('')").startswith(('M1E', 'M1N')), 'plaque : une mission faite, chiffres en place'); time.sleep(.6); cap('07-plaque'); J("S.settings.theme='dark';render()"); time.sleep(.8); cap('07-plaque-nuit'); J("S.settings.theme='auto';render()")
    print('Part 7'); J("const u=BANK.units.find(u=>u.p===7&&u.qs.length===3&&!u.mock);startRun({mode:'practice',title:'Mission du jour',qids:unitQids(u).concat(unitQids(BANK.units.find(v=>v.p===7&&v!==u&&!v.mock))),K:10,back:'toeic'})"); cap('08-p7'); clic('[data-act=p7go][data-to=p7q]'); time.sleep(1.2); y = J('return scrollY'); ok(y > 200, f'le bouton Questions descend ({y:.0f} px)'); clic('[data-act=p7pick]'); time.sleep(.3); ok(abs(J('return scrollY') - y) < 4, 'la page ne remonte pas après une réponse'); cap('09-p7-reponse')
    print('Appui long'); J("startRun({mode:'practice',title:'x',qids:unitQids(UNITS['p7-102']),K:10,back:'toeic'});scrollTo(0,0)"); time.sleep(.4)
    P = "const m=Mot.mots(document.querySelector('.r-doc')).find(m=>m.t==='repair'),r=document.createRange();r.setStart(m.n,m.a);r.setEnd(m.n,m.b);const q=r.getClientRects()[0];return [q.left+q.width/2,q.top+q.height/2]"; x, y = J(P)
    J("const [x,y]=arguments,e=document.elementFromPoint(x,y),f=(t,b)=>e.dispatchEvent(new MouseEvent(t,{bubbles:true,cancelable:true,clientX:x,clientY:y,button:0,buttons:b}));f('mousedown',1);setTimeout(()=>{f('mouseup',0);f('click',0)},650)", x, y); a = attend("return !!document.querySelector('.mo-feuille.on')", 5); time.sleep(.5)
    ok(a and J("return document.querySelector('.mo-tr').textContent") == 'réparer' and J("return document.documentElement.classList.contains('pa-note')"), 'la note du traducteur monte, sur son papier'); cap('09-note'); clic('.mo-voir'); time.sleep(.5); ok('tuyau' in J("return (document.querySelector('.mo-ph')||{textContent:''}).textContent"), 'la phrase s\'affiche à la demande'); cap('09-phrase'); clic('.mo-fond'); time.sleep(.5); ok(not J("return !!document.querySelector('.mo-feuille')") and J('return Object.keys(RUN.ans).length') == 0, 'elle se ferme sans rien répondre')
    print('Test de niveau et examen blanc'); J("beginPlacement()"); k = 0
    while J("return UI.screen") == 'run' and k < 80: J(JOUE, -1 if k % 2 else 1); k += 1
    ok(J('return UI.screen') == 'plresult', 'test de niveau terminé'); cap('10-test')
    J("startMock();document.querySelector('[data-act=mocksealed]').scrollIntoView({block:'center'})"); time.sleep(.3); d.find_element('css selector', '[data-act=mocksealed]').click(); time.sleep(.4); ok(J("return RUN.x.ph.k") == 'prep', 'examen lancé sur les consignes'); cap('11-examen')
    # trois extraits de la même planche, à la suite : chacun joué une seule fois, sans toucher, et sans relecture en voix de synthèse (défaut corrigé en 8.1)
    J("const f=AUDIO_IDX.units,k=u=>String(f[u.id]).split(':')[1],P=BANK.units.filter(u=>u.p===2&&!u.seal),g=k(P[0]);RUN.x.blocks[0].ids=P.filter(u=>k(u)===g).slice(0,3).map(u=>u.id+'#0').concat(RUN.x.blocks[0].ids);RUN.qids=RUN.x.blocks[0].ids.concat(RUN.x.blocks[1].ids);RUN.x.u=0;window.SYN=0;const v=Voice.play;Voice.play=function(){SYN++;return v.apply(this,arguments)};RUN.x.ph.until=0")
    t0 = time.time(); vu = set()
    while time.time() - t0 < 75 and J("return RUN.x.u") < 3:
        a = J("return [RUN.x.u,RUN.x.ph.k,!!Player.el&&!Player.el.paused]"); vu.add(a[0]) if a[1] == 'audio' and a[2] else None; time.sleep(.2)
    ok(vu >= {0, 1, 2} and J("return RUN.x.u") == 3, f'trois sons enchaînés sans toucher en {time.time() - t0:.0f} s'); ok(J("return SYN") == 0, 'aucune relecture en voix de synthèse')
    J("""(()=>{let n=0;while(RUN&&!RUN.done&&RUN.x&&n++<9){const X=RUN.x;X.blocks[X.b].ids.forEach((id,i)=>{X.sel[id]=i%3?Q[id].q.a:0});ACT.exend();if(RUN&&!RUN.done&&RUN.x.inter)ACT.exnow()}return n})()"""); ok(J('return UI.screen') == 'summary', 'examen terminé'); cap('12-resultat')
    print('Code de reprise'); d.set_script_timeout(20); code = d.execute_async_script("const f=arguments[0];packCode().then(f)"); av = J("return JSON.stringify([S.days,S.deck,S.est])")
    J("S=freshState();save()"); d.execute_async_script("const f=arguments[1];importCode(arguments[0]).then(()=>f(1),e=>f(String(e)))", code); ok(code.startswith('GBOT2:') and J("return JSON.stringify([S.days,S.deck,S.est])") == av, f'code compressé ({len(code)} caractères) : aller-retour identique')
    print('Écrans'); D = {}
    for v in ['opening', 'today', 'review', 'words', 'travel', 'toeic', 'plan', 'traps', 'method', 'listen', 'lpairs', 'ldict', 'settings', 'plchoice', 'sw', 'install']:
        J("go(arguments[0])", v); time.sleep(.15); x = J(DEB); cap('20-' + v)
        if x: D[v] = x
    ok(not D, f'aucun débordement à 390 px {D}')
    print('Musiques, silence et carte'); J("go('today')"); ok(attend("return Son.etat.joue&&Son.etat.nom==='marche'"), 'menus : la marche'); J("const u=BANK.units.find(u=>u.p===5&&!u.mock);startRun({mode:'practice',title:'t',qids:unitQids(u),K:0,back:'toeic'})"); ok(attend("return !Son.etat.joue&&Son.etat.ctx!=='running'"), 'question : silence')
    J("RUN=null;go('settings')"); ok(attend('return Son.etat.joue'), 'réglages : la marche reprend'); clic('[data-act=testvoice]'); time.sleep(.4); ok(J('return Son.etat.parle&&!Son.etat.joue'), 'une voix parle : la musique se tait'); J('Voice.stop()'); ok(attend('return Son.etat.joue'), 'puis revient')
    J("const t=dayStr(),L=BANK.cities.slice().sort((a,b)=>a.day-b.day);S.days={};for(let i=1;i<=20;i++)S.days[addDays(t,-i)]={sets:1,q:26,c:17};S.travel={unlocked:L.slice(0,20).map((c,i)=>({id:c.id,d:addDays(t,i-20)})),vu:19};save();go('travel')"); ok(attend("return Son.etat.joue&&Son.etat.nom==='angleterre'"), 'carte : « Quelque part en Angleterre »'); attend('return Carte.occupe'); time.sleep(1.9); cap('30-vol')
    ok(attend("return UI.screen==='city'", 15) and 'EIGHT TOWERS' in J("return document.querySelector('.tv-press').innerText").upper(), 'vol du Dakota, puis coupure de presse'); time.sleep(.9); cap('31-coupure'); clic('[data-act=tvBack]'); time.sleep(2.5); ok(J('return Carte.vue().z') == 1, 'retour : la carte entière'); cap('32-carte'); J("window.scrollTo(0,760)"); time.sleep(.6); cap('33-photos')
    print('Sons')
    # lecture réelle : un vrai clic, puis position suivie pendant deux secondes ; la planche est rechargée à chaque fois
    SUIVI = "const f=arguments[0],t=[];let k=0;const i=setInterval(()=>{const a=Player.el;t.push(a.paused?null:+a.currentTime.toFixed(2));if(++k>45){clearInterval(i);f(t)}},50)"
    def ecoute(uid, l):
        J("const u=UNITS[arguments[0]];startRun({mode:'practice',title:'Essai',qids:unitQids(u),K:0,back:'toeic'});Voice.stop();RUN.gp=null;AUDIO_STATE={qid:null,playing:false,plays:0};Player.el&&(Player.el.src='',Player.el.removeAttribute('src'));render()", uid); time.sleep(.2)
        d.find_element('css selector', '#playbtn').click(); t = d.execute_async_script(SUIVI); a, b = map(float, J("return AUDIO_IDX.units[arguments[0]].split(':').slice(2)", uid)); v = [x for x in t if x is not None]
        ok(v and all(a - .5 < x < b + .3 for x in v) and v[-1] > a, f'{l} : lecture de {v[0] if v else None} à {v[-1] if v else None} s, extrait {a} à {b}')
    d.set_script_timeout(20)
    for uid, l in (('p1-003', 'Part 1'), ('p2-134', 'Part 2'), ('p3-211', 'Part 3'), ('p4-101', 'Part 4')): ecoute(uid, l)
    print('Vocabulaire')
    SUIVI2 = "const f=arguments[0],t=[],a=Player.get();let k=0;const i=setInterval(()=>{t.push([(a.src||'').slice(0,5),a.paused?null:+a.currentTime.toFixed(2),a.ended?+a.duration.toFixed(2):0]);if(++k>44){clearInterval(i);f(t)}},50)"
    def mot(m, l):
        J("RUN=null;UI.vq='';go('review')"); ok(attend("return Dico.pret&&Dico.enregistres>0", 25), f'{l} : dictionnaire ouvert'); c = d.find_element('css selector', '#vq'); c.click(); c.send_keys(m); time.sleep(.7); ok(J("return document.querySelector('#vocorps .vo-row b').innerText").endswith(m), f'{l} : « {m} » trouvé')
        for a in ('UK', 'US'):
            d.find_element('css selector', '#vocorps .vo-son').click(); t = d.execute_async_script(SUIVI2); v = [x[1] for x in t if x[0] == 'blob:' and x[1]]; ok(v and t[-1][2] > .2 and max(v) > t[-1][2] * .5, f'{l} : « {m} » {a}, joué de {v[0] if v else None} à {v[-1] if v else None} s, puis fini ({t[-1][2]} s)')
    mot('deadline', 'en ligne'); cap('40-voc'); J("document.querySelector('.vo-sig').click()"); J("document.querySelector('.vo-x').click()"); time.sleep(.3); ok(J("return document.querySelectorAll('.rv-tile').length") >= 1, 'mot gardé'); x = J(DEB); ok(not x, f'aucun débordement {x}'); cap('41-voc'); J("UI.word=null;UI.dmot='record';go('words')"); time.sleep(.3); cap('42-fiche')
    print('Hors ligne'); d.set_script_timeout(150); J("go('settings')"); m = d.execute_async_script("const f=arguments[0];gbotFill(true);const t=setInterval(()=>{if(window.GBOT_MEDIA&&GBOT_MEDIA.total>1&&GBOT_MEDIA.done>=GBOT_MEDIA.total){clearInterval(t);f(GBOT_MEDIA)}},300)"); ok(m['done'] == m['total'], f"{m['done']} sons et photos copiés"); av = J("save();return S.updatedAt"); time.sleep(.5)
    s.shutdown(); s.server_close(); J("localStorage.setItem('gbot.intro','9999-12-31');location.reload()"); time.sleep(3); ok(J("return typeof S!=='undefined'&&Object.keys(S.days).length") >= 1, 'serveur coupé : ouverture et progression gardée')
    ecoute('p3-211', 'serveur coupé, Part 3'); J("Voice.stop();localStorage.setItem('gbot.intro','2026-01-01');history.replaceState(null,'','#today');location.reload()"); time.sleep(3); ok(J('return Intro.ouverte'), 'serveur coupé : introduction'); d.find_element('css selector', '.i-allume').click(); film('serveur coupé'); clic('.i-passe'); time.sleep(.8)
    d.set_script_timeout(20); mot('supervisor', 'serveur coupé')
    J("go('travel')"); time.sleep(1.5); ok(J("return !!document.querySelector('.tv-carte.pret')"), 'serveur coupé : la carte'); J("go('city',{city:BANK.cities.find(c=>c.day===20).id})"); ok(attend("return document.querySelector('.tv-press img').naturalWidth===960"), 'serveur coupé : la photo de la ville')
    e = J('return __err'); ok(not e, 'aucune erreur de programme ' + str(e[:3]))
finally: d.quit(); shutil.rmtree(T.parent, ignore_errors=True)
print(f'\n{len(KO)} échec(s)' if KO else '\nTout passe'); sys.exit(bool(KO))
