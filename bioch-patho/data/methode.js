/* Guidage de la révision (décembre 2026) : comment travailler chaque chapitre et comment résoudre chaque type d'exercice.
   Toutes les valeurs et démarches sont reprises des synthèses du cours (data/chXX.js) et des annales vérifiées
   (data/annales_tuyaux.js) : rien de nouveau n'est introduit ici, c'est un mode d'emploi.
   BP.EXAM : date et format de l'examen. BP.GUIDE[id] : par chapitre,
     focus  : ce que le professeur demande sur ce chapitre ;
     schema : les schémas à savoir redessiner de mémoire ;
     coeur  : les chiffres et listes à connaître par cœur ;
     meth   : méthodes de résolution { t, quand, steps[], ex: { q, a } } (exemple corrigé tiré des annales). */
BP.EXAM = {
  date: '2027-01-18',
  format: [
    '<b>2 à 3 grandes questions ouvertes sur 5 points</b> : souvent un cas clinique (gazométrie, natrémie, bilan) ou un mécanisme à <b>schématiser</b>.',
    '<b>10 à 15 petites questions sur 1 point</b> : un chiffre, une enzyme, un signe, un effet secondaire, un « pourquoi » en deux lignes.',
    'Une <b>gazométrie</b> tombe presque chaque année. Le diabète, le fer, les lipides, l\'ammoniac et la bilirubine reviennent très souvent.'
  ],
  short: [
    'Répondez en <b>une ou deux phrases</b> : le mot attendu d\'abord (l\'enzyme, le chiffre, le nom), puis le mécanisme en une ligne.',
    'Pour un « pourquoi » : <b>cause → mécanisme → conséquence</b>. Exemple : déficit en G6PD → pas de NADPH → pas de glutathion réduit → hémolyse.',
    'Pour un chiffre : donnez la <b>valeur et l\'unité</b> (LDL > 190 mg/dL ; déficit en eau = 0,6 × poids × (Na − 140) / 140).'
  ],
  open: [
    '<b>Une phrase d\'introduction</b> qui définit le sujet et annonce le plan.',
    '<b>Le schéma</b> quand il est demandé (et même s\'il ne l\'est pas) : flèches dans l\'ordre chronologique, enzymes et hormones nommées.',
    '<b>Les mécanismes enchaînés</b> : chaque étape amène la suivante, avec ↑ / ↓ pour chaque marqueur.',
    'Pour un cas clinique : <b>diagnostic, démarche (examens), diagnostic différentiel, traitement</b>. Le professeur attend la démarche autant que le diagnostic.',
    '<b>Les valeurs chiffrées</b> et une phrase de conclusion clinique.'
  ]
};

