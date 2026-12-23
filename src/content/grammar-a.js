// Grammaire et conjugaison, lot A : Temps (10 fiches)
(function(){
const PAT=[1,3,0,2,2,0,3,1,0,2,1,3,3,1,2,0];
const G=(id,cat,title,lvl,rule,ex,trap,raw,table)=>{
  const base=BANK.grammar.length*5;
  const qs=raw.map((r,j)=>{const a=PAT[(base+j)%16];const w=r[2].slice();const o=[];for(let i=0;i<4;i++)o.push(i===a?r[1]:w.shift());return {q:r[0],o,a,x:r[3]};});
  const g={id,cat,title,lvl,rule,ex,trap,qs}; if(table)g.table=table; BANK.grammar.push(g);
};

G('g:present-simple-continuous','Temps','Présent simple ou présent continu','A2',
"<b>Présent simple</b> : habitudes, horaires, vérités générales (<i>always, usually, every day</i>). Le verbe prend un <b>-s</b> à la 3e personne.<br><b>Présent continu</b> (be + V-ing) : action en cours maintenant ou situation temporaire (<i>now, at the moment, currently, this week</i>).",
[["The shop opens at nine every morning.","Le magasin ouvre à neuf heures tous les matins."],["We are currently updating our database.","Nous mettons actuellement à jour notre base de données."],["She usually works from home, but this week she is working at the head office.","Elle travaille d’habitude à domicile, mais cette semaine elle travaille au siège."]],
"En français, « je travaille » sert pour l’habitude comme pour l’action en cours. En anglais, <i>I work</i> = habitude, <i>I am working</i> = en ce moment. Les marqueurs <i>at the moment</i> et <i>currently</i> imposent le continu.",
[["Our bank ______ at 9 a.m. on weekdays.","opens",["is opening","open","opening"],"Horaire fixe : présent simple, avec -s à la 3e personne."],
 ["Please wait. Ms. Chen ______ a client call at the moment.","is taking",["takes","take","taking"],"« At the moment » appelle le présent continu : be + V-ing."],
 ["Mr. Davis ______ to the office by train every day.","travels",["is traveling","travel","traveling"],"« Every day » indique une habitude : présent simple, avec -s."],
 ["The company ______ new software this month, so the system is slow.","is testing",["tests","test","tested"],"Situation temporaire en cours (this month, le système est lent) : présent continu."],
 ["Most employees ______ lunch at their desks, but today everyone ______ in the cafeteria.","eat / is eating",["are eating / eats","eat / eat","eats / is eating"],"Habitude (most employees) au présent simple ; situation exceptionnelle (today) au continu. Everyone est singulier."]]);

G('g:past-simple-present-perfect','Temps','Prétérit ou present perfect','B1',
"<b>Prétérit</b> : fait terminé à un moment passé précis (<i>yesterday, last week, in 2022, ago</i>).<br><b>Present perfect</b> (have + participe passé) : lien avec le présent — expérience, résultat, période non terminée (<i>already, yet, just, ever, never, so far, this week</i>).",
[["We signed the contract last Tuesday.","Nous avons signé le contrat mardi dernier."],["We have already signed the contract.","Nous avons déjà signé le contrat."],["Have you ever worked abroad?","Avez-vous déjà travaillé à l’étranger ?"],["Sales have risen by 5% this quarter.","Les ventes ont augmenté de 5 % ce trimestre."]],
"Le passé composé français sert pour les deux : « j’ai signé hier » se dit <i>I signed yesterday</i>. On n’emploie jamais <i>have signed</i> avec <i>yesterday, last week, ago</i> ou une date précise.",
[["The board ______ the budget yesterday.","approved",["has approved","approves","have approved"],"« Yesterday » situe l’action à un moment précis du passé : prétérit."],
 ["We ______ our quarterly report yet.","haven’t finished",["don’t finish","aren’t finishing","finished"],"« Yet » dans une phrase négative appelle le present perfect."],
 ["Mr. Ito joined the firm in 2019 and ______ here ever since.","has worked",["worked","works","is working"],"« Ever since » relie le passé au présent : present perfect."],
 ["Ms. Roy ______ to Madrid two weeks ago.","moved",["has moved","had moved","moves"],"« Ago » est incompatible avec le present perfect : prétérit."],
 ["So far this week, our team ______ three new contracts.","has won",["won","wins","had won"],"« So far this week » : période non terminée, donc present perfect."]]);

G('g:since-for-ago','Temps','Since, for et ago','B1',
"<b>since</b> + point de départ (<i>since 2020, since Monday, since I joined</i>).<br><b>for</b> + durée (<i>for three years, for a week</i>).<br><b>ago</b> + durée, avec le <b>prétérit</b> (<i>three years ago</i>).<br><i>Since</i> et <i>for</i> se construisent avec le present perfect, pas avec le présent simple.",
[["I have worked here since 2018.","Je travaille ici depuis 2018."],["She has managed the team for six years.","Elle dirige l’équipe depuis six ans."],["The factory opened ten years ago.","L’usine a ouvert il y a dix ans."],["We have not heard from them since last May.","Nous n’avons pas de nouvelles d’eux depuis mai dernier."]],
"« Depuis » se traduit par <i>since</i> (début) ou <i>for</i> (durée). « Il y a » = <i>ago</i>, placé après la durée. Et le français « je vis ici depuis 2019 » devient <i>I have lived here</i>, jamais <i>I live here since</i>.",
[["Mr. Kim has worked in logistics ______ 2015.","since",["for","ago","during"],"2015 est un point de départ : since."],
 ["The printer has been broken ______ three days.","for",["since","ago","from"],"Three days est une durée : for."],
 ["We opened our first branch five years ______.","ago",["since","for","before"],"Avec une durée située dans le passé, on utilise ago + prétérit."],
 ["She ______ at this company since she graduated.","has worked",["works","worked","is working"],"Since exige le present perfect (ou le continu perfect)."],
 ["Choose the correct sentence.","I have known Mr. Ross for ten years.",["I know Mr. Ross since ten years.","I have known Mr. Ross since ten years.","I know Mr. Ross for ten years ago."],"Durée = for ; le verbe est au present perfect. Since ten years et ago avec for sont des erreurs."]]);

G('g:present-perfect-continuous','Temps','Present perfect continu','B1',
"<b>have / has been + V-ing</b> : action commencée dans le passé et <b>toujours en cours</b>, ou qui vient de s’arrêter avec un résultat visible. On insiste sur la <b>durée</b> (<i>for, since, all day, lately, how long</i>).<br>Les verbes d’état (<i>know, be, own</i>) restent au present perfect simple.",
[["We have been waiting for the shipment since Monday.","Nous attendons la livraison depuis lundi."],["How long have you been working on this proposal?","Depuis combien de temps travaillez-vous sur cette proposition ?"],["She is tired because she has been traveling all week.","Elle est fatiguée car elle voyage toute la semaine."],["Prices have been rising lately.","Les prix augmentent ces derniers temps."]],
"Le français emploie le présent (« j’attends depuis lundi »). L’anglais exige <i>have been waiting</i> ; <i>I wait since Monday</i> est faux. Avec un verbe d’état : <i>I have known him for years</i>, pas <i>I have been knowing</i>.",
[["We ______ for the supplier’s reply since this morning.","have been waiting",["are waiting","wait","waited"],"Action commencée ce matin et toujours en cours : present perfect continu."],
 ["How long ______ the team ______ on this project?","has / been working",["does / work","is / working","had / working"],"« How long » + action qui continue : has been working."],
 ["The roads are wet because it ______ since midnight.","has been raining",["rains","is rained","rained"],"Since + action commencée à minuit et qui vient juste de s’arrêter (routes mouillées) : present perfect continu."],
 ["I ______ Ms. Cho for over ten years.","have known",["have been knowing","am knowing","know"],"Know est un verbe d’état : pas de forme en -ing ; present perfect simple avec for."],
 ["Sales ______ steadily since the new campaign started.","have been increasing",["are increasing","increased","increase"],"Since + évolution continue jusqu’à maintenant : present perfect continu."]]);

G('g:past-perfect','Temps','Past perfect (plus-que-parfait)','B2',
"<b>had + participe passé</b> : action <b>antérieure à une autre action passée</b>. Marqueurs : <i>before, by the time, already, after, when</i>.<br><i>By the time we arrived, the meeting had started.</i><br>Si l’ordre est évident avec <i>before / after</i>, le prétérit suffit.",
[["The train had left when we reached the station.","Le train était parti quand nous sommes arrivés à la gare."],["She told us that she had already sent the invoice.","Elle nous a dit qu’elle avait déjà envoyé la facture."],["By the time the CEO arrived, the staff had prepared the room.","Quand le PDG est arrivé, le personnel avait préparé la salle."],["We had not met before the conference.","Nous ne nous étions jamais rencontrés avant la conférence."]],
"Il faut deux actions passées pour utiliser <i>had</i>. Ne mettez pas les deux verbes au prétérit si l’une précède clairement l’autre : <i>When I arrived, he had left</i> (il était déjà parti) ≠ <i>he left</i> (il est parti ensuite).",
[["When I called the client, she ______ the office.","had already left",["already leaves","is already leaving","will already leave"],"Le départ précède l’appel, tous deux au passé : past perfect."],
 ["By the time the auditors came, we ______ all the files.","had organized",["organize","have organized","were organizing"],"« By the time » + prétérit : l’action antérieure est au past perfect."],
 ["We could not enter because we ______ our badges at home.","had left",["leave","have left","were leaving"],"Cause antérieure à « could not enter » : past perfect."],
 ["She said that she ______ the contract before the meeting.","had signed",["signs","has signed","would sign"],"Après un verbe introducteur au passé, l’action antérieure se met au past perfect."],
 ["The flight ______ before we got to the gate.","had departed",["has departed","departs","was departing"],"« Before we got » (prétérit) : l’action plus ancienne est au past perfect."]]);

G('g:futures-will-going-to','Temps','Les futurs : will, going to, présent à valeur de futur','B1',
"<b>will</b> : décision spontanée, promesse, offre, prévision.<br><b>be going to</b> : intention déjà prise, ou prévision fondée sur un indice visible.<br><b>Présent continu</b> : rendez-vous arrangé.<br><b>Présent simple</b> : horaire officiel (<i>The train leaves at 6</i>).",
[["I’ll send you the file right away.","Je vous envoie le fichier tout de suite."],["We are going to open a new store in Lyon.","Nous allons ouvrir un nouveau magasin à Lyon."],["I am meeting the director at 3 p.m. tomorrow.","Je rencontre la directrice demain à 15 h."],["The conference starts on March 5.","La conférence commence le 5 mars."]],
"Le futur français (« je ferai ») ne se traduit pas toujours par <i>will</i>. Pour un projet déjà décidé, préférez <i>going to</i> ou le présent continu ; réservez <i>will</i> aux décisions prises sur le moment, aux offres et aux promesses.",
[["A: The phone is ringing. B: I ______ it.","will get",["have been getting","get","got"],"Décision prise au moment de parler : will."],
 ["Look at those clouds. It ______ rain.","is going to",["will to","going to","is go to"],"Prévision fondée sur un indice visible : be going to."],
 ["The train to Leeds ______ at 7:45 tomorrow.","leaves",["would leave","has left","leave"],"Horaire officiel : présent simple, avec -s."],
 ["We ______ the new client at the airport at noon; everything is arranged.","are meeting",["met","meeting","have met"],"Rendez-vous arrangé : présent continu à valeur de futur."],
 ["We’ve decided: we ______ our offices to Dublin next year.","are going to move",["will moving","moved","are move"],"Décision déjà prise : be going to + base verbale."]]);

G('g:future-time-clauses','Temps','Futur dans les subordonnées de temps (when + présent)','B1',
"Après <b>when, as soon as, before, after, until, once, by the time, as long as, if</b>, on utilise le <b>présent</b> (simple ou perfect) même si le sens est futur.<br><i>I will call you when I arrive.</i><br><i>Will</i> reste uniquement dans la proposition principale.",
[["I will call you as soon as the shipment arrives.","Je vous appellerai dès que la livraison arrivera."],["We will not start until everyone has arrived.","Nous ne commencerons pas avant que tout le monde soit arrivé."],["When you finish the report, please send it to me.","Quand vous aurez fini le rapport, envoyez-le-moi."],["Before we sign, we will check every clause.","Avant de signer, nous vérifierons chaque clause."]],
"Le français met le futur après « quand » et « dès que » (« quand il arrivera »). En anglais, <i>when he will arrive</i> est faux : on écrit <i>when he arrives</i>.",
[["I will contact you when the report ______.","is ready",["will be ready","would be ready","was being ready"],"Après when, on emploie le présent même pour un futur."],
 ["We will not begin the meeting until Mr. Ford ______.","arrives",["will arrive","would arrive","arrived"],"Until + présent simple pour un événement futur."],
 ["As soon as the payment ______, we will ship the order.","is received",["will be received","will receive","received"],"As soon as + présent (ici au passif) ; will reste dans la principale."],
 ["Please turn off the lights before you ______ the office tonight.","leave",["will leave","would leave","left"],"Before + présent simple, même avec « tonight »."],
 ["By the time the client ______, we will have finished the presentation.","arrives",["will arrive","is arrived","will have arrived"],"By the time + présent simple ; la principale est au future perfect."]]);

G('g:time-markers-toeic','Temps','Marqueurs de temps typiques du TOEIC','B1',
"Le marqueur de temps dicte la forme verbale :<br><b>Prétérit</b> : <i>yesterday, last week, in 2021, ago, earlier</i><br><b>Present perfect</b> : <i>already, yet, just, so far, recently, lately, since, for</i><br><b>Présent simple</b> : <i>every day, usually, often</i><br><b>Présent continu</b> : <i>now, currently, at the moment</i><br><b>Futur</b> : <i>tomorrow, next month, soon</i><br><b>Future perfect</b> : <i>by the end of the year, by 2030</i> (will have + pp)",
[["The new policy was introduced last month.","La nouvelle politique a été introduite le mois dernier."],["We have recently hired two analysts.","Nous avons récemment embauché deux analystes."],["By next June, the company will have doubled its staff.","D’ici juin prochain, l’entreprise aura doublé ses effectifs."],["Mr. Stone is currently on a business trip.","M. Stone est actuellement en déplacement professionnel."]],
"Au Part 5, repérez d’abord le marqueur. Attention à <i>actually</i> (en fait) qui n’est pas « actuellement » : c’est <i>currently</i>. Et <i>by + date</i> appelle souvent le future perfect.",
[["The warehouse ______ last Friday.","closed",["closes","has closed","will close"],"« Last Friday » : prétérit."],
 ["Our team ______ the first phase so far.","has completed",["completed","completes","will complete"],"« So far » : present perfect."],
 ["Ms. Gray ______ in a meeting at the moment.","is",["was","will be","has been"],"« At the moment » : présent."],
 ["By the end of this year, we ______ ten new branches.","will have opened",["open","opened","have opened"],"« By the end of this year » : future perfect."],
 ["We ______ any complaints about the new service lately.","haven’t received",["hadn’t received","don’t receive","won’t receive"],"« Lately » s’emploie avec le present perfect."]]);

G('g:past-continuous-simple','Temps','Past continuous et prétérit','B1',
"<b>Past continuous</b> (was / were + V-ing) : action <b>en cours</b> à un moment passé, ou action longue interrompue.<br><b>Prétérit</b> : action courte qui interrompt, ou succession d’actions.<br><i>While / as</i> + continu ; <i>when</i> + prétérit pour l’interruption.",
[["I was reading the contract when the phone rang.","Je lisais le contrat quand le téléphone a sonné."],["While she was presenting, the projector stopped.","Pendant qu’elle faisait sa présentation, le projecteur s’est arrêté."],["At 10 a.m. yesterday, we were interviewing candidates.","Hier à 10 h, nous recevions des candidats en entretien."],["The manager entered, sat down, and opened the file.","Le directeur est entré, s’est assis et a ouvert le dossier."]],
"L’imparfait français correspond à <i>was / were + -ing</i> pour une action en cours, mais pas pour un fait passé complet ou une succession d’actions, qui prennent le prétérit.",
[["The power went out while we ______ the presentation.","were rehearsing",["rehearsed","have rehearsed","rehearse"],"« While » introduit l’action longue : past continuous."],
 ["At 3 p.m. yesterday, the technicians ______ the server.","were repairing",["repaired","repair","have repaired"],"Action en cours à un moment précis du passé : past continuous."],
 ["I ______ my email when the system crashed.","was checking",["check","have checked","am checking"],"Action longue interrompue par une action courte (crashed)."],
 ["She ______ the door, ______ in, and greeted the guests.","opened / walked",["was opening / walking","opens / walked","was opened / walks"],"Succession d’actions terminées : prétérit."],
 ["While the clerk ______ the invoice, the client ______ a question.","was typing / asked",["is typing / asked","was typing / asks","typed / was asking"],"Action longue (continu) puis action courte qui l’interrompt (prétérit)."]]);

G('g:stative-verbs','Temps','Verbes d’état : pas de forme en -ing','B1',
"Certains verbes décrivent un état, pas une action : <b>know, understand, believe, want, need, like, prefer, own, belong, seem, cost, mean, remember</b>. On les met au présent simple, pas au continu.<br>Certains ont deux sens : <i>have</i> (posséder = état ; <i>have a meeting</i> = action), <i>think</i> (avoir une opinion / réfléchir).",
[["I need more information about the price.","J’ai besoin de plus d’informations sur le prix."],["This model costs 200 euros.","Ce modèle coûte 200 euros."],["We are having a meeting right now.","Nous avons une réunion en ce moment."],["I think that the plan is realistic.","Je pense que le plan est réaliste."]],
"Le français ne pose pas de problème (« je veux », « je sais »), mais en anglais <i>I am wanting</i> et <i>I am knowing</i> sont faux. Même avec <i>now</i>, on dit <i>I need</i>, <i>I understand</i>.",
[["We ______ a larger office, so we are looking for a new building.","need",["are needing","needing","needs"],"Need est un verbe d’état : présent simple."],
 ["This jacket ______ to Mr. Lopez.","belongs",["is belonging","belong","belonging"],"Belong ne prend pas -ing ; sujet singulier, donc -s."],
 ["I ______ what you mean, but I disagree.","understand",["am understanding","understood","understands"],"Understand est un verbe d’état : présent simple."],
 ["Ms. Wu ______ a conference call at the moment.","is having",["has","have","having"],"Ici have signifie « tenir » (action) : le continu est possible."],
 ["They ______ about moving to a bigger office at the moment, but nothing is decided yet.","are thinking",["think","thinks","thought"],"Think au sens de « réfléchir » (action en cours) accepte le continu."]]);
})();

