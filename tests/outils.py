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
