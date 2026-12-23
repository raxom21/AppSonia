/* Prépa interro · Thorax : V/F de niveau interro (lot 1 : paroi thoracique, seins, trachée). */
(function () {
  const SY = c => `Syllabus « Anatomie du thorax », ${c}`;
  const out = []; let n = 0;
  const add = (ch, src) => (a, trap, s, exp) => out.push({ id: 'ivt1' + String(++n).padStart(3, '0'), ch, a, trap, s, src, scope: 'interro',
    exp: `<p><b>${a ? 'Vrai' : 'Faux'}.</b> ${exp}</p>` });

  /* ---------------- Paroi thoracique ---------------- */
  let v = add('paroi', SY('paroi thoracique'));
  v(true, 'def', "Les côtes 1 à 7 sont des côtes vraies : leur cartilage s'articule directement avec le sternum.", "Les côtes 8 à 10 sont fausses (cartilage relié au cartilage sus-jacent), les côtes 11 et 12 flottantes.");
  v(false, 'def', "Les côtes 11 et 12 s'articulent avec le sternum par l'intermédiaire du cartilage de la 10e côte.", "Ce sont des côtes flottantes : leur extrémité antérieure est libre dans la musculature.");
  v(true, 'def', "La première côte est la plus courte, la plus large et la plus courbée.", "Elle porte le tubercule du muscle scalène antérieur.");
  v(true, 'rap', "Sur la face supérieure de la 1re côte, la veine subclavière passe en avant du tubercule du scalène antérieur et l'artère subclavière en arrière.", "Le muscle scalène antérieur les sépare.");
  v(true, 'def', "Le sternum comprend le manubrium, le corps et le processus xiphoïde.", "Le manubrium s'articule avec les clavicules et les premiers cartilages costaux.");
  v(true, 'num', "L'angle sternal (de Louis) se situe au niveau de l'articulation du 2e cartilage costal.", "C'est le repère pour compter les côtes et les espaces intercostaux.");
  v(true, 'num', "Le plan passant par l'angle sternal atteint le disque T4-T5.", "Il sépare le médiastin supérieur du médiastin inférieur et passe par la bifurcation trachéale et le début et la fin de la crosse de l'aorte.");
  v(false, 'num', "L'incisure jugulaire du sternum se projette en regard de T8.", "Elle se projette en regard du bord inférieur de T2 (T2-T3).");
  v(true, 'def', "La tête d'une côte typique s'articule avec deux vertèbres adjacentes et le disque qui les sépare.", "Le tubercule costal s'articule avec le processus transverse de la vertèbre correspondante.");
  v(true, 'def', "Les muscles intercostaux externes ont des fibres dirigées en bas et en avant.", "Ils élèvent les côtes et participent à l'inspiration.");
  v(false, 'def', "Les muscles intercostaux internes sont surtout inspiratoires.", "Ils participent surtout à l'expiration forcée (abaissement des côtes).");
  v(true, 'rap', "Le paquet vasculo-nerveux intercostal chemine dans le sillon costal, au bord inférieur de la côte.", "De haut en bas : veine, artère, nerf (VAN).");
  v(true, 'clin', "Une ponction pleurale se fait au bord supérieur de la côte inférieure de l'espace intercostal.", "On évite ainsi le paquet vasculo-nerveux, logé sous la côte supérieure.");
  v(false, 'clin', "On ponctionne la plèvre au bord inférieur de la côte pour éviter le nerf intercostal.", "C'est au bord inférieur que se trouve le paquet vasculo-nerveux : on passe au bord supérieur de la côte sous-jacente.");
  v(true, 'nerf', "Les nerfs intercostaux sont les rameaux antérieurs des nerfs spinaux T1 à T11.", "Le rameau antérieur de T12 est le nerf subcostal.");
  v(true, 'vasc', "La plupart des artères intercostales postérieures naissent de l'aorte thoracique.", "Les deux premières naissent de l'artère intercostale suprême (tronc costo-cervical).");
  v(true, 'vasc', "Les artères intercostales antérieures des espaces supérieurs naissent de l'artère thoracique interne.", "Celles des espaces inférieurs naissent de l'artère musculo-phrénique.");
  v(true, 'vasc', "L'artère thoracique interne naît de l'artère subclavière.", "Elle descend à environ 1 cm du bord latéral du sternum.");
  v(false, 'vasc', "L'artère thoracique interne se termine en artères phrénique supérieure et intercostale suprême.", "Elle se termine en artères épigastrique supérieure et musculo-phrénique.");
  v(true, 'def', "Le diaphragme est le principal muscle inspiratoire.", "Les scalènes et le sterno-cléido-mastoïdien sont des muscles inspiratoires accessoires.");
  v(true, 'def', "Les côtes inférieures s'élèvent selon un mouvement « en anse de seau » qui augmente le diamètre transversal du thorax.", "Les côtes supérieures suivent un mouvement « en bras de pompe » qui augmente le diamètre antéro-postérieur.");
  v(true, 'nerf', "Le muscle dentelé antérieur est innervé par le nerf thoracique long.", "Sa paralysie donne un décollement du bord médial de la scapula (scapula alata).");
  v(false, 'nerf', "Le muscle grand pectoral est innervé par le nerf thoracique long.", "Il est innervé par les nerfs pectoraux médial et latéral.");
  v(true, 'clin', "Le zona thoracique suit le territoire d'un dermatome.", "Le virus se réactive dans un ganglion spinal et touche la peau innervée par ce nerf.");
  v(true, 'def', "Les vertèbres thoraciques portent des fossettes costales pour l'articulation avec les côtes.", "Fossettes sur les corps (têtes costales) et sur les processus transverses (tubercules).");
  v(false, 'num', "Il y a 10 paires de côtes chez l'adulte.", "Il y a 12 paires de côtes.");
  v(true, 'def', "Les muscles intercostaux intimes sont séparés des intercostaux internes par le paquet vasculo-nerveux.", "Ils forment la couche la plus profonde avec les muscles subcostaux et transverse du thorax.");
  v(true, 'def', "Le processus xiphoïde est le plus souvent cartilagineux chez le jeune adulte et s'ossifie avec l'âge.", "Il donne insertion au diaphragme et aux muscles droits de l'abdomen.");
  v(false, 'def', "La deuxième côte s'articule avec le processus xiphoïde.", "Elle s'articule au niveau de l'angle sternal, entre manubrium et corps du sternum.");
  v(true, 'vasc', "Les veines intercostales postérieures se drainent dans le système azygos.", "À droite dans l'azygos, à gauche dans l'hémi-azygos ou l'hémi-azygos accessoire.");

  /* ---------------- Seins ---------------- */
  v = add('sein', SY('les seins'));
  v(true, 'rap', "Chez la femme, la base du sein s'étend verticalement de la 2e à la 6e côte.", "Transversalement, du bord latéral du sternum à la ligne axillaire moyenne.");
  v(true, 'def', "Le prolongement axillaire du sein (de Spence) s'étend vers le creux axillaire.", "Il peut être le siège d'une tumeur.");
  v(true, 'rap', "La glande mammaire repose surtout sur le fascia du muscle grand pectoral.", "Elle repose aussi, latéralement, sur le dentelé antérieur ; un espace rétro-mammaire lâche la sépare du fascia.");
  v(true, 'def', "Les ligaments suspenseurs (de Cooper) relient la peau au fascia profond à travers la glande.", "Leur rétraction par un cancer donne un aspect de peau d'orange ou une rétraction cutanée.");
  v(false, 'def', "La glande mammaire est située sous le muscle grand pectoral.", "Elle est dans le tissu sous-cutané, en avant du fascia du grand pectoral.");
  v(true, 'def', "La glande mammaire comporte 15 à 20 lobes, chacun drainé par un conduit lactifère.", "Les conduits lactifères s'ouvrent au mamelon après un sinus lactifère.");
  v(true, 'num', "Chez l'homme, le mamelon se projette habituellement dans le 4e espace intercostal.", "Chez la femme sa position est variable.");
  v(true, 'def', "Les glandes aréolaires (de Montgomery) sont des glandes sébacées de l'aréole.", "Elles lubrifient l'aréole et le mamelon.");
  v(true, 'vasc', "La partie médiale du sein est vascularisée par des rameaux perforants de l'artère thoracique interne.", "La partie latérale reçoit l'artère thoracique latérale (branche de l'axillaire).");
  v(false, 'vasc', "L'artère thoracique latérale est une branche de l'artère thoracique interne.", "Elle est une branche de l'artère axillaire.");
  v(true, 'vasc', "Les veines du sein se drainent surtout vers la veine axillaire.", "Une partie gagne la veine thoracique interne.");
  v(true, 'lymph', "Environ trois quarts de la lymphe du sein se drainent vers les nœuds axillaires.", "Le reste gagne surtout les nœuds parasternaux (thoraciques internes).");
  v(false, 'lymph', "La lymphe du sein se draine principalement vers les nœuds inguinaux.", "Elle se draine principalement vers les nœuds axillaires, puis parasternaux.");
  v(true, 'lymph', "Les quadrants médiaux du sein se drainent en partie vers les nœuds parasternaux.", "Ces nœuds longent les vaisseaux thoraciques internes.");
  v(true, 'clin', "Le quadrant supéro-latéral est le siège le plus fréquent des cancers du sein.", "C'est aussi le quadrant qui contient le plus de tissu glandulaire.");
  v(true, 'nerf', "La peau du sein est innervée par les rameaux cutanés antérieurs et latéraux des 4e à 6e nerfs intercostaux.", "Le mamelon correspond au dermatome T4.");
  v(false, 'nerf', "Le sein est innervé par le nerf phrénique.", "Il est innervé par les nerfs intercostaux 4 à 6.");
  v(true, 'clin', "Un curage axillaire peut entraîner un lymphœdème du membre supérieur.", "L'évacuation lymphatique du bras passe par les mêmes nœuds.");
  v(true, 'def', "Le sein masculin est rudimentaire mais peut être atteint de cancer.", "Une augmentation de volume chez l'homme est une gynécomastie.");
  v(true, 'def', "Les sinus lactifères sont des dilatations des conduits lactifères sous l'aréole.", "Ils stockent le lait pendant l'allaitement.");
  v(false, 'rap', "Le sein s'étend de la clavicule à l'ombilic.", "Sa base s'étend de la 2e à la 6e côte.");
  v(true, 'def', "La glande mammaire est une glande sudoripare modifiée.", "Elle se développe le long de la crête mammaire embryonnaire.");
  v(true, 'clin', "Un mamelon surnuméraire (polythélie) se situe le long de la ligne mammaire embryonnaire.", "Celle-ci va de l'aisselle à la région inguinale.");
  v(true, 'clin', "Une adénopathie axillaire dure peut révéler un cancer du sein.", "Les nœuds axillaires sont le premier relais de la majorité de la lymphe mammaire.");
  v(false, 'def', "L'aréole est dépourvue de glandes.", "Elle contient des glandes sébacées (de Montgomery), sudoripares et des fibres musculaires lisses.");
  v(true, 'def', "Des fibres musculaires lisses du mamelon permettent son érection.", "Elles se contractent sous l'effet du froid ou de la stimulation.");
  v(true, 'vasc', "Les artères intercostales postérieures participent à la vascularisation du sein.", "Par leurs rameaux mammaires latéraux.");
  v(true, 'def', "Le volume du sein varie avec le cycle menstruel, la grossesse et l'allaitement.", "Il dépend surtout du tissu adipeux, la glande se développant pendant la grossesse.");
  v(false, 'lymph', "Les nœuds parasternaux longent l'artère thoracique latérale.", "Ils longent les vaisseaux thoraciques internes.");
  v(true, 'rap', "L'espace rétro-mammaire permet une certaine mobilité du sein sur le grand pectoral.", "Une tumeur qui envahit le muscle rend le sein fixé.");

  /* ---------------- Trachée ---------------- */
  v = add('trachee', SY('médiastin supérieur, la trachée'));
  v(true, 'num', "La trachée commence au bord inférieur du cartilage cricoïde, en regard de C6.", "Elle fait suite au larynx.");
  v(true, 'num', "La trachée mesure environ 10 à 12 cm chez l'adulte.", "Son diamètre est d'environ 2 cm.");
  v(true, 'def', "Les cartilages trachéaux ont la forme d'un fer à cheval ouvert en arrière.", "On en compte 16 à 20.");
  v(true, 'def', "La paroi postérieure de la trachée est fermée par le muscle trachéal, un muscle lisse.", "Elle est souple et répond à l'œsophage.");
  v(false, 'def', "Les anneaux cartilagineux de la trachée sont complets.", "Ils sont ouverts en arrière ; la partie postérieure est membraneuse.");
  v(true, 'num', "La bifurcation de la trachée se projette en regard de T4-T5 (angle sternal).", "Elle descend légèrement en position debout et à l'inspiration.");
  v(true, 'def', "La carène est l'éperon cartilagineux situé à la bifurcation trachéale.", "Elle est visible en bronchoscopie ; son élargissement suggère des adénopathies.");
  v(true, 'rap', "En arrière, la trachée répond à l'œsophage.", "L'œsophage déborde légèrement la trachée à gauche.");
  v(true, 'rap', "L'isthme de la glande thyroïde croise la face antérieure des 2e et 3e anneaux trachéaux.", "Il doit être écarté ou sectionné lors d'une trachéotomie.");
  v(false, 'rap', "Dans le thorax, la veine azygos croise la trachée par la gauche.", "La crosse de la veine azygos passe à droite de la trachée ; à gauche se trouve la crosse de l'aorte.");
  v(true, 'rap', "À gauche de la trachée thoracique se trouvent la crosse de l'aorte, l'artère carotide commune gauche et l'artère subclavière gauche.", "Ainsi que le nerf laryngé récurrent gauche, dans le sillon trachéo-œsophagien.");
  v(true, 'rap', "À droite de la trachée thoracique se trouvent la plèvre et le poumon droits, la crosse de l'azygos et le nerf vague droit.", "Ainsi que la veine brachio-céphalique droite et la VCS.");
  v(true, 'rap', "La veine brachio-céphalique gauche croise la face antérieure de la trachée.", "Avec le tronc brachio-céphalique et la crosse aortique, plus bas.");
  v(true, 'nerf', "Le nerf laryngé récurrent gauche monte dans le sillon trachéo-œsophagien gauche.", "Il remonte après avoir contourné la crosse de l'aorte.");
  v(false, 'nerf', "Le nerf laryngé récurrent droit contourne la crosse de l'aorte.", "Il contourne l'artère subclavière droite ; c'est le gauche qui contourne la crosse de l'aorte.");
  v(true, 'def', "La bronche principale droite est plus courte, plus large et plus verticale que la gauche.", "Les corps étrangers inhalés s'y engagent donc plus souvent.");
  v(false, 'def', "La bronche principale gauche est plus verticale que la droite.", "La gauche est plus longue et plus horizontale, car elle passe sous la crosse de l'aorte.");
  v(true, 'rap', "La bronche principale gauche passe sous la crosse de l'aorte et en avant de l'œsophage et de l'aorte descendante.", "Elle gagne le hile du poumon gauche.");
  v(true, 'vasc', "La trachée cervicale est vascularisée par des branches des artères thyroïdiennes inférieures.", "La partie basse reçoit des artères bronchiques.");
  v(true, 'nerf', "La trachée reçoit des fibres parasympathiques des nerfs vagues et des nerfs récurrents.", "Ainsi que des fibres sympathiques du tronc sympathique.");
  v(true, 'lymph', "La lymphe de la trachée gagne les nœuds paratrachéaux et trachéo-bronchiques.", "Ces nœuds se situent le long de la trachée et autour de sa bifurcation.");
  v(true, 'clin', "La trachéotomie consiste à ouvrir la trachée cervicale sous le cartilage cricoïde.", "On passe entre les anneaux, en écartant l'isthme thyroïdien.");
  v(false, 'num', "La trachée se termine en regard de la 8e vertèbre thoracique.", "Elle se termine en regard de T4-T5.");
  v(true, 'def', "La trachée est mobile et suit les mouvements du larynx lors de la déglutition.", "Sa longueur augmente aussi à l'inspiration.");
  v(true, 'clin', "Un anévrisme de la crosse de l'aorte peut comprimer la trachée ou la bronche principale gauche.", "La crosse surplombe la bronche gauche.");
  v(false, 'rap', "La trachée est située en arrière de l'œsophage.", "Elle est en avant de l'œsophage.");
  v(true, 'def', "La trachée a une partie cervicale et une partie thoracique.", "La partie thoracique est dans le médiastin supérieur.");
  v(true, 'def', "La muqueuse trachéale est un épithélium respiratoire cilié.", "Les cils évacuent le mucus vers le larynx.");
  v(true, 'clin', "Une compression de la trachée peut provoquer un stridor (bruit inspiratoire).", "Par exemple un goitre plongeant ou une masse médiastinale.");
  v(true, 'rap', "En avant de la trachée thoracique, on rencontre de haut en bas le thymus (ou son reliquat) puis les gros vaisseaux.", "Veine brachio-céphalique gauche, tronc brachio-céphalique, carotide commune gauche, crosse aortique.");

  ANAT.register('thorax', { vf: out });
})();
