/* Exercices d'image (lot 3) : coupes anatomiques et IRM du pelvis légendées par lettres (diaporama Pelvis p. 238-241).
   Les abréviations imprimées ont été masquées sur l'image ; les pastilles numérotées les remplacent. Chargé après lexique.js. */
(function () {
  const T = (n, label, x, y) => ({ n, label, x, y });
  const PIN = "Les abréviations du livre ont été masquées : écrivez au stylet le nom de chaque structure désignée par une pastille, puis affichez la correction.";
  const SRC = s => `Diaporama Pelvis, ${s} (planche légendée)`;
  const imaging = [
    { id: 'uk01', ch: 'prostate', modality: 'Coupe anatomique sagittale', task: 'identify', pins: true, img: 'img/urogenital/coupe_mediane_homme.jpg', src: SRC('bassin masculin, coupe anatomique médiane (A)'),
      prompt: "Coupe anatomique médiane du bassin masculin (avant à gauche de l'image). " + PIN,
      targets: [T(1, "Muscle droit de l'abdomen", .164, .187), T(2, 'Vessie urinaire', .456, .266), T(3, 'Cul-de-sac recto-vésical', .747, .187), T(4, 'Sacrum', .891, .175), T(5, 'Prostate', .391, .595), T(6, 'Rectum', .628, .583), T(7, 'Corps caverneux du pénis', .191, .758), T(8, 'Bulbe du pénis', .402, .889), T(9, 'Anus (canal anal)', .586, .897)],
      note: "Le cul-de-sac recto-vésical (Douglas de l'homme) est le point le plus déclive de la cavité péritonéale ; la prostate est sous la vessie, en avant du rectum." },
    { id: 'uk02', ch: 'prostate', modality: 'IRM sagittale', task: 'identify', pins: true, img: 'img/urogenital/irm_mediane_homme.jpg', src: SRC('bassin masculin, coupe IRM médiane (B)'),
      prompt: "IRM médiane du bassin masculin (avant à gauche de l'image). " + PIN,
      targets: [T(1, "Muscle droit de l'abdomen", .105, .096), T(2, 'Vessie urinaire', .395, .289), T(3, 'Cul-de-sac recto-vésical', .679, .228), T(4, 'Glande (vésicule) séminale', .609, .447), T(5, 'Rectum', .702, .469), T(6, 'Prostate', .553, .640), T(7, 'Corps caverneux du pénis', .207, .789), T(8, 'Anus (canal anal)', .649, .864), T(9, 'Sacrum', .960, .149)] },
    { id: 'uk03', ch: 'plancher', modality: 'IRM coronale', task: 'identify', pins: true, img: 'img/urogenital/irm_coronale_homme.jpg', src: SRC('bassin masculin, coupe IRM coronale (D)'),
      prompt: "IRM coronale du bassin masculin passant par la vessie et la prostate. " + PIN,
      targets: [T(1, 'Muscle psoas', .306, .137), T(2, 'Muscle iliaque', .231, .309), T(3, 'Ilium', .178, .370), T(4, 'Vessie urinaire', .484, .490), T(5, "Muscle élévateur de l'anus", .621, .542), T(6, 'Muscle obturateur interne', .673, .605), T(7, 'Muscle obturateur externe', .764, .664), T(8, 'Prostate', .523, .645), T(9, 'Bulbe du pénis', .517, .772)],
      note: "L'élévateur de l'anus est tendu entre l'obturateur interne (en dehors) et les viscères pelviens ; la prostate repose sur lui." },
    { id: 'uk04', ch: 'plancher', modality: 'Coupe anatomique axiale', task: 'identify', pins: true, img: 'img/urogenital/coupe_transv_homme.jpg', src: SRC('bassin et périnée masculins, coupe anatomique transversale (E)'),
      prompt: "Coupe anatomique transversale du périnée masculin. " + PIN,
      targets: [T(1, 'Corps caverneux', .451, .225), T(2, 'Bulbe du pénis', .460, .375), T(3, 'Canal anal', .491, .569), T(4, 'Fosse ischio-anale', .344, .583), T(5, 'Branche ischio-pubienne', .335, .386), T(6, 'Muscle grand fessier', .122, .862)] },
    { id: 'uk05', ch: 'penis', modality: 'IRM axiale', task: 'identify', pins: true, img: 'img/urogenital/irm_axiale_homme.jpg', src: SRC('périnée masculin, coupe IRM transversale (F)'),
      prompt: "IRM axiale du périnée masculin. " + PIN,
      targets: [T(1, 'Pilier du pénis (corps caverneux)', .442, .393), T(2, 'Urètre', .502, .473), T(3, 'Canal anal', .502, .561), T(4, 'Muscle obturateur externe', .821, .494), T(5, 'Branche ischio-pubienne', .688, .535), T(6, 'Nerf sciatique', .925, .661), T(7, 'Fosse ischio-anale', .396, .661)] },
    { id: 'uk06', ch: 'plancher', modality: 'IRM coronale', task: 'identify', pins: true, img: 'img/urogenital/irm_coronale_rectum.jpg', src: SRC('bassin masculin, coupe IRM coronale (G)'),
      prompt: "IRM coronale passant par le rectum et les vésicules séminales. " + PIN,
      targets: [T(1, 'Sacrum', .545, .038), T(2, 'Rectum', .493, .349), T(3, 'Glandes (vésicules) séminales', .377, .556), T(4, 'Muscle obturateur interne', .170, .731), T(5, "Muscle élévateur de l'anus", .348, .962), T(6, 'Canal anal', .541, .957), T(7, 'Ilium', .118, .438)] },
    { id: 'uk07', ch: 'uterus', modality: 'Coupe anatomique sagittale', task: 'identify', pins: true, img: 'img/urogenital/coupe_mediane_femme.jpg', src: SRC('bassin féminin, coupe anatomique médiane (A)'),
      prompt: "Coupe anatomique médiane du bassin féminin (avant à gauche de l'image). " + PIN,
      targets: [T(1, 'Vessie urinaire', .360, .314), T(2, "Corps de l'utérus", .496, .149), T(3, "Col de l'utérus", .516, .380), T(4, 'Rectum', .616, .471), T(5, 'Vagin', .593, .667), T(6, 'Sacrum', .860, .059)],
      note: "Utérus antéversé et antéfléchi, couché sur la vessie ; le cul-de-sac recto-utérin (Douglas) sépare utérus et rectum." },
    { id: 'uk08', ch: 'ovaire', modality: 'IRM coronale', task: 'identify', pins: true, img: 'img/urogenital/irm_coronale_femme.jpg', src: SRC('bassin féminin, coupe IRM coronale (D)'),
      prompt: "IRM coronale oblique du bassin féminin passant par l'utérus. " + PIN,
      targets: [T(1, 'Rectum', .686, .277), T(2, 'Ovaire', .086, .510), T(3, "Corps de l'utérus", .430, .585), T(4, 'Vessie urinaire', .461, .767), T(5, 'Muscle obturateur externe', .161, .862), T(6, 'Os pubien', .378, .903)] },
    { id: 'uk09', ch: 'vagin', modality: 'Coupe anatomique axiale', task: 'identify', pins: true, img: 'img/urogenital/coupe_transv_femme.jpg', src: SRC('périnée féminin, coupe anatomique transversale (E)'),
      prompt: "Coupe anatomique transversale du périnée féminin. " + PIN,
      targets: [T(1, 'Artère fémorale', .040, .195), T(2, 'Veine fémorale', .102, .197), T(3, 'Urètre', .499, .395), T(4, 'Vagin', .494, .460), T(5, 'Rectum', .488, .605), T(6, 'Muscle obturateur externe', .186, .444), T(7, 'Muscle obturateur interne', .270, .507), T(8, 'Fosse ischio-anale', .328, .597), T(9, "Muscle élévateur de l'anus", .619, .666), T(10, 'Muscle grand fessier', .127, .786)],
      note: "D'avant en arrière sur la ligne médiane : urètre, vagin, rectum ; latéralement, la fosse ischio-anale entre élévateur de l'anus et obturateur interne." }
  ];
  Object.assign(ANAT.lexMap, {
    uk01: { 1: 'muscle grand droit de l\'abdomen', 2: 'vessie', 3: 'cul de sac de douglas', 4: 'sacrum', 5: 'prostate', 6: 'rectum', 7: 'penis', 8: 'penis', 9: 'canal anal' },
    uk02: { 1: 'muscle grand droit de l\'abdomen', 2: 'vessie', 3: 'cul de sac de douglas', 4: 'vésicules séminales', 5: 'rectum', 6: 'prostate', 7: 'penis', 8: 'canal anal', 9: 'sacrum' },
    uk03: { 1: 'muscle psoas', 2: 'muscle iliaque', 3: 'os coxal', 4: 'vessie', 5: 'muscle élévateur de l\'anus', 6: 'muscle obturateur interne', 7: 'muscle obturateur externe', 8: 'prostate', 9: 'penis' },
    uk04: { 1: 'penis', 2: 'penis', 3: 'canal anal', 4: 'fosse ischio-anale', 5: 'os coxal', 6: 'muscle grand fessier' },
    uk05: { 1: 'penis', 2: 'urètre', 3: 'canal anal', 4: 'muscle obturateur externe', 5: 'os coxal', 6: 'nerf sciatique', 7: 'fosse ischio-anale' },
    uk06: { 1: 'sacrum', 2: 'rectum', 3: 'vésicules séminales', 4: 'muscle obturateur interne', 5: 'muscle élévateur de l\'anus', 6: 'canal anal', 7: 'os coxal' },
    uk07: { 1: 'vessie', 2: 'utérus', 3: 'utérus', 4: 'rectum', 5: 'vagin', 6: 'sacrum' },
    uk08: { 1: 'rectum', 2: 'ovaire', 3: 'utérus', 4: 'vessie', 5: 'muscle obturateur externe', 6: 'os coxal' },
    uk09: { 1: 'artère fémorale', 2: 'veine fémorale', 3: 'urètre', 4: 'vagin', 5: 'rectum', 6: 'muscle obturateur externe', 7: 'muscle obturateur interne', 8: 'fosse ischio-anale', 9: 'muscle élévateur de l\'anus', 10: 'muscle grand fessier' }
  });
  ANAT.register('urogenital', { imaging });
})();
