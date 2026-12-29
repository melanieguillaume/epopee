// Épisode spécial : Jane Goodall et les chimpanzés de Gombe.
window.SEMAINES = window.SEMAINES || [];
window.SEMAINES.push({
  id: 'goodall',
  special: true,
  titre: 'Jane Goodall et les chimpanzés',
  sousTitre: "La secrétaire sans diplôme qui a obligé la science à redéfinir l'humain",
  rappel: 'Qui sont les personnages ?',
  titreHistoire: "L'histoire de Jane",
  fil: "L'histoire de Jane",
  famille: "Jane, sa mère Vanne et Louis Leakey ont vraiment existé.",
  personnages: [
    { id: 'jane', nom: 'Jane', qui: 'la chercheuse', role: "Jane Goodall, née à Londres en 1934, morte en octobre 2025 à 91 ans. Elle rêve d'Afrique depuis l'enfance, mais n'a pas les moyens d'aller à l'université.", peau: '#F3D3B8', cheveux: '#D9B26F', coupe: 'queue', fond: '#8FD7B9' },
    { id: 'vanne', nom: 'Vanne', qui: 'sa mère', role: "La mère de Jane. Elle l'accompagne dans la forêt les premiers mois, parce que les autorités refusent qu'une jeune femme y vive seule.", peau: '#EFCDB2', cheveux: '#8E8A86', coupe: 'chignon', fond: '#F6D27A' },
    { id: 'leakey', nom: 'Louis', qui: 'le mentor', role: "Louis Leakey, célèbre chercheur des origines de l'humanité, au Kenya. C'est lui qui envoie Jane observer les chimpanzés.", peau: '#EBC6A8', cheveux: '#E8E4DE', coupe: 'court', lunettes: true, fond: '#9EC5F0' }
  ],
  jours: [
    {
      titre: 'Redéfinir l\'humain',
      accroche: "Un chimpanzé arrache les feuilles d'une brindille pour pêcher des termites. La science ne s'en remettra pas.",
      video: null,
      persos: ['jane', 'vanne', 'leakey'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/c/cc/Jane_Goodall_2015.jpg', legende: "Jane Goodall en 2015. Jusqu'à la fin de sa vie, elle a parcouru le monde près de 300 jours par an pour défendre les animaux et les forêts.", credit: "Département d'État américain, domaine public" },
      contexte: [
        "En 1960, les scientifiques pensent qu'une chose distingue l'humain de tous les animaux : fabriquer des outils. On définit même l'homme comme « l'animal qui fabrique des outils ».",
        "Personne n'a jamais suivi des chimpanzés sauvages longtemps. Ils fuient dès qu'on approche, et on les croit végétariens et paisibles.",
        "Louis Leakey cherche quelqu'un de patient, sans idées toutes faites, pour les observer pendant des années. Il pense, comme beaucoup à l'époque mais pour une fois à l'avantage des femmes, qu'elles sont plus patientes. Il choisit Jane, sa secrétaire de 26 ans.",
        "Gombe est une petite réserve de forêt au bord du lac Tanganyika, dans l'actuelle Tanzanie. Grande comme un arrondissement de Paris, environ 35 km²."
      ],
      histoire: [
        "Juillet 1960. Jane débarque à Gombe avec sa mère, Vanne, qui a accepté de l'accompagner. Pendant des mois, les chimpanzés s'enfuient dès qu'ils la voient. Elle tombe malade, se décourage, mais revient chaque matin sur le même sommet, avec ses jumelles.",
        "Le 4 novembre 1960, un vieux mâle à la barbe grise, qu'elle a baptisé David Greybeard, s'accroupit devant une termitière. Il cueille une brindille, arrache les feuilles, l'enfonce dans un trou et la ressort couverte de termites. Il fabrique un outil. Leakey lui télégraphie : maintenant, il faut redéfinir l'outil, redéfinir l'homme, ou accepter les chimpanzés comme des humains.",
        "Quelques semaines plus tôt, elle avait déjà vu David manger de la viande. Puis elle découvre leurs embrassades, leurs bagarres, leurs deuils : quand la vieille Flo meurt en 1972, son fils Flint, pourtant adulte, cesse de manger et meurt un mois plus tard, près de l'endroit où elle s'est éteinte."
      ],
      cartes: [
        { titre: "L'outil qui change tout", texte: "Si les chimpanzés fabriquent des outils, alors ce n'est plus ce qui fait de nous des humains. Il a fallu revoir les manuels.", visuel: 'labo' },
        { titre: 'Des noms, pas des numéros', texte: "Les scientifiques donnaient des numéros aux animaux étudiés. Jane leur donne des noms et parle de leur personnalité. On l'accuse de sentimentalisme. Aujourd'hui, c'est devenu normal.", visuel: 'carnet' },
        { titre: 'La guerre des chimpanzés', texte: "Entre 1974 et 1978, un groupe tue un à un les mâles d'un groupe voisin. Jane est bouleversée : les chimpanzés ne sont pas des anges. Ils nous ressemblent aussi pour le pire.", visuel: 'fracture' }
      ],
      frise: [
        { date: 'Juillet 1960', texte: "Jane arrive à Gombe avec sa mère" },
        { date: '4 novembre 1960', texte: "David Greybeard fabrique un outil" },
        { date: '1965', texte: "Doctorat à Cambridge, sans licence" },
        { date: '1974', texte: "Début de la guerre des chimpanzés" },
        { date: 'Octobre 2025', texte: "Mort de Jane Goodall, à 91 ans" }
      ],
      retenir: "En voyant un chimpanzé fabriquer un outil, Jane Goodall a montré que la frontière entre l'humain et l'animal est bien plus floue qu'on le croyait.",
      recul: "Qui conteste quoi ? Le cœur de ses découvertes n'est plus discuté : les outils, la viande, la chasse, les guerres entre groupes ont été observés depuis par d'autres équipes, partout en Afrique. Ce qui a été critiqué, c'est sa méthode. Dans les années 1960, plusieurs chercheurs lui reprochaient de donner des noms et des émotions aux animaux : ce n'était « pas scientifique ». Plus sérieusement, à partir de 1962, Gombe a distribué des bananes pour attirer les chimpanzés. La chercheuse Margaret Power a soutenu en 1991 que ce nourrissage avait rendu les chimpanzés plus agressifs, et même provoqué la fameuse guerre. Goodall a reconnu les effets négatifs des bananes et limité la pratique, mais la plupart des primatologues pensent aujourd'hui que la guerre n'était pas un artefact : des conflits mortels ont été vus depuis dans des groupes jamais nourris.",
      questions: [
        { type: 'choix', q: "Qu'a vu Jane Goodall faire David Greybeard en 1960 ?", options: ["Peindre sur un rocher", "Fabriquer un outil pour pêcher des termites", "Construire une hutte"], bonne: 1, expl: "Il a effeuillé une brindille pour pêcher des termites. Jusque-là, on pensait que seuls les humains fabriquaient des outils." },
        { type: 'vf', q: "Jane Goodall avait un diplôme de biologie quand elle est partie à Gombe.", vrai: false, expl: "Légende. Elle était secrétaire. Elle a obtenu un doctorat à Cambridge en 1965, sans être passée par la licence, une exception rarissime." },
        { type: 'choix', q: "Que reprochait-on à Jane Goodall au début de sa carrière ?", options: ["De donner des noms et des émotions aux chimpanzés", "De vouloir les capturer", "De publier trop lentement"], bonne: 0, expl: "On jugeait ça trop sentimental. Aujourd'hui, l'étude des personnalités animales est un domaine scientifique à part entière." }
      ],
      devinette: { type: 'vf', q: "Vrai ou faux : la mère de Jane Goodall a dû vivre avec elle dans la forêt, parce qu'une jeune femme n'avait pas le droit d'y rester seule.", vrai: true, expl: "Vrai. Les autorités britanniques l'exigeaient. Vanne a passé les premiers mois avec sa fille sous la tente, et soignait les pêcheurs des environs." }
    }
  ]
});
