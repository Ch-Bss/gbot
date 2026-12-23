# Une page intégrée garde-t-elle la progression dans Safari ?

Essai du 24/12/2026 dans WebKitGTK 2.52, même moteur que Safari 26. La page « intégrée » est affichée dans une autre page, comme le fait claude.ai ; la page « directe » est un site ordinaire, comme le site installable.

| | Onglet fermé puis rouvert | Navigateur fermé puis relancé |
|---|---|---|
| Page intégrée | mémoire gardée | **mémoire effacée** |
| Page directe | mémoire gardée | mémoire gardée |

Mémoire = localStorage et IndexedDB (les cookies de la page intégrée ne sont jamais acceptés). Résultat identique avec et sans la protection contre le pistage (ITP).

Usage : `python3 serveurs.py 120 &` puis, sous `xvfb-run -a`, `/usr/bin/python3.12 ouvre.py <dossier> itp http://localhost:8801/haut` (intégrée) ou `http://127.0.0.1:8802/haut` (directe), deux fois de suite. `onglet.py <dossier>` rouvre l'onglet sans fermer le navigateur. Il faut `python3-gi` et `gir1.2-webkit2-4.1`.
