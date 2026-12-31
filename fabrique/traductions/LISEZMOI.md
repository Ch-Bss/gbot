# Traductions de l'appui long (8.7)

Quand l'élève reste appuyé sur un mot anglais, une note donne sa traduction, puis la phrase entière s'il la demande (`src/js/mot.js`). Tout est écrit d'avance : l'application ne traduit rien elle-même et marche sans réseau.

| Fichier | Contenu |
|---|---|
| `phrases-fr.json` | Chaque phrase anglaise des exercices et sa traduction, relue à la main. **C'est ici qu'on corrige une phrase.** `""` : rien à traduire (nom, adresse, formule d'e-mail, réponse purement grammaticale) |
| `range.js` | Range ces traductions par exercice dans `src/dico/phrases.json` |
| `dire.py` | Montre ce que dit la note pour chaque mot d'un exercice |
| `releve.js`, `croise.py` | Relèvent tout ce que dit la note, puis le comparent mot à mot aux phrases traduites : la liste des sens à relire |
| `../../src/dico/natures.json` | Le sens de chaque mot selon l'exercice, quand ce n'est pas le premier du dictionnaire. **C'est ici qu'on corrige un mot.** |

## Après avoir changé ou ajouté une question

```
node fabrique/traductions/range.js --voir      les phrases sans traduction
node fabrique/traductions/range.js             range tout dans src/dico/phrases.json
python3 fabrique/traductions/dire.py p7-102    ce que dit la note, mot par mot (après tools/construire.py site)
node fabrique/traductions/releve.js /tmp/r.jsonl
python3 fabrique/traductions/croise.py /tmp/r.jsonl p7-102    les mots dont le sens ne se retrouve pas dans la phrase traduite
python3 tests/mot.py                           contrôle le tout
```

Le croisement est le contrôle le plus utile : la phrase, traduite à la main, dit quel sens est le bon. Il a fait corriger 2 700 réponses de la note avant la mise en ligne (*The woman is watering a plant* donnait « usine »). Tous ses désaccords ne sont pas des erreurs (« compagnie » pour « société »).

Une phrase modifiée et pas encore traduite n'est pas proposée ; le mot, lui, a toujours sa traduction.

## Conventions des phrases

- Un blanc de l'exercice reste un blanc : « … ». La traduction ne donne jamais la réponse.
- Vouvoiement dans les textes professionnels, tutoiement entre collègues qui s'appellent par leur prénom.
- 9 a.m. → 9 h, 5 p.m. → 17 h ; $12 → 12 $ ; *second floor* → deuxième étage, comme dans les explications des exercices.
- Une expression citée par la question reste en anglais : Que veut dire l'homme par « That's cutting it close » ?

## Le sens d'un mot (`natures.json`)

Une ligne par exercice, règles séparées par des points-virgules :

| Règle | Se lit |
|---|---|
| `notice=n` | dans cet exercice, *notice* est un nom |
| `left=leave:v2` | *left* vient de *leave*, verbe, deuxième sens de sa ligne |
| `this time tenants=n4` | *time*, seulement entre *this* et *tenants* : quatrième sens |
| `~come in=x3` | l'expression *come in*, troisième sens |
| `~used to=x9` | ici, *used to* n'est pas l'expression du dictionnaire |

Natures : `n` nom, `v` verbe, `a` adjectif, `r` adverbe, `c` conjonction, `i` interjection, `m` nom de personne, `M` autre nom propre, `A` auxiliaire, `C` nom composé. Une réponse isolée s'écrit entre deux espaces : ` complete =v`. Puis cinq tables communes : `_` petits mots, `%` mots pleins écrits à la main (`mot:nature`, ou `mot:-` pour un mot composé), `+` expressions, `-` suites de mots qui ne sont pas des expressions, `$` synonymes trop rares pour être montrés. Dans une ligne, les sens sont séparés par « ; » : la note n'en montre jamais qu'un.
