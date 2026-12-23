/* Prépa interro · Thorax : affirmations composées et pièges (2 ou 3 notions par phrase, un seul élément faux suffit).
   Niveau égal ou légèrement supérieur aux interros. 12 items par chapitre. */
(function () {
  const SY = c => `Syllabus « Anatomie du thorax », ${c}`;
  const out = []; let n = 0;
  const add = (ch, src) => (a, trap, s, exp) => out.push({ id: 'ict' + String(++n).padStart(3, '0'), ch, a, trap, s, src, scope: 'interro',
    exp: `<p><b>${a ? 'Vrai' : 'Faux'}.</b> ${exp}</p>` });

  let v = add('paroi', SY('paroi thoracique'));
  v(false, 'def', "Les côtes 8 à 10 sont des côtes flottantes, et les côtes 11 et 12 s'articulent avec le sternum par un cartilage commun.", "8 à 10 : fausses côtes (cartilage commun rejoignant celui de la 7e) ; 11 et 12 : flottantes, sans attache sternale.");
  v(false, 'vasc', "Dans le sillon costal, on trouve de haut en bas le nerf, l'artère puis la veine intercostale.", "De haut en bas : veine, artère, nerf (VAN).");
  v(true, 'clin', "Une ponction pleurale se fait au bord supérieur de la côte inférieure, pour éviter le paquet vasculo-nerveux logé dans le sillon costal.", "Le paquet longe le bord inférieur de la côte sus-jacente.");
  v(false, 'vasc', "L'artère thoracique interne naît de l'aorte thoracique, descend derrière les cartilages costaux et se termine en artères musculo-phrénique et épigastrique inférieure.", "Elle naît de la subclavière et se termine en musculo-phrénique et épigastrique supérieure.");
  v(false, 'def', "L'angle sternal (de Louis) correspond à la jonction manubrium-corps et à l'articulation de la 1re côte.", "Il correspond à la 2e côte ; repère du plan T4-T5.");
  v(false, 'vasc', "Les artères intercostales postérieures 1 à 11 naissent toutes de l'aorte thoracique.", "Les deux premières naissent de l'artère intercostale suprême (tronc costo-cervical) ; les suivantes de l'aorte.");
  v(true, 'def', "Les muscles intercostaux externes, dont les fibres vont en bas et en avant, sont surtout inspirateurs, et les intercostaux internes surtout expirateurs.", "Les intimes sont doublés par le paquet vasculo-nerveux.");
  v(false, 'nerf', "Les nerfs intercostaux sont les rameaux dorsaux des nerfs thoraciques et cheminent entre l'intercostal externe et l'intercostal interne.", "Ce sont les rameaux ventraux ; ils cheminent entre l'intercostal interne et l'intime.");
  v(false, 'vasc', "Les veines intercostales postérieures droites se jettent dans la veine hémi-azygos et les gauches dans la veine azygos.", "Droite → azygos ; gauche → hémi-azygos et hémi-azygos accessoire.");
  v(false, 'num', "Le processus xiphoïde se situe en regard de T6 et le mamelon chez l'homme en regard du 2e espace intercostal.", "Xiphoïde : T9 ; mamelon : 4e espace intercostal.");
  v(true, 'def', "La 1re côte, courte et aplatie, porte le tubercule du scalène antérieur entre le sillon de la veine subclavière en avant et celui de l'artère en arrière.", "Repère de la région de l'orifice supérieur du thorax.");
  v(false, 'clin', "Le syndrome du défilé thoraco-brachial s'explique par la compression du plexus cervical entre les scalènes antérieur et postérieur.", "Compression du plexus brachial et de l'artère subclavière, entre scalènes antérieur et moyen (ou côte cervicale).");

  v = add('sein', SY('les seins'));
  v(false, 'lymph', "La lymphe du sein se draine surtout vers les nœuds parasternaux, les quadrants médiaux étant drainés vers les nœuds axillaires.", "Environ 75 % vont aux nœuds axillaires ; les quadrants médiaux drainent en plus vers les parasternaux.");
  v(false, 'def', "La glande mammaire repose sur le grand dorsal et le dentelé postérieur, et est séparée du fascia par l'espace rétro-mammaire.", "Elle repose sur le grand pectoral et le dentelé antérieur.");
  v(true, 'def', "Les ligaments suspenseurs (de Cooper) relient la peau au fascia profond ; leur rétraction par une tumeur donne un aspect en peau d'orange ou une rétraction cutanée.", "Signe clinique classique.");
  v(false, 'vasc', "Le sein est vascularisé par l'artère thoracique interne, l'artère thoracique latérale et l'artère subclavière gauche uniquement.", "Thoracique interne, thoracique latérale, thoraco-acromiale et intercostales postérieures ; pas de limitation à gauche.");
  v(false, 'num', "Le sein s'étend de la 6e à la 10e côte, et le prolongement axillaire descend vers la hanche.", "Il s'étend de la 2e à la 6e côte ; le prolongement axillaire monte vers l'aisselle.");
  v(false, 'nerf', "L'innervation sensitive du sein vient des nerfs intercostaux 1 à 3, et le mamelon correspond au dermatome T7.", "Nerfs intercostaux 4 à 6 ; mamelon T4.");
  v(true, 'clin', "Un curage axillaire peut léser le nerf thoracique long, ce qui donne une scapula alata par paralysie du dentelé antérieur.", "Le nerf longe la paroi médiale de l'aisselle.");
  v(false, 'def', "La glande mammaire comprend 3 à 5 lobes dont les conduits lactifères se réunissent avant le mamelon en un seul conduit.", "15 à 20 lobes, chacun avec son conduit lactifère qui s'ouvre séparément au mamelon.");
  v(false, 'lymph', "Les nœuds axillaires apicaux reçoivent la lymphe directement de la peau du sein et se drainent dans la veine cave inférieure.", "Ils reçoivent la lymphe des autres groupes et rejoignent le tronc subclavier.");
  v(true, 'def', "La plupart du tissu glandulaire est dans le quadrant supéro-latéral, siège le plus fréquent des cancers.", "Prolongement axillaire inclus.");
  v(false, 'def', "L'aréole contient des glandes sudoripares uniquement, sans glandes sébacées ni muscle lisse.", "Elle contient des glandes sébacées (tubercules) et du muscle lisse (érection du mamelon).");
  v(false, 'clin', "Le sein est un organe exclusivement féminin : il n'existe pas de glande mammaire chez l'homme.", "L'homme a une glande rudimentaire ; un cancer du sein masculin existe.");

  v = add('poumons', SY('les poumons'));
  v(false, 'def', "Le poumon droit a deux lobes séparés par la fissure oblique, et le poumon gauche trois lobes avec une lingula.", "Droit : trois lobes (fissures oblique et horizontale) ; gauche : deux lobes, la lingula appartient au lobe supérieur.");
  v(false, 'rap', "Au hile du poumon droit, la bronche principale est en avant de l'artère pulmonaire et les veines pulmonaires sont les plus hautes.", "La bronche est postérieure ; les veines sont antérieures et inférieures.");
  v(true, 'def', "La bronche principale droite est plus courte, plus large et plus verticale que la gauche, d'où l'inhalation préférentielle des corps étrangers à droite.", "Lobe inférieur droit surtout.");
  v(false, 'vasc', "Les artères bronchiques naissent de l'artère pulmonaire et les veines bronchiques se drainent dans les veines pulmonaires.", "Artères bronchiques : aorte (droite souvent d'une intercostale) ; veines : azygos et hémi-azygos (une partie rejoint les veines pulmonaires).");
  v(false, 'rap', "La face médiale du poumon gauche porte l'empreinte de l'azygos et de la VCS, celle du poumon droit l'empreinte de l'arc aortique.", "C'est l'inverse.");
  v(false, 'def', "Le poumon droit compte 10 segments et le gauche 4 segments.", "Droit : 10 ; gauche : 8 à 10 selon les fusions.");
  v(true, 'num', "La fissure horizontale suit le 4e cartilage costal droit, et la fissure oblique va environ de T3 en arrière à la 6e côte en avant.", "Repères de projection.");
  v(false, 'nerf', "Le parasympathique (vague) entraîne une bronchodilatation, le sympathique une bronchoconstriction.", "C'est l'inverse.");
  v(false, 'lymph', "La lymphe pulmonaire gagne les nœuds axillaires puis les nœuds parasternaux.", "Elle gagne les nœuds intrapulmonaires, broncho-pulmonaires, trachéo-bronchiques puis broncho-médiastinaux.");
  v(false, 'num', "En inspiration calme, le bord inférieur du poumon atteint la 6e côte sur la ligne médio-axillaire et la 12e côte en arrière.", "6e côte sur la ligne médio-claviculaire, 8e sur la médio-axillaire, 10e en arrière.");
  v(true, 'rap', "L'incisure cardiaque du poumon gauche laisse le péricarde à découvert en avant, sous la lingula.", "Zone de matité cardiaque absolue.");
  v(false, 'clin', "Une tumeur de l'apex pulmonaire (Pancoast) peut comprimer le plexus brachial et la chaîne sympathique, donnant un syndrome de Claude Bernard-Horner avec mydriase.", "Le Claude Bernard-Horner donne un myosis (avec ptosis et énophtalmie).");

  v = add('plevre', SY('les plèvres'));
  v(false, 'nerf', "La plèvre pariétale est innervée par le système autonome et la plèvre viscérale par les nerfs intercostaux, d'où une douleur pleurale vive.", "C'est l'inverse : la plèvre pariétale (intercostaux, phrénique) est très sensible, la viscérale insensible.");
  v(false, 'def', "Le récessus costo-médiastinal est le plus déclive des récessus pleuraux, et on y ponctionne un épanchement.", "Le plus déclive est le récessus costo-diaphragmatique.");
  v(true, 'num', "En arrière, la limite inférieure de la plèvre pariétale atteint la 12e côte, environ deux espaces sous le bord inférieur du poumon.", "Récessus costo-diaphragmatique.");
  v(false, 'def', "Le ligament pulmonaire est un repli de plèvre viscérale situé au-dessus du hile, qui contient les artères bronchiques.", "Il prolonge vers le bas le manchon pleural du hile ; il ne contient pas les artères bronchiques.");
  v(false, 'num', "La coupole pleurale reste sous la clavicule et ne dépasse jamais le bord supérieur de la 1re côte.", "Elle dépasse la clavicule de 2 à 3 cm (cou) : risque de pneumothorax en ponction subclavière.");
  v(false, 'nerf', "La plèvre diaphragmatique centrale est innervée par les nerfs intercostaux, d'où une douleur projetée à la paroi abdominale.", "Partie centrale : phrénique, douleur projetée à l'épaule ; périphérie : intercostaux.");
  v(true, 'clin', "Le pneumothorax correspond à de l'air dans la cavité pleurale ; le poumon se rétracte car la pression intrapleurale négative disparaît.", "Pneumothorax compressif : urgence.");
  v(false, 'def', "La plèvre pariétale comprend les parties costale, médiastinale et diaphragmatique, et la cavité pleurale contient normalement 200 ml de liquide.", "Il faut ajouter la coupole (cervicale) ; la cavité contient seulement quelques millilitres.");
  v(false, 'num', "Sur la ligne médio-claviculaire, la plèvre pariétale descend jusqu'à la 6e côte comme le poumon.", "Elle descend jusqu'à la 8e côte (poumon : 6e).");
  v(false, 'def', "Les deux cavités pleurales communiquent entre elles en avant du péricarde.", "Elles sont indépendantes : un pneumothorax est unilatéral.");
  v(true, 'def', "La plèvre viscérale tapisse les fissures interlobaires, alors que la plèvre pariétale tapisse la face profonde de la paroi et le médiastin.", "Les deux se continuent au hile.");
  v(false, 'vasc', "La plèvre viscérale est vascularisée par les artères intercostales et la plèvre pariétale par les artères bronchiques.", "C'est l'inverse.");

  v = add('trachee', SY('médiastin supérieur, la trachée'));
  v(false, 'num', "La trachée commence en regard de C4 et se divise en regard de T8.", "Elle commence en C6 (cartilage cricoïde) et se divise en T4-T5 (angle sternal).");
  v(false, 'def', "Les anneaux cartilagineux de la trachée sont complets en arrière et ouverts en avant, où se trouve le muscle trachéal.", "Ils sont ouverts en arrière, fermés par le muscle trachéal, en contact avec l'œsophage.");
  v(true, 'rap', "La trachée répond en arrière à l'œsophage et, dans le sillon trachéo-œsophagien gauche, au nerf laryngé récurrent gauche.", "Le récurrent gauche contourne l'arc aortique.");
  v(false, 'rap', "L'arc aortique passe à droite de la trachée et l'azygos à gauche.", "C'est l'inverse : arc aortique à gauche, arc de l'azygos à droite.");
  v(false, 'def', "La carène est l'éperon cartilagineux de la bifurcation trachéale, et son angle se ferme lors d'une adénopathie sous-carinaire.", "Il s'élargit (adénopathie, dilatation de l'atrium gauche).");
  v(false, 'vasc', "La trachée thoracique est vascularisée par les artères thyroïdiennes supérieures et les artères pulmonaires.", "Thyroïdiennes inférieures et artères bronchiques.");
  v(true, 'rap', "Le tronc brachio-céphalique croise la face antérieure de la trachée, ainsi que la veine brachio-céphalique gauche en avant de lui.", "Rapports antérieurs dans le médiastin supérieur.");
  v(false, 'nerf', "Le nerf phrénique droit longe la face droite de la trachée, en arrière du hile.", "C'est le vague droit qui longe la trachée ; le phrénique passe en avant du hile.");
  v(false, 'num', "La trachée mesure environ 25 cm et comprend 6 à 8 anneaux.", "Environ 10 à 12 cm et 16 à 20 anneaux.");
  v(false, 'rap', "Dans le médiastin supérieur, l'ordre d'avant en arrière est : œsophage, trachée, thymus.", "Thymus, veines, artères, trachée, œsophage.");
  v(true, 'lymph', "Les nœuds trachéo-bronchiques inférieurs (sous-carinaires) drainent les deux poumons et sont en rapport avec l'œsophage et l'atrium gauche.", "Explorés par écho-endoscopie.");
  v(false, 'clin', "Une trachéotomie se fait au-dessus du cartilage thyroïde pour éviter l'isthme thyroïdien.", "Elle se fait sous le cricoïde ; l'isthme est en regard des 2e et 3e anneaux et doit être écarté ou sectionné.");

  v = add('oesophage', SY("l'œsophage"));
  v(false, 'num', "L'œsophage commence en regard de C4, mesure environ 40 cm et traverse le diaphragme en T12.", "Il commence en C6, mesure 16 à 18 cm selon le cours et traverse en T10.");
  v(false, 'rap', "Les rétrécissements de l'œsophage siègent au niveau du cricoïde, de l'arc aortique et de la bronche principale droite, et du hiatus.", "C'est la bronche principale gauche.");
  v(true, 'rap', "L'œsophage est en rapport en avant avec l'atrium gauche, ce qui permet l'échographie cardiaque trans-œsophagienne.", "Une dilatation de l'atrium gauche peut le comprimer.");
  v(false, 'vasc', "Les veines œsophagiennes thoraciques se drainent dans la veine cave inférieure et dans la veine porte.", "Thorax : azygos et hémi-azygos ; abdomen : gastrique gauche (porte).");
  v(false, 'nerf', "Les nerfs vagues forment le plexus œsophagien ; le vague droit devient le tronc vagal antérieur et le gauche le postérieur.", "C'est l'inverse : gauche → antérieur, droit → postérieur.");
  v(false, 'rap', "Dans le thorax inférieur, l'aorte descendante est à droite de l'œsophage puis passe en avant de lui.", "L'aorte est à gauche puis passe en arrière de l'œsophage.");
  v(true, 'def', "La musculeuse de l'œsophage est striée dans son tiers supérieur, mixte dans le tiers moyen et lisse dans le tiers inférieur.", "Couches circulaire interne et longitudinale externe.");
  v(false, 'vasc', "L'œsophage thoracique est vascularisé par les artères intercostales postérieures uniquement.", "Par des branches œsophagiennes de l'aorte et des artères bronchiques (thyroïdiennes inférieures en haut, gastrique gauche en bas).");
  v(false, 'def', "L'œsophage possède une séreuse sur toute sa longueur, comme l'estomac.", "Il est entouré d'une adventice ; seule sa courte portion abdominale est péritonisée.");
  v(false, 'rap', "Le conduit thoracique chemine à gauche de l'œsophage dès son entrée dans le thorax, puis passe à droite en T5.", "Il monte à droite de l'œsophage, derrière lui, puis passe à gauche vers T5.");
  v(true, 'clin', "Dans l'hypertension portale, les varices œsophagiennes se développent par l'anastomose entre veine gastrique gauche et veines œsophagiennes tributaires de l'azygos.", "Risque d'hémorragie massive.");
  v(false, 'lymph', "La lymphe de l'œsophage thoracique gagne exclusivement les nœuds cœliaques.", "Nœuds médiastinaux postérieurs et trachéo-bronchiques ; seule la partie inférieure gagne les nœuds gastriques et cœliaques.");

  v = add('vaisseaux', SY('le médiastin, les gros vaisseaux'));
  v(false, 'vasc', "L'arc aortique donne de droite à gauche le tronc brachio-céphalique, la carotide commune droite et la subclavière gauche.", "TBC, carotide commune gauche, subclavière gauche ; la carotide droite naît du TBC.");
  v(false, 'vasc', "La VCS est formée par la réunion des deux veines brachio-céphaliques derrière le 1er cartilage costal gauche et reçoit l'azygos.", "Derrière le 1er cartilage costal droit ; elle reçoit bien l'azygos.");
  v(true, 'nerf', "Le nerf laryngé récurrent gauche contourne l'arc aortique sous le ligament artériel, alors que le droit contourne l'artère subclavière droite.", "Une tumeur de la fenêtre aorto-pulmonaire peut donner une dysphonie.");
  v(false, 'nerf', "Les nerfs phréniques passent en arrière du hile pulmonaire et les nerfs vagues en avant.", "C'est l'inverse : phréniques en avant, vagues en arrière.");
  v(false, 'vasc', "La veine brachio-céphalique droite, plus longue que la gauche, croise obliquement le médiastin supérieur.", "C'est la gauche qui est plus longue et oblique.");
  v(false, 'def', "Le thymus est situé dans le médiastin postérieur et involue après la naissance.", "Médiastin antérieur et supérieur ; il involue à partir de la puberté.");
  v(true, 'vasc', "Le tronc pulmonaire naît du ventricule droit, se divise sous l'arc aortique, et l'artère pulmonaire droite passe sous l'arc et derrière l'aorte ascendante et la VCS.", "Le ligament artériel relie le tronc pulmonaire à l'arc.");
  v(false, 'nerf', "Le nerf phrénique est accompagné des vaisseaux thoraciques internes et innerve le cœur.", "Il est accompagné des vaisseaux péricardo-phréniques et innerve diaphragme, péricarde et plèvre.");
  v(false, 'num', "L'arc aortique commence et se termine en regard de T8.", "Il commence et se termine dans le plan de l'angle sternal (T4-T5).");
  v(false, 'def', "Le ligament artériel est le reliquat du conduit veineux d'Arantius.", "C'est le reliquat du conduit artériel (canal de Botal).");
  v(true, 'clin', "Une coarctation de l'aorte entraîne une circulation collatérale par les artères intercostales, responsable d'encoches costales.", "Pouls fémoraux faibles.");
  v(false, 'clin', "Un syndrome cave supérieur se traduit par un œdème des membres inférieurs.", "Œdème en pèlerine (face, cou, membres supérieurs), turgescence jugulaire.");

  v = add('coeur', SY('le cœur'));
  v(false, 'def', "L'atrium droit reçoit les quatre veines pulmonaires, et l'atrium gauche reçoit la VCS, la VCI et le sinus coronaire.", "C'est l'inverse.");
  v(false, 'def', "La valve atrio-ventriculaire droite est bicuspide et la gauche tricuspide.", "Droite : tricuspide ; gauche : mitrale (bicuspide).");
  v(true, 'def', "La trabécule septo-marginale du ventricule droit porte une partie de la branche droite du faisceau de His vers le muscle papillaire antérieur.", "Ancienne bandelette modératrice.");
  v(false, 'rap', "La face sterno-costale du cœur est formée surtout par le ventricule gauche et la base par l'atrium droit.", "Face sterno-costale : surtout ventricule droit ; base : surtout atrium gauche.");
  v(false, 'def', "La fosse ovale, située sur le septum interventriculaire, est le reliquat du foramen ovale.", "Elle est sur le septum interatrial.");
  v(false, 'def', "La paroi du ventricule droit est trois fois plus épaisse que celle du ventricule gauche.", "C'est le gauche qui est environ trois fois plus épais.");
  v(true, 'def', "Les muscles pectinés tapissent l'auricule et la partie antérieure de l'atrium droit, séparés de la partie lisse par la crête terminale.", "La partie lisse dérive du sinus veineux.");
  v(false, 'def', "Les cordages tendineux relient les valves sigmoïdes aortiques aux muscles papillaires.", "Ils relient les cuspides des valves atrio-ventriculaires aux muscles papillaires.");
  v(false, 'num', "L'apex du cœur se projette dans le 2e espace intercostal droit, sur la ligne médio-claviculaire.", "5e espace intercostal gauche, sur la ligne médio-claviculaire.");
  v(false, 'rap', "Le bord droit du cœur, sur une radiographie de face, est formé par le ventricule droit.", "Il est formé par l'atrium droit (et la VCS au-dessus).");
  v(true, 'def', "La valve aortique et la valve pulmonaire possèdent chacune trois valvules semi-lunaires, sans cordages.", "Les sinus aortiques donnent les coronaires.");
  v(false, 'clin', "Une communication interventriculaire entraîne un shunt droite-gauche dès la naissance, car la pression du ventricule droit est plus élevée.", "Le shunt est gauche-droite (pression du VG plus élevée).");

  v = add('conduction', SY('le cœur, système de conduction'));
  v(false, 'def', "Le nœud sinu-atrial est situé dans la paroi de l'atrium gauche, près de l'abouchement des veines pulmonaires.", "Il est dans l'atrium droit, près de l'abouchement de la VCS, au sommet de la crête terminale.");
  v(false, 'def', "Le nœud atrio-ventriculaire se trouve dans le septum interventriculaire musculaire, au-dessus de l'apex.", "Il se trouve dans le septum interatrial, dans le triangle de Koch, près de l'ostium du sinus coronaire.");
  v(true, 'def', "Le squelette fibreux du cœur isole électriquement atriums et ventricules ; seul le faisceau de His le traverse.", "Il sert aussi d'insertion aux valves.");
  v(false, 'vasc', "Le nœud sinu-atrial est vascularisé par l'artère interventriculaire antérieure dans la majorité des cas.", "Par l'artère du nœud sinu-atrial, branche de la coronaire droite dans environ 60 % des cas.");
  v(false, 'def', "Le faisceau de His se divise en branches droite et gauche dans le septum interatrial.", "Dans le septum interventriculaire membraneux puis musculaire.");
  v(false, 'nerf', "Le sympathique ralentit la fréquence cardiaque et le vague l'accélère.", "C'est l'inverse.");
  v(true, 'vasc', "Le nœud atrio-ventriculaire est vascularisé le plus souvent par une branche de la coronaire droite, d'où les blocs dans les infarctus inférieurs.", "Dominance droite.");
  v(false, 'def', "Les fibres de Purkinje sont situées dans l'épicarde et propagent l'influx de la base vers l'apex.", "Elles sont sous-endocardiques ; l'influx va de l'apex vers la base des ventricules.");
  v(false, 'def', "Le squelette fibreux comprend quatre anneaux et les trigones fibreux, et il est fait de muscle lisse.", "Il est fait de tissu conjonctif dense.");
  v(false, 'def', "Le nœud atrio-ventriculaire est le pacemaker normal du cœur.", "C'est le nœud sinu-atrial ; le nœud AV ralentit la conduction.");
  v(true, 'def', "Le triangle de Koch est limité par le tendon de Todaro, l'insertion de la valve tricuspide et l'ostium du sinus coronaire.", "Il contient le nœud AV.");
  v(false, 'def', "La branche gauche du faisceau de His est plus fine que la droite et ne se divise pas.", "Elle est plus épaisse et se divise en faisceaux antérieur et postérieur.");

  v = add('coronaires', SY('le cœur, vascularisation et innervation'));
  v(false, 'vasc', "L'artère coronaire gauche naît du sinus aortique droit et donne l'artère interventriculaire postérieure.", "Elle naît du sinus gauche et donne l'IVA et la circonflexe ; l'IVP vient le plus souvent de la droite.");
  v(false, 'vasc', "L'artère interventriculaire antérieure vascularise les deux tiers postérieurs du septum interventriculaire.", "Elle vascularise les deux tiers antérieurs.");
  v(true, 'vasc', "La coronaire droite chemine dans le sillon coronaire droit, donne la marginale droite, puis le plus souvent l'interventriculaire postérieure.", "Dominance droite chez la majorité.");
  v(false, 'vasc', "Le sinus coronaire se jette dans l'atrium gauche et reçoit la grande, la moyenne et la petite veine du cœur.", "Il se jette dans l'atrium droit.");
  v(false, 'vasc', "La grande veine du cœur accompagne l'artère interventriculaire postérieure et la veine moyenne l'interventriculaire antérieure.", "C'est l'inverse.");
  v(false, 'clin', "Une douleur d'infarctus est projetée au bras droit par les segments C3 à C5.", "Projetée au bras gauche, par les segments T1 à T4.");
  v(true, 'num', "Le foyer aortique s'ausculte au 2e espace intercostal droit et le foyer pulmonaire au 2e espace intercostal gauche, près du sternum.", "Foyers d'auscultation.");
  v(false, 'num', "Le foyer mitral s'ausculte au 4e espace intercostal droit et le foyer tricuspide à l'apex.", "Mitral : apex (5e espace gauche) ; tricuspide : 5e articulation chondro-sternale droite, d'après le cours.");
  v(false, 'vasc', "Les coronaires se remplissent surtout pendant la systole, quand les valvules aortiques sont ouvertes.", "Surtout pendant la diastole.");
  v(false, 'nerf', "Le plexus cardiaque reçoit uniquement des fibres sympathiques provenant des ganglions lombaires.", "Il reçoit sympathique (ganglions cervicaux et thoraciques hauts) et parasympathique (vagues).");
  v(true, 'vasc', "L'artère circonflexe chemine dans le sillon coronaire gauche et donne la marginale gauche.", "Elle vascularise l'atrium et la paroi latérale du VG.");
  v(false, 'vasc', "Les petites veines cardiaques minimes s'abouchent toutes dans le sinus coronaire.", "Les veines minimes s'ouvrent directement dans les cavités, surtout l'atrium droit.");

  v = add('pericarde', SY('le péricarde'));
  v(false, 'def', "Le péricarde fibreux est innervé par le nerf vague, et le péricarde séreux viscéral forme l'endocarde.", "Le fibreux est innervé par le phrénique ; le séreux viscéral forme l'épicarde.");
  v(false, 'def', "Le sinus transverse est situé en arrière de l'atrium gauche, entre les veines pulmonaires.", "Ce cul-de-sac est le sinus oblique ; le sinus transverse passe derrière l'aorte et le tronc pulmonaire.");
  v(true, 'clin', "Le sinus transverse permet de passer un clamp derrière l'aorte et le tronc pulmonaire lors d'une chirurgie cardiaque.", "Il sépare le pédicule artériel du pédicule veineux.");
  v(false, 'rap', "Le péricarde fibreux est fixé au centre tendineux du diaphragme et aux vertèbres par les ligaments sterno-péricardiques.", "Les sterno-péricardiques le fixent au sternum.");
  v(false, 'clin', "Une tamponnade correspond à du liquide dans le péricarde fibreux qui gêne la systole ventriculaire.", "Le liquide s'accumule dans la cavité péricardique et gêne le remplissage diastolique.");
  v(false, 'num', "La ponction péricardique se fait par voie sous-xiphoïdienne en se dirigeant vers l'épaule droite.", "On se dirige vers l'épaule gauche.");
  v(true, 'def', "Le médiastin antérieur, situé entre sternum et péricarde, contient des restes de thymus, des nœuds lymphatiques et des ligaments sterno-péricardiques.", "Il est très étroit chez l'adulte.");
  v(false, 'vasc', "Le péricarde est vascularisé surtout par les artères coronaires.", "Par les artères péricardo-phréniques (thoraciques internes) et des branches de l'aorte ; l'épicarde par les coronaires.");
  v(false, 'def', "La cavité péricardique se situe entre le péricarde fibreux et le feuillet pariétal du péricarde séreux.", "Elle se situe entre les feuillets pariétal et viscéral du péricarde séreux.");
  v(false, 'clin', "Une péricardite donne une douleur thoracique soulagée en position couchée sur le dos.", "Elle est soulagée en position penchée en avant et aggravée couché.");
  v(true, 'nerf', "La douleur péricardique peut être projetée à l'épaule, car le péricarde fibreux et la plèvre médiastinale sont innervés par le phrénique (C3-C5).", "Projection au moignon de l'épaule.");
  v(false, 'def', "Le sinus oblique est limité par les veines caves en avant et les veines pulmonaires en arrière.", "Il est limité par les reflets autour des veines pulmonaires et de la VCI, derrière l'atrium gauche.");

  v = add('medpost', SY('le médiastin postérieur'));
  v(false, 'vasc', "La veine azygos monte à gauche de la colonne et s'arque au-dessus de la bronche principale gauche pour rejoindre la VCS.", "Elle monte à droite et s'arque au-dessus de la bronche principale droite.");
  v(false, 'num', "L'aorte thoracique descendante commence en T8 et traverse le diaphragme en T10.", "Elle commence en T4 et traverse en T12.");
  v(true, 'lymph', "Le conduit thoracique naît de la citerne du chyle vers L1-L2, traverse le hiatus aortique et se termine au confluent veineux jugulo-subclavier gauche.", "Il draine les trois quarts du corps.");
  v(false, 'lymph', "Le conduit lymphatique droit draine le membre inférieur droit et la moitié droite de l'abdomen.", "Il draine la moitié droite de la tête, du cou, du thorax et le membre supérieur droit.");
  v(false, 'vasc', "La veine hémi-azygos rejoint la veine azygos en passant devant l'aorte vers T6.", "Elle passe derrière l'aorte, vers T8-T9.");
  v(false, 'nerf', "Les troncs sympathiques thoraciques passent en avant des têtes costales et donnent les nerfs splanchniques qui font synapse dans les ganglions de la chaîne.", "Les splanchniques traversent la chaîne sans synapse et font synapse dans les ganglions pré-aortiques.");
  v(true, 'vasc', "L'aorte thoracique donne les artères intercostales postérieures 3 à 11, les artères subcostales, bronchiques et œsophagiennes.", "Branches pariétales et viscérales.");
  v(false, 'rap', "Le médiastin postérieur est limité en avant par le sternum et contient le thymus.", "Il est limité en avant par le péricarde ; il contient œsophage, aorte, azygos, conduit thoracique, nerfs.");
  v(false, 'nerf', "Le grand nerf splanchnique naît des ganglions T10-T11 et le petit des ganglions T5-T9.", "C'est l'inverse.");
  v(false, 'vasc', "La veine azygos naît de la veine iliaque commune droite et reçoit les veines bronchiques gauches.", "Elle naît des veines lombales ascendante et subcostale droites ; elle reçoit les veines bronchiques droites.");
  v(true, 'clin', "Une obstruction de la VCI peut être compensée par le système azygos, qui relie les territoires caves inférieur et supérieur.", "Voie de suppléance.");
  v(false, 'lymph', "Le conduit thoracique est situé en avant de l'œsophage dans le thorax inférieur, entre l'aorte et la VCI.", "Il est en arrière de l'œsophage, entre l'aorte et l'azygos.");

  ANAT.register('thorax', { vf: out });
})();
