// Semaine 3 : la guerre de Sécession, à travers Robert Smalls.
// Robert, sa femme Hannah et sa mère Lydia ont vraiment existé.
window.SEMAINES = window.SEMAINES || [];
window.SEMAINES.push({
  id: 'smalls',
  titre: 'La guerre de Sécession',
  sousTitre: "Robert Smalls, l'esclave qui vola un navire de guerre et finit député",
  rappel: 'Qui est Robert Smalls ?',
  titreHistoire: 'Avec Robert',
  fil: "L'histoire de Robert",
  resumeFrise: "De l'esclavage au Congrès, puis la revanche du Sud, en un coup d'œil.",
  famille: "Robert, Hannah et Lydia ont vraiment existé. Leur histoire vient des archives, des journaux de l'époque et des biographies de Robert Smalls.",
  personnages: [
    { id: 'robert', nom: 'Robert', qui: 'le pilote', role: "Robert Smalls, né esclave en 1839 à Beaufort, en Caroline du Sud. Envoyé travailler sur le port de Charleston, il devient un as du pilotage des bateaux.", peau: '#7A4B2E', cheveux: '#1A120D', coupe: 'court', moustache: true, fond: '#8FD7B9' },
    { id: 'hannah', nom: 'Hannah', qui: 'sa femme', role: "Hannah Jones, esclave elle aussi, femme de chambre dans un hôtel de Charleston. Elle épouse Robert en 1856. Ils ont des enfants, qui appartiennent légalement au maître d'Hannah.", peau: '#6E4429', cheveux: '#20150F', coupe: 'chignon', fond: '#F6D27A' },
    { id: 'lydia', nom: 'Lydia', qui: 'sa mère', role: "Lydia Polite, la mère de Robert, esclave domestique chez les McKee, une famille de planteurs de Beaufort.", peau: '#5E3A24', cheveux: '#8F8780', coupe: 'chignon', fond: '#C9B8F2' }
  ],
  jours: [
    {
      titre: 'Né esclave',
      accroche: "Un enfant qui appartient à quelqu'un, et qui apprend vite à lire la mer.",
      video: null,
      persos: ['robert', 'lydia', 'hannah'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Robert_Smalls_-_Brady-Handy.jpg/960px-Robert_Smalls_-_Brady-Handy.jpg', legende: "Robert Smalls, photographié plus tard, quand il était député. Il est né esclave en 1839.", credit: 'Studio Mathew Brady, domaine public' },
      contexte: [
        "En 1860, les États-Unis comptent environ 4 millions d'esclaves, presque tous dans les États du Sud. Un esclave sur huit Américains, à peu près.",
        "Un esclave est une marchandise : on peut le vendre, le louer, le séparer de ses enfants. Lui apprendre à lire est interdit dans plusieurs États.",
        "Le Sud vit du coton, cultivé par des esclaves, et vendu aux usines textiles d'Angleterre et du Nord. Le Nord, lui, a aboli l'esclavage et s'industrialise.",
        "Dans les villes, beaucoup d'esclaves sont « loués » : ils travaillent pour un patron, mais leur salaire va presque entièrement à leur maître. Un peu comme si ton employeur versait ta paie à quelqu'un d'autre."
      ],
      histoire: [
        "Beaufort, Caroline du Sud, 1839. Robert naît dans une petite maison au fond du jardin des McKee, des planteurs. Sa mère, Lydia, y est esclave domestique. Qui est son père ? On ne sait pas : certains historiens pensent à son maître, Henry McKee, ou à un proche de la famille, mais aucun document ne le prouve.",
        "Selon les récits familiaux, Lydia, inquiète de voir son fils grandir à l'abri, demande qu'on l'envoie voir le travail des champs, pour qu'il comprenne ce qu'est l'esclavage. Il ne l'oubliera jamais.",
        "À 12 ans, on l'envoie à Charleston, le grand port voisin, où il est loué. Docker, voilier, puis matelot : il apprend par cœur les chenaux, les courants et les bancs de sable de la baie. En 1856, il épouse Hannah, femme de chambre et esclave elle aussi. Il économise pour acheter leur liberté : il faut 800 dollars, il en a 100."
      ],
      cartes: [
        { titre: 'Un être humain à vendre', texte: "L'esclave n'a aucun droit : ses enfants peuvent être vendus loin de lui du jour au lendemain. Robert sait que ses propres enfants appartiennent au maître d'Hannah.", visuel: 'chaine' },
        { titre: "L'empire du coton", texte: "Le coton du Sud habille l'Europe. C'est la première exportation des États-Unis, et elle repose entièrement sur le travail des esclaves.", visuel: 'balance' },
        { titre: "L'as de la baie", texte: "On n'a pas le droit d'appeler un Noir « pilote », alors on dit « homme de barre ». Mais personne ne connaît mieux que Robert les eaux de Charleston.", visuel: 'bateau' }
      ],
      frise: [
        { date: '1839', texte: "Naissance de Robert à Beaufort" },
        { date: 'Vers 1851', texte: "Il est envoyé travailler sur le port de Charleston" },
        { date: '1856', texte: "Il épouse Hannah" }
      ],
      retenir: "Au milieu du XIXe siècle, le Sud des États-Unis repose sur le travail de 4 millions d'esclaves. Robert Smalls est l'un d'eux.",
      questions: [
        { type: 'choix', q: "Que veut dire, pour un esclave, être « loué » en ville ?", options: ["Il est libre et paie un loyer", "Il travaille pour un patron, mais son salaire revient à son maître", "Il habite chez son patron gratuitement"], bonne: 1, expl: "Robert travaillait sur le port de Charleston, mais l'essentiel de sa paie allait à son maître." },
        { type: 'vf', q: "En 1860, le Sud des États-Unis comptait environ 4 millions d'esclaves.", vrai: true, expl: "Vrai. Presque tous dans les champs de coton, de tabac, de riz ou dans les maisons des planteurs." },
        { type: 'choix', q: "Pourquoi n'appelait-on pas Robert « pilote » ?", options: ["Il ne savait pas encore piloter", "Ce titre était refusé aux Noirs", "Il n'y avait pas de bateaux à Charleston"], bonne: 1, expl: "Même quand ils faisaient le travail, les Noirs n'avaient pas droit au titre. On disait « homme de barre »." }
      ],
      devinette: { type: 'choix', q: "Devine : combien d'États du Sud ont quitté les États-Unis pour former leur propre pays en 1860-1861 ?", options: ['3', '11', '25'], bonne: 1, expl: "Onze. Ils forment les « États confédérés d'Amérique ». C'est l'épisode suivant." }
    },
    {
      titre: 'Le pays se déchire',
      accroche: "Onze États quittent le pays. Les premiers coups de canon partent du port où travaille Robert.",
      video: null,
      persos: ['robert', 'hannah'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Bombardment_of_Fort_Sumter%2C_Charleston_Harbor.jpg/960px-Bombardment_of_Fort_Sumter%2C_Charleston_Harbor.jpg', legende: "Le bombardement de Fort Sumter, dans la baie de Charleston, en avril 1861 : le début de la guerre. Gravure de l'époque.", credit: 'Currier & Ives, domaine public' },
      contexte: [
        "En novembre 1860, Abraham Lincoln est élu président. Son parti veut empêcher l'esclavage de s'étendre aux nouveaux territoires de l'Ouest, sans l'abolir là où il existe déjà.",
        "Pour les planteurs du Sud, c'est le début de la fin. La Caroline du Sud fait sécession en décembre : elle déclare quitter les États-Unis. Dix autres États suivent et forment la Confédération.",
        "Pourquoi cette guerre ? Pendant un siècle, beaucoup de Sudistes ont dit : pour défendre les « droits des États » face à Washington. Les historiens d'aujourd'hui, comme James McPherson, répondent avec les textes de l'époque : les États du Sud écrivaient eux-mêmes qu'ils partaient pour défendre l'esclavage. Le vice-président confédéré l'appelait la « pierre angulaire » de son pays.",
        "Le Nord, lui, se bat d'abord pour garder le pays uni, pas pour libérer les esclaves. Ça viendra plus tard."
      ],
      histoire: [
        "Charleston, 12 avril 1861, avant l'aube. Les canons confédérés tirent sur Fort Sumter, un fort tenu par l'armée fédérale au milieu de la baie. Toute la ville monte sur les toits pour regarder. La guerre de Sécession commence.",
        "Robert, 22 ans, est loué comme homme de barre sur le Planter, un bateau à vapeur réquisitionné par l'armée confédérée. Il transporte des canons, des soldats, des munitions, et pose des mines dans la baie. Il connaît désormais tous les mots de passe et tous les signaux.",
        "Le soir, il retrouve Hannah et leurs enfants. Il voit passer au large les navires du Nord qui bloquent le port. Ils ne sont qu'à quelques kilomètres. Il commence à y penser sérieusement."
      ],
      cartes: [
        { titre: 'La sécession', texte: "Onze États quittent les États-Unis pour former la Confédération, avec son président et son drapeau. Pour Lincoln, c'est illégal : le pays ne se divise pas.", visuel: 'fracture' },
        { titre: "Le mythe de la « Cause perdue »", texte: "Après la défaite, des associations sudistes ont raconté une guerre noble pour la liberté des États, sans parler d'esclavage. Ce récit a dominé les manuels du Sud pendant des décennies.", visuel: 'livre' },
        { titre: 'Le blocus', texte: "La marine du Nord encercle les ports du Sud pour empêcher le coton de sortir et les armes d'entrer. Juste devant Charleston, ses navires sont visibles depuis le port.", visuel: 'bateau' }
      ],
      frise: [
        { date: 'Novembre 1860', texte: "Lincoln élu président" },
        { date: 'Décembre 1860', texte: "La Caroline du Sud quitte les États-Unis" },
        { date: '12 avril 1861', texte: "Bombardement de Fort Sumter, début de la guerre" }
      ],
      retenir: "La guerre de Sécession oppose le Nord au Sud esclavagiste. Les États du Sud ont eux-mêmes écrit qu'ils partaient pour défendre l'esclavage.",
      recul: "Le débat sur la cause de la guerre n'est pas qu'historique. Dans un sondage de 2011, près de la moitié des Américains disaient encore qu'elle portait surtout sur les droits des États, contre 38 % sur l'esclavage. Les historiens universitaires, eux, sont presque unanimes : sans l'esclavage, pas de sécession. Ceux qui défendent l'autre version, souvent des associations de descendants de Confédérés, s'appuient sur les discours d'après-guerre plutôt que sur les textes de 1860-1861.",
      questions: [
        { type: 'choix', q: "D'après les textes écrits par les États du Sud eux-mêmes, pourquoi ont-ils quitté les États-Unis ?", options: ["Pour ne plus payer d'impôts", "Pour défendre l'esclavage", "Pour rejoindre l'Angleterre"], bonne: 1, expl: "Leurs déclarations de sécession le disent noir sur blanc. Le récit des « droits des États » est venu surtout après la défaite." },
        { type: 'vf', q: "Au début de la guerre, Lincoln se battait d'abord pour libérer les esclaves.", vrai: false, expl: "Légende. Son but premier était de garder le pays uni. L'abolition est devenue un objectif de guerre en cours de route." },
        { type: 'choix', q: "Qu'est-ce que la « Cause perdue » ?", options: ["Un récit sudiste qui présente la guerre comme noble, sans parler d'esclavage", "Le surnom de l'armée du Nord", "Un traité de paix raté"], bonne: 0, expl: "Ce récit, diffusé par des associations d'anciens Confédérés, a longtemps dominé les manuels et les monuments du Sud." }
      ],
      devinette: { type: 'choix', q: "Devine : en 1862, comment Robert Smalls a-t-il quitté le Sud avec sa famille ?", options: ["À pied, par le chemin de fer clandestin", "En volant un navire de guerre confédéré", "Caché dans un chariot de coton"], bonne: 1, expl: "En volant le Planter, sous le nez des forts confédérés. C'est l'épisode suivant, le plus fou de la semaine." }
    },
    {
      titre: 'La nuit du Planter',
      accroche: "Trois heures du matin. Les officiers dorment à terre. Robert met le chapeau du capitaine.",
      video: null,
      persos: ['robert', 'hannah'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Gunboat_Planter.png/960px-Gunboat_Planter.png', legende: "Le Planter, le bateau à vapeur que Robert Smalls a emmené hors de Charleston en mai 1862. Gravure de l'époque.", credit: 'Harper\'s Weekly, domaine public' },
      contexte: [
        "Le port de Charleston est protégé par plusieurs forts armés de canons, dont Fort Sumter. Pour passer, chaque bateau doit faire le bon signal avec son sifflet.",
        "Les officiers blancs du Planter ont pris l'habitude de dormir en ville, en laissant l'équipage noir à bord. C'est interdit, mais ils le font quand même.",
        "Si Robert est pris, c'est la mort pour lui, et sans doute pour tous ceux qui l'accompagnent. Ils ont convenu de faire sauter le bateau plutôt que de se rendre.",
        "En face, les navires du Nord ont l'ordre de tirer sur tout bateau confédéré qui s'approche. Il faut donc aussi les convaincre de ne pas tirer."
      ],
      histoire: [
        "Charleston, nuit du 12 au 13 mai 1862. Vers 3 heures du matin, Robert et sept hommes d'équipage allument les chaudières du Planter. Ils passent prendre leurs familles cachées sur un autre quai : Hannah, les enfants, d'autres femmes. Seize personnes en tout.",
        "Robert met le chapeau de paille du capitaine et croise les bras, comme lui, pour que les sentinelles le reconnaissent de loin. Vers 4 h 30, il passe devant Fort Sumter et lance le bon coup de sifflet. Le fort laisse passer.",
        "Une fois hors de portée des canons, il fait amener le drapeau confédéré et hisser un drap blanc. Au lever du jour, un navire du Nord, l'Onward, s'apprête à tirer, puis voit le drap. « Je pensais que ce vieux bateau pourrait servir à l'oncle Abe », aurait dit Robert en le livrant."
      ],
      cartes: [
        { titre: "L'audace", texte: "Robert ne vole pas seulement sa liberté : il vole un navire armé, ses canons, et les codes secrets de la baie. Le tout sans un coup de feu.", visuel: 'bateau' },
        { titre: 'Le déguisement', texte: "Le chapeau, la posture, les bras croisés du capitaine : dans le noir, c'est tout ce que voient les sentinelles. Robert l'avait observé pendant des mois.", visuel: 'etoile' },
        { titre: 'Un héros au Nord', texte: "Les journaux du Nord racontent son exploit en une. Le Congrès vote une récompense : Robert reçoit 1 500 dollars, une fortune pour lui, même si le bateau a été sous-évalué.", visuel: 'tirelire' }
      ],
      frise: [
        { date: '13 mai 1862, 3 h', texte: "Robert prend le Planter" },
        { date: '13 mai, 4 h 30', texte: "Passage devant Fort Sumter" },
        { date: '13 mai, à l\'aube', texte: "Livraison du bateau à la marine du Nord" }
      ],
      retenir: "En mai 1862, Robert Smalls s'enfuit avec sa famille à bord d'un navire confédéré, en trompant tous les forts de Charleston. Il devient un héros dans le Nord.",
      questions: [
        { type: 'choix', q: "Comment Robert Smalls a-t-il trompé les sentinelles des forts ?", options: ["En se déguisant en capitaine et en faisant les bons signaux", "En payant les gardes", "En passant par un chenal secret sans être vu"], bonne: 0, expl: "Le chapeau du capitaine, sa posture, et les bons coups de sifflet : il connaissait tous les codes." },
        { type: 'vf', q: "Il n'y avait que des hommes à bord du Planter pendant la fuite.", vrai: false, expl: "Légende. Robert est allé chercher sa femme Hannah, leurs enfants et d'autres familles : seize personnes en tout." },
        { type: 'choix', q: "Comment Robert a-t-il évité de se faire couler par la marine du Nord ?", options: ["En hissant un drap blanc à la place du drapeau confédéré", "En tirant le premier", "En envoyant un message radio"], bonne: 0, expl: "Le drap blanc, au dernier moment, a convaincu l'Onward de ne pas tirer. La radio n'existait pas encore." }
      ],
      devinette: { type: 'choix', q: "Devine : pendant la guerre, combien de soldats noirs ont combattu dans l'armée du Nord ?", options: ['Environ 2 000', 'Environ 180 000', 'Aucun, c\'était interdit'], bonne: 1, expl: "Environ 180 000, à peu près un soldat du Nord sur dix. Et Robert y est pour quelque chose : c'est l'épisode suivant." }
    },
    {
      titre: 'Des soldats noirs',
      accroche: "Un ancien esclave entre dans le bureau du ministre de la Guerre. Il en ressort avec 5 000 soldats.",
      video: null,
      persos: ['robert'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Storming_Fort_Wagner_LCCN2012647346.jpg/960px-Storming_Fort_Wagner_LCCN2012647346.jpg', legende: "L'assaut du Fort Wagner, près de Charleston, en juillet 1863, par le 54e régiment du Massachusetts, composé de soldats noirs. Lithographie de 1890.", credit: 'Kurz & Allison, domaine public' },
      contexte: [
        "Au début de la guerre, le Nord refuse les soldats noirs : beaucoup de Blancs, même antiesclavagistes, pensent qu'ils ne sauraient pas se battre.",
        "L'exploit de Robert fait tomber un argument : voilà un ancien esclave plus courageux et plus compétent que bien des officiers.",
        "Le 1er janvier 1863, Lincoln signe la Proclamation d'émancipation : les esclaves des États rebelles sont déclarés libres, et les Noirs peuvent s'engager dans l'armée. Attention : elle ne libère pas ceux des États du Nord restés fidèles, comme le Kentucky. C'est d'abord une arme de guerre.",
        "Les soldats noirs sont d'abord moins payés que les Blancs : 10 dollars par mois au lieu de 13. Certains régiments refusent toute paie pendant des mois pour protester, jusqu'à obtenir l'égalité en 1864."
      ],
      histoire: [
        "Août 1862. Robert est reçu à Washington, d'abord par le ministre de la Guerre, Edwin Stanton, puis, selon plusieurs récits, par Lincoln lui-même. Il raconte sa fuite, et plaide pour que les Noirs aient le droit de se battre.",
        "Quelques jours plus tard, Stanton autorise l'armée à recruter jusqu'à 5 000 soldats noirs en Caroline du Sud. Robert fait le tour des églises pour encourager les hommes à s'engager.",
        "En avril 1863, il pilote un cuirassé du Nord lors d'une attaque contre Charleston. Le navire est touché par près de cent boulets et coule le lendemain. Robert survit. En juillet, tout près de là, les soldats noirs du 54e Massachusetts prouvent leur courage à l'assaut du Fort Wagner."
      ],
      cartes: [
        { titre: "L'émancipation", texte: "La proclamation de Lincoln transforme la guerre : le Nord ne se bat plus seulement pour l'unité du pays, mais aussi contre l'esclavage.", visuel: 'chaine' },
        { titre: 'Le droit de se battre', texte: "Porter l'uniforme, c'est aussi réclamer la citoyenneté : comment refuser le droit de vote à un homme qui a risqué sa vie pour le pays ?", visuel: 'etoile' },
        { titre: 'Le Fort Wagner', texte: "En juillet 1863, le 54e Massachusetts perd près de la moitié de ses hommes dans l'assaut. Une défaite, mais tout le Nord découvre leur courage. Le film Glory raconte cette histoire.", visuel: 'ruines' }
      ],
      frise: [
        { date: 'Août 1862', texte: "Robert plaide à Washington pour les soldats noirs" },
        { date: '1er janvier 1863', texte: "Proclamation d'émancipation" },
        { date: 'Avril 1863', texte: "Robert pilote un cuirassé contre Charleston" },
        { date: 'Juillet 1863', texte: "Assaut du Fort Wagner" }
      ],
      retenir: "Environ 180 000 soldats noirs ont combattu pour le Nord. L'exploit de Robert Smalls a aidé à convaincre Washington de les accepter.",
      questions: [
        { type: 'choix', q: "Que change la Proclamation d'émancipation de Lincoln ?", options: ["Elle abolit l'esclavage dans tout le pays", "Elle déclare libres les esclaves des États rebelles et ouvre l'armée aux Noirs", "Elle met fin à la guerre"], bonne: 1, expl: "C'est une mesure de guerre : elle vise les États en rébellion, pas ceux restés fidèles. L'abolition partout viendra en 1865." },
        { type: 'vf', q: "Les soldats noirs ont été payés autant que les Blancs dès le début.", vrai: false, expl: "Légende. 10 dollars par mois au lieu de 13, jusqu'à ce que leurs protestations obtiennent l'égalité en 1864." },
        { type: 'choix', q: "Quel rôle Robert Smalls a-t-il joué dans l'entrée des Noirs dans l'armée ?", options: ["Aucun, il était déjà rentré chez lui", "Il a plaidé leur cause à Washington, et 5 000 recrues ont été autorisées peu après", "Il a écrit la loi lui-même"], bonne: 1, expl: "Son exploit et son témoignage ont pesé dans la décision du ministre de la Guerre." }
      ],
      devinette: { type: 'vf', q: "Vrai ou faux : Robert Smalls a fini par racheter la maison où il était né esclave.", vrai: true, expl: "Vrai, dès 1863, lors d'une vente aux enchères pour impôts impayés. Et l'histoire de cette maison ne s'arrête pas là : c'est l'épisode suivant." }
    },
    {
      titre: 'Le capitaine Smalls',
      accroche: "Le capitaine se cache sous les tirs. Robert prend la barre, et le grade.",
      video: null,
      persos: ['robert', 'lydia', 'hannah'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/d/d7/Robert_Smalls_House_%28Beaufort%2C_South_Carolina%29.jpg', legende: "La maison des McKee à Beaufort, où Robert est né esclave. Il l'achète en 1863 et y vivra jusqu'à sa mort.", credit: 'Historic American Buildings Survey, domaine public' },
      contexte: [
        "En 1863, l'armée du Nord occupe déjà Beaufort et les îles voisines. Les planteurs ont fui, et leurs terres sont vendues pour impôts impayés.",
        "En juillet 1863, la bataille de Gettysburg, en Pennsylvanie, arrête la dernière grande invasion du Nord par l'armée du Sud. Le Sud ne s'en remettra pas.",
        "Même dans le Nord, la ségrégation existe : dans beaucoup de villes, les Noirs n'ont pas le droit de s'asseoir dans les tramways.",
        "En avril 1865, le Sud capitule. Cinq jours plus tard, Lincoln est assassiné dans un théâtre de Washington par un acteur sudiste. La guerre a fait entre 620 000 et 750 000 morts : plus que toutes les autres guerres américaines réunies jusqu'au Vietnam."
      ],
      histoire: [
        "Décembre 1863. Le Planter, de nouveau piloté par Robert pour le Nord, se retrouve sous un feu nourri. Le capitaine blanc, pris de panique, va se cacher dans la soute à charbon. Robert prend le commandement et ramène le bateau à l'abri. L'armée le nomme capitaine du Planter.",
        "En 1864, à Philadelphie, le capitaine Smalls se fait expulser d'un tramway parce qu'il est noir. L'affaire fait scandale et nourrit une campagne qui obtiendra, en 1867, la fin de la ségrégation dans les tramways de Pennsylvanie.",
        "À Beaufort, il rachète la maison des McKee, où il est né. Des années plus tard, la veuve de son ancien maître, âgée et perdue, revient frapper à la porte en croyant être encore chez elle. Robert l'accueille et la loge jusqu'à sa mort. Sa mère, Lydia, vit avec eux."
      ],
      cartes: [
        { titre: 'Capitaine', texte: "Robert devient l'un des tout premiers capitaines noirs d'un navire au service des États-Unis. L'ancien « homme de barre » commande enfin.", visuel: 'bateau' },
        { titre: 'Le tramway de Philadelphie', texte: "Un héros de guerre jeté d'un tramway : l'affaire montre que le racisme n'est pas qu'au Sud. Elle aide à changer la loi en Pennsylvanie.", visuel: 'ticket' },
        { titre: 'La maison', texte: "Né dans la cabane du jardin, propriétaire de la grande maison : et il y accueille la veuve de son ancien maître. Une revanche sans vengeance.", visuel: 'palais' }
      ],
      frise: [
        { date: 'Juillet 1863', texte: "Bataille de Gettysburg" },
        { date: 'Décembre 1863', texte: "Robert devient capitaine du Planter" },
        { date: 'Avril 1865', texte: "Le Sud capitule, Lincoln est assassiné" }
      ],
      retenir: "En 1865, le Nord gagne la guerre et l'esclavage est aboli. Robert Smalls, ancien esclave, est devenu capitaine et propriétaire de la maison de son ancien maître.",
      recul: "Le nombre de morts de la guerre est lui-même discuté. Pendant plus d'un siècle, on a retenu 620 000, un chiffre calculé par deux vétérans à la fin du XIXe siècle. En 2011, le démographe J. David Hacker, en comparant les recensements, l'a remonté à environ 750 000. Beaucoup d'historiens ont adopté son estimation, d'autres la jugent trop incertaine. Dans les deux cas, c'est la guerre la plus meurtrière de l'histoire des États-Unis.",
      questions: [
        { type: 'choix', q: "Comment Robert Smalls devient-il capitaine du Planter ?", options: ["Il prend le commandement quand le capitaine blanc se cache sous les tirs", "Il l'achète", "Il est élu par l'équipage"], bonne: 0, expl: "Le capitaine s'est caché dans la soute à charbon ; Robert a sauvé le bateau. L'armée lui a confié le commandement." },
        { type: 'vf', q: "Robert a accueilli chez lui la veuve de son ancien maître.", vrai: true, expl: "Vrai. Âgée et désorientée, elle croyait être encore chez elle. Il l'a logée jusqu'à sa mort." },
        { type: 'choix', q: "Que montre l'histoire du tramway de Philadelphie ?", options: ["Que le Nord était totalement égalitaire", "Que la ségrégation existait aussi dans le Nord", "Que les tramways étaient interdits aux soldats"], bonne: 1, expl: "Même un héros de guerre pouvait être expulsé à cause de sa couleur. L'affaire a aidé à changer la loi en Pennsylvanie." }
      ],
      devinette: { type: 'choix', q: "Devine : dans les années qui suivent la guerre, environ combien de Noirs sont élus à un poste public dans le Sud ?", options: ['Une dizaine', 'Environ 2 000', 'Aucun'], bonne: 1, expl: "Environ 2 000 : maires, juges, députés, et même deux sénateurs à Washington. Robert sera l'un d'eux. C'est l'épisode suivant." }
    },
    {
      titre: 'Député',
      accroche: "L'ancien esclave siège au Congrès. Il veut une chose avant tout : l'école pour tous.",
      video: null,
      persos: ['robert', 'hannah'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/First_Colored_Senator_and_Representatives.jpg/960px-First_Colored_Senator_and_Representatives.jpg', legende: "Les premiers élus noirs du Congrès américain, au début des années 1870. Robert Smalls les rejoindra en 1875.", credit: 'Currier & Ives, domaine public' },
      contexte: [
        "Après la guerre commence la « Reconstruction » : le Nord occupe le Sud avec son armée et impose de nouvelles règles.",
        "Trois amendements changent la Constitution : le 13e abolit l'esclavage (1865), le 14e fait des anciens esclaves des citoyens égaux devant la loi (1868), le 15e donne le droit de vote aux hommes noirs (1870).",
        "Une promesse est trahie : le général Sherman avait distribué aux affranchis des terres confisquées, « quarante acres et une mule » par famille. Le nouveau président, Andrew Johnson, sudiste, les rend presque toutes aux anciens planteurs.",
        "Dès 1866, le Ku Klux Klan terrorise les Noirs qui votent et les Blancs qui les soutiennent : menaces, incendies, meurtres."
      ],
      histoire: [
        "1868. Robert participe à l'assemblée qui écrit la nouvelle constitution de la Caroline du Sud. Il défend une idée qui lui tient à cœur : l'école publique gratuite pour tous les enfants, noirs et blancs. Lui-même a appris à lire tard, en partie avec Hannah et des professeurs particuliers.",
        "Il est élu à l'assemblée de l'État, puis au Sénat de l'État, puis à Washington, où il siège au Congrès à partir de 1875, cinq mandats en tout. Il s'y bat contre la ségrégation dans l'armée et pour protéger le vote des Noirs.",
        "En 1877, ses adversaires le font condamner pour corruption. Il est vite gracié, dans le cadre d'un arrangement politique. Les historiens jugent généralement l'accusation montée de toutes pièces : les preuves reposaient sur un seul témoin, lui-même accusé de fraude. Mais l'époque change : cette même année, l'armée du Nord quitte le Sud."
      ],
      cartes: [
        { titre: 'La Reconstruction', texte: "Pendant une douzaine d'années, d'anciens esclaves votent, siègent, font des lois. Une révolution que beaucoup de Blancs du Sud ne pardonneront pas.", visuel: 'urne' },
        { titre: "L'école pour tous", texte: "La Caroline du Sud crée l'école publique gratuite grâce à des élus comme Robert. Une idée qui profitera aussi aux enfants blancs pauvres.", visuel: 'livre' },
        { titre: "La terreur du Klan", texte: "Le Ku Klux Klan utilise la violence pour empêcher les Noirs de voter. Le gouvernement fédéral le combat un temps, puis abandonne.", visuel: 'silence' }
      ],
      frise: [
        { date: '1865', texte: "13e amendement : fin de l'esclavage" },
        { date: '1868', texte: "Robert aide à écrire la constitution de son État" },
        { date: '1875', texte: "Robert entre au Congrès" },
        { date: '1877', texte: "L'armée du Nord quitte le Sud" }
      ],
      retenir: "Après la guerre, pendant la Reconstruction, d'anciens esclaves comme Robert Smalls sont élus jusqu'au Congrès. Cette parenthèse se referme en 1877.",
      questions: [
        { type: 'choix', q: "Quelle mesure Robert Smalls défend-il en priorité en 1868 ?", options: ["La baisse des impôts", "L'école publique gratuite pour tous les enfants", "La vente des plantations"], bonne: 1, expl: "Il savait ce que valait l'instruction, lui à qui on avait interdit d'apprendre à lire." },
        { type: 'vf', q: "La promesse de « quarante acres et une mule » a été tenue pour la plupart des anciens esclaves.", vrai: false, expl: "Légende. Le président Johnson a rendu presque toutes ces terres aux anciens planteurs. Les affranchis sont restés sans terre, souvent obligés de travailler pour leurs anciens maîtres." },
        { type: 'choix', q: "Pourquoi les historiens doutent-ils de la condamnation de Robert pour corruption ?", options: ["Elle reposait sur un seul témoin peu fiable, dans un contexte de revanche politique", "Il a avoué puis s'est rétracté", "Le procès a eu lieu en son absence"], bonne: 0, expl: "Un seul témoin, lui-même accusé de fraude, et un procès mené par ses adversaires politiques. Il a été gracié rapidement." }
      ],
      devinette: { type: 'choix', q: "Devine : d'où vient l'expression « Jim Crow », qui désigne les lois de ségrégation du Sud ?", options: ["D'un juge célèbre", "D'un personnage de spectacle qui se moquait des Noirs", "D'une ville du Mississippi"], bonne: 1, expl: "D'un personnage de spectacle des années 1830, joué par un Blanc grimé en noir pour ridiculiser les Noirs. Le nom est resté pour toutes les lois de ségrégation. C'est l'épisode suivant." }
    },
    {
      titre: 'La revanche du Sud',
      accroche: "1895 : Robert se lève une dernière fois pour défendre le droit de vote. Il sait qu'il va perdre.",
      video: null,
      persos: ['robert'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/e/e3/%E2%80%9CCOLORED_WAITING_ROOM%E2%80%9D_and_%E2%80%9CHITLER%E2%80%99S_LOVE_LIFE_REVEALED%E2%80%9D_-_Jim_Crow_in_Durham%2C_North_Carolina_%28cropped%29.jpg', legende: "« Salle d'attente pour gens de couleur » : une gare routière en Caroline du Nord, en 1940. La ségrégation durera jusqu'aux années 1960.", credit: 'Jack Delano, domaine public' },
      contexte: [
        "Une fois l'armée du Nord partie, les Blancs du Sud reprennent le pouvoir. Ils s'appellent eux-mêmes les « Rédempteurs ».",
        "Pour empêcher les Noirs de voter sans l'écrire noir sur blanc, ils inventent des obstacles : un impôt à payer pour voter, ou un test de lecture que l'employé du bureau de vote fait réussir aux Blancs et rater aux Noirs.",
        "Ce sont les lois « Jim Crow » : écoles, trains, hôpitaux, cimetières séparés. En 1896, la Cour suprême les déclare légales : « séparés mais égaux ». En réalité, jamais égaux.",
        "Entre la fin de la Reconstruction et 1950, plus de 4 000 Noirs sont lynchés dans le Sud, souvent devant une foule."
      ],
      histoire: [
        "1895, Columbia, la capitale de la Caroline du Sud. Une assemblée réécrit la constitution de l'État pour priver les Noirs du droit de vote. Sur 160 délégués, ils ne sont que six Noirs. Robert, 56 ans, en fait partie.",
        "Il prend la parole et rappelle tout ce que les siens ont accompli. Sa phrase reste célèbre : « Tout ce qu'il leur faut, c'est une chance égale dans le combat de la vie. » La constitution passe quand même. En quelques années, presque plus aucun Noir ne vote dans l'État.",
        "Robert meurt en 1915 à Beaufort, dans la maison de son enfance. Pendant des décennies, les manuels l'oublient, comme presque toute la Reconstruction. Il faudra attendre les années 1960 et le mouvement des droits civiques pour que les Noirs du Sud retrouvent le droit de vote que Robert avait connu en 1868."
      ],
      cartes: [
        { titre: 'Le vote volé', texte: "Impôt pour voter, test de lecture truqué, intimidation : le droit de vote existe sur le papier, mais presque plus personne ne peut l'exercer.", visuel: 'cadenas' },
        { titre: 'Jim Crow', texte: "Un pays séparé en deux : fontaines, bus, écoles, toilettes. Il durera jusqu'aux lois sur les droits civiques de 1964 et 1965.", visuel: 'fracture' },
        { titre: "L'oubli", texte: "Pendant des décennies, on a enseigné que la Reconstruction était un chaos d'élus noirs incapables. Les historiens ont démonté ce récit. Robert Smalls en est le meilleur contre-exemple.", visuel: 'bougie' }
      ],
      frise: [
        { date: '1895', texte: "La Caroline du Sud prive les Noirs du droit de vote" },
        { date: '1896', texte: "La Cour suprême autorise la ségrégation" },
        { date: '1915', texte: "Mort de Robert Smalls" },
        { date: '1965', texte: "Loi sur le droit de vote" }
      ],
      retenir: "Après la Reconstruction, le Sud a rétabli la domination blanche avec les lois Jim Crow. Il faudra près d'un siècle pour que les Noirs retrouvent leurs droits.",
      recul: "Le regard sur la Reconstruction a complètement changé. Au début du XXe siècle, une école d'historiens, autour de William Dunning à l'université Columbia, la décrivait comme une période de corruption et d'incompétence des élus noirs. Ce récit a servi à justifier la ségrégation, et le film Naissance d'une nation l'a popularisé en 1915. Dès 1935, l'historien noir W. E. B. Du Bois le contestait. Aujourd'hui, avec des historiens comme Eric Foner, le consensus parle d'une « révolution inachevée » : une vraie démocratie multiraciale, écrasée par la violence et abandonnée par le Nord. Ça aurait pu tourner autrement : si les anciens esclaves avaient reçu des terres, ou si l'armée était restée plus longtemps, beaucoup pensent que l'histoire du Sud aurait été différente.",
      questions: [
        { type: 'choix', q: "Comment le Sud a-t-il empêché les Noirs de voter sans l'écrire dans la loi ?", options: ["Avec un impôt pour voter et des tests de lecture truqués", "En supprimant toutes les élections", "En déplaçant les bureaux de vote dans le Nord"], bonne: 0, expl: "Officiellement, la loi ne parlait pas de couleur. En pratique, ces obstacles écartaient presque tous les Noirs, et souvent les Blancs pauvres aussi." },
        { type: 'vf', q: "Selon la Cour suprême de 1896, la ségrégation était légale si les services étaient « séparés mais égaux ».", vrai: true, expl: "Vrai. Dans les faits, les écoles et services pour Noirs étaient presque toujours bien moins dotés. Cette décision a été renversée en 1954." },
        { type: 'choix', q: "Comment a longtemps été présentée la Reconstruction dans les manuels ?", options: ["Comme un âge d'or", "Comme un chaos d'élus noirs incompétents, un récit démonté depuis", "On n'en parlait pas du tout"], bonne: 1, expl: "Ce récit de l'« école Dunning » a servi la ségrégation. Les historiens d'aujourd'hui y voient au contraire une démocratie naissante, détruite par la violence." }
      ],
      devinette: { type: 'choix', q: "Devine : quel honneur la marine américaine a-t-elle rendu à Robert Smalls en 2023 ?", options: ["Un navire de guerre porte désormais son nom", "Une statue devant le Pentagone", "Un timbre de collection"], bonne: 0, expl: "Un croiseur qui portait le nom d'une victoire confédérée, Chancellorsville, a été rebaptisé USS Robert Smalls." }
    }
  ]
});
