/* Reading Part 7 — renfort d'entraînement V6 (p7-d01 à p7-d38) : 20 documents simples (60 Q), 8 doubles (40 Q), 10 triples (50 Q) */
BANK.units.push(
{id:'p7-d01',p:7,d:1,th:'dining',docs:[{h:"Échange de SMS",t:`Rosa Kemp [6:48 A.M.]: Hi Theo, the produce delivery from Copsey Farms just came in. The tomatoes and lettuce are here, but there's no fresh basil.
Theo Grant [6:50 A.M.]: That's a problem. We need it for today's lunch special, the tomato and basil soup.
Rosa Kemp [6:51 A.M.]: I called their office. They said the basil will come with tomorrow's delivery.
Theo Grant [6:53 A.M.]: That's too late for us. Could you buy some at the market on Dale Street? It opens at seven.
Rosa Kemp [6:54 A.M.]: Sure. How much do we need?
Theo Grant [6:55 A.M.]: Four bunches should be enough. And please keep the receipt so I can pay you back.
Rosa Kemp [6:56 A.M.]: Will do.`}],
 qs:[{q:"What problem does Ms. Kemp report?",o:["Some of the vegetables arrived damaged.","The lunch special has been changed.","The supplier's office is closed.","An item is missing from a delivery."],a:3,x:"« The tomatoes and lettuce are here, but there's no fresh basil » : le basilic manque dans la livraison.",t:"Elle a pu appeler le bureau du fournisseur : il n'est donc pas fermé."},
     {q:"What does Mr. Grant ask Ms. Kemp to do?",o:["Call Copsey Farms again","Change the soup on the menu","Buy herbs at a local market","Wait for tomorrow's delivery"],a:2,x:"« Could you buy some at the market on Dale Street? » : il lui demande d'acheter du basilic au marché.",t:"La livraison de demain arrive trop tard pour la soupe du jour (« That's too late for us »)."}]},
{id:'p7-d02',p:7,d:1,th:'office',docs:[{h:"Avis affiché",t:`STAFF KITCHEN — PLEASE READ

Starting next week, the refrigerator in the third-floor kitchen will be cleaned every Friday at 4 p.m. Any food left inside at that time will be thrown away, except for items in containers marked with a name and a date.

Milk for coffee and tea is provided by the company and is delivered on Monday and Thursday mornings. If it runs out, please tell Grace Mulligan at the front desk rather than buying more yourself.

The dishwasher is run each evening by the cleaning staff. Please rinse your cups and place them in the machine before you leave.

Thank you for helping to keep our kitchen clean.
Office Services, Larchmont Building`}],
 qs:[{q:"What will happen every Friday at 4 p.m.?",o:["Fresh milk will be delivered to the kitchen.","Food without a label will be removed.","The cleaning staff will run the dishwasher.","The front desk will close early."],a:1,x:"« Any food left inside at that time will be thrown away, except for items in containers marked with a name and a date » : la nourriture sans nom ni date sera jetée.",t:"Le lave-vaisselle tourne chaque soir, pas seulement le vendredi ; le lait arrive le lundi et le jeudi."},
     {q:"What should staff do if there is no milk?",o:["Buy more milk at a store near the office","Wait until Monday morning","Send an e-mail to Office Services","Inform the person at the front desk"],a:3,x:"« If it runs out, please tell Grace Mulligan at the front desk » : il faut prévenir la personne de l'accueil.",t:"Acheter du lait soi-même, c'est justement ce que l'avis demande d'éviter (« rather than buying more yourself »)."}]},
{id:'p7-d03',p:7,d:1,th:'travel',docs:[{h:"Page web",t:`BAYLINE FERRIES — Traveling with Pets

Dogs and cats are welcome on all Bayline crossings. Please note the following rules.

• Pets must stay in a carrier or on a short leash at all times.
• On crossings of less than two hours, pets may stay with their owners on the outside deck or in the pet lounge on Deck 2. They are not allowed in the restaurant or in the main passenger lounge.
• On overnight crossings, pets must be booked into one of our pet-friendly cabins. These cabins are limited, so we recommend booking early.

There is a charge of $12 per pet for each one-way trip. Guide dogs and other assistance dogs travel free of charge and may go anywhere on board.

To add a pet to an existing booking, log in to My Trips or call 555-0181.`}],
 qs:[{q:"Where can pets stay during a short crossing?",o:["In the restaurant","In the main passenger lounge","In a special room on Deck 2","In a cabin with their owner"],a:2,x:"« pets may stay with their owners on the outside deck or in the pet lounge on Deck 2 » : le salon pour animaux du pont 2.",t:"Les cabines ne concernent que les traversées de nuit (« overnight crossings »)."},
     {q:"What is indicated about assistance dogs?",o:["They must be booked into special cabins.","They can travel only on overnight crossings.","They must stay on the outside deck.","Their owners do not pay a fee for them."],a:3,x:"« Guide dogs and other assistance dogs travel free of charge » : leurs propriétaires ne paient pas les 12 $.",t:"Ces chiens peuvent aller partout à bord (« may go anywhere on board ») : ils ne sont pas limités au pont extérieur."}]},
{id:'p7-d04',p:7,d:2,th:'sales',docs:[{h:"Publicité",t:`GREENHOLLOW FARM — Seasonal Vegetable Boxes

Eat fresh, local food every week without going to the store! Each Greenhollow box is packed on the morning of delivery with vegetables picked on our farm, just twenty minutes outside Tarnley.

Choose your size:
Small box (for one or two people) — $22 per week
Family box (for three to five people) — $35 per week

Boxes are delivered every Wednesday to homes and offices in Tarnley. Customers who prefer to collect their box from the farm shop on Saturday mornings receive a $3 discount.

There is no long-term contract. You can pause your deliveries while you are on vacation or cancel at any time, as long as you tell us by Sunday evening.

Our produce varies with the seasons, so the contents of your box will change throughout the year. Sign up on our website today.`}],
 qs:[{q:"What is being advertised?",o:["A cooking course using local food","A weekly supply of fresh vegetables","A new grocery store in Tarnley","Guided tours of a farm outside Tarnley"],a:1,x:"Des paniers de légumes (« Vegetable Boxes ») livrés « every week » : un approvisionnement régulier en légumes frais.",t:"La boutique de la ferme sert seulement à retirer son panier ; ce n'est pas un nouveau magasin."},
     {q:"How can customers pay less for their box?",o:["By picking it up at the farm","By having it delivered to an office","By signing a long-term contract","By ordering before Sunday evening"],a:0,x:"« Customers who prefer to collect their box from the farm shop on Saturday mornings receive a $3 discount » : 3 $ de moins si on vient le chercher.",t:"Le dimanche soir est la limite pour suspendre ou annuler, pas une condition de réduction."},
     {q:"The word \"pause\" in the advertisement is closest in meaning to",o:["reduce in size","pay for","stop for a while","change the address of"],a:2,x:"« pause your deliveries while you are on vacation » : arrêter les livraisons pendant un temps, puis les reprendre.",t:"« cancel » (annuler) arrive juste après dans la phrase : « pause » est une interruption temporaire, pas définitive."}]},
{id:'p7-d05',p:7,d:4,th:'property',docs:[{h:"Messagerie instantanée",t:`Daniel Ferro [7:02 A.M.]: Morning, everyone. The concrete truck for the Elm Road site is booked for 9:00, but it rained all night. Is the ground OK?
Ayla Horvath [7:05 A.M.]: I'm on site now. The area for the foundation is muddy, but the pumps are working. We should be ready by 10:00.
Daniel Ferro [7:06 A.M.]: Then I'll ask the supplier to come an hour later. Marek, are your workers still starting on the walls of Block B today?
Marek Sobel [7:09 A.M.]: Not today, I'm afraid. The steel frames were supposed to arrive yesterday afternoon, and we're still waiting for them.
Daniel Ferro [7:10 A.M.]: Did the supplier give a reason?
Marek Sobel [7:12 A.M.]: Their crane broke down at the factory. They've promised the frames for tomorrow morning.
Ayla Horvath [7:13 A.M.]: In that case, Marek, could your team help us level the ground? We could use a few more hands.
Marek Sobel [7:14 A.M.]: Count us in. We'll be there at 8:00.
Daniel Ferro [7:16 A.M.]: Great. I'll update the schedule and send it to the client before lunch.`}],
 qs:[{q:"Why will the concrete truck most likely arrive later than planned?",o:["The supplier's crane is not working.","The client has asked for a new schedule.","The work site is not ready yet.","The driver is stuck in heavy traffic."],a:2,x:"Mme Horvath explique que le terrain est boueux et sera prêt « by 10:00 » ; M. Ferro répond alors « I'll ask the supplier to come an hour later ».",t:"La grue en panne est celle de l'usine qui fabrique les structures en acier, pas celle du fournisseur de béton."},
     {q:"What problem does Mr. Sobel mention?",o:["A delivery of materials is late.","Some of his workers are sick.","The walls of Block B were damaged.","He has lost a copy of the schedule."],a:0,x:"« The steel frames were supposed to arrive yesterday afternoon, and we're still waiting for them » : une livraison de matériaux est en retard.",t:"Le bloc B est cité, mais ses murs ne sont pas encore commencés : ils ne peuvent pas être abîmés."},
     {q:"At 7:14 A.M., what does Mr. Sobel most likely mean when he writes, \"Count us in\"?",o:["He will check how many workers are available.","His team will wait at the site for the frames.","He will calculate the cost of the extra work.","His team will help Ms. Horvath's team."],a:3,x:"« Count us in » = « comptez sur nous » : il accepte la demande de Mme Horvath (aider à niveler le terrain) et annonce l'heure d'arrivée de son équipe.",t:"Le verbe « count » fait penser à compter des personnes ou de l'argent : c'est le sens littéral, pas celui de l'expression."},
     {q:"What will Mr. Ferro do before lunch?",o:["Visit the steel factory","Call the supplier of the steel frames","Send a revised plan to a client","Order more water pumps"],a:2,x:"« I'll update the schedule and send it to the client before lunch » : il enverra le planning mis à jour au client.",t:"M. Ferro pose une question sur le fournisseur des structures, mais il ne dit pas qu'il va l'appeler."}]},
{id:'p7-d06',p:7,d:3,th:'customer',docs:[{h:"Chat en ligne",t:`Kira Mendez (Tallyway Support) [3:41 P.M.]: Hello, Mr. Hale. Thank you for contacting Tallyway. How can I help?
Gordon Hale [3:42 P.M.]: Hi. We use your booking software at our dental clinic. This morning our receptionist couldn't add any new appointments after 4 p.m. The calendar just stops there.
Kira Mendez [3:44 P.M.]: I see. I've looked at your account. You're on our Starter plan, which allows bookings between 8 a.m. and 4 p.m. only. Did your clinic recently change its opening hours?
Gordon Hale [3:45 P.M.]: Yes, we started evening hours on Monday. I didn't know the plan had a limit.
Kira Mendez [3:47 P.M.]: The Plus plan has no time limit. It's $15 more per month, and I can switch you today. Your first month on Plus would be free.
Gordon Hale [3:48 P.M.]: That sounds fair. Go ahead.
Kira Mendez [3:49 P.M.]: Done. Please log out and back in, and the full calendar should appear.`}],
 qs:[{q:"Why did Mr. Hale contact Tallyway?",o:["He wanted to cancel his monthly subscription.","He was charged twice in one month.","His staff could not book late appointments.","His receptionist forgot her password."],a:2,x:"« our receptionist couldn't add any new appointments after 4 p.m. » : impossible d'enregistrer des rendez-vous en fin de journée.",t:"Il n'est question ni de mot de passe ni de double paiement : seul le calendrier s'arrête à 16 h."},
     {q:"What caused the problem?",o:["The clinic's plan has a time limit.","The software had a technical error.","The receptionist entered the wrong hours.","The clinic did not pay its last bill."],a:0,x:"« You're on our Starter plan, which allows bookings between 8 a.m. and 4 p.m. only », alors que la clinique a ouvert le soir depuis lundi.",t:"Il n'y a pas de panne : le logiciel applique simplement la limite de l'offre choisie."},
     {q:"At 3:48 P.M., what does Mr. Hale mean when he writes, \"Go ahead\"?",o:["He wants Ms. Mendez to continue explaining.","He agrees to move to a different plan.","He will try to log in again later.","He asks Ms. Mendez to call the clinic."],a:1,x:"« Go ahead » = « allez-y » : il répond à la proposition « I can switch you today » et accepte de passer à l'offre Plus.",t:"Ici « Go ahead » ne veut pas dire « continuez à parler » : c'est la réponse à une proposition."}]},
{id:'p7-d07',p:7,d:4,th:'events',docs:[{h:"Messagerie instantanée",t:`Priya Ekholm [11:20 A.M.]: Quick check before Sunday's charity walk. Joel, how are registrations going?
Joel Abernathy [11:22 A.M.]: Very well. We have 310 walkers, which is 60 more than last year.
Priya Ekholm [11:23 A.M.]: Great. Hanna, any news from the city about the route?
Hanna Vire [11:25 A.M.]: Yes, and it's not good. The bridge on Sefton Road will be closed on Sunday for repairs, and our route crosses it twice.
Priya Ekholm [11:26 A.M.]: Is there another way across the river?
Hanna Vire [11:28 A.M.]: We could use the footbridge next to the park instead. It adds about one kilometer, but the path is wide and flat.
Chris Okonjo [11:30 A.M.]: If we change the route, the printer needs the new map by 1:00. After that, the maps won't be ready in time for Sunday.
Priya Ekholm [11:31 A.M.]: Joel, will the walkers mind the extra distance?
Joel Abernathy [11:32 A.M.]: I doubt it. Most of them walk for fun, not for a time.
Priya Ekholm [11:33 A.M.]: Fine by me, then. Hanna, please send Chris the new route now.
Chris Okonjo [11:34 A.M.]: Will do. I'll call the printer to tell them it's coming.
Hanna Vire [11:36 A.M.]: And I'll ask the city whether we can put up signs at the footbridge.`}],
 qs:[{q:"What is the purpose of the discussion?",o:["To choose a new date for an event","To count the money raised by a walk","To decide who will lead the walkers","To deal with a problem on a planned route"],a:3,x:"Le pont de Sefton Road sera fermé dimanche (« closed on Sunday for repairs ») : l'équipe change le parcours de la marche, puis s'occupe des cartes et des panneaux.",t:"La date ne change pas : la marche a toujours lieu dimanche ; seul le parcours est modifié."},
     {q:"What does Ms. Vire suggest doing?",o:["Holding the walk on another day","Crossing the river at a different place","Shortening the route by one kilometer","Asking the city to repair the bridge"],a:1,x:"« We could use the footbridge next to the park instead » : traverser la rivière par la passerelle du parc.",t:"La passerelle ajoute un kilomètre (« It adds about one kilometer ») : le parcours devient plus long, pas plus court."},
     {q:"At 11:33 A.M., what does Ms. Ekholm mean when she writes, \"Fine by me\"?",o:["She accepts the longer route.","She thinks the new map looks good.","She will pay the printer herself.","She is pleased with the number of walkers."],a:0,x:"Joel pense que les marcheurs ne seront pas gênés par la distance en plus ; elle répond « Fine by me, then » (« ça me va, alors ») et demande à Hanna d'envoyer le nouveau parcours.",t:"Le nombre de marcheurs a été donné bien avant : elle réagit à la réponse de Joel sur la distance."},
     {q:"Why must the new route be sent to the printer before 1:00?",o:["The printer closes for lunch at 1:00.","The walk begins early in the afternoon.","The maps would not be ready in time otherwise.","The city must approve the route by then."],a:2,x:"« the printer needs the new map by 1:00. After that, the maps won't be ready in time for Sunday » : après 13 h, les cartes ne seraient pas prêtes.",t:"La ville est seulement consultée pour les panneaux, et la marche a lieu dimanche : 13 h n'est ni l'heure du départ ni une heure de fermeture."}]},
{id:'p7-d08',p:7,d:2,th:'logistics',docs:[{h:"Échange de SMS",t:`Nadia Pruett [10:14 A.M.]: Hi Leon. I'm at 42 Cobb Lane for the furniture delivery, but nobody is answering the door.
Leon Brodsky [10:16 A.M.]: The customer, Ms. Quintero, called this morning. She has to stay at work until noon. She asked us to leave the order with her neighbor at number 44.
Nadia Pruett [10:17 A.M.]: It's a sofa and two armchairs. I can't leave all that with a neighbor without the customer's signature.
Leon Brodsky [10:19 A.M.]: Fair point. Then go on to the Ridley Road address first, and come back to Cobb Lane after 12:30. I'll let Ms. Quintero know.
Nadia Pruett [10:20 A.M.]: OK. Ridley Road is only ten minutes from here.`}],
 qs:[{q:"Why is Ms. Quintero not at home?",o:["She is visiting her neighbor.","She has to stay at her workplace.","She forgot about the delivery.","She has recently moved to a new address."],a:1,x:"« She has to stay at work until noon » : elle est retenue au travail.",t:"La voisine du numéro 44 est seulement la personne à qui la cliente voulait confier la commande."},
     {q:"What will Ms. Pruett most likely do next?",o:["Wait at Cobb Lane until noon","Leave the furniture at number 44","Make a delivery on Ridley Road","Call Ms. Quintero at her office"],a:2,x:"« go on to the Ridley Road address first » ; elle répond « OK » : elle part livrer à Ridley Road.",t:"Laisser les meubles au 44 était la demande de la cliente, mais la livreuse refuse sans signature."}]},
{id:'p7-d09',p:7,d:3,th:'marketing',docs:[{h:"Messagerie instantanée",t:`Ruth Adebayo [2:03 P.M.]: Sanjay, our guest for Thursday's podcast recording, Dr. Lena Moor, just canceled. She's been asked to speak at a conference that day.
Sanjay Iyer [2:05 P.M.]: That's a shame. Her episode on sleep and work was going to open our new season on Monday.
Ruth Adebayo [2:06 P.M.]: She offered to record on Saturday instead, but our editor needs each episode three days before it goes online.
Sanjay Iyer [2:08 P.M.]: So that's too late for the first episode. What about the interview with the bakery owners that we recorded last month?
Ruth Adebayo [2:09 P.M.]: It's finished and edited. We were saving it for October.
Sanjay Iyer [2:10 P.M.]: Let's use it now and move Dr. Moor to the second week.
Ruth Adebayo [2:11 P.M.]: I'm on it. I'll call her this afternoon.`}],
 qs:[{q:"Why did Dr. Moor cancel?",o:["She has another speaking engagement.","She is feeling unwell.","She does not like the topic.","Her interview has not been edited."],a:0,x:"« She's been asked to speak at a conference that day » : elle doit intervenir ailleurs.",t:"C'est l'épisode des boulangers qui est déjà monté ; rien n'indique un problème de santé."},
     {q:"What episode will most likely be released on Monday?",o:["An interview with Dr. Moor","A preview of the whole season","A program about a conference","A conversation with bakery owners"],a:3,x:"L'interview des boulangers est « finished and edited » et Sanjay dit « Let's use it now » : elle ouvrira la saison lundi.",t:"Le Dr Moor est déplacée à la deuxième semaine : son épisode ne sortira pas lundi."},
     {q:"At 2:11 P.M., what does Ms. Adebayo mean when she writes, \"I'm on it\"?",o:["She is recording an episode right now.","She has already called Dr. Moor.","She will deal with the change.","She disagrees with the new plan."],a:2,x:"« I'm on it » = « je m'en occupe » : elle se charge du changement et appellera le Dr Moor cet après-midi.",t:"Elle n'a pas encore appelé : elle dit « I'll call her this afternoon »."}]},
{id:'p7-d10',p:7,d:3,th:'hr',docs:[{h:"E-mail",t:`To: All staff, Corvane Labs
From: Adele Winston, Human Resources
Date: August 18
Subject: Job shadowing program

Dear colleagues,

Have you ever wondered what your colleagues in other departments actually do all day? [1] This autumn, we are launching a job shadowing program that will allow you to spend one full working day with a colleague from a different team.

The program is open to all employees who have been with Corvane Labs for at least six months. [2] Shadowing days can take place between October 1 and December 15. You will simply follow your host as he or she works, ask questions, and, where safety rules allow, help with simple tasks.

To take part, complete the short form on the HR page by September 12, listing three departments in order of preference. [3] We will then match you with a host and confirm the date with you and your manager.

Please note that staff in the testing laboratories must complete a safety briefing before they can host a visitor. [4]

Best regards,
Adele Winston`}],
 qs:[{q:"What is the purpose of the e-mail?",o:["To announce new safety rules for laboratories","To introduce an opportunity for staff","To invite staff to tour a new laboratory","To ask managers to hire more employees"],a:1,x:"« we are launching a job shadowing program » : un nouveau programme qui permet de passer une journée avec un collègue d'un autre service.",t:"La consigne de sécurité, à la fin du message, ne concerne que les laboratoires d'essai : ce n'est pas le sujet principal."},
     {q:"What are employees asked to do by September 12?",o:["Speak to a colleague in another team","Complete a safety briefing","Submit a form with their preferences","Choose a date in December"],a:2,x:"« complete the short form on the HR page by September 12, listing three departments in order of preference ».",t:"C'est le service RH qui trouve l'hôte et confirme la date : l'employé ne choisit pas lui-même son collègue."},
     {q:"In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"Temporary staff are also welcome to apply, as long as they meet this condition.\"",o:["[1]","[2]","[3]","[4]"],a:1,x:"« this condition » renvoie aux six mois d'ancienneté, et « also welcome to apply » complète « The program is open to all employees », juste avant [2].",t:"En [4], on parle des personnes qui accueillent un visiteur, pas de celles qui s'inscrivent : « welcome to apply » n'y aurait pas sa place."}]},
{id:'p7-d11',p:7,d:5,th:'environment',docs:[{h:"Article de presse",t:`Data Center Heat to Warm Local Greenhouses

ELDERBY (May 6) — A new partnership will soon allow vegetable growers in Elderby to heat their greenhouses with energy that would otherwise be wasted. [1]

Nordel Data, which operates a large computer center on the edge of town, produces a great deal of heat as its servers run day and night. At present, the company spends heavily on cooling systems that release this heat into the air. [2] Under the new agreement, warm water from its cooling system will be sent through an underground pipe to the Elderby Growers' Cooperative, about two kilometers away.

The cooperative's twelve members currently heat their greenhouses with gas boilers during the colder months. Cooperative chairman Gil Moreira expects the project to reduce their heating bills by up to 60 percent. "It also means we can extend our growing season by several weeks," he said. [3]

Construction of the pipe will begin in July and is expected to take five months. The cost is being shared by the two partners, with additional support from the regional government. [4] Nordel says it hopes to offer the same arrangement to a swimming pool that is planned near its site.`}],
 qs:[{q:"What is the article mainly about?",o:["A plan to reuse heat from a business","The opening of a new data center","A rise in gas prices for farmers","The design of a public swimming pool"],a:0,x:"La chaleur perdue du centre de données va chauffer les serres : il s'agit de réutiliser la chaleur d'une entreprise.",t:"Le centre de données existe déjà (« operates a large computer center ») ; il n'ouvre pas."},
     {q:"What is NOT mentioned about the project?",o:["How the heat will be carried","How many jobs it will create","Who will pay for the work","When the work will begin"],a:1,x:"Le transport (tuyau souterrain), le financement (les deux partenaires et la région) et le début des travaux (juillet) sont cités ; le nombre d'emplois ne l'est jamais.",t:"Question NOT : trois éléments figurent dans l'article, un seul est absent."},
     {q:"The word \"extend\" in paragraph 3 is closest in meaning to",o:["describe","repeat","reach","lengthen"],a:3,x:"« extend our growing season by several weeks » : allonger la saison de culture de plusieurs semaines.",t:"« extend to » peut vouloir dire « atteindre » (un lieu) ; ici, il s'agit d'une durée qui devient plus longue."},
     {q:"In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"Those extra weeks would allow members to sell local tomatoes and peppers well into the autumn.\"",o:["[1]","[2]","[3]","[4]"],a:2,x:"« Those extra weeks » renvoie aux « several weeks » de la citation de M. Moreira, juste avant [3].",t:"En [1], il n'a encore été question d'aucune semaine supplémentaire : « Those extra weeks » n'aurait pas de référent."}]},
{id:'p7-d12',p:7,d:2,th:'meetings',docs:[{h:"Note interne",t:`MEMO
To: All staff, Pellham Architects
From: Celia Barlow, Office Manager
Date: January 9
Subject: Meeting room bookings

Over the past few months, many of our meeting rooms have been booked but then left empty. To make sure rooms are available for those who need them, the following rules will apply from January 20.

• Rooms must be booked through the online calendar. The paper sign-up sheets on the doors will be removed.
• Bookings can be made up to four weeks in advance.
• If nobody checks in on the screen outside the room within 15 minutes of the start time, the booking will be canceled automatically.
• Rooms 5 and 6, which have video equipment, are reserved for meetings with people from outside the office.

If you need a room for a full-day event, please contact me directly.

Celia Barlow`}],
 qs:[{q:"Why was the memo written?",o:["Some rooms are going to be renovated.","Staff have complained about noisy meetings.","New video equipment has been installed.","Rooms are often reserved but not used."],a:3,x:"« many of our meeting rooms have been booked but then left empty » : des salles réservées restent vides.",t:"L'équipement vidéo des salles 5 et 6 existe déjà ; il n'est pas présenté comme nouveau."},
     {q:"What will happen if no one checks in within 15 minutes?",o:["The reservation will be canceled.","The room door will be locked.","The office manager will be informed.","A reminder will be sent by e-mail."],a:0,x:"« the booking will be canceled automatically » : la réservation est annulée automatiquement.",t:"Mme Barlow intervient seulement pour les événements d'une journée entière."},
     {q:"What is NOT mentioned in the memo?",o:["How far ahead rooms can be booked","Which rooms are for outside visitors","How to reserve a room for a whole day","Who cleans the rooms after meetings"],a:3,x:"Délai de réservation (quatre semaines), salles 5 et 6 pour l'extérieur, journée entière (contacter Mme Barlow) : tout est cité, sauf le nettoyage des salles.",t:"Question NOT : la journée entière est bien mentionnée, à la dernière ligne."}]},
{id:'p7-d13',p:7,d:5,th:'finance',docs:[{h:"Lettre",t:`Merrow & Clarke, Chartered Accountants
22 Thistle Lane, Loxley

March 3

Ms. Tessa Oduya
Oduya Garden Design
9 Fern Lane, Loxley

Dear Ms. Oduya,

Thank you for choosing our firm to prepare your business tax return for the year ending March 31. [1] To make sure that your return is submitted on time, we will need several documents from you by May 15.

Please send us your bank statements for the full year, your sales invoices, and receipts for any business expenses, such as tools, fuel, and plants. [2] If you used your vehicle for both business and personal trips, please also include a record of the distance driven for work.

Once we receive these documents, we will prepare a draft return and send it to you for approval. [3] Our fee for this service is $480, payable when the final return is submitted. Please note that documents received after May 15 may result in an additional charge of $60, as our staff would have to work outside normal hours to meet the government deadline. [4]

We look forward to working with you.

Sincerely,
Alan Clarke`}],
 qs:[{q:"Why did Mr. Clarke write to Ms. Oduya?",o:["To ask her to pay an overdue bill","To explain what she needs to provide","To offer her a position at his firm","To announce a new government rule"],a:1,x:"La lettre liste les documents à envoyer avant le 15 mai (relevés, factures, reçus).",t:"Les 480 $ ne sont pas en retard : ils seront payables à la remise de la déclaration finale."},
     {q:"What is the reason for the possible additional charge?",o:["Extra staff time would be needed.","The government has raised its fees.","Late documents must be sent by courier.","Ms. Oduya's vehicle records are missing."],a:0,x:"« as our staff would have to work outside normal hours » : des heures de travail en plus pour le personnel.",t:"La « government deadline » est une date limite, pas un tarif de l'administration."},
     {q:"The word \"meet\" in paragraph 3 is closest in meaning to",o:["greet","gather","discuss","comply with"],a:3,x:"« meet the government deadline » : respecter la date limite fixée par l'administration.",t:"Le sens courant de « meet » (rencontrer, accueillir quelqu'un) ne convient pas avec « deadline »."},
     {q:"In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"You will then have two weeks to review it and let us know of any changes.\"",o:["[1]","[2]","[3]","[4]"],a:2,x:"« then » et « it » renvoient au brouillon de déclaration envoyé « for approval », juste avant [3].",t:"En [1], aucun document à relire n'a encore été mentionné : « then » n'aurait pas d'étape précédente."}]},
{id:'p7-d14',p:7,d:2,th:'health',docs:[{h:"Formulaire rempli",t:`BRISCOE TRANSPORT — Occupational Health Service
Eye Test Voucher Request

Employees who use a computer screen for more than one hour a day are entitled to a free eye test once every two years at any optician on our approved list. If the optician finds that you need glasses only for screen work, the company will also pay up to $90 toward them.

Employee name: Lorna Fitch
Department: Customer Accounts
Employee number: 50362
Manager: Victor Lund
Average screen time per day: about 7 hours
Date of last company-paid eye test: none
Reason for request (optional): I often get headaches by the end of the afternoon, and the numbers on my screen look blurred after a few hours.
Preferred optician: Lensworth Opticians, Harmon Street
Date of request: October 7

For office use only: Voucher no. 2214 sent to employee by e-mail on October 8. Valid for three months.`}],
 qs:[{q:"Why did Ms. Fitch fill out the form?",o:["She needs new glasses for driving.","She wants to change her working hours.","She would like a free check of her eyesight.","She is applying for a job in another department."],a:2,x:"Le formulaire s'intitule « Eye Test Voucher Request », et elle décrit des maux de tête et une vue floue : elle demande un examen de la vue gratuit.",t:"Les lunettes dont parle le formulaire sont des lunettes pour l'écran, payées seulement si l'opticien en prescrit."},
     {q:"What is suggested about Ms. Fitch?",o:["She has worked at Briscoe Transport for two years.","She already wears glasses at work.","She has chosen an optician that is not approved.","She has never had an eye test paid for by the company."],a:3,x:"« Date of last company-paid eye test: none » : l'entreprise ne lui a encore jamais payé d'examen.",t:"« two years » est la fréquence des examens gratuits, pas son ancienneté ; rien ne dit qu'elle porte déjà des lunettes."},
     {q:"What is indicated about the voucher?",o:["It can be used until early January.","It was handed to her in person.","It covers any type of glasses.","It must be used at the head office."],a:0,x:"Envoyé le 8 octobre et « Valid for three months » : il est valable jusqu'au début du mois de janvier.",t:"Le bon a été envoyé par e-mail ; et les lunettes ne sont payées (jusqu'à 90 $) que si elles servent seulement pour l'écran."}]},
{id:'p7-d15',p:7,d:3,th:'manufacturing',docs:[{h:"Communiqué de presse",t:`FOR IMMEDIATE RELEASE
Contact: Ivo Marsh, Communications, Trelby Flooring

Trelby Flooring and Ravensmoor University Develop Quieter Floor Tiles

ARLESBY, April 22 — Trelby Flooring announced today that it has developed a new type of floor tile made from cork and natural rubber, in partnership with researchers at Ravensmoor University. Laboratory tests show that the tiles reduce the noise of footsteps by up to 40 percent compared with standard vinyl.

The tiles are designed for busy places such as schools, hospitals, and open-plan offices. "Noise is one of the most common complaints in shared workspaces," said Wen Albright, Trelby's director of research. "Our goal was a floor that is both strong and calm."

Production will begin at Trelby's Arlesby plant in January. The company has already received orders from a hospital group and several schools, and it plans to add an evening shift at the plant.`}],
 qs:[{q:"What is the main purpose of the press release?",o:["To announce the opening of a factory","To introduce a new product","To report the results of a hospital study","To advertise jobs at a university"],a:1,x:"Le communiqué présente un nouveau type de dalle de sol (« a new type of floor tile ») et ses qualités.",t:"L'usine d'Arlesby existe déjà : la production y commencera en janvier, elle n'ouvre pas."},
     {q:"The word \"calm\" in paragraph 2 is closest in meaning to",o:["patient","quiet","cold","slow"],a:1,x:"Un sol « calm » est un sol qui fait peu de bruit : le communiqué parle de réduire le bruit des pas.",t:"« calm » se dit souvent d'une personne (patiente, détendue) ; ici, il décrit un sol peu bruyant."}]},
{id:'p7-d16',p:7,d:4,th:'hr',docs:[{h:"Offre d'emploi",t:`Job Opening: Night Supervisor, Customer Emergency Line
Kelwick Energy, Clayborough

Kelwick Energy supplies gas and electricity to more than 300,000 homes in the Clayborough region. We are looking for a Night Supervisor to lead a team of six advisers who answer calls about power cuts and gas leaks. [1] The position is full-time, with shifts from 10:00 p.m. to 7:00 a.m., four nights per week.

Main duties:
• Handling the most difficult calls from customers
• Sending repair teams to urgent problems as quickly as possible
• Preparing a report on each night's calls for the management team

[2] Candidates should have at least two years of experience in a call center, including some time in a supervisory role. Good computer skills are essential. Knowledge of a second language is an advantage but is not required. [3]

We offer a competitive salary, an extra payment for night work, a free hot meal during each shift, and free parking on site. [4]

To apply, send a résumé and cover letter to the human resources office by June 30.`}],
 qs:[{q:"What is NOT a duty of the position?",o:["Training new advisers","Dealing with difficult calls","Sending out repair teams","Writing a report each night"],a:0,x:"Les appels difficiles, l'envoi des équipes de réparation et le rapport de chaque nuit figurent dans « Main duties » ; la formation de nouveaux conseillers n'est pas citée.",t:"Diriger une équipe de six conseillers ne veut pas dire former de nouvelles recrues."},
     {q:"What is a requirement for the job?",o:["Experience supervising others","The ability to speak two languages","A degree in engineering","Experience repairing gas systems"],a:0,x:"« including some time in a supervisory role » : il faut déjà avoir encadré une équipe.",t:"La deuxième langue est « an advantage but is not required » : un plus, pas une obligation."},
     {q:"What is indicated about the work schedule?",o:["Each shift lasts seven hours.","Staff work four nights a week.","Weekend work is never required.","The hours change every month."],a:1,x:"« four nights per week » : quatre nuits par semaine.",t:"De 22 h à 7 h, un poste dure neuf heures, pas sept : attention au calcul."},
     {q:"In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"Fluency in Polish or Portuguese would be particularly useful, as many of our customers speak these languages.\"",o:["[1]","[2]","[3]","[4]"],a:2,x:"La phrase précise quelle deuxième langue serait utile : elle suit donc « Knowledge of a second language is an advantage », juste avant [3].",t:"En [4], on parle du salaire et des avantages : la remarque sur les langues y serait hors sujet."}]},
{id:'p7-d17',p:7,d:2,th:'purchasing',docs:[{h:"Facture",t:`STAYWELL WORKWEAR
88 Forge Street, Rotherby
Invoice No. 40917
Date: November 4

Bill to: Brackley Precision Parts, attention: Eva Szabo, Purchasing

Item                              Qty   Unit price     Total
Safety boots (sizes as listed)     12     $64.00     $768.00
High-visibility vests              30      $9.50     $285.00
Work gloves (pairs)                50      $3.20     $160.00
Logo printing on vests             30      $2.00      $60.00
                                          Subtotal  $1,273.00
                                          Delivery       FREE
                                          Total due $1,273.00

Delivery is free on all orders over $1,000.
Payment is due within 30 days. Please include the invoice number with your payment.
Items in their original packaging may be exchanged within 60 days. Printed items cannot be returned or exchanged.`}],
 qs:[{q:"What is indicated about the order?",o:["It was delivered at no extra cost.","It included a discount on the boots.","It must be paid for within 60 days.","It was sent to the wrong department."],a:0,x:"« Delivery: FREE », car la commande dépasse 1 000 $ (« Delivery is free on all orders over $1,000 »).",t:"60 jours, c'est le délai pour échanger un article ; le paiement est dû sous 30 jours."},
     {q:"What is the total price of the vests, including printing?",o:["$285.00","$345.00","$60.00","$1,273.00"],a:1,x:"Gilets 285 $ + impression du logo sur les gilets 60 $ = 345 $.",t:"285 $ est le prix des gilets seuls : il faut ajouter la ligne d'impression."},
     {q:"What is suggested about the vests?",o:["They are available in several sizes.","They were delivered in a separate box.","They cost more than the boots in total.","They cannot be sent back to the supplier."],a:3,x:"Les gilets portent un logo imprimé, et « Printed items cannot be returned or exchanged » : ils ne peuvent pas être renvoyés.",t:"Les tailles (« sizes as listed ») concernent les chaussures, pas les gilets."}]},
{id:'p7-d18',p:7,d:3,th:'hospitality',docs:[{h:"Avis client",t:`★★★☆☆ Good food, but the meeting room let us down
Posted by Amira Boateng, Ferncroft Pharmacy Group, March 28

Our company booked the Ridgemont Conference Center's Day Meeting Package for a two-day training event for 24 employees. The package included a meeting room, lunch, coffee breaks, and the use of a projector.

The building was easy to reach, and parking was free. The coffee breaks offered plenty of choice, and the lunches were excellent. Unfortunately, the meeting room was much smaller than the photos on the center's website suggested. With all 24 people inside, it was crowded and became very warm in the afternoon. The projector also stopped working twice on the first day.

To be fair, the events manager, Ross Tilney, apologized right away. He moved us to the larger Garden Room on the second day and took 20 percent off the room charge. I would use the Ridgemont again, but next time I would ask to see the meeting room before booking.`}],
 qs:[{q:"What did Ms. Boateng like about the Ridgemont?",o:["The size of the meeting room","The photos on the website","The equipment that was provided","The food that was served"],a:3,x:"« The coffee breaks offered plenty of choice, and the lunches were excellent » : elle a apprécié la nourriture.",t:"Le projecteur est tombé en panne deux fois : l'équipement fait partie des critiques."},
     {q:"The word \"fair\" in paragraph 3 is closest in meaning to",o:["light in color","reasonable","average","sunny"],a:1,x:"« To be fair » = pour être juste, honnête : elle reconnaît ensuite ce que le centre a bien fait.",t:"« fair » a d'autres sens (cheveux clairs, temps ensoleillé, qualité moyenne), qui ne conviennent pas ici."},
     {q:"What is suggested about Ms. Boateng?",o:["She will not use the Ridgemont again.","She was refunded the full price of the package.","She will look at meeting rooms before booking.","She organized the event for a group of clients."],a:2,x:"« next time I would ask to see the meeting room before booking » : elle ira voir la salle avant de réserver.",t:"Elle dit au contraire « I would use the Ridgemont again » ; et la réduction n'est que de 20 % sur la salle."}]},
{id:'p7-d19',p:7,d:1,th:'banking',docs:[{h:"Dépliant",t:`STARTING A BUSINESS? LET US HELP.
Free evening workshops at Elmdale Community Credit Union

Whether you are opening a café, starting a cleaning service, or selling crafts online, our experienced advisers can help you take the first steps. All workshops take place at our Pennant Street branch from 6:00 to 7:30 p.m.

October 2 — Writing a simple business plan
October 9 — Opening and managing a business account
October 16 — Keeping records for tax purposes
October 23 — Applying for a small business loan

The workshops are free and open to everyone, not only to our members. Light refreshments will be served. Places are limited to 25 people per session, so please reserve your seat at the branch or by calling 555-0139.

Elmdale Community Credit Union — Banking for our neighbors since 1962`}],
 qs:[{q:"Who is the leaflet mainly intended for?",o:["People who plan to start a company","Employees of Elmdale Community Credit Union","Experienced accountants","Customers of local cafés"],a:0,x:"« STARTING A BUSINESS? LET US HELP. » : les ateliers s'adressent aux futurs créateurs d'entreprise.",t:"Le café n'est qu'un exemple d'entreprise qu'on pourrait créer."},
     {q:"On which date can people learn about borrowing money?",o:["October 2","October 9","October 16","October 23"],a:3,x:"« October 23 — Applying for a small business loan » : un prêt (« loan ») = emprunter de l'argent.",t:"Le 9 octobre porte sur le compte bancaire, pas sur l'emprunt : il faut reconnaître que « borrow » correspond à « loan »."}]},
{id:'p7-d20',p:7,d:4,th:'it',docs:[{h:"Fiche d'information",t:`USING THE 3D PRINTER — Rules for Staff
Information Technology, Rennick Engineering

Our new 3D printer in Room 118 is available to all design and engineering staff. Please read these rules before your first print.

Booking
Reserve a time on the shared calendar at least one day in advance. Each booking may last up to eight hours. Longer jobs, such as large models, must be approved by Neil Garrity (extension 342).

Preparing your file
Files must be saved in the correct format and checked on the computer next to the printer. Files sent by e-mail will not be accepted.

During printing
Do not leave a print running unattended during its first 30 minutes, since most problems occur at the start. After that, you may leave the room, but please check on the job at least once every two hours.

Materials
White and gray plastic are always in stock. Other colors must be ordered through IT and usually arrive within a week.`}],
 qs:[{q:"What must staff do before using the printer?",o:["Ask Mr. Garrity for approval","Book a time on a calendar","Send their file to IT by e-mail","Order plastic in their chosen color"],a:1,x:"« Reserve a time on the shared calendar at least one day in advance » : il faut réserver un créneau.",t:"L'accord de M. Garrity n'est nécessaire que pour les travaux de plus de huit heures ; et les fichiers envoyés par e-mail sont refusés."},
     {q:"The word \"unattended\" in the section \"During printing\" is closest in meaning to",o:["switched off","not paid for","without anyone watching","not finished"],a:2,x:"« Do not leave a print running unattended during its first 30 minutes » : ne pas laisser l'impression sans personne pour la surveiller.",t:"« attend » fait penser à « assister à » ou à « attendre » ; « unattended » veut dire « sans surveillance »."},
     {q:"What should staff do after the first 30 minutes of a print?",o:["Check on it at least every two hours","Stay in the room until it is finished","Call extension 342 for approval","Turn the printer off and on again"],a:0,x:"« After that, you may leave the room, but please check on the job at least once every two hours ».",t:"Rester dans la salle n'est obligatoire que pendant les 30 premières minutes."},
     {q:"What is NOT mentioned in the rules?",o:["The cost of each print","How far ahead to book","Which colors are always available","How long a booking can last"],a:0,x:"Réservation un jour à l'avance, blanc et gris toujours disponibles, huit heures maximum : tout est cité, sauf le prix d'une impression.",t:"Question NOT : les couleurs disponibles sont bien indiquées (« White and gray plastic are always in stock »)."}]},
{id:'p7-d21',p:7,d:2,th:'logistics',docs:[
{h:"Annonce",t:`NOTICE TO ALL SUPPLIERS — Brookvale Distribution Center

New delivery hours from June 2

Because of building work at our main entrance, all deliveries must use Gate 3 on Tolland Road from June 2 until the end of August.

Delivery hours will also change during this period:
Monday to Friday: 6:00 a.m. to 2:00 p.m. (previously until 6:00 p.m.)
Saturday: 7:00 a.m. to 11:00 a.m.
Sunday: closed

Drivers must book a time slot at least 24 hours in advance on our supplier website. Trucks that arrive without a booking may be asked to wait or to return on another day.

For questions, contact the receiving office at 555-0177.`},
{h:"E-mail",t:`To: Receiving Office, Brookvale Distribution Center
From: Omar Lindell, Brightwater Beverages
Date: May 28
Subject: Our weekly delivery

Hello,

For the past two years, our truck has delivered bottled water and juice to your center every Thursday at about 4:00 p.m., after collecting the goods from our factory in Ashby. I have just seen your notice about the new hours.

Our driver cannot reach you any earlier on Thursdays, but he could come on Friday mornings instead. Could you tell me whether a regular 8:00 a.m. slot on Fridays is possible? I would also like to know whether we can book all of our summer deliveries at once.

Thank you,
Omar Lindell
Logistics Manager`}],
 qs:[{q:"Why are the delivery arrangements changing?",o:["A new gate is being built on Tolland Road.","Construction work is taking place at an entrance.","The center will be closed on Saturdays.","The supplier website is being updated."],a:1,x:"« Because of building work at our main entrance » : des travaux à l'entrée principale.",t:"La porte 3 existe déjà : on l'utilise pendant les travaux, on ne la construit pas."},
     {q:"What are drivers required to do?",o:["Use the main entrance","Arrive before 6:00 a.m.","Reserve a time in advance","Call the receiving office on arrival"],a:2,x:"« Drivers must book a time slot at least 24 hours in advance » : réserver un créneau à l'avance.",t:"L'entrée principale est justement fermée pour travaux ; 6 h est l'heure d'ouverture, pas une limite."},
     {q:"Why does Mr. Lindell want to change the delivery day?",o:["His factory in Ashby will no longer open on Thursdays.","His usual delivery time will no longer be accepted.","His company has hired a new driver.","Gate 3 is too small for his truck."],a:1,x:"<b>Relier les deux documents :</b> son camion arrive le jeudi vers 16 h (e-mail), mais en semaine les livraisons ne sont plus acceptées après 14 h (avis).",t:"Il faut comparer l'heure habituelle de l'e-mail avec les nouveaux horaires de l'avis."},
     {q:"What is indicated about Brightwater Beverages?",o:["It has delivered to the center for two years.","It is located on Tolland Road.","It plans to deliver on Saturdays.","It has recently opened a new factory in Ashby."],a:0,x:"« For the past two years, our truck has delivered… every Thursday » : deux ans de livraisons.",t:"Il propose le vendredi matin, pas le samedi ; et rien ne dit que l'usine d'Ashby est récente."},
     {q:"What does Mr. Lindell ask about?",o:["The cost of a weekend delivery","The length of the building work","Booking several deliveries together","Parking for his driver at Gate 3"],a:2,x:"« whether we can book all of our summer deliveries at once » : réserver toutes les livraisons de l'été en une fois.",t:"La durée des travaux est déjà donnée dans l'avis (jusqu'à fin août) : il ne la demande pas."}]},

{id:'p7-d22',p:7,d:3,th:'property',docs:[
{h:"Page web",t:`THE LOFT AT MILLER'S YARD — Flexible Workspace

Need a desk for a day, a week, or a year? The Loft offers bright, quiet workspace in a former textile mill, five minutes' walk from Ashgrove Station.

Membership options
Day Pass — $25: any free desk, 8 a.m. to 6 p.m.
Part-Time — $180 per month: up to 10 days per month, any free desk
Resident — $320 per month: your own fixed desk with a locked drawer, 24-hour access

All members enjoy high-speed Wi-Fi, free coffee and tea, and use of our kitchen. Meeting rooms can be booked for $15 per hour; Resident members receive five free hours each month. Mail handling is available for Resident members only.

Book a free tour on our website or call 555-0158.`},
{h:"E-mail",t:`To: The Loft at Miller's Yard
From: Hana Petrov
Date: February 3
Subject: Membership question

Hello,

I'm a freelance translator, and I've been working from home for the past three years. I'm now looking for a workspace where I can concentrate better. I would come in about three days a week, usually from 9 a.m. until 5 p.m.

I meet clients about twice a month, normally for an hour each time, so I would need a meeting room now and then. It would also be helpful if letters from my clients could be sent to your address rather than to my home.

Could you tell me which membership would suit me best? I'd also be happy to visit before I decide.

Best regards,
Hana Petrov`}],
 qs:[{q:"What is indicated about The Loft?",o:["It is located in an old factory building.","It is open 24 hours a day to all members.","It offers free meeting rooms to everyone.","It is next to a train station's main exit."],a:0,x:"« in a former textile mill » : une ancienne usine textile.",t:"L'accès 24 h/24 est réservé aux membres « Resident » ; et la gare est à cinq minutes à pied."},
     {q:"Why is Ms. Petrov looking for a workspace?",o:["Her home is too far from her clients.","She wants a place where she can focus.","Her company has closed its office.","She has just started her business."],a:1,x:"« I'm now looking for a workspace where I can concentrate better » : se concentrer = « focus ».",t:"Elle travaille à son compte depuis trois ans : son activité n'est pas nouvelle."},
     {q:"How often does Ms. Petrov expect to use a meeting room?",o:["Every day","Three times a week","About twice a month","Five hours each month"],a:2,x:"« I meet clients about twice a month » : environ deux fois par mois.",t:"« three days a week » correspond à sa présence au bureau, pas aux réunions."},
     {q:"Which membership would best meet Ms. Petrov's needs?",o:["Day Pass","Part-Time","Resident","A meeting room booking only"],a:2,x:"<b>Relier les deux documents :</b> trois jours par semaine, cela fait environ 12 à 13 jours par mois, plus que les 10 jours de l'offre Part-Time ; et elle veut recevoir son courrier, service réservé aux membres Resident.",t:"Part-Time semble suffire si on ne compte pas les jours, mais la limite de 10 jours et le courrier l'excluent."},
     {q:"The phrase \"now and then\" in the e-mail is closest in meaning to",o:["immediately","at the same time","in the future","occasionally"],a:3,x:"« I would need a meeting room now and then » : de temps en temps, environ deux fois par mois.",t:"« now » fait penser à « immédiatement », mais l'expression entière signifie « de temps en temps »."}]},

{id:'p7-d23',p:7,d:3,th:'customer',docs:[
{h:"Facture",t:`SWIFTLINE OFFICE MOVERS
Invoice No. SM-2284
Date: April 14
Customer: Gallard Design Studio, 15 Ross Street, Unit 3

Service: Office move from 15 Ross Street to 60 Harbor Road, April 12

Description                                    Amount
Moving team (4 movers × 6 hours at $40)       $960.00
Truck rental (1 day)                           $250.00
Packing materials (40 boxes)                   $120.00
Weekend service charge                         $150.00
Total due                                    $1,480.00

Payment is due by May 14. Any questions about this invoice should be sent to our billing department within ten days of the invoice date.`},
{h:"E-mail de réclamation",t:`To: Billing Department, Swiftline Office Movers
From: Renée Talbot, Office Manager, Gallard Design Studio
Date: April 17
Subject: Invoice SM-2284

Dear Sir or Madam,

Thank you for helping us move last week. Your team was careful with our equipment, and everything arrived in good condition.

However, I believe there are two errors on the invoice. When I booked the move, your sales representative, Mr. Kerrigan, told me that the weekend charge would not apply because we were booking more than a month in advance. I made the booking on March 3, and I have his e-mail confirming this.

In addition, we used only 28 of the 40 boxes, and the other 12 were returned unopened to the driver. Could you please send us a corrected invoice?

Kind regards,
Renée Talbot`}],
 qs:[{q:"What is the purpose of the e-mail?",o:["To book a second move","To complain about damaged equipment","To question some charges","To thank a representative for a discount"],a:2,x:"« I believe there are two errors on the invoice… Could you please send us a corrected invoice? » : elle conteste deux lignes de la facture.",t:"Elle dit au contraire que tout est arrivé en bon état (« everything arrived in good condition »)."},
     {q:"What does Ms. Talbot say about the moving team?",o:["They arrived later than planned.","They handled items with care.","They worked for eight hours.","They forgot to bring some boxes."],a:1,x:"« Your team was careful with our equipment » : l'équipe a fait attention au matériel.",t:"La facture indique six heures de travail, pas huit."},
     {q:"Which charge does Ms. Talbot believe should be removed completely?",o:["The moving team","The truck rental","The packing materials","The weekend charge"],a:3,x:"M. Kerrigan avait promis que « the weekend charge would not apply » : cette ligne doit disparaître. Pour les cartons, elle demande seulement une réduction.",t:"Les cartons ne sont pas à supprimer entièrement : 28 ont été utilisés."},
     {q:"If both of Ms. Talbot's requests are accepted, what will the new total most likely be?",o:["$1,294.00","$1,330.00","$1,444.00","$1,480.00"],a:0,x:"<b>Relier les deux documents :</b> 40 cartons coûtent 120 $, soit 3 $ l'un ; 12 cartons rendus = 36 $. 1 480 − 150 (week-end) − 36 = 1 294 $.",t:"1 330 $ oublie les cartons rendus et 1 444 $ oublie le supplément week-end : il faut appliquer les deux corrections."},
     {q:"What is indicated about Ms. Talbot's e-mail?",o:["It was sent within the time allowed.","It was sent to the sales department.","It includes a copy of the invoice.","It was written before the move."],a:0,x:"<b>Relier les deux documents :</b> la facture date du 14 avril et les questions doivent arriver dans les dix jours ; l'e-mail est daté du 17 avril.",t:"L'e-mail est adressé au service facturation, comme le demande la facture, et non au commercial."}]},

{id:'p7-d24',p:7,d:3,th:'events',docs:[
{h:"Programme",t:`NORTH RIDGE FOOD PRODUCERS' FAIR — Saturday, September 13
Hensley Exhibition Hall

Cooking Demonstrations (Stage A)
10:00 a.m.  Fresh pasta with local flour — Bianca Russo, Russo's Kitchen
11:30 a.m.  Cheese-making at home — Tom Pickering, Pickering Dairy
1:00 p.m.   Lunch break (stage closed)
2:00 p.m.   Baking with honey — Lydia Marr, Hilltop Bees
3:30 p.m.   Preserving summer fruit — Oscar Reid, Reid Orchards

Exhibitor stands are open from 9:00 a.m. to 5:00 p.m. Each demonstration lasts 45 minutes, and visitors are invited to try samples at the end. Exhibitors who wish to make any changes to their demonstration should contact Fiona Blake, the fair coordinator, by September 5.`},
{h:"E-mail",t:`To: Fiona Blake
From: Oscar Reid
Date: September 4
Subject: Length of my demonstration

Dear Ms. Blake,

I'm looking forward to the fair. Last year, many visitors asked me how long fruit should be cooked and how to store jars safely, and I ran out of time before I could answer them all.

This year, I would like to show two recipes, a plum jam and a spiced pear chutney, so I would need about an hour rather than the usual 45 minutes. I hope the extra fifteen minutes would not cause problems for anyone else on the stage.

I will bring my own portable cooker, but I would need a table close to a power outlet.

My stand will be staffed all day by my daughter, Maya.

Best regards,
Oscar Reid`}],
 qs:[{q:"What is the purpose of the program?",o:["To list the demonstrations at a fair","To invite farmers to sell at a market","To announce a cooking competition","To describe the products on sale"],a:0,x:"Le document donne l'horaire des démonstrations culinaires de la foire (« Cooking Demonstrations »).",t:"Il n'y a ni concours ni liste de prix : seulement des démonstrations avec dégustation."},
     {q:"What will happen at the end of each demonstration?",o:["Recipes will be handed out.","Presenters will answer questions.","Visitors can taste some food.","Products will be sold at a discount."],a:2,x:"« visitors are invited to try samples at the end » : on goûte des échantillons.",t:"Aucune distribution de recettes ni de réduction n'est annoncée."},
     {q:"Why does Mr. Reid want a longer session?",o:["He plans to present two recipes.","His daughter will help him on stage.","Visitors will taste more samples.","He has to leave the fair early."],a:0,x:"« I would like to show two recipes… so I would need about an hour » : il veut présenter deux recettes au lieu d'une.",t:"Sa fille tiendra le stand toute la journée, elle ne monte pas sur scène ; et il ne parle pas de partir plus tôt."},
     {q:"Why would a longer session for Mr. Reid most likely not affect the other presenters?",o:["Ms. Marr has agreed to give a shorter session.","His session will be moved to the morning.","Each presenter may choose the length of a session.","No other demonstration is planned after his."],a:3,x:"<b>Relier les deux documents :</b> d'après le programme, sa démonstration de 15 h 30 est la dernière de la scène A ; avec une heure au lieu de 45 minutes, elle finirait à 16 h 30, avant la fermeture des stands à 17 h.",t:"Le programme fixe la même durée pour tous (« Each demonstration lasts 45 minutes ») : c'est justement pour cela qu'il doit demander ; et rien n'est dit sur Mme Marr."},
     {q:"What is indicated about Mr. Reid's request?",o:["It asks for a session during the lunch break.","It was sent after the fair had begun.","It has been approved by Ms. Blake.","It was sent before the coordinator's deadline."],a:3,x:"<b>Relier les deux documents :</b> les changements doivent être demandés « by September 5 » ; l'e-mail date du 4 septembre.",t:"Rien ne montre que Mme Blake a déjà répondu : on n'a que la demande ; et il ne demande pas à passer pendant la pause déjeuner."}]},

{id:'p7-d25',p:7,d:4,th:'legal',docs:[
{h:"Lettre",t:`Brightmoor Press
14 Cable Street, Penwyn

April 3

Ms. Yara Teller
Teller Studio
8 Orchard Rise, Penwyn

Dear Ms. Teller,

We are preparing a new edition of our guidebook Walking the Penwyn Coast, which will be printed in June. Our editor has seen your photographs on display at the Penwyn Arts Center, and we would very much like to include three of them in the book: Morning Fog, Harbor Lights, and The Old Mill.

For each photograph, we would pay a fee of $150 for use in the printed book. If you also allow us to use the photographs in the electronic edition, we would add $50 per photograph. Your name would appear next to each image, and you would receive two free copies of the book.

As the final pages must go to the printer on May 2, we would be grateful for your answer by April 25.

Yours sincerely,
Clara Benning
Picture Editor`},
{h:"Réponse par e-mail",t:`To: Clara Benning
From: Yara Teller
Date: April 10
Subject: Photographs for Walking the Penwyn Coast

Dear Ms. Benning,

Thank you for your kind letter. I would be delighted to see my work in your guidebook, and I am happy for you to use Morning Fog and The Old Mill in both the printed and the electronic editions.

Unfortunately, Harbor Lights is not available. Last month, I signed an agreement that gives a travel magazine the exclusive right to publish it until the end of the year. However, I have a similar view of the harbor, taken at sunset, which has never been published. I would be glad to send it to you if you are interested.

Could the credit line under each photograph read "Teller Studio" rather than my own name?

Best regards,
Yara Teller`}],
 qs:[{q:"What is the purpose of the letter?",o:["To ask permission to use some photos","To invite a photographer to an exhibition","To order prints for an arts center","To offer a job as a staff photographer"],a:0,x:"« we would very much like to include three of them in the book », puis les conditions de paiement : l'éditrice demande l'autorisation de publier des photos.",t:"Le centre d'art est seulement l'endroit où l'éditeur a vu les photos ; il n'y a pas d'invitation à une exposition."},
     {q:"According to the letter, what will Ms. Teller receive in addition to a fee?",o:["A share of the book's sales","Copies of the guidebook","A ticket to the book launch","A printed poster of her work"],a:1,x:"« you would receive two free copies of the book » : deux exemplaires gratuits du guide.",t:"Il n'est question ni de pourcentage sur les ventes ni de soirée de lancement."},
     {q:"How much will Ms. Teller receive for the photographs she has agreed to?",o:["$300","$450","$400","$600"],a:2,x:"<b>Relier les deux documents :</b> elle accepte deux photos (sur trois) pour l'édition imprimée et l'édition électronique : 2 × (150 $ + 50 $) = 400 $.",t:"600 $ correspond aux trois photos demandées au départ ; 300 $ oublie le supplément pour l'édition électronique."},
     {q:"Why can Harbor Lights not be used in the book?",o:["It was damaged at the arts center.","It was sold to a private collector.","It has never been published before.","Another publication has the sole right to it."],a:3,x:"« an agreement that gives a travel magazine the exclusive right to publish it » : un magazine a l'exclusivité (« sole right ») jusqu'à la fin de l'année.",t:"« never been published » décrit l'autre photo du port, prise au coucher du soleil, qu'elle propose à la place."},
     {q:"What does Ms. Teller request?",o:["A higher fee for the e-book","More time to decide","An extra copy of the book","A different name in the credit line"],a:3,x:"« Could the credit line… read \"Teller Studio\" rather than my own name? » : elle veut que le nom de son studio apparaisse.",t:"Elle accepte le tarif proposé et répond bien avant le 25 avril : elle ne demande ni plus d'argent ni plus de temps."}]},

{id:'p7-d26',p:7,d:2,th:'health',docs:[
{h:"Avis interne",t:`FREE HEALTH CHECKS — Dorrington Foods, Packing Plant

This year's health checks (blood pressure, cholesterol, and blood sugar) will be offered free of charge to all employees in the first-aid room next to the staff canteen.

Dates and times:
Tuesday, October 21: 8:00 a.m. – 12:00 p.m.
Wednesday, October 22: 1:00 p.m. – 5:00 p.m.
Thursday, October 23: 6:00 p.m. – 9:00 p.m. (for evening and night shifts)

Each check takes about fifteen minutes. Please sign up on the list outside the first-aid room by October 17. Employees who are unable to attend any of these sessions can receive a voucher for a free health check at Penmore Pharmacy, valid until November 30.

Questions? Contact Nurse Gail Hamlin, Occupational Health.`},
{h:"E-mail",t:`To: Gail Hamlin
From: Stefan Kral
Date: October 15
Subject: Health check

Hello Ms. Hamlin,

I'd like to have a health check this year, but I'm not sure which session I can attend. I work the night shift, from 10:00 p.m. to 6:00 a.m., and next week I'll be on vacation from Monday to Wednesday. I'm back at work on Thursday night.

Would it be OK if I came in early that day, before my shift starts? Otherwise, I'll ask for one of the pharmacy vouchers.

Thanks,
Stefan Kral
Packing Line 3`}],
 qs:[{q:"Where will the health checks take place?",o:["In the staff canteen","At a local pharmacy","In the first-aid room","At a medical center"],a:2,x:"« in the first-aid room next to the staff canteen » : l'infirmerie, à côté de la cantine.",t:"La cantine sert seulement de repère ; la pharmacie ne concerne que les personnes absentes."},
     {q:"By what date should employees sign up?",o:["October 17","October 21","October 23","November 30"],a:0,x:"« Please sign up on the list… by October 17 ».",t:"Le 30 novembre est la date limite du bon pour la pharmacie, pas de l'inscription."},
     {q:"Which session will Mr. Kral most likely attend?",o:["Tuesday morning","Wednesday afternoon","Thursday evening","None of them"],a:2,x:"<b>Relier les deux documents :</b> il est en congé du lundi au mercredi et reprend le jeudi à 22 h ; la séance du jeudi (18 h – 21 h) a lieu avant son poste.",t:"Le bon de pharmacie n'est qu'une solution de secours (« Otherwise ») si la séance du jeudi ne convient pas."},
     {q:"What is indicated about Mr. Kral?",o:["He usually works during the day.","He will be away for part of next week.","He has already signed up for a session.","He had a health check last year."],a:1,x:"« next week I'll be on vacation from Monday to Wednesday » : il sera absent une partie de la semaine.",t:"Il travaille de nuit (« the night shift »), pas de jour."},
     {q:"What does Mr. Kral say he will do if his request is not possible?",o:["Ask for a voucher","Change his shift","Cancel his vacation","See his own doctor"],a:0,x:"« Otherwise, I'll ask for one of the pharmacy vouchers » : il demandera un bon pour la pharmacie.",t:"Il ne propose pas de changer d'horaire : il veut venir avant son poste du jeudi."}]},

{id:'p7-d27',p:7,d:5,th:'manufacturing',docs:[
{h:"Article de presse",t:`Pellford Glassworks to Install Robotic Packing Line

BRANTHAM (March 9) — Pellford Glassworks, the town's largest employer, will spend $14 million on a robotic packing line at its Wharf Lane factory, the company announced on Tuesday.

The new line, which wraps and boxes glass jars and bottles, is expected to double the plant's packing capacity by next spring. Chief executive Moira Halloran said the investment was needed to keep up with growing orders from food and drink producers.

Around 60 employees currently pack products by hand. Ms. Halloran said that none of them would lose their jobs. Instead, 40 will be trained to operate and maintain the robots, and the others will move to quality control, where the company is short of staff.

Training will be provided by Brantham Technical College and will begin in May.`},
{h:"Lettre au rédacteur",t:`To the Editor:

I read your March 9 article about Pellford Glassworks with great interest. My father packed bottles at Pellford for 30 years, and I now work there myself, so this news matters to my family.

I am pleased that no one will lose their job, but I am less sure about the training plan. Many of the packers, including several of my colleagues, are over 55 and have never used a computer at work. A course at the college may be difficult for them unless it is designed with their needs in mind.

I hope the company and the college will ask the packers themselves what kind of training would help them most. Their experience on the factory floor is worth listening to.

Dolores Vance
Brantham`}],
 qs:[{q:"Why is Pellford Glassworks investing in new equipment?",o:["To reduce its number of employees","To handle an increase in orders","To produce a new type of glass","To move to a different factory"],a:1,x:"« the investment was needed to keep up with growing orders » : faire face à la hausse des commandes.",t:"La directrice précise que « none of them would lose their jobs » : il ne s'agit pas de réduire le personnel."},
     {q:"According to the article, what will happen to the packers who are not trained to use the robots?",o:["They will train other workers.","They will be offered early retirement.","They will check the quality of products.","They will move to another plant."],a:2,x:"« the others will move to quality control » : les 20 autres (60 − 40) iront au contrôle qualité.",t:"Personne ne part à la retraite ni dans une autre usine : tous restent chez Pellford."},
     {q:"What is indicated about Ms. Vance?",o:["She teaches at Brantham Technical College.","She is a reporter for the newspaper.","She packed bottles for 30 years.","She works at Pellford Glassworks."],a:3,x:"« and I now work there myself » : elle travaille aujourd'hui chez Pellford.",t:"Ce sont les 30 ans de carrière de son père (« My father packed bottles… for 30 years »)."},
     {q:"Based on the article, which employees is Ms. Vance mainly worried about?",o:["The 40 staff who will operate the robots","The workers who will move to quality control","New staff hired for the packing line","Instructors at the technical college"],a:0,x:"<b>Relier les deux documents :</b> elle doute du « training plan » ; d'après l'article, la formation au collège technique concerne les 40 employés qui apprendront à faire fonctionner les robots.",t:"Le contrôle qualité n'est pas lié à la formation au collège dont elle parle."},
     {q:"What does Ms. Vance suggest the company and the college do?",o:["Delay the installation of the robots","Hire more staff for quality control","Offer courses to the public","Ask the packers what they need"],a:3,x:"« ask the packers themselves what kind of training would help them most » : consulter les emballeurs.",t:"Elle ne demande pas de retarder le projet : elle se dit contente que personne ne perde son emploi."}]},

{id:'p7-d28',p:7,d:3,th:'it',docs:[
{h:"Offre d'emploi",t:`Data Analyst (12-month contract)
Halston Regional Transit Authority

The Halston Regional Transit Authority runs bus and tram services for more than 200,000 passengers each day. We are looking for a Data Analyst to help us understand how passengers use our network and where services can be improved.

Responsibilities:
• Analyze ticket sales and passenger count data
• Prepare monthly reports for the planning department
• Present findings to managers and, from time to time, at public meetings

Requirements:
• A degree in statistics, mathematics, or a related subject
• At least one year of experience with data analysis software
• Clear written and spoken communication skills

The position is based at our offices on Bellows Street, with the option of working from home two days a week. Applications must be received by April 25.`},
{h:"Lettre de candidature",t:`Selma Hartigan
18 Brook Terrace, Halston
April 20

Dear Hiring Manager,

I am writing to apply for the position of Data Analyst advertised on your website.

I graduated two years ago with a degree in mathematics from Fernhill University. Since then, I have worked as an assistant analyst at Lockridge Market Research, where I use data analysis software every day to study customer surveys. I also write a weekly summary of results for our clients.

As a daily tram passenger myself, I would very much like to use my skills to improve public transport in my home city. I have also given talks to groups of up to 50 people at industry events, and I enjoy explaining figures in simple terms.

I have attached my résumé and would be glad to discuss my application with you.

Sincerely,
Selma Hartigan`}],
 qs:[{q:"What is NOT listed as a responsibility of the job?",o:["Writing monthly reports","Speaking at public meetings","Studying passenger data","Training new drivers"],a:3,x:"Rapports mensuels, réunions publiques et analyse des données figurent dans « Responsibilities » ; la formation de conducteurs n'apparaît pas.",t:"Question NOT : « from time to time, at public meetings » est bien une des missions."},
     {q:"What is indicated about the position?",o:["It is a permanent job.","It can partly be done from home.","It is based at the main tram station.","It starts on April 25."],a:1,x:"« with the option of working from home two days a week » : télétravail possible deux jours par semaine.",t:"C'est un contrat de 12 mois, et le 25 avril est la date limite de candidature, pas le début du poste."},
     {q:"What is Ms. Hartigan's current job?",o:["She works for a market research company.","She teaches mathematics at a university.","She works for a transit authority.","She drives a tram in Halston."],a:0,x:"« I have worked as an assistant analyst at Lockridge Market Research » : une société d'études de marché.",t:"Elle prend le tram tous les jours comme passagère ; elle ne le conduit pas."},
     {q:"Which requirement does Ms. Hartigan's experience of giving talks most likely address?",o:["A degree in a related subject","Experience with analysis software","Communication skills","Knowledge of public transport"],a:2,x:"<b>Relier les deux documents :</b> l'offre exige « Clear written and spoken communication skills » ; ses exposés devant 50 personnes montrent qu'elle sait communiquer à l'oral.",t:"Sa connaissance du tram vient de ses trajets quotidiens et ne figure pas dans les exigences."},
     {q:"What is suggested about Ms. Hartigan's application?",o:["It was sent after the deadline.","It was most likely sent in time.","It was posted to Bellows Street.","It does not include a résumé."],a:1,x:"<b>Relier les deux documents :</b> la lettre est datée du 20 avril et les candidatures doivent arriver « by April 25 ».",t:"Elle précise « I have attached my résumé » : le CV est bien joint."}]},

{id:'p7-d29',p:7,d:2,th:'dining',docs:[
{h:"Publicité",t:`THE COPPER SPOON COOKING SCHOOL — Team Cooking Events

Looking for a fun way to bring your team together? At The Copper Spoon, groups of 8 to 20 people cook a three-course meal with one of our professional chefs, then sit down to enjoy it together.

Choose a menu:
• Italian Evening — $65 per person
• Flavors of Asia — $70 per person
• Vegetarian Garden — $60 per person

Events last three hours and can be held at lunchtime (11:30 a.m.) or in the evening (6:00 p.m.). All ingredients, aprons, and soft drinks are included. Groups of 15 or more receive a 10 percent discount.

Book online at least two weeks before your event.`},
{h:"Formulaire rempli",t:`THE COPPER SPOON — Group Booking Form

Company: Ardley Insurance Brokers
Contact name: Joanne Pyke
Phone: 555-0193
Preferred date: Thursday, May 22
Time: [ ] 11:30 a.m.   [X] 6:00 p.m.
Number of participants: 16
Menu: Flavors of Asia
Special requests: Two participants do not eat fish. One participant uses a wheelchair, so please let us know whether your kitchen is accessible.
How did you hear about us? A colleague recommended you.
Date submitted: May 2`},
{h:"E-mail de confirmation",t:`To: Joanne Pyke
From: Daniel Moretz, The Copper Spoon
Date: May 3
Subject: Your booking on May 22

Dear Ms. Pyke,

Thank you for choosing The Copper Spoon. I'm happy to confirm your event on Thursday, May 22, at 6:00 p.m.

Our chef will prepare a separate sauce without fish for the two guests you mentioned. Our kitchen is on the ground floor, and all of our cooking stations can be lowered, so your colleague will be able to take part fully.

Please note that we need the final number of participants five days before the event. A deposit of $200 is due by May 9 to secure your date.

We look forward to cooking with your team!

Daniel Moretz
Events Coordinator`}],
 qs:[{q:"What is included in the price of an event?",o:["Wine with the meal","A printed recipe book","Transportation to the school","Aprons for participants"],a:3,x:"« All ingredients, aprons, and soft drinks are included » : les tabliers sont compris.",t:"Seules les boissons sans alcool (« soft drinks ») sont comprises, pas le vin."},
     {q:"What does Ms. Pyke ask about?",o:["Whether the event can start at lunchtime","Whether drinks are included in the price","Whether a guest in a wheelchair can take part","Whether vegetarian dishes can be served"],a:2,x:"« One participant uses a wheelchair, so please let us know whether your kitchen is accessible » : elle demande si la cuisine est accessible.",t:"Elle a coché 18 h, pas le déjeuner ; et sa demande sur le poisson ne concerne pas un menu végétarien."},
     {q:"How much will Ardley Insurance Brokers most likely pay per person?",o:["$60","$63","$65","$70"],a:1,x:"<b>Relier les documents :</b> menu « Flavors of Asia » à 70 $ (publicité) pour 16 personnes (formulaire) ; 15 personnes ou plus = 10 % de réduction, donc 63 $.",t:"70 $ est le prix sans la réduction de groupe : 16 participants, c'est plus que 15."},
     {q:"What can be inferred about the Flavors of Asia menu?",o:["It normally includes a sauce made with fish.","It is the least expensive of the menus.","It is served only in the evening.","It was added to the school's menus this year."],a:0,x:"<b>Relier les documents :</b> deux invités ne mangent pas de poisson et le chef préparera « a separate sauce without fish » : la sauce habituelle contient donc du poisson.",t:"Le moins cher est le menu végétarien (60 $) ; tous les menus sont proposés midi et soir."},
     {q:"By what date must the deposit be paid?",o:["May 2","May 17","May 22","May 9"],a:3,x:"« A deposit of $200 is due by May 9 ».",t:"Le 17 mai (cinq jours avant) est la date pour donner le nombre final de participants, pas pour l'acompte."}]},

{id:'p7-d30',p:7,d:3,th:'travel',docs:[
{h:"Avis aux clients",t:`WESTLINE RAILWAYS — Engineering Work, June 7–8

To allow track repairs between Corran and Fallbridge, no trains will run between these two stations on Saturday, June 7, and Sunday, June 8.

During the work:
• Replacement buses will run every 30 minutes between Corran and Fallbridge. The bus journey takes about 50 minutes, compared with 20 minutes by train.
• Bicycles cannot be carried on replacement buses.
• Trains between Fallbridge and Ostley will run as normal.

Tickets for travel on these dates will be accepted on the buses at no extra cost. Passengers who choose not to travel may request a full refund at any ticket office before June 30.

We apologize for any inconvenience.`},
{h:"E-mail",t:`To: Travel Desk, Harrow & Quill Consulting
From: Bridget Olsen
Date: June 2
Subject: Saturday trip to Ostley

Hi,

I'm going to Ostley on Saturday, June 7, for the Regional Planning Conference, which starts at 10:00 a.m. You booked me on the 8:05 a.m. train from Corran, which normally arrives in Ostley at 9:15.

I've just read that there is work on the line that weekend. As I understand it, I'll need to take a bus for part of the trip. Will I still arrive on time? If not, could you find me an earlier option? I'm also planning to bring my folding bicycle to get around Ostley.

Thanks,
Bridget`},
{h:"Réponse",t:`To: Bridget Olsen
From: Kwame Adjei, Travel Desk
Date: June 3
Subject: RE: Saturday trip to Ostley

Hi Bridget,

You're right: with the bus, your journey will take about half an hour longer, so you would reach Ostley at around 9:45. That's cutting it close, so I've changed your booking to the 7:05 a.m. bus from Corran station, which connects with an earlier train from Fallbridge. You should now arrive by 8:50.

Your new ticket has been sent to your phone. As for your bicycle, I'm afraid you'll need to leave it at home. The conference hotel lends free bikes to guests, though, and I've asked them to keep one for you.

Best,
Kwame`}],
 qs:[{q:"Why will no trains run between Corran and Fallbridge?",o:["A station is being rebuilt.","Repairs are being made to the track.","There are not enough train drivers.","A new line is being opened."],a:1,x:"« To allow track repairs between Corran and Fallbridge » : on répare la voie.",t:"Les gares ne sont pas en travaux : c'est la voie entre elles qui est réparée."},
     {q:"What is stated about tickets for June 7 and 8?",o:["They can be used on buses at no extra charge.","They must be exchanged before June 7.","They are cheaper than usual.","They are valid for Sunday only."],a:0,x:"« Tickets for travel on these dates will be accepted on the buses at no extra cost ».",t:"Le 30 juin est la date limite pour un remboursement, pas pour un échange de billet."},
     {q:"Why did Mr. Adjei change Ms. Olsen's booking?",o:["Her train was canceled completely.","Her first plan left too little time.","The conference start time was changed.","The bus would not stop at Corran station."],a:1,x:"<b>Relier les documents :</b> la conférence commence à 10 h (e-mail) ; avec le bus, qui ajoute environ 30 minutes (avis), elle arriverait vers 9 h 45 (réponse). C'est trop juste.",t:"Le train de Fallbridge à Ostley circule normalement : il n'est pas supprimé."},
     {q:"The phrase \"cutting it close\" in the reply is closest in meaning to",o:["reducing the cost","taking a shorter route","making a small error","leaving very little spare time"],a:3,x:"Arriver à 9 h 45 pour 10 h : « cutting it close » = avoir très peu de marge.",t:"« cutting » fait penser à couper un prix ou un trajet ; l'expression parle ici du temps qui reste."},
     {q:"Why can't Ms. Olsen take her bicycle?",o:["The conference hotel has no space to store bicycles.","Folding bicycles are never allowed on trains.","Bicycles are not allowed on the replacement buses.","Her new ticket does not include luggage."],a:2,x:"<b>Relier les documents :</b> son nouveau trajet commence par un bus, et l'avis précise « Bicycles cannot be carried on replacement buses ».",t:"L'hôtel prête au contraire des vélos ; rien n'interdit les vélos pliants dans les trains."}]},

{id:'p7-d31',p:7,d:4,th:'purchasing',docs:[
{h:"Annonce",t:`MEADOWBANK FARMERS' COOPERATIVE — Shared Equipment Rules

Members may rent the cooperative's machines at the daily rates below. Rates include basic maintenance; fuel is not included, and machines must be returned with a full tank.

Machine                 Daily rate
Compact tractor         $90
Large tractor           $160
Hay baler               $120
Grain trailer           $45

Bookings must be made at least three days in advance using the online form. During the busy harvest period (July 15 to September 15), each member may book a machine for a maximum of four days in a row. Members who cancel less than 24 hours before the start of a booking will be charged half of the first day's rate.

Machines are collected from and returned to the cooperative yard on Mill Lane.`},
{h:"Formulaire rempli",t:`MEADOWBANK FARMERS' COOPERATIVE — Equipment Booking

Member: Colin Barraclough, Hillside Farm
Member number: 0217
Phone: 555-0145
Payment: Monthly member account
Machine(s): Large tractor; Hay baler
Start date: Monday, August 4
End date: Friday, August 8 (5 days)
Collection time: 7:00 a.m.
Fields to be worked: North Meadow (hay) and Long Acre (plowing)
Notes: I will need the baler only for the first three days. My son, Aaron, will collect and return the machines.
Submitted: July 29`},
{h:"E-mail",t:`To: Colin Barraclough
From: Shona Pettigrew, Equipment Manager
Date: July 30
Subject: Your booking request

Dear Colin,

Thank you for your booking. Unfortunately, I can't accept it as it stands. As you know, we're in the harvest period, and the large tractor is in high demand. I have reserved it for you from Monday to Thursday, and another member has booked it from Friday.

The baler is confirmed for Monday to Wednesday, as you requested. If you need a tractor on Friday, the compact tractor is still free that day.

Please remind Aaron that the yard gate opens at 7:00 a.m. and that the machines must come back with full tanks.

Best regards,
Shona`}],
 qs:[{q:"What is included in the daily rental rates?",o:["Fuel","Basic maintenance","Delivery to farms","Insurance"],a:1,x:"« Rates include basic maintenance; fuel is not included » : l'entretien de base est compris.",t:"Le carburant n'est justement pas compris : les machines doivent revenir avec le plein."},
     {q:"Why was Mr. Barraclough's booking not accepted as submitted?",o:["It was made too late.","It included too many different machines.","It was sent in by his son.","It was longer than the rules allow."],a:3,x:"<b>Relier les documents :</b> en période de récolte, on ne peut pas réserver plus de quatre jours de suite (annonce) ; il a demandé le gros tracteur pour cinq jours (formulaire).",t:"Il a réservé le 29 juillet pour le 4 août : c'est bien plus de trois jours à l'avance."},
     {q:"How much will Mr. Barraclough most likely pay for the hay baler?",o:["$600","$480","$360","$120"],a:2,x:"<b>Relier les documents :</b> la presse est confirmée du lundi au mercredi, soit 3 jours à 120 $ = 360 $.",t:"600 $ correspondrait à cinq jours : il n'a besoin de la presse que les trois premiers jours."},
     {q:"The phrase \"as it stands\" in the e-mail is closest in meaning to",o:["in its present form","in a standing position","for a long time","at the same price"],a:0,x:"« I can't accept it as it stands » : je ne peux pas l'accepter telle qu'elle est.",t:"« stand » fait penser à « être debout » ; l'expression signifie « dans son état actuel »."},
     {q:"What does Ms. Pettigrew suggest?",o:["Collecting the machines earlier","Using a smaller tractor on Friday","Cancelling the baler booking","Renting a grain trailer as well"],a:1,x:"« If you need a tractor on Friday, the compact tractor is still free that day » : le petit tracteur pour le vendredi.",t:"La barrière ouvre à 7 h, l'heure qu'il a déjà choisie : elle ne propose pas de venir plus tôt."}]},

{id:'p7-d32',p:7,d:3,th:'hr',docs:[
{h:"Avis interne",t:`COMMUNITY VOLUNTEERING DAYS — Talbridge Software

From this year, every permanent employee may take one paid day each year to volunteer for a registered charity or community group. Part-time employees may take half a day.

How it works:
1. Choose an organization and a date. The day must be taken between February 1 and November 30.
2. Fill out the Volunteering Day Request Form on the HR page at least two weeks before the date.
3. Ask your manager to approve the form.
4. After the day, send HR a short note signed by the organization to confirm that you took part.

Employees who volunteer in teams of five or more can ask HR to arrange transportation.

Questions? Contact Linnea Berg in Human Resources.`},
{h:"Formulaire rempli",t:`TALBRIDGE SOFTWARE — Volunteering Day Request Form

Name: Jonah Pellow
Department: Customer Support
Manager: Joan Varley
Employment: [X] Permanent, full-time   [ ] Part-time
Organization: Hollins Park Trust
Activity: Planting young trees and clearing paths in Hollins Park
Date requested: Friday, October 17
Hours requested: Full day
Other employees taking part: Mia Grove, Arjun Bhatt, Leah Mount, Carl Dessen
Transportation needed: [X] Yes   [ ] No
Manager approval: ______________
Date submitted: October 1`},
{h:"Réponse par e-mail",t:`To: Jonah Pellow
From: Linnea Berg, Human Resources
Date: October 2
Subject: RE: Volunteering day request

Dear Jonah,

Thank you for your request. It's great to see a group from Customer Support taking part.

Your form arrived in good time, but it has not yet been approved by your manager. Please ask Ms. Varley to sign it and return it to me by October 8. Once I receive it, I will book a minibus for your group. The park trust has told me that volunteers should arrive by 8:30 a.m. and wear boots and old clothes.

Don't forget that each of you will need to send me the signed note from the park trust afterward.

Best wishes,
Linnea Berg`}],
 qs:[{q:"What is the purpose of the notice?",o:["To introduce a new employee benefit","To ask staff to donate money","To announce a charity event on a single date","To explain new rules for part-time staff"],a:0,x:"« From this year, every permanent employee may take one paid day » : un nouvel avantage pour le personnel.",t:"Chacun choisit sa date et son association : ce n'est pas un événement unique."},
     {q:"What must employees do after their volunteering day?",o:["Write a report for their manager","Provide confirmation from the organization","Return the minibus keys to HR","Fill out a second request form"],a:1,x:"« send HR a short note signed by the organization to confirm that you took part » : une attestation de l'association.",t:"L'accord du responsable se demande avant la journée, pas après."},
     {q:"Why will Ms. Berg book transportation for Mr. Pellow's group?",o:["The park is far from the office.","Ms. Varley requested it.","There are five people in the group.","Volunteers must arrive by 8:30 a.m."],a:2,x:"<b>Relier les documents :</b> le transport est prévu pour les équipes « of five or more » (avis) ; le formulaire cite M. Pellow et quatre collègues, soit cinq personnes.",t:"L'heure d'arrivée est une consigne de l'association du parc, pas la raison du minibus."},
     {q:"What is missing from Mr. Pellow's form?",o:["The name of the organization","A list of other volunteers","The date of the activity","His manager's signature"],a:3,x:"La ligne « Manager approval » est vide, et Mme Berg écrit « it has not yet been approved by your manager ».",t:"Les autres participants sont bien listés sur le formulaire."},
     {q:"What is indicated about Mr. Pellow's request?",o:["It is for a half day only.","It was submitted too late.","It is for a weekend day.","It was sent early enough."],a:3,x:"<b>Relier les documents :</b> il faut envoyer le formulaire au moins deux semaines avant ; envoyé le 1er octobre pour le 17 octobre, il est dans les temps, comme le confirme « Your form arrived in good time ».",t:"Il est employé à temps plein : la demi-journée concerne le temps partiel ; et le 17 octobre est un vendredi."}]},

{id:'p7-d33',p:7,d:3,th:'marketing',docs:[
{h:"Communiqué de presse",t:`FOR IMMEDIATE RELEASE
Contact: Petra Lowell, Wavecrest Radio

Wavecrest Radio Launches "Main Street Stories"

KIRKHAM, January 13 — Local station Wavecrest Radio 98.4 will launch a new weekly radio program and podcast, "Main Street Stories," on February 6. Each 30-minute episode will feature an interview with the owner of a small business in the Kirkham area, who will talk about how they started, the difficulties they faced, and their advice for others.

The program will be broadcast every Thursday at 7:00 p.m. and will be available online the following morning.

Wavecrest is now inviting business owners to take part. Businesses must have been operating for at least two years and must be located within the station's broadcast area. Interested owners should send a short description of their business to the station by January 31.`},
{h:"E-mail",t:`To: Main Street Stories, Wavecrest Radio
From: Lucas Penhale, Penhale Bicycle Repairs
Date: January 20
Subject: Main Street Stories

Hello,

I heard about your new program on the radio this morning and would love to take part. I opened Penhale Bicycle Repairs in a small garage on Corder Street three years ago. Last spring, we moved to a larger shop on Kirkham High Street, and we now employ four mechanics.

Starting a business without any loans was a challenge, and I think other people could learn from my experience. I am available most weekday mornings, but Saturdays are our busiest day, so I couldn't come in then.

Best regards,
Lucas Penhale`},
{h:"Réponse",t:`To: Lucas Penhale
From: Petra Lowell, Producer, Main Street Stories
Date: January 27
Subject: RE: Main Street Stories

Dear Mr. Penhale,

Thank you for your interest in "Main Street Stories." Our team enjoyed reading about your business, and we would like to invite you to record an interview for the program.

Recordings take place at our studio at 15 Carlow Road and last about an hour. Would Tuesday, February 11, at 10:00 a.m. suit you? Your episode would then be broadcast on Thursday, February 20.

Before the recording, could you also send us two or three photos of your shop? We will use them on our website to promote your episode.

Kind regards,
Petra Lowell`}],
 qs:[{q:"What is the main purpose of the press release?",o:["To announce a new program and invite participants","To advertise a course for business owners","To report the opening of a radio station","To ask listeners to vote for a local business"],a:0,x:"Le communiqué annonce l'émission « Main Street Stories » et précise « Wavecrest is now inviting business owners to take part ».",t:"La station existe déjà (« Local station Wavecrest Radio ») : c'est l'émission qui est nouvelle."},
     {q:"Why is Mr. Penhale's business eligible for the program?",o:["It employs four mechanics.","It was started without any bank loans.","It has been open for three years.","It is open on Saturdays."],a:2,x:"<b>Relier les documents :</b> il faut au moins deux ans d'activité (communiqué) ; l'atelier a ouvert « three years ago » (e-mail).",t:"Le nombre de mécaniciens et l'absence de prêt sont des détails de son histoire, pas des conditions de participation."},
     {q:"What is indicated about Penhale Bicycle Repairs?",o:["It is closed on Saturdays.","It moved to a larger shop last year.","It first opened on Kirkham High Street.","It mainly sells new bicycles."],a:1,x:"« Last spring, we moved to a larger shop » : un local plus grand depuis le printemps dernier.",t:"L'atelier a d'abord ouvert dans un garage de Corder Street ; et le samedi est son jour le plus chargé, donc il est ouvert."},
     {q:"When will Mr. Penhale's episode most likely be available online?",o:["February 6","February 11","February 20","February 21"],a:3,x:"<b>Relier les documents :</b> diffusion le jeudi 20 février (réponse) et mise en ligne « the following morning » (communiqué), donc le 21 février.",t:"Le 20 février est la diffusion à la radio ; l'épisode n'est en ligne que le lendemain matin."},
     {q:"What does Ms. Lowell ask Mr. Penhale to provide?",o:["Some photographs of his shop","A list of interview questions","A short description of his business","Details about his employees"],a:0,x:"« could you also send us two or three photos of your shop? » : des photos de l'atelier.",t:"La description de l'entreprise a déjà été envoyée avec son e-mail ; elle n'est plus demandée."}]},

{id:'p7-d34',p:7,d:4,th:'property',docs:[
{h:"Programme",t:`ELDON PARK COMMUNITY SPORTS CENTER — Construction Schedule
Main contractor: Dunbar & Finch Builders

Phase 1   Site preparation and foundations    March 3 – April 25
Phase 2   Steel frame and roof                April 28 – June 20
Phase 3   Walls, windows, and doors           June 23 – August 15
Phase 4   Electrical work and plumbing        August 18 – September 26
Phase 5   Interior finishing and equipment    September 29 – November 7

Opening to the public: Saturday, November 22

Work takes place Monday to Friday, 7:00 a.m. to 4:30 p.m. Deliveries to the site use the entrance on Grove Street. The footpath along Eldon Road will remain open throughout the project.`},
{h:"Article",t:`Sports Center Project Falls Behind Schedule

ELDON PARK (June 30) — Work on the new Eldon Park Community Sports Center is running about three weeks late, according to the city's project manager, Hugo Stenmark.

The steel frame was completed on time, but heavy rain in May delayed the roof by almost a month. "The roof had to be finished before work on the walls could begin, so everything after it has moved back," Mr. Stenmark explained.

He said the contractor plans to add Saturday shifts during the summer to make up for lost time. He expects the building to be finished in time for the planned opening, but he admitted that some of the sports equipment might arrive a week or two later than hoped. Residents have been told that Saturday work will not start before 8:00 a.m.`},
{h:"E-mail",t:`To: Hugo Stenmark
From: Dana Dunbar, Dunbar & Finch Builders
Date: July 7
Subject: Updated schedule

Hugo,

Good news: thanks to the Saturday shifts, we have already recovered one of the three weeks. The window supplier has also agreed to deliver a week earlier than planned, so I now expect Phase 3 to finish on August 22.

The equipment company, however, has told us that the panels for the climbing wall will not be ready until November 14, a week after the end of our schedule. I suggest that we keep the opening date and ask them to install the wall during the week before the opening.

Let me know what you think.

Dana`}],
 qs:[{q:"According to the schedule, when was the electrical work originally planned to begin?",o:["April 28","June 23","August 18","September 29"],a:2,x:"« Phase 4 Electrical work and plumbing — August 18 – September 26 ».",t:"Le 23 juin est le début de la phase 3 (murs, fenêtres, portes)."},
     {q:"What caused the delay?",o:["The steel frame was delivered late.","The windows were the wrong size.","The contractor did not have enough workers.","Bad weather affected work on the roof."],a:3,x:"« heavy rain in May delayed the roof by almost a month » : la pluie a retardé la toiture.",t:"L'article précise que la structure en acier a été terminée à temps (« completed on time »)."},
     {q:"What is true about the Saturday shifts?",o:["They are a change from the original work days.","They will begin at 7:00 a.m.","They were planned from the start of the project.","They will continue until November."],a:0,x:"<b>Relier les documents :</b> le planning prévoit le travail « Monday to Friday » ; l'article annonce l'ajout d'équipes le samedi : c'est un changement.",t:"Le samedi, le travail ne commencera pas avant 8 h ; 7 h est l'horaire de la semaine."},
     {q:"How far behind the original schedule is Phase 3 now expected to finish?",o:["It is on schedule.","One week","Two weeks","Three weeks"],a:1,x:"<b>Relier les documents :</b> la phase 3 devait finir le 15 août (planning) ; Mme Dunbar prévoit le 22 août (e-mail), soit une semaine de retard.",t:"Trois semaines, c'était le retard annoncé fin juin, avant les rattrapages."},
     {q:"What problem does Ms. Dunbar mention?",o:["The windows will arrive after August.","Saturday work is costing too much.","The opening date must be changed.","Some equipment will not be delivered on time."],a:3,x:"« the panels for the climbing wall will not be ready until November 14, a week after the end of our schedule » : une partie de l'équipement (le mur d'escalade) arrivera en retard.",t:"Elle propose au contraire de garder la date d'ouverture (« keep the opening date »)."}]},

{id:'p7-d35',p:7,d:2,th:'customer',docs:[
{h:"Page web",t:`TRAVELSTONE LUGGAGE — Repairs and Warranty

All Travelstone suitcases come with a five-year warranty against faults in materials and workmanship. During this period, we will repair or replace faulty wheels, handles, zippers, and locks free of charge.

The warranty does not cover damage caused by airlines, normal wear such as scratches, or bags that have been used for purposes other than travel. For damage caused by an airline, please contact the airline directly.

Repairs that are not covered by the warranty are charged at a flat rate of $35 per item, plus the cost of any parts.

To request a repair, complete the online form and attach a photo of the problem and proof of purchase. Most repairs are completed within ten working days.`},
{h:"Formulaire rempli",t:`TRAVELSTONE LUGGAGE — Repair Request

Name: Ingrid Saarinen
Product: Travelstone Voyager, medium suitcase
Date of purchase: June 2023 (receipt attached)
Description of problem: One of the wheels has come off. It happened while I was pulling the case along the street on my way home from the station. The suitcase has been used for only about ten trips.
Photo attached: [X] Yes
Return address: 27 Kellett Road, Ashmere
Date submitted: November 10, 2026`},
{h:"E-mail",t:`To: Ingrid Saarinen
From: Travelstone Customer Care
Date: November 12
Subject: Your repair request (ref. TS-55810)

Dear Ms. Saarinen,

Thank you for your request and for the clear photo. We are sorry that your suitcase has let you down.

Good news: the repair is covered by your warranty. A prepaid shipping label is attached to this e-mail. Please print it, attach it to the suitcase, and drop the suitcase off at any Parcelpoint location. Once we receive it, our team will replace both wheels on that side so that they match.

You can follow the progress of your repair on our website using the reference number above.

Kind regards,
Mateo Quiroga
Customer Care`}],
 qs:[{q:"What is covered by the warranty?",o:["Damage caused by an airline during a flight","Scratches from normal use","Faulty parts such as wheels","Bags used for sports"],a:2,x:"« we will repair or replace faulty wheels, handles, zippers, and locks free of charge ».",t:"Les dégâts causés par les compagnies aériennes et les rayures sont justement exclus."},
     {q:"What must customers include with a repair request?",o:["A copy of their flight ticket","A photo and proof of purchase","A payment of $35","The suitcase's original box"],a:1,x:"« attach a photo of the problem and proof of purchase » : une photo et une preuve d'achat.",t:"Les 35 $ concernent seulement les réparations non couvertes par la garantie."},
     {q:"Why is Ms. Saarinen's repair free?",o:["Her suitcase is less than five years old.","An airline damaged her suitcase.","She has made only ten trips with it.","She paid for a special service."],a:0,x:"<b>Relier les documents :</b> la garantie dure cinq ans (page web) ; la valise a été achetée en juin 2023 et la demande date de novembre 2026 (formulaire) : elle est encore garantie.",t:"Le nombre de voyages n'est pas une condition de la garantie ; et la roue s'est détachée dans la rue, pas en avion."},
     {q:"What is Ms. Saarinen asked to do?",o:["Send a second photo of the wheel","Pay a small shipping charge","Bring the suitcase to a Travelstone store","Leave the suitcase at a drop-off point"],a:3,x:"« drop the suitcase off at any Parcelpoint location » : la déposer dans un point relais, avec l'étiquette prépayée.",t:"L'étiquette est « prepaid » : elle n'a rien à payer pour l'envoi."},
     {q:"What will the repair team most likely do?",o:["Replace the whole suitcase","Replace two wheels","Refund the purchase price","Return the suitcase within five days"],a:1,x:"« our team will replace both wheels on that side so that they match » : les deux roues de ce côté.",t:"La plupart des réparations prennent « ten working days », pas cinq jours."}]},

{id:'p7-d36',p:7,d:4,th:'events',docs:[
{h:"Fiche d'information",t:`TIDEMARK EVENT HIRE — Equipment Rental Rates (per day)

Wireless microphone .......................... $20
Speaker set (two speakers and stands) ........ $85
Projector with screen ........................ $110
LED stage lighting kit ....................... $140

• A technician can be booked to set up and operate equipment at $45 per hour (minimum three hours).
• Delivery and collection within the city: $60. Customers may also collect equipment from our warehouse at no charge.
• Rentals of three days or more receive a 15 percent discount on equipment (not on technician or delivery costs).
• Equipment damaged by the customer will be repaired at the customer's expense.

To place an order, send us an e-mail with your dates and requirements.`},
{h:"E-mail de commande",t:`To: Orders, Tidemark Event Hire
From: Felipe Moraes, Dovecote Events
Date: September 2
Subject: Order for September 18

Hello,

We are organizing a product launch for a client at the Mosswood Gallery on Thursday, September 18, from 6:00 to 9:00 p.m. We would like to rent the following for that one day:

• 2 wireless microphones
• 1 speaker set
• 1 projector with screen

We will need a technician from 5:00 p.m., when the setup begins, until the end of the event. Please deliver the equipment to the gallery by 4:00 p.m. and collect it the next morning.

Thank you,
Felipe Moraes
Dovecote Events`},
{h:"Facture",t:`TIDEMARK EVENT HIRE — Invoice No. 3381
Customer: Dovecote Events (Felipe Moraes)
Event date: September 18
Venue: Mosswood Gallery

Wireless microphones (2 × $20) .............. $40
Speaker set ................................. $85
Projector with screen ....................... $110
LED stage lighting kit ...................... $140
Technician (4 hours × $45) .................. $180
Delivery and collection ..................... $60
TOTAL ....................................... $615

Payment is due within 14 days of the event. Thank you for your business. Please contact our accounts team with any questions about this invoice.`}],
 qs:[{q:"What is indicated about the equipment rentals?",o:["They include free delivery.","They must be collected from the warehouse.","They always require a technician.","They are cheaper for longer periods."],a:3,x:"« Rentals of three days or more receive a 15 percent discount » : plus la location est longue, moins elle coûte.",t:"La livraison coûte 60 $ ; elle est gratuite seulement si on vient chercher le matériel soi-même."},
     {q:"How many hours of technician time does Mr. Moraes request?",o:["Three","Five","Four","Nine"],a:2,x:"Il demande un technicien « from 5:00 p.m. … until the end of the event », qui finit à 21 h : de 17 h à 21 h, soit quatre heures.",t:"Trois heures, c'est le minimum de la fiche ; l'événement dure trois heures, mais le technicien commence une heure avant."},
     {q:"Why did Mr. Moraes most likely not receive a discount?",o:["The rental lasted only one day.","He ordered too few items.","He did not pick up the equipment.","His order was placed too late."],a:0,x:"<b>Relier les documents :</b> la réduction est réservée aux locations de trois jours ou plus (fiche) ; il loue « for that one day » (e-mail).",t:"Venir chercher le matériel évite les frais de livraison, mais ne donne pas de réduction."},
     {q:"What mistake was made on the invoice?",o:["The technician's hours are wrong.","The delivery charge is higher than the listed rate.","The microphone price is incorrect.","It includes equipment he did not order."],a:3,x:"<b>Relier les documents :</b> la facture compte un « LED stage lighting kit » à 140 $, absent de la liste de l'e-mail de commande.",t:"Quatre heures de technicien correspondent bien à la demande (de 17 h à 21 h)."},
     {q:"What should the correct total be?",o:["$415","$475","$535","$615"],a:1,x:"<b>Relier les documents :</b> 615 $ − 140 $ (éclairage non commandé) = 475 $ (40 + 85 + 110 + 180 + 60).",t:"415 $ oublie la livraison, qui a bien été demandée."}]},

{id:'p7-d37',p:7,d:3,th:'environment',docs:[
{h:"Note interne",t:`MEMO
To: All staff, Wrenfield Plant Research Institute
From: Jakob Esterhaus, Facilities Director
Date: November 20
Subject: Energy-saving measures this winter

To reduce our heating costs, the main building will be closed every Friday from December 5 to February 27. Staff should work from home on those days.

The following exceptions apply:
• The greenhouses and the seed storage rooms will continue to be heated as usual, as our research depends on them.
• Researchers who need to use laboratory equipment on a Friday may request access from Facilities at least five working days in advance. A maximum of ten people can be admitted each Friday, and only the east entrance will be open.

From Monday to Thursday, office heating will be set to 19°C. Staff are encouraged to dress warmly.

Thank you for your support.
Jakob Esterhaus`},
{h:"E-mail",t:`To: Facilities
From: Mira Castellane, Soil Science Group
Date: December 8
Subject: Access on Friday, December 12

Hello,

I need to use the laboratory's freeze dryer on Friday, December 12. My soil samples were collected last week and must be processed within ten days, so the work can't wait until Monday.

Two colleagues from my group, Tobias Henning and Asha Muir, will also need to come in that day to help me. We expect to work from 9:00 a.m. to 3:00 p.m.

Please let me know if this is possible.

Best regards,
Mira Castellane`},
{h:"Réponse",t:`To: Mira Castellane
From: Sven Talley, Facilities
Date: December 9
Subject: RE: Access on Friday, December 12

Dear Ms. Castellane,

Normally we cannot accept requests made at such short notice. However, since your samples cannot wait, and only four people have registered for that Friday so far, we are happy to make an exception this time.

The access cards for you and your two colleagues will work from 8:30 a.m. to 4:00 p.m. Please remember to use the east entrance, as the main doors will be locked.

For future Fridays, please send your requests earlier.

Regards,
Sven Talley
Facilities Office`}],
 qs:[{q:"Why will the main building be closed on Fridays?",o:["To allow repairs to the heating system","To lower its energy costs","To give staff an extra day off","To protect the greenhouses"],a:1,x:"« To reduce our heating costs » : réduire les frais de chauffage.",t:"Le personnel travaille de chez lui ce jour-là : ce n'est pas un jour de congé."},
     {q:"What is indicated about the greenhouses?",o:["They will be closed from December 5.","They are kept at 19°C.","They are reached through the east entrance.","They will be heated as usual."],a:3,x:"« The greenhouses and the seed storage rooms will continue to be heated as usual ».",t:"19 °C est la température des bureaux du lundi au jeudi, pas celle des serres."},
     {q:"Why was Ms. Castellane's request unusual?",o:["It was sent later than the rules allow.","It was for a group of more than ten people.","It asked for access on a Saturday.","It did not explain why access was needed."],a:0,x:"<b>Relier les documents :</b> il faut prévenir cinq jours ouvrés à l'avance (note) ; elle écrit le lundi 8 décembre pour le vendredi 12, soit quatre jours ouvrés seulement (e-mail).",t:"Son groupe compte trois personnes, bien en dessous de la limite de dix."},
     {q:"How many people will most likely be admitted on December 12?",o:["Three","Four","Seven","Ten"],a:2,x:"<b>Relier les documents :</b> quatre personnes déjà inscrites (réponse) + Mme Castellane et ses deux collègues (e-mail) = sept.",t:"Dix est le maximum autorisé, pas le nombre réel de personnes ; quatre ne compte pas son groupe."},
     {q:"The phrase \"short notice\" in the reply is closest in meaning to",o:["a brief message","little warning time","a small sign","a quick look"],a:1,x:"« at such short notice » : en prévenant si peu de temps à l'avance.",t:"« notice » peut désigner un avis écrit ou un panneau, mais l'expression parle ici d'un délai de prévenance."}]},

{id:'p7-d38',p:7,d:5,th:'banking',docs:[
{h:"Fiche d'information",t:`ORMSBY BANK — Business Current Accounts

                       Essential       Growth                     Premier
Monthly fee            $0              $12                        $30
Free transactions*     20 per month    100 per month              Unlimited
Extra transactions     $0.50 each      $0.30 each                 —
Cash deposits          $1 per $100     Free up to $2,000/month    Free
Personal adviser       No              No                         Yes

* Transactions include card payments received, transfers, and checks.

All accounts include online and mobile banking. Customers can change plans once every six months at no cost. New business customers who open an account before June 30 pay no monthly fee for the first three months.`},
{h:"E-mail",t:`To: Business Team, Ormsby Bank
From: Grace Tamura, Tamura Flowers
Date: May 14
Subject: Choosing an account

Hello,

I am opening a second flower shop and would like a separate business account for it. Based on my first shop, I expect about 80 transactions a month, mostly card payments. We also deposit around $1,500 in cash each month from customers who prefer to pay that way.

I would like to keep my costs low, but I don't want to pay large charges for extra transactions. I don't need a personal adviser.

Which account would you recommend?

Thank you,
Grace Tamura`},
{h:"Réponse",t:`To: Grace Tamura
From: Imran Dalal, Ormsby Bank
Date: May 15
Subject: RE: Choosing an account

Dear Ms. Tamura,

Thank you for your message. Based on the figures you gave, I would recommend our Growth account. With the Essential account, your extra transactions and cash deposits would cost you much more than the Growth account's monthly fee.

Please note that our introductory offer is for new business customers only, so it would not apply in your case, as your first shop already banks with us. If your business grows beyond the Growth limits, you can move to Premier at no cost, although plan changes are limited to one every six months.

I can open the account at our Linden Square branch at a time that suits you.

Best regards,
Imran Dalal
Business Banking Adviser`}],
 qs:[{q:"What is indicated about all Ormsby Bank business accounts?",o:["They include a personal adviser.","They have no monthly fee.","They offer mobile banking.","They allow unlimited transactions."],a:2,x:"« All accounts include online and mobile banking ».",t:"Le conseiller personnel n'existe qu'avec Premier ; seul Essential est sans frais mensuels."},
     {q:"Why does Ms. Tamura write to the bank?",o:["To complain about a fee","To ask for advice on an account","To close her first account","To request a loan for a new shop"],a:1,x:"« Which account would you recommend? » : elle demande un conseil.",t:"Elle ouvre un deuxième magasin, mais ne demande pas de prêt."},
     {q:"Based on Ms. Tamura's estimates, how much would the Essential account cost her each month?",o:["$15","$30","$40","$45"],a:3,x:"<b>Relier les documents :</b> 80 − 20 = 60 opérations en plus × 0,50 $ = 30 $ ; dépôts en espèces : 1 500 $ → 15 × 1 $ = 15 $. Total : 45 $.",t:"30 $ oublie les dépôts en espèces et 15 $ oublie les opérations supplémentaires : il faut additionner les deux."},
     {q:"Why will Ms. Tamura not receive the introductory offer?",o:["She already has an account with the bank.","Her account will be opened after June 30.","The offer is for Premier accounts only.","She does not want a personal adviser."],a:0,x:"« it would not apply in your case, as your first shop already banks with us » : elle est déjà cliente.",t:"Elle écrit le 14 mai, donc avant le 30 juin : la date n'est pas le problème."},
     {q:"What does Mr. Dalal say about changing plans?",o:["It requires a fee of $12.","It must be done at a branch.","It is free but limited in frequency.","It is impossible during the first year."],a:2,x:"« you can move to Premier at no cost, although plan changes are limited to one every six months » : gratuit, mais pas plus d'une fois tous les six mois.",t:"12 $ est l'abonnement mensuel de Growth, pas le prix d'un changement d'offre."}]}
);

