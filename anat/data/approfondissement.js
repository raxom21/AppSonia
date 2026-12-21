/* Approfondissement des points théoriques les plus récurrents (cours + annales).
   Les items portent rec:true : ils alimentent le filtre « Points récurrents » de l'entraînement, avec les annales. */
(function () {
  const ST = p => `Syllabus « Anatomie du thorax », p. ${p}`;
  const SA = p => `Syllabus « L'abdomen », p. ${p}`;
  const DP = s => `Diaporama Parois abdominales et diaphragme : ${s}`;
  const DV = s => `Diaporama Pelvis : ${s}`;
  const v = (id, ch, a, trap, src, s, exp) => ({ id, ch, a, trap, src, s, rec: true, exp: `<p><b>${a ? 'Vrai' : 'Faux'}.</b> ${exp}</p>` });
  const g = (item, detail) => ({ item, detail });

  /* ===================== THORAX ===================== */
  const thoraxVF = [
    // Coronaires et territoires (12 items d'annales pour 15 V/F : on renforce)
    v('rt01','coronaires',true,'vasc',ST(78),"L'artère coronaire droite naît du sinus aortique droit et chemine dans la partie droite du sillon coronaire jusqu'à la face diaphragmatique.","Elle passe d'abord derrière le tronc pulmonaire, puis entre lui et l'auricule droite, avant de suivre le sillon coronaire droit."),
    v('rt02','coronaires',false,'vasc',ST(79),"L'artère circonflexe est une branche de l'artère coronaire droite.","La circonflexe est, avec l'interventriculaire antérieure, une des deux branches de division de la coronaire <b>gauche</b>."),
    v('rt03','coronaires',true,'vasc',ST(79),"L'artère marginale gauche est une collatérale de l'artère circonflexe.","La circonflexe donne l'artère marginale (du bord gauche), parfois une branche sinu-atriale et plus rarement une branche du nœud AV."),
    v('rt04','coronaires',false,'vasc',ST(79),"L'artère interventriculaire antérieure vascularise le tiers postérieur du septum interventriculaire.","Elle vascularise la partie <b>antérieure</b> (deux tiers) du septum ; le tiers postérieur dépend de l'interventriculaire postérieure (coronaire droite)."),
    v('rt05','coronaires',true,'vasc',ST(79),"Les artères interventriculaires antérieure et postérieure s'anastomosent au niveau de l'apex.","L'IVA contourne l'apex et rejoint l'IVP dans le sillon interventriculaire postérieur."),
    v('rt06','coronaires',false,'vasc',ST(79),"L'artère du nœud sinu-atrial naît classiquement de la circonflexe.","Classiquement, elle naît près de l'origine de la coronaire <b>droite</b>, monte, contourne l'ostium de la VCS et pénètre dans le nœud."),
    v('rt07','coronaires',true,'vasc',ST(79),"Classiquement, le faisceau de His et ses branches sont vascularisés par l'artère interventriculaire antérieure.","L'IVA irrigue les deux tiers antérieurs du septum, qui contient le His et ses branches (d'où les blocs de branche dans l'infarctus antérieur)."),
    // Sinus coronaire et veines
    v('rt08','coronaires',true,'vasc',ST(80),"Le sinus coronaire chemine dans la partie postérieure du sillon coronaire, entre atrium gauche et ventricule gauche.","Il se termine dans l'atrium droit entre l'ostium de la VCI (à droite) et l'orifice tricuspide (en avant)."),
    v('rt09','coronaires',false,'vasc',ST(80),"La petite veine cardiaque se jette directement dans l'atrium droit.","Elle suit la coronaire droite dans le sillon coronaire et se jette dans le <b>sinus coronaire</b>. Les veines cardiaques <b>antérieures</b> se jettent directement dans l'atrium droit."),
    v('rt10','coronaires',true,'vasc',ST(80),"La grande veine cardiaque accompagne l'artère interventriculaire antérieure puis l'artère circonflexe.","Elle monte dans le sillon interventriculaire antérieur puis suit le sillon coronaire vers la gauche."),
    v('rt11','coronaires',false,'vasc',ST(80),"Les veines minimes (de Thébésius) se jettent dans le sinus coronaire.","Elles se terminent <b>directement</b> dans les cavités, surtout l'atrium droit."),
    // Auscultation (thème posé à l'examen 2024)
    v('rt12','coronaires',true,'num',ST(82),"Le foyer aortique se trouve au niveau de la 2e articulation chondro-sternale droite.","Retenir : aortique 2e droite, pulmonaire 2e espace gauche, tricuspide 5e chondro-sternale droite, mitral 5e espace gauche (apex)."),
    v('rt13','coronaires',false,'num',ST(82),"Le foyer mitral se trouve au niveau de la 2e articulation chondro-sternale gauche.","Le foyer mitral est dans le 5e espace intercostal gauche, en dedans de la ligne médio-claviculaire (point de l'apex)."),
    v('rt14','coronaires',true,'num',ST(82),"Le foyer tricuspide se trouve au niveau de la 5e articulation chondro-sternale droite.","Le flux tricuspide s'approche de la paroi au bas du sternum, à droite."),
    v('rt15','coronaires',false,'num',ST(81),"Le battement de l'apex se perçoit dans le 3e espace intercostal gauche.","Il se perçoit dans le <b>5e</b> espace intercostal gauche, juste en dedans de la ligne médio-claviculaire."),
    // Cavités et valves (thème n°1 aux examens)
    v('rt16','coeur',true,'def',ST(71),"La valve aortique ne possède ni cordages tendineux ni muscles papillaires.","Les valves artérielles sont faites de trois valvules semi-lunaires ; seules les valves atrio-ventriculaires ont un appareil sous-valvulaire."),
    v('rt17','coeur',false,'lr',ST(72),"La valve pulmonaire comprend deux valvules antérieures et une postérieure.","Pulmonaire : <b>une antérieure</b> et deux postérieures (droite, gauche). C'est l'aortique qui a deux antérieures et une postérieure."),
    v('rt18','coeur',true,'def',ST(72),"Dans le ventricule droit, chaque muscle papillaire envoie des cordages à deux cuspides.","Exemple : le pilier postérieur donne des cordages aux cuspides postérieure et septale."),
    v('rt19','coeur',false,'def',ST(71),"La cuspide postérieure de la valve mitrale est aussi appelée cuspide aortique.","La cuspide <b>antérieure</b> est dite aortique (insérée sur la paroi postérieure de l'orifice aortique) ; la postérieure est dite ventriculaire."),
    v('rt20','coeur',true,'def',ST(73),"La valvule d'Eustachi borde en avant l'ostium de la veine cave inférieure.","Chez le fœtus, elle dirige le sang de la VCI vers le foramen ovale ; sans rôle chez l'adulte."),
    v('rt21','coeur',false,'def',ST(73),"La crête terminale sépare l'atrium droit du ventricule droit.","Elle sépare, dans l'atrium droit, la paroi propre (muscles pectinés) du sinus des veines caves (paroi lisse). Le sillon coronaire sépare atriums et ventricules."),
    v('rt22','coeur',true,'def',ST(72),"La crête supraventriculaire sépare la chambre d'entrée du cône artériel dans le ventricule droit.","Le cône artériel (infundibulum) a des parois lisses et conduit au tronc pulmonaire."),
    v('rt23','coeur',false,'def',ST(74),"Les muscles pectinés tapissent toute la paroi de l'atrium gauche.","Dans l'atrium gauche, ils sont confinés à l'<b>auricule</b> gauche."),
    // Phréniques / vagues
    v('rt24','vaisseaux',true,'rap',ST(63),"Le nerf phrénique droit descend contre la face droite de la veine cave supérieure, puis du péricarde de l'atrium droit.","Il est séparé de la VCS par la plèvre médiastinale seulement et passe en avant de la racine du poumon droit."),
    v('rt25','vaisseaux',false,'rap',ST(62),"Le nerf vague gauche passe en avant de la racine du poumon gauche.","Les vagues passent <b>en arrière</b> des racines pulmonaires ; seuls les phréniques passent en avant."),
    v('rt26','vaisseaux',true,'rap',ST('62-63'),"Sur la face gauche de l'arc aortique, la veine intercostale supérieure gauche passe entre le nerf phrénique gauche (en avant) et le nerf vague gauche (en arrière).","Repère classique de la face gauche de la crosse."),
    v('rt27','vaisseaux',false,'nerf',ST(62),"Les nerfs phréniques sont des nerfs exclusivement moteurs.","Environ un tiers de leurs fibres sont <b>sensitives</b> (diaphragme, péricarde, plèvres)."),
    // Bronches / lobes (thème n°2)
    v('rt28','poumons',true,'lr',ST(44),"La bronche lobaire moyenne naît de la bronche principale droite environ 3 cm sous la bronche lobaire supérieure.","Elle se divise en segmentaires latérale (4) et médiale (5)."),
    v('rt29','poumons',false,'lr',ST(44),"Le poumon gauche possède une bronche lobaire moyenne.","Il n'a que deux lobes ; le tronc lingulaire (bronche lingulaire) en est l'homologue."),
    v('rt30','poumons',true,'def',ST(44),"Les cloisons intersegmentaires permettent la résection chirurgicale d'un segment isolé.","Elles confinent aussi l'infection ou la tumeur à un segment."),
    v('rt31','poumons',false,'rap',ST(42),"À leur origine, les bronches principales sont situées en avant de la bifurcation du tronc pulmonaire.","Elles sont un peu au-dessus et <b>en arrière</b> de la bifurcation de l'artère pulmonaire, l'espace entre les deux contenant les nœuds trachéo-bronchiques inférieurs."),
    // Gros vaisseaux
    v('rt32','vaisseaux',true,'rap',ST(60),"L'arc aortique monte en avant de l'artère pulmonaire droite et de la bifurcation trachéale.","Il atteint son sommet sur le côté gauche de la trachée et de l'œsophage, au-dessus de la racine du poumon gauche."),
    v('rt33','vaisseaux',false,'vasc',ST(60),"L'artère subclavière gauche donne plusieurs branches dans le médiastin.","Elle ne donne <b>aucune</b> branche dans le médiastin ; elle sort du thorax derrière l'articulation sterno-claviculaire gauche."),
    v('rt34','vaisseaux',true,'rap',ST(60),"L'artère carotide commune gauche monte d'abord en avant puis à gauche de la trachée.","Elle naît un peu plus en arrière et à gauche que le tronc brachio-céphalique."),
    // Péricarde
    v('rt35','pericarde',true,'def',ST(82),"La lame viscérale du péricarde séreux est aussi appelée épicarde.","Elle tapisse le cœur ; elle se continue avec la lame pariétale au niveau des lignes de réflexion autour des gros vaisseaux."),
    v('rt36','pericarde',false,'def',ST(83),"Le sinus oblique du péricarde se situe entre l'aorte et la veine cave supérieure.","Le sinus oblique (Haller) est <b>derrière l'atrium gauche</b>, entre les veines pulmonaires. Le passage entre pédicule artériel et VCS est le sinus transverse."),
    // Azygos
    v('rt37','medpost',true,'vasc',ST(89),"La veine azygos monte sur le flanc droit des huit dernières vertèbres thoraciques.","Sa crosse enjambe d'arrière en avant la racine du poumon droit et se jette dans la face postérieure de la VCS."),
    v('rt38','medpost',false,'vasc',ST(90),"La veine intercostale supérieure gauche se jette dans la veine azygos.","Elle draine les trois premiers espaces gauches et se jette dans la <b>veine brachio-céphalique gauche</b>."),
    // Plèvres
    v('rt39','plevre',true,'def',ST(49),"La plèvre diaphragmatique ne recouvre pas le centre tendineux, en rapport avec le péricarde.","Elle est fixée au diaphragme par le fascia phrénico-pleural."),
    v('rt40','plevre',false,'clin',ST(48),"Un hémothorax correspond à de l'air dans la cavité pleurale.","Hémothorax : sang ; pneumothorax : air ; épanchement (hydrothorax) : liquide.")
  ];

  /* ===================== ABDOMEN ===================== */
  const abdVF = [
    // Tronc cœliaque (19 annales, 0 question ouverte)
    v('ra01','vaisseaux',true,'vasc',SA(47),"Le tronc cœliaque naît de la face ventrale de l'aorte juste sous l'hiatus aortique, entre les piliers du diaphragme, et se divise après environ 1 cm.","Ses trois branches : gastrique gauche, hépatique commune, splénique."),
    v('ra02','vaisseaux',false,'vasc',SA(47),"L'artère gastrique droite est une branche directe du tronc cœliaque.","Elle naît de l'artère hépatique <b>propre</b> (ou commune). C'est la gastrique <b>gauche</b> qui naît du tronc cœliaque."),
    v('ra03','vaisseaux',true,'vasc',SA(47),"L'artère gastrique gauche monte dans le pli gastro-pancréatique gauche jusqu'au cardia puis descend le long de la petite courbure.","Elle donne aussi des rameaux œsophagiens."),
    v('ra04','vaisseaux',false,'vasc',SA(86),"L'artère hépatique propre donne l'artère gastroduodénale.","C'est l'hépatique <b>commune</b> qui donne la gastroduodénale (et souvent la gastrique droite) avant de devenir hépatique propre."),
    v('ra05','vaisseaux',true,'vasc',SA(104),"L'artère splénique longe le bord supérieur du pancréas et donne les vaisseaux courts et la gastro-épiploïque gauche.","Elle donne aussi de nombreuses branches pancréatiques."),
    v('ra06','vaisseaux',false,'vasc',SA(53),"Les artères pancréatico-duodénales inférieures naissent de l'artère gastroduodénale.","Elles naissent de l'<b>AMS</b> ; les supérieures naissent de la gastroduodénale."),
    // Veine rénale gauche / gonadiques
    v('ra07','vaisseaux',true,'lr',SA(111),"La veine rénale gauche est plus longue que la droite.","La VCI étant à droite, la gauche doit croiser la face antérieure de l'aorte."),
    v('ra08','vaisseaux',false,'lr',SA(137),"La veine surrénale droite se jette dans la veine rénale droite.","À droite, la veine surrénale se jette directement dans la <b>VCI</b>. À gauche, surrénale, gonadique et phrénique inférieure gauches rejoignent la veine rénale gauche."),
    v('ra09','vaisseaux',true,'vasc',SA(135),"Les artères gonadiques naissent de l'aorte abdominale au niveau de L2.","Les deux, droite et gauche ; seules les veines sont asymétriques."),
    v('ra10','rein',false,'rap',SA(110),"L'artère rénale gauche passe en avant de la veine rénale gauche.","L'artère est <b>derrière</b> la veine ; au pédicule : veine en avant, artère, bassinet en arrière."),
    // Foie (23 annales)
    v('ra11','foie',true,'def',SA(83),"Le ligament veineux est le vestige du canal d'Arantius, qui reliait la veine ombilicale à la veine cave inférieure.","Il occupe la portion dorsale du sillon longitudinal gauche."),
    v('ra12','foie',false,'def',SA(83),"Le ligament rond du foie est le vestige de l'artère ombilicale.","Il est le vestige de la <b>veine</b> ombilicale ; les artères ombilicales deviennent les ligaments ombilicaux médiaux."),
    v('ra13','foie',true,'perit',SA(85),"Le petit omentum s'insère sur les lèvres du hile du foie et au fond de la fissure du ligament veineux.","Il encadre ainsi le lobe caudé, logé dans la bourse omentale."),
    v('ra14','foie',false,'perit',SA(84),"Le feuillet supérieur du ligament coronaire se continue avec le petit omentum.","Le feuillet supérieur se continue avec le <b>ligament falciforme</b> ; c'est le feuillet inférieur qui se continue avec le petit omentum."),
    v('ra15','foie',true,'def',SA(89),"Le segment IV du foie correspond au lobe carré et appartient au foie gauche fonctionnel.","Il est limité à droite par la scissure portale principale."),
    v('ra16','foie',false,'rap',SA(83),"Le lobe caudé forme la limite inférieure du foramen épiploïque.","Il en forme la limite <b>supérieure</b> ; la limite inférieure est la 1re portion du duodénum."),
    v('ra17','foie',true,'vasc',SA(86),"Au hile, la branche droite de l'artère hépatique croise la face antérieure de la veine porte et la face postérieure du cholédoque.","Elle donne ensuite l'artère cystique."),
    // Winslow / bourse omentale
    v('ra18','peritoine',true,'perit',SA(34),"Le vestibule de la bourse omentale est séparé de la bourse proprement dite par les plis gastro-pancréatiques.","Plis soulevés par la gastrique gauche (en haut) et l'hépatique commune (en bas)."),
    v('ra19','peritoine',false,'perit',SA(31),"La bourse omentale est limitée à droite par la rate.","Elle est limitée à <b>gauche</b> par la rate ; à droite, elle s'ouvre par le foramen épiploïque."),
    // Duodénum
    v('ra20','duodenum',true,'rap',SA(51),"Le bord médial de D2 est en rapport avec la tête du pancréas et les conduits cholédoque et pancréatique.","Son bord latéral répond au foie en haut et au côlon ascendant (angle droit) en bas."),
    v('ra21','duodenum',false,'rap',SA(52),"La face antérieure de D4 est en rapport direct avec la paroi abdominale antérieure.","Elle répond, de bas en haut, aux anses grêles et au mésentère, au mésocôlon transverse et à l'estomac."),
    // Côlon
    v('ra22','colon',true,'rap',SA(64),"L'angle colique gauche est plus haut, plus aigu et moins mobile que l'angle droit.","Il est en contact avec la rate et repose sur le ligament phrénico-colique gauche."),
    v('ra23','colon',false,'vasc',SA(68),"L'artère colique gauche naît de l'artère mésentérique supérieure.","Elle naît de l'<b>AMI</b>, à 2-3 cm de son origine, et se divise en branches transverse et descendante."),
    // Rectum
    v('ra24','rectum',true,'vasc',SA(77),"Si l'artère mésentérique inférieure est ligaturée, les artères rectales moyennes et inférieures peuvent assurer la vascularisation de tout le rectum.","Grâce aux anastomoses étendues dans la paroi."),
    v('ra25','rectum',false,'vasc',SA(78),"La veine rectale inférieure rejoint le système porte.","Elle rejoint la veine honteuse interne puis l'iliaque interne (système cave). Seule la rectale supérieure rejoint le système porte (VMI)."),
    // Diaphragme (26 annales) + nouveau chapitre
    v('ra26','diaphragme',true,'def',DP('piliers, p. 98-99'),"Le pilier droit du diaphragme est le plus long (L1 à L3) ; le gauche, le plus court (L1 à L2).","Le ligament arqué médian relie les deux piliers et forme l'arcade du hiatus aortique."),
    v('ra27','diaphragme',false,'def',DP('orifices, p. 104'),"Les nerfs grand et petit splanchniques traversent le diaphragme par l'hiatus aortique.","Ils traversent les <b>piliers</b> ; le tronc sympathique passe sous le ligament arqué médial."),
    v('ra28','diaphragme',true,'def',DP('orifices, p. 104'),"Le tronc sympathique passe dans l'abdomen sous le ligament arqué médial.","Petits orifices : splanchniques à travers les piliers, tronc sympathique sous l'arcade du psoas."),
    v('ra29','diaphragme',false,'def',DP('insertions, p. 98'),"La portion costale du diaphragme s'insère sur la face interne des 3 dernières côtes.","Elle s'insère sur les <b>six</b> dernières côtes, en s'entrecroisant avec le transverse de l'abdomen."),
    v('ra30','diaphragme',true,'clin',DP('insertions, p. 98'),"La fente de Larrey (triangle sterno-costal) livre passage aux vaisseaux épigastriques supérieurs et peut être le siège de hernies.","Elle se situe entre les faisceaux sternaux et costaux."),
    // Paroi, hernies (nouveau chapitre)
    v('ra31','paroi',true,'clin',DP('hernies, p. 46'),"Les hernies de l'aine représentent environ 85 % des hernies de la paroi abdominale.","Deux pics de fréquence : période néonatale et après 50 ans."),
    v('ra32','paroi',true,'clin',DP('hernies, p. 48'),"La hernie crurale glisse sous le ligament inguinal (arcade crurale), par l'anneau fémoral.","Elle est plus fréquente chez la femme ; à distinguer de la hernie inguinale qui passe au-dessus du ligament."),
    v('ra33','paroi',false,'clin',DP('hernies, p. 48'),"La hernie « en pantalon » associe une hernie inguinale et une hernie crurale.","Elle associe une hernie <b>directe</b> et une hernie <b>indirecte</b>, de part et d'autre des vaisseaux épigastriques inférieurs."),
    v('ra34','paroi',true,'clin',DP('hernies, p. 56'),"L'étranglement herniaire est une constriction permanente du contenu du sac : c'est une urgence chirurgicale.","L'irréductibilité (adhérences, brides) expose à un risque élevé d'étranglement."),
    v('ra35','paroi',false,'clin',DP('hernies, p. 53'),"Une hernie inguinale non compliquée est typiquement irréductible et non impulsive à la toux.","Typiquement : tuméfaction <b>réductible</b> et <b>expansive à la toux</b>, indolore (douloureuse si petite)."),
    v('ra36','paroi',true,'clin',DP('hernies, p. 59'),"Le traitement chirurgical de la hernie inguinale comporte l'exploration et la suppression du sac, puis la réfection pariétale.","La réfection peut utiliser une prothèse (plaque)."),
    v('ra37','paroi',true,'def',DP('canal inguinal, p. 40'),"L'orifice inguinal profond est situé en dehors de l'orifice superficiel, avec l'artère épigastrique inférieure en dedans.","Le canal est oblique en bas, en avant et en dedans."),
    v('ra38','paroi',false,'def',DP('canal inguinal, p. 36'),"L'orifice inguinal superficiel est limité par le pilier interne en dehors et le pilier externe en dedans.","Pilier <b>externe en dehors</b>, pilier <b>interne en dedans</b>, pilier postérieur (ligament de Colles) et fibres arciformes en haut."),
    // Plexus lombaire (nouveau chapitre)
    v('ra39','diaphragme',true,'nerf',DP('plexus lombaire, p. 80'),"Le nerf ilio-inguinal (L1) accompagne le cordon spermatique ou le ligament rond dans le canal inguinal.","Il innerve la région proximo-médiale de la cuisse et le scrotum ou les grandes lèvres."),
    v('ra40','diaphragme',false,'nerf',DP('plexus lombaire, p. 80'),"Le nerf cutané latéral de la cuisse émerge du bord médial du psoas.","Il descend à la surface du muscle <b>iliaque</b> et passe sous le ligament inguinal près de l'EIAS. Bord médial du psoas : nerf obturateur."),
    v('ra41','diaphragme',true,'nerf',DP('plexus lombaire, p. 80'),"La branche fémorale du nerf génito-fémoral innerve la peau située sous le ligament inguinal.","Sa branche génitale accompagne le cordon spermatique ou le ligament rond."),
    v('ra42','diaphragme',true,'nerf',DP('plexus autonomes, p. 90'),"Le plexus intermésentérique, entre AMS et AMI, donne les plexus rénaux, gonadiques et urétériques.","Il se continue vers le bas par le plexus hypogastrique supérieur."),
    v('ra43','diaphragme',false,'nerf',DP('nerfs splanchniques, p. 84'),"Le nerf petit splanchnique se termine dans le ganglion cœliaque.","Il gagne le ganglion <b>aortico-rénal</b> ; c'est le grand splanchnique (T5-T9) qui gagne le ganglion cœliaque."),
    // Bassin osseux (sous-représenté)
    v('ra44','paroi',true,'def',SA(12),"Le détroit supérieur est formé par le promontoire, le bord antérieur des ailes du sacrum, les lignes arquées, les pectens et le bord supérieur du pubis.","Il sépare grand bassin et petit bassin."),
    v('ra45','paroi',false,'def',SA(12),"Le détroit inférieur est limité en arrière par le promontoire.","Il est limité en arrière par le <b>sommet du coccyx</b> et les ligaments sacro-tubéraux ; en avant, par le ligament arqué du pubis et les branches ischio-pubiennes."),
    v('ra46','paroi',true,'num',SA(13),"Le plan du détroit supérieur fait un angle d'environ 60° avec l'horizontale en position debout.","Celui du détroit inférieur, environ 10°."),
    v('ra47','paroi',true,'def',SA(13),"Chez la femme, la grande échancrure sciatique est large et le détroit supérieur ovalaire à grand axe transversal.","Chez l'homme, l'échancrure est étroite et le détroit supérieur en « cœur de carte à jouer »."),
    v('ra48','paroi',false,'def',SA(11),"Le ligament sacro-tubéral s'insère sur l'épine sciatique.","Il se termine sur la <b>tubérosité ischiatique</b> ; c'est le sacro-épineux qui s'insère sur l'épine sciatique."),
    v('ra49','paroi',true,'def',SA(12),"Dans la nutation, la base du sacrum se porte en avant et en bas, son sommet en arrière et en haut.","La contre-nutation est le mouvement inverse ; axe passant par S2."),
    v('ra50','paroi',false,'def',SA(9),"La symphyse pubienne est une articulation synoviale très mobile.","C'est une jointure <b>cartilagineuse</b> (disque interpubien), aux mouvements minimes sauf en fin de grossesse.")
  ];

  /* ===================== UROGÉNITAL ===================== */
  const uroVF = [
    // Utérus et ligaments (22 annales)
    v('ru01','uterus',true,'def',DV('organes génitaux féminins, coupe coronale'),"Le ligament large comprend le mésomètre (contre l'utérus), le mésosalpinx (sous la trompe) et le mésovarium (pour l'ovaire).","Il s'étend de la paroi pelvienne latérale aux bords latéraux de l'utérus."),
    v('ru02','uterus',false,'def',DV('utérus, moyens de fixité'),"Le ligament rond de l'utérus naît de la corne utérine en arrière de la trompe.","Il naît de l'angle de l'utérus <b>en avant et en dessous</b> de la trompe ; le ligament propre de l'ovaire naît en arrière."),
    v('ru03','uterus',true,'def',DV('utérus, moyens de fixité'),"Le ligament rond de l'utérus est l'homologue du gubernaculum testis.","Il traverse le canal inguinal et se termine dans les grandes lèvres."),
    v('ru04','uterus',false,'def',DV('utérus'),"Dans l'antéflexion, c'est l'axe du col qui forme un angle avec l'axe du vagin.","Antéflexion : angle entre axe du <b>corps</b> et axe du <b>col</b> ; antéversion : angle entre axe du col et axe du vagin."),
    v('ru05','uterus',true,'rap',DV('coupe sagittale cavité pelvienne de la femme'),"Le corps de l'utérus repose sur la face supérieure de la vessie, séparé d'elle par le cul-de-sac vésico-utérin.","Le cul-de-sac recto-utérin (Douglas), plus profond, le sépare du rectum en arrière."),
    v('ru06','uterus',true,'vasc',DV('vascularisation de l\'utérus'),"L'artère utérine s'anastomose avec l'artère ovarique dans le mésovarium et le mésosalpinx.","Double vascularisation des annexes : iliaque interne et aorte."),
    // Ovaires, trompes
    v('ru07','ovaire',true,'rap',DV('organes génitaux internes féminins'),"L'ovaire est situé dans la fosse ovarienne, limitée en arrière par l'uretère et les vaisseaux iliaques internes.","En avant, par l'insertion pelvienne du ligament large."),
    v('ru08','ovaire',false,'def',DV('trompe utérine'),"La partie la plus étroite de la trompe utérine est l'ampoule.","La plus étroite est l'<b>isthme</b> (et la partie interstitielle) ; l'ampoule est la plus large et la plus longue, siège de la fécondation."),
    v('ru09','ovaire',true,'def',DV('trompe utérine'),"L'infundibulum de la trompe porte des franges, dont la frange ovarique reliée à l'ovaire.","Il s'ouvre dans la cavité péritonéale par l'ostium abdominal."),
    // Douglas / péritoine pelvien (peu de questions)
    v('ru10','peritoine',true,'perit',DV('cavité pelvienne'),"Chez la femme, le fornix postérieur du vagin est séparé du cul-de-sac recto-utérin par la seule paroi vaginale et le péritoine.","D'où la possibilité de ponctionner le Douglas par voie vaginale."),
    v('ru11','peritoine',false,'perit',DV('vessie, rapports péritonéaux'),"Chez l'homme, le cul-de-sac le plus déclive est le cul-de-sac vésico-pubien.","C'est le cul-de-sac <b>recto-vésical</b> (Douglas)."),
    v('ru12','peritoine',true,'perit','Syllabus abdomen p. 71',"La réflexion du péritoine sur le rectum se situe 7 à 8 cm au-dessus de l'anus chez l'homme, environ 2 cm plus bas chez la femme.","Le bas rectum est sous-péritonéal."),
    // Uretère / croisements
    v('ru13','uretere',true,'cross','Syllabus abdomen p. 117',"Chez la femme, l'uretère passe dans le paramètre, sous l'artère utérine, à environ 1,5 cm du cul-de-sac vaginal latéral.","Il longe ensuite le cul-de-sac vaginal à environ 1 cm avant de gagner la vessie."),
    v('ru14','uretere',false,'cross','Syllabus abdomen p. 116',"Chez l'homme, l'uretère passe au-dessus du conduit déférent.","Il passe <b>sous</b> le déférent, puis entre la vessie et la vésicule séminale."),
    v('ru15','uretere',true,'rap','Syllabus abdomen p. 115',"L'uretère pelvien glisse le long de la paroi latérale du pelvis jusqu'à l'épine sciatique avant de se couder en avant et en dedans.","Il est en rapport avec les branches de l'artère iliaque interne."),
    // Prostate / urètre
    v('ru16','uretre',true,'def',DV('urètre masculin, configuration interne'),"Les conduits éjaculateurs s'ouvrent sur le colliculus séminal de part et d'autre de l'utricule prostatique.","Dans l'urètre prostatique, de chaque côté de la crête urétrale, les sinus prostatiques reçoivent les canalicules prostatiques."),
    v('ru17','prostate',false,'rap',DV('prostate'),"La prostate est en rapport inférieur avec la vessie.","La vessie est au-dessus (base de la prostate contre le col vésical) ; en bas, l'urètre membranacé et le sphincter externe."),
    v('ru18','prostate',true,'vasc',DV('vascularisation prostate'),"La prostate est vascularisée par des branches des artères vésicale inférieure et rectale moyenne.","Toutes deux issues du tronc antérieur de l'iliaque interne."),
    // Vessie
    v('ru19','vessie',true,'def',DV('vessie, configuration interne'),"Le trigone vésical est une zone lisse, peu extensible, située entre les deux ostiums urétéraux et l'ostium interne de l'urètre.","Le reste de la muqueuse forme des plis quand la vessie est vide."),
    v('ru20','vessie',false,'vasc',DV('artère iliaque interne'),"Les artères vésicales supérieures naissent de l'artère iliaque externe.","Elles naissent de la partie perméable de l'artère <b>ombilicale</b> (tronc antérieur de l'iliaque interne)."),
    // Vaisseaux iliaques (18 annales)
    v('ru21','vaisseaux',true,'rap','Syllabus abdomen p. 136',"Le carrefour veineux iliaque se situe à droite et en dessous du carrefour aortique, derrière l'artère iliaque commune droite.","La VCI naît en avant de L5."),
    v('ru22','vaisseaux',false,'vasc',DV('artère iliaque interne'),"L'artère obturatrice est une branche du tronc postérieur de l'iliaque interne.","Elle naît du tronc <b>antérieur</b>, longe la paroi latérale du pelvis et sort par le canal obturateur."),
    v('ru23','vaisseaux',true,'vasc',DV('artère iliaque interne'),"L'artère honteuse interne sort du pelvis par le grand foramen sciatique et y rentre par le petit foramen sciatique pour gagner le canal d'Alcock.","Elle vascularise le périnée et les organes génitaux externes."),
    // Périnée
    v('ru24','plancher',true,'nerf',DV('nerf honteux'),"Le nerf honteux donne le nerf rectal inférieur, le nerf périnéal et le nerf dorsal du pénis ou du clitoris.","Il est issu de S2-S4 et chemine dans le canal d'Alcock."),
    v('ru25','plancher',false,'def',DV('muscles du périnée'),"Le muscle bulbo-spongieux recouvre les piliers des corps caverneux.","Ce sont les <b>ischio-caverneux</b> qui recouvrent les piliers ; le bulbo-spongieux entoure le bulbe (du pénis ou du vestibule).")
  ];

  /* ===================== QUESTIONS OUVERTES / CAS (thèmes récurrents sans question ouverte) ===================== */
  const abdOpen = [
    { id: 'rao1', ch: 'vaisseaux', type: 'description', rec: true, src: SA('47, 53, 86, 104'),
      q: "Décrivez le <b>tronc cœliaque</b> : origine, branches et distribution de chacune.",
      grid: [g("Face ventrale de l'aorte, juste sous l'hiatus aortique (T12), entre les piliers"), g("Gastrique gauche : pli gastro-pancréatique, cardia, petite courbure (arc avec la gastrique droite), rameaux œsophagiens"), g("Hépatique commune : gastroduodénale et gastrique droite, puis hépatique propre dans le petit omentum"), g("Gastroduodénale : derrière D1, pancréatico-duodénales supérieures, gastro-épiploïque droite"), g("Hépatique propre : branches droite (artère cystique) et gauche"), g("Splénique : bord supérieur du pancréas, branches pancréatiques, vaisseaux courts, gastro-épiploïque gauche, branches spléniques au hile")] },
    { id: 'rao2', ch: 'paroi', type: 'description', rec: true, src: DP('hernies, p. 44-59'),
      q: "Décrivez les <b>hernies de l'aine</b> : définition, classification, clinique, diagnostics différentiels et complications.",
      grid: [g("Issue de viscère(s) dans un sac péritonéal par un collet, au niveau d'un point faible"), g("Directe : à travers le fascia transversalis, médiale aux vaisseaux épigastriques, acquise"), g("Indirecte : suit le cordon par l'orifice profond, latérale, congénitale"), g("Crurale : sous le ligament inguinal ; en pantalon : directe + indirecte"), g("Clinique : tuméfaction réductible, expansive à la toux"), g("Diagnostics différentiels : adénopathie, abcès, anévrisme fémoral, crosse de la saphène, varicocèle, hydrocèle"), g("Complications : irréductibilité, étranglement (urgence)")] },
    { id: 'rao3', ch: 'diaphragme', type: 'description', rec: true, src: DP('plexus lombaire, p. 79-80'),
      q: "Décrivez les <b>branches du plexus lombaire</b>, leur émergence par rapport au psoas et leur territoire.",
      grid: [g("Plexus formé par les branches ventrales L1-L4, dans le grand psoas"), g("Ilio-hypogastrique et ilio-inguinal (L1) : peau inguinale et suprapubienne, scrotum/grandes lèvres"), g("Génito-fémoral (L1-L2) : face antérieure du psoas, branches génitale et fémorale"), g("Cutané latéral de la cuisse (L2-L3) : sur l'iliaque, sous le ligament inguinal près de l'EIAS"), g("Obturateur (L2-L4) : bord médial du psoas, adducteurs"), g("Fémoral (L2-L4) : bord latéral du psoas, iliaque, quadriceps"), g("Tronc lombo-sacral (L4-L5) vers le plexus sacral")] },
    { id: 'rao4', ch: 'paroi', type: 'description', rec: true, src: SA('5-13'),
      q: "Décrivez le <b>bassin osseux</b> : détroits, grand et petit bassin, et différences entre bassins masculin et féminin.",
      grid: [g("Os coxaux, sacrum, coccyx ; symphyse pubienne et articulations sacro-iliaques"), g("Détroit supérieur : promontoire, ailes du sacrum, lignes arquées, pectens, bord supérieur du pubis"), g("Détroit inférieur : ligament arqué du pubis, branches ischio-pubiennes, ischions, ligaments sacro-tubéraux, coccyx"), g("Grand bassin (fosses iliaques) / petit bassin (viscères pelviens)"), g("Ligaments sacro-tubéral et sacro-épineux : foramens grand et petit sciatiques"), g("Femme : dimensions transversales, angle sous-pubien 90-100°, grande échancrure large, détroit ovalaire")] }
  ];
  const thxOpen = [
    { id: 'rto1', ch: 'coronaires', type: 'description', rec: true, src: ST(82),
      q: "Situez les <b>quatre foyers d'auscultation</b> et le contour du cœur sur la paroi thoracique.",
      grid: [g("Aortique : 2e articulation chondro-sternale droite"), g("Pulmonaire : 2e espace intercostal gauche, contre le sternum"), g("Tricuspide : 5e articulation chondro-sternale droite"), g("Mitral : 5e espace intercostal gauche, en dedans de la ligne médio-claviculaire (apex)"), g("Plan des valves : 3e chondro-sternale gauche à 6e chondro-sternale droite"), g("Contour : bord supérieur 2e cartilage gauche à 3e droit ; bord droit 3e à 6e cartilage droit")] }
  ];
  const uroOpen = [
    { id: 'ruo1', ch: 'peritoine', type: 'description', rec: true, src: DV('cavité pelvienne ; utérus'),
      q: "Décrivez le <b>péritoine pelvien</b> chez l'homme et chez la femme (culs-de-sac et replis).",
      grid: [g("Recouvre la face supérieure de la vessie et le haut rectum"), g("Homme : cul-de-sac recto-vésical (Douglas), point le plus déclive"), g("Femme : cul-de-sac vésico-utérin peu profond"), g("Femme : cul-de-sac recto-utérin (Douglas), au contact du fornix postérieur"), g("Ligament large : mésomètre, mésosalpinx, mésovarium"), g("Réflexion sur le rectum à 7-8 cm de l'anus (homme), plus bas chez la femme"), g("Fosses para-rectales latérales")] }
  ];

  /* ===================== FICHE : thèmes les plus fréquents ===================== */
  const recFiche = (titre, lignes) => ({ title: titre, html: `<p class="small muted">Nombre d'affirmations d'annales portant sur chaque thème (examens 2014, 2024, 2025 et interros). Travaillez ces thèmes en priorité avec le filtre « Points récurrents ».</p><table><tr><th>Thème</th><th>Annales</th></tr>${lignes.map(([t, n]) => `<tr><td>${t}</td><td>${n}</td></tr>`).join('')}</table>` });

  ANAT.register('thorax', { vf: thoraxVF, open: thxOpen, fiches: [recFiche('Thèmes les plus fréquents aux examens', [['Cavités et valves cardiaques', 37], ['Bronches, lobes et segments', 33], ['Nerfs phréniques et vagues (hile)', 18], ['Tissu cardionecteur et trigones', 14], ['Gros vaisseaux du médiastin', 14], ['Coronaires et territoires', 12], ['Azygos et conduit thoracique', 12], ['Sinus coronaire et veines du cœur', 10], ['Plèvres et pneumothorax', 8], ['Péricarde et sinus', 7], ['Nerfs récurrents', 6]])] });
  ANAT.register('abdomen', { vf: abdVF, open: abdOpen, fiches: [
    recFiche('Thèmes les plus fréquents aux examens', [['Diaphragme et orifices', 26], ['Paroi, canal inguinal, hernies', 25], ['Foie : lobes, sillons, ligaments', 23], ['Tronc cœliaque et branches', 19], ['Côlon et mésentériques', 16], ['Duodénum', 14], ['Veine rénale gauche et gonadiques', 12], ['Rectum et canal anal', 12], ['Rein, surrénale', 12], ['Veine porte et anastomoses', 8], ['Foramen de Winslow, bourse omentale', 8], ['Plexus lombaire et splanchniques', 8]]),
    { title: 'Hernies et diaphragme (nouveau chapitre)', html: `<h4>Hernies de l'aine</h4><ul><li>85 % des hernies ; pics néonatal et après 50 ans.</li><li>Directe (médiale aux épigastriques, acquise), indirecte (orifice profond, congénitale), crurale (sous le ligament inguinal), en pantalon (directe + indirecte).</li><li>Clinique : tuméfaction réductible, expansive à la toux. Complication : étranglement (urgence).</li><li>Orifice superficiel : pilier externe en dehors, interne en dedans, postérieur (Colles), fibres arciformes.</li></ul><h4>Diaphragme</h4><ul><li>Insertions : xiphoïde, 6 dernières côtes, piliers et ligaments arqués. Fente de Larrey.</li><li>Pilier droit L1-L3 (le plus long), gauche L1-L2 ; ligament arqué médian.</li><li>Grands orifices : VCI + phrénique droit (T8), œsophage + vagues + veine gastrique gauche (T10), aorte + conduit thoracique (T12).</li><li>Petits orifices : splanchniques à travers les piliers ; tronc sympathique sous le ligament arqué médial.</li></ul><h4>Plexus lombaire</h4><ul><li>Bord médial du psoas : obturateur. Bord latéral : fémoral, cutané latéral, ilio-inguinal, ilio-hypogastrique. Face antérieure : génito-fémoral.</li></ul>` }
  ] });
  ANAT.register('urogenital', { vf: uroVF, open: uroOpen, fiches: [recFiche('Thèmes les plus fréquents aux examens', [['Utérus et ligaments (large, rond)', 22], ['Vaisseaux iliaques', 18], ['Uretère pelvien, artère utérine, déférent', 16], ['Vessie', 15], ['Prostate, vésicules, urètre', 13], ['Périnée, honteux, ischio-anale', 12], ['Ovaires et trompes', 9], ['Douglas et péritoine pelvien', 4]])] });
})();
