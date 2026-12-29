// Semaine 4 : Zheng Yi Sao, la reine des pirates de la mer de Chine.
window.SEMAINES = window.SEMAINES || [];
window.SEMAINES.push({
  id: 'pirates',
  titre: 'La reine des pirates',
  sousTitre: "Zheng Yi Sao, de la maison close flottante à la tête de la plus grande flotte pirate de l'histoire",
  rappel: 'Qui sont les personnages ?',
  titreHistoire: 'Sur la flotte au drapeau rouge',
  fil: "L'histoire de Zheng Yi Sao",
  resumeFrise: "D'un bateau de Canton à la reddition la plus rentable de l'histoire, en un coup d'œil.",
  famille: "Tous ces personnages ont existé. Mais les sources sont rares, surtout sur sa jeunesse : quand on ne sait pas, on te le dit.",
  personnages: [
    { id: 'zys', nom: 'Zheng Yi Sao', qui: 'la cheffe', role: "Née vers 1775 près de Canton, dans le sud de la Chine. Son nom veut dire « la femme de Zheng Yi ». On ne connaît pas avec certitude son nom de naissance, peut-être Shi Yang.", peau: '#EBC9A4', cheveux: '#1A1412', coupe: 'chignon', fond: '#F5A38C' },
    { id: 'zhengyi', nom: 'Zheng Yi', qui: 'le pirate', role: "Issu d'une vieille famille de pirates cantonais. Il épouse Zheng Yi Sao en 1801 et fédère les pirates de la côte.", peau: '#DDB48E', cheveux: '#1A1412', coupe: 'court', moustache: true, fond: '#9EC5F0' },
    { id: 'zhangbao', nom: 'Zhang Bao', qui: 'le fils adoptif', role: "Fils de pêcheur enlevé par les pirates à 15 ans, adopté par Zheng Yi. Il deviendra le bras droit de Zheng Yi Sao, puis son mari.", peau: '#E4BE98', cheveux: '#1A1412', coupe: 'court', fond: '#8FD7B9' },
    { id: 'glasspoole', nom: 'Richard', qui: "l'otage anglais", role: "Richard Glasspoole, officier de la Compagnie anglaise des Indes orientales, capturé par les pirates en 1809. Son récit est une de nos rares sources directes.", peau: '#F3D3B8', cheveux: '#A0703F', coupe: 'court', fond: '#C9B8F2' }
  ],
  jours: [
    {
      titre: 'Les bateaux-fleurs de Canton',
      accroche: "Une jeune femme des bateaux de plaisir épouse un chef pirate. Elle pose ses conditions.",
      video: null,
      persos: ['zys', 'zhengyi'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Canton_flower_boat.jpg/960px-Canton_flower_boat.jpg', legende: "Un « bateau-fleur » de Canton, gravure du XIXe siècle. Ces bateaux richement décorés servaient de salons flottants, de restaurants et de maisons closes.", credit: 'G. Schlegel, domaine public' },
      contexte: [
        "Vers 1800, la Chine est l'empire le plus peuplé du monde, environ 300 millions d'habitants, gouverné par la dynastie Qing depuis Pékin.",
        "Les Européens veulent son thé, sa soie et sa porcelaine. L'empereur ne les autorise à commercer que dans un seul port, Canton, au sud. Des milliers de navires chargés d'argent et de marchandises passent donc par la même côte : un paradis pour les pirates.",
        "Sur la rivière des Perles, à Canton, vivent des milliers de familles qui naissent, travaillent et meurent sur des bateaux. Méprisées par les gens de la terre ferme, elles fournissent une bonne partie des pirates.",
        "Les « bateaux-fleurs » sont des salons flottants où des femmes chantent, servent à boire, et souvent se prostituent. C'est là, selon une seule source tardive, que Zheng Yi Sao aurait commencé."
      ],
      histoire: [
        "Canton, vers 1800. Une jeune femme d'environ 25 ans travaille sur un bateau-fleur de la rivière des Perles. On ne sait presque rien d'elle avant ce moment : ni sa famille, ni son vrai nom avec certitude.",
        "En 1801, elle épouse Zheng Yi, chef d'une famille de pirates célèbre sur toute la côte. Une légende, impossible à vérifier, dit qu'elle aurait exigé une part du butin et une part du commandement avant d'accepter.",
        "Ce qui est sûr, c'est qu'elle ne reste pas à terre. Elle vit sur les jonques de son mari, participe aux décisions, et apprend comment on tient des milliers d'hommes qui ne respectent que la force."
      ],
      cartes: [
        { titre: 'Un seul port pour l\'Europe', texte: "Tout le commerce avec les Européens passe par Canton. Les navires chargés y défilent : une cible idéale.", visuel: 'bateau' },
        { titre: 'Le peuple des bateaux', texte: "Des familles entières vivent sur l'eau, mal vues par les gens de la terre. Pour beaucoup de leurs fils, la piraterie est un métier comme un autre.", visuel: 'goutte' },
        { titre: 'Un mariage d\'affaires', texte: "Le mariage avec Zheng Yi fait d'elle une associée, pas une simple épouse. Elle commande déjà à ses côtés.", visuel: 'balance' }
      ],
      frise: [
        { date: '1757', texte: "La Chine limite le commerce européen au seul port de Canton" },
        { date: 'Vers 1775', texte: "Naissance de Zheng Yi Sao, près de Canton" },
        { date: '1801', texte: "Elle épouse le pirate Zheng Yi" }
      ],
      retenir: "Vers 1800, la côte du sud de la Chine, où passe tout le commerce avec l'Europe, est un repaire de pirates. Une ancienne femme des bateaux de Canton épouse l'un de leurs chefs.",
      questions: [
        { type: 'choix', q: "Pourquoi la côte autour de Canton attirait-elle tant les pirates vers 1800 ?", options: ["Tout le commerce avec les Européens devait passer par ce port", "Il n'y avait pas de marine chinoise", "C'était une île déserte"], bonne: 0, expl: "L'empereur n'autorisait les Européens à commercer qu'à Canton : les navires chargés passaient tous par là." },
        { type: 'vf', q: "On connaît avec certitude le nom de naissance de Zheng Yi Sao.", vrai: false, expl: "Légende. Son nom veut simplement dire « la femme de Zheng Yi ». On propose Shi Yang, sans certitude." },
        { type: 'choix', q: "Qu'étaient les « bateaux-fleurs » de Canton ?", options: ["Des bateaux qui transportaient des fleurs", "Des salons flottants, restaurants et maisons closes", "Des navires de guerre décorés"], bonne: 1, expl: "Des bateaux richement décorés où l'on venait boire, écouter de la musique, et souvent payer des femmes." }
      ],
      devinette: { type: 'choix', q: "Devine : pour quel pays voisin beaucoup de pirates chinois ont-ils travaillé comme mercenaires avant 1800 ?", options: ["Le Japon", "Le Vietnam", "La Corée"], bonne: 1, expl: "Le Vietnam, où des rebelles leur donnaient des titres d'officiers de marine pour se battre à leurs côtés. C'est l'épisode suivant." }
    },
    {
      titre: 'Une armée sur la mer',
      accroche: "Des pirates formés à la guerre au Vietnam rentrent au pays. Zheng Yi les réunit sous six drapeaux.",
      video: null,
      persos: ['zhengyi', 'zys', 'zhangbao'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Chinese_School_-_A_Trading_Junk_-_BHC1182_-_Royal_Museums_Greenwich.jpg/960px-Chinese_School_-_A_Trading_Junk_-_BHC1182_-_Royal_Museums_Greenwich.jpg', legende: "Une jonque, peinture chinoise du XIXe siècle. Les pirates utilisaient les mêmes navires que les marchands, armés de canons.", credit: 'Royal Museums Greenwich, domaine public' },
      contexte: [
        "De 1771 à 1802, le Vietnam est déchiré par la révolte des Tây Sơn, trois frères qui renversent les anciens seigneurs. À court de marins, ils engagent des pirates chinois, leur donnent des titres d'officiers et des navires.",
        "En 1802, les Tây Sơn sont battus. Les pirates perdent leur employeur et leur base. Ils rentrent sur la côte chinoise avec une expérience de vraie guerre navale.",
        "En 1805, sept chefs pirates signent un accord pour ne plus se battre entre eux et se partager la mer. Ils forment six flottes reconnaissables à la couleur de leur drapeau : rouge, noir, blanc, vert, bleu et jaune.",
        "La flotte du Drapeau rouge, celle de Zheng Yi, est la plus puissante. Au total, la confédération réunit entre 40 000 et 70 000 pirates selon les estimations : plus que bien des marines nationales de l'époque."
      ],
      histoire: [
        "1802. Zheng Yi et ses cousins reviennent du Vietnam, où ils ont combattu pour les Tây Sơn. L'un de ses cousins y a été exécuté par les vainqueurs. La famille est sans maître, mais aguerrie.",
        "Zheng Yi Sao est à ses côtés quand il négocie avec les autres chefs. Un fils de pêcheur, Zhang Bao, enlevé à 15 ans lors d'une attaque, grandit sur leur jonque. Zheng Yi l'adopte, et selon l'historienne Dian Murray, en fait aussi son amant, ce qui n'avait rien d'exceptionnel chez les pirates.",
        "En 1805, l'accord est signé. Les villages côtiers, les marchands de sel, les pêcheurs : tout le monde doit désormais payer les pirates ou risquer de tout perdre."
      ],
      cartes: [
        { titre: 'Des mercenaires', texte: "Avant d'être des bandits, beaucoup de ces pirates ont été des marins de guerre au service d'un pays voisin. Ils savent manœuvrer en escadre.", visuel: 'etoile' },
        { titre: 'Six drapeaux', texte: "Rouge, noir, blanc, vert, bleu, jaune : chaque flotte a sa couleur, son chef et son territoire. Une organisation plus qu'une bande.", visuel: 'tiers' },
        { titre: 'Une famille élargie', texte: "Chez les pirates, on adopte des fils pour en faire des héritiers. Zhang Bao, enfant enlevé, finira au sommet de la flotte.", visuel: 'bulle' }
      ],
      frise: [
        { date: '1771', texte: "Début de la révolte des Tây Sơn au Vietnam" },
        { date: '1802', texte: "Défaite des Tây Sơn, retour des pirates en Chine" },
        { date: '1805', texte: "Accord entre les chefs pirates, six flottes de couleur" }
      ],
      retenir: "Les pirates de Zheng Yi ne sont pas une bande : ce sont d'anciens mercenaires, réunis en une confédération de six flottes qui contrôle la côte.",
      questions: [
        { type: 'choix', q: "Où beaucoup de pirates chinois avaient-ils appris la guerre navale ?", options: ["Au Vietnam, au service des rebelles Tây Sơn", "Dans la marine anglaise", "Au Japon"], bonne: 0, expl: "Les Tây Sơn les engageaient comme officiers. Quand ils ont perdu, en 1802, les pirates sont rentrés en Chine." },
        { type: 'vf', q: "La confédération pirate était organisée en flottes reconnaissables à la couleur de leur drapeau.", vrai: true, expl: "Vrai. Rouge, noir, blanc, vert, bleu et jaune. Le Drapeau rouge de Zheng Yi était la plus grande." },
        { type: 'choix', q: "Qui était Zhang Bao au départ ?", options: ["Un général chinois", "Un fils de pêcheur enlevé par les pirates à 15 ans", "Le frère de Zheng Yi Sao"], bonne: 1, expl: "Enlevé lors d'une attaque, il a été adopté par Zheng Yi et a gravi tous les échelons." }
      ],
      devinette: { type: 'choix', q: "Devine : en 1807, quand Zheng Yi meurt, qui prend la tête de la flotte du Drapeau rouge ?", options: ["Son frère", "Sa veuve", "Le gouverneur de Canton"], bonne: 1, expl: "Sa veuve, Zheng Yi Sao. C'est l'épisode suivant." }
    },
    {
      titre: 'La veuve prend la barre',
      accroche: "Le chef meurt dans une tempête. Sa veuve a quelques semaines pour s'imposer à 20 000 hommes.",
      video: null,
      persos: ['zys', 'zhangbao'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/1/19/%E9%84%AD%E4%B8%80%E5%AB%82.jpg', legende: "Zheng Yi Sao imaginée par un graveur anglais en 1836. Il ne l'a jamais vue : aucun portrait d'elle fait de son vivant ne nous est parvenu.", credit: 'Auteur inconnu, domaine public' },
      contexte: [
        "Dans la Chine des Qing, une femme n'hérite pas du pouvoir de son mari. Elle n'a ni droit de commander, ni place dans l'administration.",
        "Mais chez les gens des bateaux, les femmes travaillent, naviguent et vivent à bord. Certaines combattent. Une femme à la tête d'un navire n'est pas impensable.",
        "Pour tenir une flotte, il faut deux choses : la loyauté des capitaines, qui peuvent partir avec leurs jonques, et l'argent pour les payer.",
        "Pour comparer : imagine une PME de 20 000 salariés armés, où chaque chef d'équipe peut partir avec son équipe et ses machines du jour au lendemain."
      ],
      histoire: [
        "Novembre 1807. Zheng Yi meurt au large du Vietnam, emporté par une tempête selon la plupart des récits. La confédération pourrait éclater : chaque chef rêve de prendre la place.",
        "Zheng Yi Sao agit vite. Elle s'appuie sur la famille de son mari pour garder les autres flottes dans l'alliance, et confie le commandement quotidien du Drapeau rouge à Zhang Bao, le fils adoptif, très aimé des hommes. Elle garde la direction générale et les finances.",
        "Le duo fonctionne. Zhang Bao devient aussi son amant ; ils se marieront plus tard. Les autres chefs grincent des dents, mais personne n'ose la défier ouvertement : sous sa direction, la flotte devient plus riche et plus disciplinée que jamais."
      ],
      cartes: [
        { titre: 'Un coup politique', texte: "Elle ne prend pas le pouvoir par l'épée, mais par les alliances : la famille de Zheng Yi, puis Zhang Bao, que les hommes respectent.", visuel: 'balance' },
        { titre: 'Le duo', texte: "Elle décide, il commande au combat. Un partage des rôles qui rassure des pirates peu habitués à obéir à une femme.", visuel: 'tiers' },
        { titre: 'Sans portrait', texte: "Toutes les images d'elle ont été inventées après coup, souvent par des Occidentaux. On ne sait même pas à quoi elle ressemblait.", visuel: 'silence' }
      ],
      frise: [
        { date: 'Novembre 1807', texte: "Mort de Zheng Yi dans une tempête" },
        { date: 'Fin 1807', texte: "Zheng Yi Sao prend la tête du Drapeau rouge, avec Zhang Bao" }
      ],
      retenir: "À la mort de son mari, Zheng Yi Sao prend la tête de sa flotte en s'appuyant sur des alliances, notamment avec Zhang Bao, qui commande au combat.",
      questions: [
        { type: 'choix', q: "Comment Zheng Yi Sao garde-t-elle le pouvoir après la mort de son mari ?", options: ["En tuant tous ses rivaux", "Par des alliances, en confiant le commandement au combat à Zhang Bao", "Grâce à l'aide de l'empereur"], bonne: 1, expl: "Elle garde la direction et l'argent, Zhang Bao, respecté des hommes, commande au quotidien." },
        { type: 'vf', q: "Il existe un portrait de Zheng Yi Sao peint de son vivant.", vrai: false, expl: "Légende. Toutes les images connues ont été imaginées après sa mort, souvent par des graveurs européens." },
        { type: 'choix', q: "Pourquoi une femme à la tête de pirates était-elle moins impensable chez les gens des bateaux qu'à terre ?", options: ["Parce que les femmes y vivaient, travaillaient et naviguaient à bord", "Parce que la loi chinoise le prévoyait", "Parce qu'il n'y avait pas d'hommes"], bonne: 0, expl: "Sur l'eau, les femmes partageaient le travail et parfois les combats. À terre, la loi les excluait du pouvoir." }
      ],
      devinette: { type: 'vf', q: "Vrai ou faux : dans la flotte de Zheng Yi Sao, un pirate qui violait une prisonnière risquait la mort.", vrai: true, expl: "Vrai. Le code de la flotte était d'une sévérité rare. C'est l'épisode suivant." }
    },
    {
      titre: 'Le code',
      accroche: "Des règles écrites, des reçus, des impôts : la flotte fonctionne comme un État.",
      video: null,
      persos: ['zys', 'zhangbao'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/3/38/%E5%BC%B5%E4%BF%9D%E4%BB%94.jpg', legende: "Zhang Bao, gravure tirée d'un livre chinois de 1830 sur la fin des pirates. C'est l'une des principales sources sur la flotte.", credit: 'Yuan Yonglun, domaine public' },
      contexte: [
        "Les pirates ne vivent pas seulement de l'abordage. Ils vendent de la « protection » : un marchand ou un village paie, reçoit un reçu officiel de la flotte, et on le laisse tranquille. Celui qui refuse est pillé.",
        "C'est un racket, mais organisé comme un impôt, avec des bureaux à terre et des tarifs. Même les bateaux de sel de l'empereur finissent par payer.",
        "Pour faire respecter l'ordre parmi des dizaines de milliers d'hommes, la flotte du Drapeau rouge a un code écrit. On ne sait pas avec certitude qui l'a rédigé : Zhang Bao selon le livre chinois de 1830, Zheng Yi Sao selon beaucoup de récits plus récents.",
        "Pour comparer : c'est un peu la mafia d'une ville, mais à l'échelle d'une province, avec sa propre armée."
      ],
      histoire: [
        "1808. Le code est affiché sur les jonques. Désobéir à un ordre : la mort. Garder pour soi une part du butin : la mort. Tout ce qui est pris doit être enregistré ; celui qui l'a pris garde deux parts sur dix, le reste va au trésor commun.",
        "Les prisonnières ne doivent pas être violées, sous peine de mort. Un déserteur qui revient a les oreilles coupées. Et les paysans qui vendent des vivres à la flotte doivent être payés au juste prix, pour garder leur soutien.",
        "Le code n'est pas tendre pour les femmes capturées pour autant : beaucoup sont vendues contre rançon ou prises comme épouses. Mais il rend la flotte efficace, et Zheng Yi Sao riche : sous sa direction, le Drapeau rouge contrôle une bonne partie des côtes de la province de Canton."
      ],
      cartes: [
        { titre: 'Une comptabilité', texte: "Tout butin est noté. Deux parts pour le pirate, huit pour la caisse commune. La piraterie devient une entreprise.", visuel: 'tirelire' },
        { titre: 'Le racket organisé', texte: "Payer, c'est recevoir un reçu de la flotte et naviguer en paix. Refuser, c'est être pillé. Un impôt parallèle à celui de l'empereur.", visuel: 'ticket' },
        { titre: 'La discipline', texte: "Désobéissance et vol puni de mort, viol des prisonnières aussi. Une sévérité qui fait de la flotte la plus redoutable de la mer de Chine.", visuel: 'cadenas' }
      ],
      frise: [
        { date: '1808', texte: "Le code du Drapeau rouge est appliqué sur les jonques" },
        { date: '1830', texte: "Yuan Yonglun publie à Canton le récit de la fin des pirates" }
      ],
      retenir: "La flotte de Zheng Yi Sao fonctionne comme un État : un code écrit, une caisse commune, et un impôt de protection imposé aux marchands et aux villages.",
      recul: "Qui conteste quoi ? Le texte du code nous vient surtout d'un livre chinois de 1830, écrit par Yuan Yonglun, un lettré de Canton, et traduit en anglais en 1831. Il attribue le code à Zhang Bao, pas à Zheng Yi Sao. Les récits occidentaux plus récents, et la nouvelle de l'écrivain argentin Borges en 1935, en ont fait l'œuvre de la « veuve Ching ». L'historienne américaine Dian Murray, spécialiste de ces pirates, rappelle qu'on ne peut pas trancher, et que l'image d'une flotte presque respectueuse des femmes est embellie : les prises d'otages et les mariages forcés étaient fréquents.",
      questions: [
        { type: 'choix', q: "Que devenait le butin dans la flotte du Drapeau rouge ?", options: ["Chacun gardait ce qu'il prenait", "Tout était enregistré : deux parts pour le pirate, huit pour la caisse commune", "Tout allait à Zheng Yi Sao personnellement"], bonne: 1, expl: "Une vraie comptabilité, qui finançait la flotte et payait les fournisseurs à terre." },
        { type: 'vf', q: "On sait avec certitude que Zheng Yi Sao a rédigé elle-même le code de la flotte.", vrai: false, expl: "Légende. Le principal texte chinois l'attribue à Zhang Bao. L'attribution à Zheng Yi Sao vient surtout de récits plus tardifs." },
        { type: 'choix', q: "Qu'était la « protection » vendue par les pirates ?", options: ["Une assurance contre les tempêtes", "Un racket : payer pour ne pas être pillé, avec un reçu de la flotte", "Une escorte militaire de l'empereur"], bonne: 1, expl: "Un impôt parallèle : les marchands et villages qui payaient naviguaient en paix." }
      ],
      devinette: { type: 'choix', q: "Devine : en 1809, combien de temps un officier anglais capturé par les pirates de Zheng Yi Sao est-il resté prisonnier ?", options: ["Trois jours", "Environ onze semaines", "Dix ans"], bonne: 1, expl: "Environ onze semaines, jusqu'au paiement de sa rançon. Son récit est une mine d'or pour les historiens. C'est l'épisode suivant." }
    },
    {
      titre: "L'otage anglais",
      accroche: "Un officier anglais monte dans une chaloupe pour aller chercher un pilote. Il passe onze semaines chez les pirates.",
      video: null,
      persos: ['glasspoole', 'zys', 'zhangbao'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/d/dd/CantonFactories1780.jpeg', legende: "Les comptoirs étrangers de Canton vers 1780, avec les drapeaux des pays européens. C'est là que la Compagnie anglaise des Indes orientales achetait son thé.", credit: 'Auteur inconnu, domaine public' },
      contexte: [
        "La Compagnie anglaise des Indes orientales est une entreprise privée avec sa propre armée. Elle achète chaque année des tonnes de thé à Canton pour les Anglais, grands buveurs de thé.",
        "Pour payer ce thé sans vider ses caisses d'argent, elle commence à vendre de l'opium aux Chinois, en contrebande. Ce trafic mènera aux guerres de l'opium, trente ans plus tard.",
        "Les pirates prennent rarement les gros navires européens, bien armés. Mais un Européen capturé vaut une belle rançon.",
        "Les récits de prisonniers sont précieux : les pirates eux-mêmes n'ont presque rien écrit."
      ],
      histoire: [
        "Septembre 1809. Richard Glasspoole, officier du navire Marquis of Ely, part en chaloupe avec sept marins chercher un pilote près de Macao. Le brouillard tombe, la chaloupe se perd, et les pirates du Drapeau rouge les capturent.",
        "Pendant onze semaines, il vit à bord. Il voit les pirates attaquer des villages qui ont refusé de payer, et décrit leur discipline, leurs prières avant le combat, leurs femmes qui manient les armes. Il note qu'on leur promet une récompense pour chaque tête de soldat impérial rapportée.",
        "En décembre, la Compagnie paie sa rançon, en argent, en poudre et en opium selon son récit. Il rentre en Angleterre et publie plus tard son témoignage. Il ne parle presque pas de Zheng Yi Sao : il ne l'a peut-être jamais vue de près."
      ],
      cartes: [
        { titre: 'Un témoin rare', texte: "Glasspoole est l'un des seuls à avoir vécu parmi les pirates et à l'avoir raconté. Les historiens le lisent encore de près.", visuel: 'carnet' },
        { titre: 'Le thé et l\'opium', texte: "Les Anglais achètent le thé chinois et, pour le payer, vendent de l'opium en contrebande. Une bombe à retardement.", visuel: 'balance' },
        { titre: 'La rançon', texte: "Un Européen vaut cher. La Compagnie paie pour récupérer ses hommes, ce qui encourage aussi les enlèvements suivants.", visuel: 'tirelire' }
      ],
      frise: [
        { date: 'Septembre 1809', texte: "Capture de Richard Glasspoole" },
        { date: 'Décembre 1809', texte: "Libéré contre rançon" }
      ],
      retenir: "Le récit de Richard Glasspoole, otage pendant onze semaines en 1809, est l'un des rares témoignages directs sur la vie à bord de la flotte du Drapeau rouge.",
      questions: [
        { type: 'choix', q: "Pourquoi le récit de Richard Glasspoole est-il si précieux ?", options: ["Il était le mari de Zheng Yi Sao", "C'est l'un des rares témoignages directs sur la vie à bord des pirates", "Il a écrit le code de la flotte"], bonne: 1, expl: "Les pirates n'ont presque rien écrit. Un otage qui raconte ce qu'il a vu, c'est rarissime." },
        { type: 'vf', q: "La Compagnie anglaise des Indes orientales vendait de l'opium en Chine pour payer son thé.", vrai: true, expl: "Vrai. Ce trafic de contrebande mènera aux guerres de l'opium, à partir de 1839." },
        { type: 'choix', q: "Comment Glasspoole a-t-il été libéré ?", options: ["Il s'est évadé à la nage", "Contre une rançon payée par la Compagnie", "Grâce à la marine impériale"], bonne: 1, expl: "Une rançon payée en argent et en marchandises, après onze semaines." }
      ],
      devinette: { type: 'choix', q: "Devine : en 1809, quel pays européen envoie sa marine aider la Chine contre les pirates ?", options: ["La France", "Le Portugal", "L'Espagne"], bonne: 1, expl: "Le Portugal, qui tient Macao et dont le commerce souffre. C'est l'épisode suivant." }
    },
    {
      titre: 'La bouche du Tigre',
      accroche: "La Chine et le Portugal s'allient pour coincer les pirates. Ils leur échappent.",
      video: null,
      persos: ['zhangbao', 'zys'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/A_view_into_the_Bocca_Tigris.jpg/960px-A_view_into_the_Bocca_Tigris.jpg', legende: "La « bouche du Tigre », passage fortifié de la rivière des Perles qui mène à Canton. Peinture du XIXe siècle.", credit: 'Auteur inconnu, domaine public' },
      contexte: [
        "En 1809, la marine impériale chinoise a déjà perdu plusieurs batailles contre les pirates. Un amiral s'est suicidé après une défaite pour ne pas être capturé.",
        "Le Portugal tient Macao, un petit comptoir au bord de l'estuaire, depuis le XVIe siècle. Les pirates étouffent son commerce. Il propose ses navires à la Chine.",
        "Les Anglais aussi louent un navire armé aux autorités chinoises. Pour la première fois, Chinois et Européens chassent ensemble.",
        "Mais la confédération pirate a un point faible : ses chefs se jalousent. Celui du Drapeau noir, Guo Podai, supporte mal la montée de Zhang Bao."
      ],
      histoire: [
        "Novembre 1809. La flotte de Zhang Bao est réfugiée dans une baie de l'île de Lantau, près de l'actuel Hong Kong. Navires portugais et jonques impériales bloquent la sortie. On tente même d'envoyer des brûlots, des bateaux en feu, contre les pirates.",
        "Après plus d'une semaine de combats, profitant du vent, les pirates forcent le passage et s'échappent presque sans pertes. Les Portugais revendiquent quand même une victoire. Pour les autorités chinoises, c'est une humiliation de plus.",
        "Mais lors d'une bataille précédente, Guo Podai, du Drapeau noir, a refusé de venir au secours de Zhang Bao. Les deux flottes finissent par s'affronter, et Zhang Bao perd. En janvier 1810, Guo Podai se rend aux autorités avec ses hommes. La confédération se fissure."
      ],
      cartes: [
        { titre: 'Une alliance inédite', texte: "Chinois, Portugais et Anglais unis contre des pirates : la preuve que la flotte de Zheng Yi Sao fait peur à tout le monde.", visuel: 'bateau' },
        { titre: 'L\'évasion', texte: "Bloqués dans une baie, les pirates forcent le passage et s'échappent. Une victoire, mais qui ne règle rien.", visuel: 'etoile' },
        { titre: 'La fissure', texte: "La jalousie entre le Drapeau noir et le Drapeau rouge fait plus de mal aux pirates que tous les canons de l'empereur.", visuel: 'fracture' }
      ],
      frise: [
        { date: 'Novembre 1809', texte: "Blocus et évasion des pirates à Lantau" },
        { date: 'Janvier 1810', texte: "Le chef du Drapeau noir se rend aux autorités" }
      ],
      retenir: "Ni la Chine ni les Européens n'arrivent à battre la flotte de Zheng Yi Sao. Ce sont les rivalités entre chefs pirates qui l'affaiblissent.",
      questions: [
        { type: 'choix', q: "Quel pays européen a envoyé ses navires aider la Chine contre les pirates en 1809 ?", options: ["Le Portugal, depuis Macao", "La France", "Les Pays-Bas"], bonne: 0, expl: "Le Portugal, dont le comptoir de Macao souffrait du blocus des pirates." },
        { type: 'vf', q: "La marine impériale et les Portugais ont réussi à détruire la flotte de Zhang Bao à Lantau.", vrai: false, expl: "Légende. Les pirates ont forcé le blocus et se sont échappés, même si les Portugais ont revendiqué la victoire." },
        { type: 'choix', q: "Qu'est-ce qui a le plus affaibli la confédération pirate ?", options: ["Une épidémie", "La rivalité entre le Drapeau noir et le Drapeau rouge", "Le manque de navires"], bonne: 1, expl: "Le chef du Drapeau noir, jaloux de Zhang Bao, a fini par se rendre aux autorités en janvier 1810." }
      ],
      devinette: { type: 'choix', q: "Devine : comment Zheng Yi Sao a-t-elle quitté la piraterie ?", options: ["Exécutée par l'empereur", "En négociant une amnistie et en gardant son butin", "Disparue en mer"], bonne: 1, expl: "Elle a négocié en personne avec le gouverneur, et a obtenu bien plus que la vie sauve. C'est le dernier épisode." }
    },
    {
      titre: 'La reddition la plus rentable',
      accroche: "Elle entre sans armes chez le gouverneur, entourée de femmes et d'enfants. Elle en ressort avec tout ce qu'elle voulait.",
      video: null,
      persos: ['zys', 'zhangbao'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/View_of_the_Praya_Grande%2C_Macau%2C_unknown_artist%2C_Guangzhou%2C_China%2C_c._1830%2C_oil_on_canvas_-_Peabody_Essex_Museum_-_DSC07303.jpg/960px-View_of_the_Praya_Grande%2C_Macau%2C_unknown_artist%2C_Guangzhou%2C_China%2C_c._1830%2C_oil_on_canvas_-_Peabody_Essex_Museum_-_DSC07303.jpg', legende: "Macao vers 1830, peinture d'un artiste chinois. Zheng Yi Sao a passé une partie de ses dernières années entre Macao et Canton.", credit: 'Peabody Essex Museum, domaine public' },
      contexte: [
        "Le nouveau gouverneur de la région, Bai Ling, change de méthode : il interdit aux bateaux de sortir pour affamer les pirates, et en même temps il propose l'amnistie, c'est-à-dire le pardon, à ceux qui se rendent.",
        "Pour l'empire, c'est un calcul : la guerre coûte cher et échoue. Mieux vaut racheter les pirates, et même les engager.",
        "Après la défection du Drapeau noir, Zheng Yi Sao sait que le vent tourne. Elle préfère négocier pendant qu'elle est encore forte.",
        "On ne sait pas exactement ce qui s'est dit : les récits viennent tous du côté chinois officiel ou de témoins occidentaux indirects."
      ],
      histoire: [
        "Avril 1810. Zheng Yi Sao se rend en personne, sans armes, au siège du gouverneur à Canton, accompagnée de femmes et d'enfants de la flotte. Un geste de confiance, et une démonstration d'audace : aucun chef pirate homme n'avait osé.",
        "Elle obtient des conditions incroyables. Les pirates qui se rendent, environ 17 000, sont graciés et gardent leur butin. Seuls quelques centaines sont exécutés ou exilés. Zhang Bao devient officier de la marine impériale, avec sa propre escadre, pour chasser… les autres pirates. Ils se marient.",
        "Zhang Bao meurt en 1822. Zheng Yi Sao s'installe à Canton, où elle tiendrait une maison de jeu selon plusieurs récits. Elle meurt en 1844, à 69 ans, dans son lit. Un siècle plus tard, l'écrivain Borges, puis le cinéma, en font une légende."
      ],
      cartes: [
        { titre: 'L\'amnistie', texte: "Ne pouvant pas les vaincre, l'empire achète la paix : pardon, butin conservé, et des postes pour les chefs. Une sortie en or.", visuel: 'balance' },
        { titre: 'Le culot', texte: "Elle négocie elle-même, en face à face, dans le palais de l'ennemi. C'est sans doute son coup le plus audacieux.", visuel: 'palais' },
        { titre: 'Une fin paisible', texte: "Pas de pendaison, pas de naufrage : la plus grande pirate de l'histoire meurt vieille et libre. Une exception parmi les pirates célèbres.", visuel: 'bougie' }
      ],
      frise: [
        { date: 'Avril 1810', texte: "Zheng Yi Sao négocie la reddition de la flotte à Canton" },
        { date: '1822', texte: "Mort de Zhang Bao" },
        { date: '1844', texte: "Mort de Zheng Yi Sao, à 69 ans" },
        { date: '1935', texte: "Borges publie « La veuve Ching, pirate »" }
      ],
      retenir: "En 1810, Zheng Yi Sao négocie la reddition de sa flotte : ses hommes sont graciés et gardent leur butin. Elle meurt libre, des décennies plus tard.",
      recul: "Avec le recul, les historiens, autour de Dian Murray, voient dans cette histoire moins un conte de pirates qu'un symptôme : un empire Qing incapable de contrôler ses côtes, qui doit négocier avec des hors-la-loi. Trente ans plus tard, il ne pourra pas non plus arrêter les navires anglais pendant les guerres de l'opium. Les chiffres restent discutés : on lit souvent « 1 800 navires et 80 000 pirates », mais ces nombres viennent de sources qui avaient intérêt à grossir la menace, et Murray retient plutôt entre 40 000 et 70 000 pirates pour toute la confédération. Ça aurait pu tourner autrement : sans la rivalité du Drapeau noir, la flotte aurait sans doute tenu plusieurs années de plus.",
      questions: [
        { type: 'choix', q: "Qu'ont obtenu les pirates de Zheng Yi Sao en se rendant en 1810 ?", options: ["Rien, ils ont tous été exécutés", "Le pardon, le droit de garder leur butin, et des postes pour certains chefs", "Une île à eux"], bonne: 1, expl: "Environ 17 000 pirates graciés. Zhang Bao est devenu officier de la marine impériale." },
        { type: 'vf', q: "Zheng Yi Sao est morte pendue, comme beaucoup de pirates célèbres.", vrai: false, expl: "Légende. Elle est morte à Canton en 1844, à 69 ans, libre." },
        { type: 'choix', q: "Pourquoi les chiffres de « 80 000 pirates » sont-ils discutés ?", options: ["Ils viennent de sources qui avaient intérêt à grossir la menace", "Les pirates ont été recomptés en 2020", "Il n'y avait en fait qu'un seul navire"], bonne: 0, expl: "Les autorités et les témoins avaient intérêt à exagérer. L'historienne Dian Murray retient plutôt 40 000 à 70 000." }
      ],
      devinette: { type: 'choix', q: "Devine : quel animal vit en colonie avec une seule reine, comme les abeilles, alors que c'est un mammifère ?", options: ["Le castor", "Le rat-taupe nu", "La loutre"], bonne: 1, expl: "Le rat-taupe nu, rose, presque aveugle, et l'un des animaux les plus étranges du monde. C'est l'épisode spécial suivant." }
    }
  ]
});
