MB.add({
  id: 'anaero', n: 5, group: 'Bactéries d\'intérêt médical', title: 'Bactéries anaérobies (Clostridium et apparentés)', stars: 2,
  exam: '≈ 7 propositions sur 74 (C. difficile surtout, botulisme, tétanos)', src: 'Cours 2, diapositives 51 à 66',
  synth: `
<h2>1. Classification des anaérobies</h2>
<div class="tbl-wrap"><table class="tbl">
<tr><th></th><th>Coques</th><th>Bacilles</th></tr>
<tr><td><b>Gram positif</b></td><td>Peptostreptococcus, Finegoldia, Anaerococcus, Peptoniphilus</td><td><b>Clostridium</b>, Cutibacterium, Actinomyces, Lactobacillus, Mobiluncus, Bifidobacterium</td></tr>
<tr><td><b>Gram négatif</b></td><td>Veillonella</td><td>Bacteroides, Fusobacterium, Prevotella</td></tr>
</table></div>
<p>Les anaérobies colonisent bouche, tube digestif, tractus génital et peau ; ils deviennent pathogènes quand ils gagnent un site normalement stérile, souvent dans des <b>flores mixtes</b> (abcès, infections ORL, sinus, orbite, espace maxillaire).</p>

<h2>2. Clostridium : bacilles à Gram positif anaérobies sporulés</h2>
<p>≈ 200 espèces, quelques pathogènes. Coloration parfois variable ; certains aérotolérants (<i>C. tertium</i>, <i>C. perfringens</i>). Les <b>spores</b> expliquent la persistance dans l'environnement.</p>
<div class="grid2">
<div class="box"><h4>Clostridioides difficile</h4><ul>
<li>Source <b>exogène</b> (spores de l'environnement hospitalier) ou <b>endogène</b> (≈ 5 % de porteurs)</li>
<li>Déclencheur : <b>antibiotiques</b> qui détruisent le microbiote (céphalosporines, quinolones, clindamycine…)</li>
<li>Deux toxines, <b>A et B</b> : diarrhée jusqu'à la <b>colite pseudomembraneuse</b> (pseudomembranes visibles en coloscopie)</li>
<li>Diagnostic sur selles : toxines A et B (tests rapides immunochromatographiques ou combinés)</li>
<li>Prévention : <b>lavage des mains à l'eau et au savon</b> (les spores résistent aux solutions hydro-alcooliques), nettoyage sporicide spécifique ; épidémies hospitalières et maisons de repos ; arrêter l'antibiotique en cause si possible</li></ul></div>
<div class="box"><h4>Clostridium perfringens</h4><ul>
<li>Ubiquitaire (sol, eaux, tube digestif)</li>
<li>Nombreuses enzymes qui lysent les cellules sanguines et détruisent les tissus : <b>gangrène gazeuse</b> après plaie ou traumatisme</li>
<li><b>Entérotoxine</b> : intoxication alimentaire</li></ul></div>
<div class="box"><h4>Clostridium botulinum : botulisme</h4><ul>
<li>Neurotoxine produite <b>dans l'aliment</b> (conserves) : botulisme alimentaire</li>
<li>Début : fatigue, faiblesse, vertiges ; puis troubles visuels, sécheresse buccale (xérostomie), dysphagie, dysarthrie</li>
<li><b>Paralysie flasque descendante</b>, risque d'insuffisance respiratoire</li></ul></div>
<div class="box"><h4>Clostridium tetani : tétanos</h4><ul>
<li>Spores du sol, plaie souillée (terre, objet rouillé)</li>
<li>Neurotoxine : <b>paralysie spastique</b> (contractures)</li>
<li>Mortalité 40 à 78 % ; prévention par vaccin et rappel en cas de plaie</li></ul></div>
</div>
<div class="callout mnemo"><b>Flasque ou spastique ?</b><b>B</b>otulisme = <b>B</b>loque la libération d'acétylcholine = paralysie <b>flasque</b> descendante. <b>T</b>étanos = <b>T</b>étanie = paralysie <b>spastique</b>.</div>
<div class="callout trap"><b>Pièges</b>« Se laver les mains avec une solution hydro-alcoolique » face à C. difficile : faux (janvier 2024). C. botulinum ne cause pas d'otite (réponse de l'annale 2024 « qu'est-ce qui ne provoque pas une otite ? »).</div>
<details class="case"><summary>En maison de repos, 4 résidents sous céphalosporines font une diarrhée profuse en 10 jours. Quelles mesures ?</summary>
<div class="ans">Suspicion d'épidémie à <b>C. difficile</b> : recherche des toxines A et B dans les selles, isolement contact, <b>lavage des mains eau et savon</b>, désinfection sporicide des surfaces, révision des antibiotiques. La coloscopie montrerait des pseudomembranes.</div></details>

<h2>3. Autres anaérobies à Gram positif</h2>
<div class="grid2">
<div class="box"><h4>Cutibacterium (ex-Propionibacterium)</h4>Peau, conjonctive, oropharynx. <i>C. acnes</i> : acné (réaction inflammatoire), infections sur <b>prothèses</b> et cathéters ; souvent <b>contaminant</b> d'hémoculture. <i>C. propionicum</i> : abcès dentaire, canal lacrymal.</div>
<div class="box"><h4>Actinomyces</h4>Croissance lente, filaments évoquant des champignons ; colonise bouche, tube digestif, tractus génital (pas la peau). Si brèche : lésions granulomateuses chroniques, suppurations, abcès (cervico-facial, pelvien, abdominal).</div>
</div>
`,
  series: [
    [
      { k: 'fausse', q: 'Infection à C. difficile en maison de repos :', annale: 'Souvenirs d\'examen janvier 2024', src: 'Cours 2, diapositive 57',
        o: ['Il faut se laver les mains avec une solution hydro-alcoolique.', 'Des techniques de nettoyage spécifiques sont nécessaires car les spores sont résistantes.', 'La diarrhée survient chez des patients sous antibiotiques, qu\'il faut si possible arrêter.', 'La coloscopie peut montrer des pseudomembranes dans le côlon.', 'La bactérie peut générer des épidémies en collectivité.'],
        a: 0, exp: '<b>Faux</b> : les <b>spores</b> de C. difficile ne sont pas détruites par les solutions hydro-alcooliques ; il faut se laver les mains à l\'<b>eau et au savon</b> (action mécanique). Cette notion est tombée en 2022 et en 2024.' },
      { k: 'une', q: 'Qu\'est-ce qui ne provoque pas une otite ?', annale: 'Souvenirs d\'examen janvier 2024', src: 'Cours 2 et 4',
        o: ['Clostridium botulinum', 'Pseudomonas aeruginosa', 'Pneumocoque', 'Rhinovirus', 'Haemophilus influenzae'],
        a: 0, exp: '<b>C. botulinum</b> agit par une neurotoxine (botulisme) et ne cause pas d\'otite. P. aeruginosa donne l\'otite externe maligne ; pneumocoque et H. influenzae sont les agents classiques d\'otite moyenne ; le rhinovirus favorise les otites moyennes aiguës.' },
      { k: 'fausse', q: 'Au sujet du botulisme alimentaire :', annale: 'Inspiré de l\'examen juin 2023, Q8', src: 'Cours 2, diapositive 59',
        o: ['C. botulinum produit sa toxine dans l\'aliment.', 'La paralysie est flasque et descendante.', 'Il existe un risque d\'insuffisance respiratoire.', 'Les premiers signes sont fatigue, faiblesse et vertiges, puis troubles visuels, xérostomie, dysphagie et dysarthrie.', 'La paralysie est spastique et ascendante, avec contractures douloureuses.'],
        a: 4, exp: '<b>Faux</b> : la paralysie spastique (contractures) est celle du <b>tétanos</b>. Le botulisme donne une paralysie <b>flasque descendante</b>.' },
      { k: 'fausse', q: 'Les Clostridium :', src: 'Cours 2, diapositive 55',
        o: ['Sont des bacilles à Gram positif anaérobies.', 'Sont sporulés, d\'où leur résistance dans l\'environnement.', 'Ont parfois une coloration de Gram variable.', 'Comptent des espèces aérotolérantes comme C. tertium.', 'La plupart des 200 espèces sont des pathogènes stricts.'],
        a: 4, exp: '<b>Faux</b> : sur ≈ 200 espèces, seules quelques-unes sont pathogènes (C. difficile, perfringens, botulinum, tetani).' },
      { k: 'fausse', q: 'Clostridium perfringens :', src: 'Cours 1, diapositive 5 ; cours 2, diapositive 58',
        o: ['Il est ubiquitaire : sol, eaux, tube digestif de l\'homme et de l\'animal.', 'Ses nombreuses enzymes lysent les cellules sanguines et détruisent les tissus.', 'Il infecte les plaies contaminées et les traumatismes (gangrène gazeuse).', 'Son entérotoxine est responsable d\'intoxications alimentaires.', 'C\'est un anaérobie strict qui ne tolère aucune trace d\'oxygène.'],
        a: 4, exp: '<b>Faux</b> : C. perfringens est l\'exemple du cours d\'anaérobie <b>aérotolérant</b> (il tolère l\'oxygène). L\'anaérobie strict cité en exemple est B. fragilis.' }
    ],
    [
      { k: 'fausse', q: 'Clostridioides difficile :', src: 'Cours 2, diapositive 57 ; annale 2022 Q3',
        o: ['La source peut être exogène (spores) ou endogène (environ 5 % de porteurs).', 'La bactérie produit deux toxines, A et B.', 'La colite pseudomembraneuse survient typiquement après une antibiothérapie.', 'La persistance hospitalière s\'explique par la sporulation.', 'Le diagnostic repose sur l\'hémoculture.'],
        a: 4, exp: '<b>Faux</b> : le diagnostic repose sur l\'analyse des <b>selles</b> (détection des toxines A et B, tests rapides ou combinés, coproculture avec recherche de toxine).' },
      { k: 'une', q: 'Un agriculteur se blesse avec un outil rouillé souillé de terre. Dix jours plus tard : trismus et contractures généralisées. Quel germe ?', src: 'Cours 2, diapositive 60 ; souvenirs janvier 2024',
        o: ['Clostridium botulinum', 'Clostridium tetani', 'Clostridioides difficile', 'Bacillus anthracis', 'Cutibacterium acnes'],
        a: 1, exp: '<b>C. tetani</b> : spores du sol, plaie souillée, neurotoxine responsable d\'une paralysie <b>spastique</b> (trismus, contractures). Mortalité 40 à 78 %. Un rappel vaccinal est indiqué en cas de plaie.' },
      { k: 'fausse', q: 'Cutibacterium acnes :', src: 'Cours 2, diapositive 61',
        o: ['Est un bacille à Gram positif anaérobie ou aérotolérant.', 'Colonise la peau, surtout les zones riches en glandes sébacées.', 'Peut infecter prothèses et dispositifs intraveineux.', 'Est fréquemment un contaminant des hémocultures.', 'L\'acné résulte d\'une toxine nécrosante, sans réaction inflammatoire.'],
        a: 4, exp: '<b>Faux</b> : le cours relie l\'acné à une <b>réaction inflammatoire</b> (C. acnes produit de l\'acide propionique) ; aucune toxine nécrosante n\'est en cause.' },
      { k: 'fausse', q: 'Actinomyces :', src: 'Cours 2, diapositive 62',
        o: ['Croissance lente et infections chroniques d\'évolution lente.', 'Filaments évoquant des hyphes de champignons.', 'Colonisation de la bouche, du tube digestif et du tractus génital.', 'Lésions granulomateuses chroniques, suppurations et abcès.', 'Commensal habituel de la peau.'],
        a: 4, exp: '<b>Faux</b> : le cours précise qu\'Actinomyces n\'est <b>pas</b> un commensal de la peau.' },
      { k: 'vraie', q: 'Anaérobies et infections mixtes :', src: 'Cours 2, diapositives 64 à 66',
        o: ['Peptostreptococcus est un coque à Gram positif qui colonise uniquement la peau.', 'Peptostreptococcus, souvent isolé en flore mixte, a un rôle pathogène confirmé.', 'Bacteroides fragilis est l\'exemple type d\'anaérobie aérotolérant du tube digestif.', 'Veillonella est un bacille anaérobie à Gram négatif de la flore buccale.', 'Actinomyces est un commensal cutané responsable d\'abcès cervico-faciaux chroniques.'],
        a: 1, exp: '<b>Vrai</b>. Peptostreptococcus colonise bouche, tube digestif, tractus génito-urinaire <b>et</b> peau ; B. fragilis est l\'anaérobie <b>strict</b> type ; Veillonella est un <b>coque</b> à Gram négatif ; Actinomyces donne bien des abcès cervico-faciaux mais n\'est <b>pas</b> un commensal cutané.' }
    ],
    [
      { k: 'une', q: 'Après une conserve maison de haricots, un patient présente vision double, bouche sèche, difficultés à avaler puis paralysie descendante. Diagnostic ?', src: 'Cours 2, diapositive 59',
        o: ['Tétanos', 'Botulisme', 'Intoxination à B. cereus', 'Listériose', 'Poliomyélite'],
        a: 1, exp: 'Conserve, troubles visuels, xérostomie, dysphagie, paralysie flasque <b>descendante</b> : <b>botulisme</b> alimentaire (toxine préformée). La polio donne une paralysie flasque asymétrique sans contexte alimentaire.' },
      { k: 'fausse', q: 'Prévention de la transmission de C. difficile :', src: 'Cours 2, diapositive 57 ; annale 2022 (2e session) Q13',
        o: ['Lavage des mains à l\'eau et au savon', 'Désinfection des surfaces par des produits sporicides', 'Isolement de contact des patients', 'Usage raisonné des antibiotiques', 'Friction hydro-alcoolique seule, suffisante'],
        a: 4, exp: 'La friction hydro-alcoolique seule est <b>insuffisante</b> contre les spores. C\'est le point le plus souvent testé sur C. difficile.' },
      { k: 'fausse', q: 'Classification des anaérobies (cours) :', src: 'Cours 2, diapositive 52',
        o: ['Clostridium : bacille à Gram positif', 'Bacteroides : bacille à Gram négatif', 'Fusobacterium : bacille à Gram négatif', 'Veillonella : coque à Gram négatif', 'Prevotella : coque à Gram positif'],
        a: 4, exp: '<b>Faux</b> : Prevotella est un <b>bacille à Gram négatif</b> anaérobie, comme Bacteroides et Fusobacterium.' },
      { k: 'vraie', q: 'Tétanos :', src: 'Cours 2, diapositive 60 ; souvenirs janvier 2024',
        o: ['La toxine tétanique provoque une paralysie flasque descendante, comme le botulisme.', 'Il provoque une paralysie spastique, après contact d\'une plaie avec la terre ou un objet souillé.', 'La mortalité du tétanos déclaré est inférieure à 5 % grâce aux soins intensifs.', 'C. tetani est un bacille à Gram positif aérobie strict, non sporulé.', 'Le tétanos se transmet d\'homme à homme par contact direct avec une plaie infectée.'],
        a: 1, exp: '<b>Vrai</b> : neurotoxine de C. tetani, bacille à Gram positif <b>anaérobie</b> sporulé du sol ; paralysie <b>spastique</b> (la flasque descendante est le botulisme) ; mortalité de <b>40 à 78 %</b> ; pas de transmission interhumaine.' },
      { k: 'fausse', q: 'C. difficile : facteurs et clinique.', src: 'Cours 2, diapositive 57',
        o: ['L\'antibiothérapie favorise la maladie en détruisant le microbiote protecteur.', 'Les spores persistent longtemps dans l\'environnement hospitalier.', 'La colite pseudomembraneuse est une inflammation sévère du côlon.', 'Les toxines A et B sont responsables des lésions coliques.', 'La source est toujours exogène : aucun portage digestif n\'est décrit.'],
        a: 4, exp: '<b>Faux</b> : la source peut être <b>endogène</b> (≈ 5 % de porteurs asymptomatiques) ou exogène (spores de l\'environnement hospitalier).' }
    ],
    [
      { k: 'vraie', q: 'Parmi les espèces suivantes, laquelle est un anaérobie aérotolérant cité au cours comme exemple ?', src: 'Cours 1, diapositive 5',
        o: ['Clostridium perfringens', 'Bacteroides fragilis', 'Pseudomonas aeruginosa', 'Neisseria meningitidis', 'Campylobacter jejuni'],
        a: 0, exp: '<b>C. perfringens</b> est l\'exemple d\'anaérobie aérotolérant. B. fragilis = anaérobie strict, P. aeruginosa = aérobie strict, Neisseria = capnophile, Campylobacter = microaérophile.' },
      { k: 'fausse', q: 'Diagnostic rapide et C. difficile :', annale: 'Inspiré de l\'examen 2022 (2e session), Q9', src: 'Cours 2 ; tests immunochromatographiques',
        o: ['Des tests rapides sur selles détectent la présence de C. difficile et la production des toxines A et B.', 'Un test immunochromatographique sans bande contrôle est invalide.', 'Le nom actuel du germe est Clostridioides difficile.', 'La recherche se fait sur échantillon de selles.', 'Le diagnostic repose sur la sérologie (anticorps anti-toxine).'],
        a: 4, exp: '<b>Faux</b> : le diagnostic se fait par détection <b>directe</b> dans les selles (antigène, toxines, ou PCR), pas par sérologie.' },
      { k: 'une', q: 'Quelle association toxine, mécanisme et tableau clinique est correcte ?', src: 'Cours 2, diapositives 57 à 60',
        o: ['Toxine botulique : blocage de la libération d\'acétylcholine, paralysie flasque', 'Toxine tétanique : paralysie flasque ascendante débutant aux membres inférieurs', 'Toxines A et B de C. difficile : diarrhée cholériforme sans lésion colique', 'Entérotoxine de C. perfringens : gangrène gazeuse après traumatisme', 'Toxine botulique : trismus et contractures généralisées dès la phase initiale'],
        a: 0, exp: 'Botulisme = paralysie <b>flasque descendante</b> (troubles visuels, xérostomie, dysphagie). Le tétanos donne trismus et contractures (<b>spastique</b>) ; les toxines de C. difficile causent une colite pouvant aller jusqu\'aux <b>pseudomembranes</b> ; la gangrène de C. perfringens est due à ses <b>enzymes</b> tissulaires, l\'entérotoxine causant l\'intoxication alimentaire.' },
      { k: 'fausse', q: 'Infections à anaérobies :', src: 'Cours 2, diapositives 61 à 66',
        o: ['Les Peptostreptococcus colonisent bouche, tube digestif, tractus génito-urinaire et peau.', 'L\'infection survient quand ils disséminent vers des sites normalement stériles.', 'Les anaérobies à Gram négatif sont impliqués dans des infections des sinus, de l\'orbite et du pharynx.', 'Actinomyces donne des abcès cervico-faciaux chroniques.', 'Cutibacterium acnes isolé dans une seule hémoculture signe presque toujours une endocardite.'],
        a: 4, exp: '<b>Faux</b> : C. acnes, commensal cutané, est le plus souvent un <b>contaminant</b> d\'hémoculture. Il devient pathogène sur prothèses et dispositifs intraveineux.' },
      { k: 'vraie', q: 'Concernant les spores bactériennes :', src: 'Cours 1 et 2',
        o: ['Les spores de C. difficile sont inactivées par une friction hydro-alcoolique de 30 secondes.', 'Les spores de Bacillus et de Clostridium persistent longtemps dans l\'environnement.', 'Listeria monocytogenes sporule, ce qui explique sa survie au réfrigérateur.', 'Les spores de B. anthracis ne survivent que quelques mois dans le sol.', 'La persistance de C. difficile à l\'hôpital s\'explique par sa capsule, la sporulation étant exceptionnelle.'],
        a: 1, exp: '<b>Vrai</b>. Les spores <b>résistent</b> aux solutions hydro-alcooliques ; Listeria ne sporule pas (elle est <b>psychrophile</b>) ; les spores de B. anthracis survivent des <b>décennies</b> ; la persistance hospitalière de C. difficile tient justement à la <b>sporulation</b>.' }
    ]
  ]
});
