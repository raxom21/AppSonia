/* Prépa interro · Abdomen : V/F de niveau interro (lot 1 : rectum et canal anal, jéjuno-iléon, côlon).
   scope 'interro' : réservés à l'onglet Prépa interro. Justification courte et source pour chaque item. */
(function () {
  const SY = c => `Syllabus « L'abdomen », chapitre ${c}`;
  const out = []; let n = 0;
  const add = (ch, src) => (a, trap, s, exp) => out.push({ id: 'iva1' + String(++n).padStart(3, '0'), ch, a, trap, s, src, scope: 'interro',
    exp: `<p><b>${a ? 'Vrai' : 'Faux'}.</b> ${exp}</p>` });

  /* ---------------- Rectum et canal anal ---------------- */
  let v = add('rectum', SY('Rectum et canal anal'));
  v(true, 'num', "Le rectum fait suite au côlon sigmoïde en regard de la 3e vertèbre sacrée.", "La jonction recto-sigmoïdienne se situe en regard de S3, là où le mésocôlon sigmoïde disparaît.");
  v(false, 'perit', "Le rectum est entièrement recouvert de péritoine.", "Seul son tiers supérieur est péritonisé en avant et sur les côtés ; le tiers moyen ne l'est qu'en avant ; le tiers inférieur est sous-péritonéal.");
  v(true, 'def', "Le rectum suit la concavité antérieure du sacrum et du coccyx (courbure sacrale).", "C'est sa courbure sagittale principale ; la courbure périnéale se forme plus bas, au passage du muscle pubo-rectal.");
  v(false, 'def', "Le rectum possède des ténias, des haustrations et des appendices omentaux comme le côlon.", "Les ténias s'étalent en une couche longitudinale continue : le rectum n'a ni ténias, ni haustrations, ni appendices omentaux.");
  v(true, 'def', "La partie dilatée inférieure du rectum, située au-dessus du diaphragme pelvien, est l'ampoule rectale.", "L'ampoule rectale stocke les matières fécales jusqu'à la défécation.");
  v(true, 'def', "La muqueuse rectale présente des plis transverses, dont le moyen, à droite, est le plus constant.", "Le pli transverse moyen (de Kohlrausch) se projette à droite, en regard de la réflexion péritonéale ; les deux autres sont à gauche.");
  v(false, 'clin', "Chez l'homme, le cul-de-sac le plus déclive de la cavité péritonéale est le cul-de-sac de Douglas, entre utérus et rectum.", "Chez l'homme, c'est le cul-de-sac recto-vésical, entre vessie et rectum. Le cul-de-sac recto-utérin (Douglas) n'existe que chez la femme.");
  v(true, 'rap', "Chez l'homme, la face antérieure du rectum sous-péritonéal répond à la vessie, aux vésicules séminales, aux conduits déférents et à la prostate.", "Ces organes sont séparés du rectum par le fascia recto-prostatique (de Denonvilliers) ; d'où la palpation de la prostate au toucher rectal.");
  v(true, 'rap', "Chez la femme, le rectum est en rapport en avant avec le vagin, par l'intermédiaire du septum recto-vaginal.", "Plus haut, il répond au col et au corps de l'utérus par le cul-de-sac recto-utérin.");
  v(false, 'rap', "En arrière, le rectum répond directement à la vessie.", "En arrière se trouvent le sacrum, le coccyx, les vaisseaux sacraux médians et le plexus sacral ; la vessie est en avant.");
  v(true, 'vasc', "L'artère rectale supérieure est la branche terminale de l'artère mésentérique inférieure.", "Elle descend dans le mésocôlon sigmoïde puis derrière le rectum où elle se divise en deux branches.");
  v(false, 'vasc', "Les artères rectales moyennes naissent de l'artère mésentérique inférieure.", "Elles naissent des artères iliaques internes.");
  v(true, 'vasc', "L'artère rectale inférieure est une branche de l'artère pudendale interne (honteuse interne).", "Elle traverse la fosse ischio-anale pour gagner le canal anal.");
  v(true, 'vasc', "La veine rectale supérieure se draine vers le système porte par la veine mésentérique inférieure.", "Les veines rectales moyennes et inférieures rejoignent au contraire la veine iliaque interne (système cave).");
  v(true, 'clin', "Le plexus veineux rectal constitue une anastomose porto-cave.", "Il relie la veine rectale supérieure (porte) aux veines rectales moyennes et inférieures (cave) : il se dilate en cas d'hypertension portale.");
  v(false, 'lymph', "La lymphe de la partie inférieure du canal anal (sous la ligne pectinée) gagne les nœuds mésentériques inférieurs.", "Sous la ligne pectinée, elle gagne les nœuds inguinaux superficiels ; au-dessus, les nœuds iliaques internes et mésentériques inférieurs.");
  v(true, 'num', "Le canal anal mesure environ 3 à 4 cm.", "Il s'étend de la jonction ano-rectale (passage du diaphragme pelvien) jusqu'à l'anus.");
  v(true, 'def', "La ligne pectinée sépare la partie supérieure du canal anal (d'origine endodermique) de sa partie inférieure (ectodermique).", "C'est une limite vasculaire, lymphatique et nerveuse majeure.");
  v(false, 'nerf', "La muqueuse située au-dessus de la ligne pectinée est très sensible à la douleur.", "Elle a une innervation viscérale (autonome), peu sensible à la douleur ; c'est la peau sous la ligne pectinée, innervée par le nerf rectal inférieur, qui est douloureuse.");
  v(true, 'def', "Le sphincter interne de l'anus est un muscle lisse, d'action involontaire.", "Il prolonge la couche circulaire de la musculeuse rectale.");
  v(false, 'def', "Le sphincter externe de l'anus est un muscle lisse innervé par le système nerveux autonome.", "C'est un muscle strié, volontaire, innervé par le nerf rectal inférieur (branche du nerf pudendal).");
  v(true, 'def', "Le muscle pubo-rectal forme une sangle qui maintient l'angle ano-rectal.", "En se contractant, il attire la jonction ano-rectale vers l'avant et participe à la continence.");
  v(true, 'def', "Les colonnes anales (de Morgagni) sont des plis longitudinaux de la muqueuse de la partie supérieure du canal anal.", "Elles se terminent en bas par les valvules anales, qui dessinent la ligne pectinée.");
  v(false, 'num', "Le rectum mesure en moyenne 40 cm de long.", "Il mesure environ 12 à 15 cm.");
  v(true, 'nerf', "L'innervation parasympathique du rectum provient des nerfs splanchniques pelviens (S2 à S4).", "Ils rejoignent le plexus hypogastrique inférieur.");
  v(true, 'clin', "Le toucher rectal permet de palper la prostate chez l'homme.", "La prostate est en avant du rectum sous-péritonéal, séparée de lui par le fascia recto-prostatique.");
  v(false, 'perit', "Le cul-de-sac recto-utérin sépare le rectum de la vessie chez la femme.", "Il sépare le rectum de l'utérus ; le cul-de-sac vésico-utérin sépare l'utérus de la vessie.");
  v(true, 'def', "La jonction ano-rectale se situe au niveau du passage du rectum à travers le diaphragme pelvien.", "Elle correspond à la sangle du muscle pubo-rectal, en avant de la pointe du coccyx.");
  v(false, 'vasc', "Les hémorroïdes internes sont des dilatations des veines rectales situées sous la ligne pectinée.", "Les hémorroïdes internes naissent au-dessus de la ligne pectinée (plexus rectal interne) ; elles sont donc peu douloureuses.");
  v(true, 'rap', "Les vaisseaux sacraux médians cheminent en arrière du rectum, devant le sacrum.", "Ils descendent sur la ligne médiane, dans le fascia rétro-rectal.");

  /* ---------------- Jéjuno-iléon ---------------- */
  v = add('jejuno', SY('Jéjuno-iléon'));
  v(true, 'num', "Le jéjuno-iléon mesure environ 6 à 7 mètres.", "Le jéjunum en représente environ les deux cinquièmes proximaux, l'iléon les trois cinquièmes distaux.");
  v(true, 'def', "Le jéjunum commence à l'angle duodéno-jéjunal, en regard de L2, à gauche.", "L'angle duodéno-jéjunal est suspendu par le muscle suspenseur du duodénum (de Treitz).");
  v(false, 'def', "L'iléon se termine dans le côlon ascendant, au-dessus du cæcum.", "Il s'ouvre dans le cæcum par l'orifice iléo-cæcal, à la jonction cæcum / côlon ascendant.");
  v(true, 'def', "Le jéjunum a une paroi plus épaisse et un calibre plus grand que l'iléon.", "Ses plis circulaires sont aussi plus hauts et plus nombreux.");
  v(false, 'vasc', "Le jéjunum présente de nombreuses arcades artérielles et des vaisseaux droits courts.", "C'est l'inverse : le jéjunum a peu d'arcades (une ou deux) et des vaisseaux droits longs ; l'iléon a de nombreuses arcades et des vaisseaux droits courts.");
  v(true, 'def', "Les plaques de Peyer (follicules lymphoïdes agrégés) sont surtout présentes dans l'iléon.", "Elles siègent sur le bord antimésentérique de l'iléon.");
  v(true, 'rap', "Les anses jéjunales occupent surtout la partie supérieure gauche de l'étage sous-mésocolique.", "Les anses iléales occupent la partie inférieure droite et descendent dans le pelvis.");
  v(true, 'perit', "Le jéjuno-iléon est suspendu à la paroi postérieure par le mésentère.", "Il est intrapéritonéal et mobile.");
  v(false, 'num', "La racine du mésentère mesure environ 6 mètres.", "La racine mesure environ 15 cm ; c'est le bord intestinal du mésentère qui est très long (comme l'intestin).");
  v(true, 'cross', "La racine du mésentère croise la 3e portion du duodénum, l'aorte et la veine cave inférieure.", "Elle croise ensuite l'uretère droit, les vaisseaux gonadiques droits et le psoas droit, jusqu'à l'articulation sacro-iliaque droite.");
  v(false, 'lr', "La racine du mésentère se termine en regard de l'articulation sacro-iliaque gauche.", "Elle va de l'angle duodéno-jéjunal (à gauche de L2) à l'articulation sacro-iliaque droite.");
  v(true, 'vasc', "Les artères jéjunales et iléales naissent du bord gauche de l'artère mésentérique supérieure.", "Le bord droit donne les artères colique moyenne, colique droite et iléo-colique.");
  v(false, 'vasc', "Les veines jéjunales et iléales se drainent dans la veine cave inférieure.", "Elles rejoignent la veine mésentérique supérieure, puis la veine porte.");
  v(true, 'lymph', "La lymphe du jéjuno-iléon traverse les nœuds juxta-intestinaux puis mésentériques avant de gagner les nœuds mésentériques supérieurs.", "Elle rejoint ensuite le tronc intestinal puis la citerne du chyle.");
  v(true, 'nerf', "L'innervation du jéjuno-iléon provient du plexus mésentérique supérieur.", "Il contient des fibres sympathiques (nerfs splanchniques thoraciques) et parasympathiques (nerfs vagues).");
  v(true, 'clin', "La douleur viscérale de l'intestin grêle est ressentie autour de l'ombilic.", "Les fibres afférentes accompagnent les nerfs sympathiques jusqu'aux segments T8 à T10 (dermatome péri-ombilical).");
  v(true, 'def', "Le diverticule de Meckel est un reliquat du conduit vitellin (omphalo-entérique).", "Il est présent chez environ 2 % des individus.");
  v(false, 'num', "Le diverticule de Meckel se situe habituellement sur le jéjunum, près de l'angle duodéno-jéjunal.", "Il se situe sur l'iléon, environ 60 cm avant la valve iléo-cæcale, sur le bord antimésentérique.");
  v(true, 'clin', "Le diverticule de Meckel peut contenir de la muqueuse gastrique ou pancréatique ectopique.", "La muqueuse gastrique peut provoquer un ulcère et un saignement.");
  v(true, 'clin', "L'occlusion de l'artère mésentérique supérieure peut entraîner un infarctus de l'intestin grêle.", "C'est l'ischémie mésentérique aiguë, une urgence chirurgicale.");
  v(false, 'perit', "Le jéjuno-iléon est un organe rétropéritonéal fixé par un fascia d'accolement.", "Il est intrapéritonéal et mobile, suspendu par le mésentère.");
  v(true, 'def', "Les plis circulaires augmentent la surface d'absorption de l'intestin grêle.", "Avec les villosités et les microvillosités, ils multiplient la surface d'échange.");
  v(false, 'def', "L'iléon possède des ténias comme le côlon.", "Les ténias, haustrations et appendices omentaux sont propres au côlon.");
  v(true, 'rap', "En avant, les anses grêles sont recouvertes par le grand omentum.", "Le grand omentum retombe comme un tablier devant les anses.");
  v(true, 'def', "La graisse du mésentère est plus abondante au niveau de l'iléon qu'au niveau du jéjunum.", "Elle masque les arcades iléales, alors que celles du jéjunum sont bien visibles par transparence.");
  v(false, 'vasc', "L'artère iléo-colique naît de l'artère mésentérique inférieure.", "Elle naît de l'artère mésentérique supérieure et vascularise l'iléon terminal, le cæcum et l'appendice.");

  /* ---------------- Cæcum, appendice et côlon ---------------- */
  v = add('colon', SY('Cæcum, appendice et côlon'));
  v(true, 'def', "Les trois ténias du côlon convergent à la base de l'appendice.", "C'est le repère chirurgical pour trouver l'appendice.");
  v(false, 'def', "Le côlon droit possède deux ténias et le côlon gauche trois.", "Tout le côlon possède trois ténias (libre, mésocolique, omental). L'affirmation inverse a été posée à l'interro 2024.");
  v(true, 'def', "Les haustrations sont des bosselures du côlon dues à la longueur réduite des ténias.", "Elles sont séparées par des plis semi-lunaires.");
  v(true, 'def', "Les appendices omentaux sont de petits sacs péritonéaux remplis de graisse appendus au côlon.", "Ils sont caractéristiques du côlon avec les ténias et les haustrations.");
  v(true, 'num', "Le cæcum se situe dans la fosse iliaque droite.", "Sa position peut varier (cæcum haut ou pelvien).");
  v(false, 'clin', "La position pelvienne est la position la plus fréquente de l'appendice.", "La plus fréquente est la position rétro-cæcale ; viennent ensuite les positions pelvienne et sous-cæcale.");
  v(true, 'clin', "Le point de McBurney se situe à l'union du tiers latéral et des deux tiers médiaux de la ligne reliant l'épine iliaque antéro-supérieure à l'ombilic.", "Il correspond à la projection habituelle de la base de l'appendice.");
  v(true, 'vasc', "L'artère appendiculaire est une branche de l'artère iléo-colique.", "Elle chemine dans le méso-appendice.");
  v(false, 'perit', "Le côlon ascendant est mobile, suspendu par un méso.", "Il est fixé à la paroi postérieure par le fascia d'accolement de Toldt droit.");
  v(true, 'rap', "L'angle colique droit est en rapport avec la face inférieure du lobe droit du foie.", "D'où son nom d'angle hépatique ; il est aussi en avant du rein droit.");
  v(true, 'perit', "Le côlon transverse est suspendu par le mésocôlon transverse.", "Il est intrapéritonéal et très mobile.");
  v(false, 'num', "L'angle colique gauche est situé plus bas que l'angle colique droit.", "Il est plus haut et plus profond, au contact de la rate.");
  v(true, 'perit', "L'angle colique gauche est fixé au diaphragme par le ligament phrénico-colique.", "Ce ligament soutient aussi le pôle inférieur de la rate.");
  v(true, 'perit', "Le côlon descendant est accolé à la paroi postérieure par le fascia de Toldt gauche.", "Comme le côlon ascendant, il est secondairement rétropéritonéal.");
  v(true, 'perit', "Le côlon sigmoïde est mobile, suspendu par le mésocôlon sigmoïde.", "D'où le risque de volvulus du sigmoïde.");
  v(true, 'rap', "La racine du mésocôlon sigmoïde croise l'uretère gauche et les vaisseaux iliaques communs gauches.", "Le récessus intersigmoïdien, au sommet du V de la racine, est un repère de l'uretère gauche.");
  v(true, 'vasc', "Les artères iléo-colique, colique droite et colique moyenne sont des branches de l'artère mésentérique supérieure.", "La colique moyenne chemine dans le mésocôlon transverse.");
  v(false, 'vasc', "L'artère colique gauche est une branche de l'artère mésentérique supérieure.", "Elle naît de l'artère mésentérique inférieure, avec les artères sigmoïdiennes et la rectale supérieure.");
  v(true, 'vasc', "L'arcade marginale (de Drummond) longe le bord mésentérique de tout le côlon.", "Elle anastomose les territoires de l'AMS et de l'AMI.");
  v(true, 'clin', "L'angle colique gauche est une zone de faiblesse vasculaire (jonction des territoires AMS et AMI).", "C'est une localisation fréquente de colite ischémique.");
  v(false, 'vasc', "Les veines du côlon se drainent directement dans la veine cave inférieure.", "Elles rejoignent les veines mésentériques supérieure et inférieure, puis la veine porte.");
  v(true, 'nerf', "L'innervation parasympathique du côlon est assurée par les nerfs vagues jusqu'aux deux tiers droits du côlon transverse environ.", "Au-delà, elle dépend des nerfs splanchniques pelviens (S2 à S4).");
  v(true, 'clin', "Les diverticules coliques acquis sont plus fréquents sur le côlon sigmoïde.", "La sigmoïdite diverticulaire est leur complication inflammatoire.");
  v(false, 'def', "La valve iléo-cæcale empêche le passage du contenu de l'iléon vers le cæcum.", "Elle laisse passer le contenu de l'iléon vers le cæcum et limite le reflux inverse.");
  v(true, 'clin', "Une appendicite rétro-cæcale peut irriter le muscle psoas et rendre douloureuse l'extension de la cuisse.", "C'est le signe du psoas, objet d'un cas clinique de l'interro 2012.");
  v(true, 'rap', "En arrière, le côlon ascendant répond au muscle iliaque, au carré des lombes et au pôle inférieur du rein droit.", "Ces rapports se font par l'intermédiaire du fascia de Toldt droit.");

  ANAT.register('abdomen', { vf: out });
})();
