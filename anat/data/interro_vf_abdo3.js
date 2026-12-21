/* Prépa interro · Abdomen : V/F de niveau interro (lot 3 : paroi, péritoine, reins, diaphragme, foie, vaisseaux,
   plexus lombaire et système nerveux autonome, d'après le chapitre « aorte, VCI, plexus nerveux »). */
(function () {
  const SY = c => `Syllabus « L'abdomen », chapitre ${c}`;
  const CH = p => `Diaporama « Aorte, VCI, plexus nerveux », p. ${p}`;
  const out = []; let n = 0;
  const add = (ch, src) => (a, trap, s, exp, src2) => out.push({ id: 'iva3' + String(++n).padStart(3, '0'), ch, a, trap, s, src: src2 || src, scope: 'interro',
    exp: `<p><b>${a ? 'Vrai' : 'Faux'}.</b> ${exp}</p>` });

  /* ---------------- Paroi antéro-latérale, canal inguinal, bassin ---------------- */
  let v = add('paroi', SY('Paroi abdominale'));
  v(true, 'def', "Le muscle droit de l'abdomen présente des intersections tendineuses.", "Habituellement trois, adhérentes au feuillet antérieur de la gaine : elles dessinent les « carrés » de l'abdomen.");
  v(true, 'def', "Le muscle droit s'étend des cartilages costaux 5 à 7 et du processus xiphoïde jusqu'au pubis.", "Il s'insère en bas sur la crête pubienne et la symphyse.");
  v(false, 'def', "La ligne arquée se situe au niveau du processus xiphoïde.", "Elle se situe environ à mi-distance entre l'ombilic et le pubis ; en dessous, la gaine des droits n'a plus de feuillet postérieur aponévrotique.");
  v(true, 'def', "La ligne semi-lunaire correspond au bord latéral du muscle droit.", "Elle peut être le siège d'une hernie de Spiegel.");
  v(true, 'def', "Le fascia spermatique externe dérive de l'aponévrose du muscle oblique externe.", "Le muscle crémaster dérive de l'oblique interne, le fascia spermatique interne du fascia transversalis.");
  v(false, 'def', "Le muscle crémaster provient du muscle transverse de l'abdomen.", "Il provient du muscle oblique interne.");
  v(true, 'def', "Le cordon spermatique contient le conduit déférent, l'artère testiculaire et le plexus veineux pampiniforme.", "On y trouve aussi l'artère du conduit déférent, des lymphatiques et des nerfs.");
  v(false, 'nerf', "Le nerf ilio-inguinal entre dans le canal inguinal par l'anneau inguinal profond.", "Il entre dans le canal par sa paroi (entre les muscles) et en sort par l'anneau superficiel, sans passer par l'anneau profond.");
  v(true, 'clin', "La hernie inguinale indirecte congénitale est liée à la persistance du processus vaginal.", "Le sac herniaire suit alors le trajet du cordon et peut atteindre le scrotum.");
  v(true, 'clin', "La hernie fémorale (crurale) passe sous le ligament inguinal, médialement à la veine fémorale.", "Elle est plus fréquente chez la femme et s'étrangle facilement.");
  v(false, 'clin', "La hernie fémorale apparaît au-dessus du ligament inguinal.", "Elle apparaît sous le ligament inguinal ; la hernie inguinale, elle, est au-dessus.");
  v(true, 'nerf', "La peau de la région ombilicale correspond au dermatome T10.", "La paroi antérieure est innervée par les nerfs T7 à T12 et L1.");
  v(true, 'vasc', "L'artère épigastrique inférieure naît de l'artère iliaque externe.", "Elle monte dans la gaine des droits et s'anastomose avec l'épigastrique supérieure, branche de la thoracique interne.");
  v(false, 'vasc', "L'artère épigastrique supérieure est une branche de l'artère iliaque externe.", "Elle est la branche terminale de l'artère thoracique interne.");
  v(true, 'def', "L'os coxal est formé de trois os soudés : ilium, ischium et pubis.", "Ils se rejoignent au niveau de l'acétabulum.");
  v(true, 'def', "La ligne blanche s'étend du processus xiphoïde à la symphyse pubienne.", "Elle est formée par l'entrecroisement des aponévroses des muscles larges.");

  /* ---------------- Péritoine ---------------- */
  v = add('peritoine', SY('Péritoine'));
  v(true, 'perit', "Chez l'homme, la cavité péritonéale est entièrement close.", "Chez la femme, elle communique avec l'extérieur par les trompes utérines, l'utérus et le vagin.");
  v(true, 'perit', "Le mésocôlon transverse sépare la cavité péritonéale en étages sus- et sous-mésocolique.", "L'étage sus-mésocolique contient le foie, l'estomac et la rate.");
  v(true, 'clin', "Le récessus hépato-rénal (de Morison) est la zone la plus déclive de l'étage sus-mésocolique en décubitus dorsal.", "Les liquides (sang, pus) s'y collectent.");
  v(false, 'perit', "Les gouttières paracoliques sont situées entre les côlons et la ligne médiane.", "Elles sont latérales aux côlons ascendant et descendant, entre ceux-ci et la paroi.");
  v(true, 'perit', "Le ligament gastro-colique fait partie du grand omentum.", "C'est la portion du grand omentum tendue entre la grande courbure et le côlon transverse.");
  v(true, 'nerf', "Le péritoine pariétal est innervé par des nerfs somatiques : sa douleur est bien localisée.", "Le péritoine viscéral, à innervation autonome, donne une douleur mal localisée.");
  v(false, 'nerf', "Le péritoine viscéral est très sensible à la coupure et à la chaleur.", "Il est peu sensible à ces stimuli ; il réagit surtout à l'étirement et à l'ischémie.");
  v(true, 'perit', "Le vestibule de la bourse omentale fait suite au foramen omental.", "La bourse omentale se prolonge ensuite derrière l'estomac jusqu'à la rate.");
  v(true, 'perit', "Le ligament hépato-duodénal est le bord libre du petit omentum.", "Il contient le pédicule hépatique.");
  v(false, 'perit', "Le ligament falciforme relie la petite courbure de l'estomac au foie.", "Il relie le foie à la paroi abdominale antérieure et au diaphragme ; la petite courbure est reliée au foie par le petit omentum.");
  v(true, 'clin', "L'ascite est une accumulation de liquide dans la cavité péritonéale.", "Elle s'observe notamment dans la cirrhose avec hypertension portale.");
  v(true, 'perit', "Le péritoine pariétal tapisse la face profonde de la paroi abdominale.", "Le péritoine viscéral recouvre les organes ; les deux feuillets sont en continuité par les mésos et ligaments.");
  v(false, 'perit', "Les reins sont des organes intrapéritonéaux.", "Ils sont rétropéritonéaux (primaires), dans la loge rénale.");

  /* ---------------- Reins, uretères, surrénales ---------------- */
  v = add('rein', SY('Rein'));
  v(true, 'num', "Le rein mesure environ 11 à 12 cm de hauteur et pèse environ 150 g.", "Il a la forme d'un haricot, hile tourné en dedans.");
  v(true, 'def', "Le rein est entouré, de dedans en dehors, par la capsule fibreuse, la graisse périrénale, le fascia rénal et la graisse pararénale.", "Le fascia rénal (de Gerota) entoure rein, graisse périrénale et surrénale.");
  v(true, 'vasc', "L'artère rénale droite passe en arrière de la veine cave inférieure.", "Elle est plus longue que la gauche.");
  v(true, 'vasc', "Les artères segmentaires du rein sont de type terminal.", "L'occlusion d'une artère segmentaire entraîne un infarctus du segment correspondant.");
  v(false, 'def', "Les pyramides rénales appartiennent au cortex.", "Elles constituent la médulla ; le cortex les coiffe et s'insinue entre elles (colonnes rénales).");
  v(true, 'def', "Les colonnes rénales (de Bertin) sont des prolongements du cortex entre les pyramides.", "Elles contiennent les vaisseaux interlobaires.");
  v(true, 'num', "L'uretère mesure environ 25 cm.", "Il comprend une partie abdominale et une partie pelvienne.");
  v(true, 'clin', "L'uretère présente trois rétrécissements : jonction pyélo-urétérale, croisement des vaisseaux iliaques et jonction urétéro-vésicale.", "Ce sont les sites habituels de blocage des calculs.");
  v(true, 'clin', "La douleur de la colique néphrétique irradie de la région lombaire vers l'aine et les organes génitaux.", "Elle suit le trajet de l'uretère et les dermatomes T11 à L2.");
  v(false, 'def', "La glande surrénale droite est semi-lunaire et la gauche pyramidale.", "C'est l'inverse : la droite est pyramidale, la gauche semi-lunaire.");
  v(true, 'vasc', "Chaque glande surrénale reçoit trois artères : supérieure, moyenne et inférieure.", "Elles viennent respectivement de la phrénique inférieure, de l'aorte et de l'artère rénale.");
  v(true, 'def', "La surrénale est séparée du rein par une cloison du fascia rénal.", "Elle ne suit donc pas le rein en cas de ptôse rénale.");
  v(false, 'nerf', "La médullosurrénale est innervée par des fibres sympathiques post-ganglionnaires.", "Elle reçoit directement des fibres pré-ganglionnaires : ses cellules sont l'équivalent de neurones post-ganglionnaires.");

  /* ---------------- Diaphragme, paroi postérieure ---------------- */
  v = add('diaphragme', SY('Diaphragme'));
  v(true, 'def', "Le diaphragme comprend une partie sternale, une partie costale et une partie lombaire.", "Toutes convergent vers le centre tendineux.");
  v(true, 'def', "La partie lombaire du diaphragme comprend les piliers et les ligaments arqués.", "Le ligament arqué médial passe en arc devant le psoas, le latéral devant le carré des lombes.");
  v(true, 'def', "Le ligament arqué médian réunit les deux piliers en avant de l'aorte.", "Il forme le bord antérieur du hiatus aortique.");
  v(false, 'def', "Le centre tendineux du diaphragme est une lame musculaire contractile.", "C'est une aponévrose en forme de trèfle, sur laquelle s'insèrent les fibres musculaires.");
  v(true, 'def', "La contraction du diaphragme abaisse les coupoles et provoque l'inspiration.", "Le volume thoracique augmente et la pression intra-abdominale aussi.");
  v(false, 'num', "Lors de l'inspiration, le foramen de la veine cave inférieure se rétrécit.", "Il s'élargit, car il est situé dans le centre tendineux, tiré par la contraction : le retour veineux est favorisé.");
  v(true, 'clin', "La hernie diaphragmatique congénitale passe le plus souvent par le trigone lombo-costal gauche (de Bochdalek).", "Elle peut comprimer le poumon et entraîner une hypoplasie pulmonaire.");
  v(true, 'def', "La fente sterno-costale (de Larrey) livre passage aux vaisseaux épigastriques supérieurs.", "Elle peut être le siège d'une hernie rétro-xiphoïdienne (de Morgagni).");
  v(true, 'vasc', "Les artères phréniques inférieures sont les premières branches de l'aorte abdominale.", "Elles donnent aussi les artères surrénales supérieures.");
  v(false, 'nerf', "Le nerf phrénique est uniquement moteur.", "Il est moteur et sensitif (partie centrale du diaphragme, plèvres et péritoine diaphragmatiques).");
  v(true, 'clin', "Une paralysie du nerf phrénique entraîne une surélévation de la coupole correspondante.", "Elle se voit sur une radiographie de thorax.");
  v(true, 'def', "Le muscle psoas s'insère sur les vertèbres T12 à L5 et se termine sur le petit trochanter.", "Il fléchit la cuisse ; il forme avec l'iliaque le muscle ilio-psoas.");
  v(true, 'def', "Le muscle carré des lombes s'étend de la crête iliaque à la 12e côte.", "Il stabilise la 12e côte pendant l'inspiration et incline le tronc.");
  v(false, 'rap', "Le muscle iliaque tapisse la face postérieure de l'os sacrum.", "Il tapisse la fosse iliaque de l'os coxal.");
  v(true, 'nerf', "La sensibilité de la périphérie du diaphragme est assurée par les nerfs intercostaux inférieurs.", "Le centre dépend du nerf phrénique : d'où la douleur projetée à l'épaule.");
  v(true, 'clin', "Le hoquet correspond à des contractions spasmodiques involontaires du diaphragme.", "Il est lié à une irritation du nerf phrénique ou de son centre réflexe.");

  /* ---------------- Foie et voies biliaires ---------------- */
  v = add('foie', SY('Foie'));
  v(true, 'num', "Le foie pèse environ 1,5 kg : c'est le plus volumineux des viscères.", "Il occupe surtout l'hypochondre droit et l'épigastre.");
  v(true, 'def', "La segmentation de Couinaud divise le foie en huit segments.", "Elle repose sur la distribution des pédicules portaux et des veines hépatiques ; le segment I correspond au lobe caudé.");
  v(false, 'def', "La séparation fonctionnelle entre foie droit et foie gauche passe par le ligament falciforme.", "Elle passe par la ligne vésicule biliaire / VCI (ligne de Cantlie) ; le ligament falciforme ne sépare que les lobes anatomiques.");
  v(true, 'vasc', "Le foie reçoit environ les trois quarts de son sang par la veine porte.", "Le reste, plus riche en oxygène, vient de l'artère hépatique propre.");
  v(true, 'def', "Le ligament veineux est le reliquat du conduit veineux (d'Arantius).", "Pendant la vie fœtale, ce conduit court-circuite le foie entre la veine ombilicale et la VCI.");
  v(true, 'clin', "Le fond de la vésicule biliaire se projette à l'extrémité du 9e cartilage costal droit.", "C'est le point de Murphy, douloureux dans la cholécystite.");
  v(true, 'def', "La vésicule biliaire comprend un fond, un corps et un col.", "Le col se prolonge par le conduit cystique, dont la muqueuse forme une valve spirale.");
  v(false, 'num', "La vésicule biliaire contient normalement 1 à 2 litres de bile.", "Sa capacité est d'environ 30 à 50 ml ; elle concentre la bile.");
  v(true, 'clin', "La douleur de la cholécystite peut être projetée à l'épaule droite.", "L'inflammation irrite le diaphragme, innervé par le nerf phrénique (C3 à C5).");
  v(true, 'def', "Le foie est entouré d'une capsule fibreuse (de Glisson).", "Elle accompagne les pédicules portaux dans le parenchyme.");

  /* ---------------- Aorte, VCI, système porte ---------------- */
  v = add('vaisseaux', CH(1));
  v(true, 'def', "L'aorte abdominale s'étend du hiatus aortique (T12) jusqu'à sa bifurcation en L4.", "Elle descend en avant des corps vertébraux, légèrement à gauche de la ligne médiane.");
  v(true, 'vasc', "Les artères lombaires naissent de la face postérieure de l'aorte abdominale.", "Il y en a habituellement quatre paires.");
  v(true, 'vasc', "L'artère sacrale médiane naît de la face postérieure de l'aorte, juste au-dessus de sa bifurcation.", "Elle descend sur la face antérieure du sacrum.");
  v(false, 'vasc', "Les artères gonadiques naissent de l'artère mésentérique inférieure.", "Elles naissent de la face antérieure de l'aorte, sous les artères rénales (vers L2).");
  v(true, 'clin', "La plupart des anévrismes de l'aorte abdominale sont situés sous l'origine des artères rénales.", "On parle d'anévrismes sous-rénaux.");
  v(true, 'vasc', "La veine cave inférieure se forme en regard de L5 par la réunion des veines iliaques communes.", "Elle monte à droite de l'aorte.", CH(9));
  v(true, 'vasc', "Les anastomoses porto-caves se situent au niveau de l'œsophage, du rectum, de l'ombilic et de l'espace rétropéritonéal.", "Elles se dilatent en cas d'hypertension portale.", SY('Vaisseaux'));
  v(true, 'clin', "La tête de méduse correspond à la dilatation des veines para-ombilicales en cas d'hypertension portale.", "Les veines para-ombilicales cheminent dans le ligament rond.", SY('Vaisseaux'));
  v(false, 'vasc', "La veine porte se jette dans la veine cave inférieure au niveau du hile du foie.", "La veine porte se ramifie dans le foie ; c'est le sang des veines hépatiques qui rejoint la VCI.", SY('Vaisseaux'));
  v(true, 'vasc', "Les veines lombaires ascendantes relient la veine cave inférieure au système azygos.", "C'est une voie d'anastomose cavo-cave en cas d'obstruction de la VCI.", CH(9));

  /* ---------------- Plexus lombaire et système nerveux autonome ---------------- */
  v = add('plexus', CH(18));
  v(true, 'def', "Le plexus lombaire est formé par les rameaux antérieurs des nerfs L1 à L4.", "Il reçoit souvent une contribution de T12 et se forme dans l'épaisseur du muscle psoas.");
  v(true, 'nerf', "Le nerf ilio-hypogastrique naît de L1 et donne un rameau latéral et un rameau médial.", "Le rameau latéral innerve la peau supéro-latérale de la cuisse (région glutéale), le médial la peau sus-pubienne.");
  v(true, 'nerf', "Le nerf ilio-inguinal (L1) accompagne le cordon spermatique ou le ligament rond.", "Il innerve la peau de la partie proximo-médiale de la cuisse et du scrotum ou des grandes lèvres.");
  v(false, 'nerf', "Le nerf génito-fémoral naît de L4 et L5.", "Il naît de L1 et L2 ; il traverse la face antérieure du psoas.");
  v(true, 'nerf', "La branche génitale du nerf génito-fémoral accompagne le cordon spermatique et innerve le muscle crémaster.", "Elle est à la base du réflexe crémastérien.");
  v(true, 'nerf', "La branche fémorale du nerf génito-fémoral innerve la peau située sous le ligament inguinal.", "Elle passe sous le ligament inguinal avec l'artère fémorale.");
  v(true, 'nerf', "Le nerf cutané latéral de la cuisse (L2-L3) passe sous le ligament inguinal et innerve la peau antéro-latérale de la cuisse.", "Sa compression près de l'épine iliaque antéro-supérieure donne la méralgie paresthésique.");
  v(false, 'nerf', "Le nerf obturateur descend le long du bord latéral du muscle psoas.", "Il descend le long du bord médial du psoas puis dans le petit bassin ; c'est le nerf fémoral qui longe le bord latéral.");
  v(true, 'nerf', "Le nerf obturateur innerve les muscles adducteurs de la cuisse.", "Il gagne la cuisse par le canal obturateur.");
  v(true, 'nerf', "Le nerf fémoral (L2-L4) descend le long du bord latéral du psoas.", "Il innerve les muscles iliaque, fléchisseurs de la cuisse et extenseurs du genou (quadriceps).");
  v(false, 'nerf', "Le nerf fémoral innerve les muscles adducteurs de la cuisse.", "Les adducteurs dépendent du nerf obturateur ; le fémoral innerve surtout le quadriceps et l'ilio-psoas.");
  v(true, 'def', "Les nerfs autonomes de la cavité abdominale comprennent le système sympathique, le système parasympathique et les plexus autonomes.", "Les plexus pré-aortiques mêlent fibres sympathiques et parasympathiques.", CH(19));
  v(true, 'def', "Les nerfs splanchniques thoraciques relient les ganglions paravertébraux aux ganglions pré-aortiques.", "Leurs fibres pré-ganglionnaires traversent la chaîne sans y faire synapse.", CH(22));
  v(true, 'nerf', "Le nerf grand splanchnique naît des 5e à 9e ganglions thoraciques et rejoint le ganglion cœliaque.", "C'est le plus volumineux des nerfs splanchniques.", CH(22));
  v(false, 'nerf', "Le nerf petit splanchnique naît des 5e à 9e ganglions thoraciques.", "Il naît des 10e et 11e ganglions thoraciques et rejoint le ganglion aortico-rénal.", CH(22));
  v(true, 'nerf', "Le nerf splanchnique imus naît du 12e ganglion thoracique.", "Il rejoint un ganglion prévertébral (plexus rénal).", CH(22));
  v(true, 'nerf', "Les nerfs splanchniques thoraciques traversent le pilier homolatéral du diaphragme.", "Ils gagnent ainsi la cavité abdominale.", CH(22));
  v(true, 'nerf', "Le plexus cœliaque reçoit des fibres des nerfs vagues et des nerfs grand et petit splanchniques.", "Il comprend deux ganglions cœliaques, autour de l'origine du tronc cœliaque.", CH(29));
  v(true, 'nerf', "Le plexus mésentérique supérieur reçoit des fibres parasympathiques des nerfs vagues.", "Il reçoit aussi des fibres sympathiques des nerfs petit splanchnique et splanchnique imus, et un contingent du plexus cœliaque.", CH(29));
  v(false, 'nerf', "Le plexus mésentérique inférieur reçoit ses fibres sympathiques des nerfs grands splanchniques.", "Il reçoit des fibres du plexus intermésentérique et des nerfs splanchniques lombaires.", CH(29));
  v(true, 'nerf', "Le plexus intermésentérique est situé entre l'AMS et l'AMI.", "Il donne naissance aux plexus rénaux, gonadiques et urétériques.", CH(29));
  v(true, 'nerf', "Le plexus hypogastrique supérieur est situé en avant de la bifurcation aortique.", "Il est en continuité avec le plexus mésentérique inférieur.", CH(30));
  v(true, 'nerf', "Le plexus hypogastrique inférieur est formé notamment par le nerf hypogastrique issu du plexus hypogastrique supérieur.", "Il reçoit aussi les nerfs splanchniques pelviens (parasympathiques S2 à S4).", CH(30));
  v(false, 'nerf', "Le plexus hypogastrique supérieur est situé en arrière du rectum, contre le coccyx.", "Il est en avant de la bifurcation aortique et du promontoire ; le plexus hypogastrique inférieur est pelvien, de part et d'autre du rectum.", CH(30));
  v(true, 'nerf', "Les fibres sympathiques pré-ganglionnaires des nerfs splanchniques font synapse dans les ganglions pré-aortiques.", "Les fibres post-ganglionnaires suivent ensuite les artères jusqu'aux viscères.", CH(22));
  v(true, 'nerf', "L'innervation parasympathique du tube digestif abdominal est assurée par les nerfs vagues jusqu'au côlon transverse environ.", "Au-delà, elle dépend des nerfs splanchniques pelviens (S2 à S4).", CH(19));
  v(false, 'nerf', "Les nerfs splanchniques pelviens appartiennent au système sympathique.", "Ce sont des nerfs parasympathiques (S2 à S4) ; les nerfs splanchniques thoraciques et lombaires sont sympathiques.", CH(30));
  v(true, 'nerf', "Les troncs sympathiques lombaires cheminent le long du bord médial du psoas, sur les corps vertébraux.", "À droite derrière la VCI, à gauche le long de l'aorte.", CH(19));
  v(true, 'def', "Le tronc lombo-sacral (L4-L5) relie le plexus lombaire au plexus sacral.", "Il descend dans le pelvis devant l'aileron sacré.", CH(18));
  v(true, 'clin', "La douleur viscérale de l'abdomen est ressentie dans les dermatomes des segments qui reçoivent ses afférences sympathiques.", "Exemple : estomac à l'épigastre (T6-T9), intestin grêle à l'ombilic (T8-T10), côlon distal sous l'ombilic (T10-L1).", CH(19));

  ANAT.register('abdomen', { vf: out });
})();
