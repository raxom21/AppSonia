/* Compléments d'entraînement rédigés d'après les cours : tableaux par chapitre (origin 'gen', exclus de l'examen blanc)
   et QCM supplémentaires pour les chapitres les moins fournis. */
HISTO.register({
  tables: [
    {
      id: 'tgV', origin: 'gen', cat: 'structures', title: 'Complément · Vaisseaux et cœur', left: 'Structures', right: 'Caractéristiques',
      src: 'Cours 1 (vaisseaux), p. 10-47',
      rows: [
        { l: 'Aorte', r: 'Média faite de lames élastiques, muscle et matrice à parts égales', ch: 'vaisseaux' },
        { l: 'Artère musculaire', r: 'Plus de 80 % de muscle lisse dans la média', ch: 'vaisseaux' },
        { l: 'Artériole', r: "Une à trois couches de muscle lisse, sans limitante externe", ch: 'vaisseaux' },
        { l: 'Métartériole', r: 'Cellules musculaires discontinues formant des sphincters', ch: 'vaisseaux' },
        { l: 'Capillaire du cerveau', r: 'Endothélium continu à jonctions serrées', ch: 'vaisseaux' },
        { l: 'Capillaire glomérulaire', r: 'Pores sans diaphragme', ch: 'vaisseaux' },
        { l: 'Sinusoïde hépatique', r: 'Endothélium discontinu, basale absente par endroits', ch: 'vaisseaux' },
        { l: 'Capillaire lymphatique', r: 'Cul-de-sac sans zonula occludens, filaments d\'ancrage', ch: 'vaisseaux' },
        { l: 'Veine des membres inférieurs', r: "Valvules formées de replis de l'intima", ch: 'vaisseaux' },
        { l: 'Faisceau de His', r: 'Cellules de 30-40 µm, riches en glycogène, pauvres en myofibrilles', ch: 'vaisseaux' }
      ]
    },
    {
      id: 'tgB', origin: 'gen', cat: 'structures', avoid: ['Lymphoblastes B et cellules dendritiques folliculaires', 'Lymphocytes B à mémoire'], title: 'Complément · Cavité buccale', left: 'Structures', right: 'Caractéristiques',
      src: 'Cours 3 (cavité buccale), p. 3-22',
      rows: [
        { l: 'Palais dur', r: 'Épithélium kératinisé fixé au périoste', ch: 'buccale' },
        { l: 'Gencive', r: 'Muqueuse sans sous-muqueuse, bord libre partiellement kératinisé', ch: 'buccale' },
        { l: 'Langue', r: 'Muscle strié orienté dans les trois plans', ch: 'buccale' },
        { l: 'Papilles filiformes', r: 'Papilles les plus nombreuses, sans bourgeons gustatifs', ch: 'buccale' },
        { l: 'Papilles caliciformes', r: 'Disposées en V lingual, glandes de von Ebner', ch: 'buccale' },
        { l: 'Émail', r: 'Tissu minéralisé à 96 %, non réparable', ch: 'buccale' },
        { l: 'Dentine', r: 'Canalicules parcourus par les fibres de Tomes', ch: 'buccale' },
        { l: 'Cément', r: 'Tissu proche de l\'os qui recouvre la racine', ch: 'buccale' },
        { l: 'Amygdale palatine', r: 'Cryptes profondes et croissants lymphocytaires tournés vers la lumière', ch: 'buccale' },
        { l: 'Parotide', r: 'Acini séreux à 95 % et adipocytes dans les septa', ch: 'buccale' }
      ]
    },
    {
      id: 'tgR', origin: 'gen', cat: 'structures', title: 'Complément · Appareil respiratoire', left: 'Structures', right: 'Caractéristiques',
      src: 'Cours 7 (appareil respiratoire), p. 3-28',
      rows: [
        { l: 'Vestibule nasal', r: 'Épithélium pavimenteux et vibrisses', ch: 'respiratoire' },
        { l: 'Zone respiratoire des fosses nasales', r: 'Plexus veineux érectile très développé', ch: 'respiratoire' },
        { l: 'Muqueuse olfactive', r: 'Neurones bipolaires et glandes de Bowman', ch: 'respiratoire' },
        { l: 'Épiglotte', r: 'Cartilage élastique', ch: 'respiratoire' },
        { l: 'Vraies cordes vocales', r: 'Ligament vocal élastique, sans glandes', ch: 'respiratoire' },
        { l: 'Trachée', r: 'Anneaux incomplets fermés par un muscle lisse', ch: 'respiratoire' },
        { l: 'Bronche extrapulmonaire', r: 'Anneaux complets de cartilage hyalin', ch: 'respiratoire' },
        { l: 'Bronchiole terminale', r: 'Lumière en marguerite, cellules de Clara, sans caliciformes', ch: 'respiratoire' },
        { l: 'Canal alvéolaire', r: 'Vestibule à paroi discontinue bordé d\'un épithélium pavimenteux', ch: 'respiratoire' },
        { l: 'Pneumocyte II', r: 'Corps multilamellaires et synthèse du surfactant', ch: 'respiratoire' }
      ]
    },
    {
      id: 'tgL', origin: 'gen', cat: 'structures', avoid: ['Endothélium continu à jonctions serrées', 'Cryptes profondes et croissants lymphocytaires tournés vers la lumière'], title: 'Complément · Organes lymphoïdes', left: 'Structures', right: 'Caractéristiques',
      src: 'Cours 11 (organes lymphoïdes), p. 10-41',
      rows: [
        { l: 'Cortex thymique', r: 'Sélection positive au contact des cellules nurses', ch: 'lymphoide' },
        { l: 'Médullaire thymique', r: 'Corps de Hassal et sélection négative', ch: 'lymphoide' },
        { l: 'Barrière sang-thymus', r: 'Présente uniquement dans le cortex', ch: 'lymphoide' },
        { l: 'Sinus marginal', r: 'Reçoit les lymphatiques afférents du ganglion', ch: 'lymphoide' },
        { l: 'Paracortex', r: 'Zone T dépendante du ganglion', ch: 'lymphoide' },
        { l: 'Cordons médullaires', r: 'Plasmocytes, lymphocytes B et macrophages entre les sinus', ch: 'lymphoide' },
        { l: 'Centre germinatif', r: 'Lymphoblastes B et cellules dendritiques folliculaires', ch: 'lymphoide' },
        { l: 'Couronne lymphocytaire dense', r: 'Lymphocytes B à mémoire', ch: 'lymphoide' },
        { l: 'Manchon périartériel (PALS)', r: 'Zone T dépendante de la rate', ch: 'lymphoide' },
        { l: 'Artériole à housse', r: 'Média remplacée par une assise de macrophages', ch: 'lymphoide' }
      ]
    }
  ],
  qcm: [
    // ---------- Cavité buccale
    { id: 'g3_11', ch: 'buccale', origin: 'gen', ansSrc: 'cours', src: 'Cours 3, p. 8', q: 'Quels nerfs transmettent les sensations gustatives au système nerveux central ?',
      opts: ['Le trijumeau et le vague', 'Le facial et le glossopharyngien', "L'hypoglosse et l'accessoire", "L'olfactif et l'optique"], a: 1,
      exp: '<p>Le facial (5 saveurs) et le glossopharyngien (sucré, amer) ; le signal est amplifié par les gustducines (protéines G).</p>' },
    { id: 'g3_12', ch: 'buccale', origin: 'gen', ansSrc: 'cours', src: 'Cours 3, p. 11', q: "Quelles protéines représentent 30 % de l'émail au début de sa formation ?",
      opts: ['Le collagène I et la laminine', "L'amélogénine et l'énaméline", 'La kératine et la filaggrine', "L'histatine et la cystatine"], a: 1,
      exp: '<p>Leur proportion tombe ensuite à 1-2 % dans l\'émail mature.</p>' },
    { id: 'g3_13', ch: 'buccale', origin: 'gen', ansSrc: 'cours', src: 'Cours 3, p. 11', q: 'Quelle région de la dent est particulièrement sensible aux caries ?',
      opts: ['La pointe de la couronne', 'Le collet', "L'apex de la racine", 'La chambre pulpaire'], a: 1,
      exp: "<p>Au collet, la dentine peut être directement exposée aux acides bactériens.</p>" },
    { id: 'g3_14', ch: 'buccale', origin: 'gen', ansSrc: 'cours', src: 'Cours 3, p. 15', q: "Vers quel âge apparaissent les premières dents de lait ?",
      opts: ['1 mois', '7 mois', '2 ans', '6 ans'], a: 1,
      exp: "<p>Les 20 dents de lait sont en place vers 6-8 ans ; les définitives sont complètes vers 18 ans (dents de sagesse).</p>" },
    { id: 'g3_15', ch: 'buccale', origin: 'gen', ansSrc: 'cours', src: 'Cours 3, p. 22', q: 'Quelle protéine salivaire immobilise le fer nécessaire à la croissance des bactéries ?',
      opts: ['Le lysozyme', 'La lactoferrine', "L'amylase", 'Les IgA'], a: 1,
      exp: '<p>Lysozyme : paroi bactérienne ; IgA : neutralisation ; histatine et cystatine : film protecteur des dents.</p>' },
    { id: 'g3_16', ch: 'buccale', origin: 'gen', ansSrc: 'cours', src: 'Cours 3, p. 22', q: 'Quel est le volume quotidien de sécrétion salivaire ?',
      opts: ['100 à 200 ml', '1 à 1,5 litre', '3 à 4 litres', '10 litres'], a: 1,
      exp: '<p>La salive contient eau, ions, mucus, IgA, amylase, lipase linguale et facteurs de croissance (EGF).</p>' },
    { id: 'g3_17', ch: 'buccale', origin: 'gen', ansSrc: 'cours', src: 'Cours 3, p. 3', q: 'Quel est l\'épithélium de la zone antérieure (externe) de la lèvre ?',
      opts: ['Pluristratifié pavimenteux kératinisé avec annexes pilaires', 'Pluristratifié non kératinisé', 'Cylindrique simple', 'Pseudostratifié cilié'], a: 0,
      exp: '<p>Zone antérieure : peau ; bord rouge : épithélium peu kératinisé très vascularisé ; face postérieure : muqueuse buccale avec glandes labiales.</p>' },
    { id: 'g3_18', ch: 'buccale', origin: 'gen', ansSrc: 'cours', src: 'Cours 3, p. 13', q: "De quoi dérive l'organe adamantin ?",
      opts: ["De la cupule issue du bourgeon dentaire épithélial", 'De la papille dentaire', 'Du ligament périodontal', "De l'os alvéolaire"], a: 0,
      exp: "<p>La lame dentaire issue de l'épithélium buccal forme les bourgeons ; leur cupule devient l'organe adamantin, la papille donne la pulpe.</p>" },
    // ---------- Foie et pancréas
    { id: 'g5_11', ch: 'foie', origin: 'gen', ansSrc: 'cours', src: 'Cours 5, p. 11', q: "Sous quelle forme la bilirubine est-elle transportée dans le sang jusqu'au foie ?",
      opts: ['Libre', "Liée à l'albumine", "Conjuguée à l'acide glucuronique", 'Dans les chylomicrons'], a: 1,
      exp: "<p>Dans l'espace de Disse, elle se détache de l'albumine et est conjuguée à l'acide glucuronique dans l'hépatocyte.</p>" },
    { id: 'g5_12', ch: 'foie', origin: 'gen', ansSrc: 'cours', src: 'Cours 5, p. 12', q: 'Comment traite-t-on la jaunisse temporaire du nouveau-né ?',
      opts: ['Par exposition à une lumière bleue (photothérapie)', 'Par transfusion systématique', 'Par antibiotiques', 'Par administration de sels biliaires'], a: 0,
      exp: '<p>La lumière bleue (400-500 nm) transforme la bilirubine cutanée en photoisomères hydrosolubles éliminés par la bile et les urines.</p>' },
    { id: 'g5_13', ch: 'foie', origin: 'gen', ansSrc: 'cours', src: 'Cours 5, p. 8', q: 'Quelle proportion de la population cellulaire du foie les hépatocytes représentent-ils ?',
      opts: ['20 %', '50 %', '80 %', '99 %'], a: 2,
      exp: '<p>Grandes cellules polygonales de 30 µm, avec 2 à 4 faces vers l\'espace de Disse.</p>' },
    { id: 'g5_14', ch: 'foie', origin: 'gen', ansSrc: 'cours', src: 'Cours 5, p. 23', q: "De quoi sont composés la plupart (80 %) des calculs vésiculaires ?",
      opts: ['De bilirubinate de calcium', 'De cholestérol', "D'oxalate de calcium", "D'acide urique"], a: 1,
      exp: '<p>Déséquilibre entre trop de cholestérol et trop peu de sels biliaires ; 20 % sont pigmentaires.</p>' },
    { id: 'g5_15', ch: 'foie', origin: 'gen', ansSrc: 'cours', src: 'Cours 5, p. 30', q: 'Quel est l\'épithélium du canal de Wirsung ?',
      opts: ['Aplati', 'Cubique simple', 'Bi- ou pluristratifié avec de nombreuses cellules caliciformes', 'Pavimenteux kératinisé'], a: 2,
      exp: '<p>Canaux intercalaires : aplatis à cubiques ; intralobulaires : cubiques ; interlobulaires : cylindriques ; Wirsung : bi- ou pluristratifié.</p>' },
    { id: 'g5_16', ch: 'foie', origin: 'gen', ansSrc: 'cours', src: 'Cours 5, p. 19', q: "Quelle cytokine des cellules de Kupffer stimule la fibrogenèse dans la cirrhose ?",
      opts: ['Le TNF-α', 'Le TGF-β', "L'interféron γ", "L'IL-8"], a: 1,
      exp: '<p>Le TNF-α entretient l\'inflammation chronique, le TGF-β stimule la fibrose par les cellules de Ito.</p>' },
    { id: 'g5_17', ch: 'foie', origin: 'gen', ansSrc: 'cours', src: 'Cours 5, p. 19', q: "Quelle maladie lysosomiale hépatique correspond à une accumulation de cuivre ?",
      opts: ["L'hémochromatose", 'La maladie de Wilson', 'La glycogénose de type II', 'La stéatose'], a: 1,
      exp: '<p>Hémochromatose : fer ; glycogénose de type II : glycogène.</p>' }
  ]
});
