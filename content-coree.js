// Semaine 5 : la Corée du Nord aujourd'hui, à travers une famille (inventée) de Hyesan.
window.SEMAINES = window.SEMAINES || [];
window.SEMAINES.push({
  id: 'coree',
  titre: "La Corée du Nord aujourd'hui",
  sousTitre: "Une famille de Hyesan, à la frontière chinoise : les prix, le logement, les séries interdites, la surveillance",
  rappel: 'Qui sont les Ri ?',
  titreHistoire: 'Chez les Ri, à Hyesan',
  fil: "La vie des Ri",
  resumeFrise: "De la famine des années 1990 au riz qui triple en 2026, en un coup d'œil.",
  famille: "Les Ri n'existent pas : on a dû les inventer, parce qu'une vraie famille risquerait la prison si on racontait sa vie. Mais tout ce qui leur arrive vient de témoignages de Nord-Coréens qui ont fui, de sources anonymes dans le pays et des rapports de l'ONU. Quand on ne sait pas, on te le dit.",
  personnages: [
    { id: 'sunhee', nom: 'Sun-hee', qui: 'la mère', role: "Kang Sun-hee, 47 ans, vend du maïs, des cigarettes et des vêtements chinois au marché de Hyesan. C'est elle qui fait vivre la famille.", peau: '#EBC9A4', cheveux: '#1A1412', coupe: 'queue', fond: '#F5A38C' },
    { id: 'cholho', nom: 'Chol-ho', qui: 'le père', role: "Ri Chol-ho, 50 ans, ouvrier à la mine de cuivre de Hyesan. Il a un poste d'État, obligatoire, qui ne le nourrit pas.", peau: '#DDB48E', cheveux: '#1A1412', coupe: 'court', fond: '#9EC5F0' },
    { id: 'unha', nom: 'Un-ha', qui: 'la fille', role: "Ri Un-ha, 17 ans, lycéenne. Elle regarde en cachette des séries sud-coréennes sur une clé USB.", peau: '#EFCFAE', cheveux: '#1A1412', coupe: 'long', fond: '#8FD7B9' },
    { id: 'okja', nom: 'Ok-ja', qui: 'la grand-mère', role: "Pak Ok-ja, 76 ans, la mère de Sun-hee. Elle a survécu à la grande famine des années 1990.", peau: '#E4BE98', cheveux: '#B8B4AE', coupe: 'chignon', lunettes: true, fond: '#C9B8F2' }
  ],
  jours: [
    {
      titre: 'Un mois de paie, un demi-kilo de riz',
      accroche: "Le père reçoit son salaire. Avec, il ne peut même pas acheter un kilo de riz.",
      video: null,
      persos: ['cholho', 'sunhee'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Hyesan_from_changbai.jpg', legende: "Hyesan, dans le nord de la Corée du Nord, vue depuis la Chine, de l'autre côté du fleuve Yalu, en hiver. C'est ici que vivent les Ri.", credit: 'Wikimedia Commons, CC BY-SA 3.0' },
      contexte: [
        "La Corée du Nord, c'est la moitié nord de la péninsule coréenne, coupée en deux depuis 1945. Environ 26 millions d'habitants, gouvernés par la même famille depuis trois générations : Kim Il-sung, son fils Kim Jong-il, puis depuis 2011 son petit-fils Kim Jong-un.",
        "En théorie, l'État s'occupe de tout : il te donne un travail, un logement, et autrefois ta nourriture, avec des tickets de rationnement. Tu ne choisis pas ton emploi : l'État t'affecte à un poste, souvent pour la vie, et ne pas s'y présenter est puni.",
        "Le salaire officiel ne vaut presque rien. Imagine qu'on te paie 20 € par mois alors que le kilo de riz coûte 50 € : tu vas quand même au travail parce que c'est obligatoire, mais tu vis d'autre chose.",
        "Le won est la monnaie nord-coréenne. Comme personne n'a confiance en lui, on compte en yuans chinois ou en dollars dès qu'il s'agit de grosses sommes. Fin octobre 2026, un dollar s'échange contre environ 69 000 wons au marché."
      ],
      histoire: [
        "Hyesan, octobre 2026, une ville d'environ 200 000 habitants collée à la frontière chinoise. Ri Chol-ho, le père, 50 ans, ouvrier à la mine de cuivre, reçoit sa paie : 50 000 wons sur le papier. On lui en retire 30 000 pour des « contributions » : chantiers de l'État, fournitures de l'école, aide aux paysans. Il lui reste 20 000 wons, environ 25 centimes d'euro.",
        "Ce jour-là, au marché, le kilo de riz vaut 52 000 wons. En janvier, il en valait autour de 18 000. Avec un mois de travail, Chol-ho peut acheter moins d'un demi-kilo de riz. La famille mange surtout du maïs, deux à trois fois moins cher, et même ça, son salaire ne le paie pas.",
        "Celle qui fait vivre la maison, c'est sa femme, Kang Sun-hee, 47 ans. Chaque matin, elle part au marché vendre du maïs, des cigarettes chinoises et ce qu'elle trouve. Comme dans beaucoup de familles nord-coréennes, l'homme garde le poste officiel, et la femme gagne l'argent."
      ],
      cartes: [
        { titre: 'Le salaire fantôme', texte: "Le salaire de l'État couvre à peine quelques jours de maïs. Il sert surtout à prouver qu'on travaille, ce qui est obligatoire.", visuel: 'tirelire' },
        { titre: 'Le riz a triplé', texte: "Entre janvier et octobre 2026, le prix du riz a presque triplé, alors que les salaires n'ont pas bougé. Chaque mois, les familles s'appauvrissent.", visuel: 'balance' },
        { titre: 'Les femmes au marché', texte: "Ce sont surtout les femmes qui nourrissent les familles, en vendant au marché. Les hommes, eux, restent attachés à leur poste d'État.", visuel: 'casserole' }
      ],
      frise: [
        { date: '1945', texte: "La Corée est coupée en deux : le Nord sous influence soviétique, le Sud sous influence américaine" },
        { date: 'Janvier 2026', texte: "Le kilo de riz vaut environ 18 000 wons" },
        { date: 'Octobre 2026', texte: "Il dépasse 50 000 wons, du jamais vu depuis 2009" }
      ],
      retenir: "En Corée du Nord, le salaire de l'État ne nourrit plus personne : un mois de paie n'achète même pas un kilo de riz. Ce sont les marchés, souvent tenus par des femmes, qui font vivre les familles.",
      questions: [
        { type: 'choix', q: "En Corée du Nord, qui fait le plus souvent vivre la famille ?", options: ["Le père, grâce à son salaire d'État", "La mère, grâce au marché", "Les grands-parents, grâce à leur retraite"], bonne: 1, expl: "La mère, le plus souvent. Le salaire d'État ne vaut presque rien : c'est le commerce au marché qui nourrit la famille." },
        { type: 'vf', q: "Un ouvrier nord-coréen peut choisir librement son emploi.", vrai: false, expl: "Faux. C'est l'État qui affecte chacun à un poste, souvent pour la vie, et ne pas s'y présenter est puni." },
        { type: 'choix', q: "Pourquoi les Nord-Coréens comptent-ils les grosses sommes en yuans ou en dollars ?", options: ["C'est obligatoire", "Personne n'a confiance dans le won", "Le won n'existe plus"], bonne: 1, expl: "Le won perd sans cesse de sa valeur, et l'État a déjà effacé les économies des gens. Les devises étrangères sont plus sûres." }
      ],
      devinette: { type: 'choix', q: "Devine : comment le régime nord-coréen a-t-il appelé la famine des années 1990 ?", options: ["La Grande Disette", "La Marche pénible", "L'Hiver noir"], bonne: 1, expl: "« La Marche pénible », un nom emprunté à un épisode héroïque de la guérilla de Kim Il-sung. C'est l'épisode suivant." }
    },
    {
      titre: 'La Marche pénible',
      accroche: "Dans les années 1990, la grand-mère voit les rations s'arrêter. Pour survivre, elle fait ce qui est interdit.",
      video: null,
      persos: ['okja', 'sunhee'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/North_Korea_-_Samjiyon_road_%285977167736%29.jpg/960px-North_Korea_-_Samjiyon_road_%285977167736%29.jpg', legende: "Une route près de Samjiyon, dans la même province que Hyesan, au pied du mont Paektu. Pendant la famine, des foules marchaient sur ces routes à la recherche de nourriture.", credit: 'Roman Harak, CC BY-SA 2.0' },
      contexte: [
        "Jusqu'aux années 1990, la Corée du Nord vit sous perfusion de l'Union soviétique, qui lui vend du pétrole, des engrais et des machines à prix d'ami. En 1991, l'URSS disparaît, et la perfusion s'arrête.",
        "Sans pétrole, plus de tracteurs ni d'engrais. Sans électricité, les usines s'arrêtent. Puis en 1995, des inondations énormes noient les rizières. La production de nourriture s'effondre.",
        "Le rationnement, ce système où l'État distribue la nourriture avec des tickets, cesse de fonctionner presque partout, sauf à Pyongyang et pour l'armée. Des millions de gens qui attendaient tout de l'État n'ont plus rien.",
        "Le régime appelle cette période « la Marche pénible », d'après une longue marche dans la neige de la guérilla de Kim Il-sung contre les Japonais, en 1938. Le message : souffrir en héros, sans se plaindre."
      ],
      histoire: [
        "Pak Ok-ja, la grand-mère, a aujourd'hui 76 ans. En 1996, elle en avait 46 et travaillait dans une usine textile de Hyesan qui ne tournait plus. Un jour, la distribution de rations s'arrête. On lui dit d'attendre. Elle attend des semaines.",
        "Ok-ja raconte les soupes d'écorce de pin et d'herbes, les voisins qui ne se réveillent plus, les enfants errants autour des gares qu'on surnomme « kkotjebi », les hirondelles. Son mari meurt en 1997. Elle ne dit jamais qu'il est mort de faim : on dit « il est tombé malade ».",
        "Pour survivre, elle fait ce qui était interdit : elle vend ses casseroles, puis des galettes de maïs dans la rue. Des milliers de femmes font pareil. Sans le savoir, elles inventent les marchés qui font encore vivre le pays trente ans plus tard. Sa fille Sun-hee, qui a 17 ans, apprend le métier avec elle."
      ],
      cartes: [
        { titre: 'La fin de la perfusion', texte: "Quand l'URSS disparaît en 1991, la Corée du Nord perd son pétrole et ses engrais à bas prix. Toute l'économie s'arrête.", visuel: 'chute' },
        { titre: 'Plus de tickets', texte: "Le rationnement s'effondre : l'État, qui promettait de nourrir tout le monde, ne nourrit plus que la capitale et l'armée.", visuel: 'ticket' },
        { titre: 'Les marchés nés de la faim', texte: "Les femmes vendent pour survivre. C'est illégal, mais l'État ferme les yeux : il n'a rien d'autre à offrir.", visuel: 'casserole' }
      ],
      frise: [
        { date: '1991', texte: "Fin de l'URSS : la Corée du Nord perd son principal soutien" },
        { date: 'Été 1995', texte: "Inondations géantes, les récoltes sont détruites" },
        { date: '1996', texte: "Les rations s'arrêtent à Hyesan ; Ok-ja commence à vendre dans la rue" },
        { date: '1997', texte: "Pire moment de la famine, l'aide alimentaire internationale arrive en masse" }
      ],
      retenir: "Après la fin de l'URSS, la Corée du Nord connaît une famine terrible au milieu des années 1990. L'État ne nourrit plus que la capitale et l'armée, et les gens survivent en inventant des marchés.",
      recul: "Combien de morts ? Personne ne le sait, et les estimations vont de un à dix. Des responsables nord-coréens auraient admis environ 220 000 morts devant une délégation américaine en 1999. Des démographes qui ont étudié le recensement nord-coréen de 2008, comme Thomas Spoorenberg et Daniel Schwekendiek, arrivent à entre 240 000 et 420 000 morts en trop. Les économistes américains Stephan Haggard et Marcus Noland retiennent 600 000 à 1 million. Des ONG sud-coréennes et des transfuges ont avancé 2 à 3,5 millions, mais en extrapolant à tout le pays des témoignages venus des régions les plus touchées, ce que les démographes jugent exagéré. Ce qui fait consensus : ce n'est pas qu'une catastrophe naturelle. Le régime a tardé à demander de l'aide, a gardé la nourriture pour l'armée et la capitale, et a laissé mourir les provinces du nord-est, jugées moins fidèles, comme celle de Hyesan. Ça aurait pu tourner autrement : à la même époque, la Chine avait autorisé ses paysans à vendre leurs récoltes, et la faim y avait reculé.",
      questions: [
        { type: 'choix', q: "Qu'est-ce qui a fait plonger l'économie nord-coréenne au début des années 1990 ?", options: ["Une guerre avec le Sud", "La disparition de l'URSS, qui lui vendait pétrole et engrais à bas prix", "Une épidémie"], bonne: 1, expl: "Sans le pétrole et les engrais soviétiques, plus de tracteurs, plus d'électricité, plus de récoltes. Les inondations de 1995 ont achevé le travail." },
        { type: 'vf', q: "Pendant la famine, l'État a continué à nourrir en priorité la capitale et l'armée.", vrai: true, expl: "Vrai. Les provinces du nord-est, comme celle de Hyesan, ont été les plus abandonnées." },
        { type: 'choix', q: "Que sont devenus les petits commerces de survie lancés par les femmes pendant la famine ?", options: ["Ils ont été interdits pour toujours", "Les marchés qui font vivre le pays aujourd'hui", "Des entreprises d'État"], bonne: 1, expl: "Les marchés nés de la faim sont aujourd'hui la vraie économie du pays." }
      ],
      devinette: { type: 'vf', q: "Vrai ou faux : un jour, l'État nord-coréen a effacé du jour au lendemain une grande partie des économies de ses habitants.", vrai: true, expl: "Vrai, en 2009. La famille Ri l'a payé cher. C'est l'épisode suivant." }
    },
    {
      titre: "Le jour où l'argent a disparu",
      accroche: "La mère a tout misé sur le marché. Une nuit de 2009, ses économies deviennent du papier.",
      video: null,
      persos: ['sunhee', 'cholho'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/North_Korea_%285015282819%29.jpg/960px-North_Korea_%285015282819%29.jpg', legende: "Deux femmes préparent de la nourriture sur un trottoir, en Corée du Nord. Le photographe raconte qu'elles se sont enfuies juste après la photo : le petit commerce de rue reste mal vu.", credit: 'Roman Harak, CC BY-SA 2.0' },
      contexte: [
        "Les marchés s'appellent « jangmadang ». Les images satellites en montrent plus de 400 officiels dans le pays, sans compter les marchés sauvages. On y trouve du riz, des vêtements chinois, des téléphones, des médicaments.",
        "Le régime a un rapport ambigu avec eux. Il en a besoin, parce que c'est là que les gens se nourrissent. Il en a peur, parce que quelqu'un qui gagne son argent seul dépend moins de l'État. Alors il les tolère, les taxe, puis serre la vis régulièrement.",
        "Une réforme monétaire, c'est quand un État remplace ses billets par de nouveaux. En 2009, 100 anciens wons deviennent 1 nouveau won. Ça peut être une simple simplification, comme le passage aux nouveaux francs en France en 1960. Mais ici, on n'a le droit d'échanger qu'une petite somme par personne : le reste ne vaut plus rien.",
        "Depuis le Covid en 2020, l'État reprend la main : frontière fermée, commerce privé avec la Chine presque arrêté, et magasins d'État de céréales censés remplacer les vendeurs privés de riz."
      ],
      histoire: [
        "Novembre 2009. Sun-hee, la mère, a 30 ans et tient un étal de vêtements chinois au marché de Hyesan. En dix ans, elle a mis de côté l'équivalent de plusieurs années de salaire, en wons, cachés sous le plancher.",
        "Le 30 novembre, la réforme tombe : chacun peut échanger au maximum 100 000 anciens wons, puis 150 000. Les économies de Sun-hee partent en fumée en une nuit. Les marchés sont fermés, les prix s'envolent. Dans tout le pays, des gens se suicident, et d'autres osent protester, chose presque inédite.",
        "Quelques semaines plus tard, le régime recule et rouvre les marchés. Le responsable de la réforme, Pak Nam-gi, aurait été fusillé en 2010, selon des médias sud-coréens. Sun-hee, elle, a retenu la leçon : depuis, elle garde ses économies en yuans chinois, jamais en wons."
      ],
      cartes: [
        { titre: 'Le marché qui nourrit', texte: "Plus de 400 marchés officiels, et des milliers de vendeuses. C'est la vraie économie du pays, tolérée mais jamais protégée.", visuel: 'balance' },
        { titre: 'Une nuit, plus d\'économies', texte: "En 2009, la réforme monétaire efface l'épargne des familles en wons. Le régime voulait casser les commerçants devenus trop riches.", visuel: 'tirelire' },
        { titre: "L'État serre la vis", texte: "Depuis 2020, frontière fermée et magasins d'État : le régime essaie de reprendre le contrôle de la nourriture.", visuel: 'etau' }
      ],
      frise: [
        { date: '30 novembre 2009', texte: "Réforme monétaire : les économies en wons sont effacées" },
        { date: 'Mars 2010', texte: "Le responsable de la réforme, Pak Nam-gi, aurait été fusillé" },
        { date: '2020', texte: "Covid : la frontière avec la Chine est fermée, le commerce privé s'effondre" }
      ],
      retenir: "Les marchés nés de la famine font vivre la Corée du Nord, mais le régime peut tout reprendre du jour au lendemain, comme en 2009 quand il a effacé les économies des gens. Depuis, on n'y fait plus confiance qu'aux yuans et aux dollars.",
      questions: [
        { type: 'choix', q: "Comment s'appellent les marchés nord-coréens ?", options: ["Les jangmadang", "Les hanbok", "Les inminban"], bonne: 0, expl: "Les jangmadang. Le hanbok est la robe traditionnelle, et l'inminban, tu le découvriras bientôt." },
        { type: 'vf', q: "Lors de la réforme monétaire nord-coréenne, chacun pouvait échanger toutes ses économies contre les nouveaux billets.", vrai: false, expl: "Faux. L'échange était plafonné à une petite somme par personne : le reste est devenu du papier." },
        { type: 'choix', q: "Pourquoi le régime se méfie-t-il des marchés ?", options: ["Ils vendent trop cher", "Quelqu'un qui gagne son argent seul dépend moins de l'État", "Ils sont tenus par des étrangers"], bonne: 1, expl: "Un régime qui contrôle tout a peur des gens qui n'ont plus besoin de lui pour manger." }
      ],
      devinette: { type: 'choix', q: "Devine : sur quoi les séries sud-coréennes entrent-elles le plus souvent en Corée du Nord ?", options: ["Des livres", "Des clés USB et des cartes mémoire", "Des cassettes audio"], bonne: 1, expl: "Des clés USB et des cartes micro-SD, faciles à cacher. C'est l'épisode suivant." }
    },
    {
      titre: "La clé USB d'Un-ha",
      accroche: "La fille regarde une série sud-coréenne sous sa couverture. Elle sait ce qu'elle risque.",
      video: null,
      persos: ['unha', 'sunhee'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Propaganda_poster_in_a_primary_school_-_DPRK_%282604154887%29.jpg/960px-Propaganda_poster_in_a_primary_school_-_DPRK_%282604154887%29.jpg', legende: "Affiche dans une école primaire nord-coréenne : des enfants écrasent un soldat américain. Dès l'école, on apprend que les Américains et leurs alliés du Sud sont l'ennemi.", credit: '(stephan), CC BY-SA 2.0' },
      contexte: [
        "En Corée du Nord, il n'y a pas d'internet pour la population : seulement un réseau national fermé, avec quelques sites contrôlés. Les télévisions et les radios sont bloquées sur les chaînes d'État, et la police vérifie qu'on ne les a pas trafiquées.",
        "Pourtant, les films et séries sud-coréens circulent depuis les années 2000, passés en contrebande depuis la Chine sur des DVD, puis sur des clés USB et des cartes mémoire. On les regarde sur de petits lecteurs chinois.",
        "Pourquoi le régime en a-t-il si peur ? Parce que ces séries montrent un Sud riche, plein de voitures et de nourriture, alors que la propagande décrit un Sud misérable sous la botte américaine. Une simple série d'amour suffit à démonter des décennies de mensonges.",
        "En décembre 2020, une loi « contre la pensée et la culture réactionnaires » punit de 5 à 15 ans de camp de travail le fait de regarder des contenus sud-coréens. Les diffuser peut valoir la prison à vie ou la mort. Une loi de 2023 interdit même de parler comme dans les séries, par exemple d'appeler son petit ami « oppa »."
      ],
      histoire: [
        "Un-ha, la fille des Ri, 17 ans, a une clé USB cousue dans la doublure de son manteau. Dessus : une série sud-coréenne qu'une amie lui a prêtée. Le soir, quand le courant revient, elle la regarde sous la couverture, sur un vieux lecteur chinois, le son au minimum.",
        "Elle sait ce qu'elle risque. Vers 2022, deux garçons de 16 ans ont été condamnés à 12 ans de travaux forcés, devant des centaines d'élèves réunis dans un stade, pour avoir regardé des séries sud-coréennes. La vidéo de ce procès public, sortie clandestinement, a été diffusée par la BBC en 2024.",
        "Sa mère, Sun-hee, a peur et en même temps elle comprend. Elle-même regardait des films chinois en cachette dans les années 2000. À l'époque, quelques billets glissés au policier réglaient l'affaire. Depuis 2020, les peines sont si lourdes que même les policiers ont peur d'être dénoncés s'ils ferment les yeux."
      ],
      cartes: [
        { titre: "Pas d'internet", texte: "Un réseau national fermé, des télés bloquées sur les chaînes d'État : l'information vient presque uniquement du régime.", visuel: 'silence' },
        { titre: "Le Sud à l'écran", texte: "Les séries sud-coréennes montrent un pays riche, à l'opposé de ce que raconte la propagande. C'est ça qui fait peur au régime.", visuel: 'etoile' },
        { titre: 'Une loi pour terrifier', texte: "Depuis 2020 : jusqu'à 15 ans de camp pour avoir regardé, la mort pour avoir diffusé. Et des procès publics pour que tout le monde voie.", visuel: 'cadenas' }
      ],
      frise: [
        { date: 'Années 2000', texte: "Les séries sud-coréennes commencent à circuler en contrebande" },
        { date: 'Décembre 2020', texte: "Loi contre la « pensée réactionnaire » : jusqu'à 15 ans de camp pour une série" },
        { date: '2022', texte: "Deux garçons de 16 ans condamnés à 12 ans de travaux forcés, devant un stade d'élèves (date probable)" },
        { date: '2023', texte: "Une loi interdit de parler « à la sud-coréenne »" }
      ],
      retenir: "En Corée du Nord, regarder une série sud-coréenne peut mener au camp de travail, et la diffuser à la mort. Le régime a peur de ces images qui montrent un Sud riche, à l'opposé de sa propagande.",
      recul: "Comment sait-on tout ça ? Le régime n'a jamais publié le texte de la loi de 2020 : il a été obtenu par des médias spécialisés installés à Séoul, comme le Daily NK, fondé par des transfuges et des militants. L'ONU, dans son rapport de septembre 2025 fondé sur 314 témoins qui ont fui, confirme des exécutions depuis 2020 pour avoir diffusé des films étrangers. Mais personne ne peut les compter : chaque exécution n'est connue que par quelques témoins. Les historiens y voient pourtant un signe paradoxal : si le régime durcit autant les peines, c'est que les séries circulent beaucoup, et que la propagande seule ne suffit plus à tenir la jeunesse.",
      questions: [
        { type: 'vf', q: "En Corée du Nord, n'importe qui peut accéder à internet s'il en a les moyens.", vrai: false, expl: "Faux. La population n'a accès qu'à un réseau national fermé. Internet est réservé à une poignée de gens autorisés." },
        { type: 'choix', q: "Pourquoi le régime craint-il tant les séries sud-coréennes ?", options: ["Elles sont trop violentes", "Elles montrent un Sud riche qui contredit la propagande", "Elles sont en anglais"], bonne: 1, expl: "La propagande décrit un Sud misérable. Une série suffit à montrer le contraire." },
        { type: 'choix', q: "Depuis la loi de 2020, que risque-t-on pour avoir diffusé des séries sud-coréennes ?", options: ["Une amende", "Quelques jours de prison", "La prison à vie, voire la mort"], bonne: 2, expl: "Regarder peut valoir jusqu'à 15 ans de camp. Diffuser peut mener à la peine de mort." }
      ],
      devinette: { type: 'vf', q: "Vrai ou faux : en Corée du Nord, on n'a pas le droit de vendre son logement, et pourtant les logements se vendent.", vrai: true, expl: "Vrai. Officiellement tout appartient à l'État, mais on échange en douce le droit d'y habiter, payé en dollars ou en yuans. C'est l'épisode suivant." }
    },
    {
      titre: 'Un toit, payé en yuans',
      accroche: "Vendre sa maison est interdit. Pourtant les prix flambent, et tout se paie en devises.",
      video: null,
      persos: ['okja', 'cholho'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Apartment_Blocks%2C_Pyongyang%2C_North_Korea.jpg/960px-Apartment_Blocks%2C_Pyongyang%2C_North_Korea.jpg', legende: "Immeubles d'habitation à Pyongyang, la capitale. Vivre à Pyongyang est un privilège réservé aux familles jugées fidèles au régime.", credit: 'Kok Leng Yeo, CC BY 2.0' },
      contexte: [
        "Officiellement, tous les logements appartiennent à l'État. On reçoit un « permis d'habiter », un papier qui donne le droit de vivre à une adresse. Vendre son logement est interdit.",
        "Dans les faits, depuis la famine, un vrai marché immobilier existe : on « échange » son permis contre de l'argent, en payant des fonctionnaires pour tamponner les papiers. C'est comme si tu vendais ton HLM en faisant passer ça pour un simple déménagement.",
        "Les prix se comptent en dollars ou en yuans, jamais en wons. À Hyesan, en août 2025, une petite maison de plain-pied valait 15 000 yuans, environ 1 800 €, puis 17 500 yuans un mois plus tard, uniquement parce que le won s'effondrait.",
        "Où l'on habite dépend aussi du « songbun », un classement des familles selon leur fidélité supposée au régime, hérité des parents et des grands-parents. Les familles de héros de guerre vivent à Pyongyang. Celles d'anciens propriétaires, de commerçants ou de gens partis au Sud sont tout en bas, souvent envoyées dans les provinces du nord, comme celle de Hyesan."
      ],
      histoire: [
        "Les Ri vivent dans une maison basse de Hyesan : deux pièces chauffées au charbon par un conduit sous le sol. L'eau courante marche quelques heures par jour, l'électricité aussi, et il faut quand même payer la facture.",
        "La grand-mère, Ok-ja, rêve qu'Un-ha aille un jour étudier à Pyongyang. Mais le songbun de la famille est mauvais : le père d'Ok-ja tenait une petite boutique avant la guerre. Et même un bon songbun ne suffit pas : un appartement dans la capitale demande des relations et des milliers de dollars de pots-de-vin.",
        "À Pyongyang, dans les tours neuves de la rue Ryomyong inaugurée en 2017, ce sont les étages du bas qui valent le plus cher, à l'inverse de chez nous. La raison : avec les coupures d'électricité, l'ascenseur tombe souvent en panne, et personne ne veut monter quarante étages à pied avec ses sacs."
      ],
      cartes: [
        { titre: 'Interdit, et pourtant', texte: "Le logement appartient à l'État, mais on revend en douce son « permis d'habiter », en dollars ou en yuans.", visuel: 'carnet' },
        { titre: 'Le songbun', texte: "Un classement des familles selon leur fidélité, hérité des grands-parents. Il décide où tu vis, où tu étudies, quel travail tu fais.", visuel: 'chaine' },
        { titre: 'Les étages du bas', texte: "À Pyongyang, sans électricité fiable, pas d'ascenseur : le rez-de-chaussée vaut plus cher que le 40e étage.", visuel: 'palais' }
      ],
      frise: [
        { date: '1958', texte: "Grande campagne de classement des familles selon leur fidélité, le songbun" },
        { date: 'Avril 2017', texte: "Inauguration de la rue Ryomyong et de ses tours à Pyongyang" },
        { date: 'Août 2025', texte: "À Hyesan, le prix d'une maison passe de 15 000 à 17 500 yuans en un mois" }
      ],
      retenir: "En Corée du Nord, le logement appartient à l'État, mais un marché noir de l'immobilier s'est installé, payé en devises. Où tu vis dépend surtout de ta famille : le songbun, un classement hérité de tes grands-parents.",
      questions: [
        { type: 'choix', q: "Qu'est-ce que le songbun ?", options: ["Un plat traditionnel", "Un classement des familles selon leur fidélité supposée au régime", "Un impôt sur le logement"], bonne: 1, expl: "Hérité des parents et grands-parents, il décide en grande partie où l'on vit, ce qu'on étudie et quel travail on fait." },
        { type: 'vf', q: "À Pyongyang, les appartements des étages élevés sont les plus recherchés.", vrai: false, expl: "Faux. Avec les coupures de courant, les ascenseurs tombent en panne : les étages du bas valent plus cher." },
        { type: 'choix', q: "En quelle monnaie se paie un logement en Corée du Nord ?", options: ["En wons", "En dollars ou en yuans", "En sacs de riz"], bonne: 1, expl: "Personne ne veut de wons pour une grosse somme : ils perdent leur valeur trop vite." }
      ],
      devinette: { type: 'choix', q: "Devine : en Corée du Nord, qui surveille le plus souvent ton immeuble et signale les visiteurs ?", options: ["Un policier en uniforme", "Une voisine, cheffe du groupe d'habitants", "Une caméra"], bonne: 1, expl: "Une voisine, qui dirige un groupe de 20 à 40 familles et rend des comptes à la police. C'est l'épisode suivant." }
    },
    {
      titre: 'Les yeux des voisins',
      accroche: "23 heures, on frappe chez les Ri. Contrôle surprise.",
      video: null,
      persos: ['sunhee', 'unha'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Korean_Peninsula_at_night_from_space.jpg/960px-Korean_Peninsula_at_night_from_space.jpg', legende: "La péninsule coréenne vue de nuit depuis l'espace : le Sud illuminé, le Nord presque entièrement noir, à part un point, Pyongyang.", credit: 'NASA Earth Observatory, domaine public' },
      contexte: [
        "Chaque famille fait partie d'un « inminban », un groupe de voisinage de 20 à 40 foyers. Sa cheffe, souvent une femme du quartier, note qui reçoit qui et qui dort où, et transmet à la police. Tout visiteur qui passe la nuit doit être déclaré.",
        "Chaque semaine, adultes et enfants participent à une séance d'« autocritique », au travail ou à l'école : chacun doit avouer une faute, et en reprocher une à un collègue. Imagine une réunion d'équipe où tu dois dénoncer quelqu'un tous les lundis.",
        "La police politique, le ministère de la Sécurité d'État, gère des camps pour prisonniers politiques. En 2014, l'ONU estimait qu'entre 80 000 et 120 000 personnes y étaient enfermées. On peut y être envoyé avec toute sa famille.",
        "Près de la frontière, un téléphone chinois de contrebande capte le réseau chinois. C'est par là que passent les nouvelles de l'extérieur et l'argent envoyé par ceux qui ont fui. Le régime brouille ce réseau et traque ces téléphones avec des détecteurs."
      ],
      histoire: [
        "Un soir de février 2025, on frappe à la porte des Ri à 23 heures. La cheffe d'inminban et deux policiers : contrôle surprise. Ils cherchent des téléphones chinois, des clés USB, des invités non déclarés. Un-ha, la fille, a juste le temps de glisser sa clé dans le pot de kimchi.",
        "Ils trouvent le téléphone chinois de Sun-hee, la mère, caché dans le mur. Elle s'en sert pour son commerce et pour parler à une cousine passée au Sud. Il faut payer l'équivalent de plusieurs mois de bénéfices pour que l'affaire s'arrête là. D'autres, pour la même chose, sont partis en camp.",
        "Fuir ? Depuis 2020, les gardes-frontières ont l'ordre de tirer sur quiconque s'approche du fleuve sans autorisation. En 2019, plus de 1 000 Nord-Coréens étaient arrivés en Corée du Sud. De janvier à juin 2025, ils n'étaient que 96, et presque tous avaient quitté le pays des années plus tôt."
      ],
      cartes: [
        { titre: "L'inminban", texte: "Un groupe de 20 à 40 familles, une cheffe qui note tout. La surveillance commence par les voisins.", visuel: 'carnet' },
        { titre: "L'autocritique", texte: "Chaque semaine, avouer ses fautes et pointer celles des autres. Personne ne sait qui le dénoncera.", visuel: 'bulle' },
        { titre: 'La frontière fermée', texte: "Depuis 2020, ordre de tirer près du fleuve. Les arrivées au Sud ont été divisées par plus de dix.", visuel: 'chaine' }
      ],
      frise: [
        { date: '2014', texte: "Rapport de l'ONU : des crimes contre l'humanité en Corée du Nord" },
        { date: 'Août 2020', texte: "Ordre de tirer sur quiconque approche la frontière" },
        { date: 'Février 2025', texte: "Nouvelle campagne de fouilles contre les téléphones chinois" },
        { date: 'Septembre 2025', texte: "Nouveau rapport de l'ONU : surveillance et exécutions en hausse depuis 2020" }
      ],
      retenir: "La surveillance nord-coréenne repose d'abord sur les voisins : l'inminban, l'autocritique hebdomadaire, la peur d'être dénoncé. Depuis 2020, fuir est devenu presque impossible.",
      questions: [
        { type: 'choix', q: "Qu'est-ce qu'un inminban ?", options: ["Un groupe de voisinage de 20 à 40 familles qui se surveillent", "Un marché", "Un camp de travail"], bonne: 0, expl: "Sa cheffe note les allées et venues et rend des comptes à la police." },
        { type: 'vf', q: "Ces dernières années, fuir la Corée du Nord est devenu plus facile.", vrai: false, expl: "Faux. Depuis 2020, ordre de tirer à la frontière : les arrivées au Sud se comptent par dizaines au lieu de milliers." },
        { type: 'choix', q: "À quoi sert un téléphone chinois de contrebande près de la frontière ?", options: ["À regarder la télé nord-coréenne", "À capter le réseau chinois pour parler avec l'extérieur", "À rien, il ne marche pas"], bonne: 1, expl: "C'est une fenêtre sur le monde, et une raison d'aller en camp si on se fait prendre." }
      ],
      devinette: { type: 'choix', q: "Devine : dans quelle guerre étrangère des soldats nord-coréens sont-ils récemment partis se battre ?", options: ["En Syrie", "Aux côtés de la Russie contre l'Ukraine", "Au Soudan"], bonne: 1, expl: "Aux côtés de la Russie, dans la région de Koursk. C'est le dernier épisode de la semaine." }
    },
    {
      titre: "Ce qu'on sait, ce qu'on ne sait pas",
      accroche: "Un pont qui ouvre, des soldats en Russie, un riz qui flambe : où va la Corée du Nord ?",
      video: null,
      persos: ['okja', 'cholho', 'sunhee', 'unha'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/North_Korea_-_View_from_Dandong%2C_China_%286146623845%29.jpg/960px-North_Korea_-_View_from_Dandong%2C_China_%286146623845%29.jpg', legende: "Le pont de l'Amitié sur le fleuve Yalu, illuminé côté chinois. En face, la ville nord-coréenne de Sinuiju reste plongée dans le noir.", credit: 'Roman Harak, CC BY-SA 2.0' },
      contexte: [
        "Début 2024, Kim Jong-un a déclaré la Corée du Sud « principal État ennemi » et fait raser le monument à la réunification de Pyongyang. Le régime ne parle plus de réunir les deux Corées un jour.",
        "La Corée du Nord s'est rapprochée de la Russie : en juin 2024, les deux pays signent une alliance militaire, et à l'automne des milliers de soldats nord-coréens partent combattre l'Ukraine dans la région russe de Koursk. En échange, Moscou envoie du pétrole, de la nourriture et sans doute de la technologie militaire.",
        "Des milliers d'ouvriers nord-coréens travaillent en Chine ou en Russie pour rapporter des devises à l'État. Selon une enquête publiée en 2025, l'État leur prend 80 à 90 % de leur salaire.",
        "Il n'y a pas de statistiques fiables. La banque centrale sud-coréenne estime le revenu moyen d'un Nord-Coréen à environ 1 250 dollars par an, près de trente fois moins qu'au Sud."
      ],
      histoire: [
        "Décembre 2026. Chol-ho, le père, apprend que le fils d'un collègue de la mine est parti en Russie avec l'armée. La famille n'a pas de nouvelles. Longtemps, le régime a nié avoir envoyé des soldats, puis il l'a reconnu en avril 2025 et célèbre maintenant ses « héros ».",
        "Le 15 octobre, le nouveau pont sur le Yalu, entre Sinuiju et la ville chinoise de Dandong, a enfin ouvert, douze ans après avoir été terminé. Sun-hee, la mère, espère que le commerce va reprendre et les prix baisser. Mais le riz continue de monter, et le régime veut que le grain passe par ses magasins d'État, pas par des vendeuses comme elle.",
        "Le soir, la grand-mère Ok-ja regarde Un-ha. Elle a connu la faim, sa fille a connu le marché, sa petite-fille connaît les séries du Sud. Chaque génération en sait un peu plus sur le monde que la précédente. C'est peut-être ça, la plus grande peur du régime."
      ],
      cartes: [
        { titre: 'Le virage vers Moscou', texte: "Une alliance militaire, des soldats en Ukraine, du pétrole russe en échange. La Russie est devenue la nouvelle perfusion.", visuel: 'train' },
        { titre: "Des ouvriers qui paient l'État", texte: "À l'étranger, les ouvriers nord-coréens gardent à peine 10 à 20 % de leur salaire. Le reste part au régime.", visuel: 'usine' },
        { titre: 'Une jeunesse qui sait', texte: "La faim, puis le marché, puis les séries : chaque génération connaît mieux le monde extérieur.", visuel: 'bougie' }
      ],
      frise: [
        { date: 'Janvier 2024', texte: "Kim Jong-un fait de la Corée du Sud le « principal État ennemi »" },
        { date: 'Juin 2024', texte: "Alliance militaire avec la Russie" },
        { date: 'Automne 2024', texte: "Des soldats nord-coréens envoyés combattre l'Ukraine" },
        { date: '15 octobre 2026', texte: "Ouverture du nouveau pont entre Sinuiju et la Chine" },
        { date: "Aujourd'hui", texte: "Le riz a presque triplé en un an" }
      ],
      retenir: "La Corée du Nord de 2026 est plus pauvre, plus surveillée et plus fermée qu'il y a dix ans, et s'appuie désormais sur la Russie. Presque tout ce qu'on en sait vient de gens qui ont fui ou de sources cachées : il faut toujours croiser.",
      recul: "D'où vient tout ce qu'on t'a raconté cette semaine ? De trois sources, chacune avec ses limites. Les transfuges : ils connaissent le pays de l'intérieur, mais beaucoup sont partis il y a des années, viennent surtout des provinces du nord comme celle de Hyesan, et quelques-uns ont enjolivé leur histoire, comme Shin Dong-hyuk, le plus célèbre survivant des camps, qui a reconnu en 2015 avoir modifié des passages de son récit. Les sources anonymes dans le pays, payées par des médias de Séoul comme le Daily NK ou Asiapress : précieuses pour les prix du marché, mais invérifiables une par une, c'est pourquoi des chercheurs comme le Russe Andreï Lankov, installé à Séoul, conseillent de croiser plusieurs sources. Enfin, les images satellites et les chiffres de la Chine et de la Corée du Sud. Ce qu'on ne sait pas : combien de gens sont en prison, combien ont vraiment faim, et ce qui se passe dans la tête des dirigeants. Les historiens rappellent que beaucoup avaient prédit la chute du régime après la famine, et qu'il a tenu : la peur, le contrôle de l'information et l'aide de la Chine, puis de la Russie, l'ont maintenu.",
      questions: [
        { type: 'choix', q: "Quel pays est devenu le grand allié militaire de la Corée du Nord ces dernières années ?", options: ["Le Japon", "La Russie", "L'Inde"], bonne: 1, expl: "Une alliance militaire, des soldats envoyés contre l'Ukraine, du pétrole et de la nourriture en échange." },
        { type: 'vf', q: "Les ouvriers nord-coréens envoyés à l'étranger gardent l'essentiel de leur salaire.", vrai: false, expl: "Faux. L'État leur en prend 80 à 90 %." },
        { type: 'choix', q: "Pourquoi faut-il être prudent avec les témoignages sur la Corée du Nord ?", options: ["Ils sont tous inventés", "On ne peut pas les vérifier sur place, il faut les croiser", "Ils viennent tous du régime"], bonne: 1, expl: "La plupart sont sincères, mais impossibles à vérifier un par un. D'où l'importance de croiser les sources." }
      ],
      devinette: { type: 'choix', q: "Devine : selon le psychologue viennois Alfred Adler, d'où viennent presque tous nos soucis ?", options: ["De notre enfance", "De nos relations avec les autres", "De l'argent"], bonne: 1, expl: "« Tous les problèmes sont des problèmes de relations », disait Adler. C'est le point de départ d'un best-seller japonais, et de l'épisode spécial suivant." }
    }
  ]
});
