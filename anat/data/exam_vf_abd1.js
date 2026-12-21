/* Entraînement (niveau examen) · Abdomen, lot 1 : péritoine, estomac, duodénum, jéjuno-iléon, côlon, rectum. */
(function () {
  const SY = c => `Syllabus « L'abdomen », chapitre ${c}`;
  const out = []; let n = 0;
  const add = (ch, src) => (a, trap, s, exp) => out.push({ id: 'xva1' + String(++n).padStart(3, '0'), ch, a, trap, s, src,
    exp: `<p><b>${a ? 'Vrai' : 'Faux'}.</b> ${exp}</p>` });

  /* ---------------- Péritoine (10) ---------------- */
  let v = add('peritoine', SY('Péritoine'));
  v(true, 'perit', "Le foramen omental est limité en avant par le bord libre du petit omentum, en arrière par la VCI, en haut par le lobe caudé et en bas par D1.", "Il fait communiquer la grande cavité péritonéale et la bourse omentale.");
  v(false, 'perit', "Le foramen omental est limité en arrière par la veine porte et en avant par la veine cave inférieure.", "La veine porte est en avant (dans le bord libre du petit omentum), la VCI en arrière.");
  v(true, 'perit', "La racine du mésocôlon transverse croise D2, la tête et le corps du pancréas, et sépare la cavité péritonéale en étages sus- et sous-mésocolique.", "Elle est un repère central du péritoine.");
  v(false, 'perit', "Le côlon ascendant et le côlon transverse sont tous deux fixés à la paroi postérieure par un fascia d'accolement de Toldt.", "Le côlon ascendant est fixé par le Toldt droit, mais le transverse est mobile, suspendu par son mésocôlon.");
  v(true, 'clin', "En décubitus dorsal, le récessus hépato-rénal est le point le plus déclive de l'étage sus-mésocolique ; debout, les liquides gagnent le cul-de-sac recto-utérin ou recto-vésical.", "Les gouttières paracoliques font communiquer les étages.");
  v(false, 'nerf', "Le péritoine viscéral, innervé par des nerfs somatiques, donne une douleur vive et bien localisée.", "Le pariétal est somatique (douleur localisée) ; le viscéral est autonome (douleur sourde, mal localisée).");
  v(true, 'perit', "Le petit omentum comprend les ligaments hépato-gastrique et hépato-duodénal ; ce dernier contient la veine porte, l'artère hépatique propre et le cholédoque.", "Le pincement de son bord libre arrête une hémorragie hépatique.");
  v(false, 'perit', "Le grand omentum s'insère sur la petite courbure de l'estomac et sur le bord inférieur du foie.", "Il s'insère sur la grande courbure (et le début du duodénum) puis remonte au côlon transverse ; la petite courbure reçoit le petit omentum.");
  v(true, 'perit', "Les duodénum (sauf le bulbe), pancréas, côlons ascendant et descendant sont secondairement rétropéritonéaux, alors que reins et surrénales sont primitivement rétropéritonéaux.", "Les premiers ont perdu leur méso par accolement.");
  v(false, 'perit', "La bourse omentale est située en avant de l'estomac et en arrière de la paroi abdominale antérieure.", "Elle est en arrière de l'estomac et du petit omentum, en avant du pancréas.");

  /* ---------------- Estomac (10) ---------------- */
  v = add('estomac', SY('Estomac'));
  v(true, 'vasc', "La petite courbure est vascularisée par les artères gastriques gauche (tronc cœliaque) et droite (hépatique propre), la grande courbure par les gastro-omentales droite (gastro-duodénale) et gauche (splénique).", "Le fundus reçoit en plus les gastriques courtes (splénique).");
  v(false, 'vasc', "L'artère gastro-omentale droite naît de l'artère splénique et la gauche de l'artère gastro-duodénale.", "C'est l'inverse : droite = gastro-duodénale, gauche = splénique.");
  v(true, 'rap', "La face postérieure de l'estomac répond, par la bourse omentale, au corps et à la queue du pancréas, au rein et à la surrénale gauches, à la rate et au mésocôlon transverse.", "C'est le lit de l'estomac.");
  v(false, 'rap', "La face antérieure de l'estomac répond, par la bourse omentale, au corps du pancréas et au rein gauche.", "Ces rapports sont postérieurs ; la face antérieure répond au foie, au diaphragme et à la paroi abdominale.");
  v(true, 'num', "Le cardia se projette en regard de T11 à gauche de la ligne médiane, alors que le pylore se projette en regard de L1 à droite.", "Le pylore est sur le plan transpylorique.");
  v(false, 'nerf', "Le tronc vagal antérieur, issu principalement du nerf vague droit, innerve la face postérieure de l'estomac.", "Il est issu principalement du vague gauche et innerve la face antérieure.");
  v(true, 'vasc', "La veine gastrique gauche se jette dans la veine porte et la veine gastro-omentale droite dans la veine mésentérique supérieure.", "La gastro-omentale gauche et les gastriques courtes rejoignent la veine splénique.");
  v(false, 'lymph', "La lymphe de l'estomac gagne principalement les nœuds mésentériques inférieurs.", "Elle gagne les nœuds gastriques, gastro-omentaux, pyloriques et pancréatico-spléniques, puis cœliaques.");
  v(true, 'clin', "Dans la hernie hiatale par glissement, le cardia monte dans le thorax, alors que dans la hernie par roulement le cardia reste en place et le fundus monte à côté de l'œsophage.", "La hernie par roulement expose davantage à l'étranglement.");
  v(false, 'def', "La musculeuse gastrique comporte seulement deux couches, longitudinale et circulaire, la couche oblique étant propre au duodénum.", "Elle comporte trois couches, dont la couche oblique interne propre à l'estomac.");

  /* ---------------- Duodénum (15) ---------------- */
  v = add('duodenum', SY('Duodénum'));
  v(true, 'rap', "D2 répond en arrière au hile du rein droit, aux vaisseaux rénaux droits et à la VCI, et en dedans à la tête du pancréas, au cholédoque et au conduit pancréatique.", "La papille majeure est sur sa paroi postéro-médiale.");
  v(false, 'rap', "D2 répond en arrière au rein gauche et en dedans à la queue du pancréas.", "D2 répond au rein droit et à la tête du pancréas.");
  v(true, 'cross', "D3 croise la ligne médiane en L3, entre l'aorte et la VCI en arrière et les vaisseaux mésentériques supérieurs en avant.", "D'où la possible compression dans la pince aorto-mésentérique.");
  v(false, 'cross', "D3 passe en avant des vaisseaux mésentériques supérieurs et en arrière de l'aorte.", "D3 passe en arrière des vaisseaux mésentériques supérieurs et en avant de l'aorte.");
  v(true, 'rap', "En arrière de D1 cheminent le cholédoque, l'artère gastro-duodénale et la veine porte ; au-dessus se trouve le foramen omental.", "Un ulcère bulbaire postérieur peut éroder la gastro-duodénale.");
  v(false, 'perit', "Toute la première portion du duodénum est fixée par le fascia de Treitz, le bulbe compris.", "Le bulbe (2 à 3 premiers centimètres) est mobile et intrapéritonéal.");
  v(true, 'def', "La papille majeure reçoit l'ampoule hépato-pancréatique, alors que la papille mineure, située environ 2 cm au-dessus, reçoit le conduit pancréatique accessoire.", "Les deux sont sur D2.");
  v(false, 'def', "La papille mineure reçoit le cholédoque et la papille majeure le conduit pancréatique accessoire.", "La majeure reçoit l'ampoule (cholédoque + Wirsung) ; la mineure le conduit accessoire (Santorini).");
  v(true, 'vasc', "Le duodénum est vascularisé par les arcades pancréatico-duodénales, formées par les pancréatico-duodénales supérieures (gastro-duodénale) et inférieures (AMS).", "Ces arcades unissent tronc cœliaque et AMS.");
  v(false, 'vasc', "Le duodénum est vascularisé exclusivement par des branches du tronc cœliaque, ce qui explique qu'il soit épargné par une occlusion de l'AMS.", "Il reçoit aussi les pancréatico-duodénales inférieures, branches de l'AMS ; il dépend des deux territoires.");
  v(true, 'def', "Le muscle suspenseur du duodénum, tendu du pilier droit du diaphragme à l'angle duodéno-jéjunal, est un repère chirurgical de cet angle.", "C'est le muscle de Treitz.");
  v(false, 'num', "L'angle duodéno-jéjunal se situe à droite de la colonne, en regard de L4.", "Il est à gauche, en regard de L2.");
  v(true, 'def', "La papille majeure marque la limite entre l'intestin antérieur (tronc cœliaque) et l'intestin moyen (AMS).", "D'où la double vascularisation du duodénum.");
  v(false, 'rap', "D4 monte à droite de l'aorte, en avant de la VCI, jusqu'à l'angle duodéno-jéjunal.", "D4 monte à gauche de l'aorte, sur le psoas gauche.");
  v(true, 'clin', "Un ulcère duodénal antérieur expose plutôt à la perforation et à la péritonite, un ulcère postérieur plutôt à l'hémorragie par érosion de la gastro-duodénale.", "Distinction classique.");

  /* ---------------- Jéjuno-iléon (22) ---------------- */
  v = add('jejuno', SY('Jéjuno-iléon'));
  v(true, 'def', "Le jéjunum a une paroi plus épaisse, un calibre plus grand, des plis circulaires plus hauts et des vaisseaux droits plus longs que l'iléon.", "L'iléon a plus d'arcades et plus de graisse mésentérique.");
  v(false, 'def', "L'iléon se distingue du jéjunum par des vaisseaux droits plus longs, une seule arcade et une graisse mésentérique peu abondante.", "Ce sont les caractères du jéjunum ; l'iléon a des vaisseaux droits courts, de nombreuses arcades et beaucoup de graisse.");
  v(true, 'cross', "La racine du mésentère, longue d'environ 15 cm, croise successivement D3, l'aorte, la VCI, l'uretère droit, les vaisseaux gonadiques droits et le psoas droit.", "Elle va de l'angle duodéno-jéjunal à l'articulation sacro-iliaque droite.");
  v(false, 'cross', "La racine du mésentère croise l'uretère gauche et le psoas gauche avant de se terminer dans la fosse iliaque gauche.", "Elle croise l'uretère et le psoas droits et se termine à droite.");
  v(true, 'vasc', "Les artères jéjunales et iléales naissent du bord gauche de l'AMS et forment des arcades d'où partent les vaisseaux droits.", "Le bord droit donne les artères coliques.");
  v(false, 'vasc', "Les artères jéjunales naissent du bord droit de l'AMS, comme l'artère colique droite.", "Elles naissent du bord gauche.");
  v(true, 'def', "Le diverticule de Meckel, reliquat du conduit vitellin, siège sur le bord antimésentérique de l'iléon, environ 60 cm avant la valve iléo-cæcale.", "Il peut contenir de la muqueuse gastrique ectopique.");
  v(false, 'def', "Le diverticule de Meckel siège sur le bord mésentérique du jéjunum proximal.", "Il siège sur le bord antimésentérique de l'iléon.");
  v(true, 'lymph', "La lymphe du grêle traverse les nœuds juxta-intestinaux, mésentériques et centraux avant de rejoindre le tronc intestinal et la citerne du chyle.", "Elle est riche en graisses (chyle).");
  v(false, 'vasc', "Les veines jéjunales et iléales se jettent dans la veine mésentérique inférieure, puis dans la VCI.", "Elles se jettent dans la VMS, puis la veine porte.");
  v(true, 'nerf', "L'intestin grêle reçoit des fibres sympathiques (T8-T10) et parasympathiques (vagues) par le plexus mésentérique supérieur ; sa douleur viscérale est péri-ombilicale.", "Les afférences suivent les nerfs sympathiques.");
  v(false, 'nerf', "La douleur viscérale de l'intestin grêle est projetée dans l'épaule droite, par l'intermédiaire du nerf phrénique.", "Elle est projetée autour de l'ombilic (T8-T10).");
  v(true, 'def', "Les plaques de Peyer, follicules lymphoïdes agrégés, siègent surtout sur le bord antimésentérique de l'iléon.", "Elles participent à l'immunité intestinale.");
  v(false, 'perit', "Le jéjuno-iléon est secondairement rétropéritonéal, fixé par le fascia de Treitz.", "Il est intrapéritonéal et mobile, suspendu par le mésentère.");
  v(true, 'rap', "Les anses jéjunales occupent surtout la partie supérieure gauche de l'étage sous-mésocolique et les anses iléales la partie inférieure droite et le pelvis.", "Le grand omentum les recouvre en avant.");
  v(false, 'num', "Le jéjunum représente environ les trois cinquièmes distaux et l'iléon les deux cinquièmes proximaux du grêle mobile.", "Jéjunum = 2/5 proximaux, iléon = 3/5 distaux.");
  v(true, 'clin', "L'occlusion de l'AMS entraîne une ischémie de tout le grêle, du cæcum, du côlon ascendant et d'une partie du transverse.", "C'est l'étendue de son territoire.");
  v(false, 'clin', "L'occlusion de l'artère mésentérique inférieure provoque un infarctus étendu de tout le jéjuno-iléon.", "Le grêle dépend de l'AMS ; l'AMI vascularise le côlon gauche et le haut rectum.");
  v(true, 'def', "L'iléon terminal s'abouche dans le cæcum par l'orifice iléo-cæcal, bordé par la valve iléo-cæcale qui limite le reflux.", "C'est la jonction iléo-cæcale, en fosse iliaque droite.");
  v(false, 'def', "L'angle duodéno-jéjunal est maintenu par le ligament phrénico-colique.", "Il est maintenu par le muscle suspenseur du duodénum (de Treitz) ; le phrénico-colique soutient l'angle colique gauche.");
  v(true, 'clin', "Un diverticule de Meckel enflammé peut simuler une appendicite, et un diverticule contenant de la muqueuse gastrique peut saigner.", "Règle des 2 : 2 %, 2 pieds, 2 pouces.");
  v(false, 'lymph', "La lymphe de l'intestin grêle se draine directement dans la veine porte sans passer par des nœuds lymphatiques.", "Elle traverse plusieurs relais ganglionnaires puis le tronc intestinal et la citerne du chyle ; c'est le sang qui va à la veine porte.");

  /* ---------------- Côlon (9) ---------------- */
  v = add('colon', SY('Côlon'));
  v(true, 'vasc', "Le cæcum, le côlon ascendant et les deux tiers droits du transverse dépendent de l'AMS, le reste du côlon de l'AMI, les deux territoires étant reliés par l'arcade marginale.", "Zone de faiblesse à l'angle colique gauche.");
  v(false, 'vasc', "L'artère colique moyenne naît de l'AMI et chemine dans le mésocôlon sigmoïde.", "Elle naît de l'AMS et chemine dans le mésocôlon transverse.");
  v(true, 'rap', "En arrière, le côlon ascendant répond par le fascia de Toldt droit au muscle iliaque, au carré des lombes, au transverse et, en haut, au rein droit.", "Il répond médialement à l'uretère droit et aux vaisseaux gonadiques droits.");
  v(false, 'num', "L'angle colique gauche est plus bas et plus superficiel que l'angle colique droit.", "Il est plus haut et plus profond, fixé par le ligament phrénico-colique.");
  v(true, 'clin', "L'appendice, dont la base est à la convergence des ténias, est le plus souvent rétro-cæcal ; sa vascularisation dépend de l'artère appendiculaire, branche de l'iléo-colique.", "Le point de McBurney projette sa base.");
  v(false, 'def', "Les ténias, les haustrations et les appendices omentaux sont présents sur tout le tube digestif, du duodénum au rectum.", "Ils sont propres au côlon ; ils disparaissent au rectum et n'existent pas sur le grêle.");
  v(true, 'nerf', "Le parasympathique du côlon est assuré par les nerfs vagues jusqu'aux deux tiers droits du transverse environ, puis par les nerfs splanchniques pelviens.", "Limite qui correspond à la limite AMS / AMI.");
  v(false, 'perit', "Le côlon sigmoïde est fixe car accolé par le fascia de Toldt gauche, ce qui exclut tout volvulus.", "Il est mobile (mésocôlon sigmoïde), d'où le risque de volvulus.");
  v(true, 'rap', "La racine du mésocôlon sigmoïde croise les vaisseaux iliaques communs gauches et l'uretère gauche, repérable au sommet du récessus intersigmoïdien.", "Repère chirurgical de l'uretère gauche.");

  /* ---------------- Rectum et canal anal (13) ---------------- */
  v = add('rectum', SY('Rectum et canal anal'));
  v(true, 'perit', "Le tiers supérieur du rectum est péritonisé en avant et sur les côtés, le tiers moyen seulement en avant, et le tiers inférieur est sous-péritonéal.", "La réflexion péritonéale forme le cul-de-sac recto-vésical ou recto-utérin.");
  v(false, 'perit', "Le tiers inférieur du rectum est entièrement recouvert de péritoine, alors que le tiers supérieur est sous-péritonéal.", "C'est l'inverse.");
  v(true, 'vasc', "Le rectum reçoit l'artère rectale supérieure (AMI), les rectales moyennes (iliaques internes) et les rectales inférieures (pudendales internes).", "Les veines correspondantes forment une anastomose porto-cave.");
  v(false, 'vasc', "La veine rectale supérieure se jette dans la veine iliaque interne, et les veines rectales inférieures dans la veine mésentérique inférieure.", "C'est l'inverse : supérieure → VMI (porte) ; moyennes et inférieures → iliaques internes (cave).");
  v(true, 'def', "Au-dessus de la ligne pectinée, le canal anal est d'origine endodermique, vascularisé par la rectale supérieure et peu sensible ; au-dessous, il est ectodermique et innervé par le nerf rectal inférieur.", "La ligne pectinée est une frontière majeure.");
  v(false, 'lymph', "Sous la ligne pectinée, la lymphe du canal anal gagne les nœuds mésentériques inférieurs, et au-dessus les nœuds inguinaux superficiels.", "C'est l'inverse : sous la ligne pectinée vers les inguinaux superficiels, au-dessus vers les iliaques internes et mésentériques inférieurs.");
  v(true, 'rap', "Chez l'homme, le rectum sous-péritonéal répond en avant à la vessie, aux vésicules séminales, aux ampoules déférentielles et à la prostate, par le fascia recto-prostatique.", "Base du toucher rectal.");
  v(false, 'rap', "Chez la femme, le rectum sous-péritonéal répond en avant directement à la vessie.", "Il répond au vagin (septum recto-vaginal) ; la vessie est en avant du vagin.");
  v(true, 'def', "Le sphincter interne de l'anus est un muscle lisse prolongeant la musculeuse circulaire, le sphincter externe un muscle strié innervé par le nerf rectal inférieur.", "Le pubo-rectal complète le dispositif de continence.");
  v(false, 'def', "Le muscle pubo-rectal appartient au sphincter interne de l'anus et est innervé par le système nerveux autonome.", "Il appartient au muscle élévateur de l'anus, strié, innervé par des branches de S4 et du pudendal.");
  v(true, 'num', "Le rectum fait suite au côlon sigmoïde en regard de S3, mesure 12 à 15 cm et se termine à la jonction ano-rectale, au niveau du diaphragme pelvien.", "Il présente une courbure sacrale puis périnéale.");
  v(false, 'def', "Le pli transverse moyen du rectum, le plus constant, est situé à gauche, au-dessus de la réflexion péritonéale.", "Il est situé à droite, en regard de la réflexion péritonéale ; les deux autres plis sont à gauche.");
  v(true, 'clin', "Les hémorroïdes internes, situées au-dessus de la ligne pectinée, sont peu douloureuses, alors qu'une thrombose hémorroïdaire externe est très douloureuse.", "Différence d'innervation autonome / somatique.");

  ANAT.register('abdomen', { vf: out });
})();
