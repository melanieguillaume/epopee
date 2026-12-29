// Épisode spécial : la société des rats-taupes nus.
window.SEMAINES = window.SEMAINES || [];
window.SEMAINES.push({
  id: 'rats',
  special: true,
  titre: 'La reine des rats-taupes nus',
  sousTitre: "Un mammifère qui vit comme une fourmilière, et qui ne vieillit presque pas",
  rappel: 'Qui sont les personnages ?',
  titreHistoire: 'Sous la savane',
  fil: "L'histoire de la colonie",
  famille: "Jennifer Jarvis et Richard Alexander ont vraiment existé. La colonie, elle, est un portrait de ce que les chercheurs ont observé.",
  personnages: [
    { id: 'jarvis', nom: 'Jennifer', qui: 'la zoologiste', role: "Jennifer Jarvis, zoologiste sud-africaine. Elle étudie les rats-taupes nus pendant des années, dans le désert du Kenya puis au laboratoire du Cap.", peau: '#F3D3B8', cheveux: '#B88A55', coupe: 'court', fond: '#8FD7B9' },
    { id: 'alexander', nom: 'Richard', qui: 'le biologiste', role: "Richard Alexander, biologiste américain, spécialiste des insectes sociaux. Il a imaginé ce mammifère avant de savoir qu'il existait.", peau: '#EFCDB2', cheveux: '#7A6650', coupe: 'court', lunettes: true, fond: '#9EC5F0' }
  ],
  jours: [
    {
      titre: 'Une fourmilière à poils… sans poils',
      accroche: "Un biologiste décrit un animal imaginaire. Une zoologiste lui répond : il existe, je l'étudie.",
      video: null,
      persos: ['jarvis', 'alexander'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/7/72/Naked_mole-rat.jpg', legende: "Un rat-taupe nu. Il mesure une dizaine de centimètres, voit très mal, et ses dents sortent devant ses lèvres pour creuser sans avaler de terre.", credit: 'Mehgan Murphy, Smithsonian, CC0' },
      contexte: [
        "Chez les fourmis, les abeilles ou les termites, une seule reine pond. Les autres travaillent pour la colonie sans jamais se reproduire. On appelle ça l'« eusocialité ». Jusqu'en 1981, on pensait qu'aucun mammifère ne vivait ainsi.",
        "Le rat-taupe nu vit sous terre, dans les zones sèches du Kenya, d'Éthiopie et de Somalie. Ce n'est ni un rat ni une taupe : il est plus proche du porc-épic et du cochon d'Inde.",
        "Il se nourrit de grosses racines et de tubercules, rares et dispersés. Seul, on risque de mourir de faim avant d'en trouver. À cent, en creusant des kilomètres de tunnels, on y arrive.",
        "Une colonie compte en moyenne 70 à 80 individus, parfois près de 300, dans un réseau de galeries qui peut faire plusieurs kilomètres."
      ],
      histoire: [
        "Milieu des années 1970. Richard Alexander, spécialiste des insectes sociaux, se demande dans ses conférences à quoi ressemblerait un mammifère qui vivrait comme une fourmilière. Il dresse le portrait-robot : sous terre, dans un sol dur, avec une nourriture en gros morceaux dispersés, et peu de prédateurs capables d'entrer.",
        "Après une de ses conférences, un collègue lui dit : ton animal existe, c'est le rat-taupe nu, et une chercheuse sud-africaine, Jennifer Jarvis, l'étudie depuis des années. Elle a remarqué qu'une seule femelle de la colonie a des petits.",
        "En 1981, Jarvis publie sa découverte dans la revue Science : une reine, un à trois mâles reproducteurs, et des dizaines d'ouvriers qui creusent, nettoient, soignent les petits ou défendent les tunnels contre les serpents. Le premier mammifère eusocial connu."
      ],
      cartes: [
        { titre: 'Une reine', texte: "Elle seule a des petits, jusqu'à une vingtaine par portée. Elle bouscule les autres pour garder son rang, et quand elle meurt, les femelles se battent, parfois à mort, pour la remplacer. En devenant reine, sa colonne vertébrale s'allonge.", visuel: 'etoile' },
        { titre: 'Un dialecte par colonie', texte: "Les rats-taupes nus gazouillent sans arrêt. En 2021, des chercheurs ont montré que chaque colonie a son propre « accent », fixé par la reine. Un petit adopté apprend celui de sa nouvelle famille.", visuel: 'bulle' },
        { titre: 'Presque immortel', texte: "Une souris vit deux ou trois ans. Un rat-taupe nu peut dépasser 35 ans, et son risque de mourir n'augmente presque pas avec l'âge. Il supporte aussi 18 minutes sans oxygène.", visuel: 'labo' }
      ],
      frise: [
        { date: 'Années 1970', texte: "Richard Alexander imagine un mammifère eusocial" },
        { date: '1981', texte: "Jennifer Jarvis publie sa découverte dans Science" },
        { date: '2018', texte: "Une étude montre que leur risque de mourir n'augmente pas avec l'âge" },
        { date: '2021', texte: "Découverte des dialectes de colonie" }
      ],
      retenir: "Le rat-taupe nu est le premier mammifère connu qui vit comme une fourmilière : une reine, des ouvriers, et une longévité exceptionnelle.",
      recul: "Qui conteste quoi ? Deux idées populaires sont discutées. D'abord, « ils n'ont jamais de cancer » : on l'a longtemps cru, puis en 2016 des vétérinaires de zoos américains ont décrit quelques cas de tumeurs. Ils restent extrêmement rares, mais pas impossibles. Ensuite, « ils ne vieillissent pas » : en 2018, une équipe de Calico, l'entreprise de Google consacrée au vieillissement, a montré sur des milliers d'animaux que leur risque de mourir ne grimpe pas avec l'âge. D'autres chercheurs répondent que les plus vieux montrent quand même des signes d'usure, et que les données sur les très grands âges sont encore trop peu nombreuses pour parler d'animal qui ne vieillit pas. Les deux camps s'accordent sur l'essentiel : ils vieillissent beaucoup plus lentement que tout autre rongeur.",
      questions: [
        { type: 'choix', q: "Qu'est-ce qui rend la société des rats-taupes nus si particulière chez les mammifères ?", options: ["Ils vivent seuls", "Une seule reine se reproduit, les autres travaillent pour la colonie", "Les mâles portent les petits"], bonne: 1, expl: "Comme chez les fourmis ou les abeilles. C'était inconnu chez les mammifères avant 1981." },
        { type: 'vf', q: "Un biologiste avait imaginé le portrait d'un mammifère eusocial avant d'apprendre que le rat-taupe nu existait.", vrai: true, expl: "Vrai. Richard Alexander avait prédit : sous terre, sol dur, nourriture en gros morceaux dispersés. Tout correspondait." },
        { type: 'choix', q: "Que se passe-t-il quand la reine meurt ?", options: ["La colonie se disperse", "Des femelles se battent, parfois à mort, pour prendre sa place", "Un mâle devient reine"], bonne: 1, expl: "La succession est violente. La gagnante change même physiquement : sa colonne vertébrale s'allonge." }
      ],
      devinette: { type: 'choix', q: "Devine : en Corée du Nord, que risque-t-on si on est surpris à regarder une série sud-coréenne ?", options: ["Une simple amende", "Des années de camp de travail, voire pire", "Rien, c'est autorisé"], bonne: 1, expl: "Depuis une loi de 2020, regarder ou partager des films sud-coréens peut mener au camp de travail, et la diffusion à la peine de mort. C'est la semaine suivante." }
    }
  ]
});