// Conjugaison (6 fiches)
(function(){
const PAT=[1,3,0,2,2,0,3,1,0,2,1,3,3,1,2,0];
const G=(id,cat,title,lvl,rule,ex,trap,raw,table)=>{
  const base=BANK.grammar.length*5;
  const qs=raw.map((r,j)=>{const a=PAT[(base+j)%16];const w=r[2].slice();const o=[];for(let i=0;i<4;i++)o.push(i===a?r[1]:w.shift());return {q:r[0],o,a,x:r[3]};});
  const g={id,cat,title,lvl,rule,ex,trap,qs}; if(table)g.table=table; BANK.grammar.push(g);
};

G('g:third-person-s','Conjugaison','La 3e personne du singulier (-s, -es, -ies)','A1',
"Au présent simple, <b>he / she / it</b> prend <b>-s</b> : <i>works</i>.<br><b>-es</b> après s, sh, ch, x, z, o : <i>watches, fixes, goes</i>.<br>Consonne + y → <b>-ies</b> : <i>studies</i> (voyelle + y : <i>plays</i>). <i>Have</i> → <b>has</b>.<br>Après <i>does / doesn’t</i>, le verbe reste à la base : <i>Does she work?</i>",
[["The manager checks the schedule every morning.","Le directeur vérifie le planning tous les matins."],["She tries to answer every email.","Elle essaie de répondre à tous les e-mails."],["My assistant has the keys.","Mon assistante a les clés."],["He does not work on Fridays.","Il ne travaille pas le vendredi."]],
"Deux fautes classiques : oublier le -s (<i>He work</i>) ou le mettre deux fois (<i>Does she works?</i>). Les sujets collectifs ou indénombrables (<i>everyone, the staff, news</i>) se conjuguent à la 3e personne du singulier.",
[["Ms. Park ______ the accounts every Friday.","checks",["check","checkes","checking"],"Sujet à la 3e personne du singulier : -s."],
 ["The company ______ a new product each year.","launches",["launch","launchs","launchies"],"Verbe en -ch : on ajoute -es."],
 ["Does your assistant ______ English?","speak",["speaks","speaking","spoke"],"Après does, le verbe reste à la base."],
 ["He ______ to the gym after work.","goes",["go","gos","going"],"Verbe en -o : -es à la 3e personne."],
 ["Everyone in the department ______ the new rules.","knows",["know","are knowing","knowing"],"Everyone est singulier : -s. Know est un verbe d’état, sans -ing."]]);

G('g:ing-ed-spelling','Conjugaison','Orthographe des formes en -ing et -ed','A2',
"<b>-e muet</b> tombe : <i>make → making</i>, mais on ajoute seulement -d : <i>postpone → postponed</i>.<br><b>Consonne doublée</b> si le mot finit par consonne-voyelle-consonne accentuée : <i>stop → stopping / stopped, begin → beginning</i> (mais <i>visit → visiting</i>, <i>open → opened</i>).<br><b>Consonne + y</b> : <i>study → studied</i>, mais <i>studying</i>. Voyelle + y : <i>played, enjoying</i>.<br><b>-ie</b> → <i>-ying</i> : <i>lie → lying</i>.",
[["The meeting was postponed until Friday.","La réunion a été reportée à vendredi."],["We are planning a team event.","Nous préparons un événement d’équipe."],["She studied finance in Paris.","Elle a étudié la finance à Paris."],["The flight was delayed by two hours.","Le vol a été retardé de deux heures."]],
"Le français ne double pas les consonnes ainsi : <i>begining</i>, <i>stoped</i>, <i>studing</i> et <i>writting</i> sont des fautes fréquentes. Retenez : consonne-voyelle-consonne accentuée = on double (<i>beginning, preferred</i>).",
[["The firm is ______ a new branch in Berlin.","opening",["openning","opning","oppening"],"Open est accentué sur la 1re syllabe : pas de doublement."],
 ["The machine ______ working this morning.","stopped",["stoped","stopt","stopeed"],"Stop est court, consonne-voyelle-consonne : on double le p."],
 ["Mr. Dunn is ______ a letter to the supplier.","writing",["writting","writeing","wrighting"],"Write perd son e muet avant -ing, sans doublement."],
 ["Ms. Rossi ______ the contract carefully before signing it.","studied",["studyed","studed","studdied"],"Consonne + y devient -ied au prétérit."],
 ["The training session is ______ at 9 a.m.","beginning",["begining","beggining","begginning"],"Begin est accentué sur la dernière syllabe : on double le n."]]);

G('g:do-did-questions-negations','Conjugaison','Questions et négations avec do / does / did','A2',
"Au présent simple et au prétérit, questions et négations passent par <b>do / does / did + verbe à la base</b> : <i>Do you work here? She doesn’t know. Did they call?</i><br>Pas de <i>do</i> avec <b>be</b>, avec les <b>modaux</b>, ni quand l’interrogatif est sujet : <i>Who called?</i> (pas <i>who did call</i>).",
[["Does the store open on Sundays?","Le magasin ouvre-t-il le dimanche ?"],["We did not receive your invoice.","Nous n’avons pas reçu votre facture."],["What time did the meeting start?","À quelle heure la réunion a-t-elle commencé ?"],["Who sent this message?","Qui a envoyé ce message ?"]],
"Après <i>did</i>, le verbe reste à la base : <i>Did you received?</i> et <i>didn’t went</i> sont faux, car le passé est déjà porté par l’auxiliaire. Avec <i>be</i>, on inverse : <i>Are you ready?</i>",
[["______ the bank usually open on Saturdays?","Does",["Do","Is","Did"],"Sujet singulier au présent simple : does."],
 ["We ______ the package yesterday.","did not receive",["did not received","not received","do not receive"],"Négation du prétérit : did not + base verbale."],
 ["Who ______ the contract last week?","signed",["did sign","did signed","does sign"],"Quand who est sujet, on n’utilise pas l’auxiliaire do."],
 ["What time ______ your flight land yesterday?","did",["do","does","was"],"Question au prétérit : did + sujet + base verbale."],
 ["Where ______ Ms. Evans ______ before joining us?","did / work",["did / worked","does / worked","was / work"],"Did suffit à marquer le passé : le verbe reste à la base."]]);

G('g:be-have-do-auxiliaries','Conjugaison','Be, have, do : les trois auxiliaires','A2',
"<b>be</b> + V-ing (continu) ou + participe passé (passif) ; <b>have</b> + participe passé (perfect) ; <b>do</b> pour questions et négations au présent simple et au prétérit, et pour insister (<i>I do like it</i>).<br>Formes : be → am / is / are / was / were / been ; have → has / had ; do → does / did / done.<br>Ces verbes existent aussi comme verbes pleins : <i>be late, have lunch, do the work</i>.",
[["The report is being reviewed by the board.","Le rapport est en cours de révision par le conseil."],["She has finished her presentation.","Elle a terminé sa présentation."],["They were not informed about the change.","Ils n’ont pas été informés du changement."],["I do appreciate your help.","J’apprécie vraiment votre aide."]],
"Le français emploie « être » pour certains passés composés (« je suis arrivé »). En anglais, le perfect se forme <b>toujours avec have</b> : <i>I have arrived</i>, jamais <i>I am arrived</i>.",
[["Mr. Chen ______ arrived at the airport.","has",["is","does","have"],"Perfect = have / has + participe ; sujet singulier : has."],
 ["The team ______ working on the budget now.","is",["does","has","do"],"Présent continu = be + V-ing ; team est ici singulier."],
 ["The documents ______ sent yesterday.","were",["did","have","are"],"Passif au prétérit : were + participe passé."],
 ["We ______ not know about the problem until Monday.","did",["were","are","have"],"Négation du prétérit : did not + base verbale."],
 ["By noon yesterday, the staff ______ already finished the inventory.","had",["were","did","have"],"Past perfect : had + participe passé."]]);

G('g:question-tags','Conjugaison','Les question tags','B1',
"Après une phrase <b>affirmative</b>, le tag est <b>négatif</b> ; après une phrase <b>négative</b>, il est <b>positif</b>. Le tag reprend l’auxiliaire (ou <i>do / does / did</i>) et le pronom : <i>You work here, don’t you? He isn’t late, is he?</i><br>Cas spéciaux : <i>I am… aren’t I?</i> ; <i>Let’s… shall we?</i> ; impératif : <i>…, will you?</i>",
[["The meeting starts at ten, doesn’t it?","La réunion commence à dix heures, n’est-ce pas ?"],["You haven’t seen the report, have you?","Vous n’avez pas vu le rapport, n’est-ce pas ?"],["Ms. Lee sent the invoice, didn’t she?","Mme Lee a envoyé la facture, non ?"],["Let’s review the budget, shall we?","Révisons le budget, d’accord ?"]],
"Le français a un seul « n’est-ce pas ? ». En anglais il faut accorder l’auxiliaire, le temps et le pronom avec la phrase : dire <i>isn’t it?</i> partout est une erreur.",
[["You are the new manager, ______?","aren’t you",["don’t you","isn’t it","are you"],"Phrase affirmative avec be : tag négatif, même auxiliaire, pronom you."],
 ["The shipment arrived on time, ______?","didn’t it",["doesn’t it","hasn’t it","wasn’t it"],"Verbe au prétérit simple : tag avec did."],
 ["Mr. Brown hasn’t called yet, ______?","has he",["hasn’t he","does he","did he"],"Phrase négative : tag positif, même auxiliaire has."],
 ["Let’s start the meeting, ______?","shall we",["will we","don’t we","do we"],"Après Let’s, le tag est shall we."],
 ["I’m on the list, ______?","aren’t I",["am not I","amn’t I","isn’t it"],"Après I am, le tag usuel est aren’t I."]]);

G('g:short-answers','Conjugaison','Les réponses courtes','A2',
"Réponse brève = <b>Yes / No + sujet + auxiliaire</b> de la question, sans répéter le verbe : <i>Do you work here? — Yes, I do. / No, I don’t.</i> <i>Have they arrived? — Yes, they have.</i> <i>Can she come? — No, she can’t.</i><br>Le pronom remplace le nom ; l’auxiliaire est affirmatif ou négatif.",
[["“Is the manager in?” “Yes, she is.”","« La directrice est-elle là ? » « Oui. »"],["“Did you call the client?” “No, I didn’t.”","« Avez-vous appelé le client ? » « Non. »"],["“Have they signed?” “Yes, they have.”","« Ont-ils signé ? » « Oui. »"],["“Can you attend?” “I’m afraid I can’t.”","« Pouvez-vous venir ? » « Malheureusement non. »"]],
"Le français répond « oui » tout court. En anglais, on reprend l’auxiliaire de la question : <i>Is he in? — Yes, he is</i> (pas <i>Yes, he does</i>). Au Part 2 du TOEIC, la vraie réponse est souvent indirecte : <i>I’m not sure</i>, <i>Let me check</i>.",
[["“Does Mr. Ito work here?” “Yes, he ______.”","does",["is","works","do"],"On reprend l’auxiliaire de la question (does), avec he."],
 ["“Are the files ready?” “No, they ______.”","aren’t",["don’t","haven’t","isn’t"],"Question avec are : réponse avec are, accord avec they."],
 ["“Did you sign the form?” “Yes, I ______.”","did",["do","have","was"],"Question au prétérit avec did : réponse avec did."],
 ["“Have you met the new director?” “No, I ______.”","haven’t",["don’t","didn’t","am not"],"Question au present perfect : on répond avec have / haven’t."],
 ["“Will the store be open on Monday?” “Yes, it ______.”","will",["does","is","would"],"On reprend le modal de la question : will."]]);
})();

