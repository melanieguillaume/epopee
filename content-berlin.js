// Semaine 6 : Berlin 1923, quand l'argent ne vaut plus rien.
window.SEMAINES = window.SEMAINES || [];
window.SEMAINES.push({
  id: 'berlin',
  titre: "Berlin 1923 : quand l'argent ne vaut plus rien",
  sousTitre: "Une famille de Berlin dont les économies d'une vie finissent par ne plus valoir un pain",
  rappel: 'Qui sont les Lehmann ?',
  titreHistoire: 'Chez les Lehmann, à Berlin',
  fil: "La vie des Lehmann",
  resumeFrise: "De la guerre payée à crédit au miracle du Rentenmark, en un coup d'œil.",
  famille: "Les Lehmann sont inventés, mais tout ce qui leur arrive est arrivé à des millions d'Allemands : les prix, les salaires, les anecdotes viennent de journaux, de lettres et de souvenirs de l'époque. Hugo Stinnes, lui, a vraiment existé.",
  personnages: [
    { id: 'otto', nom: 'Otto', qui: 'le père', role: "Otto Lehmann, 61 ans en 1923, professeur de lycée à la retraite. Patriote, il a placé toutes ses économies dans les emprunts de guerre.", peau: '#F3D3B8', cheveux: '#C9C4BE', coupe: 'court', moustache: true, lunettes: true, fond: '#9EC5F0' },
    { id: 'grete', nom: 'Grete', qui: 'la mère', role: "Grete Lehmann, 55 ans, tient la maison et les comptes. C'est elle qui court au marché avec les billets.", peau: '#F0CFB4', cheveux: '#8A6A4E', coupe: 'chignon', fond: '#F5A38C' },
    { id: 'lotte', nom: 'Lotte', qui: 'la fille', role: "Lotte Lehmann, 23 ans, dactylo dans une banque de Berlin. Chaque matin, elle voit le cours du dollar s'envoler.", peau: '#F3D3B8', cheveux: '#D9B26F', coupe: 'court', fond: '#8FD7B9' },
    { id: 'stinnes', nom: 'Hugo Stinnes', qui: "le roi de l'inflation", role: "Industriel de la Ruhr, l'homme le plus riche d'Allemagne en 1923. Il achète tout à crédit et rembourse en monnaie de singe.", peau: '#EBC6A8', cheveux: '#3A3430', coupe: 'court', fond: '#F6D27A' }
  ],
  jours: [
    {
      titre: 'Une guerre payée à crédit',
      accroche: "En 1914, le père prête toutes ses économies à l'État. On lui promet que les vaincus paieront.",
      video: null,
      persos: ['otto', 'grete'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Helft_uns_siegen.jpg/960px-Helft_uns_siegen.jpg', legende: "« Aidez-nous à vaincre ! Souscrivez à l'emprunt de guerre », affiche allemande de Fritz Erler, 1917. Des millions d'Allemands ont prêté leurs économies à l'État.", credit: 'Fritz Erler, domaine public' },
      contexte: [
        "En 1914, le mark allemand est une monnaie solide : un dollar vaut 4,20 marks, et chaque billet peut, en théorie, être échangé contre de l'or à la banque centrale, la Reichsbank.",
        "Le 4 août 1914, au début de la guerre, l'Allemagne supprime ce lien avec l'or. La Reichsbank peut désormais imprimer autant de billets que l'État en demande, sans réserve d'or derrière.",
        "Une guerre coûte une fortune. Au lieu d'augmenter les impôts, ce qui serait impopulaire, le gouvernement emprunte à sa population, avec des « emprunts de guerre » : tu prêtes 1 000 marks à l'État, il te promet de te les rendre avec des intérêts après la victoire.",
        "Le plan est simple : une fois la guerre gagnée, on fera payer les vaincus, la France et ses alliés, comme la France avait dû payer l'Allemagne après la guerre de 1870."
      ],
      histoire: [
        "Berlin, 1914. Otto Lehmann, professeur de latin, a 52 ans. Il a économisé toute sa vie, mark après mark, pour une retraite tranquille avec sa femme Grete. Quand le gouvernement lance le premier emprunt de guerre, il n'hésite pas : prêter à la patrie, c'est son devoir.",
        "Pendant quatre ans, il souscrit à chaque nouvel emprunt. Au total, neuf emprunts rapportent à l'État près de 100 milliards de marks, prêtés par des millions de familles comme les Lehmann. Pendant ce temps, la quantité de billets en circulation est multipliée par cinq, et les prix doublent.",
        "En novembre 1918, l'Allemagne perd la guerre. Il n'y aura pas de vaincus à faire payer. L'État doit maintenant rembourser ses dettes, et c'est lui qui va devoir payer les vainqueurs. Otto, lui, garde précieusement ses titres d'emprunt dans un tiroir."
      ],
      cartes: [
        { titre: "Plus d'or derrière les billets", texte: "En 1914, le mark n'est plus convertible en or : la banque centrale peut imprimer sans limite. La porte de l'inflation est ouverte.", visuel: 'goutte' },
        { titre: 'Emprunter plutôt que taxer', texte: "L'Allemagne paie la guerre en empruntant à ses citoyens, en comptant sur une victoire pour rembourser.", visuel: 'tirelire' },
        { titre: 'Le pari perdu', texte: "La défaite de 1918 laisse un État couvert de dettes, et des millions d'épargnants qui ont tout prêté.", visuel: 'chute' }
      ],
      frise: [
        { date: '4 août 1914', texte: "L'Allemagne supprime la conversion du mark en or" },
        { date: 'Septembre 1914', texte: "Premier emprunt de guerre : Otto y place ses économies" },
        { date: 'Novembre 1918', texte: "Défaite de l'Allemagne, fin de la guerre" }
      ],
      retenir: "L'Allemagne a payé la Première Guerre mondiale en empruntant à sa population et en imprimant des billets, en pariant que les vaincus rembourseraient. Elle a perdu : la dette lui est restée.",
      questions: [
        { type: 'choix', q: "Comment l'Allemagne a-t-elle surtout financé la Première Guerre mondiale ?", options: ["Par de lourds impôts", "En empruntant à sa population et en imprimant des billets", "Grâce à l'or de ses colonies"], bonne: 1, expl: "Les emprunts de guerre et la planche à billets, en comptant sur la victoire pour rembourser." },
        { type: 'vf', q: "Avant 1914, un billet allemand pouvait en théorie être échangé contre de l'or.", vrai: true, expl: "Vrai. Ce lien avec l'or limitait la quantité de billets. Il est supprimé dès le début de la guerre." },
        { type: 'choix', q: "Sur quoi comptait le gouvernement allemand pour rembourser ses emprunts de guerre ?", options: ["Sur les impôts d'après-guerre", "Sur l'argent que paieraient les vaincus", "Sur des prêts américains"], bonne: 1, expl: "Comme la France avait payé l'Allemagne après 1870. La défaite a renversé le plan." }
      ],
      devinette: { type: 'choix', q: "Devine : en 1921, combien les vainqueurs ont-ils exigé de l'Allemagne en réparations ?", options: ["13 milliards de marks-or", "132 milliards de marks-or", "1 320 milliards de marks-or"], bonne: 1, expl: "132 milliards de marks-or, une somme gigantesque. C'est l'épisode suivant." }
    },
    {
      titre: 'La facture de Versailles',
      accroche: "Les vainqueurs présentent l'addition. Le mark commence à glisser, puis un assassinat fait tout basculer.",
      video: null,
      persos: ['otto', 'lotte'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Orpen%2C_William_%28Sir%29_%28RA%29_-_The_Signing_of_Peace_in_the_Hall_of_Mirrors%2C_Versailles%2C_28th_June_1919_-_Google_Art_Project.jpg/960px-Orpen%2C_William_%28Sir%29_%28RA%29_-_The_Signing_of_Peace_in_the_Hall_of_Mirrors%2C_Versailles%2C_28th_June_1919_-_Google_Art_Project.jpg', legende: "La signature du traité de Versailles dans la galerie des Glaces, le 28 juin 1919, peinte par William Orpen. Les délégués allemands signent, de dos, face aux vainqueurs.", credit: 'William Orpen, domaine public' },
      contexte: [
        "Le traité de Versailles, signé en 1919, déclare l'Allemagne responsable de la guerre et l'oblige à payer des « réparations » : de l'argent et des marchandises pour réparer les destructions, surtout en France et en Belgique.",
        "En 1921, la facture tombe : 132 milliards de marks-or. Un « mark-or », c'est un mark d'avant-guerre, garanti en or : impossible de payer avec des billets qu'on imprime. Il faut payer en or, en devises étrangères, ou en charbon et en bois.",
        "Pour acheter des dollars ou des livres sterling afin de payer, l'État vend des marks en masse. Plus il en vend, plus le mark perd de valeur. C'est comme vendre tes affaires en catastrophe : plus tu es pressé, moins on t'en donne.",
        "En même temps, l'État continue d'imprimer pour payer ses fonctionnaires, les pensions des invalides de guerre et ses dettes. Personne, à gauche comme à droite, ne veut voter les impôts nécessaires."
      ],
      histoire: [
        "Lotte, la fille des Lehmann, est embauchée en 1921 comme dactylo dans une banque de la Behrenstraße, à Berlin. Son travail : taper chaque matin le cours des monnaies étrangères. Début 1921, un dollar vaut 65 marks, quinze fois plus qu'en 1914. Otto, son père, trouve ça inquiétant, mais passager.",
        "Le 24 juin 1922, Walther Rathenau, le ministre des Affaires étrangères, est assassiné dans sa voiture par des militants d'extrême droite qui le haïssent parce qu'il est juif et parce qu'il a accepté de négocier les réparations. Les étrangers paniquent : si l'Allemagne est aussi instable, ses marks ne valent rien.",
        "Lotte voit les chiffres s'emballer. En juillet 1922, le dollar vaut environ 500 marks. En décembre, plus de 7 000. À la maison, Grete constate que le pain coûte cent fois plus cher qu'avant la guerre. La retraite d'Otto, elle, n'a presque pas bougé."
      ],
      cartes: [
        { titre: '132 milliards de marks-or', texte: "La facture des réparations, fixée en 1921. Payable en or, en devises ou en marchandises, pas en billets imprimés.", visuel: 'balance' },
        { titre: 'Vendre des marks pour payer', texte: "Pour acheter des devises, l'État vend des marks. Le mark baisse, donc il faut en vendre encore plus. Un cercle vicieux.", visuel: 'chute' },
        { titre: "L'assassinat qui fait paniquer", texte: "En juin 1922, le meurtre de Rathenau fait fuir les investisseurs. Le mark s'effondre.", visuel: 'fracture' }
      ],
      frise: [
        { date: '28 juin 1919', texte: "Signature du traité de Versailles" },
        { date: 'Mai 1921', texte: "Les réparations sont fixées à 132 milliards de marks-or" },
        { date: '24 juin 1922', texte: "Assassinat de Walther Rathenau" },
        { date: 'Décembre 1922', texte: "Un dollar vaut plus de 7 000 marks" }
      ],
      retenir: "Après Versailles, l'Allemagne doit payer d'énormes réparations en or ou en devises. Elle vend des marks et imprime des billets, et le mark glisse. L'assassinat de Rathenau en 1922 transforme la glissade en chute.",
      recul: "Qui est responsable ? C'est un débat qui dure depuis cent ans. Dès 1919, l'économiste anglais John Maynard Keynes, dans « Les Conséquences économiques de la paix », accuse les réparations d'être impayables et de pousser l'Allemagne à la ruine. C'était aussi la version des gouvernements allemands. Mais beaucoup d'historiens nuancent. L'Américaine Sally Marks rappelle que la vraie somme exigée était bien plus faible que 132 milliards : une grosse partie, les « obligations C », n'avait de toute façon aucune chance d'être réclamée. L'historien Gerald Feldman et le Britannique Niall Ferguson montrent que les élites allemandes ont préféré laisser filer l'inflation plutôt que de taxer les riches, et que certains y voyaient même un moyen de prouver au monde que l'Allemagne ne pouvait pas payer. Le consensus aujourd'hui : les réparations ont pesé, mais l'inflation venait d'abord de la façon dont l'Allemagne a financé sa guerre et refusé de lever l'impôt après.",
      questions: [
        { type: 'choix', q: "Pourquoi l'Allemagne ne pouvait-elle pas payer les réparations avec des billets qu'elle imprimait ?", options: ["C'était interdit par la Constitution", "Les réparations étaient exigées en or, en devises ou en marchandises", "Elle n'avait plus d'imprimerie"], bonne: 1, expl: "D'où les marks-or : il fallait acheter des devises, en vendant des marks, ce qui faisait encore baisser leur valeur." },
        { type: 'vf', q: "L'assassinat du ministre Walther Rathenau a accéléré la chute du mark.", vrai: true, expl: "Vrai. Les étrangers ont perdu confiance dans la stabilité de l'Allemagne et se sont débarrassés de leurs marks." },
        { type: 'choix', q: "Selon beaucoup d'historiens aujourd'hui, quelle est la cause principale de l'inflation allemande ?", options: ["Uniquement les réparations", "Le financement de la guerre à crédit et le refus d'augmenter les impôts", "La crise de 1929"], bonne: 1, expl: "Les réparations ont pesé, mais l'Allemagne a surtout choisi d'imprimer plutôt que de taxer." }
      ],
      devinette: { type: 'vf', q: "Vrai ou faux : en 1923, des soldats français et belges ont occupé la principale région industrielle d'Allemagne.", vrai: true, expl: "Vrai, la Ruhr, en janvier 1923. Et l'Allemagne a répondu en imprimant encore plus. C'est l'épisode suivant." }
    },
    {
      titre: 'La Ruhr occupée, les presses à fond',
      accroche: "La France envahit la Ruhr pour se payer. L'Allemagne répond par la grève, et par la planche à billets.",
      video: null,
      persos: ['lotte', 'stinnes'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Bundesarchiv_Bild_183-R09876%2C_Ruhrbesetzung.jpg', legende: "Un civil allemand croise des soldats français pendant l'occupation de la Ruhr, en 1923.", credit: 'Bundesarchiv, CC BY-SA 3.0 de' },
      contexte: [
        "La Ruhr, dans l'ouest de l'Allemagne, est son cœur industriel : la plupart de son charbon et de son acier en viennent. Imagine que la Lorraine et le Nord produisent l'essentiel de l'énergie de la France.",
        "Fin 1922, l'Allemagne a pris du retard sur ses livraisons de charbon et de bois. Le 11 janvier 1923, la France de Raymond Poincaré et la Belgique envoient 60 000 soldats occuper la Ruhr pour se payer directement en charbon.",
        "Le gouvernement allemand appelle à la « résistance passive » : une grève générale. Les mineurs, les cheminots, les fonctionnaires de la Ruhr arrêtent de travailler pour ne rien donner aux Français. Et l'État leur verse quand même leur salaire.",
        "Pour payer ces centaines de milliers de grévistes sans recettes, il n'y a qu'un moyen : imprimer. Le président de la Reichsbank, Rudolf Havenstein, fait tourner plus de 130 imprimeries privées en plus des siennes, jour et nuit."
      ],
      histoire: [
        "Janvier 1923. Lotte tape le cours du dollar : 18 000 marks. Les journaux de Berlin sont pleins de photos de soldats français à Essen. Toute l'Allemagne, de l'extrême gauche à l'extrême droite, se soude contre l'occupant. Le 31 mars, des soldats français tirent sur des ouvriers de l'usine Krupp à Essen : treize morts.",
        "Pendant ce temps, Hugo Stinnes, l'industriel le plus puissant de la Ruhr, propriétaire de mines, d'aciéries, de journaux et d'hôtels, continue d'acheter des entreprises à tour de bras. Sa méthode : emprunter des marks aujourd'hui, et les rembourser dans quelques mois, quand ils ne vaudront plus rien.",
        "Havenstein, lui, est fier : il annonce fièrement au Parlement les quantités astronomiques de billets que la Reichsbank imprime chaque jour. Il pense sincèrement que le problème vient du manque de billets, pas de leur excès. En juillet, Lotte tape un nouveau chiffre : 350 000 marks pour un dollar."
      ],
      cartes: [
        { titre: 'La Ruhr occupée', texte: "En janvier 1923, la France et la Belgique occupent le cœur industriel allemand pour se payer en charbon.", visuel: 'mine' },
        { titre: 'Une grève payée par la planche', texte: "L'État paie les grévistes de la Ruhr en imprimant des billets. La quantité de monnaie explose.", visuel: 'usine' },
        { titre: 'Emprunter pour gagner', texte: "Hugo Stinnes emprunte, achète, et rembourse en monnaie dévaluée. Dans l'inflation, les dettes fondent.", visuel: 'camion' }
      ],
      frise: [
        { date: '11 janvier 1923', texte: "Les troupes françaises et belges entrent dans la Ruhr" },
        { date: '31 mars 1923', texte: "Des soldats français tirent sur les ouvriers de Krupp à Essen" },
        { date: 'Juillet 1923', texte: "Un dollar vaut environ 350 000 marks" }
      ],
      retenir: "En 1923, la France occupe la Ruhr. L'Allemagne paie la grève générale qui y répond en imprimant des billets sans limite. L'inflation devient une hyperinflation : les prix doublent en quelques jours.",
      questions: [
        { type: 'choix', q: "Pourquoi la France a-t-elle occupé la Ruhr en 1923 ?", options: ["Pour annexer la région", "Pour se payer en charbon après des retards de réparations", "Pour arrêter Hitler"], bonne: 1, expl: "L'Allemagne avait pris du retard dans ses livraisons. La France voulait se servir directement." },
        { type: 'vf', q: "Pendant la grève de la Ruhr, l'État allemand a continué à verser leur salaire aux grévistes.", vrai: true, expl: "Vrai. Et comme il n'avait plus de recettes, il a imprimé les billets nécessaires." },
        { type: 'choix', q: "Pourquoi un industriel comme Stinnes s'enrichissait-il pendant l'inflation ?", options: ["Il vendait de l'or", "Il empruntait et remboursait plus tard en marks qui ne valaient plus rien", "Il ne payait pas ses ouvriers"], bonne: 1, expl: "Dans une inflation folle, celui qui doit de l'argent gagne : sa dette fond toute seule." }
      ],
      devinette: { type: 'vf', q: "Vrai ou faux : en 1923, certains ouvriers allemands étaient payés deux fois par jour.", vrai: true, expl: "Vrai, pour pouvoir dépenser leur salaire avant que les prix ne montent encore. C'est l'épisode suivant." }
    },
    {
      titre: 'Des brouettes de billets',
      accroche: "Été 1923. Les prix changent dans la journée. Grete court au marché avec un sac de billets.",
      video: null,
      persos: ['grete', 'lotte'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/Bundesarchiv_Bild_146-1971-109-42%2C_Inflation%2C_Schlange_vor_Lebensmittelgesch%C3%A4ft%2C_Berlin.jpg', legende: "File d'attente devant une crémerie de Berlin pendant l'inflation de 1923. Il fallait acheter vite, avant que les prix ne changent.", credit: 'Bundesarchiv, CC BY-SA 3.0 de' },
      contexte: [
        "L'hyperinflation, c'est quand les prix montent si vite que la monnaie perd sa valeur d'une heure à l'autre. Les économistes parlent d'hyperinflation quand les prix augmentent de plus de 50 % par mois. À l'automne 1923, en Allemagne, ils doublent tous les trois ou quatre jours.",
        "Un pain d'un kilo coûtait 0,63 mark en 1918. En janvier 1923, 250 marks. En juillet, environ 3 500. En septembre, 1,5 million. En novembre, environ 200 milliards.",
        "Les salaires suivent avec retard. Les entreprises paient chaque jour, puis deux fois par jour. Les femmes attendent leur mari à la sortie de l'usine pour courir dépenser l'argent avant midi.",
        "Les billets ne valent bientôt plus le papier sur lequel ils sont imprimés. On voit des gens les utiliser comme papier peint, des enfants construire des châteaux avec des liasses, et des familles brûler des billets dans le poêle, parce que c'est moins cher que d'acheter du bois."
      ],
      histoire: [
        "Août 1923. Lotte touche son salaire à midi, dans des enveloppes bourrées de billets. Elle téléphone à sa mère depuis la banque : « Le dollar a encore monté ce matin, achète tout de suite. » Grete attrape son cabas et court à la crémerie de la rue d'à côté, où la file est déjà longue.",
        "Quand son tour arrive, le prix du beurre a changé depuis le matin. Elle achète ce qu'elle peut : des pommes de terre, un peu de margarine. Un voisin raconte qu'au café, sa tasse a coûté 5 000 marks à la commande, et 8 000 au moment de payer.",
        "Le soir, Otto, le père, calcule : sa pension du mois permet d'acheter quelques pains. Le professeur qui a servi l'État pendant quarante ans se met à vendre ses livres et l'argenterie de sa mère, en échange de beurre et de saucisses à des paysans de la banlieue. Dans les campagnes, le troc remplace l'argent."
      ],
      cartes: [
        { titre: 'Les prix doublent en trois jours', texte: "À l'automne 1923, un prix affiché le matin peut être dépassé le soir. Garder de l'argent, c'est le perdre.", visuel: 'chute' },
        { titre: 'Payé deux fois par jour', texte: "Les salaires sont versés matin et midi, et dépensés aussitôt. Les files d'attente s'allongent devant les magasins.", visuel: 'ticket' },
        { titre: 'Le retour du troc', texte: "Les billets ne valent plus rien : on échange une montre contre du beurre, un livre contre des saucisses.", visuel: 'balance' }
      ],
      frise: [
        { date: 'Janvier 1923', texte: "Un pain coûte 250 marks" },
        { date: 'Août 1923', texte: "Un dollar vaut plus de 4 millions de marks" },
        { date: 'Septembre 1923', texte: "Un pain coûte 1,5 million de marks" },
        { date: 'Novembre 1923', texte: "Un pain coûte environ 200 milliards de marks" }
      ],
      retenir: "En 1923, les prix allemands doublent en quelques jours. On est payé deux fois par jour, on dépense tout immédiatement, et on revient au troc. La monnaie a cessé de remplir son rôle.",
      questions: [
        { type: 'choix', q: "Pourquoi certains ouvriers allemands étaient-ils payés deux fois par jour en 1923 ?", options: ["Ils travaillaient de nuit", "Pour dépenser leur argent avant que les prix ne montent encore", "C'était une prime"], bonne: 1, expl: "Garder des billets, même quelques heures, c'était perdre de l'argent." },
        { type: 'vf', q: "Pendant l'hyperinflation, des familles brûlaient des billets pour se chauffer.", vrai: true, expl: "Vrai. Les billets coûtaient moins cher que le bois ou le charbon qu'ils permettaient d'acheter." },
        { type: 'choix', q: "Qu'est-ce qui remplace l'argent dans les campagnes allemandes de 1923 ?", options: ["Les cartes de crédit", "Le troc", "Les pièces d'or de l'État"], bonne: 1, expl: "On échange des objets contre de la nourriture : une montre contre du beurre." }
      ],
      devinette: { type: 'choix', q: "Devine : en 1923, qui s'est enrichi pendant que les épargnants étaient ruinés ?", options: ["Ceux qui avaient des dettes", "Ceux qui avaient un livret d'épargne", "Les retraités"], bonne: 0, expl: "Ceux qui avaient des dettes, qu'ils remboursaient en billets sans valeur. C'est l'épisode suivant." }
    },
    {
      titre: 'Qui gagne, qui perd',
      accroche: "Les économies d'une vie ne valent plus un timbre. D'autres n'ont jamais été aussi riches.",
      video: null,
      persos: ['otto', 'stinnes'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Hugo_Stinnes_-_LCCN2014711231_%28cropped%29.jpg/960px-Hugo_Stinnes_-_LCCN2014711231_%28cropped%29.jpg', legende: "Hugo Stinnes, l'industriel surnommé « le roi de l'inflation ». La presse du monde entier le décrit comme l'homme le plus puissant d'Allemagne.", credit: 'Bain News Service, domaine public' },
      contexte: [
        "Quand les prix sont multipliés par mille milliards, une dette en marks s'évapore. Celui qui avait emprunté 100 000 marks en 1919 pour acheter une maison peut tout rembourser en 1923 avec le prix d'un timbre.",
        "Les grands perdants : ceux qui avaient prêté ou épargné en marks. Les retraités, les petits rentiers, les propriétaires qui louaient (les loyers étaient bloqués), et tous ceux qui avaient acheté des emprunts de guerre.",
        "Les grands gagnants : ceux qui avaient des dettes ou des biens « réels » : usines, terres, immeubles, marchandises. Et ceux qui avaient des dollars : pour un étranger, l'Allemagne devient un pays où tout se vend pour presque rien.",
        "L'État lui-même est un gagnant : sa dette de guerre, plus de 150 milliards de marks, ne vaut plus rien en novembre 1923. Mais c'est la confiance des citoyens qui paie la facture."
      ],
      histoire: [
        "Septembre 1923. Otto sort ses titres d'emprunt de guerre du tiroir. Sur le papier, il a 50 000 marks, plus les intérêts. Ce jour-là, la somme suffit à peine à payer un timbre pour envoyer une lettre. Quarante ans d'économies, envolées. Il ne dit rien à Grete pendant deux jours.",
        "Hugo Stinnes, lui, contrôle désormais plus de 1 500 entreprises : des mines, des aciéries, des chantiers navals, des hôtels, des journaux, une compagnie de navigation. Il a tout acheté à crédit. La presse étrangère le présente comme le vrai maître de l'Allemagne.",
        "Dans les quartiers chics de Berlin, des étrangers avec quelques dollars mènent la grande vie, dînent dans des restaurants de luxe et achètent des tableaux. Le soir, les cabarets sont pleins. À côté, d'anciens fonctionnaires vendent leurs meubles sur le trottoir. Pour les Lehmann, c'est le monde à l'envers : ceux qui ont été prudents sont punis, ceux qui ont joué gagnent."
      ],
      cartes: [
        { titre: 'Les dettes fondent', texte: "Dans l'hyperinflation, emprunter est la meilleure affaire. Rembourser 100 000 marks coûte le prix d'un timbre.", visuel: 'goutte' },
        { titre: 'Les épargnants ruinés', texte: "Retraités, rentiers, petits épargnants : la classe moyenne qui avait fait confiance à l'État perd tout.", visuel: 'tirelire' },
        { titre: 'Les biens réels gagnent', texte: "Usines, terres, immeubles et devises gardent leur valeur. Leurs propriétaires rachètent tout à bas prix.", visuel: 'palais' }
      ],
      frise: [
        { date: 'Septembre 1923', texte: "Les 50 000 marks d'emprunts de guerre d'Otto ne paient plus un timbre" },
        { date: 'Octobre 1923', texte: "Un dollar vaut 25 milliards de marks" },
        { date: 'Avril 1924', texte: "Mort de Hugo Stinnes ; son empire s'effondre l'année suivante" }
      ],
      retenir: "L'hyperinflation a ruiné ceux qui avaient épargné en marks, souvent la classe moyenne, et enrichi ceux qui avaient des dettes ou des biens réels. Elle a laissé un immense sentiment d'injustice.",
      recul: "Qui a vraiment perdu ? Les historiens ont longtemps parlé de la « ruine des classes moyennes ». Gerald Feldman, dans son grand livre « The Great Disorder », montre que c'est plus compliqué : les ouvriers ont aussi beaucoup souffert, avec le chômage et la faim de l'automne 1923, et une partie de la classe moyenne propriétaire d'un commerce ou d'une ferme s'en est sortie, ayant vu fondre ses dettes. Les vrais ruinés sont ceux qui vivaient de leur épargne : retraités, rentiers, veuves, petits porteurs d'emprunts. En 1925, une loi a rendu une partie de leur valeur aux anciennes créances, entre quelques pourcents et un quart au mieux. Ça aurait pu tourner autrement : une réforme fiscale sérieuse en 1919, qui aurait fait payer les plus riches, aurait pu limiter l'inflation, mais aucune majorité n'en voulait.",
      questions: [
        { type: 'choix', q: "Qui a été le plus ruiné par l'hyperinflation allemande ?", options: ["Les propriétaires d'usines", "Les épargnants et les retraités", "Les personnes endettées"], bonne: 1, expl: "Ceux qui avaient épargné ou prêté en marks ont tout perdu." },
        { type: 'vf', q: "Pendant l'hyperinflation, une personne endettée en marks avait intérêt à attendre pour rembourser.", vrai: true, expl: "Vrai. Plus elle attendait, moins sa dette valait. Stinnes a bâti un empire comme ça." },
        { type: 'choix', q: "Pourquoi les étrangers avec des dollars vivaient-ils comme des rois à Berlin en 1923 ?", options: ["Ils ne payaient pas d'impôts", "Quelques dollars valaient des milliards de marks", "Ils étaient protégés par la police"], bonne: 1, expl: "Avec des devises solides, tout ce qui se payait en marks devenait presque gratuit." }
      ],
      devinette: { type: 'choix', q: "Devine : en novembre 1923, quel ancien caporal tente un coup d'État dans une brasserie de Munich ?", options: ["Ernst Röhm", "Adolf Hitler", "Hermann Göring"], bonne: 1, expl: "Adolf Hitler, alors chef d'un petit parti d'extrême droite. C'est l'épisode suivant." }
    },
    {
      titre: 'Le putsch de la brasserie',
      accroche: "La république vacille. À Munich, un agitateur d'extrême droite croit son heure venue.",
      video: null,
      persos: ['otto', 'lotte'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Bundesarchiv_Bild_119-1426%2C_Hitler-Putsch%2C_M%C3%BCnchen%2C_Odeonsplatz.jpg', legende: "La foule sur l'Odeonsplatz, à Munich, pendant le putsch de novembre 1923. C'est là que la marche des nazis est arrêtée par la police.", credit: 'Bundesarchiv, CC BY-SA 3.0 de' },
      contexte: [
        "La république de Weimar, née en 1919 après l'abdication de l'empereur, est la première démocratie allemande. Beaucoup ne l'aiment pas : la droite l'accuse d'avoir signé Versailles, la gauche révolutionnaire veut une révolution à la russe.",
        "À l'automne 1923, tout semble craquer : des communistes tentent un soulèvement à Hambourg en octobre, des séparatistes proclament une république rhénane, et la Bavière, à droite, défie le gouvernement de Berlin.",
        "Adolf Hitler, 34 ans, ancien caporal de la guerre, dirige à Munich un petit parti d'extrême droite, le parti nazi. Il accuse les juifs, les « criminels de novembre » qui ont signé la paix, et la république d'être responsables de la misère.",
        "Un putsch, c'est une tentative de prendre le pouvoir par la force, par un petit groupe armé. Hitler rêve d'imiter Mussolini, qui a pris le pouvoir en Italie un an plus tôt avec sa « marche sur Rome »."
      ],
      histoire: [
        "Le soir du 8 novembre 1923, Hitler et ses hommes armés envahissent la Bürgerbräukeller, une immense brasserie de Munich où parlent les dirigeants bavarois. Il tire un coup de feu au plafond et proclame la « révolution nationale ».",
        "Le lendemain, environ 2 000 partisans marchent vers le centre de Munich, avec à leur tête le général Ludendorff, héros de la guerre. Sur l'Odeonsplatz, la police bavaroise leur barre la route. Fusillade : seize putschistes et quatre policiers sont tués. Hitler s'enfuit, il est arrêté deux jours plus tard.",
        "À Berlin, Otto lit les journaux avec un mélange d'effroi et de compréhension. Il n'est pas nazi, il trouve Hitler vulgaire. Mais il en veut à cette république qui l'a ruiné. Lotte, elle, s'inquiète : à la banque, des collègues commencent à dire que tout est la faute des banquiers juifs."
      ],
      cartes: [
        { titre: 'Une république assiégée', texte: "En 1923, la démocratie de Weimar est attaquée par l'extrême gauche, l'extrême droite et les séparatistes.", visuel: 'fracture' },
        { titre: 'Le putsch raté', texte: "Le 9 novembre 1923, la marche de Hitler sur Munich échoue sous les balles de la police. Il est arrêté.", visuel: 'cadenas' },
        { titre: 'La misère qui nourrit la colère', texte: "La ruine de millions de gens alimente la haine de la république et la recherche de boucs émissaires.", visuel: 'bougie' }
      ],
      frise: [
        { date: 'Octobre 1923', texte: "Soulèvement communiste à Hambourg" },
        { date: '8 novembre 1923', texte: "Hitler proclame la « révolution nationale » dans une brasserie de Munich" },
        { date: '9 novembre 1923', texte: "La marche des putschistes est stoppée par la police : 20 morts" },
        { date: 'Avril 1924', texte: "Hitler condamné à 5 ans de prison ; il n'en fera que neuf mois et y écrit « Mein Kampf »" }
      ],
      retenir: "En novembre 1923, au pire de l'hyperinflation, Hitler tente de prendre le pouvoir à Munich. Le putsch échoue, mais la misère de 1923 a affaibli pour longtemps la confiance dans la démocratie.",
      questions: [
        { type: 'vf', q: "Le putsch de Hitler à Munich en 1923 a réussi pendant quelques semaines.", vrai: false, expl: "Faux. Il a échoué dès le lendemain, sous les tirs de la police bavaroise, et Hitler a été arrêté." },
        { type: 'choix', q: "De qui Hitler s'inspirait-il en tentant son putsch ?", options: ["De Napoléon", "De Mussolini et sa « marche sur Rome »", "De Lénine"], bonne: 1, expl: "Mussolini avait pris le pouvoir en Italie un an plus tôt." },
        { type: 'choix', q: "Qu'a écrit Hitler pendant son court séjour en prison ?", options: ["Ses mémoires de guerre", "« Mein Kampf »", "Une constitution"], bonne: 1, expl: "Condamné à cinq ans, il n'en a fait que neuf mois, et en a profité pour écrire son livre-programme." }
      ],
      devinette: { type: 'choix', q: "Devine : en novembre 1923, combien d'anciens marks fallait-il pour un nouveau « Rentenmark » ?", options: ["Mille", "Un million", "Mille milliards"], bonne: 2, expl: "Mille milliards. Et pourtant, ça a marché. C'est le dernier épisode de la semaine." }
    },
    {
      titre: 'Le miracle du Rentenmark',
      accroche: "En quelques semaines, une nouvelle monnaie arrête la folie. Mais la blessure, elle, ne se referme pas.",
      video: null,
      persos: ['otto', 'grete', 'lotte'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/7/7c/Bundesarchiv_Bild_183-H29263%2C_Berlin%2C_Ausgabe_der_neuen_Rentenmark.jpg', legende: "La foule devant une banque de Berlin pour recevoir les premiers Rentenmarks, en novembre 1923.", credit: 'Bundesarchiv, CC BY-SA 3.0 de' },
      contexte: [
        "En août 1923, Gustav Stresemann devient chancelier, le chef du gouvernement. Fin septembre, il prend une décision impopulaire mais nécessaire : il arrête la résistance passive dans la Ruhr, et donc les salaires payés avec la planche à billets.",
        "Le 15 novembre 1923, une nouvelle monnaie apparaît : le Rentenmark. Un Rentenmark vaut mille milliards d'anciens marks. Un dollar vaut de nouveau 4,20 Rentenmarks, exactement comme en 1914.",
        "Le Rentenmark n'est pas garanti par de l'or, que l'Allemagne n'a plus, mais par une hypothèque sur les terres agricoles et les usines du pays. Surtout, on en imprime une quantité strictement limitée. Hjalmar Schacht, chargé de la monnaie, refuse toute dérogation, même à l'État.",
        "En 1924, le plan Dawes, du nom d'un banquier américain, étale les réparations et apporte des prêts américains. En août 1924, le Reichsmark, garanti par l'or, remplace le Rentenmark. L'Allemagne entre dans quelques années de calme."
      ],
      histoire: [
        "Novembre 1923. Lotte fait la queue devant la banque pour recevoir ses premiers Rentenmarks. Les gens n'y croient pas : encore un bout de papier. Mais les semaines passent, et les prix ne bougent plus. Le pain coûte de nouveau quelques dizaines de pfennigs. C'est ce qu'on appellera le « miracle du Rentenmark ».",
        "Le 20 novembre, Rudolf Havenstein, l'homme de la planche à billets, meurt d'une crise cardiaque. Hugo Stinnes meurt en avril 1924, et son empire, bâti sur les dettes, s'effondre dès que l'argent retrouve sa valeur.",
        "Pour Otto, il n'y a pas de miracle. Ses économies ne reviendront jamais. Il a 62 ans, une petite pension, et une rancune tenace contre la république. Grete reprend des travaux de couture. Lotte garde sa place à la banque. Dans la famille, on dira pendant des décennies : « L'argent sur un livret, c'est de l'argent perdu. »"
      ],
      cartes: [
        { titre: 'Arrêter la planche', texte: "Fin de la grève payée dans la Ruhr, puis une monnaie à quantité limitée : l'inflation s'arrête net.", visuel: 'cadenas' },
        { titre: 'Mille milliards pour un', texte: "Le Rentenmark vaut mille milliards d'anciens marks, et un dollar retombe à 4,20, comme en 1914.", visuel: 'tirelire' },
        { titre: 'Une peur qui dure', texte: "Un siècle plus tard, les Allemands restent parmi les plus méfiants d'Europe face à l'inflation.", visuel: 'bougie' }
      ],
      frise: [
        { date: '13 août 1923', texte: "Gustav Stresemann devient chancelier" },
        { date: '26 septembre 1923', texte: "Fin de la résistance passive dans la Ruhr" },
        { date: '15 novembre 1923', texte: "Naissance du Rentenmark : un pour mille milliards d'anciens marks" },
        { date: 'Août 1924', texte: "Plan Dawes et nouveau Reichsmark" }
      ],
      retenir: "Fin 1923, l'Allemagne arrête la planche à billets et crée le Rentenmark, en quantité limitée. L'hyperinflation s'arrête en quelques semaines, mais la ruine des épargnants laisse une méfiance durable envers la république et l'inflation.",
      recul: "L'hyperinflation a-t-elle mené Hitler au pouvoir ? On le lit souvent, mais les historiens nuancent beaucoup. En 1928, après la stabilisation, le parti nazi ne fait que 2,6 % aux élections. C'est la grande crise de 1929, avec le chômage de masse et, au contraire, une politique de baisse des prix et des salaires menée par le chancelier Brüning, qui le porte au pouvoir en 1933. Mais l'historien Gerald Feldman et d'autres pensent que 1923 a préparé le terrain : la classe moyenne ruinée a cessé de croire en la république et s'est tournée vers des partis de plus en plus radicaux. L'héritage le plus durable est culturel : la peur de l'inflation est restée au cœur de la politique allemande. Elle explique l'indépendance de la Bundesbank après 1945, et pourquoi l'Allemagne a exigé une Banque centrale européenne obsédée par la stabilité des prix. Ça aurait pu tourner autrement : avec des réparations moins lourdes, des prêts américains dès 1920 et un vrai impôt sur les grandes fortunes, beaucoup d'économistes pensent que la catastrophe aurait pu être évitée.",
      questions: [
        { type: 'choix', q: "Qu'est-ce qui a permis d'arrêter l'hyperinflation allemande ?", options: ["L'aide de la France", "Une nouvelle monnaie imprimée en quantité strictement limitée", "Le retour de l'empereur"], bonne: 1, expl: "Le Rentenmark, combiné à la fin des salaires payés par la planche à billets." },
        { type: 'vf', q: "Le parti nazi a remporté les élections juste après l'hyperinflation de 1923.", vrai: false, expl: "Faux. En 1928 il ne fait que 2,6 %. C'est la crise de 1929 qui le porte au pouvoir." },
        { type: 'choix', q: "Quel héritage l'hyperinflation a-t-elle laissé dans la culture allemande ?", options: ["L'amour des dépenses", "Une peur durable de l'inflation", "La fin des banques"], bonne: 1, expl: "Elle explique en partie l'indépendance de la Bundesbank et l'exigence de stabilité des prix en Europe." }
      ],
      devinette: { type: 'choix', q: "Devine : combien de semaines dure, en moyenne, une vie humaine de 80 ans ?", options: ["Environ 400", "Environ 4 000", "Environ 40 000"], bonne: 1, expl: "Environ 4 000. C'est le titre d'un livre qui veut changer notre rapport au temps, et de l'épisode spécial suivant." }
    }
  ]
});
