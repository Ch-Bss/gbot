# Dictionnaire et voix des mots

Fabrique `src/dico/` et `src/audio/mots/`. L'application n'a besoin de rien d'autre.

## Sources à retélécharger dans un dossier de travail (ici `T`)

- `npm pack @langle/en-fr @langle/fr-en` (CC BY-SA 4.0). Réunir les `dict-*.json` en `T/en.json` et `T/fr.json`, les `capital*.json` en `T/cap.json`.
- `T/formes-fr.tsv` : « French-English Wiktionary dictionary.tsv » de https://github.com/Vuizur/Wiktionary-Dictionaries (CC BY-SA).
- Prononciations : `pip download misaki==0.9.4 --no-deps` (Apache 2.0), dossier `misaki/data`, chemin dans la variable `MISAKI`.
- Voix : `kokoro-v1.0.onnx` et `voices-v1.0.bin` (https://github.com/thewh1teagle/kokoro-onnx), dossier dans la variable `TTS`.
- Paquets Python : `wordfreq` (fréquence des mots), `kokoro-onnx`, `onnx`, `lameenc`.

## Étapes

1. `python donnees.py T ../../src/dico` : dictionnaire, formes conjuguées, phonétique, fréquence (vingt secondes). Mots grossiers écartés, restes de mise en forme nettoyés, sept sens par mot au plus, puis `corrections.txt`.
2. `python liste.py vocab.json textes.json T/en.json T/fr.json T/cap.json liste.json` : mots à enregistrer, du plus utile au moins utile. `vocab.json` et `textes.json` sont les fiches et les textes des questions, sortis de `src/content/`. Pour changer l'ordre en cours de route sans toucher aux blocs déjà enregistrés : `suite.py`, avec `priorites.txt` (mots d'examen et de la vie courante, écrits à la main).
3. `python3 prep_modele.py kokoro-v1.0.onnx kokoro-v1.0-duree.onnx` : le modèle dit la durée de chaque son et accepte une pause imposée.
4. `python3 voix.py liste.json sons` : enregistre par blocs de deux cents mots, reprend où il s'est arrêté. Environ une seconde de calcul pour trois mots sur deux processeurs lents.
5. `python3 controle.py liste.json sons <blocs> a-refaire.json` : cherche les premières consonnes perdues ou étirées ; `python3 repare.py liste.json sons <blocs> a-refaire.json <nom>` : refait ces mots.
6. `python3 paquets.py liste.json sons ../../src` : MP3 de 32 kbit/s, un fichier par bloc et par accent, et `sons.json`.

## À savoir

- **Corriger une fiche du dictionnaire** : une ligne dans `corrections.txt` (`=` remplace, `<` met en tête, `+` ajoute, `-` retire), puis l'étape 1. Les fichiers de `src/dico/` ne se modifient pas à la main.
- Kokoro lit mal un mot tout seul. Les mots passent donc par listes de huit, avec un silence imposé ; `voix.py` coupe ensuite au bord de chaque mot. Le modèle remplit parfois ce silence en étirant la consonne qui suit (n, m, s, sh) : la coupe la ramène à sa longueur normale. Une première coupe perdait des débuts (« show » dit « ow ») et des fins (« bus route » sans son t) : toujours passer `controle.py` après un changement.
- « record », nom et verbe, a deux prononciations : `record` et `record#v` dans l'index.
- `dico.js` suppose les fichiers triés par la même clé que `cle()` dans `donnees.py`.