// Verbes irréguliers (8 fiches)
(function(){
const PAT=[1,3,0,2,2,0,3,1,0,2,1,3,3,1,2,0];
const G=(id,cat,title,lvl,rule,ex,trap,raw,table)=>{
  const base=BANK.grammar.length*5;
  const qs=raw.map((r,j)=>{const a=PAT[(base+j)%16];const w=r[2].slice();const o=[];for(let i=0;i<4;i++)o.push(i===a?r[1]:w.shift());return {q:r[0],o,a,x:r[3]};});
  const g={id,cat,title,lvl,rule,ex,trap,qs}; if(table)g.table=table; BANK.grammar.push(g);
};
const C='Verbes irréguliers';

G('g:irregular-same-forms',C,'Trois formes identiques : put, set, cut…','A2',
"Ces verbes ont la <b>même forme</b> à la base, au prétérit et au participe passé. Seul le contexte (marqueur de temps, auxiliaire, -s à la 3e personne) indique le temps.<br><i>Read</i> s’écrit pareil aux trois formes mais se prononce <b>/red/</b> au prétérit et au participe.",
[["We cut costs by ten percent last year.","Nous avons réduit les coûts de dix pour cent l’an dernier."],["The company has set a new sales target.","L’entreprise a fixé un nouvel objectif de ventes."],["The strike hit the whole industry.","La grève a touché tout le secteur."],["She has already put the files on your desk.","Elle a déjà posé les dossiers sur votre bureau."]],
"Rien ne change, donc on oublie le -s ou le temps : <i>She cut</i> (passé) mais <i>She cuts</i> (présent). Ne dites pas <i>putted</i>, <i>setted</i> ni <i>costed</i> (sauf <i>cost</i> = « estimer le coût », verbe régulier).",
[["The firm ______ its prices twice last year.","cut",["cutted","cuts","has cut"],"Cut est invariable ; « last year » impose le prétérit, sans -ed."],
 ["Mr. Hall has ______ the documents on the table.","put",["putted","putting","putes"],"Après has, on utilise le participe passé, identique à la base : put."],
 ["The repairs ______ the company 5,000 dollars last month.","cost",["costed","costs","costing"],"Cost est invariable et « last month » impose le prétérit."],
 ["Please ______ me know when the shipment arrives.","let",["lets","letting","leted"],"Après please (impératif), la base verbale let."],
 ["Ms. Kane ______ the report on the train yesterday.","read",["readed","reads","reading"],"Read est invariable à l’écrit ; au prétérit, il se prononce /red/."]],
[["put","put","put","mettre, poser"],["set","set","set","fixer, régler"],["cut","cut","cut","couper, réduire"],["let","let","let","laisser, permettre"],["cost","cost","cost","coûter"],["hit","hit","hit","frapper, atteindre"],["shut","shut","shut","fermer"],["spread","spread","spread","répandre, étaler"],["quit","quit","quit","quitter, arrêter"],["read","read","read","lire (prétérit /red/)"],["hurt","hurt","hurt","blesser, faire mal"]]);

G('g:irregular-ought-aught-old',C,'Prétérit = participe : -ought, -aught, -old','A2',
"Ces verbes ont la <b>même forme</b> au prétérit et au participe passé. Mémorisez les familles :<br><b>-ought</b> : bring, buy, think, seek, fight<br><b>-aught</b> : teach, catch<br><b>-old</b> : sell, tell, hold (<i>held</i>)",
[["The company bought a smaller competitor last year.","L’entreprise a racheté un concurrent plus petit l’an dernier."],["Ms. Lopez has taught marketing for ten years.","Mme Lopez enseigne le marketing depuis dix ans."],["We have sold all the tickets.","Nous avons vendu tous les billets."],["He told me that he had brought the samples.","Il m’a dit qu’il avait apporté les échantillons."]],
"Ne confondez pas <i>bought</i> et <i>brought</i> (acheter / apporter), ni <i>taught</i> et <i>thought</i>. Ne formez pas <i>teached</i>, <i>selled</i> ou <i>thinked</i>.",
[["The store ______ over 500 units last week.","sold",["selled","soled","sells"],"Sell → sold au prétérit."],
 ["Ms. Tanaka ______ the laptop to the meeting yesterday.","brought",["bought","bringed","brang"],"Bring → brought (apporter) ; bought signifierait « a acheté »."],
 ["Our trainer has ______ this course for years.","taught",["thought","teached","taughted"],"Teach → taught ; thought est le participe de think."],
 ["We have ______ new software for the HR team.","bought",["buyed","boughten","buys"],"Buy → bought, au prétérit comme au participe passé."],
 ["He ______ the director that the figures were wrong.","told",["tole","telled","tolded"],"Tell → told, au prétérit et au participe passé."]],
[["bring","brought","brought","apporter"],["buy","bought","bought","acheter"],["think","thought","thought","penser"],["teach","taught","taught","enseigner"],["catch","caught","caught","attraper, prendre"],["seek","sought","sought","chercher, solliciter"],["fight","fought","fought","se battre, lutter"],["sell","sold","sold","vendre"],["tell","told","told","dire, raconter"],["hold","held","held","tenir, organiser"]]);

G('g:irregular-t-endings',C,'Prétérit = participe : verbes en -t','A2',
"Famille en <b>-t</b> : prétérit et participe passé sont identiques.<br><b>send → sent, spend → spent, build → built, lend → lent</b> (d → t)<br><b>keep → kept, sleep → slept, feel → felt, leave → left, lose → lost, mean → meant, meet → met</b> (voyelle raccourcie)",
[["We sent the invoice on Monday.","Nous avons envoyé la facture lundi."],["The firm has spent a lot on advertising.","L’entreprise a beaucoup dépensé en publicité."],["They built a new factory in Poland.","Ils ont construit une nouvelle usine en Pologne."],["I left the report on your desk.","J’ai laissé le rapport sur votre bureau."]],
"Ne confondez pas <i>lose</i> (perdre, /luːz/) et <i>loose</i> (desserré). Attention à <i>meant</i> (/ment/) et <i>left</i> : <i>leave</i> signifie aussi « partir ». Ne dites pas <i>sended</i>, <i>spended</i> ou <i>keeped</i>.",
[["The bank ______ me a confirmation e-mail yesterday.","sent",["sended","sends","sent to"],"Send → sent au prétérit."],
 ["Mr. Li has ______ the contract in a safe place.","kept",["keeped","keeps","keep"],"Keep → kept au participe passé."],
 ["We ______ the old building and moved last June.","left",["leaved","lefted","leaves"],"Leave → left au prétérit."],
 ["The company has ______ over two million euros on research.","spent",["spended","spend","spenden"],"Spend → spent au participe passé."],
 ["She ______ the client at the airport before the conference.","met",["meeted","meets","meat"],"Meet → met au prétérit ; meat est un autre mot (viande)."]],
[["send","sent","sent","envoyer"],["spend","spent","spent","dépenser, passer (du temps)"],["build","built","built","construire"],["lend","lent","lent","prêter"],["keep","kept","kept","garder, conserver"],["leave","left","left","quitter, laisser"],["feel","felt","felt","ressentir, se sentir"],["meet","met","met","rencontrer"],["lose","lost","lost","perdre"],["sleep","slept","slept","dormir"],["mean","meant","meant","signifier, vouloir dire"]]);

G('g:irregular-same-pret-pp',C,'Prétérit = participe : make, pay, say, find…','A2',
"Autres verbes dont le <b>prétérit</b> et le <b>participe passé</b> sont identiques : <b>make → made, pay → paid, say → said, lead → led, find → found, win → won, hear → heard, have → had, get → got, sit → sat, stand → stood, understand → understood</b>.<br>Participe de <i>get</i> : <i>got</i> (UK), <i>gotten</i> (US).",
[["The firm paid all its suppliers on time.","L’entreprise a payé tous ses fournisseurs à temps."],["She has made a good impression on the board.","Elle a fait bonne impression auprès du conseil."],["We found a solution to the problem.","Nous avons trouvé une solution au problème."],["Our team won the contract last month.","Notre équipe a remporté le contrat le mois dernier."]],
"Ne formez pas <i>payed</i> (sauf sens marin), <i>maked</i>, <i>finded</i>. Attention à <i>said</i> (/sed/), <i>paid</i> et <i>understood</i> : <i>understanded</i> est faux.",
[["The manager ______ that the meeting was cancelled.","said",["sayed","says","sade"],"Say → said (prononcé /sed/)."],
 ["Ms. Kato has ______ the department since 2020.","led",["lead","leaded","lad"],"Lead → led au participe passé."],
 ["The customer ______ the invoice immediately.","paid",["payed","paying","pay"],"Pay → paid au prétérit."],
 ["Have you ______ the file that I sent you?","found",["find","finded","funded"],"Find → found au participe passé."],
 ["I ______ that the schedule had changed, so I called the client.","heard",["hear","heared","hurt"],"Hear → heard ; ne le confondez pas avec hurt."]],
[["make","made","made","faire, fabriquer"],["pay","paid","paid","payer"],["say","said","said","dire"],["have","had","had","avoir, posséder"],["lead","led","led","diriger, mener"],["find","found","found","trouver"],["win","won","won","gagner, remporter"],["get","got","got (US : gotten)","obtenir, recevoir"],["sit","sat","sat","s’asseoir"],["stand","stood","stood","être debout, supporter"],["understand","understood","understood","comprendre"],["hear","heard","heard","entendre"]]);

G('g:irregular-en-participles',C,'Trois formes différentes (1) : participe en -en','B1',
"Ces verbes ont trois formes distinctes. Le <b>participe passé</b> se termine souvent par <b>-en / -n</b> :<br><b>break → broke → broken, choose → chose → chosen, speak → spoke → spoken, write → wrote → written, give → gave → given, take → took → taken, drive → drove → driven, rise → rose → risen, forget → forgot → forgotten, fall → fell → fallen, eat → ate → eaten</b>.",
[["The contract has been broken by the supplier.","Le contrat a été rompu par le fournisseur."],["Ms. Lee spoke to the client yesterday.","Mme Lee a parlé au client hier."],["I have written three reports this week.","J’ai écrit trois rapports cette semaine."],["Prices have risen sharply.","Les prix ont fortement augmenté."]],
"Ne confondez pas le prétérit (<i>wrote, took, spoke</i>) avec le participe (<i>written, taken, spoken</i>) : <i>I have wrote</i> et <i>It was took</i> sont faux. Ces participes servent aussi au passif.",
[["The company has ______ a new director.","chosen",["chose","choosed","choose"],"Après has, il faut le participe passé : chosen."],
 ["The printer ______ down yesterday afternoon.","broke",["broken","breaked","breaks"],"« Yesterday » impose le prétérit : broke (sans -n)."],
 ["Ms. Gomez has ______ to the board about the plan.","spoken",["spoke","speaked","speak"],"Present perfect : participe passé spoken."],
 ["The letter was ______ by the CEO himself.","written",["wrote","writen","writed"],"Passif : be + participe passé, written (deux t)."],
 ["Our turnover has ______ steadily since 2022.","risen",["rose","raised","rised"],"Rise → rose → risen ; raised est le participe du verbe régulier raise (augmenter qqch)."]],
[["break","broke","broken","casser, rompre"],["choose","chose","chosen","choisir"],["speak","spoke","spoken","parler"],["write","wrote","written","écrire"],["give","gave","given","donner"],["take","took","taken","prendre"],["drive","drove","driven","conduire"],["rise","rose","risen","augmenter, se lever"],["forget","forgot","forgotten","oublier"],["fall","fell","fallen","tomber, baisser"],["eat","ate","eaten","manger"]]);

G('g:irregular-abc-mixed',C,'Trois formes différentes (2) : -own, -awn, be, go, do','B1',
"Suite des verbes à trois formes :<br><b>-ow → -ew → -own</b> : know, grow, throw, fly (flew, flown)<br><b>-aw → -ew → -awn</b> : draw<br><b>see → saw → seen</b>, <b>show → showed → shown</b><br>Très fréquents : <b>be → was / were → been</b>, <b>go → went → gone</b>, <b>do → did → done</b>, <b>wear → wore → worn</b>.",
[["We have known Mr. Cruz for years.","Nous connaissons M. Cruz depuis des années."],["The company grew rapidly last year.","L’entreprise s’est développée rapidement l’an dernier."],["Ms. Hill has gone to the bank.","Mme Hill est allée à la banque."],["The work was done on time.","Le travail a été fait dans les délais."]],
"<i>Gone</i> (parti, absent) et <i>been</i> (allé et revenu) : <i>He has been to Paris</i> (il y est allé) ≠ <i>He has gone to Paris</i> (il y est encore). Ne mélangez pas <i>did</i> (prétérit) et <i>done</i> (participe).",
[["I have ______ this manager for ten years.","known",["knew","knowed","know"],"Après have, participe passé : known."],
 ["The CEO ______ us the new logo yesterday.","showed",["shown","showen","shows"],"Prétérit de show : showed (le participe est shown)."],
 ["Have you ______ the sales forecast?","seen",["saw","seed","see"],"Present perfect : participe de see = seen."],
 ["The report has already been ______ by the finance team.","done",["did","do","doed"],"Passif : be + participe passé, done."],
 ["Mr. Park has ______ to the conference in Seoul, so he is not here today.","gone",["been","went","goed"],"« Gone to » indique que la personne y est encore ; been to impliquerait qu’elle est revenue."]],
[["see","saw","seen","voir"],["know","knew","known","savoir, connaître"],["grow","grew","grown","grandir, croître"],["show","showed","shown","montrer"],["draw","drew","drawn","dessiner, tirer"],["throw","threw","thrown","jeter, lancer"],["fly","flew","flown","voler, prendre l’avion"],["do","did","done","faire"],["go","went","gone","aller"],["be","was / were","been","être"],["wear","wore","worn","porter (un vêtement)"]]);

G('g:irregular-i-a-u',C,'Trois formes différentes (3) : begin – began – begun','B1',
"Modèle <b>i – a – u</b> : la voyelle change à chaque forme.<br><b>begin → began → begun, drink → drank → drunk, ring → rang → rung, sing → sang → sung, swim → swam → swum, sink → sank → sunk, shrink → shrank → shrunk</b>.<br>Sur le même principe, <b>run → ran → run</b>, <b>come → came → come</b>, <b>become → became → become</b> (participe = base).",
[["The meeting began at nine.","La réunion a commencé à neuf heures."],["Our profits have shrunk this year.","Nos bénéfices ont diminué cette année."],["He has become the head of sales.","Il est devenu directeur des ventes."],["She ran the department for five years.","Elle a dirigé le service pendant cinq ans."]],
"Le prétérit (<i>began</i>) et le participe (<i>begun</i>) sont différents : <i>The show has began</i> est faux. Avec <i>come, become, run</i>, le participe est identique à la base : <i>has come</i>, <i>has become</i>, <i>has run</i>.",
[["The training session has just ______.","begun",["began","beginned","begin"],"Après has, il faut le participe passé : begun."],
 ["Ms. Silva ______ the marketing team last year.","ran",["run","runned","runs"],"« Last year » : prétérit de run = ran."],
 ["The phone ______ twice, but nobody answered.","rang",["rung","ringed","rings"],"Prétérit de ring : rang."],
 ["Their market share has ______ to 12 percent.","shrunk",["shrank","shrinked","shrink"],"Present perfect : shrunk (shrunken est un adjectif)."],
 ["Since the merger, he has ______ our main contact.","become",["became","becomed","becoming"],"Become garde la même forme au participe passé."]],
[["begin","began","begun","commencer"],["ring","rang","rung","sonner, appeler"],["run","ran","run","courir, diriger"],["come","came","come","venir"],["become","became","become","devenir"],["drink","drank","drunk","boire"],["sing","sang","sung","chanter"],["swim","swam","swum","nager"],["sink","sank","sunk","couler, s’effondrer"],["shrink","shrank","shrunk","rétrécir, diminuer"]]);

G('g:irregular-compound-business',C,'Verbes composés et verbes d’affaires','B2',
"Un verbe composé s’irrégularise comme le verbe simple : <b>oversee</b> → <i>oversaw, overseen</i> (comme <i>see</i>), <b>undertake</b> → <i>undertook, undertaken</i> (comme <i>take</i>), <b>withdraw</b> → <i>withdrew, withdrawn</i> (comme <i>draw</i>), <b>overcome</b> → <i>overcame, overcome</i>, <b>rewrite</b> → <i>rewrote, rewritten</i>, <b>rebuild</b> → <i>rebuilt</i>.<br><i>Forecast</i> et <i>broadcast</i> restent invariables.",
[["Ms. Reyes oversaw the whole project.","Mme Reyes a supervisé l’ensemble du projet."],["The company has undertaken a major restructuring.","L’entreprise a entrepris une restructuration majeure."],["He withdrew the offer last week.","Il a retiré l’offre la semaine dernière."],["Analysts forecast a slow recovery.","Les analystes prévoient une reprise lente."]],
"Si vous connaissez le verbe simple, vous connaissez le composé : <i>undertake</i> suit <i>take</i>. Évitez <i>forecasted</i> ou <i>broadcasted</i> au profit de <i>forecast</i> / <i>broadcast</i> (les deux existent, mais les formes invariables sont préférées au TOEIC).",
[["The new manager has ______ all the departments since March.","overseen",["oversaw","overseed","oversee"],"Oversee suit see : overseen au participe."],
 ["The bank ______ the funds from the account yesterday.","withdrew",["withdrawn","withdrawed","withdraws"],"Prétérit de withdraw : withdrew."],
 ["The plant has been ______ after the fire.","rebuilt",["rebuild","rebuilded","rebuilding"],"Passif : be + participe passé, rebuilt."],
 ["The firm has ______ several difficulties to reach this result.","overcome",["overcame","overcomed","overcomen"],"Overcome a le même participe que come : overcome."],
 ["Economists had not ______ the sudden drop in demand.","foreseen",["foresaw","foreseed","foresee"],"Past perfect : had + foreseen (suit see)."]],
[["oversee","oversaw","overseen","superviser"],["undertake","undertook","undertaken","entreprendre"],["withdraw","withdrew","withdrawn","retirer"],["overcome","overcame","overcome","surmonter"],["undergo","underwent","undergone","subir"],["rebuild","rebuilt","rebuilt","reconstruire"],["rewrite","rewrote","rewritten","réécrire"],["forecast","forecast","forecast","prévoir, prévision"],["broadcast","broadcast","broadcast","diffuser"],["mistake","mistook","mistaken","confondre"],["foresee","foresaw","foreseen","prévoir, anticiper"],["undo","undid","undone","défaire, annuler"]]);
})();

