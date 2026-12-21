MB.add({
  id: 'respi', n: 11, group: 'Virus d\'intérêt médical', title: 'Virus respiratoires et digestifs (grippe, RSV, oreillons, adénovirus, COVID-19, norovirus, rotavirus)', stars: 3,
  exam: '≈ 14 questions ou propositions sur 74 (COVID-19 dans 4 sessions)', src: 'Cours 4, diapositives 38 à 143',
  synth: `
<h2>1. Grippe (Orthomyxoviridae)</h2>
<p>Virus enveloppé, 80-120 nm, génome ARN <b>segmenté en 8</b> ; hémagglutinine (HA, attachement) et neuraminidase (NA, libération). Influenza A (18 HA, 11 NA ; sous-types humains H1N1, H3N2), B (pas de pandémie), C (7 segments, formes modérées).</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th></th><th>Drift (glissement)</th><th>Shift (cassure)</th></tr>
<tr><td>Apparition</td><td>Progressive, continue</td><td>Brusque</td></tr>
<tr><td>Mécanisme</td><td>Mutations ponctuelles (ARN polymérase sans correction)</td><td><b>Réassortiment</b> de segments entre virus</td></tr>
<tr><td>Résultat</td><td>Nouveaux variants</td><td>Nouveau sous-type (HA ou NA entièrement nouvelle)</td></tr>
<tr><td>Immunité</td><td>Protection croisée partielle</td><td>Toute la population est sensible</td></tr>
<tr><td>Conséquence</td><td><b>Épidémies annuelles</b></td><td><b>Pandémies</b> tous les 10-30 ans</td></tr>
<tr><td>Virus</td><td>A et B</td><td>A seulement</td></tr>
</table></div>
<ul><li>Pic hivernal (régions tempérées) ; 5-10 % des adultes et 20-30 % des enfants atteints chaque année ; 250 000 à 500 000 décès.</li>
<li>Transmission respiratoire (gouttelettes) et manuportée ; contagieux de 1 j avant à 6 j après les symptômes ; incubation ≈ 48 h ; fièvre 38-40 °C, guérison en 7-10 j.</li>
<li><b>Groupes à risque</b> : &lt; 5 ans (surtout &lt; 2 ans), ≥ 65 ans, femmes enceintes (T3 maternel, T1 fœtal), asthme, diabète, cardiopathie, cancer, VIH.</li>
<li>Complications : surinfection bactérienne (pneumocoque, S. aureus, S. pyogenes), <b>ARDS</b> (grippe maligne). Vaccin recommandé aux personnes à risque et fortement conseillé aux soignants.</li></ul>

<h2>2. Autres virus respiratoires</h2>
<div class="grid2">
<div class="box"><h4>Rhinovirus (Picornaviridae)</h4>&gt; 100 sérotypes (pas d'immunité durable) ; 50 % des infections des voies respiratoires supérieures ; réplication à 33 °C dans l'épithélium nasal ; rhume banal 7 j, peu de fièvre ; complications : otites moyennes, sinusites, bronchiolites, exacerbation d'asthme.</div>
<div class="box"><h4>RSV (Pneumoviridae)</h4><b>Cause la plus fréquente d'infection respiratoire du nourrisson</b> : 50 % infectés avant 1 an ; pics hivernaux ; sécrétions et objets (survie 6 h) ; <b>bronchiolite</b> (bouchons de mucus et fibrine), pneumonie ; vaccination récente (femme enceinte, sujet âgé). Parainfluenzavirus : 2<sup>e</sup> cause chez le nourrisson.</div>
<div class="box"><h4>Oreillons (Rubulavirus)</h4>Strictement humain, un sérotype, tropisme glandulaire ; contagieux 7 j avant les symptômes ; <b>parotidite</b> bilatérale asymétrique ; complications rares mais graves, surtout à l'adolescence et chez l'adulte : <b>orchite (stérilité)</b>, méningite, surdité. Vaccin <b>ROR</b> (12 mois et 7-8 ans).</div>
<div class="box"><h4>Adénovirus</h4>ADN, nu ; &gt; 50 sérotypes : syndrome <b>adéno-pharyngo-conjonctival</b> ; formes graves (AdV 7, mortalité 30 %, séquelles pulmonaires) ; épidémies de pharyngites tous les 4-5 ans (<b>3, 7</b>) ; kératoconjonctivites (<b>8, 19, 37</b>), conjonctivites des piscines ; cystites hémorragiques (11) ; <b>entérites de l'enfant : 40 et 41</b> ; disséminé chez l'immunodéprimé (83 % de mortalité).</div>
</div>
<div class="callout trap"><b>Piège (2023)</b>« Les adénovirus <b>40 et 41</b> sont responsables d'épidémies de pharyngites tous les 4-5 ans » : faux, ce sont les sérotypes <b>entériques</b> (diarrhée de l'enfant).</div>

<h2>3. Coronavirus et COVID-19</h2>
<p>7 coronavirus humains dont 5 découverts au XXI<sup>e</sup> siècle ; SARS-CoV, MERS-CoV et SARS-CoV-2 sont des <b>bêtacoronavirus</b>. Chez l'animal : atteintes respiratoires, digestives, hépatiques, neurologiques ; chez l'homme surtout respiratoires. Cycle : fixation de la protéine S au <b>récepteur ACE2</b>, fusion, traduction, réplication, assemblage, bourgeonnement, exocytose.</p>
<div class="flow">
<div class="st"><b>Incubation</b>≤ 14 j, généralement J4-5 (Omicron ≈ J3)</div>
<div class="st"><b>Asymptomatiques</b>≈ 1/3 ; transmission pré- et asymptomatique documentée (59 % selon l'ECDC)</div>
<div class="st"><b>Sévérité</b>légère 81 %, sévère 14 %, critique 5 %</div>
<div class="st red"><b>Complications</b>ARDS, thromboses, cœur, neuro, inflammation (MIS-C), surinfections</div>
</div>
<div class="grid2">
<div class="box"><h4>Clinique</h4>Toux (50 %), fièvre (43 %), myalgies, céphalées ; <b>aucun signe spécifique</b> ne distingue le COVID des autres viroses (même si anosmie et agueusie y sont plus fréquentes) ; dyspnée vers J7 évocatrice. <b>Anosmie et agueusie indépendantes de la congestion nasale</b> (atteinte des bulbes olfactifs).</div>
<div class="box"><h4>Peau</h4>Rash morbilliforme (22 %), <b>engelures</b> (18 % ; adolescents et jeunes adultes, sans froid, tardives ; réaction inflammatoire à l'interféron, marche pieds nus), urticaire (16 %).</div>
<div class="box"><h4>Thromboses</h4>TVP et embolies, 10-40 % en soins intensifs ; facteurs : <b>sexe masculin, obésité, diabète, HTA, âge</b>.</div>
<div class="box"><h4>Autres</h4><b>MIS-C / PIMS</b> chez l'enfant (fièvre persistante, atteinte multi-organes, hospitalisation) ; Guillain-Barré ; co-infections 8 %, surinfections 20 % (Klebsiella, pneumocoque, S. aureus, Acinetobacter ; aspergillose). Facteurs de forme grave : âge, comorbidités, grossesse, statut vaccinal, variant ; les <b>immunodéprimés sont à risque</b>.</div>
</div>
<p><b>Post-COVID</b> (définition OMS 2021) : fatigue, dyspnée, troubles cognitifs persistants. <b>Réinfection</b> : une PCR positive ne la prouve pas (ARN persistant) : <b>séquençage</b> nécessaire. Une infection naturelle ne dispense pas de la vaccination.</p>
<div class="callout key"><b>Tests antigéniques rapides</b>Tests <b>immunochromatographiques</b> (séparation de l'analyte selon son affinité pour une phase mobile et une phase stationnaire) sur prélèvement nasopharyngé ; à réaliser <b>dans les 5 jours</b> suivant les symptômes ; sans bande contrôle, le test est invalide.</div>

<h2>4. Gastro-entérites virales</h2>
<div class="tbl-wrap"><table class="tbl">
<tr><th></th><th>Norovirus (Caliciviridae)</th><th>Rotavirus (Reoviridae)</th><th>Adénovirus 40/41</th></tr>
<tr><td>Cible</td><td><b>Tous âges</b> ; 1<sup>re</sup> cause de gastro-entérite, &gt; 50 % des épidémies</td><td><b>Enfant 6 mois - 2 ans</b> : 1<sup>re</sup> cause de diarrhée sévère</td><td>Enfant : 6-8 % des diarrhées</td></tr>
<tr><td>Saison</td><td><b>Hiver</b> (octobre-mars)</td><td>Hiver</td><td>Toute l'année</td></tr>
<tr><td>Contagiosité</td><td>Dose infectante faible, 10<sup>9</sup> copies/g, virus nu résistant (60 °C, désinfectants, surfaces &gt; 7 j), vomissements en jet (aérosols jusqu'à 3 m) ; taux d'attaque ≈ 90 %</td><td>10<sup>12</sup> particules/g ; excrétion de 2 j avant à 10 j après</td><td>Excrétion asymptomatique</td></tr>
<tr><td>Clinique</td><td>Incubation 48 h ; vomissements et diarrhée 2-4 j ; déshydratation aux âges extrêmes</td><td>Incubation &lt; 48 h ; diarrhée, fièvre, vomissements ; déshydratation ; 1<sup>er</sup> épisode le plus sévère</td><td>Vomissements surtout, parfois invagination</td></tr>
<tr><td>Diagnostic</td><td><b>RT-PCR</b> (référence) ; EIA <b>seulement en situation épidémique</b> (manque de sensibilité ; VPP liée à la prévalence)</td><td><b>Test immunochromatographique</b> sur selles (≈ 15 min)</td><td>PCR</td></tr>
<tr><td>Prévention</td><td>Hygiène, eau de Javel, fermeture d'unité en cas d'épidémie hospitalière</td><td><b>Vaccin oral dès 2 mois</b> : &gt; 4000 hospitalisations évitées par an en Belgique</td><td></td></tr>
</table></div>
<div class="callout trap"><b>Pièges</b>Norovirus « pic estival » : faux (2022). EIA « recommandé pour les cas sporadiques communautaires » : faux (2021). Sapovirus (Caliciviridae) est un agent de gastro-entérite, pas de fièvre hémorragique (2022).</div>
<details class="case"><summary>Dans un service de gériatrie, 12 patients et 5 soignants vomissent en 48 h, en janvier. Germe probable, test et mesure ?</summary>
<div class="ans"><b>Norovirus</b> : saison froide, taux d'attaque élevé chez patients et soignants. Confirmation par <b>RT-PCR</b> (l'EIA est acceptable en contexte épidémique). Mesures : hygiène des mains, désinfection à l'eau de Javel, isolement ; souvent <b>fermeture de l'unité</b>.</div></details>
`,
  series: [
    [
      { k: 'fausse', q: 'À propos de la COVID-19 :', annale: 'Examen 2022, Q8', src: 'Cours 4, diapositives 95 à 110',
        o: ['Des engelures ont été rapportées chez de jeunes patients atteints de COVID-19, pouvant être liées à une réaction inflammatoire mais aussi à des modifications d\'habitudes (marcher pieds nus).', 'Les principaux facteurs de risque de thrombose chez les patients atteints de COVID-19 sont : sexe masculin, obésité, diabète, hypertension artérielle et âge élevé.', 'Des complications inflammatoires de la COVID-19 ont été documentées chez les enfants, qu\'on appelle MIS-C ou PIMS. Les patients montrent de la fièvre persistante, de la fatigue et des signes et symptômes traduisant l\'atteinte de plusieurs organes. Leur état requiert une hospitalisation.', 'L\'obstruction et la congestion importantes des voies respiratoires supérieures de patients COVID-19 positifs engendrent une anosmie sévère permettant de discriminer cette infection des viroses respiratoires comme la grippe ou l\'infection par RSV.', 'Pour attester d\'une réinfection par le SARS-CoV-2, un séquençage est nécessaire. En effet, chez certains patients, les PCR peuvent rester positives sur de longues périodes de temps.'],
        a: 3, exp: '<b>Faux</b> deux fois : l\'anosmie est <b>indépendante</b> de la congestion (atteinte des bulbes olfactifs), et aucun signe ne permet de discriminer le COVID des autres viroses respiratoires.' },
      { k: 'fausse', q: 'Infections respiratoires :', annale: 'Examen juin 2023, Q7', src: 'Cours 4, diapositives 48, 60, 74, 101 et cours 2 (P. aeruginosa)',
        o: ['La congestion nasale n\'explique pas les pertes de goût (agueusie) et d\'odorat (anosmie) observées au cours de l\'infection par le SARS-CoV-2.', 'Le virus respiratoire syncytial est la cause la plus fréquente d\'infections respiratoires chez les nourrissons et jeunes enfants ; la moitié sont infectés durant la première année. Risque de pneumonie ou de bronchiolite.', 'La grippe peut se compliquer (pneumonie, ARDS) dans des groupes à risque : moins de 5 ans, 65 ans et plus, femmes enceintes, etc.', 'Les adénovirus 40 et 41 sont responsables d\'épidémies de pharyngites tous les 4 à 5 ans, touchant enfants et adultes, avec possibles pneumonies.', 'P. aeruginosa provoque des infections chroniques chez les patients mucoviscidosiques ; les biofilms pulmonaires rendent l\'éradication quasi impossible et favorisent la résistance.'],
        a: 3, exp: '<b>Faux</b> : les adénovirus <b>40 et 41</b> (sous-groupe F) causent des <b>entérites</b> de l\'enfant. Les épidémies de pharyngites tous les 4-5 ans relèvent du sous-groupe B (3, 7).' },
      { k: 'vraie', q: 'Diagnostic microbiologique du SARS-CoV-2 : au sujet des tests antigéniques rapides :', annale: 'Examen 2021, Q2 (corrigé officiel)', src: 'Cours 4 ; diagnostic rapide',
        o: ['Comme ils pourraient engendrer une fausse réassurance, ils ne sont toujours pas rendus disponibles en pharmacie.', 'Ces tests antigéniques sont réalisés sur un échantillon de sang total collecté par piqûre au bout du doigt.', 'Leur principe repose sur la séparation de l\'analyte en raison d\'une affinité différente pour une phase mobile et une phase stationnaire (tests immunochromatographiques).', 'En raison de leur mauvaise spécificité, un résultat positif nécessite toujours une confirmation par un test de PCR.', 'Il est recommandé d\'utiliser les tests antigéniques de seconde génération uniquement chez les patients dont les symptômes se sont déclarés depuis minimum 10 jours.'],
        a: 2, exp: '<b>Vrai</b> : principe de l\'immunochromatographie. Ils se font sur prélèvement nasal, ont une bonne spécificité, sont disponibles en pharmacie et doivent être faits <b>dans les 5 jours</b> après les symptômes.' },
      { k: 'fausse', q: 'Au sujet des gastro-entérites infectieuses :', annale: 'Examen 2021, Q12 (corrigé officiel)', src: 'Cours 1, 2 et 4',
        o: ['Les ETEC ou E. coli entérotoxinogènes, cause majeure de diarrhée du voyageur, sont à l\'origine d\'un syndrome cholériforme.', 'La persistance de C. difficile dans l\'environnement hospitalier résulte de sa capacité à sporuler et donc à survivre à des conditions environnementales défavorables.', 'Les sérogroupes O1 et O139 de V. cholerae, généralement producteurs de toxine cholérique, sont les plus fréquemment en cause dans les épidémies de choléra.', 'L\'utilisation d\'enzyme-immunoessais (EIA) est recommandée pour le diagnostic d\'infection à norovirus dans le cas d\'infections gastro-intestinales sporadiques communautaires.', 'Le rotavirus est la principale cause de gastro-entérite sévère chez les enfants et une cause importante de mortalité infantile dans les pays en développement.'],
        a: 3, exp: '<b>Faux</b> : l\'EIA manque de sensibilité ; il n\'est utilisé qu\'en <b>situation épidémique</b> (nombreux échantillons, prévalence élevée). La <b>RT-PCR</b> est la référence.' },
      { k: 'fausse', q: 'COVID-19 :', annale: 'Souvenirs d\'examen janvier 2024 (reconstruit)', src: 'Cours 4, diapositives 81 à 108',
        o: ['SARS-CoV, MERS-CoV et SARS-CoV-2 sont des bêtacoronavirus.', 'La congestion nasale n\'est pas responsable de la perte du goût et de l\'odorat.', 'Avant le SARS-CoV-2, les coronavirus humains donnaient surtout des atteintes respiratoires, ceux des animaux des atteintes variées.', 'Diabète, obésité, grossesse et maladies cardiaques sont des facteurs de risque de forme grave.', 'La fixation du virus se fait sur le récepteur CD4 des lymphocytes.'],
        a: 4, exp: '<b>Faux</b> : le SARS-CoV-2 se fixe sur le récepteur <b>ACE2</b>. CD4 est le récepteur du VIH.' }
    ],
    [
      { k: 'fausse', q: 'Grippe : drift et shift.', src: 'Cours 4, diapositive 41',
        o: ['Le drift résulte de mutations ponctuelles d\'un ARN instable, sans correction.', 'Le drift explique les épidémies annuelles.', 'Le shift résulte d\'une recombinaison (réassortiment) et crée un nouveau sous-type.', 'Le shift peut causer des pandémies tous les 10 à 30 ans.', 'Le shift concerne surtout l\'influenza B.'],
        a: 4, exp: '<b>Faux</b> : le shift ne concerne que l\'influenza <b>A</b>, seul à avoir de nombreux sous-types et un large spectre d\'hôtes. Influenza B ne donne pas de pandémie.' },
      { k: 'fausse', q: 'De nombreuses maladies infectieuses peuvent être prévenues par la vaccination. À ce sujet :', annale: 'Examen 2022 (2e session), Q12', src: 'Cours 2, 3, 4 et 5',
        o: ['L\'introduction en Belgique, dans les années 1990, d\'une vaccination contre Haemophilus de type b a permis de diminuer de manière drastique le nombre d\'infections invasives causées par cette bactérie. Aujourd\'hui, la majorité des infections invasives sont causées par des souches non typables.', 'La vaccination contre la rougeole est très efficace et protège de la maladie dans près de 99 % des cas après 2 doses de vaccin. La première est administrée à 12 mois et la seconde à 7-8 ans.', 'Il n\'est pas nécessaire de se faire vacciner contre le SARS-CoV-2 si on a contracté naturellement l\'infection. L\'intensité et la durée de la réponse immunitaire faisant suite à l\'infection sont suffisantes pour prévenir une nouvelle infection.', 'La vaccination contre la grippe est recommandée aux personnes à risque, est fortement conseillée aux prestataires de soins et permet de limiter la transmission du virus, que ce soit à leurs patients ou à leurs proches.', 'La vaccination contre la fièvre jaune est fortement recommandée à tous les voyageurs se rendant dans un pays où la maladie est endémique. La vaccination est même obligatoire dans certains pays et est exigée pour l\'entrée sur le territoire.'],
        a: 2, exp: '<b>Faux</b> : les réinfections existent (surtout par Omicron sur un autre variant) ; l\'immunité naturelle n\'est ni suffisante ni durable pour s\'en passer.' },
      { k: 'une', q: 'Un nourrisson de 4 mois présente en hiver une détresse respiratoire avec sifflements et encombrement bronchique. Quel virus en premier ?', src: 'Cours 4, diapositives 60 et 61',
        o: ['Rhinovirus', 'RSV', 'Rotavirus', 'Norovirus', 'Virus ourlien'],
        a: 1, exp: 'Le <b>RSV</b> est la première cause d\'infection respiratoire du nourrisson (bronchiolite par bouchons de mucus et fibrine), avec des pics hivernaux.' },
      { k: 'fausse', q: 'Norovirus :', src: 'Cours 4, diapositives 115 à 132 ; annale 2023 Q13c',
        o: ['C\'est la cause la plus fréquente de gastro-entérite tous âges confondus.', 'Il cause plus de 50 % des épidémies de gastro-entérite en Amérique du Nord et en Europe.', 'Il résiste à la chaleur jusqu\'à 60 °C et aux désinfectants classiques.', 'Les vomissements en jet favorisent une transmission par aérosols.', 'C\'est un virus enveloppé, rapidement détruit sur les surfaces.'],
        a: 4, exp: '<b>Faux</b> : le norovirus est un virus <b>nu</b>, très résistant (surfaces plus de 7 jours, aliments congelés jusqu\'à 6 mois).' },
      { k: 'vraie', q: 'Rotavirus :', annale: 'Inspiré des examens 2022 Q3 et 2023 Q2', src: 'Cours 4, diapositives 136 à 141',
        o: ['La vaccination orale est recommandée à partir de l\'âge de 2 ans, en une seule dose.', 'Première cause de diarrhée sévère du jeune enfant, il est ciblé par un vaccin oral.', 'Le pic est estival dans les régions tempérées, comme pour les entérovirus.', 'Les réinfections sont plus graves que le premier épisode, faute d\'immunité.', 'Le diagnostic nécessite une culture virale sur cellules pendant 3 semaines.'],
        a: 1, exp: '<b>Vrai</b>. Le vaccin est recommandé <b>dès 2 mois</b> ; pic <b>hivernal</b> ; le premier épisode est le plus sévère ; diagnostic par test immunochromatographique rapide.' }
    ],
    [
      { k: 'fausse', q: 'Oreillons :', src: 'Cours 4, diapositives 67 à 70 ; annale 2023 Q2e',
        o: ['Le virus est strictement humain à tropisme glandulaire.', 'La contagiosité commence 7 jours avant les symptômes, ce qui rend la transmission difficile à contrôler.', 'Les complications (orchite, surdité, méningite) sont plus graves à l\'adolescence et chez l\'adulte.', 'La vaccination fait partie du ROR.', 'La vaccination est combinée à celle contre le HPV vers 14 ans.'],
        a: 4, exp: '<b>Faux</b> : la vaccination contre les oreillons fait partie du <b>ROR</b> (12 mois et 7-8 ans). Le HPV se vaccine entre 9 et 14 ans, séparément.' },
      { k: 'une', q: 'Quel est le récepteur cellulaire du SARS-CoV-2 ?', src: 'Cours 4, diapositive 83',
        o: ['CD4', 'ACE2', 'Ganglioside GM1', 'Acide sialique uniquement', 'CCR5'],
        a: 1, exp: '<b>ACE2</b> (enzyme de conversion de l\'angiotensine 2). Le dysfonctionnement du système rénine-angiotensine contribue aussi aux complications neurologiques.' },
      { k: 'fausse', q: 'Adénovirus :', src: 'Cours 4, diapositives 72 à 78 et 143 ; annale 2022 Q15',
        o: ['La plupart des infections respiratoires donnent un syndrome adéno-pharyngo-conjonctival.', 'Les formes respiratoires graves, souvent liées à l\'AdV 7, ont une mortalité d\'environ 30 %.', 'Les sérotypes 8, 19 et 37 causent des kératoconjonctivites.', 'Des conjonctivites épidémiques sont transmises par l\'eau des piscines.', 'Les adénovirus sont des virus à ARN enveloppés, fragiles.'],
        a: 4, exp: '<b>Faux</b> : les adénovirus sont des virus à <b>ADN</b>, <b>nus</b> (capside de 252 capsomères), donc résistants.' },
      { k: 'vraie', q: 'COVID-19 et immunodépression :', annale: 'Inspiré de l\'examen juin 2023, Q1b', src: 'Cours 4, diapositives 89 à 92',
        o: ['Les immunodéprimés sont protégés des formes sévères grâce à une moindre tempête cytokinique.', 'Les immunodéprimés sont à risque de forme sévère et d\'infections fongiques secondaires.', 'Les surinfections bactériennes concernent environ 80 % des patients.', 'Une PCR positive trois mois après la guérison suffit à affirmer une réinfection.', 'Les engelures s\'observent surtout chez des patients âgés atteints de formes graves.'],
        a: 1, exp: '<b>Vrai</b> (l\'affirmation inverse était fausse en 2023). Surinfections ≈ <b>20 %</b> (co-infections 8 %) ; une réinfection exige un <b>séquençage</b> ; les engelures touchent <b>adolescents et jeunes adultes</b> avec COVID léger.' },
      { k: 'fausse', q: 'Grippe saisonnière :', src: 'Cours 4, diapositives 43 à 50',
        o: ['L\'incubation est courte, environ 48 h.', 'La contagiosité va de 1 jour avant à 6 jours après les symptômes.', 'Le virus favorise les surinfections bactériennes (pneumocoque, S. aureus, S. pyogenes).', 'Chez la femme enceinte, le risque d\'hospitalisation maternelle est majoré au 3e trimestre.', 'Les enfants de moins de 5 ans ne sont pas un groupe à risque.'],
        a: 4, exp: '<b>Faux</b> : les <b>moins de 5 ans</b>, et surtout de moins de 2 ans, sont un groupe à risque.' }
    ],
    [
      { k: 'une', q: 'Quel test donne en ≈ 15 minutes un diagnostic de gastro-entérite à rotavirus chez un nourrisson ?', src: 'Cours 4, diapositive 140 ; annale 2022 (2e session) Q9',
        o: ['Culture cellulaire des selles', 'Immunochromatographie sur selles', 'Sérologie IgM et IgG', 'Hémocultures aéro-anaérobies', 'Recherche d\'antigène sur sang (EIA)'],
        a: 1, exp: 'L\'excrétion massive (10<sup>12</sup> particules/g de selles) permet la détection rapide de l\'antigène par <b>immunochromatographie</b>.' },
      { k: 'fausse', q: 'Rhinovirus :', src: 'Cours 4, diapositives 54 à 57',
        o: ['Plus de 100 sérotypes, sans immunité croisée.', 'Responsable d\'environ 50 % des infections des voies respiratoires supérieures.', 'Réplication optimale à 33 °C dans l\'épithélium nasal.', 'Peut favoriser otites moyennes, sinusites et exacerbations d\'asthme.', 'Responsable d\'une fièvre élevée prolongée dans la majorité des cas.'],
        a: 4, exp: '<b>Faux</b> : le rhume banal dure ≈ 7 jours, avec <b>peu ou pas de fièvre</b>.' },
      { k: 'fausse', q: 'COVID-19 : manifestations neurologiques et cutanées.', src: 'Cours 4, diapositives 95 à 104',
        o: ['Les troubles du goût et de l\'odorat sont précoces et fréquents.', 'Ils sont souvent résolutifs en 2 semaines, parfois persistants.', 'L\'encéphalopathie aiguë fait partie des complications des patients hospitalisés.', 'Les engelures surviennent chez des adolescents et jeunes adultes, même sans exposition au froid.', 'Les engelures sont le signe le plus précoce de l\'infection.'],
        a: 4, exp: '<b>Faux</b> : les engelures sont <b>tardives</b> (1 à 4 semaines), chez des COVID légers avec peu d\'anticorps.' },
      { k: 'vraie', q: 'Une piste de diagnostic pour une diarrhée de nourrisson associée à des vomissements prédominants, toute l\'année, avec parfois invagination intestinale :', src: 'Cours 4, diapositive 143',
        o: ['Adénovirus 40 et 41', 'Adénovirus 8', 'Rhinovirus', 'Virus de la grippe B', 'RSV'],
        a: 0, exp: 'Les adénovirus <b>40 et 41</b> causent 6-8 % des diarrhées de l\'enfant, avec vomissements (80 %) et parfois invagination par adénite mésentérique.' },
      { k: 'fausse', q: 'Sévérité et mortalité de la COVID-19 :', src: 'Cours 4, diapositives 85 à 92',
        o: ['Environ 81 % des formes symptomatiques sont légères.', 'L\'IFR (létalité par infection) augmente fortement avec l\'âge.', 'Le risque est plus élevé chez les non vaccinés.', 'L\'âge médian des hospitalisés variait entre 49 et 56 ans.', 'La mortalité hospitalière est inférieure à celle de la grippe.'],
        a: 4, exp: '<b>Faux</b> : la mortalité hospitalière du COVID était <b>plus élevée</b> que celle de la grippe.' }
    ]
  ]
});
