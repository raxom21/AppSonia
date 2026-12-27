/* Chapitre 3 · Cavité buccale. Annales (août 2018, janvier 2018) et compléments d'après le cours 3. */
(function () {
  const C = p => `Cours 3 (cavité buccale), p. ${p}`;
  const A18 = n => `Examen août 2018, question ${n} (Goat p. 72)`;
  const ch = 'buccale';
  // Remarque sur une question de la banque (pourcentages des glandes salivaires)
  const b = HISTO.qcm.find(q => q.id === 'b11_40');
  if (b) b.note = "Le cours donne pour la sous-maxillaire 60 % d'acini séreux et 40 % de muqueux (p. 20) ; la proposition la plus proche reste « 70 % séreux, 30 % muqueux ».";
  HISTO.register({
    qcm: [
      { id: 'a18_11', ch, origin: 'annale', annale: 'Août 2018', ansSrc: 'cours', src: A18(11) + ' ; ' + C('20-22'),
        q: 'Une seule de ces affirmations est incorrecte. La glande parotide :',
        opts: ['est de type tubulo-acineuse composée', "comprend seulement 5 % d'acini muqueux pour 95 % d'acini séreux", "synthétise de l'amylase", 'produit la majorité (± 70 %) du volume total de salive', 'présente de nombreux adipocytes blancs dans sa structure'], a: 3,
        exp: '<p>70 % de la salive vient de la sous-maxillaire ; la parotide produit l\'essentiel des 25 % restants (salive riche en amylase). Ses septa contiennent des adipocytes.</p>' },
      { id: 'a18_12', ch, origin: 'annale', annale: 'Août 2018', ansSrc: 'cours', src: A18(12) + ' ; ' + C(16),
        q: 'Une seule de ces affirmations est incorrecte. Les amygdales palatines :',
        opts: ["sont un lieu important de synthèse d'IgG", 'présentent de nombreuses cryptes', "sont recouvertes d'un épithélium pluristratifié pavimenteux non kératinisé", 'présentent des follicules lymphoïdes dont la couronne lymphocytaire dense est excentrique (en forme de croissant)', "possèdent des cellules de Langerhans présentatrices d'antigènes"], a: 0,
        exp: "<p>Les quatre autres propositions décrivent exactement l'amygdale (20 à 40 cryptes, épithélium buccal, croissant lymphocytaire tourné vers la crypte, cellules de Langerhans). Les amygdales font partie des structures spécialisées dans la production d'IgA, pas d'IgG.</p>" },
      // ---------- Compléments
      { id: 'g3_1', ch, origin: 'gen', ansSrc: 'cours', src: C(6),
        q: 'Où s\'ouvrent les glandes salivaires séreuses de von Ebner ?',
        opts: ['Au niveau des papilles filiformes', 'Au niveau des papilles fongiformes', 'Au niveau des papilles caliciformes (circumvallées)', "À la face inférieure de la langue"], a: 2,
        exp: '<p>Une douzaine de papilles caliciformes sont disposées en V lingual ; les glandes de von Ebner s\'y ouvrent.</p>' },
      { id: 'g3_2', ch, origin: 'gen', ansSrc: 'cours', src: C(8),
        q: 'Quelle est la durée de vie des cellules sensorielles des bourgeons gustatifs ?',
        opts: ['2 à 3 jours', '10 à 14 jours', '3 à 6 mois', 'Toute la vie'], a: 1,
        exp: '<p>Elles vivent 10 à 14 jours et sont renouvelées à partir des cellules basales (cellules souches).</p>' },
      { id: 'g3_3', ch, origin: 'gen', ansSrc: 'cours', src: C(7),
        q: 'Quelles papilles linguales sont dépourvues de bourgeons gustatifs ?',
        opts: ['Les papilles filiformes', 'Les papilles fongiformes', 'Les papilles caliciformes', 'Les papilles foliées'], a: 0,
        exp: '<p>Les bourgeons sont associés aux papilles linguales sauf aux papilles filiformes, les plus nombreuses, très cornées sur leur face postérieure.</p>' },
      { id: 'g3_4', ch, origin: 'gen', ansSrc: 'cours', src: C(11),
        q: "Quelle est la proportion d'éléments minéraux dans l'émail ?",
        opts: ['50 %', '70 %', '85 %', '96 %'], a: 3,
        exp: "<p>L'émail est minéralisé à 96 % ; la dentine à environ 70 %.</p>" },
      { id: 'g3_5', ch, origin: 'gen', ansSrc: 'cours', src: C(10),
        q: 'De quelle origine embryonnaire sont les odontoblastes ?',
        opts: ["L'ectoderme buccal", 'Les crêtes neurales crâniennes', "L'endoderme", 'Le mésoderme para-axial'], a: 1,
        exp: "<p>Odontoblastes : crêtes neurales crâniennes ; adamantoblastes : ectoderme (épiblaste).</p>" },
      { id: 'g3_6', ch, origin: 'gen', ansSrc: 'cours', src: C(10),
        q: "Pourquoi la chambre pulpaire se comble-t-elle progressivement au cours de la vie ?",
        opts: ['Par dépôt de cément', 'Par production de dentine secondaire par les odontoblastes', "Par synthèse d'émail par les adamantoblastes", 'Par calcification du ligament alvéolo-dentaire'], a: 1,
        exp: "<p>Les odontoblastes persistent toute la vie et produisent lentement une dentine secondaire, plus activement en cas de lésion. Les adamantoblastes disparaissent à l'éruption.</p>" },
      { id: 'g3_7', ch, origin: 'gen', ansSrc: 'cours', src: C(12),
        q: 'Quel tissu dentaire continue d\'être élaboré durant toute la vie de la dent par une couche cellulaire analogue aux ostéoblastes ?',
        opts: ["L'émail", 'Le cément', 'La pulpe', 'La prédentine'], a: 1,
        exp: '<p>Les cémentoblastes, à la face externe du cément contre le ligament périodontique, élaborent du cément toute la vie.</p>' },
      { id: 'g3_8', ch, origin: 'gen', ansSrc: 'cours', src: C(19),
        q: 'Quel est le canal excréteur de la glande parotide ?',
        opts: ['Le canal de Wharton', 'Le canal de Sténon', 'Le canal de Bartholin', 'Le canal de Rivinus'], a: 1,
        exp: '<p>Parotide : canal de Sténon ; sous-maxillaire : canal de Wharton ; la sublinguale a un canal propre par lobe.</p>' },
      { id: 'g3_9', ch, origin: 'gen', ansSrc: 'cours', src: C(22),
        q: 'Quel est le rôle des tubes striés des glandes salivaires ?',
        opts: ['Produire le mucus', "Réabsorber Na+, Cl- et l'eau et libérer des bicarbonates", "Sécréter l'amylase", 'Stocker les IgA'], a: 1,
        exp: '<p>Ils rendent la salive hypo-osmotique et la tamponnent par les bicarbonates ; leurs cellules cylindriques portent un labyrinthe basal.</p>' },
      { id: 'g3_10', ch, origin: 'gen', ansSrc: 'cours', src: C(18),
        q: 'Quelle amygdale est recouverte d\'un épithélium de type respiratoire (cilié) ?',
        opts: ['Amygdale palatine', 'Amygdale linguale', 'Amygdale pharyngée', 'Aucune'], a: 2,
        exp: "<p>L'amygdale pharyngée, dans le nasopharynx, porte un épithélium respiratoire ; son hypertrophie forme les végétations adénoïdes. Les amygdales tubaires sont aussi ciliées.</p>" }
    ],
    vf: [
      { id: 'vj18_4a', ch, origin: 'annale', annale: 'Janvier 2018', src: 'Goat p. 61-62 (corrigé) ; ' + C(13), s: "L'organe adamantin n'est pas présent lors de la formation des dents de lait.", a: false, exp: "<p><b>Faux.</b> Toute dent, temporaire ou définitive, se forme à partir d'un organe adamantin.</p>" },
      { id: 'vj18_4b', ch, origin: 'annale', annale: 'Janvier 2018', src: 'Goat p. 61-62 (corrigé) ; ' + C(13), s: "L'organe adamantin disparaît lors de l'émergence de la dent.", a: true, exp: "<p><b>Vrai.</b> À terme l'organe adamantin disparaît ; les adamantoblastes disparaissent à l'éruption, d'où l'absence de réparation de l'émail.</p>" },
      { id: 'vj18_4c', ch, origin: 'annale', annale: 'Janvier 2018', src: 'Goat p. 61-62 (corrigé) ; ' + C(13), s: "L'organe adamantin synthétise le ligament dentaire.", a: false, exp: "<p><b>Faux.</b> Il forme l'émail ; le ligament alvéolo-dentaire est conjonctif (périodonte).</p>" },
      { id: 'vj18_7a', ch, origin: 'annale', annale: 'Janvier 2018', src: 'Goat p. 61-62 (corrigé) ; ' + C(20), s: 'Les canaux striés des glandes salivaires sont de type bistratifié ou pluristratifié.', a: false, exp: "<p><b>Faux.</b> Leurs cellules sont cylindriques (simple couche) ; ce sont les gros canaux collecteurs qui sont bi- ou pluristratifiés.</p>" },
      { id: 'vj18_7b', ch, origin: 'annale', annale: 'Janvier 2018', src: 'Goat p. 61-62 (corrigé) ; ' + C(20), s: 'Les canaux striés des glandes salivaires présentent toujours un labyrinthe basal.', a: true, exp: '<p><b>Vrai.</b> C\'est ce labyrinthe basal riche en mitochondries qui leur donne leur aspect strié.</p>' },
      { id: 'vj18_7c', ch, origin: 'annale', annale: 'Janvier 2018', src: 'Goat p. 61-62 (corrigé) ; ' + C(22), s: 'Les canaux striés des glandes salivaires forment un site de transit des IgA.', a: true, exp: '<p><b>Vrai.</b> Les IgA des plasmocytes traversent l\'épithélium des acini ou des tubes striés par transcytose.</p>' },
      { id: 'vj18b_1a', ch, origin: 'annale', annale: 'Janvier 2018', ansSrc: 'cours', src: 'Examen janvier 2018, V/F 1 (Goat p. 94) ; ' + C(10), s: 'La dentine est synthétisée par les adamantoblastes.', a: false, exp: "<p><b>Faux</b> (d'après le cours). La dentine est formée par les odontoblastes ; les adamantoblastes forment l'émail.</p>" },
      { id: 'vj18b_1b', ch, origin: 'annale', annale: 'Janvier 2018', ansSrc: 'cours', src: 'Examen janvier 2018, V/F 1 (Goat p. 94) ; ' + C(10), s: 'La dentine est parcourue par les fibres de Tomes.', a: true, exp: '<p><b>Vrai</b> (d\'après le cours). Les prolongements apicaux des odontoblastes s\'enfoncent dans les canalicules de la dentine.</p>' },
      { id: 'vj18b_1c', ch, origin: 'annale', annale: 'Janvier 2018', ansSrc: 'cours', src: 'Examen janvier 2018, V/F 1 (Goat p. 94) ; ' + C(10), s: "La dentine cesse d'être synthétisée après l'émergence de la dent.", a: false, exp: '<p><b>Faux</b> (d\'après le cours). Les odontoblastes persistent toute la vie et produisent une dentine secondaire.</p>' },
      { id: 'va18_5a', ch, origin: 'annale', annale: 'Août 2018', src: 'Examen août 2018, V/F 5 (Goat p. 92) ; ' + C('6-8'), s: 'Les papilles circumvallées sont spécialisées dans la perception du sucré.', a: false, exp: "<p><b>Faux</b> (d'après le cours). Le cours ne leur attribue pas une saveur ; elles sont postérieures, alors que le sucré est classiquement perçu à la pointe de la langue.</p>" },
      { id: 'va18_5b', ch, origin: 'annale', annale: 'Août 2018', src: 'Examen août 2018, V/F 5 (Goat p. 92) ; ' + C(6), s: "Les papilles circumvallées se localisent à l'avant de la langue.", a: false, exp: '<p><b>Faux.</b> Une douzaine de papilles caliciformes sont disposées en V lingual, en arrière.</p>' },
      { id: 'va18_5c', ch, origin: 'annale', annale: 'Août 2018', src: 'Examen août 2018, V/F 5 (Goat p. 92) ; ' + C(6), s: 'Les papilles circumvallées sont toujours associées à des glandes salivaires de von Ebner.', a: true, exp: "<p><b>Vrai.</b> Les glandes séreuses de von Ebner s'ouvrent à leur niveau.</p>" },
      { id: 'va18_6a', ch, origin: 'annale', annale: 'Janvier et août 2018', src: 'Goat p. 61-62 (corrigé) et p. 92 ; ' + C(18), s: 'Les amygdales pharyngées portent le nom de végétations adénoïdes.', a: true, exp: "<p><b>Vrai.</b> C'est le nom de leur hypertrophie, qui obstrue les conduits nasaux.</p>" },
      { id: 'va18_6b', ch, origin: 'annale', annale: 'Janvier et août 2018', src: 'Goat p. 61-62 (corrigé) et p. 92 ; ' + C(18), s: "Les amygdales pharyngées sont recouvertes d'un épithélium pseudostratifié cilié.", a: true, exp: '<p><b>Vrai.</b> Leur surface libre porte un épithélium de type respiratoire.</p>' },
      { id: 'va18_6c', ch, origin: 'annale', annale: 'Janvier et août 2018', src: 'Goat p. 61-62 (corrigé) et p. 92 ; ' + C(16), s: 'Les amygdales pharyngées sont branchées sur la circulation lymphatique.', a: false, exp: "<p><b>Faux.</b> Les amygdales ne possèdent pas d'irrigation lymphatique (afférente) ; elles réagissent aux antigènes de la cavité buccale.</p>" },
      { id: 'vg3_1', ch, origin: 'gen', src: C(3), s: 'Les gencives reposent directement sur le périoste, sans sous-muqueuse.', a: true, exp: '<p><b>Vrai.</b> Leur bord libre près des dents est partiellement kératinisé.</p>' },
      { id: 'vg3_2', ch, origin: 'gen', src: C(5), s: 'Le palais dur est recouvert d\'un épithélium pluristratifié non kératinisé.', a: false, exp: '<p><b>Faux.</b> Il est de type pluristratifié kératinisé et fixé au périoste, sauf sur la ligne médiane.</p>' },
      { id: 'vg3_3', ch, origin: 'gen', src: C(15), s: 'Une dent définitive extraite peut être remplacée par un nouveau bourgeon dentaire.', a: false, exp: '<p><b>Faux.</b> Une dent définitive extraite ne sera jamais remplacée.</p>' }
    ],
    defs: [
      { id: 'dg3_1', ch, cat: 'structure', origin: 'gen', src: C(10), w: 'Fibres de Tomes', alt: ['fibre de Tomes'], d: "Prolongements apicaux des odontoblastes qui s'enfoncent dans les canalicules de la dentine." },
      { id: 'dg3_2', ch, cat: 'structure', origin: 'gen', src: C(12), w: 'Cément', alt: [], d: "Tissu non lamellaire proche de l'os qui recouvre la dentine de la racine et s'attache au ligament alvéolo-dentaire." },
      { id: 'dg3_3', ch, cat: 'structure', origin: 'gen', src: C(16), w: 'Cryptes amygdaliennes', alt: ['cryptes tonsillaires', 'cryptes'], d: "Profondes invaginations de l'épithélium pavimenteux pluristratifié des amygdales, entourées d'un manchon de nodules lymphoïdes." },
      { id: 'dg3_4', ch, cat: 'structure', origin: 'gen', src: C(16), w: 'Cercle de Waldeyer', alt: ['anneau de Waldeyer', 'cercle amygdalien'], d: "Ensemble des amygdales associées aux cavités buccale et pharyngée." },
      { id: 'dg3_5', ch, cat: 'structure', origin: 'gen', src: C(19), w: 'Croissants de Gianuzzi', alt: ['croissants séreux', 'Gianuzzi'], d: "Coiffes de cellules séreuses à la périphérie des acini muqueux dans les acini mixtes des glandes salivaires." },
      { id: 'dg3_6', ch, cat: 'structure', origin: 'gen', src: C(7), w: 'Bourgeons gustatifs', alt: ['bourgeon gustatif'], d: "Structures en tonneau de 50 à 150 cellules (sensorielles, de soutien, basales) s'ouvrant par un pore, associées aux papilles linguales sauf filiformes." },
      { id: 'dg3_7', ch, cat: 'notion', origin: 'gen', src: C(10), w: 'Dentine secondaire', alt: [], d: "Tissu dentaire produit à un rythme très lent par les odontoblastes durant toute la vie, après la formation de la dent, qui comble progressivement la chambre pulpaire." },
      { id: 'dg3_8', ch, cat: 'cellule', origin: 'gen', src: C(12), w: 'Odontoclastes', alt: ['odontoclaste'], d: "Cellules semblables aux ostéoclastes qui résorbent le cément et la dentine de la racine lors de la chute des dents de lait." }
    ]
  });
})();