// Voix passive (6 fiches) et Modaux (6 fiches)
(function(){
const PAT=[1,3,0,2,2,0,3,1,0,2,1,3,3,1,2,0];
const G=(id,cat,title,lvl,rule,ex,trap,raw,table)=>{
  const base=BANK.grammar.length*5;
  const qs=raw.map((r,j)=>{const a=PAT[(base+j)%16];const w=r[2].slice();const o=[];for(let i=0;i<4;i++)o.push(i===a?r[1]:w.shift());return {q:r[0],o,a,x:r[3]};});
  const g={id,cat,title,lvl,rule,ex,trap,qs}; if(table)g.table=table; BANK.grammar.push(g);
};

G('g:passive-formation','Voix passive','Former le passif','A2',
"<b>be + participe passé</b>, le <b>be</b> portant le temps : <i>The report is written. / was written. / will be written.</i><br>L’objet de la phrase active devient le sujet : <i>The staff prepared the room → The room was prepared.</i><br>On l’emploie quand l’auteur est inconnu, évident ou sans importance.",
[["The invoices are sent every Friday.","Les factures sont envoyées tous les vendredis."],["The new branch was opened in May.","La nouvelle agence a été ouverte en mai."],["Your order will be delivered tomorrow.","Votre commande sera livrée demain."],["All visitors are required to wear a badge.","Tous les visiteurs doivent porter un badge."]],
"Le français évite souvent le passif (« on a ouvert », « la salle se remplit »). L’anglais l’emploie beaucoup. Seuls les verbes <b>transitifs</b> se mettent au passif : <i>The meeting was happened</i> est faux (<i>happen</i> n’a pas d’objet).",
[["All applications ______ by the HR department.","are reviewed",["review","are reviewing","reviews"],"Sujet pluriel + action subie : are + participe passé."],
 ["The conference ______ in Madrid last year.","was held",["held","was holding","has hold"],"Passif au prétérit : was / were + participe passé."],
 ["Your package ______ to the wrong address.","was sent",["sent","was send","did sent"],"Passif : be conjugué + participe passé (sent)."],
 ["The new policy ______ next week.","will be announced",["will announce","will be announce","is announce"],"Futur passif : will be + participe passé."],
 ["The accident ______ at the main entrance yesterday.","happened",["was happened","was happening it","has been happened"],"Happen est intransitif : il n’a pas de passif."]]);

G('g:passive-tenses','Voix passive','Le passif à tous les temps','B1',
"On garde le temps de la phrase active et on conjugue <b>be</b> :<br><b>Présent</b> : is / are + pp<br><b>Prétérit</b> : was / were + pp<br><b>Present perfect</b> : has / have been + pp<br><b>Futur</b> : will be + pp<br><b>Past perfect</b> : had been + pp<br><b>Infinitif</b> : to be + pp",
[["The products are tested daily.","Les produits sont testés tous les jours."],["The contract has been signed.","Le contrat a été signé."],["The goods will be shipped on Monday.","Les marchandises seront expédiées lundi."],["The files had been deleted before we arrived.","Les fichiers avaient été supprimés avant notre arrivée."]],
"Le français « a été signé » = <i>has been signed</i> (3 mots), pas <i>was been signed</i>. Après <i>to</i>, <i>will</i> ou un modal, on utilise <b>be</b> (<i>will be signed</i>), jamais <i>will been</i>.",
[["The budget ______ by the board last week.","was approved",["is approved","has approved","will be approved"],"« Last week » : passif au prétérit."],
 ["Two new employees ______ this month.","have been hired",["have hired","were been hired","are hire"],"Période non terminée (this month) : present perfect passif."],
 ["The software ______ next Monday.","will be updated",["will update","is updating","will been updated"],"Futur passif : will be + participe passé."],
 ["When we arrived, the room ______ already ______.","had / been cleaned",["was / cleaned","has / been cleaned","had / cleaned"],"Action antérieure subie : had been + participe passé."],
 ["The report needs ______ before Friday.","to be finished",["to finish","finished being","to been finished"],"Infinitif passif : to be + participe passé."]]);

G('g:passive-modals','Voix passive','Passif avec modaux','B1',
"<b>Modal + be + participe passé</b> : <i>The form must be signed. The meeting can be moved.</i><br>Au passé : <b>modal + have been + participe passé</b> : <i>The error should have been corrected.</i><br>Le modal ne prend jamais -s ni <i>to</i> (sauf <i>ought to</i> et <i>have to</i>).",
[["The documents must be submitted by noon.","Les documents doivent être remis avant midi."],["The meeting can be rescheduled if needed.","La réunion peut être reprogrammée si nécessaire."],["Passengers should be informed of any delay.","Les passagers doivent être informés de tout retard."],["The problem could have been avoided.","Le problème aurait pu être évité."]],
"Le français dit « doit être signé » comme l’anglais, mais l’erreur typique est d’oublier <b>be</b> : <i>The form must signed</i>. Au passé, il faut aussi <b>have been</b> : <i>should have been done</i>.",
[["This form ______ before the end of the month.","must be completed",["must complete","must to be completed","must been completed"],"Modal + be + participe passé."],
 ["All employees ______ of the change in schedule.","should be informed",["should inform","should be inform","should informed"],"Passif avec modal : base verbale be + participe."],
 ["The error ______ if the data had been checked.","could have been avoided",["could be avoided","could have avoid","could been avoided"],"Reproche ou possibilité passée subie : could have been + participe."],
 ["The order ______ no later than Friday.","has to be shipped",["has to ship","has to been shipped","have to be shipped"],"Has to + be + participe passé ; sujet singulier : has."],
 ["The meeting ______ if the director is unavailable.","may be postponed",["may postpone","may be postpone","may been postponed"],"May + be + participe passé exprime une possibilité passive."]]);

G('g:passive-progressive-perfect','Voix passive','Passif progressif et perfect (clé de la Part 1)','B2',
"<b>Passif progressif</b> : <b>is / are / was / were being + participe passé</b> — l’action est <i>en cours</i> : <i>The floor is being cleaned.</i><br><b>Passif perfect</b> : <b>has / have been + participe passé</b> — résultat visible : <i>The boxes have been stacked.</i><br>Au Part 1 du TOEIC, les images ne montrent jamais le futur : choisissez entre <i>is being</i> (action) et <i>has been</i> (état résultant).",
[["A wall is being painted.","Un mur est en train d’être peint."],["The tables have been set for dinner.","Les tables ont été dressées pour le dîner."],["Some chairs are being arranged in rows.","Des chaises sont en train d’être disposées en rangées."],["The windows have been left open.","Les fenêtres ont été laissées ouvertes."]],
"Le français « les chaises sont rangées » ne dit pas si l’action est en cours ou finie. En anglais : <i>are being arranged</i> (on le fait) ≠ <i>have been arranged</i> (c’est déjà fait). <i>Are arranging</i> serait faux si le sujet est un objet.",
[["In the photo, a delivery truck ______ by two workers.","is being loaded",["has loading","is loaded","loads"],"Action en cours sur une chose : is being + participe passé."],
 ["The shelves ______ with boxes.","have been filled",["are being fill","have filled","has been filled"],"Résultat visible, sujet pluriel : have been + participe."],
 ["The road ______ at the moment, so please use another route.","is being repaired",["is repaired","has been repair","repairs"],"« At the moment » : passif progressif."],
 ["The meeting room ______ for the conference; everything is ready.","has been prepared",["is being prepared","was being prepare","has prepared"],"Tout est prêt : résultat acquis, donc present perfect passif."],
 ["When I arrived, the lobby ______, so I waited outside.","was being cleaned",["has been cleaned","is being cleaned","had cleaned"],"Action en cours dans le passé : was being + participe passé."]]);

G('g:passive-by-agent','Voix passive','Le complément d’agent : by + agent','B1',
"<b>by + agent</b> n’est ajouté que si l’auteur est <b>important ou informatif</b> : <i>The report was written by our CFO.</i><br>On l’omet quand l’auteur est évident, inconnu ou sans intérêt : <i>The office was cleaned.</i><br>Autres prépositions fréquentes : <i>is made of / from / in</i>, <i>is known for</i>, <i>is covered with</i>, <i>is interested in</i>.",
[["The merger was announced by the chairman.","La fusion a été annoncée par le président."],["This desk is made of oak.","Ce bureau est fait en chêne."],["The building is known for its glass roof.","Le bâtiment est connu pour son toit de verre."],["The staff were surprised by the news.","Le personnel a été surpris par la nouvelle."]],
"Le français « par » ne se traduit pas toujours <i>by</i> : « fait en bois » = <i>made of wood</i>, « connu pour » = <i>known for</i>. Et on ne place <i>by</i> que devant l’auteur de l’action, jamais devant l’instrument : <i>cut with a knife</i>.",
[["The new logo was designed ______ a local artist.","by",["from","with","of"],"L’auteur de l’action est introduit par by."],
 ["This table is made ______ recycled wood.","of",["by","for","at"],"« Made of » indique la matière."],
 ["The restaurant is known ______ its fresh seafood.","for",["by","of","with"],"Be known for : expression figée."],
 ["The package was sealed ______ tape.","with",["by","of","from"],"L’instrument est introduit par with."],
 ["The system ______ by Ms. Allen’s team two years ago.","was developed",["developed","has developed","is developed"],"Avec « two years ago » et un agent, passif au prétérit."]]);

G('g:have-something-done','Voix passive','Have something done (faire faire)','B2',
"<b>have + objet + participe passé</b> : on fait faire quelque chose par quelqu’un d’autre.<br><i>We had the office painted.</i> (nous l’avons fait peindre)<br>Le temps est porté par <b>have</b> : <i>She is having her car repaired. I will have it checked.</i><br>Familier : <i>get something done</i>.",
[["We have our accounts audited every year.","Nous faisons auditer nos comptes chaque année."],["I need to have this document translated.","Je dois faire traduire ce document."],["She had her laptop repaired last week.","Elle a fait réparer son ordinateur la semaine dernière."],["The company is having a new website designed.","L’entreprise fait concevoir un nouveau site web."]],
"En français, « j’ai fait réparer » : causatif. En anglais, <i>I repaired my car</i> signifierait que vous l’avez fait vous-même. Le participe suit directement l’objet : <i>have my car repaired</i>, pas <i>have repaired my car</i>.",
[["We ______ the machines serviced twice a year.","have",["make","are","do"],"Faire faire = have + objet + participe passé."],
 ["Ms. Dubois ______ her hair cut before the interview.","had",["has made","did","was"],"Forme du prétérit : had + objet + participe."],
 ["I’d like to ______ these documents copied before noon.","have",["make","do","be"],"Après to, base verbale have."],
 ["The firm is ______ its offices cleaned by a specialist company.","having",["making","doing","getting to"],"Le présent continu est porté par have : is having."],
 ["Where can I ______ my suit dry-cleaned?","have",["be","make","let"],"Question avec can : can I have + objet + participe passé."]]);

// ---- Modaux ----
G('g:modals-ability','Modaux','Capacité et possibilité : can, could, be able to','A2',
"<b>can</b> / <b>can’t</b> : capacité ou possibilité au présent. <b>could</b> : capacité passée générale, ou demande polie.<br><b>was / were able to</b> : capacité <b>ponctuelle</b> réussie dans le passé : <i>We were able to finish on time.</i><br>Futur et formes composées : <i>will be able to, have been able to</i> (car can n’a pas de futur).",
[["Our team can handle large orders.","Notre équipe peut traiter de grosses commandes."],["He could speak three languages as a child.","Enfant, il parlait trois langues."],["We were able to solve the problem yesterday.","Nous avons pu résoudre le problème hier."],["She will be able to join us next week.","Elle pourra nous rejoindre la semaine prochaine."]],
"Le modal est suivi de la base verbale sans <i>to</i> : <i>can to go</i>, <i>she cans</i> sont faux. Pour un succès précis dans le passé, on dit <i>was able to</i> (ou <i>managed to</i>), pas <i>could</i>.",
[["Mr. Roy ______ speak Spanish fluently.","can",["cans","is can","can to"],"Can n’a pas de -s et est suivi de la base."],
 ["Unfortunately, I ______ attend the meeting tomorrow.","can’t",["don’t can","can’t to","not can"],"Négation : can’t / cannot + base."],
 ["After a long search, we ______ find a suitable supplier.","were able to",["could to","can","are able"],"Succès ponctuel au passé : was / were able to."],
 ["We hope that we ______ deliver your order by Friday.","will be able to",["will can","can to","are can"],"Can n’a pas de futur : will be able to."],
 ["She has not ______ reach the client yet.","been able to",["could","be able to","been can"],"Present perfect : has / have been able to."]]);

G('g:modals-obligation','Modaux','Obligation et interdiction : must, have to, mustn’t, don’t have to','B1',
"<b>must / have to</b> : obligation. <i>Must</i> = décision du locuteur ; <i>have to</i> = règle extérieure (et seule forme possible au passé : <i>had to</i>).<br><b>mustn’t</b> : <b>interdiction</b>. <b>don’t have to / needn’t</b> : <b>absence d’obligation</b> (c’est facultatif).<br><b>be required to, be supposed to</b> : règle officielle.",
[["You must wear a helmet on the site.","Vous devez porter un casque sur le chantier."],["Employees have to clock in before 9 a.m.","Les employés doivent pointer avant 9 h."],["Visitors mustn’t use their phones in the lab.","Les visiteurs ne doivent pas utiliser leur téléphone au laboratoire."],["You don’t have to attend the training; it’s optional.","Vous n’êtes pas obligé de suivre la formation ; elle est facultative."]],
"Le plus gros piège : <b>mustn’t ≠ don’t have to</b>. « Tu ne dois pas » en français peut vouloir dire les deux. <i>You mustn’t park here</i> = interdit ; <i>You don’t have to park here</i> = ce n’est pas obligatoire.",
[["Staff ______ report any accident immediately.","must",["must to","musts","have"],"Must + base verbale sans to."],
 ["Yesterday, we ______ work late to finish the audit.","had to",["must","have to","had"],"Must n’a pas de passé : had to."],
 ["You ______ smoke in this building; it is strictly forbidden.","mustn’t",["don’t have to","needn’t","haven’t to"],"Interdiction : mustn’t."],
 ["You ______ bring a printed ticket; a mobile one is fine.","don’t have to",["mustn’t","can’t","must"],"Absence d’obligation : don’t have to."],
 ["Passengers ______ show their passports at the gate.","are required to",["are required","are requiring to","required to"],"Be required to + base verbale."]]);

G('g:modals-advice','Modaux','Conseil : should, ought to, had better, why don’t you','B1',
"<b>should / shouldn’t</b> : conseil général. <b>ought to</b> : même sens, plus formel.<br><b>had better (not)</b> : conseil fort, avec menace de conséquence : <i>You’d better hurry, or you’ll miss the train.</i><br><b>If I were you, I would…</b>, <b>Why don’t you…?</b>, <b>You might want to…</b> (suggestion polie très TOEIC).",
[["You should back up your files every day.","Vous devriez sauvegarder vos fichiers tous les jours."],["We ought to confirm the booking.","Nous devrions confirmer la réservation."],["You’d better leave now, or you’ll miss your flight.","Vous feriez mieux de partir maintenant, sinon vous raterez votre vol."],["If I were you, I would call the supplier.","À votre place, j’appellerais le fournisseur."]],
"<i>Had better</i> a une forme passée mais un sens présent ou futur. Il est suivi de la base sans <i>to</i> : <i>You had better to go</i> est faux. Et <i>should</i> ne prend pas de -s ni de <i>to</i>.",
[["You ______ check the contract before you sign it.","should",["should to","must to","shoulds"],"Should + base verbale sans to."],
 ["Employees ______ share their passwords with anyone.","shouldn’t",["don’t should","not should","shouldn’t to"],"Négation de should : shouldn’t."],
 ["We ______ reserve the room now; it’s very popular.","had better",["have better","would better","had better to"],"Had better + base verbale, sans to."],
 ["You ______ to see a specialist about that problem.","ought",["should","must","would"],"Ought est toujours suivi de to ; les autres modaux ne le sont pas."],
 ["If I ______ you, I would ask for a written quote.","were",["am","would be","was being"],"Conseil avec « If I were you » : subjonctif prétérit were."]]);

G('g:modals-probability','Modaux','Probabilité : must, may, might, could, can’t','B1',
"Degré de certitude au présent :<br><b>must</b> (je suis presque sûr) &gt; <b>should</b> (probable) &gt; <b>may / might / could</b> (possible) &gt; <b>can’t</b> (impossible, je suis presque sûr que non).<br><i>He must be in a meeting. She can’t be at home.</i><br>Futur : <i>will probably, may well</i>. <i>Can’t</i> sert de négation de <i>must</i> pour la déduction (pas <i>mustn’t</i>).",
[["The line is busy. She must be on the phone.","La ligne est occupée. Elle doit être au téléphone."],["The shipment might arrive tomorrow.","La livraison arrivera peut-être demain."],["He can’t be the new manager; he only joined last week.","Il ne peut pas être le nouveau directeur ; il vient d’arriver."],["The report should be ready by noon.","Le rapport devrait être prêt à midi."]],
"« Il doit être là » (déduction) = <i>He must be here</i>. Mais pour dire « il ne peut pas être là », on utilise <b>can’t</b>, pas <i>mustn’t</i> (qui exprime une interdiction).",
[["The lights are on, so someone ______ be in the office.","must",["can’t","mustn’t","would"],"Déduction quasi certaine : must."],
 ["I’m not sure, but the client ______ accept our offer.","might",["must","can’t","shall"],"Possibilité incertaine : might."],
 ["He ______ be Mr. Kato; Mr. Kato is in Tokyo this week.","can’t",["mustn’t","mightn’t to","mayn’t"],"Impossibilité déduite : can’t, pas mustn’t."],
 ["Ask the receptionist; she ______ know where the file is.","may",["must to","doing","would to"],"May + base verbale exprime une possibilité."],
 ["The results ______ be available by Thursday, but I can’t promise.","should",["mustn’t","can’t","ought"],"Should exprime une probabilité raisonnable. Ought nécessiterait to."]]);

G('g:modals-polite-requests','Modaux','Demandes, offres et permissions polies','A2',
"<b>Demandes</b> : <i>Can you…? Could you…? Would you…?</i> (de plus en plus poli) ; <i>Would you mind + V-ing?</i><br><b>Permission</b> : <i>Can I…? Could I…? May I…?</i><br><b>Offres</b> : <i>Shall I…? Can I help? Would you like me to…?</i><br><b>Invitations</b> : <i>Would you like to…? Why don’t we…?</i>",
[["Could you send me the agenda, please?","Pourriez-vous m’envoyer l’ordre du jour, s’il vous plaît ?"],["May I use your phone?","Puis-je utiliser votre téléphone ?"],["Shall I book a taxi for you?","Voulez-vous que je vous réserve un taxi ?"],["Would you mind closing the window?","Cela vous dérangerait-il de fermer la fenêtre ?"]],
"Après <i>Would you mind</i>, on emploie le <b>-ing</b> (<i>mind closing</i>), pas l’infinitif. Et la réponse « oui » à <i>Would you mind…?</i> veut dire « ça me dérange » : on répond <i>Not at all</i> pour accepter. <i>Shall</i> ne s’emploie qu’avec I / we.",
[["______ you please forward this e-mail to the team?","Could",["Do","Are","Shall"],"Demande polie : could / can / would + you."],
 ["______ I open the window, or is it too cold?","Shall",["Would","Do","Are"],"Offre ou suggestion avec I : Shall I…?"],
 ["Would you mind ______ the report by tomorrow?","sending",["to send","send","sent"],"Would you mind + V-ing."],
 ["A: Would you mind moving your car? B: ______.","Not at all",["Yes, it is","Yes, I am","No, I wouldn’t to"],"Pour accepter après « mind », on répond Not at all."],
 ["______ you like me to carry your bag?","Would",["Are","Shall","Can"],"Offre polie : Would you like me to + base verbale ?"]]);

G('g:modals-past','Modaux','Modaux au passé : should have, must have, could have','B2',
"<b>modal + have + participe passé</b> :<br><b>should have</b> : regret ou reproche (<i>You should have called.</i>) ; <b>shouldn’t have</b> : <i>I shouldn’t have said that.</i><br><b>must have</b> : déduction passée certaine ; <b>can’t have</b> : impossibilité déduite ; <b>may / might have</b> : possibilité passée<br><b>could have</b> : possibilité non réalisée ; <b>needn’t have</b> : action faite, mais inutile.",
[["You should have told us about the delay.","Vous auriez dû nous prévenir du retard."],["The package must have arrived yesterday.","Le colis a dû arriver hier."],["She might have forgotten the meeting.","Elle a peut-être oublié la réunion."],["We needn’t have rushed; the train was late.","Nous n’avions pas besoin de nous presser ; le train était en retard."]],
"Le conditionnel passé français (« j’aurais dû ») se traduit par <i>should have + participe</i>. L’erreur typique est d’employer l’infinitif après <i>have</i> : <i>should have call</i> est faux. Pour la déduction passée, utilisez <i>must have</i>, pas <i>had to</i>.",
[["The printer is still warm. Someone ______ it recently.","must have used",["must use","should used","can have used"],"Déduction certaine sur le passé : must have + participe."],
 ["I ______ the contract before signing it; now it’s too late.","should have read",["should read","must have read","should had read"],"Regret : should have + participe passé."],
 ["He ______ the message; he never replied.","can’t have received",["mustn’t have receive","can’t received","couldn’t receives"],"Impossibilité déduite au passé : can’t have + participe passé."],
 ["They ______ the offer if they had known the real price.","could have refused",["could refuse","could have refuse","may refuse have"],"Possibilité passée non réalisée : could have + participe passé."],
 ["We ______ a taxi; the meeting was cancelled.","needn’t have booked",["didn’t need booked","needn’t booked","mustn’t have booked"],"Action faite, mais inutile : needn’t have + participe passé."]]);
})();