/* Pièges principaux (code du distracteur le plus attirant) */
BANK.traps = BANK.traps || {};
Object.assign(BANK.traps, {
  'p7-d01#0': 'detail', 'p7-d01#1': 'detail',
  'p7-d02#0': 'detail', 'p7-d02#1': 'detail',
  'p7-d03#0': 'detail', 'p7-d03#1': 'detail',
  'p7-d04#0': 'infer', 'p7-d04#1': 'detail', 'p7-d04#2': 'lexique',
  'p7-d05#0': 'detail', 'p7-d05#1': 'detail', 'p7-d05#2': 'lexique', 'p7-d05#3': 'detail',
  'p7-d06#0': 'detail', 'p7-d06#1': 'infer', 'p7-d06#2': 'lexique',
  'p7-d07#0': 'infer', 'p7-d07#1': 'detail', 'p7-d07#2': 'infer', 'p7-d07#3': 'detail',
  'p7-d08#0': 'detail', 'p7-d08#1': 'detail',
  'p7-d09#0': 'detail', 'p7-d09#1': 'infer', 'p7-d09#2': 'infer',
  'p7-d10#0': 'infer', 'p7-d10#1': 'detail', 'p7-d10#2': 'logique',
  'p7-d11#0': 'infer', 'p7-d11#1': 'negation', 'p7-d11#2': 'lexique', 'p7-d11#3': 'logique',
  'p7-d12#0': 'infer', 'p7-d12#1': 'detail', 'p7-d12#2': 'negation',
  'p7-d13#0': 'infer', 'p7-d13#1': 'lexique', 'p7-d13#2': 'lexique', 'p7-d13#3': 'logique',
  'p7-d14#0': 'detail', 'p7-d14#1': 'infer', 'p7-d14#2': 'chiffre',
  'p7-d15#0': 'infer', 'p7-d15#1': 'lexique',
  'p7-d16#0': 'negation', 'p7-d16#1': 'detail', 'p7-d16#2': 'chiffre', 'p7-d16#3': 'logique',
  'p7-d17#0': 'chiffre', 'p7-d17#1': 'chiffre', 'p7-d17#2': 'infer',
  'p7-d18#0': 'detail', 'p7-d18#1': 'lexique', 'p7-d18#2': 'infer',
  'p7-d19#0': 'detail', 'p7-d19#1': 'lexique',
  'p7-d20#0': 'detail', 'p7-d20#1': 'lexique', 'p7-d20#2': 'detail', 'p7-d20#3': 'negation',
  'p7-d21#0': 'detail', 'p7-d21#1': 'detail', 'p7-d21#2': 'multi', 'p7-d21#3': 'detail', 'p7-d21#4': 'detail',
  'p7-d22#0': 'detail', 'p7-d22#1': 'lexique', 'p7-d22#2': 'chiffre', 'p7-d22#3': 'multi', 'p7-d22#4': 'lexique',
  'p7-d23#0': 'infer', 'p7-d23#1': 'chiffre', 'p7-d23#2': 'detail', 'p7-d23#3': 'multi', 'p7-d23#4': 'multi',
  'p7-d24#0': 'infer', 'p7-d24#1': 'detail', 'p7-d24#2': 'detail', 'p7-d24#3': 'multi', 'p7-d24#4': 'multi',
  'p7-d25#0': 'detail', 'p7-d25#1': 'detail', 'p7-d25#2': 'multi', 'p7-d25#3': 'lexique', 'p7-d25#4': 'detail',
  'p7-d26#0': 'detail', 'p7-d26#1': 'chiffre', 'p7-d26#2': 'multi', 'p7-d26#3': 'detail', 'p7-d26#4': 'detail',
  'p7-d27#0': 'infer', 'p7-d27#1': 'detail', 'p7-d27#2': 'detail', 'p7-d27#3': 'multi', 'p7-d27#4': 'infer',
  'p7-d28#0': 'negation', 'p7-d28#1': 'detail', 'p7-d28#2': 'detail', 'p7-d28#3': 'multi', 'p7-d28#4': 'multi',
  'p7-d29#0': 'detail', 'p7-d29#1': 'detail', 'p7-d29#2': 'multi', 'p7-d29#3': 'multi', 'p7-d29#4': 'chiffre',
  'p7-d30#0': 'detail', 'p7-d30#1': 'chiffre', 'p7-d30#2': 'multi', 'p7-d30#3': 'lexique', 'p7-d30#4': 'multi',
  'p7-d31#0': 'detail', 'p7-d31#1': 'multi', 'p7-d31#2': 'multi', 'p7-d31#3': 'lexique', 'p7-d31#4': 'detail',
  'p7-d32#0': 'infer', 'p7-d32#1': 'detail', 'p7-d32#2': 'multi', 'p7-d32#3': 'detail', 'p7-d32#4': 'multi',
  'p7-d33#0': 'infer', 'p7-d33#1': 'multi', 'p7-d33#2': 'detail', 'p7-d33#3': 'multi', 'p7-d33#4': 'detail',
  'p7-d34#0': 'detail', 'p7-d34#1': 'detail', 'p7-d34#2': 'multi', 'p7-d34#3': 'multi', 'p7-d34#4': 'infer',
  'p7-d35#0': 'detail', 'p7-d35#1': 'detail', 'p7-d35#2': 'multi', 'p7-d35#3': 'detail', 'p7-d35#4': 'chiffre',
  'p7-d36#0': 'detail', 'p7-d36#1': 'chiffre', 'p7-d36#2': 'multi', 'p7-d36#3': 'multi', 'p7-d36#4': 'chiffre',
  'p7-d37#0': 'infer', 'p7-d37#1': 'detail', 'p7-d37#2': 'multi', 'p7-d37#3': 'multi', 'p7-d37#4': 'lexique',
  'p7-d38#0': 'detail', 'p7-d38#1': 'infer', 'p7-d38#2': 'multi', 'p7-d38#3': 'detail', 'p7-d38#4': 'chiffre'
});
