// Semaine 7 : Israël et la Palestine (1), la terre et ses peuples depuis l'Antiquité.
window.SEMAINES = window.SEMAINES || [];
window.SEMAINES.push({
  id: 'terre',
  titre: 'Israël et la Palestine (1) : une terre, des peuples',
  sousTitre: "Trois mille ans d'histoire d'une petite terre entre la mer et le Jourdain, jusqu'à la veille de 1948",
  rappel: 'Qui sont les personnages ?',
  titreHistoire: 'Une terre, des peuples',
  fil: "L'histoire de cette terre",
  resumeFrise: "Des rois de Juda au plan de partage de l'ONU, en un coup d'œil.",
  famille: "Tous ces personnages ont existé. Cette histoire est disputée : quand les historiens ne sont pas d'accord, on te dit qui pense quoi, et avec quels arguments. Le conflit lui-même, depuis 1948, c'est la semaine suivante.",
  personnages: [
    { id: 'ezechias', nom: 'Ézéchias', qui: 'le roi de Juda', role: "Roi de Juda, à Jérusalem, vers 715-686 avant notre ère. Il résiste à l'empire assyrien. Son nom apparaît dans la Bible et dans les archives assyriennes.", peau: '#DDB48E', cheveux: '#2A1E18', coupe: 'long', moustache: true, fond: '#F6D27A' },
    { id: 'josephe', nom: 'Flavius Josèphe', qui: "l'historien", role: "Né à Jérusalem en 37, chef juif révolté contre Rome, puis passé au service des Romains. Son livre « La Guerre des Juifs » est notre principale source sur la chute du Temple.", peau: '#E4BE98', cheveux: '#2A1E18', coupe: 'court', moustache: true, fond: '#9EC5F0' },
    { id: 'omar', nom: 'Omar', qui: 'le calife', role: "Omar ibn al-Khattab, deuxième calife de l'islam, successeur du prophète Mahomet. Jérusalem se rend à ses armées vers 638.", peau: '#D8AE88', cheveux: '#2A1E18', coupe: 'court', moustache: true, fond: '#8FD7B9' },
    { id: 'saladin', nom: 'Saladin', qui: 'le sultan', role: "Sultan d'origine kurde, maître de l'Égypte et de la Syrie. Il reprend Jérusalem aux croisés en 1187.", peau: '#D8AE88', cheveux: '#2A1E18', coupe: 'court', moustache: true, fond: '#F5A38C' },
    { id: 'khalidi', nom: 'Yusuf al-Khalidi', qui: 'le notable de Jérusalem', role: "Yusuf Diya al-Khalidi, maire de Jérusalem puis député au Parlement ottoman. En 1899, il écrit à Theodor Herzl.", peau: '#E4BE98', cheveux: '#5A5550', coupe: 'court', moustache: true, fond: '#C9B8F2' },
    { id: 'herzl', nom: 'Theodor Herzl', qui: 'le fondateur du sionisme', role: "Journaliste juif de Vienne, né en 1860. En 1896, il publie « L'État des Juifs » et lance le sionisme politique.", peau: '#F0CFB4', cheveux: '#2A1E18', coupe: 'court', moustache: true, fond: '#9EC5F0' },
    { id: 'bengourion', nom: 'David Ben Gourion', qui: 'le dirigeant sioniste', role: "Né en Pologne en 1886, installé en Palestine en 1906. Chef de la communauté juive sous le mandat britannique.", peau: '#F0CFB4', cheveux: '#E8E4DE', coupe: 'casque', fond: '#F6D27A' },
    { id: 'husseini', nom: 'Amin al-Husseini', qui: 'le mufti de Jérusalem', role: "Issu d'une grande famille de Jérusalem, nommé mufti, la plus haute autorité religieuse musulmane de la ville, en 1921. Principal dirigeant arabe palestinien sous le mandat.", peau: '#E4BE98', cheveux: '#B8B4AE', coupe: 'court', moustache: true, fond: '#8FD7B9' }
  ],
  jours: [
    {
      titre: 'Un petit royaume entre deux empires',
      accroche: "Vers 700 avant notre ère, l'armée la plus puissante du monde assiège Jérusalem. Les deux camps ont laissé leur version.",
      video: null,
      persos: ['ezechias'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Lachish_Relief%2C_British_Museum_14.jpg/960px-Lachish_Relief%2C_British_Museum_14.jpg', legende: "Archers assyriens à l'assaut de Lakish, une ville du royaume de Juda, en 701 avant notre ère. Ce bas-relief ornait le palais du roi assyrien Sennachérib. Il est aujourd'hui au British Museum.", credit: 'Mike Peel, CC BY-SA 4.0' },
      contexte: [
        "On parle d'une bande de terre à peine plus grande que la Bretagne, entre la Méditerranée et le Jourdain. C'est un couloir : au sud l'Égypte, au nord et à l'est les grands empires de Mésopotamie. Tous les conquérants y passent.",
        "Vers 1200 avant notre ère, on y trouve les Cananéens, et sur la côte un peuple venu de la mer, les Philistins. C'est d'eux que vient le mot « Palestine », utilisé dès le Ve siècle avant notre ère par l'historien grec Hérodote.",
        "Dans les collines apparaissent les Israélites. Pour la plupart des archéologues, ce ne sont pas des envahisseurs venus d'Égypte, comme dans le récit de l'Exode, mais des Cananéens qui ont peu à peu formé un peuple à part, avec un dieu unique.",
        "Il y a deux royaumes : Israël au nord, plus riche, détruit par l'Assyrie en 722, et Juda au sud, autour de Jérusalem. C'est de Juda que viennent les mots « Judée » et « juif »."
      ],
      histoire: [
        "Vers 715 avant notre ère, Ézéchias devient roi de Juda. Son petit royaume paie un tribut à l'Assyrie, l'empire le plus puissant du monde. Ézéchias décide d'arrêter de payer. Pour tenir un siège, il fait creuser sous Jérusalem un tunnel de plus de 500 mètres qui amène l'eau d'une source jusque dans la ville. Il existe toujours.",
        "En 701, le roi assyrien Sennachérib arrive avec son armée. Il prend Lakish, la deuxième ville du royaume, et fait sculpter l'assaut sur les murs de son palais. Puis il assiège Jérusalem. Dans ses archives, il se vante d'avoir enfermé Ézéchias « comme un oiseau en cage ». Mais il ne dit pas qu'il a pris la ville.",
        "Jérusalem tient, contre un lourd tribut. La Bible y voit un miracle. Un peu plus d'un siècle plus tard, en 587, les Babyloniens n'auront pas ce problème : ils détruisent Jérusalem et son Temple et déportent une partie de la population. Cinquante ans après, le roi perse Cyrus autorise les exilés à revenir et à reconstruire le Temple."
      ],
      cartes: [
        { titre: 'Un couloir entre empires', texte: "Égypte, Assyrie, Babylone, Perse : cette terre étroite est un passage obligé, et chaque empire veut la tenir.", visuel: 'carnet' },
        { titre: 'Les Philistins et la Palestine', texte: "Le mot « Palestine » vient des Philistins, un peuple de la côte. Les Grecs l'emploient dès l'Antiquité.", visuel: 'bateau' },
        { titre: 'Juda, Judée, juif', texte: "Le royaume de Juda, autour de Jérusalem, a donné son nom aux juifs. Son roi Ézéchias apparaît aussi dans les archives assyriennes.", visuel: 'palais' }
      ],
      frise: [
        { date: 'Vers 1200 av. J.-C.', texte: "Cananéens dans les collines, Philistins sur la côte, premiers Israélites" },
        { date: '722 av. J.-C.', texte: "L'Assyrie détruit le royaume d'Israël, au nord" },
        { date: '701 av. J.-C.', texte: "Siège de Jérusalem par Sennachérib ; la ville tient" },
        { date: '587 av. J.-C.', texte: "Babylone détruit Jérusalem et le Temple, exil à Babylone" },
        { date: '538 av. J.-C.', texte: "Le roi perse Cyrus autorise le retour des exilés" }
      ],
      retenir: "Dans l'Antiquité, cette petite terre de passage voit naître les royaumes d'Israël et de Juda, qui donneront son nom aux juifs. Le nom « Palestine » vient des Philistins de la côte. Tous les grands empires s'en disputent le contrôle.",
      recul: "Qui conteste quoi ? Le grand débat porte sur la Bible comme source historique. L'archéologue israélien Israël Finkelstein soutient que les rois David et Salomon, vers 1000 avant notre ère, étaient au mieux des chefs locaux d'un petit village appelé Jérusalem, et que leur grand royaume est une construction écrite bien plus tard. D'autres, comme Amihai Mazar, pensent que les fouilles montrent un vrai pouvoir organisé dès cette époque. Une inscription trouvée en 1993 à Tel Dan, au nord d'Israël, mentionne la « maison de David » : elle prouve que la dynastie a existé, pas qu'elle était puissante. Pour l'Exode et la conquête de Canaan, il n'y a presque aucune trace archéologique, et la plupart des historiens y voient des récits fondateurs plutôt que des événements. À partir d'Ézéchias, en revanche, la Bible et les archives assyriennes se recoupent souvent.",
      questions: [
        { type: 'choix', q: "D'où vient le mot « Palestine » ?", options: ["D'un mot arabe moderne", "Des Philistins, un peuple de la côte dans l'Antiquité", "D'un empereur romain"], bonne: 1, expl: "Des Philistins. Les Grecs l'utilisaient dès le Ve siècle avant notre ère, et les Romains en ont fait le nom d'une province." },
        { type: 'vf', q: "Le roi Ézéchias de Juda est mentionné à la fois dans la Bible et dans les archives assyriennes.", vrai: true, expl: "Vrai. Le roi Sennachérib se vante de l'avoir enfermé à Jérusalem « comme un oiseau en cage »." },
        { type: 'choix', q: "Pour la plupart des archéologues, d'où viennent les premiers Israélites ?", options: ["D'Égypte, après l'Exode", "Des Cananéens qui ont peu à peu formé un peuple à part", "De Grèce"], bonne: 1, expl: "Les fouilles ne montrent pas de conquête venue de l'extérieur, plutôt une évolution sur place." }
      ],
      devinette: { type: 'vf', q: "Vrai ou faux : après une révolte juive, un empereur romain a rebaptisé la région « Palestine » et interdit Jérusalem aux juifs.", vrai: true, expl: "Vrai, l'empereur Hadrien, vers 135. C'est l'épisode suivant." }
    },
    {
      titre: 'Rome et la chute du Temple',
      accroche: "Un chef rebelle juif passe dans le camp romain et raconte, de l'intérieur, la destruction de Jérusalem.",
      video: null,
      persos: ['josephe'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Carrying_off_the_Menorah_from_the_Temple_in_Jerusalem_depicted_on_a_frieze_on_the_Arch_of_Titus_in_the_Forum_Romanum.JPG/960px-Carrying_off_the_Menorah_from_the_Temple_in_Jerusalem_depicted_on_a_frieze_on_the_Arch_of_Titus_in_the_Forum_Romanum.JPG', legende: "Sur l'arc de Titus, à Rome, des soldats romains emportent le chandelier à sept branches pillé dans le Temple de Jérusalem en 70.", credit: 'Domaine public' },
      contexte: [
        "En 63 avant notre ère, Rome prend le contrôle de la Judée. Elle y place des rois alliés, comme Hérode, qui agrandit le Temple de Jérusalem. Le mur occidental de son esplanade, le « mur des Lamentations », est ce qu'il en reste aujourd'hui.",
        "Beaucoup de juifs supportent mal les impôts romains et les gouverneurs brutaux. C'est aussi à cette époque que vit Jésus, un juif de Galilée, exécuté par les Romains vers l'an 30. Le christianisme naîtra de ses disciples.",
        "Une diaspora, c'est un peuple dispersé hors de sa terre. Il y avait déjà des communautés juives importantes à Alexandrie, à Babylone ou à Rome, bien avant les guerres contre Rome.",
        "Après la dernière révolte, vers 135, l'empereur Hadrien rebaptise la province « Syrie-Palestine », reconstruit Jérusalem en ville romaine et interdit aux juifs d'y entrer. Le nom Palestine va rester pendant des siècles."
      ],
      histoire: [
        "En 66, la Judée se soulève contre Rome. Un jeune prêtre de Jérusalem, Joseph, est nommé commandant en Galilée. En 67, assiégé par les Romains, il se rend et prédit au général Vespasien qu'il deviendra empereur. La prédiction se réalise : Joseph est libéré, prend le nom romain de Flavius Josèphe, et suit l'armée romaine comme interprète.",
        "En 70, sous ses yeux, Titus, le fils de Vespasien, prend Jérusalem après un siège terrible et brûle le Temple. Josèphe raconte la famine, les massacres, et des dizaines de milliers de prisonniers vendus comme esclaves. À Rome, l'arc de Titus montre encore le chandelier du Temple porté en triomphe.",
        "Josèphe finit sa vie à Rome, où il écrit « La Guerre des Juifs », mal vu des juifs comme traître et des Romains comme étranger. Sans lui, on ne saurait presque rien de cette guerre. Soixante ans plus tard, une dernière révolte, menée par Bar Kokhba, est écrasée, et la Judée devient la Palestine des Romains."
      ],
      cartes: [
        { titre: 'Le Temple détruit', texte: "En 70, les Romains brûlent le Temple de Jérusalem. Le judaïsme se réorganise autour des rabbins et des synagogues.", visuel: 'ruines' },
        { titre: 'Un témoin passé à l\'ennemi', texte: "Flavius Josèphe, rebelle devenu historien des Romains, est notre principale source sur cette guerre.", visuel: 'livre' },
        { titre: 'La Judée devient Palestine', texte: "Après 135, Rome rebaptise la province « Syrie-Palestine » et chasse les juifs de Jérusalem.", visuel: 'lettre' }
      ],
      frise: [
        { date: '63 av. J.-C.', texte: "Rome prend le contrôle de la Judée" },
        { date: 'Vers 30', texte: "Exécution de Jésus à Jérusalem" },
        { date: '66', texte: "Grande révolte juive contre Rome" },
        { date: 'Août 70', texte: "Titus prend Jérusalem et brûle le Temple" },
        { date: '135', texte: "Fin de la révolte de Bar Kokhba ; la province devient « Syrie-Palestine »" }
      ],
      retenir: "Au Ier siècle, les révoltes juives contre Rome se terminent par la destruction du Temple de Jérusalem en 70. Après une dernière révolte, Rome rebaptise la région Palestine et interdit Jérusalem aux juifs.",
      recul: "Les juifs ont-ils tous été chassés ? L'image d'un peuple entier exilé par Rome en 70 est très ancienne, mais les historiens la corrigent. Une grande partie des juifs est restée, surtout en Galilée, où ils ont écrit le Talmud de Jérusalem vers l'an 400, et ils sont restés nombreux pendant des siècles. La diaspora, elle, existait déjà avant. En 2008, l'historien israélien Shlomo Sand est allé plus loin dans « Comment le peuple juif fut inventé » : selon lui, les juifs d'aujourd'hui descendent surtout de convertis, et non des habitants de la Judée antique. La grande majorité des historiens, et les études génétiques, qui montrent une origine en partie proche-orientale commune à la plupart des communautés juives, rejettent cette thèse. Ils reconnaissent par contre des conversions et des mélanges importants au fil des siècles. Un point fait consensus : les Palestiniens d'aujourd'hui descendent eux aussi, en bonne partie, des habitants anciens de cette terre, juifs, chrétiens et autres, convertis au fil du temps.",
      questions: [
        { type: 'choix', q: "Qu'est-ce que le « mur des Lamentations » à Jérusalem ?", options: ["Un reste du Temple détruit en 70", "Un mur de l'esplanade agrandie par Hérode", "Une muraille des croisés"], bonne: 1, expl: "C'est le mur occidental de l'esplanade du Temple, agrandie par le roi Hérode. Le Temple lui-même a disparu." },
        { type: 'vf', q: "Flavius Josèphe, qui a raconté la destruction du Temple, avait commencé comme chef des rebelles juifs.", vrai: true, expl: "Vrai. Il s'est rendu aux Romains et est devenu leur historien." },
        { type: 'choix', q: "Selon la plupart des historiens, que s'est-il passé pour les juifs de cette terre après l'an 70 ?", options: ["Ils ont tous été déportés", "Beaucoup sont restés, surtout en Galilée", "Ils sont tous partis à Rome"], bonne: 1, expl: "Ils sont restés nombreux pendant des siècles. La diaspora existait d'ailleurs déjà avant." }
      ],
      devinette: { type: 'choix', q: "Devine : quel monument musulman a été construit vers 691 sur l'esplanade de l'ancien Temple de Jérusalem ?", options: ["Le Dôme du Rocher", "La Kaaba", "La mosquée bleue"], bonne: 0, expl: "Le Dôme du Rocher, à la coupole dorée. C'est l'épisode suivant." }
    },
    {
      titre: 'De Byzance à l\'islam',
      accroche: "La Terre sainte devient chrétienne, puis un calife arrive à Jérusalem. La ville change de main sans être détruite.",
      video: null,
      persos: ['omar'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/-Dome_of_the_Rock%2C_Jerusalem-_MET_DP320070.jpg/960px--Dome_of_the_Rock%2C_Jerusalem-_MET_DP320070.jpg', legende: "Le Dôme du Rocher sur l'esplanade de Jérusalem, photographié vers 1857. Il a été construit vers 691, à l'endroit où s'élevait le Temple juif.", credit: 'Felice Beato et James Robertson, CC0' },
      contexte: [
        "Au IVe siècle, l'empereur romain Constantin se convertit au christianisme. La Palestine devient la « Terre sainte » des chrétiens : on y construit des églises, comme le Saint-Sépulcre à Jérusalem, sur le lieu supposé de la mort et de la résurrection de Jésus. Les juifs y sont encore interdits la plupart du temps.",
        "Au VIIe siècle, les deux grands empires de la région, l'Empire byzantin, c'est-à-dire l'Empire romain d'Orient, et l'Empire perse, s'épuisent dans une guerre de trente ans. Au même moment, en Arabie, le prophète Mahomet fonde l'islam.",
        "Pour les musulmans, Jérusalem est la troisième ville sainte, après La Mecque et Médine : c'est de là, selon la tradition, que Mahomet est monté au ciel lors d'un voyage nocturne.",
        "Après la conquête arabe, la population ne change pas du jour au lendemain. Pendant des siècles, elle reste en grande partie chrétienne, avant de devenir peu à peu musulmane et arabophone, par conversions, mariages et installations de tribus arabes."
      ],
      histoire: [
        "En 636, les armées arabes écrasent les Byzantins près de la rivière Yarmouk. Jérusalem, assiégée, finit par se rendre vers 638. Selon la tradition, le patriarche de la ville, Sophrone, exige de ne remettre les clés qu'au calife en personne. Omar vient d'Arabie, simplement vêtu.",
        "Les récits musulmans racontent qu'Omar refuse de prier dans l'église du Saint-Sépulcre, pour que ses successeurs ne la transforment pas en mosquée. Il fait nettoyer l'esplanade de l'ancien Temple, devenue une décharge, et, selon plusieurs sources, autorise des familles juives à revenir vivre à Jérusalem.",
        "Vers 691, le calife Abd al-Malik fait élever sur l'esplanade le Dôme du Rocher, avec sa coupole aujourd'hui dorée, puis la mosquée al-Aqsa. Le même lieu est désormais sacré pour les trois religions : le Temple des juifs, la ville de Jésus pour les chrétiens, le voyage nocturne de Mahomet pour les musulmans."
      ],
      cartes: [
        { titre: 'La Terre sainte chrétienne', texte: "Du IVe au VIIe siècle, la Palestine byzantine est chrétienne, couverte d'églises et de monastères.", visuel: 'bougie' },
        { titre: 'La conquête arabe', texte: "Vers 638, Jérusalem se rend au calife Omar. La ville n'est pas détruite et les chrétiens gardent leurs églises.", visuel: 'etoile' },
        { titre: 'Un lieu, trois religions', texte: "L'esplanade du Temple, le Mont du Temple pour les juifs, devient pour les musulmans al-Haram al-Sharif, le Noble Sanctuaire.", visuel: 'palais' }
      ],
      frise: [
        { date: '335', texte: "Inauguration de l'église du Saint-Sépulcre à Jérusalem" },
        { date: '636', texte: "Victoire arabe sur les Byzantins au Yarmouk" },
        { date: 'Vers 638', texte: "Jérusalem se rend au calife Omar" },
        { date: 'Vers 691', texte: "Construction du Dôme du Rocher" }
      ],
      retenir: "La Palestine devient chrétienne sous Byzance, puis passe à l'islam avec la conquête arabe vers 638. Peu à peu, sa population devient majoritairement musulmane et arabophone, et Jérusalem devient sacrée pour les trois religions.",
      questions: [
        { type: 'choix', q: "Pourquoi Jérusalem est-elle sacrée pour les musulmans ?", options: ["Mahomet y est né", "Selon la tradition, Mahomet y est monté au ciel lors d'un voyage nocturne", "C'est là qu'est la Kaaba"], bonne: 1, expl: "C'est la troisième ville sainte de l'islam, après La Mecque et Médine." },
        { type: 'vf', q: "Après la conquête arabe, la population de la Palestine est devenue musulmane du jour au lendemain.", vrai: false, expl: "Faux. Elle est restée en grande partie chrétienne pendant des siècles, avant de se convertir peu à peu." },
        { type: 'choix', q: "Quel monument a été construit vers 691 sur l'esplanade de l'ancien Temple ?", options: ["Le Saint-Sépulcre", "Le Dôme du Rocher", "Le mur des Lamentations"], bonne: 1, expl: "Le Dôme du Rocher, voulu par le calife Abd al-Malik." }
      ],
      devinette: { type: 'choix', q: "Devine : qu'ont fait les croisés en prenant Jérusalem en 1099 ?", options: ["Ils ont épargné tout le monde", "Ils ont massacré une grande partie des musulmans et des juifs de la ville", "Ils ont rendu la ville aux Byzantins"], bonne: 1, expl: "Un massacre dont les chroniqueurs des deux camps ont gardé le souvenir. C'est l'épisode suivant." }
    },
    {
      titre: 'Croisés et Saladin',
      accroche: "Des chevaliers venus de France prennent Jérusalem dans un bain de sang. Quatre-vingt-huit ans plus tard, un sultan la reprend.",
      video: null,
      persos: ['saladin'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Saladin_captures_Holy_Cross_from_Guy_of_Lusignan_at_battle_of_Hadin_in_1187%2C_Matthew_Paris%27s_Chronica_Maiora%2C_1235-59_%2824034025387%29.jpg/960px-Saladin_captures_Holy_Cross_from_Guy_of_Lusignan_at_battle_of_Hadin_in_1187%2C_Matthew_Paris%27s_Chronica_Maiora%2C_1235-59_%2824034025387%29.jpg', legende: "Saladin arrache la relique de la Vraie Croix au roi de Jérusalem, Guy de Lusignan, à la bataille de Hattin en 1187. Dessin du moine anglais Matthieu Paris, XIIIe siècle.", credit: 'Matthieu Paris, domaine public' },
      contexte: [
        "En 1095, le pape Urbain II appelle, à Clermont, en Auvergne, les chrétiens d'Occident à libérer Jérusalem et les lieux saints, alors aux mains de musulmans. C'est le début des croisades. Beaucoup de croisés viennent de France.",
        "Sur la route, des croisés massacrent déjà des communautés juives en Rhénanie, en Allemagne.",
        "Les croisés fondent le royaume latin de Jérusalem, qui dure près de deux siècles dans la région. Ils construisent des châteaux forts, dont certains sont encore debout.",
        "Le monde musulman de l'époque est divisé entre rivaux. Il faut un chef capable d'unir l'Égypte et la Syrie pour encercler les croisés : ce sera Saladin."
      ],
      histoire: [
        "Le 15 juillet 1099, après un siège de cinq semaines, les croisés entrent dans Jérusalem. Ils massacrent une grande partie des habitants musulmans et juifs. Des chroniqueurs chrétiens eux-mêmes décrivent des rues couvertes de sang. La ville devient chrétienne, et musulmans et juifs n'ont plus le droit d'y vivre.",
        "Saladin, un officier d'origine kurde, devient maître de l'Égypte en 1169, puis de la Syrie. Le 4 juillet 1187, il écrase l'armée des croisés à Hattin, près du lac de Tibériade, et capture le roi Guy de Lusignan. En octobre, Jérusalem se rend.",
        "Saladin négocie : les habitants chrétiens peuvent partir contre une rançon, et beaucoup de pauvres sont libérés sans payer. Il n'y a pas de massacre. Il fait revenir des musulmans et permet aux juifs de se réinstaller. En Europe même, Saladin devient la figure du « chevalier » musulman respecté. Les derniers croisés sont chassés de la région en 1291."
      ],
      cartes: [
        { titre: 'Le massacre de 1099', texte: "En prenant Jérusalem, les croisés tuent une grande partie des musulmans et des juifs de la ville.", visuel: 'ruines' },
        { titre: 'Hattin', texte: "En 1187, Saladin écrase l'armée croisée près du lac de Tibériade, puis reprend Jérusalem.", visuel: 'etau' },
        { titre: 'Une reconquête sans massacre', texte: "Saladin laisse partir les chrétiens contre rançon et autorise juifs et musulmans à revenir.", visuel: 'balance' }
      ],
      frise: [
        { date: 'Novembre 1095', texte: "Le pape Urbain II lance la croisade à Clermont" },
        { date: '15 juillet 1099', texte: "Les croisés prennent Jérusalem et massacrent ses habitants" },
        { date: '4 juillet 1187', texte: "Saladin écrase les croisés à Hattin" },
        { date: 'Octobre 1187', texte: "Saladin reprend Jérusalem sans massacre" },
        { date: '1291', texte: "Chute d'Acre, fin des États croisés" }
      ],
      retenir: "En 1099, les croisés venus d'Europe prennent Jérusalem dans un massacre. En 1187, Saladin la reprend en épargnant ses habitants. La mémoire des croisades pèse encore dans la région aujourd'hui.",
      questions: [
        { type: 'choix', q: "D'où venaient beaucoup des premiers croisés ?", options: ["D'Espagne musulmane", "De France", "De Byzance"], bonne: 1, expl: "La croisade est lancée par le pape à Clermont, en Auvergne, et beaucoup de chevaliers sont français." },
        { type: 'vf', q: "En reprenant Jérusalem en 1187, Saladin a massacré ses habitants chrétiens.", vrai: false, expl: "Faux. Il les a laissés partir contre rançon, libérant même beaucoup de pauvres sans payer." },
        { type: 'choix', q: "Où Saladin a-t-il écrasé l'armée des croisés ?", options: ["À Hattin", "À Clermont", "À Rome"], bonne: 0, expl: "À Hattin, près du lac de Tibériade, en 1187." }
      ],
      devinette: { type: 'choix', q: "Devine : pendant combien de temps l'Empire ottoman a-t-il gouverné cette terre ?", options: ["Environ 40 ans", "Environ 400 ans", "Environ 4 000 ans"], bonne: 1, expl: "Environ 400 ans, de 1516 à 1917. C'est l'épisode suivant." }
    },
    {
      titre: 'Quatre siècles ottomans',
      accroche: "Des paysans arabes, des villes saintes, des oranges de Jaffa. Et une lettre envoyée de Jérusalem à Vienne.",
      video: null,
      persos: ['khalidi', 'herzl'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Jaffa_orange_culture._Packing_oranges_LOC_matpc.00683.jpg/960px-Jaffa_orange_culture._Packing_oranges_LOC_matpc.00683.jpg', legende: "Emballage d'oranges à Jaffa, au début du XXe siècle. Les « oranges de Jaffa », cultivées par des paysans arabes, sont exportées dans toute l'Europe.", credit: 'Collection Matson, domaine public' },
      contexte: [
        "En 1516, l'Empire ottoman, dont la capitale est Istanbul, conquiert la région. Il la gouverne pendant quatre siècles, jusqu'en 1917. Il n'y a pas de province officielle appelée Palestine : le territoire est découpé en districts, dont ceux de Jérusalem, Naplouse et Acre.",
        "Vers 1880, environ 450 000 personnes y vivent. La grande majorité sont des paysans arabes musulmans, les « fellahs ». Il y a environ 10 % de chrétiens arabes, et environ 25 000 juifs, surtout à Jérusalem, Hébron, Safed et Tibériade, les quatre villes saintes du judaïsme.",
        "En 1858, une loi ottomane oblige à enregistrer les terres. Beaucoup de paysans, pour éviter les impôts et le service militaire, les font inscrire au nom de grandes familles de Beyrouth ou de Damas. Plus tard, ces propriétaires vendront ces terres, avec les paysans qui les cultivent depuis des générations dessus.",
        "À la fin du XIXe siècle, la région s'ouvre au monde : les oranges de Jaffa s'exportent, les pèlerins et les consuls européens affluent, et dans l'élite arabe naît un sentiment national, d'abord ottoman et arabe, puis de plus en plus palestinien."
      ],
      histoire: [
        "Yusuf Diya al-Khalidi appartient à l'une des grandes familles de Jérusalem. Il a étudié à Malte et à Istanbul, parle plusieurs langues, a été maire de Jérusalem et député au Parlement ottoman. Au début de 1899, il lit le livre d'un journaliste viennois, Theodor Herzl, qui veut créer un État pour les juifs en Palestine.",
        "Le 1er mars 1899, il écrit au grand rabbin de France, Zadoc Kahn, pour que la lettre parvienne à Herzl. Il respecte le peuple juif, écrit-il, et comprend sa souffrance en Europe. Mais la Palestine est habitée, et ses habitants n'accepteront pas de céder leur terre. Il conclut : « Au nom de Dieu, qu'on laisse tranquille la Palestine. »",
        "Herzl répond le 19 mars. Il assure que les juifs apporteront la prospérité et que personne ne songe à chasser les habitants non juifs. Pour l'historien palestino-américain Rashid Khalidi, descendant de Yusuf, cette réponse montre que les dirigeants sionistes ignoraient la volonté des habitants. Pour d'autres historiens, elle montre qu'à l'époque, Herzl croyait sincèrement à une coexistence."
      ],
      cartes: [
        { titre: 'Quatre siècles ottomans', texte: "De 1516 à 1917, la région fait partie de l'Empire ottoman, sans province officielle nommée Palestine.", visuel: 'palais' },
        { titre: 'Une population arabe', texte: "Vers 1880, environ 450 000 habitants, en grande majorité des paysans arabes musulmans, avec des chrétiens et environ 25 000 juifs.", visuel: 'tiers' },
        { titre: 'La lettre de 1899', texte: "Un notable de Jérusalem prévient Herzl : la Palestine est habitée, ses habitants ne partiront pas.", visuel: 'lettre' }
      ],
      frise: [
        { date: '1516', texte: "L'Empire ottoman conquiert la région" },
        { date: '1858', texte: "Loi ottomane sur l'enregistrement des terres" },
        { date: '1er mars 1899', texte: "Yusuf al-Khalidi écrit à Herzl : « qu'on laisse tranquille la Palestine »" },
        { date: '19 mars 1899', texte: "Réponse de Herzl" }
      ],
      retenir: "Pendant quatre siècles ottomans, la région est peuplée surtout de paysans arabes, avec des minorités chrétienne et juive. Dès 1899, un notable de Jérusalem prévient le fondateur du sionisme que la terre n'est pas vide.",
      questions: [
        { type: 'choix', q: "Qui gouvernait la région de 1516 à 1917 ?", options: ["Les Britanniques", "L'Empire ottoman", "L'Égypte"], bonne: 1, expl: "L'Empire ottoman, dont la capitale était Istanbul, pendant quatre siècles." },
        { type: 'vf', q: "Vers 1880, la majorité des habitants de la région étaient juifs.", vrai: false, expl: "Faux. La grande majorité étaient des Arabes musulmans, avec environ 10 % de chrétiens et environ 25 000 juifs." },
        { type: 'choix', q: "Que demandait Yusuf al-Khalidi à Herzl dans sa lettre de 1899 ?", options: ["De l'argent pour Jérusalem", "De laisser la Palestine tranquille, parce qu'elle était habitée", "De venir vivre à Jérusalem"], bonne: 1, expl: "Il comprenait la souffrance des juifs d'Europe, mais rappelait que la terre avait déjà ses habitants." }
      ],
      devinette: { type: 'choix', q: "Devine : quel événement français a, selon la légende, convaincu Theodor Herzl qu'il fallait un État pour les juifs ?", options: ["La Révolution", "L'affaire Dreyfus", "La Commune de Paris"], bonne: 1, expl: "L'affaire Dreyfus, qu'il couvrait comme journaliste à Paris. Mais c'est un peu plus compliqué. C'est l'épisode suivant." }
    },
    {
      titre: 'Le sionisme et la promesse de 1917',
      accroche: "Un journaliste viennois rêve d'un État juif. La Grande-Bretagne fait des promesses à tout le monde.",
      video: null,
      persos: ['herzl', 'khalidi'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Herzl_on_a_balcony_1901.jpg/960px-Herzl_on_a_balcony_1901.jpg', legende: "Theodor Herzl au balcon de son hôtel à Bâle, en Suisse, pendant un congrès sioniste en 1901. Cette photo est devenue une icône en Israël.", credit: 'Ephraim Moses Lilien, domaine public' },
      contexte: [
        "Au XIXe siècle, les juifs d'Europe de l'Est, surtout dans l'Empire russe, vivent dans la misère et sous la menace des pogroms : des émeutes où l'on pille, viole et tue des juifs, souvent avec la complicité des autorités. Après la vague de 1881, des centaines de milliers partent, surtout vers les États-Unis.",
        "Le sionisme, du nom de Sion, une colline de Jérusalem, est le mouvement qui veut un foyer national pour les juifs, sur la terre de leurs ancêtres. Pour ses partisans, c'est la seule protection contre l'antisémitisme. Dès 1882, de petits groupes de juifs d'Europe de l'Est s'installent en Palestine et créent des villages agricoles.",
        "Pendant la Première Guerre mondiale, l'Empire ottoman est allié de l'Allemagne. La Grande-Bretagne, pour gagner la guerre, promet tout à tout le monde : un grand royaume arabe au chérif Hussein de La Mecque, un partage secret de la région avec la France (les accords Sykes-Picot, 1916), et un « foyer national juif » aux sionistes.",
        "La déclaration Balfour, du 2 novembre 1917, est une lettre du ministre britannique des Affaires étrangères. Elle soutient la création d'un « foyer national pour le peuple juif » en Palestine, en précisant que rien ne doit porter atteinte aux droits civils et religieux des « collectivités non juives », c'est-à-dire de plus de 90 % de la population, qu'elle ne nomme pas."
      ],
      histoire: [
        "Theodor Herzl est un journaliste viennois élégant, juif assimilé, qui ne connaît presque rien au judaïsme. Correspondant à Paris, il assiste en 1895 à la dégradation du capitaine Dreyfus, accusé à tort de trahison, et entend la foule crier « Mort aux juifs ! ». En 1896, il publie « L'État des Juifs » : puisque l'Europe ne veut pas d'eux, les juifs doivent avoir leur propre pays.",
        "En 1897, il réunit à Bâle, en Suisse, le premier congrès sioniste. Il écrit dans son journal : « À Bâle, j'ai fondé l'État juif. Si je le disais aujourd'hui, on rirait. Dans cinquante ans, tout le monde le verra. » Il meurt en 1904, épuisé, à 44 ans. En Palestine, les immigrants juifs fondent Tel Aviv en 1909, sur des dunes près de Jaffa.",
        "En 1917, les troupes britanniques prennent Jérusalem. À cette date, la région compte environ 700 000 habitants, dont 60 000 à 85 000 juifs. Pour les sionistes, la déclaration Balfour est une victoire historique. Pour les Arabes de Palestine, comme pour la famille al-Khalidi, c'est une trahison : une puissance étrangère promet leur terre à d'autres, sans leur demander leur avis."
      ],
      cartes: [
        { titre: 'Fuir les pogroms', texte: "Dans l'Empire russe, les violences contre les juifs poussent des millions de personnes à partir. Une petite partie choisit la Palestine.", visuel: 'train' },
        { titre: 'Le sionisme', texte: "Un mouvement national juif, né en Europe, qui veut un foyer pour les juifs sur la terre de leurs ancêtres.", visuel: 'etoile' },
        { titre: 'Les promesses britanniques', texte: "En pleine guerre, Londres promet la même terre aux Arabes, aux Français et aux sionistes.", visuel: 'lettre' }
      ],
      frise: [
        { date: '1881', texte: "Vague de pogroms dans l'Empire russe" },
        { date: 'Janvier 1895', texte: "Herzl assiste à la dégradation du capitaine Dreyfus à Paris" },
        { date: 'Août 1897', texte: "Premier congrès sioniste à Bâle" },
        { date: 'Avril 1909', texte: "Fondation de Tel Aviv, près de Jaffa" },
        { date: '2 novembre 1917', texte: "Déclaration Balfour : un « foyer national juif » en Palestine" }
      ],
      retenir: "Né en Europe face à l'antisémitisme, le sionisme veut un foyer national juif en Palestine. En 1917, la Grande-Bretagne le promet par la déclaration Balfour, alors que plus de 90 % des habitants sont arabes et qu'elle a fait d'autres promesses aux Arabes.",
      recul: "Qui pense quoi ? Le sionisme est l'un des sujets les plus disputés de l'histoire. Pour ses défenseurs, comme l'historienne israélienne Anita Shapira, c'est un mouvement de libération nationale d'un peuple persécuté, qui revient sur la terre de ses ancêtres et achète ses terres légalement. Pour de nombreux historiens palestiniens, comme Rashid Khalidi, et certains historiens israéliens, c'est aussi un projet colonial : des Européens s'installent avec le soutien d'un empire, en remplaçant peu à peu la population. Ils citent le journal de Herzl qui, dès 1895, envisageait de faire passer discrètement les pauvres de la population locale dans les pays voisins. Beaucoup d'historiens estiment que les deux sont vrais à la fois : un peuple réfugié qui cherche un abri, et des méthodes coloniales. Sur Dreyfus, les historiens notent que Herzl a lui-même grossi plus tard le rôle de l'affaire : ses premiers articles sur le procès n'en parlaient presque pas, et l'antisémitisme de Vienne, où un maire ouvertement antisémite venait d'être élu, a sans doute compté autant.",
      questions: [
        { type: 'choix', q: "Qu'est-ce que le sionisme ?", options: ["Une branche du judaïsme religieux", "Un mouvement national qui veut un foyer pour les juifs sur la terre de leurs ancêtres", "Un parti britannique"], bonne: 1, expl: "Il naît en Europe à la fin du XIXe siècle, en réaction à l'antisémitisme." },
        { type: 'vf', q: "La déclaration Balfour nomme explicitement les Arabes de Palestine.", vrai: false, expl: "Faux. Elle parle seulement des « collectivités non juives », qui formaient pourtant plus de 90 % de la population." },
        { type: 'choix', q: "Pendant la Première Guerre mondiale, à qui la Grande-Bretagne a-t-elle fait des promesses sur la région ?", options: ["Uniquement aux sionistes", "Aux Arabes, à la France et aux sionistes", "À l'Empire ottoman"], bonne: 1, expl: "Des promesses en partie contradictoires, qui pèsent encore aujourd'hui." }
      ],
      devinette: { type: 'choix', q: "Devine : en 1947, quelle organisation a proposé de partager la Palestine en deux États ?", options: ["La Société des Nations", "L'ONU", "L'OTAN"], bonne: 1, expl: "L'ONU, toute jeune. C'est le dernier épisode de la semaine." }
    },
    {
      titre: 'Le mandat britannique, vers la partition',
      accroche: "Trente ans de gouvernement britannique, deux peuples qui grandissent l'un contre l'autre, et un vote à New York.",
      video: null,
      persos: ['bengourion', 'husseini'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Palestine_disturbances_1936._Arab_gathering_at_Abou_Ghosh_LOC_matpc.18052.jpg/960px-Palestine_disturbances_1936._Arab_gathering_at_Abou_Ghosh_LOC_matpc.18052.jpg', legende: "Rassemblement arabe au village d'Abou Ghosh, près de Jérusalem, pendant la grande révolte de 1936.", credit: 'Collection Matson, domaine public' },
      contexte: [
        "Après la guerre, la Société des Nations, l'ancêtre de l'ONU, confie la Palestine à la Grande-Bretagne sous forme de « mandat » : un territoire gouverné par une puissance étrangère, en principe pour le préparer à l'indépendance. Le texte du mandat reprend la déclaration Balfour.",
        "L'immigration juive augmente, surtout après l'arrivée de Hitler au pouvoir en 1933, quand les juifs d'Allemagne et de Pologne cherchent désespérément un refuge et que les États-Unis ont fermé leurs portes. La population juive passe d'environ 85 000 en 1922 à environ 600 000 en 1947.",
        "Les organisations sionistes achètent des terres, souvent à de grands propriétaires absents, et des métayers arabes, des paysans qui cultivaient ces terres depuis des générations sans en être propriétaires, sont expulsés. La communauté juive crée ses propres institutions : syndicat, écoles, milice de défense, la Haganah.",
        "Côté arabe, la société est dirigée par de grandes familles rivales, comme les Husseini et les Nashashibi. Les Britanniques refusent de créer une assemblée élue, où les Arabes auraient été majoritaires."
      ],
      histoire: [
        "Les violences éclatent tôt. En 1929, une rumeur sur le mur des Lamentations déclenche des émeutes : 133 juifs sont tués, dont 67 à Hébron, où une communauté juive vivait depuis des siècles, et 116 Arabes, surtout par la police britannique. De 1936 à 1939, les Arabes se soulèvent contre les Britanniques et l'immigration juive : grève générale, puis révolte armée. Elle est écrasée. Environ 5 000 Arabes, 300 juifs et 260 Britanniques sont tués.",
        "Le mufti Amin al-Husseini, principal chef arabe, est exilé. Il finit par se rapprocher de l'Allemagne nazie et rencontre Hitler en 1941. En face, David Ben Gourion, chef de la communauté juive, combat les restrictions britanniques à l'immigration tout en soutenant la Grande-Bretagne contre Hitler. Pendant la guerre, six millions de juifs sont exterminés en Europe.",
        "Après 1945, des groupes armés juifs comme l'Irgoun attaquent les Britanniques : en 1946, l'attentat contre l'hôtel King David, siège de l'administration, fait 91 morts. Épuisée, la Grande-Bretagne confie le problème à l'ONU. Le 29 novembre 1947, l'Assemblée générale vote un plan de partage : un État juif sur 56 % du territoire, un État arabe sur 43 %, et Jérusalem sous contrôle international. Les dirigeants juifs acceptent. Les dirigeants arabes refusent. La guerre commence le lendemain."
      ],
      cartes: [
        { titre: 'Le mandat', texte: "De 1920 à 1948, la Grande-Bretagne gouverne la Palestine, avec la mission contradictoire de soutenir un foyer juif et de protéger les droits des Arabes.", visuel: 'balance' },
        { titre: 'La révolte de 1936', texte: "Grève générale puis insurrection arabe contre les Britanniques et l'immigration juive, écrasée en trois ans.", visuel: 'fracture' },
        { titre: 'Le plan de partage', texte: "En 1947, l'ONU propose deux États et une Jérusalem internationale. Accepté par les dirigeants juifs, refusé par les dirigeants arabes.", visuel: 'urne' }
      ],
      frise: [
        { date: 'Juillet 1922', texte: "La Société des Nations confie le mandat sur la Palestine à la Grande-Bretagne" },
        { date: 'Août 1929', texte: "Émeutes et massacre d'Hébron" },
        { date: 'Avril 1936', texte: "Début de la grande révolte arabe" },
        { date: 'Juillet 1937', texte: "La commission britannique Peel propose pour la première fois une partition" },
        { date: 'Juillet 1946', texte: "Attentat contre l'hôtel King David à Jérusalem" },
        { date: '29 novembre 1947', texte: "L'ONU vote le plan de partage de la Palestine" }
      ],
      retenir: "Sous le mandat britannique, deux communautés grandissent l'une contre l'autre, dans la violence. En 1947, l'ONU propose de partager la Palestine en deux États. Les dirigeants juifs acceptent, les dirigeants arabes refusent, et la guerre éclate.",
      recul: "Qui conteste quoi ? Sur le plan de partage, les points de vue s'opposent depuis 1947. Pour les Israéliens et beaucoup d'historiens, le refus arabe d'un compromis voté par la communauté internationale porte une lourde responsabilité dans la guerre qui suit. Pour les Palestiniens et d'autres historiens, il était injuste de donner 56 % du territoire à un tiers de la population, qui possédait alors environ 7 % des terres, sans consulter la majorité. Sur Amin al-Husseini, ses liens avec les nazis sont prouvés. En 2015, le Premier ministre israélien Benyamin Netanyahou a affirmé que c'est lui qui avait soufflé à Hitler l'idée d'exterminer les juifs : des historiens israéliens et allemands, y compris spécialistes de la Shoah, ont aussitôt démenti, rappelant que l'extermination avait commencé avant leur rencontre. Des historiens palestiniens rappellent de leur côté qu'il était contesté dans son propre camp. Ça aurait pu tourner autrement : en 1939, la Grande-Bretagne avait proposé un seul État indépendant à majorité arabe dans dix ans, avec une immigration juive limitée. La Shoah et la guerre ont rendu ce plan impossible.",
      questions: [
        { type: 'choix', q: "Qu'est-ce qu'un « mandat » de la Société des Nations ?", options: ["Un territoire gouverné par une puissance étrangère, en principe pour le préparer à l'indépendance", "Une élection", "Un traité de paix"], bonne: 0, expl: "La Palestine a été confiée à la Grande-Bretagne de 1920 à 1948." },
        { type: 'vf', q: "Le plan de partage de l'ONU en 1947 a été accepté par les dirigeants juifs et refusé par les dirigeants arabes.", vrai: true, expl: "Vrai. La guerre a commencé dès le lendemain du vote." },
        { type: 'choix', q: "Pourquoi l'immigration juive en Palestine augmente-t-elle fortement dans les années 1930 ?", options: ["À cause de la crise de 1929 aux États-Unis", "Parce que les juifs fuient les persécutions nazies et que d'autres pays ferment leurs portes", "Parce que les Britanniques l'encouragent sans limite"], bonne: 1, expl: "L'arrivée de Hitler au pouvoir en 1933 pousse des dizaines de milliers de juifs à chercher refuge." }
      ],
      devinette: { type: 'choix', q: "Devine : quel organisme sans cerveau, ni plante ni animal, sait trouver le chemin le plus court dans un labyrinthe ?", options: ["Une méduse", "Le blob", "Une éponge"], bonne: 1, expl: "Le blob, une seule cellule géante. C'est l'épisode spécial suivant." }
    }
  ]
});
