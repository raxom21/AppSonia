/* Prépa interro · Thorax : V/F de niveau interro (lot 3 : poumons, plèvres, cœur, conduction, coronaires et auscultation). */
(function () {
  const SY = c => `Syllabus « Anatomie du thorax », ${c}`;
  const out = []; let n = 0;
  const add = (ch, src) => (a, trap, s, exp) => out.push({ id: 'ivt3' + String(++n).padStart(3, '0'), ch, a, trap, s, src, scope: 'interro',
    exp: `<p><b>${a ? 'Vrai' : 'Faux'}.</b> ${exp}</p>` });

  /* ---------------- Poumons ---------------- */
  let v = add('poumons', SY('les poumons'));
  v(true, 'lr', "Le poumon droit possède trois lobes et deux fissures.", "Fissures oblique et horizontale ; le poumon gauche a deux lobes et une seule fissure (oblique).");
  v(true, 'def', "La lingula est une languette du lobe supérieur du poumon gauche.", "Elle est l'équivalent du lobe moyen droit.");
  v(true, 'def', "Le bord antérieur du poumon gauche présente l'incisure cardiaque.", "Elle est due à la déviation du cœur vers la gauche.");
  v(false, 'lr', "Le poumon droit est plus long et plus étroit que le poumon gauche.", "Il est plus court (coupole droite plus haute) et plus large (cœur dévié à gauche).");
  v(true, 'num', "La fissure horizontale du poumon droit suit approximativement la 4e côte.", "Elle sépare le lobe supérieur du lobe moyen.");
  v(true, 'def', "Au hile droit, la bronche du lobe supérieur naît au-dessus de l'artère pulmonaire (bronche épartérielle).", "Au hile gauche, l'artère pulmonaire est au-dessus de la bronche.");
  v(true, 'vasc', "Quatre veines pulmonaires ramènent le sang oxygéné vers l'atrium gauche.", "Deux par poumon, une supérieure et une inférieure.");
  v(false, 'vasc', "Les artères pulmonaires transportent du sang oxygéné.", "Elles transportent du sang désoxygéné du ventricule droit vers les poumons.");
  v(true, 'lymph', "La lymphe du poumon gagne les nœuds broncho-pulmonaires du hile puis les nœuds trachéo-bronchiques.", "Elle rejoint ensuite les troncs broncho-médiastinaux.");
  v(true, 'nerf', "La stimulation parasympathique (vague) provoque une bronchoconstriction.", "La stimulation sympathique entraîne une bronchodilatation.");

  /* ---------------- Plèvres ---------------- */
  v = add('plevre', SY('les plèvres'));
  v(true, 'def', "La plèvre pariétale comprend des parties costale, médiastinale, diaphragmatique et cervicale.", "La partie cervicale forme le dôme (cupule) pleural.");
  v(true, 'def', "La cavité pleurale est un espace virtuel situé entre les plèvres pariétale et viscérale.", "Elle contient une fine lame de liquide qui permet le glissement du poumon.");
  v(true, 'rap', "Le dôme pleural dépasse la 1re côte et remonte dans la base du cou.", "Il peut être blessé lors d'une ponction de la veine subclavière (pneumothorax).");
  v(true, 'def', "Le récessus costo-diaphragmatique est la partie la plus déclive de la cavité pleurale.", "Les épanchements s'y collectent en position debout.");
  v(true, 'num', "En arrière, la limite inférieure de la plèvre pariétale atteint environ la 12e côte.", "Elle croise la 8e côte sur la ligne médio-claviculaire et la 10e sur la ligne axillaire moyenne.");
  v(false, 'num', "La limite inférieure du poumon coïncide exactement avec celle de la plèvre pariétale.", "Le poumon s'arrête environ deux côtes plus haut que la plèvre (6e, 8e, 10e côtes), laissant les récessus.");
  v(true, 'def', "Le ligament pulmonaire est un repli pleural qui prolonge le hile vers le bas.", "Il est formé par l'accolement des deux feuillets de la plèvre médiastinale.");
  v(true, 'nerf', "La plèvre costale est innervée par les nerfs intercostaux.", "Sa douleur est vive et bien localisée.");
  v(true, 'nerf', "La plèvre médiastinale et la partie centrale de la plèvre diaphragmatique sont innervées par le nerf phrénique.", "La douleur peut alors être projetée à l'épaule.");
  v(false, 'nerf', "La plèvre viscérale est très sensible à la douleur.", "Elle reçoit une innervation autonome et est insensible à la douleur.");
  v(true, 'clin', "Le pneumothorax est la présence d'air dans la cavité pleurale.", "Le poumon se rétracte (collapsus) vers son hile.");
  v(true, 'clin', "L'hémothorax correspond à du sang dans la cavité pleurale.", "Il peut venir d'une lésion d'un vaisseau intercostal ou thoracique interne.");
  v(false, 'def', "La plèvre viscérale tapisse la face interne de la paroi thoracique.", "C'est la plèvre pariétale ; la plèvre viscérale recouvre le poumon et pénètre dans les fissures.");
  v(true, 'def', "La plèvre viscérale pénètre dans les fissures interlobaires.", "Elle recouvre chaque lobe.");
  v(true, 'def', "Le récessus costo-médiastinal se trouve en avant, derrière le sternum.", "Il est plus marqué à gauche, en regard de l'incisure cardiaque.");
  v(true, 'clin', "Le drainage d'un pneumothorax se fait au bord supérieur d'une côte.", "Pour épargner le paquet intercostal.");
  v(false, 'def', "Les deux cavités pleurales communiquent largement en avant du cœur.", "Elles sont indépendantes, séparées par le médiastin.");
  v(true, 'def', "Le poumon reste accolé à la paroi grâce à la pression négative de la cavité pleurale.", "Une entrée d'air supprime ce vide et le poumon se rétracte.");
  v(true, 'def', "La plèvre est une séreuse, comme le péricarde et le péritoine.", "Elle comprend un feuillet pariétal et un feuillet viscéral.");

  /* ---------------- Cœur : configuration et cavités ---------------- */
  v = add('coeur', SY('le cœur'));
  v(true, 'def', "L'atrium droit reçoit la VCS, la VCI et le sinus coronaire.", "Il communique avec le ventricule droit par l'orifice tricuspide.");
  v(true, 'def', "La fosse ovale du septum interatrial est le reliquat du foramen ovale fœtal.", "Son bord saillant est le limbe de la fosse ovale.");
  v(true, 'def', "La trabécule septo-marginale (bande modératrice) se trouve dans le ventricule droit.", "Elle relie le septum à la base du muscle papillaire antérieur.");
  v(false, 'def', "La valve mitrale possède trois cuspides.", "Elle en possède deux (antérieure et postérieure) ; la valve tricuspide en a trois.");
  v(true, 'def', "Les muscles pectinés tapissent la paroi de l'auricule droite.", "Ils s'arrêtent à la crête terminale.");
  v(true, 'num', "L'apex du cœur se projette dans le 5e espace intercostal gauche, sur la ligne médio-claviculaire.", "On y palpe le choc de pointe.");
  v(true, 'rap', "La face sterno-costale du cœur est formée surtout par le ventricule droit.", "La face diaphragmatique est formée surtout par le ventricule gauche.");
  v(true, 'def', "La base du cœur est formée principalement par l'atrium gauche.", "Elle regarde en arrière, vers l'œsophage.");
  v(false, 'def', "La paroi du ventricule droit est plus épaisse que celle du ventricule gauche.", "Le ventricule gauche, qui travaille à haute pression, a une paroi 2 à 3 fois plus épaisse.");
  v(true, 'def', "Le cône artériel (infundibulum) est la partie lisse du ventricule droit qui mène au tronc pulmonaire.", "Il est séparé de la partie trabéculée par la crête supraventriculaire.");

  /* ---------------- Cœur : squelette fibreux et conduction ---------------- */
  v = add('conduction', SY('le cœur, système de conduction'));
  v(true, 'def', "Le nœud sinu-atrial est situé dans la paroi de l'atrium droit, près de l'abouchement de la VCS.", "À l'extrémité supérieure de la crête terminale.");
  v(true, 'def', "Le nœud sinu-atrial est le pacemaker normal du cœur.", "Il impose le rythme sinusal.");
  v(false, 'def', "Le nœud atrio-ventriculaire est situé dans la paroi du ventricule gauche.", "Il est situé dans le septum interatrial, près de l'orifice du sinus coronaire (triangle de Koch).");
  v(true, 'def', "Le faisceau atrio-ventriculaire (de His) traverse le squelette fibreux du cœur.", "C'est normalement la seule connexion électrique entre atriums et ventricules.");
  v(true, 'def', "Le faisceau de His se divise en une branche droite et une branche gauche dans le septum interventriculaire.", "Elles se terminent par le réseau sous-endocardique (fibres de Purkinje).");
  v(true, 'def', "La branche droite du faisceau de His emprunte la trabécule septo-marginale.", "Elle gagne ainsi rapidement le muscle papillaire antérieur.");
  v(true, 'def', "Le squelette fibreux du cœur comprend quatre anneaux fibreux autour des orifices valvulaires.", "Ainsi que les trigones fibreux et la partie membraneuse des septums.");
  v(true, 'def', "Le squelette fibreux isole électriquement les atriums des ventricules.", "Il sert aussi d'insertion aux valves et au myocarde.");
  v(false, 'def', "Le squelette fibreux du cœur conduit l'influx électrique des atriums aux ventricules.", "Il est isolant ; seul le faisceau de His le traverse pour conduire l'influx.");
  v(true, 'vasc', "Le nœud sinu-atrial est vascularisé le plus souvent par une branche de l'artère coronaire droite.", "Dans environ 60 % des cas.");
  v(true, 'vasc', "L'artère du nœud atrio-ventriculaire naît le plus souvent de l'artère coronaire droite.", "Elle naît près de la croix du cœur, à l'origine de l'interventriculaire postérieure.");
  v(true, 'nerf', "La stimulation sympathique accélère la fréquence cardiaque.", "Les fibres viennent des segments T1 à T4 par les nerfs cardiaques.");
  v(true, 'nerf', "La stimulation parasympathique (nerfs vagues) ralentit la fréquence cardiaque.", "Elle agit surtout sur les nœuds sinu-atrial et atrio-ventriculaire.");
  v(false, 'nerf', "Les nerfs vagues accélèrent le cœur.", "Ils le ralentissent ; c'est le sympathique qui l'accélère.");
  v(true, 'clin', "Un bloc atrio-ventriculaire est une interruption de la conduction entre atriums et ventricules.", "Il peut survenir lors d'un infarctus touchant la vascularisation du nœud atrio-ventriculaire.");
  v(true, 'def', "Le nœud atrio-ventriculaire ralentit la propagation de l'influx.", "Ce délai permet aux atriums de se vider avant la contraction ventriculaire.");
  v(true, 'def', "Le triangle de Koch est un repère de l'atrium droit pour localiser le nœud atrio-ventriculaire.", "Il est limité notamment par l'orifice du sinus coronaire et l'insertion de la cuspide septale tricuspide.");
  v(false, 'def', "Les fibres de Purkinje sont situées dans la paroi des atriums.", "Elles sont situées sous l'endocarde des ventricules.");
  v(true, 'def', "La partie membraneuse du septum interventriculaire appartient au squelette fibreux.", "C'est un site fréquent de communication interventriculaire.");
  v(true, 'def', "La crête terminale sépare la partie lisse de l'atrium droit de la partie trabéculée (muscles pectinés).", "Elle correspond au sillon terminal à la surface du cœur.");
  v(true, 'nerf', "Le plexus cardiaque reçoit des fibres sympathiques et parasympathiques.", "Il est situé près de la bifurcation trachéale et de la crosse aortique.");
  v(false, 'def', "Le nœud sinu-atrial est situé dans le septum interventriculaire.", "Il est dans la paroi de l'atrium droit, près de la VCS.");
  v(true, 'clin', "Un stimulateur cardiaque (pacemaker) peut remplacer un nœud sinu-atrial défaillant.", "Sa sonde est généralement placée dans le ventricule droit par voie veineuse.");
  v(true, 'def', "Le myocarde atrial et le myocarde ventriculaire sont séparés par les anneaux fibreux.", "Ils ne sont reliés électriquement que par le faisceau de His.");

  /* ---------------- Coronaires, veines du cœur, auscultation ---------------- */
  v = add('coronaires', SY('vascularisation du cœur'));
  v(true, 'vasc', "L'artère coronaire droite naît du sinus aortique droit.", "Elle chemine dans le sillon coronaire droit.");
  v(true, 'vasc', "L'artère coronaire gauche passe entre le tronc pulmonaire et l'auricule gauche.", "Elle se divise rapidement en interventriculaire antérieure et circonflexe.");
  v(true, 'vasc', "L'artère interventriculaire antérieure descend dans le sillon interventriculaire antérieur.", "Elle vascularise les deux tiers antérieurs du septum et la paroi antérieure du ventricule gauche.");
  v(false, 'vasc', "L'artère circonflexe est une branche de l'artère coronaire droite.", "C'est une branche de l'artère coronaire gauche ; elle suit le sillon coronaire gauche.");
  v(true, 'vasc', "Dans la majorité des cas, l'artère interventriculaire postérieure naît de la coronaire droite.", "On parle de dominance droite.");
  v(true, 'vasc', "L'artère marginale droite est une branche de la coronaire droite.", "Elle longe le bord droit du cœur.");
  v(true, 'clin', "Une occlusion de l'artère interventriculaire antérieure entraîne un infarctus de la paroi antérieure du ventricule gauche.", "C'est l'artère la plus souvent touchée.");
  v(true, 'vasc', "La grande veine cardiaque accompagne l'artère interventriculaire antérieure puis la circonflexe.", "Elle se continue par le sinus coronaire.");
  v(true, 'vasc', "Le sinus coronaire chemine dans la partie postérieure du sillon coronaire et s'ouvre dans l'atrium droit.", "Il collecte la majorité du sang veineux du cœur.");
  v(false, 'vasc', "La veine cardiaque moyenne accompagne l'artère interventriculaire antérieure.", "Elle accompagne l'interventriculaire postérieure ; c'est la grande veine cardiaque qui suit l'antérieure.");
  v(true, 'vasc', "Les veines cardiaques antérieures se jettent directement dans l'atrium droit.", "Elles ne passent pas par le sinus coronaire.");
  v(true, 'vasc', "Les veines cardiaques minimes (de Thébésius) s'ouvrent directement dans les cavités cardiaques.", "Surtout dans les cavités droites.");
  v(true, 'vasc', "Le myocarde ventriculaire gauche est perfusé surtout pendant la diastole.", "En systole, le myocarde contracté comprime les artères intramurales.");
  v(true, 'clin', "La douleur angineuse peut irradier vers le bras gauche.", "Les afférences cardiaques entrent dans les segments T1 à T4, qui innervent aussi la face médiale du bras.");
  v(true, 'clin', "Le foyer aortique s'ausculte dans le 2e espace intercostal droit, au bord du sternum.", "Le foyer pulmonaire est dans le 2e espace intercostal gauche.");
  v(true, 'clin', "Le foyer mitral s'ausculte à l'apex, dans le 5e espace intercostal gauche sur la ligne médio-claviculaire.", "Il ne correspond pas à la position anatomique de la valve, mais à la direction du flux.");
  v(false, 'clin', "Le foyer tricuspide s'ausculte dans le 2e espace intercostal droit.", "Il s'ausculte près du bas du sternum, au 4e-5e espace intercostal gauche (ou droit) ; le 2e droit est le foyer aortique.");
  v(true, 'vasc', "Les ostiums coronaires s'ouvrent dans les sinus de l'aorte, juste au-dessus de la valve aortique.", "Le sinus aortique postérieur ne donne pas de coronaire.");
  v(false, 'vasc', "Les artères coronaires naissent du tronc pulmonaire.", "Elles naissent de l'aorte ascendante, juste au-dessus de la valve aortique.");
  v(true, 'clin', "Un pontage coronarien peut utiliser l'artère thoracique interne.", "On l'anastomose souvent à l'interventriculaire antérieure.");

  ANAT.register('thorax', { vf: out });
})();
