/* ===== TOEIC Writing : 6 épreuves complètes de 8 questions (Q1-5 image, Q6-7 e-mail, Q8 essai) ===== */
(function () {
  const N = '#0B2A5B', RD = '#C8102E', GN = '#1E6B43', AM = '#A86A00', DK = '#14213D', GY = '#8A93A6', BG = '#F5F2EA', FL = '#DAD5C8', WH = '#FFFFFF', SKY = '#BFD4EA';
  const SK1 = '#F1C9A5', SK2 = '#C68642', SK3 = '#8D5524';
  const R = (x, y, w, h, f, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${r ? ` rx="${r}"` : ''}/>`;
  const C = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const CS = (x, y, r, f, s) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="3"/>`;
  const E = (x, y, rx, ry, f) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"/>`;
  const G = (pts, f) => `<polygon points="${pts}" fill="${f}"/>`;
  const L = (x1, y1, x2, y2, c, w) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w || 2}" stroke-linecap="round"/>`;
  const PA = (d, f) => `<path d="${d}" fill="${f}"/>`;
  const SVG = s => `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
  const room = (wall, floor, fy) => R(0, 0, 320, fy, wall || BG) + R(0, fy, 320, 200 - fy, floor || FL) + R(0, fy - 3, 320, 3, GY);
  const win = (x, y, w, h) => R(x - 3, y - 3, w + 6, h + 6, GY, 2) + R(x, y, w, h, SKY) + L(x + w / 2, y, x + w / 2, y + h, WH, 3) + L(x, y + h / 2, x + w, y + h / 2, WH, 3);
  const plant = (x, y) => R(x - 11, y - 28, 22, 28, AM, 3) + E(x - 8, y - 40, 7, 16, GN) + E(x + 8, y - 40, 7, 16, GN) + E(x, y - 48, 7, 18, '#2E8B57');
  const shadow = (x, y, w) => E(x, y, w, 4, 'rgba(20,33,61,.12)');
  /* personnage debout : x = axe, y = pieds ; l/r = position de la main par rapport à l'épaule */
  function man(o) {
    const x = o.x, y = o.y, s = o.skin || SK1, t = o.top || N, b = o.bot || DK, h = o.hair || '#2B1B12', l = o.l || [-4, 32], r = o.r || [4, 32];
    let g = shadow(x, y, 20);
    if (o.run) g += L(x - 3, y - 38, x - 17, y - 5, b, 9) + L(x + 3, y - 38, x + 17, y - 10, b, 9) + R(x - 24, y - 7, 11, 5, DK, 2) + R(x + 14, y - 12, 11, 5, DK, 2);
    else g += R(x - 11, y - 40, 9, 37, b, 3) + R(x + 2, y - 40, 9, 37, b, 3) + R(x - 14, y - 5, 13, 6, DK, 3) + R(x + 1, y - 5, 13, 6, DK, 3);
    g += R(x - 12, y - 78, 24, 42, t, 7);
    if (o.apron) g += R(x - 8, y - 62, 16, 26, o.apron, 3);
    if (o.vest) g += R(x - 12, y - 78, 24, 42, o.vest, 7) + R(x - 12, y - 62, 24, 4, WH) + R(x - 12, y - 50, 24, 4, WH);
    g += L(x - 10, y - 72, x - 10 + l[0], y - 72 + l[1], o.sleeve || t, 7) + C(x - 10 + l[0], y - 72 + l[1], 4, s) + L(x + 10, y - 72, x + 10 + r[0], y - 72 + r[1], o.sleeve || t, 7) + C(x + 10 + r[0], y - 72 + r[1], 4, s);
    g += R(x - 3, y - 84, 6, 8, s) + C(x, y - 92, 10, s);
    if (o.hat) g += PA(`M${x - 11} ${y - 93}a11 11 0 0 1 22 0z`, o.hat) + R(x - 13, y - 94, 26, 3, o.hat, 1);
    else g += PA(`M${x - 10} ${y - 93}a10 10 0 0 1 20 0z`, h) + (o.long ? R(x - 11, y - 94, 4, 26, h, 2) + R(x + 7, y - 94, 4, 26, h, 2) : '');
    return o.flip ? `<g transform="translate(${2 * x} 0) scale(-1 1)">${g}</g>` : g;
  }
  /* personnage assis (vu de profil, regarde à droite) : x = axe du buste, y = dessus de l'assise */
  function sit(o) {
    const x = o.x, y = o.y, s = o.skin || SK1, t = o.top || N, b = o.bot || DK, h = o.hair || '#2B1B12', l = o.l || [14, 14], r = o.r || [20, 12];
    let g = R(x - 12, y - 42, 24, 42, t, 7) + R(x - 10, y - 12, 36, 12, b, 4) + R(x + 16, y - 12, 10, 40, b, 3) + R(x + 14, y + 26, 16, 6, DK, 3);
    g += L(x - 8, y - 36, x - 8 + l[0], y - 36 + l[1], t, 7) + C(x - 8 + l[0], y - 36 + l[1], 4, s) + L(x + 8, y - 36, x + 8 + r[0], y - 36 + r[1], t, 7) + C(x + 8 + r[0], y - 36 + r[1], 4, s);
    g += R(x - 3, y - 48, 6, 8, s) + C(x, y - 56, 10, s) + PA(`M${x - 10} ${y - 57}a10 10 0 0 1 20 0z`, h) + (o.long ? R(x - 11, y - 58, 4, 26, h, 2) : '');
    return o.flip ? `<g transform="translate(${2 * x} 0) scale(-1 1)">${g}</g>` : g;
  }
  const CONJ = ['while', 'because', 'so that', 'before', 'after', 'although', 'when', 'since', 'as'];
  /* V7 : une tâche avec photo réelle reçoit img = 'img/sw/<id>.jpg', svg = null (pas de dessin) et credit = 'Pexels <id>' */
  const PIC = (set, no, words, scene, img, svg, model, credit) => ({
    id: `w${set}-0${no}`, sk: 'W', type: 'picture', set, no, max: 3, en: 'Write a sentence based on a picture',
    fr: `Écris UNE phrase qui décrit l'image en utilisant les deux mots donnés. Tu peux changer leur forme (ajouter -s, -ing, etc.) et les placer dans l'ordre que tu veux. À l'examen, tu as 8 minutes pour les 5 phrases.`,
    prep: 0, resp: 96, scene, img, ...(svg ? { svg: SVG(svg) } : {}), ...(credit ? { credit } : {}), words, text: `Mots à utiliser : ${words[0]} / ${words[1]}`,
    crit: [`J'ai utilisé les deux mots imposés (${words[0]} et ${words[1]})`, `Ma phrase décrit vraiment ce que je vois dans l'image`, `Ma phrase est complète : sujet + verbe conjugué`,
      CONJ.includes(words[0]) || CONJ.includes(words[1]) ? `J'ai relié deux idées avec la conjonction et chaque partie a son verbe` : `Je n'ai pas d'erreur de temps, d'accord ou de préposition`],
    criteria: `ETS Writing Q1-5, échelle 0 à 3 : les deux mots utilisés sans changer leur nature (un verbe reste un verbe), phrase grammaticale, en rapport avec l'image. Une seule phrase attendue ; 3 = correcte et pertinente, 2 = erreurs mineures, 1 = erreurs qui gênent ou un mot oublié, 0 = hors sujet.`,
    model
  });
  const EM = (set, no, fr, text, crit, criteria, model) => ({
    id: `w${set}-0${no}`, sk: 'W', type: 'email', set, no, max: 4, en: 'Respond to a written request', fr, prep: 0, resp: 600, text,
    crit, criteria, model
  });
  const ESS = (set, text, crit, criteria, model) => ({
    id: `w${set}-08`, sk: 'W', type: 'essay', set, no: 8, max: 5, en: 'Write an opinion essay',
    fr: `Écris un essai d'opinion d'environ 300 mots : donne ton avis, appuie-le avec deux ou trois raisons illustrées d'exemples, puis conclus. Repère : 30 minutes.`,
    prep: 0, resp: 1800, text, crit, criteria, model
  });
  const ESS_CRIT = ['Mon avis est clair dès l\'introduction', 'J\'ai au moins deux raisons, chacune avec un exemple précis', 'Mon texte a une introduction, un développement en paragraphes et une conclusion', 'J\'ai utilisé des connecteurs variés (first, in addition, however, in conclusion)', 'Mes phrases sont variées et sans erreur gênante de grammaire', 'J\'ai écrit environ 300 mots'];
  const ESS_CRITERIA = `ETS Writing Q8, échelle 0 à 5 : qualité et pertinence des idées, soutien par des raisons et des exemples, organisation et cohérence, variété des structures de phrases, vocabulaire, grammaire et orthographe. Longueur attendue : 300 mots ou plus ; 5 = idées bien développées, organisation claire, peu d'erreurs ; 3 = idées présentes mais peu développées ou erreurs fréquentes ; 1 = très court ou peu compréhensible.`;
  const EMC = (a, b, c) => [`J'ai répondu à tout ce qui est demandé : ${a}`, ...(b ? [b] : []), `J'ai ouvert (Dear…) et terminé (Best regards…) de façon professionnelle`, `Mon message est organisé en phrases claires, avec un ton poli`, `J'ai vérifié mes erreurs de grammaire et d'orthographe`, ...(c ? [c] : [])];
  const EMCRIT = (todo) => `ETS Writing Q6-7, échelle 0 à 4 : les éléments demandés (${todo}) sont tous traités, l'e-mail est organisé, le ton est adapté, la langue est correcte. 4 = tout est traité avec clarté ; 3 = un petit défaut ; 2 = élément manquant ou erreurs gênantes ; 1 = très partiel ; 0 = hors sujet. Longueur indicative : 50 mots au moins.`;
  const W = [];
  const PC = [RD, N, GN, AM, '#E3B448', '#6C8EBF'];
  const prods = (y, seed, x0, n) => Array.from({ length: n || 12 }, (_, i) => { const h = 14 + ((i * 7 + seed) % 11); return R((x0 || 6) + i * 26, y - h, 20, h, PC[(i + seed) % 6], 2); }).join('');
  const rain = n => Array.from({ length: n }, (_, i) => L((i * 47) % 330 - 5, (i * 71) % 140, (i * 47) % 330 - 10, (i * 71) % 140 + 13, '#EAF1F8', 1.5)).join('');

  /* ============================ ÉPREUVE 1 ============================ */
  W.push(
    PIC(1, 1, ['table', 'write'],
      `Dans une salle de réunion, une jeune femme aux longs cheveux bruns est assise à une grande table en bois et écrit sur une feuille avec un stylo. Sur la table : des documents avec des graphiques, une planchette à pince et des notes adhésives roses. Derrière elle, un tableau de conférence sur pied.`,
      'img/sw/w1-01.jpg', null,
      `A young woman is writing some notes at a wooden table.`, 'Pexels 9034215'),
    PIC(1, 2, ['cart', 'push'],
      `Dans un supermarché, un homme pousse un chariot rempli de produits le long d'un rayon bien garni.`,
      `Realistic photo of a man in a green sweater pushing a shopping cart containing groceries down a supermarket aisle with full shelves on both sides.`,
      R(0, 0, 320, 200, BG) + R(0, 140, 320, 60, FL) + R(0, 58, 320, 5, GY) + R(0, 98, 320, 5, GY) + prods(58, 1) + prods(98, 4) + prods(138, 2) + R(0, 138, 320, 4, GY) + R(140, 8, 40, 14, RD, 3) + L(150, 0, 150, 8, GY, 2) + L(170, 0, 170, 8, GY, 2) +
      man({ x: 130, y: 176, top: GN, l: [28, 6], r: [30, 4] }) +
      L(172, 108, 168, 104, DK, 4) + L(168, 104, 200, 104, DK, 4) + C(190, 102, 6, RD) + C(204, 100, 6, '#E3B448') + C(218, 102, 6, GN) + R(224, 92, 12, 14, N, 2) +
      G('172,108 240,108 230,150 182,150', GY) + L(175, 120, 237, 120, WH, 2) + L(179, 134, 233, 134, WH, 2) + L(196, 108, 194, 150, WH, 2) + L(218, 108, 218, 150, WH, 2) +
      L(194, 150, 194, 156, GY, 3) + L(226, 150, 226, 156, GY, 3) + C(194, 162, 7, DK) + C(226, 162, 7, DK) + shadow(210, 172, 38),
      `A man is pushing a shopping cart down the aisle.`),
    PIC(1, 3, ['behind', 'counter'],
      `Dans un café, une vendeuse souriante en tablier en jean se tient debout derrière le comptoir. Devant elle, une cliente vue de dos tient un terminal de paiement pour payer par carte.`,
      'img/sw/w1-03.jpg', null,
      `A smiling cashier is standing behind the counter.`, 'Pexels 3907119'),
    PIC(1, 4, ['while', 'chart'],
      `Dans une salle de réunion, une femme debout montre du doigt un graphique en barres accroché au mur, pendant qu'un collègue assis à une table prend des notes.`,
      `Realistic photo of a meeting room: a woman standing and pointing at a bar chart on the wall while a male colleague sits at a table writing notes in a notebook.`,
      room(BG, FL, 150) + R(184, 24, 122, 88, WH, 3) + R(184, 24, 122, 4, GY) + R(204, 80, 14, 20, N) + R(226, 66, 14, 34, N) + R(248, 52, 14, 48, N) + R(270, 40, 14, 60, RD) + L(198, 100, 296, 100, GY, 2) + L(198, 36, 198, 100, GY, 2) +
      `<polyline points="208,74 232,60 254,46 276,34" fill="none" stroke="#1E6B43" stroke-width="3"/>` + shadow(160, 176, 24) + shadow(46, 176, 24) +
      R(18, 94, 6, 50, DK, 2) + R(20, 138, 40, 6, DK, 2) + R(38, 144, 5, 30, DK) + sit({ x: 40, y: 138, top: AM, skin: SK3, r: [34, 12], l: [26, 14] }) +
      R(70, 118, 76, 6, AM, 2) + R(74, 124, 6, 50, AM) + R(134, 124, 6, 50, AM) + R(80, 112, 26, 6, WH, 1) + L(102, 112, 110, 106, RD, 2) + R(124, 106, 10, 12, RD, 2) +
      man({ x: 172, y: 176, top: N, long: true, r: [30, -32], l: [-4, 32], skin: SK1, hair: '#7A4A21' }),
      `A woman is pointing at a chart while her colleague takes notes.`),
    PIC(1, 5, ['because', 'umbrella'],
      `Photo en noir et blanc : il pleut sur une rue de ville. Deux personnes serrées l'une contre l'autre traversent la rue mouillée sous un même parapluie. Derrière elles, une voiture blanche arrive, phares allumés.`,
      'img/sw/w1-05.jpg', null,
      `Two people are sharing an umbrella because it is raining.`, 'Pexels 3266634')
  );
  W.push(
    EM(1, 6,
      `Réponds à cet e-mail en tant que Daniel Cole, candidat à un poste. Dans ta réponse, pose DEUX questions et fais UNE demande. Repère : 10 minutes.`,
      `From: Priya Nair, HR Coordinator, Orbit Software\nTo: Daniel Cole\nSubject: Your interview next Tuesday\n\nDear Mr. Cole,\n\nThank you for applying for the Sales Assistant position at Orbit Software. We would like to invite you for an interview next Tuesday at 10:00 a.m. at our office on Mill Street. The interview will last about 45 minutes. Please confirm that this time is convenient for you and tell us if you need any special arrangements.\n\nBest regards,\nPriya Nair`,
      EMC('deux questions et une demande', `Mes deux questions sont bien des questions (avec ? et Who / What / Should…)`, `J'ai confirmé le rendez-vous (Tuesday, 10:00 a.m.) avant de poser mes questions`),
      EMCRIT('2 questions, 1 demande'),
      `Dear Ms. Nair,\n\nThank you for your e-mail. I am happy to confirm that Tuesday at 10:00 a.m. is convenient for me.\n\nI have two questions about the interview. Who will I meet at the office? Should I bring a copy of my CV or any other documents?\n\nAlso, I will be coming by train, so could you please send me directions from the station to your office?\n\nThank you very much. I look forward to meeting you.\n\nBest regards,\nDaniel Cole`),
    EM(1, 7,
      `Réponds à cet e-mail en tant que membre du club. Décris UN problème que cette fermeture te pose, pose UNE question et fais UNE suggestion. Repère : 10 minutes.`,
      `From: Hannah Ortiz, Manager, Lakeside Fitness Club\nTo: All members\nSubject: Gym closure in May\n\nDear members,\n\nOur main gym and changing rooms will be closed from May 12 to May 16 because of renovation work. The swimming pool and the yoga studio will stay open during this time. We apologize for any inconvenience and would like to hear your opinions about the changes. Please write to me with any comments or questions.\n\nHannah Ortiz, Manager`,
      EMC('un problème, une question, une suggestion', `J'ai expliqué clairement mon problème avec des détails (when, why)`, `Ma suggestion est précise et réaliste (I suggest…, Could you…)`),
      EMCRIT('1 problème, 1 question, 1 suggestion'),
      `Dear Ms. Ortiz,\n\nThank you for your message about the renovation. I understand that the club needs to improve its facilities.\n\nUnfortunately, the closure is a problem for me because I train in the gym every morning before work, and I cannot use the changing rooms at the pool. Will the showers in the pool area be open during that week?\n\nI would like to suggest that the club offers a few extra yoga and swimming classes in the early morning, so that members can still exercise before work.\n\nThank you for your attention.\n\nBest regards,\nSophie Martin`),
    ESS(1,
      `Do you agree or disagree with the following statement? It is better for young people to start their career in a small company than in a large one. Use specific reasons and examples to support your answer.`,
      ESS_CRIT, ESS_CRITERIA,
      `I agree that young people should start their career in a small company, although large companies also have advantages.\n\nFirst, in a small company, a young employee usually learns many skills quickly. For example, my friend Lucas started in a company of fifteen people. In his first year he answered customers, prepared invoices and helped with advertising. In a large company, he would probably have done only one task every day. Because he tried different jobs, he now knows exactly which one he likes best.\n\nSecond, small companies offer closer contact with managers. In a small team, the director knows everyone by name and often gives advice directly. Beginners can ask questions without feeling nervous, and they can share new ideas in meetings. As a result, they gain confidence faster. In a large company, a new employee may wait weeks just to speak to a manager.\n\nThird, responsibility comes sooner. A young worker in a small company may lead a small project after only a few months. This experience looks excellent on a CV and helps in future job interviews.\n\nOf course, large companies offer higher salaries, formal training and more chances to work abroad. Some young people may need this structure at the start. However, these benefits will still be available later, and big employers often like candidates who have broad experience.\n\nIn conclusion, I believe a small company is the best place to begin a career, because it gives young people variety, support and early responsibility. After a few years, they can move to a larger organization with a stronger profile and clearer goals.`)
  );

  /* ============================ ÉPREUVE 2 ============================ */
  const rungs = (ys, xl, yl, xr, yr, yt, yb) => ys.map(y => { const a = (y - yt) / (yb - yt); return L(xl + (yl - xl) * a, y, xr + (yr - xr) * a, y, GY, 3); }).join('');
  W.push(
    PIC(2, 1, ['kitchen', 'cook'],
      `Dans une cuisine, un cuisinier en veste blanche et grande toque fait cuire des moules dans une casserole posée sur la plaque, une cuillère à la main ; une hotte en inox est fixée au-dessus de lui.`,
      'img/sw/w2-01.jpg', null,
      `A chef is cooking some mussels in the kitchen.`, 'Pexels 4590941'),
    PIC(2, 2, ['plant', 'water'],
      `Gros plan : une femme en robe rouge arrose une plante verte avec un arrosoir rose ; de l'autre main, elle tient une tige de la plante. On ne voit pas son visage.`,
      'img/sw/w2-02.jpg', null,
      `A woman is watering a plant with a pink watering can.`, 'Pexels 5231304'),
    PIC(2, 3, ['across', 'bridge'],
      `Sur un pont en ville, un homme casqué, un sac à dos sur le dos, est arrêté sur son vélo et regarde son téléphone. Derrière lui, une femme traverse le pont à pied. On voit une rambarde en fer noir, une rivière et de vieux immeubles au loin.`,
      'img/sw/w2-03.jpg', null,
      `A woman is walking across the bridge behind a man on a bicycle.`, 'Pexels 13365563'),
    PIC(2, 4, ['while', 'wait'],
      `Sur un quai de gare, une jeune femme souriante téléphone en tenant un bouquet de fleurs blanches ; un train blanc et orange est arrêté derrière elle.`,
      'img/sw/w2-04.jpg', null,
      `A woman is talking on the phone while she waits on the platform.`, 'Pexels 8555295'),
    PIC(2, 5, ['so that', 'ladder'],
      `Devant une petite boutique de souvenirs au toit rouge, décorée de petits drapeaux, un ouvrier en tenue de travail bleue et bonnet noir tient une échelle en aluminium appuyée contre le bord du toit.`,
      'img/sw/w2-05.jpg', null,
      `A worker is holding a ladder so that he can climb up to the roof.`, 'Pexels 18772895')
  );
  W.push(
    EM(2, 6,
      `Réponds à cet e-mail en tant que Julia Ng, locataire de l'immeuble. Donne DEUX informations et pose UNE question. Repère : 10 minutes.`,
      `From: Tomas Silva, Facilities Manager, Harbor Tower\nTo: All tenants\nSubject: Elevator maintenance on Saturday\n\nDear tenants,\n\nThe two main elevators will be out of service this Saturday from 8:00 a.m. to 4:00 p.m. for maintenance. The service elevator at the back of the building will remain available. If you are expecting deliveries or visitors during this time, please let us know in advance so that we can inform the security team.\n\nThank you for your understanding.\nTomas Silva`,
      EMC('deux informations et une question', `Mes deux informations sont précises (what is arriving, when, how many people…)`, `Ma question porte sur une solution concrète (the service elevator, a parking space…)`),
      EMCRIT('2 informations, 1 question'),
      `Dear Mr. Silva,\n\nThank you for letting us know about the maintenance.\n\nI would like to inform you that our company, Ng Design, is receiving a delivery of new office furniture this Saturday at about 9:00 a.m. Four delivery workers will bring about thirty boxes and several large desks.\n\nCould the workers use the service elevator for the whole morning, and should I tell the security team their names in advance?\n\nPlease let me know what you need from us.\n\nBest regards,\nJulia Ng\nNg Design, Suite 504`),
    EM(2, 7,
      `Réponds à cet e-mail en tant qu'organisateur(trice) de la conférence. Pose DEUX questions et fais UNE demande. Repère : 10 minutes.`,
      `From: Olivia Grant, Event Coordinator, Bluebird Hotel\nTo: Adam Brooks\nSubject: Your conference on June 20\n\nDear Mr. Brooks,\n\nThank you for booking the Ocean Room for your conference on June 20. Please send me the final number of guests, the schedule of the day and a list of the equipment you need, such as microphones or screens, by June 1. Also, please let me know whether you would like lunch or only coffee breaks.\n\nBest regards,\nOlivia Grant`,
      EMC('deux questions et une demande', `J'ai répondu aux points de l'e-mail (nombre d'invités, matériel, repas) avant mes questions`, `Ma demande est polie (Could you please…, I would appreciate it if…)`),
      EMCRIT('2 questions, 1 demande'),
      `Dear Ms. Grant,\n\nThank you for your message. I will send you the schedule and the equipment list before June 1. We expect about eighty guests, and we would like lunch as well as coffee breaks.\n\nI have two questions. Is the room available from 8:00 a.m. so that we can set up the screens? And does the hotel provide a technician during the event?\n\nCould you also please send me a price for the lunch menu, with a vegetarian option?\n\nThank you very much for your help.\n\nBest regards,\nAdam Brooks`),
    ESS(2,
      `Do you agree or disagree with the following statement? Companies should pay for their employees to continue their education, for example by taking evening classes. Use specific reasons and examples to support your answer.`,
      ESS_CRIT, ESS_CRITERIA,
      `I agree that companies should pay for their employees to continue their education, because both sides benefit from it.\n\nFirst, training improves the quality of work. When employees learn new skills, they make fewer mistakes and finish tasks faster. For example, my aunt works in an accounting office. Her employer paid for a course on new tax software. Afterwards, she could prepare reports in half the time, and the company saved money.\n\nSecond, paying for education helps companies keep their best people. Many workers leave a job because they feel they cannot progress. If a company offers to pay for classes, employees feel valued and are more loyal. As a result, the company spends less on recruiting and training new staff, which is very expensive.\n\nThird, education makes employees more flexible. Technology changes quickly, and jobs that exist today may change in five years. A company with well-trained workers can adapt to new markets more easily than a company whose staff only knows old methods.\n\nSome people say that education is a personal choice, and that employees who want a better career should pay for it themselves. It is true that classes are costly, and a company might lose its investment if the employee leaves. However, this risk can be reduced with a contract. For instance, the employee can agree to stay for two years after the course.\n\nIn conclusion, I believe companies should finance their employees' education. It increases productivity, builds loyalty and prepares the business for the future. The cost is small compared with the long-term benefits.`)
  );

  /* ============================ ÉPREUVE 3 ============================ */
  const chair = (x, y, c) => R(x, y - 46, 6, 46, c || DK, 2) + R(x, y - 4, 34, 6, c || DK, 2) + R(x + 2, y + 2, 5, 26, c || DK) + R(x + 27, y + 2, 5, 26, c || DK);
  W.push(
    PIC(3, 1, ['tray', 'carry'],
      `Dans une salle de réception, un serveur en veste noire porte d'une main un plateau argenté avec six coupes de champagne. Des invités flous sont à l'arrière-plan.`,
      'img/sw/w3-01.jpg', null,
      `A waiter is carrying a tray of glasses.`, 'Pexels 34618729'),
    PIC(3, 2, ['document', 'read'],
      `Dans un bureau, une jeune femme à lunettes, en veste sombre, est assise et lit attentivement un épais document posé devant elle. Sur le bureau, il y a un ordinateur portable qui affiche un graphique, des classeurs bleus et un tampon ; une imprimante est posée à droite.`,
      'img/sw/w3-02.jpg', null,
      `A woman is reading a thick document at her desk.`, 'Pexels 7654614'),
    PIC(3, 3, ['in front of', 'truck'],
      `Un camion de livraison bleu est garé devant un immeuble ; un livreur porte un carton devant le camion.`,
      `Realistic photo of a blue delivery truck parked in front of an office building with its rear door open, a delivery man carrying a cardboard box toward the entrance.`,
      R(0, 0, 320, 200, SKY) + R(0, 14, 320, 128, '#E8E4D8') + [16, 66, 116, 166, 216, 266].map(x => R(x, 28, 34, 24, '#9FB7D3', 2) + R(x, 66, 34, 24, '#9FB7D3', 2)).join('') + R(262, 96, 44, 46, N, 2) + R(0, 142, 320, 58, '#9AA3B2') + R(0, 142, 320, 4, GY) + R(0, 186, 320, 4, WH) +
      R(76, 96, 132, 56, N, 4) + R(208, 112, 52, 40, RD, 6) + R(220, 118, 26, 16, SKY, 2) + R(76, 96, 12, 56, '#1c3f7e') + L(88, 124, 100, 124, WH, 2) + R(72, 150, 192, 6, DK, 2) + C(108, 156, 14, DK) + C(108, 156, 5, GY) + C(232, 156, 14, DK) + C(232, 156, 5, GY) +
      man({ x: 44, y: 184, top: AM, hat: RD, r: [20, 22], l: [14, 24], skin: SK2 }) + R(50, 136, 28, 22, '#C99A5B', 2) + L(50, 146, 78, 146, AM, 2),
      `A delivery truck is parked in front of the building.`),
    PIC(3, 4, ['while', 'audience'],
      `Dans une salle aux murs de brique, un homme en tee-shirt jaune montre un graphique projeté sur le mur, pendant que trois personnes assises, vues de dos, l'écoutent devant leurs ordinateurs.`,
      'img/sw/w3-04.jpg', null,
      `A man is presenting a chart while the audience listens.`, 'Pexels 6476782'),
    PIC(3, 5, ['so that', 'helmet'],
      `Dans une pièce en travaux, une femme qui porte un casque de chantier blanc tient une tablette et observe la fenêtre, protégée par une bâche en plastique. Un escabeau est posé à droite.`,
      'img/sw/w3-05.jpg', null,
      `She is wearing a helmet so that she can work safely on the site.`, 'Pexels 6474459')
  );
  W.push(
    EM(3, 6,
      `Réponds à cet e-mail en tant que client(e). Décris UN problème que ce retard te cause, pose UNE question et fais UNE demande. Repère : 10 minutes.`,
      `From: Ben Carter, Customer Service, Carter's Office Supplies\nTo: Nora Fields\nSubject: Delay with your order no. 4471\n\nDear Ms. Fields,\n\nWe are sorry to tell you that your order of ten office printers will arrive on Friday instead of Wednesday because of a shortage at our supplier. To thank you for your patience, we can offer you a 10% discount or free delivery on your next order. Please tell us which one you prefer.\n\nBest regards,\nBen Carter`,
      EMC('un problème, une question, une demande', `J'ai choisi une des deux offres (discount ou free delivery) et je l'ai dit clairement`, `Mon problème est expliqué avec une raison précise (new staff arriving, meeting…)`),
      EMCRIT('1 problème, 1 question, 1 demande'),
      `Dear Mr. Carter,\n\nThank you for your message. Unfortunately, this delay is a problem for us because ten new employees start work on Wednesday, and they need the printers to prepare their files.\n\nIs it possible to receive at least two printers on Wednesday, and the others on Friday? If so, could you please deliver them to our second office on Park Road?\n\nAs for the offer, I would prefer free delivery on my next order.\n\nThank you for your help.\n\nBest regards,\nNora Fields`),
    EM(3, 7,
      `Réponds à cet e-mail en tant qu'employé(e) expérimenté(e). Accepte la proposition, indique UNE préférence et pose DEUX questions. Repère : 10 minutes.`,
      `From: Samira Haddad, Training Manager, Nova Logistics\nTo: Senior staff\nSubject: Workshop for new employees on March 8\n\nDear colleagues,\n\nWe are organizing a one-day workshop for our new employees on March 8. The workshop will cover safety rules and teamwork. We are looking for experienced staff to give short presentations. If you are interested, please tell us which topic you prefer and whether you are available all day.\n\nThank you,\nSamira Haddad`,
      EMC('accepter, une préférence, deux questions', `J'ai accepté clairement (I would be glad to…) dès le début`, `J'ai donné mon sujet préféré avec une raison`),
      EMCRIT('acceptation, 1 préférence, 2 questions'),
      `Dear Ms. Haddad,\n\nThank you for your e-mail. I would be glad to take part in the workshop on March 8, and I am available all day.\n\nI would prefer to speak about safety rules, because I have worked in our warehouse for eight years and I have many practical examples.\n\nI have two questions. How long should each presentation be? And how many new employees will attend the workshop?\n\nI look forward to hearing from you.\n\nBest regards,\nPeter Dunn`),
    ESS(3,
      `Some people prefer to live in a big city. Others prefer to live in a small town. Which do you prefer, and why? Use specific reasons and examples to support your answer.`,
      ESS_CRIT, ESS_CRITERIA,
      `Although big cities are exciting, I prefer to live in a small town, for three main reasons.\n\nFirst, life is calmer and less stressful in a small town. In a large city, people spend a lot of time in traffic and crowded trains. My cousin lives in a big city, and she needs ninety minutes to get to work every morning. In my town, I can walk to my office in fifteen minutes. This gives me more time for my family and for my hobbies.\n\nSecond, living costs are lower. Rent in a city is often twice as high as in a small town. For example, a two-room apartment in the city centre can cost more than 1,200 euros a month, while a larger apartment with a garden in my town costs about 700 euros. As a result, I can save money every month and plan for the future.\n\nThird, the community is friendlier. In a small town, neighbours know each other, shop owners remember your name and people help each other. When I moved here, my neighbours invited me to dinner during my first week. I never had this kind of welcome when I lived in a large city.\n\nOf course, big cities have advantages, such as more jobs, museums, restaurants and public transport. Some people need these opportunities for their careers. However, today many companies allow remote work, and a fast train can take me to the city for a weekend visit.\n\nIn conclusion, I prefer a small town because it offers a quieter life, lower costs and a strong sense of community. For me, these things are more important than the excitement of a big city.`)
  );

  /* ============================ ÉPREUVE 4 ============================ */
  W.push(
    PIC(4, 1, ['desk', 'stand'],
      `Dans le hall d'un petit hôtel à l'ancienne, une femme souriante en chemisier blanc se tient debout derrière un bureau en bois foncé, les mains posées sur une carte dépliée. Sur le bureau : une lampe, des livres et une sonnette ; un vieux gramophone est posé derrière elle.`,
      'img/sw/w4-01.jpg', null,
      `A smiling woman is standing behind an old wooden desk.`, 'Pexels 3771087'),
    PIC(4, 2, ['paint', 'wall'],
      `Dans une pièce, un homme en salopette peint un mur avec un rouleau : la moitié du mur est déjà bleue ; un pot de peinture est posé sur une bâche au sol.`,
      `Realistic photo of a man in white overalls using a paint roller to paint a living room wall blue, half of the wall already painted, a paint can on a plastic sheet on the floor.`,
      R(0, 0, 320, 150, BG) + R(150, 0, 170, 150, '#6C8EBF') + R(144, 0, 8, 150, '#8FAAD0') + R(0, 150, 320, 50, '#B9A98C') + R(30, 164, 130, 28, '#E8E4D8', 2) + R(0, 147, 320, 4, WH) + shadow(100, 176, 22) +
      man({ x: 100, y: 176, top: WH, bot: WH, r: [44, -40], l: [-4, 30], skin: SK1, hair: '#7A4A21' }) + L(154, 64, 160, 54, GY, 3) + R(148, 40, 34, 12, RD, 3) + R(158, 54, 4, 8, GY) +
      R(52, 160, 22, 20, GY, 3) + E(63, 160, 11, 3, '#6C8EBF') + R(100, 178, 38, 6, GY, 2) + L(138, 156, 150, 130, AM, 3) + R(20, 30, 80, 70, SKY, 2) + R(16, 26, 88, 5, GY, 2) + L(60, 30, 60, 100, WH, 3) + L(20, 65, 100, 65, WH, 3) + R(200, 90, 50, 50, '#8FAAD0', 2) + R(204, 94, 42, 42, SKY) + R(270, 120, 6, 30, GY),
      `A man is painting a wall.`),
    PIC(4, 3, ['between', 'plant'],
      `Dans un coin de salle d'attente moderne, une grande plante verte est placée entre deux fauteuils ronds gris, devant une grande vitre. À gauche, deux poufs gris entourés d'une corde.`,
      'img/sw/w4-03.jpg', null,
      `A tall plant is standing between two gray armchairs.`, 'Pexels 8066333'),
    PIC(4, 4, ['while', 'scale'],
      `Sur un marché, une marchande pèse des fruits sur une balance pendant qu'une cliente attend devant l'étal ; des cagettes de pommes et d'oranges sont exposées.`,
      `Realistic photo of a female vendor at a fruit stall in an outdoor market weighing apples on a scale while a customer with a shopping bag waits in front of the stall.`,
      R(0, 0, 320, 200, SKY) + R(0, 156, 320, 44, '#C9B79A') +
      Array.from({ length: 8 }, (_, i) => G(`${60 + i * 28},20 ${88 + i * 28},20 ${88 + i * 28},56 ${60 + i * 28},56`, i % 2 ? WH : RD)).join('') + R(60, 56, 224, 6, AM, 2) + R(66, 62, 4, 50, AM) + R(274, 62, 4, 50, AM) + shadow(190, 176, 30) +
      man({ x: 190, y: 172, top: GN, apron: WH, long: true, hair: '#2B1B12', skin: SK3, r: [-24, 26], l: [-12, 26] }) +
      R(100, 118, 170, 56, AM, 3) + R(96, 112, 178, 8, '#C99A5B', 2) + [116, 144, 172].map((x, i) => R(x, 96, 24, 18, '#8B5A2B', 2) + [0, 1, 2].map(k => C(x + 5 + k * 7, 94, 6, [RD, '#E58A1F', GN][i])).join('')).join('') +
      R(206, 100, 40, 8, GY, 3) + E(226, 96, 18, 3, GY) + L(226, 100, 226, 88, GY, 3) + C(220, 92, 5, RD) + C(232, 92, 5, RD) +
      man({ x: 56, y: 178, top: '#6C8EBF', long: true, hair: '#7A4A21', skin: SK1, r: [12, 26], l: [-4, 32] }) + R(66, 134, 22, 24, '#C99A5B', 3) + L(70, 134, 84, 134, DK, 2),
      `The vendor is weighing some apples on a scale while a customer waits.`),
    PIC(4, 5, ['because', 'floor'],
      `Dans un appartement moderne, deux agentes d'entretien en salopette rouge font le ménage : au fond, l'une passe la serpillière sur le sol de la cuisine ; au premier plan, l'autre essuie une vitre avec un chiffon bleu. Un escabeau et un seau bleu sont posés par terre ; un autre seau bleu est sur le plan de travail.`,
      'img/sw/w4-05.jpg', null,
      `One cleaner is mopping the floor because it is dirty.`, 'Pexels 6197121')
  );
  W.push(
    EM(4, 6,
      `Réponds à cet e-mail en tant que résident(e). Exprime UNE inquiétude et pose DEUX questions. Repère : 10 minutes.`,
      `From: Chris Doyle, Property Manager, Maple Court Apartments\nTo: All residents\nSubject: New parking rules\n\nDear residents,\n\nStarting next month, every resident who parks in the building's car park will need a parking permit. The permit costs $20 per month. Please apply online by the 25th of this month. Visitors will be able to use temporary passes, which are available at the front desk.\n\nThank you for your cooperation.\nChris Doyle`,
      EMC('une inquiétude et deux questions', `Mon inquiétude est claire et expliquée (cost, only one permit, two cars…)`, `Mes deux questions sont différentes l'une de l'autre`),
      EMCRIT('1 inquiétude, 2 questions'),
      `Dear Mr. Doyle,\n\nThank you for informing us about the new rules.\n\nI am a little worried about the cost, because my husband and I have two cars, and $40 a month is a lot for us. Do we need one permit for each car, or can we share one permit? Also, what happens if a visitor stays overnight, for example my parents when they come for the weekend?\n\nI will apply online this week.\n\nBest regards,\nLaura Evans\nApartment 3B`),
    EM(4, 7,
      `Réponds à cet e-mail en tant que bénévole potentiel(le). Propose DEUX façons d'aider et pose UNE question. Repère : 10 minutes.`,
      `From: Alex Moreno, Coordinator, Riverside Community Center\nTo: Local residents\nSubject: Volunteers needed for our book fair\n\nHello,\n\nOur annual book fair will take place on April 5. We need volunteers to set up tables, welcome visitors and sell books. Each shift lasts three hours. If you would like to help, please write back and tell us how you could contribute and when you are available.\n\nThank you,\nAlex Moreno`,
      EMC('deux façons d\'aider et une question', `J'ai proposé deux aides différentes (set up tables, sell books…)`, `J'ai indiqué mes disponibilités`),
      EMCRIT('2 propositions, 1 question'),
      `Dear Mr. Moreno,\n\nI read your message about the book fair with great interest, and I would like to volunteer.\n\nI can help in two ways. First, I can set up the tables in the morning because I am free before noon. Second, I could sell books at the cash desk, as I worked in a bookstore for two years.\n\nCould you tell me whether volunteers receive a free lunch, and where I should go when I arrive on April 5?\n\nThank you for organizing this event.\n\nSincerely,\nEmma Clark`),
    ESS(4,
      `Do you agree or disagree with the following statement? Public transport (buses, trams and trains) should be free for everyone in a city. Use specific reasons and examples to support your answer.`,
      ESS_CRIT, ESS_CRITERIA,
      `I agree that public transport should be free for everyone in a city, because it would help people, the environment and the city itself.\n\nFirst, free transport would help families with a low income. Many people spend a large part of their salary on tickets. For example, a student in my city pays about 60 euros a month for a bus pass. If this money were saved, students could spend it on books or food. Free transport would also give everyone the same chance to reach jobs, hospitals and schools.\n\nSecond, it would reduce traffic and pollution. When a ride costs nothing, more drivers would leave their cars at home. Fewer cars mean cleaner air and quieter streets. A good example is Tallinn, in Estonia, where residents can travel for free, and the number of passengers on buses has increased. In my city, rush hour is so crowded that cars hardly move, and a change like this would improve life for everybody.\n\nThird, a city saves some money in other areas. It would need less space for parking, fewer road repairs and less spending on health problems caused by air pollution. Ticket machines and inspectors would also no longer be necessary.\n\nHowever, some people say that the city cannot afford free transport, because ticket sales pay for part of the service. This is a serious point. Still, the money could come from taxes on companies or from parking fees in the city centre, which would also encourage people to use buses and trams.\n\nIn conclusion, free public transport is a fair and practical idea. It supports families, protects the environment and makes the city easier to live in.`)
  );

  /* ============================ ÉPREUVE 5 ============================ */
  W.push(
    PIC(5, 1, ['car', 'repair'],
      `Dehors, un mécanicien en salopette bleue se penche sous le capot ouvert d'une voiture et travaille sur le moteur avec les deux mains.`,
      'img/sw/w5-01.jpg', null,
      `A mechanic is repairing the engine of a car.`, 'Pexels 8478234'),
    PIC(5, 2, ['camera', 'hold'],
      `En montagne, une randonneuse en veste rouge, casquette et lunettes de soleil tient un appareil photo d'une main et un bâton de marche de l'autre. Derrière elle, on voit des montagnes, un ciel bleu et de gros nuages blancs.`,
      'img/sw/w5-02.jpg', null,
      `A hiker is holding a camera in the mountains.`, 'Pexels 36726320'),
    PIC(5, 3, ['along', 'sidewalk'],
      `Dans une rue, un homme d'affaires barbu en costume bleu et cravate rouge marche sur le trottoir, une sacoche d'ordinateur à la main, devant un grand mur en métal argenté.`,
      'img/sw/w5-03.jpg', null,
      `A businessman is walking along the sidewalk with his bag.`, 'Pexels 9623655'),
    PIC(5, 4, ['while', 'coffee'],
      `À la terrasse d'un café, deux jeunes femmes à lunettes sont assises à une petite table ronde. L'une tient un porte-documents, l'autre écrit dessus avec un stylo ; deux tasses de café et un cahier sont posés sur la table.`,
      'img/sw/w5-04.jpg', null,
      `Two colleagues are reviewing a document while they have coffee.`, 'Pexels 8770087'),
    PIC(5, 5, ['before', 'train'],
      `Sur un quai de gare, un homme vu de dos tire une valise bleue sur laquelle est posée une veste marron ; il marche vers un train blanc et jaune arrêté le long du quai.`,
      'img/sw/w5-05.jpg', null,
      `The man is walking along the platform before he gets on the train.`, 'Pexels 32707616')
  );
  W.push(
    EM(5, 6,
      `Réponds à cet e-mail en tant que collègue de Joe. Choisis UNE activité en expliquant pourquoi, et pose UNE question. Repère : 10 minutes.`,
      `From: Joe Patel, Office Manager, Quest Consulting\nTo: All staff\nSubject: Team-building day in September\n\nHello everyone,\n\nOur team-building day will take place on Friday, September 19. We can choose between a hike in the hills, a cooking class or a boat trip on the lake. Each activity will last the whole day, and lunch will be included. Please reply by Monday with your favorite activity and any food allergies.\n\nThanks,\nJoe Patel`,
      EMC('une activité choisie avec la raison, une question', `J'ai donné une raison précise pour mon choix (because…)`, `J'ai mentionné mes allergies alimentaires ou dit que je n'en ai pas`),
      EMCRIT('1 choix justifié, 1 question'),
      `Hello Joe,\n\nThank you for organizing the team-building day. My favorite activity is the cooking class, because it is a good way to work together with colleagues from other departments, and I would like to learn some new recipes.\n\nI do not have any food allergies, but I am vegetarian. Will there be vegetarian dishes during the class and at lunch?\n\nI look forward to the day.\n\nBest regards,\nMaya Singh`),
    EM(5, 7,
      `Réponds à cet e-mail en tant que client(e) de l'hôtel. Mentionne UN point positif et UN problème, puis fais UNE demande. Repère : 10 minutes.`,
      `From: Nina Alvarez, Manager, Seaview Hotel\nTo: Mr. Ross\nSubject: Your recent stay\n\nDear Mr. Ross,\n\nThank you for staying at the Seaview Hotel last week. We hope you enjoyed your visit. Your opinion is very important to us, and we would like to improve our services. Could you please tell us what you liked about your stay and whether you experienced any problems?\n\nSincerely,\nNina Alvarez`,
      EMC('un point positif, un problème, une demande', `J'ai donné des détails sur le point positif et sur le problème (what, when)`, `Ma demande est polie et claire (a refund, a discount, a response…)`),
      EMCRIT('1 point positif, 1 problème, 1 demande'),
      `Dear Ms. Alvarez,\n\nThank you for your message. I enjoyed my stay, especially the breakfast on the terrace and the friendly staff at the front desk.\n\nHowever, there was a problem with my room. The air conditioning did not work on the second night, and it was difficult to sleep because the room was very hot.\n\nCould you please offer me a discount on my next visit? I would be happy to return to your hotel if this problem is solved.\n\nSincerely,\nGeorge Ross`),
    ESS(5,
      `Do you agree or disagree with the following statement? Shopping online is better than shopping in stores. Use specific reasons and examples to support your answer.`,
      ESS_CRIT, ESS_CRITERIA,
      `I partly agree that shopping online is better than shopping in stores, and for most purchases I prefer it, for three reasons.\n\nFirst, online shopping saves time. I do not have to travel to a mall, look for a parking space or wait in a long line at the checkout. Last month, I needed a new printer for my home office. I compared ten models in twenty minutes on my phone and ordered one that evening. It arrived two days later. In a store, the same purchase would have taken me at least half a day.\n\nSecond, online shopping is usually cheaper. Websites make it easy to compare prices, and many offer discounts or free delivery. Stores must pay rent and staff, so their products often cost more. Customers can also read reviews from other buyers, which helps them avoid bad products.\n\nThird, the choice is much wider. A small shop can only show a limited number of items, but an online shop can offer thousands. This is especially useful for people who live far from a big city and have few stores nearby.\n\nOn the other hand, stores have real advantages. You can touch a product, try on clothes and receive advice from a salesperson. Returning an item is also easier when you can bring it back immediately. For this reason, I still go to a store when I buy shoes or fresh food.\n\nIn conclusion, online shopping is better for most everyday purchases because it is fast, cheap and convenient. Stores remain useful for products that you need to see or try, so the best solution is to use both.`)
  );

  /* ============================ ÉPREUVE 6 ============================ */
  W.push(
    PIC(6, 1, ['bread', 'buy'],
      `Dans une boulangerie, une jeune femme en pull bleu et écharpe blanche prend un petit pain avec une pince et le pose sur une assiette ; les présentoirs sont remplis de pains et de bagels.`,
      'img/sw/w6-01.jpg', null,
      `A young woman is choosing some bread to buy at the bakery.`, 'Pexels 34881022'),
    PIC(6, 2, ['bench', 'sit'],
      `Dans un parc en automne, un jeune homme à lunettes est assis au bout d'un long banc en bois ; le sol est couvert de feuilles mortes et un bâtiment en brique se trouve derrière les arbres.`,
      'img/sw/w6-02.jpg', null,
      `A young man is sitting on a wooden bench in the park.`, 'Pexels 19554777'),
    PIC(6, 3, ['in front of', 'computer'],
      `Dans un bureau, un jeune homme en chemise blanche est assis devant un ordinateur et tape sur le clavier ; derrière lui, des étagères avec des classeurs, et un collègue travaille derrière une cloison rouge. Des feuilles de plante floues apparaissent au premier plan.`,
      'img/sw/w6-03.jpg', null,
      `A young man is working in front of a computer in the office.`, 'Pexels 19895883'),
    PIC(6, 4, ['while', 'aisle'],
      `Dans un grand entrepôt, deux employés en uniforme et bonnet marchent dans une allée entre de hautes étagères orange et grises ; chacun porte un carton dans les bras.`,
      'img/sw/w6-04.jpg', null,
      `Two workers are carrying boxes while they walk down the aisle.`, 'Pexels 4487360'),
    PIC(6, 5, ['so that', 'sign'],
      `Le soir, sur un trottoir au bord d'une avenue, une femme avec un sac à main rouge et un sac en papier regarde sa montre. Derrière elle, un panneau triangulaire signale un passage d'enfants ; deux hommes marchent plus loin et des voitures roulent phares allumés.`,
      'img/sw/w6-05.jpg', null,
      `There is a warning sign by the road so that drivers slow down.`, 'Pexels 28135461')
  );
  W.push(
    EM(6, 6,
      `Réponds à cet e-mail en tant qu'acheteur potentiel. Pose DEUX questions et fais UNE demande. Repère : 10 minutes.`,
      `From: Greg Holt, Sales Manager, Zenith Office Systems\nTo: Karen Wells\nSubject: Your interest in the CopyPro 300\n\nDear Ms. Wells,\n\nThank you for your interest in our CopyPro 300 copier. The price is $1,800, including delivery and a one-year warranty. Installation costs an extra $100. If you would like to see the machine first, we can organize a demonstration at your office next week.\n\nBest regards,\nGreg Holt`,
      EMC('deux questions et une demande', `J'ai parlé du prix ou du produit pour montrer que j'ai lu l'e-mail`, `Mes questions portent sur des détails utiles (warranty, delivery time, paper size…)`),
      EMCRIT('2 questions, 1 demande'),
      `Dear Mr. Holt,\n\nThank you for your quick reply. The CopyPro 300 seems to be a good machine for our small company.\n\nI have two questions. How long does delivery take after we place the order? And does the warranty cover the replacement of parts?\n\nCould you please arrange the demonstration at our office on Thursday afternoon? Also, I would like to receive a written quote.\n\nBest regards,\nKaren Wells`),
    EM(6, 7,
      `Réponds à cet e-mail en tant qu'employé(e) qui ne peut pas assister à la formation. Explique pourquoi, pose UNE question et fais UNE suggestion. Repère : 10 minutes.`,
      `From: Maria Fernandez, Head of IT, Delta Insurance\nTo: All employees\nSubject: New e-mail system\n\nDear colleagues,\n\nOn Friday, we will switch to a new e-mail system. Everyone must change their password before Monday. A 30-minute training session will take place on Thursday at 2:00 p.m. in Meeting Room B. If you cannot attend, please let us know as soon as possible.\n\nThank you,\nMaria Fernandez`,
      EMC('la raison, une question, une suggestion', `J'ai expliqué pourquoi je ne peux pas venir avec une raison précise`, `Ma suggestion est utile (another session, a video, a short meeting…)`),
      EMCRIT('1 explication, 1 question, 1 suggestion'),
      `Dear Ms. Fernandez,\n\nThank you for your message about the new e-mail system.\n\nUnfortunately, I cannot attend the training on Thursday at 2:00 p.m. because I have a meeting with a client at that time, and it is impossible to move it.\n\nWill there be another session next week? If not, I suggest recording a short video of the training, so that employees who are absent can watch it and learn how to use the system.\n\nI will change my password before Monday.\n\nBest regards,\nPaul Moreau`),
    ESS(6,
      `Do you agree or disagree with the following statement? Companies should give their employees a four-day work week instead of five days, with the same salary. Use specific reasons and examples to support your answer.`,
      ESS_CRIT, ESS_CRITERIA,
      `I agree that companies should offer a four-day work week with the same salary, because it benefits both employees and employers.\n\nFirst, a shorter week improves health and motivation. Many people feel tired and stressed after five days of work. With an extra day off, they can rest, spend time with their family and do sports. For example, a friend of mine works for a company that tested a four-day week last year. She told me that she felt more relaxed and that she took fewer sick days. Happy employees usually work better.\n\nSecond, productivity often stays the same or even increases. When people know that they have only four days, they plan their time more carefully. They avoid long meetings and useless e-mails and focus on the most important tasks. Several companies that tried this system reported that the quality of work did not fall, and some even found that sales improved.\n\nThird, a four-day week helps companies attract and keep good workers. Today, many young professionals look for flexibility, not only for a high salary. A company that offers a long weekend can recruit talented people more easily and lose fewer employees. This reduces the cost of hiring and training.\n\nSome managers worry that customers will not be served on the day off. This is a valid concern, but it can be solved by organizing teams in shifts, so that the office stays open five days a week. Jobs such as hospital care may need different rules.\n\nIn conclusion, I believe a four-day week with the same salary is a good idea. It makes employees healthier and happier, keeps productivity high and helps companies compete for talent. Every company should at least test it.`)
  );

  BANK.writing.push(...W);
})();
