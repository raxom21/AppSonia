/* Exercices d'image, lot 5 (audit novembre 2026) : un exercice de radio-anatomie ou de coupe pour chaque chapitre qui n'en avait pas.
   Images neuves : planches TDM/IRM légendées du diaporama Pelvis, calque légendé de l'atrium droit (Thorax, p. 67),
   coupe sagittale du sein (Thorax, p. 165), coupe sagittale de l'abdomen (« Cavité abdo péritoine et pelvis », p. 2).
   Les autres exercices reprennent des images déjà découpées (TDM thoraciques, coupe cadavérique en T5) avec un objectif propre au chapitre.
   Spécification de découpe : outils_dev/spec_v5.json (crop2.py). Chargé APRÈS data/lexique.js. */
(function () {
  const T = (n, label, x, y) => ({ n, label, x, y });
  const NUM = "Écrivez au stylet le nom de chaque structure évaluée à côté de son numéro, puis affichez la correction.";
  const PIN = "Les légendes ont été masquées : écrivez au stylet le nom de chaque structure désignée par une pastille, puis affichez la correction.";
  const RADIO = "Convention radiologique : la droite du patient est à gauche de l'image.";
  const TDMT = 'Diaporama Thorax, anatomie TDM du thorax en reconstruction axiale (planche légendée)';
  const PELV = 'Diaporama Pelvis, TDM séquentielle du pelvis masculin en coupes axiales (planche légendée, p. ';
  const SAG = 'Diaporama Pelvis, TDM séquentielle thoraco-abdomino-pelvienne féminine en coupes sagittales (planche légendée, p. 78, coupe c)';
  const IRM = 'Diaporama Pelvis, IRM pelvienne masculine pondérée en T2 en coupes sagittales (planche légendée, p. 79, coupe ';
  const T5 = 'Diaporama Thorax, coupe transversale du thorax en T5 (photo et schéma légendé, fig. 2.23)';

  const imaging = [
    /* ---------------- THORAX ---------------- */
    { module: 'thorax', id: 'tv01', ch: 'conduction', modality: 'Photo cadavérique et calque légendé', task: 'identify', pins: true, scope: 'both',
      img: 'img/thorax/atrium_droit_photo_calque.jpg', src: "Diaporama Thorax, intérieur de l'atrium et de l'auricule droits (photo et calque légendé, fig. 2.32, p. 67)",
      prompt: "À gauche, dissection de l'atrium droit après avoir récliné une partie de sa paroi antérieure ; à droite, le calque de la même dissection. " + PIN,
      targets: [T(1, 'Veine cave supérieure', .729, .228), T(2, 'Aorte ascendante (sinus aortiques)', .824, .287), T(3, 'Auricule droit', .86, .458), T(4, 'Fosse ovale', .733, .62), T(5, 'Orifice du sinus coronaire', .788, .739), T(6, 'Veine cave inférieure', .713, .844), T(7, 'Artère pulmonaire droite', .662, .124)],
      note: "Repères du système de conduction : le nœud sinu-atrial est dans la paroi de l'atrium droit, à l'abouchement de la veine cave supérieure, à l'extrémité supérieure de la crista terminalis (crête qui sépare la partie lisse, veineuse, de la partie trabéculée par les muscles pectinés). Le nœud atrio-ventriculaire est dans la partie basse du septum interatrial, près de l'orifice du sinus coronaire. La fosse ovale est le vestige du foramen ovale (Syllabus thorax p. 77-78)." },
    { module: 'thorax', id: 'tv02', ch: 'trachee', modality: 'TDM axiale', task: 'identify', scope: 'both', img: 'img/thorax/tdm_04.jpg', src: TDMT + ', image 4',
      prompt: "Coupe TDM axiale du médiastin supérieur : la trachée et ses rapports. " + NUM,
      targets: [T(1, 'Trachée', .085, .194), T(3, 'Tronc artériel brachio-céphalique', .391, .061), T(4, 'Veine brachio-céphalique gauche', .650, .088), T(7, 'Artère carotide commune gauche', .981, .323), T(8, 'Artère subclavière gauche', .659, .942), T(9, 'Œsophage', .409, .935)],
      note: RADIO + " Rapports de la trachée thoracique : en avant, le tronc brachio-céphalique (qui la croise de gauche à droite) et la veine brachio-céphalique gauche ; à gauche, la carotide commune et la subclavière gauches (puis l'arc aortique) ; en arrière, l'œsophage, légèrement débordant à gauche (Syllabus thorax p. 63-64)." },
    { module: 'thorax', id: 'tv03', ch: 'paroi', modality: 'TDM axiale', task: 'identify', scope: 'both', img: 'img/thorax/tdm_04.jpg', src: TDMT + ', image 4',
      prompt: "Coupe TDM axiale du thorax supérieur : muscles de la paroi antérieure. " + NUM,
      targets: [T(5, 'Muscle grand pectoral', .827, .133), T(6, 'Muscle petit pectoral', .937, .179)],
      note: RADIO + " Le grand pectoral est superficiel ; le petit pectoral, plus petit et profond, est sous lui, tendu des 3ᵉ à 5ᵉ côtes au processus coracoïde (Syllabus thorax, muscles de la paroi)." },
    { module: 'thorax', id: 'tv04', ch: 'sein', modality: 'Coupe anatomique sagittale (schéma)', task: 'identify', pins: true, scope: 'both', img: 'img/thorax/sein_coupe_sagittale.jpg',
      src: 'Diaporama Thorax, les seins, coupe sagittale du sein (schéma légendé, p. 165)',
      prompt: "Coupe sagittale du sein et de la paroi thoracique. " + PIN,
      targets: [T(1, 'Muscle grand pectoral', .75, .472), T(2, 'Muscle petit pectoral', .824, .381)],
      note: "La glande mammaire repose sur le fascia pectoral qui couvre le grand pectoral ; elle en est séparée par l'espace (bourse) rétro-mammaire, ce qui la rend mobile. Elle s'étend en hauteur de la 2ᵉ à la 6ᵉ côte. Un sein fixé au plan profond évoque un envahissement du fascia pectoral ou du muscle." },
    { module: 'thorax', id: 'tv05', ch: 'pericarde', modality: 'TDM axiale', task: 'identify', scope: 'both', img: 'img/thorax/tdm_07.jpg', src: TDMT + ', image 11',
      prompt: "Coupe TDM axiale passant par la racine du tronc pulmonaire : les gros vaisseaux intra-péricardiques. " + NUM,
      targets: [T(3, 'Veine cave supérieure', .210, .053), T(4, 'Aorte ascendante', .388, .033), T(5, 'Tronc pulmonaire', .818, .053), T(9, 'Aorte descendante', .745, .968)],
      note: RADIO + " Le péricarde séreux engaine ensemble l'aorte ascendante et le tronc pulmonaire ; le sinus transverse passe en arrière d'eux et en avant de la veine cave supérieure et des atriums. L'aorte descendante est en dehors du sac péricardique, dans le médiastin postérieur (Syllabus thorax p. 82-84)." },
    { module: 'thorax', id: 'tv06', ch: 'medpost', modality: 'TDM axiale', task: 'identify', scope: 'both', img: 'img/thorax/tdm_08.jpg', src: TDMT + ', image 18',
      prompt: "Coupe TDM axiale basse du thorax : contenu du médiastin postérieur. " + NUM,
      targets: [T(6, 'Œsophage', .989, .364), T(8, 'Aorte thoracique descendante', .815, .966), T(3, 'Veine cave inférieure', .297, .032)],
      note: RADIO + " Dans le médiastin postérieur, l'aorte descendante longe le flanc gauche des corps vertébraux puis passe progressivement derrière l'œsophage ; la veine azygos monte à droite, le conduit thoracique entre l'aorte et l'azygos (Syllabus thorax p. 85-90)." },
    { module: 'thorax', id: 'tv07', ch: 'oesophage', modality: 'Photo cadavérique (coupe anatomique axiale)', task: 'identify', pins: true, scope: 'both', img: 'img/thorax/cadavre_coupe_t5.jpg', src: T5,
      prompt: "Coupe anatomique transversale du thorax en T5, vue d'en haut : l'œsophage et ses rapports. Attention : sur cette coupe anatomique, le côté gauche du sujet est à gauche de l'image. " + PIN.replace('Les légendes ont été masquées : é', 'É'),
      targets: [T(1, 'Œsophage', .509, .521), T(2, 'Aorte descendante', .448, .613), T(3, 'Bronche principale gauche', .327, .526), T(4, 'Bronche principale droite', .591, .464), T(5, 'Veine cave supérieure', .555, .314)],
      note: "En T5, l'œsophage est en arrière de la bifurcation trachéale et de la bronche principale gauche (empreinte bronchique), à droite de l'aorte descendante. Ce rapport avec la bronche gauche est l'un des rétrécissements de l'œsophage (Syllabus thorax p. 65-66)." },
    { module: 'thorax', id: 'tv08', ch: 'poumons', modality: 'Photo cadavérique (coupe anatomique axiale)', task: 'identify', pins: true, scope: 'both', img: 'img/thorax/cadavre_coupe_t5.jpg', src: T5,
      prompt: "Coupe anatomique transversale du thorax en T5, vue d'en haut : poumons et bronches. Attention : le côté gauche du sujet est à gauche de l'image. " + PIN.replace('Les légendes ont été masquées : é', 'É'),
      targets: [T(1, 'Poumon droit', .777, .536), T(2, 'Poumon gauche', .186, .433), T(3, 'Bronche principale droite', .591, .464), T(4, 'Bronche principale gauche', .327, .526)],
      note: "La bronche principale droite est plus courte, plus large et plus verticale que la gauche (d'où les corps étrangers inhalés à droite) ; la gauche, plus longue, passe sous l'arc aortique et devant l'œsophage (Syllabus thorax p. 39-47)." },
    { module: 'thorax', id: 'tv09', ch: 'plevre', modality: 'TDM axiale', task: 'identify', scope: 'both', img: 'img/thorax/tdm_08.jpg', src: TDMT + ', image 18',
      prompt: "Coupe TDM axiale basse du thorax : le dôme hépatique apparaît entouré de poumon. " + NUM,
      targets: [T(1, 'Poumon droit', .033, .792), T(7, 'Poumon gauche', .946, .874), T(2, 'Lobe droit du foie (dôme)', .084, .161)],
      note: RADIO + " Le parenchyme pulmonaire qui entoure le dôme du foie occupe le récessus costo-diaphragmatique, partie la plus déclive de la cavité pleurale, où s'accumulent les épanchements (ponction pleurale au-dessus du bord supérieur de la côte sous-jacente) (Syllabus thorax p. 48-53)." },

    /* ---------------- ABDOMEN ---------------- */
    { module: 'abdomen', id: 'av01', ch: 'jejuno', modality: 'TDM sagittale', task: 'identify', scope: 'both', img: 'img/abdomen/tdm_sag_jejuno.jpg', src: SAG,
      prompt: "Coupe TDM sagittale médiane d'une femme (avant à gauche de l'image) : anses iléales pelviennes et leurs rapports. " + NUM,
      targets: [T(48, 'Iléum', .426, .787), T(24, 'Côlon sigmoïde', .542, .821), T(27, 'Vessie', .443, .866), T(25, 'Rectum', .635, .872), T(30, 'Utérus', .66, .821)],
      note: "Les dernières anses iléales descendent dans le petit bassin, au contact de la vessie, de l'utérus et du côlon sigmoïde : c'est pourquoi une pathologie iléale (ou une appendicite pelvienne) peut se manifester par des signes urinaires ou gynécologiques (Syllabus abdomen p. 54-57)." },
    { module: 'abdomen', id: 'av02', ch: 'rectum', modality: 'TDM axiale', task: 'identify', scope: 'both', img: 'img/abdomen/tdm_rectum_f2.jpg', src: PELV + '75, coupe f, 2e série)',
      prompt: "Coupe TDM axiale du périnée postérieur (homme) au niveau du canal anal. " + NUM,
      targets: [T(6, 'Canal anal', .561, .497), T(36, "Muscle élévateur de l'anus", .49, .531), T(18, 'Artère fémorale', .347, .137), T(19, 'Veine fémorale', .388, .208)],
      note: RADIO + " Le canal anal traverse le diaphragme pelvien ; l'élévateur de l'anus le sangle latéralement. Les zones graisseuses noires de part et d'autre sont les fosses ischio-anales, sous et en dehors de l'élévateur (siège des abcès ano-rectaux) (Syllabus abdomen p. 70-79). L'artère fémorale est en dehors de la veine fémorale." },
    { module: 'abdomen', id: 'av03', ch: 'plexus', modality: 'TDM axiale', task: 'identify', scope: 'both', img: 'img/abdomen/tdm_plexus_psoas.jpg', src: PELV + '72, coupe c)',
      prompt: "Coupe TDM axiale du grand bassin : repères musculaires du plexus lombaire. " + NUM,
      targets: [T(7, 'Muscle grand psoas', .626, .434), T(8, 'Muscle iliaque', .285, .553), T(30, 'Aile du sacrum', .593, .606), T(6, 'Muscles érecteurs du rachis', .439, .763)],
      note: RADIO + " Le plexus lombaire (L1-L4) se forme dans le grand psoas. Le nerf fémoral sort par le bord latéral du psoas et descend dans la gouttière entre psoas et iliaque ; le nerf obturateur sort par son bord médial ; le tronc lombo-sacral (L4-L5) croise l'aile du sacrum pour rejoindre le plexus sacral (Syllabus abdomen p. 127-128)." },
    { module: 'abdomen', id: 'av04', ch: 'peritoine', modality: 'Coupe anatomique sagittale (schéma)', task: 'identify', pins: true, scope: 'both', img: 'img/abdomen/coupe_sagittale_peritoine.jpg',
      src: 'Diaporama « Cavité abdominale, péritoine et pelvis » (résumé), coupe sagittale de l\'abdomen (schéma légendé, p. 2)',
      prompt: "Coupe sagittale paramédiane de l'abdomen montrant le péritoine (vue de la gauche, avant à gauche de l'image). " + PIN,
      targets: [T(1, 'Petit omentum', .287, .216), T(2, 'Mésocôlon transverse', .282, .366), T(3, 'Grand omentum', .179, .552), T(4, 'Mésentère', .362, .431), T(5, 'Côlon transverse', .222, .43), T(6, 'Estomac', .154, .317), T(7, 'Pancréas', .397, .261), T(8, 'Duodénum (partie horizontale, D3)', .381, .353)],
      note: "La bourse omentale est en arrière de l'estomac et du petit omentum, en avant du pancréas. Le mésocôlon transverse sépare l'étage sus-mésocolique de l'étage sous-mésocolique ; la racine du mésentère croise D3, qui reste rétropéritonéal comme le pancréas. Le grand omentum pend en tablier devant les anses grêles (Syllabus abdomen p. 29-35)." },

    /* ---------------- PELVIS ---------------- */
    { module: 'urogenital', id: 'uw01', ch: 'vessie', modality: 'TDM axiale', task: 'identify', scope: 'both', img: 'img/urogenital/tdm_vessie_b2.jpg', src: PELV + '74, coupe b, 2e série)',
      prompt: "Coupe TDM axiale du petit bassin (homme), vessie en réplétion. " + NUM,
      targets: [T(8, 'Vessie', .531, .299), T(50, "Muscle droit de l'abdomen", .499, .152), T(53, 'Sacrum', .549, .761)],
      note: RADIO + " Pleine, la vessie remonte au-dessus de la symphyse et vient au contact de la paroi abdominale antérieure (muscles droits) : on peut la ponctionner au-dessus du pubis sans traverser le péritoine." },
    { module: 'urogenital', id: 'uw02', ch: 'vessie', modality: 'IRM sagittale', task: 'identify', scope: 'both', img: 'img/urogenital/irm_vessie_b.jpg', src: IRM + 'b)',
      prompt: "IRM sagittale paramédiane du pelvis masculin (avant à gauche de l'image) : rapports de la vessie. " + NUM,
      targets: [T(6, 'Prostate', .464, .574), T(7, 'Vésicule séminale', .561, .476), T(8, 'Fosse ischio-anale', .612, .714)],
      note: "Chez l'homme, la vessie repose en bas sur la prostate et répond en arrière aux vésicules séminales, aux conduits déférents et au rectum. En avant, le numéro 28 désigne l'espace rétropubien (de Retzius), entre pubis et vessie (non évalué, hors lexique)." },
    { module: 'urogenital', id: 'uw03', ch: 'uretre', modality: 'IRM sagittale', task: 'identify', scope: 'both', img: 'img/urogenital/irm_uretre_d.jpg', src: IRM + 'd)',
      prompt: "IRM sagittale médiane du pelvis masculin (avant à gauche de l'image) : l'urètre prostatique. " + NUM,
      targets: [T(27, 'Urètre prostatique', .509, .557), T(7, 'Vésicule séminale', .495, .512), T(16, 'Canal anal', .57, .656), T(26, 'Côlon sigmoïde', .375, .321), T(22, 'Testicule', .213, .842)],
      note: "L'urètre masculin traverse successivement la prostate (urètre prostatique, où s'abouchent les conduits éjaculateurs), le diaphragme uro-génital (urètre intermédiaire ou membranacé, partie la plus étroite et la plus fixe) puis le corps spongieux (urètre spongieux)." },
  ];

  ['thorax', 'abdomen', 'urogenital'].forEach(m => ANAT.register(m, { imaging: imaging.filter(q => q.module === m).map(q => { const c = Object.assign({}, q); delete c.module; return c; }) }));

  Object.assign(ANAT.lexMap, {
    tv01: { 1: 'veine cave supérieure', 2: 'aorte ascendante', 3: 'auricule droit', 4: 'fosse ovale', 5: 'sinus coronaire', 6: 'veine cave inférieure', 7: 'artère pulmonaire droite' },
    tv02: { 1: 'trachée', 3: 'tronc brachio-céphalique', 4: 'veine brachio-céphalique gauche', 7: 'artère carotide commune gauche', 8: 'artère subclavière gauche', 9: 'œsophage' },
    tv03: { 5: 'muscle grand pectoral', 6: 'muscle petit pectoral' },
    tv04: { 1: 'muscle grand pectoral', 2: 'muscle petit pectoral' },
    tv05: { 3: 'veine cave supérieure', 4: 'aorte ascendante', 5: 'tronc pulmonaire', 9: 'aorte descendante' },
    tv06: { 6: 'œsophage', 8: 'aorte descendante', 3: 'veine cave inférieure' },
    tv07: { 1: 'œsophage', 2: 'aorte descendante', 3: 'bronche souche gauche', 4: 'bronche souche droite', 5: 'veine cave supérieure' },
    tv08: { 1: 'poumon droit', 2: 'poumon gauche', 3: 'bronche souche droite', 4: 'bronche souche gauche' },
    tv09: { 1: 'poumon droit', 7: 'poumon gauche', 2: 'lobe droit du foie' },
    av01: { 48: 'iléum', 24: 'colon sigmoïde', 27: 'vessie', 25: 'rectum', 30: 'utérus' },
    av02: { 6: 'canal anal', 36: "muscle élévateur de l'anus", 18: 'artère fémorale', 19: 'veine fémorale' },
    av03: { 7: 'muscle psoas', 8: 'muscle iliaque' },
    av04: { 1: 'petit omentum', 2: 'mésocolon transverse', 3: 'grand omentum', 4: 'mésentère', 5: 'colon transverse', 6: 'estomac', 7: 'pancréas', 8: 'duodénum 3' },
    uw01: { 8: 'vessie', 50: "muscle grand droit de l'abdomen", 53: 'sacrum' },
    uw02: { 6: 'prostate', 7: 'vésicules séminales', 8: 'fosse ischio-anale' },
    uw03: { 27: 'urètre prostatique', 7: 'vésicules séminales', 16: 'canal anal', 26: 'colon sigmoïde', 22: 'testicule' },
  });
})();
