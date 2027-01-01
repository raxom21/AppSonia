/* Exercices d'image, lot 4 : photos cadavériques annotées par le professeur (étiquettes masquées) et scanners légendés du cours.
   scope:'both' = proposés à la fois en préparation d'examen et en Prépa interro. Chargé APRÈS data/lexique.js. */
(function () {
  const T = (n, label, x, y) => ({ n, label, x, y });
  const NUM = "Écrivez au stylet le nom de chaque structure à côté de son numéro, puis affichez la correction.";
  const PIN = "Les annotations du professeur ont été masquées : écrivez au stylet le nom de chaque structure désignée par une pastille, puis affichez la correction.";
  const RADIO = "Convention radiologique : la droite du patient est à gauche de l'image.";
  const TDMS = "Abdomen et pelvis d'un homme, TDM séquentielle en coupes axiales (planche légendée)";

  ANAT.register('abdomen', { imaging: [
    { id: 'ak01', ch: 'duodenum', modality: 'Photo cadavérique', task: 'identify', pins: true, scope: 'both', img: 'img/abdomen/cadavre_duodenum_prof.jpg',
      src: 'Diaporama Duodénum, dissection annotée par le professeur (p. 8)',
      prompt: "Dissection du cadre duodénal après ablation de l'estomac et du côlon transverse, vue antérieure. " + PIN,
      targets: [T(1, 'Duodénum 1', .337, .225), T(2, 'Duodénum 2', .256, .583), T(3, 'Duodénum 3', .454, .787), T(4, 'Duodénum 4', .757, .343), T(5, 'Pancréas', .459, .292), T(6, 'Artère mésentérique supérieure', .628, .435)],
      note: "Le cadre duodénal entoure la tête du pancréas ; les vaisseaux mésentériques supérieurs croisent D3 en avant." },
    { id: 'ak02', ch: 'foie', modality: 'Photo cadavérique', task: 'identify', pins: true, scope: 'both', img: 'img/abdomen/cadavre_foie_post.jpg',
      src: 'Diaporama Foie, face viscérale annotée par le professeur (p. 7)',
      prompt: "Foie isolé, vue postéro-inférieure (face viscérale). " + PIN,
      targets: [T(1, 'Veine cave inférieure', .552, .317), T(2, 'Vésicule biliaire', .622, .812), T(3, 'Lobe droit du foie', .812, .711), T(4, 'Lobe gauche du foie', .184, .533), T(5, 'Lobe caudé du foie', .436, .356), T(6, 'Lobe carré du foie', .523, .735)],
      note: "Le lobe caudé est du côté de la veine cave inférieure, en arrière du hile ; le lobe carré est du côté de la vésicule biliaire, en avant du hile. Tous deux sont dans le lexique 2027 et très demandés en V/F." },
    { id: 'ak03', ch: 'pancreas', modality: 'TDM axiale', task: 'identify', scope: 'both', img: 'img/abdomen/tdm_colon_c.jpg', src: 'Diaporama Côlon, ' + TDMS + ', coupe c',
      prompt: "Coupe TDM axiale passant par la tête du pancréas. " + NUM,
      targets: [T(14, 'Tête du pancréas', .406, .397), T(51, 'Artère mésentérique supérieure', .547, .431), T(20, 'Pilier gauche du diaphragme', .573, .582)], note: RADIO },
    { id: 'ak04', ch: 'colon', modality: 'TDM axiale', task: 'identify', scope: 'both', img: 'img/abdomen/tdm_colon_d.jpg', src: 'Diaporama Côlon, ' + TDMS + ', coupe d',
      prompt: "Coupe TDM axiale au niveau des reins (rapports du côlon descendant). " + NUM,
      targets: [T(8, 'Partie descendante (deuxième) du duodénum', .366, .5), T(15, 'Veine cave inférieure', .434, .521), T(16, 'Jéjunum', .62, .384), T(21, 'Rein gauche', .742, .722), T(9, 'Côlon descendant', .839, .621), T(43, 'Rein droit', .298, .698)], note: RADIO },
    { id: 'ak05', ch: 'vaisseaux', modality: 'TDM axiale', task: 'identify', scope: 'both', img: 'img/abdomen/tdm_duo_d.jpg', src: 'Diaporama Duodénum, ' + TDMS + ', coupe d',
      prompt: "Coupe TDM axiale sous les hiles rénaux. " + NUM,
      targets: [T(1, 'Aorte', .528, .517), T(9, 'Veine cave inférieure', .438, .517), T(15, 'Rein gauche', .708, .695), T(6, "Muscle oblique externe de l'abdomen", .851, .323)], note: RADIO },
    { id: 'ak06', ch: 'rein', modality: 'TDM axiale', task: 'identify', scope: 'both', img: 'img/abdomen/tdm_duo_h.jpg', src: 'Diaporama Duodénum, ' + TDMS + ', coupe h',
      prompt: "Coupe TDM axiale au niveau des pédicules rénaux. " + NUM,
      targets: [T(36, "Muscle droit de l'abdomen", .608, .094), T(55, 'Côlon transverse', .647, .19), T(45, 'Artère rénale droite', .534, .514), T(46, 'Veine rénale droite', .432, .554), T(34, 'Muscle grand psoas', .626, .676)], note: RADIO }
  ] });

  ANAT.register('urogenital', { imaging: [
    { id: 'ul01', ch: 'peritoine', modality: 'TDM axiale', task: 'identify', pins: true, img: 'img/abdomen/tdm_douglas.jpg', src: 'Diaporama Côlon, appendicite pelvienne, TDM annotée par le professeur (p. 52)',
      prompt: "TDM axiale du pelvis féminin chez une patiente opérée d'une appendicite compliquée. Les annotations ont été retirées. " + PIN,
      targets: [T(1, 'Vessie', .531, .138), T(2, 'Utérus', .528, .413), T(3, 'Cul-de-sac de Douglas (abcès)', .385, .622)],
      note: "Le cul-de-sac recto-utérin (Douglas) est le point le plus déclive de la cavité péritonéale : les collections (pus, sang) s'y accumulent. " + RADIO }
  ] });

  ANAT.register('thorax', { imaging: [
    { id: 'tx01', ch: 'vaisseaux', modality: 'Photo cadavérique', task: 'identify', pins: true, img: 'img/thorax/cadavre_gros_vaisseaux.jpg',
      src: 'Diaporama Thorax, dissection du médiastin supérieur annotée par le professeur (p. 22)',
      prompt: "Dissection du médiastin supérieur après exérèse du thymus, vue antérieure. " + PIN,
      targets: [T(1, 'Veine brachio-céphalique droite', .19, .31), T(2, 'Tronc brachio-céphalique', .485, .256), T(3, 'Trachée', .586, .251), T(4, 'Veine brachio-céphalique gauche', .481, .425), T(5, 'Aorte ascendante', .524, .593), T(6, 'Veine cave supérieure', .187, .693)],
      note: "La veine brachio-céphalique gauche, longue et oblique, croise en avant les branches de la crosse ; elle rejoint la droite pour former la VCS, à droite de l'aorte ascendante." },
    { id: 'tx02', ch: 'vaisseaux', modality: 'Photo cadavérique', task: 'identify', pins: true, img: 'img/thorax/cadavre_nerfs_vagues.jpg',
      src: 'Diaporama Thorax, trajet des nerfs récurrents, dissection annotée par le professeur (p. 32)',
      prompt: "Médiastin supérieur, dissection des nerfs (vue antérieure). " + PIN,
      targets: [T(1, 'Nerf vague droit', .359, .253), T(2, 'Nerf vague gauche', .908, .475)],
      note: "Le vague droit donne le récurrent droit sous l'artère subclavière droite ; le vague gauche donne le récurrent gauche sous la crosse de l'aorte." }
  ] });

  Object.assign(ANAT.lexMap, {
    ak01: { 1: 'duodénum 1', 2: 'duodénum 2', 3: 'duodénum 3', 4: 'duodénum 4', 5: 'pancréas', 6: 'artère mésentérique supérieure' },
    ak02: { 1: 'veine cave inférieure', 2: 'vésicule biliaire', 3: 'lobe droit du foie', 4: 'lobe gauche du foie', 5: 'lobe caudé du foie', 6: 'lobe carré du foie' },
    ak03: { 14: 'pancréas', 51: 'artère mésentérique supérieure', 20: 'pilier du diaphragme' },
    ak04: { 8: 'duodénum 2', 15: 'veine cave inférieure', 16: 'jejunum', 21: 'rein gauche', 9: 'colon descendant', 43: 'rein droit' },
    ak05: { 1: 'aorte abdominale', 9: 'veine cave inférieure', 15: 'rein gauche', 6: 'muscle oblique externe' },
    ak06: { 36: "muscle grand droit de l'abdomen", 55: 'colon transverse', 45: 'artère rénale droite', 46: 'veine rénale droite', 34: 'muscle psoas' },
    ul01: { 1: 'vessie', 2: 'utérus', 3: 'cul de sac de douglas' },
    tx01: { 1: 'veine brachio-céphalique droite', 2: 'tronc brachio-céphalique', 3: 'trachée', 4: 'veine brachio-céphalique gauche', 5: 'aorte ascendante', 6: 'veine cave supérieure' },
    tx02: { 1: 'nerf vague droit', 2: 'nerf vague gauche' }
  });
})();
