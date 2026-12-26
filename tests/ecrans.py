"""Tous les écrans, clair et sombre, téléphone et ordinateur : erreurs, contrastes, boutons sans nom, cibles trop petites.
Usage : python3 tests/ecrans.py [site|claude]"""
import sys, json
from outils import *
from playwright.sync_api import sync_playwright
V = sys.argv[1] if len(sys.argv) > 1 else 'site'
AUDIT = r"""()=>{
 const L=c=>{const m=c.match(/[\d.]+/g).map(Number);const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return {l:.2126*f(m[0])+.7152*f(m[1])+.0722*f(m[2]),a:m[3]===undefined?1:m[3]}};
 const bg=e=>{for(let p=e;p;p=p.parentElement){const s=getComputedStyle(p);if(s.backgroundImage!=='none'&&!/^linear-gradient\(rgba\(/.test(s.backgroundImage)&&p.tagName!=='BODY')return null;const c=L(s.backgroundColor);if(c.a>.95)return c.l}return L(getComputedStyle(document.body).backgroundColor).l};
 const vis=e=>{if(e.closest('details:not([open])')&&!e.closest('summary'))return false;const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>1&&r.height>1&&s.visibility!=='hidden'&&s.display!=='none'&&Number(s.opacity)>.3};
 const ct=[],nm=[],pt=[];
 document.querySelectorAll('body *').forEach(e=>{if(!vis(e)||e.closest('[aria-hidden=true],svg,script,style'))return;const t=[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent.trim()).join('');if(!t)return;const s=getComputedStyle(e);const b=bg(e);if(b==null)return;const c=L(s.color);if(c.a<.99&&c.a>0)return;const r=(Math.max(b,c.l)+.05)/(Math.min(b,c.l)+.05);const px=parseFloat(s.fontSize),big=px>=24||(px>=18.6&&Number(s.fontWeight)>=700);if(e.closest('[disabled]'))return;if(r<(big?3:4.5))ct.push(t.slice(0,24)+' '+r.toFixed(1)+' ('+Math.round(px)+'px '+(e.className||e.tagName)+')')});
 document.querySelectorAll('button,a[href],input,select,textarea,[role=button]').forEach(e=>{if(!vis(e))return;const n=(e.getAttribute('aria-label')||e.innerText||e.getAttribute('placeholder')||(e.labels&&e.labels[0]&&e.labels[0].innerText)||e.title||'').trim();if(!n)nm.push(e.outerHTML.slice(0,90));const r=e.getBoundingClientRect();if(e.closest('p,.md,.expl,figcaption')||e.type==='checkbox'||e.type==='radio')return;if(r.height<40||r.width<40)pt.push((n||'?').slice(0,22)+' '+Math.round(r.width)+'x'+Math.round(r.height))});
 return {ct:[...new Set(ct)].slice(0,8),nm:nm.slice(0,4),pt:[...new Set(pt)].slice(0,8)}}"""
DEB = "(()=>{const w=document.documentElement.clientWidth;return document.documentElement.scrollWidth>w+1?document.documentElement.scrollWidth-w:0})()"
SEED = """()=>{S.install={no:true};GBOTMission.declare('c');const t=dayStr();for(let i=1;i<9;i++)S.days[addDays(t,-i)]={sets:1,q:26,c:17};S.created=addDays(t,-9);
 S.examDate=addDays(t,53);BANK.vocab.slice(0,14).forEach((v,i)=>{S.deck.push(v.id);S.srs[v.id]={n:3,c:i%3,due:addDays(t,i%4-1),iv:2,h:[1,0,2],x:0}});save()}"""
VUES = ['opening', 'today', 'review', 'words', 'travel', 'toeic', 'plan', 'traps', 'method', 'listen', 'lpairs', 'ldict', 'settings', 'plchoice', 'sw', 'mstep', 'mock', 'aide'] + (['install', 'rappel'] if V == 'site' else [])
tot = 0
D0 = 'dist/' + V
if V == 'claude':   # claude.ai ajoute l'en-tête de la page : on fait de même
    import tempfile, shutil
    D0 = tempfile.mkdtemp() + '/a'; shutil.copytree(R/'dist/claude', D0); i = Path(D0)/'index.html'; i.write_text((R/'tests/enveloppe-claude.html').read_text(encoding='utf-8') + i.read_text(encoding='utf-8'), encoding='utf-8')
