# Saving Private GBOT — atelier

Application d'entraînement quotidien au TOEIC® L&R, avec oral et écrit en option, pour des élèves francophones débutants à intermédiaires. Tout est dans ce dossier : programme, questions, sons, photos, outils, essais.

TOEIC® is a registered trademark of ETS. This app is not endorsed or approved by ETS.

## Dossiers

| Dossier | Contenu |
|---|---|
| `src/` | L'application : `index.html`, `js/` (programme), `css/`, `content/` (questions, mots, fiches, villes), `audio/` (planches MP3, musiques), `img/` (photos des exercices et des villes, carte, introduction), `plaque/` (plaque de l'écran d'ouverture), `papier/` (carton, planchette, intercalaires, marques, police de machine à écrire), `dico/` (dictionnaire hors ligne, index des voix des mots, sens des mots et phrases traduites pour l'appui long) |
| `site/` | Ce que le site installable ajoute : icônes, polices, copie hors ligne (`sw.js`), mises à jour (`site.js`) |
| `tools/construire.py` | Assemble les deux versions dans `dist/` (jamais modifié à la main, non versionné) |
| `claude/` | L'avis « L'application a déménagé », posé le 25/12/2026 sur l'ancienne page claude.ai (`demenagement.html`), et la page d'avant (`v7-index.html`), à republier pour revenir en arrière |
| `tests/` | Essais automatiques |
| `fabrique/` | Les scripts qui ont produit l'introduction, les musiques, la carte, les photos des villes, la plaque, les papiers, le dictionnaire, les voix des mots et les traductions (l'application n'en a pas besoin) |

## Fabriquer

```
python3 tools/construire.py tout
```

- `dist/site` : site installable et hors ligne, à déposer tel quel sur un hébergement statique (GitHub Pages).
- `dist/claude` : même application pour une page claude.ai.

Avant chaque publication, changer `APP_VERSION` dans `src/js/core.js`.

## Mettre en ligne

Le site https://ch-bss.github.io/gbot/ est la branche `gh-pages` de ce dépôt, copie exacte de `dist/site` ; la branche `main` contient les sources. Pousser `gh-pages` suffit : la page change en une minute environ, et les téléphones prennent la nouvelle version au lancement suivant.

## Vérifier

```
node tests/simulation.js 10       54 jours d'élèves simulés, sept niveaux : difficulté, score, révisions, durée
node tests/pieges.js 20           « Mes pièges » : fausses alertes et points faibles repérés
node tests/examens.js 60          examens blancs : composition, durée, précision du score par format
node tests/redites.js 10 10       questions qui reviennent, semaine par semaine, et justesse des examens quand la banque s'use
python3 tests/parcours.py         parcours complet dans un téléphone simulé, puis réseau coupé
python3 tests/ambiance.py         introduction, musiques, silence pendant le travail, carte et 60 fiches de ville, avec et sans réseau
python3 tests/premiere.py         toute première ouverture sur un réseau lent : le film démarre vite, ne se fige pas, le réseau lui est réservé (ou : webkit, sous xvfb-run)
python3 tests/plaque.py           la plaque de l'écran d'ouverture : valeurs, onze tailles d'écran, nuit, image manquante, sans réseau ; marge du haut sur iPhone
python3 tests/noms.py             aucun nom de style trop général partagé entre deux modules (cause de l'écran noir du 30/12), aucune fonction définie deux fois
python3 tests/methode.py          les onze fiches méthode : toutes les réponses à l'exemple, le quiz, les réponses modèles, leur place dans la mission, les retours et le filet
python3 tests/tout.py             tout le contenu affiché une fois : questions avant et après la réponse, mots, règles, paires, villes, oral et écrit (plus de 9 000 écrans en 35 s), puis dix gestes rares
python3 tests/explore.py          élève maladroit : touche au hasard tout ce qui se voit et s'arrête sur un écran bloqué, une erreur ou un débordement (gestes, graine)
python3 tests/papier.py           le décor : planchette et intercalaires sur douze tailles d'écran, marques, nuit, images manquantes, première ouverture, sans réseau
python3 tests/mot.py              appui long sur un mot : le geste, la note, la phrase de chaque mot des exercices, rien pendant l'examen, six tailles d'écran, sans réseau
python3 tests/vocabulaire.py      dossier Vocabulaire : recherche dans les deux sens, voix, mots gardés, sauvegardes, cinq tailles d'écran, sans réseau
python3 tests/examen.py           examen blanc sur une horloge simulée : rythme imposé, pause, reprise, grille, temps écoulé, son en panne
python3 tests/ecrans.py site      tous les écrans, clair et sombre : erreurs, contrastes, boutons (ou : claude)
python3 tests/maj.py              arrivée d'une nouvelle version sans couper une série
python3 tests/migration.py <dossier de l'ancienne version>   aucune progression perdue, retour arrière possible
python3 tests/demenagement.py <dossier de l'ancienne version>   l'avis de déménagement : progression copiée puis reprise dans le site
xvfb-run -a -s "-screen 0 1400x1100x24" python3 tests/webkit.py   le même parcours dans WebKit, le moteur de Safari
```

