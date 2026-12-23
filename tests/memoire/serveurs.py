import http.server,threading,sys
PAGE=b"""<!doctype html><script>let v;try{v=localStorage.getItem('k');localStorage.setItem('k','garde')}catch(e){v='ERREUR '+e.name}
let s;try{s=(document.cookie.match(/k=(\\w+)/)||[])[1]||null;document.cookie='k=garde;max-age=9999999'}catch(e){s='ERREUR'}
new Promise((ok,ko)=>{const r=indexedDB.open('b',1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onerror=()=>ok('ERREUR');r.onsuccess=()=>{const t=r.result.transaction('s','readwrite').objectStore('s');const g=t.get('k');g.onsuccess=()=>{const w=t.put('garde','k');w.onsuccess=()=>ok(g.result||null)}}}).then(i=>parent.postMessage({localStorage:v,cookie:s,indexedDB:i},'*'))</script>"""
def srv(port,top):
    class H(http.server.BaseHTTPRequestHandler):
        def log_message(self,*a): pass
        def do_GET(self):
            b=(b"<!doctype html><title>x</title><script>onmessage=e=>{document.title='R'+JSON.stringify(e.data)}</script><iframe src='"+top+b"'></iframe>") if self.path.startswith('/haut') else PAGE
            self.send_response(200); self.send_header('Content-Type','text/html'); self.send_header('Content-Length',str(len(b))); self.end_headers(); self.wfile.write(b)
    s=http.server.ThreadingHTTPServer(('0.0.0.0',port),H); threading.Thread(target=s.serve_forever,daemon=True).start()
srv(8801,b'http://127.0.0.1:8802/app'); srv(8802,b'http://127.0.0.1:8802/app')
import time; time.sleep(float(sys.argv[1]) if len(sys.argv)>1 else 90)