s, u = serveur(D0)
with sync_playwright() as p:
    for nom, kw in (('téléphone clair', {}), ('téléphone sombre', {'dark': True}), ('ordinateur clair', {'w': 1280, 'h': 800})):
        b, c, g, err = tel(p, **kw); g.goto(u); g.wait_for_timeout(900); g.evaluate(SEED); g.reload(); g.wait_for_timeout(600); D = {}
        for v in VUES:
            g.evaluate("v=>go(v)", v); g.wait_for_timeout(120); D[v] = g.evaluate(AUDIT); D[v]['deb'] = g.evaluate(DEB)
        g.evaluate("go('city',{city:BANK.cities.find(c=>c.day===2).id})"); g.wait_for_timeout(300); D['city'] = g.evaluate(AUDIT); D['city']['deb'] = g.evaluate(DEB)
        def mis(x): g.evaluate(x); g.wait_for_timeout(150)
        mis("go('today')"); g.click('.m-go'); g.wait_for_timeout(150); D['session'] = g.evaluate(AUDIT)
        mis("S.mission.cards.done=true;save();GBOTMission.missionGo()"); D['base'] = g.evaluate(AUDIT); g.click('[data-act=mispick] >> nth=1'); D['base corrigée'] = g.evaluate(AUDIT)
        for q, nm in (("u.p===1", 'p1'), ("u.p===2", 'p2'), ("u.p===3", 'p3'), ("u.p===5", 'p5'), ("u.p===6", 'p6'), ("u.p===7&&u.qs.length>2", 'p7')):
            mis("(()=>{const u=BANK.units.find(u=>" + q + "&&!u.mock);startRun({mode:'practice',title:'Essai',qids:unitQids(u),K:0,back:'toeic'})})()"); D[nm] = g.evaluate(AUDIT); D[nm]['deb'] = g.evaluate(DEB)
            mis("(()=>{const u=Q[curQid()].u;if(isGroupPart(u)){RUN.gp=null;RUN.gsel={};groupIds(u).forEach(q=>RUN.gsel[q]=1);answerGroup()}else if(u.p===7)groupIds(u).forEach(q=>ACT.p7pick({dataset:{q,k:'1'}}));else ACT.pick({dataset:{k:'1'}})})()"); D[nm + ' corrigée'] = g.evaluate(AUDIT); D[nm + ' corrigée']['deb'] = g.evaluate(DEB)
        STOP = "Voice.playFiles=()=>true;Voice.play=()=>true;0"; EXA = [('mock 1 h', "S.examFmt='msa';go('mock');document.querySelectorAll('details').forEach(d=>d.open=true)"), ('score officiel', "go('toeic');ACT.offopen()"), ('exa consignes', "ACT.mockmsa()"), ('exa écoute', "RUN.x.ph.until=0;GBOTExam.tick()"), ('exa réponse', "RUN.x.sel[GBOTExam.B().ids[0]]=1;RUN.x.ph={k:'rep',w:0,q:GBOTExam.B().ids[0],until:Date.now()+9e5};render()"),
            ('exa p3', "RUN.x.u=6;RUN.x.ph={k:'rep',w:9,until:0};GBOTExam.tick();RUN.x.ph={k:'rep',w:1,q:GBOTExam.B().ids[9],until:Date.now()+9e5};render()"), ('exa pause', "RUN.x.paused=true;render()"), ('exa unité 2', "RUN.x.paused=false;ACT.exend()"), ('exa p5', "ACT.exnow();ACT.exend();ACT.exnow();RUN.x.sel[GBOTExam.B().ids[1]]=2;RUN.x.flag[GBOTExam.B().ids[0]]=1;RUN.x.used.R1=RUN.x.blocks[2].lim-2e5;render()"), ('exa p6', "ACT.exgo({dataset:{d:'1'}})"), ('exa p7', "ACT.exgo({dataset:{d:'1'}})"), ('exa grille', "ACT.exgrid()"), ('exa fin', "ACT.exask({dataset:{v:'1'}})"),
            ('exa résultat', "ACT.exend();ACT.exnow();GBOTExam.B().ids.forEach((id,i)=>RUN.x.sel[id]=i%2?Q[id].q.a:0);ACT.exend();document.querySelectorAll('.r-row:not(.ok)').forEach((r,i)=>{if(i%9===3){r.open=true;const b=r.querySelector('[data-act=exsee]');if(b)b.click()}})")]
        g.evaluate(STOP)
        for v, x in EXA: g.evaluate('()=>{' + x + '}'); g.wait_for_timeout(300); D[v] = g.evaluate(AUDIT); D[v]['deb'] = g.evaluate(DEB)
        print(f'\n== {V} · {nom}'); err = [e for e in err if 'fonts.g' not in e and 'ERR_' not in e]
        for v, a in D.items():
            for k, l in (('ct', 'contraste'), ('nm', 'sans nom'), ('pt', 'petite cible'), ('deb', 'débordement')):
                if a.get(k): tot += 1; print(f'  {v:16} {l:12} {a[k]}')
        print('  erreurs de programme :', err[:3] or 'aucune'); tot += len(err); b.close()
print(f'\n{tot} point(s) à regarder'); 
