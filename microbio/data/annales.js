/* Annales complètes : chaque examen est rejouable dans son ordre d'origine (vue « Annales »).
   Les questions déjà présentes dans les chapitres sont retrouvées par leur étiquette « Examen …, Qn » ;
   seules les questions absentes des chapitres sont écrites ici, mot pour mot (orthographe corrigée). */
MB.annales = [
  { id: 'e2021', label: '2021', title: 'Examen de mai 2021', note: 'Copie Moodle avec le corrigé officiel de la Dre Martiny.', match: 'Examen 2021' },
  { id: 'e2022', label: '2022', title: 'Examen de juin 2022', note: 'Retranscription d\'étudiants ; corrigé établi d\'après le cours.', match: 'Examen 2022' },
  { id: 'e2022b', label: '2022 · 2e session', title: 'Examen de 2022, seconde session', note: 'Retranscription d\'étudiants (14 questions) ; corrigé établi d\'après le cours.', match: 'Examen 2022 (2e session)' },
  { id: 'e2023', label: 'Juin 2023', title: 'Examen de juin 2023', note: 'Retranscription d\'étudiants ; corrigé établi d\'après le cours.', match: 'Examen juin 2023' }
];

MB.annalesExtra = [
  { ch: 'respi', k: 'fausse', annale: 'Examen juin 2023, Q2', src: 'Cours 1 (pneumocoque), cours 2 (Haemophilus), cours 4 (rotavirus, oreillons), cours 5 (rage)',
    q: 'Maladies à prévention vaccinale :',
    o: ['Haemophilus influenzae de type b (Hib) cause habituellement une infection bénigne (otite, sinusite), mais peut causer une infection plus grave s\'il passe dans la circulation sanguine ou le SNC. Le nombre de cas dus à l\'Hib a considérablement diminué grâce à la vaccination introduite en Belgique dans les années 1990.',
        'Le rotavirus est la principale cause de diarrhée sévère chez les jeunes enfants. Il sévit dans nos régions selon un mode épidémique hivernal. La systématisation de la vaccination en Belgique permet d\'éviter plus de 4000 hospitalisations pour diarrhée par an.',
        'La vaccination préventive contre la rage ne confère pas de protection complète : en cas d\'exposition, elle permet de déclencher une réponse anticorps rapide après 2 nouvelles injections. Elle ne dispense pas d\'un traitement post-exposition mais simplifie la prise en charge (pas d\'immunoglobulines antirabiques).',
        'La vaccination contre Streptococcus pneumoniae est très vivement recommandée pour les patients splénectomisés. L\'absence de rate expose surtout aux infections invasives par des germes encapsulés.',
        'Les complications de l\'infection par le virus ourlien (oreillons) peuvent être graves, surtout à l\'adolescence et à l\'âge adulte : méningite, perte d\'audition, atteinte des testicules pouvant conduire à une stérilité. C\'est la raison pour laquelle une vaccination, combinée à celle contre le HPV, est recommandée vers l\'âge de 14 ans.'],
    a: 4, exp: '<b>Faux</b> : les oreillons sont prévenus par le vaccin combiné <b>RRO</b> (rougeole, rubéole, oreillons), administré à <b>12 mois</b> puis lors du rappel de l\'enfance. Il n\'est pas combiné au vaccin HPV et n\'est pas réservé à l\'adolescence. Les quatre autres propositions reprennent le cours : recul des infections invasives à Hib depuis la vaccination des années 1990, rotavirus hivernal et 4000 hospitalisations évitées, vaccination antirabique préventive qui simplifie sans remplacer la prophylaxie post-exposition, vaccination antipneumococcique du splénectomisé.' },
  { ch: 'bgnex', k: 'fausse', annale: 'Examen juin 2023, Q4', src: 'Cours 1 (gonocoque), cours 2 (Chlamydia, P. aeruginosa), cours 3 (VZV, CMV), cours 4 (adénovirus)',
    q: 'Infections oculaires :',
    o: ['Neisseria gonorrhoeae et Chlamydia trachomatis peuvent engendrer des conjonctivites purulentes chez le nouveau-né.',
        'Pseudomonas aeruginosa est un des germes responsables d\'abcès cornéens. Le port de lentilles de contact est un important facteur de risque.',
        'Le zona ophtalmique est une réactivation du VZV au niveau du visage. Une éruption apparaît sur une hémiface, au niveau du front, des paupières et de l\'œil ; la paupière est parfois gonflée. Des kératites sont possibles.',
        'Certains adénovirus sont responsables d\'épidémies de conjonctivites communautaires, transmises notamment par l\'eau des piscines.',
        'La rétinite à EBV est une infection opportuniste grave de l\'œil. C\'est la principale cause de cécité chez les patients VIH+.'],
    a: 4, exp: '<b>Faux</b> : la rétinite opportuniste du patient VIH+ très immunodéprimé est due au <b>CMV</b>, pas à l\'EBV. L\'EBV donne chez ces patients la <b>leucoplasie orale chevelue</b>. Les autres propositions sont exactes : conjonctivite néonatale à gonocoque et à Chlamydia, abcès cornéen à P. aeruginosa favorisé par les lentilles, zona ophtalmique (réactivation du VZV dans le territoire du trijumeau), conjonctivites à adénovirus des piscines.' },
  { ch: 'snc', k: 'une', annale: 'Examen juin 2023, Q5', src: 'Cours 1 (peste), cours 5 (arboviroses, Ebola)',
    q: 'Quelle infection n\'est pas transmise par un vecteur arthropode ?',
    o: ['Chikungunya', 'Dengue', 'Ebola', 'Encéphalite japonaise', 'Peste'],
    a: 2, exp: '<b>Ebola</b> se transmet par <b>contact direct</b> avec le sang et les liquides biologiques d\'un malade (ou d\'un animal infecté, chauve-souris frugivore comme réservoir probable). Chikungunya et dengue sont transmis par les moustiques <b>Aedes</b>, l\'encéphalite japonaise par <b>Culex</b>, et la peste par la <b>puce</b> du rat : tous ont un vecteur arthropode.' }
];
