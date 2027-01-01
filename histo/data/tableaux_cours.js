/* Séries de tableaux rédigées d'après les cours (origin 'gen'), tirées aussi dans l'examen blanc.
   Elles couvrent les thèmes absents des séries d'annales : pathologies des vaisseaux, de la bouche, de l'appareil mâle et des
   organes lymphoïdes ; cellules du cœur, des voies respiratoires, du rein, de l'appareil féminin et du thymus.
   Chaque réponse de droite ne convient qu'à une seule ligne ; la note de chaque ligne donne la page du cours. */
HISTO.register({ tables: [
  {
    id: 'tcP2', origin: 'gen', cat: 'pathologies', title: 'Série P2 · Pathologies (vaisseaux, bouche, appareil mâle, organes lymphoïdes)', left: 'Pathologies', right: 'Descriptions',
    src: 'Cours 1, p. 35-50 ; Cours 3, p. 11 et 18 ; Cours 9, p. 4-40 ; Cours 11, p. 17 et 42',
    rows: [
      { l: 'Œdème', r: 'Excès d\'eau dans les tissus', ch: 'vaisseaux', note: 'Cours 1, p. 35 : perméabilité accrue, obstruction veineuse ou lymphatique, baisse de la pression oncotique ou hausse de la pression hydrostatique.' },
      { l: 'Inflammation aiguë', r: 'Vasodilatation, perméabilité vasculaire accrue et afflux de neutrophiles', ch: 'vaisseaux', note: 'Cours 1, p. 35.' },
      { l: 'Inflammation chronique', r: 'Importante infiltration lymphocytaire', ch: 'vaisseaux', note: 'Cours 1, p. 35.' },
      { l: 'Athérome', r: 'Plaque de l\'intima : lipides, muscle lisse, macrophages et capsule fibreuse', ch: 'vaisseaux', note: 'Cours 1, p. 36 : la perte de l\'intégrité de l\'endothélium entraîne la formation de caillots.' },
      { l: 'Thrombose', r: 'Masse solide de constituants sanguins (caillot) dans la lumière d\'un vaisseau', ch: 'vaisseaux', note: 'Cours 1, p. 36 : souvent associée à l\'athérome ; conséquences : infarctus ou embolie.' },
      { l: 'Infarctus du myocarde', r: 'Myocarde lésé remplacé par un tissu cicatriciel fibreux', ch: 'vaisseaux', note: 'Cours 1, p. 36 et 50 : mort du tissu par ischémie, dans un organe à branches artérielles terminales.' },
      { l: 'Embolie gazeuse', r: 'Bulles de gaz formées lors d\'une variation brutale de pression', ch: 'vaisseaux', note: 'Cours 1, p. 38 : accident de décompression ou Baxter mal purgé.' },
      { l: 'Phlébite', r: 'Inflammation d\'une veine, d\'où peuvent partir des caillots', ch: 'vaisseaux', note: 'Cours 1, p. 38 : le caillot circule puis obstrue une artériole ou un capillaire (embolie).' },
      { l: 'Carie dentaire', r: 'Émail attaqué par l\'acide lactique des bactéries de la plaque', ch: 'buccale', note: 'Cours 3, p. 11 : la région du collet, où la dentine peut être exposée, est particulièrement sensible.' },
      { l: 'Végétations adénoïdes', r: 'Hypertrophie de l\'amygdale pharyngée obstruant les conduits nasaux', ch: 'buccale', note: 'Cours 3, p. 18.' },
      { l: 'Varicocèle', r: 'Stress oxydant du testicule lié au plexus pampiniforme', ch: 'male', note: 'Cours 9, p. 4.' },
      { l: 'Cryptorchidie', r: 'Spermatogenèse abolie mais cellules de Leydig intactes', ch: 'male', note: 'Cours 9, p. 28 : la spermatogenèse demande une température inférieure de 2 à 4 °C à celle du corps.' },
      { l: 'Azoospermie provisoire', r: 'Testicules remontés par le port de pantalons trop moulants', ch: 'male', note: 'Cours 9, p. 28.' },
      { l: 'Hyperplasie bénigne de la prostate', r: 'Cause la plus fréquente d\'obstruction de l\'urètre chez l\'homme', ch: 'male', note: 'Cours 9, p. 40 : hyperplasie du stroma et de l\'épithélium, qui peut débuter dès 20 ans.' },
      { l: 'Carcinome prostatique', r: 'Cancer de l\'épithélium prostatique, généralement hormono-dépendant', ch: 'male', note: 'Cours 9, p. 40 : stimulé par la testostérone et les hormones gonadotropes.' },
      { l: 'Calculs prostatiques', r: 'Formés à partir des sympexions (concrétions prostatiques)', ch: 'male', note: 'Cours 9, p. 37 : le nombre de sympexions augmente avec l\'âge.' },
      { l: 'Syndrome polyendocrinien auto-immun de type 1', r: 'Mutation du gène AIRE : les lymphocytes qui reconnaissent le soi ne sont pas éliminés', ch: 'lymphoide', note: 'Cours 11, p. 17.' },
      { l: 'Splénomégalie', r: 'Rate augmentée par la multiplication de macrophages qui phagocytent des globules rouges anormaux', ch: 'lymphoide', note: 'Cours 11, p. 42.' },
      { l: 'Sphérocytose', r: 'Globules rouges anormaux par mutation de la protéine band 4.1', ch: 'lymphoide', note: 'Cours 11, p. 42.' },
      { l: 'Malaria', r: 'Globules rouges infectés par Plasmodium falciparum', ch: 'lymphoide', note: 'Cours 11, p. 42.' }
    ]
  },
  {
    id: 'tcC2', origin: 'gen', cat: 'cellules', title: 'Série C2 · Cellules (cœur, voies respiratoires, rein, appareil féminin, thymus)', left: 'Cellules', right: 'Fonctions et caractéristiques',
    src: 'Cours 1, p. 5-51 ; Cours 7, p. 4 et 28 ; Cours 8, p. 25 et 37 ; Cours 10, p. 26-61 ; Cours 11, p. 2 et 14',
    rows: [
      { l: 'Cellules nodales', r: 'Excitabilité spontanée : elles commandent la contraction cardiaque (pacemaker)', ch: 'vaisseaux', note: 'Cours 1, p. 47-48 : nœuds de Keith et Flack et d\'Aschoff-Tawara ; riches en glycogène, sans tubules T.' },
      { l: 'Cellules myoendocrines des oreillettes', r: 'Sécrétion de l\'ANF (Atrial Natriuretic Factor)', ch: 'vaisseaux', note: 'Cours 1, p. 51 : cardiomyocytes pauvres en myofibrilles.' },
      { l: 'Cellules endothéliales', r: 'Facteur de von Willebrand, qui intervient dans la coagulation', ch: 'vaisseaux', note: 'Cours 1, p. 5.' },
      { l: 'Péricytes', r: 'Entourent l\'endothélium de certains capillaires, surtout du côté veineux', ch: 'vaisseaux', note: 'Cours 1, p. 23.' },
      { l: 'Cellules cylindriques ciliées des voies respiratoires', r: 'Entraînent le film de mucus et les particules vers le larynx', ch: 'respiratoire', note: 'Cours 7, p. 4 : les plus abondantes, environ 300 cils par cellule.' },
      { l: 'Cellules caliciformes des voies respiratoires', r: 'Mucus qui fixe les particules et dissout SO2, O3 et NH3', ch: 'respiratoire', note: 'Cours 7, p. 4.' },
      { l: 'Cellules basales de l\'épithélium respiratoire', r: 'Cellules souches indifférenciées, sans contact avec la lumière', ch: 'respiratoire', note: 'Cours 7, p. 4.' },
      { l: 'Cellules en brosse de type I', r: 'Microvillosités courtes, en relation avec des terminaisons nerveuses : rôle sensoriel', ch: 'respiratoire', note: 'Cours 7, p. 4.' },
      { l: 'Macrophages alvéolaires', r: 'Phagocytent bactéries, champignons et poussières ; plus nombreux dans la silicose', ch: 'respiratoire', note: 'Cours 7, p. 28.' },
      { l: 'Cellules juxtaglomérulaires', r: 'Cellules musculaires lisses transformées (myoépithéloïdes) de l\'artériole afférente', ch: 'urinaire', note: 'Cours 8, p. 25.' },
      { l: 'Cellules sombres du tube collecteur cortical', r: 'Récepteurs à l\'aldostérone', ch: 'urinaire', note: 'Cours 8, p. 37.' },
      { l: 'Cellules claires du tube collecteur cortical', r: 'Glycogène et récepteurs à l\'ADH', ch: 'urinaire', note: 'Cours 8, p. 37.' },
      { l: 'Cellules de la granulosa', r: 'Donnent naissance aux cellules lutéiniques après l\'ovulation', ch: 'femelle', note: 'Cours 10, p. 26 : les cellules lutéiniques forment le corps jaune (progestérone et œstrogènes).' },
      { l: 'Cellules ciliées de la trompe', r: '90 % des cellules de l\'épithélium au pavillon et à l\'ampoule', ch: 'femelle', note: 'Cours 10, p. 38 : cils vibratiles de 7 à 10 µm ; 60 à 80 % à l\'isthme.' },
      { l: 'Cellules sécrétoires de la trompe', r: 'Lactate, glucose, lipides et protéines ; plus de 50 % des cellules dans la zone intramurale', ch: 'femelle', note: 'Cours 10, p. 39.' },
      { l: 'Cellules myoépithéliales de la glande mammaire', r: 'Entourent l\'alvéole et portent des récepteurs à l\'ocytocine', ch: 'femelle', note: 'Cours 10, p. 61 : 4 à 6 par alvéole.' },
      { l: 'Cellules alvéolaires mammaires en lactation', r: 'Sécrétion à la fois mérocrine (vésicules) et apocrine (lipides)', ch: 'femelle', note: 'Cours 10, p. 60 : cellules cylindriques riches en REG et Golgi.' },
      { l: 'Cellules nurses du thymus', r: 'Grandes cellules épithéliales (> 50 µm) où sont sélectionnés les thymocytes', ch: 'lymphoide', note: 'Cours 11, p. 14 : nombreux replis de la membrane plasmique.' },
      { l: 'Cellules épithéliales médullaires du thymus', r: 'Leur accumulation après leur mort forme les corps de Hassal', ch: 'lymphoide', note: 'Cours 11, p. 14 : d\'origine endodermique.' },
      { l: 'Cellules dendritiques folliculaires', r: 'Cellules présentatrices d\'antigènes des nodules lymphoïdes', ch: 'lymphoide', note: 'Cours 11, p. 2.' }
    ]
  }
] });
