/* Notions du cours absentes de l'app, relevées par l'audit de couverture (novembre 2026).
   Deux niveaux : sans scope = niveau examen (Entraînement, Examen) ; scope 'interro' = onglet Prépa interro.
   Chaque item cite la page du syllabus. */
(function () {
  const ST = p => `Syllabus « Anatomie du thorax », p. ${p}`;
  const SA = p => `Syllabus « L'abdomen », p. ${p}`;
  const mk = (pref) => { const out = []; let n = 0;
    const add = (ch, src, scope) => (a, trap, s, exp) => out.push(Object.assign({ id: pref + String(++n).padStart(3, '0'), ch, a, trap, s, src,
      exp: `<p><b>${a ? 'Vrai' : 'Faux'}.</b> ${exp}</p>` }, scope ? { scope } : {}));
    return { out, add }; };

  /* ================= THORAX ================= */
  const T = mk('nvt');
  let v = T.add('poumons', ST(46));
  v(true, 'vasc', "Dans le poumon, les artères pulmonaires se ramifient en artères lobaires puis segmentaires qui accompagnent les bronches correspondantes dans une même gaine de tissu conjonctif.",
    "Après avoir pénétré dans le hile en s'enroulant autour de la bronche principale (devant, au-dessus puis derrière elle), l'artère pulmonaire suit l'arbre bronchique : artères lobaires puis segmentaires, dans la même gaine conjonctive que les bronches, jusqu'au réseau capillaire alvéolaire.");
  v = T.add('poumons', ST(46), 'interro');
  v(false, 'vasc', "Les artères segmentaires pulmonaires cheminent à distance des bronches segmentaires, dans les septums intersegmentaires.",
    "C'est l'inverse : les artères lobaires et segmentaires accompagnent les bronches correspondantes dans une même gaine conjonctive.");
  v = T.add('plevre', ST(52));
  v(false, 'vasc', "Les veines pleurales se drainent principalement dans les veines pulmonaires.",
    "Les veines pleurales suivent le trajet des artères et aboutissent pour la plupart aux veines azygos ou hémi-azygos, puis à la veine cave supérieure.");
  v = T.add('plevre', ST(52), 'interro');
  v(true, 'vasc', "Les veines pleurales rejoignent pour la plupart le système azygos, puis la veine cave supérieure.",
    "Elles suivent les artères (thoraciques internes, intercostales, diaphragmatiques) et aboutissent surtout aux veines azygos et hémi-azygos, tributaires de la veine cave supérieure.");
  v = T.add('oesophage', ST(65));
  v(true, 'num', "L'œsophage commence au bord inférieur du cartilage cricoïde, à hauteur de C6 (tubercule de Chassaignac), et comprend une portion cervicale d'environ 5 cm, thoracique d'environ 16 cm et abdominale d'environ 2 cm.",
    "Ce sont les trois portions décrites par le cours : cervicale (5 cm, de C6 au thorax), thoracique (16 cm) et abdominale (2 cm, jusqu'au cardia).");
  v(false, 'num', "La portion abdominale de l'œsophage est la plus longue des trois portions.",
    "C'est la plus courte (environ 2 cm). La portion thoracique est la plus longue (environ 16 cm), la cervicale mesure environ 5 cm.");
  v = T.add('oesophage', ST(65), 'interro');
  v(false, 'num', "L'œsophage commence à hauteur de la vertèbre C4, au bord supérieur du cartilage thyroïde.",
    "Il commence au bord inférieur du cartilage cricoïde, à hauteur de C6 (tubercule de Chassaignac).");
  v(true, 'num', "La portion thoracique de l'œsophage mesure environ 16 cm.",
    "Portion cervicale 5 cm, thoracique 16 cm, abdominale 2 cm.");
  v = T.add('sein', ST(19));
  v(true, 'lymph', "Une partie des collecteurs lymphatiques du sein peut rejoindre directement des nœuds interpectoraux, deltopectoraux ou supraclaviculaires, sans passer par les nœuds pectoraux antérieurs.",
    "Plus de 75 % de la lymphe, surtout celle des quadrants latéraux, gagne le lymphocentre axillaire, d'abord les nœuds pectoraux antérieurs ; mais certains collecteurs gagnent directement d'autres nœuds axillaires, interpectoraux, deltopectoraux, supraclaviculaires ou cervicaux profonds inférieurs. Les quadrants médiaux se drainent surtout vers les nœuds parasternaux.");
  v = T.add('sein', ST(19), 'interro');
  v(false, 'lymph', "La lymphe des quadrants médiaux du sein se draine principalement vers les nœuds axillaires.",
    "Les quadrants médiaux se drainent surtout vers les nœuds parasternaux (chaîne thoracique interne) ; ce sont les quadrants latéraux qui se drainent surtout vers l'aisselle.");

  /* ================= ABDOMEN ================= */
  const A = mk('nva');
  v = A.add('paroi', SA('6-7'));
  v(true, 'def', "L'acétabulum comprend une partie centrale non articulaire, la fosse acétabulaire, et une partie périphérique articulaire en croissant, la surface semi-lunaire.",
    "Le limbe acétabulaire est interrompu en bas par l'incisure acétabulaire, entre les pointes du croissant articulaire (Syllabus p. 7).");
  v(false, 'def', "Le hiatus sacral est l'orifice crânial du canal sacral, situé sur la base du sacrum.",
    "Le hiatus sacral est l'orifice CAUDAL du canal sacral, à la face dorsale du sommet du sacrum, bordé par les cornes du sacrum. L'orifice crânial est sur la base, derrière la surface articulaire pour L5 (Syllabus p. 6).");
  v(true, 'def', "Le foramen obturé est fermé par la membrane obturatrice ; le sillon obturateur, sous la branche crâniale du pubis, devient ainsi un canal où passent le nerf et les vaisseaux obturateurs.",
    "C'est le canal obturateur, par lequel le nerf obturateur quitte le bassin vers la loge des adducteurs (Syllabus p. 7).");
  v = A.add('paroi', SA('6-7'), 'interro');
  v(false, 'def', "La fosse acétabulaire est la partie articulaire de l'acétabulum.",
    "La fosse acétabulaire, centrale, est non articulaire ; la partie articulaire est la surface semi-lunaire, en croissant.");
  v(true, 'def', "Le canal sacral fait suite au canal vertébral et s'ouvre en bas par le hiatus sacral.",
    "Il parcourt tout le sacrum et donne de chaque côté quatre canaux qui s'ouvrent aux foramina sacraux pelviens et dorsaux (Syllabus p. 6).");
  v = A.add('peritoine', SA(34));
  v(true, 'perit', "La bourse omentale présente un récessus splénique, extension vers la gauche limitée par les ligaments spléniques.",
    "Les récessus de la bourse omentale sont le récessus omental supérieur (entre VCI et œsophage), le récessus omental inférieur (entre les lames du grand omentum) et le récessus splénique (vers la gauche).");
  v(false, 'perit', "Le récessus omental supérieur se dirige vers le haut entre l'aorte et le pilier gauche du diaphragme.",
    "Il monte entre la veine cave inférieure et l'œsophage.");
  v = A.add('peritoine', SA(34), 'interro');
  v(true, 'perit', "Le récessus splénique est une extension de la bourse omentale vers la rate.",
    "Il s'étend vers la gauche jusqu'aux ligaments spléniques qui le limitent.");
  v = A.add('duodenum', SA('34, 53'));
  v(true, 'perit', "On décrit autour de la jonction duodéno-jéjunale des récessus duodénaux supérieur, inférieur, paraduodénal et rétroduodénal, où une anse peut s'engager (hernie interne).",
    "Ces fossettes péritonéales sont des sites de hernie interne ; la veine mésentérique inférieure peut courir dans le bord libre du récessus paraduodénal (Syllabus p. 34 et 53).");
  v(false, 'perit', "L'artère mésentérique supérieure court dans le bord libre du récessus paraduodénal.",
    "C'est la veine mésentérique inférieure qui peut courir dans le bord libre du récessus paraduodénal (Syllabus p. 34).");
  v = A.add('duodenum', SA(53), 'interro');
  v(false, 'perit', "Les récessus duodénaux sont trop petits pour être le siège d'une hernie.",
    "Une anse grêle peut s'y engager : c'est une hernie interne.");
  v = A.add('colon', SA(61));
  v(true, 'perit', "Le récessus iléo-cæcal crânial est déterminé par le pli cæcal soulevé par l'artère iléo-cæcale antérieure.",
    "Il occupe la partie antéro-supérieure de l'angle iléo-cæcal. Le récessus iléo-cæcal caudal est entre le méso-appendice et le pli iléo-cæcal, tendu du bord libre de l'iléon à la partie initiale de l'appendice.");
  v(false, 'perit', "Le récessus iléo-cæcal caudal est déterminé par le pli soulevé par l'artère iléo-cæcale antérieure.",
    "C'est le récessus CRÂNIAL qui est formé par ce pli (pli cæcal). Le caudal est situé entre le méso-appendice et le pli iléo-cæcal.");
  v = A.add('colon', SA(61), 'interro');
  v(true, 'perit', "Le récessus iléo-cæcal caudal est situé entre le méso-appendice et le pli iléo-cæcal.",
    "Le pli iléo-cæcal va du bord libre de l'iléon à la partie initiale de l'appendice.");
  v = A.add('rein', SA('106, 111'));
  v(true, 'def', "Le hile rénal est l'ouverture d'une cavité, le sinus rénal, creusée dans la partie médiale du rein, où entrent et sortent vaisseaux et voies excrétrices.",
    "C'est au niveau du sinus que les artères segmentaires pénètrent dans le parenchyme pour donner les artères interlobaires, entre les pyramides (Syllabus p. 106 et 111).");
  v(false, 'vasc', "Les artères interlobaires du rein naissent à la base des pyramides et cheminent parallèlement à la surface du rein.",
    "Les artères interlobaires cheminent ENTRE les pyramides ; ce sont les artères arquées, nées d'elles, qui se disposent à la base des pyramides, quasi parallèles à la surface (Syllabus p. 111).");
  v(true, 'vasc', "L'artère du segment postérieur du rein donne souvent une branche ascendante, autrefois appelée artère polaire supérieure.",
    "Le rein est divisé en segments artériels (supérieur, antéro-supérieur, antéro-inférieur, inférieur, postérieur) ; ces artères segmentaires sont terminales (Syllabus p. 111).");
  v = A.add('rein', SA('106, 111'), 'interro');
  v(false, 'def', "Le sinus rénal est situé sur la face latérale convexe du rein.",
    "Il est creusé dans la partie médiale du rein et s'ouvre par le hile, sur le bord médial concave.");
  v(true, 'vasc', "Dans le rein, les artères interlobaires passent entre les pyramides puis donnent les artères arquées à leur base.",
    "Séquence : artère rénale, segmentaires, interlobaires, arquées, interlobulaires.");
  v = A.add('foie', SA('83, 87'));
  v(true, 'lymph', "La plupart des lymphatiques profonds du foie gagnent les nœuds hépatiques du hile, puis les nœuds cœliaques et le conduit thoracique.",
    "Certains suivent les veines hépatiques et traversent le diaphragme par l'orifice de la veine cave inférieure (Syllabus p. 87).");
  v(false, 'perit', "Le ligament falciforme dérive de la portion du mésogastre ventral comprise entre le foie et l'intestin antérieur.",
    "Le foie se développe dans le mésogastre ventral et le septum transversum. La portion entre le foie et la paroi thoraco-abdominale devient le ligament falciforme ; celle entre le foie et l'intestin antérieur devient le petit omentum (Syllabus p. 83).");
  v = A.add('foie', SA(87), 'interro');
  v(false, 'lymph', "Les lymphatiques profonds du foie se drainent surtout vers les nœuds mésentériques inférieurs.",
    "Ils gagnent surtout les nœuds hépatiques du hile, puis cœliaques, puis le conduit thoracique.");
  v = A.add('pancreas', SA(98));
  v(true, 'def', "Le tubercule omental du pancréas est un rebord postérieur et gauche, rétro-duodénal, qui peut déborder la petite courbure de l'estomac.",
    "Le cours décrit une gouttière limitée par deux rebords : l'un antérieur, peu marqué, pré-duodénal ; l'autre postérieur et gauche, le tubercule pancréatique postérieur dit épiploïque ou omental, rétro-duodénal, qui peut déborder la petite courbure (Syllabus p. 98).");
  v = A.add('diaphragme', SA(20));
  v(true, 'def', "Le fascia thoraco-lombaire, sur lequel s'insère le transverse, présente trois feuillets qui délimitent une loge ventrale pour le carré des lombes et une loge dorsale pour les muscles propres du dos.",
    "Feuillet profond à la base des processus costiformes, intermédiaire à leur sommet, superficiel aux processus épineux (Syllabus p. 20).");
  v = A.add('diaphragme', SA(20), 'interro');
  v(false, 'def', "Le carré des lombes est situé dans la loge dorsale du fascia thoraco-lombaire, avec les muscles érecteurs du rachis.",
    "Il occupe la loge VENTRALE ; la loge dorsale contient les muscles propres du dos.");

  ANAT.register('thorax', { vf: T.out });
  ANAT.register('abdomen', { vf: A.out });
})();
