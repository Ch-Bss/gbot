# Fabrique : introduction, musiques, carte, photos des villes, plaque d'identité

Les scripts qui ont servi à produire les fichiers de `src/img/intro`, `src/audio/musique`, `src/img/carte` et `src/img/villes` (version 8.3, 26/12/2026), puis `src/plaque` (version 8.4, 27/12/2026). L'application n'en a pas besoin pour tourner : on les garde pour pouvoir changer un titre, un cadrage ou une mesure de musique plus tard. Les chemins écrits en dur (`/home/claude/essai`, `/home/claude/outils`) sont à adapter.

| Dossier | Produit | Il faut |
|---|---|---|
| `musique/` | `marche.py` (« En route », menus et résultats), `angleterre.py` (« Quelque part en Angleterre », carte), `bruitages.py` ; `orch.py`, `atelier.py` et `instr.py` sont le moteur | échantillons VSCO 2 Community Edition et VCSL (Versilian Studios, CC0), sur GitHub |
| `introduction/` | `voix.py` et `bande.py` (bande-son), `une.html` et `une.py` (une du Daily Tailor), `film.py` (film muet, 1080 x 1920, 24 images par seconde) | 135 images du film « D-Day 1944 » (United News), photo du poste de radio (Daderot), Kokoro |
| `carte/` | `ifd.py` (relief), `cote.py` (côtes et projection EPSG:27700), `fond.py` (fond de carte) | Natural Earth (relief et tracés), GSHHG pleine résolution |
| `photos/` | `choix.py` (photo retenue par ville), `journal.py` (recadrage, trame, papier jauni), `serie.py` ; `VILLES.fiches.json` : auteur, licence et page de chaque photo | photos de Wikimedia Commons |
| `plaque/` | `lettres.py` (alphabet embouti), `relief.py` (bord roulé, encoche, lettres, coups, crasse), `scene.py` (métal, chaînette, lumière), `rendus.sh` (les rendus), `compose.py` et `planche.py` (images finales et `src/content/plaque.js`) | Blender en module Python (`bpy`), environ 25 minutes de calcul |
| racine | `titres.py` (titres et légendes du Daily Tailor), `donnees.py`, `cityp.py` (écrit `src/content/cityp.js`) | |

Sources : `https://commons.wikimedia.org/wiki/File:D-Day_1944_Office_of_War_Information.webm` (domaine public), Natural Earth (domaine public), GSHHG. Rien n'est ajouté ni retouché sur les hommes filmés.
