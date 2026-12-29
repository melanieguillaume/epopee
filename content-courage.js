// Épisode spécial : le livre « Avoir le courage de ne pas être aimé », et Alfred Adler.
window.SEMAINES = window.SEMAINES || [];
window.SEMAINES.push({
  id: 'courage',
  special: true,
  titre: 'Le courage de ne pas être aimé',
  sousTitre: "Un best-seller japonais ressuscite Alfred Adler, le psychologue que Freud avait chassé",
  rappel: 'Qui sont les personnages ?',
  titreHistoire: "L'histoire d'Adler",
  fil: "L'histoire d'Adler",
  famille: "Alfred Adler, Sigmund Freud et Ichiro Kishimi ont vraiment existé.",
  personnages: [
    { id: 'adler', nom: 'Alfred', qui: 'le psychologue', role: "Alfred Adler, né près de Vienne en 1870, mort en 1937. Médecin, il invente l'expression « complexe d'infériorité » et une psychologie centrée sur les relations avec les autres.", peau: '#F0CFB4', cheveux: '#5A4636', coupe: 'court', moustache: true, lunettes: true, fond: '#F6D27A' },
    { id: 'freud', nom: 'Sigmund', qui: 'le rival', role: "Sigmund Freud, le père de la psychanalyse. Adler travaille avec lui pendant neuf ans, avant une rupture fracassante.", peau: '#EFCDB2', cheveux: '#8E8A86', coupe: 'court', moustache: true, fond: '#9EC5F0' },
    { id: 'kishimi', nom: 'Ichiro', qui: "l'auteur japonais", role: "Ichiro Kishimi, philosophe japonais né en 1956, spécialiste d'Adler. Il écrit le livre en 2013 avec l'écrivain Fumitake Koga.", peau: '#EBC9A4', cheveux: '#3A3430', coupe: 'court', lunettes: true, fond: '#8FD7B9' }
  ],
  jours: [
    {
      titre: "Tous nos soucis viennent des autres",
      accroche: "Un philosophe et un jeune homme en colère discutent pendant cinq nuits. Au centre : un psychologue viennois oublié.",
      video: null,
      persos: ['adler', 'freud', 'kishimi'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Alfred_Adler_und_Leonhard_Seif_%281925%29.jpg/960px-Alfred_Adler_und_Leonhard_Seif_%281925%29.jpg', legende: "Alfred Adler (à gauche) avec son collègue Leonhard Seif, à Salzbourg en 1925. À l'époque, Adler est presque aussi célèbre que Freud.", credit: 'Deutsche Gesellschaft für Individualpsychologie, CC BY-SA 3.0' },
      contexte: [
        "Au début du XXe siècle, Vienne est la capitale de la psychologie. Sigmund Freud y invente la psychanalyse : selon lui, nos comportements s'expliquent par notre passé, nos désirs refoulés, surtout sexuels, et notre enfance.",
        "Alfred Adler, un jeune médecin, rejoint en 1902 le petit cercle qui se réunit chaque mercredi chez Freud. En 1911, ils rompent : Adler pense que le moteur principal n'est pas le sexe, mais le sentiment d'infériorité et le besoin de trouver sa place parmi les autres.",
        "Le « complexe d'infériorité », c'est Adler. L'idée : tout le monde se sent inférieur quelque part, c'est normal et ça pousse à progresser. Ça devient un complexe quand on s'en sert comme excuse, du genre « je n'ai pas fait d'études, donc je ne peux pas réussir ».",
        "En 2013, au Japon, le philosophe Ichiro Kishimi et l'écrivain Fumitake Koga publient un livre qui explique Adler sous forme de dialogue, comme chez Platon : un philosophe et un jeune homme sceptique, pendant cinq nuits. Le livre se vend à plusieurs millions d'exemplaires, surtout au Japon et en Corée du Sud. En français : « Avoir le courage de ne pas être aimé »."
      ],
      histoire: [
        "Adler naît en 1870 dans un faubourg de Vienne. Enfant, il est malade, souffre de rachitisme, une maladie des os, et voit mourir son petit frère dans le lit à côté du sien. Il décide de devenir médecin pour vaincre la mort. Il sait de quoi il parle quand il évoque le sentiment d'infériorité.",
        "Après la rupture avec Freud, Adler fonde sa propre école et ouvre à Vienne, dans les années 1920, des dizaines de consultations gratuites pour les enfants en difficulté, leurs parents et leurs instituteurs. Il donne des conférences devant des salles combles en Europe et aux États-Unis, et meurt en 1937 d'une crise cardiaque, dans une rue d'Aberdeen, en Écosse, pendant une tournée.",
        "Freud, toujours rancunier, aurait écrit qu'une mort à Aberdeen était une sacrée carrière pour un petit Juif d'un faubourg de Vienne. Adler tombe ensuite dans l'oubli, éclipsé par Freud et Jung. C'est presque un siècle plus tard qu'un livre japonais le remet au premier plan."
      ],
      cartes: [
        { titre: 'Le but, pas la cause', texte: "Pour Adler, on n'agit pas à cause du passé mais en vue d'un but. Quelqu'un qui ne sort plus de chez lui « à cause de son anxiété » fabrique peut-être cette anxiété pour ne pas avoir à sortir.", visuel: 'etoile' },
        { titre: 'La séparation des tâches', texte: "Demande-toi : à qui reviennent les conséquences ? Ce que les autres pensent de toi, c'est leur tâche, pas la tienne. On peut mener un cheval à la rivière, pas le forcer à boire.", visuel: 'balance' },
        { titre: 'Le courage de déplaire', texte: "Si tu veux être aimé de tous, tu vis selon les attentes des autres. Être libre, c'est accepter que certains ne t'aiment pas.", visuel: 'bulle' }
      ],
      frise: [
        { date: '1870', texte: "Naissance d'Alfred Adler près de Vienne" },
        { date: '1902', texte: "Il rejoint le cercle de Freud" },
        { date: '1911', texte: "Rupture avec Freud : Adler fonde sa propre école" },
        { date: 'Mai 1937', texte: "Mort d'Adler à Aberdeen, en Écosse" },
        { date: '2013', texte: "Kishimi et Koga publient leur livre au Japon" }
      ],
      retenir: "Pour Adler, presque tous nos soucis viennent de nos relations avec les autres. Le livre de Kishimi et Koga en tire une idée simple : ce que les autres pensent de toi est leur affaire, et être libre demande le courage de ne pas plaire à tout le monde.",
      recul: "Qui conteste quoi ? L'idée la plus discutée du livre, c'est « le traumatisme n'existe pas » : le passé ne nous détermine pas, c'est nous qui lui donnons un sens. Beaucoup de psychiatres et de spécialistes du traumatisme répondent que le stress post-traumatique est une réalité mesurable, reconnue depuis 1980, et qu'on ne guérit pas une victime de guerre ou d'agression en lui disant qu'elle « choisit » sa peur. Kishimi précise lui-même qu'Adler ne nie pas la souffrance, seulement l'idée qu'elle décide de tout. D'autres reprochent à la « séparation des tâches » de pouvoir servir d'excuse à l'indifférence. Côté science, Adler a été peu testé en laboratoire, et une de ses idées célèbres, l'effet du rang de naissance sur la personnalité, a été presque démentie par de grandes études allemandes et américaines en 2015. Mais son influence est réelle : le psychologue américain Albert Ellis, un des pères des thérapies cognitives qu'on utilise aujourd'hui, le considérait comme un précurseur. Et les historiens notent que le succès du livre au Japon et en Corée, deux sociétés où la pression du groupe est forte, n'est pas un hasard.",
      questions: [
        { type: 'choix', q: "Quelle expression célèbre doit-on à Alfred Adler ?", options: ["L'inconscient", "Le complexe d'infériorité", "Le complexe d'Œdipe"], bonne: 1, expl: "Le complexe d'infériorité. L'inconscient et le complexe d'Œdipe, c'est Freud." },
        { type: 'vf', q: "Selon la « séparation des tâches », ce que les autres pensent de toi est ton problème à régler.", vrai: false, expl: "Faux. C'est leur tâche à eux. La tienne, c'est ce que tu fais, pas ce qu'ils en pensent." },
        { type: 'choix', q: "Quelle idée du livre est la plus contestée par les spécialistes ?", options: ["Que le traumatisme n'existe pas", "Qu'il faut être gentil", "Que les relations comptent"], bonne: 0, expl: "Les spécialistes du traumatisme rappellent que le stress post-traumatique est bien réel, même si on peut changer le sens qu'on donne au passé." }
      ],
      devinette: { type: 'choix', q: "Devine : en novembre 1923, à Berlin, combien coûtait un pain ?", options: ["2 marks", "Un million de marks", "Environ 200 milliards de marks"], bonne: 2, expl: "Environ 200 milliards de marks. Les billets valaient moins que le papier sur lequel ils étaient imprimés. C'est la semaine suivante." }
    }
  ]
});
