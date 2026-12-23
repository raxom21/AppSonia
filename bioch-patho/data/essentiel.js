/* « L'essentiel » et « Teste-toi » par partie de synthèse (décembre 2026).
   BP.ESS[id][clé] : clé = numéro de la partie (« 1 », « 2 »…) ou « C » pour la partie « Compléments ».
     p : priorité d'après les annales 2011-2025 (3 = tombe souvent, 2 = tombe parfois, 1 = rarement : à survoler) ;
     e : 3 à 5 points à retenir ; t : 2 à 3 questions éclair [question, réponse].
   Tout est repris des synthèses (data/chXX.js) : aucune notion nouvelle. Affiché par js/app.js et print_chapitre.html. */
BP.ESS = {
  acidobase: {
    fin: true,
    1: { p: 2, e: [
      'pH = 6,1 + log (HCO₃⁻ / 0,03 × PaCO₂). Normales : <b>pH 7,40 ± 0,05 ; PaCO₂ 40 ± 5 ; HCO₃⁻ 24</b>.',
      'Le pH dépend du <b>rapport</b> HCO₃⁻ (rein, métabolique) / PaCO₂ (poumon, respiratoire) ; l\'autre organe compense.',
      'Bicarbonate manquant : <b>HCO₃⁻ = 0,03 × PaCO₂ × 10<sup>(pH − 6,1)</sup></b>. Tampon ouvert : CO₂/HCO₃⁻ ; fermés : phosphates, protéines, os.'
    ], t: [
      ['pH 7,1 et PaCO₂ 45 mmHg : quel est le bicarbonate et quel trouble suggère-t-il ?', 'HCO₃⁻ = 0,03 × 45 × 10^(7,1 − 6,1) = 1,35 × 10 = 13,5 mmol/L : bas, donc acidose métabolique (avec une PaCO₂ non abaissée : composante respiratoire associée).'],
      ['Vérifiez que les valeurs normales donnent bien un pH de 7,40.', '0,03 × 40 = 1,2 ; 24 / 1,2 = 20 ; log 20 = 1,3 ; 6,1 + 1,3 = 7,40.'],
      ['Pourquoi une insuffisance respiratoire acidifie-t-elle plus vite qu\'une insuffisance rénale ?', 'Le poumon élimine environ 15 000 mmol/j de CO₂ contre 50 à 100 mEq/j d\'acides fixes pour le rein : l\'accumulation de CO₂ est beaucoup plus rapide (heures) que celle des acides fixes (heures à jours).'],
      ['Différence entre tampon ouvert et tampon fermé ? Exemples.', 'Ouvert : ses membres peuvent quitter l\'organisme (CO₂ par le poumon, HCO₃⁻ par le rein) : couple acide carbonique/bicarbonate. Fermé : reste dans l\'organisme : phosphates, protéines (albumine), os.'],
      ['Qu\'est-ce que le pKa ?', 'Le cologarithme de la constante de dissociation Ka ; c\'est le pH de demi-dissociation, auquel forme dissociée (A⁻) et non dissociée (HA) sont à concentrations égales. Pour le couple bicarbonate : 6,1.']
    ] },
    2: { p: 3, e: [
      'Démarche : ① pH ② qui l\'explique ③ compensation attendue ? ④ cause ⑤ conclusion.',
      'On ne surcorrige jamais. Aigu : <b>pH ∓ 0,08 par 10 mmHg</b> de PaCO₂ ; pH plus proche de 7,40 = chronique, plus éloigné = mixte.',
      'Acidose métabolique : <b>PaCO₂ attendue ≈ 40 − 1,2 × (24 − HCO₃⁻)</b> ; alcalose respiratoire chronique : HCO₃⁻ − 0,4 × ΔPaCO₂.'
    ], t: [
      ['pH 7,33 ; PaCO₂ 69 ; HCO₃⁻ 36 : interprétation selon la méthode du professeur ?', 'Acidémie, PaCO₂ élevée : acidose respiratoire. En aigu : 3 × 0,08 = 0,24, pH attendu 7,16. Le pH réel (7,33) est plus proche de la normale : acidose respiratoire chronique partiellement compensée ; la preuve est le HCO₃⁻ à 36 (rétention rénale).'],
      ['pH 7,12 ; PaCO₂ 60 ; HCO₃⁻ 12 ; Na 139 ; K 5 ; Cl 120 : interprétation ?', 'pH attendu pour une acidose respiratoire aiguë pure : 7,24. Le pH réel est plus bas et le HCO₃⁻ effondré : acidose mixte, respiratoire et métabolique. TA = 144 − 132 = 12 : normal, donc acidose métabolique hyperchlorémique (Cl 120).'],
      ['pH 7,21 ; PaCO₂ 45 ; HCO₃⁻ 18 : la compensation respiratoire est-elle adaptée ?', 'Acidose métabolique. PaCO₂ attendue ≈ 40 − 1,2 × 6 ≈ 33 mmHg ; la PaCO₂ réelle (45) est trop haute : acidose respiratoire associée (trouble mixte).'],
      ['Pourquoi un pH franchement alcalin avec un HCO₃⁻ bas n\'est-il pas une acidose métabolique ?', 'L\'organisme ne surcorrige jamais : le côté du pH désigne le trouble primaire. C\'est une alcalose respiratoire, dont le HCO₃⁻ bas est la compensation rénale (jamais sous 10 mEq/L).'],
      ['Acidémie aiguë à pH 7,24 d\'origine respiratoire pure : quelle PaCO₂ ?', '0,16 de pH = 2 × 0,08, soit 20 mmHg de plus : PaCO₂ ≈ 60 mmHg.']
    ] },
    3: { p: 3, e: [
      'Hypercapnie (> 45) ; aigu : pH − 0,08 par 10 mmHg, le bicarbonate monte peu.',
      'Chronique (3 à 5 j) : le rein retient le HCO₃⁻, le <b>Cl⁻ baisse</b> d\'autant, <b>TA constant</b>.',
      'Correction brutale : <b>alcalose post-hypercapnique</b> (KCl, NaCl, acétazolamide). Causes : production de CO₂ ↑, ventilation ↓, espace mort ↑.'
    ], t: [
      ['Pourquoi une hypochlorémie dans l\'acidose respiratoire chronique compensée ? Que devient le TA ?', 'Le rein retient le HCO₃⁻ en 3 à 5 jours ; le Cl⁻ est échangé dans les globules rouges et la chlorurie augmente. Le HCO₃⁻ gagné remplace le Cl⁻ perdu : le TA reste constant (10).'],
      ['On ventile un BPCO hypercapnique chronique et sa PaCO₂ se normalise en une heure : quel trouble apparaît, comment le traiter ?', 'Une alcalose métabolique post-hypercapnique : le HCO₃⁻ retenu par le rein reste élevé. Traitement : apport de chlore (KCl ou NaCl) ou acétazolamide (excrétion urinaire de HCO₃⁻).'],
      ['Pourquoi la fièvre donne-t-elle rarement une acidose respiratoire ?', 'L\'organisme augmente en même temps la production de CO₂ et la ventilation alvéolaire : la PaCO₂ reste normale, sauf si le poumon (BPCO) ou les muscles respiratoires (neuromyopathie) ne suivent pas.'],
      ['Citez les trois mécanismes d\'acidose respiratoire avec un exemple chacun.', 'Production de CO₂ augmentée (fièvre, hyperthyroïdie) ; ventilation minute diminuée (atteinte cérébrale, neuromyopathie, jonction neuromusculaire) ; espace mort augmenté (asthme, bronchopneumopathies).'],
      ['Pourquoi une hypercapnie aiguë donne-t-elle des troubles de conscience ?', 'Le CO₂ dilate les vaisseaux cérébraux : œdème cérébral ; tableau allant du trémor et de la somnolence au délire et au coma.']
    ] },
    4: { p: 2, e: [
      'Hypocapnie (< 35) par hyperventilation ; chronique : <b>HCO₃⁻ − 0,4 × ΔPaCO₂</b>, jamais sous 10.',
      '<b>Lactate ↑ par la phosphofructokinase stimulée</b> ; Ca²⁺ ionisé ↓ (tétanie), K⁺ − 0,3 par 0,1 de pH.',
      'Causes : hypoxémie, maladie pulmonaire, causes centrales (psychiatrique, grossesse, sepsis, fièvre).'
    ], t: [
      ['Comment expliquer une hyperlactatémie avec une alcalémie ?', 'L\'alcalose stimule la phosphofructokinase : la glycolyse s\'accélère et produit plus de pyruvate et de lactate ; les cellules excrètent plus de lactate et le foie en capte moins.'],
      ['pH 7,52 ; PaCO₂ 28 ; HCO₃⁻ 15 : trouble simple ou mixte ?', 'Alcalose respiratoire ; HCO₃⁻ attendu en chronique ≈ 24 − 0,4 × 12 ≈ 19. À 15, il est trop bas : acidose métabolique associée (à confirmer par le TA).'],
      ['Le pH passe de 7,40 à 7,60 par hyperventilation : quel effet sur la kaliémie ?', 'Baisse d\'environ 0,6 mEq/L (0,3 par 0,1 de pH), après une hausse transitoire adrénergique, par entrée du K⁺ dans les cellules.'],
      ['Pourquoi des fourmillements et des contractures lors d\'une crise d\'hyperventilation ?', 'Le Ca²⁺ ionisé baisse : tétanie d\'hyperventilation ; l\'alcalose augmente l\'excitabilité nerveuse (paresthésies, crampes, voire convulsions).'],
      ['Délai et ampleur de la compensation rénale d\'une alcalose respiratoire ?', 'Elle débute dès 2 heures et atteint son maximum en 2 à 3 jours ; le HCO₃⁻ baisse de 0,4 × la baisse de PaCO₂.']
    ] },
    5: { p: 3, e: [
      '<b>TA = (Na⁺ + K⁺) − (Cl⁻ + HCO₃⁻) = 10 ± 2</b> ; corrigé + 0,25 × (40 − albumine).',
      'TA ↑ : <b>lactique, insuffisance rénale, acidocétose, intoxication</b>. TA normal : chlore en excès, perte de bicarbonate, compensation d\'une alcalose respiratoire.',
      '<b>TA urinaire</b> (Na + K − Cl) : < 0 perte digestive (NH₄⁺ ↑), > 0 acidose tubulaire.',
      'Lactate pas seulement hypoxique : catécholamines, thiamine, alcalose, foie. Bicarbonate : produit du CO₂ à ventiler.'
    ], t: [
      ['Calculez et interprétez : Na 139 ; K 4 ; Cl 108 ; HCO₃⁻ 18 ; albumine 20 g/L.', 'TA = 143 − 126 = 17, déjà augmenté ; corrigé = 17 + 0,25 × 20 = 22 : acide non mesuré ajouté (lactate, cétones, IR, toxique).'],
      ['Diarrhée profuse, acidose hyperchlorémique : TA urinaire attendu et pourquoi ?', 'Négatif : le rein sain augmente l\'ammoniogenèse ; le NH₄⁺ (non mesuré) est excrété avec du Cl⁻ (mesuré), donc Cl⁻ > Na⁺ + K⁺. Dans une acidose tubulaire, peu de NH₄⁺, TA urinaire positif.'],
      ['Volémie et transport d\'O₂ corrigés, le lactate reste élevé : explications ?', 'Production aérobie : catécholamines qui stimulent la Na⁺/K⁺-ATPase (glycolyse accélérée), sepsis ; déficit en thiamine (PDH bloquée) ; alcalose (PFK) ; baisse de la clairance hépatique.'],
      ['Pourquoi l\'acidose tubulaire distale donne-t-elle des calculs urinaires ?', 'Le squelette tamponne les H⁺ retenus en libérant du calcium (décalcification osseuse) : hypercalciurie et lithiase. S\'y associent une hypokaliémie et un pH urinaire ≥ 5,3.'],
      ['Pourquoi le bicarbonate peut-il aggraver l\'état d\'un patient en acidose ?', 'H⁺ + HCO₃⁻ → CO₂ + H₂O : le CO₂ produit doit être éliminé par la ventilation ; s\'il ne l\'est pas, il s\'accumule et aggrave l\'acidose. Il faut traiter la cause.']
    ] },
    6: { p: 2, e: [
      'pH > 7,45 par perte de H⁺ ou rétention de HCO₃⁻ ; <b>Cl⁻ urinaire</b> : < 25 hypovolémie (vomissements), > 40 hypervolémie (Conn).',
      'Entretenue par <b>hypovolémie, hypochlorémie, hypokaliémie</b> (aldostérone, acidurie paradoxale).',
      'Traitement : la cause, <b>NaCl, KCl</b>, spironolactone, acétazolamide.'
    ], t: [
      ['pH 7,66 ; PaCO₂ 41 ; HCO₃⁻ 48 ; K 3,2 : trouble et cause ?', 'Alcalose métabolique, non compensée (PaCO₂ normale). Causes : vomissements ou aspiration gastrique (perte d\'HCl), diurétiques ; hypokaliémie associée.'],
      ['Qu\'est-ce que l\'acidurie paradoxale ?', 'Des urines acides chez un patient alcalémique : en cas de manque de chlore, le Na-K-2Cl réabsorbe moins de Na⁺, la volémie baisse, l\'aldostérone augmente et le rein sécrète des H⁺ au lieu d\'éliminer le bicarbonate.'],
      ['Pourquoi une alcalose de vomissements ne guérit-elle pas seule, et que perfuser ?', 'L\'hypovolémie, l\'hypochlorémie et l\'hypokaliémie poussent le rein à retenir le HCO₃⁻ (aldostérone, H⁺-ATPase, échangeur HCO₃⁻/Cl⁻ peu efficace). On perfuse NaCl et KCl.'],
      ['Chlore urinaire à 60 mEq/L, patient hypertendu et hypokaliémique, sans diurétique : orientation ?', 'Alcalose métabolique hypervolémique : hyperaldostéronisme primaire (syndrome de Conn) ; traitement par spironolactone (et la cause).'],
      ['Pourquoi une transfusion massive peut-elle donner une alcalose métabolique ?', 'Les poches contiennent du citrate (anticoagulant), métabolisé en bicarbonate : rétention de HCO₃⁻.']
    ] },
    7: { p: 3, e: [
      'Hypernatrémie : soif, osmolalité urinaire < 300 = diabète insipide. <b>Déficit en eau = 0,6 × poids × (Na − 140) / 140</b>, corrigé lentement.',
      'Hyponatrémie : volémie d\'abord (Schrier), puis Na urinaire. Euvolémie, urines concentrées, Na u > 40 : <b>SIADH</b> (TSH et cortisol normaux).',
      'SIADH : restriction hydrique, diurétiques, vaptans, urée. Causes : SNC (traumatisme crânien), cancer, poumon, médicaments, douleur.',
      'Sévère : <b>NaCl hypertonique 1 mEq/L/h pendant 6-8 h</b> ; chronique ≤ <b>0,5 mEq/L/h</b> ; sinon <b>myélinolyse pontine</b>.'
    ], t: [
      ['Patiente de 50 kg, Na 160 mEq/L : déficit en eau, et comment le corriger ?', '0,6 × 50 × 20 / 140 ≈ 4,3 L, à apporter lentement : les neurones ont fabriqué des osmoles idiogéniques, une correction rapide ferait entrer l\'eau dans les cellules (œdème cérébral).'],
      ['Hypernatrémie avec osmolalité urinaire à 150 mOsm/kg : diagnostic ?', 'Le rein dilue malgré un plasma concentré : l\'ADH manque ou n\'agit pas : diabète insipide.'],
      ['Natrémie 104, confusion, patient euvolémique avec urines concentrées : démarche et correction ?', 'Urgence symptomatique. Osmolalité plasmatique, volémie, Na et osmolalité urinaires, TSH et cortisol : SIADH probable. NaCl hypertonique à 1 mEq/L/h pendant 6-8 h, puis ≤ 0,5 mEq/L/h (myélinolyse pontine centrale).'],
      ['Comment l\'urée per os corrige-t-elle l\'hyponatrémie du SIADH ?', 'L\'urée urinaire augmente un peu la diurèse en modifiant le gradient osmotique de la médullaire, et elle diminue l\'excrétion de Na⁺ : le patient élimine de l\'eau et retient du sodium.'],
      ['Pourquoi corriger lentement une hyponatrémie chronique ?', 'En quelques jours, les neurones ont expulsé des osmoles pour retrouver leur volume ; une remontée rapide de la natrémie rend le plasma plus concentré qu\'eux, l\'eau en sort et la myéline est lésée (myélinolyse pontine centrale).']
    ] }
  },

  foie: {
    fin: true,
    1: { p: 1, e: [
      'Insuffisance hépatique : ce que le foie fabrique baisse (<b>albumine, TP allongé, glucose, urée</b>), ce qu\'il élimine monte (<b>bilirubine, ammoniac</b>, demi-vie des médicaments).',
      'Phase aiguë : variation de <b>plus de 25 %</b>, commandée par <b>TNF, IL-1, IL-6</b>. Positives : CRP (pic 36-50 h), fibrinogène, ferritine. Négatives : <b>albumine, transferrine</b>.',
      'Protéines du cytoplasme dégradées par l\'<b>ubiquitine-protéasome</b> : E1 (ATP), E2, E3 étiquettent ; 26S : 19S reconnaît, 20S découpe.'
    ], t: [
      ['Mécanisme de dégradation des protéines dans le cytoplasme ?', 'Le système ubiquitine-protéasome : E1 (activation, ATP), E2 (transport), E3 (ligase) marquent la protéine ; le protéasome 26S la reconnaît (19S) et la découpe (20S).'],
      ['Définition d\'une protéine de la phase aiguë ?', 'Protéine hépatique dont la concentration varie de plus de 25 % lors d\'une inflammation ou d\'une infection.'],
      ['Deux protéines de la phase aiguë négatives ?', 'Albumine et transferrine.'],
      ['Cirrhotique : quatre anomalies biologiques et la fonction perdue ?', 'Albumine ↓ et TP allongé (synthèse protéique), ammoniac ↑ et urée ↓ (cycle de l\'urée), bilirubine ↑ (hème), glucose ↓ (glycogène, néoglucogenèse).'],
      ['Quelles cytokines commandent la réponse de phase aiguë ?', 'TNF, IL-1 et IL-6, produites par les macrophages.']
    ] },
    2: { p: 3, e: [
      'NH₃ des acides aminés et des <b>bactéries du côlon</b> → foie (veine porte) → <b>urée</b> par le cycle de l\'urée (carbamoyl-P synthétase I → … → arginase).',
      'Insuffisance hépatique : NH₃ passe la <b>BHE</b> ; l\'astrocyte fait du glutamate (<b>α-cétoglutarate</b> consommé : Krebs et ATP ↓) puis de la <b>glutamine</b>, osmolyte : <b>œdème cérébral</b>, engagement.',
      'Coma persistant malgré ammoniémie normale : les lésions sont <b>cérébrales</b> (glutamine accumulée, déficit d\'ATP).',
      'West Haven 0-4 (grade 3 : tachypnée, alcalose respiratoire). <b>Lactulose</b>. <b>Acide valproïque</b> : inhibe la carbamoyl-P synthétase I.'
    ], t: [
      ['Pourquoi une accumulation d\'ammoniac provoque-t-elle une encéphalopathie ?', 'NH₃ franchit la barrière hémato-encéphalique ; l\'astrocyte en fait de la glutamine, osmolyte qui attire l\'eau (œdème cérébral), en consommant l\'α-cétoglutarate (Krebs et ATP ↓).'],
      ['Pourquoi le coma persiste-t-il alors que l\'ammoniémie est normalisée ?', 'Les lésions sont cérébrales : la glutamine reste accumulée dans les astrocytes (œdème), le déficit en α-cétoglutarate et en ATP persiste, d\'autres neurotoxiques interviennent.'],
      ['Pourquoi l\'encéphalopathie ammoniacale peut-elle tuer ?', 'L\'œdème cérébral élève la pression intracrânienne jusqu\'à l\'engagement.'],
      ['Comment agit le lactulose ?', 'Disaccharide non absorbable : laxatif, il oriente le microbiote vers des bactéries sans uréase ; moins d\'ammoniac produit et absorbé.'],
      ['Quel antiépileptique fait monter l\'ammoniac, et pourquoi ?', 'L\'acide valproïque (Dépakine), qui inhibe la carbamoyl-phosphate synthétase I.']
    ] },
    3: { p: 3, e: [
      'Hème : 8 enzymes, glycine + succinyl-CoA. Enzyme limitante : <b>ALA synthase</b>.',
      '<b>ALAS1</b> (foie) freinée par l\'<b>hème libre</b> ; <b>ALAS2</b> (érythroïde) limitée par le <b>fer</b>.',
      'Porphyrie aiguë (ALA, PBG ↑) : <b>douleurs abdominales</b>, troubles neuropsychiques ; déclenchée par tout ce qui consomme l\'hème libre (<b>œstroprogestatifs</b>, jeûne, alcool, inducteurs du P450).',
      '<b>Hémine</b> (freine l\'ALAS1), givosiran ; <b>chélateur du fer</b> (freine l\'ALAS2) dans les formes érythropoïétiques.'
    ], t: [
      ['Quelle enzyme régule la synthèse de l\'hème ?', 'L\'ALA synthase, enzyme limitante (ALAS1 dans le foie, ALAS2 dans les cellules érythroïdes).'],
      ['Jeune fille, douleurs abdominales depuis sa première pilule : diagnostic et mécanisme ?', 'Porphyrie aiguë intermittente (PBG désaminase) : les hormones mobilisent l\'hème libre, l\'ALAS1 s\'emballe, ALA et PBG s\'accumulent.'],
      ['Pourquoi diminuer le fer dans une porphyrie ?', 'L\'ALAS2 érythroïde est limitée par le fer : moins de fer, moins de précurseurs produits.'],
      ['Citez un traitement de la porphyrie aiguë hépatique.', 'L\'hémine, qui rétablit le rétrocontrôle sur l\'ALAS1 (ou le givosiran).'],
      ['Pourquoi les porphyrines urinaires sont-elles normales dans la protoporphyrie érythropoïétique ?', 'La protoporphyrine, peu soluble dans l\'eau, est captée par le foie et excrétée dans la bile.']
    ] },
    4: { p: 3, e: [
      'Hème → biliverdine → bilirubine <b>non conjuguée</b> (albumine) → foie (<b>UDP-glucuronyltransférase</b>) → <b>conjuguée</b> → bile → stercobiline. Normale 0,1-1 mg/dL.',
      'Préhépatique (hémolyse) : non conjuguée ; posthépatique (obstruction) : conjuguée, urines foncées, selles décolorées. Hémolyse : <b>haptoglobine effondrée, LDH ↑</b>.',
      '<b>Gilbert</b> : UDP-GT ↓, 1,3-3 mg/dL, bénin. <b>Crigler-Najjar 1</b> : UDP-GT indétectable, greffe.',
      'Nouveau-né : au-delà de <b>17 mg/dL</b>, la bilirubine libre passe la BHE (encéphalopathie). Photothérapie 450-495 nm, exsanguino-transfusion.'
    ], t: [
      ['Bilirubine 1,5 mg/dL non conjuguée, patient asymptomatique : diagnostic et enzyme ?', 'Syndrome de Gilbert : activité diminuée de l\'UDP-glucuronyltransférase.'],
      ['Nouveau-né comateux, ictère gravissime, seule une greffe peut le sauver ?', 'Crigler-Najjar de type 1 : UDP-glucuronyltransférase indétectable.'],
      ['Ictère par hémolyse : deux analyses sanguines ?', 'Haptoglobine effondrée et LDH augmentée (aussi bilirubine non conjuguée et réticulocytes).'],
      ['Que peut provoquer une hyperbilirubinémie néonatale ?', 'Une encéphalopathie bilirubinique : déficits moteurs et cognitifs, voire décès.'],
      ['Bilirubine conjuguée élevée, urines foncées, selles décolorées : niveau et explication ?', 'Posthépatique : la bilirubine conjuguée, soluble, reflue dans le sang et passe dans l\'urine ; elle n\'atteint plus l\'intestin (pas de stercobiline).']
    ] },
    5: { p: 3, e: [
      'Paracétamol en surdosage : conjugaisons saturées, <b>P450 → NAPQI</b>, <b>glutathion</b> épuisé → <b>nécrose hépatocytaire</b>.',
      'Antidote : <b>N-acétylcystéine</b>. <b>Prescott</b> : paracétamolémie selon le temps, dès 4 h, pour décider de la NAC.',
      'Alcool : <b>NADH ↑</b> → acidose lactique, hypoglycémie, <b>stéatose</b> ; acétaldéhyde toxique.',
      '<b>α1-antitrypsine</b> : foie (enfant), BPCO (adulte). <b>Wilson</b> : céruloplasmine, cuivre dans le foie et le cerveau.'
    ], t: [
      ['12 g de paracétamol : mécanisme et complication ?', 'Conjugaisons saturées, NAPQI par le P450, glutathion épuisé : nécrose hépatocytaire, jusqu\'à l\'insuffisance hépatique aiguë.'],
      ['Antidote du paracétamol et mécanisme ?', 'La N-acétylcystéine : elle permet de détoxifier la NAPQI par le glutathion et piège les radicaux libres.'],
      ['À quoi sert le diagramme de Prescott ?', 'À décider de la N-acétylcystéine : paracétamolémie reportée selon le temps depuis l\'ingestion (dès 4 h).'],
      ['Pourquoi l\'alcool est-il toxique pour le foie ? Une raison.', 'L\'excès de NADH : β-oxydation freinée et synthèse de TG accrue (stéatose), hypoglycémie, acidose lactique ; ou l\'acétaldéhyde toxique.'],
      ['Conséquences d\'un déficit en α1-antitrypsine ?', 'L\'élastase n\'est plus inhibée : insuffisance hépatique chez l\'enfant, BPCO chez l\'adulte.']
    ] },
    C: { p: 1, e: [
      'Calcul du cholédoque : colique hépatique s\'il passe ; s\'il bloque, <b>ictère</b> à bilirubine conjuguée et <b>angiocholite</b> (fièvre, douleur, ictère).',
      '<b>Murphy</b> : la palpation de l\'hypochondre droit bloque l\'inspiration (cholécystite). <b>Courvoisier-Terrier</b> : grosse vésicule + ictère, obstacle tumoral.'
    ], t: [
      ['Complications d\'un calcul bloquant le cholédoque ?', 'Ictère (bilirubine conjuguée), angiocholite avec risque de choc septique, pancréatite.'],
      ['Que signifie le signe de Courvoisier-Terrier ?', 'Une grosse vésicule palpable avec ictère : obstacle tumoral (tête du pancréas) plutôt qu\'un calcul.']
    ] }
  },

  regulation: {
    fin: true,
    1: { p: 2, e: [
      'Besoins au repos : <b>20 kcal/kg/j</b> (≈ 1 500 kcal pour 70 kg).',
      'Krebs, par acétyl-CoA : <b>3 NADH, 1 FADH₂, 1 ATP (GTP) = 10 ATP</b>. L\'acétyl-CoA sort de la mitochondrie en <b>citrate</b> (citrate lyase) pour la lipogenèse.',
      'Réserves : graisse 15 kg (135 000 kcal) ; glycogène <b>musculaire 120 g</b> > hépatique 70 g. Graisse : 2,5 × plus d\'énergie, stockée sans eau.'
    ], t: [
      ['Besoins énergétiques d\'un homme sain au repos ?', 'Environ 20 kcal/kg/j, soit environ 1 500 kcal/j pour 70 kg ; davantage avec l\'activité.'],
      ['Produits énergétiques d\'un tour de cycle de Krebs ?', '3 NADH, 1 FADH₂ et 1 ATP (GTP), soit 10 ATP après la chaîne respiratoire (7,5 + 1,5 + 1).'],
      ['Où est la plus grande réserve de glycogène ?', 'Dans les muscles (120 g contre 70 g dans le foie) : concentration plus faible mais masse bien plus grande.'],
      ['Pourquoi stocker l\'énergie en graisse plutôt qu\'en glycogène ?', 'Les TG donnent environ 2,5 fois plus d\'énergie par gramme, sont stockés sans eau (le glycogène en retient deux fois son poids) et coûtent moins à stocker.'],
      ['Comment l\'acétyl-CoA mitochondrial rejoint-il le cytoplasme pour la synthèse des AG ?', 'Sous forme de citrate, recoupé dans le cytoplasme par la citrate lyase (ATP) en acétyl-CoA et oxaloacétate.']
    ] },
    2: { p: 3, e: [
      'Repas : <b>insuline</b>, stockage (glycogène, VLDL, TG adipeux). Jeûne : <b>glucagon</b>, glycogénolyse puis néoglucogenèse (lactate, alanine, glycérol).',
      '10 h de jeûne : <b>AMPc → PKA</b> : phosphorylase activée, ACC inactivée (malonyl-CoA ↓, <b>CPT1</b> libérée, β-oxydation), <b>lipase hormonosensible</b> active.',
      'Foie à jeun : <b>180 g/j de glucose, dont 144 g pour le SNC</b>. Muscle : pas de glucose-6-phosphatase. Glycérol : <b>glycérokinase</b> (foie, rein) → glucose.',
      'Phases : < 4 h repas ; 4-16 h glycogène ; 16-28 h néoglucogenèse ; 2 j + rein ; jeûne prolongé : <b>CC > glucose</b> pour le cerveau.'
    ], t: [
      ['Après 10 h de jeûne, quelle cascade hormonale règle le foie et le tissu adipeux ?', 'Glucagon et adrénaline → AMPc → PKA : glycogène phosphorylase activée, glycogène synthase et ACC inactivées (malonyl-CoA ↓, CPT1 libérée, β-oxydation), lipase hormonosensible activée (lipolyse).'],
      ['Pourquoi le glycérol au jeûne prolongé, et d\'où vient-il ?', 'De la lipolyse du tissu adipeux ; le foie et le rein le phosphorylent (glycérokinase) puis l\'oxydent en dihydroxyacétone-phosphate : glucose sans protéolyse musculaire.'],
      ['Le muscle peut-il limiter une hypoglycémie ?', 'Pas directement (pas de glucose-6-phosphatase) ; indirectement, par le lactate et l\'alanine envoyés au foie.'],
      ['Combien de glucose le foie délivre-t-il à jeun, et à qui ?', 'Environ 180 g/j, dont 144 g oxydés par le système nerveux central.'],
      ['Bilan énergétique du cycle de Cori ?', 'Glycolyse anaérobie : 1 glucose → 2 lactates + 2 ATP ; néoglucogenèse : 2 lactates + 6 ATP → 1 glucose.']
    ] },
    3: { p: 3, e: [
      'Cétogenèse : <b>foie, mitochondrie</b> ; acétyl-CoA en excès → thiolase → <b>HMG-CoA synthase</b> → <b>HMG-CoA lyase</b> → acétoacétate → β-hydroxybutyrate, acétone.',
      'Cétolyse : <b>succinyl-CoA transférase</b> ou <b>acétoacétyl-CoA synthétase</b>, absentes du foie : <b>il produit sans consommer</b>.',
      'Rôle : carburant du cerveau (jusqu\'à 70 %), épargne glucose et protéines. < 0,1 mM après repas ; 6-8 mM à 3 semaines ; <b>25 mM</b> dans l\'acidocétose.',
      'Clinique : haleine pomme reinette, Kussmaul, <b>bandelette urinaire</b>, acidose à TA ↑. Perfusion : <b>cerveau lésé</b>.'
    ], t: [
      ['Le foie peut-il consommer les corps cétoniques ? Pourquoi ?', 'Non : il n\'a ni la succinyl-CoA acétoacétate CoA transférase ni l\'acétoacétyl-CoA synthétase.'],
      ['Citez les trois enzymes de la synthèse de l\'acétoacétate.', 'Thiolase, HMG-CoA synthase, HMG-CoA lyase.'],
      ['Quel corps cétonique est le plus concentré dans les urines ?', 'Le β-hydroxybutyrate.'],
      ['Dans quel organe est-il intéressant de perfuser des corps cétoniques, et avec quelles limites ?', 'Le cerveau lésé (traumatisme crânien), dont la captation augmente ; limites : hypernatrémie, acidose métabolique, hyperglycémie.'],
      ['Cycliste qui vomit après des heures d\'effort : produit accumulé, trouble, signe, examen rapide ?', 'Corps cétoniques ; acidose métabolique à TA augmenté ; haleine pomme reinette ; bandelette urinaire.']
    ] },
    4: { p: 2, e: [
      'Tumeur : préfère le glucose, ne s\'adapte pas au jeûne ; <b>HIF-1α</b> → GLUT et glycolyse ; <b>Cori tumeur-foie</b> et protéolyse → cachexie.',
      'Inflammation : cortisol, glucagon, catécholamines, GH ↑ ; <b>insulinorésistance</b>, <b>protéolyse</b> (protéines de phase aiguë) ; cétogenèse <b>non</b> accélérée.'
    ], t: [
      ['Comment une tumeur se nourrit-elle ?', 'Glycolyse anaérobie massive du glucose (HIF-1α induit GLUT et enzymes glycolytiques), lactate recyclé par le foie (Cori tumeur-foie), alanine de la protéolyse musculaire.'],
      ['Pourquoi une fonte musculaire lors de l\'inflammation ?', 'Cortisol, glucagon, catécholamines et cytokines (IL-1, IL-6) : insulinorésistance et protéolyse ; les AA servent à la néoglucogenèse et aux protéines de la phase aiguë.'],
      ['Pourquoi l\'inflammation n\'accélère-t-elle pas la cétogenèse ?', 'L\'hyperglycémie de stress maintient de l\'insuline, qui freine lipolyse et cétogenèse ; les cytokines la modulent.'],
      ['Quel facteur de transcription explique la glycolyse tumorale ?', 'HIF-1α, induit par l\'hypoxie du centre de la tumeur.'],
      ['Qu\'est-ce que le cycle de Cori entre la tumeur et le foie, et pourquoi épuise-t-il le patient ?', 'Le lactate tumoral est reconverti en glucose par le foie (6 ATP par glucose), glucose que la tumeur reconsomme ; la néoglucogenèse puise aussi dans les muscles : cachexie.']
    ] }
  },

  digestif: {
    fin: true,
    1: { p: 2, e: [
      'Sécrétion de NaCl : NKCC1 basolatéral accumule le Cl⁻, qui sort par le <b>CFTR</b> apical ; Na⁺ et eau suivent. Absorption : <b>NHE3</b> (grêle), <b>ENaC</b> (côlon, aldostérone).',
      '<b>Mucoviscidose</b> : CFTR défectueux, sécrétions épaisses (iléus méconial, maldigestion, pancréatite) ; sueur riche en Cl⁻ (test de la sueur).',
      '<b>Choléra</b> : Gαs ADP-ribosylée, AMPc ↑, PKA : CFTR ouvert, NHE3 inhibé ; réhydratation orale grâce à <b>SGLT1</b> intact.'
    ], t: [
      ['Action biochimique de la toxine du choléra ?', 'ADP-ribosylation de Gαs : adénylate cyclase active en permanence, AMPc ↑, PKA ; CFTR ouvert (sécrétion de Cl⁻) et NHE3 inhibé : diarrhée sécrétoire.'],
      ['Pourquoi la réhydratation orale marche-t-elle dans le choléra ?', 'Le cotransport Na⁺-glucose (SGLT1) n\'est pas touché par l\'AMPc : le glucose fait entrer le Na⁺, l\'eau suit.'],
      ['Pourquoi le test de la sueur est-il positif dans la mucoviscidose ?', 'Dans le canal sudoral, le CFTR réabsorbe le Cl⁻ ; défectueux, il le laisse dans la sueur.'],
      ['Pourquoi la mucoviscidose donne-t-elle une pancréatite et une maldigestion ?', 'Les canaux bouchés retiennent les enzymes dans le pancréas (autodigestion) et le suc n\'atteint plus l\'intestin.'],
      ['Quel stimulus libère la sécrétine et quel est son effet ?', 'Un pH duodénal inférieur à 5 ; elle fait sécréter un suc pancréatique riche en NaHCO₃.']
    ] },
    2: { p: 1, e: [
      'Estomac : HCl et pepsine. Duodénum : l\'<b>entéropeptidase</b> active le trypsinogène ; la trypsine active les autres proenzymes. Bordure en brosse : peptidases.',
      '<b>Maladie cœliaque</b> : gluten mal digéré, inflammation T, atteinte de la bordure ; régime sans gluten.',
      '<b>Hartnup</b> : transporteur des AA neutres (intestin, rein) ; aminoacidurie, tryptophane perdu : <b>pellagre</b>, ataxie.'
    ], t: [
      ['Enfant avec crampes depuis l\'introduction du pain ?', 'Maladie cœliaque (entéropathie au gluten).'],
      ['Pourquoi une pellagre dans la maladie de Hartnup ?', 'Le tryptophane, mal absorbé et perdu dans les urines, sert à fabriquer la nicotinamide (vitamine B3).'],
      ['Quelle enzyme active le trypsinogène ?', 'L\'entéropeptidase (entérokinase) de la bordure en brosse duodénale.'],
      ['Pourquoi les enzymes pancréatiques ont-elles besoin du NaHCO₃ ?', 'Elles ne sont actives qu\'à pH neutre : le NaHCO₃ neutralise l\'HCl gastrique.'],
      ['Sous quelles formes les produits de la digestion des protéines sont-ils absorbés ?', 'Acides aminés libres et di- et tripeptides, par des transporteurs couplés au Na⁺ ou au H⁺.']
    ] },
    3: { p: 2, e: [
      'Amylase (amidon), puis enzymes de la bordure : maltase, sucrase-isomaltase, <b>lactase</b>.',
      'Entrée : <b>SGLT1</b> (glucose, galactose, avec Na⁺) ; <b>GLUT5</b> (fructose). Sortie : <b>GLUT2</b>. Gradient de Na⁺ : Na⁺/K⁺-ATPase.',
      'Sucres non digérés : fermentés par les bactéries du côlon.'
    ], t: [
      ['Transporteur d\'entrée du fructose ?', 'GLUT5.'],
      ['Par quoi les sucres sortent-ils de l\'entérocyte ?', 'GLUT2, au pôle basolatéral.'],
      ['D\'où vient l\'énergie qui fait entrer le glucose par SGLT1 ?', 'Du gradient de Na⁺, entretenu par la Na⁺/K⁺-ATPase basolatérale.'],
      ['Quels sucres donne la lactase ? et la sucrase ?', 'Lactase : glucose + galactose ; sucrase : glucose + fructose.'],
      ['Que deviennent les sucres non digérés ?', 'Ils atteignent l\'iléon terminal et le côlon, où les bactéries les fermentent.']
    ] },
    4: { p: 3, e: [
      '5 phases : <b>hydrolyse</b> (lipase + colipase) ; <b>micelles</b> ; <b>entrée et resynthèse des TG</b> ; <b>chylomicrons</b> ; <b>exocytose dans la lymphe</b>. AG ≤ 10 C : sang porte.',
      'Acides biliaires : 7α-hydroxylase ; pool 3-5 g recyclé 4-10 fois/j ; réabsorption dans l\'<b>iléon terminal</b>. Sursaturation en cholestérol : lithiase.',
      'Pancréatite aiguë : alcool, lithiase, <b>hypertriglycéridémie</b> ; forme sévère : mortalité 30-50 % ; hydratation IV.'
    ], t: [
      ['Les 5 phases de l\'absorption des lipides ?', 'Hydrolyse des TG, solubilisation en micelles, entrée et resynthèse des TG, emballage en chylomicrons, exocytose vers la lymphe.'],
      ['Où sont réabsorbés les sels biliaires ?', 'Dans le tiers distal de l\'iléon, par cotransport actif avec le Na⁺.'],
      ['Rôle de la colipase ?', 'Elle se fixe sur la lipase pancréatique et empêche son inhibition par les acides biliaires.'],
      ['Mécanisme d\'action de l\'ézétimibe ?', 'Il inhibe le transporteur intestinal des stérols : moins de cholestérol absorbé.'],
      ['Facteurs de risque de la pancréatite aiguë ?', 'Alcool et lithiase biliaire surtout ; hypertriglycéridémie, hypercalcémie, causes génétiques (CFTR), médicaments, traumatisme, ischémie, infections, auto-immunité.']
    ] },
    5: { p: 3, e: [
      'Récepteur tyrosine kinase → IRS-1 → <b>PI3K → PIP₃ → PDK → PKB</b> (GSK-3 inactivée, GLUT4, anti-apoptose) ; voie <b>MAPK</b> (Grb2, Sos, Ras) : gènes.',
      'Foie : glycolyse et glycogenèse ↑, glycogénolyse (PDE, AMPc ↓) et néoglucogenèse (PEPCK…) ↓. Muscle et tissu adipeux : <b>GLUT4</b>.',
      'Incrétine : <b>GIP, GLP-1</b>, dégradés par la <b>DPP-4</b>. Glucagon (cellules α, AMPc) : glycogénolyse, néoglucogenèse, lipolyse, cétogenèse.'
    ], t: [
      ['Effets de l\'insuline sur le foie ?', 'Glycolyse ↑ (glucokinase, PFK-1, PK), glycogenèse ↑ (GSK-3 inactivée, PP1), glycogénolyse ↓ (PDE, AMPc ↓), néoglucogenèse ↓ (PEPCK, F-1,6-bisphosphatase, G6Pase réprimées).'],
      ['Rôle de la PKB dans la signalisation de l\'insuline ?', 'Elle inactive la GSK-3 (glycogène synthase active), fait monter GLUT4 à la membrane, effet anti-apoptotique.'],
      ['Comment l\'insuline freine-t-elle la lipolyse ?', 'Elle active la phosphodiestérase : AMPc ↓, lipase hormonosensible inactive.'],
      ['Qu\'est-ce que l\'effet incrétine ?', 'Une réponse insulinique plus forte au glucose oral qu\'au glucose perfusé, due au GIP et au GLP-1 (50 à 70 % de l\'insuline d\'un repas).'],
      ['Pourquoi le foie voit-il plus d\'insuline que les autres organes ?', 'Elle arrive par la veine porte : le foie est le premier organe traversé et en dégrade environ la moitié.']
    ] },
    6: { p: 3, e: [
      'Diabète : glycémie à jeun <b>&gt; 126 mg/dL</b> ou après repas <b>&gt; 200</b> ; HbA1c (normale &lt; 6 %) = glycémie moyenne de 2-3 mois.',
      'Prédiabète → diabète : <b>insulinosécrétion ↓</b>, <b>production hépatique de glucose ↑</b>, <b>insulinorésistance ↑</b> (AG, glucotoxicité, résistine ↑, adiponectine ↓).',
      'Acidocétose (type 1 : oxaloacétate manquant, cétogenèse) ; coma hyperosmolaire (type 2 : diurèse osmotique). Insuline + réhydratation.',
      'Glucotoxicité : <b>AGE, radicaux libres, polyols, hexosamines, PKC</b> ; endothélium (non insulinodépendant). Lipotoxicité : muscle, pancréas, foie.'
    ], t: [
      ['Les 5 voies de la glucotoxicité ?', 'AGE (RAGE), radicaux libres oxygénés, polyols (aldose réductase, NADPH consommé), hexosamines (O-glycosylation de la NO synthase), protéine kinase C (DAG, VEGF).'],
      ['Les 3 mécanismes du passage prédiabète → diabète ?', 'Insulinosécrétion compensatrice ↓, production hépatique de glucose ↑ (glucagon, oxydation des AG), insulinorésistance ↑ (AG, glucotoxicité, adipocytokines).'],
      ['Pourquoi le coma hyperosmolaire touche-t-il le type 2 sans acidocétose ?', 'Il reste assez d\'insuline pour freiner lipolyse et cétogenèse, mais pas l\'hyperglycémie : diurèse osmotique et déshydratation majeure.'],
      ['Pourquoi les cellules endothéliales sont-elles la cible de la glucotoxicité ?', 'Leur entrée de glucose ne dépend pas de l\'insuline : leur glucose intracellulaire suit la glycémie.'],
      ['Pourquoi un prématuré fait-il facilement des hypoglycémies ?', 'Gros cerveau relatif, cétogenèse limitée (transport mitochondrial des AG immature), PEPCK très basse, petites réserves de glycogène.']
    ] }
  },

  lipides: {
    fin: true,
    1: { p: 1, e: [
      'TG : 2,5 × plus d\'ATP par gramme que le glycogène, sans eau. Lipogenèse : <b>ACC → malonyl-CoA</b> ; 14 NADPH par palmitate (8 citrate, 6 pentoses).',
      'Lipolyse : <b>lipase hormonosensible</b> activée par AMPc-PKA (adrénaline, glucagon) ; l\'insuline active la <b>phosphodiestérase</b> (AMPc ↓).',
      'Cycle TG/AG : 65 % des AG réestérifiés ; glycérol-3-P par la <b>glycéronéogenèse</b> (<b>PEPCK</b>) : sans PEPCK adipeuse, la souris maigrit.'
    ], t: [
      ['Comment l\'insuline diminue-t-elle la lipolyse ?', 'Elle active la phosphodiestérase : AMPc ↓, PKA inactive, lipase hormonosensible déphosphorylée et inactive.'],
      ['Trois stimulateurs rapides de la lipolyse ?', 'Adrénaline, glucagon, ACTH (aussi noradrénaline, sécrétine, vasopressine).'],
      ['Enzyme clé de la glycéronéogenèse ?', 'La PEPCK, induite au jeûne dans le foie et le tissu adipeux.'],
      ['Souris sans PEPCK adipeuse : perte de poids ?', 'Oui : sans glycéronéogenèse, moins de glycérol-3-P, les AG ne sont pas réestérifiés, le stockage des TG diminue.'],
      ['Étape limitante de la lipogenèse ?', 'L\'acétyl-CoA carboxylase, qui forme le malonyl-CoA.']
    ] },
    2: { p: 3, e: [
      'AG longs : acyl-CoA → <b>CPT1</b> (carnitine) → translocase → <b>CPT2</b> ; le <b>malonyl-CoA inhibe la CPT1</b>.',
      'Déficits CPT2, MCAD : <b>hypoglycémie hypocétosique</b> au jeûne (pas de cétogenèse, néoglucogenèse sans ATP/NADH, muscle consomme le glucose). Pas de jeûne, glucides, TG à chaîne moyenne.',
      'CC : thiolase, <b>HMG-CoA synthase</b>, HMG-CoA lyase (foie) ; consommés hors du foie (<b>thiophorase</b>, absente du foie). Pomme reinette, bandelette, acidose à TA ↑.'
    ], t: [
      ['Inhibiteur physiologique de la CPT1 et pourquoi ?', 'Le malonyl-CoA, produit de l\'ACC : quand la cellule synthétise des AG, elle n\'en fait pas entrer pour les oxyder.'],
      ['Pourquoi une hypoglycémie hypocétosique dans un déficit de la β-oxydation ?', 'Pas d\'acétyl-CoA pour la cétogenèse, néoglucogenèse privée d\'ATP et de NADH, muscle qui consomme davantage de glucose.'],
      ['Pourquoi les TG à chaîne moyenne aident-ils dans un déficit en CPT ?', 'Leurs AG entrent dans la mitochondrie sans carnitine ni CPT.'],
      ['Déficit partiel en CPT2 : pourquoi des symptômes à l\'effort prolongé et pas au sprint ?', 'L\'effort prolongé dépend de l\'oxydation des AG longs ; le sprint utilise phosphocréatine et glycogène.'],
      ['Le foie peut-il consommer les corps cétoniques ?', 'Non : il n\'a pas la thiophorase (succinyl-CoA acétoacétate CoA-transférase).']
    ] },
    3: { p: 2, e: [
      '<b>HMG-CoA réductase</b> = étape limitante, inhibée par le cholestérol (rétrocontrôle) ; le cholestérol de la cellule réduit aussi les <b>récepteurs LDL</b>.',
      'Normes : CT 130-190, TG &lt; 150, HDL 40-75, LDL &lt; 115 mg/dL. <b>Friedewald</b> : LDL = CT − (TG/5 + HDL), faux si TG &gt; 400.'
    ], t: [
      ['Inhibiteur physiologique de l\'HMG-CoA réductase ?', 'Le cholestérol (rétrocontrôle négatif).'],
      ['Formule de Friedewald et sa limite ?', 'LDL = CT − (TG/5 + HDL) ; inutilisable si TG > 400 mg/dL.'],
      ['Pourquoi diviser les TG par 5 ?', 'TG/5 estime le cholestérol des VLDL (environ le cinquième de leurs TG en mg/dL).'],
      ['Combien de cholestérol le foie synthétise-t-il par jour ?', 'Environ 800 mg, pour remplacer ce qui part dans la bile.'],
      ['Quel organe est le centre de la régulation du cholestérol et pourquoi ?', 'Le foie : il porte la plupart des récepteurs LDL, fait les acides biliaires et a l\'activité réductase la plus forte.']
    ] },
    4: { p: 2, e: [
      'Chylomicrons (B-48) → restes captés par le foie (apo E) ; VLDL → IDL → LDL : <b>une seule apo B-100</b> conservée.',
      '<b>LPL</b> (apo C-II) ; lipase hépatique ; <b>LCAT</b> (apo A-I) ; ACAT ; CETP. HDL : <b>ABCA1</b> → LCAT → <b>SR-B1</b> = transport inverse.',
      'LDL athérogènes, surtout petites et denses (TG ↑) ; HDL inversement corrélées au risque.'
    ], t: [
      ['Apo commune aux VLDL, IDL et LDL ?', 'L\'apo B-100, une seule par particule, conservée de la VLDL à la LDL.'],
      ['Activateur de la lipoprotéine lipase ?', 'L\'apo C-II.'],
      ['Activateur de la LCAT ?', 'L\'apo A-I.'],
      ['Rôle de SR-B1 ?', 'Récepteur hépatique des HDL qui récupère leurs esters de cholestérol : transport inverse.'],
      ['Pourquoi des TG élevés rendent-ils un LDL « normal » plus athérogène ?', 'La CETP charge les LDL en TG, la lipase hépatique les hydrolyse : LDL petites et denses, et HDL plus basses.']
    ] },
    5: { p: 3, e: [
      '<b>HF</b> : dominante, 1/400 ; récepteur LDL, apo B ou PCSK9 ; <b>LDL &gt; 190 mg/dL</b> (&gt; 135 chez l\'enfant). Homozygote : 600-1 200, infarctus dans l\'enfance.',
      'Secondaires : <b>hypothyroïdie</b>, <b>syndrome néphrotique</b> (et grossesse, Cushing, corticoïdes, diabète).',
      'Type I : LPL ou apo C-II, chylomicrons, pancréatite. Tangier : <b>ABCA1</b>, pas de HDL. Hypolipoprotéinémie : exclure d\'abord les causes secondaires.'
    ], t: [
      ['Valeur de LDL qui fait évoquer une HF chez l\'adulte ?', 'Plus de 190 mg/dL (plus de 135 chez l\'enfant).'],
      ['Enfant de 12 ans avec infarctus et antécédents familiaux : diagnostic ?', 'Hypercholestérolémie familiale homozygote (cholestérol 600-1 200 mg/dL, xanthélasmas, arc cornéen).'],
      ['Deux causes d\'hypercholestérolémie secondaire ?', 'L\'hypothyroïdie (récepteurs LDL ↓) et le syndrome néphrotique (surproduction de VLDL).'],
      ['Déficit de la maladie de Tangier ?', 'Le transporteur ABCA1 : pas d\'efflux de cholestérol vers l\'apo A-I, HDL absentes.'],
      ['Pourquoi le déficit en LPL donne-t-il peu de risque coronarien ?', 'Les chylomicrons, énormes, n\'entrent pas dans la paroi artérielle et les LDL restent basses.']
    ] },
    6: { p: 3, e: [
      '<b>Statines</b> : HMG-CoA réductase, SREBP, récepteurs LDL ↑ ; effets : <b>muscle</b> (myalgies → rhabdomyolyse, CYP3A4) et <b>transaminases</b>.',
      '<b>Anti-PCSK9</b> : les statines augmentent PCSK9 ; l\'anticorps protège les récepteurs. Ézétimibe (NPC1L1), acide bempédoïque (pas dans le muscle).',
      '<b>Fibrates</b> (PPAR-α : LPL ↑, apo C-III ↓) : TG ↓, HDL ↑. Niacine : lipolyse ↓. Oméga-3 : TG ↓.'
    ], t: [
      ['Deux effets secondaires des statines ?', 'Toxicité musculaire (myalgies, myopathie, rhabdomyolyse) et élévation des transaminases.'],
      ['Pourquoi associer un anti-PCSK9 à une statine ?', 'La statine active SREBP, qui augmente aussi PCSK9, laquelle dégrade les récepteurs LDL ; l\'anticorps la neutralise.'],
      ['Pourquoi donner un fibrate ?', 'Pour baisser les TG (PPAR-α : LPL ↑, apo C-III ↓, β-oxydation ↑) et monter un peu les HDL.'],
      ['Statine + clarithromycine, douleurs et urines brunes : mécanisme ?', 'La clarithromycine inhibe le CYP3A4 qui élimine la statine : concentration musculaire excessive, rhabdomyolyse.'],
      ['Mode d\'action de l\'ézétimibe ?', 'Il bloque NPC1L1 : moins de cholestérol absorbé, plus de récepteurs LDL.']
    ] },
    7: { p: 1, e: [
      'Athérosclérose : LDL oxydées, macrophages → <b>cellules spumeuses</b>, cytokines : maladie inflammatoire.',
      'HDL : molécules d\'adhésion ↓, <b>eNOS ↑</b>, <b>paraoxonase</b> (lysophosphatidylcholine) ; perdues dans le sepsis. PCSK9 élevée = moins d\'épuration du LPS.'
    ], t: [
      ['Pourquoi l\'athérosclérose est-elle une maladie inflammatoire ?', 'Les LDL oxydées attirent des monocytes devenus macrophages puis cellules spumeuses ; lymphocytes T et mastocytes entretiennent la lésion.'],
      ['Rôle des HDL dans la modulation de l\'immunité ?', 'Moins de molécules d\'adhésion, eNOS ↑ et iNOS ↓, enzymes protectrices (paraoxonase, PAF-acétylhydrolase).'],
      ['Que produit la paraoxonase et quel intérêt dans le sepsis ?', 'La lysophosphatidylcholine (Th2 → Th1, meilleure bactéricidie, HMGB1 ↓) ; elle protège aussi les lipoprotéines de l\'oxydation.'],
      ['Pourquoi une PCSK9 élevée aggrave-t-elle le sepsis ?', 'Elle dégrade les récepteurs LDL du foie, qui épurent aussi le LPS bactérien.'],
      ['Faut-il débuter une statine dans l\'inflammation ?', 'Pas de preuve d\'un bénéfice sur la mortalité.']
    ] }
  },

  glucides: {
    1: { p: 2, e: ['Glycolyse anaérobie : pyruvate → lactate (LDH) régénère le NAD⁺, la glycolyse continue.', 'Le GR dépend de la glycolyse (pas de mitochondries) ; le cerveau est strictement aérobie.', 'GLUT1 GR, GLUT3 cerveau, GLUT4 muscle/tissu adipeux (insuline), GLUT2 foie.'],
      t: [['Utilité du NAD⁺/NADH dans la glycolyse anaérobie ?', 'La LDH régénère le NAD⁺ nécessaire à la GAPDH.'], ['Transporteur insulinodépendant ?', 'GLUT4.']] },
    2: { p: 2, e: ['Glucokinase (foie) : tamponne la glycémie ; induite par l\'insuline, diminuée dans le diabète.', 'PFK-1 intègre AMP, pH, citrate et F-2,6-bisP.', 'Néoglucogenèse : PEPCK, F-1,6-bisphosphatase, G6Pase ; tous les AA sauf leucine et lysine.'],
      t: [['Comment évolue la glucokinase dans le diabète ?', 'Elle diminue (moins induite par l\'insuline).'], ['AA strictement cétogènes ?', 'Leucine et lysine.']] },
    3: { p: 2, e: ['Déficit en pyruvate kinase : anémie hémolytique, 2,3-DPG ↑.', 'Intolérance au fructose (aldolase B) : hypoglycémie sévère.', 'Galactosémie : cataracte, atteinte hépatique ; régime sans galactose.'],
      t: [['Déficit enzymatique de l\'intolérance héréditaire au fructose ?', 'Aldolase B.'], ['Signe oculaire de la galactosémie ?', 'La cataracte (galactitol).']] },
    4: { p: 3, e: ['Voie des pentoses : cytosolique, pas d\'ATP, produit NADPH et ribose.', 'NADPH : synthèse des AG et stéroïdes, glutathion réduit.', 'G6PD : le GR n\'a pas d\'autre source de NADPH : hémolyse lors d\'un stress oxydant.'],
      t: [['Rôles de la voie des pentoses ?', 'NADPH (AG, stéroïdes, glutathion) et ribose-5-P (nucléotides).'], ['Pourquoi une hémolyse dans le déficit en G6PD ?', 'Pas de NADPH, pas de glutathion réduit : l\'Hb s\'oxyde (corps de Heinz).']] },
    5: { p: 3, e: ['Le muscle n\'a pas de G6Pase : il ne corrige pas une hypoglycémie ; c\'est la plus grande réserve de glycogène.', 'Von Gierke : hypoglycémie, acidose lactique, hyperuricémie, hyperlipidémie.', 'Pompe (lysosomale) : nourrisson cardiomégalie ; adulte insuffisance respiratoire (VNI).', 'McArdle : crampes à l\'effort, pas de lactate.'],
      t: [['Le muscle peut-il limiter une hypoglycémie ?', 'Non : il n\'a pas de glucose-6-phosphatase.'], ['Pompe chez l\'adulte : défaillance et traitement ?', 'Insuffisance respiratoire ; ventilation non invasive.'], ['Les 4 signes de Von Gierke ?', 'Hypoglycémie de jeûne, acidose lactique, hyperuricémie, hyperlipidémie.']] },
    6: { p: 2, e: ['ABO : A = N-acétylgalactosamine transférase, B = galactosyltransférase, O inactif.', 'Fabry (α-galactosidase A, liée à l\'X) : douleurs des extrémités, angiokératomes, insuffisance rénale.', 'Gaucher : glucocérébrosidase, splénomégalie.'],
      t: [['Qu\'est-ce que le système ABO ?', 'Des glycosyltransférases : A ajoute une N-acétylgalactosamine, B un galactose ; O est inactif.'], ['Enzyme déficiente dans la maladie de Fabry ?', 'L\'α-galactosidase A.']] },
    C: { p: 2, e: ['Coma hypoglycémique prolongé : lésions neuronales irréversibles.', 'Cirrhose : moins de glycogène et de néoglucogenèse : hypoglycémie au jeûne.'], t: [['Pourquoi un patient ne se réveille pas malgré le glucose ?', 'L\'hypoglycémie prolongée a lésé les neurones de façon irréversible.']] }
  },

  poumons: {
    1: { p: 1, e: ['DO₂ = débit cardiaque × CaO₂.', 'Sous une DO₂ critique, la VO₂ devient dépendante du transport : lactate.'], t: [['Que se passe-t-il sous la DO₂ critique ?', 'La consommation d\'O₂ dépend du transport : hypoxie tissulaire, lactate ↑.']] },
    2: { p: 2, e: ['HIF : sous-unité α détruite en présence d\'O₂ (hydroxylation, VHL).', 'Boucle HIF ↔ NF-κB dans l\'inflammation.', 'Cancer : GLUT, PKM2, angiogenèse, transition épithélio-mésenchymateuse.'], t: [['Rôle de HIF dans la tumeur hypoxique ?', 'GLUT et glycolyse ↑, angiogenèse, invasion.']] },
    3: { p: 3, e: ['O₂•⁻ → (SOD) H₂O₂ → (Fenton, Fe²⁺) OH•, le plus réactif.', 'Sources : chaîne respiratoire, NADPH oxydase, MPO (HOCl).', 'Défenses : SOD, catalase, glutathion peroxydase, vitamines C et E, séquestration du fer.'],
      t: [['Une manière de contrer les radicaux libres ?', 'SOD, catalase, glutathion peroxydase, vitamines C et E, séquestration du fer.'], ['Le radical le plus réactif ?', 'Le radical hydroxyle OH•.']] },
    4: { p: 2, e: ['SDRA : œdème alvéolaire riche en protéines.', 'Na⁺/K⁺-ATPase basolatérale : expulse le Na⁺ entré par ENaC, l\'eau suit : clairance de l\'œdème.'], t: [['Rôle de la Na⁺/K⁺-ATPase alvéolaire ?', 'Réabsorber le liquide alvéolaire (clairance de l\'œdème).']] },
    5: { p: 3, e: ['Gène CFTR, récessive ; F508del la plus fréquente.', 'Test de la sueur : Cl⁻ > 60-70 mmol/L (le CFTR réabsorbe le Cl⁻ dans le canal sudoral).', 'Poumon : mucus épais, infections et pneumonies ; pancréas : maldigestion ; intestin : iléus méconial.'],
      t: [['Pourquoi un test de la sueur ?', 'Le CFTR défectueux ne réabsorbe plus le Cl⁻ : sueur salée.'], ['Pourquoi un risque de pneumonie ?', 'Mucus épais, clairance mucociliaire ↓, infections récidivantes.']] },
    6: { p: 1, e: ['SARS-CoV-2 : entrée par l\'ACE2, endothélite, immunothrombose.'], t: [['Récepteur d\'entrée du SARS-CoV-2 ?', 'L\'ACE2.']] },
    C: { p: 2, e: ['Augmenter la DO₂ : débit cardiaque (remplissage, inotropes comme la dobutamine), Hb (transfusion), SaO₂ (oxygène).'], t: [['Classe de médicament pour augmenter le débit cardiaque ?', 'Les inotropes (dobutamine).']] }
  },

  adipeux: {
    1: { p: 2, e: ['Tissu adipeux blanc = stockage + organe endocrine (adipokines).', 'Brun : UCP1 découple la phosphorylation oxydative : chaleur.'], t: [['Comment la graisse brune produit-elle de la chaleur ?', 'UCP1 laisse rentrer les protons : l\'énergie part en chaleur au lieu d\'ATP.']] },
    2: { p: 3, e: ['Adipokine la plus sécrétée ; ↓ dans l\'obésité et l\'insulinorésistance.', 'Récepteurs AdipoR1/R2 → AMPK et PPAR-α.', '4 mécanismes : 1. AMPK/ACC/malonyl-CoA/CPT1 ; 2. glucose (GLUT4) ; 3. ACAT ; 4. ROS et protection vasculaire.', 'Raisonnement : AMPK → malonyl-CoA ↓ → CPT1 → AG oxydés → moins de lipides ectopiques → meilleure sensibilité à l\'insuline.'],
      t: [['Les 4 grands mécanismes de l\'adiponectine ?', 'AMPK/ACC/malonyl-CoA/CPT1 ; glucose (GLUT4, production hépatique ↓) ; ACAT ↓ ; ROS ↓ et protection vasculaire.'], ['Adiponectine dans l\'obésité ?', 'Diminuée.']] },
    3: { p: 2, e: ['Leptine : « adipostat », réduit la prise alimentaire ; résistance dans l\'obésité.', 'Insulinosensibilisantes : adiponectine, leptine, chémérine, omentine, vaspine.', 'Pro-inflammatoires : résistine, TNF-α, IL-6, RBP4.'], t: [['Citez deux adipokines.', 'Adiponectine et leptine (aussi résistine, TNF-α, IL-6).']] },
    4: { p: 2, e: ['IMC 25-30 surpoids ; > 30 obésité ; > 40 morbide.', 'Obésité = inflammation chronique de bas grade : macrophages, adiponectine ↓, résistine et TNF-α ↑.'], t: [['Pourquoi l\'obésité est-elle liée à l\'inflammation ?', 'Macrophages du tissu adipeux, adipokines pro-inflammatoires ↑, adiponectine ↓.']] }
  },

  reinionique: {
    fin: true,
    1: { p: 1, e: [
      'Eau = 60 % du poids : IC 40 %, EC 20 % (interstitium + plasma). La paroi capillaire retient les protéines ; la membrane cellulaire, les ions.',
      'Dehors Na⁺ 140 ; dedans K⁺ ≈ 110 (plasma 4) : un petit transfert de K⁺ change beaucoup la kaliémie.',
      '<b>Na⁺/K⁺-ATPase</b> : 1 ATP = 3 Na⁺ sortis, 2 K⁺ entrés ; règle volume, pH et Ca²⁺ cellulaires, moteur de la réabsorption rénale du Na⁺.'
    ], t: [
      ['Pourquoi les ions ont-ils la même concentration dans le plasma et l\'interstitium, mais pas les protéines ?', 'La paroi capillaire laisse passer l\'eau et les ions, pas les protéines : celles-ci sont 4 à 5 fois plus concentrées dans le plasma et y retiennent l\'eau (pression oncotique).'],
      ['Pourquoi un petit transfert de K⁺ entre les cellules et le plasma change-t-il beaucoup la kaliémie ?', 'Le K⁺ est à 110 mmol/L dans les cellules contre 4 dans le plasma : déplacer une petite fraction du grand réservoir intracellulaire suffit à modifier fortement la kaliémie, sans changer le potassium total.'],
      ['Quelle est la stœchiométrie de la Na⁺/K⁺-ATPase, et que montre le bilan rénal de 18 mol de Na⁺ pour 6 mol d\'ATP ?', '3 Na⁺ sortis et 2 K⁺ entrés par ATP. Le bilan rénal donne exactement 3 Na⁺ par ATP : la pompe est le moteur de la réabsorption du sodium.'],
      ['Comment la pompe contrôle-t-elle indirectement le pH et le Ca²⁺ cytoplasmiques ?', 'Elle crée le gradient de Na⁺ qu\'utilisent les échangeurs Na⁺/H⁺ et Na⁺/Ca²⁺ : l\'entrée de Na⁺ fait sortir H⁺ et Ca²⁺.'],
      ['Quelles hormones règlent à long terme le nombre de pompes ?', 'L\'aldostérone, la vasopressine et la parathormone (via des kinases PKA et PKC qui phosphorylent la sous-unité α).']
    ] },
    2: { p: 2, e: [
      'Osmolalité ≈ 290 ; l\'eau va vers le côté le plus concentré. Le Na⁺ en est le principal déterminant.',
      '<b>Osmolalité calculée = 2 Na⁺ + glucose/18 + urée/2,8</b> ; trou osmolaire > 10 : cétones, éthanol, lactate, méthanol.',
      '<b>TA = (Na⁺ + K⁺) − (Cl⁻ + HCO₃⁻) = 10 ± 2</b>, ↑ si un acide s\'accumule ; corrigé + 0,25 × (40 − albumine). Pression oncotique ≈ 25 mmHg.'
    ], t: [
      ['Pourquoi multiplie-t-on le Na⁺ par 2 dans l\'osmolalité calculée ?', 'Chaque Na⁺ est accompagné d\'un anion (Cl⁻, HCO₃⁻) qui compte aussi comme une particule.'],
      ['Na 140, glucose 90 mg/dL, urée 28 mg/dL, osmolalité mesurée 325. Interprétez.', 'Calculée = 280 + 5 + 10 = 295 ; trou osmolaire = 30, augmenté : particules non dosées (alcool toxique comme le méthanol, corps cétoniques, lactate).'],
      ['Pourquoi corriger le trou anionique quand l\'albumine est basse ?', 'L\'albumine est le principal anion non dosé : si elle baisse, le TA baisse et peut masquer un acide. TA 12 avec albumine 20 g/L → TA corrigé 17, augmenté.'],
      ['Diabétique à 600 mg/dL de glucose : comment l\'eau cellulaire et la natrémie évoluent-elles ?', 'Le glucose rend le plasma hyperosmolaire : l\'eau sort des cellules (déshydratation cellulaire) et dilue le sodium, qui peut baisser alors que l\'osmolalité est élevée.'],
      ['Pourquoi une cirrhose donne-t-elle des œdèmes et une ascite ?', 'Le foie fabrique moins d\'albumine : la pression oncotique baisse, la pression hydrostatique l\'emporte et le liquide quitte les vaisseaux.']
    ] },
    3: { p: 1, e: [
      'Proximal : 80 % réabsorbé ; anse : médullaire concentrée ; distal et collecteur : Na⁺ contre K⁺ ou H⁺ (<b>aldostérone</b>), eau (<b>vasopressine</b>).',
      '<b>DFG = U × V / P</b> : 120 mL/min (homme), 100 (femme). Créatinine 0,3-1,2 mg/dL, <b>double si le DFG est divisé par 2</b> : elle monte tard.',
      'Kaliémie 3,5 à 5 ; hyperkaliémie > 6 surtout par insuffisance rénale : arythmies.'
    ], t: [
      ['Pourquoi la clairance de l\'inuline mesure-t-elle le DFG ?', 'L\'inuline est filtrée puis ni sécrétée ni réabsorbée : ce qui est filtré (P × DFG) est égal à ce qui est excrété (U × V), donc DFG = U × V / P.'],
      ['Pourquoi la créatinine sérique double-t-elle quand le DFG baisse de moitié ?', 'Sa production est constante : pour éliminer la même quantité avec une filtration réduite de moitié, sa concentration plasmatique doit doubler.'],
      ['Pourquoi l\'urée est-elle un moins bon marqueur de la fonction rénale que la créatinine ?', 'Elle dépend aussi des apports en protéines et du catabolisme : elle augmente avec un régime riche en protéines ou pendant le jeûne, sans atteinte rénale.'],
      ['Où agissent l\'aldostérone et la vasopressine dans le néphron, et sur quoi ?', 'Au tubule distal et au collecteur : l\'aldostérone fait réabsorber le Na⁺ contre K⁺ ou H⁺ ; la vasopressine fait réabsorber l\'eau au collecteur.'],
      ['Cause la plus fréquente d\'hyperkaliémie sévère et danger ?', 'L\'insuffisance rénale (K⁺ non éliminé) ; arythmie cardiaque.']
    ] },
    4: { p: 3, e: [
      'Rénine (perfusion rénale ↓) → Ang I → (ECA) → <b>Ang II</b> : AT1 = vasoconstriction et aldostérone ↑. IEC : bloquent l\'ECA ; sartans : AT1.',
      '<b>Aldostérone : Na⁺ réabsorbé, K⁺ et H⁺ éliminés.</b> Conn (et Cushing) : HTA, hypokaliémie, alcalose.',
      '<b>Addison</b> : hyponatrémie, hyperkaliémie, hypotension, hypoglycémie, <b>mélanodermie</b> (ACTH ↑).',
      'ADH : V2 → aquaporine 2, eau réabsorbée ; stimulée par osmolalité + 1 %. ANP, BNP : natriurèse, ↑ dans l\'insuffisance cardiaque.'
    ], t: [
      ['Citez deux signes de la maladie d\'Addison et expliquez-les.', 'Mélanodermie : le cortisol bas lève le rétrocontrôle sur l\'hypophyse, l\'ACTH monte, et sa voie de production est commune avec la mélanogenèse. Hyperkaliémie et hyponatrémie : le manque d\'aldostérone fait perdre le Na⁺ et retenir le K⁺. Aussi hypotension et hypoglycémie (cortisol ↓).'],
      ['Pourquoi le syndrome de Conn donne-t-il une hypokaliémie et une alcalose métabolique ?', 'L\'aldostérone en excès fait réabsorber le Na⁺ en échange de K⁺ et de H⁺ sécrétés dans l\'urine au tubule distal et au collecteur.'],
      ['Patient hypotendu, Na 128, K 6,1, glycémie basse, peau pigmentée : diagnostic et mécanisme ?', 'Maladie d\'Addison : destruction de la corticosurrénale, manque d\'aldostérone (Na⁺ perdu, K⁺ retenu, hypotension) et de cortisol (hypoglycémie, ACTH ↑ d\'où la mélanodermie).'],
      ['Différence d\'action entre un IEC et un sartan ?', 'L\'IEC empêche la formation de l\'angiotensine II (bloque l\'ECA) ; le sartan bloque son récepteur AT1.'],
      ['Quels signaux stimulent la vasopressine, lequel est le plus sensible, et comment agit-elle sur le rein ?', 'Une hausse de 1 % de l\'osmolalité (le plus sensible) ou une baisse d\'environ 10 % du volume. Par le récepteur V2, elle insère l\'aquaporine 2 dans le tube collecteur : l\'eau est réabsorbée et l\'urine se concentre.']
    ] },
    C: { p: 1, e: [
      'Cholestérol → prégnénolone (ACTH) → aldostérone, cortisol, androgènes ; enzymes partagées : Addison prive des deux hormones.'
    ], t: [
      ['Quelle est la première étape de la synthèse des stéroïdes surrénaliens et qu\'est-ce qui la stimule ?', 'Le clivage de la chaîne latérale du cholestérol en prégnénolone (P450scc, mitochondrie), stimulé par l\'ACTH via l\'AMPc.'],
      ['Pourquoi la maladie d\'Addison fait-elle manquer à la fois aldostérone et cortisol ?', 'La glande entière est détruite, et les deux voies partagent leurs premières étapes et des enzymes (21- et 11β-hydroxylase).']
    ] }
  },

  fer: {
    fin: true,
    1: { p: 1, e: [
      'Hémoglobine = <b>80 %</b> du fer ; 1-2 mg/j entrent et sortent ; le fer des GR âgés est recyclé par les macrophages.',
      '<b>Pas d\'excrétion réglée</b> : seule l\'absorption est contrôlée.'
    ], t: [
      ['Pourquoi l\'absorption est-elle le seul point de contrôle du fer ?', 'Il n\'existe pas de voie d\'excrétion réglée.'],
      ['Quelle part du fer est dans l\'hémoglobine ?', 'Environ 80 %.'],
      ['Sous quelle forme le fer est-il absorbé, et sous quelle forme transporté ?', 'Absorbé en Fe²⁺, transporté par la transferrine en Fe³⁺.'],
      ['D\'où vient l\'essentiel du fer utilisé chaque jour par la moelle ?', 'Du recyclage des globules rouges âgés par les macrophages.'],
      ['Quelle enzyme insère le fer dans l\'hème ?', 'La ferrochélatase (hème synthase).']
    ] },
    2: { p: 3, e: [
      'Entrée : <b>DMT1</b> ; sortie : <b>ferroportine</b> (entérocyte, macrophage) ; transport : <b>transferrine</b>.',
      '<b>Hepcidine</b> (foie) dégrade la ferroportine : absorption ↓, fer séquestré ; ↑ par le fer et l\'IL-6, ↓ par la carence, l\'hypoxie, l\'érythropoïèse.',
      'Ferritine (H ferroxydase, L minéralisation ; IRP/IRE) ; <b>sTfR</b> insensible à l\'inflammation ; EPO (rein, freinée par l\'IFN-γ).'
    ], t: [
      ['Rôle de l\'hepcidine ?', 'Elle se fixe sur la ferroportine et la fait dégrader : absorption intestinale ↓, fer bloqué dans les macrophages, fer sérique ↓.'],
      ['Quel transporteur fait entrer le fer dans l\'entérocyte ? Lequel le fait sortir ?', 'DMT1 à l\'entrée, ferroportine à la sortie.'],
      ['Rôle des sous-unités H et L de la ferritine ?', 'H : ferroxydase (Fe²⁺ → hydroxydes ferriques) ; L : nucléation et minéralisation.'],
      ['Que font les IRP quand le fer cellulaire baisse ?', 'Ils se fixent sur les IRE : traduction de la ferritine bloquée, ARNm du récepteur de la transferrine stabilisé.'],
      ['Marqueur du fer non modifié par l\'inflammation ?', 'Le récepteur soluble de la transferrine (sTfR).']
    ] },
    3: { p: 3, e: [
      'Cytokines → <b>IL-6 → hepcidine ↑</b> → ferroportine dégradée : absorption ↓, fer gardé dans les macrophages (DMT1 ↑, ferritine ↑).',
      'Fer ↓, <b>transferrine ↓</b> (APP négative), saturation ↓, <b>ferritine ↑</b> (APP positive), sTfR normal.',
      'IFN-γ, TNF-α : EPO ↓ et progéniteurs freinés : anémie <b>arégénérative</b>. But : priver les bactéries de fer.'
    ], t: [
      ['Évolution de la ferritine et de la transferrine dans l\'inflammation ?', 'Ferritine ↑ (APP positive), transferrine ↓ (APP négative).'],
      ['But biologique de l\'hypoferrémie inflammatoire ?', 'Priver les bactéries et les cellules tumorales de fer.'],
      ['Quelle cytokine fait fabriquer l\'hepcidine ?', 'L\'IL-6 (avec le LPS).'],
      ['Pourquoi l\'anémie inflammatoire est-elle arégénérative ?', 'Fer séquestré, EPO et progéniteurs freinés par l\'IFN-γ et le TNF-α : la moelle ne compense pas.'],
      ['Fer, ferritine et transferrine 48 h après le début d\'un sepsis ?', 'Fer ↓, ferritine ↑, transferrine ↓.']
    ] },
    4: { p: 3, e: [
      'Carence : transferrine ↑, ferritine ↓ (&lt; 30). Inflammation : transferrine ↓, ferritine ↑ (&gt; 100).',
      'Ferritine intermédiaire : <b>ratio sTfR / log ferritine</b> : <b>&lt; 1</b> inflammation pure, <b>&gt; 2</b> carence associée.',
      'Microcytose : carence (saignement), inflammation prolongée, thalassémie. Fer et infection : risque accru.'
    ], t: [
      ['Transferrine et saturation basses, ferritine normale, ratio > 2 : diagnostic ?', 'Anémie inflammatoire avec carence martiale : la ferritine « normale » est gonflée par l\'inflammation.'],
      ['Profil de l\'anémie ferriprive ?', 'Fer ↓, transferrine ↑, saturation ↓, ferritine ↓, sTfR ↑.'],
      ['Causes d\'anémie microcytaire ?', 'Carence martiale (saignement), anémie inflammatoire chronique, thalassémie.'],
      ['Pourquoi le fer est-il risqué en cas d\'infection ?', 'Il inhibe la phagocytose, la bactéricidie et l\'explosion oxydative des neutrophiles.'],
      ['Pourquoi le fer oral marche-t-il mal dans l\'anémie inflammatoire ?', 'L\'hepcidine élevée dégrade la ferroportine de l\'entérocyte : le fer n\'est pas absorbé.']
    ] },
    5: { p: 2, e: [
      'Hémochromatose type 1 : <b>HFE</b>, hepcidine inadaptée, hyperabsorption ; foie, cœur, peau (et pancréas : diabète) ; radicaux libres.',
      'Fer ↑, <b>saturation très ↑</b>, ferritine ↑ ; mutation HFE, biopsie. Saignées, déferoxamine.'
    ], t: [
      ['Fer, saturation et ferritine augmentés : diagnostic ?', 'Hémochromatose (ou surcharge par transfusions répétées).'],
      ['Traitements de l\'hémochromatose ?', 'Saignées (phlébotomies) et chélateur du fer (déferoxamine).'],
      ['Pourquoi un diabète dans l\'hémochromatose ?', 'Le fer libre produit des radicaux libres qui détruisent les cellules β du pancréas.'],
      ['Dans la surcharge, la transferrine augmente-t-elle ?', 'Non : c\'est sa saturation qui augmente.'],
      ['Organes atteints par l\'hémochromatose ?', 'Foie (cirrhose), cœur (troubles de conduction, insuffisance), peau (pigmentation), pancréas.']
    ] },
    6: { p: 1, e: [
      'Inhibiteurs des <b>prolyl-hydroxylases</b> : HIF stabilisé, EPO ↑, fer absorbé ↑, <b>hepcidine ↓</b> : plus de GR.'
    ], t: [
      ['Effet des inhibiteurs des prolyl-hydroxylases ?', 'Ils stabilisent HIF : EPO ↑, absorption et transport du fer ↑, hepcidine ↓, plus de GR.'],
      ['Pourquoi font-ils mieux que l\'EPO seule chez l\'insuffisant rénal inflammatoire ?', 'Ils lèvent aussi le blocage du fer en baissant l\'hepcidine.'],
      ['Où est produite l\'EPO et qu\'est-ce qui la stimule ?', 'À 90 % dans le cortex rénal ; hypoxie et anémie.'],
      ['Quelle cytokine inhibe la transcription de l\'EPO ?', 'L\'interféron-γ.'],
      ['Quel rôle joue normalement la prolyl-hydroxylase ?', 'En présence d\'oxygène, elle marque HIF pour qu\'il soit dégradé.']
    ] }
  },

  gr: {
    1: { p: 3, e: ['P50 : 26 mmHg HbA, 20 mmHg HbF (plus affine, fixe peu le 2,3-DPG).', 'Courbe à droite (affinité ↓) : acidose, CO₂, température, 2,3-DPG ↑.', 'HbA1c : équilibre du diabète sur 3 mois (N < 6 %).'],
      t: [['Pourquoi la P50 de l\'HbF est-elle plus basse ?', 'Elle fixe peu le 2,3-DPG : plus affine, elle capte l\'O₂ maternel.'], ['De quoi l\'HbA1c est-elle le marqueur ?', 'De l\'équilibre du diabète sur 3 mois.']] },
    2: { p: 2, e: ['Le 2,3-DPG diminue l\'affinité de l\'Hb pour l\'O₂.', 'GR sénescent : 2,3-DPG ↓, affinité ↑.'], t: [['2,3-BPG lors de la sénescence du GR ?', 'Il diminue.']] },
    3: { p: 1, e: ['70-80 % du CO₂ en HCO₃⁻ (anhydrase carbonique, bande 3).', 'Méthémoglobine (Fe³⁺) : cyanose ; bleu de méthylène, vitamine C.'], t: [['Forme principale de transport du CO₂ ?', 'Le HCO₃⁻ plasmatique.']] },
    4: { p: 2, e: ['Affinité de l\'Hb pour le CO 200 fois celle pour l\'O₂.', 'COHb normale (cours) : < 5 % non-fumeur, < 9 % fumeur ; grave > 25 %.', 'Traitement : oxygène, hyperbare.'], t: [['COHb maximale chez un non-fumeur (selon le cours) ?', 'Moins de 5 % (moins de 9 % chez le fumeur).'], ['Traitement de l\'intoxication au CO ?', 'Oxygène, oxygénothérapie hyperbare.']] },
    5: { p: 3, e: ['G6PD : crise hémolytique 2 jours après un médicament oxydant ; corps de Heinz.', 'Hémolyse : haptoglobine indosable, LDH ↑.', 'Drépanocytose (HbS) : polymérisation en hypoxie, microthromboses.', 'β-thalassémie : microcytose, HbA2 ↑.'],
      t: [['Un signe biologique du déficit en G6PD ?', 'Corps de Heinz (aussi hémolyse : haptoglobine ↓).'], ['Mutation de la drépanocytose ?', 'β6 : acide glutamique remplacé par une valine (HbS).']] }
  },

  membrane: {
    1: { p: 1, e: ['Sepsis : dysfonction d\'organe due à une réponse dérégulée à l\'infection.', 'Choc septique : vasopresseurs pour PAM ≥ 65 et lactate > 2 mmol/L.'], t: [['Définition du choc septique ?', 'Vasopresseurs pour PAM ≥ 65 mmHg et lactate > 2 mmol/L malgré le remplissage.']] },
    2: { p: 1, e: ['Asymétrie : phosphatidylsérine dans le feuillet interne ; exposée = cellule à éliminer.', 'Défaut du squelette (spectrine) = sphérocytose.'], t: [['Que signale la phosphatidylsérine exposée à l\'extérieur ?', 'Une cellule à éliminer (apoptose, GR sénescent).']] },
    3: { p: 2, e: ['5 types de signaux : endocrine, paracrine, autocrine, juxtacrine, synaptique.', 'Gs → adénylate cyclase → AMPc → PKA ; Gq → PLC → IP3 (Ca²⁺) + DAG (PKC).', 'Sildénafil : inhibe la PDE5, GMPc ↑ (attention aux dérivés nitrés).'],
      t: [['Les 5 types de signaux intercellulaires ?', 'Endocrine, paracrine, autocrine, juxtacrine, synaptique.'], ['Qu\'est-ce qu\'une protéine kinase ? Exemple ?', 'Enzyme qui phosphoryle une protéine (Ser, Thr ou Tyr) ; exemple : la PKA.']] }
  },

  hemostase: {
    1: { p: 1, e: ['Adhésion : collagène → GpIa/IIa, von Willebrand → GpIb ; agrégation : fibrinogène → GpIIb/IIIa.', 'Glanzmann : déficit en GpIIb/IIIa.'], t: [['Récepteur plaquettaire du fibrinogène ?', 'GpIIb/IIIa.']] },
    2: { p: 2, e: ['Initiation par le facteur tissulaire (active le VII).', 'Thrombine = protéine centrale : fibrinogène → fibrine, amplification.', 'TP : VII, X, V, II, fibrinogène ; TCA : voie intrinsèque, héparine.'], t: [['Facteur d\'initiation de la coagulation ?', 'Le facteur tissulaire.'], ['Protéine activée centrale de l\'hémostase ?', 'La thrombine.']] },
    3: { p: 2, e: ['Plasmine = acteur principal de la fibrinolyse ; t-PA actif sur la fibrine.'], t: [['Protéine principale de la fibrinolyse ?', 'La plasmine.']] },
    4: { p: 1, e: ['CIVD : thrombine en excès, consommation de plaquettes et facteurs ; D-dimères ↑.'], t: [['Trois témoins biologiques de CIVD ?', 'D-dimères ↑, thrombopénie, fibrinogène ↓ (TP allongé).']] },
    5: { p: 1, e: ['Facteurs de risque : chirurgie, grossesse (post-partum), cancer, œstroprogestatifs, immobilisation.'], t: [['Quand le risque thrombotique de la grossesse est-il maximal ?', 'En post-partum.']] }
  }
};
