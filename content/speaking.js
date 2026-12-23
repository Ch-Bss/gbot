/* TOEIC Speaking : 6 épreuves complètes (11 questions chacune), contenu original.
   ids s{set}-{no} ; Q1-2 read, Q3-4 describe, Q5-7 questions (1 entrée no 5), Q8-10 info (1 entrée no 8), Q11 opinion.
   Les max des tâches groupées sont ceux du moteur (3 pour questions et info) : score global de la tâche. */
(function () {
  const PA = '#F5F2EA', BE = '#DAD5C8', NV = '#0B2A5B', RD = '#C8102E', GR = '#1E6B43', AM = '#A86A00', DK = '#14213D', GY = '#8A93A6', SKY = '#BFD8EE', WH = '#FFFFFF', WD = '#7A4B00', YL = '#E8B800';
  const K1 = '#F1C9A5', K2 = '#C68642', K3 = '#8D5524', K4 = '#E0AC69';
  const R = (x, y, w, h, f, r, e) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r || 0}" fill="${f}"${e || ''}/>`;
  const C = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const L = (x1, y1, x2, y2, c, w) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w || 2}" stroke-linecap="round" fill="none"/>`;
  const G = (d, f) => `<path d="${d}" fill="${f}"/>`;
  const S = (b) => `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
  /* personnage : tête en (x,y), pieds en y+60 ; pa=null => assis (pas de jambes) ; Lh/Rh = mains (gauche/droite de l'écran) */
  const pr = (x, y, sk, sh, pa, Lh, Rh, hr, hat) => {
    let s = '';
    if (pa) s += R(x - 8, y + 34, 7, 26, pa, 3) + R(x + 1, y + 34, 7, 26, pa, 3) + R(x - 9, y + 57, 8, 4, DK, 2) + R(x + 1, y + 57, 8, 4, DK, 2);
    s += R(x - 10, y + 8, 20, 30, sh, 6);
    [[Lh || [x - 13, y + 33], -8], [Rh || [x + 13, y + 33], 8]].forEach(([h, d]) => { s += L(x + d, y + 14, h[0], h[1], sh, 5) + C(h[0], h[1], 3, sk); });
    s += C(x, y, 9, sk);
    s += hat ? G(`M${x - 10} ${y - 2}a10 9 0 0 1 20 0z`, hat) + R(x - 12, y - 3, 24, 3, hat, 1) : G(`M${x - 9} ${y - 1}a9 9 0 0 1 18 0z`, hr || DK);
    return s;
  };
  const T = [];
  const DCRIT = [`Je dis ce que je vois au premier plan (les personnes et ce qu'elles font)`, `Je décris au moins deux ou trois détails de l'arrière-plan`, `J'utilise le présent continu (is/are + verbe en -ing) pour les actions`, `Je situe les choses (on the left, in the background, next to…)`, `Je parle presque sans arrêt pendant 30 secondes`];
  const DCR = `ETS Q3-4 (describe a picture), échelle 0 à 3 : prononciation, intonation, grammaire, vocabulaire, cohérence, description pertinente de l'image`;

  /* ===================== ÉPREUVE 1 ===================== */
  T.push({
    id: 's1-01', sk: 'S', type: 'read', set: 1, no: 1, max: 3, en: 'Read a text aloud', prep: 45, resp: 45,
    fr: `Lis ce message d'accueil à voix haute, comme un vrai message de musée. Tu as 45 secondes pour te préparer, puis 45 secondes pour lire.`,
    text: `Welcome to the Whitmore Museum of Science and Industry. The museum is open daily from nine thirty to five thirty, except on Wednesdays. This morning, guided tours of the new Engineering Gallery will begin at ten o'clock and again at eleven fifteen. Please note that backpacks, umbrellas and large bags must be left in the cloakroom. Visitors may enjoy lunch in our café, which offers sandwiches, salads, fresh fruit and homemade desserts. Thank you for visiting, and we hope you have a wonderful day.`,
    crit: [`Je lis tous les mots, sans en sauter ni en ajouter`, `Je prononce correctement les mots difficiles (museum, Wednesdays, Engineering, umbrellas, cloakroom)`, `Je fais une courte pause aux virgules et aux points`, `Ma voix monte puis descend dans la liste (sandwiches, salads, fresh fruit and homemade desserts)`, `Mon débit est régulier, ni trop lent ni trop rapide`],
    criteria: `ETS Q1-2 (read a text aloud), échelle 0 à 3 : prononciation, intonation et accent de phrase (stress)`,
    model: `Mots difficiles : muSEum (3 syllabes, accent sur la 2e : mu-ZÉ-um), WEDNESdays (le premier « d » ne se prononce pas : WENZ-dayz), engiNEERing (accent sur NEER), umBREllas, CLOAKroom (« cloak » = klôk), deSSERTS (accent sur la 2e syllabe, comme « désert » en anglais : di-ZERTS). Dans les heures, « ten o'clock » = ten-o-KLOK ; « eleven fifteen » = i-LÉ-vn fif-TEEN. Dans la liste « sandwiches, salads, fresh fruit and homemade desserts », monte légèrement la voix sur chaque élément et descends sur le dernier. Marque une vraie pause après « Wednesdays » et après « Gallery ». Insiste sur les mots porteurs de sens : OPEN, TOURS, LEFT in the cloakroom, LUNCH, WONderful day.`
  });
  T.push({
    id: 's1-02', sk: 'S', type: 'read', set: 1, no: 2, max: 3, en: 'Read a text aloud', prep: 45, resp: 45,
    fr: `Lis cette publicité à voix haute, avec un ton enthousiaste. Tu as 45 secondes pour te préparer, puis 45 secondes pour lire.`,
    text: `Are you looking for a better way to learn English? Come to Lakeview Language Academy! Our experienced teachers offer evening classes for beginners, intermediate students and business professionals. Enroll this month and receive a free textbook, a personal progress report and a thirty percent discount on your first course. Registration is available online, by telephone or at our downtown location. Space is limited, so call today and begin your journey toward confident communication!`,
    crit: [`Je lis tous les mots, sans en sauter ni en ajouter`, `Je prononce correctement les mots difficiles (Academy, experienced, intermediate, textbook, communication)`, `Ma voix monte à la fin de la première question (English ?)`, `Je marque la liste avec une intonation montante puis descendante`, `Mon ton est enthousiaste, surtout sur la dernière phrase`],
    criteria: `ETS Q1-2 (read a text aloud), échelle 0 à 3 : prononciation, intonation et accent de phrase (stress)`,
    model: `La première phrase est une question : ta voix monte sur « Eng-lish ? ». Mots difficiles : aCAdemy (accent sur 2e syllabe : a-KA-de-mi, pas « académie » à la française), exPEriEnced (ik-SPIR-i-enst), interMEdiate (in-ter-MI-di-et), TEXTbook (accent sur TEXT), reGIstraTION, communiCAtion (accent sur CA). « Thirty percent » : THIR-ti per-SENT. « Enroll » : in-ROLL. Dans la liste « a free textbook, a personal progress report and a thirty percent discount », monte sur textbook et report, descends sur discount. Pour « beginners, intermediate students and business professionals », même mécanique. Mets de l'énergie sur « Come to », « free » et « call today ». Fais une courte pause avant « so call today ».`
  });
  T.push({
    id: 's1-03', sk: 'S', type: 'describe', set: 1, no: 3, max: 3, en: 'Describe a picture', prep: 45, resp: 30,
    fr: `Décris cette image en un maximum de détails. Tu as 45 secondes pour te préparer, puis 30 secondes pour parler.`,
    scene: `Une réunion dans un bureau moderne et lumineux. À gauche, un homme en costume gris et cravate, un stylo à la main, se tient debout et parle au groupe. Trois jeunes collègues sont assis côte à côte derrière une grande table ronde blanche et l'écoutent : un homme aux cheveux attachés, une femme aux longs cheveux bruns devant un ordinateur portable, et un homme barbu qui tient un stylo. Sur la table : une tasse, un verre, un petit vase et des papiers. À l'arrière-plan : une grande lampe ronde en papier blanc suspendue au plafond, un rideau blanc, un canapé vert, un fauteuil de bureau et d'autres bureaux derrière une paroi vitrée.`,
    img: 'img/sw/s1-03.jpg', credit: 'Pexels 8463151',
    crit: DCRIT, criteria: DCR,
    model: `In this picture, some people are having a meeting in a modern office. On the left, a man in a gray suit and a tie is standing, and he is holding a pen. I think he is talking to the group. Three young colleagues are sitting at a large round white table and they are listening to him. The woman in the middle has a laptop, and the man on the right is holding a pen. On the table, there is a cup, a glass and a small vase. In the background, I can see a big white lamp, a green sofa and some offices behind a glass wall. It looks like a presentation or an interview.`
  });
  T.push({
    id: 's1-04', sk: 'S', type: 'describe', set: 1, no: 4, max: 3, en: 'Describe a picture', prep: 45, resp: 30,
    fr: `Décris cette image en un maximum de détails. Tu as 45 secondes pour te préparer, puis 30 secondes pour parler.`,
    scene: `La terrasse d'un café dans une rue ensoleillée, devant un vieux bâtiment en pierre. Au premier plan, des tables carrées et des chaises en rotin vert et blanc sont vides ; une grande ombre couvre le bas de la photo. À gauche, à l'ombre, une personne est assise seule à une table. Au centre, une femme en robe rouge, chapeau blanc et sac à dos noir passe devant la terrasse en regardant son téléphone ; une autre passante marche derrière elle. À droite : des pots de fleurs roses et un panneau routier jaune posé sur un support. Les fenêtres du bâtiment ont des grilles en fer.`,
    img: 'img/sw/s1-04.jpg', credit: 'Pexels 39221663',
    crit: DCRIT, criteria: DCR,
    model: `This picture shows a café terrace on a sunny street. In the foreground, there are some small square tables and green and white chairs, but most of them are empty. On the left, in the shade, one person is sitting alone at a table. In the middle, a woman in a red dress and a white hat is walking past the café. She is carrying a black backpack and she is looking at her phone. On the right, I can see some pink flowers in pots and a yellow road sign. In the background, there is an old stone building with metal bars on the windows. It looks like a hot summer afternoon.`
  });
  T.push({
    id: 's1-05', sk: 'S', type: 'questions', set: 1, no: 5, max: 3, en: 'Respond to questions', prep: 3, resp: 15,
    fr: `Une société d'études de marché te pose trois questions sur tes habitudes d'achat. Tu as 3 secondes pour te préparer. Réponds en 15 secondes aux questions 5 et 6, et en 30 secondes à la question 7.`,
    text: `Imagine that a market research company is conducting a survey in your area. You have agreed to answer some questions about shopping.`,
    qs: [{ q: `Where do you usually buy your groceries?`, prep: 3, resp: 15 }, { q: `How often do you go shopping for clothes, and who do you go with?`, prep: 3, resp: 15 }, { q: `Do you prefer shopping in stores or on the Internet? Why?`, prep: 3, resp: 30 }],
    crit: [`Je réponds à chacune des trois questions`, `Je parle en phrases complètes (sujet + verbe)`, `Je donne une raison ou un détail dans chaque réponse`, `À la question 7, mon choix est clair et j'ai au moins deux raisons`, `Je parle presque sans silence jusqu'à la fin du temps`],
    criteria: `ETS Q5-7 (respond to questions), échelle 0 à 3 par question : prononciation, intonation, grammaire, vocabulaire, cohérence, complétude du contenu`,
    model: `Q5. I usually buy my groceries at a supermarket near my house. I go there every Saturday morning because it's quiet and it has everything I need.\nQ6. I go shopping for clothes about once a month. Most of the time I go with my sister, because she gives me good advice.\nQ7. I prefer shopping in stores. First, I can try the clothes and see the quality of the products. Also, I like to go out with my friends and take a coffee after shopping. Of course, the Internet is convenient, but I sometimes have to return things, and that is a problem.`
  });
  T.push({
    id: 's1-08', sk: 'S', type: 'info', set: 1, no: 8, max: 3, en: 'Respond using information provided', read: 45, prep: 3, resp: 15,
    fr: `Lis l'agenda de la conférence (45 secondes), puis réponds à trois questions posées par un collègue. Tu as 3 secondes de préparation par question. Réponds en 15 secondes aux questions 8 et 9, et en 30 secondes à la question 10.`,
    doc: `RIVERSIDE BUSINESS FORUM — AGENDA\nThursday, March 14 · Harbor Hotel Conference Center\n\n9:00 – 9:30     Registration and coffee (Lobby)\n9:30 – 10:30    Opening speech: "The Future of Retail" (Grand Hall) — Linda Cho\n10:45 – 12:00   Workshop A: Social Media for Small Business (Room 2) — Peter Walsh\n                Workshop B: Managing Remote Teams (Room 3) — Sara Okafor\n12:00 – 1:30    Lunch (Terrace)\n1:30 – 3:00     Panel: "Customer Loyalty in a Digital Age" (Grand Hall)\n3:15 – 4:15     Networking session (Lobby)\n\nRegistration fee: $120 (lunch included)`,
    qs: [{ q: `Hello, this is Tom from the sales team. I'm planning to attend the forum. What time does registration start, and where is it?`, prep: 3, resp: 15 }, { q: `Who is leading the workshop on managing remote teams, and in which room will it take place?`, prep: 3, resp: 15 }, { q: `I'm going to arrive late, right after lunch. Could you tell me everything that is scheduled for the afternoon?`, prep: 3, resp: 30 }],
    crit: [`Mes informations (heures, lieux, noms) sont exactes d'après l'agenda`, `Je réponds précisément à la question posée, sans inventer`, `Je dis les heures et les noms clairement`, `À la question 10, je cite tous les éléments de l'après-midi (panel, networking)`, `Je parle en phrases complètes, sans longue pause`],
    criteria: `ETS Q8-10 (respond to questions using information provided), échelle 0 à 3 par question : exactitude et complétude des informations, grammaire, vocabulaire, cohérence, prononciation`,
    model: `Q8. Registration starts at nine o'clock, and it is in the lobby. There is also coffee at the same time.\nQ9. The workshop on managing remote teams is led by Sara Okafor. It will take place in Room 3, from ten forty-five to twelve.\nQ10. After lunch, there are two events. First, from one thirty to three o'clock, there is a panel called "Customer Loyalty in a Digital Age" in the Grand Hall. Then, from three fifteen to four fifteen, there is a networking session in the lobby.`
  });
  T.push({
    id: 's1-11', sk: 'S', type: 'opinion', set: 1, no: 11, max: 5, en: 'Express an opinion', prep: 45, resp: 60,
    fr: `Donne ton avis et justifie-le avec des raisons et un exemple. 45 secondes de préparation, 60 secondes de réponse.`,
    text: `Some people prefer to live in a big city. Others prefer to live in a small town. Which do you prefer? Give specific reasons and examples to support your opinion.`,
    crit: [`Mon choix est clair dès la première phrase`, `Je donne au moins deux raisons différentes`, `Je donne un exemple concret ou personnel`, `J'utilise des connecteurs (first, also, for example, so, however)`, `Je parle presque sans arrêt pendant 60 secondes`, `Mes erreurs ne gênent pas la compréhension`],
    criteria: `ETS Q11 (express an opinion), échelle 0 à 5 : opinion claire, raisons et exemples développés, cohérence, grammaire, vocabulaire, aisance et prononciation`,
    model: `I prefer to live in a big city. First, there are many more job opportunities. For example, my brother moved to Lyon after university and found a good job in two weeks, but in our small hometown there were almost no offers. Second, a big city has better public transportation, so you don't need a car. I can go to work by metro and save money every month. Also, there are more things to do: cinemas, museums, restaurants and concerts. Of course, big cities are more expensive and noisier, but I think the advantages are more important. In conclusion, I like the energy of the city, and it is better for my career.`
  });

  /* ===================== ÉPREUVE 2 ===================== */
  T.push({
    id: 's2-01', sk: 'S', type: 'read', set: 2, no: 1, max: 3, en: 'Read a text aloud', prep: 45, resp: 45,
    fr: `Lis cette annonce de gare à voix haute, d'une voix claire et posée. Tu as 45 secondes pour te préparer, puis 45 secondes pour lire.`,
    text: `Attention, passengers. The nine fifteen express service to Manchester has been delayed by approximately twenty minutes because of a signal failure near Birmingham. Passengers holding reserved seats are advised to remain in the main hall until the platform is announced. Refreshments are available at the cafeteria, the newsstand and the pharmacy. We sincerely apologize for the inconvenience and thank you for your patience and understanding. For further information, please visit the information desk on level two.`,
    crit: [`Je lis tous les mots, sans en sauter ni en ajouter`, `Je prononce correctement les mots difficiles (Manchester, approximately, Birmingham, pharmacy, sincerely)`, `Je fais une pause après chaque point et après « Birmingham »`, `Ma voix monte puis descend dans la liste (the cafeteria, the newsstand and the pharmacy)`, `Mon ton reste calme et professionnel, avec un débit régulier`],
    criteria: `ETS Q1-2 (read a text aloud), échelle 0 à 3 : prononciation, intonation et accent de phrase (stress)`,
    model: `Mots difficiles : MANchester (« ch » = tch : MAN-ches-ter), apPROXimately (a-PROK-si-mit-li, accent sur PROX), BIRmingham (« ham » presque muet : BIR-ming-um), PHARmacy (« ph » = f : FAR-ma-si), sinCEREly (sin-SIR-li), inconVEnience (accent sur VEE), « signal failure » : SIG-nal FAIL-yer. Les horaires « nine fifteen » : NINE fif-TEEN. Dans la liste « the cafeteria, the newsstand and the pharmacy », monte sur cafeteria et newsstand, descends sur pharmacy. Marque une pause après « Attention, passengers ». Accentue les mots clés : DELAYED, twenty MINutes, reSERVED, reMAIN, main HALL, level TWO.`
  });
  T.push({
    id: 's2-02', sk: 'S', type: 'read', set: 2, no: 2, max: 3, en: 'Read a text aloud', prep: 45, resp: 45,
    fr: `Lis cette publicité radio à voix haute, avec dynamisme. Tu as 45 secondes pour te préparer, puis 45 secondes pour lire.`,
    text: `This week only at FitZone Health Club! Join today and enjoy three months of unlimited access to our swimming pool, tennis courts, fitness studio and sauna. Our certified trainers will design a personalized program for every member. Whether you want to lose weight, build strength or simply feel more energetic, we have everything you need. Bring a friend and you both pay half price. Visit our website, or stop by our branch on Maple Avenue.`,
    crit: [`Je lis tous les mots, sans en sauter ni en ajouter`, `Je prononce correctement les mots difficiles (unlimited, certified, personalized, strength, energetic)`, `Je prononce bien « strength » et « three months » (sons th)`, `J'utilise une intonation de liste (swimming pool, tennis courts, fitness studio and sauna)`, `Mon ton est dynamique, comme dans une vraie publicité radio`],
    criteria: `ETS Q1-2 (read a text aloud), échelle 0 à 3 : prononciation, intonation et accent de phrase (stress)`,
    model: `Sons difficiles : « three months » (th sourd : langue entre les dents, puis munths), « strength » (STRENGTH, un seul souffle, th à la fin), « unlimited » (un-LIM-i-tid), « certified » (SUR-ti-fyde), « personalized » (PUR-so-na-lyzd), « energetic » (en-er-JET-ik, accent sur JET), « sauna » (SAW-na, « au » = o), « Avenue » (A-ve-nyou). Liste « swimming pool, tennis courts, fitness studio and sauna » : voix montante sur les trois premiers éléments, descendante sur sauna. Mets de l'énergie sur « This week ONLY », « FREE », « half PRICE ». Fais une courte pause avant « or stop by ». Garde un rythme vif mais régulier.`
  });
  T.push({
    id: 's2-03', sk: 'S', type: 'describe', set: 2, no: 3, max: 3, en: 'Describe a picture', prep: 45, resp: 30,
    fr: `Décris cette image en un maximum de détails. Tu as 45 secondes pour te préparer, puis 30 secondes pour parler.`,
    scene: `Un supermarché. À gauche, une cliente pousse un chariot qui contient des pommes et des boîtes. Au centre, un homme lit l'étiquette d'un paquet qu'il tient à la main. À droite, un employé en tablier rouge porte un carton pour remplir les rayons. À l'arrière-plan : de longs rayons remplis de produits colorés et une grande pancarte rouge suspendue au plafond.`,
    img: `A photo of a supermarket aisle: a woman pushing a shopping cart with apples and boxes, a man reading the label on a package, a store employee in a red apron carrying a cardboard box, long shelves full of colorful products and a red hanging sign.`,
    crit: DCRIT, criteria: DCR,
    model: `This is a picture of a supermarket. On the left, a woman is pushing a shopping cart. There are apples and boxes in the cart. In the middle, a man is holding a package and he is reading the label. On the right, an employee is wearing a red apron and he is carrying a cardboard box. Maybe he is going to fill the shelves. In the background, there are long shelves with a lot of colorful products, and there is a big red sign hanging from the ceiling.`,
    svg: (() => {
      const cs = [RD, NV, GR, AM, YL, WH, GY]; let sh = '';
      [44, 84, 124].forEach((y, k) => { sh += R(12, y, 296, 4, GY); for (let i = 0; i < 17; i++) { const h = 10 + (i * 7 + k * 3) % 9; sh += R(18 + i * 17, y - h, 13, h, cs[(i + k * 2) % 7], 1); } });
      return S(R(0, 0, 320, 200, PA) + R(0, 150, 320, 50, BE) + sh + R(112, 3, 96, 14, RD) + R(124, 3, 10, 14, WH) + R(150, 3, 10, 14, WH) + R(176, 3, 10, 14, WH) + L(130, 0, 130, 3, GY, 1) + L(190, 0, 190, 3, GY, 1) +
        pr(60, 92, K2, NV, DK, null, [92, 120]) + G('M88 118L140 118L132 150L98 150Z', GY) + L(88, 118, 140, 118, DK, 2) + C(106, 112, 6, RD) + C(118, 112, 6, RD) + C(130, 113, 6, GR) + R(112, 124, 14, 14, AM, 1) + C(106, 156, 4, DK) + C(128, 156, 4, DK) +
        pr(196, 92, K1, GR, AM, [208, 112], [212, 102]) + R(206, 98, 12, 16, RD, 1) + R(209, 102, 6, 5, WH) +
        pr(272, 92, K3, WH, DK, [252, 118], [296, 118]) + R(262, 104, 20, 32, RD, 3) + R(246, 108, 44, 24, AM, 2) + L(246, 118, 290, 118, WD, 2));
    })()
  });
  T.push({
    id: 's2-04', sk: 'S', type: 'describe', set: 2, no: 4, max: 3, en: 'Describe a picture', prep: 45, resp: 30,
    fr: `Décris cette image en un maximum de détails. Tu as 45 secondes pour te préparer, puis 30 secondes pour parler.`,
    scene: `Un hall d'aéroport. À droite, une employée se tient derrière le comptoir d'enregistrement ; devant elle, un voyageur avec une valise lui tend son passeport. Derrière lui, deux autres voyageurs font la queue avec leurs valises. À l'arrière-plan : un grand panneau d'affichage des départs et une grande baie vitrée derrière laquelle on voit un avion.`,
    img: `A photo of an airport check-in hall: a female agent behind the counter, a traveler with a suitcase handing over his passport, two more travelers waiting in line with luggage, a departures board and a large window showing an airplane.`,
    crit: DCRIT, criteria: DCR,
    model: `This picture was taken in an airport. On the right, a woman is working behind the check-in counter, and she is using a computer. In front of her, a man is giving her his passport. He has a suitcase next to him. Behind him, two other passengers are waiting in line, and they also have luggage. They are probably going to travel. In the background, I can see a big screen with flight information and a large window. Through the window, there is an airplane.`,
    svg: S(R(0, 0, 320, 200, PA) + R(0, 150, 320, 50, BE) + R(10, 14, 120, 74, SKY, 3, ' stroke="#14213D" stroke-width="2"') + R(30, 50, 80, 10, WH, 5) + G('M34 50L22 36L44 50Z', RD) + G('M66 58L52 78L86 60Z', GY) + R(10, 80, 120, 8, '#8A93A6') +
      R(146, 12, 104, 50, DK, 3) + L(156, 26, 190, 26, YL, 3) + L(198, 26, 238, 26, WH, 3) + L(156, 38, 184, 38, YL, 3) + L(198, 38, 232, 38, GR, 3) + L(156, 50, 194, 50, YL, 3) + L(198, 50, 236, 50, RD, 3) +
      pr(256, 60, K4, RD, null, [232, 100], [278, 100], DK) + R(272, 84, 26, 18, DK, 2) + R(276, 87, 18, 10, SKY) +
      R(206, 104, 112, 46, NV, 2) + R(202, 100, 120, 6, GY, 2) + R(214, 112, 30, 8, WH, 1) +
      pr(172, 92, K1, GR, DK, [186, 104], [198, 102]) + R(194, 94, 7, 10, RD, 1) + R(146, 128, 20, 26, AM, 3) + L(156, 128, 156, 118, DK, 2) + R(150, 133, 12, 4, WD) +
      pr(110, 94, K3, NV, AM) + R(80, 128, 22, 26, RD, 3) + L(91, 128, 91, 116, DK, 2) + pr(50, 96, K2, GY, DK, null, null, RD) + R(20, 128, 22, 26, GR, 3) + L(31, 128, 31, 116, DK, 2))
  });
  T.push({
    id: 's2-05', sk: 'S', type: 'questions', set: 2, no: 5, max: 3, en: 'Respond to questions', prep: 3, resp: 15,
    fr: `Une association d'usagers te pose trois questions sur les transports. Tu as 3 secondes pour te préparer. Réponds en 15 secondes aux questions 5 et 6, et en 30 secondes à la question 7.`,
    text: `Imagine that a city transportation department is conducting a survey about how people travel. You have agreed to answer some questions.`,
    qs: [{ q: `How do you usually travel to work or school?`, prep: 3, resp: 15 }, { q: `How long does your trip take, and is it comfortable?`, prep: 3, resp: 15 }, { q: `What could be done to make public transportation in your city better?`, prep: 3, resp: 30 }],
    crit: [`Je réponds à chacune des trois questions`, `Je parle en phrases complètes (sujet + verbe)`, `Je donne un détail dans chaque réponse (durée, raison, exemple)`, `À la question 7, je propose au moins deux idées précises`, `Je parle presque sans silence jusqu'à la fin du temps`],
    criteria: `ETS Q5-7 (respond to questions), échelle 0 à 3 par question : prononciation, intonation, grammaire, vocabulaire, cohérence, complétude du contenu`,
    model: `Q5. I usually take the metro to go to work. It's faster than driving, and I don't have to look for a parking space.\nQ6. My trip takes about forty minutes. It's not very comfortable in the morning because the trains are full, so I often have to stand.\nQ7. I think the city should buy more trains and buses, so that there are fewer people at rush hour. Also, the service should start earlier and finish later in the evening. Finally, tickets could be cheaper for students, because many of them don't have much money.`
  });
  T.push({
    id: 's2-08', sk: 'S', type: 'info', set: 2, no: 8, max: 3, en: 'Respond using information provided', read: 45, prep: 3, resp: 15,
    fr: `Lis l'itinéraire d'un voyage d'affaires (45 secondes), puis réponds à trois questions d'un collègue. Tu as 3 secondes de préparation par question. Réponds en 15 secondes aux questions 8 et 9, et en 30 secondes à la question 10.`,
    doc: `ITINERARY — MS. KAREN DUBOIS\nBusiness trip to Chicago\n\nMonday, June 9\n11:45 a.m.   Depart Paris (Flight AF 136)\n1:55 p.m.    Arrive Chicago O'Hare, Terminal 5\n3:00 p.m.    Check in at the Lakeshore Hotel\n7:00 p.m.    Dinner with Mr. Evans, Delmar Restaurant\n\nTuesday, June 10\n9:30 a.m.    Meeting with the marketing team (Hartman Building, 14th floor)\n12:30 p.m.   Lunch with clients\n3:00 p.m.    Factory visit in Aurora\n\nWednesday, June 11\n8:15 a.m.    Depart Chicago (Flight AF 137)`,
    qs: [{ q: `Hi, this is Paul from the travel office. What time does Ms. Dubois arrive in Chicago, and at which terminal?`, prep: 3, resp: 15 }, { q: `Where is she having dinner on Monday evening, and with whom?`, prep: 3, resp: 15 }, { q: `Her client asked me to prepare for Tuesday. Could you tell me everything that she is doing that day?`, prep: 3, resp: 30 }],
    crit: [`Mes informations (heures, lieux, noms) sont exactes d'après l'itinéraire`, `Je réponds précisément à la question posée, sans inventer`, `Je dis les heures et les noms clairement`, `À la question 10, je cite les trois activités de mardi dans l'ordre`, `Je parle en phrases complètes, sans longue pause`],
    criteria: `ETS Q8-10 (respond to questions using information provided), échelle 0 à 3 par question : exactitude et complétude des informations, grammaire, vocabulaire, cohérence, prononciation`,
    model: `Q8. Ms. Dubois arrives in Chicago at five to two in the afternoon, at O'Hare airport, Terminal 5.\nQ9. She is having dinner at the Delmar Restaurant at seven o'clock, with Mr. Evans.\nQ10. On Tuesday, she has three activities. First, at nine thirty, she has a meeting with the marketing team in the Hartman Building, on the fourteenth floor. Then, at twelve thirty, she has lunch with clients. Finally, at three o'clock, she is going to visit a factory in Aurora.`
  });
  T.push({
    id: 's2-11', sk: 'S', type: 'opinion', set: 2, no: 11, max: 5, en: 'Express an opinion', prep: 45, resp: 60,
    fr: `Donne ton avis et justifie-le avec des raisons et un exemple. 45 secondes de préparation, 60 secondes de réponse.`,
    text: `Do you agree or disagree with the following statement? Employees who work on weekends should be paid more than those who work during the week. Use specific reasons and examples to support your opinion.`,
    crit: [`Je dis clairement si je suis d'accord ou non dès la première phrase`, `Je donne au moins deux raisons différentes`, `Je donne un exemple concret ou personnel`, `J'utilise des connecteurs (first, also, for example, however, so)`, `Je parle presque sans arrêt pendant 60 secondes`, `Mes erreurs ne gênent pas la compréhension`],
    criteria: `ETS Q11 (express an opinion), échelle 0 à 5 : opinion claire, raisons et exemples développés, cohérence, grammaire, vocabulaire, aisance et prononciation`,
    model: `I agree with this statement. First, weekends are the time when most people see their family and rest. If employees give up this time, they should receive something in return. For example, my aunt is a nurse and she often works on Saturdays and Sundays, so she misses her children's sports events. A higher salary helps her accept this situation. Second, it motivates people to work on weekends. Without extra pay, companies would find it difficult to find volunteers, and the service could be bad. Some people say that all days should be paid the same, but I think a fair salary should recognize the extra effort. So, I think extra pay is the best solution.`
  });

  /* ===================== ÉPREUVE 3 ===================== */
  T.push({
    id: 's3-01', sk: 'S', type: 'read', set: 3, no: 1, max: 3, en: 'Read a text aloud', prep: 45, resp: 45,
    fr: `Lis ce message d'accueil téléphonique à voix haute, d'une voix claire. Tu as 45 secondes pour te préparer, puis 45 secondes pour lire.`,
    text: `Thank you for calling Greenfield Dental Clinic. Our office is currently closed. Regular hours are Monday to Thursday, eight thirty to five, and Friday, eight thirty to noon. If you are calling to schedule, cancel or change an appointment, please leave your name, telephone number and date of birth after the tone. In case of a dental emergency, press one to be connected to the doctor on call. We will return your message within one business day.`,
    crit: [`Je lis tous les mots, sans en sauter ni en ajouter`, `Je prononce correctement les mots difficiles (Greenfield, schedule, appointment, emergency, business)`, `Je fais une pause après chaque virgule et chaque point`, `J'utilise une intonation de liste (schedule, cancel or change)`, `Mon débit est régulier et ma voix reste claire`],
    criteria: `ETS Q1-2 (read a text aloud), échelle 0 à 3 : prononciation, intonation et accent de phrase (stress)`,
    model: `Mots difficiles : DENtal (DEN-tal), CLINic (KLI-nik), SCHEDule (britannique SHED-yool, américain SKED-jool, les deux sont acceptés), apPOINTment (accent sur POINT), eMERgency (i-MER-jen-si), BUSiness (BIZ-nis, deux syllabes seulement), « tone » (tône), « noon » (noune). Pour « eight thirty », dis EIT THIR-ti. Liste « schedule, cancel or change an appointment » : voix montante sur schedule et cancel, descendante sur change. Dans « Monday to Thursday, eight thirty to five, and Friday, eight thirty to noon », fais une petite pause à chaque virgule pour que les horaires soient clairs. Accentue : CLOSED, leave your NAME, TELEphone NUMber, EMERgency, PRESS one.`
  });
  T.push({
    id: 's3-02', sk: 'S', type: 'read', set: 3, no: 2, max: 3, en: 'Read a text aloud', prep: 45, resp: 45,
    fr: `Lis cette annonce de conférence à voix haute, comme un animateur. Tu as 45 secondes pour te préparer, puis 45 secondes pour lire.`,
    text: `Good morning, ladies and gentlemen, and welcome to the annual Marketing and Technology Conference. Today's program includes three keynote speeches, six workshops and a networking lunch on the terrace. Registration packets, name badges and conference maps are available at the desk near the main entrance. Please silence your mobile phones during the presentations. Our first speaker, Doctor Rebecca Lawson, will begin at nine o'clock sharp. We wish you an enjoyable and productive day.`,
    crit: [`Je lis tous les mots, sans en sauter ni en ajouter`, `Je prononce correctement les mots difficiles (annual, keynote, networking, registration, productive)`, `Ma voix monte puis descend dans la liste (three keynote speeches, six workshops and a networking lunch)`, `Je fais une pause après « Rebecca Lawson »`, `Mon ton est chaleureux et professionnel`],
    criteria: `ETS Q1-2 (read a text aloud), échelle 0 à 3 : prononciation, intonation et accent de phrase (stress)`,
    model: `Mots difficiles : ANnual (AN-you-al), KEYnote (KI-nôte, accent sur KEY), TECHnology (tek-NO-lo-ji : accent sur NO), NETworking (accent sur NET), regisTRAtion (accent sur TRA), TERrace (TE-ras), enTRANCE (accent sur la 1re syllabe : EN-trans), proDUCtive (pro-DUK-tiv), enJOYable (en-JOY-a-bl), « sharp » (charp). Liste « three keynote speeches, six workshops and a networking lunch » : montante, montante, descendante. Pour « Registration packets, name badges and conference maps », même schéma. Fais une pause nette après « ladies and gentlemen » et après « speaker ». Mets l'accent sur WELcome, FIRST speaker, NINE o'clock SHARP, PROductive DAY.`
  });
  T.push({
    id: 's3-03', sk: 'S', type: 'describe', set: 3, no: 3, max: 3, en: 'Describe a picture', prep: 45, resp: 30,
    fr: `Décris cette image en un maximum de détails. Tu as 45 secondes pour te préparer, puis 30 secondes pour parler.`,
    scene: `Un entrepôt. Un employé casqué conduit un chariot élévateur rouge, un carton posé sur les fourches. À gauche, un autre ouvrier casqué porte un gros carton à travers l'entrepôt. À droite, un troisième ouvrier tient un bloc-notes devant de hautes étagères métalliques remplies de cartons. Au sol, il y a une ligne jaune.`,
    img: `A photo of a warehouse: a worker in a hard hat driving a red forklift that lifts a cardboard box, another worker carrying a large box toward a loading door, a third worker holding a clipboard in front of tall metal shelves full of boxes, a yellow line on the floor.`,
    crit: DCRIT, criteria: DCR,
    model: `This picture was taken in a warehouse. In the middle, a man is driving a red forklift with a box on its forks. He is wearing a yellow hard hat. On the left, another worker is carrying a big box across the warehouse. On the right, a third worker is standing in front of the shelves and he is holding a clipboard. Maybe he is checking the inventory. In the background, there are tall metal shelves full of boxes. There is also a yellow line on the floor for safety.`,
    svg: (() => {
      let rk = '';
      [200, 258, 314].forEach(x => { rk += R(x, 20, 4, 130, NV); });
      [58, 98, 138].forEach(y => { rk += R(200, y, 118, 4, RD); });
      for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) rk += R(206 + i * 28, 58 + r * 40 - 22 + (i % 2) * 2, 22, 20 - (i % 2) * 2, i % 2 ? AM : WD, 1);
      return S(R(0, 0, 320, 200, PA) + R(0, 150, 320, 50, BE) + R(8, 30, 74, 120, GY, 2) + L(8, 50, 82, 50, DK, 1) + L(8, 70, 82, 70, DK, 1) + L(8, 90, 82, 90, DK, 1) + L(8, 110, 82, 110, DK, 1) + L(8, 130, 82, 130, DK, 1) + rk +
        L(0, 178, 320, 178, YL, 4) +
        R(116, 112, 58, 30, RD, 4) + R(176, 70, 5, 72, DK) + R(178, 138, 32, 4, DK) + R(184, 114, 24, 24, AM, 2) + L(184, 126, 208, 126, WD, 2) + pr(138, 78, K1, NV, null, [158, 108], [156, 106], null, YL) + R(124, 88, 4, 24, DK) + R(164, 88, 4, 24, DK) + R(122, 84, 46, 4, DK) + C(132, 146, 10, DK) + C(166, 146, 10, DK) + C(132, 146, 4, GY) + C(166, 146, 4, GY) +
        pr(100, 92, K2, GR, DK, [84, 120], [118, 120], null, YL).replace(/^/, '') + R(82, 112, 38, 24, AM, 2) + L(82, 122, 120, 122, WD, 2) +
        pr(236, 92, K3, WH, DK, [222, 110], [254, 104], null, YL) + R(226, 100, 14, 18, '#FFF', 1, ' stroke="#8A93A6"') + L(229, 106, 237, 106, GY, 1) + L(229, 111, 237, 111, GY, 1));
    })()
  });
  T.push({
    id: 's3-04', sk: 'S', type: 'describe', set: 3, no: 4, max: 3, en: 'Describe a picture', prep: 45, resp: 30,
    fr: `Décris cette image en un maximum de détails. Tu as 45 secondes pour te préparer, puis 30 secondes pour parler.`,
    scene: `Un parc en ville, par une journée d'automne ensoleillée, sous un ciel pâle et un peu brumeux. Au premier plan, une large allée pavée bordée de lampadaires noirs à l'ancienne ; à gauche, une rue pavée. Des deux côtés de l'allée, des arbres aux feuilles jaunes et orange et une pelouse. À droite, deux bancs en bois sur l'herbe. Au loin, quelques personnes se promènent dans l'allée et une voiture blanche est garée. À l'arrière-plan, les gratte-ciel d'une grande ville se dressent au-dessus des arbres.`,
    img: 'img/sw/s3-04.jpg', credit: 'Pexels 13399314',
    crit: DCRIT, criteria: DCR,
    model: `This is a picture of a park in a big city. In the foreground, there is a wide path with old black lamp posts along it. There are trees on both sides of the path, and their leaves are yellow and orange, so I think it is autumn. On the right, there are two wooden benches on the grass. Far away, a few people are walking along the path. In the background, behind the trees, I can see a lot of tall buildings. The sky is a little gray, but it is sunny, and it looks like a calm and pleasant place for a walk.`
  });
  T.push({
    id: 's3-05', sk: 'S', type: 'questions', set: 3, no: 5, max: 3, en: 'Respond to questions', prep: 3, resp: 15,
    fr: `Un magazine te pose trois questions sur les restaurants. Tu as 3 secondes pour te préparer. Réponds en 15 secondes aux questions 5 et 6, et en 30 secondes à la question 7.`,
    text: `Imagine that a food magazine is conducting a survey about restaurants. You have agreed to answer some questions.`,
    qs: [{ q: `How often do you eat in restaurants?`, prep: 3, resp: 15 }, { q: `What kind of restaurant do you like best?`, prep: 3, resp: 15 }, { q: `Some people prefer to cook at home. Others prefer to eat out. Which do you prefer, and why?`, prep: 3, resp: 30 }],
    crit: [`Je réponds à chacune des trois questions`, `Je parle en phrases complètes (sujet + verbe)`, `Je donne une fréquence, un exemple ou une raison dans chaque réponse`, `À la question 7, mon choix est clair et j'ai au moins deux raisons`, `Je parle presque sans silence jusqu'à la fin du temps`],
    criteria: `ETS Q5-7 (respond to questions), échelle 0 à 3 par question : prononciation, intonation, grammaire, vocabulaire, cohérence, complétude du contenu`,
    model: `Q5. I eat in a restaurant about twice a month, usually on weekends. Sometimes I also have lunch in a restaurant near my office.\nQ6. I like small Italian restaurants. The atmosphere is friendly, the food is good and the prices are reasonable.\nQ7. I prefer to cook at home. First, it's cheaper, so I can save money. Also, I know exactly what I'm eating, and I can choose healthy ingredients. For example, I make a big pasta salad on Sundays for the whole week. But I think restaurants are nice for special occasions, like a birthday.`
  });
  T.push({
    id: 's3-08', sk: 'S', type: 'info', set: 3, no: 8, max: 3, en: 'Respond using information provided', read: 45, prep: 3, resp: 15,
    fr: `Lis le CV d'un candidat (45 secondes), puis réponds à trois questions d'un collègue. Tu as 3 secondes de préparation par question. Réponds en 15 secondes aux questions 8 et 9, et en 30 secondes à la question 10.`,
    doc: `RÉSUMÉ — DANIEL PARK\nPosition applied for: Assistant Store Manager\n\nEXPERIENCE\n2021 – present   Sales Associate, Metro Electronics (Toronto)\n2018 – 2021      Customer Service Agent, Skyline Airlines\n\nEDUCATION\n2018   Bachelor's degree in Business Administration, University of Toronto\n\nSKILLS\nFluent in English and Korean; basic Spanish; inventory software; team training\n\nAvailability: can start on August 1`,
    qs: [{ q: `Hello, this is Ms. Reyes from the human resources department. Where does Daniel Park currently work, and what is his job?`, prep: 3, resp: 15 }, { q: `What did he study, and where?`, prep: 3, resp: 15 }, { q: `I need to decide whether he is suitable for the position. Could you tell me about his work experience and his special skills?`, prep: 3, resp: 30 }],
    crit: [`Mes informations (lieux, dates, postes) sont exactes d'après le CV`, `Je réponds précisément à la question posée, sans inventer`, `Je dis clairement les noms d'entreprises et les années`, `À la question 10, je cite les deux expériences ET au moins deux compétences`, `Je parle en phrases complètes, sans longue pause`],
    criteria: `ETS Q8-10 (respond to questions using information provided), échelle 0 à 3 par question : exactitude et complétude des informations, grammaire, vocabulaire, cohérence, prononciation`,
    model: `Q8. Mr. Park currently works at Metro Electronics in Toronto. He is a sales associate there.\nQ9. He studied business administration. He has a bachelor's degree from the University of Toronto, since 2018.\nQ10. He has two jobs on his résumé. Since 2021, he has been a sales associate at Metro Electronics, and before that, from 2018 to 2021, he was a customer service agent at Skyline Airlines. He also has good skills: he speaks English and Korean fluently, and he knows a little Spanish. He can use inventory software, and he has experience in training teams.`
  });
  T.push({
    id: 's3-11', sk: 'S', type: 'opinion', set: 3, no: 11, max: 5, en: 'Express an opinion', prep: 45, resp: 60,
    fr: `Donne ton avis et justifie-le avec des raisons et un exemple. 45 secondes de préparation, 60 secondes de réponse.`,
    text: `Some young people choose to study abroad. Others prefer to study in their own country. Which do you think is better? Give specific reasons and examples to support your opinion.`,
    crit: [`Mon choix est clair dès la première phrase`, `Je donne au moins deux raisons différentes`, `Je donne un exemple concret ou personnel`, `J'utilise des connecteurs (first, also, for example, however, so)`, `Je parle presque sans arrêt pendant 60 secondes`, `Mes erreurs ne gênent pas la compréhension`],
    criteria: `ETS Q11 (express an opinion), échelle 0 à 5 : opinion claire, raisons et exemples développés, cohérence, grammaire, vocabulaire, aisance et prononciation`,
    model: `In my opinion, it is better to study abroad. First, you learn a foreign language much faster when you live in the country. For example, my friend Claire spent a year in Dublin, and her English became excellent. Second, studying abroad makes you more independent. You have to find an apartment, manage your money and make new friends by yourself. Also, employers like candidates with international experience, so it can help you find a job. Of course, it can be expensive and you can miss your family. However, there are scholarships, like Erasmus, that help students. So, I think the advantages are bigger than the disadvantages.`
  });

  /* ===================== ÉPREUVE 4 ===================== */
  T.push({
    id: 's4-01', sk: 'S', type: 'read', set: 4, no: 1, max: 3, en: 'Read a text aloud', prep: 45, resp: 45,
    fr: `Lis ce message d'accueil d'hôtel à voix haute, d'une voix aimable. Tu as 45 secondes pour te préparer, puis 45 secondes pour lire.`,
    text: `Welcome to the Riverside Grand Hotel. Breakfast is served every morning from six thirty until ten in the restaurant on the ground floor. Our fitness center, swimming pool and business lounge are open twenty-four hours a day. Guests may request extra pillows, towels or laundry service by dialing zero. Check-out time is eleven a.m., but luggage can be stored at the reception desk free of charge. We hope you enjoy your stay, and please do not hesitate to ask if you need anything.`,
    crit: [`Je lis tous les mots, sans en sauter ni en ajouter`, `Je prononce correctement les mots difficiles (Riverside, laundry, luggage, hesitate, twenty-four)`, `Je fais une pause après chaque virgule et chaque point`, `J'utilise une intonation de liste (extra pillows, towels or laundry service)`, `Mon ton est aimable et mon débit régulier`],
    criteria: `ETS Q1-2 (read a text aloud), échelle 0 à 3 : prononciation, intonation et accent de phrase (stress)`,
    model: `Mots difficiles : RIVerside (accent sur RIV), BREAKfast (BREK-fast, « ea » = é court), « fitness » (FIT-nis), « lounge » (launje), LAUNdry (LON-dri, « au » = o), LUGgage (LUG-ij), HESitate (HE-zi-teyt), « twenty-four hours » : TWEN-ti-for AOURZ (le « h » de hours est muet), « free of charge » (tchardj), reCEPtion. « Check-out » : accent sur CHECK. Liste « extra pillows, towels or laundry service » : montante sur pillows et towels, descendante sur service. Marque une pause après « ground floor » et après « a.m. ». Mets l'accent sur EVERY morning, TWENty-four, ELEven a.m., FREE of charge.`
  });
  T.push({
    id: 's4-02', sk: 'S', type: 'read', set: 4, no: 2, max: 3, en: 'Read a text aloud', prep: 45, resp: 45,
    fr: `Lis cette publicité à voix haute, avec enthousiasme. Tu as 45 secondes pour te préparer, puis 45 secondes pour lire.`,
    text: `Don't miss the Annual Book Fair at Chapter One Bookstore! For ten days only, enjoy up to fifty percent off novels, cookbooks, travel guides and children's books. Authors will be signing copies every Saturday afternoon, and our café will serve free tea and cookies to all customers. Members of our reading club receive an additional discount and early access to rare editions. The sale begins this Thursday and ends on the twenty-fourth. Come early for the best selection!`,
    crit: [`Je lis tous les mots, sans en sauter ni en ajouter`, `Je prononce correctement les mots difficiles (Annual, authors, customers, additional, editions)`, `Je prononce bien « Thursday » et « twenty-fourth » (sons th)`, `J'utilise une intonation de liste (novels, cookbooks, travel guides and children's books)`, `Mon ton est enthousiaste`],
    criteria: `ETS Q1-2 (read a text aloud), échelle 0 à 3 : prononciation, intonation et accent de phrase (stress)`,
    model: `Sons difficiles : « Thursday » (THERZ-dey : th sourd, puis « er »), « twenty-fourth » (TWEN-ti-FORTH, th à la fin), « authors » (O-therz : th sourd, « au » = o), « children's » (TCHIL-drenz), « cookbooks » (KOUK-bouks), « customers » (KUS-to-merz), « additional » (a-DI-cho-nal), « edition » (i-DI-chon), « rare » (rèr), « selection » (se-LEK-chon). Liste « novels, cookbooks, travel guides and children's books » : montante sur les trois premiers éléments, descendante sur books. Fais une courte pause après « ten days only ». Mets de l'énergie sur « DON'T miss », « FIFty percent OFF », « FREE tea », « come EARly ».`
  });
  T.push({
    id: 's4-03', sk: 'S', type: 'describe', set: 4, no: 3, max: 3, en: 'Describe a picture', prep: 45, resp: 30,
    fr: `Décris cette image en un maximum de détails. Tu as 45 secondes pour te préparer, puis 30 secondes pour parler.`,
    scene: `L'intérieur d'un grand restaurant, vu d'en haut. À gauche, de nombreux clients sont assis sur une longue banquette, le long de hautes fenêtres ; ils mangent et discutent. Sur le rebord des fenêtres, une rangée de bouteilles. Au centre, une longue table en bois entourée de chaises vides, avec quelques petites bouteilles dessus. Au fond, trois personnes debout discutent près d'une table. À droite, un comptoir au carrelage vert et un tapis à motifs sur le parquet. Des lustres et des lampes à abat-jour blanc éclairent la salle ; des plantes en pot sont posées sur une étagère tout en haut du mur.`,
    img: 'img/sw/s4-03.jpg', credit: 'Pexels 2387675',
    crit: DCRIT, criteria: DCR,
    model: `This picture shows the inside of a large restaurant, and it was taken from above. On the left, many customers are sitting at tables next to big windows. They are eating and talking. There is a row of bottles on the window ledge. In the middle, there is a long wooden table with a lot of empty chairs around it. In the background, three people are standing and talking near a table. On the right, I can see a counter with green tiles. There are lamps hanging from the ceiling and some plants on a high shelf. It looks like a busy and friendly place.`
  });
  T.push({
    id: 's4-04', sk: 'S', type: 'describe', set: 4, no: 4, max: 3, en: 'Describe a picture', prep: 45, resp: 30,
    fr: `Décris cette image en un maximum de détails. Tu as 45 secondes pour te préparer, puis 30 secondes pour parler.`,
    scene: `Un quai de gare couvert, entre deux trains argentés à bandes rouges dont les portes sont ouvertes. Au centre, un homme marche sur le quai vers l'objectif, un sac à l'épaule, en regardant par terre. Des lignes jaunes de sécurité longent le bord du quai des deux côtés. Au milieu du quai, une rangée de piliers en métal soutient le toit ; des lampes sont fixées sous la toiture. Il n'y a presque personne d'autre.`,
    img: 'img/sw/s4-04.jpg', credit: 'Pexels 40337828',
    crit: DCRIT, criteria: DCR,
    model: `This picture was taken on a train platform. There are two silver trains with red stripes, one on the left and one on the right, and their doors are open. In the middle, a man is walking along the platform toward the camera. He is carrying a bag on his shoulder and he is looking down. There are yellow lines along the edges of the platform for safety. In the center, I can see a row of metal pillars that hold up the roof, and there are lights under the roof. The station is very quiet, so maybe it is late in the evening.`
  });
  T.push({
    id: 's4-05', sk: 'S', type: 'questions', set: 4, no: 5, max: 3, en: 'Respond to questions', prep: 3, resp: 15,
    fr: `Une radio te pose trois questions sur la musique. Tu as 3 secondes pour te préparer. Réponds en 15 secondes aux questions 5 et 6, et en 30 secondes à la question 7.`,
    text: `Imagine that a radio station is conducting a survey about music. You have agreed to answer some questions.`,
    qs: [{ q: `What kind of music do you listen to most often?`, prep: 3, resp: 15 }, { q: `When and where do you usually listen to music?`, prep: 3, resp: 15 }, { q: `Do you think it is important for children to learn to play a musical instrument? Why or why not?`, prep: 3, resp: 30 }],
    crit: [`Je réponds à chacune des trois questions`, `Je parle en phrases complètes (sujet + verbe)`, `Je donne un exemple ou une raison dans chaque réponse`, `À la question 7, mon avis est clair et j'ai au moins deux raisons`, `Je parle presque sans silence jusqu'à la fin du temps`],
    criteria: `ETS Q5-7 (respond to questions), échelle 0 à 3 par question : prononciation, intonation, grammaire, vocabulaire, cohérence, complétude du contenu`,
    model: `Q5. I listen to pop and rock music most often. I like French and English songs, especially from the nineties.\nQ6. I usually listen to music in the morning, on the train to work. I also listen to it at home when I cook or clean.\nQ7. Yes, I think it's very important. First, learning an instrument helps children to concentrate and to be patient. Also, it's a good way to express feelings and to be creative. For example, my nephew plays the guitar and he is much more confident now. And it can become a pleasant hobby for the rest of their lives.`
  });
  T.push({
    id: 's4-08', sk: 'S', type: 'info', set: 4, no: 8, max: 3, en: 'Respond using information provided', read: 45, prep: 3, resp: 15,
    fr: `Lis le programme des cours d'un centre communautaire (45 secondes), puis réponds à trois questions. Tu as 3 secondes de préparation par question. Réponds en 15 secondes aux questions 8 et 9, et en 30 secondes à la question 10.`,
    doc: `OAKDALE COMMUNITY CENTER — FALL CLASSES\nClasses begin the week of September 15\n\nMonday      6:00 p.m.    Beginner Yoga (Studio A)             $40 / month\nTuesday     7:00 p.m.    Digital Photography (Room 4)         $55 / 6 weeks\nWednesday   5:30 p.m.    Spanish for Travelers (Room 2)       $60 / 8 weeks\nThursday    6:30 p.m.    Watercolor Painting (Art Room)       $50 / 6 weeks\nSaturday    10:00 a.m.   Family Cooking (Kitchen)             $15 / session\n\nRegister at the front desk or online. Classes are canceled on public holidays.`,
    qs: [{ q: `Hi, I'm interested in taking a class at the community center. What day is the photography class, and what time does it start?`, prep: 3, resp: 15 }, { q: `How much does the Spanish class cost, and how long does it last?`, prep: 3, resp: 15 }, { q: `I work during the week, so I can only attend on weekends. Is there a class I could take, and what can you tell me about it?`, prep: 3, resp: 30 }],
    crit: [`Mes informations (jours, heures, prix) sont exactes d'après le programme`, `Je réponds précisément à la question posée, sans inventer`, `Je dis clairement les prix et les durées`, `À la question 10, je nomme le cours du samedi, l'heure, le lieu et le prix`, `Je parle en phrases complètes, sans longue pause`],
    criteria: `ETS Q8-10 (respond to questions using information provided), échelle 0 à 3 par question : exactitude et complétude des informations, grammaire, vocabulaire, cohérence, prononciation`,
    model: `Q8. The digital photography class is on Tuesday. It starts at seven o'clock in the evening.\nQ9. The Spanish for Travelers class costs sixty dollars, and it lasts eight weeks.\nQ10. Yes, there is one class on weekends. It's the Family Cooking class, on Saturday morning at ten o'clock. It takes place in the kitchen, and it costs fifteen dollars per session. You can register at the front desk or online. Please remember that classes are canceled on public holidays.`
  });
  T.push({
    id: 's4-11', sk: 'S', type: 'opinion', set: 4, no: 11, max: 5, en: 'Express an opinion', prep: 45, resp: 60,
    fr: `Donne ton avis et justifie-le avec des raisons et un exemple. 45 secondes de préparation, 60 secondes de réponse.`,
    text: `Some people think the best way to learn a foreign language is in a classroom with a teacher. Others think it is better to learn using apps, films and the Internet. Which do you prefer? Use specific reasons and examples to support your opinion.`,
    crit: [`Mon choix est clair dès la première phrase`, `Je donne au moins deux raisons différentes`, `Je donne un exemple concret ou personnel`, `J'utilise des connecteurs (first, also, for example, however, so)`, `Je parle presque sans arrêt pendant 60 secondes`, `Mes erreurs ne gênent pas la compréhension`],
    criteria: `ETS Q11 (express an opinion), échelle 0 à 5 : opinion claire, raisons et exemples développés, cohérence, grammaire, vocabulaire, aisance et prononciation`,
    model: `I prefer learning with a teacher in a classroom. First, a teacher can correct your mistakes immediately, and this is very important, especially for pronunciation. When I use an app, nobody tells me if my sentence is wrong. Second, a class gives you a schedule, so you study regularly. For example, I have an English course every Tuesday evening and I never miss it, but when I study alone, I often stop after a week. Also, you can practice speaking with other students. Of course, apps and films are useful too, so I use them at home to learn new words. But for me, a mix is good, with the class as the main method.`
  });

  /* ===================== ÉPREUVE 5 ===================== */
  T.push({
    id: 's5-01', sk: 'S', type: 'read', set: 5, no: 1, max: 3, en: 'Read a text aloud', prep: 45, resp: 45,
    fr: `Lis ce message d'attente téléphonique d'une banque à voix haute, d'une voix posée. Tu as 45 secondes pour te préparer, puis 45 secondes pour lire.`,
    text: `Thank you for calling Northern Trust Bank. Your call is important to us. For information about checking accounts, savings accounts or mortgage loans, press one. To report a lost or stolen credit card, press two. For online banking support, press three. To speak with a customer service representative, please stay on the line. Calls may be recorded for quality and training purposes. Our branches are open from nine a.m. to four p.m., Monday through Friday.`,
    crit: [`Je lis tous les mots, sans en sauter ni en ajouter`, `Je prononce correctement les mots difficiles (mortgage, representative, recorded, purposes, branches)`, `Je fais une pause nette après chaque « press one / two / three »`, `J'utilise une intonation de liste (checking accounts, savings accounts or mortgage loans)`, `Mon débit est régulier et ma voix reste claire`],
    criteria: `ETS Q1-2 (read a text aloud), échelle 0 à 3 : prononciation, intonation et accent de phrase (stress)`,
    model: `Mots difficiles : NORthern (« th » voisé : NOR-thern), « mortgage » (MOR-gij : le « t » est muet), « checking » (TCHE-king), « savings » (SEY-vingz), « stolen » (STÔ-len), « representative » (re-pri-ZEN-ta-tiv, accent sur ZEN), « recorded » (ri-KOR-did), « purposes » (PUR-po-ziz), « quality » (KWO-li-ti), « branches » (BRAN-tchiz), « through » (throu). Pour « press one », « press two », « press three », fais une pause avant chaque chiffre et insiste sur le chiffre. Liste « checking accounts, savings accounts or mortgage loans » : montante, montante, descendante. Mets l'accent sur IMPORtant, LOST or STOLen, ONline, CUStomer SERvice, STAY on the line.`
  });
  T.push({
    id: 's5-02', sk: 'S', type: 'read', set: 5, no: 2, max: 3, en: 'Read a text aloud', prep: 45, resp: 45,
    fr: `Lis cette publicité pour un cours de cuisine à voix haute, avec chaleur. Tu as 45 secondes pour te préparer, puis 45 secondes pour lire.`,
    text: `Discover the secrets of Italian cuisine at Villa Bella Cooking School! Every Tuesday and Thursday evening, our professional chef, Marco Rossi, teaches you how to prepare fresh pasta, tomato sauce, vegetable lasagna and traditional desserts. All ingredients, aprons and equipment are provided. At the end of each class, you will enjoy a delicious three-course dinner with your classmates. Classes are limited to twelve participants, so reserve your place early by visiting our website.`,
    crit: [`Je lis tous les mots, sans en sauter ni en ajouter`, `Je prononce correctement les mots difficiles (cuisine, secrets, vegetable, ingredients, participants)`, `Je prononce bien « Tuesday » et « Thursday »`, `J'utilise une intonation de liste (fresh pasta, tomato sauce, vegetable lasagna and traditional desserts)`, `Mon ton est chaleureux et engageant`],
    criteria: `ETS Q1-2 (read a text aloud), échelle 0 à 3 : prononciation, intonation et accent de phrase (stress)`,
    model: `Mots difficiles : disCOVer (accent sur COV), « cuisine » (kwi-ZIN), « Italian » (i-TAL-yen), « Tuesday » (TIOUZ-dey), « Thursday » (THERZ-dey), proFEssional (pro-FE-cho-nal), « vegetable » (VEJ-ta-bl, trois syllabes seulement), « lasagna » (la-ZAN-ya), « ingredients » (in-GRI-di-ents), « equipment » (i-KWIP-ment), « delicious » (di-LI-chus), « participants » (par-TI-si-pants). Liste « fresh pasta, tomato sauce, vegetable lasagna and traditional desserts » : montante sur les trois premiers, descendante sur desserts. Fais une pause après « Marco Rossi ». Mets l'accent sur DisCOVer, EVery TUESday, ALL ingredients, DeLIcious, reSERVE.`
  });
  T.push({
    id: 's5-03', sk: 'S', type: 'describe', set: 5, no: 3, max: 3, en: 'Describe a picture', prep: 45, resp: 30,
    fr: `Décris cette image en un maximum de détails. Tu as 45 secondes pour te préparer, puis 30 secondes pour parler.`,
    scene: `Une salle de formation. À gauche, une formatrice debout montre du doigt un tableau blanc sur lequel sont dessinés un schéma avec des cases et des flèches. Trois participants sont assis à leurs bureaux : deux ont un ordinateur portable devant eux, dont un qui lève la main pour poser une question, et le troisième prend des notes. Au mur, il y a une affiche et une horloge.`,
    img: `A photo of a training room: a female trainer standing next to a whiteboard with a diagram of boxes and arrows and pointing at it, three trainees sitting at desks with laptops and notebooks, one of them raising a hand, a poster and a clock on the wall.`,
    crit: DCRIT, criteria: DCR,
    model: `This picture shows a training session in a classroom. On the left, a woman is standing next to a whiteboard and she is pointing at a diagram. There are boxes and arrows on the board. Three people are sitting at desks. Two of them have laptops. One man is raising his hand, so I think he wants to ask a question. Another person is taking notes. In the background, I can see a poster and a clock on the wall. It looks like a professional course in a company.`,
    svg: S(R(0, 0, 320, 200, PA) + R(0, 150, 320, 50, BE) +
      R(82, 16, 150, 74, WH, 3, ' stroke="#14213D" stroke-width="2"') + R(96, 32, 32, 18, NV, 3) + L(128, 41, 148, 41, DK, 2) + R(148, 32, 32, 18, RD, 3) + L(180, 41, 200, 41, DK, 2) + R(200, 32, 22, 18, GR, 3) + C(112, 70, 8, AM) + L(120, 70, 170, 70, DK, 2) + R(170, 62, 30, 16, NV, 3) + L(138, 50, 138, 62, DK, 1.5) +
      R(254, 22, 54, 44, WH, 2, ' stroke="#14213D" stroke-width="1.5"') + R(262, 46, 8, 14, RD) + R(274, 38, 8, 22, NV) + R(286, 30, 8, 30, GR) + C(30, 30, 13, WH) + L(30, 30, 30, 21, DK, 2) + L(30, 30, 37, 33, DK, 2) +
      pr(46, 88, K2, RD, DK, null, [80, 56]) +
      pr(120, 102, K1, NV, null) + R(98, 126, 46, 5, WD) + R(104, 131, 4, 20, WD) + R(134, 131, 4, 20, WD) + R(108, 116, 26, 10, GY, 2) + R(112, 118, 18, 6, SKY) +
      pr(192, 102, K3, GR, null, null, [202, 70], AM) + R(170, 126, 46, 5, WD) + R(176, 131, 4, 20, WD) + R(206, 131, 4, 20, WD) + R(180, 116, 26, 10, GY, 2) + R(184, 118, 18, 6, SKY) +
      pr(266, 114, K4, GY, null, [250, 142], null, DK) + R(240, 140, 54, 5, WD) + R(246, 145, 4, 6, WD) + R(284, 145, 4, 6, WD) + R(252, 130, 20, 10, WH, 1) + L(256, 135, 268, 135, GY, 1.5))
  });
  T.push({
    id: 's5-04', sk: 'S', type: 'describe', set: 5, no: 4, max: 3, en: 'Describe a picture', prep: 45, resp: 30,
    fr: `Décris cette image en un maximum de détails. Tu as 45 secondes pour te préparer, puis 30 secondes pour parler.`,
    scene: `Le salon du hall d'un hôtel. Au centre, une femme et un homme, tous deux coiffés d'un chapeau beige et portant un masque, sont assis sur des canapés gris et se serrent la main au-dessus d'une table basse ronde en bois. Sur la table : un ordinateur portable ouvert et un gobelet. Un sac à main noir est posé sur le canapé, à gauche. À droite, une valise argentée avec un sac de voyage en cuir marron posé dessus. À l'arrière-plan : des bacs de plantes vertes, un pilier, et un homme debout près d'un comptoir.`,
    img: 'img/sw/s5-04.jpg', credit: 'Pexels 7821092',
    crit: DCRIT, criteria: DCR,
    model: `This picture was taken in a hotel lobby. In the center, a man and a woman are sitting on gray sofas, and they are shaking hands. They are both wearing hats and face masks. Between them, there is a round wooden table with a laptop and a cup on it. On the left, there is a black handbag on the sofa. On the right, I can see a silver suitcase with a brown leather bag on top of it, so the man is probably traveling. In the background, there are some green plants, and a man is standing near a counter. It looks like a business meeting.`
  });
  T.push({
    id: 's5-05', sk: 'S', type: 'questions', set: 5, no: 5, max: 3, en: 'Respond to questions', prep: 3, resp: 15,
    fr: `Une société de téléphonie te pose trois questions sur ton portable. Tu as 3 secondes pour te préparer. Réponds en 15 secondes aux questions 5 et 6, et en 30 secondes à la question 7.`,
    text: `Imagine that a telecommunications company is conducting a survey about how people use their mobile phones. You have agreed to answer some questions.`,
    qs: [{ q: `How many hours a day do you use your mobile phone?`, prep: 3, resp: 15 }, { q: `What do you mainly use your phone for?`, prep: 3, resp: 15 }, { q: `Do you think people spend too much time on their phones? Explain your opinion.`, prep: 3, resp: 30 }],
    crit: [`Je réponds à chacune des trois questions`, `Je parle en phrases complètes (sujet + verbe)`, `Je donne un chiffre, un exemple ou une raison dans chaque réponse`, `À la question 7, mon avis est clair et j'ai au moins deux raisons`, `Je parle presque sans silence jusqu'à la fin du temps`],
    criteria: `ETS Q5-7 (respond to questions), échelle 0 à 3 par question : prononciation, intonation, grammaire, vocabulaire, cohérence, complétude du contenu`,
    model: `Q5. I use my phone about three hours a day. I use it more on weekends, because I have more free time.\nQ6. I mainly use it to send messages and to read the news. I also use it to check my emails and to listen to music.\nQ7. Yes, I think people spend too much time on their phones. First, it's bad for relationships. For example, in restaurants, many people look at their screens instead of talking to each other. Also, it can be bad for health, because it's difficult to sleep after looking at a screen. However, phones are very useful for work, so the problem is not the phone, but how we use it.`
  });
  T.push({
    id: 's5-08', sk: 'S', type: 'info', set: 5, no: 8, max: 3, en: 'Respond using information provided', read: 45, prep: 3, resp: 15,
    fr: `Lis le planning d'entretiens d'embauche (45 secondes), puis réponds à trois questions d'un collègue. Tu as 3 secondes de préparation par question. Réponds en 15 secondes aux questions 8 et 9, et en 30 secondes à la question 10.`,
    doc: `INTERVIEW SCHEDULE — MARKETING COORDINATOR POSITION\nFriday, October 3 · Room 305, Head Office\n\n9:00 a.m.    Ms. Alicia Moreno — interviewer: Mr. Chen (Human Resources)\n10:00 a.m.   Mr. Jacob Silva — interviewer: Ms. Patel (Marketing Director)\n11:00 a.m.   Break\n11:15 a.m.   Ms. Emma Fischer — interviewers: Mr. Chen and Ms. Patel\n12:30 p.m.   Lunch with the selection committee (Cafeteria)\n1:30 p.m.    Final discussion and decision\n\nNote: Candidates should bring a photo ID and arrive 15 minutes early.`,
    qs: [{ q: `Hello, this is Karen from the reception desk. Who is being interviewed at ten o'clock, and by whom?`, prep: 3, resp: 15 }, { q: `What should the candidates bring, and when should they arrive?`, prep: 3, resp: 15 }, { q: `I would like to attend only the interviews with Ms. Patel. Could you tell me which ones those are, and when they take place?`, prep: 3, resp: 30 }],
    crit: [`Mes informations (noms, heures, consignes) sont exactes d'après le planning`, `Je réponds précisément à la question posée, sans inventer`, `Je dis clairement les noms et les heures`, `À la question 10, je cite les deux entretiens avec Ms. Patel et leurs horaires`, `Je parle en phrases complètes, sans longue pause`],
    criteria: `ETS Q8-10 (respond to questions using information provided), échelle 0 à 3 par question : exactitude et complétude des informations, grammaire, vocabulaire, cohérence, prononciation`,
    model: `Q8. At ten o'clock, Mr. Jacob Silva is being interviewed. The interviewer is Ms. Patel, the marketing director.\nQ9. Candidates should bring a photo ID, and they should arrive fifteen minutes early.\nQ10. Ms. Patel is in two interviews. The first one is at ten o'clock, with Mr. Jacob Silva. The second one is at eleven fifteen, with Ms. Emma Fischer, and Mr. Chen will be there too. Both interviews are in Room 305.`
  });
  T.push({
    id: 's5-11', sk: 'S', type: 'opinion', set: 5, no: 11, max: 5, en: 'Express an opinion', prep: 45, resp: 60,
    fr: `Donne ton avis et justifie-le avec des raisons et un exemple. 45 secondes de préparation, 60 secondes de réponse.`,
    text: `Do you agree or disagree with the following statement? Companies should give employees time during the work week to exercise. Use specific reasons and examples to support your opinion.`,
    crit: [`Je dis clairement si je suis d'accord ou non dès la première phrase`, `Je donne au moins deux raisons différentes`, `Je donne un exemple concret ou personnel`, `J'utilise des connecteurs (first, also, for example, however, so)`, `Je parle presque sans arrêt pendant 60 secondes`, `Mes erreurs ne gênent pas la compréhension`],
    criteria: `ETS Q11 (express an opinion), échelle 0 à 5 : opinion claire, raisons et exemples développés, cohérence, grammaire, vocabulaire, aisance et prononciation`,
    model: `I agree with this statement. First, exercise is good for health, and healthy employees are absent less often. This is good for the company too. Second, people who exercise feel less stressed, so they are more productive in the afternoon. For example, my cousin works in a company that offers a one-hour yoga class at lunchtime. She says she feels more energetic and she gets along better with her colleagues. Also, doing sports together can improve team spirit. Some people think that exercise should be done after work, but many employees have family duties and have no time in the evening. So, I think it's a good investment for companies.`
  });

  /* ===================== ÉPREUVE 6 ===================== */
  T.push({
    id: 's6-01', sk: 'S', type: 'read', set: 6, no: 1, max: 3, en: 'Read a text aloud', prep: 45, resp: 45,
    fr: `Lis ce message d'accueil de centre commercial à voix haute, d'une voix claire. Tu as 45 secondes pour te préparer, puis 45 secondes pour lire.`,
    text: `Welcome to Eastgate Shopping Center, your destination for fashion, electronics and entertainment. Our stores are open from ten a.m. to nine p.m., Monday through Saturday, and from eleven to six on Sundays. Parking is free for the first three hours with a receipt from any of our retailers. Customers who need assistance may visit the customer service counter on the first floor, next to the escalators. Thank you for shopping with us!`,
    crit: [`Je lis tous les mots, sans en sauter ni en ajouter`, `Je prononce correctement les mots difficiles (electronics, entertainment, receipt, retailers, escalators)`, `Je prononce bien « three hours » (th et h muet)`, `J'utilise une intonation de liste (fashion, electronics and entertainment)`, `Mon ton est accueillant, avec un débit régulier`],
    criteria: `ETS Q1-2 (read a text aloud), échelle 0 à 3 : prononciation, intonation et accent de phrase (stress)`,
    model: `Mots difficiles : DEStiNAtion (des-ti-NEY-chon : accent sur NA), « fashion » (FA-chon), eLECtronics (i-lek-TRO-niks, accent sur TRO), enterTAINment (accent sur TAIN), « Saturday » (SA-tur-dey), « receipt » (ri-SIT : le « p » est muet), « retailers » (RI-tey-lerz), asSIStance (a-SIS-tans), « escalators » (ES-ka-ley-torz), « three hours » (th sourd, puis « aours » : le h est muet). Liste « fashion, electronics and entertainment » : montante, montante, descendante. Pour « Monday through Saturday », garde un rythme fluide sans pause. Fais une pause après « entertainment » et après « Sundays ». Mets l'accent sur FREE, FIRST floor, THANK you.`
  });
  T.push({
    id: 's6-02', sk: 'S', type: 'read', set: 6, no: 2, max: 3, en: 'Read a text aloud', prep: 45, resp: 45,
    fr: `Lis cette annonce de bibliothèque à voix haute, d'une voix posée. Tu as 45 secondes pour te préparer, puis 45 secondes pour lire.`,
    text: `Attention, library visitors. The public library will close in fifteen minutes. Please return all borrowed books, magazines and DVDs to the circulation desk before you leave. Items may also be renewed through our website or by calling the main branch. Please remember that the computer laboratory will be unavailable tomorrow because of scheduled maintenance. We appreciate your cooperation, and we look forward to welcoming you again on Monday morning.`,
    crit: [`Je lis tous les mots, sans en sauter ni en ajouter`, `Je prononce correctement les mots difficiles (library, magazines, circulation, laboratory, maintenance)`, `Je distingue « fifteen » (accent sur la fin) de « fifty »`, `J'utilise une intonation de liste (books, magazines and DVDs)`, `Mon ton est poli et mon débit régulier`],
    criteria: `ETS Q1-2 (read a text aloud), échelle 0 à 3 : prononciation, intonation et accent de phrase (stress)`,
    model: `Mots difficiles : LIbrary (LAI-bre-ri, ne dis pas « libraire »), « borrowed » (BO-roud), MAgaZINES (ma-ga-ZINZ), « DVDs » (di-vi-DIZ), cirCUlation (sur-kyou-LEY-chon), reNEWed (ri-NIOUD), « through » (throu), « laboratory » (américain : LA-bra-to-ri ; britannique : la-BO-ra-tri), « scheduled » (SKE-jould ou CHE-dyould), « maintenance » (MEIN-te-nans : trois syllabes), « appreciate » (a-PRI-chi-eyt), « cooperation » (kô-o-pe-REY-chon). « Fifteen » : fif-TIN, accent sur TEEN. Liste « books, magazines and DVDs » : montante, montante, descendante. Pause après « visitors » et après « leave ». Mets l'accent sur CLOSE, reTURN, unaVAILable, MonDAY MORning.`
  });
  T.push({
    id: 's6-03', sk: 'S', type: 'describe', set: 6, no: 3, max: 3, en: 'Describe a picture', prep: 45, resp: 30,
    fr: `Décris cette image en un maximum de détails. Tu as 45 secondes pour te préparer, puis 30 secondes pour parler.`,
    scene: `Un marché en plein air, dans une rue. Au centre, un marchand en veste sombre range des bottes de carottes sur sa table, couverte d'une nappe rouge et blanche à motifs. Sur la table, des paniers en osier remplis de courgettes, d'aubergines et de courges jaunes ; à gauche, un panier d'oignons et une barquette de tomates. À l'arrière-plan : un vélo garé, une caisse orange, des parcmètres, un grand bac de fleurs violettes et deux boîtes à journaux, une jaune et une bleue, au bord du trottoir. Un passant marche au loin.`,
    img: 'img/sw/s6-03.jpg', credit: 'Pexels 1635330',
    crit: DCRIT, criteria: DCR,
    model: `This picture shows an outdoor market on a city street. In the middle, a man is standing behind his table and he is arranging some carrots. The table is covered with a red and white cloth. There are a lot of vegetables in baskets, for example zucchini, eggplants and yellow squash. On the left, I can see a basket of onions and some tomatoes. In the background, there is a bicycle, an orange crate and a big pot of purple flowers. There are also two newspaper boxes, a yellow one and a blue one, next to the sidewalk. The vegetables look very fresh.`
  });
  T.push({
    id: 's6-04', sk: 'S', type: 'describe', set: 6, no: 4, max: 3, en: 'Describe a picture', prep: 45, resp: 30,
    fr: `Décris cette image en un maximum de détails. Tu as 45 secondes pour te préparer, puis 30 secondes pour parler.`,
    scene: `Un grand bureau en open space, lumineux et moderne. Au premier plan, un bureau en bois clair avec un pot à crayons, et un fauteuil en cuir marron. Au centre, des postes de travail séparés par des cloisons basses en verre dépoli, avec des chaises de bureau noires. Au fond, deux hommes sont debout près des bureaux et un escabeau est installé dans un coin. Le plafond est équipé de nombreux panneaux lumineux carrés ; quelques plantes vertes sont posées sur les meubles.`,
    img: 'img/sw/s6-04.jpg', credit: 'Pexels 36631699',
    crit: DCRIT, criteria: DCR,
    model: `This is a picture of a large open-space office. In the foreground, there is a light wooden desk with a pen holder on it, and a brown leather chair. In the middle, I can see a lot of workstations with low glass walls between them and black office chairs. Most of the desks are empty. In the background, two men are standing near the desks, and there is a ladder in the corner. Maybe they are setting up the new office. There are many square lights in the ceiling and some green plants on the furniture. The office looks bright, clean and new.`
  });
  T.push({
    id: 's6-05', sk: 'S', type: 'questions', set: 6, no: 5, max: 3, en: 'Respond to questions', prep: 3, resp: 15,
    fr: `Un magazine de voyage te pose trois questions sur les vacances. Tu as 3 secondes pour te préparer. Réponds en 15 secondes aux questions 5 et 6, et en 30 secondes à la question 7.`,
    text: `Imagine that a travel magazine is conducting a survey about vacations. You have agreed to answer some questions.`,
    qs: [{ q: `When was the last time you went on vacation, and where did you go?`, prep: 3, resp: 15 }, { q: `Who do you usually travel with?`, prep: 3, resp: 15 }, { q: `Would you rather spend a vacation in a big city or in the countryside? Why?`, prep: 3, resp: 30 }],
    crit: [`Je réponds à chacune des trois questions`, `Je parle en phrases complètes (sujet + verbe)`, `J'utilise le prétérit (went, stayed) pour parler du passé à la question 5`, `À la question 7, mon choix est clair et j'ai au moins deux raisons`, `Je parle presque sans silence jusqu'à la fin du temps`],
    criteria: `ETS Q5-7 (respond to questions), échelle 0 à 3 par question : prononciation, intonation, grammaire, vocabulaire, cohérence, complétude du contenu`,
    model: `Q5. I went on vacation last August. I spent two weeks in Brittany, near the sea.\nQ6. I usually travel with my family or with two close friends. It's more fun to share the memories.\nQ7. I would rather spend a vacation in the countryside. First, it's calm and I can relax, because there is no traffic and no noise. Also, I love hiking and being in nature, and it's cheaper than a hotel in a big city. For example, last year we rented a small house in the mountains for a very low price. But I sometimes visit a big city for one or two days, because I like museums.`
  });
  T.push({
    id: 's6-08', sk: 'S', type: 'info', set: 6, no: 8, max: 3, en: 'Respond using information provided', read: 45, prep: 3, resp: 15,
    fr: `Lis le programme d'une journée portes ouvertes (45 secondes), puis réponds à trois questions d'un visiteur. Tu as 3 secondes de préparation par question. Réponds en 15 secondes aux questions 8 et 9, et en 30 secondes à la question 10.`,
    doc: `HARTLEY MOTORS — CUSTOMER OPEN HOUSE\nSaturday, April 19 · 10:00 a.m. to 4:00 p.m. · 25 Factory Road\n\n10:00   Welcome and free breakfast (Showroom)\n10:30   Factory tour, groups of 15 (meet at Gate B)\n12:00   Test drives of the new electric model (Parking lot; driver's license required)\n1:00    Lunch barbecue: $8 (children eat free)\n2:00    Presentation: "Hartley's Plans for Next Year" (Auditorium)\n3:00    Prize drawing: win a weekend car rental\n\nParking is free. A shuttle bus leaves from Central Station every 30 minutes.`,
    qs: [{ q: `Hello, I'm planning to visit the open house. What time does the factory tour start, and where should visitors meet?`, prep: 3, resp: 15 }, { q: `What do I need to bring if I want to take a test drive?`, prep: 3, resp: 15 }, { q: `I'm coming with my family and we would like to have lunch there. Could you tell me about the lunch, and what else is happening in the afternoon?`, prep: 3, resp: 30 }],
    crit: [`Mes informations (heures, lieux, prix) sont exactes d'après le programme`, `Je réponds précisément à la question posée, sans inventer`, `Je dis clairement les heures et les prix`, `À la question 10, je cite le barbecue (prix, enfants) ET les deux activités de l'après-midi`, `Je parle en phrases complètes, sans longue pause`],
    criteria: `ETS Q8-10 (respond to questions using information provided), échelle 0 à 3 par question : exactitude et complétude des informations, grammaire, vocabulaire, cohérence, prononciation`,
    model: `Q8. The factory tour starts at ten thirty. Visitors should meet at Gate B.\nQ9. You need to bring your driver's license. It is required for the test drives, which are at noon in the parking lot.\nQ10. The lunch is a barbecue at one o'clock. It costs eight dollars, but children eat for free. In the afternoon, there are two events. At two o'clock, there is a presentation about Hartley's plans for next year, in the auditorium. Then, at three o'clock, there is a prize drawing, and you can win a weekend car rental.`
  });
  T.push({
    id: 's6-11', sk: 'S', type: 'opinion', set: 6, no: 11, max: 5, en: 'Express an opinion', prep: 45, resp: 60,
    fr: `Donne ton avis et justifie-le avec des raisons et un exemple. 45 secondes de préparation, 60 secondes de réponse.`,
    text: `What is more important when choosing a job: a high salary or job satisfaction? Give specific reasons and examples to support your opinion.`,
    crit: [`Mon choix est clair dès la première phrase`, `Je donne au moins deux raisons différentes`, `Je donne un exemple concret ou personnel`, `J'utilise des connecteurs (first, also, for example, however, so)`, `Je parle presque sans arrêt pendant 60 secondes`, `Mes erreurs ne gênent pas la compréhension`],
    criteria: `ETS Q11 (express an opinion), échelle 0 à 5 : opinion claire, raisons et exemples développés, cohérence, grammaire, vocabulaire, aisance et prononciation`,
    model: `In my opinion, job satisfaction is more important than a high salary. First, we spend about eight hours a day at work, so we must enjoy what we do. For example, my brother left a well-paid job in a bank because he was always stressed, and now he works for a small company and he is much happier. Second, a satisfying job is good for your health. People who like their work are less tired and have better relationships with their colleagues. Of course, a good salary is necessary to pay the rent and the bills. However, after a certain level, more money doesn't make people happier. So, I would choose a job I love.`
  });

  BANK.speaking.push(...T);
})();
