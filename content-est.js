// Semaine 2 : le front de l'Est, à travers Vassili Grossman.
// Vassili, sa mère et sa femme ont vraiment existé ; leur histoire vient de ses carnets, articles et lettres.
window.SEMAINES = window.SEMAINES || [];
window.SEMAINES.push({
  id: 'est',
  titre: "Le front de l'Est",
  sousTitre: "1941-1945, la guerre que l'Occident a oubliée, racontée par le reporter qui a tout vu",
  rappel: 'Qui est Vassili Grossman ?',
  titreHistoire: 'Avec Vassili',
  fil: "L'histoire de Vassili",
  resumeFrise: "De l'invasion de 1941 au roman confisqué, en un coup d'œil.",
  famille: "Vassili, sa mère et sa femme ont vraiment existé. Ce qu'ils vivent ici vient de ses carnets, de ses articles et de ses lettres.",
  personnages: [
    { id: 'vassili', nom: 'Vassili', qui: 'le reporter', role: "Vassili Grossman, écrivain soviétique né en 1905 en Ukraine, dans une famille juive. Myope et pas du tout sportif, il passe pourtant toute la guerre au front comme reporter du journal de l'armée.", peau: '#E8C1A0', cheveux: '#2A1C15', coupe: 'court', lunettes: true, fond: '#9EC5F0' },
    { id: 'ekaterina', nom: 'Ekaterina', qui: 'sa mère', role: "La mère de Vassili. Elle enseigne le français à Berditchev, une ville d'Ukraine où vit une grande communauté juive. Elle y habite seule quand la guerre éclate.", peau: '#EBC6A8', cheveux: '#9A948E', coupe: 'chignon', fond: '#F6D27A' },
    { id: 'olga', nom: 'Olga', qui: 'sa femme', role: "La femme de Vassili. Ils vivent à Moscou, dans un appartement trop petit, un détail qui comptera beaucoup.", peau: '#F0CDB0', cheveux: '#6B4A2E', coupe: 'long', fond: '#F5A38C' }
  ],
  jours: [
    {
      titre: 'Le 22 juin 1941',
      accroche: "Trois millions de soldats allemands franchissent la frontière. Un écrivain myope veut s'engager.",
      video: null,
      persos: ['vassili', 'olga', 'ekaterina'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/8/8c/Grossman_V.S.jpg', legende: "Vassili Grossman avant la guerre. Ingénieur chimiste devenu écrivain, il a 35 ans en 1941.", credit: 'Auteur inconnu, domaine public' },
      contexte: [
        "En 1939, Hitler et Staline ont signé un pacte : ils promettent de ne pas s'attaquer et se partagent la Pologne. Staline croit avoir gagné du temps.",
        "Le 22 juin 1941 à l'aube, Hitler rompt le pacte et envahit l'URSS sur un front de près de 3 000 km, de la mer Baltique à la mer Noire. C'est l'opération Barbarossa, la plus grande invasion de l'histoire.",
        "Staline avait reçu des dizaines d'avertissements, y compris de ses propres espions. Il n'y a pas cru. Et dans les années d'avant, il avait fait fusiller ou emprisonner des milliers d'officiers qu'il soupçonnait : l'armée est désorganisée.",
        "Pour te donner l'échelle : l'URSS de 1941 compte près de cinq fois plus d'habitants que la France, sur un territoire quarante fois plus grand."
      ],
      histoire: [
        "Moscou, 22 juin 1941, midi. À la radio, le ministre Molotov annonce l'invasion. Vassili Grossman, écrivain reconnu de 35 ans, file se porter volontaire. On le refuse : trop myope, pas assez en forme.",
        "Il insiste tant qu'en août, L'Étoile rouge, le journal de l'armée, l'embauche comme reporter. Il part au front dans un uniforme mal ajusté, avec un pistolet dont il ne sait pas se servir, et des carnets qu'il remplira pendant quatre ans.",
        "Sa mère, Ekaterina, professeure de français, vit seule à Berditchev, en Ukraine, sur la route des chars allemands. Vassili voulait la faire venir à Moscou, mais Olga, sa femme, trouvait l'appartement trop petit. Il a hésité. La ville tombe le 7 juillet."
      ],
      cartes: [
        { titre: 'Un pacte trahi', texte: "Hitler et Staline s'étaient entendus en 1939. Le 22 juin, Hitler attaque son partenaire. Staline, sonné, attend onze jours avant de parler à la radio.", visuel: 'fracture' },
        { titre: 'La débâcle', texte: "En six mois, l'Armée rouge perd plus de trois millions de soldats faits prisonniers. La plupart mourront de faim et de froid dans les camps allemands.", visuel: 'chute' },
        { titre: 'Le reporter', texte: "Grossman ne raconte pas les généraux. Il raconte les simples soldats, les paysannes, les réfugiés sur les routes. Les lecteurs se reconnaissent et l'adorent.", visuel: 'carnet' }
      ],
      frise: [
        { date: '1939', texte: "Pacte entre Hitler et Staline" },
        { date: '22 juin 1941', texte: "L'Allemagne envahit l'URSS" },
        { date: 'Août 1941', texte: "Grossman devient reporter de L'Étoile rouge" }
      ],
      retenir: "Le 22 juin 1941, l'Allemagne envahit l'URSS. C'est sur ce front de l'Est que va se jouer l'essentiel de la guerre contre Hitler.",
      questions: [
        { type: 'choix', q: "Qui a rompu le pacte signé en 1939 entre Hitler et Staline ?", options: ["Staline, en attaquant l'Allemagne", "Hitler, en envahissant l'URSS", "La France, en déclarant la guerre"], bonne: 1, expl: "Hitler. Staline avait reçu des avertissements, mais il refusait d'y croire." },
        { type: 'vf', q: "Vassili Grossman était un soldat d'élite avant de devenir reporter.", vrai: false, expl: "Légende. Myope et peu sportif, il a été refusé par l'armée. C'est comme journaliste qu'il a passé presque toute la guerre au front." },
        { type: 'choix', q: "Pourquoi l'Armée rouge s'effondre-t-elle au début de l'invasion ?", options: ["Elle n'avait aucun char", "Staline n'avait pas cru à l'attaque et avait fait éliminer beaucoup d'officiers", "Les soldats refusaient de se battre"], bonne: 1, expl: "Surprise totale et commandement désorganisé par les purges de Staline : en quelques mois, des armées entières sont encerclées." }
      ],
      devinette: { type: 'choix', q: "Devine : avant la guerre, Berditchev, la ville de la mère de Vassili, était surtout connue pour…", options: ["Sa grande communauté juive", "Ses mines de charbon", "Son port sur la mer Noire"], bonne: 0, expl: "Plus de la moitié des habitants étaient juifs et on parlait yiddish dans les rues. On la surnommait « la Jérusalem de Volhynie ». C'est l'épisode suivant." }
    },
    {
      titre: 'La mère de Vassili',
      accroche: "À Berditchev, les nazis n'ont pas besoin de camps. Ils ont des fusils et des fossés.",
      video: null,
      persos: ['ekaterina', 'vassili', 'olga'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/18-104-0035_Berdychiv_Monastery_RB.jpg/960px-18-104-0035_Berdychiv_Monastery_RB.jpg', legende: "Berditchev, en Ukraine, aujourd'hui. Avant la guerre, c'était l'une des villes les plus juives d'Europe.", credit: 'Rbrechko, CC BY-SA 4.0' },
      contexte: [
        "Derrière l'armée allemande avancent des unités spéciales de la SS, les Einsatzgruppen. Leur mission : tuer les Juifs, les communistes et les Roms des territoires conquis.",
        "À l'Est, on ne déporte pas encore vers des camps : on rassemble les gens à la sortie de la ville et on les fusille au bord de fosses. Les historiens appellent ça la « Shoah par balles ». Un prêtre français, le père Patrick Desbois, a passé des années à retrouver ces fosses oubliées.",
        "Entre un million et demi et deux millions de Juifs ont été tués ainsi en URSS occupée, souvent avec l'aide de policiers recrutés sur place.",
        "Pour donner l'échelle : c'est à peu près toute la population de Paris aujourd'hui, tuée village après village."
      ],
      histoire: [
        "Berditchev, juillet 1941. Ekaterina, la mère de Vassili, presque 70 ans, n'a pas pu fuir. Avec les autres Juifs de la ville, elle est enfermée dans le vieux quartier, transformé en ghetto.",
        "Le 15 septembre 1941, les SS et des policiers emmènent des milliers de personnes près de l'aérodrome de la ville. Elles sont fusillées au bord de fosses, en une seule journée. Ekaterina est parmi elles.",
        "Vassili ne l'apprendra qu'en 1944, en arrivant dans la ville libérée. Il ne s'en remettra jamais et se reprochera d'avoir écouté Olga, sa femme, à propos de l'appartement. Vingt ans plus tard, il écrit encore à sa mère des lettres qu'on retrouvera après sa mort : « Je suis toi, ma chère maman, et tant que je vis, tu vis aussi. »"
      ],
      cartes: [
        { titre: 'La Shoah par balles', texte: "Avant les chambres à gaz, il y a eu les fusillades. Pas besoin de trains ni de camps : des fusils, des fosses, et des voisins qui voient tout.", visuel: 'bougie' },
        { titre: 'Une ville vidée', texte: "Berditchev comptait des dizaines de milliers de Juifs. En 1944, il n'en reste presque aucun. Le yiddish a disparu de ses rues.", visuel: 'ruines' },
        { titre: 'Les lettres à sa mère', texte: "Grossman écrit à sa mère morte en 1950 et en 1961. Il donnera son histoire à un personnage de son grand roman, comme on le verra à la fin de la semaine.", visuel: 'lettre' }
      ],
      frise: [
        { date: 'Juillet 1941', texte: "Berditchev occupée, les Juifs enfermés dans un ghetto" },
        { date: '15 septembre 1941', texte: "Massacre près de l'aérodrome" },
        { date: 'Janvier 1944', texte: "Vassili entre dans la ville libérée" }
      ],
      retenir: "À l'Est, la Shoah a commencé par des fusillades de masse, ville après ville. La mère de Grossman en a été victime.",
      questions: [
        { type: 'choix', q: "Qu'appelle-t-on la « Shoah par balles » ?", options: ["Les combats de rue à Berlin", "Les fusillades de masse de Juifs en Europe de l'Est", "Les bombardements de villes allemandes"], bonne: 1, expl: "Avant les camps d'extermination, plus d'un million et demi de Juifs ont été fusillés au bord de fosses, surtout en Ukraine, en Biélorussie et dans les pays baltes." },
        { type: 'vf', q: "Grossman a appris la mort de sa mère presque tout de suite, par une lettre.", vrai: false, expl: "Légende. Il ne l'a apprise qu'en 1944, en arrivant à Berditchev avec l'Armée rouge, plus de deux ans après." },
        { type: 'choix', q: "Qui menait ces tueries derrière le front ?", options: ["Des unités spéciales de la SS, aidées de policiers locaux", "L'armée italienne", "Des bandits sans lien avec les nazis"], bonne: 0, expl: "Les Einsatzgruppen de la SS, avec des bataillons de police allemands et souvent des auxiliaires recrutés sur place." }
      ],
      devinette: { type: 'choix', q: "Devine : en 1941, combien de grandes usines les Soviétiques ont-ils démontées et emportées en train loin du front ?", options: ['Une cinquantaine', 'Environ 150', 'Plus de 1 500'], bonne: 2, expl: "Plus de 1 500, démontées pièce par pièce et remontées dans l'Oural et en Sibérie, parfois en quelques semaines. C'est l'épisode suivant." }
    },
    {
      titre: 'Le pays déménage',
      accroche: "Des usines entières partent en train vers l'est. Des adolescentes y fabriquent des obus douze heures par jour.",
      video: null,
      persos: ['vassili', 'olga'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Moscow_womens_on_ammunition_factory.jpg/960px-Moscow_womens_on_ammunition_factory.jpg', legende: "Ouvrières d'une usine d'obus à Moscou, novembre 1941. L'affiche dit : « Défenseurs de Moscou, tout le peuple soviétique est avec vous ! »", credit: 'Sergueï Strounnikov, CC BY 4.0' },
      contexte: [
        "À l'été 1941, les Allemands avancent si vite qu'ils menacent les grandes régions industrielles d'Ukraine et de Moscou. Si les usines tombent, l'URSS n'a plus d'armes.",
        "Alors on démonte tout : machines, fours, ouvriers et leurs familles montent dans des trains vers l'Oural, la Volga, la Sibérie. Plus de 1 500 grandes usines et plus de dix millions de personnes partent ainsi.",
        "Les usines redémarrent parfois en plein air, dans la neige, avant même d'avoir un toit. Les hommes sont au front : ce sont surtout des femmes et des adolescents qui y travaillent, souvent 12 heures par jour, sans jour de repos. Arriver en retard peut mener en prison.",
        "Pour imaginer : c'est comme si on démontait les usines Renault de Boulogne pour les remonter à l'autre bout de l'Europe, en plein hiver, en quelques semaines."
      ],
      histoire: [
        "Octobre 1941. Les Allemands sont à une centaine de kilomètres de Moscou, et la panique gagne la ville. Olga, la femme de Vassili, est évacuée à Tchistopol, sur la Volga, avec d'autres familles d'écrivains.",
        "Vassili, lui, écrit entre deux reportages un roman sur la retraite de l'armée, Le peuple est immortel. Il paraît en épisodes dans L'Étoile rouge en 1942 : les soldats se passent le journal de main en main.",
        "Pendant ce temps, dans l'Oural, la ville de Tcheliabinsk regroupe tant d'usines évacuées qu'on la surnomme « Tankograd », la ville des chars. Les chars qui gagneront les batailles suivantes sortent de là."
      ],
      cartes: [
        { titre: 'Une usine dans un train', texte: "Machines, ouvriers, familles : tout part vers l'est. Certaines usines fabriquent à nouveau des armes quelques semaines après leur arrivée.", visuel: 'train' },
        { titre: "L'arrière, c'est la guerre aussi", texte: "Femmes et adolescents remplacent les hommes. On mange peu, on dort peu, et toute absence est punie. Sans eux, pas de victoire.", visuel: 'usine' },
        { titre: "L'aide américaine", texte: "Les États-Unis envoient des centaines de milliers de camions, des avions, du métal et des conserves : c'est le « prêt-bail ». Après la guerre, l'URSS n'en parlera presque plus.", visuel: 'camion' }
      ],
      frise: [
        { date: 'Été 1941', texte: "Les usines partent en train vers l'est" },
        { date: 'Octobre 1941', texte: "Panique à Moscou, une partie du gouvernement quitte la ville" },
        { date: 'Décembre 1941', texte: "Contre-attaque devant Moscou, les Allemands reculent" }
      ],
      retenir: "L'URSS a tenu en déplaçant son industrie loin du front et en mettant tout le pays au travail, femmes et adolescents compris.",
      questions: [
        { type: 'choix', q: "Pourquoi les Soviétiques déménagent-ils leurs usines en 1941 ?", options: ['Pour les moderniser', "Pour qu'elles ne tombent pas aux mains des Allemands", 'Pour les vendre aux États-Unis'], bonne: 1, expl: "Les Allemands avançaient si vite que les régions industrielles allaient tomber. Les usines remontées dans l'Oural ont fabriqué les armes des victoires suivantes." },
        { type: 'vf', q: "Une ville de l'Oural était surnommée « Tankograd », la ville des chars.", vrai: true, expl: "Vrai, c'est Tcheliabinsk. Plusieurs usines évacuées y ont été regroupées pour fabriquer des chars, dont le célèbre T-34." },
        { type: 'choix', q: "Qu'est-ce que le « prêt-bail » ?", options: ['Un impôt de guerre soviétique', "L'aide en matériel envoyée par les États-Unis", 'Un échange de prisonniers'], bonne: 1, expl: "Camions, avions, nourriture : une aide importante, longtemps passée sous silence en URSS, alors qu'à l'Ouest on oubliera plutôt l'effort soviétique." }
      ],
      devinette: { type: 'choix', q: "Devine : avant de porter le nom de Staline, comment s'appelait la ville de Stalingrad ?", options: ['Tsaritsyne', 'Leningrad', 'Smolensk'], bonne: 0, expl: "Tsaritsyne. Elle devient Stalingrad en 1925, puis Volgograd en 1961, quand on efface Staline. Leningrad, c'était Saint-Pétersbourg." }
    },
    {
      titre: 'Stalingrad',
      accroche: "Une ville en ruines, un fleuve dans le dos, et un reporter qui note tout.",
      video: null,
      persos: ['vassili'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/RIAN_archive_137429_Stalingrad_soldiers_during_short_lull.jpg/960px-RIAN_archive_137429_Stalingrad_soldiers_during_short_lull.jpg', legende: "Soldats soviétiques pendant une accalmie à Stalingrad, début 1943. Au fond, la ville détruite.", credit: 'Gueorgui Zelma, RIA Novosti, CC BY-SA 3.0' },
      contexte: [
        "Été 1942 : Hitler veut le pétrole du Caucase. Pour protéger son armée, il doit prendre Stalingrad, grande ville d'usines sur la Volga. Et elle porte le nom de Staline : aucun des deux ne veut perdre la face.",
        "Fin août, un énorme bombardement tue des milliers de civils et réduit la ville en ruines. Les Soviétiques ne tiennent plus qu'une bande de quelques centaines de mètres le long du fleuve, avec la Volga, large de plus d'un kilomètre, dans le dos.",
        "On se bat immeuble par immeuble, étage par étage. Les Allemands appellent ça la « guerre des rats ». Beaucoup de soldats envoyés en renfort ne survivent que quelques jours.",
        "En novembre, l'Armée rouge encercle les quelque 300 000 soldats allemands et alliés. Le 2 février 1943, les survivants se rendent : environ 90 000 prisonniers."
      ],
      histoire: [
        "Septembre 1942. Vassili traverse la Volga de nuit, sur une barge, sous les obus. Il va passer l'automne à Stalingrad, au plus près des combats, souvent à quelques dizaines de mètres des Allemands.",
        "Il passe des heures avec les tireurs d'élite, les sapeurs, les artilleurs. Il note leurs mots, leurs blagues, leur peur. Ses articles sonnent si juste que les soldats les découpent et les gardent sur eux.",
        "En janvier 1943, juste avant la victoire, le journal l'envoie ailleurs et confie la fin de l'histoire à un autre reporter, mieux vu du pouvoir. Vassili est furieux. C'est pourtant lui qui a vécu le plus dur."
      ],
      cartes: [
        { titre: 'La guerre des rats', texte: "Pas de grande bataille en rase campagne : on se dispute une cage d'escalier, une usine, un silo à grains, pendant des semaines.", visuel: 'ruines' },
        { titre: '« Pas un pas en arrière ! »', texte: "En juillet 1942, Staline interdit toute retraite. Des unités sont placées derrière le front pour arrêter, et parfois abattre, ceux qui fuient.", visuel: 'cadenas' },
        { titre: 'Le tournant', texte: "Pour la première fois, une armée allemande entière est détruite. Après Stalingrad, l'Allemagne ne fera presque plus que reculer à l'Est.", visuel: 'etoile' }
      ],
      frise: [
        { date: 'Juillet 1942', texte: "Ordre de Staline : « Pas un pas en arrière ! »" },
        { date: 'Août 1942', texte: "Bombardement géant de Stalingrad" },
        { date: 'Novembre 1942', texte: "L'Armée rouge encercle les Allemands" },
        { date: 'Février 1943', texte: "Capitulation allemande" }
      ],
      retenir: "Stalingrad est le grand tournant de la guerre en Europe : après cette défaite, l'armée allemande ne fait presque plus que reculer.",
      recul: "Les historiens rappellent que la victoire ne tient pas qu'au courage. Hitler a interdit à son armée encerclée de tenter une sortie quand c'était encore possible, et l'Armée rouge a appris de ses désastres de 1941 : elle a préparé l'encerclement en secret pendant des semaines, en laissant les Allemands s'user dans la ville.",
      questions: [
        { type: 'choix', q: "Pourquoi Stalingrad comptait-elle tant pour Hitler ?", options: ['Pour son port de pêche', "Elle protégeait la route du pétrole du Caucase, et elle portait le nom de Staline", 'Staline y habitait'], bonne: 1, expl: "Un enjeu militaire (le pétrole) et un symbole : ni Hitler ni Staline ne pouvaient se permettre de la perdre." },
        { type: 'vf', q: "À Stalingrad, environ 90 000 soldats allemands ont été faits prisonniers.", vrai: true, expl: "Vrai. Très peu sont rentrés chez eux : environ 5 000, certains seulement dix ans plus tard." },
        { type: 'choix', q: "Que voulait dire l'ordre de Staline « Pas un pas en arrière ! » ?", options: ['Interdiction de reculer, sous peine de sanctions très dures', 'Une prime pour chaque kilomètre repris', "Une interdiction de traverser la Volga pour attaquer"], bonne: 0, expl: "Toute retraite sans ordre était punie, parfois de mort. La peur venait aussi de son propre camp." }
      ],
      devinette: { type: 'vf', q: "Vrai ou faux : un reportage de Grossman a servi au procès des chefs nazis, à Nuremberg.", vrai: true, expl: "Vrai. Son texte sur le camp de Treblinka a été utilisé au procès. C'est l'épisode suivant." }
    },
    {
      titre: "L'enfer de Treblinka",
      accroche: "Un camp que les nazis ont rasé pour cacher ce qu'ils y faisaient. Grossman le reconstitue.",
      video: null,
      persos: ['vassili', 'ekaterina'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Treblinka_Memorial_2013_01.JPG/960px-Treblinka_Memorial_2013_01.JPG', legende: "Le mémorial de Treblinka, en Pologne. Chaque pierre dressée représente une ville ou un village dont les Juifs ont été tués ici.", credit: 'Adrian Grycuk, CC BY-SA 3.0 pl' },
      contexte: [
        "Treblinka, au nord-est de Varsovie, n'est pas un camp de travail : c'est un camp d'extermination. Les gens arrivent en train et sont tués dans des chambres à gaz quelques heures plus tard.",
        "Entre l'été 1942 et l'automne 1943, entre 800 000 et 900 000 Juifs y sont assassinés, dont la plupart des Juifs du ghetto de Varsovie. Seul Auschwitz a tué davantage.",
        "En août 1943, des prisonniers se révoltent : environ 200 s'enfuient, une soixantaine survivront à la guerre. Ensuite, les nazis démolissent le camp, labourent le sol et y installent une ferme pour tout effacer.",
        "Le mot « Shoah » veut dire « catastrophe » en hébreu. On parle aussi de génocide : la volonté de détruire un peuple entier."
      ],
      histoire: [
        "Septembre 1944. L'Armée rouge vient d'entrer en Pologne. Vassili se rend à Treblinka. Il n'y a plus de camp : juste un champ, une ferme, et une terre qui rend des chaussures, des photos, des cuillères.",
        "Il interroge les paysans des environs, des survivants de la révolte, d'anciens gardes faits prisonniers. Pièce par pièce, il reconstitue le camp, jusqu'à la fausse gare peinte, avec une fausse horloge, pour rassurer ceux qui arrivaient.",
        "Son reportage, L'Enfer de Treblinka, paraît à la fin de 1944. C'est l'un des tout premiers récits d'un camp d'extermination. Vassili pense à sa mère, Ekaterina, à chaque ligne."
      ],
      cartes: [
        { titre: 'Effacer les traces', texte: "Les nazis savaient que leurs crimes étaient monstrueux : ils ont démoli Treblinka et planté des fleurs par-dessus.", visuel: 'silence' },
        { titre: 'Témoigner', texte: "À partir de témoins et de ce que la terre rendait, Grossman décrit le camp de l'intérieur. Son texte fait le tour du monde.", visuel: 'carnet' },
        { titre: 'Le Livre noir', texte: "Avec l'écrivain Ilya Ehrenbourg, il rassemble des témoignages sur le massacre des Juifs en URSS. Staline fait interdire le livre : il ne veut pas que les Juifs apparaissent comme des victimes à part.", visuel: 'livre' }
      ],
      frise: [
        { date: 'Juillet 1942', texte: "Ouverture du camp de Treblinka" },
        { date: 'Août 1943', texte: "Révolte des prisonniers" },
        { date: 'Septembre 1944', texte: "Grossman sur place" },
        { date: '1947', texte: "Le Livre noir est interdit en URSS" }
      ],
      retenir: "Grossman a été l'un des premiers à raconter les camps d'extermination. Mais en URSS, le pouvoir préférait parler de « victimes soviétiques » plutôt que de victimes juives.",
      questions: [
        { type: 'choix', q: "Qu'est-ce qui distingue Treblinka d'un camp de travail ?", options: ['On y fabriquait des armes', "C'était un camp d'extermination : on y tuait les gens dès leur arrivée", 'Il accueillait des prisonniers de guerre'], bonne: 1, expl: "Treblinka servait uniquement à tuer. Presque personne n'en est sorti vivant." },
        { type: 'vf', q: "Après la révolte de 1943, les nazis ont rasé Treblinka et y ont installé une ferme.", vrai: true, expl: "Vrai. Ils voulaient faire disparaître toute trace. Les témoins et la terre ont parlé quand même." },
        { type: 'choix', q: "Pourquoi Staline a-t-il fait interdire Le Livre noir ?", options: ['Parce qu\'il contenait des erreurs', "Il ne voulait pas que les Juifs apparaissent comme des victimes à part", 'À cause d\'une pénurie de papier'], bonne: 1, expl: "Le pouvoir voulait parler des « citoyens soviétiques » en général. Et l'antisémitisme d'État allait monter après la guerre." }
      ],
      devinette: { type: 'choix', q: "Devine : en mai 1945, quel pays les Français citaient-ils comme celui qui avait le plus contribué à vaincre l'Allemagne ?", options: ['Les États-Unis', 'Le Royaume-Uni', "L'URSS"], bonne: 2, expl: "L'URSS, pour 57 % d'entre eux. En 2015, à la même question, ils n'étaient plus que 23 %. Tu vas voir pourquoi dans l'épisode suivant." }
    },
    {
      titre: 'Berlin, et le prix de la victoire',
      accroche: "Le drapeau rouge flotte sur Berlin. Vassili note aussi ce que personne ne veut entendre.",
      video: null,
      persos: ['vassili'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Ruins_of_the_Reichstag_in_Berlin%2C_3_June_1945._BU8573.jpg/960px-Ruins_of_the_Reichstag_in_Berlin%2C_3_June_1945._BU8573.jpg', legende: "Le Reichstag, le parlement allemand, en ruines le 3 juin 1945, un mois après la prise de Berlin par l'Armée rouge.", credit: 'Sgt Hewitt, armée britannique, domaine public' },
      contexte: [
        "Au printemps 1945, l'Armée rouge prend Berlin. Hitler se suicide dans son bunker le 30 avril. L'Allemagne capitule le 8 mai (le 9 mai à Moscou, à cause du décalage horaire).",
        "L'URSS a perdu environ 27 millions de personnes, soldats et civils : près d'un habitant sur sept. La France en a perdu environ 600 000, les États-Unis environ 420 000.",
        "Sur quatre soldats allemands tués pendant toute la guerre, environ trois sont morts sur le front de l'Est.",
        "Le débarquement en Normandie, en juin 1944, a été décisif pour libérer l'Ouest. Mais à ce moment-là, l'essentiel de l'armée allemande se battait déjà, et perdait, à l'Est."
      ],
      histoire: [
        "Avril 1945. Vassili entre dans Berlin avec les troupes soviétiques. Il visite le bureau de Hitler en ruines et regarde les soldats graver leur nom et leur ville sur les murs du Reichstag.",
        "Il note aussi dans ses carnets ce que les journaux soviétiques ne publieront jamais : les pillages, et les viols massifs commis par des soldats de l'Armée rouge sur des femmes allemandes. Il ne détourne pas les yeux.",
        "Pour lui, la victoire est immense, et le prix aussi. Il a perdu sa mère, il a vu le courage des soldats, et la peur que leur inspirait leur propre gouvernement."
      ],
      cartes: [
        { titre: '27 millions', texte: "Un habitant sur sept. Presque chaque famille soviétique a perdu quelqu'un. C'est pour ça que la fin de la guerre reste une date immense dans les pays de l'ex-URSS.", visuel: 'bougie' },
        { titre: 'La face sombre', texte: "La victoire n'efface pas les crimes : en Allemagne, des centaines de milliers de femmes, peut-être bien plus, ont été violées par des soldats soviétiques. Le sujet reste tabou en Russie.", visuel: 'silence' },
        { titre: 'Une mémoire qui glisse', texte: "En 1945, les Français pensaient que l'URSS avait le plus contribué à la victoire. Avec la guerre froide et le cinéma américain, le souvenir s'est inversé.", visuel: 'balance' }
      ],
      frise: [
        { date: 'Juin 1944', texte: "Débarquement en Normandie, et grande offensive soviétique en Biélorussie" },
        { date: 'Avril 1945', texte: "Bataille de Berlin" },
        { date: '8 mai 1945', texte: "L'Allemagne capitule" }
      ],
      retenir: "Le front de l'Est a pesé le plus lourd dans la défaite de Hitler, et l'URSS a payé le prix le plus élevé. À l'Ouest, ce souvenir s'est effacé pendant la guerre froide.",
      recul: "Aujourd'hui, la plupart des historiens s'accordent : l'URSS a fourni l'essentiel du sang, les États-Unis et le Royaume-Uni une grande partie du matériel, de la mer et du ciel. Aucun des deux n'aurait gagné seul. Chaque camp a ensuite raconté la guerre en grossissant son propre rôle.",
      questions: [
        { type: 'choix', q: "Combien de Soviétiques sont morts pendant la Seconde Guerre mondiale ?", options: ['Environ 2 millions', 'Environ 27 millions', 'Environ 100 000'], bonne: 1, expl: "Environ 27 millions, soldats et civils : près d'un habitant sur sept." },
        { type: 'vf', q: "La majorité des soldats allemands tués pendant la guerre sont morts sur le front de l'Est.", vrai: true, expl: "Vrai, environ trois sur quatre. C'est là que l'armée allemande a été usée puis détruite." },
        { type: 'choix', q: "Pourquoi, aujourd'hui, les Français citent-ils plutôt les États-Unis comme vainqueurs de l'Allemagne ?", options: ["De nouvelles archives l'ont prouvé", 'La guerre froide et le cinéma ont transformé le souvenir', "L'URSS a rendu ses médailles"], bonne: 1, expl: "Pendant la guerre froide, on parlait peu de l'effort soviétique à l'Ouest, et les films sur le Débarquement ont fait le reste." }
      ],
      devinette: { type: 'choix', q: "Devine : en URSS, qu'est-ce que le « samizdat » ?", options: ['Une police secrète', 'Des textes interdits recopiés à la machine et passés en cachette', 'Une fête nationale'], bonne: 1, expl: "« Samizdat » veut dire « auto-édité ». On tapait les textes interdits avec du papier carbone, plusieurs copies à la fois, et on les faisait circuler. Ça va compter pour Grossman." }
    },
    {
      titre: 'Le roman arrêté',
      accroche: "Le KGB n'arrête pas l'écrivain. Il arrête son livre.",
      video: null,
      persos: ['vassili', 'ekaterina'],
      photo: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Samizdat_Vasily_Grossmann_Everything_Flows_Cover.jpg/960px-Samizdat_Vasily_Grossmann_Everything_Flows_Cover.jpg', legende: "Une copie tapée à la machine de Tout passe, l'autre livre interdit de Grossman. C'est ainsi que les textes défendus circulaient en URSS.", credit: 'Nkrita, CC BY-SA 4.0' },
      contexte: [
        "Après la guerre, Staline lance une campagne contre les Juifs, traités de « cosmopolites », c'est-à-dire de gens sans patrie, pas assez soviétiques. En 1953, des médecins juifs sont accusés de comploter. Grossman est attaqué dans la presse.",
        "Staline meurt en 1953. Son successeur, Khrouchtchev, dénonce une partie de ses crimes : c'est le « dégel ». Grossman croit qu'on peut enfin tout écrire.",
        "Dans Vie et destin, il raconte Stalingrad à travers une famille, et il ose comparer le nazisme et le stalinisme : deux régimes qui écrasent l'individu au nom d'une idée.",
        "En 1961, le KGB, la police politique, saisit le manuscrit, les brouillons et même les rubans de sa machine à écrire. Un dirigeant lui dit que le livre ne pourra pas paraître avant deux ou trois cents ans."
      ],
      histoire: [
        "Moscou, février 1961. Des agents du KGB sonnent chez Vassili. Ils ne l'arrêtent pas : ils emportent son roman, toutes les copies qu'ils trouvent, et les rubans de la machine à écrire.",
        "Dans ce roman, une vieille femme médecin écrit une dernière lettre à son fils depuis un ghetto d'Ukraine, avant d'être fusillée. C'est la lettre qu'Ekaterina, la mère de Vassili, n'a jamais pu lui écrire.",
        "Vassili meurt d'un cancer en 1964, persuadé que son livre est perdu. Mais un ami poète en avait caché une copie. Photographiée en secret, elle passe à l'Ouest et paraît en Suisse en 1980. En URSS, il faudra attendre 1988."
      ],
      cartes: [
        { titre: 'Un livre arrêté', texte: "Le régime ne met pas Grossman en prison : il fait disparaître son livre. Pour un écrivain, c'est presque pire.", visuel: 'cadenas' },
        { titre: 'Nazisme et stalinisme', texte: "Grossman ose écrire que les deux régimes se ressemblent : la peur, la dénonciation, l'individu sacrifié. C'est ça qui était impardonnable pour Moscou.", visuel: 'balance' },
        { titre: 'Un manuscrit sauvé', texte: "Une copie cachée chez un ami, photographiée en secret, sortie d'URSS : vingt ans après la saisie, Vie et destin paraît enfin. On le compare aujourd'hui à Guerre et Paix.", visuel: 'livre' }
      ],
      frise: [
        { date: '1953', texte: "Mort de Staline, début du « dégel »" },
        { date: '1961', texte: "Le KGB saisit Vie et destin" },
        { date: '1964', texte: "Mort de Grossman" },
        { date: '1980', texte: "Le roman paraît en Suisse" },
        { date: '1988', texte: "Publication en URSS" }
      ],
      retenir: "Vie et destin, confisqué par le KGB, a survécu grâce à une copie cachée. C'est aujourd'hui l'un des grands romans du XXe siècle, et la meilleure porte d'entrée sur cette guerre.",
      recul: "Avec le recul, les historiens expliquent ainsi la victoire soviétique : une erreur de départ de Hitler, qui pensait gagner en quelques semaines et n'avait rien prévu pour l'hiver ; un pays immense qui pouvait reculer et déménager ses usines ; et un régime prêt à sacrifier des millions de vies, les siennes comprises. C'est ce paradoxe que Grossman raconte : le peuple a gagné la guerre contre Hitler, mais pas sa liberté. Et ça aurait pu tourner autrement : si Moscou était tombée en 1941, ou si l'aide américaine n'était pas arrivée, l'URSS aurait pu s'effondrer.",
      questions: [
        { type: 'choix', q: "Que fait le KGB avec le roman Vie et destin ?", options: ['Il le publie en version censurée', 'Il saisit le manuscrit, les copies et même les rubans de la machine à écrire', "Il le traduit en anglais"], bonne: 1, expl: "Il « arrête » le livre plutôt que l'auteur. Seule une copie cachée chez un ami l'a sauvé." },
        { type: 'vf', q: "Grossman a vu son grand roman publié avant de mourir.", vrai: false, expl: "Légende. Il meurt en 1964 en le croyant perdu. Le livre paraît seize ans plus tard, en Suisse." },
        { type: 'choix', q: "Qu'est-ce qui rendait Vie et destin si dangereux pour le pouvoir soviétique ?", options: ['Il comparait le nazisme et le stalinisme', 'Il critiquait les États-Unis', 'Il était écrit en yiddish'], bonne: 0, expl: "Mettre côte à côte Hitler et Staline, c'était toucher au cœur du récit officiel de la victoire." }
      ],
      devinette: { type: 'choix', q: "Devine : quel grand roman russe compare-t-on souvent à Vie et destin ?", options: ['Guerre et Paix, de Tolstoï', 'Crime et Châtiment, de Dostoïevski', 'Le Docteur Jivago, de Pasternak'], bonne: 0, expl: "Guerre et Paix : une grande guerre (Napoléon chez Tolstoï, Hitler chez Grossman) racontée à travers des familles. Le Docteur Jivago, lui, a aussi été interdit en URSS et publié d'abord à l'étranger." }
    }
  ]
});
