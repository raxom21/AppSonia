MB.add({
  id: 'spiro', n: 6, group: 'Bactéries d\'intérêt médical', title: 'Spirochètes et bactéries intracellulaires', stars: 3,
  exam: '≈ 14 questions ou propositions sur 74 (Lyme, syphilis, IST, zoonoses)', src: 'Cours 2, diapositives 68 à 113',
  synth: `
<h2>1. Spirochètes : trois genres à distinguer</h2>
<div class="tbl-wrap"><table class="tbl">
<tr><th></th><th>Borrelia</th><th>Treponema</th><th>Leptospira</th></tr>
<tr><td>Taille</td><td>0,2-0,5 × 8-30 µm (les plus larges)</td><td>0,1-0,2 × 6-20 µm, enroulés</td><td>0,1 × 6-20 µm, crochets terminaux</td></tr>
<tr><td>Culture</td><td>Microaérophile, nutrition complexe</td><td><b>Impossible</b> ; invisible au Gram (trop fin) : fond noir, fluorescence</td><td>Aérobie strict, 28-30 °C, possible mais longue (4 mois)</td></tr>
<tr><td>Maladie</td><td>Lyme, fièvres récurrentes</td><td><b>Syphilis</b> (T. pallidum), pinta</td><td><b>Leptospirose</b> (« maladie du rat »)</td></tr>
<tr><td>Transmission</td><td>Tique <i>Ixodes ricinus</i> ; pou (B. recurrentis)</td><td>Sexuelle, materno-fœtale</td><td>Urine de rongeurs, eau douce contaminée, peau lésée</td></tr>
</table></div>
<p>Mobilité par <b>flagelles périplasmiques</b> : situés entre la membrane interne et la membrane externe, enroulés autour du corps. Diagnostic microbiologique difficile (croissance lente), surtout <b>sérologique</b>.</p>

<h2>2. Maladie de Lyme (Borrelia burgdorferi sensu lato)</h2>
<div class="flow">
<div class="st"><b>Vecteur</b><i>Ixodes ricinus</i> : larve, nymphe (salive), adulte ; ≈ 10 % des tiques infectées en Belgique</div>
<div class="st"><b>Transmission</b>attachement de <b>12 à 24 h</b> requis ; repas de 3 à 5 jours</div>
<div class="st"><b>Risque</b>seulement <b>1 à 2 %</b> des morsures par tique infectée donnent une maladie</div>
<div class="st red"><b>Diffusion</b>peau, puis voie hématogène vers articulations, SNC, cœur</div>
</div>
<div class="tl">
<div class="ev"><span class="when">Phase 1 · 3 à 30 jours</span> <b>Érythème migrant</b> : halo rouge centrifuge, ≈ 15 cm, pathognomonique, 50 % aux membres inférieurs (cuisse, creux poplité) ; pas toujours présent ni remarqué ; fièvre, fatigue, douleurs musculaires possibles</div>
<div class="ev"><span class="when">Phase 2 · semaines à mois</span> Essaimage si non traité : <b>neuroborréliose</b> (15 % en Europe : méningoradiculite surtout), <b>arthrite</b> (60 % aux USA, 10-15 % en Europe), cœur (&lt; 5 % : bloc AV), peau (lymphocytome), œil</div>
<div class="ev red"><span class="when">Phase 3 · mois à années (rare)</span> Tardive disséminée : <b>acrodermatite chronique atrophiante</b>, arthrite chronique, encéphalite, polyneuropathie</div>
</div>
<p><b>Diagnostic</b> : clinique (érythème migrant) ; biologie standard normale ; sérologie ELISA puis Western blot (faux positifs croisés, faux négatifs au stade primaire) ; une sérologie positive seule ne pose pas le diagnostic ; synthèse intrathécale d'anticorps pour le SNC. Pas de place pour la coloration de Gram.</p>
<div class="callout trap"><b>Pièges des annales</b>Lyme n'est <b>pas</b> transmis par « Aedes » (moustique) ; la phase secondaire de Lyme n'est <b>pas</b> « cutanéo-muqueuse très contagieuse » (c'est la syphilis) ; l'érythème migrant n'est <b>pas toujours</b> présent ; une « adénopathie poplitée caractéristique » n'existe pas dans Lyme ; la neurosyphilis est due à <b>Treponema</b>, pas à Borrelia.</div>
<details class="case"><summary>Un élagueur présente une fatigue, un peu de fièvre et une tache avec un halo rouge de 15 cm dans le creux poplité, 2 semaines après une promenade en forêt. Diagnostic ?</summary>
<div class="ans"><b>Borréliose de Lyme</b>, phase primaire : érythème migrant (pathognomonique, diagnostic clinique ; la sérologie peut encore être négative). Question tombée en janvier 2024.</div></details>

<h2>3. Syphilis (Treponema pallidum)</h2>
<figure class="fig"><svg viewBox="0 0 780 200" role="img" aria-label="Stades de la syphilis">
<rect x="20" y="20" width="250" height="22" rx="5" class="f-accsoft"/><text x="30" y="36" class="s-acc" font-size="13">Précoce (&lt; 1 an) : CONTAGIEUSE</text>
<rect x="275" y="20" width="485" height="22" rx="5" class="f-soft"/><text x="285" y="36" class="s-nav" font-size="13">Tardive (&gt; 1 an depuis le chancre) : non contagieuse</text>
<line x1="20" y1="90" x2="760" y2="90" class="k-line" stroke-width="3"/>
<circle cx="70" cy="90" r="9" class="s-acc"/><circle cx="200" cy="90" r="9" class="s-acc"/><circle cx="420" cy="90" r="9" class="s-nav"/><circle cx="660" cy="90" r="9" class="s-nav"/>
<text x="40" y="72" class="s-ink" font-size="14" font-weight="600">Primaire</text><text x="170" y="72" class="s-ink" font-size="14" font-weight="600">Secondaire</text><text x="395" y="72" class="s-ink" font-size="14" font-weight="600">Latente</text><text x="630" y="72" class="s-ink" font-size="14" font-weight="600">Tertiaire</text>
<text x="20" y="118" class="s-mut" font-size="12">≈ 3 sem. (10-90 j)</text><text x="150" y="118" class="s-mut" font-size="12">6 sem. à 6 mois</text><text x="380" y="118" class="s-mut" font-size="12">des années</text><text x="610" y="118" class="s-mut" font-size="12">jusqu'à 30 ans</text>
<text x="20" y="140" class="s-ink" font-size="12">Chancre unique (2/3),</text><text x="20" y="155" class="s-ink" font-size="12">indolore, induré</text>
<text x="150" y="140" class="s-ink" font-size="12">Roséole puis syphilides</text><text x="150" y="155" class="s-ink" font-size="12">(paumes, plantes)</text>
<text x="370" y="140" class="s-ink" font-size="12">Asymptomatique ;</text><text x="370" y="155" class="s-ink" font-size="12">≈ 20 % → tertiaire</text>
<text x="600" y="140" class="s-ink" font-size="12">Gommes, cardiovasculaire,</text><text x="600" y="155" class="s-ink" font-size="12">neurosyphilis</text>
<text x="20" y="188" class="s-mut" font-size="12">Neurosyphilis possible dès le stade secondaire ; symptomatique chez 5 à 10 % des non traités.</text>
</svg></figure>
<div class="grid2">
<div class="box"><h4>Primaire</h4>Chancre : ulcération superficielle, à bords nets, <b>indolore</b>, base <b>indurée</b>, riche en tréponèmes, <b>unique dans 2/3 des cas</b>, souvent atypique ; adénopathie ; guérison spontanée en 2 mois (induration et adénopathies persistent).</div>
<div class="box"><h4>Secondaire</h4>Dissémination septicémique chez 1/3 des non traités : <b>roséole</b> (macules roses du tronc, 3-10 mm) puis <b>syphilides</b> (papules rouge sombre indurées 3-5 mm, paumes et plantes inconstamment) contagieuses si érosives ; plaques muqueuses, syndrome grippal.</div>
<div class="box"><h4>Tertiaire</h4>Non contagieuse, sévère : <b>gommes</b> (2-3 cm, 4 stades : crudité, ramollissement, ulcération, cicatrisation), syphilis cardiovasculaire (mortalité élevée).</div>
<div class="box"><h4>Congénitale</h4>Multisystémique ; 60 % sans signe à la naissance ; puis rhinite (écoulement nasal) et rash maculo-papuleux ; tardivement malformations osseuses et dentaires, cécité, surdité. Dépistage et traitement pendant la grossesse.</div>
</div>
<p><b>Épidémiologie</b> : la grande majorité des cas concerne des <b>hommes</b> ayant des rapports avec des hommes (ratio H/F ≈ 8,5/1).</p>
<div class="callout trap"><b>Pièges</b>Les syphilides appartiennent au stade <b>secondaire</b>, pas primaire (2022). « La plupart des cas concernent des femmes de 25 à 45 ans issues de la prostitution » : faux (2022).</div>

<h2>4. Leptospirose</h2>
<p>Zoonose (rongeurs surtout) : contact de la <b>peau lésée</b> ou d'une muqueuse avec l'urine d'animaux ou une eau douce contaminée. Loisirs (kayak, pêche), métiers exposés (vétérinaires, égoutiers). Incubation 2 à 21 jours, évolution biphasique (bactériémique puis immunologique).</p>
<ul><li><b>Forme anictérique pseudo-grippale</b> (80 %) : fièvre, céphalées, myalgies, injection conjonctivale.</li>
<li><b>Forme ictérique pluriviscérale</b> (maladie de Weil) : ictère, insuffisance rénale, méningite, myocardite, hémorragies ; létalité 5 à 10 %.</li></ul>

<h2>5. Bartonella</h2>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Espèce</th><th>Maladie</th><th>Transmission</th></tr>
<tr><td>B. henselae</td><td><b>Maladie des griffes du chat</b> : adénopathie régionale unique ou limitée, souvent cervicale ou axillaire, persistant 2-4 mois ; surtout l'enfant. Immunodéprimé : <b>angiomatose bacillaire</b>, péliose hépatique. Endocardite à hémocultures négatives.</td><td>Chat et ses puces</td></tr>
<tr><td>B. quintana</td><td>Fièvre des tranchées (5 jours), angiomatose chez l'immunodéprimé</td><td>Déjections de poux</td></tr>
<tr><td>B. bacilliformis</td><td>Maladie de Carrion (fièvre d'Oroya, verruga peruana)</td><td>Phlébotome</td></tr>
</table></div>

<h2>6. Chlamydiae et Mycoplasma</h2>
<div class="grid2">
<div class="box"><h4>Chlamydiae : intracellulaires obligatoires</h4><ul>
<li>Cycle unique : <b>corps élémentaires</b> infectieux et inactifs, <b>corps réticulés</b> actifs et non infectieux</li>
<li><b>C. trachomatis</b> : réservoir strictement humain ; urétrite (IST bactérienne la plus fréquente ; 2<sup>e</sup> IST après HPV), trachome, LGV, conjonctivite néonatale</li>
<li><b>C. pneumoniae</b> : toux persistante, sécrétions respiratoires</li>
<li><b>C. psittaci</b> : psittacose, <b>inhalation</b> de poussières de déjections d'oiseaux (perroquets, perruches, volailles) ; sous-estimée (contact non connu, peu de sérologies)</li></ul></div>
<div class="box"><h4>Mycoplasma et Ureaplasma</h4><ul>
<li>Plus petites bactéries autonomes, <b>sans paroi</b> : résistance naturelle aux bêta-lactamines</li>
<li>Stérols membranaires, pléomorphes, passent les filtres de 0,45 µm mais ce ne sont pas des virus (division binaire, ADN et ARN, culture sur milieu artificiel)</li>
<li><i>M. pneumoniae</i> : aérobie strict, adhésine P1, pneumonie atypique</li></ul></div>
</div>
`,
  series: [
    [
      { k: 'vraie', q: 'Au sujet de la maladie de Lyme :', annale: 'Examen 2021, Q4 (corrigé officiel)', src: 'Cours 2, diapositives 71 à 76',
        o: ['Seulement 1 à 2 % des morsures par une tique infectée vont mener à une infection. Ce risque de développer l\'infection dépend notamment de la durée d\'attachement de la tique.', 'La phase secondaire de la maladie se caractérise par des atteintes cutanéo-muqueuses très contagieuses.', 'La coloration de Gram est un outil de diagnostic incontournable de la maladie de Lyme.', 'Les tiques de type Aedes jouent un rôle de vecteur biologique dans la transmission de Borrelia burgdorferi, bactérie responsable de la maladie de Lyme.', 'La phase primaire de la maladie s\'accompagne toujours d\'un érythème migrant, halo rouge centrifuge d\'environ 15 cm de diamètre.'],
        a: 0, exp: '<b>Vrai</b> : 1 à 2 % de risque, lié à la durée d\'attachement (12 à 24 h nécessaires). Les atteintes cutanéo-muqueuses contagieuses décrivent la <b>syphilis secondaire</b> ; le diagnostic de Lyme est clinique et sérologique ; le vecteur est <b>Ixodes</b> (Aedes est un moustique) ; l\'érythème migrant n\'est <b>pas toujours</b> présent.' },
      { k: 'fausse', q: 'À propos des spirochètes :', annale: 'Examen 2022, Q9', src: 'Cours 2, diapositives 69 à 97',
        o: ['Les infections à spirochètes se manifestent par une variété de syndromes cliniques et dans des contextes épidémiologiques multiples. Le diagnostic microbiologique est difficile en raison de la croissance lente de ces bactéries. Il repose généralement sur la sérologie.', 'La mobilité des tréponèmes est conférée par des flagelles périplasmiques : des flagelles localisés à l\'extérieur de la membrane cytoplasmique, coincés entre la membrane interne et la membrane externe, qui forment une fibre tout le long du corps de la bactérie.', 'Les syphilomes sont des papules rouge sombre et indurées, de 3 à 5 mm de diamètre, recouvertes de fines squames sèches. Elles fleurissent au stade primaire de la syphilis, surtout sur les paumes des mains et les plantes des pieds, et s\'avèrent contagieuses lorsqu\'elles sont érosives.', 'La transmission accidentelle de la leptospirose à l\'homme a lieu par contact de la peau lésée ou d\'une muqueuse avec de l\'urine d\'animaux porteurs de l\'infection (en général des rongeurs), ou avec un environnement humide contaminé (eau douce polluée par cette urine).', 'En Belgique, on estime que 10 % des Ixodes ricinus seraient infectées par B. burgdorferi. Une tique doit rester accrochée entre 12 et 24 heures pour avoir le temps de contaminer son hôte. Une tique infectée ne transmet pas nécessairement la bactérie et une personne infectée suite à une morsure ne développera pas forcément la maladie.'],
        a: 2, exp: '<b>Faux</b> : ces lésions (syphilides) apparaissent au stade <b>secondaire</b>, phase de dissémination septicémique, 6 semaines après le chancre. Le stade primaire est celui du chancre.' },
      { k: 'fausse', q: 'Une adénopathie correspond à l\'augmentation pathologique du volume d\'un ganglion lymphatique. À ce sujet :', annale: 'Examen 2022, Q15', src: 'Cours 2 (Bartonella, Lyme) ; cours 3 et 4',
        o: ['B. henselae est responsable de la maladie des griffes du chat. Une ou plusieurs adénopathies se développent dans le territoire de drainage de la griffure de chat. Cette pathologie peut se compliquer chez les patients immunodéprimés. Elle touche essentiellement les enfants.', 'Les oreillons sont causés par le virus ourlien, du genre Rubulavirus. Cette maladie infantile humaine atteint principalement les glandes salivaires situées en avant des oreilles. Aujourd\'hui contrôlée par la vaccination, elle est généralement sans conséquence chez le jeune enfant mais peut entraîner des complications graves lorsqu\'elle est contractée à l\'âge adulte, notamment une stérilité chez l\'homme.', 'La plupart des infections à adénovirus se manifestent par un syndrome adéno-pharyngo-conjonctival. Les formes sévères, souvent liées au sérotype 7, sont rares, mais associées à un taux élevé de mortalité (30 %) et à des séquelles pulmonaires.', 'La forme classique de la mononucléose à EBV associe de façon variable : angine pseudo-membraneuse, adénopathies, fièvre, asthénie intense, hépato-splénomégalie. Le syndrome mononucléosique inclut : hyperlymphocytose (avec lymphocytes atypiques), anémie, thrombopénie et augmentation des enzymes hépatiques (transaminases).', 'Une adénopathie satellite du creux poplité est caractéristique d\'une infection par Borrelia burgdorferi, agent de la maladie de Lyme. Elle est d\'autant plus volumineuse que la tique est restée longtemps accrochée à son hôte.'],
        a: 4, exp: '<b>Faux</b> : la lésion caractéristique de Lyme est l\'<b>érythème migrant</b>, qui siège souvent au membre inférieur (creux poplité), pas une adénopathie poplitée. Les autres propositions sont exactes.' },
      { k: 'une', q: 'Parmi les organismes suivants, lequel n\'est pas responsable d\'infection sexuellement transmissible ?', annale: 'Examen 2021, Q15 (corrigé officiel)', src: 'Cours 1, 2 et 4',
        o: ['Streptococcus agalactiae', 'Neisseria gonorrhoeae', 'Papillomavirus humain', 'Chlamydia trachomatis', 'Treponema pallidum'],
        a: 0, exp: '<b>S. agalactiae</b> (streptocoque B) est un commensal digestif et vaginal, dangereux pour le nouveau-né, mais ce n\'est pas un agent d\'IST.' },
      { k: 'vraie', q: 'Au sujet des IST :', annale: 'Examen juin 2023, Q12 (1 réponse correcte ; la proposition c, doublon de d dans la retranscription, est remplacée)', src: 'Cours 2, diapositive 83 ; cours 4 et 5',
        o: ['Le chancre syphilitique est une ulcération superficielle, à bords nets, souvent atypique, indolore et reposant sur une base indurée. Il est unique dans les 2/3 des cas.', 'Le VIH se transmet par les liquides corporels d\'une personne infectée (sang, lait maternel, sperme, sécrétions vaginales). On peut être infecté par des contacts tels qu\'un baiser, une étreinte ou le partage de nourriture. Il peut aussi se transmettre de la mère à l\'enfant.', 'Chez l\'homme, la présence de diplocoques intracellulaires à Gram positif dans un écoulement urétral purulent permet de poser le diagnostic de blennorragie (gonococcie).', 'Le syndrome de choc staphylococcique menstruel est une IST causée par certaines souches de S. aureus productrices de toxine TSST-1 au niveau vaginal.', 'Au niveau muqueux, l\'infection génitale par HPV est la plus fréquente des IST. Cette infection est le plus souvent asymptomatique et synonyme d\'activité sexuelle. Les HPV à bas risque (16 et 18) sont responsables de lésions bénignes de type condylomes acuminés.'],
        a: 0, exp: '<b>Vrai</b> : description exacte du chancre (diapositive 83). Le VIH ne se transmet pas par baiser, étreinte ou nourriture ; le gonocoque est Gram <b>négatif</b> ; le choc menstruel n\'est pas une IST ; 16 et 18 sont à <b>haut</b> risque, les condylomes sont dus aux types <b>6 et 11</b>.' }
    ],
    [
      { k: 'fausse', q: 'Une zoonose est une maladie infectieuse passée de l\'animal à l\'homme. À ce sujet :', annale: 'Examen 2022, Q6', src: 'Cours 2, 3 et 5',
        o: ['Une fois les signes de l\'infection rabique déclarés, l\'évolution se fait vers le coma et la mort en quelques heures à quelques jours ; l\'issue est toujours fatale lorsque la maladie est déclarée.', 'C. canimorsus est un bacille à Gram négatif commensal de la gueule des espèces canines et félines. Il se transmet par morsure et est généralement peu virulent chez les personnes en bonne santé, mais peut provoquer des pathologies graves chez les personnes immunodéprimées.', 'Les infections à C. psittaci sont probablement sous-estimées par manque de documentation microbiologique (sérologie) ou parce que le contact avec les oiseaux n\'est pas connu ou renseigné.', 'Dans nos régions, la plupart des cas d\'hépatite E sont causés par le génotype 1 et liés à la consommation de viande de porc.', 'Des cas de lèpre ont récemment été rapportés dans certains États américains, associés à des contacts avec des tatous.'],
        a: 3, exp: '<b>Faux</b> : dans les pays industrialisés, l\'hépatite E est due au <b>génotype 3</b> (réservoir animal, porc et suidés). Les génotypes 1 et 2 sont strictement humains (pays en développement, féco-oral).' },
      { k: 'fausse', q: 'Syphilis :', annale: 'Souvenirs d\'examen janvier 2024 (reconstruit)', src: 'Cours 2, diapositives 82 à 92',
        o: ['La phase secondaire est contagieuse, avec des syphilides parfois localisées aux mains.', 'La phase tertiaire survient après des années, n\'est pas contagieuse et donne des atteintes systémiques.', 'La syphilis ne concerne plus que des personnes âgées de plus de 60 ans non traitées, en stade tertiaire.', 'Le traitement pendant la grossesse diminue le risque de transmission au bébé ; le dépistage est utile en cas de projet de grossesse.', 'La syphilis précoce (moins d\'un an) est contagieuse.'],
        a: 2, exp: '<b>Faux</b> : la syphilis n\'est pas en voie d\'éradication ; elle touche surtout des hommes jeunes ayant des rapports avec des hommes (ratio H/F ≈ 8,5/1) et des taux élevés persistent en Europe.' },
      { k: 'une', q: 'Un enfant de 8 ans présente une adénopathie axillaire unilatérale, sensible, depuis 6 semaines. Il joue avec un chaton. Quel agent ?', src: 'Cours 2, diapositives 100 à 105',
        o: ['Bartonella henselae', 'Bartonella quintana', 'Leptospira interrogans', 'Borrelia burgdorferi', 'Pasteurella canis'],
        a: 0, exp: '<b>B. henselae</b> : maladie des griffes du chat, adénopathie régionale unique ou limitée à un site, souvent cervicale ou axillaire, persistant 2 à 4 mois, parfois suppurée.' },
      { k: 'fausse', q: 'Chlamydiae :', src: 'Cours 2, diapositives 106 à 111',
        o: ['Ce sont des bactéries intracellulaires obligatoires, au cycle biphasique.', 'Les corps élémentaires sont infectieux et métaboliquement inactifs.', 'Les corps réticulés sont métaboliquement actifs et non infectieux.', 'C. trachomatis a un réservoir strictement humain, contrairement à C. psittaci.', 'C. pneumoniae se transmet surtout par les poussières de déjections d\'oiseaux.'],
        a: 4, exp: '<b>Faux</b> : ce mode de transmission est celui de <b>C. psittaci</b>. C. pneumoniae se transmet par les <b>sécrétions respiratoires</b> (toux persistante, malaise).' },
      { k: 'fausse', q: 'Leptospirose :', src: 'Cours 2, diapositives 93 à 97',
        o: ['L\'incubation est de 2 à 21 jours.', 'L\'évolution est biphasique : bactériémique puis immunologique.', 'La forme anictérique pseudo-grippale est la plus fréquente (80 %).', 'La forme ictérique pluriviscérale associe atteintes hépatique, rénale, neurologique et hémorragique.', 'La létalité de la forme ictérique pluriviscérale atteint 50 à 70 %.'],
        a: 4, exp: '<b>Faux</b> : la létalité de la forme ictérique pluriviscérale est de <b>5 à 10 %</b>. Les autres données sont exactes.' }
    ],
    [
      { k: 'fausse', q: 'De nombreux agents microbiens sont responsables d\'IST. À ce sujet :', annale: 'Examen 2022, Q13', src: 'Cours 1, 2, 4 et 5',
        o: ['La présence de N. gonorrhoeae dans les voies urinaires ou génitales est toujours synonyme d\'infection.', 'La vaccination contre le HPV, responsable, entre autres, du cancer du col de l\'utérus, est recommandée avant les premiers rapports sexuels, aux filles mais aussi aux garçons. Elle protège notamment contre les génotypes 16 et 18.', 'Chlamydia trachomatis est une bactérie intracellulaire obligatoire responsable de l\'urétrite à Chlamydia (ou chlamydiose), maladie sexuellement transmissible la plus fréquente après les papillomavirus. Son réservoir est strictement humain.', 'La PrEP (prophylaxie pré-exposition) est une méthode de prévention qui propose un médicament contre l\'infection par le VIH à une personne non infectée. Elle s\'adresse à des hommes et des femmes exposés par leurs pratiques à un haut risque de contracter le VIH, en vue de réduire ce risque.', 'La plupart des cas de syphilis diagnostiqués à l\'heure actuelle concernent des femmes âgées de 25 à 45 ans émanant du monde de la prostitution. Le diagnostic est précoce en raison de l\'amélioration des techniques diagnostiques et les patients diagnostiqués en phase secondaire ou tertiaire sont très rares.'],
        a: 4, exp: '<b>Faux</b> : la syphilis touche très majoritairement des <b>hommes</b> (ratio 8,5/1, surtout HSH), et des diagnostics aux stades secondaire et tertiaire existent encore.' },
      { k: 'vraie', q: 'Phases de la maladie de Lyme :', annale: 'Inspiré de l\'examen juin 2023, Q10d', src: 'Cours 2, diapositives 73 à 75',
        o: ['La phase primaire, localisée à la piqûre (3 à 30 jours), comporte l\'érythème migrant.', 'La phase secondaire, disséminée, est très contagieuse par contact cutané direct.', 'La phase tertiaire survient dans les 48 heures qui suivent la piqûre de tique.', 'L\'arthrite de Lyme est plus fréquente en Europe qu\'aux États-Unis.', 'Les atteintes cardiaques touchent plus de 50 % des patients en phase secondaire.'],
        a: 0, exp: '<b>Vrai</b> (corrigé vrai en 2023). Lyme n\'est pas contagieux d\'homme à homme ; la phase 3 survient après des mois ou années ; l\'arthrite touche 60 % aux USA contre 10-15 % en Europe ; le cœur &lt; 5 %.' },
      { k: 'une', q: 'Quel agent est transmis par inhalation de poussières de déjections d\'oiseaux ?', src: 'Cours 2, diapositive 110 ; annale 2023 Q14',
        o: ['Chlamydia psittaci', 'Chlamydia trachomatis', 'Mycoplasma pneumoniae', 'Bartonella quintana', 'Leptospira'],
        a: 0, exp: '<b>C. psittaci</b> : psittacose, pneumonie rare mais sous-estimée ; perroquets, perruches, volailles ; personnes exposées : vétérinaires, gardiens de zoo, animaleries, volaillers.' },
      { k: 'fausse', q: 'Mycoplasma et Ureaplasma :', src: 'Cours 2, diapositives 112 et 113',
        o: ['Ce sont les plus petites bactéries autonomes.', 'L\'absence de paroi explique leur résistance à de nombreux antibiotiques.', 'Leur membrane contient des stérols, captés dans le milieu.', 'M. pneumoniae est aérobie strict.', 'Ils sont sensibles aux bêta-lactamines, qui ciblent leur paroi.'],
        a: 4, exp: '<b>Faux</b> : Mycoplasma et Ureaplasma n\'ont <b>pas de paroi</b> ; ils sont donc naturellement <b>résistants</b> aux bêta-lactamines.' },
      { k: 'fausse', q: 'Diagnostic de la maladie de Lyme :', src: 'Cours 2, diapositive 76',
        o: ['Il est d\'abord clinique (érythème migrant).', 'Les données biologiques standard sont normales, sans syndrome inflammatoire.', 'La sérologie se fait par ELISA puis Western blot.', 'Une sérologie positive isolée ne suffit pas à poser le diagnostic.', 'La sérologie est toujours positive dès l\'apparition de l\'érythème migrant.'],
        a: 4, exp: '<b>Faux</b> : au stade primaire, la sérologie donne souvent des <b>faux négatifs</b> ; c\'est pourquoi l\'érythème migrant se traite sur la clinique.' }
    ],
    [
      { k: 'une', q: 'Un élagueur présente quelques symptômes peu spécifiques et une tache avec un halo rouge de 15 cm dans le creux poplité. Diagnostic le plus probable ?', annale: 'Souvenirs d\'examen janvier 2024', src: 'Cours 2, diapositive 73',
        o: ['Borréliose de Lyme', 'Bartonellose', 'Grippe', 'Syphilis secondaire', 'Leptospirose'],
        a: 0, exp: 'Métier forestier (tiques), halo rouge centrifuge d\'≈ 15 cm, membre inférieur : <b>érythème migrant</b> de la borréliose de Lyme, phase primaire.' },
      { k: 'fausse', q: 'Syphilis congénitale :', annale: 'Inspiré de l\'examen juin 2023, Q3b', src: 'Cours 2, diapositive 90',
        o: ['C\'est une maladie multisystémique due à T. pallidum.', 'Les enfants peuvent être asymptomatiques à la naissance.', 'Les signes précoces incluent des lésions cutanées et des écoulements nasaux.', 'Les signes tardifs incluent lésions osseuses, déformations dentaires, atteintes oculaires et surdité.', 'Environ 90 % des nouveau-nés infectés ont des signes cliniques dès la naissance.'],
        a: 4, exp: '<b>Faux</b> : environ <b>60 %</b> des enfants n\'ont <b>aucun signe à la naissance</b> ; rhinite puis rash maculo-papuleux apparaissent ensuite. Les quatre autres propositions reprennent l\'annale 2023, corrigée vraie.' },
      { k: 'fausse', q: 'Bartonella henselae chez l\'immunodéprimé et l\'immunocompétent :', src: 'Cours 2, diapositives 102 à 104',
        o: ['Tropisme pour les cellules endothéliales et les hématies.', 'Chez l\'immunocompétent : infection du ganglion proche du site d\'inoculation.', 'Chez l\'immunodéprimé : angiomatose bacillaire ou péliose hépatique.', 'Cause fréquente d\'endocardite à hémocultures négatives.', 'Transmission par les déjections de poux humains.'],
        a: 4, exp: '<b>Faux</b> : les poux transmettent <b>B. quintana</b> (fièvre des tranchées). B. henselae vient du <b>chat</b> et de ses puces.' },
      { k: 'vraie', q: 'Neurosyphilis :', src: 'Cours 2, diapositive 89 ; annale 2022 (2e session) Q2',
        o: ['C\'est une manifestation tertiaire de Borrelia burgdorferi, spirochète capable d\'infecter presque tous les organes.', 'Elle peut être présente aux stades secondaire ou tertiaire, symptomatique ou non.', 'Elle est symptomatique chez environ la moitié des sujets non traités.', 'Elle ne survient jamais avant 10 ans d\'évolution.', 'Des anomalies isolées du LCR ont toujours une signification pronostique péjorative.'],
        a: 1, exp: '<b>Vrai</b> : précoce (méningite, formes vasculaires ou ophtalmiques) ou tardive. Elle est due à <b>T. pallidum</b>, peut être asymptomatique (anomalies du LCR), et survient de 1 mois à 30 ans après le chancre.' },
      { k: 'fausse', q: 'Épidémiologie des borrélioses :', src: 'Cours 2, diapositives 70 et 71',
        o: ['B. garinii est associée à la neuroborréliose.', 'B. afzelii est associée à l\'acrodermatite chronique atrophiante.', 'B. recurrentis cause la fièvre récurrente, transmise par le pou.', 'L\'homme est un hôte accidentel du cycle.', 'L\'homme est l\'hôte principal qui entretient le cycle de la tique.'],
        a: 4, exp: '<b>Faux</b> : l\'homme est un <b>hôte accidentel</b>. Le cycle est entretenu par les petits mammifères et autres hôtes de la tique Ixodes.' }
    ]
  ]
});