Il faut Node, Python 3, `playwright` et Google Chrome ; pour WebKit, `webkit2gtk-driver`, `xvfb` et `selenium`. Dix élèves simulés par niveau au moins : en dessous, le hasard fait échouer des contrôles. Ces essais ne remplacent pas un vrai téléphone.

## Revenir en arrière

Chaque version publiée est un « commit ». Pour revenir à la précédente : reprendre ce commit, reconstruire, publier. Les sauvegardes des élèves restent lisibles dans les deux sens (contrôlé par `tests/migration.py`).

## Où changer quoi

| Pour… | Fichier |
|---|---|
| le dosage de la mission, l'écran d'entrée, l'installation | `src/js/mission.js` |
| le tirage des questions, le score, la Part 7 | `src/js/engine.js` |
| les révisions (nouvelles cartes par jour : `NEW_MAX`) | `src/js/review.js` |
| le dossier Vocabulaire : écrans, mots gardés, fiches | `src/js/words.js`, `src/css/vocab.css` |
| le dictionnaire : recherche, voix des mots | `src/js/dico.js` ; données et voix : `fabrique/dictionnaire/LISEZMOI.md` |
| l'appui long sur un mot : le geste, la note, son papier | `src/js/mot.js`, `src/css/mot.css` ; traductions : `fabrique/traductions/LISEZMOI.md` |
| les pièges | `src/js/traps.js` |
| les examens blancs : composition et score | `src/js/mock.js` |
| les examens blancs : rythme, pauses, écrans | `src/js/exam.js` |
| la plaque de l'écran d'ouverture : lignes affichées (`mission.js`), dessin (`plaque.js`) | `src/js/mission.js`, `src/js/plaque.js` |
| le décor : planchette, intercalaires, boutons, polices | `src/css/papier.css` ; couleurs de base : `src/index.html` |
| les marques du dossier (café, encre, pouce) : lesquelles et où | `src/js/papier.js` ; le rond de café de la mission : `src/css/papier.css`, `.pa-ordre::after` |
| la marge du haut sur iPhone (`--haut`) | `src/index.html`, classe `ios-app` |
| les écrans avec ou sans musique (`PISTE`, `RESULTATS`), l'introduction du jour | `src/js/ambiance.js` |
| la carte et le vol du Dakota | `src/js/carte.js` |
| la photo, le titre de presse et le crédit d'une ville | `src/content/cityp.js` |
| le score officiel, le rappel quotidien, le mode d'emploi | `src/js/suivi.js` |
| la date de fin des rappels de calendrier (`FIN`) | `tools/construire.py` |
| une question | `src/content/` : l'identifiant (`p7-213`) se retrouve par recherche |

Modifier une phrase enregistrée oblige à refaire son enregistrement et `src/content/audio-index.js`. Modifier ou ajouter une question demande aussi sa traduction : `fabrique/traductions/LISEZMOI.md`.

## Sources

Questions, fiches et textes originaux, au format de l'examen, rédigés avec Claude ; aucun texte repris d'ETS. Photos : Pexels, numéro de chaque photo dans `src/content/` (champ `credit`). Voix : Kokoro (synthèse). Dictionnaire (`src/dico/`) : d'après le Wiktionnaire et Wiktionary, par les paquets npm `@langle/en-fr` et `@langle/fr-en` et `Vuizur/Wiktionary-Dictionaries`, triés et abrégés ; ces données restent sous licence CC BY-SA 4.0 ; une partie des traductions a été rédigée ou classée par une IA. Phonétique du dictionnaire : lexique de misaki (Apache 2.0). Fréquence des mots : wordfreq. Polices : Stardos Stencil, Courier Prime, Source Sans 3, League Gothic, Manufacturing Consent, Old Standard TT, Hammersmith One.

Villes : 60 photos de Wikimedia Commons, recadrées et vieillies ; auteur, licence et page d'origine dans `src/content/cityp.js`, affichés sous chaque photo. Les photos sous licence CC BY-SA restent sous cette licence, version vieillie comprise. Introduction : film « D-Day », actualités United News, 1944, Archives nationales des États-Unis, domaine public ; poste de radio : photo de Daderot, CC0. Carte : Natural Earth (domaine public), côtes GSHHG. Plaque d'identité : modelée et calculée en 3D pour l'application (`fabrique/plaque`), aux cotes d'une plaque américaine de 1944, sans aucune image extérieure. Papiers, planchette, intercalaires et marques : calculés de même (`fabrique/papier`). Police de machine à écrire « GBOT Frappe » : d'après TT2020 style E, de Fredrick R. Brennan, réduite et renommée comme sa licence le demande (SIL OFL 1.1, texte dans `fabrique/papier/TT2020-LICENCE-OFL.txt` et dans le fichier de police). Signature du colonel : Herr Von Muellerhoff (Sudtipos, SIL OFL 1.1), présente seulement dans l'image. Musiques originales, jouées avec les échantillons de VSCO 2 Community Edition et VCSL (Versilian Studios, CC0).
