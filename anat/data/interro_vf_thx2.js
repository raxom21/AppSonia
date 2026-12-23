/* Prépa interro · Thorax : V/F de niveau interro (lot 2 : œsophage, médiastin supérieur, péricarde, médiastin postérieur). */
(function () {
  const SY = c => `Syllabus « Anatomie du thorax », ${c}`;
  const out = []; let n = 0;
  const add = (ch, src) => (a, trap, s, exp) => out.push({ id: 'ivt2' + String(++n).padStart(3, '0'), ch, a, trap, s, src, scope: 'interro',
    exp: `<p><b>${a ? 'Vrai' : 'Faux'}.</b> ${exp}</p>` });

  /* ---------------- Œsophage ---------------- */
  let v = add('oesophage', SY('médiastin postérieur, l\'œsophage'));
  v(true, 'num', "L'œsophage mesure 16 à 18 cm d'après le cours.", "Il va du bord inférieur du cartilage cricoïde (C6) au cardia (T11).");
  v(true, 'def', "L'œsophage comprend une partie cervicale, une partie thoracique et une partie abdominale.", "La partie thoracique est la plus longue.");
  v(true, 'clin', "L'œsophage présente des rétrécissements au niveau du cartilage cricoïde, de la crosse de l'aorte, de la bronche principale gauche et du diaphragme.", "Ce sont les zones où les corps étrangers s'arrêtent le plus souvent.");
  v(false, 'num', "L'œsophage traverse le diaphragme en regard de T12.", "Il traverse le hiatus œsophagien en regard de T10 ; c'est l'aorte qui passe en T12.");
  v(true, 'rap', "Dans le thorax, l'œsophage est situé en arrière de la trachée.", "Plus bas, il passe en arrière de la bronche principale gauche et du péricarde.");
  v(true, 'rap', "La partie inférieure de l'œsophage thoracique répond en avant à l'atrium gauche, par l'intermédiaire du péricarde.", "Un atrium gauche dilaté (rétrécissement mitral) peut gêner la déglutition.");
  v(true, 'clin', "L'échographie trans-œsophagienne permet de bien voir l'atrium gauche.", "Grâce au contact étroit entre œsophage et atrium gauche.");
  v(false, 'rap', "Dans la partie basse du thorax, l'aorte descendante est en avant de l'œsophage.", "L'œsophage croise l'aorte par l'avant : en bas, l'aorte est en arrière et à gauche de l'œsophage.");
  v(true, 'rap', "La crosse de la veine azygos passe à droite de l'œsophage.", "Elle enjambe le pédicule pulmonaire droit pour rejoindre la VCS.");
  v(true, 'rap', "La crosse de l'aorte est à gauche de l'œsophage et y laisse une empreinte.", "Elle est visible en œsophagographie.");
  v(true, 'def', "Le tiers supérieur de l'œsophage contient du muscle strié, les deux tiers inférieurs du muscle lisse.", "La transition est progressive.");
  v(false, 'def', "Toute la musculeuse de l'œsophage est striée.", "Seul son tiers supérieur est strié ; le reste est lisse.");
  v(true, 'vasc', "L'œsophage thoracique est vascularisé par des artères œsophagiennes issues de l'aorte thoracique.", "La partie cervicale reçoit les thyroïdiennes inférieures, la partie abdominale la gastrique gauche.");
  v(true, 'vasc', "Les veines de l'œsophage inférieur s'anastomosent entre le système porte (gastrique gauche) et le système azygos.", "Ces anastomoses se dilatent en varices dans l'hypertension portale.");
  v(false, 'vasc', "Les veines de l'œsophage thoracique se drainent dans la veine porte.", "Elles se drainent surtout dans le système azygos ; seule la partie abdominale rejoint la gastrique gauche (porte).");
  v(true, 'nerf', "Le plexus œsophagien est formé par les nerfs vagues droit et gauche.", "Il donne en bas les troncs vagaux antérieur et postérieur.");
  v(true, 'nerf', "Le tronc vagal antérieur provient surtout du nerf vague gauche.", "Le postérieur provient surtout du nerf vague droit.");
  v(true, 'lymph', "La lymphe de l'œsophage thoracique rejoint les nœuds médiastinaux postérieurs.", "Celle de la partie basse rejoint les nœuds gastriques gauches.");
  v(true, 'def', "Le sphincter œsophagien supérieur correspond au muscle crico-pharyngien.", "Le sphincter inférieur est surtout physiologique.");
  v(false, 'def', "Le sphincter œsophagien inférieur est un épais muscle strié visible à l'œil nu.", "Il est surtout fonctionnel (physiologique), aidé par le pilier droit du diaphragme et l'angle de His.");
  v(true, 'rap', "En arrière, l'œsophage thoracique répond à la colonne vertébrale, à l'azygos et au conduit thoracique.", "L'aorte descendante passe progressivement en arrière de lui.");
  v(true, 'rap', "Le nerf laryngé récurrent gauche chemine entre la trachée et l'œsophage.", "Dans le sillon trachéo-œsophagien gauche.");
  v(true, 'clin', "Le reflux gastro-œsophagien peut provoquer une brûlure rétro-sternale (pyrosis).", "L'œsophage est en arrière du sternum dans le médiastin.");
  v(false, 'lr', "Dans le cou, l'œsophage est dévié vers la droite.", "Il est légèrement dévié vers la gauche ; c'est pourquoi l'abord chirurgical de l'œsophage cervical se fait à gauche.");
  v(true, 'def', "La muqueuse œsophagienne est un épithélium pavimenteux stratifié non kératinisé.", "Il est remplacé par un épithélium glandulaire au cardia.");
  v(true, 'clin', "L'endobrachyœsophage (de Barrett) correspond au remplacement de l'épithélium malpighien de l'œsophage distal par un épithélium glandulaire.", "Il est favorisé par le reflux chronique.");
  v(true, 'rap', "Dans le médiastin postérieur, l'œsophage est accompagné des nerfs vagues.", "Ils forment le plexus œsophagien sur sa paroi.");
  v(true, 'num', "L'œsophage abdominal mesure seulement 1 à 2,5 cm.", "Il est court, entre le hiatus et le cardia.");

  /* ---------------- Thymus, gros vaisseaux et nerfs du médiastin ---------------- */
  v = add('vaisseaux', SY('médiastin supérieur'));
  v(true, 'def', "Le thymus est situé dans le médiastin supérieur et antérieur.", "Il est volumineux chez l'enfant et involue après la puberté (remplacé par de la graisse).");
  v(true, 'def', "Le thymus participe à la maturation des lymphocytes T.", "C'est un organe lymphoïde primaire.");
  v(true, 'def', "La veine brachio-céphalique gauche est plus longue et plus oblique que la droite.", "Elle croise en avant les branches de la crosse aortique.");
  v(true, 'def', "Les deux veines brachio-céphaliques s'unissent derrière le 1er cartilage costal droit pour former la VCS.", "La VCS descend ensuite à droite de l'aorte ascendante.");
  v(true, 'def', "La veine cave supérieure se jette dans l'atrium droit au niveau du 3e cartilage costal droit.", "Elle reçoit la crosse de l'azygos juste avant d'entrer dans le péricarde.");
  v(false, 'lr', "La veine cave supérieure est située à gauche de l'aorte ascendante.", "Elle est à droite de l'aorte ascendante.");
  v(true, 'def', "Les branches de la crosse aortique sont, de droite à gauche, le tronc brachio-céphalique, l'artère carotide commune gauche et l'artère subclavière gauche.", "Le tronc brachio-céphalique se divise en subclavière et carotide commune droites.");
  v(false, 'vasc', "L'artère subclavière droite naît directement de la crosse de l'aorte.", "Elle naît du tronc brachio-céphalique ; c'est la subclavière gauche qui naît de la crosse.");
  v(true, 'num', "La crosse de l'aorte commence et se termine au niveau du plan de l'angle sternal (T4-T5).", "Elle monte dans le médiastin supérieur entre les deux.");
  v(true, 'def', "Le ligament artériel relie la crosse aortique à l'artère pulmonaire gauche.", "C'est le reliquat du conduit artériel fœtal.");
  v(true, 'nerf', "Le nerf laryngé récurrent gauche passe sous la crosse de l'aorte, à gauche du ligament artériel.", "Il peut être lésé par un anévrisme de la crosse (voix rauque).");
  v(true, 'nerf', "Les nerfs phréniques passent en avant des hiles pulmonaires.", "Les nerfs vagues passent en arrière des hiles.");
  v(false, 'nerf', "Les nerfs vagues passent en avant des hiles pulmonaires.", "Ils passent en arrière des hiles ; les phréniques en avant.");
  v(true, 'nerf', "Les nerfs phréniques cheminent entre le péricarde fibreux et la plèvre médiastinale.", "Ils sont accompagnés des vaisseaux péricardiaco-phréniques.");
  v(true, 'nerf', "Le nerf phrénique droit longe la veine brachio-céphalique droite, la VCS puis l'atrium droit.", "Il traverse ensuite le diaphragme avec la VCI ou à côté d'elle.");
  v(true, 'rap', "Sur la face gauche de la crosse aortique, le nerf phrénique gauche est en avant du nerf vague gauche.", "Le vague gauche croise la crosse en arrière du phrénique et donne alors le récurrent gauche.");
  v(false, 'nerf', "Les nerfs phréniques naissent des racines C7 et C8.", "Ils naissent principalement de C4, avec des contributions de C3 et C5.");
  v(true, 'vasc', "L'artère carotide commune gauche naît directement de la crosse de l'aorte.", "La droite naît du tronc brachio-céphalique.");
  v(true, 'clin', "Une compression de la veine cave supérieure donne un œdème du visage et du cou et une circulation veineuse collatérale thoracique.", "C'est le syndrome cave supérieur, souvent dû à une tumeur médiastinale.");
  v(true, 'vasc', "Le thymus est vascularisé principalement par des branches des artères thoraciques internes.", "Ses veines rejoignent surtout la veine brachio-céphalique gauche.");
  v(false, 'def', "Le thymus augmente de volume tout au long de la vie adulte.", "Il involue après la puberté et est progressivement remplacé par de la graisse.");
  v(true, 'rap', "Le tronc brachio-céphalique passe en avant puis à droite de la trachée.", "Il monte vers l'articulation sterno-claviculaire droite.");

  /* ---------------- Péricarde et médiastin antérieur ---------------- */
  v = add('pericarde', SY('le péricarde'));
  v(true, 'def', "Le péricarde comprend un péricarde fibreux externe et un péricarde séreux à deux feuillets.", "Le feuillet viscéral du péricarde séreux est l'épicarde.");
  v(true, 'def', "La cavité péricardique se situe entre les feuillets pariétal et viscéral du péricarde séreux.", "Elle contient une fine lame de liquide qui permet le glissement du cœur.");
  v(false, 'def', "Le péricarde fibreux recouvre directement le myocarde.", "Il est externe ; c'est le feuillet viscéral du péricarde séreux (épicarde) qui recouvre le myocarde.");
  v(true, 'rap', "Le péricarde fibreux est solidement fixé au centre tendineux du diaphragme.", "Par le ligament péricardo-phrénique ; il est aussi relié au sternum par les ligaments sterno-péricardiques.");
  v(true, 'def', "Le sinus transverse du péricarde passe en arrière de l'aorte ascendante et du tronc pulmonaire.", "Il passe en avant de la VCS et des atriums ; le chirurgien y glisse un doigt ou une pince.");
  v(true, 'def', "Le sinus oblique du péricarde est situé en arrière de l'atrium gauche, entre les veines pulmonaires.", "C'est un cul-de-sac fermé.");
  v(false, 'def', "Le sinus oblique passe entre l'aorte et la veine cave supérieure.", "C'est le sinus transverse qui sépare les gros vaisseaux artériels (aorte, tronc pulmonaire) des veines ; le sinus oblique est derrière l'atrium gauche.");
  v(true, 'clin', "La tamponnade est une compression du cœur par un épanchement dans la cavité péricardique.", "Le péricarde fibreux, peu extensible, empêche le cœur de se remplir.");
  v(true, 'clin', "La ponction péricardique se fait habituellement par voie sous-xiphoïdienne, en visant l'épaule gauche.", "On évite ainsi la plèvre et l'artère thoracique interne.");
  v(true, 'nerf', "Le péricarde fibreux et le feuillet pariétal sont innervés par les nerfs phréniques.", "La douleur péricarditique peut donc être projetée à l'épaule.");
  v(false, 'nerf', "Le péricarde pariétal est insensible à la douleur.", "Innervé par les nerfs phréniques (somatiques), il est sensible : la péricardite est douloureuse.");
  v(true, 'vasc', "Le péricarde est vascularisé notamment par les artères péricardiaco-phréniques, branches des thoraciques internes.", "Elles accompagnent les nerfs phréniques.");
  v(true, 'def', "Le médiastin antérieur est situé entre le sternum et le péricarde.", "Il contient de la graisse, les ligaments sterno-péricardiques, des nœuds lymphatiques et, chez l'enfant, le bas du thymus.");
  v(true, 'clin', "Dans la péricardite, on peut entendre un frottement péricardique à l'auscultation.", "Il est dû au frottement des feuillets inflammés.");
  v(false, 'rap', "Le péricarde est situé dans le médiastin postérieur.", "Il est dans le médiastin moyen, avec le cœur et les racines des gros vaisseaux.");
  v(true, 'def', "Le péricarde fibreux se continue avec l'adventice des gros vaisseaux à la base du cœur.", "Il fixe ainsi le cœur dans le médiastin.");
  v(true, 'num', "La cavité péricardique contient normalement environ 15 à 50 ml de liquide.", "Au-delà, on parle d'épanchement péricardique.");
  v(true, 'rap', "Latéralement, le péricarde est en rapport avec la plèvre médiastinale et les nerfs phréniques.", "Le phrénique est pris entre péricarde et plèvre.");
  v(false, 'def', "Le sinus transverse du péricarde est un reliquat embryonnaire sans intérêt chirurgical.", "Il est très utile en chirurgie cardiaque : il permet de clamper l'aorte et le tronc pulmonaire.");
  v(true, 'clin', "Un épanchement péricardique abondant augmente la taille de la silhouette cardiaque sur la radiographie.", "Elle prend un aspect « en carafe ».");
  v(true, 'def', "Le médiastin moyen contient le cœur, le péricarde et les racines des gros vaisseaux.", "Ainsi que les nerfs phréniques.");
  v(true, 'rap', "La face postérieure du péricarde répond à l'œsophage et à l'aorte descendante.", "Par l'intermédiaire du médiastin postérieur.");
  v(true, 'def', "Le feuillet pariétal du péricarde séreux tapisse la face interne du péricarde fibreux.", "Il se réfléchit sur les gros vaisseaux pour devenir le feuillet viscéral.");
  v(false, 'def', "Le liquide péricardique est situé entre le péricarde fibreux et le feuillet pariétal du péricarde séreux.", "Il est situé entre les feuillets pariétal et viscéral du péricarde séreux.");

  /* ---------------- Aorte thoracique, azygos, conduit thoracique ---------------- */
  v = add('medpost', SY('médiastin postérieur'));
  v(true, 'num', "L'aorte thoracique descendante s'étend de T4 jusqu'au hiatus aortique en T12.", "Elle descend à gauche des corps vertébraux puis se rapproche de la ligne médiane.");
  v(true, 'vasc', "L'aorte thoracique donne les artères intercostales postérieures des 3e à 11e espaces.", "Ainsi que les artères subcostales, bronchiques, œsophagiennes et phréniques supérieures.");
  v(true, 'vasc', "Les artères bronchiques gauches naissent habituellement de l'aorte thoracique.", "La droite naît souvent d'une artère intercostale postérieure.");
  v(false, 'vasc', "Les artères bronchiques naissent du tronc pulmonaire.", "Elles naissent de l'aorte thoracique (circulation nutritive) ; le tronc pulmonaire assure la circulation fonctionnelle.");
  v(true, 'vasc', "La veine azygos monte à droite des corps vertébraux thoraciques.", "Elle naît dans l'abdomen (lombaire ascendante droite, subcostale droite).");
  v(true, 'vasc', "La crosse de la veine azygos enjambe le pédicule pulmonaire droit et se jette dans la VCS.", "Elle passe au niveau de T4.");
  v(false, 'vasc', "La veine azygos se jette dans la veine brachio-céphalique gauche.", "Elle se jette dans la veine cave supérieure.");
  v(true, 'vasc', "La veine hémi-azygos monte à gauche puis croise la colonne derrière l'aorte pour rejoindre l'azygos.", "Vers T8-T9.");
  v(true, 'vasc', "La veine hémi-azygos accessoire draine les espaces intercostaux supérieurs gauches.", "Elle rejoint l'azygos vers T7-T8.");
  v(true, 'lymph', "Le conduit thoracique commence dans l'abdomen par la citerne du chyle, vers L1-L2.", "Il traverse le hiatus aortique avec l'aorte.");
  v(true, 'lymph', "Dans le thorax inférieur, le conduit thoracique monte entre l'aorte et la veine azygos, en arrière de l'œsophage.", "Il passe ensuite à gauche vers T4-T5.");
  v(true, 'lymph', "Le conduit thoracique se termine dans l'angle de jonction des veines jugulaire interne et subclavière gauches.", "Au confluent veineux jugulo-subclavier gauche.");
  v(false, 'lymph', "Le conduit thoracique se termine dans le confluent veineux jugulo-subclavier droit.", "Il se termine à gauche ; à droite se termine le conduit lymphatique droit.");
  v(true, 'lymph', "Le conduit thoracique draine la lymphe de tout le corps sauf le quadrant supérieur droit.", "Celui-ci (moitié droite de la tête, du cou et du thorax, membre supérieur droit) est drainé par le conduit lymphatique droit.");
  v(true, 'clin', "Une lésion du conduit thoracique peut provoquer un chylothorax.", "Un épanchement de lymphe laiteuse dans la plèvre.");
  v(true, 'def', "Le médiastin postérieur contient l'œsophage, l'aorte descendante, le système azygos, le conduit thoracique et les nerfs vagues.", "Ainsi que des nœuds lymphatiques ; les troncs sympathiques sont juste latéraux.");
  v(true, 'nerf', "Les troncs sympathiques thoraciques cheminent sur les têtes des côtes.", "Ils donnent les nerfs splanchniques thoraciques.");
  v(false, 'nerf', "Le nerf grand splanchnique naît des ganglions thoraciques T10 et T11.", "Il naît des ganglions T5 à T9 ; le petit splanchnique naît de T10-T11.");
  v(true, 'def', "Le médiastin postérieur est situé en arrière du péricarde et du diaphragme, en avant des vertèbres T5 à T12.", "Il communique en haut avec le médiastin supérieur.");
  v(true, 'clin', "La dissection aortique est un décollement de l'intima qui crée un faux chenal dans la paroi de l'aorte.", "Elle provoque une douleur thoracique brutale irradiant dans le dos.");
  v(true, 'vasc', "Les veines intercostales postérieures droites se jettent dans la veine azygos.", "La première rejoint la veine brachio-céphalique droite.");
  v(false, 'rap', "L'aorte thoracique descendante est située à droite de l'œsophage dans tout son trajet.", "Elle est d'abord à gauche puis passe en arrière de l'œsophage dans le thorax inférieur.");
  v(true, 'vasc', "Le système azygos peut servir de voie de dérivation entre VCI et VCS.", "En cas d'obstruction de l'une d'elles.");
  v(true, 'def', "Le conduit thoracique contient de la lymphe riche en graisses venant de l'intestin (chyle).", "D'où l'aspect laiteux d'un chylothorax.");
  v(true, 'num', "Le conduit thoracique mesure environ 40 cm.", "Il traverse l'abdomen, le thorax et la base du cou.");

  ANAT.register('thorax', { vf: out });
})();
