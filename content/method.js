/* ===== Fiches méthode : une par partie L&R (m-p1 à m-p7), deux pour le Speaking (m-s1, m-s2), deux pour le Writing (m-w1, m-w2) =====
   Contenu original. Format S&W vérifié sur ets.org (TOEIC Speaking & Writing, novembre 2026) et sur le guide d'exemples ETS.
   Vague 3 : textes simplifiés pour un élève A2, et champs ajoutés pour l'interface.
   part : numéro de la partie L&R ; pour S et W, plage de questions ('Q1-4', 'Q5-11', 'Q1-5', 'Q6-8').
   tt : codes de pièges des missions D/E (vide pour S et W, qui n'ont pas de QCM).
   words : [{ en, fr }] mots et expressions clés de la partie (à écouter : en).
   terms : [{ t, d }] mots techniques de la fiche, expliqués avec un exemple.
   check : [{ q, o: [3 options], a: index de la bonne option, x: explication }] quiz de méthode.
   traps[].exfr : traduction de ex (même HTML) ; traps[].say : phrases anglaises de ex, en texte brut, dans l'ordre.
     Parts 5-6 : say contient la phrase complétée avec la bonne réponse (pas de blanc à lire).
     Writing : les phrases fautives (anglais incorrect) ne sont pas dans say, pour ne pas faire entendre une faute.
   demo.fr : traduction de l'item (L&R) ou de la réponse modèle (S&W, précédée de la consigne quand elle est en anglais).
   demo.say : texte anglais brut à écouter (P1 : les 4 phrases ; P2 : la question puis A. B. C. ; P3-P4 : l'extrait puis la question ;
     S&W : la réponse modèle). Absent pour P5-P7. */
