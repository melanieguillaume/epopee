// Semaine (après la reine des pirates) : la vie de Jane Goodall et ses découvertes sur les chimpanzés.
window.SEMAINES = window.SEMAINES || [];
window.SEMAINES.push({
  id: 'jane',
  titre: 'Jane Goodall, une vie avec les chimpanzés',
  sousTitre: "De la petite fille cachée dans un poulailler à la vieille dame qui parcourait le monde pour les forêts",
  rappel: 'Qui sont les personnages ?',
  titreHistoire: "La vie de Jane",
  fil: "La vie de Jane",
  resumeFrise: "Toute la vie de Jane Goodall, de Londres à Gombe et au reste du monde.",
  famille: "Tous les personnages ont vraiment existé, les humains comme les chimpanzés. Les noms des chimpanzés sont ceux que Jane leur a donnés.",
  personnages: [
    { id: 'jane', nom: 'Jane', qui: 'la chercheuse', role: "Jane Goodall, née à Londres en 1934, morte en 2025 à 91 ans. Secrétaire sans diplôme devenue la plus célèbre spécialiste des chimpanzés.", peau: '#F3D3B8', cheveux: '#D9B26F', coupe: 'queue', fond: '#8FD7B9' },
    { id: 'vanne', nom: 'Vanne', qui: 'sa mère', role: "Vanne Goodall, la mère de Jane. Elle l'a toujours encouragée, et l'a accompagnée dans la forêt les premiers mois.", peau: '#EFCDB2', cheveux: '#8E8A86', coupe: 'chignon', fond: '#F6D27A' },
    { id: 'leakey', nom: 'Louis', qui: 'le mentor', role: "Louis Leakey, chercheur des origines de l'humanité au Kenya. C'est lui qui envoie Jane chez les chimpanzés.", peau: '#EBC6A8', cheveux: '#E8E4DE', coupe: 'court', lunettes: true, fond: '#9EC5F0' },
    { id: 'hugo', nom: 'Hugo', qui: 'le photographe, son premier mari', role: "Hugo van Lawick, photographe néerlandais envoyé à Gombe par le magazine National Geographic. Il épouse Jane en 1964.", peau: '#F0CFB0', cheveux: '#3A2A20', coupe: 'court', moustache: true, fond: '#F5A38C' },
    { id: 'derek', nom: 'Derek', qui: 'son second mari', role: "Derek Bryceson, directeur des parcs nationaux de Tanzanie. Il épouse Jane en 1975 et meurt d'un cancer cinq ans plus tard.", peau: '#EDC9A8', cheveux: '#B8B2AA', coupe: 'court', fond: '#C9B8F2' }
  ],
  jours: [
    {
      titre: 'La petite fille du poulailler',
      accroche: "À 5 ans, Jane disparaît pendant des heures. On appelle la police. Elle était cachée dans le poulailler, pour voir comment une poule pond un œuf.",
      video: null,
      persos: ['jane', 'vanne', 'leakey'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Mary_Douglas_Nicol_Leakey_%281913-1996%29_and_her_husband_Louis_Seymour_Bazett_Leakey_%281903-1972%29.jpg/960px-Mary_Douglas_Nicol_Leakey_%281913-1996%29_and_her_husband_Louis_Seymour_Bazett_Leakey_%281903-1972%29.jpg', legende: "Louis Leakey et sa femme Mary, elle aussi grande chercheuse, examinent des fossiles. C'est chez eux, au Kenya, que Jane trouve sa voie.", credit: 'National Geographic Society, Smithsonian Institution, sans restriction connue' },
      contexte: [
        "Dans l'Angleterre des années 1950, une fille de milieu modeste fait rarement des études. L'université coûte cher, et on oriente les filles vers des métiers « convenables » : secrétaire, infirmière, institutrice.",
        "L'Afrique de l'Est est encore une colonie britannique. Le Kenya ne sera indépendant qu'en 1963, le Tanganyika, la future Tanzanie, en 1961.",
        "Louis Leakey cherche les ancêtres de l'humanité dans les gorges d'Olduvai, en Tanzanie. Il pense qu'observer nos plus proches cousins, les grands singes, aiderait à imaginer comment vivaient nos ancêtres, dont on ne trouve que des os.",
        "Pour ce travail de patience, il veut des gens sans formation scientifique, donc sans idées toutes faites. Il enverra trois femmes : Jane chez les chimpanzés, puis Dian Fossey chez les gorilles et Biruté Galdikas chez les orangs-outans."
      ],
      histoire: [
        "Londres, 1935. Pour son premier anniversaire, le père de Jane lui offre un chimpanzé en peluche, Jubilee. Les amis de la famille craignent qu'il lui donne des cauchemars. Elle le gardera toute sa vie. À 5 ans, elle passe des heures cachée dans un poulailler pour voir sortir un œuf. Sa mère, Vanne, qui la cherche avec la police, ne la gronde pas : elle s'assoit et écoute le récit.",
        "Jane dévore « Le docteur Dolittle » et « Tarzan ». Elle rêve d'Afrique, mais il n'y a pas d'argent pour l'université. Elle devient secrétaire. En 1956, une amie d'école l'invite dans la ferme de ses parents au Kenya. Jane travaille des mois comme serveuse pour payer le bateau, et débarque à Mombasa en 1957, à 23 ans.",
        "À Nairobi, quelqu'un lui conseille : si tu aimes les animaux, va voir Louis Leakey. Elle frappe à la porte de son musée. Il l'engage comme secrétaire et l'emmène fouiller à Olduvai. Un soir, un jeune lion les suit de près ; Jane garde son calme. Leakey est convaincu : c'est elle qu'il enverra chez les chimpanzés."
      ],
      cartes: [
        { titre: 'La patience', texte: "Dès 5 ans, Jane sait rester immobile des heures pour observer. C'est exactement ce qu'il faudra à Gombe.", visuel: 'carnet' },
        { titre: 'Une mère qui encourage', texte: "Quand tout le monde rit de son rêve d'Afrique, Vanne lui dit : si tu le veux vraiment et que tu travailles dur, tu trouveras un moyen.", visuel: 'bougie' },
        { titre: 'Les trois femmes de Leakey', texte: "Jane, Dian Fossey et Biruté Galdikas : trois femmes sans diplôme envoyées étudier les trois grands singes. Toutes ont changé leur domaine.", visuel: 'etoile' }
      ],
      frise: [
        { date: '3 avril 1934', texte: "Naissance de Jane à Londres" },
        { date: '1935', texte: "Elle reçoit Jubilee, son chimpanzé en peluche" },
        { date: '1957', texte: "Arrivée au Kenya ; Louis Leakey l'engage" },
        { date: 'Juillet 1960', texte: "Départ pour Gombe avec sa mère" }
      ],
      retenir: "Fille sans diplôme mais d'une patience hors du commun, encouragée par sa mère, Jane part au Kenya à 23 ans. Louis Leakey l'engage et décide de l'envoyer observer les chimpanzés sauvages.",
      questions: [
        { type: 'choix', q: "Pourquoi Louis Leakey voulait-il qu'on étudie les grands singes ?", options: ["Pour les vendre aux zoos", "Pour imaginer comment vivaient nos ancêtres, dont on n'a que des os", "Pour prouver qu'ils parlent"], bonne: 1, expl: "Il cherchait les origines de l'humanité et pensait que nos plus proches cousins vivants pouvaient nous éclairer." },
        { type: 'vf', q: "Jane Goodall a payé elle-même son premier voyage en Afrique, en travaillant comme serveuse.", vrai: true, expl: "Vrai. Elle a économisé des mois pour le billet de bateau vers le Kenya." },
        { type: 'choix', q: "Quels grands singes ont étudiés les trois femmes envoyées par Leakey ?", options: ["Chimpanzés, gorilles et orangs-outans", "Chimpanzés, babouins et bonobos", "Gorilles, gibbons et macaques"], bonne: 0, expl: "Jane Goodall, Dian Fossey et Biruté Galdikas." }
      ],
      devinette: { type: 'vf', q: "Vrai ou faux : à Cambridge, on a demandé à Jane de remplacer les noms des chimpanzés par des numéros.", vrai: true, expl: "Vrai, et elle a refusé. C'est l'épisode suivant." }
    },
    {
      titre: 'Des noms plutôt que des numéros',
      accroche: "Cambridge veut des numéros, National Geographic veut des photos. Jane obtient les deux, et un mari.",
      video: null,
      persos: ['jane', 'hugo', 'leakey'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Gombe_Stream_NP_Fuetterungsstation.jpg/960px-Gombe_Stream_NP_Fuetterungsstation.jpg', legende: "L'ancienne station de nourrissage de Gombe, où l'on distribuait des bananes aux chimpanzés dans les années 1960. Photo de 2010.", credit: 'Ikiwaner, GFDL' },
      contexte: [
        "Un doctorat, c'est le plus haut diplôme universitaire : trois ou quatre ans de recherche, puis une thèse défendue devant des professeurs. Normalement, il faut d'abord une licence et un master. Jane n'a ni l'un ni l'autre.",
        "Leakey obtient pourtant qu'elle soit acceptée à Cambridge, l'une des universités les plus prestigieuses du monde, directement en doctorat. Elle y passe une partie de l'année, et le reste à Gombe.",
        "Dans les années 1960, la science des animaux est dominée par une règle : ne jamais leur prêter d'émotions ou de personnalité. On parle de « sujets », on les désigne par des numéros, et on écrit « il » comme pour un objet, jamais « lui » ou « elle ».",
        "La National Geographic Society, une association américaine qui publie un magazine très lu, finance la recherche de Jane. En échange, elle veut des images."
      ],
      histoire: [
        "1962. Jane arrive à Cambridge. Ses professeurs lui disent qu'elle a tout faux : on ne parle pas de la « personnalité » de David Greybeard, on ne dit pas qu'un chimpanzé est « triste ». Dans un de ses articles, un relecteur remplace partout « il » et « elle » par un mot neutre. Elle remet ses mots. En 1965, elle obtient son doctorat.",
        "La même année 1962, National Geographic envoie à Gombe un jeune photographe néerlandais, Hugo van Lawick. Ses images font le tour du monde : la jeune femme blonde et le vieux chimpanzé qui lui prend une banane dans la main. Jane et Hugo se marient en 1964 à Londres. Sur le gâteau de mariage, une figurine de David Greybeard. En 1967 naît leur fils, surnommé Grub.",
        "Pour attirer les chimpanzés près du camp et les filmer, l'équipe distribue des bananes. Ça marche trop bien : des dizaines de chimpanzés se bousculent et se battent. On installe des caisses en béton qu'on ouvre à distance, puis on réduit peu à peu les distributions. À Gombe, pour protéger Grub, Jane le fait jouer dans une sorte de grande cage : on sait que des chimpanzés ont déjà enlevé des bébés humains."
      ],
      cartes: [
        { titre: 'Un doctorat sans licence', texte: "Jane obtient un doctorat à Cambridge sans être passée par l'université. Une exception presque unique.", visuel: 'livre' },
        { titre: 'Résister aux règles', texte: "Elle refuse les numéros et le « il » neutre. Des décennies plus tard, la science lui a donné raison : les animaux ont bien des personnalités.", visuel: 'carnet' },
        { titre: 'Le prix des bananes', texte: "Les bananes ont rapproché les chimpanzés, mais aussi changé leur comportement. Jane a reconnu le problème et limité la pratique.", visuel: 'balance' }
      ],
      frise: [
        { date: '1962', texte: "Jane entre à Cambridge ; Hugo van Lawick arrive à Gombe" },
        { date: '1964', texte: "Mariage de Jane et Hugo" },
        { date: '1965', texte: "Doctorat de Jane à Cambridge" },
        { date: 'Mars 1967', texte: "Naissance de leur fils, Grub" }
      ],
      retenir: "À Cambridge, Jane refuse de traiter les chimpanzés comme des numéros et obtient pourtant son doctorat. Les photos d'Hugo van Lawick, qu'elle épouse, la rendent célèbre dans le monde entier.",
      questions: [
        { type: 'choix', q: "Que reprochaient les professeurs de Cambridge à Jane ?", options: ["De ne pas assez écrire", "De donner des noms, des personnalités et des émotions aux chimpanzés", "De vivre trop loin"], bonne: 1, expl: "La règle était de ne jamais prêter d'émotions aux animaux. Elle a tenu bon." },
        { type: 'vf', q: "Distribuer des bananes aux chimpanzés de Gombe n'a eu que des effets positifs.", vrai: false, expl: "Faux. Les chimpanzés se battaient pour la nourriture et venaient en trop grand nombre. Jane a limité la pratique." },
        { type: 'choix', q: "Qui était Hugo van Lawick ?", options: ["Le directeur de sa thèse", "Le photographe de National Geographic, devenu son mari", "Un garde du parc"], bonne: 1, expl: "Ses photos et ses films ont rendu Jane célèbre." }
      ],
      devinette: { type: 'choix', q: "Devine : comment un chimpanzé de Gombe, petit et faible, est-il devenu le chef de son groupe ?", options: ["En volant la nourriture des autres", "En faisant un vacarme terrible avec des bidons vides", "En s'alliant avec les femelles"], bonne: 1, expl: "Il s'appelait Mike, et il a utilisé des bidons d'essence du camp. C'est l'épisode suivant." }
    },
    {
      titre: 'Flo, Mike et les autres',
      accroche: "Un petit malin qui prend le pouvoir avec des bidons, une mère modèle et une mère terrible : Gombe ressemble à une série.",
      video: null,
      persos: ['jane'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Gombe_Stream_NP_Mutter_und_Kind.jpg/960px-Gombe_Stream_NP_Mutter_und_Kind.jpg', legende: "Une mère chimpanzé et son petit à Gombe, en 2010. Les petits restent près de leur mère jusqu'à 8 ou 10 ans.", credit: 'Ikiwaner, GFDL' },
      contexte: [
        "Un groupe de chimpanzés compte quelques dizaines d'individus. Il y a un mâle dominant, le « mâle alpha » : le chef, qui mange en premier et qu'on salue en se courbant.",
        "On croit souvent que le plus fort devient chef. Chez les chimpanzés, il faut surtout des alliés et de l'intimidation : faire peur sans forcément se battre.",
        "Une femelle a un petit tous les 5 ou 6 ans environ. Elle l'allaite quatre ou cinq ans, et le jeune apprend tout d'elle : quoi manger, comment pêcher les termites, comment se comporter avec les autres.",
        "Gombe est l'étude la plus longue jamais faite sur des animaux sauvages : depuis 1960, des chercheurs y suivent les mêmes familles, génération après génération. On peut donc voir comment l'enfance d'un chimpanzé influence sa vie d'adulte."
      ],
      histoire: [
        "1964. Mike est un mâle plutôt petit, en bas de la hiérarchie. Un jour, il ramasse des bidons d'essence vides près du camp, les fait rouler devant lui en chargeant et en hurlant. Le vacarme est terrible. Les autres mâles, même le puissant Goliath, s'écartent puis viennent le saluer. En quelques mois, Mike est devenu le chef. Il le restera six ans. Jane fait vite ranger les bidons.",
        "Flo est une vieille femelle au nez abîmé, très respectée. C'est une mère patiente, joueuse, protectrice. Ses enfants deviennent des adultes sûrs d'eux : son fils Figan sera un jour le chef, et sa fille Fifi aura neuf petits, record de Gombe, élevés avec la même tendresse. Jane, devenue mère elle-même, dit qu'elle a appris de Flo à élever son fils.",
        "Passion, elle, est une mère froide et distraite. Et entre 1975 et 1977, avec sa fille Pom, elle tue et mange plusieurs bébés d'autres femelles du groupe. Jane est horrifiée. Elle comprend que les chimpanzés ne sont ni bons ni mauvais : comme nous, ils sont capables de tendresse et de cruauté."
      ],
      cartes: [
        { titre: 'Le pouvoir par la ruse', texte: "Mike devient chef non par la force, mais en faisant peur avec des bidons. Chez les chimpanzés, le pouvoir est aussi une affaire de mise en scène.", visuel: 'casserole' },
        { titre: "L'enfance compte", texte: "Les enfants de mères attentives, comme Flo, deviennent des adultes plus sûrs d'eux. Gombe l'a montré sur plusieurs générations.", visuel: 'bougie' },
        { titre: 'Le meilleur et le pire', texte: "Tendresse, deuil, mais aussi meurtres de bébés : les chimpanzés nous ressemblent dans les deux sens.", visuel: 'balance' }
      ],
      frise: [
        { date: '1964', texte: "Mike devient le chef grâce aux bidons" },
        { date: '1975', texte: "Passion et Pom commencent à tuer des bébés du groupe" }
      ],
      retenir: "En suivant les mêmes familles pendant des décennies, Jane a montré que chaque chimpanzé a sa personnalité, que le pouvoir se gagne par la ruse et les alliances, et que l'éducation d'une mère marque ses enfants pour la vie.",
      recul: "Les chimpanzés de Gombe sont-ils représentatifs ? Pas tout à fait, disent d'autres primatologues. Le Suisse Christophe Boesch, qui a étudié pendant des décennies les chimpanzés de la forêt de Taï, en Côte d'Ivoire, y a vu des chasses très organisées, où chacun a un rôle, et des chimpanzés qui cassent des noix avec des pierres et des marteaux en bois, ce que ceux de Gombe ne font pas. Pour lui, et pour beaucoup aujourd'hui, chaque population a ses propres traditions, transmises par apprentissage : une sorte de culture. D'autres chercheurs rappellent aussi que les bananes distribuées à Gombe dans les années 1960 ont pu rendre les chimpanzés plus nerveux et plus agressifs. C'est pourquoi on compare maintenant des dizaines de sites à travers l'Afrique avant de dire « les chimpanzés font ceci ».",
      questions: [
        { type: 'choix', q: "Comment Mike est-il devenu le chef de son groupe ?", options: ["En tuant l'ancien chef", "En faisant un vacarme avec des bidons vides pour impressionner les autres", "Parce qu'il était le plus grand"], bonne: 1, expl: "Il a remplacé la force par la mise en scène. Le pouvoir chez les chimpanzés, c'est aussi l'intimidation." },
        { type: 'vf', q: "Chez les chimpanzés, le comportement de la mère influence la vie adulte de ses enfants.", vrai: true, expl: "Vrai. Les enfants de mères attentives comme Flo deviennent souvent des adultes plus sûrs d'eux." },
        { type: 'choix', q: "Selon le primatologue Christophe Boesch, que montrent les chimpanzés de Taï, en Côte d'Ivoire ?", options: ["Qu'ils sont tous identiques à ceux de Gombe", "Que chaque population a ses propres traditions, comme casser des noix avec des outils", "Qu'ils ne chassent jamais"], bonne: 1, expl: "On parle aujourd'hui de cultures chez les chimpanzés." }
      ],
      devinette: { type: 'vf', q: "Vrai ou faux : en 1975, des hommes armés ont enlevé des étudiants qui travaillaient avec Jane à Gombe.", vrai: true, expl: "Vrai. C'est l'épisode suivant." }
    },
    {
      titre: 'Les années noires',
      accroche: "Une épidémie chez les chimpanzés, des étudiants enlevés en pleine nuit, un mari qui meurt : Gombe traverse ses pires années.",
      video: null,
      persos: ['jane', 'hugo', 'derek'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Lake_Tanganyika_at_Gombe_Stream_National_Park.jpg/960px-Lake_Tanganyika_at_Gombe_Stream_National_Park.jpg', legende: "Le lac Tanganyika vu depuis Gombe. En face, à une cinquantaine de kilomètres, la côte du Congo. C'est par ce lac que les ravisseurs sont arrivés en 1975.", credit: 'fabulousfabs, CC BY 2.0' },
      contexte: [
        "La poliomyélite est une maladie causée par un virus, qui peut paralyser les jambes ou les bras. Elle touche les humains, mais aussi les chimpanzés. Un vaccin buvable existe depuis le début des années 1960.",
        "Gombe est au bord du lac Tanganyika, le deuxième lac le plus profond du monde. Sur l'autre rive se trouve le Zaïre, l'actuelle République démocratique du Congo, alors dirigé par le dictateur Mobutu.",
        "Contre Mobutu, de petits groupes de rebelles se cachent dans les montagnes. L'un d'eux est dirigé par Laurent-Désiré Kabila, qui renversera Mobutu bien plus tard, en 1997, et deviendra président.",
        "Dans les années 1970, Gombe est devenu un vrai centre de recherche : une vingtaine d'étudiants étrangers y travaillent, avec des assistants tanzaniens."
      ],
      histoire: [
        "1966. Une épidémie de polio venue des villages voisins frappe les chimpanzés. Plusieurs meurent, d'autres restent paralysés. Le vieux McGregor, les jambes mortes, se traîne sur les bras ; les autres l'évitent. Jane et Hugo cachent du vaccin dans des bananes pour protéger les survivants. Pour abréger les souffrances de McGregor, ils doivent se résoudre à l'abattre.",
        "Sa vie privée change aussi. Elle se sépare d'Hugo, que son métier de photographe appelle ailleurs, et ils divorcent en 1974. En 1975, elle épouse Derek Bryceson, directeur des parcs nationaux de Tanzanie, un homme qui marche avec une canne depuis qu'il a été blessé comme pilote pendant la Seconde Guerre mondiale.",
        "Dans la nuit du 19 mai 1975, une quarantaine d'hommes armés traversent le lac depuis le Zaïre et enlèvent quatre étudiants, trois Américains et un Néerlandais, pour réclamer une rançon et de la publicité pour leur rébellion. Tous sont relâchés vivants au bout de quelques semaines. Mais la plupart des chercheurs étrangers doivent partir. Ce sont les assistants tanzaniens qui continuent, seuls, à suivre les chimpanzés chaque jour. En 1980, Derek meurt d'un cancer. Jane se réfugie dans la forêt, auprès des chimpanzés."
      ],
      cartes: [
        { titre: 'La polio chez les singes', texte: "En 1966, une épidémie venue des humains paralyse des chimpanzés. Jane les vaccine avec des bananes.", visuel: 'goutte' },
        { titre: "L'enlèvement", texte: "En 1975, des rebelles venus du Zaïre enlèvent quatre étudiants. Tous rentrent vivants, mais Gombe ne sera plus jamais le même.", visuel: 'bateau' },
        { titre: 'Les assistants tanzaniens', texte: "Après 1975, ce sont eux qui maintiennent l'étude. Sans eux, il n'y aurait pas soixante ans de données sur Gombe.", visuel: 'carnet' }
      ],
      frise: [
        { date: '1966', texte: "Épidémie de polio chez les chimpanzés de Gombe" },
        { date: '1974', texte: "Divorce de Jane et Hugo" },
        { date: '19 mai 1975', texte: "Enlèvement de quatre étudiants à Gombe" },
        { date: 'Octobre 1980', texte: "Mort de Derek Bryceson" }
      ],
      retenir: "Entre l'épidémie de polio de 1966, l'enlèvement d'étudiants en 1975 et la mort de son second mari en 1980, Jane traverse des années très dures. L'étude de Gombe survit grâce aux assistants tanzaniens.",
      questions: [
        { type: 'choix', q: "Comment Jane a-t-elle vacciné les chimpanzés contre la polio ?", options: ["Avec des fléchettes", "En cachant le vaccin dans des bananes", "En les capturant"], bonne: 1, expl: "Le vaccin contre la polio se boit, il suffisait de le cacher dans de la nourriture." },
        { type: 'vf', q: "Après l'enlèvement de 1975, l'étude des chimpanzés de Gombe s'est arrêtée pendant des années.", vrai: false, expl: "Faux. Les assistants tanzaniens ont continué chaque jour, et c'est grâce à eux que l'étude dure depuis plus de soixante ans." },
        { type: 'choix', q: "D'où venaient les ravisseurs de 1975 ?", options: ["Du Kenya", "Du Zaïre, de l'autre côté du lac", "De Tanzanie"], bonne: 1, expl: "Des rebelles opposés au dictateur Mobutu, venus en bateau par le lac Tanganyika." }
      ],
      devinette: { type: 'choix', q: "Devine : combien y avait-il de chimpanzés en Afrique vers 1900, selon les estimations ?", options: ["Environ 20 000", "Peut-être un à deux millions", "Environ 50 millions"], bonne: 1, expl: "Peut-être un à deux millions. Aujourd'hui, c'est bien moins. C'est l'épisode suivant." }
    },
    {
      titre: 'Le jour où la chercheuse est devenue militante',
      accroche: "En 1986, Jane arrive à un congrès comme scientifique. Elle en repart militante, et ne s'arrêtera plus jamais.",
      video: null,
      persos: ['jane'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Jane_Goodall_%288349210416%29.jpg/960px-Jane_Goodall_%288349210416%29.jpg', legende: "Jane Goodall donne un discours à Londres, en 2012. À partir de 1986, elle passe sa vie sur les routes et les estrades.", credit: 'Peter Broster, CC BY 2.0' },
      contexte: [
        "Les chimpanzés vivent dans les forêts d'Afrique centrale et de l'Ouest. Au XXe siècle, ces forêts sont abattues pour le bois, les plantations et les champs d'une population qui grandit vite.",
        "La viande de brousse, c'est la viande d'animaux sauvages chassés dans la forêt. Les routes ouvertes par les entreprises de bois permettent aux chasseurs d'aller plus loin et de vendre la viande en ville. Les chimpanzés en font partie.",
        "À l'époque, des centaines de chimpanzés sont utilisés dans les laboratoires médicaux, surtout aux États-Unis, parce qu'ils sont proches de nous : on teste sur eux des vaccins contre l'hépatite ou des traitements contre le sida.",
        "Aujourd'hui, il resterait entre 170 000 et 300 000 chimpanzés. L'espèce est classée « en danger » par l'Union internationale pour la conservation de la nature, l'organisation qui tient la liste des espèces menacées."
      ],
      histoire: [
        "Novembre 1986, Chicago. Jane a organisé un grand congrès pour réunir tous ceux qui étudient les chimpanzés sauvages. Session après session, elle entend la même chose : partout, les forêts disparaissent, les chimpanzés sont chassés, capturés, vendus. Dans une salle, on parle des chimpanzés des laboratoires. Elle racontera : je suis arrivée en scientifique, je suis repartie en militante.",
        "En 1987, elle visite un laboratoire près de Washington, grâce à une vidéo tournée en cachette par des militants. Elle y voit de jeunes chimpanzés seuls, dans des cages à peine plus grandes qu'eux, qui se balancent sans fin. Elle pleure en sortant. Elle ne traite pourtant pas les chercheurs en ennemis : elle discute avec eux, et obtient des cages plus grandes et des chimpanzés regroupés.",
        "À 52 ans, elle quitte ses chères forêts de Gombe. Désormais, elle donnera des conférences dans le monde entier, rencontrera des ministres, des patrons, des écoliers. Elle tient jusqu'à 300 jours de voyage par an, avec une seule valise, et refuse les jours de repos."
      ],
      cartes: [
        { titre: 'Chicago, 1986', texte: "En découvrant que les chimpanzés disparaissent partout, Jane quitte la recherche pour la défense des animaux.", visuel: 'etoile' },
        { titre: 'Les menaces', texte: "Forêts abattues, viande de brousse, capture des bébés pour les vendre : les chimpanzés sont passés de peut-être deux millions à moins de 300 000.", visuel: 'chute' },
        { titre: 'Parler avec tout le monde', texte: "Jane ne crie pas sur les gens. Elle parle aux chercheurs des laboratoires comme aux patrons, et préfère convaincre que condamner.", visuel: 'bulle' }
      ],
      frise: [
        { date: '1977', texte: "Création de l'Institut Jane Goodall" },
        { date: 'Novembre 1986', texte: "Congrès de Chicago : Jane devient militante" },
        { date: '1987', texte: "Elle visite un laboratoire de chimpanzés près de Washington" },
        { date: '2015', texte: "Les États-Unis décident de ne plus utiliser de chimpanzés en recherche médicale" }
      ],
      retenir: "En 1986, en découvrant que les chimpanzés disparaissent partout en Afrique, Jane Goodall quitte la recherche pour consacrer le reste de sa vie à les défendre, en voyageant jusqu'à 300 jours par an.",
      recul: "Fallait-il utiliser des chimpanzés en médecine ? Les laboratoires et beaucoup de médecins répondaient oui : leur proximité avec nous a aidé à mettre au point le vaccin contre l'hépatite B, qui a sauvé des millions de vies. Les défenseurs des animaux, dont Jane, répondaient qu'on ne peut pas enfermer à vie des êtres si proches de nous, capables de souffrir de solitude et de dépression. En 2011, un rapport de l'Académie de médecine américaine a conclu que les chimpanzés n'étaient presque plus jamais indispensables à la recherche. En 2015, les instituts de santé américains ont mis fin à la recherche sur les chimpanzés, et les animaux restants partent peu à peu dans des sanctuaires. Le débat continue pour les autres singes, comme les macaques, encore très utilisés.",
      questions: [
        { type: 'choix', q: "Que s'est-il passé pour Jane au congrès de Chicago, en 1986 ?", options: ["Elle a reçu un prix Nobel", "Elle a compris que les chimpanzés disparaissaient partout et est devenue militante", "Elle a rencontré Louis Leakey"], bonne: 1, expl: "Elle est arrivée en scientifique et repartie en militante." },
        { type: 'vf', q: "Les États-Unis utilisent toujours des chimpanzés dans la recherche médicale.", vrai: false, expl: "Faux. Ils y ont mis fin en 2015, et les chimpanzés partent dans des sanctuaires." },
        { type: 'choix', q: "Qu'est-ce que la « viande de brousse » ?", options: ["Une viande d'élevage", "La viande d'animaux sauvages chassés dans la forêt", "Une viande végétale"], bonne: 1, expl: "Les routes des entreprises de bois ont permis aux chasseurs d'aller plus loin. Les chimpanzés en sont victimes." }
      ],
      devinette: { type: 'vf', q: "Vrai ou faux : en survolant Gombe au début des années 1990, Jane a découvert que la forêt autour du parc avait presque entièrement disparu.", vrai: true, expl: "Vrai. Gombe était devenue une île de forêt au milieu de collines nues. C'est l'épisode suivant." }
    },
    {
      titre: "L'île de forêt",
      accroche: "Vue du ciel, Gombe n'est plus qu'une petite île verte. Pour sauver les chimpanzés, Jane comprend qu'il faut d'abord aider les gens.",
      video: null,
      persos: ['jane'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Jane_Goodall_at_RS_Hungary.JPG/960px-Jane_Goodall_at_RS_Hungary.JPG', legende: "Jane Goodall avec des jeunes bénévoles du programme Racines et Pousses, en Hongrie, en 2009.", credit: 'Csigabi, CC BY-SA 3.0' },
      contexte: [
        "Autour de Gombe, la population des villages a beaucoup augmenté depuis les années 1960, avec l'arrivée de réfugiés des pays voisins en guerre, le Burundi et le Congo.",
        "Pour cultiver et pour cuisiner, il faut des champs et du bois de chauffage. Les familles coupent donc les arbres sur les collines, ce qui fait aussi glisser la terre vers le lac à chaque grosse pluie.",
        "Pendant longtemps, protéger la nature, c'était tracer une frontière autour d'un parc et en interdire l'entrée aux habitants, souvent sans leur demander leur avis. On appelle ça parfois la « conservation forteresse ».",
        "Le microcrédit, c'est un tout petit prêt, de quelques dizaines d'euros, accordé à des gens trop pauvres pour qu'une banque leur prête, souvent des femmes, pour lancer une petite activité."
      ],
      histoire: [
        "Début des années 1990. Jane survole Gombe en petit avion. Quand elle est arrivée en 1960, la forêt s'étendait à perte de vue le long du lac. Maintenant, le parc est une petite île verte, entourée de collines pelées. Les chimpanzés de Gombe, une centaine, sont piégés : ils ne peuvent plus rencontrer d'autres groupes.",
        "Elle comprend qu'interdire ne suffira pas. Les villageois ne sont pas des ennemis, ils sont pauvres. En 1994, son institut lance un programme avec eux : planter des arbres fruitiers, mieux cultiver sans brûler, prêter de petites sommes aux femmes, construire des puits, aider les filles à rester à l'école. Ce sont les villages qui décident eux-mêmes quelles terres ils laissent repousser.",
        "En 1991, déjà, douze lycéens de Dar es Salaam, la grande ville de Tanzanie, étaient venus sur sa véranda pour parler de ce qu'ils pouvaient faire. C'est le début de Racines et Pousses, en anglais « Roots & Shoots » : des groupes de jeunes qui mènent leurs propres projets pour les animaux, les gens et l'environnement. Il en existe aujourd'hui dans des dizaines de pays."
      ],
      cartes: [
        { titre: 'Une île verte', texte: "Autour de Gombe, les arbres ont été coupés. Les chimpanzés du parc sont isolés des autres groupes.", visuel: 'ruines' },
        { titre: "Aider d'abord les gens", texte: "Pour Jane, on ne peut pas protéger la forêt contre ceux qui y vivent. Il faut améliorer leur vie pour qu'ils aient intérêt à la garder.", visuel: 'tirelire' },
        { titre: 'Racines et Pousses', texte: "Né sur sa véranda avec douze lycéens, ce mouvement de jeunes existe aujourd'hui dans des dizaines de pays.", visuel: 'etoile' }
      ],
      frise: [
        { date: '1991', texte: "Naissance de Racines et Pousses, à Dar es Salaam" },
        { date: '1994', texte: "Programme avec les villages autour de Gombe" },
        { date: '2002', texte: "Jane devient messagère de la paix de l'ONU" }
      ],
      retenir: "En découvrant que Gombe était devenue une île de forêt, Jane a compris que pour sauver les chimpanzés, il fallait d'abord aider les villages voisins à mieux vivre. Elle a aussi lancé un mouvement mondial de jeunes, Racines et Pousses.",
      recul: "Est-ce que ça marche ? Des images satellites de la NASA montrent qu'autour de Gombe, entre 2005 et 2014, des milliers d'hectares d'arbres ont repoussé là où les villages avaient décidé de protéger des terres. Mais des chercheurs rappellent que les résultats restent fragiles : la population continue d'augmenter, et les couloirs de forêt qui devaient relier Gombe aux autres groupes de chimpanzés sont loin d'être reconstitués. Plus largement, l'approche de Jane, travailler avec les habitants plutôt que contre eux, est aujourd'hui défendue par la plupart des spécialistes, contre la vieille « conservation forteresse » qui expulsait parfois des villages entiers pour créer des parcs.",
      questions: [
        { type: 'choix', q: "Qu'a vu Jane en survolant Gombe au début des années 1990 ?", options: ["Une forêt intacte", "Une petite île de forêt au milieu de collines déboisées", "Un lac asséché"], bonne: 1, expl: "Les villages autour avaient coupé les arbres pour cultiver et se chauffer." },
        { type: 'vf', q: "Pour protéger Gombe, Jane a choisi d'interdire l'entrée de la forêt aux villageois.", vrai: false, expl: "Faux. Elle a travaillé avec eux : arbres fruitiers, puits, petits prêts, école des filles." },
        { type: 'choix', q: "Qu'est-ce que Racines et Pousses ?", options: ["Une marque de jardinage", "Un mouvement de jeunes qui mènent leurs projets pour les animaux et l'environnement", "Un livre de Jane"], bonne: 1, expl: "Il est né en 1991 avec douze lycéens de Dar es Salaam." }
      ],
      devinette: { type: 'choix', q: "Devine : quel compagnon Jane Goodall emportait-elle dans tous ses voyages ?", options: ["Un chien", "Un singe en peluche", "Un perroquet"], bonne: 1, expl: "Un singe en peluche nommé Mr H. C'est le dernier épisode de la semaine." }
    },
    {
      titre: 'Mr H et le message de Jane',
      accroche: "Jusqu'à 91 ans, une vieille dame aux cheveux blancs voyage avec un singe en peluche, et répète partout qu'il n'est pas trop tard.",
      video: null,
      persos: ['jane'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Jane_Goodall_HK.jpg/960px-Jane_Goodall_HK.jpg', legende: "Jane Goodall et Mr H, son singe en peluche, à Hong Kong, en 2006.", credit: 'Jeekc, CC BY 2.5' },
      contexte: [
        "Jane Goodall a reçu des dizaines de distinctions. En 2004, la reine d'Angleterre l'a faite « Dame », l'équivalent féminin de « Sir », un des plus hauts honneurs britanniques.",
        "Son institut existe aujourd'hui dans une vingtaine de pays. Il gère notamment des sanctuaires pour des chimpanzés orphelins, dont les mères ont été tuées pour leur viande.",
        "L'étude de Gombe continue : en 2025, elle a fêté ses 65 ans. On y suit désormais les arrière-arrière-petits-enfants des chimpanzés que Jane a connus.",
        "Le chimpanzé de Jane, Jubilee, le cadeau de son premier anniversaire, est resté dans la maison familiale de Bournemouth, au bord de la mer en Angleterre, où elle revenait se reposer."
      ],
      histoire: [
        "Mr H est un singe en peluche que lui a offert Gary Haun, un ancien soldat américain devenu aveugle à 21 ans, qui s'est lancé dans la magie et fait des spectacles. Il croyait offrir un chimpanzé ; Jane lui a fait remarquer, en riant, que sa peluche avait une queue, donc que c'était un singe. Peu importe, a répondu Gary : emporte-le partout, et je serai avec toi. Mr H a visité plus de 60 pays. Dans ses conférences, Jane invite le public à le toucher. Elle commence souvent par imiter le cri des chimpanzés.",
        "À ceux qui lui disent que c'est fichu, elle répond qu'elle a des raisons d'espérer : l'énergie des jeunes, la capacité de la nature à repousser, l'intelligence humaine, et la force de ceux qui ne renoncent pas. Mais l'espoir, dit-elle, n'est pas un vœu pieux : il faut agir. Chaque jour, chacun a un impact sur le monde, à lui de choisir lequel.",
        "Le 1er octobre 2025, Jane Goodall meurt pendant une tournée de conférences en Californie, de mort naturelle, à 91 ans. Elle avait encore des dates prévues. Dans le monde entier, des écoliers, des chercheurs et des gardes forestiers africains lui rendent hommage. À Gombe, les chimpanzés continuent de pêcher des termites avec des brindilles."
      ],
      cartes: [
        { titre: 'Mr H', texte: "Un singe en peluche offert par un magicien aveugle. Il a accompagné Jane dans plus de 60 pays.", visuel: 'bulle' },
        { titre: "L'espoir actif", texte: "Pour Jane, l'espoir n'est pas d'attendre que ça s'arrange, mais d'agir à son échelle, chaque jour.", visuel: 'bougie' },
        { titre: "Ce qu'elle laisse", texte: "65 ans d'étude à Gombe, un institut, des sanctuaires, des milliers de groupes de jeunes, et une autre idée de ce qu'est un animal.", visuel: 'livre' }
      ],
      frise: [
        { date: '2004', texte: "Jane est faite « Dame » par la reine d'Angleterre" },
        { date: '1er octobre 2025', texte: "Mort de Jane Goodall en Californie, à 91 ans" },
        { date: "Aujourd'hui", texte: "L'étude de Gombe continue, plus de 65 ans après son arrivée" }
      ],
      retenir: "Jusqu'à sa mort à 91 ans, en 2025, Jane Goodall a parcouru le monde avec Mr H pour défendre les animaux et les forêts, avec un message : l'espoir, à condition d'agir.",
      recul: "Jane Goodall était-elle au-dessus des critiques ? Pas tout à fait. Elle a été longtemps marraine de Population Matters, une association britannique qui veut freiner la croissance de la population mondiale. Des chercheurs et des militants lui ont reproché de faire porter le problème aux pays pauvres, où les familles sont plus grandes, alors qu'un Européen ou un Américain consomme bien plus de ressources qu'un paysan tanzanien. Elle répondait que la consommation des pays riches était aussi un problème, et que l'éducation des filles fait baisser naturellement le nombre d'enfants. D'autres ont trouvé son message d'espoir trop rassurant face à l'ampleur de la crise. Sur l'essentiel, en revanche, elle a gagné : le primatologue Frans de Waal a montré que refuser par principe toute émotion aux animaux était une erreur, et l'étude de leur personnalité est devenue une science à part entière.",
      questions: [
        { type: 'choix', q: "Qui était Mr H ?", options: ["Le chimpanzé préféré de Jane", "Un singe en peluche qui l'accompagnait dans ses voyages", "Son assistant"], bonne: 1, expl: "Il lui avait été offert par Gary Haun, un magicien devenu aveugle." },
        { type: 'vf', q: "Pour Jane Goodall, l'espoir consiste à attendre que les choses s'améliorent.", vrai: false, expl: "Faux. Pour elle, l'espoir va avec l'action : chacun a un impact chaque jour, à lui de choisir lequel." },
        { type: 'choix', q: "Que lui ont reproché certains critiques ?", options: ["De ne jamais voyager", "De faire porter le problème de la population aux pays pauvres", "D'avoir inventé ses observations"], bonne: 1, expl: "Elle répondait que la consommation des pays riches posait aussi problème, et que l'éducation des filles réduit naturellement les naissances." }
      ],
      devinette: { type: 'choix', q: "Devine : quel animal vit en colonie avec une seule reine, comme les abeilles, alors que c'est un mammifère ?", options: ["Le castor", "Le rat-taupe nu", "La loutre"], bonne: 1, expl: "Le rat-taupe nu, rose, presque aveugle, et l'un des animaux les plus étranges du monde. C'est l'épisode spécial suivant." }
    }
  ]
});
