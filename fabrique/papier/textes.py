"""Textes frappés à la machine ou imprimés, rendus par Chrome sur fond transparent : masque d'encre à 6 pixels par point."""
import json, sys, numpy as np, cv2; from playwright.sync_api import sync_playwright
POL = {'M': 'polices/TT-E.woff2', 'MG': 'polices/TT-B.woff2', 'LG': '../gbot/site/fonts/LeagueGothic.woff2', 'HA': '../gbot/site/fonts/Hammersmith.woff2', 'SI': 'polices/npm/fontsource-herr-von-muellerhoff-6.0.0/package/files/herr-von-muellerhoff-latin-400-normal.woff2', 'SB': 'polices/npm/fontsource-mr-de-haviland-6.0.0/package/files/mr-de-haviland-latin-400-normal.woff2', 'LB': 'polices/npm/fontsource-la-belle-aurore-6.0.0/package/files/la-belle-aurore-latin-400-normal.woff2'}
def textes(L, ech=6):
    """L : [(texte, police, taille, style css)] -> masques 0-1"""
    faces = ''.join(f"@font-face{{font-family:{k};src:url(file:///home/claude/papier/{v})}}" for k, v in POL.items()); O = []
    open('/tmp/textes.html', 'w').write(f'<meta charset=utf-8><style>{faces} body{{margin:0;background:transparent}} span{{display:inline-block;padding:6px;white-space:pre;color:#000;line-height:1.2}}</style>' + ''.join(f'<div><span id="t{i}" style="font-family:{f};font-size:{t}px;{s}">{x}</span></div>' for i, (x, f, t, s) in enumerate(L)))
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--allow-file-access-from-files']); g = b.new_context(viewport={'width': 900, 'height': 600}, device_scale_factor=ech).new_page(); g.goto('file:///tmp/textes.html'); g.evaluate('document.fonts.ready'); g.wait_for_timeout(400)
        for i in range(len(L)): im = cv2.imdecode(np.frombuffer(g.locator(f'#t{i}').screenshot(omit_background=True), np.uint8), cv2.IMREAD_UNCHANGED); O.append(im[..., 3].astype(np.float32) / 255)
        b.close()
    return O
