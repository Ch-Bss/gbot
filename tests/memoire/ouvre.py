import sys,gi,os
gi.require_version('Gtk','3.0'); gi.require_version('WebKit2','4.1')
from gi.repository import Gtk,WebKit2,GLib
d,itp,url=sys.argv[1],sys.argv[2]=='itp',sys.argv[3]
m=WebKit2.WebsiteDataManager(base_data_directory=d+'/data',base_cache_directory=d+'/cache'); m.set_itp_enabled(itp)
c=WebKit2.WebContext.new_with_website_data_manager(m); c.get_cookie_manager().set_persistent_storage(d+'/cookies.db',WebKit2.CookiePersistentStorage.SQLITE) if os.path.isdir(d) else None
if itp: c.get_cookie_manager().set_accept_policy(WebKit2.CookieAcceptPolicy.NO_THIRD_PARTY)
v=WebKit2.WebView.new_with_context(c); w=Gtk.OffscreenWindow(); w.add(v); w.show_all()
def t(o,p):
    x=v.get_title() or ''
    if x.startswith('R{'): print(x[1:],flush=True); GLib.timeout_add(1200,Gtk.main_quit)
v.connect('notify::title',t); v.load_uri(url); GLib.timeout_add_seconds(12,Gtk.main_quit); Gtk.main()
