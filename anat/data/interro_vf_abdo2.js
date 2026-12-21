/* Prépa interro · Abdomen : V/F de niveau interro (lot 2 : estomac, duodénum, pancréas, rate). */
(function () {
  const SY = c => `Syllabus « L'abdomen », chapitre ${c}`;
  const out = []; let n = 0;
  const add = (ch, src) => (a, trap, s, exp) => out.push({ id: 'iva2' + String(++n).padStart(3, '0'), ch, a, trap, s, src, scope: 'interro',
    exp: `<p><b>${a ? 'Vrai' : 'Faux'}.</b> ${exp}</p>` });

  /* ---------------- Œsophage abdominal et estomac ---------------- */
  let v = add('estomac', SY('Estomac'));
  v(true, 'def', "L'œsophage abdominal est court (1 à 2,5 cm) et se termine au cardia.", "Il traverse le hiatus œsophagien en T10 puis rejoint le cardia, à gauche de la ligne médiane.");
  v(true, 'def', "L'angle de His est l'angle aigu formé entre le bord gauche de l'œsophage et le fundus.", "Il participe au mécanisme anti-reflux.");
  v(false, 'def', "Le fundus est la partie de l'estomac située sous le plan horizontal passant par le cardia.", "Le fundus est au-dessus de ce plan, sous la coupole diaphragmatique gauche ; le corps est en dessous.");
  v(true, 'def', "La partie pylorique comprend l'antre pylorique et le canal pylorique.", "Elle se termine par le pylore, épaissi par le sphincter pylorique.");
  v(true, 'def', "La musculeuse de l'estomac comporte trois couches : longitudinale externe, circulaire moyenne et oblique interne.", "La couche oblique interne est propre à l'estomac.");
  v(true, 'def', "Les plis gastriques de la muqueuse sont surtout longitudinaux le long de la petite courbure, formant le canal gastrique.", "Ils s'effacent quand l'estomac est distendu.");
  v(false, 'vasc', "L'artère gastrique droite naît de l'artère splénique.", "Elle naît de l'artère hépatique propre (parfois de l'hépatique commune).");
  v(true, 'vasc', "L'artère gastro-omentale droite naît de l'artère gastro-duodénale.", "Elle longe la grande courbure de droite à gauche.");
  v(true, 'vasc', "Les artères gastriques courtes naissent de l'artère splénique et gagnent le fundus par le ligament gastro-splénique.", "Elles irriguent le fundus et la partie haute de la grande courbure.");
  v(false, 'vasc', "La veine gastro-omentale droite se jette dans la veine splénique.", "Elle se jette dans la veine mésentérique supérieure ; la gastro-omentale gauche, elle, rejoint la veine splénique.");
  v(true, 'vasc', "Les veines gastriques droite et gauche se jettent directement dans la veine porte.", "La gastrique gauche (coronaire stomachique) s'anastomose avec les veines œsophagiennes.");
  v(true, 'lymph', "La lymphe gastrique rejoint finalement les nœuds cœliaques.", "Elle passe par les nœuds gastriques, gastro-omentaux, pyloriques et pancréatico-spléniques.");
  v(true, 'nerf', "La douleur d'origine gastrique est typiquement ressentie dans l'épigastre.", "Les afférences viscérales suivent les nerfs splanchniques vers les segments T6 à T9.");
  v(false, 'nerf', "Le tronc vagal postérieur provient principalement du nerf vague gauche.", "Il provient surtout du nerf vague droit ; le tronc antérieur provient surtout du gauche.");
  v(true, 'clin', "Un ulcère de la face postérieure de l'estomac peut éroder l'artère splénique.", "L'artère splénique longe le bord supérieur du pancréas, dans le lit de l'estomac.");
  v(true, 'clin', "La sténose hypertrophique du pylore est une cause de vomissements en jet chez le nourrisson.", "Elle est due à une hypertrophie du muscle pylorique.");
  v(false, 'rap', "La face antérieure de l'estomac répond au pancréas.", "Le pancréas est en arrière, dans le lit de l'estomac ; en avant se trouvent le lobe gauche du foie, le diaphragme et la paroi abdominale.");
  v(true, 'num', "Le pylore se projette en regard de L1, sur le plan transpylorique.", "Ce plan passe à mi-distance entre l'incisure jugulaire et le bord supérieur de la symphyse pubienne.");
  v(true, 'perit', "Le ligament gastro-phrénique relie le fundus au diaphragme.", "Il fait partie des moyens de fixité de la grosse tubérosité.");

  /* ---------------- Duodénum ---------------- */
  v = add('duodenum', SY('Duodénum'));
  v(true, 'num', "Le duodénum mesure environ 25 cm.", "C'est la partie la plus courte, la plus large et la plus fixe de l'intestin grêle.");
  v(true, 'def', "La première portion du duodénum commence au pylore, en regard de L1.", "Ses 2 à 3 premiers centimètres forment le bulbe, mobile.");
  v(false, 'perit', "Le bulbe duodénal est rétropéritonéal et fixé par le fascia de Treitz.", "Le bulbe est intrapéritonéal et mobile, relié au foie par le ligament hépato-duodénal.");
  v(true, 'rap', "En arrière de D1 passent le cholédoque, l'artère gastro-duodénale et la veine porte.", "D'où le risque d'hémorragie grave par érosion de la gastro-duodénale dans l'ulcère bulbaire postérieur.");
  v(true, 'rap', "Au-dessus de D1 se trouve le foramen omental.", "Le bord inférieur du foramen omental est formé par D1.");
  v(true, 'def', "La deuxième portion du duodénum descend à droite de L1 à L3.", "Elle reçoit les papilles majeure et mineure sur sa paroi médiale.");
  v(false, 'def', "La papille duodénale mineure est située sous la papille majeure.", "Elle est environ 2 cm au-dessus de la papille majeure.");
  v(true, 'rap', "La troisième portion du duodénum croise la ligne médiane en regard de L3.", "Elle passe entre l'aorte en arrière et les vaisseaux mésentériques supérieurs en avant.");
  v(true, 'def', "La quatrième portion du duodénum monte jusqu'à l'angle duodéno-jéjunal, en regard de L2.", "Elle longe le flanc gauche de l'aorte.");
  v(false, 'def', "Le muscle suspenseur du duodénum (de Treitz) s'attache sur le diaphragme et sur l'angle colique gauche.", "Il s'attache au pilier droit du diaphragme et à l'angle duodéno-jéjunal.");
  v(true, 'vasc', "L'artère pancréatico-duodénale supérieure naît de l'artère gastro-duodénale.", "Elle s'anastomose avec la pancréatico-duodénale inférieure, branche de l'AMS.");
  v(true, 'def', "La papille duodénale majeure marque la limite entre les territoires du tronc cœliaque et de l'AMS.", "Elle correspond à la jonction entre intestin antérieur et intestin moyen embryonnaires.");
  v(false, 'vasc', "Les veines du duodénum se jettent dans la veine cave inférieure.", "Elles rejoignent le système porte (veine porte, veine mésentérique supérieure).");
  v(true, 'clin', "L'ulcère duodénal siège le plus souvent dans le bulbe.", "Un ulcère antérieur peut perforer (péritonite) ; un ulcère postérieur peut saigner (gastro-duodénale).");
  v(true, 'perit', "D2, D3 et D4 sont secondairement rétropéritonéaux.", "Ils sont accolés à la paroi postérieure par le fascia de Treitz.");
  v(false, 'rap', "La face antérieure de D3 répond directement au rein droit.", "En avant de D3 : vaisseaux mésentériques supérieurs et racine du mésentère ; le rein droit est en arrière de D2.");
  v(true, 'def', "Le duodénum décrit un C ouvert vers la gauche, qui encadre la tête du pancréas.", "Le cadre duodénal est presque entièrement fixé.");
  v(true, 'lymph', "La lymphe du duodénum gagne les nœuds pancréatico-duodénaux.", "Elle rejoint ensuite les nœuds pyloriques, cœliaques et mésentériques supérieurs.");
  v(false, 'def', "Le duodénum est la partie la plus mobile de l'intestin grêle.", "C'est la plus fixe ; seul le bulbe est mobile.");
  v(true, 'clin', "La pince aorto-mésentérique peut comprimer la troisième portion du duodénum.", "Elle survient surtout après un amaigrissement important (perte de la graisse entre aorte et AMS).");

  /* ---------------- Pancréas ---------------- */
  v = add('pancreas', SY('Pancréas'));
  v(true, 'def', "Le pancréas comprend une tête, un col, un corps et une queue.", "La tête se prolonge en bas et à gauche par le processus uncinatus.");
  v(true, 'rap', "Le processus uncinatus passe en arrière des vaisseaux mésentériques supérieurs.", "C'est la seule partie du pancréas située derrière la VMS.");
  v(false, 'rap', "Le col du pancréas est situé en arrière de la veine porte.", "Il est en avant de la veine porte, dont il recouvre la naissance.");
  v(true, 'rap', "Le corps du pancréas croise l'aorte et l'AMS en regard de L1-L2.", "Il est séparé de l'estomac par la bourse omentale.");
  v(true, 'rap', "En arrière de la tête du pancréas se trouve la veine cave inférieure.", "On y trouve aussi les veines rénales et le cholédoque.");
  v(true, 'rap', "Le cholédoque traverse ou longe la face postérieure de la tête du pancréas.", "Un cancer de la tête peut donc le comprimer et donner un ictère.");
  v(false, 'def', "Le conduit pancréatique accessoire (de Santorini) s'ouvre dans la papille majeure.", "Il s'ouvre dans la papille mineure ; le conduit principal (de Wirsung) s'ouvre dans la papille majeure avec le cholédoque.");
  v(true, 'def', "Le conduit pancréatique principal parcourt le pancréas de la queue jusqu'à la tête.", "Il reçoit de nombreux canaux collatéraux.");
  v(true, 'vasc', "La tête du pancréas est vascularisée par les arcades pancréatico-duodénales.", "Elles viennent de la gastro-duodénale (supérieures) et de l'AMS (inférieures).");
  v(true, 'vasc', "Le corps et la queue du pancréas sont vascularisés par des branches de l'artère splénique.", "Notamment l'artère pancréatique dorsale et la grande artère pancréatique.");
  v(false, 'vasc', "Les veines pancréatiques se drainent dans la veine cave inférieure.", "Elles rejoignent les veines splénique et mésentérique supérieure, donc le système porte.");
  v(true, 'def', "Le pancréas est à la fois une glande exocrine (enzymes) et endocrine (îlots de Langerhans).", "Les îlots sont plus nombreux dans la queue.");
  v(false, 'perit', "La queue du pancréas est fixée à la paroi postérieure par le fascia de Treitz.", "La queue est la seule partie mobile : elle chemine dans le ligament spléno-rénal jusqu'au hile de la rate.");
  v(true, 'clin', "La douleur de la pancréatite aiguë irradie volontiers dans le dos.", "Le pancréas est rétropéritonéal, devant la colonne lombaire.");
  v(true, 'clin', "Un calcul bloqué dans l'ampoule hépato-pancréatique peut provoquer une pancréatite.", "Il gêne l'écoulement du suc pancréatique (reflux biliaire).");
  v(false, 'rap', "La queue du pancréas est en rapport avec le hile du rein droit.", "Elle est en rapport avec le rein gauche et atteint le hile de la rate.");
  v(true, 'nerf', "Le pancréas reçoit une innervation sympathique et parasympathique par les plexus cœliaque et mésentérique supérieur.", "Les fibres parasympathiques viennent des nerfs vagues.");
  v(true, 'lymph', "La lymphe du pancréas gagne notamment les nœuds pancréatico-spléniques et pancréatico-duodénaux.", "Elle rejoint ensuite les nœuds cœliaques et mésentériques supérieurs.");
  v(false, 'num', "Le pancréas est situé en regard des vertèbres T8 à T10.", "Il se situe en regard de L1 et L2.");
  v(true, 'rap', "En arrière du corps du pancréas chemine la veine splénique.", "L'artère splénique, elle, longe son bord supérieur.");
  v(true, 'rap', "La tête du pancréas est encadrée par le duodénum.", "Elle est logée dans la concavité du C duodénal.");
  v(true, 'clin', "Un cancer de la tête du pancréas peut se révéler par un ictère sans douleur.", "Il comprime le cholédoque intra-pancréatique.");

  /* ---------------- Rate ---------------- */
  v = add('rate', SY('Rate'));
  v(true, 'num', "La rate pèse environ 150 g et mesure environ 12 cm de long.", "Sa taille est variable ; une rate normale n'est pas palpable.");
  v(true, 'perit', "La rate est entièrement recouverte de péritoine, sauf au niveau du hile.", "C'est un organe intrapéritonéal.");
  v(false, 'rap', "La rate est palpable sous le rebord costal droit chez l'adulte sain.", "Une rate normale n'est pas palpable ; une rate augmentée de volume se palpe sous le rebord costal gauche et descend vers la fosse iliaque droite.");
  v(true, 'def', "La face viscérale de la rate porte les empreintes gastrique, rénale et colique.", "L'empreinte gastrique est en avant, la rénale en arrière, la colique en bas.");
  v(true, 'def', "Le bord supérieur (antérieur) de la rate est crénelé.", "Ses incisures permettent de reconnaître la rate lors d'une splénomégalie.");
  v(true, 'rap', "La face diaphragmatique de la rate répond au diaphragme, qui la sépare de la plèvre et des côtes 9 à 11.", "D'où les ruptures de rate associées aux fractures des côtes basses gauches.");
  v(false, 'perit', "Le ligament gastro-splénique contient l'artère splénique.", "Il contient les vaisseaux gastriques courts et gastro-omentaux gauches ; l'artère splénique chemine dans le ligament spléno-rénal.");
  v(true, 'perit', "Le ligament spléno-rénal contient les vaisseaux spléniques et la queue du pancréas.", "Il relie le hile de la rate à la paroi postérieure, devant le rein gauche.");
  v(true, 'vasc', "L'artère splénique se divise en branches segmentaires au voisinage du hile.", "Les segments spléniques sont de type terminal.");
  v(false, 'vasc', "La veine splénique se jette dans la veine cave inférieure.", "Elle s'unit à la veine mésentérique supérieure pour former la veine porte.");
  v(true, 'vasc', "La veine mésentérique inférieure se jette habituellement dans la veine splénique.", "Elle rejoint la veine splénique derrière le corps du pancréas.");
  v(true, 'clin', "Une rupture de rate peut provoquer une douleur projetée à l'épaule gauche.", "Le sang irrite le diaphragme, innervé par le nerf phrénique (C3 à C5) : c'est le signe de Kehr.");
  v(true, 'clin', "Des rates accessoires peuvent exister, le plus souvent près du hile splénique.", "Elles doivent être retirées lors d'une splénectomie pour certaines maladies hématologiques.");
  v(false, 'def', "La rate se développe dans le mésogastre ventral.", "Elle se développe dans le mésogastre dorsal.");
  v(true, 'clin', "Après splénectomie, le risque d'infection grave par les bactéries encapsulées (pneumocoque) augmente.", "La rate joue un rôle immunitaire et de filtre sanguin.");
  v(false, 'lr', "La rate est située dans l'hypochondre droit.", "Elle est dans l'hypochondre gauche, sous la coupole diaphragmatique gauche.");
  v(true, 'rap', "Le pôle inférieur de la rate repose sur le ligament phrénico-colique.", "Ce ligament relie l'angle colique gauche au diaphragme.");
  v(true, 'lymph', "La lymphe de la rate gagne les nœuds pancréatico-spléniques puis cœliaques.", "Ils longent l'artère splénique.");
  v(false, 'vasc', "L'artère splénique naît de l'aorte en dessous de l'AMS.", "Elle naît du tronc cœliaque, au-dessus de l'AMS.");
  v(true, 'def', "Le grand axe de la rate suit celui de la 10e côte.", "Repère classique pour la percussion et la palpation.");
  v(true, 'vasc', "L'artère splénique est la plus volumineuse branche du tronc cœliaque.", "Son trajet est sinueux le long du bord supérieur du pancréas.");
  v(false, 'rap', "Le hile de la rate est en contact avec la tête du pancréas.", "C'est la queue du pancréas qui atteint le hile de la rate.");
  v(true, 'clin', "Une splénomégalie se développe vers le bas et vers l'avant, en direction de la fosse iliaque droite.", "Le ligament phrénico-colique l'empêche de descendre directement.");
  v(true, 'def', "La rate est un organe lymphoïde secondaire.", "Elle filtre le sang et participe aux réponses immunitaires.");

  ANAT.register('abdomen', { vf: out });
})();
