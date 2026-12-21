// Semaine 1 : le Chili, d'Allende aux Chicago Boys.
// La famille Morales est inventée ; ce qui lui arrive est arrivé à de vrais Chiliens.
window.SEMAINE = {
  id: 'chili',
  titre: 'Chili : le pays laboratoire',
  sousTitre: "D'Allende aux Chicago Boys, une famille de Santiago dans la tourmente",
  famille: "Les Morales sont une famille inventée. Tout ce qui leur arrive est arrivé à de vrais Chiliens.",
  jours: [
    {
      titre: "La victoire d'Allende",
      accroche: "Un médecin socialiste gagne une élection, et le monde entier retient son souffle.",
      video: {"id": "ULF1O1YUQFQ", "duree": 64, "debut": 0, "fin": 64, "chaine": "Politicat (archive TV chilienne)", "titre": "Le Congrès désigne Allende président (24 octobre 1970)", "avant": "Une minute d'images de l'époque, en espagnol : le 24 octobre 1970, les parlementaires votent, et Allende devient officiellement président."},
      photo: {"src": "https://upload.wikimedia.org/wikipedia/commons/8/8c/Salvador_Allende_%281970%29.jpg", "legende": "Salvador Allende en 1970, l'année de son élection. Médecin, 62 ans, c'est sa quatrième candidature.", "credit": "Primera Plana, domaine public"},
      contexte: ["Le Chili de 1970 est riche en cuivre mais très inégal : quelques grandes familles possèdent l'essentiel des terres, les grandes mines appartiennent à des compagnies américaines, et dans les quartiers pauvres de Santiago beaucoup d'enfants mangent mal.", "C'est pourtant l'une des démocraties les plus solides d'Amérique latine : l'armée ne se mêle plus de politique depuis 1932, et chacun en est fier.", "En 1970, trois candidats : Allende pour la gauche, Alessandri pour la droite, Tomic pour les démocrates-chrétiens au centre. La droite et le centre se présentent divisés, et Allende arrive en tête de très peu, avec environ 36 % des voix.", "Il n'y a pas de second tour au Chili : quand personne n'a la majorité absolue, c'est le Congrès (les députés et les sénateurs) qui choisit entre les deux premiers. Par tradition, il choisit celui arrivé en tête. Les démocrates-chrétiens votent pour Allende, en échange de sa promesse écrite de respecter la Constitution."],
      histoire: [
        "Santiago, septembre 1970. Héctor Morales, 24 ans, ouvrier dans une usine textile, descend sur la grande avenue de l'Alameda avec ses collègues. On chante, on klaxonne : Salvador Allende vient de gagner l'élection présidentielle.",
        "Rosa, sa femme, est institutrice dans une école de quartier. Ce qui la touche le plus dans le programme, c'est une promesse toute simple : un demi-litre de lait chaque jour pour chaque enfant du pays. Dans sa classe, certains arrivent le ventre vide.",
        "Mais avec 36 % des voix, rien n'est encore joué : pendant sept semaines, tout le pays attend le vote du Congrès. Et à des milliers de kilomètres, à Washington, on ne fait pas la fête du tout."
      ],
      cartes: [
        { titre: "Élu par les urnes", texte: "Allende est un marxiste arrivé au pouvoir par une élection libre, pas par une révolution. Une première qui fascine et inquiète.", visuel: 'urne' },
        { titre: "Une majorité fragile", texte: "Avec un gros tiers des voix, il gouverne un pays coupé en trois. La moindre crise peut tout faire basculer.", visuel: 'tiers' },
        { titre: "La « voie chilienne »", texte: "Nationaliser les mines, partager les terres, nourrir les enfants : changer de société sans violence, c'est le pari.", visuel: 'lait' }
      ],
      frise: [
        { date: '1970', texte: 'Allende remporte la présidentielle' },
        { date: 'Octobre 1970', texte: 'Le Congrès le confirme' },
        { date: 'Novembre 1970', texte: 'Il entre au palais de la Moneda' }
      ],
      retenir: "Le Chili tente une expérience unique : construire le socialisme par les urnes, en pleine guerre froide.",
      questions: [
        { type: 'choix', q: "Comment Salvador Allende arrive-t-il au pouvoir ?", options: ["Par un coup d'État", "En gagnant une élection", "Nommé par l'URSS"], bonne: 1, expl: "Allende est élu en 1970. C'est l'un des tout premiers marxistes au monde à arriver au pouvoir par les urnes.", plus: "C'était sa quatrième candidature à la présidence." },
        { type: 'vf', q: "Allende promettait un demi-litre de lait par jour à chaque enfant du pays.", vrai: true, expl: "Vrai. La malnutrition des enfants était un vrai problème dans les quartiers pauvres, et cette mesure est restée célèbre." },
        { type: 'choix', q: "Pourquoi l'élection d'Allende inquiète-t-elle tant Washington ?", options: ["Il menaçait d'envahir les États-Unis", "En pleine guerre froide, on craint un « second Cuba »", "Il refusait de parler anglais"], bonne: 1, expl: "Pour les États-Unis, un pays socialiste de plus en Amérique latine, et en plus élu démocratiquement, pouvait donner des idées aux voisins." }
      ]
    },
    {
      titre: 'Le cuivre et la guerre froide',
      accroche: "Le Chili reprend ses mines. Washington décide de faire « hurler » son économie.",
      video: {"id": "Yhs_iaIueM8", "duree": 108, "debut": 0, "fin": 108, "chaine": "DiFilm (actualités de 1971)", "titre": "La nationalisation des mines de cuivre, 1971", "avant": "Un petit film d'actualités de 1971, commenté en espagnol : les fresques « Maintenant oui, le cuivre est au Chili ! », les ouvriers, les files devant les magasins."},
      photo: {"src": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Mina_de_Chuquicamata%2C_Calama%2C_Chile%2C_2016-02-01%2C_DD_121.JPG/960px-Mina_de_Chuquicamata%2C_Calama%2C_Chile%2C_2016-02-01%2C_DD_121.JPG", "legende": "La mine de Chuquicamata aujourd'hui, dans le désert d'Atacama. C'est là que travaille Manuel : un trou de plus de 4 km de long.", "credit": "Diego Delso, CC BY-SA 4.0"},
      contexte: ["Le cuivre, c'est le salaire du Chili : il représente alors environ les trois quarts de ce que le pays vend à l'étranger. Les plus grandes mines appartiennent à deux compagnies américaines, Anaconda et Kennecott.", "Allende refuse de les indemniser : selon lui, elles ont déjà fait des « bénéfices excessifs » pendant des décennies. Pour Washington, c'est une provocation.", "On est en pleine guerre froide. Cuba est passée dans le camp soviétique en 1959, et les États-Unis ont peur que le reste de l'Amérique latine suive.", "Pour tenir ses promesses, le gouvernement augmente fortement les salaires et imprime de la monnaie. La première année, tout le monde consomme plus. Ensuite, les prix s'envolent et les rayons se vident."],
      histoire: [
        "Manuel, le frère d'Héctor, travaille à Chuquicamata, dans le désert d'Atacama : la plus grande mine de cuivre à ciel ouvert du monde, qui appartenait jusque-là à une compagnie américaine.",
        "En juillet 1971, le Parlement vote la nationalisation du cuivre, à l'unanimité, droite comprise. Manuel est fier : « Maintenant, le cuivre est à nous. » À Santiago, les ouvriers de l'usine d'Héctor ont, eux aussi, pris le contrôle de leur entreprise.",
        "Mais en 1972, tout se grippe. Rosa fait la queue des heures pour un peu d'huile ou de sucre, les prix flambent, les camionneurs se mettent en grève et le pays se paralyse. Ce que les Morales ignorent : à Washington, le président Nixon a demandé dès 1970 qu'on « fasse hurler l'économie » chilienne."
      ],
      cartes: [
        { titre: "Le salaire du Chili", texte: "Le cuivre rapporte l'essentiel des devises du pays. Le reprendre aux compagnies américaines, c'est reprendre son destin en main.", visuel: 'mine' },
        { titre: "Le blocus discret", texte: "Les États-Unis coupent les crédits, et la CIA finance en secret l'opposition et ses journaux. L'économie s'asphyxie.", visuel: 'etau' },
        { titre: "Un pays coupé en deux", texte: "Pénuries, inflation, grèves : la classe moyenne prend peur et une partie de l'armée commence à comploter.", visuel: 'fracture' }
      ],
      frise: [
        { date: 'Juillet 1971', texte: 'Nationalisation du cuivre, votée à l\'unanimité' },
        { date: '1972', texte: 'Pénuries, marché noir, inflation galopante' },
        { date: 'Octobre 1972', texte: 'Grande grève des camionneurs' }
      ],
      retenir: "Allende fait face à la fois à une crise économique réelle et à une guerre secrète menée depuis Washington.",
      questions: [
        { type: 'vf', q: "La nationalisation du cuivre chilien a été votée à l'unanimité, opposition comprise.", vrai: true, expl: "Vrai. Reprendre le cuivre aux compagnies américaines était populaire dans tout le pays, bien au-delà de la gauche." },
        { type: 'choix', q: "Que voulait dire Nixon en demandant de « faire hurler l'économie » chilienne ?", options: ["L'asphyxier pour faire tomber Allende", "La relancer par des investissements", "Taxer le cuivre chilien"], bonne: 0, expl: "Ce sont les notes du directeur de la CIA, en 1970. Crédits coupés, opposition financée : l'objectif était de rendre le pays ingouvernable." },
        { type: 'choix', q: "Pourquoi Rosa fait-elle la queue pendant des heures pour de l'huile ?", options: ["Un rationnement imposé par l'armée", "Pénuries, marché noir et prix qui flambent", "Une grève des supermarchés"], bonne: 1, expl: "Entre l'inflation, le marché noir et le blocus discret, les produits de base disparaissaient des rayons." }
      ]
    },
    {
      titre: 'Le 11 septembre 1973',
      accroche: "Des avions bombardent le palais présidentiel. Pour Héctor, la nuit commence.",
      video: {"id": "MKvyxKH5zGA", "duree": 111, "debut": 0, "fin": 111, "chaine": "INA, archives de la télévision française", "titre": "11 septembre 1973, coup d'État au Chili", "avant": "Les images de la télévision française : les chars qui tirent sur le palais de la Moneda, Pinochet et sa junte, les arrestations dans la rue, le stade de Santiago transformé en prison."},
      photo: {"src": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Golpe_de_Estado_1973.jpg/960px-Golpe_de_Estado_1973.jpg", "legende": "Le 11 septembre 1973, des avions de l'armée de l'air bombardent la Moneda, le palais présidentiel, en plein Santiago.", "credit": "Bibliothèque du Congrès national du Chili, CC BY 3.0 CL"},
      contexte: ["En 1973, le pays est à bout : grèves, pénuries, manifestations pour et contre Allende presque tous les jours.", "Aux élections législatives de mars 1973, la gauche obtient 44 % : assez pour que l'opposition ne puisse pas destituer Allende, pas assez pour qu'il gouverne tranquillement. Tout est bloqué.", "En juin, un régiment de chars tente déjà un coup d'État. Il échoue en quelques heures, mais tout le monde a compris que l'armée peut bouger.", "Le 23 août, Allende nomme un nouveau chef de l'armée de terre, réputé loyal et discret : le général Augusto Pinochet. Il ne rejoint le complot que deux jours avant le coup. Dix-huit jours après sa nomination, c'est lui qui prend le pouvoir."],
      histoire: [
        "Mardi 11 septembre 1973, au matin. Rosa entend à la radio la voix d'Allende, calme, qui fait ses adieux au pays. Quelques heures plus tard, des avions de chasse bombardent le palais de la Moneda. Allende y meurt. Le général Pinochet prend la tête d'une junte militaire.",
        "Deux jours plus tard, des soldats viennent chercher Héctor, délégué syndical de son usine. Il est enfermé au Stade national, transformé en camp de détention, avec des milliers d'autres. Il y reste deux semaines. Il en ressort vivant, mais il n'en parlera presque jamais.",
        "Dans le pays, des milliers de personnes disparaissent. Le chanteur Víctor Jara, que Rosa écoutait en préparant ses cours, est arrêté et tué quelques jours après le coup."
      ],
      cartes: [
        { titre: "La fin d'une démocratie", texte: "L'un des pays les plus stables d'Amérique latine bascule en quelques heures dans une dictature qui durera 17 ans.", visuel: 'palais' },
        { titre: "La terreur organisée", texte: "Plus de 3 000 morts et disparus, près de 40 000 personnes emprisonnées et torturées, selon les commissions officielles.", visuel: 'stade' },
        { titre: "Le silence", texte: "Couvre-feu, partis interdits, livres brûlés : on apprend à se taire, même en famille.", visuel: 'silence' }
      ],
      frise: [
        { date: '11 sept. 1973', texte: 'Coup d\'État, mort d\'Allende à la Moneda' },
        { date: 'Septembre 1973', texte: 'Le Stade national devient un camp' },
        { date: '1974', texte: 'Pinochet se proclame président' }
      ],
      retenir: "Le coup d'État de 1973 ouvre 17 ans de dictature, et laisse des blessures qui ne sont toujours pas refermées.",
      questions: [
        { type: 'choix', q: "Où meurt Salvador Allende le jour du coup d'État ?", options: ["Dans le palais présidentiel bombardé", "En exil à Cuba", "En prison, des années plus tard"], bonne: 0, expl: "Allende refuse de partir et meurt dans le palais de la Moneda, bombardé par l'aviation. Il s'est donné la mort, ce qu'a confirmé une enquête en 2011." },
        { type: 'vf', q: "Le grand stade de football de Santiago a servi de prison après le coup d'État.", vrai: true, expl: "Vrai. Le Stade national a été un immense centre de détention et de torture. Aujourd'hui, une partie des gradins est conservée en mémoire." },
        { type: 'choix', q: "Qui suis-je ? Chanteur populaire, j'ai été arrêté après le coup et tué quelques jours plus tard. Mes chansons sont devenues un symbole.", options: ["Pablo Neruda", "Víctor Jara", "Violeta Parra"], bonne: 1, expl: "Víctor Jara. Le stade où il a été détenu porte aujourd'hui son nom.", plus: "Le poète Pablo Neruda est mort lui aussi en septembre 1973, et les circonstances de sa mort font toujours débat." }
      ]
    },
    {
      titre: 'Les Chicago Boys',
      accroche: "De jeunes économistes formés aux États-Unis reçoivent un pays entier à transformer.",
      video: {"id": "dzgMNLtLJ2k", "duree": 152, "debut": 0, "fin": 152, "chaine": "LibertyPen (en anglais)", "titre": "Milton Friedman répond sur Pinochet et le Chili", "avant": "Milton Friedman lui-même, en anglais : on lui reproche souvent d'avoir conseillé Pinochet, et il donne sa version. Écoute-le en gardant en tête ce que tu sais de la dictature."},
      photo: {"src": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Milton_Friedman_1976_by_Eddie_Adams.jpg/960px-Milton_Friedman_1976_by_Eddie_Adams.jpg", "legende": "Milton Friedman en 1976, l'année de son prix Nobel d'économie. C'est le maître à penser des Chicago Boys.", "credit": "Eddie Adams, domaine public"},
      contexte: ["Après le coup d'État, les militaires savent faire la guerre, pas gérer une économie. Et l'économie va très mal : les prix ont été multipliés par six en un an.", "Le néolibéralisme, en deux mots : l'État doit se retirer le plus possible, et le marché, c'est-à-dire la libre concurrence entre entreprises, organise tout le reste.", "Dans les années 1950, un accord entre l'Université catholique du Chili et l'université de Chicago envoie de jeunes Chiliens étudier là-bas, auprès de Milton Friedman. À leur retour, on les surnomme les « Chicago Boys ».", "Pourquoi ça va si vite ? Sous une dictature, il n'y a ni Parlement, ni syndicats, ni grèves. Personne ne peut s'opposer aux réformes, même quand elles font très mal."],
      histoire: [
        "Depuis les années 1950, des étudiants chiliens partent étudier l'économie à l'université de Chicago, auprès de Milton Friedman et de ses collègues. On les appelle les « Chicago Boys ». Avant même le coup d'État, ils ont préparé un programme épais comme une brique, qu'ils surnomment « El Ladrillo ».",
        "En 1975, Friedman lui-même vient au Chili et rencontre Pinochet. Quelques semaines plus tard, c'est le « traitement de choc » : on coupe dans les dépenses publiques, on privatise, on ouvre grand les frontières aux produits étrangers.",
        "Pour Héctor, le choc est très concret. Les tissus importés arrivent moins chers que ceux de son usine, qui ferme. Il se retrouve à balayer les rues pour un programme d'emploi d'urgence, payé une misère."
      ],
      cartes: [
        { titre: "Un pays laboratoire", texte: "Pour la première fois, des idées néolibérales sont appliquées à un pays entier, d'un coup et sans opposition possible.", visuel: 'labo' },
        { titre: "Le marché libre, sans liberté", texte: "Le paradoxe : une économie ultra-libre imposée par une dictature qui interdit syndicats et grèves.", visuel: 'cadenas' },
        { titre: "Le choc", texte: "La production s'effondre en 1975 et le chômage explose. Les plus pauvres paient la facture en premier.", visuel: 'chute' }
      ],
      frise: [
        { date: '1956', texte: 'Accord entre une université chilienne et Chicago' },
        { date: '1973', texte: '« El Ladrillo » est prêt le jour du coup' },
        { date: '1975', texte: 'Visite de Friedman, puis traitement de choc' }
      ],
      retenir: "Le Chili devient le premier laboratoire du néolibéralisme, avant Thatcher et Reagan, et sous une dictature.",
      questions: [
        { type: 'choix', q: "D'où vient le surnom « Chicago Boys » ?", options: ["Un gang de Santiago", "Des économistes chiliens formés à l'université de Chicago", "Des conseillers envoyés par la mairie de Chicago"], bonne: 1, expl: "Ce sont des économistes chiliens formés à Chicago, autour de Milton Friedman, devenus ministres et conseillers de Pinochet." },
        { type: 'vf', q: "Milton Friedman, prix Nobel d'économie, a rencontré Pinochet en personne.", vrai: true, expl: "Vrai, en 1975. Friedman a toujours dit qu'il donnait des conseils économiques et non un soutien politique, mais la rencontre lui a été reprochée toute sa vie." },
        { type: 'choix', q: "Pourquoi l'usine textile d'Héctor ferme-t-elle ?", options: ["Elle est bombardée", "Les tissus importés deviennent moins chers", "Les ouvriers font grève"], bonne: 1, expl: "En baissant fortement les droits de douane, le régime expose les usines chiliennes à la concurrence mondiale. Beaucoup ne s'en remettent pas." }
      ]
    },
    {
      titre: 'Le miracle, puis le krach',
      accroche: "On parle de « miracle chilien ». Puis tout s'effondre, et les casseroles résonnent.",
      video: {"id": "oO1qIkenmNQ", "duree": 187, "debut": 0, "fin": 187, "chaine": "INA, archives de la télévision française", "titre": "Appel à la grève illimitée au Chili (juin 1983)", "avant": "Un reportage du journal télévisé français, juin 1983 : Rodolfo Seguel, le jeune chef du syndicat des mineurs de cuivre, appelle à la grève. Puis les étudiants dans la rue face aux grenades lacrymogènes."},
      photo: {"src": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Panfleto_Tercera_Jornada_Protesta_Nacional.jpg/960px-Panfleto_Tercera_Jornada_Protesta_Nacional.jpg", "legende": "Un tract de 1983 qui appelle à une « journée de protestation nationale ». Ces papiers circulaient de main en main, en cachette.", "credit": "Auteur inconnu, domaine public"},
      contexte: ["Pour attirer les capitaux, le régime fixe le peso au dollar en 1979, et laisse les banques emprunter énormément à l'étranger. L'argent coule à flots, les importations aussi.", "En 1981-1982, les taux d'intérêt américains montent en flèche et le prix du cuivre baisse. D'un coup, les dettes deviennent impossibles à rembourser.", "Les banques chiliennes s'effondrent les unes après les autres. Ironie : le régime qui jurait que l'État ne devait se mêler de rien est obligé de les reprendre.", "Ce sont les mineurs du cuivre qui lancent la première grande journée de protestation, le 11 mai 1983. Comme faire grève est dangereux, on invente une forme de protestation que tout le monde peut faire chez soi : taper sur des casseroles."],
      histoire: [
        "Fin des années 1970 : la croissance repart très fort. Les magasins se remplissent de télévisions et de voitures importées, on peut tout acheter à crédit. La presse internationale parle de « miracle chilien ». Rosa s'achète enfin un réfrigérateur.",
        "En 1982, la bulle éclate. La production chute de plus de 10 % en un an, les banques font faillite, et près d'un Chilien actif sur trois se retrouve sans vrai travail. Ironie : le régime ultra-libéral doit voler au secours des banques avec l'argent public.",
        "En mai 1983, un soir, Rosa sort sur le pas de sa porte avec une casserole et une cuillère. Toute la rue fait pareil. C'est la première grande protestation contre la dictature depuis dix ans."
      ],
      cartes: [
        { titre: "Un miracle à crédit", texte: "La croissance est réelle, mais portée par l'endettement et les importations. Les inégalités se creusent.", visuel: 'bulle' },
        { titre: "Le krach", texte: "En 1982, l'économie s'effondre plus que partout ailleurs en Amérique latine. L'État doit sauver les banques.", visuel: 'chute' },
        { titre: "La peur recule", texte: "Les concerts de casseroles de 1983 montrent que la colère est plus forte que la peur.", visuel: 'casserole' }
      ],
      frise: [
        { date: '1977-1981', texte: 'Forte croissance : le « miracle chilien »' },
        { date: '1982', texte: 'Krach, faillites, chômage massif' },
        { date: '1983', texte: 'Premières grandes protestations' }
      ],
      retenir: "Le « miracle » a un revers : quand la crise frappe, ce sont les plus fragiles qui tombent, et la contestation renaît.",
      questions: [
        { type: 'vf', q: "Pendant la crise de 1982, le régime ultra-libéral a utilisé l'argent public pour sauver des banques.", vrai: true, expl: "Vrai. Le gouvernement prend le contrôle de banques en faillite. Certains ont ironisé sur le « chemin chilien vers le socialisme »." },
        { type: 'choix', q: "Comment les Chiliens protestent-ils sous la dictature à partir de 1983 ?", options: ["En tapant sur des casseroles", "En votant", "Par une grève générale de six mois"], bonne: 0, expl: "Les « cacerolazos » : un moyen de protester sans sortir de chez soi, difficile à réprimer quand tout un quartier le fait." }
      ]
    },
    {
      titre: 'Tout privatiser',
      accroche: "Retraites, eau, écoles : le régime grave son modèle dans le marbre.",
      video: {"id": "2RmYtbCjC5Q", "duree": 352, "debut": 0, "fin": 200, "chaine": "INA, archives de la télévision française", "titre": "Qui est le général Augusto Pinochet ? (1989)", "avant": "En 1989, une équipe d'Antenne 2 est reçue chez Pinochet. On le voit sur son tapis de course, puis prendre le café avec sa fille, avant une interview étonnante. Il a 73 ans et dirige le pays depuis 16 ans."},
      photo: {"src": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Augusto_Pinochet_foto_oficial.jpg/960px-Augusto_Pinochet_foto_oficial.jpg", "legende": "La photo officielle du général Pinochet, vers 1974. Il dirigera le Chili pendant 17 ans.", "credit": "Ministère des Affaires étrangères du Chili, CC BY 2.0 CL"},
      contexte: ["Une constitution, c'est la règle du jeu d'un pays : qui vote, qui décide, ce qu'on a le droit de changer. Celle de 1980 est écrite par des proches de Pinochet et adoptée par un vote sans listes électorales ni opposition libre.", "Elle est conçue pour durer après lui : des sénateurs nommés, et des seuils très élevés pour la modifier. Son auteur principal, Jaime Guzmán, l'a dit franchement : même si ses adversaires gagnent, ils devront gouverner dans ce cadre.", "Une retraite par répartition, comme en France : les salariés d'aujourd'hui paient les pensions des retraités d'aujourd'hui. Une retraite par capitalisation, comme au Chili depuis 1981 : chacun épargne pour lui-même sur un compte, placé en Bourse par une entreprise privée.", "Le pari de la capitalisation, c'est que la Bourse rapporte plus. Mais si tu as eu des petits salaires, des périodes de chômage ou de travail non déclaré, ton compte reste presque vide."],
      histoire: [
        "En 1980, Pinochet fait adopter une nouvelle Constitution, lors d'un vote sans listes électorales. Elle est conçue pour que son modèle survive à la dictature.",
        "En 1981, les retraites sont privatisées : chaque salarié verse son épargne à un fonds privé, une AFP. L'eau devient un bien que l'on peut acheter et revendre. L'école et la santé sont ouvertes au privé. Détail qui en dit long : les militaires, eux, gardent leur système de retraite public.",
        "Quarante ans plus tard, Rosa a pris sa retraite après une vie d'institutrice. Elle touche bien moins que ce qu'on lui avait promis. Pour payer ses médicaments, elle vend des empanadas le week-end."
      ],
      cartes: [
        { titre: "La retraite, c'est toi", texte: "Avec les AFP, chacun épargne pour soi. Une idée copiée dans le monde entier, qui donne souvent des pensions très faibles.", visuel: 'tirelire' },
        { titre: "L'eau à vendre", texte: "Les droits sur l'eau s'achètent et se vendent. Dans certaines régions, des villages manquent d'eau près de champs irrigués.", visuel: 'goutte' },
        { titre: "Un verrou constitutionnel", texte: "La Constitution de 1980 rend le modèle très difficile à changer, même après le retour de la démocratie.", visuel: 'cadenas' }
      ],
      frise: [
        { date: '1980', texte: 'Nouvelle Constitution, toujours en vigueur' },
        { date: '1981', texte: 'Retraites privatisées, eau marchandisée' },
        { date: "Aujourd'hui", texte: 'Les pensions restent un sujet brûlant' }
      ],
      retenir: "Le modèle chilien ne s'est pas arrêté avec la dictature : il a été pensé pour lui survivre, et il pèse encore sur la vie des gens.",
      questions: [
        { type: 'vf', q: "Les militaires chiliens ont dû, eux aussi, passer au système de retraite privé.", vrai: false, expl: "Légende. Les forces armées ont gardé leur propre système de retraite public. Un détail que les Chiliens rappellent souvent." },
        { type: 'choix', q: "Qui a créé le système de retraite privé chilien ?", options: ["Milton Friedman", "José Piñera, frère d'un futur président", "Salvador Allende"], bonne: 1, expl: "José Piñera, ministre du Travail de Pinochet. Son frère Sebastián sera président du Chili, notamment pendant la révolte de 2019." },
        { type: 'vf', q: "Au Chili, les droits sur l'eau peuvent s'acheter et se vendre comme des biens privés.", vrai: true, expl: "Vrai, depuis un code de l'eau de 1981. C'est l'un des systèmes les plus privatisés au monde." }
      ]
    },
    {
      titre: 'Du « non » à la révolte',
      accroche: "Un arc-en-ciel fait tomber le dictateur. Trente ans plus tard, la petite-fille des Morales descend dans la rue.",
      video: {"id": "gtu6KviB1G4", "duree": 144, "debut": 0, "fin": 144, "chaine": "BBC Mundo (en espagnol)", "titre": "Le spot télévisé du « No », 1988", "avant": "Le vrai clip de campagne du « No », diffusé à la télévision chilienne en 1988 : un arc-en-ciel, des gens qui sourient et la chanson « Chile, la alegría ya viene », le Chili, la joie arrive. Pas besoin de comprendre l'espagnol."},
      photo: {"src": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Manifestantes_en_Plaza_Italia_%282019%29.jpg/960px-Manifestantes_en_Plaza_Italia_%282019%29.jpg", "legende": "Santiago, 25 octobre 2019 : plus d'un million de personnes autour de la Plaza Italia, rebaptisée « place de la Dignité ».", "credit": "José Miguel Cordero Carvacho, CC BY-SA 4.0"},
      contexte: ["La Constitution de 1980 prévoyait un référendum en 1988 : oui ou non, Pinochet reste-t-il président huit ans de plus ? Le régime est sûr de gagner.", "Sous la pression internationale, chaque camp obtient quinze minutes de télévision par soir pendant un mois. Pour la première fois depuis 15 ans, l'opposition peut parler à tout le pays.", "Au lieu de montrer la peur et la répression, les publicitaires du « No » choisissent de vendre de la joie et de l'avenir. Ça marche : le non gagne avec 56 %.", "Mais la transition se fait dans le cadre de la Constitution de Pinochet. Il reste chef de l'armée jusqu'en 1998, puis sénateur à vie. Le modèle économique, lui, ne change presque pas : c'est ce que la révolte de 2019 remettra en cause."],
      histoire: [
        "Octobre 1988. Pinochet organise un référendum pour rester au pouvoir. L'opposition fait campagne pour le « No » avec un arc-en-ciel et une chanson joyeuse : « la alegría ya viene », la joie arrive. Héctor et Rosa votent non, la peur au ventre. Le non l'emporte avec 56 %.",
        "La démocratie revient, mais le modèle économique reste. Paula, leur fille née en 1972, fait des études, avec un prêt qu'elle remboursera pendant vingt ans.",
        "Octobre 2019 : le ticket de métro augmente de 30 pesos. Des millions de Chiliens descendent dans la rue. Sur les pancartes : « Ce n'est pas 30 pesos, c'est 30 ans ». Paula manifeste avec sa fille. Le pays vote pour écrire une nouvelle Constitution… puis rejette deux projets successifs."
      ],
      cartes: [
        { titre: "Battu par les urnes", texte: "Un dictateur qui perd le référendum qu'il a lui-même organisé : c'est rare. Il reste pourtant chef de l'armée jusqu'en 1998.", visuel: 'urne' },
        { titre: "« 30 ans, pas 30 pesos »", texte: "La révolte de 2019 vise moins le prix du métro que les inégalités héritées du modèle Pinochet.", visuel: 'ticket' },
        { titre: "Un pays toujours divisé", texte: "Deux projets de Constitution rejetés, puis en 2025 l'élection de José Antonio Kast, admirateur déclaré de Pinochet : le balancier continue.", visuel: 'balance' }
      ],
      frise: [
        { date: '1988', texte: 'Le « No » l\'emporte au référendum' },
        { date: '1990', texte: 'Retour de la démocratie' },
        { date: '2019', texte: 'Révolte : « 30 ans, pas 30 pesos »' },
        { date: '2022-2023', texte: 'Deux projets de Constitution rejetés' }
      ],
      retenir: "Ce qui se joue au Chili aujourd'hui, retraites, Constitution, inégalités, plonge ses racines dans les années Pinochet.",
      plus: "À voir : le film « No » de Pablo Larraín (2012), sur la campagne publicitaire qui a fait tomber Pinochet.",
      questions: [
        { type: 'choix', q: "Comment Pinochet quitte-t-il le pouvoir ?", options: ["Il est renversé par l'armée", "Il perd un référendum qu'il a lui-même organisé", "Il meurt au pouvoir"], bonne: 1, expl: "En 1988, le « No » gagne avec 56 %. Pinochet laisse la présidence en 1990 mais garde le commandement de l'armée jusqu'en 1998." },
        { type: 'choix', q: "« Ce n'est pas 30 pesos, c'est 30 ans » : que veulent dire les manifestants de 2019 ?", options: ["Le métro coûte 30 pesos depuis 30 ans", "La hausse du ticket n'est que l'étincelle : le problème, c'est le modèle hérité de la dictature", "Ils réclament 30 ans de retraite"], bonne: 1, expl: "Trente ans de démocratie sans changer en profondeur le modèle économique : c'est ça que dénonce le slogan." },
        { type: 'vf', q: "Le Chili vit toujours avec une Constitution adoptée sous Pinochet.", vrai: true, expl: "Vrai. Elle a été réformée plusieurs fois, mais les deux projets pour la remplacer ont été rejetés par référendum en 2022 et 2023." }
      ]
    }
  ],
  curiosite: [
    { type: 'choix', q: "Devine : le Chili est le premier producteur mondial de…", options: ["Café", "Cuivre", "Pétrole"], bonne: 1, expl: "Le cuivre ! Tu vas voir cette semaine à quel point ce métal a pesé sur l'histoire du pays.", curiosite: true },
    { type: 'choix', q: "Devine : quel pays a été le tout premier à appliquer les idées néolibérales à l'échelle d'un pays entier ?", options: ["Le Royaume-Uni de Thatcher", "Les États-Unis de Reagan", "Le Chili"], bonne: 2, expl: "Le Chili, dès 1975, avant Thatcher et Reagan. C'est la suite de l'histoire.", curiosite: true }
  ]
};
