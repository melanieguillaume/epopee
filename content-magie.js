// Épisode spécial : Lizzie Magie, l'inventrice oubliée du Monopoly.
window.SEMAINES = window.SEMAINES || [];
window.SEMAINES.push({
  id: 'magie',
  special: true,
  titre: 'Qui a inventé le Monopoly ?',
  sousTitre: "Lizzie Magie, l'inventrice effacée du jeu le plus vendu du monde",
  rappel: 'Qui sont les personnages ?',
  titreHistoire: "L'histoire de Lizzie",
  fil: "L'histoire de Lizzie",
  famille: "Lizzie Magie et Charles Darrow ont vraiment existé.",
  personnages: [
    { id: 'lizzie', nom: 'Lizzie', qui: "l'inventrice", role: "Elizabeth « Lizzie » Magie, née en 1866 dans l'Illinois. Sténographe, actrice, poétesse et inventrice, à une époque où les femmes n'ont pas le droit de vote.", peau: '#F0CDB0', cheveux: '#4A2C1D', coupe: 'chignon', fond: '#C9B8F2' },
    { id: 'darrow', nom: 'Charles', qui: 'le vendeur', role: "Charles Darrow, vendeur de chauffages à Philadelphie, au chômage pendant la crise des années 1930.", peau: '#EBC6A8', cheveux: '#5A4632', coupe: 'court', fond: '#9EC5F0' }
  ],
  jours: [
    {
      titre: 'Le jeu du propriétaire',
      accroche: "Elle invente un jeu pour dénoncer les monopoles. Un homme le vend comme le sien et devient millionnaire.",
      video: null,
      persos: ['lizzie', 'darrow'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/Lizzie_Magie_-_My_Betrothed%2C_and_Other_Poems.jpg', legende: "Lizzie Magie, vers 1890, en tête d'un de ses recueils de poèmes.", credit: 'Photographe inconnu, domaine public' },
      contexte: [
        "Vers 1900, aux États-Unis, quelques magnats possèdent les chemins de fer, le pétrole, l'acier. Dans les villes, les loyers flambent et les propriétaires s'enrichissent sans rien faire, simplement parce que leurs terrains prennent de la valeur.",
        "Un économiste, Henry George, propose une idée simple : taxer fortement la valeur des terrains, et presque rien d'autre. Ce que la ville crée en valeur, la ville le récupère. Lizzie Magie est une de ses ferventes admiratrices.",
        "Un brevet, c'est un titre officiel qui dit : « cette invention est à moi ». Celui qui le possède peut interdire aux autres de la copier, ou se faire payer.",
        "Pour imaginer : c'est comme si quelqu'un trouvait ta recette de gâteau, la vendait sous son nom à une grande marque, et qu'on l'appelait ensuite « l'inventeur du gâteau » pendant 80 ans."
      ],
      histoire: [
        "En 1904, Lizzie, 37 ans, obtient un brevet pour un jeu de plateau : The Landlord's Game, le jeu du propriétaire. On fait le tour du plateau, on achète des terrains, on paie des loyers. Le but : montrer comment les propriétaires ruinent les locataires. Il y a même deux versions des règles : une où tout le monde profite des richesses créées, une où il faut écraser les autres. Elle veut qu'on sente la différence.",
        "Lizzie aime frapper les esprits. En 1906, pour dénoncer la place des femmes, elle passe une petite annonce où elle se met « en vente » comme une « jeune esclave américaine » à l'homme qui offrira le plus. Les journaux en parlent dans tout le pays.",
        "Son jeu circule pendant trente ans, recopié à la main par des étudiants et des familles, qui y mettent les noms des rues de leur ville. En 1932, Charles Darrow, chômeur, y joue chez des amis à Atlantic City. Il le recopie, l'embellit, le vend comme son invention. En 1935, la société Parker Brothers l'achète : c'est le Monopoly. Darrow devient millionnaire. Lizzie, elle, vend son brevet pour 500 dollars."
      ],
      cartes: [
        { titre: 'Un jeu militant', texte: "Le Monopoly est né comme une critique des monopoles : le jeu devait montrer que laisser un seul joueur tout posséder est injuste. Ironie complète.", visuel: 'balance' },
        { titre: 'La légende Darrow', texte: "Pendant des décennies, les boîtes ont raconté l'histoire du chômeur génial qui avait inventé le jeu dans sa cuisine. Lizzie n'y était pas.", visuel: 'tirelire' },
        { titre: 'Retrouvée par hasard', texte: "Dans les années 1970, un professeur d'économie, Ralph Anspach, crée un jeu « Anti-Monopoly ». Attaqué en justice, il fouille les archives pour se défendre, et retrouve Lizzie. Il gagnera son procès.", visuel: 'livre' }
      ],
      frise: [
        { date: '1904', texte: "Brevet du « jeu du propriétaire »" },
        { date: '1932', texte: "Charles Darrow découvre le jeu" },
        { date: '1935', texte: "Parker Brothers lance le Monopoly" },
        { date: 'Années 1970', texte: "Ralph Anspach retrouve l'histoire de Lizzie" }
      ],
      retenir: "Le Monopoly a été inventé par une femme, Lizzie Magie, pour dénoncer les monopoles. Un homme l'a vendu comme le sien.",
      recul: "Qui conteste quoi ? Il ne fait plus de doute que le jeu vient de Lizzie Magie : son brevet de 1904 et les plateaux de l'époque le prouvent, et c'est ce qu'a établi l'enquête de Ralph Anspach, puis le livre de la journaliste Mary Pilon (2015). Ce qui se discute, c'est le rôle de Darrow. Hasbro, qui possède aujourd'hui le Monopoly, a longtemps présenté Darrow comme l'inventeur, et son site met encore surtout en avant son histoire. Ses défenseurs disent qu'il a apporté le dessin coloré et le sens commercial qui ont fait le succès du jeu. Ses critiques répondent qu'il a copié presque mot pour mot une version déjà jouée par d'autres, y compris les noms des rues d'Atlantic City.",
      questions: [
        { type: 'choix', q: "Pourquoi Lizzie Magie a-t-elle inventé l'ancêtre du Monopoly ?", options: ["Pour devenir riche", "Pour montrer les ravages des propriétaires et des monopoles", "Pour apprendre le calcul aux enfants"], bonne: 1, expl: "C'était un jeu militant, inspiré des idées de l'économiste Henry George." },
        { type: 'vf', q: "Lizzie Magie a touché des droits sur chaque Monopoly vendu.", vrai: false, expl: "Légende. Elle a vendu son brevet 500 dollars en 1935, sans aucun pourcentage sur les ventes." },
        { type: 'choix', q: "Comment l'histoire de Lizzie Magie a-t-elle été redécouverte ?", options: ["Par un procès autour d'un jeu « Anti-Monopoly »", "Par ses petits-enfants", "Grâce à une émission de télévision"], bonne: 0, expl: "Ralph Anspach, attaqué en justice, a fouillé les archives pour se défendre et a retrouvé le brevet de 1904." }
      ],
      devinette: { type: 'choix', q: "Devine : dans le Monopoly américain, d'où viennent les noms des rues du plateau ?", options: ["De New York", "D'Atlantic City", "De Philadelphie"], bonne: 1, expl: "D'Atlantic City, la station balnéaire où Darrow a découvert le jeu chez des amis, qui l'avaient adapté à leur ville. En France, on a pris des rues de Paris." }
    }
  ]
});
