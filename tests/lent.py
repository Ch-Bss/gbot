"""Serveur local au débit d'un téléphone : bande passante partagée entre toutes les requêtes, latence, journal des téléchargements."""
import http.server, threading, time, os, re, sys
class Seau:
    def __init__(s, debit): s.d = debit; s.t = time.time(); s.v = threading.Lock()
    def prend(s, n):
        with s.v: m = max(s.t, time.time() - .02); s.t = m + n / s.d; a = s.t - time.time()
        if a > 0: time.sleep(a)
def lent(dossier, mbps=8, lat=.06, port=0):
    seau = Seau(mbps * 1e6 / 8); J = []; t0 = time.time()
    class H(http.server.SimpleHTTPRequestHandler):
        protocol_version = 'HTTP/1.1'
        def __init__(s, *a, **k): super().__init__(*a, directory=str(dossier), **k)
        def log_message(s, *a): pass
        def do_GET(s):
            p = s.translate_path(s.path); p = os.path.join(p, 'index.html') if os.path.isdir(p) else p; time.sleep(lat)
            if not os.path.isfile(p): s.send_response(404); s.send_header('Content-Length', '0'); s.end_headers(); return
            n = os.path.getsize(p); et = f'"{n:x}-{int(os.path.getmtime(p)):x}"'
            if s.headers.get('If-None-Match') == et: J.append({'f': os.path.relpath(p, str(dossier)), 'r': '304', 't': round(time.time() - t0, 2), 'o': 0}); s.send_response(304); s.send_header('ETag', et); s.send_header('Cache-Control', 'max-age=600'); s.end_headers(); return
            g = s.headers.get('Range'); m = g and re.match(r'bytes=(\d+)-(\d*)', g); a = int(m[1]) if m else 0; b = min(int(m[2] or n - 1), n - 1) if m else n - 1; e = {'f': os.path.relpath(p, str(dossier)), 'r': g, 't': round(time.time() - t0, 2), 'o': 0}; J.append(e)
            s.send_response(206 if m else 200); s.send_header('Content-Type', s.guess_type(p)); s.send_header('Accept-Ranges', 'bytes'); s.send_header('Cache-Control', 'max-age=600'); s.send_header('ETag', f'"{n:x}-{int(os.path.getmtime(p)):x}"')
            if m: s.send_header('Content-Range', f'bytes {a}-{b}/{n}')
            s.send_header('Content-Length', str(b - a + 1)); s.end_headers()
            with open(p, 'rb') as f:
                f.seek(a); r = b - a + 1
                while r > 0:
                    x = f.read(min(8192, r)); seau.prend(len(x)); s.wfile.write(x); r -= len(x); e['o'] += len(x)
            e['fin'] = round(time.time() - t0, 2)
        def handle(s):
            try: super().handle()
            except (BrokenPipeError, ConnectionResetError): pass
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', port), H); srv.daemon_threads = True; threading.Thread(target=srv.serve_forever, daemon=True).start(); return srv, f'http://localhost:{srv.server_address[1]}/', J, seau
