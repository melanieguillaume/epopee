// Version à partager : la Chine des années 1790 à 1840 est le vrai sujet, Zheng Yi Sao est le fil rouge.
window.SEMAINES = window.SEMAINES || [];
window.SEMAINES.push({
  id: 'pirates',
  titre: 'La Chine de la reine des pirates',
  sousTitre: "Du sommet de l'empire aux guerres de l'opium, une vie de femme pirate pour tout traverser",
  rappel: 'Qui est qui ?',
  titreHistoire: 'Pendant ce temps, en Chine',
  fil: 'La Chine et Zheng Yi Sao',
  resumeFrise: "De l'empereur qui « possède toutes choses » à la perte de Hong Kong : cinquante ans d'histoire chinoise, le temps d'une vie.",
  famille: "Tous ces personnages ont existé. On sait peu de choses sur Zheng Yi Sao, surtout sur sa jeunesse : elle nous sert de guide, et quand on ne sait pas, on te le dit.",
  personnages: [
    { id: 'zys', nom: 'Zheng Yi Sao', qui: 'la cheffe pirate', role: "Née vers 1775 près de Canton, dans le sud de la Chine. Son nom veut dire « la femme de Zheng Yi », le pirate qu'elle a épousé. Elle vit assez longtemps pour voir l'empire passer de la puissance à la défaite.", peau: '#EBC9A4', cheveux: '#1A1412', coupe: 'chignon', fond: '#F5A38C' },
    { id: 'zhangbao', nom: 'Zhang Bao', qui: 'le fils de pêcheur', role: "Enlevé par les pirates à 15 ans, adopté par le mari de Zheng Yi Sao. Il devient son bras droit, puis son second mari.", peau: '#E4BE98', cheveux: '#1A1412', coupe: 'court', fond: '#8FD7B9' },
    { id: 'howqua', nom: 'Howqua', qui: 'le marchand', role: "De son vrai nom Wu Bingjian, né en 1769. Marchand de thé à Canton, l'un des rares Chinois autorisés à commercer avec les Européens. Il deviendra l'un des hommes les plus riches du monde.", peau: '#E8C6A0', cheveux: '#8F8780', coupe: 'court', moustache: true, fond: '#F6D27A' },
    { id: 'glasspoole', nom: 'Richard', qui: "l'otage anglais", role: "Richard Glasspoole, officier sur un navire anglais venu chercher du thé. Capturé par les pirates en 1809, il a raconté ce qu'il a vu.", peau: '#F3D3B8', cheveux: '#A0703F', coupe: 'court', fond: '#C9B8F2' },
    { id: 'lin', nom: 'Lin Zexu', qui: 'le haut fonctionnaire', role: "Né en 1785, réputé impossible à acheter. En 1839, l'empereur l'envoie à Canton pour arrêter le trafic d'opium.", peau: '#DDB48E', cheveux: '#1A1412', coupe: 'court', moustache: true, fond: '#9EC5F0' }
  ],
  jours: [
    {
      titre: "L'empire qui n'a besoin de rien",
      accroche: "En 1793, les Anglais viennent éblouir l'empereur de Chine avec leurs machines. Il les renvoie chez eux.",
      video: null,
      persos: ['zys'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/The_Approach_of_the_Emperor_of_China_to_His_Tent_in_Tartary_to_Receive_the_British_Ambassador_%28brightened%29.jpg/960px-The_Approach_of_the_Emperor_of_China_to_His_Tent_in_Tartary_to_Receive_the_British_Ambassador_%28brightened%29.jpg', legende: "Septembre 1793 : l'empereur Qianlong, porté par ses serviteurs, arrive à la tente où il reçoit les Anglais. Scène dessinée par William Alexander, l'artiste de l'ambassade, d'après les récits de ses compagnons.", credit: 'William Alexander, domaine public' },
      contexte: [
        "À la fin du XVIIIe siècle, la Chine compte environ 300 millions d'habitants : à peu près un être humain sur trois. La France, pays le plus peuplé d'Europe de l'Ouest, en a 28 millions.",
        "L'empire est dirigé par les Mandchous, un peuple venu du nord-est qui a conquis la Chine en 1644. Leur dynastie, c'est-à-dire leur famille régnante, s'appelle les Qing (on dit « tching »). Ils sont très minoritaires et imposent leur marque : tous les hommes chinois doivent se raser le devant du crâne et porter une longue natte. Refuser est un crime.",
        "Pour gouverner, l'empereur s'appuie sur des fonctionnaires recrutés par concours, les mandarins. En théorie, un fils de paysan peut y arriver. En pratique, il faut des années d'études, donc une famille qui peut les payer. C'est un peu l'ENA, avec des centaines de milliers de candidats et quelques centaines d'élus.",
        "La Chine produit ce que l'Europe s'arrache : le thé, la soie, la porcelaine. Mais elle achète très peu en retour. Les Européens doivent donc payer en pièces d'argent, et ça les agace beaucoup."
      ],
      histoire: [
        "Septembre 1793, au nord de Pékin. Lord Macartney, ambassadeur du roi d'Angleterre, est reçu sous une immense tente par l'empereur Qianlong, 82 ans, au pouvoir depuis près de soixante ans. Il a apporté le meilleur de la technique anglaise : des télescopes, des horloges, des canons, un planétarium qui montre la course des planètes.",
        "Avant même de se voir, on négocie des semaines sur un détail : pour saluer l'empereur, il faut s'agenouiller et toucher le sol du front, plusieurs fois. Macartney refuse, et propose de mettre un genou à terre, comme devant son propre roi. On trouve un arrangement.",
        "Puis il présente ses demandes : ouvrir d'autres ports, donner aux Anglais une petite île pour leurs marchands, accepter un ambassadeur à Pékin. L'empereur dit non à tout. Dans sa réponse au roi George III, il explique que la Chine possède toutes choses et n'a pas besoin des objets étrangers.",
        "À 2 000 km au sud, près de Canton, vit une jeune fille d'environ 18 ans dont personne ne note le nom. Un jour, on l'appellera Zheng Yi Sao, et elle commandera plus d'hommes que bien des amiraux. Sa vie va suivre la pente de l'empire : tout en haut quand elle naît, à genoux quand elle meurt."
      ],
      cartes: [
        { titre: 'Un géant', texte: "Un humain sur trois est chinois. L'empire a doublé de taille en un siècle, vers le Tibet, la Mongolie et l'Asie centrale.", visuel: 'palais' },
        { titre: 'La natte', texte: "Une coiffure imposée par les conquérants mandchous. La porter, c'est se soumettre. La couper, c'est se révolter.", visuel: 'cadenas' },
        { titre: 'Le malentendu', texte: "Les Anglais croient négocier d'égal à égal. Pour la cour, tout étranger vient rendre hommage. Personne ne comprend l'autre.", visuel: 'balance' }
      ],
      frise: [
        { date: '1644', texte: "Les Mandchous prennent Pékin et fondent la dynastie Qing" },
        { date: 'Vers 1775', texte: "Naissance de Zheng Yi Sao, près de Canton" },
        { date: 'Septembre 1793', texte: "L'empereur Qianlong reçoit l'ambassadeur anglais et refuse ses demandes" }
      ],
      retenir: "À la fin du XVIIIe siècle, la Chine est le pays le plus peuplé du monde, et l'un des plus puissants. L'Europe veut commercer avec elle, pas l'inverse.",
      recul: [
        "L'empereur était-il aveugle ? Pendant longtemps, on a cité sa lettre comme la preuve d'une Chine arrogante, incapable de voir le danger. L'historienne Henrietta Harrison, d'Oxford, conteste cette lecture. Dans les archives, Qianlong se méfie des Anglais et voit surtout en eux un problème de sécurité. Elle montre aussi que la lettre doit sa célébrité à des historiens du début du XXe siècle, chinois et occidentaux, qui cherchaient à expliquer pourquoi la Chine avait pris du retard.",
        "La Chine était-elle aussi riche que l'Europe ? Pour l'historien américain Kenneth Pomeranz, ses régions les plus prospères valaient encore l'Angleterre vers 1750 ou 1800. D'autres économistes, comme Stephen Broadberry, pensent que l'écart s'était creusé plus tôt. Le débat dure depuis vingt-cinq ans."
      ],
      questions: [
        { type: 'choix', q: "Pourquoi les Européens payaient-ils la Chine en pièces d'argent ?", options: ["La loi chinoise interdisait l'or", "La Chine achetait très peu de produits européens en échange", "Ils voulaient impressionner l'empereur"], bonne: 1, expl: "Ils voulaient le thé, la soie et la porcelaine, mais n'avaient presque rien à vendre qui intéresse les Chinois. Ce déséquilibre est la clé de toute la suite." },
        { type: 'vf', q: "La longue natte des hommes chinois était une tradition chinoise très ancienne.", vrai: false, expl: "Légende. Elle a été imposée au XVIIe siècle par les Mandchous, les conquérants venus du nord-est. La refuser était un crime." },
        { type: 'choix', q: "Que répond l'empereur Qianlong aux demandes de l'ambassadeur anglais en 1793 ?", options: ["Il accepte d'ouvrir tous ses ports", "Il refuse tout", "Il lui déclare la guerre"], bonne: 1, expl: "Non aux nouveaux ports, à l'île et à l'ambassadeur. Cinquante ans plus tard, les Anglais obtiendront presque tout ça par la force." }
      ],
      devinette: { type: 'choix', q: "Devine : vers 1800, dans combien de ports chinois les Européens avaient-ils le droit de venir commercer par la mer ?", options: ["Un seul", "Cinq", "Une vingtaine"], bonne: 0, expl: "Un seul : Canton, tout au sud, le plus loin possible de Pékin. C'est l'épisode suivant." }
    },
    {
      titre: 'Canton, la seule porte',
      accroche: "Tout le thé de l'Europe passe par une rue de trois cents mètres. Juste devant, une ville entière flotte sur l'eau.",
      video: null,
      persos: ['howqua', 'zys'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/d/dd/CantonFactories1780.jpeg', legende: "Les comptoirs étrangers de Canton vers 1780, avec les drapeaux des pays européens. Sur l'eau, des bateaux chinois : des milliers de familles y vivent toute l'année.", credit: 'Auteur inconnu, domaine public' },
      contexte: [
        "Depuis 1757, l'empereur n'autorise le commerce maritime avec les Européens que dans un seul port : Canton (aujourd'hui Guangzhou), dans le sud. L'idée est de garder les étrangers loin de la capitale, et de surveiller l'argent.",
        "Les étrangers y sont enfermés dans un quartier minuscule, au bord du fleuve. Ils n'y restent que pendant la saison du commerce, sans leurs femmes, sans entrer dans la ville, et on interdit aux Chinois de leur enseigner la langue.",
        "Ils ne peuvent traiter qu'avec une dizaine de maisons de commerce chinoises choisies par l'État. En échange de ce monopole, chaque marchand est responsable des étrangers dont il s'occupe : si un marin anglais fait une bêtise ou ne paie pas ses taxes, c'est le marchand chinois qui paie. Comme si ton propriétaire devait régler tes amendes.",
        "Sur le fleuve vivent des dizaines de milliers de familles qui naissent, travaillent et meurent sur leur bateau. On les appelle les Tanka. Les gens de la terre les méprisent : ils n'ont pas le droit de passer les concours, et on les empêche de s'installer à terre, même quand un empereur les y autorise en 1729."
      ],
      histoire: [
        "Canton, vers 1800. Howqua, un marchand d'une trentaine d'années, a repris la maison de commerce de sa famille. Dans ses entrepôts, on goûte, on pèse et on emballe le thé qui sera bu à Londres quelques mois plus tard. Les capitaines étrangers lui font confiance sur parole. Mais son métier est un piège : quand un collègue fait faillite, les autres doivent rembourser ses dettes.",
        "À quelques mètres de ses entrepôts commence l'autre Canton, celui de l'eau. Des femmes y rament, transportent des passagers, lavent le linge des équipages. Et le soir, les « bateaux-fleurs » s'allument : des salons flottants richement décorés, où des hommes riches viennent dîner, écouter chanter, et souvent payer des femmes.",
        "C'est là, selon la tradition, que travaille Zheng Yi Sao. En 1801, vers 26 ans, elle épouse Zheng Yi, le chef d'une vieille famille de pirates. Une légende dit qu'elle aurait exigé la moitié du butin avant de dire oui. Impossible à vérifier, mais la suite montre qu'elle ne sera pas une épouse discrète.",
        "Howqua et elle ne se sont sans doute jamais parlé. Pourtant ils vivent du même fleuve : lui des navires chargés qui arrivent, elle, bientôt, de ceux qui n'arriveront pas."
      ],
      cartes: [
        { titre: 'La rue des étrangers', texte: "Un quartier étroit au bord de l'eau, un drapeau par pays, et l'interdiction d'en sortir ou presque. Tout le thé de l'Europe part de là.", visuel: 'bateau' },
        { titre: 'Un métier à haut risque', texte: "Howqua gagne des fortunes, mais il répond de tout : les dettes des collègues, les fautes des Anglais, les cadeaux aux mandarins.", visuel: 'balance' },
        { titre: 'La ville sur l\'eau', texte: "Les Tanka vivent sur leurs bateaux, méprisés et exclus des concours. Leurs femmes travaillent dehors et circulent bien plus librement qu'à terre.", visuel: 'goutte' }
      ],
      frise: [
        { date: '1729', texte: "Un empereur autorise les gens des bateaux à vivre à terre, sans grand effet" },
        { date: '1757', texte: "Le commerce maritime avec les Européens est limité à Canton" },
        { date: '1801', texte: "Zheng Yi Sao épouse le pirate Zheng Yi" }
      ],
      retenir: "Tout le commerce de l'Europe avec la Chine passe par Canton, entre les mains de quelques marchands. Autour, un peuple des bateaux méprisé, d'où viendront beaucoup de pirates.",
      questions: [
        { type: 'choix', q: "Que risquait un marchand de Canton comme Howqua si un marin anglais commettait une faute ?", options: ["Rien, c'était l'affaire des Anglais", "Il devait en répondre et payer lui-même", "Il gagnait une prime"], bonne: 1, expl: "Chaque marchand était garant de « ses » étrangers. L'État chinois n'avait donc jamais à traiter directement avec eux." },
        { type: 'vf', q: "Les étrangers de Canton pouvaient librement apprendre le chinois et visiter la ville.", vrai: false, expl: "Légende. Ils étaient confinés dans leur quartier, sans leurs femmes, et il était interdit de leur enseigner la langue." },
        { type: 'choix', q: "Qui étaient les Tanka ?", options: ["Des soldats mandchous", "Des familles méprisées qui vivaient toute leur vie sur des bateaux", "Des marchands de thé anglais"], bonne: 1, expl: "Exclus des concours et mal acceptés à terre, ils fournissaient une bonne partie des marins, et des pirates." }
      ],
      devinette: { type: 'choix', q: "Devine : vers 1800, un seul juge et administrateur chinois s'occupait en moyenne de combien d'habitants ?", options: ["Environ 5 000", "Environ 50 000", "Environ 200 000"], bonne: 2, expl: "Autour de 200 000, l'équivalent d'une ville comme Rennes. La population explosait, pas le nombre de fonctionnaires. C'est l'épisode suivant." }
    },
    {
      titre: 'Trop de monde, pas assez de terre',
      accroche: "Derrière la façade, l'empire craque. Voilà pourquoi des milliers de pêcheurs deviennent pirates.",
      video: null,
      persos: ['zhangbao', 'zys'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Chinese_School_-_A_Trading_Junk_-_BHC1182_-_Royal_Museums_Greenwich.jpg/960px-Chinese_School_-_A_Trading_Junk_-_BHC1182_-_Royal_Museums_Greenwich.jpg', legende: "Une jonque, peinture chinoise du XIXe siècle. Les pirates utilisaient les mêmes navires que les marchands, armés de canons.", credit: 'Royal Museums Greenwich, domaine public' },
      contexte: [
        "Au XVIIIe siècle, la Chine vit en paix et cultive des plantes venues d'Amérique, comme la patate douce et le maïs, qui poussent là où le riz ne pousse pas. Résultat : la population double, et plus. Mais la terre, elle, ne double pas. Les fermes rétrécissent à chaque héritage.",
        "Le nombre de fonctionnaires, lui, ne bouge presque pas. Le magistrat est à la fois maire, juge, percepteur et chef de la police. Vers 1700, il s'occupe d'environ 100 000 habitants. Vers 1850, de presque 300 000.",
        "Mal payé et débordé, il se sert : taxes inventées, pourboires obligatoires, cadeaux. Et l'exemple vient d'en haut. Heshen, le favori du vieil empereur Qianlong, amasse une fortune gigantesque. À la mort de l'empereur, en 1799, le nouveau l'arrête et lui ordonne de se pendre.",
        "Dans les montagnes du centre, des paysans ruinés et exaspérés par les taxes se soulèvent à partir de 1796, menés par une secte bouddhiste, le Lotus blanc. Il faut huit ans de guerre pour en venir à bout. Pendant ce temps, personne ne surveille vraiment la côte."
      ],
      histoire: [
        "Sur la côte, vers 1798. Zhang Bao a 15 ans et pêche avec son père. Un pêcheur de cette région est souvent endetté avant même de sortir en mer, et la moitié de l'année, le vent l'empêche de travailler. Beaucoup complètent en pillant un bateau de temps en temps, puis retournent à leurs filets.",
        "Ce jour-là, c'est lui qui est pris. Les pirates l'enlèvent et le gardent. Leur chef, Zheng Yi, remarque le garçon, l'adopte et lui apprend le métier. L'historienne Dian Murray pense qu'il en a aussi fait son amant.",
        "À cette époque, les pirates chinois ont trouvé un employeur : au Vietnam voisin, en pleine guerre civile, des rebelles appelés les Tây Sơn manquent de marins. Ils donnent aux pirates des navires, des canons et des titres d'officiers. Quand les Tây Sơn sont battus, en 1802, tout ce monde rentre en Chine, au chômage et très bien entraîné.",
        "En 1805, Zheng Yi réunit les chefs rivaux et leur fait signer un accord : ne plus se battre entre eux, se partager la mer, six flottes, six couleurs de drapeau. Entre 40 000 et 70 000 personnes, sur des centaines de jonques. Zheng Yi Sao, sa femme, est à ses côtés."
      ],
      cartes: [
        { titre: 'La pression', texte: "Une population qui double, des champs qui rétrécissent. Des millions de jeunes hommes n'ont ni terre, ni travail, ni espoir de se marier.", visuel: 'etau' },
        { titre: 'Un État trop petit', texte: "L'empire prélève peu d'impôts officiels et embauche peu. Alors les fonctionnaires se paient sur les habitants, et la colère monte.", visuel: 'fracture' },
        { titre: 'De pêcheur à pirate', texte: "La piraterie est d'abord un métier d'appoint, pour la mauvaise saison. La guerre du Vietnam en fait une armée.", visuel: 'bateau' }
      ],
      frise: [
        { date: '1796', texte: "Début de la révolte du Lotus blanc" },
        { date: 'Vers 1798', texte: "Zhang Bao, 15 ans, est enlevé par les pirates" },
        { date: '1799', texte: "Mort de l'empereur Qianlong, chute de son favori Heshen" },
        { date: '1802', texte: "Défaite des Tây Sơn au Vietnam, les pirates rentrent en Chine" },
        { date: '1805', texte: "Les chefs pirates signent un accord : six flottes, six couleurs" }
      ],
      retenir: "La Chine a trop bien réussi : sa population a explosé, mais ni ses terres ni son administration n'ont suivi. La piraterie, comme les révoltes, est un symptôme.",
      recul: [
        "Pourquoi ne pas simplement augmenter les impôts et embaucher ? Parce qu'un bon empereur, dans la tradition chinoise, pèse le moins possible sur le peuple. En 1713, l'un d'eux avait même promis de geler l'impôt sur les personnes. Selon les historiens de l'économie, l'État chinois prélevait beaucoup moins que l'État anglais, et les revenus cachés des magistrats finissaient par dépasser l'impôt officiel arrivé à la capitale.",
        "Le cas Heshen est discuté. On lit souvent que sa fortune valait plus de dix ans de revenus de l'empire. Mais ces chiffres viennent de ceux qui l'ont condamné, et qui avaient intérêt à en faire l'unique coupable d'un système entier."
      ],
      questions: [
        { type: 'choix', q: "Pourquoi l'administration chinoise était-elle débordée vers 1800 ?", options: ["La population avait explosé, mais pas le nombre de fonctionnaires", "Les fonctionnaires étaient tous partis à la guerre", "L'empereur avait supprimé les concours"], bonne: 0, expl: "Un magistrat devait s'occuper seul d'environ 200 000 personnes. Taxes inventées et corruption ont suivi." },
        { type: 'choix', q: "Où beaucoup de pirates chinois avaient-ils appris la guerre navale ?", options: ["Dans la marine anglaise", "Au Vietnam, au service de rebelles", "Au Japon"], bonne: 1, expl: "Les Tây Sơn leur donnaient des navires et des titres d'officiers. Après leur défaite, en 1802, les pirates sont rentrés en Chine." },
        { type: 'vf', q: "La plupart des pirates étaient au départ des pêcheurs pauvres qui complétaient leurs revenus.", vrai: true, expl: "Vrai. On pillait à la mauvaise saison, puis on reprenait ses filets. Zhang Bao, lui, a été enlevé à 15 ans." }
      ],
      devinette: { type: 'choix', q: "Devine : dans la Chine de 1800, que gagnait une famille dont la veuve ne se remariait jamais ?", options: ["Une arche de pierre à sa gloire", "Une amende", "Un titre de général"], bonne: 0, expl: "L'État honorait les veuves fidèles, parfois avec une grande arche à l'entrée du village. Zheng Yi Sao va faire exactement le contraire. C'est l'épisode suivant." }
    },
    {
      titre: 'La veuve qui ne se tait pas',
      accroche: "En Chine, une veuve modèle s'efface. Celle-ci prend la tête d'une flotte de guerre.",
      video: null,
      persos: ['zys', 'zhangbao'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/1/19/%E9%84%AD%E4%B8%80%E5%AB%82.jpg', legende: "Zheng Yi Sao imaginée par un graveur anglais en 1836. Il ne l'a jamais vue : aucun portrait fait de son vivant ne nous est parvenu.", credit: 'Auteur inconnu, domaine public' },
      contexte: [
        "Dans une famille chinoise respectable de 1800, une femme obéit à son père, puis à son mari, puis à son fils. Elle ne passe pas les concours, et n'hérite pas du pouvoir de son mari.",
        "Beaucoup de fillettes chinoises ont les pieds bandés dès 5 à 7 ans : on replie les orteils sous le pied et on serre pendant des années, pour qu'il reste minuscule. C'est très douloureux, et c'est vu comme une marque de beauté et de bonne éducation, qui aide à faire un bon mariage.",
        "Une veuve qui refuse de se remarier est un modèle. L'État l'honore, parfois par une arche de pierre à l'entrée du village. C'est une fierté pour toute la famille, et une forte pression sur elle.",
        "Chez les gens des bateaux, rien de tout ça ou presque. On ne bande pas les pieds : il faut tenir debout sur un pont, ramer, tirer les filets. Les femmes travaillent, commandent parfois un bateau, et se remarient. C'est de ce monde-là que vient Zheng Yi Sao."
      ],
      histoire: [
        "16 novembre 1807. En pleine tempête, Zheng Yi, le chef des pirates, tombe à la mer et se noie. Il avait 42 ans. Il laisse des dizaines de milliers d'hommes sans patron, et une veuve d'environ 32 ans avec deux petits garçons, dont un bébé.",
        "À terre, une veuve porterait le deuil et se retirerait. Zheng Yi Sao, elle, fait le tour des hommes qui comptent. Elle s'assure d'abord le soutien des cousins de son mari. Puis elle confie la plus grande flotte, celle du drapeau rouge, à Zhang Bao, le fils adoptif, que les équipages adorent.",
        "Zhang Bao commande au combat, elle décide. Un fonctionnaire chinois de l'époque l'écrit noir sur blanc : Zhang Bao obéissait à Zheng Yi Sao et la consultait sur tout avant d'agir. Ils deviennent aussi amants.",
        "Pour la morale officielle, elle a tout faux : elle commande des hommes, elle vit avec son fils adoptif, elle ne pleure pas en silence. Pour les pirates, elle a surtout une qualité : avec elle, tout le monde est payé."
      ],
      cartes: [
        { titre: 'Les pieds bandés', texte: "Une douleur imposée aux petites filles pour qu'elles se marient bien. Les femmes mandchoues et celles des bateaux y échappent.", visuel: 'chaine' },
        { titre: 'La veuve modèle', texte: "À terre, une veuve fidèle peut valoir une arche de pierre à son village. Son silence est un honneur collectif.", visuel: 'silence' },
        { titre: 'Le duo', texte: "Elle dirige, il commande au combat. Elle a pris le pouvoir par les alliances, pas par l'épée.", visuel: 'balance' }
      ],
      frise: [
        { date: '16 novembre 1807', texte: "Mort de Zheng Yi, tombé à la mer dans une tempête" },
        { date: 'Décembre 1807', texte: "Zheng Yi Sao prend la direction des flottes, Zhang Bao commande le drapeau rouge" }
      ],
      retenir: "À terre, la femme idéale est invisible. Sur l'eau, les femmes travaillent et circulent. C'est ce monde à part qui a rendu Zheng Yi Sao possible.",
      recul: [
        "Pourquoi bandait-on les pieds ? On a longtemps répondu : pour plaire aux hommes et empêcher les femmes de sortir. L'historienne Dorothy Ko nuance : c'était aussi une affaire entre femmes, transmise de mère en fille, avec sa fierté et ses codes. Deux chercheuses, Laurel Bossen et Hill Gates, ajoutent une raison très concrète : une fillette qui ne peut pas courir reste assise, et file ou tisse toute la journée. Personne ne nie la souffrance. Le débat porte sur les raisons.",
        "Et Zheng Yi Sao, féministe avant l'heure ? Les historiens se méfient. Elle a utilisé la place que son monde lui laissait, pour elle-même. Les femmes capturées par sa flotte, elles, étaient vendues ou mariées de force."
      ],
      questions: [
        { type: 'choix', q: "Pourquoi les femmes des bateaux n'avaient-elles pas les pieds bandés ?", options: ["C'était interdit par l'empereur", "Elles devaient travailler, ramer et tenir debout sur un pont", "Elles étaient toutes mandchoues"], bonne: 1, expl: "Sur l'eau, tout le monde travaille. C'était d'ailleurs une raison de plus, pour les gens de la terre, de les mépriser." },
        { type: 'choix', q: "Comment Zheng Yi Sao prend-elle le pouvoir après la mort de son mari ?", options: ["En tuant ses rivaux", "Par des alliances, et en confiant les combats à Zhang Bao", "Grâce à un décret de l'empereur"], bonne: 1, expl: "Elle obtient l'appui de la famille de son mari, puis s'appuie sur Zhang Bao, très aimé des équipages." },
        { type: 'vf', q: "Dans la Chine de l'époque, l'État récompensait les veuves qui se remariaient vite.", vrai: false, expl: "Légende, c'est l'inverse : on honorait celles qui ne se remariaient jamais, parfois avec une arche de pierre." }
      ],
      devinette: { type: 'vf', q: "Vrai ou faux : les pirates de Zheng Yi Sao donnaient des reçus aux gens qu'ils rackettaient.", vrai: true, expl: "Vrai. Tu payais, on te donnait un papier, et les autres pirates te laissaient passer. C'est l'épisode suivant." }
    },
    {
      titre: "L'État des pirates",
      accroche: "Un code, une caisse, des impôts, des reçus. Et un Anglais, enchaîné à un canon, qui regarde tout.",
      video: null,
      persos: ['glasspoole', 'zys', 'zhangbao'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/3/38/%E5%BC%B5%E4%BF%9D%E4%BB%94.jpg', legende: "Zhang Bao, gravure tirée d'un livre chinois de 1830 sur la fin des pirates. C'est l'une des principales sources sur la flotte.", credit: 'Yuan Yonglun, domaine public' },
      contexte: [
        "Le sel est un monopole de l'empereur : lui seul a le droit de le vendre, et ça rapporte énormément. C'était pareil en France avec la gabelle. Les convois de sel longent la côte de Canton : les pirates commencent par eux.",
        "Plutôt que de piller chaque bateau, la flotte vend sa « protection ». Marchand, pêcheur ou village, tu paies une somme fixe et tu reçois un papier signé. Si un autre pirate t'arrête, tu le montres, et il te laisse passer.",
        "Pour les villageois, c'est vite vu. D'un côté, un magistrat lointain qui prélève des taxes et ne protège personne. De l'autre, des pirates qui prélèvent aussi, mais qui sont là. Beaucoup paient les deux.",
        "La marine impériale, elle, dépend de chaque province. Ses bateaux sont souvent plus petits que ceux des pirates, et ses officiers achètent parfois leurs jonques aux mêmes chantiers. En septembre 1808, Zhang Bao attire une escadre dans une embuscade et détruit ses 35 navires."
      ],
      histoire: [
        "21 septembre 1809, près de Macao. Richard Glasspoole, officier d'un navire anglais venu chercher du thé, est perdu dans une chaloupe avec sept marins depuis quatre jours, sans presque rien à manger. Des jonques l'entourent. Des hommes armés sautent à bord et l'attachent à un canon.",
        "Pendant onze semaines, il mange du riz grossier avec un peu de poisson salé, et il observe. Une ville paie 6 000 dollars pour qu'on l'épargne. Une autre refuse : le 1er octobre, elle est pillée et brûlée. Environ 250 femmes et enfants sont emmenés. Les riches sont rendues contre rançon. Les autres sont vendues 40 dollars à des pirates, qui doivent alors les traiter en épouses légitimes. Certaines se jettent à l'eau.",
        "Il découvre aussi l'ordre. Tout le butin est inscrit dans un registre : deux parts sur dix pour celui qui l'a pris, huit pour la caisse commune. Quitter le bord sans permission, voler la caisse, violer une prisonnière : la mort.",
        "En décembre, on paie enfin sa rançon, en argent, en poudre et en opium. Il ne dit presque rien de Zheng Yi Sao. Sans doute ne l'a-t-il jamais vue de près. Mais ce qu'il décrit, sans le savoir, c'est son gouvernement."
      ],
      cartes: [
        { titre: 'Un impôt avec reçu', texte: "Payer, c'est naviguer en paix. Un impôt parallèle à celui de l'empereur, et parfois mieux respecté.", visuel: 'ticket' },
        { titre: 'La caisse commune', texte: "Huit parts sur dix du butin vont au trésor de la flotte. Il paie la poudre, le riz, et les mauvais mois.", visuel: 'tirelire' },
        { titre: 'Le prix humain', texte: "Derrière la belle organisation, des villages brûlés et des femmes vendues. Glasspoole l'a vu, et l'a écrit.", visuel: 'ruines' }
      ],
      frise: [
        { date: 'Septembre 1808', texte: "Zhang Bao détruit une escadre impériale de 35 navires" },
        { date: '21 septembre 1809', texte: "Capture de Richard Glasspoole, près de Macao" },
        { date: 'Décembre 1809', texte: "Richard Glasspoole est libéré contre rançon" }
      ],
      retenir: "Là où l'empire est absent, les pirates font l'État à sa place : des règles, des impôts, une justice. Avec une violence que les villages paient cher.",
      recul: [
        "Qui a écrit le fameux code ? Le texte vient surtout d'un livre chinois de 1830, écrit par Yuan Yonglun, un lettré de la région. Il l'attribue à Zhang Bao. Ce sont des récits plus récents, souvent occidentaux, qui en ont fait l'œuvre de Zheng Yi Sao.",
        "L'historienne américaine Dian Murray, qui a travaillé dans les archives chinoises, invite aussi à se méfier de l'image d'une flotte respectueuse des femmes. Interdire le viol servait d'abord à éviter les bagarres et à protéger la valeur des rançons. Quant à Yuan Yonglun, il écrit du côté des autorités : il a intérêt à montrer des pirates redoutables, puisque l'État finit par gagner."
      ],
      questions: [
        { type: 'choix', q: "Que recevait un marchand qui payait les pirates de Zheng Yi Sao ?", options: ["Une part du butin", "Un reçu qui le protégeait des autres pirates", "Un drapeau rouge"], bonne: 1, expl: "Un vrai papier, à montrer en cas de contrôle. Un impôt parallèle à celui de l'empereur." },
        { type: 'vf', q: "On sait avec certitude que Zheng Yi Sao a écrit elle-même le code des pirates.", vrai: false, expl: "Légende. Le principal texte chinois l'attribue à Zhang Bao. L'idée qu'il vient d'elle est plus récente." },
        { type: 'choix', q: "Pourquoi les pirates s'attaquaient-ils d'abord aux convois de sel ?", options: ["Le sel servait à fabriquer la poudre", "C'était un monopole très rentable de l'empereur", "Ils en manquaient à bord"], bonne: 1, expl: "Comme la gabelle en France, le sel remplissait les caisses de l'État. S'en prendre à lui, c'était frapper l'empereur au portefeuille." }
      ],
      devinette: { type: 'choix', q: "Devine : qui accompagne Zheng Yi Sao quand elle va négocier chez le gouverneur, en 1810 ?", options: ["Ses 200 meilleurs combattants", "Dix-sept femmes et enfants", "L'ambassadeur d'Angleterre"], bonne: 1, expl: "Dix-sept femmes et enfants, sans une arme. C'est l'épisode suivant." }
    },
    {
      titre: "L'empire achète la paix",
      accroche: "Il ne peut ni les battre, ni les affamer. Il va donc négocier, avec une femme désarmée.",
      video: null,
      persos: ['zys', 'zhangbao', 'howqua'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/A_view_into_the_Bocca_Tigris.jpg/960px-A_view_into_the_Bocca_Tigris.jpg', legende: "La « bouche du Tigre », le passage fortifié de la rivière des Perles qui mène à Canton. Peinture du XIXe siècle.", credit: 'Auteur inconnu, domaine public' },
      contexte: [
        "En 1809, un nouveau gouverneur général arrive à Canton : Bai Ling. Il dirige deux provinces, des dizaines de millions d'habitants. Sa première idée est de couper les vivres : interdiction aux bateaux de sortir, et le sel voyagera par la terre.",
        "L'idée se retourne contre lui. Privés de proies en mer, les pirates remontent le fleuve et pillent les villages de l'intérieur, jusqu'aux portes de Canton. Des milliers de personnes sont tuées en quelques semaines.",
        "Le Portugal tient Macao, un petit comptoir à l'entrée du fleuve, depuis le XVIe siècle. Son commerce étouffe. En novembre 1809, il signe un accord avec les autorités chinoises et leur prête des navires de guerre.",
        "Il reste une vieille recette chinoise : l'amnistie, c'est-à-dire le pardon officiel. On pardonne aux bandits qui se rendent, on engage les meilleurs, et on les envoie chasser les autres. Comme si la police recrutait les cambrioleurs."
      ],
      histoire: [
        "Novembre 1809. La flotte de Zhang Bao répare ses navires dans une baie de Lantau, une île aujourd'hui à côté de l'aéroport de Hong Kong. La marine impériale et des navires portugais bloquent la sortie. On lance contre les pirates des brûlots, des bateaux en feu. Au bout de neuf jours, ils forcent le passage. L'empire n'a pas réussi à les détruire.",
        "Mais Zhang Bao avait appelé au secours le chef du drapeau noir, Guo Podai, et Guo Podai, jaloux de lui, n'est pas venu. En janvier 1810, il se rend avec ses hommes. L'empire le récompense d'un grade d'officier. Le message est passé : les premiers à se rendre seront les mieux servis.",
        "Zhang Bao tente de négocier en février : il veut garder des milliers d'hommes et 80 navires. Bai Ling refuse, tout s'arrête. Alors, le 17 avril, Zheng Yi Sao se présente au palais du gouverneur, à Canton, avec dix-sept femmes et enfants, sans armes. Elle a compris une chose : l'empire a autant besoin de cette paix qu'elle.",
        "Trois jours plus tard, 17 318 pirates se rendent, avec 226 navires et 1 315 canons. Chacun reçoit du porc, du vin et un peu d'argent. Plus d'une centaine sont exécutés, environ deux cents exilés, les autres rentrent chez eux. Zhang Bao devient officier et garde une petite flotte. Elle obtient le droit de l'épouser. Pour les marchands comme Howqua, la route du thé est enfin libre."
      ],
      cartes: [
        { titre: 'Le remède pire que le mal', texte: "En bloquant la mer, le gouverneur pousse les pirates vers les villages. Ce sont les paysans qui paient sa stratégie.", visuel: 'etau' },
        { titre: 'La fissure', texte: "La jalousie entre drapeau noir et drapeau rouge fait plus que tous les canons de l'empereur.", visuel: 'fracture' },
        { titre: 'Négocier désarmée', texte: "Venir avec des femmes et des enfants, c'est dire : je te fais confiance, et je n'ai pas peur. Personne n'avait osé.", visuel: 'palais' }
      ],
      frise: [
        { date: 'Novembre 1809', texte: "Les pirates, bloqués à Lantau, forcent le passage" },
        { date: 'Janvier 1810', texte: "Le chef du drapeau noir se rend et devient officier" },
        { date: '17 avril 1810', texte: "Zheng Yi Sao va négocier à Canton, sans armes" },
        { date: '20 avril 1810', texte: "Reddition de 17 318 pirates et 226 navires" }
      ],
      retenir: "L'empire ne gagne pas contre les pirates : il les achète. Zheng Yi Sao l'a compris, et elle négocie sa sortie au meilleur moment.",
      recul: [
        "Victoire ou aveu de faiblesse ? Les récits officiels chinois ont célébré la « pacification des mers ». Beaucoup d'historiens y voient plutôt un signal d'alarme : l'empire ne tenait plus ses côtes, et aucune grande réforme de la marine n'a suivi. Trente ans plus tard, les Anglais entreront par ce même passage, la bouche du Tigre.",
        "Les Portugais, eux, ont raconté une grande victoire navale, la leur. Les récits chinois les citent à peine. Même les dates des combats varient d'une source à l'autre. Quant au nombre de pirates, on lit parfois 80 000 : Dian Murray retient plutôt entre 40 000 et 70 000 pour toutes les flottes réunies."
      ],
      questions: [
        { type: 'choix', q: "Que se passe-t-il quand le gouverneur interdit aux bateaux de prendre la mer ?", options: ["Les pirates meurent de faim", "Les pirates remontent le fleuve et pillent les villages", "Les pirates partent au Japon"], bonne: 1, expl: "Privés de proies en mer, ils s'en prennent à l'intérieur des terres. La stratégie se retourne contre les paysans." },
        { type: 'choix', q: "Qu'est-ce qui a le plus affaibli les pirates ?", options: ["Une épidémie", "La jalousie entre deux de leurs chefs", "La marine portugaise à elle seule"], bonne: 1, expl: "Guo Podai, du drapeau noir, n'est pas venu au secours de Zhang Bao, puis s'est rendu le premier." },
        { type: 'vf', q: "Après sa reddition, Zhang Bao est devenu officier de l'empereur.", vrai: true, expl: "Vrai. Une vieille recette chinoise : pardonner aux bandits, et engager les meilleurs pour chasser les autres." }
      ],
      devinette: { type: 'choix', q: "Devine : que vendaient les Anglais aux Chinois pour payer leur thé, alors que c'était interdit ?", options: ["Des fusils", "De l'opium", "Des faux billets"], bonne: 1, expl: "De l'opium, une drogue tirée du pavot, cultivé en Inde. C'est le dernier épisode, et il change le destin de la Chine." }
    },
    {
      titre: 'Du thé contre du poison',
      accroche: "La vieille dame de Canton a survécu aux pirates. Elle va voir son empire perdre contre des marchands de drogue.",
      video: null,
      persos: ['lin', 'howqua', 'zys'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Destroying_Chinese_war_junks%2C_by_E._Duncan_%281843%29.jpg/960px-Destroying_Chinese_war_junks%2C_by_E._Duncan_%281843%29.jpg', legende: "Janvier 1841 : le Nemesis, un vapeur anglais en fer (à droite), fait exploser des jonques de guerre chinoises, près de Canton.", credit: 'Edward Duncan, 1843, domaine public' },
      contexte: [
        "Souviens-toi du premier épisode : les Anglais veulent du thé, les Chinois ne veulent rien en échange, et tout l'argent part en Chine. Au XIXe siècle, les Anglais trouvent la solution : l'opium, une drogue qui se fume et rend très dépendant. Ils le font cultiver en Inde, qu'ils dominent.",
        "L'opium est interdit en Chine. La Compagnie anglaise des Indes orientales, une entreprise si puissante qu'elle a sa propre armée, le vend donc aux enchères en Inde à des marchands privés, qui le passent en contrebande. Elle garde les mains propres, et l'argent.",
        "Vers 1810, environ 4 000 caisses arrivent chaque année. À la fin des années 1830, c'est près de dix fois plus. Des soldats, des fonctionnaires, des ouvriers deviennent dépendants. Et le courant s'inverse : c'est maintenant l'argent chinois qui part à l'étranger.",
        "Or les paysans paient leurs impôts en argent. Quand l'argent devient rare, il coûte plus cher : il faut vendre plus de riz pour payer la même taxe. L'opium appauvrit donc même ceux qui n'en fument pas."
      ],
      histoire: [
        "Canton, mars 1839. Un haut fonctionnaire arrive de Pékin avec tous les pouvoirs : Lin Zexu, réputé incorruptible. Il fait arrêter plus de 1 700 trafiquants chinois, puis encercle le quartier des étrangers : personne ne sort tant que l'opium n'est pas livré. Howqua, garant des Anglais, est menacé de mort. Il a 70 ans et vend aux étrangers depuis toujours.",
        "Les Anglais livrent plus de 20 000 caisses. En juin, Lin fait creuser d'immenses bassins au bord de l'eau, et ses ouvriers mélangent la drogue à du sel et à de la chaux. Il faut 23 jours pour tout détruire. Avant, il a écrit un texte pour s'excuser auprès de la mer de la salir ainsi. Il écrit aussi à la reine Victoria : si ce poison fait du mal chez vous, pourquoi l'envoyer chez nous ? La lettre ne lui parviendra sans doute jamais.",
        "À Londres, les marchands réclament réparation. Au Parlement, on débat : une guerre pour de la drogue ? Une motion contre la guerre est rejetée de neuf voix, 271 contre 262. Les navires anglais, dont un vapeur en fer capable de remonter les fleuves, écrasent les jonques de l'empire. En 1842, la Chine signe le traité de Nankin : 21 millions de dollars, cinq ports ouverts, et l'île de Hong Kong donnée à l'Angleterre.",
        "Et Zheng Yi Sao ? Zhang Bao est mort en 1822, colonel. Elle vit près de Canton, où elle tiendrait une maison de jeu. En 1840, en pleine guerre, elle ose encore attaquer en justice un fonctionnaire qu'elle accuse d'avoir volé l'argent de son mari. C'est Lin Zexu qui fait rejeter sa plainte. Elle meurt en 1844, vers 69 ans, libre. Née au sommet de l'empire, elle l'a vu tomber."
      ],
      cartes: [
        { titre: 'Le piège', texte: "Du thé contre une drogue. L'Angleterre a trouvé quoi vendre à un pays qui n'avait besoin de rien.", visuel: 'balance' },
        { titre: "L'homme intègre", texte: "Lin Zexu avait raison sur l'opium. L'empereur en fait pourtant le coupable de la défaite et l'exile à l'autre bout de l'empire.", visuel: 'etoile' },
        { titre: 'La porte forcée', texte: "Fini Canton et ses marchands : cinq ports ouverts, une île perdue. Tout ce que l'empereur avait refusé en 1793, ou presque.", visuel: 'fracture' }
      ],
      frise: [
        { date: '1822', texte: "Mort de Zhang Bao, devenu colonel" },
        { date: 'Juin 1839', texte: "Lin Zexu fait détruire plus de 20 000 caisses d'opium" },
        { date: 'Avril 1840', texte: "Le Parlement anglais rejette de neuf voix une motion contre la guerre" },
        { date: 'Août 1842', texte: "Traité de Nankin : cinq ports ouverts, Hong Kong cédée" },
        { date: '1843', texte: "Mort du marchand Howqua" },
        { date: '1844', texte: "Mort de Zheng Yi Sao, près de Canton" },
        { date: '1997', texte: "Le Royaume-Uni rend Hong Kong à la Chine" }
      ],
      retenir: "Pour payer son thé, l'Angleterre a drogué la Chine, puis lui a fait la guerre quand elle a dit stop. Cette humiliation pèse encore sur la façon dont la Chine regarde l'Occident.",
      recul: [
        "Une guerre pour l'opium, vraiment ? En Chine, le nom dit tout. À l'époque, le gouvernement anglais parlait plutôt d'honneur, de biens confisqués et de liberté du commerce. Des historiens ajoutent d'autres causes : le refus anglais d'obéir aux lois chinoises, la pression des marchands, le mépris des deux côtés. Peu nient aujourd'hui que, sans l'opium, elle n'aurait pas éclaté à ce moment-là. Signe de gêne : le traité de Nankin fait payer l'opium détruit, mais ne dit pas un mot du trafic qui continue.",
        "La Chine était-elle condamnée ? Les historiens citent ses faiblesses : une marine éclatée entre provinces, un État pauvre, une cour mal informée. Mais une autre issue était possible : une partie des conseillers de l'empereur proposait de légaliser l'opium et de le taxer, plutôt que d'affronter les Anglais.",
        "Aujourd'hui, les écoles chinoises enseignent 1839 comme le début du « siècle d'humiliation », qui se termine en 1949 avec l'arrivée des communistes au pouvoir. Le récit s'appuie sur des faits réels. Il est aussi utile au pouvoir actuel, qui se présente comme celui qui a relevé le pays. Et la légende qui fait de Zheng Yi Sao une conseillère de Lin Zexu contre les Anglais ? Aucune source sérieuse ne la confirme. La seule trace sûre entre eux, c'est ce procès perdu."
      ],
      questions: [
        { type: 'choix', q: "Pourquoi les Anglais se sont-ils mis à vendre de l'opium en Chine ?", options: ["Pour soigner les malades", "Pour payer leur thé sans vider leurs caisses d'argent", "À la demande de l'empereur"], bonne: 1, expl: "Les Chinois n'achetaient presque rien d'autre. L'opium, cultivé en Inde et interdit en Chine, a inversé le courant de l'argent." },
        { type: 'choix', q: "Qu'est-ce que la Chine perd avec le traité de Nankin, en 1842 ?", options: ["Macao", "L'île de Hong Kong", "Le Tibet"], bonne: 1, expl: "Hong Kong devient anglaise, et le restera jusqu'en 1997. Macao, elle, était portugaise depuis longtemps." },
        { type: 'vf', q: "Lin Zexu, qui a fait détruire l'opium, a fini couvert d'honneurs par l'empereur après la guerre.", vrai: false, expl: "Légende. L'empereur lui a reproché la défaite et l'a exilé tout à l'ouest. Il a été réhabilité ensuite, et c'est aujourd'hui un héros national." }
      ],
      devinette: { type: 'vf', q: "Vrai ou faux : enfant, Jane Goodall est restée cachée des heures dans un poulailler, au point que sa famille a appelé la police.", vrai: true, expl: "Vrai. Elle voulait voir comment une poule pond un œuf. C'est le début de la semaine suivante, consacrée à sa vie." }
    }
  ]
});
