// Semaine 8 : Israël et la Palestine (2), le conflit vu par une famille palestinienne et une famille juive.
window.SEMAINES = window.SEMAINES || [];
window.SEMAINES.push({
  id: 'conflit',
  titre: 'Israël et la Palestine (2) : deux familles',
  sousTitre: "De 1948 à aujourd'hui, le conflit vu par les Masri, réfugiés de Jaffa à Gaza, et les Levi, venus de Pologne et d'Irak",
  rappel: 'Qui sont les Masri et les Levi ?',
  titreHistoire: 'Les Masri et les Levi',
  fil: "L'histoire des deux familles",
  resumeFrise: "De la guerre de 1948 au cessez-le-feu fragile de 2025, en un coup d'œil.",
  famille: "Les Masri et les Levi n'existent pas, mais tout ce qui leur arrive est arrivé à de vraies familles, d'après des témoignages, des livres d'historiens et des enquêtes de l'ONU et d'organisations humanitaires. Chaque famille a sa mémoire, souvent incompatible avec celle de l'autre : on te donne les deux, et quand les historiens ne sont pas d'accord, on te dit qui pense quoi.",
  personnages: [
    { id: 'salim', nom: 'Salim', qui: 'le grand-père palestinien', role: "Salim Masri, né en 1936 à Jaffa, fils d'un cultivateur d'oranges. Réfugié à Gaza en 1948, il devient instituteur dans le camp de Shati.", peau: '#D8AE88', cheveux: '#C9C4BE', coupe: 'court', moustache: true, fond: '#8FD7B9' },
    { id: 'amal', nom: 'Amal', qui: 'la fille de Salim', role: "Amal Masri, née en 1967 dans le camp de Shati, à Gaza. Infirmière.", peau: '#DDB48E', cheveux: '#2A1E18', coupe: 'chignon', fond: '#F5A38C' },
    { id: 'karim', nom: 'Karim', qui: "le fils d'Amal", role: "Karim, né en 2001 dans le camp de Shati. Étudiant en informatique, il n'est presque jamais sorti de Gaza.", peau: '#D8AE88', cheveux: '#2A1E18', coupe: 'court', fond: '#9EC5F0' },
    { id: 'yaakov', nom: 'Yaakov', qui: 'le grand-père israélien', role: "Yaakov Levi, né en 1929 à Łódź, en Pologne. Rescapé d'Auschwitz, arrivé en Palestine en 1947.", peau: '#F3D3B8', cheveux: '#C9C4BE', coupe: 'court', lunettes: true, fond: '#F6D27A' },
    { id: 'naima', nom: 'Naïma', qui: 'la grand-mère israélienne', role: "Naïma Levi, née en 1934 dans une famille juive de Bagdad, en Irak. Arrivée en Israël en 1951, elle épouse Yaakov.", peau: '#E4BE98', cheveux: '#8E8A86', coupe: 'chignon', fond: '#C9B8F2' },
    { id: 'noa', nom: 'Noa', qui: 'la fille de Yaakov et Naïma', role: "Noa Levi, née en 1960 à Tel Aviv. Professeure, militante pour la paix.", peau: '#EBC9A4', cheveux: '#5A3E2B', coupe: 'long', fond: '#F5A38C' },
    { id: 'ilan', nom: 'Ilan', qui: 'le fils de Noa', role: "Ilan, né en 1996. Il vit dans un kibboutz, un village collectif, à deux kilomètres de la frontière de Gaza.", peau: '#EBC9A4', cheveux: '#3A2A20', coupe: 'court', fond: '#9EC5F0' }
  ],
  jours: [
    {
      titre: '1948 : une indépendance, une catastrophe',
      accroche: "La même année, une famille fuit Jaffa par la mer, et un rescapé d'Auschwitz se bat pour un pays.",
      video: null,
      persos: ['salim', 'yaakov'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/Palestinian_refugees.jpg', legende: "Des réfugiés palestiniens quittent la Galilée, à l'automne 1948.", credit: 'Fred Csasznik, domaine public' },
      contexte: [
        "Dès le lendemain du vote de l'ONU sur le partage, fin novembre 1947, une guerre civile éclate entre les communautés juive et arabe de Palestine : attentats, embuscades sur les routes, sièges de villages et de quartiers.",
        "Le 14 mai 1948, la veille du départ des Britanniques, David Ben Gourion proclame à Tel Aviv l'indépendance de l'État d'Israël. Le lendemain, les armées de l'Égypte, de la Transjordanie (la future Jordanie), de la Syrie, du Liban et de l'Irak entrent en guerre.",
        "Israël gagne. Il perd environ 6 000 personnes, 1 % de sa population juive. En 1949, il contrôle 78 % de l'ancienne Palestine, bien plus que les 56 % du plan de l'ONU. La Cisjordanie passe à la Jordanie, la bande de Gaza à l'Égypte, et l'État arabe prévu ne voit jamais le jour.",
        "Pendant la guerre, environ 700 000 à 750 000 Palestiniens, plus de la moitié de la population arabe, fuient ou sont expulsés. Plus de 400 villages sont vidés, puis détruits ou repeuplés. Les Palestiniens appellent cela la Nakba, « la catastrophe »."
      ],
      histoire: [
        "Jaffa, avril 1948. Salim Masri a 12 ans. Son père cultive des orangers près de la ville, la plus grande ville arabe de Palestine. Depuis des semaines, Jaffa est bombardée au mortier par l'Irgoun, un groupe armé juif. On parle de Deir Yassin, un village près de Jérusalem où, le 9 avril, plus de cent habitants ont été tués par des combattants juifs. La panique gagne.",
        "Fin avril, la famille embarque sur un bateau de pêche bondé vers Gaza, au sud. Le père emporte la clé de la maison : on rentrera dans quelques semaines, quand les combats seront finis. Ils ne rentreront jamais. Sur environ 70 000 Arabes de Jaffa, quelques milliers seulement restent.",
        "Au même moment, à quelques kilomètres, Yaakov Levi, 19 ans, combat dans une unité juive. Il est né à Łódź, en Pologne, a survécu au ghetto et à Auschwitz, où toute sa famille a été assassinée. Arrivé en 1947 après des mois dans un camp britannique à Chypre, il n'a nulle part ailleurs où aller. Pour lui, 1948 est une guerre de survie, et l'indépendance, une renaissance."
      ],
      cartes: [
        { titre: "L'indépendance d'Israël", texte: "Le 14 mai 1948, Israël proclame son indépendance. Pour les juifs, trois ans après la Shoah, c'est enfin un refuge.", visuel: 'etoile' },
        { titre: 'La Nakba', texte: "Environ 700 000 Palestiniens perdent leur maison et leur terre. Beaucoup gardent la clé, symbole du retour espéré.", visuel: 'cadenas' },
        { titre: 'Deux mémoires', texte: "La même année est une naissance pour les uns et une catastrophe pour les autres. C'est le cœur du conflit.", visuel: 'balance' }
      ],
      frise: [
        { date: 'Décembre 1947', texte: "Début de la guerre civile en Palestine" },
        { date: '9 avril 1948', texte: "Massacre de Deir Yassin" },
        { date: '13 mai 1948', texte: "Jaffa se rend ; la plupart de ses habitants arabes ont fui" },
        { date: '14 mai 1948', texte: "Proclamation de l'État d'Israël" },
        { date: '15 mai 1948', texte: "Les armées arabes entrent en guerre" },
        { date: '1949', texte: "Armistices : Israël contrôle 78 % de l'ancienne Palestine" }
      ],
      retenir: "En 1948, Israël proclame son indépendance et gagne la guerre contre ses voisins arabes. Environ 700 000 Palestiniens fuient ou sont expulsés : c'est la Nakba. La même année est une naissance pour les uns et une catastrophe pour les autres.",
      recul: "Pourquoi les Palestiniens sont-ils partis ? Pendant des décennies, la version israélienne officielle disait qu'ils étaient partis d'eux-mêmes, à l'appel des dirigeants arabes. À la fin des années 1980, des « nouveaux historiens » israéliens ont ouvert les archives. Benny Morris a montré qu'il n'y avait pas eu d'appel général des dirigeants arabes au départ, et que les causes étaient multiples : la peur, les combats, la fuite des élites, des massacres comme celui de Deir Yassin, et de nombreuses expulsions par l'armée israélienne, comme à Lydda en juillet 1948. Pour lui, il n'y a pas eu de plan d'expulsion d'ensemble. Ilan Pappé, autre historien israélien, et la plupart des historiens palestiniens, comme Walid Khalidi, parlent au contraire d'un « nettoyage ethnique » planifié, en s'appuyant sur le plan militaire « Daleth » de mars 1948. Un point fait consensus : après la guerre, Israël a refusé le retour des réfugiés et confisqué leurs terres. Du côté israélien, on rappelle aussi que ce sont les dirigeants arabes qui ont refusé le partage et déclenché la guerre.",
      questions: [
        { type: 'choix', q: "Comment les Palestiniens appellent-ils l'exode de 1948 ?", options: ["La Nakba, « la catastrophe »", "L'Intifada", "La Naksa"], bonne: 0, expl: "La Nakba. Environ 700 000 Palestiniens ont fui ou ont été expulsés." },
        { type: 'vf', q: "À la fin de la guerre de 1948, Israël contrôlait plus de territoire que ce que prévoyait le plan de l'ONU.", vrai: true, expl: "Vrai : 78 % de l'ancienne Palestine, contre 56 % dans le plan de partage." },
        { type: 'choix', q: "Qu'ont montré les « nouveaux historiens » israéliens à la fin des années 1980 ?", options: ["Que les Palestiniens étaient tous partis à l'appel de leurs dirigeants", "Que les départs avaient des causes multiples, dont de nombreuses expulsions", "Qu'il n'y avait pas eu de réfugiés"], bonne: 1, expl: "Peur, combats, massacres et expulsions : ils ont démonté la version officielle d'un départ volontaire." }
      ],
      devinette: { type: 'choix', q: "Devine : combien de juifs ont quitté les pays arabes et l'Iran dans les décennies qui ont suivi 1948 ?", options: ["Environ 8 000", "Environ 850 000", "Environ 8 millions"], bonne: 1, expl: "Environ 850 000, dont une grande partie vers Israël. C'est l'épisode suivant." }
    },
    {
      titre: 'Des réfugiés des deux côtés',
      accroche: "Une jeune juive de Bagdad arrive dans un camp de baraques. Un garçon de Jaffa grandit dans un camp de tentes.",
      video: null,
      persos: ['naima', 'salim'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Nahariya_Maabara.jpg/960px-Nahariya_Maabara.jpg', legende: "Une famille d'immigrants devant sa baraque, dans une maabara, un camp de transit, à Nahariya, en Israël, au début des années 1950.", credit: 'Fritz Cohen, domaine public' },
      contexte: [
        "En décembre 1948, l'ONU vote la résolution 194 : les réfugiés qui le souhaitent doivent pouvoir rentrer chez eux et vivre en paix avec leurs voisins. Israël refuse, au nom de sa sécurité et de sa majorité juive. Ce « droit au retour » reste au cœur du conflit.",
        "En 1949, l'ONU crée une agence pour les réfugiés palestiniens, l'UNRWA. Elle ouvre des écoles et des dispensaires dans des camps en Jordanie, au Liban, en Syrie, en Cisjordanie et à Gaza. Le statut de réfugié se transmet aux enfants : ils sont aujourd'hui près de 6 millions.",
        "En 1950, Israël vote la loi du retour : tout juif dans le monde peut devenir citoyen israélien. En trois ans, la population juive double. Arrivent des rescapés de la Shoah et des centaines de milliers de juifs des pays arabes.",
        "Les quelque 150 000 Arabes restés en Israël deviennent citoyens, mais vivent sous administration militaire jusqu'en 1966 : il leur faut un permis pour quitter leur village, et une grande partie de leurs terres est confisquée."
      ],
      histoire: [
        "Bagdad, 1951. Naïma a 17 ans. Sa famille juive vit en Irak depuis plus de 2 500 ans, depuis l'exil à Babylone. Mais en 1941, un pogrom, le Farhoud, a tué environ 180 juifs à Bagdad, et après 1948 les juifs sont soupçonnés d'être des traîtres. En 1950, l'Irak les autorise à partir s'ils renoncent à leur nationalité, puis gèle leurs biens. En un an, environ 120 000 juifs irakiens s'envolent pour Israël.",
        "Naïma arrive avec une valise dans une « maabara », un camp de baraques en tôle. Les immigrés venus des pays arabes, qu'on appelle les Mizrahim, les « orientaux », se sentent méprisés par l'élite d'origine européenne. Elle y rencontre Yaakov, le rescapé d'Auschwitz. Ils se marient en 1955.",
        "Pendant ce temps, Salim grandit au camp de réfugiés de Shati, sur la plage de Gaza, alors sous contrôle égyptien. La famille vit d'abord sous une tente, puis dans une petite maison en parpaings. Son père garde la clé de Jaffa accrochée au mur. Salim va à l'école de l'UNRWA, devient instituteur, et se marie dans le camp."
      ],
      cartes: [
        { titre: 'Le droit au retour', texte: "L'ONU demande que les réfugiés palestiniens puissent rentrer. Israël refuse. Leurs descendants sont près de 6 millions.", visuel: 'lettre' },
        { titre: 'Les juifs des pays arabes', texte: "Après 1948, environ 850 000 juifs quittent le monde arabe et l'Iran. Des communautés millénaires disparaissent.", visuel: 'train' },
        { titre: "Les Arabes d'Israël", texte: "Environ 150 000 Palestiniens restés en Israël deviennent citoyens, mais vivent sous régime militaire jusqu'en 1966.", visuel: 'cadenas' }
      ],
      frise: [
        { date: 'Juin 1941', texte: "Le Farhoud, pogrom contre les juifs de Bagdad" },
        { date: '11 décembre 1948', texte: "Résolution 194 de l'ONU sur le retour des réfugiés" },
        { date: 'Décembre 1949', texte: "Création de l'UNRWA, l'agence de l'ONU pour les réfugiés palestiniens" },
        { date: 'Juillet 1950', texte: "Loi du retour en Israël" },
        { date: '1951', texte: "Environ 120 000 juifs irakiens partent pour Israël" },
        { date: '1966', texte: "Fin de l'administration militaire sur les Arabes d'Israël" }
      ],
      retenir: "Après 1948, il y a des réfugiés des deux côtés : environ 700 000 Palestiniens dans des camps autour d'Israël, et des centaines de milliers de juifs chassés ou partis des pays arabes, accueillis en Israël. Seuls les seconds ont reçu une nationalité dans leur nouveau pays, Israël.",
      recul: "Les juifs des pays arabes : réfugiés ou immigrants ? Les gouvernements israéliens les présentent comme des réfugiés, chassés par des persécutions, dont les biens confisqués devraient compter dans un accord de paix, au même titre que ceux des Palestiniens. Des historiens, parfois eux-mêmes issus de ces familles, comme l'historien d'origine irakienne Avi Shlaim, nuancent : selon eux, le mouvement sioniste a aussi poussé ces départs, et des attentats contre des juifs à Bagdad en 1950-1951 restent mystérieux, certains accusant des agents sionistes, ce qu'Israël a toujours nié. D'autres historiens répondent que les persécutions, les lois anti-juives et le climat de haine après 1948 suffisent à expliquer l'exode. Tout le monde s'accorde sur un point : en quelques décennies, les communautés juives millénaires du monde arabe ont presque entièrement disparu.",
      questions: [
        { type: 'choix', q: "Que demande la résolution 194 de l'ONU ?", options: ["La création d'Israël", "Que les réfugiés qui le souhaitent puissent rentrer chez eux", "Le partage de Jérusalem"], bonne: 1, expl: "C'est la base du « droit au retour » réclamé par les Palestiniens, refusé par Israël." },
        { type: 'vf', q: "Après 1948, des centaines de milliers de juifs ont quitté les pays arabes.", vrai: true, expl: "Vrai, environ 850 000 en comptant l'Iran, en grande partie vers Israël." },
        { type: 'choix', q: "Qu'est-ce qu'une maabara ?", options: ["Un camp de transit pour immigrants en Israël", "Un camp de réfugiés palestiniens", "Une colonie en Cisjordanie"], bonne: 0, expl: "Des camps de baraques où vivaient les nouveaux immigrants, souvent venus des pays arabes." }
      ],
      devinette: { type: 'choix', q: "Devine : en combien de jours Israël a-t-il conquis Gaza, la Cisjordanie et Jérusalem-Est en 1967 ?", options: ["Six", "Soixante", "Six cents"], bonne: 0, expl: "Six jours. C'est l'épisode suivant." }
    },
    {
      titre: 'Six jours en 1967',
      accroche: "Une victoire éclair pour les uns, l'occupation pour les autres. Et un réfugié qui frappe à la porte de son ancienne maison.",
      video: null,
      persos: ['noa', 'salim'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Flickr_-_Government_Press_Office_%28GPO%29_-_Defense_Minister_Moshe_Dayan%2C_Chief_of_staff_Yitzhak_Rabin%2C_Gen._Rehavam_Zeevi_%28R%29_And_Gen._Narkis_in_the_old_city_of_Jerusalem.jpg/960px-thumbnail.jpg', legende: "Le ministre de la Défense Moshe Dayan et le chef d'état-major Yitzhak Rabin entrent dans la vieille ville de Jérusalem, en juin 1967.", credit: 'Ilan Bruner, GPO, CC BY-SA 3.0' },
      contexte: [
        "En mai 1967, l'Égypte de Nasser masse ses troupes dans le Sinaï, renvoie les Casques bleus de l'ONU et ferme le détroit de Tiran, le passage d'Israël vers la mer Rouge. Les radios arabes promettent de jeter Israël à la mer. En Israël, on prépare des fosses communes, par précaution.",
        "Le 5 juin, Israël attaque le premier et détruit l'aviation égyptienne au sol en quelques heures. En six jours, il prend le Sinaï et Gaza à l'Égypte, la Cisjordanie et Jérusalem-Est à la Jordanie, et le plateau du Golan à la Syrie.",
        "Une occupation militaire, c'est quand une armée contrôle un territoire sans que ses habitants deviennent citoyens. Plus d'un million de Palestiniens passent sous administration militaire israélienne. Le droit international interdit à l'occupant d'y installer sa propre population.",
        "En novembre 1967, l'ONU vote la résolution 242 : la paix contre le retrait des territoires occupés. Elle reste la base de toutes les négociations. Mais Israël commence bientôt à construire des colonies, d'abord pour des raisons de sécurité, puis religieuses."
      ],
      histoire: [
        "Juin 1967. Noa Levi, 7 ans, la fille de Yaakov et Naïma, se souvient de l'angoisse de mai, des fenêtres couvertes de papier, de son père rappelé dans l'armée. Puis de l'euphorie : le 7 juin, les parachutistes atteignent le mur des Lamentations, inaccessible aux juifs depuis 1948. Pour beaucoup d'Israéliens, c'est un miracle.",
        "À Gaza, Salim, 31 ans, instituteur, voit arriver les chars israéliens. Pour les Palestiniens, c'est la « Naksa », le revers. Une conséquence inattendue : la frontière s'ouvre. En 1968, Salim peut aller à Jaffa, désormais rattachée à Tel Aviv. Il retrouve la maison de son enfance. Une famille juive venue de Bulgarie y habite.",
        "Il frappe. La femme qui ouvre le laisse entrer et lui offre un café. Ils parlent avec les mains. Salim rentre à Gaza bouleversé. Pendant ce temps, des Palestiniens se tournent vers la lutte armée : l'Organisation de libération de la Palestine, l'OLP, dirigée par Yasser Arafat à partir de 1969, multiplie les attaques et les détournements d'avions."
      ],
      cartes: [
        { titre: 'La guerre des Six Jours', texte: "En juin 1967, Israël bat l'Égypte, la Jordanie et la Syrie, et triple la surface qu'il contrôle.", visuel: 'etoile' },
        { titre: "L'occupation", texte: "Gaza, la Cisjordanie et Jérusalem-Est passent sous contrôle militaire israélien. Leurs habitants ne deviennent pas citoyens.", visuel: 'etau' },
        { titre: 'La paix contre les territoires', texte: "La résolution 242 de l'ONU propose d'échanger le retrait israélien contre la paix. L'Égypte l'obtiendra en 1979 pour le Sinaï.", visuel: 'balance' }
      ],
      frise: [
        { date: '5 juin 1967', texte: "Début de la guerre des Six Jours" },
        { date: '7 juin 1967', texte: "Les soldats israéliens au mur des Lamentations" },
        { date: '22 novembre 1967', texte: "Résolution 242 : la paix contre les territoires" },
        { date: 'Octobre 1973', texte: "Guerre du Kippour : l'Égypte et la Syrie attaquent par surprise" },
        { date: 'Mars 1979', texte: "Paix entre Israël et l'Égypte, qui récupère le Sinaï" }
      ],
      retenir: "En 1967, Israël conquiert en six jours Gaza, la Cisjordanie, Jérusalem-Est, le Sinaï et le Golan. Plus d'un million de Palestiniens passent sous occupation militaire, et les premières colonies apparaissent.",
      questions: [
        { type: 'choix', q: "Quels territoires Israël a-t-il pris pendant la guerre des Six Jours ?", options: ["Uniquement le Sinaï", "Gaza, la Cisjordanie, Jérusalem-Est, le Sinaï et le Golan", "Le sud du Liban"], bonne: 1, expl: "Il a rendu le Sinaï à l'Égypte en échange de la paix. Le reste est toujours au cœur du conflit." },
        { type: 'vf', q: "La résolution 242 de l'ONU propose la paix en échange du retrait des territoires occupés.", vrai: true, expl: "Vrai. C'est la base de toutes les négociations depuis." },
        { type: 'choix', q: "Que signifie « Naksa » pour les Palestiniens ?", options: ["La victoire", "Le revers, la défaite de 1967", "L'indépendance"], bonne: 1, expl: "Après la Nakba de 1948, la Naksa de 1967." }
      ],
      devinette: { type: 'vf', q: "Vrai ou faux : un Premier ministre israélien et le chef de l'OLP se sont un jour serré la main devant la Maison-Blanche.", vrai: true, expl: "Vrai, Yitzhak Rabin et Yasser Arafat, en 1993. C'est l'épisode suivant." }
    },
    {
      titre: 'Les pierres, puis la poignée de main',
      accroche: "Des adolescents lancent des pierres sur des chars. Six ans plus tard, deux ennemis se serrent la main.",
      video: null,
      persos: ['amal', 'noa'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Oslo-Accordsmaxresdefault-1.jpg/960px-Oslo-Accordsmaxresdefault-1.jpg', legende: "Yitzhak Rabin et Yasser Arafat se serrent la main devant Bill Clinton, à la Maison-Blanche, le 13 septembre 1993.", credit: 'Vince Musi, Maison-Blanche, domaine public' },
      contexte: [
        "En décembre 1987, après un accident à Gaza où un camion israélien tue quatre Palestiniens, le camp de Jabaliya se soulève. C'est le début de la première intifada, le « soulèvement » : grèves, boycotts, et surtout des jeunes qui lancent des pierres sur les soldats.",
        "La même année naît le Hamas, un mouvement islamiste issu des Frères musulmans, qui refuse l'existence d'Israël et prône la lutte armée. L'OLP, elle, accepte en 1988 le principe de deux États côte à côte.",
        "En 1993, après des négociations secrètes en Norvège, Israël et l'OLP se reconnaissent mutuellement. Les accords d'Oslo créent une Autorité palestinienne, qui doit gérer peu à peu Gaza et des villes de Cisjordanie, en attendant un accord définitif sur les sujets les plus durs : Jérusalem, les réfugiés, les frontières, les colonies.",
        "Les accords ont des ennemis dans les deux camps. Côté palestinien, le Hamas lance des attentats-suicides dans des bus israéliens. Côté israélien, une partie de la droite religieuse accuse Rabin de brader la Terre promise."
      ],
      histoire: [
        "Décembre 1987. Amal, la fille de Salim, a 20 ans et étudie pour devenir infirmière à Gaza. Elle soigne des adolescents blessés par balles ou à coups de matraque : le ministre de la Défense, Yitzhak Rabin, prône « la force, la puissance et les coups ». En six ans, plus de 1 000 Palestiniens et environ 160 Israéliens sont tués. Le petit frère d'Amal passe six mois en prison pour avoir lancé des pierres.",
        "Noa, la fille des Levi, a 27 ans. Réserviste, elle est envoyée à Gaza et en revient troublée. En 1993, elle pleure de joie devant la poignée de main entre Rabin et Arafat. En juillet 1994, Amal voit Arafat revenir à Gaza après des décennies d'exil, sous les youyous. Pendant quelques mois, des deux côtés, on ose y croire.",
        "Le 25 février 1994, un colon israélien, Baruch Goldstein, tue 29 Palestiniens en prière à Hébron. Le Hamas répond par des attentats-suicides dans des bus. Le 4 novembre 1995, à la fin d'un grand rassemblement pour la paix à Tel Aviv, Yitzhak Rabin est assassiné par Yigal Amir, un jeune juif d'extrême droite. Noa était sur la place."
      ],
      cartes: [
        { titre: "L'intifada", texte: "De 1987 à 1993, les Palestiniens des territoires occupés se soulèvent, souvent avec des pierres, contre l'armée israélienne.", visuel: 'fracture' },
        { titre: 'Oslo', texte: "En 1993, Israël et l'OLP se reconnaissent. Une Autorité palestinienne est créée, mais les sujets clés sont repoussés.", visuel: 'lettre' },
        { titre: 'Les ennemis de la paix', texte: "Le massacre d'Hébron, les attentats du Hamas, puis l'assassinat de Rabin par un extrémiste juif font dérailler le processus.", visuel: 'cadenas' }
      ],
      frise: [
        { date: 'Décembre 1987', texte: "Début de la première intifada ; création du Hamas" },
        { date: '13 septembre 1993', texte: "Signature des accords d'Oslo à Washington" },
        { date: '25 février 1994', texte: "Massacre d'Hébron par Baruch Goldstein" },
        { date: 'Juillet 1994', texte: "Retour d'Arafat à Gaza" },
        { date: '4 novembre 1995', texte: "Assassinat de Yitzhak Rabin" }
      ],
      retenir: "La première intifada, à partir de 1987, pousse Israël et l'OLP à négocier. Les accords d'Oslo, en 1993, font naître un grand espoir, vite miné par les attentats et l'assassinat de Rabin par un extrémiste juif en 1995.",
      recul: "Pourquoi Oslo a-t-il échoué ? Pour beaucoup d'historiens, les accords portaient leur faiblesse en eux : ils repoussaient à plus tard les questions décisives, sans dire où l'on allait. Les Palestiniens rappellent que pendant les années Oslo, le nombre de colons en Cisjordanie a presque doublé, ce qui leur a fait douter de la sincérité israélienne. Les Israéliens rappellent les attentats-suicides du Hamas et du Jihad islamique, qui ont tué des centaines de civils et fait basculer l'opinion vers la droite, et l'ambiguïté d'Arafat face à la violence. Ça aurait pu tourner autrement : beaucoup pensent que sans l'assassinat de Rabin, un accord aurait été possible. D'autres jugent que les écarts sur Jérusalem et les réfugiés étaient de toute façon trop grands.",
      questions: [
        { type: 'choix', q: "Que signifie le mot « intifada » ?", options: ["Guerre sainte", "Soulèvement", "Catastrophe"], bonne: 1, expl: "Le soulèvement des Palestiniens des territoires occupés, à partir de 1987." },
        { type: 'vf', q: "Yitzhak Rabin a été assassiné par un militant palestinien.", vrai: false, expl: "Faux. Il a été tué par Yigal Amir, un juif israélien d'extrême droite opposé aux accords d'Oslo." },
        { type: 'choix', q: "Que créent les accords d'Oslo ?", options: ["Un État palestinien indépendant", "Une Autorité palestinienne chargée de gérer une partie des territoires", "Une Jérusalem internationale"], bonne: 1, expl: "Un gouvernement palestinien provisoire, en attendant un accord définitif qui n'est jamais venu." }
      ],
      devinette: { type: 'choix', q: "Devine : quelle hauteur atteint par endroits la barrière construite par Israël en Cisjordanie ?", options: ["2 mètres", "8 mètres", "30 mètres"], bonne: 1, expl: "Environ 8 mètres de béton dans les zones urbaines. C'est l'épisode suivant." }
    },
    {
      titre: 'Le mur et le blocus',
      accroche: "Une seconde intifada sanglante, un mur, et une bande de terre où deux millions de personnes vivent enfermées.",
      video: null,
      persos: ['karim', 'ilan'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Israeli_separation_barrier_with_watchtower_from_Bethlehem_side.jpg/960px-Israeli_separation_barrier_with_watchtower_from_Bethlehem_side.jpg', legende: "La barrière de séparation vue depuis un quartier de Bethléem, en Cisjordanie. Dans les zones urbaines, c'est un mur de béton d'environ 8 mètres.", credit: 'Daniel Case, CC BY-SA 3.0' },
      contexte: [
        "En juillet 2000, à Camp David, aux États-Unis, le Premier ministre israélien Ehud Barak et Arafat tentent de conclure un accord définitif. C'est l'échec. En septembre, une visite du chef de la droite israélienne, Ariel Sharon, sur l'esplanade des Mosquées met le feu aux poudres : c'est la seconde intifada.",
        "Cette fois, c'est une guerre : attentats-suicides dans des bus, des restaurants et des discothèques israéliennes, et en réponse incursions de l'armée, chars dans les villes palestiniennes, assassinats ciblés. En cinq ans, environ 3 000 Palestiniens et 1 000 Israéliens sont tués.",
        "En 2002, Israël commence une barrière de séparation, faite de clôtures et, par endroits, de murs de béton. Les attentats chutent fortement. Mais la barrière passe en grande partie à l'intérieur de la Cisjordanie et coupe des villages de leurs champs. En 2004, la Cour internationale de justice la juge contraire au droit international là où elle sort des lignes de 1967.",
        "En 2005, Israël retire ses 8 000 colons et son armée de Gaza. En 2006, le Hamas gagne les élections législatives palestiniennes. En 2007, il prend le pouvoir à Gaza par la force après des combats avec le Fatah, le parti d'Arafat. Israël et l'Égypte imposent un blocus : on ne peut presque plus entrer ni sortir de Gaza."
      ],
      histoire: [
        "Karim, le fils d'Amal, naît en 2001 dans le camp de Shati. À 20 ans, il n'est jamais sorti de Gaza, une bande de 41 kilomètres sur 6 à 12, où vivent plus de 2 millions de personnes. Il a connu quatre guerres entre le Hamas et Israël, en 2008, 2012, 2014 et 2021. Il étudie l'informatique et rêve de travailler à distance pour une entreprise étrangère. L'électricité ne marche que quelques heures par jour.",
        "Ilan, le petit-fils de Yaakov et Naïma, né en 1996, s'installe en 2020 dans un kibboutz à deux kilomètres de la frontière de Gaza. Il a grandi avec les sirènes : quand une roquette est tirée depuis Gaza, on a quinze secondes pour courir à l'abri. Mais il aime ces champs, et ses voisins, souvent militants de gauche, qui conduisent des malades de Gaza vers les hôpitaux israéliens.",
        "Pendant ce temps, en Cisjordanie, les colonies grandissent : environ 500 000 colons, plus de 200 000 à Jérusalem-Est. Les Palestiniens y vivent entre les check-points, les routes interdites et la violence de certains colons. Les gouvernements de Benyamin Netanyahou, Premier ministre presque sans interruption de 2009 à 2026, enterrent l'idée de deux États."
      ],
      cartes: [
        { titre: 'La seconde intifada', texte: "De 2000 à 2005, attentats-suicides et opérations militaires font environ 4 000 morts et brisent la confiance des deux côtés.", visuel: 'fracture' },
        { titre: 'La barrière', texte: "Elle a fait chuter les attentats, selon Israël. Elle coupe la Cisjordanie et annexe des terres, selon les Palestiniens et la Cour internationale de justice.", visuel: 'chaine' },
        { titre: 'Gaza sous blocus', texte: "Depuis 2007, plus de 2 millions de personnes vivent dans une bande de terre fermée, gouvernée par le Hamas.", visuel: 'cadenas' }
      ],
      frise: [
        { date: 'Juillet 2000', texte: "Échec du sommet de Camp David" },
        { date: 'Septembre 2000', texte: "Début de la seconde intifada" },
        { date: 'Juin 2002', texte: "Début de la construction de la barrière" },
        { date: 'Juillet 2004', texte: "La Cour internationale de justice juge la barrière illégale hors des lignes de 1967" },
        { date: 'Août 2005', texte: "Retrait israélien de Gaza" },
        { date: 'Juin 2007', texte: "Le Hamas prend le pouvoir à Gaza ; début du blocus" }
      ],
      retenir: "Après l'échec de Camp David, la seconde intifada fait des milliers de morts. Israël construit une barrière en Cisjordanie et quitte Gaza, où le Hamas prend le pouvoir en 2007. Gaza vit depuis sous blocus, et les colonies continuent de s'étendre en Cisjordanie.",
      recul: "Qui a fait échouer Camp David ? Bill Clinton et Ehud Barak ont accusé Arafat d'avoir refusé l'offre la plus généreuse jamais faite, sans contre-proposition. Robert Malley, un des négociateurs américains, et des historiens palestiniens répondent que l'offre ne prévoyait pas un État vraiment viable, découpé par des colonies et sans vraie souveraineté sur Jérusalem-Est. En janvier 2001, à Taba, en Égypte, les deux équipes ont été plus proches que jamais d'un accord, mais il était trop tard : élections israéliennes, violence. Sur Gaza, Israël affirme que le blocus est nécessaire pour empêcher le Hamas de s'armer. L'ONU et la plupart des organisations humanitaires le qualifient de punition collective de deux millions d'habitants.",
      questions: [
        { type: 'choix', q: "Selon Israël, pourquoi a-t-il construit une barrière en Cisjordanie ?", options: ["Pour marquer la frontière officielle", "Pour empêcher les attentats-suicides", "Pour protéger des champs"], bonne: 1, expl: "Les attentats ont fortement baissé. Mais la barrière passe en grande partie en Cisjordanie, ce que la Cour internationale de justice juge illégal." },
        { type: 'vf', q: "Israël a retiré ses colons de Gaza.", vrai: true, expl: "Vrai, en 2005. Deux ans plus tard, le Hamas a pris le pouvoir et le blocus a commencé." },
        { type: 'choix', q: "Qui gouverne Gaza depuis 2007 ?", options: ["L'Autorité palestinienne", "Le Hamas", "L'Égypte"], bonne: 1, expl: "Le Hamas, après avoir chassé le Fatah par la force." }
      ],
      devinette: { type: 'vf', q: "Vrai ou faux : le 7 octobre 2023 a été le jour le plus meurtrier pour les juifs depuis la Shoah.", vrai: true, expl: "Vrai. C'est l'épisode suivant." }
    },
    {
      titre: 'Le 7 octobre',
      accroche: "À l'aube, des combattants du Hamas franchissent la clôture. Ilan s'enferme dans l'abri de sa maison.",
      video: null,
      persos: ['ilan', 'noa'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Shai_Hermesh_in_the_ruins_of_his_house_in_Kfar_Aza_after_the_Hamas_massacre%2C_with_his_Tefillin_that_he_found_among_the_ruins.jpg', legende: "Shai Hermesh, habitant du kibboutz de Kfar Aza, dans les ruines de sa maison après l'attaque du 7 octobre 2023. Il tient les objets de prière qu'il a retrouvés dans les décombres.", credit: 'Avi Maor, CC BY-SA 3.0' },
      contexte: [
        "Le 7 octobre 2023, à l'aube, un samedi de fête juive, des milliers de combattants du Hamas et d'autres groupes franchissent la clôture de Gaza en plusieurs dizaines d'endroits, sous un tir de milliers de roquettes.",
        "Ils attaquent des bases militaires, une vingtaine de villages et de kibboutz, et un festival de musique, le Nova. Environ 1 200 personnes sont tuées, en grande majorité des civils, dont des enfants et des personnes âgées. 251 personnes sont enlevées et emmenées à Gaza comme otages.",
        "Des enquêtes, dont celles de l'ONU, ont documenté des meurtres de familles entières, des maisons incendiées avec leurs habitants, et des violences sexuelles. Le Hamas nie avoir visé des civils.",
        "L'armée israélienne, prise par surprise, met des heures à arriver. Pour les Israéliens, c'est un choc immense : le jour le plus meurtrier pour les juifs depuis la Shoah, et l'effondrement de l'idée que l'armée et la clôture les protégeaient."
      ],
      histoire: [
        "6 h 29, samedi 7 octobre 2023. Ilan se réveille sous les sirènes. Il court dans la pièce blindée de sa maison avec sa compagne. Puis ils entendent des voix en arabe, des tirs, des explosions. Ils tiennent la poignée de la porte pendant des heures, sans bruit, en échangeant des messages avec les voisins sur le groupe du kibboutz. Les messages s'arrêtent un à un.",
        "Les soldats arrivent dans l'après-midi. Ilan et sa compagne sont vivants. Dans le kibboutz, des dizaines de voisins ont été tués, d'autres enlevés. Parmi les victimes de ce jour-là, dans le kibboutz voisin de Be'eri, il y a Vivian Silver, 74 ans, militante pour la paix, qui conduisait des enfants malades de Gaza vers les hôpitaux israéliens. Elle, ce n'est pas un personnage inventé.",
        "À Tel Aviv, Noa, la mère d'Ilan, a passé la journée à essayer de le joindre. Toute sa vie, elle a milité pour la paix. Aujourd'hui, elle dit qu'elle ne sait plus. Comme beaucoup d'Israéliens, elle en veut au Hamas, mais aussi au gouvernement de Netanyahou, accusé d'avoir ignoré les alertes et d'avoir laissé le Hamas se renforcer à Gaza pendant des années pour diviser les Palestiniens."
      ],
      cartes: [
        { titre: "L'attaque", texte: "Environ 1 200 morts, surtout des civils, dans des kibboutz, des villes et un festival, le 7 octobre 2023.", visuel: 'ruines' },
        { titre: 'Les otages', texte: "251 personnes, des bébés aux personnes âgées, sont emmenées à Gaza. Leur sort obsède Israël pendant deux ans.", visuel: 'chaine' },
        { titre: 'Un choc national', texte: "Les Israéliens découvrent que ni l'armée ni la clôture ne les protégeaient. La confiance dans leurs dirigeants s'effondre.", visuel: 'bougie' }
      ],
      frise: [
        { date: '7 octobre 2023, 6 h 29', texte: "Début de l'attaque du Hamas contre Israël" },
        { date: 'Novembre 2023', texte: "Première trêve : une centaine d'otages libérés contre des prisonniers palestiniens" }
      ],
      retenir: "Le 7 octobre 2023, l'attaque du Hamas tue environ 1 200 personnes en Israël, surtout des civils, et 251 sont prises en otage. C'est le jour le plus meurtrier pour les juifs depuis la Shoah.",
      recul: "Pourquoi le 7 octobre ? Le Hamas a parlé de répondre au blocus, aux colonies et aux tensions sur l'esplanade des Mosquées. Beaucoup d'analystes pensent qu'il voulait aussi faire dérailler le rapprochement en cours entre Israël et l'Arabie saoudite, qui aurait mis la question palestinienne de côté. Côté israélien, la question des responsabilités reste brûlante : l'armée et les renseignements avaient obtenu les plans de l'attaque plus d'un an avant, sans y croire, et le gouvernement Netanyahou a longtemps refusé une commission d'enquête d'État indépendante. Des familles d'otages ont aussi reproché au gouvernement d'avoir fait passer la guerre avant leur libération, ce que le gouvernement contestait.",
      questions: [
        { type: 'choix', q: "Combien de personnes ont été tuées en Israël le 7 octobre 2023 ?", options: ["Environ 120", "Environ 1 200", "Environ 12 000"], bonne: 1, expl: "Environ 1 200, en grande majorité des civils." },
        { type: 'vf', q: "Le 7 octobre, 251 personnes ont été emmenées comme otages à Gaza.", vrai: true, expl: "Vrai. Les derniers otages vivants ont été libérés deux ans plus tard." },
        { type: 'choix', q: "Que reprochent beaucoup d'Israéliens à leur gouvernement après le 7 octobre ?", options: ["D'avoir signé la paix", "D'avoir ignoré les alertes et laissé le Hamas se renforcer", "D'avoir quitté Gaza en 2023"], bonne: 1, expl: "Les services avaient les plans de l'attaque, et le gouvernement avait laissé l'argent du Qatar financer Gaza sous le Hamas." }
      ],
      devinette: { type: 'choix', q: "Devine : fin 2026, quelle part des habitants de Gaza vit encore sous des tentes ou des abris de fortune ?", options: ["Environ 5 %", "Environ deux tiers", "Presque personne"], bonne: 1, expl: "Environ deux tiers, 1,4 million de personnes. C'est le dernier épisode." }
    },
    {
      titre: 'Gaza en ruines, et après ?',
      accroche: "Deux ans de guerre, un cessez-le-feu fragile. Les deux familles vivent à quelques dizaines de kilomètres, chacune avec sa vérité.",
      video: null,
      persos: ['karim', 'amal', 'ilan'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Aerial_view_of_destruction_in_Beach_refugee_camp%2C_Gaza_Strip.jpg/960px-Aerial_view_of_destruction_in_Beach_refugee_camp%2C_Gaza_Strip.jpg', legende: "Vue aérienne du camp de réfugiés de Shati, sur la plage de Gaza, détruit pendant la guerre. C'est le camp où vivaient les Masri depuis 1948.", credit: 'Abedallah Alhaj, CC BY-SA 3.0 IGO' },
      contexte: [
        "Dès le 7 octobre, Israël déclare la guerre au Hamas. Ses objectifs : détruire le Hamas et ramener les otages. Pendant deux ans, l'armée bombarde puis envahit la bande de Gaza, où le Hamas a creusé des centaines de kilomètres de tunnels, souvent sous des zones habitées.",
        "Selon le ministère de la Santé de Gaza, dirigé par le Hamas, mais dont les chiffres sont jugés globalement fiables par l'ONU et de nombreux chercheurs, près de 75 000 Palestiniens ont été tués à la mi-décembre 2026, une majorité de femmes et d'enfants selon l'ONU. Israël affirme avoir tué environ 20 000 combattants. Presque tous les habitants ont été déplacés, et la majorité des bâtiments sont détruits ou endommagés. En août 2025, l'ONU déclare la famine dans la ville de Gaza.",
        "Un cessez-le-feu entre en vigueur le 10 octobre 2025, dans le cadre d'un plan du président américain Donald Trump. Les derniers otages vivants sont libérés trois jours plus tard, contre près de 2 000 prisonniers palestiniens. Un « Conseil de la paix » international doit superviser le désarmement du Hamas et la reconstruction.",
        "Fin 2026, le cessez-le-feu tient mal : des frappes continuent, et plus de 1 700 Palestiniens ont été tués depuis son entrée en vigueur. Le 10 décembre 2026, Gadi Eisenkot, ancien chef d'état-major, devient Premier ministre d'Israël à la place de Netanyahou. Le Hamas n'a pas rendu ses armes, et la reconstruction dépend de son désarmement."
      ],
      histoire: [
        "Karim, 22 ans en 2023, a fui le camp de Shati avec sa mère Amal dès les premières semaines, vers le sud, comme un million d'habitants. Ils ont déménagé sept fois, dans des écoles, puis sous une tente sur la plage de Mawasi. Amal, infirmière, a travaillé dans un hôpital sans électricité. Ils ont perdu des cousins, des voisins, la maison du camp, et la vieille clé de Jaffa, restée sous les gravats.",
        "En décembre 2026, ils vivent toujours sous une tente, comme 1,4 million de Gazaouis, environ deux tiers de la population. Les pluies d'hiver inondent le camp. Karim veut partir, n'importe où. Amal veut rester : partir, dit-elle, ce serait refaire 1948.",
        "Ilan, lui, n'est pas retourné vivre au kibboutz. Sa mère Noa a manifesté chaque samedi pour la libération des otages, et réclame maintenant que les responsables du 7 octobre rendent des comptes. Les deux familles ne se sont jamais rencontrées. Elles vivent à quelques dizaines de kilomètres l'une de l'autre, chacune convaincue d'être la victime de l'histoire. C'est peut-être cela, le cœur du conflit."
      ],
      cartes: [
        { titre: 'La guerre de Gaza', texte: "Deux ans de guerre, près de 75 000 morts selon les autorités de Gaza, une bande de terre presque entièrement détruite.", visuel: 'ruines' },
        { titre: 'Le cessez-le-feu', texte: "Depuis octobre 2025, les otages sont rentrés, mais les frappes continuent et le désarmement du Hamas bloque tout.", visuel: 'balance' },
        { titre: 'Deux mémoires, encore', texte: "Chaque famille voit dans l'autre la cause de son malheur. Sortir de là demande de comprendre les deux histoires.", visuel: 'carnet' }
      ],
      frise: [
        { date: 'Janvier 2024', texte: "La Cour internationale de justice ordonne à Israël de prévenir tout acte de génocide à Gaza" },
        { date: 'Novembre 2024', texte: "La Cour pénale internationale émet des mandats d'arrêt contre Netanyahou, son ancien ministre de la Défense et un chef du Hamas" },
        { date: 'Août 2025', texte: "L'ONU déclare la famine dans la ville de Gaza" },
        { date: '10 octobre 2025', texte: "Cessez-le-feu ; les derniers otages vivants sont libérés trois jours plus tard" },
        { date: '10 décembre 2026', texte: "Gadi Eisenkot devient Premier ministre d'Israël" },
        { date: "Aujourd'hui", texte: "1,4 million de Gazaouis vivent toujours sous des tentes" }
      ],
      retenir: "La guerre qui a suivi le 7 octobre a dévasté Gaza : près de 75 000 morts selon les autorités de Gaza, et deux tiers des habitants sous des tentes. Un cessez-le-feu fragile tient depuis octobre 2025, mais ni la paix ni la reconstruction ne sont en vue.",
      recul: "Génocide ou guerre contre le Hamas ? C'est la question la plus brûlante. En décembre 2023, l'Afrique du Sud a saisi la Cour internationale de justice, qui n'a pas encore jugé sur le fond. Amnesty International, l'association israélienne B'Tselem, l'Association internationale des spécialistes du génocide et une commission d'enquête de l'ONU ont conclu qu'Israël commettait un génocide, et Human Rights Watch a parlé d'« actes de génocide ». Ils s'appuient sur l'ampleur des morts civiles, la destruction des conditions de vie, la famine et des déclarations de dirigeants israéliens. Israël, les États-Unis et d'autres chercheurs rejettent ce terme : selon eux, Israël menait une guerre de légitime défense contre un ennemi qui se cachait parmi les civils, sans intention de détruire un peuple, et le nombre de victimes s'explique par la densité de Gaza et la stratégie du Hamas. Ces débats juridiques prendront des années. Sur l'avenir, une large majorité de pays reconnaissent désormais l'État de Palestine, dont la France depuis septembre 2025. Mais sur le terrain, la solution à deux États n'a jamais semblé aussi lointaine.",
      questions: [
        { type: 'choix', q: "Que doit superviser le « Conseil de la paix » créé après le cessez-le-feu ?", options: ["Les élections israéliennes", "Le désarmement du Hamas et la reconstruction de Gaza", "Les colonies de Cisjordanie"], bonne: 1, expl: "Fin 2026, le Hamas n'a toujours pas rendu ses armes, et la reconstruction en dépend." },
        { type: 'vf', q: "Les chiffres des morts du ministère de la Santé de Gaza sont jugés globalement fiables par l'ONU et de nombreux chercheurs.", vrai: true, expl: "Vrai, même si le ministère dépend du Hamas et ne distingue pas civils et combattants." },
        { type: 'choix', q: "Pourquoi Israël et d'autres rejettent-ils le terme de génocide ?", options: ["Ils nient qu'il y ait eu des morts", "Ils parlent de légitime défense contre le Hamas, sans intention de détruire un peuple", "Ils disent que l'ONU l'a interdit"], bonne: 1, expl: "Le débat porte surtout sur l'intention, au cœur de la définition juridique du génocide." }
      ],
      devinette: { type: 'choix', q: "Devine : quel a été le premier pays arabe à signer la paix avec Israël ?", options: ["L'Égypte", "Le Liban", "La Syrie"], bonne: 0, expl: "L'Égypte, en 1979. La suite du programme arrive bientôt." }
    }
  ]
});
