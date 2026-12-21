/* Compléments ciblant les pages de cours encore non couvertes (mesure de outils_dev/coverage_histo.js). */
(function () {
  const q = (id, ch, src, text, opts, a, exp) => ({ id, ch, origin: 'gen', ansSrc: 'cours', src, q: text, opts, a, exp: `<p>${exp}</p>` });
  const v = (id, ch, src, s, a, exp) => ({ id, ch, origin: 'gen', src, s, a, exp: `<p><b>${a ? 'Vrai' : 'Faux'}.</b> ${exp}</p>` });
  const d = (id, ch, cat, src, w, alt, def) => ({ id, ch, cat, origin: 'gen', src, w, alt, d: def });
  HISTO.register({
    qcm: [
      // Peau : cicatrisation, pathologies, poils, récepteurs
      q('g2_10', 'peau', 'Cours 2 (peau), p. 22', 'Quelle est la première phase de la cicatrisation cutanée ?', ['La phase proliférative', 'La formation du caillot', 'La réaction inflammatoire', 'Le remodelage'], 1,
        'Caillot (plaquettes, fibrine, acide hyaluronique), puis inflammation, prolifération, remodelage.'),
      q('g2_11', 'peau', 'Cours 2 (peau), p. 23', 'Quelles cellules rapprochent les lèvres de la plaie lors de la cicatrisation ?', ['Les kératinocytes', 'Les myofibroblastes', 'Les mélanocytes', 'Les mastocytes'], 1,
        'Environ une semaine après la lésion, des fibroblastes deviennent myofibroblastes ; leur contraction rapproche les lèvres, puis ils meurent par apoptose.'),
      q('g2_12', 'peau', 'Cours 2 (peau), p. 23', 'Comment nomme-t-on le tissu conjonctif envahi de capillaires de la phase proliférative ?', ['Le tissu de granulation', 'Le caillot fibrineux', 'La cicatrice fibreuse', "L'hypoderme"], 0,
        'Néovascularisation déclenchée par les cellules endothéliales lésées et les macrophages.'),
      q('g2_13', 'peau', 'Cours 2 (peau), p. 25', "Qu'est-ce que la spongiose de l'eczéma ?", ["Une accumulation de liquide entre les kératinocytes", 'Un œdème du derme', 'Une prolifération des mélanocytes', 'Un décollement derme-épiderme par frottement'], 0,
        "Elle peut aboutir à des ampoules intraépidermiques. L'œdème du derme caractérise l'urticaire ; le décollement par frottement, l'ampoule."),
      q('g2_14', 'peau', 'Cours 2 (peau), p. 25', "Quel médiateur est responsable de l'œdème dermique de l'urticaire ?", ["L'histamine", 'La mélanine', "L'EGF", 'La filaggrine'], 0,
        "L'augmentation de perméabilité vasculaire due à l'histamine forme une papule prurigineuse."),
      q('g2_15', 'peau', 'Cours 2 (peau), p. 31', 'Où se trouve la couche germinative (matrice) du poil ?', ["Dans la gaine épithéliale externe au niveau de l'épiderme", 'Au contact de la papille dermique, dans le bulbe', 'Dans la glande sébacée', 'Dans la médullaire du poil'], 1,
        'La base du bulbe est invaginée par la papille dermique vascularisée ; la matrice y forme le poil (kératine dure).'),
      q('g2_16', 'peau', 'Cours 2 (peau), p. 29', 'Quels récepteurs dermiques sont surtout associés à la perception du froid ?', ['Les corpuscules de Pacini', 'Les corpuscules de Krause', 'Les corpuscules de Meissner', 'Les cellules de Merkel'], 1,
        'Les corpuscules de Krause sont nombreux dans le clitoris et le gland ; les corpuscules de Golgi perçoivent les pressions légères.'),
      // Tube digestif
      q('g4_11', 'digestif', 'Cours 4 (tube digestif), p. 27', "Quelles cellules du DNES produisent la ghréline, hormone de l'appétit ?", ['Les cellules S', 'Les cellules X/A', 'Les cellules D', 'Les cellules I'], 1,
        'La production de ghréline est diminuée par la cholécystokinine, le GLP-1 et le peptide YY.'),
      q('g4_12', 'digestif', 'Cours 4 (tube digestif), p. 26', "Quelle pathologie associe gastrinome et hypersécrétion acide ?", ['La maladie de Crohn', 'Le syndrome de Zollinger-Ellison', 'La maladie de Hirschsprung', "L'anémie pernicieuse"], 1,
        "L'hypergastrinémie (gastrite atrophique ou gastrinome) provoque gastrites et ulcères gastriques et duodénaux."),
      q('g4_13', 'digestif', 'Cours 4 (tube digestif), p. 62', "Qu'est-ce qu'un réflexe court du tube digestif ?", ['Un réflexe passant par le système nerveux central', 'Un réflexe activant uniquement le système nerveux entérique', 'Une contraction volontaire', 'Une sécrétion hormonale à distance'], 1,
        'Les réflexes longs font intervenir le SNC et le système nerveux autonome ; les réflexes courts restent dans les plexus de Meissner et d\'Auerbach.'),
      q('g4_14', 'digestif', 'Cours 4 (tube digestif), p. 7', "Quel muscle forme le tiers supérieur de la musculeuse de l'œsophage ?", ['Du muscle lisse', 'Du muscle strié squelettique', 'Un mélange lisse et strié', 'Du muscle cardiaque'], 1,
        'Tiers supérieur : strié (sphincter pharyngo-œsophagien) ; tiers moyen : mixte ; tiers inférieur : lisse (sphincter gastro-œsophagien).'),
      // Endocrine : généralités
      q('g6_11', 'endocrine', 'Cours 6 (glandes endocrines), p. 4', 'Comment nomme-t-on la sécrétion hormonale réalisée par des neurones ?', ["L'autocrinie", 'La paracrinie', 'La neurosécrétion', 'La neurocrinie'], 2,
        "La neurocrinie désigne la transmission synaptique ; la neurosécrétion est une endocrinie dont les cellules productrices sont des neurones."),
      q('g6_12', 'endocrine', 'Cours 6 (glandes endocrines), p. 6', 'Quelle caractéristique concerne les hormones hydrophobes (stéroïdes, hormones thyroïdiennes) ?', ['Récepteurs membranaires et action rapide', 'Récepteurs cytoplasmiques et action lente et durable', 'Stockage dans des granules et mérocrinie', 'Transport libre dans le plasma'], 1,
        "Liées à des protéines de transport, elles agissent par un complexe hormone-récepteur transloqué dans le noyau."),
      q('g6_13', 'endocrine', 'Cours 6 (glandes endocrines), p. 21', "Où se terminent les axones des noyaux parvocellulaires de l'hypothalamus ?", ['Dans le lobe postérieur', "Dans l'éminence médiane, près des capillaires du système porte", "Dans l'épiphyse", 'Dans le lobe intermédiaire'], 1,
        "Les noyaux magnocellulaires (supraoptique, paraventriculaire) projettent vers le lobe postérieur."),
      // Urinaire
      q('g8_11', 'urinaire', 'Cours 8 (appareil urinaire), p. 3', 'Quel est le type de rein de l\'homme adulte ?', ['Unilobé', 'Plurilobé à lobulation invisible extérieurement', 'Plurilobé à lobulation visible', 'À lobes anatomiquement séparés'], 1,
        "Rongeurs : unilobé ; enfant et ruminants : lobulation visible ; cétacés : lobes séparés."),
      q('g8_12', 'urinaire', 'Cours 8 (appareil urinaire), p. 3', 'Quel est le débit de filtration glomérulaire chez l\'homme ?', ['12,5 ml/min', '125 ml/min (180 l/jour)', '1,25 l/min', '1 l/jour'], 1,
        '99 % du filtrat est réabsorbé par les tubules.'),
      q('g8_13', 'urinaire', 'Cours 8 (appareil urinaire), p. 40', "Combien de pyramides de Malpighi compte un rein humain ?", ['1', '3 à 5', '10 à 18', 'Plus de 50'], 2,
        'Chaque pyramide se termine par une papille entourée d\'un calice mineur.'),
      // Mâle
      q('g9_11', 'male', 'Cours 9 (appareil génital mâle), p. 43', 'Comment se nomme la cloison médiane incomplète séparant les deux corps caverneux ?', ["L'albuginée", 'La cloison pectiniforme', 'Le corps de Highmore', 'Le fascia de Colles'], 1,
        'Les formations érectiles sont entourées par une albuginée fibro-élastique.'),
      q('g9_12', 'male', 'Cours 9 (appareil génital mâle), p. 43', 'Par quelles artères le sang arrive-t-il aux aréoles du tissu érectile ?', ['Les artères spiralées', 'Les artères hélicines à coussinet', 'Les artères centrales', 'Les artères arquées'], 1,
        "Les veines de retour présentent des sphincters ; l'érection associe vasodilatation des artères érectiles et blocage du retour veineux."),
      q('g9_13', 'male', 'Cours 9 (appareil génital mâle), p. 46', 'Combien de temps les spermatozoïdes survivent-ils dans l\'utérus et les trompes ?', ['Quelques heures', 'Trois jours', 'Deux semaines', 'Un mois'], 1,
        'Le sperme (2,5 à 4 ml, 40 à 200 millions de spermatozoïdes par ml) contient des facteurs immunodépresseurs.'),
      q('g9_14', 'male', 'Cours 9 (appareil génital mâle), p. 28', 'Quel muscle peut remonter les testicules pour augmenter leur température ?', ['Le dartos', 'Le crémaster', 'Le bulbo-spongieux', "L'élévateur de l'anus"], 1,
        'Le plexus pampiniforme abaisse au contraire la température du sang artériel.'),
      // Féminin
      q('g10_11', 'femelle', 'Cours 10 (appareil génital féminin), p. 35', 'À partir de quand le placenta synthétise-t-il l\'HCS (HPL) ?', ['Dès la nidation', 'À partir de 40 jours de gestation', 'Au 3e mois', "Seulement à l'accouchement"], 1,
        "Son taux augmente jusqu'à l'accouchement ; elle stimule l'embryon, les glandes mammaires et la production placentaire de progestérone et d'œstrogènes."),
      q('g10_12', 'femelle', 'Cours 10 (appareil génital féminin), p. 36', 'Quel œstrogène devient dominant à la préménopause ?', ['Le 17β-œstradiol', "L'œstrone", "L'œstriol", "L'éthinylestradiol"], 1,
        'La production de 17β-œstradiol chute ; FSH et LH restent élevées sans réponse ovarienne.'),
      q('g10_13', 'femelle', 'Cours 10 (appareil génital féminin), p. 40', "Quel est le rôle des contractions à contre-sens de la trompe après le coït ?", ['Expulser le zygote', 'Faciliter la remontée des spermatozoïdes', "Provoquer l'ovulation", 'Former le corps jaune'], 1,
        'Elles sont provoquées par les prostaglandines du liquide séminal.'),
      q('g10_14', 'femelle', 'Cours 10 (appareil génital féminin), p. 53', "Quelles sont les caractéristiques de la glaire cervicale en période ovulatoire ?", ['Peu abondante, dense, pH < 7', 'Abondante, claire, fluide, pH > 8', 'Absente', 'Riche en glycogène'], 1,
        "Elle favorise le passage, la capacitation et la mobilité des spermatozoïdes ; en dehors de cette période, elle forme un bouchon muqueux acide."),
      q('g10_15', 'femelle', 'Cours 10 (appareil génital féminin), p. 57', 'Quand les cellules superficielles, le glycogène et la flore vaginale sont-ils maximaux sur les frottis ?', ['Jours 1 à 6', 'Jours 13 à 17', 'Jours 18 à 25', 'Jours 26 à 28'], 1,
        'Autour de l\'ovulation, le pH augmente transitoirement (5,5 à 6).'),
      // Lymphoïde
      q('g11_11', 'lymphoide', 'Cours 11 (organes lymphoïdes), p. 6', 'Où les lymphocytes B sont-ils sélectionnés vis-à-vis des antigènes du soi ?', ['Dans le thymus', 'Dans la moelle osseuse, au contact des cellules stromales', 'Dans la rate', 'Dans les ganglions'], 1,
        'Les lymphocytes B qui lient fortement les antigènes du soi sont éliminés par apoptose.'),
      q('g11_12', 'lymphoide', 'Cours 11 (organes lymphoïdes), p. 2', "Quelle immunité repose sur les anticorps produits par les plasmocytes ?", ["L'immunité cellulaire", "L'immunité humorale", "L'immunité innée", 'La tolérance'], 1,
        "L'immunité cellulaire est nécessaire contre les pathogènes intracellulaires inaccessibles aux anticorps."),
      q('g11_13', 'lymphoide', 'Cours 11 (organes lymphoïdes), p. 3', 'Combien de lymphocytes compte-t-on chez un adulte ?', ['Environ 10^6', 'Environ 10^9', 'Environ 10^12', 'Environ 10^15'], 2,
        'Ce sont de petites cellules de 7-10 µm au noyau rond très hétérochromatique.')
    ],
    vf: [
      v('vg2_7', 'peau', 'Cours 2 (peau), p. 24', 'Une plaie qui détruit les bulbes pileux permet la formation de nouveaux follicules pileux lors de la cicatrisation.', false, "Sans follicule résiduel, la réparation de l'épiderme ne reforme ni poils ni glandes sudoripares."),
      v('vg2_8', 'peau', 'Cours 2 (peau), p. 26', 'Le mélanome est une tumeur maligne qui métastase précocement.', true, 'Les métastases se détachent très tôt (tumeur de moins de 0,75 mm).'),
      v('vg4_6', 'digestif', 'Cours 4 (tube digestif), p. 3', 'Les capillaires du chorion du tube digestif sont fenestrés avec diaphragme.', true, 'Ils sont drainés vers la veine porte par les veines mésentériques.'),
      v('vg6_7', 'endocrine', 'Cours 6 (glandes endocrines), p. 6', 'Les hormones peptidiques agissent par des récepteurs membranaires et des seconds messagers.', true, 'Leur action est généralement rapide et de courte durée.'),
      v('vg8_6', 'urinaire', 'Cours 8 (appareil urinaire), p. 12', 'La gerboise possède 100 % de néphrons juxtamédullaires.', true, "D'où sa capacité extrême de concentration de l'urine."),
      v('vg9_4', 'male', 'Cours 9 (appareil génital mâle), p. 29', 'Les radiations ionisantes détruisent les spermatogonies.', true, 'Certains antimitotiques peuvent aussi altérer définitivement la lignée.'),
      v('vg10_5', 'femelle', 'Cours 10 (appareil génital féminin), p. 37', 'La musculeuse de la trompe utérine comprend une couche circulaire interne et une longitudinale externe fine.', true, 'Elle s\'épaissit du pavillon vers l\'isthme.'),
      v('vg11_9', 'lymphoide', 'Cours 11 (organes lymphoïdes), p. 9', 'Le marqueur CD16 caractérise les natural killers.', true, 'CD4 : T helpers ; CD8 : T cytotoxiques.')
    ],
    defs: [
      d('dg2_11', 'peau', 'pathologie', 'Cours 2 (peau), p. 25', 'Eczéma', [], "Dermatose inflammatoire avec accumulation de liquide entre les kératinocytes (spongiose) et altération de la barrière épidermique."),
      d('dg2_12', 'peau', 'pathologie', 'Cours 2 (peau), p. 25', 'Urticaire', [], "Réaction cutanée avec papule et démangeaisons due à un œdème du derme par augmentation de la perméabilité vasculaire (histamine)."),
      d('dg2_13', 'peau', 'structure', 'Cours 2 (peau), p. 23', 'Tissu de granulation', [], "Tissu conjonctif richement vascularisé, contenant macrophages et fibroblastes, formé pendant la phase proliférative de la cicatrisation."),
      d('dg4_12', 'digestif', 'pathologie', 'Cours 4 (tube digestif), p. 26', 'Syndrome de Zollinger-Ellison', ['Zollinger-Ellison', 'gastrinome'], "Tumeur neuroendocrine sécrétant de la gastrine en excès, responsable d'une hypersécrétion acide et d'ulcères."),
      d('dg6_11', 'endocrine', 'notion', 'Cours 6 (glandes endocrines), p. 4', 'Paracrinie', [], "Mode de communication où les molécules sécrétées localement modulent l'activité d'autres cellules du même tissu."),
      d('dg6_12', 'endocrine', 'notion', 'Cours 6 (glandes endocrines), p. 4', 'Autocrinie', [], "Mode de communication où la molécule libérée agit sur la cellule qui l'a produite ou sur ses voisines identiques."),
      d('dg9_11', 'male', 'pathologie', 'Cours 9 (appareil génital mâle), p. 28', 'Cryptorchidie', [], "Testicule resté en position abdominale, où la spermatogenèse est abolie alors que les cellules de Leydig sont préservées."),
      d('dg9_12', 'male', 'pathologie', 'Cours 9 (appareil génital mâle), p. 4', 'Varicocèle', [], "Dilatation du plexus veineux testiculaire, source de stress oxydant pour le testicule."),
      d('dg10_11', 'femelle', 'notion', 'Cours 10 (appareil génital féminin), p. 36', 'Ménopause', [], "Période (45-55 ans) où l'épuisement folliculaire arrête les ovulations et la sécrétion d'œstrogènes, avec FSH et LH élevées."),
      d('dg11_11', 'lymphoide', 'notion', 'Cours 11 (organes lymphoïdes), p. 2', 'Immunité humorale', [], "Immunité reposant sur les anticorps produits par les plasmocytes issus des lymphocytes B.")
    ]
  });
})();
