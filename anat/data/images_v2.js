/* Exercices d'image supplémentaires (lot 2) : planches TDM/IRM légendées, photos cadavériques et schémas légendés du cours.
   Chargé APRÈS data/lexique.js : complète ANAT.lexMap (seules les structures du lexique sont évaluées). */
(function () {
  const T = (n, label, x, y) => ({ n, label, x, y });
  const NUM = "Écrivez au stylet le nom de chaque structure évaluée à côté de son numéro, puis affichez la correction.";
  const PIN = "Écrivez au stylet le nom de chaque structure désignée par une pastille, puis affichez la correction.";
  const RADIO = "Convention radiologique : la droite du patient est à gauche de l'image.";
  const PELV = 'Diaporama Pelvis, TDM séquentielle du pelvis masculin en coupes axiales (planche légendée)';
  const SAG = 'Diaporama Pelvis, TDM séquentielle thoraco-abdomino-pelvienne féminine en coupes sagittales (planche légendée)';
  const COR = 'Diaporama Estomac, TDM séquentielle en coupes coronales (planche légendée)';
  const AX = "Diaporama Estomac, TDM séquentielle de l'abdomen en coupes axiales (planche légendée)";

  const imaging = [
    /* ---------------- THORAX ---------------- */
    { module: 'thorax', id: 'tj01', ch: 'vaisseaux', modality: 'Photo cadavérique (coupe anatomique axiale)', task: 'identify', pins: true, img: 'img/thorax/cadavre_coupe_t5.jpg',
      src: 'Diaporama Thorax, coupe transversale du thorax en T5 (photo et schéma légendé, fig. 2.23)',
      prompt: "Coupe anatomique transversale du thorax passant par T5, vue d'en haut. Attention : sur cette coupe anatomique, le côté gauche du sujet est à gauche de l'image. " + PIN,
      targets: [T(1, 'Sternum', .436, .077), T(2, 'Aorte ascendante', .459, .247), T(3, 'Bifurcation du tronc pulmonaire', .405, .371), T(4, 'Veine cave supérieure', .555, .314), T(5, 'Bronche principale droite', .591, .464), T(6, 'Œsophage', .509, .521), T(7, 'Aorte descendante', .448, .613), T(8, 'Bronche principale gauche', .327, .526), T(9, 'Poumon droit', .777, .536), T(10, 'Poumon gauche', .186, .433)],
      note: "D'avant en arrière au centre : aorte ascendante et tronc pulmonaire, puis bronches et œsophage, puis aorte descendante contre le rachis." },
    { module: 'thorax', id: 'tj02', ch: 'coronaires', modality: 'Photo cadavérique', task: 'identify', pins: true, img: 'img/thorax/cadavre_coeur_gauche.jpg',
      src: 'Diaporama Thorax, artère coronaire gauche et ses rameaux (photo et schéma légendé, fig. 2.46)',
      prompt: "Cœur vu de gauche (avant à gauche de l'image, arrière à droite). " + PIN,
      targets: [T(1, 'Tronc pulmonaire', .468, .196), T(2, 'Veine cave supérieure', .769, .057), T(3, 'Auricule gauche (déplacée)', .699, .342), T(4, 'Rameau interventriculaire antérieur', .423, .437), T(5, 'Sinus coronaire', .801, .741)],
      note: "La coronaire gauche passe entre le tronc pulmonaire et l'auricule gauche, puis donne l'interventriculaire antérieure et la circonflexe." },
    { module: 'thorax', id: 'tj03', ch: 'vaisseaux', modality: 'Schéma', task: 'identify', pins: true, img: 'img/thorax/schema_gros_vaisseaux_nerfs.jpg',
      src: 'Diaporama Thorax, gros vaisseaux et nerfs du médiastin supérieur (schéma légendé, vue antérieure)',
      prompt: "Gros vaisseaux et nerfs du médiastin supérieur, vue antérieure (les traits de légende d'origine sont à ignorer). " + PIN,
      targets: [T(1, 'Nerf vague droit', .217, .075), T(2, 'Nerf laryngé récurrent droit', .345, .154), T(3, 'Nerf phrénique droit', .078, .224), T(4, 'Tronc brachio-céphalique', .262, .395), T(5, 'Veine brachio-céphalique droite', .105, .469), T(6, 'Veine cave supérieure', .116, .619), T(7, 'Artère carotide commune gauche', .519, .137), T(8, 'Nerf laryngé récurrent gauche', .452, .227), T(9, 'Veine brachio-céphalique gauche', .541, .405), T(10, 'Artère subclavière gauche', .541, .517), T(11, 'Nerf phrénique gauche', .620, .589), T(12, 'Nerf vague gauche', .530, .667), T(13, 'Arc aortique', .430, .746), T(14, 'Aorte thoracique', .743, .905)],
      note: "Phrénique en avant, vague en arrière ; récurrent droit sous la subclavière droite, gauche sous l'arc aortique." },
    { module: 'thorax', id: 'tj04', ch: 'medpost', modality: 'Schéma', task: 'identify', pins: true, img: 'img/thorax/schema_mediastin_post.jpg',
      src: 'Diaporama Thorax, vue antérieure de l\'œsophage, de la trachée, des bronches et de l\'aorte (schéma légendé)',
      prompt: "Médiastin postérieur, vue antérieure (cœur et péricarde retirés). " + PIN,
      targets: [T(1, 'Trachée', .480, .083), T(2, 'Arc aortique', .538, .224), T(3, 'Bronches droites', .379, .391), T(4, 'Bronches gauches', .639, .385), T(5, 'Œsophage', .451, .526), T(6, 'Aorte thoracique', .552, .526), T(7, 'Conduit thoracique', .422, .590), T(8, 'Pilier droit du diaphragme', .451, .814), T(9, 'Veine cave inférieure', .328, .846)] },

    /* ---------------- ABDOMEN ---------------- */
    { module: 'abdomen', id: 'aj01', ch: 'pancreas', modality: 'TDM axiale', task: 'identify', img: 'img/abdomen/tdm_e.jpg', src: AX + ' (coupe e)',
      prompt: "Coupe TDM axiale passant par la queue du pancréas. " + NUM,
      targets: [T(55, 'Segment 3 du foie', .496, .238), T(43, 'Artère splénique', .641, .551), T(46, 'Queue du pancréas', .743, .571)], note: RADIO },
    { module: 'abdomen', id: 'aj02', ch: 'estomac', modality: 'TDM axiale', task: 'identify', img: 'img/abdomen/tdm_f.jpg', src: AX + ' (coupe f)',
      prompt: "Coupe TDM axiale passant par l'estomac et le hile hépatique. " + NUM,
      targets: [T(28, "Petite courbure de l'estomac", .587, .293), T(16, "Grande courbure de l'estomac", .639, .258), T(33, 'Veine porte', .386, .449)], note: RADIO },
    { module: 'abdomen', id: 'aj03', ch: 'estomac', modality: 'TDM coronale', task: 'identify', img: 'img/abdomen/tdm_coronale_c.jpg', src: COR + ' (coupe c)',
      prompt: "Coupe TDM coronale antérieure de l'abdomen (femme). " + NUM,
      targets: [T(22, 'Fundus gastrique', .542, .451), T(23, "Corps de l'estomac", .507, .490), T(24, 'Antre pylorique', .422, .499), T(25, 'Jéjunum', .502, .624), T(41, 'Hémidiaphragme gauche', .695, .431)], note: RADIO },
    { module: 'abdomen', id: 'aj04', ch: 'colon', modality: 'TDM coronale', task: 'identify', img: 'img/abdomen/tdm_coronale_d.jpg', src: COR + ' (coupe d)',
      prompt: "Coupe TDM coronale de l'abdomen et du pelvis (femme). " + NUM,
      targets: [T(26, 'Cæcum', .313, .787), T(27, 'Iléum', .386, .733), T(28, 'Côlon ascendant', .295, .688), T(29, 'Côlon descendant', .731, .520), T(30, 'Vessie', .488, .878), T(33, 'Muscle iliopsoas', .739, .846), T(35, "Mésentère de l'intestin grêle", .465, .650), T(36, 'Mésocôlon transverse', .512, .512), T(38, "Muscle élévateur de l'anus", .574, .863), T(39, 'Grandes lèvres', .512, .950)], note: RADIO },
    { module: 'abdomen', id: 'aj05', ch: 'diaphragme', modality: 'Schéma', task: 'identify', pins: true, img: 'img/abdomen/schema_plexus_lombaire.jpg',
      src: 'Diaporama Parois abdominales et diaphragme, plexus lombaire (schéma légendé, vue antérieure)',
      prompt: "Paroi abdominale postérieure et plexus lombaire, vue antérieure (grand psoas réséqué à droite du sujet). " + PIN,
      targets: [T(1, 'Pilier du diaphragme', .547, .219), T(2, 'Muscle grand psoas', .633, .328), T(3, "Muscle transverse de l'abdomen", .906, .444), T(4, 'Muscle oblique interne', .883, .621), T(5, 'Muscle iliaque', .797, .672), T(6, 'Nerf obturateur', .375, .464), T(7, 'Nerf sciatique (origine, tronc lombo-sacral)', .350, .680)],
      note: "Nerf obturateur : bord médial du psoas ; nerf fémoral : bord latéral ; génito-fémoral : face antérieure." },
    { module: 'abdomen', id: 'aj06', ch: 'paroi', modality: 'Schéma', task: 'identify', pins: true, img: 'img/abdomen/schema_paroi_ant_post.jpg',
      src: 'Diaporama Parois abdominales et diaphragme, face profonde de la paroi abdominale antérieure (schéma légendé, vue postérieure)',
      prompt: "Face profonde de la paroi abdominale antérieure, vue postérieure : le côté droit du sujet est à droite de l'image. " + PIN,
      targets: [T(1, 'Ligament falciforme', .419, .203), T(2, 'Ligament rond du foie', .423, .287), T(3, 'Diaphragme', .962, .094), T(4, "Muscle droit de l'abdomen", .613, .570), T(5, 'Muscle ilio-psoas', .910, .790), T(6, 'Artère iliaque externe', .762, .848), T(7, 'Conduit déférent', .663, .909)],
      note: "Les vaisseaux épigastriques inférieurs soulèvent le pli ombilical latéral ; l'anneau inguinal profond est latéral à eux." },
    { module: 'abdomen', id: 'aj07', ch: 'paroi', modality: 'TDM axiale', task: 'identify', img: 'img/urogenital/tdm_pelvis_a.jpg', src: PELV + ' (coupe a)',
      prompt: "Coupe TDM axiale du bas abdomen (homme), au niveau des crêtes iliaques. " + NUM,
      targets: [T(4, 'Côlon ascendant', .234, .359), T(2, 'Iléum', .299, .343), T(40, "Muscle oblique externe de l'abdomen", .081, .524), T(41, "Muscle oblique interne de l'abdomen", .099, .468), T(42, "Muscle transverse de l'abdomen", .149, .465), T(3, 'Ilium', .663, .641)], note: RADIO + " Les trois muscles larges se superposent de dehors en dedans : oblique externe, oblique interne, transverse." },
    { module: 'abdomen', id: 'aj08', ch: 'vaisseaux', modality: 'TDM sagittale', task: 'identify', img: 'img/abdomen/tdm_sagittale_a.jpg', src: SAG + ' (coupe a)',
      prompt: "Coupe TDM sagittale droite (femme ; avant à gauche de l'image). " + NUM,
      targets: [T(10, 'Poumon droit', .351, .265), T(12, 'Veine cave supérieure', .437, .261), T(11, 'Atrium droit', .434, .345), T(13, 'Veine cave inférieure', .495, .434), T(21, 'Estomac', .354, .482), T(50, 'Corps du pancréas', .417, .495), T(20, 'Pilier droit du diaphragme', .512, .487), T(3, 'Sacrum', .563, .746)] },
    { module: 'abdomen', id: 'aj09', ch: 'vaisseaux', modality: 'TDM sagittale', task: 'identify', img: 'img/abdomen/tdm_sagittale_c.jpg', src: SAG + ' (coupe c)',
      prompt: "Coupe TDM sagittale médiane (femme ; avant à gauche de l'image). " + NUM,
      targets: [T(61, 'Veine brachio-céphalique gauche', .400, .220), T(8, 'Trachée', .451, .212), T(9, 'Œsophage', .506, .289), T(55, 'Artère pulmonaire droite', .446, .288), T(54, 'Atrium gauche', .478, .335), T(19, 'Aorte (thoracique)', .527, .424), T(58, 'Artère hépatique commune', .448, .466), T(18, 'Tronc cœliaque', .441, .493), T(17, 'Artère mésentérique supérieure', .441, .517), T(45, "Corps de l'estomac", .316, .495), T(27, 'Vessie', .446, .868), T(29, 'Vagin', .542, .932), T(25, 'Rectum', .633, .876)],
      note: "Le tronc cœliaque naît en T12, l'AMS juste en dessous ; l'atrium gauche est en avant de l'œsophage." },
    { module: 'abdomen', id: 'aj10', ch: 'rate', modality: 'TDM sagittale', task: 'identify', img: 'img/abdomen/tdm_sagittale_d.jpg', src: SAG + ' (coupe d)',
      prompt: "Coupe TDM sagittale gauche (femme ; avant à gauche de l'image). " + NUM,
      targets: [T(41, 'Muscle grand pectoral gauche', .377, .177), T(38, 'Poumon gauche', .455, .309), T(42, 'Hémidiaphragme gauche', .351, .403), T(44, 'Fundus gastrique', .503, .414), T(46, 'Rate', .647, .446), T(59, 'Artère splénique', .539, .457), T(51, 'Queue du pancréas', .539, .478), T(47, 'Jéjunum', .458, .609), T(22, 'Côlon descendant', .508, .673), T(32, 'Ilium', .602, .757), T(52, 'Muscle iliaque', .492, .784), T(31, 'Muscle grand glutéal', .728, .835)] },

    /* ---------------- APPAREIL UROGÉNITAL ---------------- */
    { module: 'urogenital', id: 'uj01', ch: 'uretere', modality: 'TDM axiale', task: 'identify', img: 'img/urogenital/tdm_pelvis_c.jpg', src: PELV + ' (coupe c)',
      prompt: "Coupe TDM axiale au niveau de l'entrée du petit bassin (homme). " + NUM,
      targets: [T(9, 'Vessie', .492, .257), T(1, 'Cæcum', .224, .324), T(11, 'Uretère droit', .372, .332), T(10, 'Uretère gauche', .596, .368), T(28, 'Côlon sigmoïde', .478, .392), T(7, 'Muscle grand psoas', .370, .449), T(8, 'Muscle iliaque', .285, .554), T(30, 'Aile du sacrum', .392, .622)], note: RADIO + " Les uretères longent le bord médial du psoas avant de croiser les vaisseaux iliaques." },
    { module: 'urogenital', id: 'uj02', ch: 'vaisseaux', modality: 'TDM axiale', task: 'identify', img: 'img/urogenital/tdm_pelvis_d.jpg', src: PELV + ' (coupe d)',
      prompt: "Coupe TDM axiale du petit bassin, niveau des articulations sacro-iliaques (homme). " + NUM,
      targets: [T(5, "Muscle droit de l'abdomen", .618, .136), T(28, 'Côlon sigmoïde', .504, .470), T(15, 'Artère iliaque interne droite', .429, .508), T(16, 'Artère iliaque interne gauche', .614, .511), T(3, 'Ilium', .357, .611), T(29, 'Sacrum', .510, .696), T(26, 'Muscle grand glutéal', .780, .758)], note: RADIO },
    { module: 'urogenital', id: 'uj03', ch: 'testicule', modality: 'TDM axiale', task: 'identify', img: 'img/urogenital/tdm_pelvis_g.jpg', src: PELV + ' (coupe g)',
      prompt: "Coupe TDM axiale du petit bassin, vessie pleine (homme). " + NUM,
      targets: [T(5, "Muscle droit de l'abdomen", .468, .088), T(17, 'Artère iliaque externe droite', .377, .244), T(18, 'Artère iliaque externe gauche', .683, .253), T(34, 'Conduit déférent', .453, .361), T(21, 'Veine iliaque interne droite', .422, .545), T(22, 'Veine iliaque interne gauche', .656, .545), T(26, 'Muscle grand glutéal', .818, .688)], note: RADIO + " Le conduit déférent longe la paroi latérale de la vessie." },
    { module: 'urogenital', id: 'uj04', ch: 'prostate', modality: 'TDM axiale', task: 'identify', img: 'img/urogenital/tdm_pelvis_h.jpg', src: PELV + ' (coupe h)',
      prompt: "Coupe TDM axiale du petit bassin, niveau des vésicules séminales (homme). " + NUM,
      targets: [T(9, 'Vessie', .548, .293), T(36, 'Vésicule séminale', .556, .483), T(33, 'Rectum', .527, .651), T(37, 'Muscle piriforme', .430, .665), T(26, 'Muscle grand glutéal', .256, .688)], note: RADIO + " Les vésicules séminales sont entre la vessie en avant et le rectum en arrière." },
    { module: 'urogenital', id: 'uj05', ch: 'prostate', modality: 'TDM axiale', task: 'identify', img: 'img/urogenital/tdm_pelvis_d2.jpg', src: PELV + ' (coupe d, 2e série)',
      prompt: "Coupe TDM axiale du petit bassin, niveau de la prostate (homme). " + NUM,
      targets: [T(46, 'Prostate', .548, .417), T(44, 'Muscle piriforme', .490, .667), T(21, 'Muscle grand glutéal', .767, .754), T(27, 'Muscle iliopsoas', .807, .345), T(2, 'Acétabulum', .412, .462)], note: RADIO },
    { module: 'urogenital', id: 'uj06', ch: 'plancher', modality: 'TDM axiale', task: 'identify', img: 'img/urogenital/tdm_pelvis_e2.jpg', src: PELV + ' (coupe e, 2e série)',
      prompt: "Coupe TDM axiale du plancher pelvien (homme). " + NUM,
      targets: [T(9, 'Corps du pubis', .501, .274), T(41, 'Muscle obturateur externe', .671, .391), T(36, "Muscle élévateur de l'anus", .529, .498), T(42, 'Muscle obturateur interne', .637, .480), T(33, 'Fosse ischio-anale', .479, .606), T(21, 'Muscle grand glutéal', .744, .742)], note: RADIO + " La fosse ischio-anale est entre l'élévateur de l'anus (en dedans) et l'obturateur interne (en dehors)." },
    { module: 'urogenital', id: 'uj07', ch: 'penis', modality: 'TDM axiale', task: 'identify', img: 'img/urogenital/tdm_pelvis_g2.jpg', src: PELV + ' (coupe g, 2e série)',
      prompt: "Coupe TDM axiale du périnée (homme). " + NUM,
      targets: [T(12, 'Corps caverneux', .512, .144), T(10, 'Bulbe du pénis', .557, .162), T(38, "Partie membranacée de l'urètre", .547, .420), T(42, 'Muscle obturateur interne', .455, .492), T(34, 'Ischium', .398, .532)], note: RADIO },
    { module: 'urogenital', id: 'uj08', ch: 'uterus', modality: 'TDM sagittale', task: 'identify', img: 'img/urogenital/tdm_sagittale_b.jpg', src: SAG + ' (coupe b)',
      prompt: "Coupe TDM sagittale paramédiane (femme ; avant à gauche de l'image). " + NUM,
      targets: [T(8, 'Trachée', .526, .218), T(9, 'Œsophage', .563, .206), T(60, 'Aorte thoracique ascendante', .449, .248), T(13, 'Veine cave inférieure', .519, .434), T(23, 'Côlon transverse', .356, .545), T(30, 'Utérus', .681, .821), T(27, 'Vessie', .484, .860), T(25, 'Rectum', .686, .861), T(26, 'Pubis', .435, .934)],
      note: "L'utérus est en arrière et au-dessus de la vessie, en avant du rectum (cul-de-sac recto-utérin entre les deux)." },
    { module: 'urogenital', id: 'uj09', ch: 'prostate', modality: 'IRM sagittale', task: 'identify', img: 'img/urogenital/irm_pelvis_e.jpg', src: 'Diaporama Pelvis, IRM pelvienne masculine en coupes sagittales (planche légendée, coupe e)',
      prompt: "IRM sagittale médiane du pelvis masculin (avant à gauche de l'image). " + NUM,
      targets: [T(4, "Muscle droit de l'abdomen", .200, .442), T(8, 'Vésicule séminale', .579, .479), T(9, 'Rectum', .607, .528), T(7, 'Prostate', .461, .586), T(5, 'Corps du pubis', .293, .633)] },
    { module: 'urogenital', id: 'uj10', ch: 'penis', modality: 'IRM sagittale', task: 'identify', img: 'img/urogenital/irm_pelvis_f.jpg', src: 'Diaporama Pelvis, IRM pelvienne masculine en coupes sagittales (planche légendée, coupe f)',
      prompt: "IRM sagittale paramédiane du pelvis masculin (avant à gauche de l'image). " + NUM,
      targets: [T(10, 'Sacrum', .621, .319), T(6, 'Vessie', .372, .509), T(1, 'Corps caverneux', .074, .677), T(3, 'Testicule', .133, .798)] }
  ];

  /* Correspondance repère -> terme du lexique */
  Object.assign(ANAT.lexMap, {
    tj01: { 1: 'sternum', 2: 'aorte ascendante', 3: 'tronc pulmonaire', 4: 'veine cave supérieure', 5: 'bronche souche droite', 6: 'œsophage', 7: 'aorte descendante', 8: 'bronche souche gauche', 9: 'poumon droit', 10: 'poumon gauche' },
    tj02: { 1: 'tronc pulmonaire', 2: 'veine cave supérieure', 3: 'auricule gauche', 4: 'artère interventriculaire antérieure', 5: 'sinus coronaire' },
    tj03: { 1: 'nerf vague droit', 2: 'nerf laryngé récurrent droit', 3: 'nerf phrénique droit', 4: 'tronc brachio-céphalique', 5: 'veine brachio-céphalique droite', 6: 'veine cave supérieure', 7: 'artère carotide commune gauche', 8: 'nerf laryngé récurrent gauche', 9: 'veine brachio-céphalique gauche', 10: 'artère subclavière gauche', 11: 'nerf phrénique gauche', 12: 'nerf vague gauche', 13: 'crosse de l\'aorte', 14: 'aorte descendante' },
    tj04: { 1: 'trachée', 2: 'crosse de l\'aorte', 3: 'bronche souche droite', 4: 'bronche souche gauche', 5: 'œsophage', 6: 'aorte descendante', 7: 'canal thoracique', 8: 'pilier du diaphragme', 9: 'veine cave inférieure' },
    aj01: { 55: 'lobe gauche du foie', 43: 'artère splénique', 46: 'pancréas' },
    aj02: { 28: 'petite courbure gastrique', 16: 'grande courbure gastrique', 33: 'veine porte' },
    aj03: { 22: 'estomac', 23: 'estomac', 24: 'estomac', 25: 'jejunum', 41: 'diaphragme' },
    aj04: { 26: 'caecum', 27: 'iléum', 28: 'colon ascendant', 29: 'colon descendant', 30: 'vessie', 33: 'muscle psoas iliaque', 35: 'mésentère', 36: 'mésocolon transverse', 38: 'muscle élévateur de l\'anus', 39: 'grandes lèvres (vulve)' },
    aj05: { 1: 'pilier du diaphragme', 2: 'muscle psoas', 3: 'muscle transverse', 4: 'muscle oblique interne', 5: 'muscle iliaque', 6: 'nerf obturateur', 7: 'nerf sciatique' },
    aj06: { 1: 'ligament falciforme', 2: 'ligament rond du foie', 3: 'diaphragme', 4: 'muscle grand droit de l\'abdomen', 5: 'muscle psoas iliaque', 6: 'artère iliaque externe droite', 7: 'canal déférent' },
    aj07: { 4: 'colon ascendant', 2: 'iléum', 40: 'muscle oblique externe', 41: 'muscle oblique interne', 42: 'muscle transverse', 3: 'os coxal' },
    aj08: { 10: 'poumon droit', 12: 'veine cave supérieure', 11: 'atrium droit', 13: 'veine cave inférieure', 21: 'estomac', 50: 'pancréas', 20: 'pilier du diaphragme', 3: 'sacrum' },
    aj09: { 61: 'veine brachio-céphalique gauche', 8: 'trachée', 9: 'œsophage', 55: 'artère pulmonaire droite', 54: 'atrium gauche', 19: 'aorte descendante', 58: 'artère hépatique commune', 18: 'tronc coeliaque', 17: 'artère mésentérique supérieure', 45: 'estomac', 27: 'vessie', 29: 'vagin', 25: 'rectum' },
    aj10: { 41: 'muscle grand pectoral', 38: 'poumon gauche', 42: 'diaphragme', 44: 'estomac', 46: 'rate', 59: 'artère splénique', 51: 'pancréas', 47: 'jejunum', 22: 'colon descendant', 32: 'os coxal', 52: 'muscle iliaque', 31: 'muscle grand fessier' },
    uj01: { 9: 'vessie', 1: 'caecum', 11: 'uretère droit', 10: 'uretère gauche', 28: 'colon sigmoïde', 7: 'muscle psoas', 8: 'muscle iliaque', 30: 'sacrum' },
    uj02: { 5: 'muscle grand droit de l\'abdomen', 28: 'colon sigmoïde', 15: 'artère iliaque interne droite', 16: 'artère iliaque interne gauche', 3: 'os coxal', 29: 'sacrum', 26: 'muscle grand fessier' },
    uj03: { 5: 'muscle grand droit de l\'abdomen', 17: 'artère iliaque externe droite', 18: 'artère iliaque externe gauche', 34: 'canal déférent', 21: 'veine iliaque interne droite', 22: 'veine iliaque interne gauche', 26: 'muscle grand fessier' },
    uj04: { 9: 'vessie', 36: 'vésicules séminales', 33: 'rectum', 37: 'muscle piriforme', 26: 'muscle grand fessier' },
    uj05: { 46: 'prostate', 44: 'muscle piriforme', 21: 'muscle grand fessier', 27: 'muscle psoas iliaque', 2: 'os coxal' },
    uj06: { 9: 'os coxal', 41: 'muscle obturateur externe', 36: 'muscle élévateur de l\'anus', 42: 'muscle obturateur interne', 33: 'fosse ischio-anale', 21: 'muscle grand fessier' },
    uj07: { 12: 'penis', 10: 'penis', 38: 'urètre intermédiaire', 42: 'muscle obturateur interne', 34: 'os coxal' },
    uj08: { 8: 'trachée', 9: 'œsophage', 60: 'aorte ascendante', 13: 'veine cave inférieure', 23: 'colon transverse', 30: 'utérus', 27: 'vessie', 25: 'rectum', 26: 'os coxal' },
    uj09: { 4: 'muscle grand droit de l\'abdomen', 8: 'vésicules séminales', 9: 'rectum', 7: 'prostate', 5: 'os coxal' },
    uj10: { 10: 'sacrum', 6: 'vessie', 1: 'penis', 3: 'testicule' }
  });

  for (const m of ['thorax', 'abdomen', 'urogenital'])
    ANAT.register(m, { imaging: imaging.filter(q => q.module === m).map(q => { const c = Object.assign({}, q); delete c.module; return c; }) });
})();