BP.GUIDE = {
  acidobase: {
    focus: 'Le professeur donne une gazométrie et attend : le trouble, aigu ou chronique, compensé ou mixte, la cause, la démarche et les diagnostics différentiels. La natrémie (SIADH, hyponatrémie, calcul du déficit en eau) revient aussi très souvent.',
    schema: ['L\'arbre de décision de la gazométrie (pH → PaCO₂ ou HCO₃⁻ → compensation → trou anionique)', 'L\'arbre de l\'hyponatrémie selon la volémie (hypo-, eu-, hypervolémie)'],
    coeur: [
      'pH 7,40 ± 0,05 ; acidémie < 7,38, alcalémie > 7,45',
      'PaCO₂ 40 ± 5 mmHg ; HCO₃⁻ 24 mEq/L (22 à 26)',
      'HCO₃⁻ = 0,03 × PaCO₂ × 10^(pH − 6,1) (Henderson-Hasselbalch, pKa 6,1)',
      'Aigu : pH −0,08 par 10 mmHg de PaCO₂ en plus (et +0,08 par 10 mmHg en moins)',
      'Acidose métabolique : PaCO₂ attendue ≈ 40 − 1,2 × (24 − HCO₃⁻) (plancher 10-15 mmHg)',
      'Alcalose respiratoire chronique : HCO₃⁻ ↓ de 0,4 × la baisse de PaCO₂ (2 h, maximum en 2-3 jours) ; jamais sous 10',
      'Acidose respiratoire chronique : le rein retient HCO₃⁻ en 3 à 5 jours, la chlorémie baisse, le TA reste constant',
      'TA = (Na⁺ + K⁺) − (Cl⁻ + HCO₃⁻) = 10 ± 2 ; corrigé = TA + 0,25 × (40 − albumine g/L)',
      'TA augmenté : lactate, insuffisance rénale, acidocétose, toxiques (méthanol, éthylène glycol, salicylés, metformine)',
      'TA urinaire = Na + K − Cl urinaires : < 0 perte digestive (diarrhée) ; > 0 acidose tubulaire rénale',
      'Alcalose métabolique : Cl⁻ urinaire, à distance des diurétiques : < 25 hypovolémie (vomissements, aspiration) ; > 40 hypervolémie (Conn, charge en bicarbonate)',
      'Déficit en eau = 0,6 × poids × (Na − 140) / 140',
      'Correction de l\'hyponatrémie : sévère symptomatique 1 mEq/L/h pendant 6-8 h ; chronique 0,5 mEq/L/h maximum (sinon myélinolyse centropontine)',
      'Osmolalité urinaire dans l\'hypernatrémie : > 600 apport insuffisant ; 300-600 diurèse osmotique ; < 300 diabète insipide'
    ],
    meth: [
      { t: 'Interpréter une gazométrie (méthode en 5 étapes)', quand: 'On vous donne pH, PaCO₂, HCO₃⁻ (parfois absent), Na, K, Cl, lactate.',
        steps: [
          '<b>pH</b> : acidémie (< 7,38) ou alcalémie (> 7,45) ? Notez-le en premier.',
          '<b>Qui explique le pH ?</b> Si HCO₃⁻ manque, calculez-le : 0,03 × PaCO₂ × 10^(pH − 6,1). Acidémie + PaCO₂ > 45 = acidose respiratoire ; acidémie + HCO₃⁻ < 22 = acidose métabolique. Alcalémie + PaCO₂ < 35 = alcalose respiratoire ; alcalémie + HCO₃⁻ > 26 = alcalose métabolique.',
          '<b>La compensation est-elle celle attendue ?</b> Respiratoire : comparez le pH à la règle de 0,08 par 10 mmHg (pH moins bas que prévu = chronique compensé ; plus bas = mixte). Métabolique : PaCO₂ attendue ≈ 40 − 1,2 × (24 − HCO₃⁻). Si la PaCO₂ réelle est plus haute, une acidose respiratoire s\'ajoute (trouble mixte).',
          '<b>La cause.</b> Acidose métabolique : <b>trou anionique</b> = (Na + K) − (Cl + HCO₃⁻) ; > 12 : acide ajouté (lactate, IR, acidocétose, toxiques) ; normal : perte de HCO₃⁻ hyperchlorémique, puis TA urinaire (< 0 digestif, > 0 rénal). Alcalose métabolique : <b>chlore urinaire</b>, à distance des diurétiques (< 25 : hypovolémie, vomissements ou aspiration ; > 40 : hypervolémie, Conn, charge en bicarbonate) ; regardez la kaliémie. Trouble respiratoire : cherchez la cause clinique.',
          '<b>Conclusion rédigée</b> : nom complet du trouble (« acidose métabolique à TA augmenté, compensée ») + cause probable + examens à demander (lactate, cétonémie, glycémie, trou osmolaire, ionogramme urinaire) + traitement de la cause.'
        ],
        ex: { q: 'Patient schizophrène comateux (examen août 2014) : pH 7,21 ; PaCO₂ 25 ; Na 140 ; K 5 ; Cl 99.',
          a: '1. pH 7,21 : acidémie. 2. HCO₃⁻ ≈ 0,03 × 25 × 10^1,11 ≈ 10 : acidose métabolique. 3. PaCO₂ attendue ≈ 40 − 1,2 × 14 ≈ 23 : la PaCO₂ réelle (25) est proche, compensation adaptée. 4. TA = 145 − (99 + 10) = 36 : très augmenté ; patient psychiatrique comateux : intoxication (méthanol, éthylène glycol, salicylés) ; doser lactate, cétones, calculer le trou osmolaire. 5. Conclusion : acidémie sur acidose métabolique à TA très augmenté, compensée, suspicion d\'intoxication.' } },
      { t: 'Alcalose métabolique (type examen 2025)', quand: 'pH élevé et HCO₃⁻ élevé.',
        steps: ['Alcalémie + HCO₃⁻ > 26 : alcalose métabolique.', 'Compensation attendue : hypoventilation (PaCO₂ ↑). PaCO₂ normale = pas de compensation.', 'Cause : perte de H⁺ digestive (vomissements, aspiration gastrique) ou rénale (diurétiques, Conn), ou rétention de HCO₃⁻.', 'Chlore urinaire pour trancher ; hypokaliémie fréquente.', 'Traitement : la cause ; NaCl si hypovolémie, KCl si hypokaliémie.'],
        ex: { q: 'pH 7,66 ; PaCO₂ 41 ; HCO₃⁻ 48 ; K 3,2 ; Cl 107 (examen août 2025). Trouble et étiologie ?',
          a: 'Alcalémie, HCO₃⁻ 48 : <b>alcalose métabolique</b>, PaCO₂ normale donc non compensée. Étiologie : vomissements répétés ou aspiration gastrique (perte d\'HCl), avec hypokaliémie associée.' } },
      { t: 'Hyponatrémie : diagnostic et urgence', quand: 'Na < 135 mEq/L, souvent avec confusion.',
        steps: ['Vérifier qu\'elle est <b>hypo-osmolaire</b> (osmolalité plasmatique basse).', 'Évaluer la <b>gravité</b> : symptômes sévères (obnubilation, coma, convulsions) = urgence ; aiguë ou chronique ?', 'Évaluer la <b>volémie</b> cliniquement : hypovolémie (pertes digestives : Na urinaire bas ; pertes rénales, diurétiques, Addison : Na urinaire élevé), euvolémie (SIADH, hypothyroïdie, déficit en glucocorticoïdes, potomanie), hypervolémie (insuffisance cardiaque, cirrhose, néphrotique).', 'SIADH : euvolémique, osmolalité urinaire inadaptée (> 100), Na urinaire élevé ; causes : SNC, cancer bronchique à petites cellules, pneumopathie, médicaments, douleur postopératoire.', 'Traitement selon le groupe (NaCl isotonique, restriction hydrique, vaptans, urée) et <b>vitesse</b> : 1 mEq/L/h pendant 6-8 h si sévère, 0,5 mEq/L/h si chronique. Trop vite : myélinolyse centropontine.'],
        ex: { q: 'Confusion, natrémie 104 mEq/L sans insuffisance rénale (avril 2012). Démarche et correction ?',
          a: 'Hyponatrémie sévère symptomatique : urgence. Osmolalité plasmatique, évaluation de la volémie, Na et osmolalité urinaires, TSH et cortisol. Euvolémique avec urines concentrées : SIADH. Correction par NaCl hypertonique à 1 mEq/L/h pendant 6-8 h, puis ≤ 0,5 mEq/L/h pour éviter la myélinolyse centropontine.' } },
      { t: 'Hypernatrémie : calcul du déficit en eau', quand: 'Na > 145 mEq/L, patient âgé ou dépendant.',
        steps: ['Hypernatrémie = hyperosmolarité = déshydratation cellulaire ; symptôme majeur : la soif (patient qui ne peut pas boire).', 'Osmolalité urinaire : > 600 apport insuffisant ou pertes extrarénales ; 300-600 diurèse osmotique ; < 300 diabète insipide.', 'Déficit en eau = 0,6 × poids × (Na − 140) / 140.', 'Correction lente (osmoles idiogéniques cérébrales : œdème cérébral si trop rapide).'],
        ex: { q: 'Patiente de 50 kg, Na 160 mEq/L (avril 2011). Volume d\'eau à apporter ?', a: '0,6 × 50 × (160 − 140) / 140 = 30 × 0,143 ≈ <b>4,3 L</b>, à corriger lentement.' } }
    ]
  },

  foie: {
    focus: 'Encéphalopathie ammoniacale (grande question), bilirubine et ictères (Gilbert, Crigler-Najjar, néonatal, hémolyse), porphyries, intoxication au paracétamol. Questions de mécanisme : il faut savoir enchaîner les étapes.',
    schema: ['Cycle de l\'urée et encéphalopathie ammoniacale (intestin → foie → cerveau → astrocyte)', 'Catabolisme de l\'hème : GR → biliverdine → bilirubine non conjuguée → albumine → foie (UDP-glucuronyltransférase) → conjuguée → bile', 'Paracétamol : voies normales et NAPQI'],
    coeur: [
      'Bilirubine totale normale 0,1 à 1 mg/dL ; Gilbert 1,3 à 3 mg/dL non conjuguée, asymptomatique',
      'Non conjuguée = avant le foie (hémolyse) ou défaut de conjugaison ; conjuguée = foie ou voies biliaires',
      'Nouveau-né : > 17 mg/dL de non conjuguée = risque cérébral (ictère nucléaire) ; photothérapie 450-495 nm',
      'Crigler-Najjar 1 : UDP-GT indétectable, greffe ; type 2 : déficit partiel',
      'Enzyme régulée de l\'hème : ALA synthase (ALAS1 foie, ALAS2 érythroïde, limitée par le fer)',
      'Porphyrie aiguë : douleurs abdominales, signes neuropsychiques, déclenchée par œstroprogestatifs ; traitement : hémine (inhibe ALAS1)',
      'Paracétamol : NAPQI, glutathion épuisé ; antidote N-acétylcystéine ; diagramme de Prescott, dosage à partir de 4 h',
      'Ammoniac : glutamine synthétase de l\'astrocyte ; traitement lactulose ; valproate hyperammoniémiant'
    ],
    meth: [
      { t: 'Ictère : conjugué ou non ?', quand: 'Bilirubine augmentée, ictère, nouveau-né jaune.',
        steps: ['La bilirubine est-elle <b>non conjuguée</b> ou <b>conjuguée</b> ?', 'Non conjuguée + signes d\'<b>hémolyse</b> (haptoglobine ↓, LDH ↑, réticulocytes ↑, anémie) : ictère préhépatique.', 'Non conjuguée sans hémolyse : défaut de conjugaison. Modérée (≈ 2 mg/dL), asymptomatique : <b>Gilbert</b>. Nouveau-né grave : Crigler-Najjar.', 'Conjuguée : atteinte hépatique ou obstruction biliaire (cholestase).', 'Nouveau-né : physiologique (immaturité de l\'UDP-GT, GR immatures) mais danger au-delà de 17 mg/dL : photothérapie.'],
        ex: { q: 'Patient asymptomatique, bilirubine 2 mg/dL non conjuguée (2015). Diagnostic ?', a: '<b>Syndrome de Gilbert</b> : activité diminuée de l\'UDP-glucuronyltransférase, sans hémolyse, bénin.' } },
      { t: 'Encéphalopathie ammoniacale : la chaîne à dérouler', quand: '« Pourquoi l\'ammoniac est-il toxique / mortel ? », « pourquoi le coma persiste ? »',
        steps: ['Les bactéries coliques produisent l\'ammoniac, normalement capté par le foie (veine porte) et transformé en urée.', 'Insuffisance hépatique (ou déficit du cycle de l\'urée) : l\'ammoniac passe la barrière hémato-encéphalique.', 'Astrocyte : glutamine synthétase, la glutamine s\'accumule, attire l\'eau : <b>œdème cérébral</b>.', 'Consommation d\'α-cétoglutarate : Krebs inhibé, ATP ↓.', 'Mortel : hypertension intracrânienne, engagement. Traitement : lactulose, éviter le valproate.'],
        ex: { q: 'Pourquoi le coma persiste-t-il alors que l\'ammoniémie est revenue à la normale (2014) ?', a: 'La glutamine reste accumulée dans les astrocytes (œdème), le déficit en α-cétoglutarate et en ATP persiste, et d\'autres neurotoxiques interviennent.' } },
      { t: 'Intoxication au paracétamol', quand: 'Tentative de suicide, une boîte avalée.',
        steps: ['Voies normales : glucurono- et sulfoconjugaison.', 'Surdosage : voies saturées, cytochrome P450 produit le NAPQI, neutralisé par le glutathion.', 'Glutathion épuisé : peroxydation lipidique, <b>nécrose hépatocytaire</b> (insuffisance hépatique aiguë).', 'Diagramme de Prescott (paracétamolémie selon le temps, à partir de 4 h) pour décider de la N-acétylcystéine.'],
        ex: { q: 'Patient ayant avalé 12 g de paracétamol : complication ? (2015)', a: '<b>Hépatite cytolytique, insuffisance hépatique aiguë</b> par le NAPQI après épuisement du glutathion ; antidote : N-acétylcystéine selon le diagramme de Prescott.' } }
    ]
  },

  digestif: {
    focus: 'Le diabète est le sujet le plus rentable : du prédiabète au diabète, coma acidocétosique ou hyperosmolaire, glucotoxicité (5 voies). Aussi : absorption des glucides et des lipides (5 phases), mucoviscidose, maladie cœliaque, Hartnup, absorption du NaCl.',
    schema: ['Les 5 voies de la glucotoxicité', 'Absorption des lipides en 5 phases', 'Absorption des glucides par l\'entérocyte (SGLT1, GLUT5, GLUT2)'],
    coeur: [
      'Glucotoxicité : 1. produits de glycation avancée (AGE), 2. radicaux libres, 3. polyols, 4. hexosamines, 5. protéine kinase C (DAG)',
      'Lipides : 1. hydrolyse des TG (lipase) ; 2. solubilisation par les sels biliaires (micelles) ; 3. absorption et resynthèse des TG ; 4. assemblage en chylomicrons ; 5. exocytose vers la lymphe',
      'Glucides : SGLT1 (glucose, galactose, avec Na⁺), GLUT5 (fructose), GLUT2 (sortie basolatérale)',
      'Acidocétose (type 1) : acidose à TA augmenté, Kussmaul, haleine « pomme de reinette »',
      'Coma hyperosmolaire (type 2) : diurèse osmotique, déshydratation, pas d\'acidocétose',
      'HbA1c = hémoglobine glyquée, marqueur de l\'équilibre du diabète',
      'Mucoviscidose : CFTR ; test de la sueur (Cl⁻ élevé) ; iléus méconial, pancréatite du nourrisson'
    ],
    meth: [
      { t: 'Coma chez un diabétique : acidocétose ou hyperosmolaire ?', quand: 'Glycémie très élevée et coma.',
        steps: ['Regardez la <b>gazométrie</b> : acidose métabolique à TA augmenté = acidocétose ; pas d\'acidose = hyperosmolaire.', 'Recherchez les <b>corps cétoniques</b> (urines, sang) et l\'haleine acétonique.', 'Acidocétose : insulinopénie → lipolyse → AG au foie → cétogenèse (type 1).', 'Hyperosmolaire : type 2 ; diurèse osmotique, déshydratation, insuffisance rénale fonctionnelle qui aggrave l\'hyperglycémie.', 'Traitement des deux : insuline + réhydratation.'],
        ex: { q: 'Glycémie 800 mg/dL, coma (2017). Diagnostic et trouble ?', a: 'Sans acidose ni cétose : <b>coma hyperosmolaire</b> (diabète de type 2). Avec acidose à TA augmenté et cétonurie : acidocétose diabétique.' } },
      { t: 'Grande question sur la glucotoxicité', quand: '« Expliquez la glucotoxicité dans les complications chroniques du diabète. »',
        steps: ['Introduction : l\'hyperglycémie chronique fait entrer le glucose dans les cellules indépendantes de l\'insuline (endothélium, rein, nerf, rétine).', 'Citez et expliquez les <b>5 voies</b> une par une (AGE, ROS, polyols, hexosamines, PKC), avec la conséquence de chacune.', 'Concluez sur les complications : micro- et macroangiopathie, néphropathie, rétinopathie, neuropathie.'],
        ex: { q: 'Citez les 5 voies de la glucotoxicité (2013, 2014).', a: 'Produits de glycation avancée (AGE), radicaux libres oxygénés, voie des polyols, voie des hexosamines, voie de la protéine kinase C.' } }
    ]
  },

  lipides: {
    focus: 'Beaucoup de petites questions ciblées (seuil de LDL de l\'hypercholestérolémie familiale, effets secondaires des statines, anti-PCSK9, fibrates, Tangier, inhibiteur de la CPT, MCAD) et des bilans lipidiques à interpréter.',
    schema: ['Les lipoprotéines (chylomicrons, VLDL, IDL, LDL, HDL) et leurs apoprotéines', 'β-oxydation et sa régulation (malonyl-CoA → CPT1)'],
    coeur: [
      'Apo A = HDL ; apo B = LDL ; apo C = VLDL / IDL',
      'Friedewald : LDL = CT − (TG/5 + HDL), fausse si TG > 400 mg/dL',
      'Hypercholestérolémie familiale : y penser si LDL > 190 mg/dL chez l\'adulte (> 135 chez l\'enfant)',
      'Statines : inhibent l\'HMG-CoA réductase ; effets secondaires : toxicité musculaire (jusqu\'à la rhabdomyolyse), transaminases ↑',
      'Alternatives : ézétimibe, anti-PCSK9, niacine ; fibrates pour les TG',
      'Anti-PCSK9 + statine : la statine augmente aussi PCSK9, l\'anticorps la neutralise',
      'Malonyl-CoA inhibe la CPT1',
      'Tangier : défaut d\'ABCA1, absence de HDL',
      'Hypercholestérolémie secondaire : hypothyroïdie, syndrome néphrotique, cholestase',
      'Déficit en MCAD ou CPT : hypoglycémie hypocétosique'
    ],
    meth: [
      { t: 'Interpréter un bilan lipidique', quand: 'Cholestérol total, HDL, TG donnés ; question « conseils et traitement ? »',
        steps: ['Calculez le LDL (Friedewald) si TG < 400.', 'Identifiez le <b>problème dominant</b> : LDL élevé (risque cardiovasculaire) ou TG très élevés (risque de <b>pancréatite aiguë</b>).', 'Cherchez une cause <b>secondaire</b> (hypothyroïdie, néphrotique, cholestase, alcool, diabète) avant de parler de forme primaire.', 'LDL > 190 mg/dL : hypercholestérolémie familiale ; infarctus chez l\'enfant : forme homozygote.', 'Traitement : régime et activité ; statine pour le LDL (± ézétimibe, anti-PCSK9) ; fibrate en premier si TG majeurs.'],
        ex: { q: 'Homme de 27 ans : CT 325, HDL 35, TG 2760 mg/dL. Conseils et traitement ?', a: 'Problème dominant : <b>hypertriglycéridémie majeure</b> (risque de pancréatite). Arrêt de l\'alcool, moins de sucres rapides et de graisses, activité physique ; <b>fibrate</b> en premier ; statine ensuite si le LDL le justifie.' } },
      { t: 'Hypoglycémie hypocétosique', quand: 'Enfant, jeûne, hypoglycémie sans corps cétoniques.',
        steps: ['Pas de corps cétoniques = la β-oxydation hépatique est bloquée (CPT, MCAD, carnitine).', 'La néoglucogenèse manque de l\'ATP et du NADH tirés des AG : hypoglycémie.', 'Le muscle privé d\'AG consomme plus de glucose.', 'Traitement : éviter le jeûne, glucides, TG à chaîne moyenne.'],
        ex: { q: 'Pourquoi une hypoglycémie hypocétosique dans un déficit de la β-oxydation (2017) ?', a: 'Le bloc empêche la cétogenèse (pas de corps cétoniques) et prive la néoglucogenèse de l\'ATP et du NADH des AG ; le muscle consomme davantage de glucose.' } }
    ]
  },

  fer: {
    focus: 'Grande question récurrente : « décrivez et schématisez de façon chronologique le métabolisme du fer dans le cancer / l\'anémie inflammatoire » (2011, 2025). Petites questions : hepcidine, bilan martial à interpréter, hémochromatose.',
    schema: ['La séquence chronologique en 8 étapes : agression → cytokines (IL-6) → hepcidine ↑ → ferroportine dégradée → fer stocké (ferritine ↑) → hypoferrémie → érythropoïèse freinée → anémie inflammatoire', 'Les acteurs : DMT1, ferroportine, transferrine, ferritine, hepcidine'],
    coeur: [
      'Hepcidine : hormone hépatique, dégrade la ferroportine ; induite par fer ↑ et inflammation (IL-6), freinée par carence, hypoxie, EPO',
      'Transferrine : protéine de phase aiguë négative (↓ dans l\'inflammation, ↑ dans la carence)',
      'Ferritine : stockage, phase aiguë positive (↑ dans l\'inflammation) ; < 30 ng/mL = carence',
      'sTfR / log ferritine : < 1 anémie inflammatoire pure ; > 2 carence martiale (associée ou non)',
      'Anémie : Hb < 13 g/dL (homme), < 12 (femme)',
      'Hémochromatose (HFE) : fer ↑, saturation très ↑, ferritine ↑ ; traitement saignées'
    ],
    meth: [
      { t: 'Lire un bilan martial', quand: 'Fer, transferrine, saturation, ferritine (± récepteur soluble) donnés.',
        steps: ['Regardez la <b>ferritine</b> en premier : basse = carence martiale ; élevée = inflammation (ou surcharge).', 'Transferrine : ↑ dans la carence, ↓ dans l\'inflammation.', 'Ferritine intermédiaire : calculez le ratio <b>sTfR / log ferritine</b> (< 1 inflammation pure ; > 2 carence associée).', 'Tout élevé avec saturation très haute : hémochromatose.', 'Anémie microcytaire : carence (saignement), inflammation chronique, thalassémie.'],
        ex: { q: 'Transferrine et saturation basses, ferritine normale, ratio > 2 (avril 2012). Diagnostic ?', a: '<b>Carence martiale</b>, souvent associée à une inflammation qui maintient la ferritine dans les normes.' } },
      { t: 'Grande question : fer dans le cancer / l\'inflammation', quand: '5 points, schéma attendu.',
        steps: ['Introduction : but de l\'organisme = priver les bactéries et les cellules tumorales de fer.', 'Dérouler les <b>8 étapes dans l\'ordre</b> (schéma) en nommant les cytokines (TNF-α, IL-1β, IL-6, IFN-γ).', 'Donner l\'évolution de <b>chaque marqueur</b> : fer ↓, transferrine ↓, saturation ↓, ferritine ↑, sTfR normal, ratio < 1.', 'IFN-γ freine l\'EPO : anémie normo- puis microcytaire, arégénérative.', 'Cancer : saignements (carence associée, ratio > 2) et chimiothérapie aggravent.'],
        ex: { q: 'Décrivez chronologiquement le métabolisme du fer dans le cancer (août 2025, 5 pts).', a: 'Cytokines tumorales et inflammatoires (IL-6) → hepcidine ↑ → ferroportine dégradée (entérocyte, macrophage) → fer séquestré, ferritine ↑ → fer sérique ↓, transferrine ↓, saturation ↓ → érythropoïèse freinée (IFN-γ, EPO ↓) → anémie inflammatoire ; ratio sTfR / log ferritine < 1, > 2 si saignement associé.' } }
    ]
  },

  regulation: {
    focus: 'Schéma demandé : régulation des voies métaboliques après un repas et au jeûne (10 h, prolongé). Corps cétoniques (synthèse, utilisation, pourquoi le foie ne les consomme pas). Métabolisme tumoral.',
    schema: ['Repas (insuline) / jeûne (glucagon) : foie, muscle, tissu adipeux, cerveau', 'Cétogenèse dans le foie et cétolyse dans les tissus'],
    coeur: [
      'Besoins au repos : environ 20 kcal/kg/jour (≈ 1500 kcal pour 70 kg)',
      'Réserves : glycogène hépatique 70 g, musculaire 120 g ; graisse 15 kg',
      'Krebs par tour : 3 NADH, 1 FADH₂, 1 GTP',
      'Phases du jeûne : < 4 h exogène ; 4-16 h glycogène + néoglucogenèse ; 16-28 h néoglucogenèse ; 2 j foie + rein ; jeûne prolongé : le cerveau utilise surtout les corps cétoniques',
      'Corps cétoniques : HMG-CoA synthase puis lyase ; le foie n\'a pas la succinyl-CoA transférase (thiophorase) : il produit sans consommer',
      'Glycérol au jeûne : foie et rein (glycérokinase) → glucose'
    ],
    meth: [
      { t: 'Grande question : régulation au jeûne ou après un repas', quand: '« Schématisez et expliquez la régulation des voies métaboliques après un jeûne de 10 heures. »',
        steps: ['Les <b>hormones</b> : insuline ↓, glucagon et adrénaline ↑ (AMPc, PKA).', '<b>Foie</b> : glycogénolyse, néoglucogenèse (lactate, alanine, glycérol), lipogenèse arrêtée, β-oxydation, début de cétogenèse.', '<b>Tissu adipeux</b> : lipolyse (lipase hormonosensible).', '<b>Muscle</b> : utilise les AG, garde son glycogène.', '<b>Cerveau, GR</b> : glucose. Faites le schéma organe par organe avec les flèches.'],
        ex: { q: 'Pourquoi le foie ne peut-il pas utiliser les corps cétoniques ?', a: 'Il lui manque la <b>succinyl-CoA : acétoacétate CoA-transférase</b> (thiophorase) : il les produit mais ne les consomme pas.' } }
    ]
  },

  glucides: {
    focus: 'Glycogénoses (Von Gierke, Pompe, McArdle), déficit en G6PD, rôle du NAD⁺ dans la glycolyse anaérobie, voie des pentoses, galactosémie et intolérance au fructose, hypoglycémie.',
    schema: ['Glycolyse et néoglucogenèse avec les enzymes irréversibles', 'Voie des pentoses phosphates (NADPH, ribose)'],
    coeur: [
      'Von Gierke (glucose-6-phosphatase) : hypoglycémie de jeûne, acidose lactique, hyperuricémie, hyperlipidémie',
      'Pompe (α-1,4-glucosidase lysosomale) : nourrisson cardiomégalie ; adulte insuffisance respiratoire, ventilation non invasive',
      'McArdle (phosphorylase musculaire) : crampes à l\'effort, pas d\'élévation du lactate',
      'G6PD : pas de NADPH, pas de glutathion réduit, hémolyse (corps de Heinz)',
      'NAD⁺ : la LDH régénère le NAD⁺ en réduisant le pyruvate en lactate, la glycolyse continue',
      'Voie des pentoses : NADPH (glutathion, synthèses) et ribose-5-P (nucléotides)',
      'Le muscle n\'a pas de glucose-6-phosphatase : il ne libère pas de glucose'
    ],
    meth: [
      { t: 'Reconnaître une glycogénose', quand: 'Enfant ou adulte avec hypoglycémie, hépatomégalie, crampes ou cardiomégalie.',
        steps: ['Atteinte <b>hépatique</b> (hypoglycémie de jeûne, hépatomégalie) : Von Gierke (+ lactate, acide urique, TG ↑).', 'Atteinte <b>musculaire</b> à l\'effort (crampes, myoglobinurie, pas de lactate) : McArdle.', 'Atteinte <b>lysosomale</b> (cardiomégalie du nourrisson, insuffisance respiratoire de l\'adulte) : Pompe.', 'Nommez l\'enzyme déficiente, puis expliquez chaque signe par le blocage.'],
        ex: { q: 'Nourrisson de 6 mois : hépatomégalie, hypoglycémie dès 4 h de jeûne, lactate, acide urique et TG élevés.', a: '<b>Von Gierke</b> (déficit en glucose-6-phosphatase) : le glucose-6-P ne sort pas en glucose, il est dévié vers le lactate, les purines et la lipogenèse. Traitement : glucides répartis, éviter le jeûne.' } }
    ]
  },

  poumons: {
    focus: 'Schéma des espèces radicalaires (synthèse et défenses), hypoxie et HIF, mucoviscidose (CFTR, test de la sueur, pneumonies), transport de l\'O₂ (DO₂).',
    schema: ['Synthèse et régulation des radicaux libres : O₂•⁻ → SOD → H₂O₂ → catalase / glutathion peroxydase ; Fenton (Fe²⁺) → OH•'],
    coeur: [
      'Le radical le plus réactif est OH• (pas le superoxyde)',
      'Défenses : SOD, catalase, glutathion (régénéré par le NADPH), séquestration du fer',
      'Sources : chaîne respiratoire (complexes I et III), NADPH oxydase, MPO (HOCl), Fenton',
      'Mucoviscidose : mucus épais, clairance mucociliaire ↓, infections et pneumonies',
      'DO₂ = débit cardiaque × CaO₂ ; inotropes (dobutamine) pour augmenter le débit'
    ],
    meth: [
      { t: 'Grande question : schéma des radicaux libres', quand: '« Schématisez et expliquez la synthèse des espèces radicalaires. »',
        steps: ['<b>Sources</b> : chaîne respiratoire, NADPH oxydase des phagocytes, myéloperoxydase (HOCl).', '<b>Cascade</b> : O₂•⁻ → (SOD) H₂O₂ → (Fenton, Fe²⁺) OH•.', '<b>Défenses</b> : SOD, catalase, glutathion peroxydase + NADPH, séquestration du fer.', '<b>Conséquences</b> : peroxydation lipidique, oxydation des protéines et de l\'ADN.'],
        ex: { q: 'Citez une manière de contrer les radicaux libres (2014).', a: 'Superoxyde dismutase, catalase, glutathion (régénéré par le NADPH), séquestration du fer.' } }
    ]
  },

  gr: {
    focus: 'Petites questions fréquentes : P50 de l\'HbF, 2,3-BPG du GR sénescent, carboxyhémoglobine, marqueurs d\'hémolyse, déficit en G6PD et en pyruvate kinase, intoxication au CO.',
    schema: ['Courbe de dissociation de l\'Hb : déplacements à droite et à gauche'],
    coeur: [
      'P50 : 26 mmHg pour l\'HbA, 20 mmHg pour l\'HbF (fixe peu le 2,3-BPG, plus affine : capte l\'O₂ maternel au placenta)',
      '2,3-BPG diminue avec l\'âge du GR',
      'Carboxyhémoglobine (selon le cours) : < 5 % non-fumeur, < 9 % fumeur ; grave > 25 %',
      'Hémolyse : haptoglobine ↓, LDH ↑, bilirubine non conjuguée ↑, réticulocytes ↑',
      'CO : oxygénothérapie, hyperbare si grave'
    ],
    meth: [
      { t: 'Prouver une hémolyse', quand: 'Anémie + ictère, ou question « deux marqueurs ».',
        steps: ['Haptoglobine effondrée, LDH ↑, bilirubine non conjuguée ↑, réticulocytes ↑.', 'Cause : déficit en G6PD (stress oxydant), pyruvate kinase, hémoglobinopathie.'],
        ex: { q: 'Deux marqueurs d\'hémolyse (2013, 2014).', a: 'Haptoglobine ↓ et LDH ↑ (aussi bilirubine non conjuguée ↑, réticulocytes ↑).' } }
    ]
  },

  adipeux: {
    focus: 'Grande question type : « l\'adiponectine : les 4 grands mécanismes + schéma obligatoire » (2017, 2018, 2019). Petite question : citez deux adipokines. Lien obésité et inflammation, graisse brune.',
    schema: ['Adiponectine → AdipoR1/R2 → AMPK et PPAR-α → effets sur le glucose, les lipides et les vaisseaux'],
    coeur: [
      'Adipokines : adiponectine, leptine, résistine, TNF-α, IL-6',
      'Adiponectine : diminuée dans l\'obésité et l\'insulinorésistance',
      'Graisse brune : UCP1 (thermogénine) découple la phosphorylation oxydative'
    ],
    meth: [
      { t: 'Grande question : l\'adiponectine', quand: '5 points, schéma obligatoire.',
        steps: ['Structure et régulation : adipokine la plus sécrétée ; ↑ par l\'insuline, ↓ par glucocorticoïdes et TNF-α ; inversement liée à l\'obésité.', 'Récepteurs AdipoR1/R2 (APPL1), T-cadhérine.', '<b>1.</b> AMPK : ACC inactivée, malonyl-CoA ↓, CPT1 libérée, β-oxydation ↑.', '<b>2.</b> Glucose : GLUT4, captation musculaire ↑, production hépatique ↓.', '<b>3.</b> PPAR-α : TG musculaires et hépatiques ↓, lipotoxicité évitée.', '<b>4.</b> Vaisseaux : ACAT ↓ (moins de cellules spumeuses), ROS ↓, NO ↑, anti-adhésion.'],
        ex: { q: 'Citez deux adipokines (2011, 2014).', a: 'Adiponectine et leptine (aussi résistine, TNF-α, IL-6).' } }
    ]
  },

  reinionique: {
    focus: 'Bases nécessaires au chapitre 10.2 (compartiments, osmolalité, ADH, aldostérone) et petites questions : signes de la maladie d\'Addison, trou osmolaire.',
    schema: ['Compartiments liquidiens et mouvements d\'eau selon l\'osmolalité'],
    coeur: [
      'Eau = 60 % du poids (IC 40 %, EC 20 %)',
      'Osmolalité plasmatique ≈ 290 ; calculée = 2 × Na + glucose/18 + urée/2,8',
      'Trou osmolaire = mesurée − calculée, normal < 10',
      'Addison : mélanodermie (ACTH ↑), hypotension, hyponatrémie, hyperkaliémie, hypoglycémie'
    ],
    meth: [
      { t: 'Calculer une osmolalité et un trou osmolaire', quand: 'Suspicion d\'intoxication (méthanol, éthylène glycol).',
        steps: ['Osmolalité calculée = 2 × Na + glucose (mg/dL) / 18 + urée (mg/dL) / 2,8.', 'Trou osmolaire = mesurée − calculée ; > 10 : osmoles non mesurées (alcools toxiques).'],
        ex: { q: 'Na 140, glucose 90, urée 28 mg/dL : osmolalité calculée ?', a: '2 × 140 + 90/18 + 28/2,8 = 280 + 5 + 10 = <b>295</b>.' } }
    ]
  },

  membrane: {
    focus: 'Chapitre peu rentable (≈ 3 %) : les 5 types de signalisation, protéine kinase, sildénafil (PDE5, GMPc), toxine du choléra, Fabry.',
    schema: ['Récepteur couplé aux protéines G → adénylate cyclase → AMPc → PKA'],
    coeur: ['Signalisation : endocrine, paracrine, autocrine, juxtacrine, synaptique', 'Sildénafil : inhibe la PDE5, GMPc ↑, PKG, vasodilatation ; danger avec les dérivés nitrés', 'Toxine du choléra : ADP-ribosyle la Gαs, adénylate cyclase activée en permanence, AMPc ↑, CFTR ouvert, diarrhée sécrétoire'],
    meth: []
  },

  hemostase: {
    focus: 'Chapitre le moins rentable (≈ 2 %) : facteur d\'initiation de la coagulation, thrombine, plasmine.',
    schema: ['Cascade simplifiée : facteur tissulaire + VII → thrombine → fibrine ; fibrinolyse par la plasmine'],
    coeur: ['Initiation : facteur tissulaire (active le VII)', 'Protéine activée centrale : thrombine (IIa), fibrinogène → fibrine', 'Fibrinolyse : plasmine (plasminogène activé par le t-PA)'],
    meth: []
  }
};
