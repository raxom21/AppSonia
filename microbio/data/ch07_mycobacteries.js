MB.add({
  id: 'myco', n: 7, group: 'Bactéries d\'intérêt médical', title: 'Mycobactéries (tuberculose, lèpre, atypiques)', stars: 2,
  exam: '≈ 6 questions ou propositions sur 74', src: 'Cours 2, diapositives 115 à 150',
  synth: `
<h2>1. Caractères communs</h2>
<ul>
<li>Bacilles aérobies, non sporulés, immobiles ; ≈ 150 espèces.</li>
<li>Paroi très riche en lipides (<b>acides mycoliques</b>, arabinogalactane, lipoarabinomannane) : surface hydrophobe, <b>acido-alcoolo-résistance</b> (BAAR : non décolorés après fuchsine ou auramine), résistance aux antibiotiques et détergents, <b>croissance lente</b>, forte antigénicité.</li>
<li>Culture lente : jusqu'à 8 semaines, milieux solides (Löwenstein-Jensen) et liquides (plus rapides).</li></ul>

<h2>2. Tuberculose (Mycobacterium tuberculosis, « BK »)</h2>
<p><b>Épidémiologie</b> : une des 10 premières causes de mortalité mondiale ; ≈ 10 millions de nouveaux cas par an, <b>1,6 million de décès dont 300 000 chez des VIH+</b> ; 2/3 des cas dans 8 pays (Inde, Chine, Indonésie…) ; ≈ 558 000 cas résistants à la rifampicine dont 82 % MDR.</p>
<h3>Transmission : aérienne</h3>
<p>Aérosols (gouttelettes de Pflügge → <b>droplet nuclei</b>) émis par un patient bacillifère ; ils restent en suspension. Seules les tuberculoses <b>pulmonaires</b> (et rares laryngées) sont contagieuses. Risque accru si l'examen direct est positif et riche, s'il existe des cavernes et de la toux.</p>
<div class="callout trap"><b>Piège (2022)</b>« Transmission par gouttelettes (postillons) dans un rayon d'environ 1,5 m » : faux. La tuberculose est transmise par voie <b>aérienne</b> (comme la rougeole et la varicelle), pas par gouttelettes à courte distance.</div>
<h3>Histoire naturelle</h3>
<ul class="tree">
<li><span class="node test">Inhalation de BK</span> → phagocytose par les macrophages alvéolaires → <span class="node">granulome</span> <span class="muted">(macrophages infectés et spumeux, lymphocytes, collagène)</span>
<ul>
<li><span class="node test">≈ 90 % : infection contrôlée</span> → calcification ; <span class="node end">infection tuberculeuse latente</span> <span class="muted">(asymptomatique, non contagieuse)</span></li>
<li><span class="node test">≈ 10 % : multiplication non contrôlée</span> → <span class="node end">tuberculose maladie</span> <span class="muted">(surtout dans les 2 ans ; immunodéprimés à risque)</span>
<ul><li><span class="node">Voie bronchique</span> → tuberculose pulmonaire (sommets, segments postérieurs, cavernes)</li>
<li><span class="node">Voie hématogène (immunodéprimé)</span> → <b>miliaire</b> ou formes extra-pulmonaires</li></ul></li>
</ul></li></ul>
<div class="grid2">
<div class="box"><h4>Clinique pulmonaire</h4>Fièvre (sueurs nocturnes), <b>toux chronique</b> parfois avec hémoptysies, asthénie, anorexie, <b>amaigrissement</b>. Primo-infection souvent asymptomatique (érythème noueux possible).</div>
<div class="box"><h4>Miliaire</h4>Dissémination hématogène chez l'immunodéprimé : multiples petits granulomes en <b>grains de mil</b> ; fièvre, altération de l'état général, dyspnée.</div>
<div class="box"><h4>Extra-pulmonaire</h4>Ganglionnaire (adénopathie cervicale pouvant fistuliser) ; osseuse : <b>mal de Pott</b> (spondylodiscite surtout du <b>rachis thoracique inférieur</b>) ; méningite, pleurésie, péricardite, urogénitale, surrénale, péritonéale.</div>
<div class="box"><h4>Traitement</h4>Isoniazide, rifampicine, éthambutol, pyrazinamide ; ≈ <b>6 mois</b>. <b>MDR</b> : résistance INH + RIF. <b>XDR</b> : MDR + fluoroquinolones + 1 molécule injectable.</div>
</div>
<h3>Diagnostic : le laboratoire confirme</h3>
<div class="flow">
<div class="st"><b>Contexte</b>contage, VIH, voyage, dénutrition, échec de traitement</div>
<div class="st"><b>Imagerie</b>radiographie suggestive</div>
<div class="st"><b>Examen direct</b>auramine ou Ziehl : renseigne sur la <b>contagiosité</b></div>
<div class="st"><b>GeneXpert</b>PCR sur échantillon <b>respiratoire</b> : BK + résistance à la rifampicine en ≈ 2 h</div>
<div class="st red"><b>Culture</b>Löwenstein-Jensen 2 à 8 semaines (liquide plus rapide) ; antibiogramme seulement après culture</div>
</div>
<div class="callout trap"><b>Pièges</b>« Le diagnostic est essentiellement clinique, le laboratoire peu contributif » : faux (2021). GeneXpert est une technique de <b>biologie moléculaire</b>, pas un test immunochromatographique (2022), et se fait sur échantillon <b>respiratoire</b>, pas sanguin (2023).</div>
<details class="case"><summary>Un homme de 45 ans venant d'un pays d'endémie tousse depuis 2 mois, a maigri de 6 kg et transpire la nuit. L'examen direct de l'expectoration est positif à l'auramine. Que faire ?</summary>
<div class="ans">Tuberculose pulmonaire <b>bacillifère</b> donc contagieuse : isolement aérien, <b>GeneXpert</b> pour confirmer et détecter la résistance à la rifampicine en 2 h, culture (2 à 8 semaines) pour l'antibiogramme, traitement quadruple 6 mois, enquête autour du cas.</div></details>

<h2>3. Lèpre (M. leprae, maladie de Hansen)</h2>
<ul>
<li>Non cultivable ; tropisme pour la <b>peau</b> et les <b>cellules de Schwann</b> (préférence pour 32 °C) ; développement très lent (incubation moyenne 5 ans, jusqu'à 20 ans et plus).</li>
<li>Réservoir surtout humain, transmission par gouttelettes (contact prolongé avec un patient non traité) ; curable, peu contagieuse. Cas autochtones aux USA liés aux <b>tatous</b>.</li>
<li><b>Paucibacillaire</b> (≤ 5 lésions, ≤ 1 nerf) : forme <b>tuberculoïde</b>, la plus fréquente, macules hypochromiques anesthésiques, gros troncs nerveux.</li>
<li><b>Multibacillaire</b> (≥ 6 lésions, plusieurs nerfs) : forme <b>lépromateuse</b>, lépromes surtout au visage, alopécie des sourcils, atteinte nerveuse bilatérale symétrique.</li>
<li>Complications : neuropathies (mains et pieds déformés, plaies), atteinte oculaire et cécité.</li></ul>

<h2>4. Mycobactéries atypiques (non tuberculeuses)</h2>
<p>Ubiquitaires, environnementales ; portes d'entrée digestive, cutanée ou respiratoire. <i>M. kansasii</i> est la plus sévère (même chez le non-immunodéprimé si inoculum élevé) ; les autres nécessitent inoculation, immunodépression ou lésion pulmonaire chronique.</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Atteinte</th><th>Cible</th><th>Exemples</th></tr>
<tr><td>Pulmonaire</td><td>Adulte avec lésion préexistante</td><td>Complexe avium (MAC), M. abscessus, M. xenopi</td></tr>
<tr><td>Cutanée, articulaire</td><td>Tous âges, post-chirurgie, injection, eau</td><td><b>M. marinum</b> (<b>granulome des aquariums</b>, poissons), M. chelonae</td></tr>
<tr><td>Ganglionnaire</td><td>Enfant (cervical unilatéral)</td><td>MAC</td></tr>
<tr><td>Disséminée</td><td>Immunodéprimé (VIH)</td><td>MAC</td></tr>
</table></div>
<div class="callout trap"><b>Piège (2023)</b>Le granulome des aquariums est dû à <b>M. marinum</b>, pas à M. chelonae.</div>
`,
  series: [
    [
      { k: 'fausse', q: 'Au sujet du diagnostic de la tuberculose :', annale: 'Examen 2021, Q7 (corrigé officiel)', src: 'Cours 2, diapositives 116 et 132 à 133',
        o: ['L\'antibiogramme ne peut être lancé qu\'une fois une culture obtenue, ce qui peut prendre plusieurs semaines.', 'Il est essentiellement clinique (toux, fièvre, sueurs nocturnes et perte de poids), les examens de laboratoire sont peu contributifs.', 'Le système GeneXpert permet, à partir d\'un échantillon respiratoire, la détection rapide (2 h) du génome de M. tuberculosis et de la résistance à la rifampicine.', 'L\'examen microscopique des échantillons respiratoires (coloration à l\'auramine) renseigne sur la contagiosité du patient.', 'La croissance de M. tuberculosis sur milieu de Löwenstein-Jensen (solide) est lente, de l\'ordre de 2 à 8 semaines. Les milieux de culture liquides permettent d\'améliorer ce délai.'],
        a: 1, exp: '<b>Faux</b> : la clinique est <b>non spécifique</b> ; le cours insiste « labo bactério fondamental : confirmation ». Les autres affirmations sont exactes.' },
      { k: 'fausse', q: 'Concernant les mycobactéries :', annale: 'Examen 2022, Q10', src: 'Cours 2, diapositives 121 à 133 et 150',
        o: ['Fatigue, fièvre, perte de poids inexpliquée, sueurs nocturnes et toux doivent faire évoquer une tuberculose.', 'Mycobacterium marinum est une mycobactérie atypique aquatique. Elle provoque une infection rare connue sous le nom de granulome des aquariums, qui affecte généralement les personnes en contact avec des poissons.', 'La transmission de la tuberculose s\'effectue par gouttelettes (postillons) quand on parle, rit ou chante. Un individu infecté (tuberculose active) contamine son entourage dans un rayon d\'environ 1,5 m.', 'La tuberculose disséminée, connue sous le nom de tuberculose miliaire, se caractérise par une large diffusion du bacille tuberculeux dans le corps humain et par la petite taille des granulomes, évoquant des grains de millet.', 'Des tests rapides de biologie moléculaire ont été développés, permettant la détection de M. tuberculosis et de la résistance à la rifampicine à partir d\'échantillons respiratoires en moins de 2 h (système GeneXpert).'],
        a: 2, exp: '<b>Faux</b> : la transmission est <b>aérienne</b> par droplet nuclei, qui restent en suspension et parcourent de longues distances (isolement « air »), contrairement aux gouttelettes qui retombent à 1-2 m.' },
      { k: 'fausse', q: 'Mycobactéries :', annale: 'Examen juin 2023, Q9', src: 'Cours 2, diapositives 119 à 133',
        o: ['La tuberculose peut atteindre d\'autres organes : mal de Pott (spondylodiscite, surtout du rachis thoracique inférieur), tuberculose ganglionnaire, etc.', 'La tuberculose est l\'une des dix principales causes de mortalité dans le monde : 1,6 million de décès par an, dont 300 000 chez les patients VIH+.', 'Tuberculose pulmonaire : fièvre (souvent sueurs nocturnes), toux chronique avec hémoptysies possibles, asthénie, anorexie et amaigrissement.', 'Parmi les sujets infectés, environ 10 % développeront une tuberculose active ; environ 90 % auront une infection tuberculeuse latente, asymptomatique et non contagieuse.', 'Un test de biologie moléculaire permet, à partir d\'un échantillon sanguin, de détecter M. tuberculosis en 2 h, ainsi que la résistance à la rifampicine.'],
        a: 4, exp: '<b>Faux</b> : le GeneXpert s\'effectue sur un échantillon <b>respiratoire</b> (expectoration, aspiration), pas sanguin.' },
      { k: 'fausse', q: 'Zoonoses :', annale: 'Examen juin 2023, Q14', src: 'Cours 2 et 5',
        o: ['Chlamydia psittaci provoque la psittacose, pneumonie rare mais probablement sous-estimée, présente chez les oiseaux (y compris domestiques : perroquets, perruches). La transmission se fait par inhalation de poussières de déjections d\'oiseaux infectés.', 'Mycobacterium chelonae provoque parfois un « granulome des aquariums », touchant les personnes en contact avec des poissons.', 'Le virus Zika est un Flavivirus transmis par des moustiques Aedes. Transmis à une femme enceinte, il peut infecter le fœtus et provoquer une microcéphalie.', 'Les Pasteurella font partie de la flore buccale des chats et des chiens. Transmission surtout par morsure, griffure ou léchage d\'une plaie ; cellulite locale pouvant évoluer en septicémie, surtout chez l\'immunodéprimé.', 'Les Campylobacter se retrouvent chez la plupart des animaux à sang chaud (volailles, bovins, porcins, animaux de compagnie). La viande de volaille insuffisamment cuite est une source majeure de contamination.'],
        a: 1, exp: '<b>Faux</b> : le granulome des aquariums est dû à <b>M. marinum</b>. M. chelonae est une mycobactérie à croissance rapide, plutôt impliquée dans des infections cutanées post-injection ou post-chirurgie.' },
      { k: 'une', q: 'Quelle propriété de la paroi des mycobactéries explique leur coloration par la fuchsine ou l\'auramine sans décoloration ?', src: 'Cours 2, diapositives 116 et 117',
        o: ['Absence de paroi (comme Mycoplasma)', 'Richesse en acides mycoliques', 'Capsule d\'acide hyaluronique épaisse', 'Membrane externe de type Gram négatif', 'Présence de spores résistantes'],
        a: 1, exp: 'La paroi riche en <b>acides mycoliques</b> retient le colorant malgré l\'acide et l\'alcool : ce sont des <b>BAAR</b>. Cette paroi explique aussi la croissance lente et la résistance aux antibiotiques.' }
    ],
    [
      { k: 'vraie', q: 'Physiopathologie de la tuberculose :', src: 'Cours 2, diapositives 121 à 123',
        o: ['Toutes les formes de tuberculose sont contagieuses, y compris osseuses.', 'Le granulome contient l\'infection : l\'hôte est asymptomatique et non contagieux.', 'La maladie survient majoritairement plus de 20 ans après le contage.', 'Le risque de transmission ne dépend pas du résultat de l\'examen direct.', 'L\'immunodépression protège de la caséification et de la dissémination.'],
        a: 1, exp: '<b>Vrai</b> : c\'est la tuberculose latente. Seules les formes pulmonaires (et laryngées) sont contagieuses ; la maladie survient surtout dans les <b>2 ans</b> ; un examen direct positif augmente le risque ; chez l\'immunodéprimé, le granulome se caséifie et se rompt.' },
      { k: 'fausse', q: 'Traitement de la tuberculose :', src: 'Cours 2, diapositive 134',
        o: ['Il associe isoniazide, rifampicine, éthambutol et pyrazinamide.', 'Il dure généralement 6 mois.', 'Il est prolongé en cas de résistance ou de forme neuroméningée.', 'La MDR-TB est résistante à l\'isoniazide et à la rifampicine.', 'La XDR-TB correspond à une résistance isolée à la rifampicine.'],
        a: 4, exp: '<b>Faux</b> : une résistance isolée à la rifampicine définit la <b>RR-TB</b>. La <b>XDR-TB</b> est une MDR (isoniazide + rifampicine) avec en plus une résistance aux <b>fluoroquinolones</b> et à <b>une molécule injectable</b> (amikacine, kanamycine, capréomycine).' },
      { k: 'une', q: 'Une spondylodiscite tuberculeuse du rachis thoracique inférieur porte le nom de :', src: 'Cours 2, diapositive 131 ; annale 2023 Q9',
        o: ['Mal de Pott', 'Érythème noueux', 'Miliaire', 'Maladie de Hansen', 'Granulome des aquariums'],
        a: 0, exp: 'Le <b>mal de Pott</b> touche surtout le rachis thoracique inférieur, plus rarement cervical ou lombaire, avec risque d\'abcès et de compression médullaire.' },
      { k: 'fausse', q: 'La lèpre :', src: 'Cours 2, diapositives 135 à 144 ; annale 2022 Q6',
        o: ['M. leprae a un tropisme pour la peau et les cellules de Schwann.', 'L\'incubation moyenne est de 5 ans, parfois bien plus.', 'La forme tuberculoïde est paucibacillaire (au plus 5 lésions).', 'Des cas autochtones aux USA ont été liés aux tatous.', 'La forme lépromateuse (multibacillaire) est la plus fréquente.'],
        a: 4, exp: '<b>Faux</b> : la forme la plus fréquente est la forme <b>tuberculoïde</b> (paucibacillaire : ≤ 5 lésions, ≤ 1 nerf).' },
      { k: 'fausse', q: 'Mycobactéries atypiques :', src: 'Cours 2, diapositives 148 à 150',
        o: ['Elles sont ubiquitaires et d\'origine environnementale.', 'M. kansasii peut infecter un sujet non immunodéprimé si l\'inoculum est élevé.', 'Le complexe avium donne des formes disséminées chez l\'immunodéprimé.', 'Les adénopathies cervicales unilatérales de l\'enfant sont une présentation classique.', 'Elles se transmettent essentiellement d\'homme à homme par voie aérienne.'],
        a: 4, exp: '<b>Faux</b> : les mycobactéries atypiques viennent de l\'<b>environnement</b> (eau, sol) ; la transmission interhumaine n\'est pas le mode habituel.' }
    ],
    [
      { k: 'une', q: 'Quelle proportion approximative des personnes infectées par M. tuberculosis développera une tuberculose maladie ?', src: 'Cours 2, diapositive 123',
        o: ['1 %', '10 %', '50 %', '90 %', '100 %'],
        a: 1, exp: 'Environ <b>10 %</b> développent la maladie (surtout dans les 2 ans), ≈ <b>90 %</b> gardent une infection latente asymptomatique et non contagieuse.' },
      { k: 'fausse', q: 'Des tests immunochromatographiques permettent souvent d\'obtenir un diagnostic microbiologique rapide. À ce sujet :', annale: 'Examen 2022 (2e session), Q9', src: 'Cours 2 et 4',
        o: ['L\'importante charge virale excrétée dans les selles lors d\'une infection par le rotavirus permet de détecter ce virus en environ 15 minutes à l\'aide de tests immunochromatographiques.', 'Les tests antigéniques détectant le SARS-CoV-2 doivent être réalisés endéans les 5 jours suivant l\'apparition des symptômes, sans quoi le risque d\'un résultat faux négatif s\'accroît.', 'Des tests rapides réalisés sur échantillons de selles permettent de détecter la présence de Clostridium (aujourd\'hui appelé Clostridioides) difficile et la production, par cette bactérie, des toxines A et B.', 'En l\'absence d\'une bande contrôle, un test immunochromatographique doit être considéré comme invalide, qu\'une bande colorée apparaisse ou non au niveau de la zone de test.', 'Le GeneXpert est un test immunochromatographique permettant de mettre en évidence la présence de M. tuberculosis dans un échantillon respiratoire et de déterminer rapidement si la souche est résistante ou non à la rifampicine.'],
        a: 4, exp: '<b>Faux</b> : le GeneXpert est une <b>PCR</b> automatisée (biologie moléculaire), pas un test immunochromatographique.' },
      { k: 'fausse', q: 'Épidémiologie de la tuberculose (données du cours) :', src: 'Cours 2, diapositive 119',
        o: ['Environ 10 millions de nouveaux cas par an.', 'Environ 1,6 million de décès dont 300 000 chez des VIH+.', 'Deux tiers des cas proviennent de 8 pays.', 'Les décès ont diminué de 42 % entre 2000 et 2017.', 'La moitié des cas de MDR-TB sont en Europe de l\'Ouest.'],
        a: 4, exp: '<b>Faux</b> : 50 % des MDR-TB se trouvent en <b>Inde, Chine et Fédération de Russie</b>.' },
      { k: 'vraie', q: 'Lèpre lépromateuse :', src: 'Cours 2, diapositive 142',
        o: ['Elle est paucibacillaire, avec au plus 5 lésions cutanées bien limitées.', 'Lépromes du visage, infiltration du nez et des oreilles, atteinte nerveuse symétrique.', 'C\'est la forme clinique la plus fréquente, surtout chez l\'enfant.', 'L\'atteinte nerveuse y est plus marquée et plus asymétrique que dans la forme tuberculoïde.', 'La charge bacillaire y est nulle ou faible, d\'où un frottis négatif.'],
        a: 1, exp: '<b>Vrai</b> : forme <b>multibacillaire</b> (≥ 6 lésions), charge bacillaire importante, atteinte nerveuse diffuse et symétrique mais <b>plus discrète</b> que dans la forme tuberculoïde, qui est la plus fréquente.' },
      { k: 'fausse', q: 'Infections cutanées :', annale: 'Inspiré de l\'examen 2022 (2e session), Q11d', src: 'Cours 2, diapositive 150',
        o: ['Certaines mycobactéries des poissons sont transmissibles à l\'homme.', 'Les loisirs aquatiques, la pêche et l\'aquariophilie sont des facteurs de risque.', 'Les lésions cutanées peuvent avoir une évolution invalidante.', 'M. marinum en est l\'exemple type.', 'M. kansasii est l\'agent type du granulome des aquariums.'],
        a: 4, exp: '<b>Faux</b> : l\'agent type est <b>M. marinum</b>. M. kansasii est la mycobactérie atypique la plus sévère, capable d\'infecter un sujet non immunodéprimé si l\'inoculum est élevé (atteinte pulmonaire).' }
    ],
    [
      { k: 'vraie', q: 'Examen direct d\'une expectoration à l\'auramine :', src: 'Cours 2 ; annale 2021 Q7',
        o: ['Il permet de lancer l\'antibiogramme immédiatement.', 'Il renseigne sur la contagiosité du patient.', 'Il distingue M. tuberculosis des mycobactéries atypiques.', 'Il détecte la résistance à la rifampicine.', 'Un examen direct négatif exclut une tuberculose pulmonaire.'],
        a: 1, exp: '<b>Vrai</b> : un examen direct positif et riche signe un patient bacillifère. Il ne distingue pas les espèces (tous les BAAR se colorent), ne renseigne pas sur la résistance (c\'est le GeneXpert ou l\'antibiogramme après culture) et un résultat négatif n\'exclut pas la maladie (sensibilité limitée).' },
      { k: 'fausse', q: 'Formes cliniques de la tuberculose :', src: 'Cours 2, diapositives 124 à 131',
        o: ['La primo-infection est souvent asymptomatique.', 'La miliaire résulte d\'une dissémination hématogène chez l\'immunodéprimé.', 'Les lobes les mieux ventilés (sommets, segments postérieurs) sont atteints en priorité.', 'La tuberculose ganglionnaire donne une adénopathie cervicale pouvant fistuliser.', 'La primo-infection se complique souvent de bronchectasies.'],
        a: 4, exp: '<b>Faux</b> : ces complications de la primo-infection sont <b>rares</b>. Elle est souvent asymptomatique ou se limite à une fièvre modérée, un érythème noueux ou une pleurésie spontanément résolutive.' },
      { k: 'une', q: 'Un aquariophile présente des nodules ulcérés d\'évolution lente sur le dos de la main. Quel germe ?', src: 'Cours 2, diapositive 150 ; annale 2022 Q10',
        o: ['M. marinum', 'M. leprae', 'M. tuberculosis', 'Pasteurella multocida', 'Vibrio cholerae'],
        a: 0, exp: '<b>M. marinum</b> : granulome des aquariums, contact avec des poissons ou de l\'eau d\'aquarium.' },
      { k: 'fausse', q: 'Culture des mycobactéries :', src: 'Cours 2, diapositive 116 ; annale 2021 Q7',
        o: ['La croissance est lente, de l\'ordre de plusieurs semaines.', 'Elle se fait sur milieux solides et sur milieux liquides.', 'Le milieu de Löwenstein-Jensen est un milieu solide.', 'Les milieux liquides raccourcissent le délai de détection.', 'L\'antibiogramme se fait directement sur l\'expectoration, sans culture.'],
        a: 4, exp: '<b>Faux</b> : l\'antibiogramme ne peut être lancé <b>qu\'une fois la culture obtenue</b>, ce qui prend plusieurs semaines (proposition corrigée vraie en 2021). Seule la résistance à la rifampicine est détectée directement, par GeneXpert.' },
      { k: 'fausse', q: 'Mycobactéries et VIH :', src: 'Cours 2 ; cours 5',
        o: ['La tuberculose est une infection opportuniste fréquente du VIH au stade sida.', 'Environ 9 % des nouveaux cas de tuberculose concernent des personnes VIH+.', 'Le complexe avium donne des infections disséminées chez l\'immunodéprimé.', 'La miliaire est favorisée par l\'immunodépression cellulaire.', 'La moitié des 1,6 million de décès annuels par tuberculose touchent des VIH+.'],
        a: 4, exp: '<b>Faux</b> : ≈ <b>300 000</b> décès sur 1,6 million (moins d\'un cinquième) concernent des VIH+. Le chiffre modifié est le piège typique.' }
    ]
  ]
});
