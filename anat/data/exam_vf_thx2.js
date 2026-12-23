/* Entraînement (niveau examen) · Thorax, lot 2 : œsophage, squelette fibreux et conduction, péricarde, médiastin postérieur. */
(function () {
  const SY = c => `Syllabus « Anatomie du thorax », ${c}`;
  const out = []; let n = 0;
  const add = (ch, src) => (a, trap, s, exp) => out.push({ id: 'xvt2' + String(++n).padStart(3, '0'), ch, a, trap, s, src,
    exp: `<p><b>${a ? 'Vrai' : 'Faux'}.</b> ${exp}</p>` });

  /* ---------------- Œsophage (21) ---------------- */
  let v = add('oesophage', SY('médiastin postérieur, l\'œsophage'));
  v(true, 'num', "L'œsophage s'étend de C6 au cardia en T11 et traverse le diaphragme par le hiatus œsophagien en regard de T10.", "Le hiatus est formé par le pilier droit.");
  v(false, 'num', "L'œsophage traverse le diaphragme en T8 avec la veine cave inférieure, puis rejoint le cardia en L1.", "Il traverse en T10 par le hiatus œsophagien ; la VCI passe en T8 ; le cardia est en T11.");
  v(true, 'clin', "Les rétrécissements de l'œsophage siègent au niveau du cartilage cricoïde, de la crosse de l'aorte, de la bronche principale gauche et du hiatus diaphragmatique.", "Ce sont les zones d'arrêt des corps étrangers et de prédilection des lésions caustiques.");
  v(false, 'rap', "Dans le thorax, l'œsophage est en avant de la trachée et à droite de la crosse de l'aorte.", "Il est en arrière de la trachée ; il est bien à droite de la crosse de l'aorte, mais la première partie est fausse.");
  v(true, 'rap', "Dans sa partie basse, l'œsophage répond en avant au péricarde et à l'atrium gauche, et en arrière à l'aorte descendante qui le croise progressivement.", "D'où la gêne à la déglutition en cas de dilatation de l'atrium gauche.");
  v(false, 'rap', "La crosse de la veine azygos enjambe l'œsophage par la gauche, alors que la crosse de l'aorte le longe à droite.", "C'est l'inverse : azygos à droite, crosse de l'aorte à gauche.");
  v(true, 'vasc', "L'œsophage est vascularisé par les artères thyroïdiennes inférieures dans le cou, des branches œsophagiennes de l'aorte dans le thorax et la gastrique gauche dans l'abdomen.", "Ce découpage segmentaire explique la vascularisation précaire de certaines anastomoses chirurgicales.");
  v(false, 'vasc', "Les veines de l'œsophage thoracique se drainent dans la veine porte, alors que celles de l'œsophage abdominal se drainent dans le système azygos.", "C'est l'inverse : thoracique vers l'azygos, abdominal vers la gastrique gauche (porte).");
  v(true, 'clin', "En cas d'hypertension portale, les anastomoses entre la veine gastrique gauche et les veines œsophagiennes tributaires de l'azygos se dilatent en varices.", "Leur rupture provoque une hématémèse grave.");
  v(false, 'nerf', "Le tronc vagal antérieur provient surtout du nerf vague droit et le tronc vagal postérieur surtout du nerf vague gauche.", "Antérieur : surtout le vague gauche ; postérieur : surtout le droit (rotation de l'estomac).");
  v(true, 'nerf', "Les nerfs vagues forment autour de l'œsophage le plexus œsophagien, qui se reconstitue en troncs vagaux antérieur et postérieur avant le hiatus.", "Ces troncs innervent ensuite l'estomac.");
  v(false, 'def', "La musculeuse de l'œsophage est entièrement lisse, y compris le sphincter œsophagien supérieur.", "Son tiers supérieur est strié, comme le sphincter supérieur (crico-pharyngien) ; le reste est lisse.");
  v(true, 'lymph', "La lymphe de l'œsophage gagne les nœuds cervicaux profonds, médiastinaux postérieurs et gastriques gauches selon le segment.", "Ce drainage étagé explique la diffusion large des cancers de l'œsophage.");
  v(false, 'lymph', "La lymphe de l'œsophage thoracique gagne exclusivement les nœuds axillaires.", "Elle gagne les nœuds médiastinaux postérieurs (et trachéo-bronchiques).");
  v(true, 'rap', "En arrière, l'œsophage thoracique répond aux corps vertébraux, à la veine azygos, au conduit thoracique et, plus bas, à l'aorte descendante.", "Le conduit thoracique est entre l'azygos et l'aorte.");
  v(false, 'def', "Le sphincter œsophagien inférieur est un épais anneau de muscle strié bien individualisé, seul responsable de la continence cardiale.", "Il est surtout physiologique (lisse), aidé par le pilier droit, l'angle de His et la pression abdominale.");
  v(true, 'nerf', "Le nerf laryngé récurrent gauche monte dans le sillon trachéo-œsophagien gauche après avoir contourné la crosse de l'aorte sous le ligament artériel.", "Il peut être lésé en chirurgie de l'œsophage cervical gauche.");
  v(false, 'lr', "Dans le cou, l'œsophage déborde la trachée à droite, ce qui justifie l'abord chirurgical de l'œsophage cervical par la droite.", "Il déborde à gauche ; l'abord se fait à gauche.");
  v(true, 'clin', "L'échographie trans-œsophagienne explore bien l'atrium gauche et son auricule, au contact de la face antérieure de l'œsophage.", "Utile pour rechercher un thrombus de l'auricule gauche.");
  v(false, 'def', "La muqueuse de l'œsophage est un épithélium cylindrique cilié, qui se transforme en épithélium pavimenteux au cardia.", "C'est un épithélium pavimenteux stratifié non kératinisé, remplacé par un épithélium cylindrique glandulaire au cardia.");
  v(true, 'clin', "Le reflux acide chronique peut remplacer l'épithélium malpighien de l'œsophage distal par un épithélium glandulaire (endobrachyœsophage), lésion précancéreuse.", "C'est l'œsophage de Barrett.");

  /* ---------------- Squelette fibreux et conduction (17) ---------------- */
  v = add('conduction', SY('le cœur, système de conduction'));
  v(true, 'def', "Le nœud sinu-atrial, situé dans la paroi de l'atrium droit près de l'abouchement de la VCS, à l'extrémité supérieure de la crête terminale, est le pacemaker physiologique.", "Il est le plus souvent vascularisé par une branche de la coronaire droite.");
  v(false, 'def', "Le nœud atrio-ventriculaire est situé dans la paroi de l'atrium gauche, près de l'abouchement des veines pulmonaires.", "Il est dans le septum interatrial, près de l'orifice du sinus coronaire (triangle de Koch), côté atrium droit.");
  v(true, 'def', "Le faisceau atrio-ventriculaire traverse le corps fibreux central puis se divise, au sommet de la partie musculaire du septum interventriculaire, en branches droite et gauche.", "C'est la seule voie de conduction normale entre atriums et ventricules.");
  v(false, 'def', "La branche gauche du faisceau de His emprunte la trabécule septo-marginale pour gagner le muscle papillaire antérieur du ventricule gauche.", "C'est la branche droite qui emprunte la trabécule septo-marginale du ventricule droit.");
  v(true, 'def', "Le squelette fibreux comprend les quatre anneaux fibreux, les trigones fibreux et la partie membraneuse des septums ; il isole électriquement atriums et ventricules.", "Il sert aussi d'insertion aux valves et aux fibres myocardiques.");
  v(false, 'def', "Le squelette fibreux du cœur conduit l'influx des atriums vers les ventricules sur toute sa circonférence.", "Il est isolant ; seul le faisceau de His le traverse.");
  v(true, 'vasc', "L'artère du nœud atrio-ventriculaire naît le plus souvent de l'artère coronaire droite, près de la croix du cœur.", "Une occlusion de la coronaire droite peut donc donner un bloc atrio-ventriculaire.");
  v(false, 'vasc', "Le nœud sinu-atrial est vascularisé dans la grande majorité des cas par l'artère interventriculaire antérieure.", "Il dépend le plus souvent (environ 60 %) d'une branche de la coronaire droite, sinon de la circonflexe.");
  v(true, 'nerf', "La stimulation vagale ralentit la fréquence cardiaque et la conduction atrio-ventriculaire, alors que la stimulation sympathique (T1 à T4) les accélère.", "Les deux contingents rejoignent le plexus cardiaque.");
  v(false, 'nerf', "Les fibres sympathiques du cœur proviennent des segments médullaires L1 à L4.", "Elles proviennent des segments T1 à T4 (nerfs cardiaques cervicaux et thoraciques).");
  v(true, 'def', "Le nœud atrio-ventriculaire introduit un délai de conduction qui permet aux atriums de se vider avant la contraction ventriculaire.", "Il filtre aussi les fréquences atriales trop rapides.");
  v(false, 'def', "Les fibres de Purkinje sont situées sous l'épicarde des atriums et assurent leur contraction synchrone.", "Elles sont sous l'endocarde des ventricules.");
  v(true, 'def', "La partie membraneuse du septum interventriculaire, mince et fibreuse, est proche du faisceau de His et constitue un site fréquent de communication interventriculaire.", "D'où le risque de bloc lors de la fermeture chirurgicale.");
  v(false, 'def', "La crête terminale sépare la partie trabéculée de l'atrium droit de l'auricule gauche.", "Elle sépare la partie lisse (sinus des veines caves) de la partie trabéculée (muscles pectinés) de l'atrium droit.");
  v(true, 'def', "Le triangle de Koch, repère du nœud atrio-ventriculaire, est limité par l'orifice du sinus coronaire, l'insertion de la cuspide septale de la valve tricuspide et le tendon de Todaro.", "Repère essentiel en électrophysiologie.");
  v(false, 'clin', "Un bloc atrio-ventriculaire complet supprime toute contraction ventriculaire, car les ventricules n'ont aucune activité automatique propre.", "Un rythme d'échappement ventriculaire, lent, prend le relais ; les ventricules ont un automatisme propre.");
  v(true, 'nerf', "Le plexus cardiaque, situé près de la bifurcation trachéale et de la crosse aortique, reçoit des nerfs cardiaques sympathiques et des rameaux cardiaques des nerfs vagues.", "Il innerve le tissu nodal, le myocarde et les coronaires.");

  /* ---------------- Péricarde et médiastin antérieur (18) ---------------- */
  v = add('pericarde', SY('le péricarde'));
  v(true, 'def', "Le péricarde comprend un péricarde fibreux, fixé au centre tendineux du diaphragme et au sternum, et un péricarde séreux dont le feuillet viscéral est l'épicarde.", "La cavité péricardique est entre les deux feuillets du péricarde séreux.");
  v(false, 'def', "La cavité péricardique se situe entre le péricarde fibreux et le feuillet pariétal du péricarde séreux.", "Elle est entre les feuillets pariétal et viscéral du péricarde séreux.");
  v(true, 'def', "Le sinus transverse passe en arrière de l'aorte ascendante et du tronc pulmonaire et en avant de la VCS et des atriums.", "Il permet de clamper les gros vaisseaux artériels en chirurgie cardiaque.");
  v(false, 'def', "Le sinus oblique du péricarde passe entre l'aorte ascendante et le tronc pulmonaire en avant, et la VCS en arrière.", "C'est la description du sinus transverse ; le sinus oblique est un cul-de-sac derrière l'atrium gauche, entre les veines pulmonaires.");
  v(true, 'nerf', "Le péricarde fibreux et le feuillet pariétal du péricarde séreux sont innervés par les nerfs phréniques, d'où une douleur de péricardite parfois projetée à l'épaule.", "Le feuillet viscéral a une innervation autonome.");
  v(false, 'nerf', "Le péricarde pariétal est innervé par les nerfs vagues, ce qui le rend insensible.", "Il est innervé par les nerfs phréniques (somatiques) : la péricardite est douloureuse.");
  v(true, 'vasc', "Le péricarde est vascularisé notamment par les artères péricardiaco-phréniques, branches des thoraciques internes, qui accompagnent les nerfs phréniques.", "Il reçoit aussi des branches de l'aorte thoracique et des artères musculo-phréniques.");
  v(false, 'rap', "Les nerfs phréniques cheminent en arrière des hiles pulmonaires, entre l'œsophage et la plèvre médiastinale.", "Ils cheminent en avant des hiles, entre péricarde fibreux et plèvre médiastinale ; ce sont les vagues qui passent en arrière.");
  v(true, 'clin', "Dans la tamponnade, le péricarde fibreux peu extensible empêche le remplissage diastolique, ce qui fait chuter le débit cardiaque.", "Une ponction péricardique en urgence peut être nécessaire.");
  v(false, 'clin', "La ponction péricardique se fait habituellement dans le 2e espace intercostal droit, au bord du sternum.", "Elle se fait par voie sous-xiphoïdienne (angle xipho-costal gauche), en visant l'épaule gauche.");
  v(true, 'def', "Le médiastin moyen contient le cœur et le péricarde, les racines des gros vaisseaux et les nerfs phréniques.", "Il est encadré par les médiastins antérieur et postérieur.");
  v(false, 'def', "Le médiastin antérieur, situé entre le péricarde et la colonne vertébrale, contient l'œsophage et l'aorte descendante.", "Le médiastin antérieur est entre le sternum et le péricarde ; l'œsophage et l'aorte descendante sont dans le médiastin postérieur.");
  v(true, 'def', "Le médiastin antérieur contient les ligaments sterno-péricardiques, de la graisse, des nœuds lymphatiques, des branches des vaisseaux thoraciques internes et, chez l'enfant, la partie basse du thymus.", "C'est un espace étroit chez l'adulte.");
  v(false, 'num', "La cavité péricardique contient normalement environ 500 ml de liquide séreux.", "Elle n'en contient que 15 à 50 ml environ.");
  v(true, 'def', "Le péricarde fibreux se continue avec l'adventice des gros vaisseaux à la base du cœur et est solidarisé au centre tendineux du diaphragme.", "Il fixe le cœur dans le médiastin et limite sa distension.");
  v(false, 'rap', "La face postérieure du péricarde répond au sternum et aux cartilages costaux gauches.", "C'est sa face antérieure ; la face postérieure répond à l'œsophage et à l'aorte descendante.");
  v(true, 'clin', "Un épanchement péricardique abondant donne à la silhouette cardiaque un aspect élargi en carafe sur la radiographie de thorax.", "L'échographie confirme le diagnostic.");
  v(false, 'def', "Le feuillet viscéral du péricarde séreux tapisse la face interne du péricarde fibreux.", "C'est le feuillet pariétal ; le viscéral (épicarde) recouvre le myocarde.");

  /* ---------------- Médiastin postérieur (13) ---------------- */
  v = add('medpost', SY('médiastin postérieur'));
  v(true, 'lymph', "Le conduit thoracique naît de la citerne du chyle vers L1-L2, traverse le hiatus aortique et monte entre l'aorte et l'azygos avant de passer à gauche vers T4-T5.", "Il se termine dans le confluent veineux jugulo-subclavier gauche.");
  v(false, 'lymph', "Le conduit thoracique traverse le diaphragme par le hiatus œsophagien et se termine dans le confluent veineux jugulo-subclavier droit.", "Il traverse par le hiatus aortique et se termine à gauche.");
  v(true, 'vasc', "La crosse de la veine azygos, en regard de T4, enjambe le pédicule pulmonaire droit pour se jeter dans la face postérieure de la VCS.", "Elle draine les veines intercostales droites et les hémi-azygos.");
  v(false, 'vasc', "La veine hémi-azygos croise la ligne médiane en avant de l'aorte et de l'œsophage pour rejoindre l'azygos.", "Elle croise en arrière de l'aorte, de l'œsophage et du conduit thoracique, vers T8-T9.");
  v(true, 'vasc', "L'aorte thoracique descendante donne les artères intercostales postérieures 3 à 11, les subcostales, les bronchiques gauches, les œsophagiennes et les phréniques supérieures.", "Les deux premières intercostales viennent de l'intercostale suprême.");
  v(false, 'vasc', "Les artères bronchiques naissent du tronc pulmonaire et assurent la circulation fonctionnelle du poumon.", "Elles naissent de l'aorte thoracique et assurent la circulation nutritive ; la circulation fonctionnelle est pulmonaire.");
  v(true, 'nerf', "Les nerfs grand (T5-T9) et petit (T10-T11) splanchniques naissent des ganglions sympathiques thoraciques et traversent les piliers du diaphragme.", "Ils rejoignent les ganglions cœliaque et aortico-rénal.");
  v(false, 'nerf', "Les troncs sympathiques thoraciques cheminent en avant des corps vertébraux, dans le médiastin postérieur, au contact de l'œsophage.", "Ils cheminent sur les côtés de la colonne : contre les têtes des côtes en haut, contre les faces latérales des vertèbres en bas.");
  v(true, 'def', "Le médiastin postérieur contient l'œsophage, l'aorte thoracique descendante, le système azygos, le conduit thoracique, les nerfs vagues et des nœuds médiastinaux postérieurs.", "Il est situé en arrière du péricarde.");
  v(false, 'lymph', "Le conduit thoracique draine uniquement la lymphe des membres inférieurs et de l'abdomen.", "Il draine tout le corps sauf le quadrant supérieur droit (conduit lymphatique droit).");
  v(true, 'clin', "Une lésion du conduit thoracique au cours d'une chirurgie thoracique peut provoquer un chylothorax, épanchement pleural laiteux riche en graisses.", "Le chyle vient de l'intestin.");
  v(false, 'rap', "Dans le thorax inférieur, l'aorte descendante est située en avant et à droite de l'œsophage.", "Elle est en arrière et à gauche de l'œsophage, qui la croise en avant.");
  v(true, 'clin', "La dissection aortique provoque une douleur thoracique brutale irradiant dans le dos et peut s'étendre à l'aorte abdominale.", "Un faux chenal se forme dans la média.");

  ANAT.register('thorax', { vf: out });
})();
