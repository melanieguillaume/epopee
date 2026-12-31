// Semaine 1, version à partager : le Chili, avec plus d'économie, les erreurs de chaque camp et le regard des historiens.
// La famille Morales est inventée ; ce qui lui arrive est arrivé à de vrais Chiliens.
window.SEMAINES = window.SEMAINES || [];
window.SEMAINES.push({
  id: 'chili',
  rappel: 'Qui sont les Morales ?',
  titreHistoire: 'Chez les Morales',
  fil: "L'histoire des Morales",
  resumeFrise: "De l'élection d'Allende à aujourd'hui, en un coup d'œil.",
  titre: 'Chili : le pays laboratoire',
  sousTitre: "D'Allende aux Chicago Boys, une famille de Santiago dans la tourmente",
  famille: "Les Morales sont une famille inventée. Tout ce qui leur arrive est arrivé à de vrais Chiliens.",
  personnages: [
    { id: 'hector', nom: 'Héctor', qui: "l'ouvrier", role: "Ouvrier dans une usine de tissus à Santiago. Il représente ses collègues face au patron (délégué syndical). 24 ans en 1970.", peau: '#C68A5E', cheveux: '#2A1C15', coupe: 'court', moustache: true, fond: '#F5A38C' },
    { id: 'rosa', nom: 'Rosa', qui: "l'institutrice", role: "La femme d'Héctor. Institutrice dans une école d'un quartier pauvre de Santiago.", peau: '#D9A27A', cheveux: '#3B2418', coupe: 'long', fond: '#F6D27A' },
    { id: 'manuel', nom: 'Manuel', qui: 'le mineur', role: "Le petit frère d'Héctor. Mineur de cuivre à Chuquicamata, dans le désert d'Atacama, à 1 500 km au nord.", peau: '#B5774F', cheveux: '#1E1410', coupe: 'casque', fond: '#8FD7B9' },
    { id: 'paula', nom: 'Paula', qui: 'leur fille', role: "La fille d'Héctor et Rosa, née en 1972. On la suit jusqu'à la révolte de 2019.", peau: '#D19A72', cheveux: '#4A2C1D', coupe: 'queue', fond: '#C9B8F2' }
  ],
  jours: [
    {
      titre: "La victoire d'Allende",
      accroche: "Un médecin socialiste gagne une élection, et le monde entier retient son souffle.",
      video: null,
      persos: ["hector", "rosa", "manuel", "paula"],
      photo: {"src": "https://upload.wikimedia.org/wikipedia/commons/8/8c/Salvador_Allende_%281970%29.jpg", "legende": "Salvador Allende en 1970, l'année de son élection. Médecin, 62 ans, c'est sa quatrième candidature.", "credit": "Primera Plana, domaine public"},
      contexte: ["Le Chili de 1970 est riche en cuivre mais très inégal : quelques grandes familles possèdent l'essentiel des terres, les grandes mines appartiennent à des compagnies américaines, et dans les quartiers pauvres de Santiago beaucoup d'enfants mangent mal.", "C'est pourtant l'une des démocraties les plus solides d'Amérique latine : l'armée ne se mêle plus de politique depuis 1932, et chacun en est fier.", "En 1970, trois candidats : Allende pour la gauche, Alessandri pour la droite, Tomic pour les démocrates-chrétiens au centre. La droite et le centre se présentent divisés, et Allende arrive en tête de très peu, avec environ 36 % des voix.", "Il n'y a pas de second tour au Chili : quand personne n'a la majorité absolue, c'est le Congrès (les députés et les sénateurs) qui choisit entre les deux premiers. Par tradition, il choisit celui arrivé en tête. Les démocrates-chrétiens votent pour Allende, en échange de sa promesse écrite de respecter la Constitution.", "Son projet économique tient en une image. Imagine toutes les entreprises du pays rangées dans trois tiroirs : les plus grosses, les mines et les banques passent à l'État, d'autres sont partagées entre l'État et des patrons, et les petites, l'épicerie ou le garage, restent privées. Les grandes propriétés agricoles, elles, sont découpées et confiées aux paysans."],
      histoire: [
        "Santiago, septembre 1970. Héctor Morales, 24 ans, ouvrier dans une usine textile, descend sur la grande avenue de l'Alameda avec ses collègues. On chante, on klaxonne : Salvador Allende vient de gagner l'élection présidentielle.",
        "Rosa, sa femme, est institutrice dans une école de quartier. Ce qui la touche le plus dans le programme, c'est une promesse toute simple : un demi-litre de lait chaque jour pour chaque enfant du pays. Dans sa classe, certains arrivent le ventre vide.",
        "Mais avec 36 % des voix, rien n'est encore joué : pendant sept semaines, tout le pays attend le vote du Congrès. Et à des milliers de kilomètres, à Washington, on ne fait pas la fête du tout."
      ],
      cartes: [
        { titre: "Élu par les urnes", texte: "Allende est marxiste : il veut que les grandes entreprises appartiennent à l'État et aux travailleurs, plus à des patrons privés. Et il y arrive par une élection libre, pas par une révolution. Une première, qui fascine et qui fait peur.", visuel: 'urne' },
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
      video: {"id": "Yhs_iaIueM8", "duree": 108, "debut": 20, "fin": 80, "chaine": "DiFilm (actualités de 1971)", "titre": "La nationalisation des mines de cuivre, 1971", "avant": "Une minute d'images de 1971, sans le son : la fresque « ¡Ahora sí! El cobre es de Chile » (Maintenant oui, le cuivre est au Chili !), une banderole « Je ne paie pas les Yankees » à côté du Che, puis la foule et Allende qui prend la parole."},
      persos: ["manuel", "hector", "rosa"],
      photo: {"src": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Mina_de_Chuquicamata%2C_Calama%2C_Chile%2C_2016-02-01%2C_DD_121.JPG/960px-Mina_de_Chuquicamata%2C_Calama%2C_Chile%2C_2016-02-01%2C_DD_121.JPG", "legende": "La mine de cuivre de Chuquicamata, en plein désert, photographiée en 2016. C'est ici que travaille Manuel, le frère d'Héctor : un trou à ciel ouvert de plus de 4 km de long et 1 km de profondeur.", "credit": "Diego Delso, CC BY-SA 4.0"},
      contexte: ["Le cuivre, c'est le salaire du Chili : environ les trois quarts de l'argent que le pays gagne en vendant à l'étranger. Mais les plus grandes mines appartiennent à deux compagnies américaines, Anaconda et Kennecott. Ce sont elles qui empochent les bénéfices.", "Comment le Chili reprend ses mines ? En juillet 1971, le Parlement modifie la Constitution, et tous les partis votent pour, même la droite. Du jour au lendemain, les mines deviennent la propriété de l'État chilien. Les dirigeants américains s'en vont, des ingénieurs chiliens prennent les commandes. C'est ce qu'on appelle nationaliser.", "Normalement, quand un État prend une entreprise, il rembourse sa valeur au propriétaire, comme une mairie qui prend ton terrain pour faire une route doit te le payer. Ce remboursement s'appelle une indemnité. Allende fait le calcul autrement : il retire de la somme les « bénéfices excessifs » que les compagnies ont faits pendant des années. Résultat : il ne leur doit plus rien. Pour Washington, c'est du vol.", "On est en pleine guerre froide, l'affrontement entre les États-Unis et l'URSS. Cuba est passée dans le camp soviétique en 1959, et les Américains ont peur que le reste de l'Amérique latine suive.", "Le pari économique d'Allende : augmenter fortement les salaires et bloquer les prix. Si les gens ont plus d'argent, ils achètent plus, donc les usines tournent plus. En 1971, ça marche : la production grimpe de près de 9 %, les salaires suivent, le chômage recule.", "Puis la mécanique se retourne. L'État dépense bien plus qu'il ne gagne et fait imprimer des billets pour payer la différence. Imagine un marché avec dix pains, où l'on distribue soudain deux fois plus d'argent : il n'y a toujours que dix pains. Normalement, leur prix double. Mais ici les prix sont bloqués, alors le boulanger perd de l'argent, il cache son pain, et le revend trois fois plus cher au marché noir."],
      histoire: [
        "Manuel, le petit frère d'Héctor, est mineur à Chuquicamata, dans le désert d'Atacama, à 1 500 km au nord de Santiago. C'est la plus grande mine de cuivre à ciel ouvert du monde, et jusque-là, elle appartient à la compagnie américaine Anaconda.",
        "En juillet 1971, le Parlement vote la nationalisation du cuivre, à l'unanimité, droite comprise. Manuel est fier : « Maintenant, le cuivre est à nous. » À Santiago, l'usine de tissus où travaille Héctor passe elle aussi aux mains de l'État, et les ouvriers participent à sa direction.",
        "Mais en 1972, tout se grippe. Rosa, la femme d'Héctor, fait la queue des heures pour un peu d'huile ou de sucre, les prix flambent, les camionneurs se mettent en grève et le pays se paralyse. Ce que les Morales ignorent : à Washington, le président Nixon a demandé dès 1970 qu'on « fasse hurler l'économie » chilienne."
      ],
      cartes: [
        { titre: "Le salaire du Chili", texte: "Le cuivre rapporte l'essentiel de l'argent que le Chili gagne à l'étranger. Le reprendre aux compagnies américaines, c'est reprendre son destin en main.", visuel: 'mine' },
        { titre: "Le blocus discret", texte: "Les États-Unis bloquent les prêts dont le Chili a besoin pour acheter à l'étranger des machines et des pièces de rechange. Et la CIA, leurs services secrets, finance en cachette l'opposition et ses journaux.", visuel: 'etau' },
        { titre: "Un pays coupé en deux", texte: "Magasins vides, prix qui doublent, grèves : la classe moyenne prend peur, et une partie de l'armée commence à préparer un coup d'État.", visuel: 'fracture' }
      ],
      frise: [
        { date: 'Juillet 1971', texte: 'Nationalisation du cuivre, votée à l\'unanimité' },
        { date: '1972', texte: 'Pénuries, marché noir, prix qui flambent' },
        { date: 'Octobre 1972', texte: 'Grande grève des camionneurs' }
      ],
      retenir: "Allende fait face à la fois à une crise économique réelle, en partie causée par ses propres choix, et à une guerre secrète menée depuis Washington.",
      recul: [ "Quelles ont été les erreurs d'Allende ? L'économiste chilien Sebastián Edwards, qui a vécu cette époque, en retient trois. L'État a couvert ses dépenses en imprimant des billets, alors que ses propres équipes sous-estimaient le danger. Il a repris beaucoup plus d'entreprises que prévu, 137 dès la fin de 1971, souvent parce que des ouvriers les occupaient, sans avoir assez de gens pour les diriger. Et le blocage des prix a vidé les magasins.", "Et les États-Unis ? Les défenseurs d'Allende insistent sur les prêts coupés, le prix du cuivre qui chute au même moment et les millions de dollars versés en secret à l'opposition. Même son ancien ministre Clodomiro Almeyda a écrit que cette pression avait aggravé la crise, sans en être la cause. Beaucoup d'historiens tiennent donc les deux bouts : des erreurs réelles, dans un pays que Washington poussait vers le vide." ],
      questions: [
        { type: 'vf', q: "La nationalisation du cuivre chilien a été votée à l'unanimité, opposition comprise.", vrai: true, expl: "Vrai. Reprendre le cuivre aux compagnies américaines était populaire dans tout le pays, bien au-delà de la gauche." },
        { type: 'choix', q: "Que voulait dire Nixon en demandant de « faire hurler l'économie » chilienne ?", options: ["L'asphyxier pour faire tomber Allende", "La relancer par des investissements", "Taxer le cuivre chilien"], bonne: 0, expl: "Ce sont les notes du directeur de la CIA, en 1970. Crédits coupés, opposition financée : l'objectif était de rendre le pays ingouvernable." },
        { type: 'choix', q: "Pourquoi Rosa fait-elle la queue pendant des heures pour de l'huile ?", options: ["Un rationnement imposé par l'armée", "Pénuries, marché noir et prix qui flambent", "Une grève des supermarchés"], bonne: 1, expl: "Entre l'inflation, le marché noir et le blocus discret, les produits de base disparaissaient des rayons." }
      ]
    },
    {
      titre: 'Le 11 septembre 1973',
      accroche: "Des avions bombardent le palais présidentiel. Pour Héctor, la nuit commence.",
      video: {"id": "MKvyxKH5zGA", "duree": 111, "debut": 0, "fin": 111, "chaine": "INA, archives de la télévision française", "titre": "11 septembre 1973, coup d'État au Chili", "avant": "Les images de la télévision française : les chars qui tirent sur le palais de la Moneda, Pinochet et les autres généraux, les arrestations dans la rue, le stade de Santiago transformé en prison."},
      persos: ["rosa", "hector"],
      photo: {"src": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Golpe_de_Estado_1973.jpg/960px-Golpe_de_Estado_1973.jpg", "legende": "Le 11 septembre 1973, des avions de l'armée de l'air bombardent la Moneda, le palais présidentiel, en plein Santiago.", "credit": "Bibliothèque du Congrès national du Chili, CC BY 3.0 CL"},
      contexte: ["En 1973, le pays est à bout : grèves, pénuries, manifestations pour et contre Allende presque tous les jours.", "Aux élections législatives de mars 1973, la gauche obtient 44 % : assez pour que l'opposition ne puisse pas renverser Allende légalement (il lui faudrait les deux tiers des voix), pas assez pour qu'il fasse voter ses lois. Tout est bloqué.", "En juin, un régiment de chars tente déjà un coup d'État. Il échoue en quelques heures, mais tout le monde a compris que l'armée peut bouger.", "Le 23 août, Allende nomme un nouveau chef de l'armée de terre, réputé loyal et discret : le général Augusto Pinochet. Il ne rejoint le complot que deux jours avant le coup. Dix-huit jours après sa nomination, c'est lui qui prend le pouvoir."],
      histoire: [
        "Mardi 11 septembre 1973, au matin. Dans sa cuisine, Rosa, l'institutrice, entend à la radio la voix d'Allende, calme, qui fait ses adieux au pays. Quelques heures plus tard, des avions de chasse bombardent le palais de la Moneda. Allende y meurt. Le général Pinochet prend la tête d'une junte : quatre généraux qui gouvernent ensemble, sans Parlement.",
        "Deux jours plus tard, des soldats viennent chercher Héctor, son mari. Son tort : il représentait ses collègues de l'usine face au patron, il était délégué syndical. Il est enfermé au Stade national, transformé en camp de détention, avec des milliers d'autres. Il y reste deux semaines. Il en ressort vivant, mais il n'en parlera presque jamais.",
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
      persos: ["hector"],
      photo: {"src": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Milton_Friedman_1976_by_Eddie_Adams.jpg/960px-Milton_Friedman_1976_by_Eddie_Adams.jpg", "legende": "Milton Friedman en 1976, l'année de son prix Nobel d'économie. C'est le maître à penser des Chicago Boys.", "credit": "Eddie Adams, domaine public"},
      contexte: ["Après le coup d'État, les militaires savent faire la guerre, pas gérer une économie. Et l'économie va très mal : les prix ont été multipliés par six en un an.", "Le néolibéralisme, en deux mots : l'État doit se retirer le plus possible, et le marché, c'est-à-dire la libre concurrence entre entreprises, organise tout le reste.", "Dans les années 1950, un accord entre l'Université catholique du Chili et l'université de Chicago envoie de jeunes Chiliens étudier là-bas, auprès de Milton Friedman. À leur retour, on les surnomme les « Chicago Boys ».", "Pourquoi ça va si vite ? Sous une dictature, il n'y a ni Parlement, ni syndicats, ni grèves. Personne ne peut s'opposer aux réformes, même quand elles font très mal.", "Pour comparer les deux modèles, prends le pain. Chez Allende, l'État fixe un prix bas pour que tout le monde puisse en acheter, au risque que plus personne n'en fabrique. Chez les Chicago Boys, le boulanger vend au prix qu'il veut : il y a de nouveau du pain partout, mais tant pis pour ceux qui n'ont plus de quoi l'acheter."],
      histoire: [
        "Depuis les années 1950, des étudiants chiliens partent étudier l'économie à l'université de Chicago, auprès de Milton Friedman et de ses collègues. On les appelle les « Chicago Boys ». Avant même le coup d'État, ils ont préparé un programme épais comme une brique, qu'ils surnomment « El Ladrillo ».",
        "En 1975, Friedman lui-même vient au Chili et rencontre Pinochet. Quelques semaines plus tard, c'est le « traitement de choc » : l'État dépense beaucoup moins (écoles, hôpitaux, aides), il vend ses entreprises à des propriétaires privés, et il supprime presque toutes les taxes sur les produits venus de l'étranger.",
        "Pour Héctor, l'ouvrier du textile, le choc est très concret. Les tissus importés arrivent moins chers que ceux de son usine, qui ferme. Il se retrouve à balayer les rues dans un programme d'emploi d'urgence créé par le régime, pour environ un tiers du salaire minimum."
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
      recul: [ "Le choc était-il nécessaire ? Ses défenseurs disent oui : les prix étaient hors de contrôle, il fallait couper vite et fort, comme on arrache un pansement. Ses critiques regardent la facture : en 1975, la production chute d'environ 13 %, et près d'un travailleur sur cinq est au chômage. Et les prix, eux, mettent encore plusieurs années à se calmer.", "Pouvait-on faire ces réformes en démocratie ? C'est la question qui gêne. Milton Friedman a soutenu que la liberté économique finirait par amener la liberté politique. Ses adversaires répondent que l'ordre a été inverse : il a fallu interdire les syndicats et les partis pour imposer le modèle." ],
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
      persos: ["rosa"],
      photo: {"src": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Panfleto_Tercera_Jornada_Protesta_Nacional.jpg/960px-Panfleto_Tercera_Jornada_Protesta_Nacional.jpg", "legende": "Un tract de 1983 qui appelle à une « journée de protestation nationale ». Ces papiers circulaient de main en main, en cachette.", "credit": "Auteur inconnu, domaine public"},
      contexte: ["Pour attirer l'argent des investisseurs étrangers, le régime fixe la valeur du peso en 1979 : 39 pesos pour un dollar, quoi qu'il arrive.", "Rassurées, les banques chiliennes empruntent énormément de dollars à l'étranger et prêtent à tout le monde. On achète à crédit des télés, des voitures, des maisons.", "En 1981-1982, emprunter devient beaucoup plus cher aux États-Unis, et le cuivre se vend moins bien. D'un coup, ceux qui avaient emprunté en dollars ne peuvent plus rembourser.", "Les banques chiliennes s'effondrent les unes après les autres. Ironie : le régime qui jurait que l'État ne devait se mêler de rien est obligé de les reprendre.", "Ce sont les mineurs du cuivre qui lancent la première grande journée de protestation, le 11 mai 1983. Comme faire grève est dangereux, on invente une forme de protestation que tout le monde peut faire chez soi : taper sur des casseroles."],
      histoire: [
        "Fin des années 1970 : la croissance repart très fort. Les magasins se remplissent de télévisions et de voitures importées, on peut tout acheter à crédit. La presse internationale parle de « miracle chilien ». Rosa, l'institutrice, s'achète enfin un réfrigérateur, à crédit.",
        "En 1982, tout s'effondre. La production chute de plus de 10 % en un an, les banques font faillite, et près d'un Chilien actif sur trois se retrouve sans vrai travail. Ironie : le régime ultra-libéral doit voler au secours des banques avec l'argent public.",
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
      recul: [ "Qu'est-ce qui a mal tourné ? Sur ce point, presque tout le monde est d'accord, même Milton Friedman, qui l'a critiqué dans ses mémoires : bloquer la valeur du peso face au dollar. Le peso est devenu trop cher, donc les produits étrangers semblaient bon marché, et les usines chiliennes ne pouvaient plus lutter. Et comme les banques n'étaient presque pas surveillées, elles ont prêté à tort et à travers.", "Alors, miracle ou mythe ? Pour l'économiste chilien Patricio Meller, c'est un mythe : sur toute la dictature, la croissance ne dépasse pas 3 % par an en moyenne. Les défenseurs du modèle répondent qu'il faut regarder l'après-crise : corrigé, il a posé les bases de la prospérité des années 1990." ],
      questions: [
        { type: 'vf', q: "Pendant la crise de 1982, le régime ultra-libéral a utilisé l'argent public pour sauver des banques.", vrai: true, expl: "Vrai. Le gouvernement prend le contrôle de banques en faillite. Certains ont ironisé sur le « chemin chilien vers le socialisme »." },
        { type: 'choix', q: "Comment les Chiliens protestent-ils sous la dictature à partir de 1983 ?", options: ["En tapant sur des casseroles", "En votant", "Par une grève générale de six mois"], bonne: 0, expl: "Les « cacerolazos » : un moyen de protester sans sortir de chez soi, difficile à réprimer quand tout un quartier le fait." }
      ]
    },
    {
      titre: 'Tout privatiser',
      accroche: "Retraites, eau, écoles : le régime grave son modèle dans le marbre.",
      video: {"id": "2RmYtbCjC5Q", "duree": 352, "debut": 0, "fin": 200, "chaine": "INA, archives de la télévision française", "titre": "Qui est le général Augusto Pinochet ? (1989)", "avant": "En 1989, une équipe d'Antenne 2 est reçue chez Pinochet. On le voit sur son tapis de course, puis prendre le café avec sa fille, avant une interview étonnante. Il a 73 ans et dirige le pays depuis 16 ans."},
      persos: ["rosa"],
      photo: {"src": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Augusto_Pinochet_foto_oficial.jpg/960px-Augusto_Pinochet_foto_oficial.jpg", "legende": "La photo officielle du général Pinochet, vers 1974. Il dirigera le Chili pendant 17 ans.", "credit": "Ministère des Affaires étrangères du Chili, CC BY 2.0 CL"},
      contexte: ["Une constitution, c'est la règle du jeu d'un pays : qui vote, qui décide, ce qu'on a le droit de changer. Celle de 1980 est écrite par des proches de Pinochet et adoptée par un vote sans listes électorales ni opposition libre.", "Elle est conçue pour durer après lui : des sénateurs nommés, et des seuils très élevés pour la modifier. Son auteur principal, Jaime Guzmán, l'a dit franchement : même si ses adversaires gagnent, ils devront gouverner dans ce cadre.", "Une retraite par répartition, comme en France : les salariés d'aujourd'hui paient les pensions des retraités d'aujourd'hui. Une retraite par capitalisation, comme au Chili depuis 1981 : chacun épargne pour lui-même sur un compte, placé en Bourse par une entreprise privée.", "Le pari de la capitalisation, c'est que la Bourse rapporte plus. Mais si tu as eu des petits salaires, des périodes de chômage ou de travail non déclaré, ton compte reste presque vide.", "Il y a une exception de taille : le cuivre. Les grandes mines reprises par Allende restent à l'État, même sous Pinochet. Elles rapportent trop, et une part de leurs ventes finance directement l'armée. Le régime qui privatise tout garde donc le plus gros morceau."],
      histoire: [
        "En 1980, Pinochet fait adopter une nouvelle Constitution, lors d'un vote sans listes électorales. Elle est conçue pour que son modèle survive à la dictature.",
        "En 1981, les retraites sont privatisées : chaque salarié verse une partie de son salaire à une AFP, une société privée qui place cet argent en Bourse pour lui. L'eau des rivières aussi est confiée au privé : des propriétaires reçoivent le droit de l'utiliser, et peuvent revendre ce droit. L'école et la santé sont ouvertes au privé. Détail qui en dit long : les militaires, eux, gardent leur système de retraite public.",
        "Quarante ans plus tard, Rosa, l'institutrice, a pris sa retraite. Elle touche bien moins que ce qu'on lui avait promis. Pour payer ses médicaments, elle vend des empanadas le week-end."
      ],
      cartes: [
        { titre: "La retraite, c'est toi", texte: "Avec les AFP, chacun met de l'argent de côté pour lui seul, au lieu de payer pour les retraités d'aujourd'hui. L'idée a été copiée ailleurs, mais au Chili elle donne souvent des pensions très faibles.", visuel: 'tirelire' },
        { titre: "L'eau à vendre", texte: "Les droits sur l'eau s'achètent et se vendent. Dans certaines régions, des villages manquent d'eau près de champs irrigués.", visuel: 'goutte' },
        { titre: "Un verrou constitutionnel", texte: "La Constitution de 1980 rend le modèle très difficile à changer, même après le retour de la démocratie.", visuel: 'cadenas' }
      ],
      frise: [
        { date: '1980', texte: 'Nouvelle Constitution, toujours en vigueur' },
        { date: '1981', texte: 'Retraites et eau confiées au privé' },
        { date: "Aujourd'hui", texte: 'Les pensions restent un sujet brûlant' }
      ],
      retenir: "Le modèle chilien ne s'est pas arrêté avec la dictature : il a été pensé pour lui survivre, et il pèse encore sur la vie des gens.",
      recul: [ "Les retraites privées sont-elles un échec ? Leurs défenseurs soulignent que cette épargne a financé les entreprises du pays, et que le système ne dépend pas du nombre de jeunes qui travaillent, alors que la France s'inquiète de ce déséquilibre. Leurs critiques regardent les pensions : ceux qui ont eu de petits salaires ou des années sans contrat, donc beaucoup de femmes, touchent très peu.", "Les Chiliens ont fini par corriger sans tout casser. Depuis 2008, l'État complète les plus petites pensions. Et en 2025, une réforme a obligé les employeurs à cotiser aussi, ce qu'ils ne faisaient presque pas depuis 1981. Les sociétés privées, elles, sont toujours là." ],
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
      persos: ["hector", "rosa", "paula"],
      photo: {"src": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Manifestantes_en_Plaza_Italia_%282019%29.jpg/960px-Manifestantes_en_Plaza_Italia_%282019%29.jpg", "legende": "Santiago, 25 octobre 2019 : plus d'un million de personnes autour de la Plaza Italia, rebaptisée « place de la Dignité ».", "credit": "José Miguel Cordero Carvacho, CC BY-SA 4.0"},
      contexte: ["La Constitution de 1980 prévoyait un référendum en 1988 : oui ou non, Pinochet reste-t-il président huit ans de plus ? Le régime est sûr de gagner.", "Sous la pression internationale, chaque camp obtient quinze minutes de télévision par soir pendant un mois. Pour la première fois depuis 15 ans, l'opposition peut parler à tout le pays.", "Au lieu de montrer la peur et la répression, les publicitaires du « No » choisissent de vendre de la joie et de l'avenir. Ça marche : le non gagne avec 56 %.", "Mais la transition se fait dans le cadre de la Constitution de Pinochet. Il reste chef de l'armée jusqu'en 1998, puis sénateur à vie. Le modèle économique, lui, ne change presque pas : c'est ce que la révolte de 2019 remettra en cause."],
      histoire: [
        "Octobre 1988. Pinochet organise un référendum pour rester au pouvoir. L'opposition fait campagne pour le « No » avec un arc-en-ciel et une chanson joyeuse : « la alegría ya viene », la joie arrive. Héctor et Rosa votent non, la peur au ventre. Le non l'emporte avec 56 %.",
        "La démocratie revient, mais le modèle économique reste. Paula, la fille d'Héctor et Rosa, née en 1972, fait des études, avec un prêt qu'elle remboursera pendant vingt ans.",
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
  ]
});

// Devinettes : proposées quand il n'y a pas de quiz (le quiz arrive tous les 3 épisodes)
(function (w) {
  var D = [
    { type: 'choix', q: "Devine : le Chili est le premier producteur mondial de…", options: ["Café", "Cuivre", "Pétrole"], bonne: 1, expl: "Le cuivre ! Un quart du cuivre du monde sort du Chili. Tu vas voir à quel point ce métal a pesé sur l'histoire du pays." },
    { type: 'choix', q: "Devine : comment s'appelle le palais présidentiel du Chili ?", options: ["La Casa Rosada", "La Moneda", "Los Pinos"], bonne: 1, expl: "La Moneda, « la Monnaie » : c'était l'atelier où l'on frappait les pièces, avant de devenir le palais du président. La Casa Rosada, c'est l'Argentine, et Los Pinos, le Mexique." },
    { type: 'choix', q: "Devine : quel chanteur chilien, très populaire, a été tué dans un stade de Santiago juste après le coup d'État ?", options: ["Víctor Jara", "Pablo Neruda", "Violeta Parra"], bonne: 0, expl: "Víctor Jara, chanteur et guitariste, symbole de la gauche. Le stade où il a été tué porte aujourd'hui son nom. Neruda, le poète, est mort douze jours après le coup ; Violeta Parra était morte en 1967." },
    { type: 'vf', q: "Vrai ou faux : le « prix Nobel d'économie » a été voulu par Alfred Nobel lui-même.", vrai: false, expl: "Faux. Alfred Nobel n'avait prévu que la physique, la chimie, la médecine, la littérature et la paix. Le prix d'économie a été créé en 1968 par la banque centrale de Suède, en son honneur." },
    { type: 'choix', q: "Devine : en France, ta retraite est payée surtout par…", options: ["L'argent que tu as mis de côté toi-même", "Les cotisations des gens qui travaillent aujourd'hui", "Les impôts sur les entreprises"], bonne: 1, expl: "Par les gens qui travaillent en ce moment : c'est la « répartition ». Le Chili de Pinochet a fait l'inverse, chacun sa tirelire. C'est l'épisode suivant." },
    { type: 'choix', q: "Devine : en 1988, qu'est-ce qui a fait perdre le pouvoir à Pinochet ?", options: ["Une guérilla dans les montagnes", "Un arc-en-ciel et une chanson de pub", "Une invasion étrangère"], bonne: 1, expl: "Une campagne télé pleine de couleurs et d'humour, avec un arc-en-ciel et un refrain joyeux, pour un référendum. Tu la verras dans le dernier épisode." },
    { type: 'choix', q: "Devine : quel poète chilien a reçu le prix Nobel de littérature en 1971 ?", options: ["Jorge Luis Borges", "Gabriela Mistral", "Pablo Neruda"], bonne: 2, expl: "Pablo Neruda, ami d'Allende. Gabriela Mistral, Chilienne elle aussi, l'avait eu avant lui, en 1945 : la première de toute l'Amérique latine. Borges, argentin, ne l'a jamais eu." }
  ];
  w.jours.forEach(function (j, i) { if (!j.devinette) j.devinette = D[i]; });
  w.jours[2].recul = [
  "Pourquoi Allende est-il tombé si facilement ? Les historiens donnent plusieurs raisons qui s'additionnent. Il n'a jamais eu la majorité, ni au Parlement ni dans le pays. Les prix ont été multipliés par six en un an. Son propre camp était coupé en deux : les communistes voulaient avancer doucement et s'entendre avec le centre, une partie des socialistes voulait aller plus vite, même par la force. La classe moyenne a pris peur, et l'armée, longtemps neutre, y a vu une occasion.",
  "Et la CIA ? Elle a payé l'opposition, et poussé des militaires à agir dès 1970. Pour le coup de 1973 lui-même, la plupart des historiens pensent qu'elle ne l'a pas organisé, mais qu'elle a tout fait pour le rendre possible. D'autres jugent que c'est jouer sur les mots.",
  "Est-ce que ça aurait pu tourner autrement ? Il y a eu deux portes de sortie. En juillet 1972, un accord avec les démocrates-chrétiens, le grand parti du centre, a été tout près d'aboutir, avant que l'aile droite de ce parti ne rompe. Et Allende comptait annoncer un référendum, quitte à partir s'il le perdait. Il devait en parler… le 11 septembre 1973."
];
  w.jours[6].recul = [
  "Quel est le bilan du modèle ? Deux chiffres pour te faire une idée. Sous Pinochet, l'économie grandit d'environ 3 % par an en moyenne. Dans les premières années de la démocratie, plus de 7 %. Et la pauvreté, qui touchait près d'un Chilien sur deux à la fin de la dictature, tombe à un sur cinq en 2000.",
  "Chacun lit ces chiffres à sa façon. Les admirateurs du modèle disent : les réformes ont semé, la démocratie a récolté. Les critiques répondent : c'est la démocratie qui a réussi, en gardant le marché mais en ajoutant des aides sociales, des écoles et des hôpitaux. Tous reconnaissent le point noir : des inégalités parmi les plus fortes des pays riches.",
  "Et si l'on compare les erreurs ? Allende a dépensé sans compter et perdu le contrôle des prix. Les Chicago Boys ont libéré les banques sans les surveiller et provoqué le krach de 1982. Deux camps opposés, et peut-être un défaut commun, à toi de juger : avoir appliqué une théorie à un pays entier, trop vite, en écoutant trop peu ceux qui la subissaient."
];
})(window.SEMAINES[window.SEMAINES.length - 1]);