BANK.method = BANK.method || [];
BANK.method.push(
  {
    id: 'm-p1', part: 1, sk: 'L', title: 'Part 1 · Photographies', minutes: 2,
    goal: "La Part 1 vérifie que tu relies une photo à ce que tu entends. Ton réflexe : décrire la photo dans ta tête avant l'audio. Ensuite, rejette toute phrase qui contient une seule erreur.",
    format: "6 photos dans le livret. Pour chaque photo, tu entends 4 phrases (A, B, C, D). Elles ne sont pas écrites, et tu les entends une seule fois. Tu choisis la phrase qui décrit le mieux la photo. Tu as environ 5 secondes avant la photo suivante.",
    steps: [
      { h: "Prépare tes mots", t: "Pendant les consignes, regarde la photo. Qui est là ? Que fait la personne ? Quels objets vois-tu ? Où est-ce ? Pense aux mots anglais : desk (bureau), shelf (étagère), ladder (échelle)." },
      { h: "Vérifie le sujet", t: "Le sujet de la phrase (qui ou quoi) doit être sur la photo. Tu entends « The women » (les femmes) et tu ne vois qu'une femme ? La phrase est fausse." },
      { h: "Vérifie le verbe", t: "Le verbe doit montrer exactement ce que tu vois : « is typing » (tape au clavier) n'est pas « is reading » (lit). Un seul mot faux, et la phrase est fausse." },
      { h: "Garde la meilleure en tête", t: "Tu n'as pas le droit d'écrire sur le livret. Garde en mémoire la meilleure phrase : « pour l'instant, B ». Change seulement si une meilleure arrive. Tu n'entendras rien deux fois." }
    ],
    traps: [
      { h: "Le bon objet, la mauvaise action", t: "La phrase cite un objet bien visible, mais avec une action que personne ne fait.",
        ex: "Photo : un homme lit un document près d'une imprimante.<br>Faux : <i>He's fixing the printer.</i><br>Bon : <b>He's reading a document.</b>",
        exfr: "Photo : un homme lit un document près d'une imprimante.<br>Faux : <i>Il répare l'imprimante.</i><br>Bon : <b>Il lit un document.</b>",
        say: ["He's fixing the printer.", "He's reading a document."] },
      { h: "is being + participe", t: "« is being cleaned » veut dire : quelqu'un le nettoie en ce moment. S'il n'y a personne sur la photo, c'est presque toujours faux. Pour un état (le résultat d'une action finie), on dit « has been stacked » (a été empilé).",
        ex: "Photo : des chaises empilées dans une salle vide.<br>Faux : <i>Chairs are being stacked.</i><br>Bon : <b>Chairs have been stacked against the wall.</b>",
        exfr: "Photo : des chaises empilées dans une salle vide.<br>Faux : <i>On est en train d'empiler des chaises.</i><br>Bon : <b>Des chaises ont été empilées contre le mur.</b>",
        say: ["Chairs are being stacked.", "Chairs have been stacked against the wall."] },
      { h: "Le son proche", t: "Le mot ressemble à ce que tu vois, mais il veut dire autre chose : copy (copie) et coffee (café), walk (marcher) et work (travailler).",
        ex: "Photo : une femme boit un café.<br>Faux : <i>She's making a copy.</i><br>Bon : <b>She's drinking some coffee.</b>",
        exfr: "Photo : une femme boit un café.<br>Faux : <i>Elle fait une photocopie.</i><br>Bon : <b>Elle boit du café.</b>",
        say: ["She's making a copy.", "She's drinking some coffee."] },
      { h: "Ce qu'on ne peut pas voir", t: "Une photo montre seulement le moment présent. Elle ne montre pas ce que la personne pense, ressent ou va faire. Une phrase sur une intention, une émotion ou le futur est donc fausse.",
        ex: "Photo : un homme porte une valise.<br>Faux : <i>He's going to miss his flight.</i><br>Bon : <b>He's carrying a suitcase.</b>",
        exfr: "Photo : un homme porte une valise.<br>Faux : <i>Il va rater son avion.</i><br>Bon : <b>Il porte une valise.</b>",
        say: ["He's going to miss his flight.", "He's carrying a suitcase."] }
    ],
    demo: {
      q: "Photo : dans un entrepôt, une femme en gilet de sécurité scanne un carton posé sur une étagère. Elle est seule.",
      o: ["She's loading boxes onto a truck.", "Some shelves are being installed.", "She's scanning a package.", "Some workers are taking a break."],
      a: 2,
      walk: "Avant l'audio, je prépare mes mots : woman, box, shelf, scan. (A) Il n'y a pas de camion (truck) : non. (B) « are being installed » veut dire « on est en train de les installer » ; personne n'installe d'étagère : non. (C) Le sujet (she) et le verbe (scanning) sont justes : je garde. (D) « workers » est au pluriel, et personne ne fait de pause : non. Réponse C.",
      fr: "A. Elle charge des cartons dans un camion.<br>B. On est en train d'installer des étagères.<br>C. Elle scanne un colis.<br>D. Des ouvriers font une pause.",
      say: "A. She's loading boxes onto a truck. B. Some shelves are being installed. C. She's scanning a package. D. Some workers are taking a break."
    },
    time: "Tu n'as rien à gérer : l'audio impose le rythme. Décide avant la photo suivante (environ 5 secondes). Ne reviens jamais en arrière.",
    words: [
      { en: "is holding", fr: "tient (dans la main)" },
      { en: "is carrying", fr: "porte, transporte" },
      { en: "is standing / is sitting", fr: "est debout / est assis" },
      { en: "is facing", fr: "fait face à" },
      { en: "is leaning against", fr: "est appuyé contre" },
      { en: "shelf / shelves", fr: "étagère / étagères" },
      { en: "is being repaired", fr: "est en train d'être réparé" },
      { en: "has been placed", fr: "a été posé" },
      { en: "next to", fr: "à côté de" },
      { en: "in front of", fr: "devant" }
    ],
    terms: [
      { t: "Sujet", d: "Le mot qui dit qui ou quoi fait l'action, en début de phrase. Ex. : dans « The woman is reading », le sujet est « The woman »." },
      { t: "Présent continu (be + -ing)", d: "Le temps qui décrit une action en cours. Ex. : « He is carrying a box » = il porte une boîte (en ce moment)." },
      { t: "Participe passé", d: "La forme du verbe qu'on met après has been ou is being : cleaned, stacked, placed. Ex. : « The table has been cleaned » = la table a été nettoyée." },
      { t: "is being + participe", d: "Une action en cours, faite par quelqu'un. Il faut donc une personne sur la photo. Ex. : « The floor is being cleaned » = on est en train de nettoyer le sol." },
      { t: "has been + participe", d: "Le résultat d'une action déjà finie : un état. Pas besoin de personne sur la photo. Ex. : « The chairs have been stacked » = les chaises ont été empilées." }
    ],
    check: [
      { q: "Tu entends « The men are… » et tu ne vois qu'une seule personne. Que fais-tu ?", o: ["J'attends la fin de la phrase avant de juger.", "J'élimine la phrase : le sujet est faux.", "Je la garde si le verbe est juste."], a: 1, x: "Le sujet doit être sur la photo. « The men » (au pluriel) ne décrit pas une seule personne : un seul mot faux suffit pour éliminer." },
      { q: "Sur une photo sans personne, une phrase avec « is being + participe » est…", o: ["presque toujours fausse : il faut quelqu'un.", "presque toujours juste : elle décrit un état.", "juste si l'objet est au premier plan."], a: 0, x: "« is being cleaned » = quelqu'un le fait en ce moment. Pour un état, sans personne, on entend « has been + participe »." },
      { q: "Que fais-tu pendant les consignes, avant la première phrase ?", o: ["Je cherche les 4 phrases écrites sous la photo, dans le livret.", "Je ferme les yeux pour mieux écouter.", "Je regarde la photo et je pense aux mots anglais."], a: 2, x: "Les phrases ne sont pas écrites. Prépare les mots de la photo (qui, quelle action, quels objets, où) : tu les reconnaîtras plus vite." }
    ],
    tt: ['action', 'son', 'infer']
  },
  {
    id: 'm-p2', part: 2, sk: 'L', title: 'Part 2 · Questions-réponses', minutes: 2,
    goal: "La Part 2 vérifie que tu comprends une question ou une phrase courte. Ton réflexe : capter le premier mot (Who, When, Where, Why, How, Do, Could…) et chercher la réponse qui va avec.",
    format: "25 questions. Tu entends une question ou une phrase, puis 3 réponses (A, B, C). Rien n'est écrit dans le livret, et tout est dit une seule fois. Tu as environ 5 secondes pour choisir.",
    steps: [
      { h: "Le premier mot d'abord", t: "Who (qui) → une personne ou un service. When (quand) → un moment. Where (où) → un lieu. Why (pourquoi) → une raison (Because…, To…). How long, How much, How many → une durée, un prix, une quantité." },
      { h: "Répète-le dans ta tête", t: "Garde le mot-question en tête pendant les trois réponses : « where… where… where… ». Sinon, tu l'oublies dès la réponse A." },
      { h: "Élimine", t: "Une question en Where attend un lieu. Une réponse qui donne un moment est fausse, même si son anglais est correct." },
      { h: "Accepte les réponses indirectes", t: "La bonne réponse ne répond pas toujours directement : « I'm not sure » (je ne sais pas), « Ask Maria » (demande à Maria), « Didn't you get the e-mail? » (tu n'as pas reçu l'e-mail ?). Elle reste logique dans la situation." },
      { h: "Pas de Yes après Wh-", t: "On ne répond jamais par Yes ou No à une question en Who, What, Where, When, Why ou How." }
    ],
    traps: [
      { h: "Le mot répété", t: "La réponse reprend un mot ou un son de la question. C'est très souvent un distracteur : une réponse fausse faite pour t'attirer.",
        ex: "<i>Where did you put the contract?</i><br>Faux : <i>The contact number is on the card.</i><br>Bon : <b>In the top drawer.</b>",
        exfr: "<i>Où as-tu mis le contrat ?</i><br>Faux : <i>Le numéro de contact est sur la carte.</i><br>Bon : <b>Dans le tiroir du haut.</b>",
        say: ["Where did you put the contract?", "The contact number is on the card.", "In the top drawer."] },
      { h: "La réponse à une autre question", t: "La réponse est correcte en anglais, mais elle répond à une autre question : à Where au lieu de When, ou à Who au lieu de Why.",
        ex: "<i>When does the training start?</i><br>Faux : <i>In Room 4.</i> (répond à Where)<br>Bon : <b>Right after lunch.</b>",
        exfr: "<i>Quand commence la formation ?</i><br>Faux : <i>Dans la salle 4.</i> (répond à « où ? »)<br>Bon : <b>Juste après le déjeuner.</b>",
        say: ["When does the training start?", "In Room 4.", "Right after lunch."] },
      { h: "Le Yes interdit", t: "Après Why, Where ou Who, une réponse qui commence par Yes ou No est fausse.",
        ex: "<i>Why is the office closed today?</i><br>Faux : <i>Yes, it's closed.</i><br>Bon : <b>It's a national holiday.</b>",
        exfr: "<i>Pourquoi le bureau est-il fermé aujourd'hui ?</i><br>Faux : <i>Oui, il est fermé.</i><br>Bon : <b>C'est un jour férié.</b>",
        say: ["Why is the office closed today?", "Yes, it's closed.", "It's a national holiday."] },
      { h: "Même mot, autre sens", t: "Le mot de la question revient, mais avec un autre sens. Ici, check veut dire « vérifier » dans la question et « chèque » dans la réponse fausse.",
        ex: "<i>Could you check these figures?</i><br>Faux : <i>I paid by check.</i><br>Bon : <b>Sure, I'll do it now.</b>",
        exfr: "<i>Tu pourrais vérifier ces chiffres ?</i><br>Faux : <i>J'ai payé par chèque.</i><br>Bon : <b>Bien sûr, je le fais tout de suite.</b>",
        say: ["Could you check these figures?", "I paid by check.", "Sure, I'll do it now."] }
    ],
    demo: {
      q: "Who's going to pick up the clients at the airport?",
      o: ["At about three o'clock.", "Kevin offered to do it.", "Yes, they're picking a hotel."],
      a: 1,
      walk: "Le premier mot est Who (qui) : j'attends une personne. (A) donne une heure : elle répond à When. (B) donne un nom, Kevin : je garde. (C) commence par Yes, impossible après Who ; en plus, elle reprend le son « pick ». Réponse B.",
      fr: "<i>Qui va chercher les clients à l'aéroport ?</i><br>A. Vers trois heures.<br>B. Kevin a proposé de le faire.<br>C. Oui, ils choisissent un hôtel.",
      say: "Who's going to pick up the clients at the airport? A. At about three o'clock. B. Kevin offered to do it. C. Yes, they're picking a hotel."
    },
    time: "Environ 5 secondes par question. Tu hésites ? Choisis la réponse qui reste après élimination, et écoute la question suivante. Si tu hésites trop longtemps, tu rates aussi la question d'après.",
    words: [
      { en: "I'm not sure.", fr: "Je ne suis pas sûr(e)." },
      { en: "Why don't we…?", fr: "Et si on… ? (pour proposer)" },
      { en: "How about…?", fr: "Que dirais-tu de… ?" },
      { en: "Let me check.", fr: "Je vais vérifier." },
      { en: "Ask the manager.", fr: "Demande au responsable." },
      { en: "I haven't decided yet.", fr: "Je n'ai pas encore décidé." },
      { en: "Didn't you get the e-mail?", fr: "Tu n'as pas reçu l'e-mail ?" },
      { en: "Sure, I'd be happy to.", fr: "Bien sûr, avec plaisir." },
      { en: "Not until Friday.", fr: "Pas avant vendredi." },
      { en: "It's been postponed.", fr: "Ça a été reporté." }
    ],
    terms: [
      { t: "Question en Wh-", d: "Une question qui commence par Who, What, Where, When, Why ou How. Elle attend une information, jamais Yes ou No. Ex. : « Where is the meeting? » attend un lieu." },
      { t: "Question fermée", d: "Une question qui commence par Do, Is, Can, Could, Have… On peut y répondre par Yes ou No. Ex. : « Do you have a pen? » → « Yes, here you are. »" },
      { t: "Réponse indirecte", d: "Une réponse qui ne donne pas l'information demandée, mais qui reste logique. Ex. : « When is the meeting? » → « I haven't seen the schedule. »" },
      { t: "Distracteur", d: "Une réponse fausse faite pour attirer l'élève. Ex. : « The contact number… » pour une question sur un contrat (contract)." },
      { t: "Mots au son proche", d: "Deux mots qui se ressemblent à l'oreille mais n'ont pas le même sens. Ex. : contract (contrat) et contact (contact)." }
    ],
    check: [
      { q: "La question commence par When. Quelle réponse peux-tu éliminer tout de suite ?", o: ["Une réponse qui donne un lieu, comme « In Room 4 ».", "Une réponse qui donne un jour, comme « On Monday morning ».", "Une réponse indirecte, comme « I'm not sure »."], a: 0, x: "When attend un moment. Un lieu répond à Where : élimine-le. Une réponse indirecte, elle, peut être juste." },
      { q: "Tu entends « I'm not sure, ask Maria. » Cette réponse peut-elle être la bonne ?", o: ["Non, car elle ne donne pas l'information demandée.", "Oui, car une réponse indirecte est souvent juste.", "Seulement si la question commence par Do."], a: 1, x: "En Part 2, la bonne réponse est souvent indirecte. Elle ne donne pas l'information, mais elle reste logique." },
      { q: "Une réponse reprend exactement un mot de la question. Qu'en penses-tu ?", o: ["C'est sûrement la bonne : elle parle du même sujet.", "Elle est juste si elle est la plus longue.", "Méfiance : c'est très souvent un piège."], a: 2, x: "Le mot ou le son répété attire l'oreille. Vérifie qu'elle répond vraiment à la question." }
    ],
    tt: ['wh', 'son', 'sens', 'detail']
  },
  {
    id: 'm-p3', part: 3, sk: 'L', title: 'Part 3 · Conversations', minutes: 3,
    goal: "La Part 3 vérifie que tu comprends des conversations de travail. Ton réflexe : lire les 3 questions avant l'audio, pour savoir quoi écouter.",
    format: "13 conversations, avec 3 questions chacune (39 questions). Deux ou trois personnes parlent. Tu entends chaque conversation une seule fois. Les questions et les options sont écrites, et les questions sont aussi lues. Quelques questions utilisent un graphique ou une phrase citée. Environ 8 secondes par question.",
    steps: [
      { h: "Lis les questions avant", t: "Pendant que la voix lit les questions de la conversation précédente, lis déjà les 3 suivantes. Repère le mot-clé de chacune : problem (problème), next (ensuite), suggest (proposer), man (l'homme), woman (la femme). Tu n'as pas le droit d'écrire sur le livret." },
      { h: "Repère qui parle", t: "« What does the woman suggest? » (que propose la femme ?) : la réponse viendra de la femme. Écoute la bonne voix." },
      { h: "L'ordre est respecté", t: "Les réponses arrivent dans l'ordre des questions : la 1re au début, la 3e à la fin. Pour « Where are the speakers? » (où sont les personnes ?), la réponse vient souvent dès les premières phrases." },
      { h: "Cherche la reformulation", t: "La bonne option dit la même chose avec d'autres mots : « the printer is broken » (l'imprimante est cassée) devient « some equipment is not working » (un appareil ne marche pas)." }
    ],
    traps: [
      { h: "Le mot entendu", t: "L'option reprend un mot exact de l'audio, mais pour dire autre chose.",
        ex: "Woman : <i>I'll send the invoice once the shipment arrives.</i><br>What is the woman waiting for?<br>Faux : <i>An invoice</i><br>Bon : <b>A delivery</b>",
        exfr: "Femme : <i>J'enverrai la facture dès que la livraison arrivera.</i><br>Qu'attend la femme ?<br>Faux : <i>Une facture</i><br>Bon : <b>Une livraison</b>",
        say: ["I'll send the invoice once the shipment arrives.", "What is the woman waiting for?", "An invoice.", "A delivery."] },
      { h: "La mauvaise personne", t: "L'option décrit ce que fait l'autre personne.",
        ex: "Man : <i>I'll call the caterer.</i> Woman : <i>And I'll book the room.</i><br>What will the woman do?<br>Faux : <i>Contact a caterer</i><br>Bon : <b>Reserve a room</b>",
        exfr: "Homme : <i>J'appellerai le traiteur.</i> Femme : <i>Et moi, je réserverai la salle.</i><br>Que fera la femme ?<br>Faux : <i>Contacter un traiteur</i><br>Bon : <b>Réserver une salle</b>",
        say: ["I'll call the caterer.", "And I'll book the room.", "What will the woman do?", "Contact a caterer.", "Reserve a room."] },
      { h: "Le mauvais moment", t: "La question porte sur « next » (ce qui va se passer ensuite), mais l'option propose une action déjà faite.",
        ex: "Audio : <i>I've already printed the badges. Now I'll go set up the chairs.</i><br>What will the man do next?<br>Faux : <i>Print some badges</i><br>Bon : <b>Arrange some seating</b>",
        exfr: "Audio : <i>J'ai déjà imprimé les badges. Maintenant, je vais installer les chaises.</i><br>Que va faire l'homme ensuite ?<br>Faux : <i>Imprimer des badges</i><br>Bon : <b>Installer des sièges</b>",
        say: ["I've already printed the badges. Now I'll go set up the chairs.", "What will the man do next?", "Print some badges.", "Arrange some seating."] },
      { h: "Le sens mot à mot", t: "Pour « What does the man mean when he says… » (que veut dire l'homme quand il dit…), pense à la situation, pas au sens de chaque mot.",
        ex: "Woman : <i>Can we finish the report today?</i> Man : <i>That's easier said than done.</i><br>Faux : <i>The task is easy.</i><br>Bon : <b>The task will be difficult.</b>",
        exfr: "Femme : <i>On peut finir le rapport aujourd'hui ?</i> Homme : <i>C'est plus facile à dire qu'à faire.</i><br>Faux : <i>La tâche est facile.</i><br>Bon : <b>La tâche sera difficile.</b>",
        say: ["Can we finish the report today?", "That's easier said than done.", "The task is easy.", "The task will be difficult."] }
    ],
    demo: {
      q: "Woman : <i>Hi Tom, the projector in Room B isn't turning on, and my presentation starts in twenty minutes.</i><br>Man : <i>Room C is free this morning. Why don't you use it? I'll tell the technician about Room B.</i><br><b>What does the man suggest?</b>",
      o: ["Postponing the presentation", "Moving to another room", "Repairing a projector", "Borrowing a laptop"],
      a: 1,
      walk: "J'ai lu la question avant : « the man suggest » (l'homme propose). J'écoute donc l'homme, et j'attends une proposition comme « Why don't you… ». Il propose d'utiliser la salle C, donc de changer de salle : c'est l'option (B), avec d'autres mots. (C) reprend « projector », mais personne ne propose de le réparer. (A) et (D) ne sont pas dits. Réponse B.",
      fr: "Femme : <i>Bonjour Tom, le projecteur de la salle B ne s'allume pas, et ma présentation commence dans vingt minutes.</i><br>Homme : <i>La salle C est libre ce matin. Pourquoi tu ne l'utilises pas ? Je vais prévenir le technicien pour la salle B.</i><br><b>Que propose l'homme ?</b><br>A. Reporter la présentation<br>B. Changer de salle<br>C. Réparer un projecteur<br>D. Emprunter un ordinateur portable",
      say: "Hi Tom, the projector in Room B isn't turning on, and my presentation starts in twenty minutes. Room C is free this morning. Why don't you use it? I'll tell the technician about Room B. What does the man suggest?"
    },
    time: "Environ 8 secondes par question. Dès que tu as coché la 3e réponse, lis les questions suivantes. Tu as raté une réponse ? Coche au hasard et passe : ne sacrifie pas la conversation suivante.",
    words: [
      { en: "What is the problem?", fr: "Quel est le problème ?" },
      { en: "What will the man do next?", fr: "Que va faire l'homme ensuite ?" },
      { en: "What does the woman suggest?", fr: "Que propose la femme ?" },
      { en: "Where most likely are the speakers?", fr: "Où se trouvent probablement les personnes ?" },
      { en: "Why don't you…?", fr: "Pourquoi tu ne… pas ? (pour proposer)" },
      { en: "I'm afraid…", fr: "J'ai bien peur que… (mauvaise nouvelle)" },
      { en: "Actually,…", fr: "En fait,…" },
      { en: "invoice", fr: "facture" },
      { en: "shipment", fr: "livraison, envoi" },
      { en: "postpone", fr: "reporter (à plus tard)" }
    ],
    terms: [
      { t: "Mot-clé", d: "Le mot le plus important de la question : il te dit quoi écouter. Ex. : dans « What will the man do next? », les mots-clés sont man et next." },
      { t: "Reformulation", d: "La même idée dite avec d'autres mots. Ex. : « The printer is broken » devient « Some equipment is not working »." },
      { t: "Question graphique", d: "Une question qui commence par « Look at the graphic » : il faut croiser l'audio et un petit tableau ou un plan imprimé. Ex. : on entend un nom, on lit l'heure qui va avec dans le tableau." },
      { t: "Phrase citée", d: "Une question du type « What does the man mean when he says “…”? » : on demande le sens de la phrase dans la situation. Ex. : « That's easier said than done » = ce sera difficile." }
    ],
    check: [
      { q: "Quand lis-tu les 3 questions d'une conversation ?", o: ["Après l'audio, pendant les 8 secondes de chaque question.", "Avant l'audio, pendant les questions d'avant.", "Jamais : je les entends, cela suffit."], a: 1, x: "Lire avant te dit quoi écouter. Après l'audio, il est trop tard pour chercher." },
      { q: "La question est « What will the woman do? ». Qui dois-tu surtout écouter ?", o: ["La femme.", "L'homme.", "Les deux, autant l'un que l'autre."], a: 0, x: "La réponse viendra de la femme. L'option qui décrit ce que fait l'homme est un piège." },
      { q: "Une option reprend les mots exacts de l'audio. Une autre dit la même idée avec d'autres mots. Laquelle préférer ?", o: ["Celle qui reprend les mots exacts, pour être sûr de moi.", "La plus courte des deux.", "Celle qui reformule, si elle répond à la question."], a: 2, x: "La bonne option est souvent une reformulation. Le mot exact est souvent un piège." }
    ],
    tt: ['son', 'personne', 'moment', 'infer', 'graphique']
  },
  {
    id: 'm-p4', part: 4, sk: 'L', title: 'Part 4 · Exposés', minutes: 3,
    goal: "La Part 4 vérifie que tu comprends une seule personne qui parle (annonce, message, visite). Ton réflexe : lire les questions avant, et trouver le type d'exposé dès la première phrase.",
    format: "10 exposés, avec 3 questions chacun (30 questions) : message téléphonique, annonce, publicité, visite guidée, réunion, radio. Les questions et les options sont écrites, et les questions sont aussi lues. Environ 8 secondes par question. Quelques questions utilisent un graphique ou une phrase citée.",
    steps: [
      { h: "Lis les 3 questions", t: "Comme en Part 3, lis-les avant l'exposé. Repère le mot-clé de chacune : purpose (but), bring (apporter), next (ensuite), speaker (la personne qui parle)." },
      { h: "Trouve le type dès la 1re phrase", t: "« Hi, this is Ana from… » = un message. « Attention, passengers » = une annonce. « Welcome to… » = une visite ou un événement. Souvent, cela répond déjà à « Who is the speaker? » (qui parle ?)." },
      { h: "Écoute les signaux", t: "« I'm calling because… » donne le but du message. « Please… » et « Make sure… » disent ce que l'auditeur doit faire. « Next », « After that », « Tomorrow » annoncent la suite." },
      { h: "Graphique : deux temps", t: "Pour « Look at the graphic », lis le graphique avant le début de l'exposé. 1. L'audio donne une information (un nom, une heure). 2. Sur le graphique, cherche l'information qui va avec : c'est la réponse." }
    ],
    traps: [
      { h: "Le mot entendu", t: "L'option reprend un mot de l'audio, mais dans une idée fausse.",
        ex: "Audio : <i>Our new store opens on Main Street next month.</i><br>What is being announced?<br>Faux : <i>A street repair</i><br>Bon : <b>A business opening</b>",
        exfr: "Audio : <i>Notre nouveau magasin ouvre sur Main Street le mois prochain.</i><br>Qu'est-ce qui est annoncé ?<br>Faux : <i>Des travaux dans une rue</i><br>Bon : <b>L'ouverture d'un commerce</b>",
        say: ["Our new store opens on Main Street next month.", "What is being announced?", "A street repair.", "A business opening."] },
      { h: "Le chiffre voisin", t: "Plusieurs heures ou plusieurs prix sont dits. Un seul répond à la question.",
        ex: "Audio : <i>The tour was planned for 2:00, but it will now start at 2:30.</i><br>When will the tour start?<br>Faux : <i>At 2:00</i><br>Bon : <b>At 2:30</b>",
        exfr: "Audio : <i>La visite était prévue à 14 h, mais elle commencera finalement à 14 h 30.</i><br>Quand la visite commencera-t-elle ?<br>Faux : <i>À 14 h</i><br>Bon : <b>À 14 h 30</b>",
        say: ["The tour was planned for two o'clock, but it will now start at two thirty.", "When will the tour start?", "At two o'clock.", "At two thirty."] },
      { h: "Le mot prononcé du graphique", t: "Dans une question graphique, l'information que tu entends est souvent un piège. La réponse est l'information qui lui correspond sur le graphique.",
        ex: "Graphique : Room 101 – Sales · Room 102 – Legal.<br>Audio : <i>I'm in Room 101 this morning, but I'll join the legal team after lunch.</i><br>Look at the graphic. Where will the speaker be this afternoon?<br>Faux : <i>Room 101</i><br>Bon : <b>Room 102</b>",
        exfr: "Graphique : Salle 101 – Ventes · Salle 102 – Service juridique.<br>Audio : <i>Je suis dans la salle 101 ce matin, mais je rejoindrai l'équipe juridique après le déjeuner.</i><br>Regarde le graphique. Où sera la personne cet après-midi ?<br>Faux : <i>Salle 101</i><br>Bon : <b>Salle 102</b>",
        say: ["Room 101: Sales. Room 102: Legal.", "I'm in Room 101 this morning, but I'll join the legal team after lunch.", "Look at the graphic. Where will the speaker be this afternoon?", "Room 101.", "Room 102."] }
    ],
    demo: {
      q: "Message : <i>Hi, this is Laura from Bright Dental. I'm calling to remind you of your appointment tomorrow at ten. Dr. Kim is away this week, so Dr. Patel will see you instead. Please bring your insurance card.</i><br><b>What is the listener asked to bring?</b>",
      o: ["A payment receipt", "An appointment card", "A medical report", "An insurance card"],
      a: 3,
      walk: "J'ai lu la question avant : j'attends le verbe « bring » (apporter). Dès la 1re phrase, je sais que c'est un message d'un cabinet dentaire. « Please bring your insurance card » (merci d'apporter votre carte d'assurance) donne la réponse : (D). (B) associe « appointment » (rendez-vous) et « card » (carte). Ces deux mots sont dits, mais jamais ensemble : les mots sont justes, le sens est faux.",
      fr: "Message : <i>Bonjour, ici Laura, du cabinet Bright Dental. J'appelle pour vous rappeler votre rendez-vous de demain à dix heures. Le docteur Kim est absent cette semaine : c'est donc le docteur Patel qui vous recevra. Merci d'apporter votre carte d'assurance.</i><br><b>Que doit apporter la personne qui écoute ?</b><br>A. Un reçu de paiement<br>B. Une carte de rendez-vous<br>C. Un rapport médical<br>D. Une carte d'assurance",
      say: "Hi, this is Laura from Bright Dental. I'm calling to remind you of your appointment tomorrow at ten. Dr. Kim is away this week, so Dr. Patel will see you instead. Please bring your insurance card. What is the listener asked to bring?"
    },
    time: "Environ 8 secondes par question. Quand tu entends « Questions … refer to the following talk » (les questions … portent sur l'exposé suivant), tu dois déjà avoir lu les 3 questions de cet exposé.",
    words: [
      { en: "I'm calling to…", fr: "J'appelle pour…" },
      { en: "the purpose of the call", fr: "le but de l'appel" },
      { en: "Please make sure…", fr: "Veillez à… / Assurez-vous de…" },
      { en: "Attention, passengers.", fr: "Votre attention, chers voyageurs." },
      { en: "Who most likely is the speaker?", fr: "Qui est probablement la personne qui parle ?" },
      { en: "listener", fr: "la personne qui écoute, l'auditeur" },
      { en: "remind", fr: "rappeler (à quelqu'un de faire quelque chose)" },
      { en: "instead", fr: "à la place" },
      { en: "has been delayed", fr: "a été retardé" },
      { en: "Look at the graphic.", fr: "Regarde le graphique." }
    ],
    terms: [
      { t: "Exposé", d: "Un texte dit par une seule personne : message, annonce, visite guidée. Ex. : « Attention, shoppers, the store will close in ten minutes. »" },
      { t: "Mot-clé", d: "Le mot le plus important de la question : il te dit quoi écouter. Ex. : dans « What is the listener asked to bring? », le mot-clé est bring." },
      { t: "Signal", d: "Des mots qui annoncent le type d'information qui arrive. Ex. : « I'm calling because… » annonce le but du message." },
      { t: "Question graphique", d: "Une question qui commence par « Look at the graphic » : la réponse croise l'audio et un tableau ou un plan imprimé. Ex. : tu entends « the legal team », et tu lis sur le plan que cette équipe est en salle 102." },
      { t: "Phrase citée", d: "Une question du type « Why does the speaker say “…”? » : on demande ce que la phrase veut dire dans la situation, pas mot à mot. Ex. : « Seats go fast » = il faut réserver vite." }
    ],
    check: [
      { q: "Question graphique : tu entends « Room 101 ». Quelle option est le plus souvent un piège ?", o: ["L'option « Room 101 », le mot prononcé.", "L'option qui correspond à Room 101 sur le graphique.", "L'option écrite en plus petit."], a: 0, x: "La réponse est l'information qui va avec ce que tu entends, sur le graphique. Le mot prononcé, tel quel, est souvent le piège." },
      { q: "À quoi sert la première phrase d'un exposé ?", o: ["À rien : c'est une formule de politesse.", "À trouver le type d'exposé, et souvent qui parle.", "À connaître déjà la réponse à la 3e question de l'exposé."], a: 1, x: "« Hi, this is… » = un message ; « Welcome to… » = une visite. Cela répond souvent à « Who is the speaker? »." },
      { q: "Plusieurs heures sont dites dans l'exposé. Comment choisis-tu ?", o: ["Je prends la première heure entendue.", "Je prends toujours la dernière heure entendue dans l'exposé.", "Je prends l'heure qui répond exactement à la question."], a: 2, x: "Une heure peut être changée ou annulée (« was planned for 2:00, but… »). Garde celle qui répond à la question posée." }
    ],
    tt: ['son', 'chiffre', 'graphique', 'detail', 'infer']
  },
  {
    id: 'm-p5', part: 5, sk: 'R', title: 'Part 5 · Phrases à compléter', minutes: 2,
    goal: "La Part 5 vérifie ta grammaire et ton vocabulaire sur des phrases seules. Ton réflexe : regarder les 4 options avant de lire la phrase, pour savoir quel type de question c'est.",
    format: "30 phrases avec un blanc et 4 options. Il n'y a pas d'audio : tu gères ton temps toi-même. Tu as 75 minutes pour toute la partie Reading (Parts 5, 6 et 7 ensemble).",
    steps: [
      { h: "Regarde les options d'abord", t: "Les 4 options ont la même racine (decide, decision, decisive, decisively) ? C'est une question de forme : regarde seulement les mots autour du blanc. Quatre mots différents ? C'est une question de sens : lis toute la phrase." },
      { h: "Forme : la place décide", t: "Devant un nom → un adjectif. Après the, a, its, my → un nom. Devant un adjectif ou un participe → un adverbe en -ly. Après le sujet → un verbe conjugué." },
      { h: "Verbe : cherche l'indice de temps", t: "since, for → present perfect (has worked). yesterday, last week → prétérit (worked). next month → futur (will work). Si le sujet subit l'action, il faut un passif : is approved (est approuvé), was sent (a été envoyé)." },
      { h: "Sens : teste chaque option", t: "Pour le vocabulaire et les prépositions, essaie chaque mot dans la phrase. Apprends les blocs tout faits : in charge of (chargé de), responsible for (responsable de), according to (selon)." }
    ],
    traps: [
      { h: "La famille de mots", t: "Le mot a le bon sens, mais pas la bonne nature : nom, verbe, adjectif ou adverbe.",
        ex: "<i>The new system has made our work more ______.</i><br>Faux : <i>efficiently</i> (adverbe)<br>Bon : <b>efficient</b> (adjectif : make + chose + adjectif)",
        exfr: "<i>Le nouveau système a rendu notre travail plus ______.</i><br>Faux : <i>efficiently</i> (efficacement : adverbe)<br>Bon : <b>efficient</b> (efficace : adjectif)",
        say: ["The new system has made our work more efficient."] },
      { h: "Le temps à la française", t: "En français, on dit « elle travaille à Lyon depuis 2019 », au présent. En anglais, il faut le present perfect (has worked).",
        ex: "<i>Ms. Ortiz ______ in Lyon since 2019.</i><br>Faux : <i>works</i><br>Bon : <b>has worked</b>",
        exfr: "<i>Mme Ortiz ______ à Lyon depuis 2019.</i><br>Faux : <i>works</i> (présent, comme en français)<br>Bon : <b>has worked</b> (present perfect : « travaille depuis »)",
        say: ["Ms. Ortiz has worked in Lyon since 2019."] },
      { h: "Le faux ami", t: "Un mot qui ressemble à un mot français, mais qui n'a pas le même sens.",
        ex: "<i>The position is ______ open; applications close on May 5.</i><br>Faux : <i>actually</i> (= en fait)<br>Bon : <b>currently</b> (= actuellement)",
        exfr: "<i>Le poste est ______ ouvert ; les candidatures ferment le 5 mai.</i><br>Faux : <i>actually</i> (= en fait)<br>Bon : <b>currently</b> (= actuellement)",
        say: ["The position is currently open; applications close on May 5."] },
      { h: "La préposition traduite", t: "Si tu traduis « de » ou « à » mot à mot, tu choisis souvent la mauvaise préposition.",
        ex: "<i>She is responsible ______ the budget.</i><br>Faux : <i>of</i><br>Bon : <b>for</b>",
        exfr: "<i>Elle est responsable ______ budget.</i><br>Faux : <i>of</i> (traduction mot à mot de « de »)<br>Bon : <b>for</b> (on dit toujours responsible for)",
        say: ["She is responsible for the budget."] }
    ],
    demo: {
      q: "The marketing team will present its ______ for the spring campaign on Monday.",
      o: ["propose", "proposed", "proposing", "proposal"],
      a: 3,
      walk: "Les quatre options ont la même racine : c'est une question de forme. Je regarde seulement autour du blanc. Avant : « its » (son, sa), un déterminant. Après : « for ». Après un déterminant, il faut un nom : proposal (proposition). Les trois autres sont des formes du verbe. Réponse D, en moins de 10 secondes, sans lire toute la phrase.",
      fr: "<i>L'équipe marketing présentera sa ______ pour la campagne de printemps lundi.</i><br>A. propose (proposer : verbe)<br>B. proposed (proposé : participe passé)<br>C. proposing (en proposant : forme en -ing)<br>D. proposal (proposition : nom)"
    },
    time: "Vise 10 minutes pour les 30 phrases, soit 20 secondes par phrase. Une question de forme doit prendre moins de 10 secondes : le temps gagné ira à la Part 7.",
    words: [
      { en: "according to", fr: "selon, d'après" },
      { en: "in charge of", fr: "chargé de, responsable de" },
      { en: "responsible for", fr: "responsable de" },
      { en: "due to", fr: "à cause de, en raison de" },
      { en: "as soon as", fr: "dès que" },
      { en: "although", fr: "bien que" },
      { en: "until", fr: "jusqu'à" },
      { en: "currently", fr: "actuellement" },
      { en: "actually", fr: "en fait (faux ami)" },
      { en: "eventually", fr: "finalement (faux ami)" }
    ],
    terms: [
      { t: "Racine", d: "La partie commune à plusieurs mots d'une même famille. Ex. : decide, decision et decisive ont la même racine." },
      { t: "Nature d'un mot", d: "Sa catégorie : nom, verbe, adjectif ou adverbe. Ex. : success (nom), succeed (verbe), successful (adjectif), successfully (adverbe)." },
      { t: "Déterminant", d: "Le petit mot devant un nom : the, a, its, my, this. Ex. : « its proposal » (sa proposition)." },
      { t: "Adverbe en -ly", d: "Un mot qui précise un verbe ou un adjectif. Ex. : « work carefully » (travailler avec soin), « highly qualified » (très qualifié)." },
      { t: "Participe", d: "Une forme du verbe en -ed (participe passé : sent, approved) ou en -ing (participe présent : working). Ex. : « a recently opened store »." },
      { t: "Present perfect", d: "have / has + participe passé, pour une action qui dure jusqu'à maintenant. Ex. : « She has worked here since 2019 » = elle travaille ici depuis 2019." },
      { t: "Prétérit", d: "Le temps du passé anglais (verbe + -ed ou forme irrégulière), pour une action finie à un moment précis. Ex. : « We met yesterday » = nous nous sommes vus hier." },
      { t: "Passif", d: "Le sujet subit l'action : be + participe passé. Ex. : « The report was sent on Monday » = le rapport a été envoyé lundi." },
      { t: "Faux ami", d: "Un mot qui ressemble au français mais n'a pas le même sens. Ex. : actually = en fait, et non « actuellement »." },
      { t: "Préposition", d: "Un petit mot comme in, on, at, for, of, qui se place devant un nom. Ex. : « responsible for », « interested in »." }
    ],
    check: [
      { q: "Les 4 options sont « success, succeed, successful, successfully ». Que fais-tu ?", o: ["Je lis toute la phrase et je la traduis en français, mot à mot.", "Je regarde les mots juste avant et juste après le blanc.", "Je choisis le mot le plus long."], a: 1, x: "Même racine = question de forme. La place du blanc (après un déterminant, devant un nom…) suffit pour choisir." },
      { q: "Tu vois « since 2019 » dans la phrase. Quel temps cherches-tu ?", o: ["Le present perfect (has worked).", "Le présent simple (works), comme en français.", "Le futur (will work)."], a: 0, x: "since et for → present perfect. Le présent « à la française » est le piège classique." },
      { q: "Les 4 options sont « actually, currently, eventually, finally ». Que fais-tu ?", o: ["Je regarde seulement le mot avant le blanc.", "Je choisis le mot qui ressemble le plus au français.", "Je lis toute la phrase et j'essaie chaque mot."], a: 2, x: "Quatre mots différents = question de sens. Lis la phrase entière et méfie-toi des faux amis." }
    ],
    tt: ['forme', 'temps', 'accord', 'prep', 'lexique', 'connect']
  },
  {
    id: 'm-p6', part: 6, sk: 'R', title: 'Part 6 · Textes à compléter', minutes: 2,
    goal: "La Part 6 vérifie ta grammaire et ta logique dans un texte entier. Ton réflexe : lire le texte depuis le début, pas seulement la phrase du blanc.",
    format: "4 textes courts (e-mail, note de service, annonce, article), avec 4 blancs chacun : 16 questions. Pour trois blancs, tu choisis un mot ou un groupe de mots. Pour le quatrième, tu choisis une phrase entière parmi 4.",
    steps: [
      { h: "Lis le texte dans l'ordre", t: "Beaucoup de réponses dépendent d'une phrase plus haut ou plus bas : un temps, un « they », une date." },
      { h: "Cherche l'indice hors de la phrase", t: "Le texte raconte un fait passé (« Last week… ») ? Alors le blanc suivant sera souvent au passé, même si la phrase seule accepte un autre temps." },
      { h: "Connecteur : nomme le lien", t: "Lis la phrase d'avant et celle d'après. Dis en français quel est le lien entre les deux : opposition (however = cependant), ajout (in addition = de plus), conséquence (therefore = donc), exemple (for instance = par exemple)." },
      { h: "Phrase à insérer : relie avant et après", t: "La bonne phrase reprend l'idée de la phrase d'avant et prépare celle d'après. Élimine la phrase qui contredit le texte ou qui change de sujet." }
    ],
    traps: [
      { h: "Le temps hors contexte", t: "L'option est correcte dans la phrase seule, mais pas dans le texte.",
        ex: "<i>Our new branch opened last month. Since then, it ______ over 500 customers.</i><br>Faux : <i>will welcome</i><br>Bon : <b>has welcomed</b>",
        exfr: "<i>Notre nouvelle agence a ouvert le mois dernier. Depuis, elle ______ plus de 500 clients.</i><br>Faux : <i>will welcome</i> (accueillera)<br>Bon : <b>has welcomed</b> (a accueilli)",
        say: ["Our new branch opened last month. Since then, it has welcomed over 500 customers."] },
      { h: "Le connecteur à contresens", t: "Le connecteur annonce une conséquence alors que les deux phrases s'opposent, ou l'inverse.",
        ex: "<i>Sales rose in May. ______, profits fell because of higher costs.</i><br>Faux : <i>Therefore</i> (conséquence)<br>Bon : <b>However</b> (opposition)",
        exfr: "<i>Les ventes ont augmenté en mai. ______, les bénéfices ont baissé à cause de coûts plus élevés.</i><br>Faux : <i>Therefore</i> (donc : conséquence)<br>Bon : <b>However</b> (cependant : opposition)",
        say: ["Sales rose in May. However, profits fell because of higher costs."] },
      { h: "La phrase hors sujet", t: "La phrase est correcte et parle du bon thème, mais elle ne s'enchaîne pas avec la suite.",
        ex: "<i>The cafeteria will close for repairs on June 3. ______ Meanwhile, sandwiches will be sold in the lobby.</i><br>Faux : <i>The cafeteria serves fresh food every day.</i><br>Bon : <b>The work should take about two weeks.</b>",
        exfr: "<i>La cafétéria fermera pour travaux le 3 juin. ______ En attendant, des sandwichs seront vendus dans le hall.</i><br>Faux : <i>La cafétéria sert des plats frais tous les jours.</i><br>Bon : <b>Les travaux devraient durer environ deux semaines.</b>",
        say: ["The cafeteria will close for repairs on June 3.", "The cafeteria serves fresh food every day.", "The work should take about two weeks.", "Meanwhile, sandwiches will be sold in the lobby."] }
    ],
    demo: {
      q: "E-mail : <i>Dear Mr. Hale, thank you for your order of 200 notebooks. ______ We now expect your notebooks to arrive by Friday. We apologize for the delay.</i>",
      o: ["Your notebooks were delivered yesterday.", "Unfortunately, one of our suppliers is running late.", "Please send us your order as soon as possible.", "Our notebooks come in three different colors."],
      a: 1,
      walk: "Je lis avant et après le blanc. Avant : la commande. Après : « We now expect… by Friday » (nous pensons maintenant… d'ici vendredi) et « We apologize for the delay » (nous nous excusons pour le retard). Il y a donc un retard, et la phrase manquante doit l'expliquer : (B). (A) contredit « expect your notebooks to arrive » : les cahiers ne sont pas encore arrivés. (C) contredit « thank you for your order » : la commande est déjà faite. (D) parle bien des cahiers, mais n'explique pas le retard. Réponse B.",
      fr: "E-mail : <i>Cher Monsieur Hale, merci pour votre commande de 200 cahiers. ______ Nous pensons maintenant que vos cahiers arriveront d'ici vendredi. Nous vous prions de nous excuser pour ce retard.</i><br>A. Vos cahiers ont été livrés hier.<br>B. Malheureusement, l'un de nos fournisseurs a du retard.<br>C. Merci de nous envoyer votre commande dès que possible.<br>D. Nos cahiers existent en trois couleurs différentes."
    },
    time: "Vise 8 minutes pour les 4 textes, soit 2 minutes par texte. La phrase à insérer te bloque ? Fais d'abord les autres blancs : ils t'aident à comprendre le texte.",
    words: [
      { en: "however", fr: "cependant" },
      { en: "therefore", fr: "donc, par conséquent" },
      { en: "as a result", fr: "en conséquence" },
      { en: "in addition", fr: "de plus" },
      { en: "for instance", fr: "par exemple" },
      { en: "meanwhile", fr: "en attendant, pendant ce temps" },
      { en: "otherwise", fr: "sinon" },
      { en: "Please note that…", fr: "Veuillez noter que…" },
      { en: "We apologize for the delay.", fr: "Nous vous prions de nous excuser pour le retard." }
    ],
    terms: [
      { t: "Connecteur", d: "Un mot qui relie deux idées et dit quel est leur lien. Ex. : however (cependant) annonce une opposition." },
      { t: "Contexte", d: "Ce qui est écrit autour du blanc, avant et après. Ex. : « Last week… », plus haut dans le texte, indique un fait passé." },
      { t: "Note de service", d: "Un message interne envoyé aux employés d'une entreprise (memo en anglais). Ex. : « To: All staff. Subject: Parking »." },
      { t: "Phrase à insérer", d: "Le blanc où il faut choisir une phrase entière. Elle doit s'enchaîner avec la phrase d'avant et celle d'après. Ex. : après « The cafeteria will close for repairs », la phrase « The work should take about two weeks » continue la même idée." },
      { t: "Present perfect", d: "have / has + participe passé, pour une action qui dure jusqu'à maintenant. Ex. : « Since then, it has welcomed 500 customers » = depuis, elle a accueilli 500 clients." }
    ],
    check: [
      { q: "La phrase du blanc accepte deux temps différents. Comment choisis-tu ?", o: ["Je prends le présent : c'est le plus sûr.", "Je cherche un indice de temps ailleurs dans le texte.", "Je prends le même temps que le verbe juste avant le blanc."], a: 1, x: "En Part 6, l'indice est souvent hors de la phrase : « Last week… », une date, « Since then… »." },
      { q: "Il faut choisir un connecteur. Avant de regarder les options, que fais-tu ?", o: ["Je dis en français le lien entre les deux phrases.", "Je choisis le connecteur que je connais le mieux.", "Je lis seulement la phrase du blanc."], a: 0, x: "Nomme d'abord le lien (opposition, ajout, conséquence, exemple), puis cherche le connecteur qui le dit." },
      { q: "Phrase à insérer : quelle phrase faut-il éliminer ?", o: ["Celle qui reprend une idée de la phrase d'avant, avec d'autres mots.", "Celle qui prépare la phrase d'après.", "Celle qui parle du bon thème mais ne s'enchaîne pas avec la suite."], a: 2, x: "Une phrase correcte et sur le thème peut quand même être fausse : elle doit relier ce qui est avant et ce qui est après." }
    ],
    tt: ['logique', 'connect', 'temps', 'forme', 'lexique']
  },
  {
    id: 'm-p7', part: 7, sk: 'R', title: 'Part 7 · Lecture de documents', minutes: 3,
    goal: "La Part 7 vérifie que tu trouves une information précise dans des documents de travail. Ton réflexe : lire la question d'abord, puis chercher dans le texte la ligne qui prouve la réponse.",
    format: "54 questions : 29 sur des documents seuls (e-mail, annonce, formulaire, discussion en ligne, article) et 25 sur des ensembles de 2 ou 3 documents liés. Types de questions : le sujet, un détail, une déduction, « NOT true » (ce qui n'est pas vrai), le sens d'un mot, une phrase à placer en [1], [2], [3] ou [4], le sens d'un message dans une discussion.",
    steps: [
      { h: "Regarde le type de document", t: "Lis le titre, l'en-tête (From = de, To = à, Subject = objet) et la date. Tu sais alors qui écrit à qui, et pourquoi." },
      { h: "Lis la question, puis cherche", t: "Repère le mot-clé de la question (un nom, une date, un prix). Trouve-le dans le texte et lis cette phrase en détail." },
      { h: "Exige une preuve", t: "Avant de cocher, pose le doigt sur la ligne qui prouve ta réponse. Pas de ligne, pas de réponse." },
      { h: "Questions NOT : élimine trois", t: "Pour « What is NOT mentioned? » (qu'est-ce qui n'est pas mentionné ?) ou « NOT true », trouve dans le texte les trois options vraies. La quatrième est la réponse." },
      { h: "Plusieurs documents : croise", t: "Une question peut demander une information dans chaque document. Par exemple : un nom dans l'e-mail, et son tarif dans la liste." }
    ],
    traps: [
      { h: "La déduction de trop", t: "L'option va plus loin que ce que dit le texte.",
        ex: "Texte : <i>Mr. Ruiz will visit our Madrid office in May.</i><br>What is suggested about Mr. Ruiz?<br>Faux : <i>He lives in Madrid.</i><br>Bon : <b>He will travel in May.</b>",
        exfr: "Texte : <i>M. Ruiz visitera notre bureau de Madrid en mai.</i><br>Que laisse entendre le texte sur M. Ruiz ?<br>Faux : <i>Il habite à Madrid.</i><br>Bon : <b>Il voyagera en mai.</b>",
        say: ["Mr. Ruiz will visit our Madrid office in May.", "What is suggested about Mr. Ruiz?", "He lives in Madrid.", "He will travel in May."] },
      { h: "Le piège du NOT", t: "Tu choisis une option que tu as vue dans le texte. Or, dans une question NOT, c'est justement celle qu'il faut rejeter.",
        ex: "Texte : <i>The pass includes the museum, a boat tour and lunch.</i><br>What is NOT included?<br>Faux : <i>A boat tour</i><br>Bon : <b>A hotel room</b>",
        exfr: "Texte : <i>Le pass comprend le musée, une promenade en bateau et le déjeuner.</i><br>Qu'est-ce qui n'est PAS compris ?<br>Faux : <i>Une promenade en bateau</i><br>Bon : <b>Une chambre d'hôtel</b>",
        say: ["The pass includes the museum, a boat tour and lunch.", "What is NOT included?", "A boat tour.", "A hotel room."] },
      { h: "Un seul document", t: "La réponse demande deux documents, mais on répond avec un seul.",
        ex: "E-mail : <i>I'll stay two nights in a Standard room.</i> Tarifs : <i>Standard $90 per night.</i><br>How much will the guest pay for the room?<br>Faux : <i>$90</i><br>Bon : <b>$180</b>",
        exfr: "E-mail : <i>Je resterai deux nuits dans une chambre Standard.</i> Tarifs : <i>Standard 90 $ la nuit.</i><br>Combien le client paiera-t-il pour la chambre ?<br>Faux : <i>90 $</i><br>Bon : <b>180 $</b>",
        say: ["I'll stay two nights in a Standard room.", "Standard: ninety dollars per night.", "How much will the guest pay for the room?", "Ninety dollars.", "One hundred and eighty dollars."] }
    ],
    demo: {
      q: "Annonce : <i>Green Leaf Café is looking for a part-time cashier. Hours: weekends, 9 a.m. to 3 p.m. Experience is preferred but not required. Apply in person with your résumé.</i><br><b>What is stated about the position?</b>",
      o: ["It is a full-time job.", "Applicants must have experience.", "The work takes place on Saturdays and Sundays.", "Applications are accepted by e-mail."],
      a: 2,
      walk: "La question est large (« What is stated… » = qu'est-ce qui est dit…) : je compare chaque option au texte. (A) contredit « part-time » (à temps partiel). (B) contredit « not required » (pas obligatoire) : c'est le piège pour qui s'arrête à « Experience is preferred ». (C) reformule « weekends » : c'est ma preuve. (D) contredit « in person » (sur place). Réponse C.",
      fr: "Annonce : <i>Le Green Leaf Café recherche un caissier ou une caissière à temps partiel. Horaires : le week-end, de 9 h à 15 h. Une expérience est un plus, mais elle n'est pas obligatoire. Présentez-vous sur place avec votre CV.</i><br><b>Qu'est-ce qui est dit sur le poste ?</b><br>A. C'est un emploi à temps plein.<br>B. Les candidats doivent avoir de l'expérience.<br>C. Le travail a lieu le samedi et le dimanche.<br>D. Les candidatures sont acceptées par e-mail."
    },
    time: "Garde 55 minutes pour la Part 7, soit environ 1 minute par question. Tu passes plus de 2 minutes sur une question ? Coche ta meilleure option, passe, et reviens à la fin. Ne laisse aucune case vide : une erreur ne retire pas de points.",
    words: [
      { en: "What is the purpose of the e-mail?", fr: "Quel est le but de l'e-mail ?" },
      { en: "What is suggested about…?", fr: "Que laisse entendre le texte sur… ?" },
      { en: "What is NOT mentioned?", fr: "Qu'est-ce qui n'est PAS mentionné ?" },
      { en: "is closest in meaning to", fr: "a le sens le plus proche de" },
      { en: "attached", fr: "en pièce jointe" },
      { en: "deadline", fr: "date limite" },
      { en: "required", fr: "obligatoire" },
      { en: "available", fr: "disponible" },
      { en: "in person", fr: "en personne, sur place" },
      { en: "Subject:", fr: "Objet : (en haut d'un e-mail)" }
    ],
    terms: [
      { t: "En-tête", d: "Le haut d'un e-mail ou d'une lettre : From (de), To (à), Subject (objet), Date. Ex. : « From: Anna Lee. To: All staff. »" },
      { t: "Mot-clé", d: "Le mot de la question que tu vas chercher dans le texte. Ex. : dans « When is the deadline? », le mot-clé est deadline." },
      { t: "Déduction", d: "Une idée que le texte ne dit pas mot pour mot, mais qu'il prouve. Ex. : « He will visit our Madrid office » prouve qu'il voyagera, pas qu'il habite à Madrid." },
      { t: "Question NOT", d: "Une question avec NOT en majuscules : trois options sont dans le texte, la réponse est celle qui n'y est pas. Ex. : « What is NOT included? »" },
      { t: "Reformulation", d: "La même idée dite avec d'autres mots. Ex. : weekends devient « on Saturdays and Sundays »." },
      { t: "Documents liés", d: "2 ou 3 documents sur la même situation, par exemple un e-mail et une liste de prix. Certaines questions demandent de les croiser. Ex. : l'e-mail dit « two nights », la liste donne le prix d'une nuit." }
    ],
    check: [
      { q: "Une option te semble juste. Que fais-tu avant de cocher ?", o: ["Je coche vite pour gagner du temps.", "Je cherche la ligne du texte qui la prouve.", "Je relis tout le document depuis le début."], a: 1, x: "Pas de ligne, pas de réponse. La preuve t'évite les déductions de trop." },
      { q: "Question « What is NOT mentioned? ». Quelle est la bonne méthode ?", o: ["Trouver les trois options présentes dans le texte : la 4e est la réponse.", "Choisir la première option que je retrouve dans le texte, mot pour mot.", "Choisir l'option qui a le plus de mots du texte."], a: 0, x: "Dans une question NOT, une option vue dans le texte est justement à rejeter." },
      { q: "Tu bloques depuis plus de 2 minutes sur une question. Que fais-tu ?", o: ["Je laisse la case vide pour ne pas perdre de points.", "Je continue jusqu'à trouver : chaque point compte.", "Je coche ma meilleure option, je passe, et je reviens à la fin."], a: 2, x: "Une erreur ne retire pas de points : ne laisse jamais de case vide. Le temps perdu te coûte d'autres questions." }
    ],
    tt: ['detail', 'infer', 'negation', 'multi', 'chiffre', 'logique']
  },
  {
    id: 'm-s1', part: 'Q1-4', sk: 'S', title: 'Speaking Q1-4 · Lire à voix haute, décrire une image', minutes: 3,
    goal: "Ces 4 tâches évaluent ta prononciation, ton intonation et, pour l'image, des phrases simples et bien liées. Ton réflexe : utiliser les 45 secondes de préparation pour t'entraîner à voix basse.",
    format: "Q1-2 : tu lis à voix haute un texte court (annonce, publicité). 45 s de préparation, 45 s de lecture. Q3-4 : tu décris une photo. 45 s de préparation, 30 s pour parler. Chaque réponse est notée de 0 à 3. On note la prononciation, l'intonation et l'accent tonique ; pour l'image, aussi la grammaire, le vocabulaire et l'enchaînement des phrases.",
    steps: [
      { h: "Lecture : repère les mots durs", t: "Pendant la préparation, lis le texte à voix basse. Repère les noms propres, les chiffres et les mots longs. Décide comment tu vas les prononcer." },
      { h: "Lecture : suis la ponctuation", t: "Fais une petite pause à la virgule et une vraie pause au point. Dans une liste (A, B and C), la voix monte, puis descend sur C." },
      { h: "Image : du général au détail", t: "Commence par le lieu (« This picture was taken in an office »). Puis la personne la plus visible et ce qu'elle fait. Puis l'arrière-plan." },
      { h: "Image : présent continu et repères", t: "Utilise « There is / There are » (il y a) et « A man is + verbe-ing » (un homme est en train de…). Ajoute des repères de lieu : on the left (à gauche), in the foreground (au premier plan), in the background (au fond)." }
    ],
    traps: [
      { h: "Les lettres muettes et les -ed", t: "En anglais, certaines lettres ne se prononcent pas. Et la fin -ed n'ajoute souvent pas de syllabe.",
        ex: "<i>Wednesday</i> se dit « WENZ-day » ; <i>walked</i> a une seule syllabe.<br>Faux : « wal-ked »<br>Bon : <b>« wokt »</b>",
        exfr: "<i>Wednesday</i> (mercredi) se dit « WENZ-day » ; <i>walked</i> (a marché) a une seule syllabe.<br>Faux : « wal-ked »<br>Bon : <b>« wokt »</b>",
        say: ["Wednesday.", "Walked."] },
      { h: "Lire mot par mot", t: "Lis par groupes de sens (des mots qui vont ensemble), pas mot par mot.",
        ex: "Faux : <i>Please / remember / to / bring / your / badge.</i><br>Bon : <b>Please remember | to bring your badge.</b>",
        exfr: "Faux : <i>Please / remember / to / bring / your / badge.</i> (un mot à la fois)<br>Bon : <b>Please remember | to bring your badge.</b> (deux groupes)<br>Sens : « Pensez à apporter votre badge. »",
        say: ["Please remember to bring your badge."] },
      { h: "Le long silence", t: "Un mot te manque ? Contourne-le avec des mots simples (« a kind of machine » = une sorte de machine). Un silence coûte plus cher qu'un mot simple.",
        ex: "Faux : <i>He is… hmm… (silence)</i><br>Bon : <b>He is using a kind of machine to cut paper.</b>",
        exfr: "Faux : <i>Il est… euh… (silence)</i><br>Bon : <b>Il utilise une sorte de machine pour couper du papier.</b>",
        say: ["He is using a kind of machine to cut paper."] }
    ],
    demo: {
      q: "Q3 · Décris la photo : un marché en plein air ; au premier plan, une vendeuse en tablier tend un sac à un client ; derrière eux, des caisses de pommes et d'oranges ; au fond, des parasols et quelques passants.",
      model: "This picture was taken at an outdoor market. In the foreground, a woman is handing a bag to a customer. She is wearing an apron. Behind them, there are boxes full of fruit, like apples and oranges. In the background, I can see some umbrellas and a few other shoppers. It looks like a busy morning.",
      walk: "L'ordre est clair : le lieu, le premier plan, un détail, le fond, une impression. Chaque phrase a un sujet et un verbe. Le présent continu décrit les actions (is handing = est en train de tendre). Les repères de lieu (in the foreground, behind them, in the background) servent de plan. Environ 55 mots : c'est ce qu'on dit en 30 secondes, à un rythme calme.",
      fr: "Cette photo a été prise sur un marché en plein air. Au premier plan, une femme tend un sac à un client. Elle porte un tablier. Derrière eux, il y a des caisses pleines de fruits, comme des pommes et des oranges. Au fond, je vois des parasols et quelques autres clients. On dirait une matinée animée.",
      say: "This picture was taken at an outdoor market. In the foreground, a woman is handing a bag to a customer. She is wearing an apron. Behind them, there are boxes full of fruit, like apples and oranges. In the background, I can see some umbrellas and a few other shoppers. It looks like a busy morning."
    },
    time: "Q1-2 : lis le texte en 35 à 40 s, sans te presser. Q3-4 : vise 5 ou 6 phrases en 30 s. Si le bip sonne au milieu d'une phrase, ce n'est pas grave.",
    words: [
      { en: "This picture was taken at…", fr: "Cette photo a été prise à…" },
      { en: "in the foreground", fr: "au premier plan" },
      { en: "in the background", fr: "au fond, à l'arrière-plan" },
      { en: "on the left / on the right", fr: "à gauche / à droite" },
      { en: "There is… / There are…", fr: "Il y a…" },
      { en: "is wearing", fr: "porte (un vêtement)" },
      { en: "is holding", fr: "tient" },
      { en: "next to / behind", fr: "à côté de / derrière" },
      { en: "It looks like…", fr: "On dirait…" },
      { en: "a kind of…", fr: "une sorte de…" }
    ],
    terms: [
      { t: "Intonation", d: "La mélodie de la voix, qui monte ou qui descend. Ex. : la voix descend à la fin de « Thank you for coming. »" },
      { t: "Accent tonique", d: "La syllabe qu'on prononce plus fort dans un mot. Ex. : on dit « HO-li-day » et « ho-TEL »." },
      { t: "Syllabe", d: "Un morceau de mot qui se dit d'un seul coup de voix. Ex. : « walked » a une syllabe, « wanted » en a deux." },
      { t: "Groupe de sens", d: "Des mots qui vont ensemble et qu'on lit sans s'arrêter. Ex. : « to bring your badge »." },
      { t: "Présent continu (be + -ing)", d: "Le temps qui décrit une action en cours. Ex. : « A woman is handing a bag to a customer » = une femme tend un sac à un client." },
      { t: "Premier plan, arrière-plan", d: "Le premier plan est la partie de la photo la plus proche de toi ; l'arrière-plan, c'est le fond. Ex. : « In the foreground, a woman… In the background, some umbrellas. »" },
      { t: "Enchaînement", d: "La façon de relier les phrases pour que la description soit claire. Ex. : « Behind them… », « In the background… »." }
    ],
    check: [
      { q: "Pendant les 45 s de préparation de la lecture, que fais-tu ?", o: ["Je lis le texte à voix basse et je repère les mots difficiles.", "Je lis en silence, sans bouger les lèvres, pour ne pas gêner les autres.", "J'attends le bip pour garder ma voix."], a: 0, x: "Lire à voix basse t'entraîne vraiment. Repère les noms propres, les chiffres et les mots longs." },
      { q: "Pour décrire une photo, par quoi commences-tu ?", o: ["Par le plus petit détail que tu vois.", "Par le lieu, puis la personne la plus visible.", "Par ce que la personne va faire ensuite."], a: 1, x: "Va du général au détail : le lieu, la personne principale et son action, puis le fond. Le futur ne se voit pas sur une photo." },
      { q: "Un mot anglais te manque pendant ta description. Que fais-tu ?", o: ["Je m'arrête jusqu'à ce qu'il revienne.", "Je dis le mot en français.", "Je le contourne avec des mots simples (« a kind of… »)."], a: 2, x: "Un long silence coûte plus qu'un mot simple. Contourne le mot et continue." }
    ],
    tt: []
  },
  {
    id: 'm-s2', part: 'Q5-11', sk: 'S', title: 'Speaking Q5-11 · Répondre, utiliser un document, donner son avis', minutes: 4,
    goal: "Ces 7 tâches évaluent des réponses rapides et complètes, puis un avis argumenté (appuyé par des raisons). Ton réflexe : répondre d'abord, puis ajouter une raison ou un détail.",
    format: "Q5-7 : trois questions sur la vie de tous les jours. 3 s de préparation, puis 15 s pour répondre (Q5, Q6) et 30 s (Q7). Q8-10 : un document (programme, agenda). Tu as 45 s pour le lire. Puis une personne au téléphone te pose trois questions : 3 s de préparation, puis 15 s (Q8, Q9) et 30 s (Q10, entendue deux fois). Q11 : tu donnes ton avis. 45 s de préparation, 60 s pour parler. Notes : de 0 à 3 pour Q5 à Q10, de 0 à 5 pour Q11.",
    steps: [
      { h: "Q5-7 : réponse + détail", t: "Commence avec les mots de la question (« How often…? » → « I… twice a month »). Puis ajoute une précision. En Q7, donne deux raisons." },
      { h: "Q8-10 : repère ce qui sort du lot", t: "Pendant les 45 s, repère les heures, les lieux, les noms et les lignes spéciales (annulé, payant)." },
      { h: "Q10 : annonce le nombre", t: "Q10 demande souvent plusieurs éléments. Dis d'abord combien il y en a, puis donne-les dans l'ordre : « There are two sessions. First, at 1:30… Then… »" },
      { h: "Q11 : plan en 4 temps", t: "Pendant les 45 s, prépare ton plan : ton avis, raison 1 + un exemple, raison 2. Parle dans cet ordre, puis conclus en redisant ton avis. Choisis un seul côté." }
    ],
    traps: [
      { h: "La réponse d'un mot", t: "Un mot seul ne montre pas ton anglais. Fais une phrase complète, puis ajoute un détail.",
        ex: "<i>What do you usually do on weekends?</i><br>Faux : <i>Sport.</i><br>Bon : <b>I usually play football with friends. It helps me relax.</b>",
        exfr: "<i>Que fais-tu d'habitude le week-end ?</i><br>Faux : <i>Du sport.</i><br>Bon : <b>D'habitude, je joue au football avec des amis. Ça m'aide à me détendre.</b>",
        say: ["What do you usually do on weekends?", "Sport.", "I usually play football with friends. It helps me relax."] },
      { h: "Lire tout le document", t: "Une seule ligne du document suffit. Ne lis pas tout l'agenda : donne seulement l'information demandée.",
        ex: "<i>What time does the workshop start?</i><br>Faux : <i>Nine o'clock registration, nine thirty opening speech…</i><br>Bon : <b>The workshop starts at ten forty-five, in Room 2.</b>",
        exfr: "<i>À quelle heure commence l'atelier ?</i><br>Faux : <i>Accueil à neuf heures, discours d'ouverture à neuf heures et demie…</i><br>Bon : <b>L'atelier commence à onze heures moins le quart, dans la salle 2.</b>",
        say: ["What time does the workshop start?", "Nine o'clock registration, nine thirty opening speech…", "The workshop starts at ten forty-five, in Room 2."] },
      { h: "Accepter l'erreur de l'appelant", t: "Parfois, la personne au téléphone dit une chose fausse. Corrige-la poliment, d'après le document.",
        ex: "<i>Lunch is free, right?</i> (document : <i>Lunch: $15</i>)<br>Faux : <i>Yes, it's free.</i><br>Bon : <b>Actually, lunch isn't included. It costs fifteen dollars.</b>",
        exfr: "<i>Le déjeuner est gratuit, c'est bien ça ?</i> (document : <i>Déjeuner : 15 $</i>)<br>Faux : <i>Oui, il est gratuit.</i><br>Bon : <b>En fait, le déjeuner n'est pas compris. Il coûte quinze dollars.</b>",
        say: ["Lunch is free, right?", "Lunch: fifteen dollars.", "Yes, it's free.", "Actually, lunch isn't included. It costs fifteen dollars."] }
    ],
    demo: {
      q: "Q11 · Do you agree or disagree with the following statement? “Employees should be allowed to choose their own working hours.” Give reasons or examples to support your opinion.",
      model: "I agree that employees should be able to choose their own working hours. First, people work better when they are not tired. For example, my brother starts at seven because he feels more focused in the morning, and he finishes his tasks faster. Second, flexible hours help parents. They can take their children to school and still work a full day. So, in my opinion, flexible hours make employees happier and more productive.",
      walk: "L'avis arrive dès la première phrase, avec les mots de la consigne. First et Second annoncent deux raisons. La première raison a un exemple concret (le frère). La conclusion redit l'avis. Environ 80 mots : c'est une minute à un rythme calme.",
      fr: "Consigne : es-tu d'accord ou pas avec l'affirmation suivante ? « Les employés devraient pouvoir choisir leurs horaires de travail. » Donne des raisons ou des exemples pour appuyer ton avis.<br><br>Réponse modèle : Je suis d'accord : les employés devraient pouvoir choisir leurs horaires de travail. D'abord, on travaille mieux quand on n'est pas fatigué. Par exemple, mon frère commence à sept heures parce qu'il est plus concentré le matin, et il finit ses tâches plus vite. Ensuite, les horaires flexibles aident les parents. Ils peuvent emmener leurs enfants à l'école et faire quand même une journée complète. Donc, à mon avis, les horaires flexibles rendent les employés plus heureux et plus productifs.",
      say: "I agree that employees should be able to choose their own working hours. First, people work better when they are not tired. For example, my brother starts at seven because he feels more focused in the morning, and he finishes his tasks faster. Second, flexible hours help parents. They can take their children to school and still work a full day. So, in my opinion, flexible hours make employees happier and more productive."
    },
    time: "Q5-6 : deux phrases. Q7 et Q10 : quatre ou cinq phrases. Q11 : parle jusqu'au bip. Tu as fini trop tôt ? Ajoute un exemple.",
    words: [
      { en: "I usually…", fr: "D'habitude, je…" },
      { en: "twice a month", fr: "deux fois par mois" },
      { en: "The session starts at…", fr: "La séance commence à…" },
      { en: "Actually,…", fr: "En fait,… (pour corriger poliment)" },
      { en: "It isn't included.", fr: "Ce n'est pas compris." },
      { en: "I agree / I disagree that…", fr: "Je suis d'accord / pas d'accord avec l'idée que…" },
      { en: "In my opinion,…", fr: "À mon avis,…" },
      { en: "First,… Second,…", fr: "D'abord,… Ensuite,…" },
      { en: "For example,…", fr: "Par exemple,…" },
      { en: "That's why…", fr: "C'est pour ça que…" }
    ],
    terms: [
      { t: "Avis argumenté", d: "Un avis appuyé par des raisons et des exemples. Ex. : « I agree, because… For example,… »" },
      { t: "Document (Q8-10)", d: "Un texte court affiché à l'écran : programme, agenda, horaires. Tu y trouves les réponses. Ex. : « 10:45 Workshop, Room 2 »." },
      { t: "Appelant", d: "La personne qui téléphone et te pose les questions Q8 à Q10. Ex. : « Hi, I'm calling about the conference. »" },
      { t: "Conclusion", d: "La dernière phrase, qui redit ton avis. Ex. : « So, in my opinion, flexible hours are a good idea. »" }
    ],
    check: [
      { q: "En Q5-7, quelle réponse montre le mieux ton anglais ?", o: ["Un mot seul, pour ne pas faire de faute.", "Une phrase avec les mots de la question, plus un détail.", "Une longue histoire, même si elle s'éloigne de la question."], a: 1, x: "Réponds d'abord avec les mots de la question, puis ajoute une précision." },
      { q: "En Q8-10, l'appelant dit une information fausse sur le document. Que fais-tu ?", o: ["Je le corrige poliment avec le document (« Actually,… »).", "Je dis oui, pour rester poli.", "Je lis tout le document à voix haute."], a: 0, x: "Corrige d'après le document, poliment. Lis seulement la ligne utile." },
      { q: "En Q11, quel plan suis-tu ?", o: ["Les avantages et les inconvénients, sans choisir.", "Un exemple d'abord, puis mon avis seulement à la fin, pour surprendre.", "Mon avis, raison 1 + exemple, raison 2, puis je redis mon avis."], a: 2, x: "Choisis un seul côté et annonce-le dès le début. La conclusion le redit." }
    ],
    tt: []
  },
  {
    id: 'm-w1', part: 'Q1-5', sk: 'W', title: 'Writing Q1-5 · Une phrase sur une photo', minutes: 2,
    goal: "Ces 5 questions évaluent ta grammaire et le lien entre ta phrase et l'image. Ton réflexe : écrire une seule phrase, simple et juste, avec les deux mots imposés.",
    format: "5 images. Sous chaque image, il y a deux mots ou expressions à utiliser. Tu écris UNE phrase qui décrit l'image. Tu peux changer la forme des mots (ajouter -s, -ed, -ing) et les mettre dans l'ordre que tu veux. Tu as 8 minutes en tout pour les 5 phrases. Chaque phrase est notée de 0 à 3 : grammaire et lien avec l'image.",
    steps: [
      { h: "Regarde la nature des mots", t: "Un mot comme because (parce que), while (pendant que) ou so that (pour que) relie deux idées. Il faut alors deux morceaux de phrase, chacun avec un sujet et un verbe. Avec un nom et un verbe, une phrase simple suffit." },
      { h: "Sujet + verbe + complément", t: "Construis d'abord le squelette : « A man is carrying a box. » Places-y les deux mots, rien de plus." },
      { h: "Présent continu pour une action", t: "Ce qui se passe sur la photo se dit avec is / are + verbe-ing : « A woman is reading. »" },
      { h: "Relis en 3 points", t: "1. Les deux mots sont là ? 2. Le verbe est conjugué et s'accorde avec le sujet ? 3. Majuscule au début et point à la fin ?" }
    ],
    traps: [
      { h: "Le mot de liaison mal utilisé", t: "Le mot imposé relie deux idées, mais une des deux parties n'a pas de verbe.",
        ex: "Mots : <i>umbrella / because</i><br>Faux : <i>Because rain, a man has an umbrella.</i><br>Bon : <b>A man is holding an umbrella because it is raining.</b>",
        exfr: "Mots : <i>umbrella</i> (parapluie) / <i>because</i> (parce que)<br>Faux : <i>Parce que pluie, un homme a un parapluie.</i><br>Bon : <b>Un homme tient un parapluie parce qu'il pleut.</b>",
        say: ["A man is holding an umbrella because it is raining."] },
      { h: "L'accord oublié", t: "Tu oublies le -s du pluriel, ou tu mets le verbe au singulier avec un sujet au pluriel.",
        ex: "Mots : <i>customer / wait</i><br>Faux : <i>Two customer is waiting in line.</i><br>Bon : <b>Two customers are waiting in line.</b>",
        exfr: "Mots : <i>customer</i> (client) / <i>wait</i> (attendre)<br>Faux : <i>Deux client attend dans la file.</i><br>Bon : <b>Deux clients attendent dans la file.</b>",
        say: ["Two customers are waiting in line."] },
      { h: "La phrase trop longue", t: "Plus la phrase est longue, plus tu risques une erreur. Une phrase courte et juste peut obtenir la note maximale (3).",
        ex: "Mots : <i>woman / look at</i><br>Faux : <i>A woman which is in the office she is looking a document.</i><br>Bon : <b>A woman is looking at a document.</b>",
        exfr: "Mots : <i>woman</i> (femme) / <i>look at</i> (regarder)<br>Faux : <i>Une femme qui est dans le bureau elle regarde un document.</i> (trop longue, et fausse)<br>Bon : <b>Une femme regarde un document.</b>",
        say: ["A woman is looking at a document."] },
      { h: "Sortir de l'image", t: "La phrase doit décrire la photo. N'imagine pas la suite.",
        ex: "Photo : un cuisinier coupe des légumes. Mots : <i>chef / knife</i><br>Faux : <i>The chef will buy a new knife tomorrow.</i><br>Bon : <b>The chef is cutting vegetables with a knife.</b>",
        exfr: "Photo : un cuisinier coupe des légumes. Mots : <i>chef</i> (cuisinier) / <i>knife</i> (couteau)<br>Faux : <i>Le cuisinier achètera un nouveau couteau demain.</i><br>Bon : <b>Le cuisinier coupe des légumes avec un couteau.</b>",
        say: ["The chef will buy a new knife tomorrow.", "The chef is cutting vegetables with a knife."] }
    ],
    demo: {
      q: "Photo : deux hommes en tenue de travail portent ensemble une grande table dans un couloir. Mots imposés : <i>table / carry</i>",
      model: "Two men are carrying a table down the hallway.",
      walk: "La phrase utilise « table » tel quel, et « carry » au présent continu (are carrying), car l'action se passe sur la photo. Le sujet pluriel (Two men) va avec « are ». La phrase ne dit rien que l'image ne montre pas. Neuf mots, aucun risque inutile : c'est exactement ce qu'on attend.",
      fr: "Deux hommes portent une table dans le couloir.",
      say: "Two men are carrying a table down the hallway."
    },
    time: "8 minutes pour 5 phrases : environ 1 minute 15 par phrase. Garde la dernière minute pour relire les cinq.",
    words: [
      { en: "is carrying", fr: "porte, transporte" },
      { en: "is holding", fr: "tient" },
      { en: "is looking at", fr: "regarde" },
      { en: "is talking to", fr: "parle à" },
      { en: "is waiting in line", fr: "fait la queue" },
      { en: "because", fr: "parce que" },
      { en: "while", fr: "pendant que" },
      { en: "so that", fr: "pour que, afin que" },
      { en: "next to", fr: "à côté de" },
      { en: "in front of", fr: "devant" }
    ],
    terms: [
      { t: "Mots imposés", d: "Les deux mots écrits sous l'image : ta phrase doit les contenir. Ex. : table / carry." },
      { t: "Mot de liaison", d: "Un mot qui relie deux parties de phrase : because, while, so that, and, but. Ex. : « He is smiling because he is happy. »" },
      { t: "Sujet", d: "Qui ou quoi fait l'action. Ex. : « Two men » dans « Two men are carrying a table »." },
      { t: "Complément", d: "Ce qui complète le verbe : un objet, un lieu. Ex. : « a box » dans « A man is carrying a box »." },
      { t: "Verbe conjugué", d: "Le verbe sous sa forme complète, adaptée au sujet. Ex. : « is carrying », et pas seulement « carrying »." },
      { t: "Accord", d: "Le nom et le verbe changent selon le nombre. Ex. : « A customer is waiting », mais « Two customers are waiting »." },
      { t: "Présent continu (be + -ing)", d: "Le temps qui décrit une action en cours. Ex. : « Two men are carrying a table » = deux hommes portent une table (en ce moment)." }
    ],
    check: [
      { q: "Les mots imposés sont « phone / while ». De quoi ta phrase a-t-elle besoin ?", o: ["De deux morceaux de phrase, chacun avec un sujet et un verbe.", "D'un seul verbe, pour rester simple.", "Du mot « while » en tout début de phrase."], a: 0, x: "while relie deux idées : « A woman is talking on the phone while she is walking. »" },
      { q: "Quelle phrase vises-tu en Writing Q1-5 ?", o: ["La plus longue possible, pour montrer ton niveau.", "Une phrase courte et juste, qui décrit la photo.", "Deux ou trois phrases, pour être complet."], a: 1, x: "Une seule phrase est demandée. Courte et juste, elle peut obtenir 3, la note maximale." },
      { q: "Tu as écrit ta phrase. Que vérifies-tu ?", o: ["Seulement l'orthographe des mots les plus longs et les plus difficiles.", "Qu'elle raconte ce qui va se passer ensuite.", "Les 2 mots, le verbe (conjugué, accordé), la majuscule, le point."], a: 2, x: "Relis en 3 points. Et reste dans l'image : pas de futur inventé." }
    ],
    tt: []
  },
  {
    id: 'm-w2', part: 'Q6-8', sk: 'W', title: "Writing Q6-8 · Répondre à un e-mail, essai d'opinion", minutes: 4,
    goal: "Ces 3 tâches évaluent un message utile et un texte argumenté. Ton réflexe : faire exactement ce que la consigne demande, point par point.",
    format: "Q6-7 : tu lis un e-mail et tu y réponds, en 10 minutes pour chacun. La consigne impose des tâches (par exemple, deux questions et une demande). Note de 0 à 4 : qualité et variété des phrases, vocabulaire, organisation. Q8 : un essai d'opinion en 30 minutes (préparer, écrire, relire), en général d'au moins 300 mots. Note de 0 à 5 : un avis appuyé par des raisons ou des exemples, la grammaire, le vocabulaire, l'organisation.",
    steps: [
      { h: "E-mail : compte les tâches", t: "Repère ce qui est demandé : 2 questions + 1 demande = 3 éléments. Chacun doit être facile à trouver dans ton e-mail." },
      { h: "E-mail : le squelette", t: "Dear Ms. … (Madame…) / Thank you for your e-mail about… (merci pour votre e-mail au sujet de…) / tâches 1, 2, 3 / Best regards, (cordialement) et ton nom." },
      { h: "Essai : plan en 5 minutes", t: "Note en mots-clés : ton avis, deux ou trois raisons, un exemple concret pour chacune." },
      { h: "Essai : un paragraphe par idée", t: "Introduction (ton avis), puis un paragraphe par raison (First… For example…), puis une conclusion." },
      { h: "Relis", t: "Vérifie les accords (people are), les temps, le -s du présent (she works) et l'orthographe des mots de la consigne." }
    ],
    traps: [
      { h: "La tâche oubliée", t: "S'il manque une tâche, ta note baisse, même avec un bon anglais.",
        ex: "Consigne : pose DEUX questions.<br>Faux : <i>Could you tell me the start date?</i> (une seule)<br>Bon : <b>Could you tell me the start date? Also, will I need my own laptop?</b>",
        exfr: "Consigne : pose DEUX questions.<br>Faux : <i>Pourriez-vous m'indiquer la date de début ?</i> (une seule)<br>Bon : <b>Pourriez-vous m'indiquer la date de début ? Par ailleurs, aurai-je besoin de mon propre ordinateur portable ?</b>",
        say: ["Could you tell me the start date?", "Also, will I need my own laptop?"] },
      { h: "Le ton trop familier", t: "Un e-mail professionnel commence et finit poliment.",
        ex: "Faux : <i>Hi! Thx for the mail, see ya!</i><br>Bon : <b>Dear Mr. Chen, … Best regards,</b>",
        exfr: "Faux : <i>Salut ! Merci pour le mail, à plus !</i><br>Bon : <b>Cher Monsieur Chen, … Cordialement,</b>",
        say: ["Dear Mr. Chen,", "Best regards,"] },
      { h: "L'essai sans exemple", t: "Sans exemple, ta raison tourne en rond : elle répète la même idée.",
        ex: "Faux : <i>Teamwork is good because it is good for the company.</i><br>Bon : <b>Teamwork helps companies solve problems faster. For example, in my last job, three colleagues fixed a client's problem in one day.</b>",
        exfr: "Faux : <i>Le travail en équipe est bien, parce que c'est bien pour l'entreprise.</i><br>Bon : <b>Le travail en équipe aide les entreprises à résoudre les problèmes plus vite. Par exemple, dans mon dernier emploi, trois collègues ont réglé le problème d'un client en une journée.</b>",
        say: ["Teamwork is good because it is good for the company.", "Teamwork helps companies solve problems faster. For example, in my last job, three colleagues fixed a client's problem in one day."] }
    ],
    demo: {
      q: "Q6 · E-mail de Mark Chen, organisateur d'une formation : « We are pleased to confirm your place in our Excel training on June 12. » Consigne : réponds en posant DEUX questions et en faisant UNE demande.",
      model: "Dear Mr. Chen,<br><br>Thank you for confirming my place in the Excel training on June 12. I have two questions. First, what time does the training start and finish? Second, should I bring my own laptop, or will computers be provided?<br><br>I also have a request. Could you please send me a map showing how to get to the training center?<br><br>Best regards,<br>Julie Martin",
      walk: "La première phrase remercie et rappelle le sujet. Les deux questions sont annoncées (I have two questions), puis numérotées (First, Second) : le correcteur les trouve sans chercher. La demande est à part, et polie (Could you please… = pourriez-vous, s'il vous plaît…). C'est court, complet et sans erreur.",
      fr: "E-mail reçu : « Nous avons le plaisir de confirmer votre place à notre formation Excel du 12 juin. »<br><br>Réponse modèle : Cher Monsieur Chen,<br><br>Merci de confirmer ma place à la formation Excel du 12 juin. J'ai deux questions. D'abord, à quelle heure la formation commence-t-elle et se termine-t-elle ? Ensuite, dois-je apporter mon propre ordinateur portable, ou des ordinateurs seront-ils fournis ?<br><br>J'ai aussi une demande. Pourriez-vous, s'il vous plaît, m'envoyer un plan qui indique comment venir au centre de formation ?<br><br>Cordialement,<br>Julie Martin",
      say: "Dear Mr. Chen, Thank you for confirming my place in the Excel training on June 12. I have two questions. First, what time does the training start and finish? Second, should I bring my own laptop, or will computers be provided? I also have a request. Could you please send me a map showing how to get to the training center? Best regards, Julie Martin."
    },
    time: "Q6-7 : 2 minutes pour lire, 6 pour écrire, 2 pour relire. Q8 : 5 minutes pour le plan, 20 pour écrire, 5 pour relire.",
    words: [
      { en: "Dear Mr. … / Dear Ms. …,", fr: "Monsieur… / Madame…, (début d'e-mail)" },
      { en: "Thank you for your e-mail about…", fr: "Merci pour votre e-mail au sujet de…" },
      { en: "I have two questions.", fr: "J'ai deux questions." },
      { en: "Could you please…?", fr: "Pourriez-vous, s'il vous plaît… ?" },
      { en: "I would like to know…", fr: "J'aimerais savoir…" },
      { en: "Best regards,", fr: "Cordialement," },
      { en: "In my opinion,…", fr: "À mon avis,…" },
      { en: "For example,…", fr: "Par exemple,…" },
      { en: "On the other hand,…", fr: "D'un autre côté,…" },
      { en: "In conclusion,…", fr: "Pour conclure,…" }
    ],
    terms: [
      { t: "Consigne", d: "Les instructions : ce que tu dois faire. Ex. : « Ask two questions and make one request » = pose deux questions et fais une demande." },
      { t: "Tâche", d: "Un élément que la consigne t'oblige à mettre dans ta réponse. Ex. : une question sur l'horaire de la formation." },
      { t: "Demande", d: "Ce que tu demandes à quelqu'un de faire pour toi. Ex. : « Could you please send me a map? »" },
      { t: "Essai d'opinion", d: "Un texte où tu donnes ton avis sur une question, avec des raisons et des exemples. Ex. : « Is it better to work from home or at the office? »" },
      { t: "Paragraphe", d: "Un bloc de phrases sur une seule idée. On va à la ligne entre deux paragraphes. Ex. : un paragraphe pour « First… », un autre pour « Second… »." },
      { t: "Accord", d: "Le verbe change selon le sujet. Ex. : « people are » (pluriel), « she works » (-s avec he, she, it)." },
      { t: "Ton (registre)", d: "Le niveau de langue : familier ou professionnel. Ex. : « Hi! See ya! » est familier ; « Dear Mr. Chen, … Best regards, » est professionnel." }
    ],
    check: [
      { q: "La consigne demande deux questions et une demande. Combien d'éléments ton e-mail doit-il contenir, au minimum ?", o: ["Deux.", "Trois.", "Un seul, s'il est assez long."], a: 1, x: "2 questions + 1 demande = 3 éléments. Une tâche oubliée fait baisser la note." },
      { q: "Essai d'opinion (Q8) : que fais-tu pendant les 5 premières minutes ?", o: ["Je note mon plan en mots-clés : avis, raisons, exemples.", "J'écris tout de suite, pour gagner du temps.", "Je rédige l'introduction, et je verrai la suite après."], a: 0, x: "Un plan rapide évite de tourner en rond et te donne un paragraphe par idée." },
      { q: "Ta raison est « Teamwork is good because it is good for the company. » Que lui manque-t-il ?", o: ["Un mot plus difficile.", "Une phrase plus longue.", "Un exemple concret."], a: 2, x: "Sans exemple, la raison tourne en rond. « For example, in my last job… » la rend solide." }
    ],
    tt: []
  }
);
