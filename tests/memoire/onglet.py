# même navigateur resté ouvert : on ferme l'onglet et on rouvre la page
import sys,gi,os
gi.require_version('Gtk','3.0'); gi.require_version('WebKit2','4.1')
from gi.repository import Gtk,WebKit2,GLib
d=sys.argv[1]; m=WebKit2.WebsiteDataManager(base_data_directory=d+'/data',base_cache_directory=d+'/cache'); m.set_itp_enabled(True); c=WebKit2.WebContext.new_with_website_data_manager(m); E={'n':0,'w':None}
def ouvre():
    E['n']+=1; v=WebKit2.WebView.new_with_context(c); w=Gtk.OffscreenWindow(); w.add(v); w.show_all(); E['w']=w
    def t(o,p):
        x=v.get_title() or ''
        if x.startswith('R{'):
            print('ouverture',E['n'],x[1:],flush=True)
            if E['n']<3: GLib.timeout_add(1200,lambda:(E['w'].destroy(),GLib.timeout_add(800,lambda:(ouvre(),False)[1]),False)[2])
            else: GLib.timeout_add(600,Gtk.main_quit)
    v.connect('notify::title',t); v.load_uri('http://localhost:8801/haut')
ouvre(); GLib.timeout_add_seconds(25,Gtk.main_quit); Gtk.main()
