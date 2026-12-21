/* Entraînement (niveau examen) · Abdomen, lot 2 : pancréas, rate, reins et surrénales, vaisseaux, diaphragme,
   plexus lombaire et système nerveux autonome (diaporama « Aorte, VCI, plexus nerveux »). */
(function () {
  const SY = c => `Syllabus « L'abdomen », chapitre ${c}`;
  const CH = p => `Diaporama « Aorte, VCI, plexus nerveux », p. ${p}`;
  const out = []; let n = 0;
  const add = (ch, src) => (a, trap, s, exp, src2) => out.push({ id: 'xva2' + String(++n).padStart(3, '0'), ch, a, trap, s, src: src2 || src,
    exp: `<p><b>${a ? 'Vrai' : 'Faux'}.</b> ${exp}</p>` });

  /* ---------------- Pancréas (23) ---------------- */
  let v = add('pancreas', SY('Pancréas'));
  v(true, 'rap', "La tête du pancréas, logée dans le cadre duodénal, répond en arrière à la VCI, aux veines rénales et au cholédoque, et se prolonge par le processus uncinatus derrière les vaisseaux mésentériques supérieurs.", "Le processus uncinatus est la seule partie du pancréas située derrière la VMS.");
  v(false, 'rap', "Le processus uncinatus passe en avant de l'AMS et de la VMS, entre elles et le côlon transverse.", "Il passe en arrière des vaisseaux mésentériques supérieurs.");
  v(true, 'rap', "Le col du pancréas est en avant de la naissance de la veine porte, formée derrière lui par la réunion de la veine splénique et de la VMS.", "Repère chirurgical majeur.");
  v(false, 'rap', "La veine porte naît en avant du col du pancréas, par la réunion de la veine splénique et de la VMI.", "Elle naît derrière le col, par la réunion de la veine splénique et de la VMS.");
  v(true, 'rap', "Le corps du pancréas croise l'aorte et l'origine de l'AMS en regard de L1-L2 ; il répond en avant à l'estomac par la bourse omentale.", "La veine splénique chemine à sa face postérieure.");
  v(false, 'rap', "La queue du pancréas est fixée par le fascia de Treitz contre le rein droit.", "La queue est mobile dans le ligament spléno-rénal et répond au rein gauche.");
  v(true, 'def', "Le conduit pancréatique principal s'unit au cholédoque dans l'ampoule hépato-pancréatique, ouverte à la papille majeure, alors que le conduit accessoire s'ouvre à la papille mineure.", "L'ampoule est entourée par le sphincter d'Oddi.");
  v(false, 'def', "Le conduit pancréatique accessoire rejoint le cholédoque pour former l'ampoule hépato-pancréatique.", "C'est le conduit principal (Wirsung) qui forme l'ampoule avec le cholédoque.");
  v(true, 'vasc', "La tête du pancréas est vascularisée par les arcades pancréatico-duodénales, le corps et la queue par des branches de l'artère splénique (pancréatique dorsale, grande pancréatique).", "D'où l'impossibilité d'enlever la tête sans le duodénum.");
  v(false, 'vasc', "Le corps et la queue du pancréas sont vascularisés par des branches de l'AMI.", "Ils dépendent de l'artère splénique (tronc cœliaque).");
  v(true, 'vasc', "L'artère splénique longe le bord supérieur du pancréas alors que la veine splénique chemine à sa face postérieure.", "L'artère est tortueuse.");
  v(false, 'vasc', "L'artère splénique chemine à la face postérieure du pancréas et la veine splénique sur son bord supérieur.", "C'est l'inverse.");
  v(true, 'perit', "Le pancréas est secondairement rétropéritonéal : seule sa face antérieure est péritonisée et seule sa queue reste mobile dans le ligament spléno-rénal.", "Il est accolé par le fascia de Treitz.");
  v(false, 'perit', "Le pancréas est un organe intrapéritonéal entièrement recouvert de péritoine, suspendu par le mésocôlon transverse.", "Il est rétropéritonéal ; seule sa face antérieure est péritonisée (la racine du mésocôlon transverse croise sa face antérieure).");
  v(true, 'lymph', "La lymphe du pancréas gagne les nœuds pancréatico-spléniques, pancréatico-duodénaux et pyloriques, puis les nœuds cœliaques et mésentériques supérieurs.", "Diffusion large des cancers du pancréas.");
  v(false, 'num', "Le pancréas se projette en regard de T10-T11, sous la coupole diaphragmatique gauche.", "Il se projette en regard de L1-L2.");
  v(true, 'clin', "Un cancer de la tête du pancréas peut se révéler par un ictère, par compression du cholédoque intra-pancréatique.", "Ictère souvent indolore avec grosse vésicule.");
  v(false, 'clin', "Un cancer de la queue du pancréas se révèle classiquement par un ictère précoce.", "C'est le cancer de la tête qui comprime le cholédoque ; celui de la queue est souvent découvert tardivement.");
  v(true, 'nerf', "Le pancréas est innervé par les plexus cœliaque et mésentérique supérieur, qui reçoivent des fibres vagales et des nerfs splanchniques ; la douleur pancréatique irradie dans le dos.", "Organe rétropéritonéal devant la colonne.");
  v(false, 'def', "Les îlots de Langerhans, endocrines, sont surtout concentrés dans la tête du pancréas.", "Ils sont plus nombreux dans la queue.");
  v(true, 'clin', "Un calcul biliaire bloqué dans l'ampoule hépato-pancréatique peut provoquer à la fois un ictère et une pancréatite aiguë.", "Obstacle commun aux deux voies.");
  v(false, 'rap', "En arrière du corps du pancréas, on trouve la VCI et le rein droit.", "En arrière du corps : aorte, AMS, veine splénique, rein et surrénale gauches ; la VCI est derrière la tête.");
  v(true, 'rap', "La tête du pancréas est encadrée par le duodénum, D1 en haut, D2 à droite et D3 en bas.", "D4 et l'angle duodéno-jéjunal sont à gauche du processus uncinatus.");

  /* ---------------- Rate (21) ---------------- */
  v = add('rate', SY('Rate'));
  v(true, 'rap', "La rate, intrapéritonéale, répond par sa face diaphragmatique au diaphragme et aux côtes 9 à 11, et par sa face viscérale à l'estomac, au rein gauche et à l'angle colique gauche.", "La queue du pancréas atteint son hile.");
  v(false, 'rap', "La face diaphragmatique de la rate porte les empreintes gastrique, rénale et colique.", "Ces empreintes sont sur la face viscérale.");
  v(true, 'perit', "Le ligament gastro-splénique contient les vaisseaux gastriques courts et gastro-omentaux gauches, le ligament spléno-rénal les vaisseaux spléniques et la queue du pancréas.", "Ce sont les deux moyens de fixité principaux.");
  v(false, 'perit', "Le ligament gastro-splénique contient les vaisseaux spléniques et la queue du pancréas.", "C'est le ligament spléno-rénal ; le gastro-splénique contient les gastriques courtes et gastro-omentales gauches.");
  v(true, 'vasc', "L'artère splénique, plus volumineuse branche du tronc cœliaque, donne des branches pancréatiques, les gastriques courtes et la gastro-omentale gauche avant de se diviser au hile.", "Ses branches terminales sont segmentaires.");
  v(false, 'vasc', "L'artère splénique naît de l'AMS et chemine au bord inférieur du pancréas.", "Elle naît du tronc cœliaque et chemine au bord supérieur du pancréas.");
  v(true, 'vasc', "La veine splénique, qui reçoit habituellement la VMI, rejoint la VMS derrière le col du pancréas pour former la veine porte.", "Elle chemine derrière le corps du pancréas.");
  v(false, 'vasc', "La veine splénique se jette dans la veine rénale gauche, comme la veine gonadique gauche.", "Elle rejoint la VMS pour former la veine porte.");
  v(true, 'clin', "Une rupture de rate après un traumatisme des côtes basses gauches provoque un hémopéritoine et peut donner une douleur projetée à l'épaule gauche.", "Irritation diaphragmatique (nerf phrénique C3-C5).");
  v(false, 'clin', "La douleur projetée d'une rupture splénique siège à l'épaule droite, par irritation du nerf vague.", "Elle siège à l'épaule gauche, par irritation du diaphragme (nerf phrénique).");
  v(true, 'def', "La rate pèse environ 150 g, son grand axe suit la 10e côte, et elle n'est normalement pas palpable.", "Une rate palpable est augmentée de volume.");
  v(false, 'clin', "Une splénomégalie se développe vers la fosse iliaque gauche en longeant la paroi postérieure, sous le rein gauche.", "Elle se développe vers le bas et l'avant, en direction de la fosse iliaque droite ; le ligament phrénico-colique la dévie.");
  v(true, 'def', "Le bord supérieur de la rate est crénelé, ce qui permet de reconnaître une splénomégalie à la palpation.", "Le bord inférieur est mousse.");
  v(false, 'def', "La rate se développe dans le mésogastre ventral, comme le foie.", "Elle se développe dans le mésogastre dorsal ; le foie dans le mésogastre ventral.");
  v(true, 'lymph', "La lymphe de la rate rejoint les nœuds spléniques du hile puis pancréatico-spléniques et cœliaques.", "Ils longent l'artère splénique.");
  v(false, 'perit', "La rate est rétropéritonéale, comme le rein gauche avec lequel elle est en contact.", "La rate est intrapéritonéale, entièrement recouverte de péritoine sauf au hile.");
  v(true, 'vasc', "Les branches segmentaires de l'artère splénique étant de type terminal, la ligature de l'une d'elles entraîne un infarctus segmentaire.", "Base des splénectomies partielles.");
  v(false, 'clin', "Après splénectomie, le risque d'infection grave par les bactéries encapsulées diminue.", "Il augmente (pneumocoque notamment) : vaccinations recommandées.");
  v(true, 'clin', "Des rates accessoires, présentes chez environ 10 % des sujets, siègent surtout près du hile ou dans les ligaments de la rate.", "À retirer lors d'une splénectomie pour maladie hématologique.");
  v(false, 'rap', "Le pôle inférieur de la rate repose sur le ligament hépato-duodénal.", "Il repose sur le ligament phrénico-colique.");
  v(true, 'rap', "Le hile de la rate reçoit la queue du pancréas, ce qui expose celle-ci lors d'une splénectomie.", "Risque de fistule pancréatique.");

  /* ---------------- Reins, uretères, surrénales (15) ---------------- */
  v = add('rein', SY('Rein'));
  v(true, 'rap', "Au hile rénal, la veine rénale est antérieure, l'artère rénale intermédiaire et le bassinet postérieur.", "Mnémotechnique VAB.");
  v(false, 'rap', "Les rapports postérieurs musculaires du rein sont le diaphragme, le psoas, le muscle iliaque et le grand dorsal.", "Ce sont le diaphragme, le psoas, le carré des lombes et le transverse de l'abdomen.");
  v(true, 'vasc', "L'artère rénale droite, plus longue, passe derrière la VCI, alors que la veine rénale gauche, plus longue, passe devant l'aorte sous l'origine de l'AMS.", "Asymétries classiques.");
  v(false, 'vasc', "La veine rénale droite reçoit la veine gonadique droite et la veine surrénale droite.", "À droite, ces veines se jettent directement dans la VCI ; c'est la veine rénale gauche qui reçoit la gonadique et la surrénale gauches.");
  v(true, 'def', "Le rein est entouré de la capsule fibreuse, de la graisse périrénale, du fascia rénal qui contient aussi la surrénale, puis de la graisse pararénale.", "La surrénale est séparée du rein par une cloison fasciale.");
  v(false, 'def', "La glande surrénale gauche est pyramidale et répond à la VCI, la droite semi-lunaire et répond à l'aorte.", "La droite est pyramidale et répond à la VCI ; la gauche est semi-lunaire et répond à l'aorte.");
  v(true, 'vasc', "Chaque surrénale reçoit une artère supérieure (phrénique inférieure), moyenne (aorte) et inférieure (rénale), mais n'a qu'une veine principale.", "La droite rejoint la VCI, la gauche la veine rénale gauche.");
  v(false, 'num', "Le rein droit est habituellement plus haut que le gauche, car le foie le soulève.", "Il est habituellement plus bas, refoulé par le foie.");
  v(true, 'clin', "Les calculs urinaires se bloquent préférentiellement à la jonction pyélo-urétérale, au croisement des vaisseaux iliaques et à la jonction urétéro-vésicale.", "Ce sont les trois rétrécissements de l'uretère.");
  v(false, 'cross', "L'uretère abdominal croise en arrière les vaisseaux gonadiques et en arrière les vaisseaux iliaques.", "Il passe en arrière des vaisseaux gonadiques mais en avant des vaisseaux iliaques.");
  v(true, 'rap', "Le rein droit répond en avant au foie, à D2 et à l'angle colique droit ; le rein gauche à l'estomac, à la rate, à la queue du pancréas, à l'angle colique gauche et au jéjunum.", "Par l'intermédiaire de la loge rénale.");
  v(false, 'vasc', "Les artères segmentaires du rein sont largement anastomosées entre elles, si bien que l'occlusion de l'une d'elles est sans conséquence.", "Elles sont terminales : l'occlusion d'une artère segmentaire entraîne un infarctus.");
  v(true, 'def', "La médulla rénale est formée de pyramides dont les papilles s'ouvrent dans les calices mineurs, séparées par les colonnes rénales corticales.", "Les calices mineurs forment les calices majeurs puis le bassinet.");
  v(false, 'nerf', "La médullosurrénale reçoit des fibres sympathiques post-ganglionnaires issues du ganglion cœliaque.", "Elle reçoit directement des fibres pré-ganglionnaires.");
  v(true, 'clin', "La colique néphrétique donne une douleur lombaire irradiant vers l'aine et les organes génitaux externes.", "Dermatomes T11 à L2.");

  /* ---------------- Vaisseaux (1) et diaphragme (1) ---------------- */
  v = add('vaisseaux', CH(1));
  v(false, 'vasc', "L'aorte abdominale donne, de haut en bas, les phréniques inférieures, l'AMS, le tronc cœliaque, les rénales et l'AMI.", "Ordre exact : phréniques inférieures, tronc cœliaque (T12), AMS (L1), rénales (L1-L2), gonadiques, AMI (L3).");
  v = add('diaphragme', SY('Diaphragme'));
  v(true, 'num', "Le foramen de la VCI (T8), dans le centre tendineux, s'élargit à l'inspiration, alors que le hiatus aortique (T12), rétro-crural, n'est pas comprimé par la contraction.", "Le hiatus œsophagien (T10), musculaire, se resserre à l'inspiration.");

  /* ---------------- Plexus lombaire et système nerveux autonome (30) ---------------- */
  v = add('plexus', CH(18));
  v(true, 'nerf', "Le plexus lombaire se forme dans le psoas à partir des rameaux antérieurs de L1 à L4 ; le nerf fémoral sort au bord latéral du muscle et le nerf obturateur à son bord médial.", "Le génito-fémoral perce sa face antérieure.");
  v(false, 'nerf', "Le nerf fémoral sort au bord médial du psoas et le nerf obturateur à son bord latéral.", "C'est l'inverse : fémoral latéral, obturateur médial.");
  v(true, 'nerf', "Le nerf ilio-hypogastrique (L1) donne un rameau latéral pour la peau supéro-latérale de la cuisse et un rameau médial pour la peau sus-pubienne.", "Il chemine dans la paroi abdominale.");
  v(false, 'nerf', "Le nerf ilio-inguinal (L4) accompagne l'artère fémorale et innerve le quadriceps.", "Il naît de L1, accompagne le cordon spermatique ou le ligament rond et est sensitif (cuisse proximo-médiale, scrotum ou grandes lèvres).");
  v(true, 'nerf', "Le nerf génito-fémoral (L1-L2) donne une branche génitale qui accompagne le cordon spermatique ou le ligament rond, et une branche fémorale pour la peau sous le ligament inguinal.", "La branche génitale innerve le crémaster.");
  v(false, 'nerf', "La branche génitale du nerf génito-fémoral innerve les muscles adducteurs.", "Elle innerve le crémaster et la peau du scrotum ou des grandes lèvres ; les adducteurs dépendent du nerf obturateur.");
  v(true, 'nerf', "Le nerf cutané latéral de la cuisse (L2-L3) descend sur le muscle iliaque, passe sous le ligament inguinal et innerve la peau antéro-latérale de la cuisse.", "Sa compression donne la méralgie paresthésique.");
  v(false, 'nerf', "Le nerf cutané latéral de la cuisse est un nerf moteur qui innerve le muscle tenseur du fascia lata et le quadriceps.", "C'est un nerf purement sensitif (peau antéro-latérale de la cuisse).");
  v(true, 'nerf', "Le nerf obturateur descend dans le petit bassin le long du bord médial du psoas et innerve les muscles adducteurs de la cuisse.", "Il passe par le canal obturateur.");
  v(false, 'nerf', "Le nerf fémoral innerve les adducteurs et le nerf obturateur les extenseurs du genou.", "C'est l'inverse : fémoral → iliaque, fléchisseurs de la cuisse, extenseurs du genou ; obturateur → adducteurs.");
  v(true, 'nerf', "Le nerf fémoral (L2-L4) innerve le muscle iliaque, les fléchisseurs de la cuisse et les extenseurs du genou.", "Il passe sous le ligament inguinal en dehors de l'artère fémorale.");
  v(false, 'nerf', "Les nerfs ilio-hypogastrique et ilio-inguinal naissent de L4, comme le tronc lombo-sacral.", "Ils naissent de L1 ; le tronc lombo-sacral est formé par L4-L5.");
  v(true, 'nerf', "Le nerf grand splanchnique naît des 5e à 9e ganglions thoraciques et rejoint le ganglion cœliaque ; le petit splanchnique naît des 10e-11e et rejoint le ganglion aortico-rénal.", "Le splanchnique imus naît du 12e.", CH(22));
  v(false, 'nerf', "Le nerf petit splanchnique naît des 5e à 9e ganglions thoraciques et rejoint le ganglion mésentérique inférieur.", "Il naît des 10e-11e ganglions et rejoint le ganglion aortico-rénal.", CH(22));
  v(true, 'nerf', "Les nerfs splanchniques thoraciques traversent le pilier homolatéral du diaphragme et leurs fibres pré-ganglionnaires font synapse dans les ganglions pré-aortiques.", "Ils relient les ganglions paravertébraux aux ganglions pré-aortiques.", CH(22));
  v(false, 'nerf', "Les nerfs splanchniques thoraciques traversent le diaphragme par le foramen de la VCI et font synapse dans la chaîne sympathique thoracique.", "Ils traversent les piliers et font synapse dans les ganglions pré-aortiques (ils traversent la chaîne sans synapse).", CH(22));
  v(true, 'nerf', "Le plexus cœliaque comprend deux ganglions et reçoit des fibres des nerfs vagues ainsi que des nerfs grand et petit splanchniques.", "Il entoure l'origine du tronc cœliaque.", CH(29));
  v(false, 'nerf', "Le plexus cœliaque ne reçoit aucune fibre parasympathique.", "Il reçoit des fibres des nerfs vagues (parasympathiques).", CH(29));
  v(true, 'nerf', "Le plexus mésentérique supérieur reçoit des fibres parasympathiques vagales et des fibres sympathiques des nerfs petit splanchnique et splanchnique imus, ainsi qu'un contingent du plexus cœliaque.", "Il innerve le territoire de l'AMS.", CH(29));
  v(false, 'nerf', "Le plexus mésentérique supérieur reçoit principalement ses fibres sympathiques des nerfs splanchniques pelviens.", "Les nerfs splanchniques pelviens sont parasympathiques et sacrés ; le plexus mésentérique supérieur reçoit le petit splanchnique et l'imus.", CH(29));
  v(true, 'nerf', "Le plexus intermésentérique, situé entre l'AMS et l'AMI, donne naissance aux plexus rénaux, gonadiques et urétériques.", "Il relie les plexus mésentériques supérieur et inférieur.", CH(29));
  v(false, 'nerf', "Le plexus mésentérique inférieur reçoit ses fibres sympathiques des nerfs grands splanchniques et ne communique pas avec le plexus intermésentérique.", "Il reçoit des fibres du plexus intermésentérique et des nerfs splanchniques lombaires.", CH(29));
  v(true, 'nerf', "Le plexus hypogastrique supérieur, en avant de la bifurcation aortique, prolonge le plexus mésentérique inférieur et donne les nerfs hypogastriques vers le plexus hypogastrique inférieur.", "Il fournit aussi des fibres urétériques et gonadiques.", CH(30));
  v(false, 'nerf', "Le plexus hypogastrique supérieur est situé de part et d'autre du rectum, dans le pelvis.", "Il est devant la bifurcation aortique ; c'est le plexus hypogastrique inférieur qui est pelvien, de part et d'autre du rectum.", CH(30));
  v(true, 'nerf', "Le plexus hypogastrique inférieur reçoit des fibres sympathiques par les nerfs hypogastriques et des fibres parasympathiques par les nerfs splanchniques pelviens (S2-S4).", "Il innerve les viscères pelviens.", CH(30));
  v(false, 'nerf', "Les nerfs splanchniques pelviens (S2-S4) apportent des fibres sympathiques au plexus hypogastrique inférieur.", "Ils apportent des fibres parasympathiques.", CH(30));
  v(true, 'nerf', "Les troncs sympathiques lombaires longent le bord médial du psoas sur les corps vertébraux, à droite en arrière de la VCI et à gauche le long de l'aorte.", "Ils donnent les nerfs splanchniques lombaires.", CH(19));
  v(false, 'nerf', "Le tronc lombo-sacral (L4-L5) relie le plexus lombaire au plexus brachial.", "Il relie le plexus lombaire au plexus sacral.");
  v(true, 'clin', "Une douleur viscérale gastrique est projetée à l'épigastre, une douleur de l'intestin grêle autour de l'ombilic et une douleur rénale de la région lombaire vers l'aine.", "Les afférences suivent les nerfs sympathiques vers les segments correspondants.", CH(19));
  v(false, 'clin', "Une compression du nerf cutané latéral de la cuisse sous le ligament inguinal entraîne une faiblesse de l'extension du genou.", "Ce nerf est sensitif : sa compression donne des paresthésies de la face antéro-latérale de la cuisse, sans déficit moteur.");

  ANAT.register('abdomen', { vf: out });
})();
