"""Outils des essais dans Chrome : petit serveur local (avec Range) et téléphone simulé."""
import http.server, threading, functools, os, re, json
from pathlib import Path
R = Path(__file__).resolve().parent.parent
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def end_headers(self): self.send_header('Accept-Ranges', 'bytes'); self.send_header('Cache-Control', 'no-cache'); super().end_headers()
    def do_GET(self):
        g = self.headers.get('Range'); p = self.translate_path(self.path)
        if g and os.path.isfile(p):
            n = os.path.getsize(p); m = re.match(r'bytes=(\d+)-(\d*)', g); a = int(m[1]); b = min(int(m[2] or n - 1), n - 1)
            self.send_response(206); self.send_header('Content-Type', self.guess_type(p)); self.send_header('Content-Range', f'bytes {a}-{b}/{n}'); self.send_header('Content-Length', str(b - a + 1)); self.end_headers()
            with open(p, 'rb') as f: f.seek(a); self.wfile.write(f.read(b - a + 1))
        else: super().do_GET()
def serveur(d='dist/site', port=0):
    s = http.server.ThreadingHTTPServer(('127.0.0.1', port), functools.partial(H, directory=str(R/d))); threading.Thread(target=s.serve_forever, daemon=True).start(); return s, f'http://localhost:{s.server_address[1]}/'
IOS = 'Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Mobile/15E148 Safari/604.1'
def tel(p, w=390, h=844, dark=False, ua=IOS, chrome='/usr/bin/google-chrome', intro=False, **k):
    """intro=False : l'introduction du jour est réputée déjà vue, pour que les essais commencent tout de suite"""
    b = p.chromium.launch(executable_path=chrome, args=['--autoplay-policy=no-user-gesture-required', '--no-sandbox'])
    c = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=2, is_mobile=True, has_touch=True, color_scheme='dark' if dark else 'light', locale='fr-FR', timezone_id='Europe/Paris', user_agent=ua, **k)
    if not intro: c.add_init_script("try{localStorage.getItem('gbot.intro')||localStorage.setItem('gbot.intro','9999-12-31')}catch(e){}")
    g = c.new_page(); err = []
    g.on('pageerror', lambda e: err.append('page: ' + str(e))); g.on('console', lambda m: err.append('console: ' + m.text + ' ' + (m.location or {}).get('url', '')) if m.type == 'error' and 'favicon.ico' not in (m.location or {}).get('url', '') else None)
    return b, c, g, err
# Écran bloqué : quelque chose de fixe recouvre la page (hors introduction ; le fond de la note du traducteur se ferme d'un toucher), ou plus rien ne se touche nulle part sur la page, ou la page est rendue inerte
BLOQUE = """()=>{const W=innerWidth,H=innerHeight,I=document.querySelector('body>.intro');if(I)return '';
 for(const e of document.body.querySelectorAll('*')){const s=getComputedStyle(e);if(s.position!=='fixed'||s.pointerEvents==='none'||s.visibility==='hidden'||e.className==='mo-fond')continue;const r=e.getBoundingClientRect();if(r.width>=W*.8&&r.height>=H*.5)return 'recouvert par <'+e.tagName.toLowerCase()+' class="'+e.className+'">'}
 if(document.querySelector('#app').inert)return 'page inerte';if(!document.querySelector('#app').innerText.trim())return 'page vide';
 const T=[...document.querySelectorAll('button:not([disabled]),a[href],input,select,textarea,summary')],y0=scrollY,vu=()=>T.some(e=>{const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;if(r.width<2||x<0||x>W||y<0||y>H)return false;const t=document.elementFromPoint(x,y);return !!t&&(e.contains(t)||t.contains(e))});
 if(vu())return '';for(let y=0;y<document.documentElement.scrollHeight;y+=H*.7){scrollTo(0,y);if(vu()){scrollTo(0,y0);return ''}}scrollTo(0,y0);return 'rien à toucher'}"""
def bloque(g): return g.evaluate(BLOQUE)