// Conditionnels (5 fiches) et Discours indirect (4 fiches)
(function(){
const PAT=[1,3,0,2,2,0,3,1,0,2,1,3,3,1,2,0];
const G=(id,cat,title,lvl,rule,ex,trap,raw,table)=>{
  const base=BANK.grammar.length*5;
  const qs=raw.map((r,j)=>{const a=PAT[(base+j)%16];const w=r[2].slice();const o=[];for(let i=0;i<4;i++)o.push(i===a?r[1]:w.shift());return {q:r[0],o,a,x:r[3]};});
  const g={id,cat,title,lvl,rule,ex,trap,qs}; if(table)g.table=table; BANK.grammar.push(g);
};

G('g:conditional-zero-first','Conditionnels','Conditionnel zéro et premier','A2',
"<b>Zéro</b> : <i>If + présent, présent</i> — vérité générale : <i>If you heat ice, it melts.</i><br><b>Premier</b> : <i>If + présent, will + base verbale</i> — possibilité réelle dans le futur : <i>If it rains, we will cancel the event.</i><br>On peut inverser les propositions. Jamais de <i>will</i> après <i>if</i>.",
[["If you press this button, the machine stops.","Si vous appuyez sur ce bouton, la machine s’arrête."],["If the client agrees, we will sign the contract on Friday.","Si le client accepte, nous signerons le contrat vendredi."],["We will give you a refund if the product is damaged.","Nous vous rembourserons si le produit est endommagé."],["If you need help, call the service desk.","Si vous avez besoin d’aide, appelez l’assistance."]],
"Le français met le présent après « si » (« s’il pleut, nous annulerons »), ce qui ressemble à l’anglais. L’erreur vient du français « si j’aurai » : <i>If I will have time</i> est faux. Seule exception : <i>if you will</i> (politesse : <i>if you will wait here</i>).",
[["If the delivery ______ late, we will contact you.","is",["will be","would be","was being"],"Après if : présent, même pour un futur."],
 ["If you ______ the form today, we will process it tomorrow.","submit",["will submit","submitted","would submit"],"If + présent simple, will + base verbale."],
 ["We ______ the meeting if the director is absent.","will postpone",["would postpone","postponed","are postponing"],"Proposition principale du premier conditionnel : will + base."],
 ["If water ______ to 100 degrees, it boils.","is heated",["will be heated","would heat","heated to be"],"Conditionnel zéro : vérité générale, présent des deux côtés (ici au passif)."],
 ["If sales ______ this quarter, the board ______ a bonus.","improve / will approve",["will improve / approves","improved / will approve","improve / would approve"],"Premier conditionnel : if + présent, will + base verbale."]]);

G('g:conditional-second','Conditionnels','Le deuxième conditionnel (hypothèse irréelle)','B1',
"<b>If + prétérit, would + base verbale</b> : situation irréelle ou peu probable au présent / futur.<br><i>If we had a bigger budget, we would hire more staff.</i><br>Avec <b>be</b>, on emploie <b>were</b> à toutes les personnes (surtout à l’écrit) : <i>If I were you…</i><br>Variante : <i>could / might</i> à la place de <i>would</i>.",
[["If we had more space, we would open a second shop.","Si nous avions plus de place, nous ouvririons une deuxième boutique."],["If I were the manager, I would change the schedule.","Si j’étais le directeur, je changerais le planning."],["She could finish earlier if she had better software.","Elle pourrait finir plus tôt si elle avait un meilleur logiciel."],["What would you do if you lost this client?","Que feriez-vous si vous perdiez ce client ?"]],
"Le prétérit après <i>if</i> n’a pas de sens passé : il marque l’irréalité. Et ne mettez pas <i>would</i> des deux côtés : <i>If I would have time</i> est faux. Le français « si j’avais, je ferais » correspond exactement à <i>If I had, I would do</i>.",
[["If I ______ more time, I would attend the seminar.","had",["have","would have","will have"],"Deuxième conditionnel : if + prétérit."],
 ["If the company ______ more funds, it would expand abroad.","had",["has","would have","will have"],"If + prétérit, would + base."],
 ["Mr. Brown ______ the offer if he were in your position.","would accept",["will accept","accepted","would accepted"],"Principale du deuxième conditionnel : would + base verbale."],
 ["If I ______ you, I would renegotiate the price.","were",["am","would be","was being"],"« If I were you » : were pour toutes les personnes."],
 ["What ______ if the main supplier went bankrupt?","would we do",["will we do","did we do","we would do"],"Question au deuxième conditionnel : would + sujet + base verbale."]]);

G('g:conditional-third','Conditionnels','Le troisième conditionnel (regret, passé irréel)','B2',
"<b>If + past perfect, would have + participe passé</b> : situation passée qui ne s’est pas réalisée.<br><i>If we had checked the figures, we would have found the error.</i><br>Variante : <i>could have / might have</i>. Mixte : <i>If I had studied, I would be a manager now.</i>",
[["If you had called earlier, we would have changed the date.","Si vous aviez appelé plus tôt, nous aurions changé la date."],["The project would have succeeded if the budget had been larger.","Le projet aurait réussi si le budget avait été plus important."],["If they had hired her, she could have led the team.","S’ils l’avaient embauchée, elle aurait pu diriger l’équipe."],["If I hadn’t missed the train, I would have arrived on time.","Si je n’avais pas raté le train, je serais arrivé à l’heure."]],
"Comme en français (« si j’avais su, j’aurais… »), on emploie le plus-que-parfait après « si », et l’anglais n’a <b>pas</b> <i>would have</i> après <i>if</i> : <i>If I would have known</i> est faux. Le <i>would have</i> reste dans la principale.",
[["If we ______ the warning, we would have avoided the loss.","had seen",["saw","would have seen","have seen"],"Troisième conditionnel : if + past perfect."],
 ["If he had studied harder, he ______ the exam.","would have passed",["would pass","had passed","will have passed"],"Principale : would have + participe passé."],
 ["The delivery ______ on time if the truck hadn’t broken down.","would have arrived",["will arrive","would arrive","had arrived"],"Passé irréel : would have + participe passé."],
 ["If the manager ______ the problem earlier, we could have fixed it.","had noticed",["would have noticed","noticed","has noticed"],"If + past perfect, jamais would have."],
 ["If she ______ the job offer last year, she ______ in Dubai now.","had accepted / would be living",["accepted / would live","had accepted / would have lived","would accept / lived"],"Conditionnel mixte : condition passée (past perfect), conséquence présente (would + base)."]]);

G('g:conditional-unless-provided','Conditionnels','Unless, provided that, as long as, in case, otherwise','B1',
"<b>unless</b> = if … not : <i>We will start unless you object.</i> (jamais de négation après <i>unless</i>)<br><b>provided (that) / providing / as long as / on condition that</b> = à condition que (condition favorable)<br><b>in case</b> = au cas où (précaution) <br><b>otherwise</b> = sinon<br>Tous se construisent avec le <b>présent</b> pour le futur.",
[["We will ship the order unless you cancel it.","Nous expédierons la commande à moins que vous ne l’annuliez."],["You can borrow the laptop provided that you return it on Monday.","Vous pouvez emprunter l’ordinateur à condition de le rendre lundi."],["Take an umbrella in case it rains.","Prenez un parapluie au cas où il pleuvrait."],["Please confirm today; otherwise, we will give the seat to someone else.","Merci de confirmer aujourd’hui ; sinon, nous donnerons la place à quelqu’un d’autre."]],
"<i>Unless</i> contient déjà la négation : <i>unless you don’t pay</i> est faux (dire <i>unless you pay</i>). Et <i>in case</i> ≠ <i>if</i> : <i>in case it rains</i> = je me prépare avant que la pluie arrive.",
[["The meeting will begin at ten ______ the director arrives late.","unless",["if not","otherwise","in case"],"Unless = à moins que ; pas de négation ensuite."],
 ["You may use the car ______ you drive carefully.","as long as",["unless","in case","otherwise"],"As long as = à condition que."],
 ["Bring a spare key ______ you lose the first one.","in case",["unless","provided","otherwise"],"In case = au cas où (précaution)."],
 ["Please sign the contract today; ______, the offer will expire.","otherwise",["unless","provided","as long as"],"Otherwise = sinon, introduit la conséquence négative."],
 ["We will refund you ______ the product is returned within 30 days.","provided that",["unless","in case of","otherwise"],"Provided that + présent : condition à remplir."]]);

G('g:conditional-inversion','Conditionnels','Inversions : Had / Should / Were','C1',
"Au registre formel, on supprime <i>if</i> et on inverse sujet et auxiliaire :<br><b>Had</b> + sujet + pp = <i>If … had</i> : <i>Had we known, we would have acted.</i><br><b>Should</b> + sujet + base = <i>If … should</i> : <i>Should you need help, call us.</i><br><b>Were</b> + sujet + to = <i>If … were</i> : <i>Were the offer rejected, we would reconsider.</i>",
[["Had I known about the delay, I would have called you.","Si j’avais su pour le retard, je vous aurais appelé."],["Should you require assistance, please contact reception.","Si vous avez besoin d’aide, veuillez contacter l’accueil."],["Were we to move abroad, we would need a visa.","Si nous partions à l’étranger, nous aurions besoin d’un visa."],["Had the board approved the plan, the work would have started.","Si le conseil avait approuvé le plan, les travaux auraient commencé."]],
"Le français n’a pas cette structure. On ne garde pas <i>if</i> : <i>If had we known</i> est faux. Au TOEIC (Part 5 et lettres formelles), <i>Should you have any questions, …</i> est la forme la plus fréquente.",
[["______ any problem occur, please call the help desk.","Should",["Would","Had","Did"],"Should + sujet + base = if any problem should occur."],
 ["______ we received the payment on time, we would have shipped the goods.","Had",["Should","Were","Would"],"Had + sujet + participe passé = if we had received."],
 ["______ the budget to be increased, we would hire more staff.","Were",["Should","Had","Did"],"<b>Were</b> + sujet + <b>to</b> + base = deuxième conditionnel inversé (= If the budget were to be increased). <i>Should</i> serait suivi de la base sans <i>to</i> : Should the budget be increased."],
 ["Should you ______ any questions, do not hesitate to contact us.","have",["had","having","to have"],"Après Should + sujet, la base verbale."],
 ["Had the company ______ earlier, it would have avoided the crisis.","acted",["act","acts","to act"],"Had + sujet + participe passé."]]);

// ---- Discours indirect ----
G('g:reported-say-tell','Discours indirect','Say et tell','B1',
"<b>tell + personne</b> : <i>He told me that…</i> (toujours un complément de personne).<br><b>say</b> sans personne : <i>He said that…</i> ; avec personne : <i>He said to me that…</i>.<br><i>That</i> est facultatif. Autres : <i>tell the truth / a lie / a story</i> (expressions figées).",
[["The manager told us that the meeting was cancelled.","Le directeur nous a dit que la réunion était annulée."],["She said that she was busy.","Elle a dit qu’elle était occupée."],["He said to me that he would call back.","Il m’a dit qu’il rappellerait."],["Please tell the truth about the delay.","Dites la vérité sur le retard."]],
"Le français « dire » traduit <i>say</i> et <i>tell</i>. Règle : <i>tell</i> est toujours suivi de la personne (<i>tell me</i>), jamais <i>say me</i>. <i>He said me</i> et <i>He told that</i> sont des fautes classiques.",
[["Mr. Lee ______ that he would be late.","said",["told","said me","told to"],"Say n’a pas de complément de personne direct."],
 ["The clerk ______ us that the store was closed.","told",["said","said to","talked"],"Tell est suivi d’une personne (us)."],
 ["She ______ me she was leaving the company.","told",["said","spoke","speaks"],"Avec un complément de personne direct (me), on utilise tell."],
 ["He ______ to the assistant that the file was missing.","said",["told","tell","speak"],"Say to + personne est possible ; tell to ne l’est pas."],
 ["Employees must ______ the truth during the audit.","tell",["say","speak","talk"],"Tell the truth est une expression figée."]]);

G('g:reported-backshift','Discours indirect','Concordance des temps','B2',
"Si le verbe introducteur est au <b>passé</b>, on recule d’un temps :<br>présent → <b>prétérit</b> ; prétérit / present perfect → <b>past perfect</b> ; will → <b>would</b> ; can → <b>could</b> ; may → <b>might</b> ; must → <b>had to</b>.<br>Changent aussi : <i>now → then</i>, <i>today → that day</i>, <i>tomorrow → the next day</i>, <i>yesterday → the day before</i>, <i>here → there</i>, <i>this → that</i>.",
[["“I am busy.” → She said she was busy.","« Je suis occupée. » → Elle a dit qu’elle était occupée."],["“We will call you.” → They said they would call me.","« Nous vous appellerons. » → Ils ont dit qu’ils m’appelleraient."],["“I have finished.” → He said he had finished.","« J’ai fini. » → Il a dit qu’il avait fini."],["“I’ll come tomorrow.” → She said she would come the next day.","« Je viendrai demain. » → Elle a dit qu’elle viendrait le lendemain."]],
"Le français aussi recule (« il a dit qu’il viendrait »), mais l’erreur typique est de garder le temps direct : <i>He said he will come</i>. On ne recule pas si le fait est toujours vrai (<i>She said the office opens at nine</i>) ou si le verbe introducteur est au présent (<i>She says she is busy</i>).",
[["“I work in finance.” → He said that he ______ in finance.","worked",["works","has worked","had work"],"Présent → prétérit après un verbe introducteur au passé."],
 ["“We will send the invoice.” → They said they ______ the invoice.","would send",["will send","sent","would sent"],"Après un verbe introducteur au passé, will devient would."],
 ["“I can’t attend.” → She said she ______ attend.","couldn’t",["can’t","won’t","hasn’t"],"Can’t → couldn’t."],
 ["“I have signed the form.” → He said he ______ the form.","had signed",["has signed","signed was","would sign"],"Present perfect → past perfect."],
 ["“I’ll see you tomorrow.” → She said she would see me ______.","the next day",["tomorrow","yesterday","next day before"],"Tomorrow devient the next day / the following day."]]);

G('g:reported-questions','Discours indirect','Questions indirectes et rapportées','B1',
"Dans une question rapportée ou indirecte, l’ordre est celui de l’affirmative (<b>sujet + verbe</b>), sans <i>do / does / did</i>, sans point d’interrogation.<br>Question ouverte : <i>He asked where the office was.</i><br>Question fermée : <b>if / whether</b> : <i>She asked if I had the report.</i><br>Politesse : <i>Could you tell me where the station is?</i>",
[["She asked me what time the meeting started.","Elle m’a demandé à quelle heure la réunion commençait."],["He asked if we had received the package.","Il a demandé si nous avions reçu le colis."],["Could you tell me how much this costs?","Pourriez-vous me dire combien cela coûte ?"],["I wonder whether the client will accept the offer.","Je me demande si le client acceptera l’offre."]],
"Le français garde souvent l’inversion (« je me demande où est la gare »). En anglais : <i>I wonder where the station is</i>, pas <i>where is the station</i>. Après <i>asked</i>, pas de <i>do / did</i> : <i>He asked where did I work</i> est faux.",
[["Could you tell me where ______?","the station is",["is the station","does the station","the station does"],"Question indirecte : ordre sujet + verbe."],
 ["She asked me ______ I had finished the report.","if",["that","what","do"],"Question fermée rapportée : if ou whether."],
 ["He asked what time the flight ______.","left",["did leave","does leave","leaves it"],"Pas d’auxiliaire do ; le temps recule : prétérit."],
 ["They wanted to know how long the project ______.","had taken",["took it","has taken to","did take"],"Question rapportée au passé : past perfect."],
 ["Do you know ______ the next train leaves?","when",["when does","what if","that"],"Question indirecte : when + sujet + verbe, sans does."]]);

G('g:reporting-verbs-structures','Discours indirect','Verbes rapporteurs et leur construction','B2',
"Chaque verbe a sa construction :<br><b>suggest (that) + sujet + base / should</b> ou <b>suggest + V-ing</b> : <i>She suggested that we meet / suggested meeting.</i><br><b>ask / tell / remind / warn / advise + personne + to + base</b> : <i>He asked me to sign.</i><br><b>agree / refuse / promise / offer + to + base</b><br><b>admit / deny / recommend / apologize for + V-ing</b>",
[["She suggested that we postpone the launch.","Elle a suggéré que nous reportions le lancement."],["The manager asked me to prepare the report.","Le directeur m’a demandé de préparer le rapport."],["He promised to call back before noon.","Il a promis de rappeler avant midi."],["They denied having received the e-mail.","Ils ont nié avoir reçu l’e-mail."]],
"Le piège : <i>suggest me to</i> est faux (comme « suggérer à quelqu’un de »). On dit <i>suggest that he go</i> ou <i>suggest going</i>. De même, <i>advise</i> et <i>recommend</i> n’acceptent pas <i>to</i> directement sans personne : <i>He advised me to wait</i>, <i>He recommended waiting</i>.",
[["The director asked us ______ the figures again.","to check",["checking","that check","check"],"Ask + personne + to + base verbale."],
 ["She suggested ______ the meeting to Thursday.","moving",["to move","me to move","moves"],"Suggest + V-ing."],
 ["He refused ______ the contract without a lawyer.","to sign",["signing","sign","that sign"],"Refuse + to + base verbale."],
 ["The consultant recommended that the firm ______ its prices.","reduce",["reduces","reducing it","to reduce"],"Recommend that + sujet + base verbale (subjonctif)."],
 ["Mr. Dale apologized ______ the invoice late.","for sending",["to send","sending for","that send"],"Apologize for + V-ing."]]);
})();
