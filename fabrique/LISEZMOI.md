# Fabrique : introduction, musiques, carte, photos des villes, plaque d'identité, papiers, traductions

Les scripts qui ont servi à produire les fichiers de `src/img/intro`, `src/audio/musique`, `src/img/carte` et `src/img/villes` (version 8.3, 26/12/2026), puis `src/plaque` (version 8.4, 27/12/2026) et `src/papier` (version 8.6, 28/12/2026). L'application n'en a pas besoin pour tourner : on les garde pour pouvoir changer un titre, un cadrage ou une mesure de musique plus tard. Les chemins écrits en dur (`/home/claude/essai`, `/home/claude/outils`) sont à adapter.

| Dossier | Produit | Il faut |
|---|---|---|
| `musique/` | `marche.py` (« En route », menus et résultats), `angleterre.py` (« Quelque part en Angleterre », carte), `bruitages.py` ; `orch.py`, `atelier.py` et `instr.py` sont le moteur | échantillons VSCO 2 Community Edition et VCSL (Versilian Studios, CC0), sur GitHub |
| `introduction/` | `voix.py` et `bande.py` (bande-son), `une.html` et `une.py` (une du Daily Tailor), `film.py` (film muet, 1080 x 1920, 24 images par seconde) | 135 images du film « D-Day 1944 » (United News), photo du poste de radio (Daderot), Kokoro |
| `carte/` | `ifd.py` (relief), `cote.py` (côtes et projection EPSG:27700), `fond.py` (fond de carte) | Natural Earth (relief et tracés), GSHHG pleine résolution |
| `photos/` | `choix.py` (photo retenue par ville), `journal.py` (recadrage, trame, papier jauni), `serie.py` ; `VILLES.fiches.json` : auteur, licence et page de chaque photo | photos de Wikimedia Commons |
| `plaque/` | `lettres.py` (alphabet embouti), `relief.py` (bord roulé, encoche, lettres, coups, crasse), `scene.py` (métal, chaînette, lumière), `rendus.sh` (les rendus), `compose.py` et `planche.py` (images finales et `src/content/plaque.js`) | Blender en module Python (`bpy`), environ 25 minutes de calcul |
| `papier/` | Lumière calculée une fois, en blanc : `planchette.py`, `intercalaires.py`, `bas.py`, `bouton.py` (moteur : `plat.py`, avec le métal et la fenêtre de `plaque/scene.py`). Couleur, grain et usure ajoutés ensuite, à trois pixels par point : `petits.py` (carton, marques, encres, crayon, étiquette), `sort_planche.py`, `sort_bouton.py`, `monte_inter.py` (moteur : `matiere.py`, `marques.py`, `monte.py`, `feuilles.py`, `ordre.py`, `textes.py`). `note.py`, `sort_note.py` et `traits.py` : la note du traducteur, son étiquette et les traits de crayon (8.7). `police.py` : police de machine à écrire. `etat.py` et `wk.py` : captures des écrans dans Chrome et dans le moteur de Safari | `bpy`, `cairocffi`, `fonttools`, polices TT2020 et Herr Von Muellerhoff ; environ 20 minutes de calcul |
| `traductions/` | Les phrases traduites et le sens des mots pour l'appui long (version 8.7) : `traductions/LISEZMOI.md` | rien de plus que les essais |
| racine | `titres.py` (titres et légendes du Daily Tailor), `donnees.py`, `cityp.py` (écrit `src/content/cityp.js`) | |

Sources : `https://commons.wikimedia.org/wiki/File:D-Day_1944_Office_of_War_Information.webm` (domaine public), Natural Earth (domaine public), GSHHG. Rien n'est ajouté ni retouché sur les hommes filmés.
