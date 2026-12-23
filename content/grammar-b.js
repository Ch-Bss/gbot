// Grammaire lot B : prépositions, connecteurs, formes des mots, déterminants, comparatifs, gérondif/infinitif, relatives, accords
(function(){
var n=0;
// positions de la bonne réponse, cycle équilibré
var POS=[2,0,3,1,3,1,0,2,1,3,2,0,0,2,1,3];
function Q(q,c,d,x){var p=POS[n++%16];var o=d.slice();o.splice(p,0,c);return {q:q,o:o,a:p,x:x};}
function G(id,cat,title,lvl,rule,ex,trap,qs,table){var g={id:id,cat:cat,title:title,lvl:lvl,rule:rule,ex:ex,trap:trap,qs:qs};if(table)g.table=table;BANK.grammar.push(g);}

/* ===== PRÉPOSITIONS ===== */
G("g:prep-temps-at-on-in","Prépositions","at / on / in pour le temps","A2",
"<b>at</b> + heure ou moment précis : <i>at 9 a.m., at noon, at the end of the month</i>.<br><b>on</b> + jour ou date : <i>on Monday, on May 3rd, on Friday morning</i>.<br><b>in</b> + mois, année, saison, partie de la journée : <i>in July, in 2026, in the morning</i>.",
[["The meeting starts at 9:30 a.m.","La réunion commence à 9 h 30."],["Our new branch opens on March 3rd.","Notre nouvelle agence ouvre le 3 mars."],["Sales usually rise in December.","Les ventes augmentent généralement en décembre."],["I will call you on Friday afternoon.","Je vous appellerai vendredi après-midi."]],
"On dit <i>in the morning</i> mais <i>on Monday morning</i> (dès qu'un jour est cité, on passe à <b>on</b>). Et on dit <i>at night</i>, <i>at the weekend</i> (GB) / <i>on the weekend</i> (US). Ne dites jamais <i>in Monday</i>.",
[Q("The meeting starts ______ 9:30 a.m.","at",["on","in","by"],"On utilise <b>at</b> devant une heure précise : <i>at 9:30 a.m.</i>"),
Q("Our new store will open ______ March.","in",["on","at","to"],"Devant un mois, on emploie <b>in</b> : <i>in March</i>."),
Q("The deadline for applications is ______ Friday.","on",["at","in","for"],"Devant un jour de la semaine, on emploie <b>on</b> : <i>on Friday</i>."),
Q("The training session will take place ______ the morning of June 12.","on",["in","at","by"],"Quand la matinée est rattachée à une date précise (<i>the morning of June 12</i>), on emploie <b>on</b>, comme pour <i>on Monday morning</i>."),
Q("Sales usually peak ______ the end of the year.","at",["in","on","by"],"<i>At the end of</i> est une expression figée : <b>at</b> the end of the year / month / week.")]);

G("g:prep-by-until","Prépositions","by / until (au plus tard / jusqu'à)","B1",
"<b>by</b> = <i>au plus tard</i> : une échéance pour une action ponctuelle (envoyer, finir, arriver).<br><b>until</b> (ou <i>till</i>) = <i>jusqu'à</i> : une situation qui dure sans interruption jusqu'à ce moment.<br>Test rapide : la phrase décrit-elle une durée (until) ou une date limite (by) ?",
[["Please submit your report by Friday.","Veuillez remettre votre rapport au plus tard vendredi."],["The office will be closed until Monday.","Le bureau sera fermé jusqu'à lundi."],["The sale continues until December 31.","Les soldes durent jusqu'au 31 décembre."],["The package should arrive by noon.","Le colis devrait arriver avant midi."]],
"En français, « jusqu'à » et « avant » se traduisent souvent mal. <i>by Friday</i> = avant vendredi (échéance) ; <i>until Friday</i> = tout le temps jusqu'à vendredi. Avec un verbe d'action ponctuelle (<i>submit, finish, deliver</i>), le TOEIC attend <b>by</b>.",
[Q("Please send the invoice ______ Friday.","by",["until","during","since"],"Envoyer est une action ponctuelle avec une date limite : <b>by</b> Friday."),
Q("The sale continues ______ December 31.","until",["by","in","at"],"Les soldes durent sans interruption jusqu'à cette date : <b>until</b>."),
Q("You must complete the online form ______ the end of the month.","by",["until","for","during"],"<i>Complete</i> est une action ponctuelle avec une échéance : <b>by</b> the end of the month."),
Q("Applications will continue to be accepted ______ 5 p.m. on March 15.","until",["by","for","in"],"L'acceptation des candidatures se poursuit sans interruption jusqu'à 17 h : <b>until</b>."),
Q("The office will stay closed ______ the new manager arrives.","until",["by","during","for"],"Devant une proposition (sujet + verbe) qui marque la fin d'une durée, on emploie <b>until</b>.")]);

G("g:prep-during-for-while","Prépositions","during / for / while","B1",
"<b>during</b> + nom : à quel moment, au cours de quoi (<i>during the meeting</i>).<br><b>for</b> + durée : combien de temps (<i>for two hours, for five years</i>).<br><b>while</b> + sujet + verbe (ou + -ing) : pendant que (<i>while we were waiting, while working</i>).",
[["The projector broke down during the presentation.","Le projecteur est tombé en panne pendant la présentation."],["She has worked here for five years.","Elle travaille ici depuis cinq ans."],["Please stay seated while the plane is taking off.","Veuillez rester assis pendant le décollage de l'avion."],["While waiting, you can read our brochure.","En attendant, vous pouvez lire notre brochure."]],
"Le français dit « pendant » pour les trois. Repère : un <b>nom</b> sans durée chiffrée → <i>during</i> ; une <b>durée chiffrée</b> → <i>for</i> ; un <b>verbe conjugué</b> après → <i>while</i>. On ne dit pas <i>during working</i> mais <i>while working</i>.",
[Q("The printer broke down ______ the meeting.","during",["while","for","since"],"Le mot <i>the meeting</i> est un nom : on emploie <b>during</b>."),
Q("He has managed the sales team ______ three years.","for",["during","while","since"],"<i>Three years</i> est une durée chiffrée : <b>for</b>."),
Q("Please turn off your phone ______ the plane is taking off.","while",["during","for","by"],"Après la conjonction il y a un sujet et un verbe (<i>the plane is taking off</i>) : <b>while</b>."),
Q("______ working abroad, she learned Spanish.","While",["During","For","Since"],"Devant une forme en -ing, on emploie <b>while</b> (<i>While working</i>) ; <i>during</i> exige un nom."),
Q("The software will be unavailable ______ two hours tonight.","for",["during","while","within"],"Une durée chiffrée (<i>two hours</i>) appelle <b>for</b>.")]);

G("g:prep-lieu-mouvement","Prépositions","Lieu et mouvement : at / in / on / to / into / across","B1",
"<b>at</b> : un point précis (<i>at the airport, at the reception desk</i>).<br><b>in</b> : à l'intérieur, ville, pays (<i>in the room, in Paris</i>).<br><b>on</b> : surface, étage, rue (<i>on the second floor, on Main Street</i>).<br><b>to</b> : direction (<i>go to the bank</i>) ; <b>into</b> : entrer dans ; <b>across / through / along</b> : traverser, passer par, longer ; <b>between</b> (deux repères) / <b>among</b> (plusieurs).",
[["The conference will be held at the Grand Hotel in Lyon.","La conférence se tiendra au Grand Hôtel, à Lyon."],["Our office is on the third floor.","Notre bureau est au troisième étage."],["A new bridge links the two districts across the river.","Un nouveau pont relie les deux quartiers de l'autre côté du fleuve."],["The bank is between the post office and the pharmacy.","La banque se trouve entre la poste et la pharmacie."]],
"« Au troisième étage » se dit <i>on the third floor</i>, pas <i>at</i> ni <i>in</i>. Après <i>enter</i>, <i>reach</i>, <i>approach</i>, pas de préposition : <i>enter the building</i>. Après <i>go</i>, <i>come</i>, <i>return</i>, on met <b>to</b> : <i>go to the airport</i> (mais <i>go home</i>, sans to).",
[Q("The conference will be held ______ the Grand Hotel in Lyon.","at",["on","to","into"],"Pour un lieu vu comme un point sur la carte (hôtel, aéroport, gare), on emploie <b>at</b>."),
Q("Our office is ______ the third floor.","on",["in","at","to"],"On emploie <b>on</b> pour un étage : <i>on the third floor</i>."),
Q("Visitors should go ______ the reception desk to collect a badge.","to",["at","in","on"],"Après un verbe de mouvement, la direction s'exprime avec <b>to</b>."),
Q("The bank is ______ the post office and the pharmacy.","between",["among","across","along"],"Deux repères précis : <b>between</b>. <i>Among</i> s'emploie avec un groupe de plusieurs éléments."),
Q("A footbridge was built ______ the river to link the two districts.","across",["among","between","through"],"Pour franchir un cours d'eau d'une rive à l'autre, on emploie <b>across</b>.")]);

G("g:prep-apres-adjectifs","Prépositions","Adjectifs + préposition (interested in, responsible for...)","B1",
"Beaucoup d'adjectifs sont suivis d'une préposition fixe à apprendre par cœur :<br><b>in</b> : interested in, involved in<br><b>for</b> : responsible for, eligible for, famous for, suitable for<br><b>of</b> : aware of, capable of, proud of, afraid of<br><b>with</b> : familiar with, satisfied with, pleased with<br><b>to</b> : similar to, committed to, related to<br><b>from</b> : different from.",
[["She is responsible for the monthly budget.","Elle est responsable du budget mensuel."],["We are interested in your proposal.","Votre proposition nous intéresse."],["Please be familiar with the safety rules.","Veuillez vous familiariser avec les consignes de sécurité."],["The firm is committed to reducing its emissions.","L'entreprise s'engage à réduire ses émissions."]],
"Ne calquez pas le français : <i>interested by</i>, <i>responsible of</i>, <i>different of</i> sont faux ; <i>different than</i> est à éviter (le TOEIC attend <i>different from</i>). Après <b>committed to</b>, <b>look forward to</b>, <b>used to</b>, le <i>to</i> est une préposition : le verbe suivant prend -ing.",
[Q("She is responsible ______ the monthly budget.","for",["of","in","on"],"On dit <i>responsible <b>for</b> something</i>."),
Q("We are very interested ______ your proposal.","in",["on","for","about"],"On dit <i>interested <b>in</b></i>, jamais <i>interested by</i> ni <i>interested for</i>."),
Q("New employees must be familiar ______ the safety rules.","with",["to","of","on"],"<i>Familiar <b>with</b></i> : être au courant, connaître."),
Q("The new model is similar ______ the previous one.","to",["with","as","than"],"<i>Similar <b>to</b></i>, et non <i>similar with</i>."),
Q("The firm is committed ______ reducing its carbon emissions.","to",["for","in","with"],"<i>Committed <b>to</b></i> + nom ou forme en -ing.")]);

G("g:prep-apres-verbes","Prépositions","Verbes + préposition (depend on, apply for...)","B1",
"Verbes à préposition fixe : <b>depend on, rely on</b> ; <b>apply for</b> (un poste) / <b>apply to</b> (une entreprise) ; <b>contribute to</b> ; <b>consist of</b> ; <b>participate in</b> ; <b>reply to</b> ; <b>wait for</b> ; <b>benefit from</b> ; <b>deal with</b>.<br>Verbes <b>sans</b> préposition : <i>discuss, mention, attend, reach, enter, contact, answer, join</i>.",
[["You can apply for the position online.","Vous pouvez postuler en ligne à ce poste."],["The success of the launch depends on the weather.","Le succès du lancement dépend de la météo."],["The team consists of six engineers.","L'équipe est composée de six ingénieurs."],["The committee will discuss the proposal next week.","Le comité examinera la proposition la semaine prochaine."]],
"Pièges : <i>discuss about</i>, <i>attend to a meeting</i>, <i>contact to someone</i>, <i>enter in</i> sont faux. On écrit <i>discuss the plan</i>, <i>attend the meeting</i>, <i>contact the manager</i>. À l'inverse, <i>wait for</i>, <i>look for</i> et <i>listen to</i> exigent leur préposition.",
[Q("You can apply ______ the position online.","for",["to","at","in"],"On postule <b>for</b> un poste : <i>apply for a job</i>."),
Q("The success of the launch depends ______ the weather.","on",["of","from","to"],"<i>Depend <b>on</b></i>. Jamais <i>depend of</i> (calque de « dépendre de »)."),
Q("Regular training contributes ______ better customer service.","to",["for","in","at"],"<i>Contribute <b>to</b></i> : contribuer à."),
Q("The project team consists ______ six engineers and two designers.","of",["in","from","with"],"<i>Consist <b>of</b></i> : être composé de."),
Q("The committee will ______ the proposal next week.","discuss",["discuss about","discuss on","discuss of"],"<i>Discuss</i> se construit directement avec son complément : pas de préposition.")]);

G("g:prep-apres-noms","Prépositions","Noms + préposition (increase in, demand for...)","B2",
"Certains noms exigent une préposition fixe :<br><b>increase / rise / decrease / drop in</b> + domaine ; <b>of</b> + chiffre (<i>an increase of 5 %</i>)<br><b>demand for, need for, reason for</b><br><b>access to, solution to, answer to, key to, invitation to</b><br><b>effect / impact / influence on</b><br><b>interest in, experience in</b> ; <b>difference between</b>.",
[["There has been a sharp increase in online orders.","Les commandes en ligne ont fortement augmenté."],["The demand for electric cars is growing.","La demande de voitures électriques augmente."],["Staff need access to the database.","Le personnel a besoin d'un accès à la base de données."],["The new law will have a major effect on small businesses.","La nouvelle loi aura un effet important sur les petites entreprises."]],
"Ne traduisez pas « une hausse de » par <i>increase of</i> quand ce qui suit est le domaine : <i>an increase <b>in</b> prices</i>. <b>Of</b> introduit le chiffre : <i>an increase <b>of</b> 5 %</i>. Après <i>demand</i>, c'est <b>for</b> ; après <i>access</i>, c'est <b>to</b>.",
[Q("There has been a sharp increase ______ online orders.","in",["of","on","for"],"On dit <i>an increase <b>in</b> + domaine</i> (orders, prices, sales)."),
Q("The demand ______ electric cars is growing every year.","for",["of","to","on"],"<i>Demand <b>for</b></i> + produit."),
Q("All employees need access ______ the customer database.","to",["of","for","at"],"<i>Access <b>to</b></i>, comme <i>solution to</i> et <i>answer to</i>."),
Q("The new law will have a major effect ______ small businesses.","on",["to","for","at"],"<i>Effect / impact / influence <b>on</b></i>."),
Q("The manager saw no reason ______ concern.","for",["of","in","about"],"<i>Reason <b>for</b></i> + nom : <i>no reason for concern</i>.")]);

G("g:prep-locutions","Prépositions","Locutions : due to, in spite of, on behalf of, prior to","B2",
"Ces locutions se comportent comme une préposition : un <b>nom</b> ou une forme en <b>-ing</b> suit, jamais un sujet + verbe.<br><b>Cause</b> : due to, owing to, because of, as a result of<br><b>Concession</b> : in spite of, despite, regardless of<br><b>Temps</b> : prior to, subsequent to, ahead of<br><b>Autres</b> : on behalf of, in charge of, according to, in addition to, instead of, in accordance with, in response to.",
[["The flight was delayed due to bad weather.","Le vol a été retardé à cause du mauvais temps."],["In spite of the high cost, the project was approved.","Malgré le coût élevé, le projet a été approuvé."],["I am writing on behalf of the CEO, who is traveling.","J'écris au nom du PDG, qui est en déplacement."],["Please arrive 30 minutes prior to the event.","Veuillez arriver 30 minutes avant l'événement."]],
"Ces locutions sont figées : <i>in spite <b>of</b></i> (pas <i>in spite</i> seul), <i>on behalf <b>of</b></i> (pas <i>in behalf to</i>), <i>prior <b>to</b></i> (pas <i>prior of</i>). Et elles n'introduisent pas une proposition : <i>despite the rain</i>, mais <i>although it rained</i>.",
[Q("The flight was delayed ______ bad weather.","due to",["despite","instead of","according to"],"Le mauvais temps est la cause du retard : <b>due to</b>."),
Q("______ the high cost, the project was approved.","In spite of",["Because of","Due to","According to"],"Le coût élevé n'a pas empêché l'approbation : il y a opposition, donc <b>in spite of</b>."),
Q("I am writing ______ the CEO, who is traveling this week.","on behalf of",["on behalf to","by behalf of","on behalf for"],"La locution est <b>on behalf of</b> : au nom de."),
Q("Please arrive at the venue at least 30 minutes ______ the start of the event.","prior to",["prior of","before to","prior at"],"<b>Prior to</b> signifie « avant » (registre formel) ; <i>before to</i> n'existe pas."),
Q("Mr. Lee is ______ the marketing department until a new director is hired.","in charge of",["in charge for","in charge to","in charges of"],"<i>In charge <b>of</b></i> : responsable de, à la tête de.")]);

/* ===== CONNECTEURS ===== */
G("g:conn-addition","Connecteurs","Addition : and, also, in addition, moreover","B1",
"<b>and, also, too, as well</b> : ajouts simples.<br><b>in addition, moreover, furthermore, besides</b> : en début de phrase, suivis d'une virgule, ils ajoutent une idée.<br><b>in addition to, as well as, besides</b> + nom ou -ing : en plus de.<br><i>Also</i> se place avant le verbe (ou après <i>be</i>) ; <i>too</i> et <i>as well</i> en fin de phrase.",
[["The hotel offers free Wi-Fi. In addition, guests can use the gym.","L'hôtel propose le Wi-Fi gratuit. De plus, les clients peuvent utiliser la salle de sport."],["The product is cheap; moreover, it is easy to use.","Le produit est bon marché ; de plus, il est facile à utiliser."],["In addition to the discount, customers receive a free gift.","En plus de la remise, les clients reçoivent un cadeau."],["Besides being cheaper, the new model is faster.","En plus d'être moins cher, le nouveau modèle est plus rapide."]],
"<i>In addition</i> seul introduit une phrase ; devant un nom ou un -ing il faut <i>in addition <b>to</b></i>. Et <i>moreover / furthermore</i> ne peuvent pas être suivis d'un -ing : seul <i>besides</i> le permet.",
[Q("The hotel offers free Wi-Fi. ______, guests can use the gym at no charge.","In addition",["However","Therefore","Otherwise"],"Le deuxième avantage s'ajoute au premier : <b>In addition</b>."),
Q("In addition ______ the discount, customers receive a free gift.","to",["of","for","with"],"Devant un nom, la locution est <b>in addition to</b>."),
Q("The product is inexpensive; ______, it is very easy to use.","moreover",["nevertheless","otherwise","instead"],"Deux qualités s'additionnent : <b>moreover</b>. <i>Nevertheless</i> exprimerait une opposition."),
Q("The company sells computers ______ printers.","as well as",["as well","also","too"],"<i>As well as</i> + nom = en plus de. <i>As well</i> et <i>too</i> se placent en fin de phrase, <i>also</i> avant le verbe."),
Q("______ being cheaper, the new model is also faster.","Besides",["Moreover","Furthermore","Therefore"],"Seul <b>besides</b> peut précéder une forme en -ing ; <i>moreover</i> et <i>furthermore</i> introduisent une proposition complète.")]);

G("g:conn-opposition","Connecteurs","Opposition : although, despite, however","B1",
"<b>although / though / even though</b> + sujet + verbe.<br><b>despite / in spite of</b> + nom ou -ing (ou <i>despite the fact that</i> + proposition).<br><b>however, nevertheless</b> : début de phrase ou après un point-virgule, avec une virgule.<br><b>but</b> : au milieu, entre deux propositions.<br><b>whereas / while</b> : contraste entre deux faits.",
[["Although the traffic was heavy, we arrived on time.","Bien que la circulation fût dense, nous sommes arrivés à l'heure."],["Despite the traffic, we arrived on time.","Malgré la circulation, nous sommes arrivés à l'heure."],["The product is expensive. However, it sells very well.","Le produit est cher. Pourtant, il se vend très bien."],["Sales in Asia grew, whereas sales in Europe fell.","Les ventes ont augmenté en Asie, alors qu'elles ont baissé en Europe."]],
"Le piège classique : <i>Despite <b>of</b></i> n'existe pas (c'est <i>despite</i> ou <i>in spite of</i>). Et <i>although</i> n'est jamais suivi d'un simple nom : <i>Although the rain</i> est faux. Enfin, <i>however</i> ne relie pas deux propositions avec une simple virgule.",
[Q("______ the traffic, we arrived on time.","Despite",["Although","However","Because"],"Le mot <i>the traffic</i> est un groupe nominal : on emploie <b>despite</b>."),
Q("______ the traffic was heavy, we arrived on time.","Although",["Despite","In spite of","However"],"Après la conjonction vient un sujet + verbe (<i>the traffic was</i>) : <b>although</b>."),
Q("The product is expensive; ______, it sells very well.","however",["although","despite","whereas"],"<b>However</b> relie deux phrases opposées, après un point-virgule, avec une virgule."),
Q("Despite ______ late, the speaker gave a full presentation.","arriving",["he arrived","to arrive","arrive"],"<i>Despite</i> est une préposition : elle est suivie d'une forme en <b>-ing</b>."),
Q("Sales in Asia grew by 8 %, ______ sales in Europe fell by 3 %.","whereas",["despite","however","therefore"],"<b>Whereas</b> oppose deux faits dans une même phrase, sans point-virgule ni point.")]);

G("g:conn-cause-consequence","Connecteurs","Cause et conséquence : because, because of, therefore","B1",
"<b>Cause</b> : <i>because / since / as</i> + sujet + verbe ; <i>because of / due to / owing to</i> + nom.<br><b>Conséquence</b> : <i>so</i> (entre deux propositions) ; <i>therefore, consequently, as a result, thus</i> (début de phrase ou après un point-virgule, avec une virgule) ; <i>that's why</i>.",
[["The meeting was cancelled because the manager was ill.","La réunion a été annulée parce que le directeur était malade."],["The meeting was cancelled because of the manager's illness.","La réunion a été annulée à cause de la maladie du directeur."],["Our supplier raised prices; therefore, we had to increase ours.","Notre fournisseur a augmenté ses prix ; nous avons donc dû augmenter les nôtres."],["The train was late, so I missed the meeting.","Le train était en retard, donc j'ai manqué la réunion."]],
"<i>Because</i> + nom est faux : on dit <i>because of the delay</i>. Et <i>therefore</i> ne se met pas au milieu comme <i>so</i> : <i>It rained, <b>so</b> we stayed</i> mais <i>It rained. <b>Therefore</b>, we stayed.</i>",
[Q("The meeting was cancelled ______ the manager was ill.","because",["because of","despite","so"],"Un sujet et un verbe suivent (<i>the manager was ill</i>) : <b>because</b>."),
Q("The meeting was cancelled ______ the manager's illness.","because of",["because","so","therefore"],"Devant un groupe nominal, on emploie <b>because of</b>."),
Q("Our supplier raised its prices; ______, we had to increase ours.","therefore",["because","although","despite"],"La hausse de nos prix est la conséquence de celle du fournisseur : <b>therefore</b>."),
Q("The train was late, ______ I missed the meeting.","so",["because","despite","due to"],"Le retard est la cause, l'absence la conséquence : <b>so</b> relie les deux propositions."),
Q("The project was delayed by six months. ______, the client asked for a refund.","As a result",["Because of","Due to","Since"],"<b>As a result</b> introduit la conséquence dans une nouvelle phrase ; <i>because of</i> et <i>due to</i> exigent un nom.")]);

G("g:conn-but","Connecteurs","But : to, in order to, so that, for + -ing","B1",
"<b>to / in order to / so as to</b> + verbe de base : même sujet.<br><b>so that</b> + sujet + verbe (souvent <i>can / could / will</i>) : sujets différents ou but plus précis.<br><b>for + -ing</b> : à quoi sert un objet (<i>used for managing</i>).<br>Négatif : <i>in order not to, so as not to</i>.",
[["We opened a branch in Tokyo to reach new customers.","Nous avons ouvert une agence à Tokyo pour toucher de nouveaux clients."],["He sent an email so that the client could confirm the date.","Il a envoyé un e-mail pour que le client puisse confirmer la date."],["This software is used for managing inventory.","Ce logiciel sert à gérer les stocks."],["We back up files nightly so as not to lose data.","Nous sauvegardons les fichiers chaque nuit pour ne pas perdre de données."]],
"Le français « pour » donne souvent <i>for</i> à tort : <i>I came for to see you</i> est faux, on dit <i>I came <b>to</b> see you</i>. <i>For</i> n'introduit un but qu'avec un nom (<i>for lunch</i>) ou un -ing pour la fonction d'un objet.",
[Q("We opened a branch in Tokyo ______ reach new customers.","to",["for","so","that"],"Le but s'exprime avec <b>to</b> + verbe de base, jamais <i>for</i> + verbe."),
Q("He sent an email ______ the client could confirm the date.","so that",["to","for","in order"],"Un nouveau sujet (<i>the client</i>) apparaît : on emploie <b>so that</b> + sujet + verbe."),
Q("This software is used ______ managing inventory.","for",["to","so that","in order"],"Pour décrire la fonction d'un objet, on utilise <b>for + -ing</b>."),
Q("In order ______ the deadline, the team worked overtime.","to meet",["meeting","for meeting","that meet"],"<i>In order</i> est suivi de <b>to</b> + verbe de base."),
Q("We back up all files every night ______ any data.","so as not to lose",["in order for not lose","for not losing","so as not losing"],"Le but négatif se construit avec <b>so as not to / in order not to</b> + verbe de base.")]);

G("g:conn-condition","Connecteurs","Condition : if, unless, as long as, in case","B1",
"<b>if</b> : si.<br><b>unless</b> = <i>if ... not</i> : à moins que ; le verbe reste à la forme affirmative.<br><b>as long as / provided (that) / providing</b> : à condition que.<br><b>in case</b> : au cas où (précaution, pas condition).<br><b>otherwise</b> : sinon (début de proposition).<br>Après ces conjonctions, on emploie le présent, pas le futur.",
[["If you have any questions, please contact us.","Si vous avez des questions, contactez-nous."],["We cannot refund your ticket unless you cancel 48 hours in advance.","Nous ne pouvons pas rembourser votre billet à moins que vous n'annuliez 48 heures à l'avance."],["The order will ship today provided that payment is received.","La commande sera expédiée aujourd'hui à condition que le paiement soit reçu."],["Take an umbrella in case it rains.","Prenez un parapluie au cas où il pleuvrait."]],
"Pas de double négation : <i>Unless you <b>do not</b> sign</i> est faux, on dit <i>Unless you sign</i>. Et « au cas où » = <i>in case</i>, pas <i>if</i> : <i>in case it rains</i> signifie que vous le prenez avant la pluie.",
[Q("______ you have any questions, please contact our help desk.","If",["Unless","Although","Despite"],"Condition simple : <b>if</b>."),
Q("The order will be shipped today ______ payment is received.","provided that",["in case","while","although"],"<b>Provided that</b> pose une condition : à condition que."),
Q("We cannot refund your ticket ______ you cancel 48 hours in advance.","unless",["as long as","so that","whereas"],"Remboursement impossible sauf annulation à temps : <b>unless</b> (= if you do not)."),
Q("Take an umbrella ______ it rains this afternoon.","in case",["unless","even though","so"],"On prend le parapluie par précaution, avant la pluie : <b>in case</b>."),
Q("______ you sign the form, we cannot process your request.","Unless",["If not","Except","Provided"],"<b>Unless</b> contient déjà la négation : le verbe qui suit reste affirmatif.")]);

G("g:conn-temps","Connecteurs","Temps : when, as soon as, until, by the time, since","B1",
"<b>when, as soon as, once, before, after, until, while, by the time</b> + sujet + verbe.<br>Pour le futur, on emploie le <b>présent</b> après ces mots : <i>I will call you as soon as I arrive</i> (jamais <i>will arrive</i>).<br><b>since</b> + point de départ (présent perfect dans la principale) ; <b>by the time</b> : lorsque, au moment où (action déjà achevée).",
[["Please call me as soon as you arrive at the airport.","Appelez-moi dès que vous arriverez à l'aéroport."],["We will contact you as soon as the results are available.","Nous vous contacterons dès que les résultats seront disponibles."],["He has worked here since he graduated in 2015.","Il travaille ici depuis l'obtention de son diplôme en 2015."],["The conference had started by the time we arrived.","La conférence avait déjà commencé quand nous sommes arrivés."]],
"Le français emploie le futur (« dès que vous arriverez ») ; l'anglais exige le présent : <i>as soon as you <b>arrive</b></i>. Le TOEIC teste très souvent ce piège avec <i>when, after, before, until, once</i>.",
[Q("Please call me ______ you arrive at the airport.","as soon as",["as far as","even though","because"],"<b>As soon as</b> signifie « dès que »."),
Q("We will contact you as soon as the results ______ available.","are",["will be","would be","being"],"Après <i>as soon as</i>, on garde le <b>présent</b> même pour le futur."),
Q("______ the plane landed, the passengers switched on their phones.","After",["During","Unless","Despite"],"Les deux actions se suivent : <b>after</b> + sujet + verbe."),
Q("He has worked here ______ he graduated in 2015.","since",["for","during","from"],"<i>Since</i> + proposition au passé indique le point de départ ; <i>for</i> exige une durée."),
Q("The conference had already started ______ we got there.","by the time",["until","during","while"],"<b>By the time</b> + prétérit : au moment où nous sommes arrivés, c'était déjà commencé.")]);

G("g:conn-paires","Connecteurs","Paires : either...or, both...and, not only...but also","B2",
"<b>both ... and</b> : les deux (verbe au pluriel).<br><b>either ... or</b> : l'un ou l'autre ; <b>neither ... nor</b> : ni l'un ni l'autre.<br><b>not only ... but also</b> : non seulement ... mais aussi.<br><b>whether ... or</b> : si ... ou.<br>Les éléments reliés doivent avoir la <b>même forme</b> (nom + nom, adjectif + adjectif). Avec <i>Not only</i> en tête, on inverse : <i>Not only did they ...</i>.",
[["You can pay either by credit card or by bank transfer.","Vous pouvez payer soit par carte, soit par virement."],["Both the manager and the assistant attended the seminar.","Le directeur comme l'assistant ont assisté au séminaire."],["The software is not only fast but also easy to use.","Le logiciel est non seulement rapide mais aussi facile à utiliser."],["Neither the director nor his assistant was informed.","Ni le directeur ni son assistant n'ont été informés."]],
"On n'associe pas les mots de deux paires : <i>either ... and</i>, <i>both ... or</i>, <i>neither ... or</i> sont faux. Après <i>neither ... nor</i>, le verbe s'accorde avec le sujet le plus proche. Et après <i>Not only</i> en début de phrase : auxiliaire avant le sujet.",
[Q("You can pay ______ by credit card or by bank transfer.","either",["both","neither","not only"],"La seconde partie est <i>or</i> : le partenaire est <b>either</b>."),
Q("______ the manager and the assistant attended the seminar.","Both",["Either","Neither","Whether"],"La seconde partie est <i>and</i> : le partenaire est <b>both</b>."),
Q("The software is not only fast ______ also easy to use.","but",["and","or","nor"],"La paire est <b>not only ... but also</b>."),
Q("Neither the director ______ the staff was informed of the change.","nor",["or","and","but"],"<i>Neither</i> s'associe toujours avec <b>nor</b>."),
Q("Not only ______ the deadline, but they also exceeded the sales target.","did they meet",["they met","they did meet","met they"],"Après <i>Not only</i> en tête de phrase, on inverse sujet et auxiliaire : <b>did they meet</b>.")]);

/* ===== FORMES DES MOTS ===== */
G("g:forms-place-dans-phrase","Formes des mots","Reconnaître nom, verbe, adjectif, adverbe par la place","B1",
"La place du mot dans la phrase donne sa nature :<br><b>Nom</b> : après <i>the / a / my / this</i>, après un adjectif, après une préposition ; sujet ou complément.<br><b>Verbe</b> : après le sujet, après <i>to</i>, après un modal (<i>can, will</i>).<br><b>Adjectif</b> : avant un nom ou après <i>be / become / seem</i>.<br><b>Adverbe</b> : avant un adjectif ou un verbe, ou en fin de phrase.",
[["The company's expansion in Asia has been remarkable.","L'expansion de l'entreprise en Asie a été remarquable."],["Please complete the form before Friday.","Veuillez remplir le formulaire avant vendredi."],["The report was carefully prepared.","Le rapport a été soigneusement préparé."],["The new software has made the process more efficient.","Le nouveau logiciel a rendu le processus plus efficace."]],
"Dans l'item de type P5, regardez d'abord le mot juste <b>avant</b> et <b>après</b> le trou, pas le sens. <i>Make + objet + adjectif</i> : après <i>made the process more</i>, on met un adjectif, pas un adverbe, même si le français dirait « plus efficacement ».",
[Q("The company's ______ in Asia has been remarkable.","expansion",["expand","expansive","expansively"],"Après <i>the company's</i>, il faut un nom : <b>expansion</b>."),
Q("Please ______ the form before Friday.","complete",["completion","completely","completing"],"Après <i>please</i>, on a l'impératif, donc un verbe à la forme de base : <b>complete</b>."),
Q("We need a ______ solution to the staffing problem.","permanent",["permanently","permanence","permanents"],"Avant un nom (<i>solution</i>), on met un adjectif : <b>permanent</b>."),
Q("The annual report was ______ prepared by the finance team.","carefully",["careful","care","carefulness"],"Entre l'auxiliaire <i>was</i> et le participe <i>prepared</i>, on place un adverbe : <b>carefully</b>."),
Q("The new software has made the ordering process more ______.","efficient",["efficiency","efficiently","efficiencies"],"<i>Make + objet + adjectif</i> : on attend un adjectif après <i>more</i> : <b>efficient</b>.")]);

G("g:forms-suffixes-noms","Formes des mots","Suffixes de noms : -tion, -ment, -ness, -ity, -er...","B1",
"Suffixes de <b>choses / idées</b> : <i>-tion / -sion</i> (installation), <i>-ment</i> (payment), <i>-ness</i> (awareness), <i>-ity</i> (reliability), <i>-ance / -ence</i> (performance), <i>-ship</i> (leadership), <i>-ure</i> (failure).<br>Suffixes de <b>personnes</b> : <i>-er / -or</i> (manager, supervisor), <i>-ist</i> (specialist), <i>-ant / -ent</i> (assistant, student), <i>-ee</i> (employee), <i>-ive</i> (representative).",
[["The installation will take two weeks.","L'installation prendra deux semaines."],["We appreciate your cooperation.","Nous apprécions votre coopération."],["Please contact our sales representative.","Veuillez contacter notre commercial."],["Applicants must provide proof of employment.","Les candidats doivent fournir un justificatif d'emploi."]],
"Ne confondez pas la chose et la personne : <i>employment</i> (emploi) / <i>employee</i> (salarié) / <i>employer</i> (employeur). Si le sens est une personne, il faut <i>-er, -or, -ee, -ant</i> ; si c'est une idée ou une action, <i>-tion, -ment, -ity</i>.",
[Q("The ______ of the new system will take two weeks.","installation",["install","installed","installs"],"Après <i>the</i> et avant <i>of</i>, on attend un nom d'action : <b>installation</b>."),
Q("We appreciate your ______ with this matter.","cooperation",["cooperate","cooperative","cooperatively"],"Après un possessif (<i>your</i>), il faut un nom : <b>cooperation</b>."),
Q("Please contact our sales ______ for more details.","representative",["represent","represented","representing"],"Il s'agit d'une personne, nom en <b>-ive</b> : <i>sales representative</i>."),
Q("Applicants must provide proof of ______.","employment",["employ","employed","employing"],"Après <i>proof of</i>, un nom est attendu : <b>employment</b> (= le fait d'avoir un emploi)."),
Q("Her ______ as director began in 2020.","leadership",["leader","leading","lead"],"Il faut le nom de la fonction ou de l'état en <b>-ship</b> ; <i>leader</i> désignerait une personne, <i>her leader</i> changerait le sens.")]);

G("g:forms-suffixes-adjectifs","Formes des mots","Suffixes d'adjectifs : -able, -ful, -ous, -al, -ive...","B1",
"Suffixes d'adjectifs : <i>-able / -ible</i> (reliable, flexible), <i>-ful</i> (successful, helpful), <i>-less</i> (careless), <i>-ous</i> (various, famous), <i>-al</i> (annual, national), <i>-ive</i> (effective, positive), <i>-ic</i> (economic), <i>-ent / -ant</i> (efficient, important), <i>-y</i> (busy), <i>-ary</i> (necessary).<br>Un adjectif se place <b>avant un nom</b> ou <b>après be</b>.",
[["The hotel has a beautiful view of the sea.","L'hôtel offre une belle vue sur la mer."],["It is advisable to book early in summer.","Il est conseillé de réserver tôt en été."],["The supplier was not reliable enough.","Le fournisseur n'était pas assez fiable."],["The company is highly successful.","L'entreprise réussit très bien."]],
"<i>-ful</i> et <i>-less</i> sont opposés : <i>careful</i> (prudent) / <i>careless</i> (négligent). Attention aux faux jumeaux : <i>economic</i> (économique, relatif à l'économie) / <i>economical</i> (économe). Un adjectif se modifie avec un adverbe, jamais avec un autre adjectif : <i>highly successful</i>.",
[Q("The hotel has a ______ view of the sea.","beautiful",["beauty","beautifully","beautify"],"Avant le nom <i>view</i>, il faut un adjectif : <b>beautiful</b> (beauty + -ful)."),
Q("Regular exercise has a ______ effect on productivity.","positive",["positively","positivity","position"],"Avant le nom <i>effect</i>, il faut l'adjectif <b>positive</b>."),
Q("It is ______ to book early during the summer.","advisable",["advise","advice","advisably"],"Après <i>is</i>, on attend un adjectif : <b>advisable</b> (-able)."),
Q("The supplier was not ______ enough to meet our deadline.","reliable",["rely","reliably","reliance"],"Après <i>was not</i> et avant <i>enough</i>, on met l'adjectif <b>reliable</b>."),
Q("The company is highly ______ and always meets its targets.","successful",["success","succeed","successfully"],"<i>Highly</i> est un adverbe : il modifie ici un adjectif, <b>successful</b>, après <i>is</i>.")]);

G("g:forms-adverbes-ly","Formes des mots","Adverbes en -ly et faux adverbes (hard / hardly, late / lately)","B1",
"Adverbe de manière : adjectif + <b>-ly</b> (<i>quick → quickly</i>).<br>Certains mots ont la même forme comme adjectif et adverbe : <i>fast, hard, late, early, high, low, straight</i>.<br>Mais avec <b>-ly</b> le sens change : <i>hardly</i> = à peine ; <i>lately</i> = récemment ; <i>highly</i> = très ; <i>nearly</i> = presque ; <i>shortly</i> = bientôt ; <i>closely</i> = étroitement.",
[["He works hard and is always the last to leave.","Il travaille dur et part toujours le dernier."],["I have hardly any time to read emails today.","Je n'ai presque pas le temps de lire mes e-mails aujourd'hui."],["The CEO is highly respected in the industry.","Le PDG est très respecté dans le secteur."],["We have not received any complaints lately.","Nous n'avons reçu aucune plainte ces derniers temps."]],
"<i>Hardly</i> n'est pas l'adverbe de <i>hard</i> : <i>He works hardly</i> signifie qu'il ne travaille presque pas. De même <i>late</i> = en retard / tard ; <i>lately</i> = récemment. <i>Hardly any</i> a déjà un sens négatif : pas de <i>not</i> avec.",
[Q("The train arrived ______, so we missed the connection.","late",["lately","later on","latest"],"Pour dire « en retard », l'adverbe est <b>late</b>. <i>Lately</i> veut dire « récemment »."),
Q("He works very ______ and is always the last to leave.","hard",["hardly","hardness","harden"],"Pour « dur, avec effort », l'adverbe est <b>hard</b>."),
Q("I have ______ any time to read my emails today.","hardly",["hard","harder","hardness"],"<b>Hardly any</b> = presque aucun."),
Q("We have not received any complaints ______.","lately",["late","latest","later"],"<b>Lately</b> signifie « ces derniers temps »."),
Q("The CEO is ______ respected throughout the industry.","highly",["high","height","higher"],"Devant un participe (<i>respected</i>), l'adverbe <b>highly</b> signifie « très ». <i>High</i> serait physique (haut).")]);

G("g:forms-ed-ing","Formes des mots","Adjectifs en -ed / -ing (interested / interesting)","B1",
"<b>-ing</b> : décrit ce qui <b>provoque</b> le sentiment (la chose, la situation) : <i>an interesting job, a boring meeting</i>.<br><b>-ed</b> : décrit la <b>personne qui ressent</b> le sentiment : <i>I am interested, she was bored</i>.<br>Paires courantes : interesting / interested, surprising / surprised, disappointing / disappointed, exciting / excited, tiring / tired, satisfying / satisfied.",
[["The training session was very interesting.","La session de formation était très intéressante."],["The participants were surprised by the results.","Les participants ont été surpris par les résultats."],["I am interested in the vacant position.","Le poste vacant m'intéresse."],["Customers dissatisfied with the service may request a refund.","Les clients mécontents du service peuvent demander un remboursement."]],
"Le français a une seule forme pour les deux (« Je suis intéressé / c'est intéressant »). En anglais : une <b>personne</b> est <i>interested</i> ; une <b>chose</b> est <i>interesting</i>. <i>The meeting was bored</i> est faux, comme <i>I am boring</i> (sauf si vous ennuyez les autres).",
[Q("The training session was very ______.","interesting",["interested","interest","interests"],"Le sujet est une chose (<i>the session</i>) qui provoque l'intérêt : <b>interesting</b>."),
Q("The participants were ______ by the results.","surprised",["surprising","surprise","surprisingly"],"Les participants ressentent la surprise : <b>surprised</b>."),
Q("I am ______ in the vacant position in your marketing department.","interested",["interesting","interest","interestingly"],"Le sujet est une personne qui ressent de l'intérêt, avec <i>in</i> : <b>interested</b>."),
Q("The ______ news about the merger worried the staff.","disappointing",["disappointed","disappoint","disappointment"],"La nouvelle provoque la déception : <b>disappointing</b>."),
Q("Customers who feel ______ with the service may request a refund.","dissatisfied",["dissatisfying","dissatisfaction","dissatisfy"],"Les clients ressentent le mécontentement, avec <i>with</i> : <b>dissatisfied</b>.")]);

G("g:forms-noms-composes","Formes des mots","Noms composés (sales manager, five-year contract)","B2",
"En anglais, deux noms se suivent sans préposition : le <b>premier</b> précise le second (<i>job application, customer service, conference room</i>) et il reste en général <b>au singulier</b>.<br>Avec un chiffre + unité, le groupe est lié par un trait d'union et l'unité reste <b>singulière</b> : <i>a five-year contract, a 30-day guarantee, a ten-page report</i>.<br>Exceptions où le premier nom prend un -s : <i>sales figures, customs office, savings account</i>.",
[["Please fill out the job application form.","Veuillez remplir le formulaire de candidature."],["The company signed a five-year contract.","L'entreprise a signé un contrat de cinq ans."],["All sales figures will be published next week.","Tous les chiffres de ventes seront publiés la semaine prochaine."],["We offer a 30-day money-back guarantee.","Nous offrons une garantie satisfait ou remboursé de 30 jours."]],
"Le français met « de » entre les deux noms (« formulaire de candidature », « contrat de cinq ans ») ; l'anglais n'en met pas. Et surtout : <i>a five-<b>years</b> contract</i> est faux, il faut <i>a five-<b>year</b> contract</i>.",
[Q("Please fill out the job ______ form.","application",["applications","applicant","applying"],"Le premier nom d'un nom composé est au singulier : <b>job application form</b>."),
Q("All ______ figures will be published next week.","sales",["sale","selling","sold"],"Exception courante : <b>sales figures</b> (les chiffres de ventes) prend un -s."),
Q("Our customer ______ team is available 24 hours a day.","support",["supports","supported","supporting"],"Nom composé : <b>customer support team</b>, avec un premier élément au singulier."),
Q("Employees can use the ______ room on the second floor.","conference",["conferences","conferring","conferred"],"On dit <b>conference room</b> (salle de conférence), premier nom au singulier."),
Q("We offer a 30-______ money-back guarantee.","day",["days","daily","days'"],"Avec un nombre et un trait d'union, l'unité reste au singulier : <b>30-day</b>.")]);

G("g:forms-participes-adjectifs","Formes des mots","Participes employés comme adjectifs (attached file, growing demand)","B2",
"Un participe peut servir d'adjectif devant un nom :<br><b>participe passé (-ed)</b> = sens passif, résultat : <i>a damaged package</i> (qu'on a abîmé), <i>the attached file</i>, <i>a revised budget</i>, <i>reduced prices</i>.<br><b>participe présent (-ing)</b> = sens actif, en cours : <i>a growing demand</i> (qui augmente), <i>an incoming call</i>, <i>the remaining items</i>.<br>Question à se poser : le nom <b>subit</b> l'action (-ed) ou la <b>fait</b> (-ing) ?",
[["Please open the attached file.","Veuillez ouvrir le fichier joint."],["The damaged package was returned to the supplier.","Le colis endommagé a été renvoyé au fournisseur."],["There is a growing demand for skilled workers.","La demande de travailleurs qualifiés augmente."],["The revised budget must be approved by Friday.","Le budget révisé doit être approuvé d'ici vendredi."]],
"Ne mettez pas -ing parce que le français dit « joint » ou « révisé » : <i>the <b>attaching</b> file</i> serait un fichier qui attache quelque chose. Si quelqu'un a fait l'action sur le nom, c'est <b>-ed</b>.",
[Q("Please open the ______ file.","attached",["attaching","attach","attachment"],"Le fichier a été joint par quelqu'un : participe passé, <b>attached</b>."),
Q("The ______ package was returned to the supplier.","damaged",["damaging","damage","damages"],"Le colis a subi des dommages : <b>damaged</b>."),
Q("There is a ______ demand for skilled workers in the region.","growing",["grown","grow","grew"],"La demande augmente d'elle-même : participe présent, <b>growing</b>."),
Q("All ______ items will be refunded within seven days.","returned",["returning","return","returns"],"Les articles ont été renvoyés (action subie) : <b>returned</b>."),
Q("The ______ budget must be approved by Friday.","revised",["revising","revision","revises"],"Le budget a été révisé : <b>revised</b>, participe passé en emploi adjectival.")]);

G("g:forms-familles-toeic","Formes des mots","Familles de mots fréquentes au TOEIC","B2",
"Au TOEIC, un même radical donne souvent <b>quatre mots</b>. Il faut choisir selon la fonction (nom, verbe, adjectif, adverbe) et parfois selon le sens :<br><i>economic</i> (de l'économie) / <i>economical</i> (économe) ; <i>competitor</i> (concurrent) / <i>competition</i> (concurrence) / <i>competitive</i> (compétitif).",
[["Our main competitor has lowered its prices.","Notre principal concurrent a baissé ses prix."],["The new manager is very decisive.","Le nouveau directeur est très décidé."],["Careful planning leads to a successful launch.","Une planification soigneuse mène à un lancement réussi."],["The company's economic growth surprised analysts.","La croissance économique de l'entreprise a surpris les analystes."]],
"Les couples qui se ressemblent mais ne se remplacent pas : <i>economic / economical</i>, <i>considerable / considerate</i>, <i>respectful / respective / respectable</i>, <i>competitor / competition</i>. Apprenez-les en famille, pas isolément.",
[Q("Our main ______ has lowered its prices.","competitor",["compete","competitive","competitively"],"Après <i>our main</i>, il faut un nom de personne ou d'entreprise : <b>competitor</b>."),
Q("The new manager is very ______ and makes quick choices.","decisive",["decision","decide","decisively"],"Après <i>is very</i>, on met un adjectif : <b>decisive</b>."),
Q("Careful planning leads to a ______ product launch.","successful",["success","succeed","successfully"],"Avant le nom <i>launch</i>, l'adjectif <b>successful</b>."),
Q("The company's ______ growth surprised many analysts.","economic",["economical","economy","economically"],"Il s'agit de croissance de l'économie : l'adjectif <b>economic</b>. <i>Economical</i> = économe."),
Q("Fuel-efficient cars are more ______ to run than older models.","economical",["economist","economy","economics"],"Ici le sens est « qui coûte peu à utiliser » : <b>economical</b>.")],
[["Verbe","Nom","Adjectif","Adverbe"],["decide","decision","decisive","decisively"],["compete","competition / competitor","competitive","competitively"],["produce","product / production","productive","productively"],["succeed","success","successful","successfully"],["rely","reliability / reliance","reliable","reliably"],["apply","application / applicant","applicable","-"],["employ","employment / employee","employed","-"]]);

/* ===== DÉTERMINANTS ET PRONOMS ===== */
G("g:det-articles","Déterminants et pronoms","a / an / the / pas d'article","A2",
"<b>a / an</b> : un élément non précisé (<i>a</i> devant un son consonne, <i>an</i> devant un son voyelle : <i>an hour, a university</i>).<br><b>the</b> : un élément déjà connu, unique ou précisé (<i>the report you sent</i>, <i>the second floor</i>, <i>the most</i>).<br><b>Pas d'article</b> : pluriels et indénombrables au sens général (<i>Prices are rising</i>), la plupart des pays et villes (<i>Japan, Paris</i>), repas et langues.",
[["She works as an accountant for a large firm.","Elle travaille comme comptable dans une grande entreprise."],["Many employees travel to Japan every year.","Beaucoup de salariés se rendent au Japon chaque année."],["Breakfast is served on the second floor.","Le petit-déjeuner est servi au deuxième étage."],["She holds an MBA from a top university.","Elle est titulaire d'un MBA d'une grande université."]],
"Le français met un article partout (« le Japon », « les prix », « la qualité ») ; l'anglais n'en met pas dans les généralités : <i>Quality is important</i>. Et c'est le <b>son</b> qui compte : <i>an MBA</i> (« èm-bi-é »), <i>an hour</i> (h muet), mais <i>a university</i> (« you »).",
[Q("She works as ______ accountant for a large firm.","an",["a","the","some"],"<i>Accountant</i> commence par un son voyelle : <b>an</b>. Le métier est introduit avec un article indéfini."),
Q("Many employees travel to ______ Japan every year.","no article",["the","a","an"],"Les noms de pays n'ont en général pas d'article : <b>no article</b>."),
Q("Breakfast is served on ______ second floor.","the",["a","no article","one"],"L'étage est précisé : <b>the</b> second floor."),
Q("She is ______ most experienced person on the team.","the",["a","an","one"],"Un superlatif est toujours précédé de <b>the</b>."),
Q("She holds ______ MBA from a top university.","an",["a","any","no article"],"Le son de <i>MBA</i> commence par une voyelle (« em ») : <b>an</b>.")]);

G("g:det-denombrables","Déterminants et pronoms","Dénombrables et indénombrables (information, advice, equipment)","B1",
"Un nom <b>indénombrable</b> n'a ni <i>a/an</i>, ni pluriel en -s, et prend un verbe au singulier : <i>information, advice, equipment, furniture, luggage, news, traffic, work, research, progress, software</i>.<br>Pour les compter : <i>a piece of information, two pieces of advice, an item of equipment</i>.<br>Attention à <i>people</i> (toujours pluriel), <i>news</i> (singulier) et <i>staff</i> (nom collectif, sans -s).",
[["Could you give me some information about the product?","Pourriez-vous me donner des informations sur le produit ?"],["The consultant gave us a useful piece of advice.","Le consultant nous a donné un conseil utile."],["Passengers must keep their luggage with them.","Les passagers doivent garder leurs bagages avec eux."],["The news was better than expected.","Les nouvelles étaient meilleures que prévu."]],
"En français, « informations », « conseils », « équipements », « bagages » se mettent au pluriel. En anglais, <i>informations, advices, equipments, luggages</i> sont faux. Le TOEIC teste aussi <i>a information</i> et <i>an equipment</i>.",
[Q("Could you give me some ______ about the product?","information",["informations","an information","a information"],"<i>Information</i> est indénombrable : pas de -s, pas d'article indéfini."),
Q("We bought new ______ for the laboratory.","equipment",["equipments","an equipment","a equipments"],"<i>Equipment</i> est indénombrable, il ne prend jamais de -s."),
Q("The consultant gave us a useful piece of ______.","advice",["advices","advise","advisors"],"On compte avec <i>a piece of</i> + nom indénombrable singulier : <b>advice</b>."),
Q("Passengers must keep their ______ with them at all times.","luggage",["luggages","a luggage","luggaged"],"<i>Luggage</i> (ou <i>baggage</i>) est indénombrable, sans pluriel."),
Q("The news about the merger ______ better than expected.","was",["were","have been","are"],"<i>News</i> finit par un -s mais est singulier : <b>was</b>.")]);

G("g:det-much-many","Déterminants et pronoms","much / many / (a) few / (a) little","B1",
"<b>many</b> + dénombrable pluriel ; <b>much</b> + indénombrable (surtout questions et négations) ; <i>a lot of</i> pour les deux en phrase affirmative.<br><b>a few</b> (dénombrable) / <b>a little</b> (indénombrable) = quelques, un peu, <i>positif</i>.<br><b>few</b> / <b>little</b> sans <i>a</i> = très peu, <i>négatif</i>.<br><i>How many</i> + pluriel ? <i>How much</i> + indénombrable ?",
[["How many employees work in the Paris office?","Combien d'employés travaillent au bureau de Paris ?"],["We don't have much time before the meeting.","Nous n'avons pas beaucoup de temps avant la réunion."],["There are only a few tickets left, so book now.","Il ne reste que quelques billets, réservez maintenant."],["Very few candidates have the required experience.","Très peu de candidats ont l'expérience requise."]],
"« Peu de » se dit <i>few / little</i> (sens négatif) ; « un peu de » se dit <i>a few / a little</i> (sens positif). Oublier le <i>a</i> change le sens : <i>I have little time</i> = je n'ai presque pas de temps. Et <i>much</i> seul est rare en affirmatif : préférez <i>a lot of</i>.",
[Q("How ______ employees work in the Paris office?","many",["much","little","a little"],"<i>Employees</i> est dénombrable pluriel : <b>many</b>."),
Q("We don't have ______ time before the meeting.","much",["many","few","a few"],"<i>Time</i> est indénombrable, la phrase est négative : <b>much</b>."),
Q("There are only ______ tickets left, so book now.","a few",["a little","much","less"],"<i>Tickets</i> est dénombrable : <b>a few</b> (= quelques)."),
Q("Very ______ candidates have the required experience, so the post remains open.","few",["a few","little","a little"],"Sens négatif (le poste reste vacant) et nom dénombrable : <b>few</b>."),
Q("The company has ______ money left, so it cannot hire anyone.","little",["a little","few","a few"],"Sens négatif avec un nom indénombrable : <b>little</b> (= presque pas).")]);

G("g:det-some-any-no","Déterminants et pronoms","some / any / no","A2",
"<b>some</b> : phrases affirmatives et offres ou demandes (<i>Would you like some coffee?</i>).<br><b>any</b> : négations, questions, après <i>if</i> ; aussi « n'importe quel ».<br><b>no</b> = <i>not any</i> : verbe à la forme affirmative (<i>We have no time</i>).<br>Mêmes règles pour les composés : <i>somebody / anybody / nobody</i>, <i>something / anything / nothing</i>, <i>somewhere / anywhere / nowhere</i>.",
[["We have some openings in the marketing team.","Nous avons quelques postes ouverts en marketing."],["I did not receive any reply from the supplier.","Je n'ai reçu aucune réponse du fournisseur."],["If you have any questions, please call us.","Si vous avez des questions, appelez-nous."],["I looked for the file but could not find it anywhere.","J'ai cherché le fichier mais je ne l'ai trouvé nulle part."]],
"Pas de double négation : <i>I didn't receive <b>no</b> reply</i> est faux ; on dit <i>I didn't receive <b>any</b> reply</i> ou <i>I received <b>no</b> reply</i>. Et <i>couldn't find it nowhere</i> devient <i>couldn't find it anywhere</i>.",
[Q("We have ______ openings in the marketing team, so please apply.","some",["any","no","none"],"Phrase affirmative qui encourage à postuler : <b>some</b>."),
Q("I did not receive ______ reply from the supplier.","any",["no","some","none"],"Le verbe est déjà négatif (<i>did not</i>) : <b>any</b>."),
Q("If you have ______ questions, please call our help desk.","any",["no","none","a"],"Après <i>if</i>, on emploie <b>any</b> devant un pluriel."),
Q("There is ______ time left to submit the application; the deadline passed yesterday.","no",["any","some","none"],"Le sens est négatif sans <i>not</i> : <b>no</b> time (= not any time)."),
Q("I looked for the invoice but could not find it ______.","anywhere",["nowhere","somewhere","everywhere"],"Avec <i>could not</i>, la négation est déjà présente : <b>anywhere</b>.")]);

G("g:det-each-every-all-most","Déterminants et pronoms","each / every / all / most","B1",
"<b>each</b> + singulier (chacun, un par un) ; <i>each of the + pluriel</i> + verbe singulier.<br><b>every</b> + singulier (tous, sans exception) ; indispensable pour les fréquences : <i>every Monday, every two weeks</i>.<br><b>all</b> + pluriel ou indénombrable (<i>all employees, all the staff</i>) ; <b>most</b> + pluriel sans article (<i>most employees</i>) ou <i>most of the + nom</i>.<br><i>Whole</i> = entier (<i>the whole team</i>).",
[["Every invoice must be approved by a manager.","Chaque facture doit être approuvée par un responsable."],["All employees must wear an ID badge.","Tous les employés doivent porter un badge."],["The company holds a meeting every Monday.","L'entreprise tient une réunion tous les lundis."],["Most of the staff attended the training.","La plupart du personnel a suivi la formation."]],
"On ne met jamais de pluriel après <i>each</i> ni <i>every</i> : <i>each employees</i> est faux. Et on ne dit pas <i>the most employees</i> pour « la plupart des employés » : <i>most employees</i> ou <i>most of the employees</i>.",
[Q("______ employees must wear an ID badge at all times.","All",["Each","Every","Whole"],"Devant un pluriel sans article, on utilise <b>all</b> ; <i>each</i> et <i>every</i> exigent le singulier."),
Q("Every ______ must be approved by a manager.","invoice",["invoices","the invoices","invoiced"],"<i>Every</i> est suivi d'un nom singulier : <b>invoice</b>."),
Q("The company holds a team meeting ______ Monday.","every",["all","whole","most"],"Pour une fréquence (tous les lundis), on emploie <b>every</b>."),
Q("______ of the staff attended the training; only two people were absent.","Most",["Every","Each","Whole"],"<b>Most of the</b> + nom = la plupart de, ce qui correspond à « seulement deux absents »."),
Q("Each of the managers ______ responsible for one department.","is",["are","were","have been"],"<i>Each</i> garde un verbe au singulier, même suivi de <i>of the managers</i> : <b>is</b>.")]);

G("g:pron-personnels","Déterminants et pronoms","Pronoms sujets, objets, possessifs et réfléchis","A2",
"Sujet : I, you, he, she, it, we, they.<br>Objet : me, you, him, her, it, us, them.<br>Adjectif possessif (+ nom) : my, your, his, her, its, our, their.<br>Pronom possessif (seul) : mine, yours, his, hers, ours, theirs.<br>Réfléchi : myself, yourself, himself, herself, itself, ourselves, themselves.<br><i>by + réfléchi</i> = tout seul ; <i>a colleague of mine</i> = un de mes collègues.",
[["Mr. Park is our new manager. He will start on Monday.","M. Park est notre nouveau directeur. Il commencera lundi."],["Please send me the report by Friday.","Veuillez m'envoyer le rapport avant vendredi."],["This laptop is not mine; it is hers.","Cet ordinateur n'est pas le mien, c'est le sien (à elle)."],["She prepared the presentation by herself.","Elle a préparé la présentation toute seule."]],
"« Un collègue à moi » se dit <i>a colleague of <b>mine</b></i>, jamais <i>of me</i>. Et on n'écrit pas <i>it's</i> pour le possessif : <i>its</i> (de lui/d'elle, d'une chose) n'a pas d'apostrophe. Le français « lui-même » devient <i>himself</i>.",
[Q("Mr. Park is our new manager. ______ will start on Monday.","He",["Him","His","Himself"],"Il faut un pronom sujet : <b>He</b>."),
Q("Please send ______ the report by Friday.","me",["I","my","myself"],"Après le verbe <i>send</i>, on met le pronom objet : <b>me</b>."),
Q("This laptop is not mine; it is ______.","hers",["her","she","herself"],"Le possessif s'emploie sans nom : <b>hers</b> (= her laptop)."),
Q("She prepared the whole presentation by ______.","herself",["her","hers","she"],"<i>By</i> + réfléchi signifie « toute seule » : <b>herself</b>."),
Q("Mr. Lee is a colleague of ______ who works in the Berlin office.","mine",["me","my","I"],"La structure <i>a ... of</i> + pronom possessif : <b>of mine</b>.")]);

G("g:det-other-another","Déterminants et pronoms","other / another / the other(s)","B2",
"<b>another</b> + singulier = un autre, un de plus (<i>another cup</i>).<br><b>other</b> + pluriel = d'autres (<i>other ideas</i>).<br><b>the other</b> = le seul autre d'un ensemble de deux (<i>one ... the other</i>).<br><b>the others</b> = tous les autres, le reste d'un ensemble connu.<br><b>others</b> = d'autres (non précisés), après <i>some</i> : <i>some ... others</i>.",
[["Could I have another cup of coffee?","Pourrais-je avoir une autre tasse de café ?"],["We have two branches: one is in Paris and the other is in Lyon.","Nous avons deux agences : l'une est à Paris et l'autre à Lyon."],["Some staff work from home; others prefer the office.","Certains employés télétravaillent ; d'autres préfèrent le bureau."],["Of the five proposals, one was approved and the others were rejected.","Sur les cinq propositions, une a été acceptée et toutes les autres refusées."]],
"<i>Another</i> = <i>an + other</i>, donc il ne s'emploie jamais avec un pluriel : <i>another ideas</i> est faux, on dit <i>other ideas</i> ou <i>another idea</i>. Et <i>the others</i> (le reste) n'est pas <i>others</i> (certains autres).",
[Q("Could I have ______ cup of coffee, please?","another",["other","others","the others"],"<i>Cup</i> est singulier : <b>another</b>."),
Q("We need ______ ideas before the product launch.","other",["another","the other","an other"],"<i>Ideas</i> est un pluriel : <b>other</b>."),
Q("We have two branches: one is in Paris and ______ is in Lyon.","the other",["another","others","other"],"Il n'y a que deux agences : <b>the other</b> désigne la seule restante."),
Q("Some staff work from home; ______ prefer the office.","others",["the other","another","other"],"Le pronom pluriel sans article qui répond à <i>some</i> : <b>others</b>."),
Q("Of the five proposals, one was approved and ______ were rejected.","the others",["others","another","the other"],"Il s'agit de tous les quatre autres, ensemble connu : <b>the others</b>.")]);

/* ===== COMPARATIFS ===== */
G("g:comp-comparatif","Comparatifs","Le comparatif (faster than, more expensive than)","A2",
"Adjectif court (1 syllabe, ou 2 en -y) : <b>adjectif + -er + than</b> (<i>fast → faster, easy → easier</i>).<br>Adjectif long : <b>more + adjectif + than</b> (<i>more expensive</i>) ; infériorité : <b>less + adjectif + than</b>.<br>Irréguliers : <i>good → better, bad → worse, far → farther / further</i>.<br>Pour le dénombrable : <i>fewer</i> ; indénombrable : <i>less</i>.",
[["Our new printer is faster than the old one.","Notre nouvelle imprimante est plus rapide que l'ancienne."],["The second option is more expensive than the first.","La deuxième option est plus chère que la première."],["Sales were better than we expected.","Les ventes ont été meilleures que prévu."],["This model is less reliable than the previous one.","Ce modèle est moins fiable que le précédent."]],
"Pas de double marque : <i>more faster</i> et <i>more better</i> sont faux. Et le français « que » = <b>than</b> (jamais <i>that</i> ni <i>as</i>) : <i>cheaper than</i>.",
[Q("Our new printer is ______ than the old one.","faster",["more fast","fastest","the faster"],"<i>Fast</i> est court et suivi de <i>than</i> : <b>faster</b>."),
Q("The second option is ______ than the first.","more expensive",["expensiver","most expensive","the more expensive"],"<i>Expensive</i> est long : <b>more expensive</b>."),
Q("Sales were ______ than we expected.","better",["more good","gooder","best"],"Comparatif irrégulier de <i>good</i> : <b>better</b>."),
Q("The new office is ______ to the station than the old one.","closer",["more closely","the closer","closest"],"<i>Close</i> est court, avec <i>than</i> : <b>closer</b>."),
Q("This model is ______ reliable than the previous one, so we returned it.","less",["fewer","least","lesser"],"Infériorité avec un adjectif : <b>less</b> + adjectif + than.")]);

G("g:comp-superlatif","Comparatifs","Le superlatif (the largest, the most experienced)","B1",
"Adjectif court : <b>the + adjectif + -est</b> (<i>the largest, the cheapest</i>).<br>Adjectif long : <b>the most / the least + adjectif</b>.<br>Irréguliers : <i>the best, the worst, the furthest</i>.<br>Après le superlatif : <b>in</b> + lieu ou groupe (<i>in the city, in the team</i>) ; <b>of</b> + ensemble (<i>of the three, of all</i>).<br>Avec trois éléments ou plus, on emploie le superlatif, pas le comparatif.",
[["It is the largest hotel in the city.","C'est le plus grand hôtel de la ville."],["This is the best report we have ever received.","C'est le meilleur rapport que nous ayons jamais reçu."],["Ms. Chen has the most experience of all the candidates.","Mme Chen a le plus d'expérience de tous les candidats."],["This is by far the best of the three offers.","C'est de loin la meilleure des trois offres."]],
"Le français dit « le plus grand <b>de</b> la ville » ; l'anglais dit <i>the largest <b>in</b> the city</i>. Ne supprimez pas <b>the</b> : <i>She is most productive member</i> est faux. Et avec trois offres, <i>the better</i> est faux.",
[Q("It is the ______ hotel in the city.","largest",["larger","most large","more largest"],"Adjectif court au superlatif : <b>the largest</b>."),
Q("This is the ______ report we have ever received.","best",["better","good","most good"],"Superlatif irrégulier de <i>good</i> : <b>the best</b>."),
Q("She is ______ productive member of the sales team.","the most",["most the","more","the more"],"Adjectif long au superlatif : <b>the most</b> productive."),
Q("Of all the candidates, Ms. Chen has ______ experience.","the most",["more","the more","many"],"Superlatif devant un indénombrable : <b>the most experience</b>."),
Q("This is by far ______ of the three offers.","the best",["best","the better","better"],"Trois offres : superlatif avec <i>the</i> obligatoire après <i>by far</i> : <b>the best</b>.")]);

G("g:comp-as-as","Comparatifs","as ... as et renforcement (much, far, slightly)","B1",
"<b>as + adjectif + as</b> : aussi ... que ; <b>not as ... as</b> : moins ... que ; <b>twice as ... as</b> ; <b>the same ... as</b>.<br>Renforcer un comparatif : <b>much, far, a lot, considerably</b> (beaucoup plus) ; atténuer : <b>slightly, a little, a bit</b> (un peu plus).<br>On ne dit jamais <i>very</i> ni <i>more</i> devant un comparatif : <i>much faster</i>, pas <i>very faster</i>.",
[["The new model is not as expensive as the old one.","Le nouveau modèle est moins cher que l'ancien."],["Delivery is much faster than last year.","La livraison est bien plus rapide que l'an dernier."],["The tablet costs the same as the phone.","La tablette coûte le même prix que le téléphone."],["The second quote is slightly cheaper than the first.","Le deuxième devis est un peu moins cher que le premier."]],
"Le français « aussi ... que » donne <i>as ... as</i> (deux <i>as</i>) ; ne dites pas <i>as ... than</i> ni <i>more ... as</i>. Et « beaucoup plus rapide » est <i>much faster</i>, jamais <i>very faster</i> ni <i>more faster</i>.",
[Q("The new model is not ______ expensive as the old one.","as",["than","like","more"],"La structure est <b>not as ... as</b>."),
Q("Delivery is ______ faster than it was last year.","much",["very","more","too"],"Pour renforcer un comparatif, on emploie <b>much</b> (jamais <i>very</i>)."),
Q("The tablet costs the same ______ the phone.","as",["than","like","to"],"<i>The same ... <b>as</b></i> : le même ... que."),
Q("The old server is twice ______ heavy as the new one.","as",["more","than","much"],"Structure <b>twice as ... as</b> : deux fois plus ... que."),
Q("The second quote is ______ cheaper than the first; the difference is only two dollars.","slightly",["far","much","a lot"],"Une différence de deux dollars est faible : <b>slightly</b> (un peu).")]);

G("g:comp-the-more","Comparatifs","The more ... the more ... (plus ... plus ...)","B2",
"<b>The + comparatif, the + comparatif</b> : plus ... plus ... (deux événements liés).<br><i>The sooner we start, the sooner we finish.</i><br>Évolution continue : <b>more and more</b> + adjectif long, <b>adjectif-er and adjectif-er</b> (<i>cheaper and cheaper</i>), <i>less and less</i>.",
[["The more you practice, the better you become.","Plus vous vous entraînez, mieux vous devenez."],["The sooner we start, the sooner we will finish.","Plus tôt nous commençons, plus tôt nous finirons."],["The higher the price, the lower the demand.","Plus le prix est élevé, plus la demande est faible."],["Online shopping is becoming more and more popular.","Les achats en ligne deviennent de plus en plus populaires."]],
"Il faut <b>the</b> devant chaque comparatif : <i>More you practice, better you become</i> est faux. Et « de plus en plus populaire » se dit <i>more and more popular</i> (pas <i>more than more</i> ni <i>most and most</i>).",
[Q("The more you practice, ______ you become.","the better",["better","the best","more good"],"Chaque partie commence par <b>the</b> + comparatif : <b>the better</b>."),
Q("The sooner we start, ______ we will finish.","the sooner",["sooner","soonest","the soonest"],"Même structure répétée : <b>the sooner</b>."),
Q("The higher the price, ______ the demand.","the lower",["lower","the lowest","more low"],"Seconde partie : <b>the lower</b> (comparatif)."),
Q("Online shopping is becoming ______ popular every year.","more and more",["most and most","more than more","more as more"],"Une évolution progressive : <b>more and more</b> + adjectif long."),
Q("The less we spend, ______ we save.","the more",["more","most","the most"],"Seconde partie obligatoirement avec <i>the</i> + comparatif : <b>the more</b>.")]);

/* ===== GÉRONDIF ET INFINITIF ===== */
G("g:ger-verbes-ing","Gérondif et infinitif","Verbes suivis de -ing","B1",
"Ces verbes sont directement suivis d'une forme en <b>-ing</b> :<br><i>enjoy, avoid, finish, consider, suggest, recommend, postpone, delay, keep, mind, risk, admit, deny, practice, miss</i>.<br><i>Would you mind closing the window?</i> / <i>She suggested postponing the meeting.</i>",
[["She enjoys working with international clients.","Elle aime travailler avec des clients internationaux."],["We should avoid missing the deadline.","Nous devrions éviter de dépasser l'échéance."],["The manager suggested postponing the meeting.","Le directeur a suggéré de reporter la réunion."],["Would you mind closing the window?","Cela vous dérangerait-il de fermer la fenêtre ?"]],
"Le français utilise l'infinitif (« éviter de manquer », « finir de travailler »). L'anglais exige -ing : <i>avoid to miss</i>, <i>finish to work</i>, <i>suggest to move</i> sont faux.",
[Q("She enjoys ______ with international clients.","working",["to work","work","worked"],"<i>Enjoy</i> est suivi de la forme en <b>-ing</b>."),
Q("We should avoid ______ the deadline.","missing",["to miss","miss","missed"],"<i>Avoid</i> + <b>-ing</b>."),
Q("The manager suggested ______ the meeting until next week.","postponing",["to postpone","postpone to","postponed"],"<i>Suggest</i> + <b>-ing</b>."),
Q("They have decided to delay ______ the new product.","launching",["to launch","launch","launched"],"<i>Delay</i> + <b>-ing</b>. (Le premier verbe, <i>decided</i>, est lui suivi de <i>to</i>.)"),
Q("Would you mind ______ the window? It is very cold.","closing",["to close","close","closed"],"<i>Would you mind</i> + <b>-ing</b>.")]);

G("g:ger-verbes-to","Gérondif et infinitif","Verbes suivis de to + infinitif","B1",
"Verbes suivis de <b>to + verbe</b> : <i>want, need, decide, plan, hope, expect, agree, refuse, promise, offer, manage, afford, fail, learn, would like</i>.<br>Avec un complément : <b>verbe + personne + to + verbe</b> : <i>ask, allow, require, invite, advise, remind, tell, want someone to do</i>.",
[["We hope to sign the contract next week.","Nous espérons signer le contrat la semaine prochaine."],["The supplier failed to deliver the goods on time.","Le fournisseur n'a pas livré les marchandises à temps."],["The firm cannot afford to hire more staff.","L'entreprise ne peut pas se permettre d'embaucher davantage."],["She reminded me to send the report before Friday.","Elle m'a rappelé d'envoyer le rapport avant vendredi."]],
"Ne mettez pas -ing après <i>hope, decide, want</i> : <i>I hope signing</i> est faux. Et ne supprimez pas la personne : <i>She reminded to send</i> est faux ; il faut <i>reminded <b>me</b> to send</i>.",
[Q("We hope ______ the contract next week.","to sign",["signing","sign","signed"],"<i>Hope</i> + <b>to</b> + verbe."),
Q("The company decided ______ a new branch in Madrid.","to open",["opening","open","opened"],"<i>Decide</i> + <b>to</b> + verbe."),
Q("The supplier failed ______ the goods on time.","to deliver",["delivering","deliver","delivered"],"<i>Fail</i> + <b>to</b> + verbe."),
Q("The firm cannot afford ______ more staff this year.","to hire",["hiring","hire","hired"],"<i>Afford</i> + <b>to</b> + verbe."),
Q("She reminded me ______ the report before Friday.","to send",["sending","send","sent"],"<i>Remind someone</i> + <b>to</b> + verbe.")]);

G("g:ger-double-construction","Gérondif et infinitif","Double construction : stop, remember, regret, try","B2",
"Le sens change selon la forme :<br><b>stop doing</b> = cesser ; <b>stop to do</b> = s'arrêter pour faire.<br><b>remember to do</b> = ne pas oublier de faire (futur) ; <b>remember doing</b> = se souvenir d'avoir fait (passé). Idem pour <i>forget</i>.<br><b>regret to inform</b> = avoir le regret d'annoncer ; <b>regret doing</b> = regretter d'avoir fait.<br><b>try to do</b> = essayer de, tenter ; <b>try doing</b> = tester pour voir.",
[["Please remember to turn off the lights before you leave.","N'oubliez pas d'éteindre les lumières avant de partir."],["I remember meeting him at the conference last year.","Je me souviens de l'avoir rencontré à la conférence l'an dernier."],["He stopped to buy a coffee on the way to the airport.","Il s'est arrêté pour acheter un café en allant à l'aéroport."],["We regret to inform you that your flight has been cancelled.","Nous avons le regret de vous informer que votre vol est annulé."]],
"Le français « arrêter de » = <i>stop <b>doing</b></i>, mais « s'arrêter pour » = <i>stop <b>to do</b></i>. Pour <i>remember</i>, regardez la chronologie : un rappel pour plus tard → <i>to</i> ; un souvenir d'un fait passé → <i>-ing</i>.",
[Q("Please remember ______ the lights before you leave the office.","to turn off",["turning off","turn off","turned off"],"Il s'agit d'une action à faire dans le futur : <i>remember</i> + <b>to</b>."),
Q("The company stopped ______ the product after safety concerns.","selling",["to sell","sell","sold"],"Le sens est « a cessé de vendre » : <i>stop</i> + <b>-ing</b>."),
Q("He stopped ______ a coffee on the way to the airport.","to buy",["buying","buy","bought"],"Il s'est arrêté pour acheter, but de l'arrêt : <i>stop</i> + <b>to</b> + verbe."),
Q("I remember ______ him at the conference last year.","meeting",["to meet","meet","met"],"C'est un souvenir d'un événement passé : <i>remember</i> + <b>-ing</b>."),
Q("We regret ______ you that your flight has been cancelled.","to inform",["informing","inform","informed"],"Formule d'annonce : <i>regret</i> + <b>to</b> + verbe.")]);

G("g:ger-preposition-ing","Gérondif et infinitif","Préposition + -ing (look forward to + -ing)","B2",
"Après une <b>préposition</b>, le verbe est toujours en <b>-ing</b> : <i>thank you for helping, without saying, by using, instead of waiting, before leaving, interested in joining</i>.<br>Piège : certains <b>to</b> sont des prépositions : <i>look forward to, be used to, be committed to, object to, in addition to</i> + <b>-ing</b>.",
[["Thank you for helping us.","Merci de nous avoir aidés."],["We look forward to seeing you next week.","Nous avons hâte de vous voir la semaine prochaine."],["You can save time by using the online form.","Vous pouvez gagner du temps en utilisant le formulaire en ligne."],["She is used to working long hours.","Elle a l'habitude de travailler de longues heures."]],
"Le français dit « J'ai hâte <b>de</b> vous voir » (infinitif). En anglais, <i>I look forward to <b>see</b> you</i> est une faute classique : le <i>to</i> est une préposition, donc <i>look forward to <b>seeing</b></i>. Astuce : on peut remplacer ce <i>to</i> par un nom (<i>look forward to the meeting</i>).",
[Q("Thank you for ______ us with the installation.","helping",["help","to help","helped"],"Après la préposition <i>for</i> : <b>-ing</b>."),
Q("We look forward to ______ you at the conference next week.","seeing",["see","to see","saw"],"Dans <i>look forward to</i>, <i>to</i> est une préposition : <b>-ing</b>."),
Q("She left the meeting without ______ goodbye.","saying",["say","to say","said"],"Après <i>without</i> : <b>-ing</b>."),
Q("You can save time by ______ the online application form.","using",["use","to use","used"],"Après <i>by</i> : <b>-ing</b>."),
Q("She is used to ______ long hours, so overtime is not a problem.","working",["work","to work","worked"],"<i>Be used to</i> (avoir l'habitude de) est suivi de <b>-ing</b>.")]);

G("g:ger-infinitif-but","Gérondif et infinitif","Infinitif de but et structures (enable someone to...)","B2",
"<b>To + verbe</b> exprime le but : <i>I called the hotel to book a room.</i><br>Structures avec complément + <b>to</b> : <i>enable / allow / permit / require / encourage / force / invite / urge + personne + to + verbe</i>.<br><b>too + adjectif + to</b> (trop ... pour) ; <b>adjectif + enough + to</b> (assez ... pour).<br>Après <i>enable, allow, require</i> avec une personne, jamais de -ing ni de verbe nu.",
[["She called the hotel to book a room.","Elle a appelé l'hôtel pour réserver une chambre."],["The new system enables staff to process data faster.","Le nouveau système permet au personnel de traiter les données plus vite."],["The manager allowed us to leave early.","Le directeur nous a autorisés à partir plus tôt."],["The room is too small to hold forty people.","La salle est trop petite pour accueillir quarante personnes."]],
"Le français « permettre de faire » devient <i>enable <b>someone</b> to do</i> : on ne peut pas dire <i>enable to process</i> sans complément ni <i>enable processing</i> avec ce sens. Et « pour » devant un verbe de but se traduit <i>to</i>, pas <i>for</i>.",
[Q("She called the hotel ______ a room for Friday night.","to book",["booking","book","for book"],"Le but d'une action se dit <b>to</b> + verbe."),
Q("The new system enables staff ______ data much faster.","to process",["process","processing","processed"],"<i>Enable someone</i> + <b>to</b> + verbe."),
Q("The manager allowed us ______ early on Friday.","to leave",["leave","leaving","left"],"<i>Allow someone</i> + <b>to</b> + verbe."),
Q("The meeting room is too small ______ forty people.","to hold",["hold","holds","for hold"],"Structure <b>too + adjectif + to</b> + verbe."),
Q("The new policy requires all visitors ______ at the front desk.","to sign in",["sign in","signing in","signed in"],"<i>Require someone</i> + <b>to</b> + verbe.")]);

/* ===== RELATIVES ===== */
G("g:rel-who-which-that-whose","Relatives","who / which / that / whose","B1",
"<b>who</b> (ou <i>that</i>) : personnes ; <b>which</b> (ou <i>that</i>) : choses ; <b>whose</b> + nom : possession (<i>the company whose headquarters ...</i>).<br><b>that</b> est obligatoire après <i>everything, all, nothing, something, the only, the first</i>.<br>Relative <b>explicative</b> (entre virgules) : jamais <i>that</i>, seulement <i>who / which</i>.<br>Le pronom peut disparaître s'il est complément : <i>the software (that) we installed</i>.",
[["The manager who hired me is on leave.","Le directeur qui m'a embauché est en congé."],["The software which we installed is very fast.","Le logiciel que nous avons installé est très rapide."],["The company whose headquarters are in Seoul has a branch here.","L'entreprise dont le siège est à Séoul a une agence ici."],["The report, which was published in May, shows a profit.","Le rapport, publié en mai, fait apparaître un bénéfice."]],
"Le français « qui / que / dont » ne se calque pas : <i>whose</i> (dont, possession) est suivi directement du nom, sans article : <i>whose headquarters</i>. Ne répétez pas le pronom : <i>the software which we installed <b>it</b></i> est faux.",
[Q("The manager ______ hired me is on leave this week.","who",["which","whose","what"],"Antécédent = une personne, sujet de <i>hired</i> : <b>who</b>."),
Q("The software ______ we installed last month is very fast.","which",["who","whose","what"],"Antécédent = une chose : <b>which</b> (ou <i>that</i>)."),
Q("The company ______ headquarters are in Seoul has a branch here.","whose",["who","which","that"],"Possession (les sièges de l'entreprise) : <b>whose</b> + nom."),
Q("Everything ______ was discussed in the meeting is confidential.","that",["which","what","who"],"Après <i>everything</i>, on emploie <b>that</b>."),
Q("The annual report, ______ was published in May, shows a profit.","which",["that","who","what"],"Relative explicative (entre virgules) : <i>that</i> est impossible, il faut <b>which</b>.")]);

G("g:rel-where-when-prep","Relatives","where / when / why et prépositions","B2",
"<b>where</b> : lieu (<i>the building where we work</i>) ; <b>when</b> : moment (<i>the day when we signed</i>) ; <b>why</b> : cause (<i>the reason why</i>).<br>Préposition + pronom : à la fin (courant) ou avant le pronom (formel) : <i>the company I work for / the company for which I work</i>.<br>Après une préposition : <b>whom</b> (personnes) ou <b>which</b> (choses), jamais <i>that</i> ni <i>who</i>.",
[["The building where our office is located was built in 1990.","L'immeuble où se trouve notre bureau a été construit en 1990."],["I remember the day when we signed the contract.","Je me souviens du jour où nous avons signé le contrat."],["That is the reason why we changed suppliers.","C'est la raison pour laquelle nous avons changé de fournisseur."],["The colleague with whom I worked has resigned.","Le collègue avec qui je travaillais a démissionné."]],
"Le français « où » couvre lieu et temps ; l'anglais distingue <i>where</i> (lieu) et <i>when</i> (temps). Et « avec qui » ne donne pas <i>with that</i> : après préposition, <i>with <b>whom</b></i>. Autre piège : <i>the building where we work <b>in</b></i> (préposition en trop).",
[Q("The building ______ our office is located was built in 1990.","where",["when","who","which"],"Antécédent = un lieu : <b>where</b>."),
Q("I remember the day ______ we signed the contract.","when",["where","who","whose"],"Antécédent = un moment : <b>when</b>."),
Q("That is the reason ______ we changed suppliers.","why",["where","who","whose"],"Après <i>reason</i> : <b>why</b>."),
Q("The company for ______ she works is based in Dubai.","which",["that","who","where"],"Après une préposition (<i>for</i>), on ne peut pas employer <i>that</i> : <b>which</b>."),
Q("The colleague with ______ I worked on the project has resigned.","whom",["who","which","whose"],"Préposition + personne : <b>whom</b>.")]);

G("g:rel-reduites","Relatives","Relatives réduites (the documents attached, the man standing)","B2",
"On peut supprimer <i>who/which/that + be</i> :<br><b>participe passé</b> (sens passif) : <i>the documents (which are) attached, the products (that are) made in our factory</i> ;<br><b>participe présent</b> (sens actif) : <i>the man (who is) standing at the desk, customers (who) purchase goods</i> ;<br><b>to + verbe</b> après <i>first, last, only</i> : <i>the first person to arrive</i>.<br>Ne gardez jamais <i>which</i> ou <i>who</i> devant le participe seul.",
[["Please read the documents attached to this email.","Veuillez lire les documents joints à cet e-mail."],["The man standing at the reception desk is our new director.","L'homme qui se tient à la réception est notre nouveau directeur."],["The products made in our factory are exported worldwide.","Les produits fabriqués dans notre usine sont exportés dans le monde entier."],["Employees involved in the project will receive a bonus.","Les employés impliqués dans le projet recevront une prime."]],
"Le français dit « les documents joints » avec un participe : même idée en anglais, mais attention au sens. Ce qui est <b>subi</b> prend -ed (<i>attached, made, involved</i>), ce qui <b>agit</b> prend -ing (<i>standing, purchasing</i>). N'écrivez pas <i>the documents which attached</i>.",
[Q("Please read the documents ______ to this email.","attached",["attach","attaching","which attached"],"Les documents sont joints par l'expéditeur (passif) : <b>attached</b>."),
Q("The man ______ at the reception desk is our new director.","standing",["stood","stand","who standing"],"L'homme accomplit l'action (actif) : <b>standing</b>."),
Q("The products ______ in our factory are exported worldwide.","made",["making","make","which made"],"Les produits sont fabriqués (passif) : <b>made</b>."),
Q("Employees ______ in the project will receive a bonus.","involved",["involving","involve","who involved"],"Les employés sont impliqués (passif) : <b>involved</b>."),
Q("Customers ______ goods online can return them within 30 days.","purchasing",["purchased","purchase","to purchasing"],"Les clients achètent (actif) : <b>purchasing</b> (= who purchase).")]);

/* ===== ACCORDS ===== */
G("g:acc-sujets-longs","Accords","Accord sujet-verbe avec des sujets longs","B2",
"Le verbe s'accorde avec le <b>nom noyau</b> du sujet, pas avec le nom le plus proche du verbe.<br><i>The <u>list</u> of new products <b>is</b> on the website.</i><br>Les groupes introduits par <i>of, in, on, with, along with, together with, as well as, in addition to</i> ne changent pas l'accord.<br>Astuce : barrez mentalement tout ce qui est entre le nom noyau et le verbe.",
[["The list of new products is on the website.","La liste des nouveaux produits est sur le site."],["The managers who attended the seminar were very satisfied.","Les directeurs qui ont assisté au séminaire étaient très satisfaits."],["The quality of our services has improved significantly.","La qualité de nos services s'est nettement améliorée."],["The CEO, along with two directors, is attending the meeting.","Le PDG, ainsi que deux directeurs, assiste à la réunion."]],
"Le nom pluriel juste avant le verbe attire : <i>The list of new products <b>are</b></i> est une erreur fréquente. De même, <i>along with / together with</i> n'ajoutent pas de sujet : <i>The CEO, along with two directors, <b>are</b></i> est faux.",
[Q("The list of new products ______ on the website.","is",["are","were","have been"],"Le noyau est <i>list</i> (singulier) : <b>is</b>."),
Q("The managers who attended the seminar ______ very satisfied.","were",["was","has been","is"],"Le noyau est <i>managers</i> (pluriel), au passé : <b>were</b>."),
Q("The quality of our services ______ improved significantly this year.","has",["have","are","having"],"Le noyau est <i>quality</i> (singulier), présent perfect : <b>has</b> improved."),
Q("The CEO, along with two directors, ______ attending the meeting today.","is",["are","were","have been"],"<i>Along with</i> n'ajoute pas de sujet : le verbe s'accorde avec <i>CEO</i> : <b>is</b>."),
Q("The cost of the repairs, in addition to the expenses for new equipment, ______ our budget.","exceeds",["exceed","are exceeding","have exceeded"],"Le noyau est <i>cost</i> (singulier) : <b>exceeds</b>.")]);

G("g:acc-every-number","Accords","every / each / a number of / the number of","B2",
"<b>every, each, everyone, everybody</b> + verbe <b>singulier</b> (<i>Every employee has</i>) ; <i>each of the + pluriel</i> + verbe singulier.<br><b>A number of</b> + pluriel = plusieurs, + verbe <b>pluriel</b> (<i>A number of customers have complained</i>).<br><b>The number of</b> + pluriel = le nombre de, + verbe <b>singulier</b> (<i>The number of applicants has increased</i>).<br>Même logique : <i>a variety of, a range of</i> (pluriel) / <i>the variety of, the range of</i> (singulier).",
[["Every employee has a security badge.","Chaque employé a un badge de sécurité."],["Each of the departments has its own budget.","Chaque service a son propre budget."],["A number of customers have complained about the delay.","Plusieurs clients se sont plaints du retard."],["The number of applicants has increased this year.","Le nombre de candidats a augmenté cette année."]],
"« Un nombre de » et « le nombre de » se ressemblent mais s'accordent différemment : <i>A number of ... <b>have</b></i> (= plusieurs) et <i>The number of ... <b>has</b></i> (= le chiffre). Et <i>everyone</i> reste singulier même si, en français, « tout le monde » donne parfois un pluriel.",
[Q("Every employee ______ a security badge.","has",["have","having","are having"],"<i>Every</i> + nom singulier + verbe singulier : <b>has</b>."),
Q("Each of the departments ______ its own budget.","has",["have","having","are"],"<i>Each of the</i> + pluriel garde un verbe singulier : <b>has</b>."),
Q("A number of customers ______ complained about the delay.","have",["has","is","was"],"<i>A number of</i> = plusieurs, verbe pluriel : <b>have</b>."),
Q("The number of applicants ______ increased this year.","has",["have","are","were"],"<i>The number of</i> = le nombre, noyau singulier : <b>has</b>."),
Q("Everyone in the department ______ invited to the party on Friday.","is",["are","were","have"],"<i>Everyone</i> est singulier : <b>is</b>.")]);

G("g:acc-there-is-are","Accords","there is / there are","A2",
"<b>There is</b> + singulier ou indénombrable : <i>There is a meeting at 3 p.m., There is no information.</i><br><b>There are</b> + pluriel : <i>There are many reasons.</i><br>Autres temps : <i>there was / were, there has / have been, there will be</i>.<br>Le verbe s'accorde avec le groupe nominal qui <b>suit</b>, pas avec <i>there</i>.<br>« Il y a » ne se traduit jamais par <i>it has</i> ni <i>it is</i>.",
[["There is a meeting at 3 p.m.","Il y a une réunion à 15 heures."],["There are many reasons to choose our company.","Il y a de nombreuses raisons de choisir notre entreprise."],["Last year there were two vacancies in the finance team.","L'an dernier, il y avait deux postes vacants au service financier."],["There has been a sharp increase in prices since January.","Il y a eu une forte hausse des prix depuis janvier."]],
"Le français « il y a » est invariable ; l'anglais accorde : <i>There <b>are</b> two options</i>. Une faute fréquente : <i>There is many reasons</i>. Et « il y a » (depuis) ne se dit pas <i>there is</i> : « il y a deux ans » = <i>two years ago</i>.",
[Q("There ______ a meeting at 3 p.m. in the main conference room.","is",["are","have","has"],"<i>A meeting</i> est singulier : <b>there is</b>."),
Q("There ______ many reasons to choose our company.","are",["is","has","have"],"<i>Reasons</i> est pluriel : <b>there are</b>."),
Q("Last year there ______ two vacancies in the finance team.","were",["was","are","have"],"Pluriel (<i>two vacancies</i>) au passé (<i>last year</i>) : <b>there were</b>."),
Q("There ______ a sharp increase in prices since January.","has been",["have been","was","is"],"<i>Since January</i> exige le present perfect, avec un singulier : <b>there has been</b>."),
Q("There ______ no information about the delay yet.","is",["are","have","has"],"<i>Information</i> est indénombrable, donc singulier : <b>there is</b>.")]);

})();
