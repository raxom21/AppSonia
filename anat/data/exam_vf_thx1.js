/* Entraînement (niveau examen) · Thorax, lot 1 : paroi, seins, plèvres, trachée.
   Style des annales d'examen : affirmations composées (plusieurs éléments, un seul faux suffit à rendre l'item faux). */
(function () {
  const SY = c => `Syllabus « Anatomie du thorax », ${c}`;
  const out = []; let n = 0;
  const add = (ch, src) => (a, trap, s, exp) => out.push({ id: 'xvt1' + String(++n).padStart(3, '0'), ch, a, trap, s, src,
    exp: `<p><b>${a ? 'Vrai' : 'Faux'}.</b> ${exp}</p>` });

  /* ---------------- Paroi thoracique (15) ---------------- */
  let v = add('paroi', SY('paroi thoracique'));
  v(false, 'num', "L'angle sternal correspond à l'articulation manubrio-sternale, se situe en regard du 3e cartilage costal et du disque T4-T5.", "Il est en regard du 2e cartilage costal (et du disque T4-T5).");
  v(true, 'rap', "Dans l'espace intercostal, le paquet vasculo-nerveux chemine entre les muscles intercostaux internes et intimes, avec de haut en bas la veine, l'artère et le nerf.", "C'est la disposition VAN, sous la côte supérieure, dans le sillon costal.");
  v(false, 'vasc', "Les artères intercostales postérieures des deux premiers espaces naissent de l'aorte thoracique, les suivantes de l'artère intercostale suprême.", "C'est l'inverse : les deux premières viennent de l'intercostale suprême (tronc costo-cervical), les suivantes de l'aorte thoracique.");
  v(true, 'vasc', "L'artère thoracique interne descend en arrière des cartilages costaux à environ 1 cm du sternum et se termine en artères musculo-phrénique et épigastrique supérieure.", "Elle donne aussi les artères intercostales antérieures des espaces supérieurs et les rameaux perforants.");
  v(false, 'def', "Les côtes 8 à 10 sont dites flottantes car leur cartilage n'atteint ni le sternum ni le cartilage sus-jacent.", "Les côtes 8 à 10 sont fausses : leur cartilage rejoint le cartilage sus-jacent. Seules 11 et 12 sont flottantes.");
  v(true, 'def', "La tête d'une côte typique s'articule avec le corps de sa vertèbre et de la vertèbre sus-jacente, tandis que son tubercule s'articule avec le processus transverse de sa propre vertèbre.", "Articulations costo-vertébrale (tête) et costo-transversaire (tubercule).");
  v(false, 'def', "Les muscles intercostaux externes, dont les fibres sont orientées en bas et en arrière, abaissent les côtes lors de l'expiration forcée.", "Leurs fibres vont en bas et en avant et ils élèvent les côtes (inspiration) ; ce sont les intercostaux internes qui participent à l'expiration forcée.");
  v(true, 'num', "Le plan horizontal passant par l'angle sternal passe aussi par la bifurcation de la trachée et par l'origine et la terminaison de la crosse de l'aorte.", "C'est le plan thoracique transverse, limite entre médiastins supérieur et inférieur.");
  v(false, 'nerf', "Le muscle dentelé antérieur, innervé par le nerf thoraco-dorsal, plaque la scapula contre le thorax ; sa paralysie donne une scapula alata.", "Le dentelé antérieur est innervé par le nerf thoracique long ; le thoraco-dorsal innerve le grand dorsal.");
  v(true, 'clin', "Une thoracocentèse est réalisée au bord supérieur de la côte sous-jacente, ce qui protège le paquet vasculo-nerveux logé dans le sillon costal de la côte sus-jacente.", "Règle de sécurité classique de toute ponction ou drainage pleural.");
  v(false, 'def', "Les côtes supérieures s'élèvent selon un mouvement en anse de seau qui augmente surtout le diamètre transversal du thorax.", "Les côtes supérieures suivent un mouvement en bras de pompe (diamètre antéro-postérieur) ; l'anse de seau concerne les côtes inférieures (diamètre transversal).");
  v(true, 'vasc', "Les veines intercostales postérieures droites rejoignent la veine azygos, les gauches les veines hémi-azygos et hémi-azygos accessoire.", "La première veine intercostale de chaque côté rejoint la veine brachio-céphalique.");
  v(false, 'rap', "Sur la face supérieure de la 1re côte, l'artère subclavière passe en avant du tubercule du scalène antérieur et la veine subclavière en arrière.", "C'est l'inverse : la veine est en avant du tubercule, l'artère en arrière (avec le plexus brachial).");
  v(true, 'nerf', "Le nerf intercostal donne un rameau cutané latéral à la ligne axillaire moyenne et se termine par un rameau cutané antérieur près du sternum.", "Il innerve aussi les muscles intercostaux et la plèvre costale.");
  v(false, 'num', "L'incisure jugulaire du sternum se projette en regard de T4-T5 et le processus xiphoïde en regard de T12.", "L'incisure jugulaire est en regard de T2-T3 ; l'articulation xipho-sternale vers T9.");

  /* ---------------- Seins (20) ---------------- */
  v = add('sein', SY('les seins'));
  v(true, 'rap', "La glande mammaire s'étend de la 2e à la 6e côte, du bord latéral du sternum à la ligne axillaire moyenne, et se prolonge vers l'aisselle par son prolongement axillaire.", "Elle repose sur le fascia du grand pectoral et, latéralement, du dentelé antérieur.");
  v(false, 'rap', "La glande mammaire est située dans le muscle grand pectoral, entre ses deux chefs, et n'est séparée de la paroi par aucun espace.", "Elle est dans le tissu sous-cutané, en avant du fascia du grand pectoral, dont la sépare l'espace rétro-mammaire.");
  v(true, 'lymph', "Environ 75 % de la lymphe mammaire gagne les nœuds axillaires, le reste rejoignant surtout les nœuds parasternaux le long des vaisseaux thoraciques internes.", "Une petite partie peut gagner les nœuds abdominaux ou le sein controlatéral.");
  v(false, 'lymph', "La lymphe des quadrants médiaux du sein gagne exclusivement les nœuds axillaires homolatéraux.", "Les quadrants médiaux se drainent aussi vers les nœuds parasternaux, voire controlatéraux.");
  v(true, 'vasc', "Le sein reçoit des rameaux perforants de l'artère thoracique interne, l'artère thoracique latérale issue de l'axillaire et des rameaux des artères intercostales postérieures.", "Trois sources : médiale, latérale et postérieure.");
  v(false, 'vasc', "L'artère thoracique latérale naît de l'artère thoracique interne et vascularise la partie médiale du sein.", "Elle naît de l'artère axillaire et vascularise la partie latérale ; la partie médiale dépend des perforantes de la thoracique interne.");
  v(true, 'def', "Les ligaments suspenseurs du sein relient la peau au fascia profond ; leur raccourcissement par une tumeur provoque une rétraction cutanée ou un aspect de peau d'orange.", "Ce sont les ligaments de Cooper.");
  v(false, 'def', "Chaque lobe de la glande mammaire s'ouvre au mamelon par l'intermédiaire de sinus lactifères situés au fond de la glande, contre le muscle grand pectoral.", "Les sinus lactifères sont sous l'aréole, juste avant l'abouchement des conduits au mamelon.");
  v(true, 'nerf', "La peau du sein est innervée par les rameaux cutanés antérieurs et latéraux des 4e à 6e nerfs intercostaux, le mamelon correspondant au dermatome T4.", "Le mamelon masculin est un repère du dermatome T4.");
  v(false, 'nerf', "Le mamelon correspond au dermatome T10 et la peau du sein est innervée par les nerfs supraclaviculaires seuls.", "Le mamelon correspond à T4 ; le sein dépend des nerfs intercostaux 4 à 6 (les supraclaviculaires n'innervent que la partie haute de la région).");
  v(true, 'clin', "Le quadrant supéro-latéral, qui contient le plus de tissu glandulaire et le prolongement axillaire, est le siège le plus fréquent des cancers du sein.", "Il est aussi le plus proche des nœuds axillaires.");
  v(false, 'clin', "Un curage axillaire expose à un lymphœdème du membre inférieur homolatéral.", "Il expose à un lymphœdème du membre supérieur, dont la lymphe passe par les nœuds axillaires.");
  v(true, 'def', "Les glandes aréolaires sont des glandes sébacées, et des fibres musculaires lisses de l'aréole et du mamelon permettent l'érection de ce dernier.", "Les glandes de Montgomery lubrifient l'aréole pendant l'allaitement.");
  v(false, 'def', "La glande mammaire est une glande endocrine dérivée des glandes sébacées, qui compte habituellement 3 à 5 lobes.", "C'est une glande exocrine, sudoripare modifiée, de 15 à 20 lobes.");
  v(true, 'clin', "Une tumeur qui envahit le fascia du grand pectoral rend le sein fixé au muscle lors de la contraction de celui-ci.", "En temps normal, l'espace rétro-mammaire permet le glissement du sein sur le muscle.");
  v(false, 'vasc', "Les veines du sein se drainent principalement vers la veine jugulaire externe.", "Elles se drainent surtout vers la veine axillaire, et vers la veine thoracique interne.");
  v(true, 'clin', "Un mamelon surnuméraire se situe le long de la ligne mammaire embryonnaire, qui s'étend de l'aisselle à la région inguinale.", "C'est une polythélie.");
  v(false, 'rap', "Le prolongement axillaire du sein traverse le fascia profond pour s'enfoncer sous le muscle petit pectoral jusqu'au plexus brachial.", "Il s'étend vers le creux axillaire en restant superficiel ; il ne gagne pas le plexus brachial.");
  v(true, 'lymph', "Les nœuds parasternaux, qui reçoivent une partie de la lymphe mammaire, longent les vaisseaux thoraciques internes dans les espaces intercostaux.", "Ils peuvent être envahis par les cancers des quadrants médiaux.");
  v(false, 'def', "Chez l'homme, la glande mammaire est absente, ce qui exclut toute pathologie tumorale du sein.", "Le sein masculin est rudimentaire mais existe ; il peut développer une gynécomastie ou un cancer.");

  /* ---------------- Plèvres (22) ---------------- */
  v = add('plevre', SY('les plèvres'));
  v(true, 'num', "La limite inférieure de la plèvre pariétale croise la 8e côte sur la ligne médio-claviculaire, la 10e sur la ligne axillaire moyenne et atteint la 12e en arrière.", "Le poumon s'arrête environ deux côtes plus haut (6e, 8e, 10e).");
  v(false, 'num', "Le bord inférieur du poumon croise la 10e côte sur la ligne médio-claviculaire et la 12e sur la ligne axillaire moyenne.", "Le poumon croise la 6e côte sur la ligne médio-claviculaire et la 8e sur la ligne axillaire moyenne ; ce sont les limites de la plèvre qui sont plus basses.");
  v(true, 'def', "Le récessus costo-diaphragmatique, compris entre la plèvre costale et la plèvre diaphragmatique, n'est jamais complètement occupé par le poumon, même en inspiration forcée.", "Il collecte les épanchements pleuraux en position debout.");
  v(false, 'nerf', "La plèvre costale est innervée par le nerf phrénique, tandis que la plèvre médiastinale est innervée par les nerfs intercostaux.", "C'est l'inverse : costale par les intercostaux, médiastinale par le phrénique.");
  v(true, 'nerf', "La partie centrale de la plèvre diaphragmatique est innervée par le nerf phrénique et sa périphérie par les nerfs intercostaux inférieurs.", "D'où une douleur projetée à l'épaule (C4) ou à la paroi thoraco-abdominale.");
  v(false, 'nerf', "La plèvre viscérale reçoit une innervation somatique par les nerfs intercostaux, ce qui rend la pleurésie douloureuse dès l'atteinte du poumon.", "La plèvre viscérale a une innervation autonome et est insensible à la douleur ; la douleur pleurale vient de la plèvre pariétale.");
  v(true, 'rap', "Le dôme pleural, recouvert par la membrane supra-pleurale, dépasse la 1re côte et répond aux vaisseaux subclaviers et au plexus brachial.", "Il peut être blessé lors d'une ponction de la veine subclavière.");
  v(false, 'def', "Le ligament pulmonaire est un repli de plèvre viscérale qui relie le lobe inférieur au diaphragme.", "C'est un repli de plèvre médiastinale (pariétale) qui prolonge le hile vers le bas ; il se termine par un bord libre ou adhère en partie au diaphragme.");
  v(true, 'def', "Au hile, la plèvre pariétale médiastinale se continue avec la plèvre viscérale en formant une gaine autour du pédicule pulmonaire.", "Sous le hile, cette gaine forme le ligament pulmonaire.");
  v(false, 'def', "Les deux cavités pleurales communiquent par un récessus rétro-sternal, si bien qu'un pneumothorax est habituellement bilatéral.", "Elles sont indépendantes, séparées par le médiastin ; un pneumothorax est habituellement unilatéral.");
  v(true, 'clin', "Un pneumothorax compressif repousse le médiastin vers le côté opposé et gêne le retour veineux.", "C'est une urgence vitale (exsufflation).");
  v(false, 'clin', "L'hémothorax correspond à la présence de lymphe dans la cavité pleurale, souvent après une lésion du conduit thoracique.", "La lymphe dans la plèvre est un chylothorax ; l'hémothorax est du sang.");
  v(true, 'def', "Le récessus costo-médiastinal antérieur est plus marqué à gauche, en regard de l'incisure cardiaque du poumon gauche.", "La plèvre gauche s'écarte du bord sternal au niveau du cœur.");
  v(false, 'def', "La plèvre viscérale tapisse la face profonde des côtes, tandis que la plèvre pariétale adhère au parenchyme pulmonaire.", "C'est l'inverse : la pariétale tapisse la paroi, la viscérale adhère au poumon et pénètre dans les fissures.");
  v(true, 'def', "La plèvre viscérale pénètre dans les fissures interlobaires, de sorte que chaque lobe est recouvert de sa propre plèvre.", "Une fissure incomplète laisse un pont de parenchyme entre deux lobes.");
  v(false, 'num', "La plèvre pariétale ne dépasse jamais la clavicule en haut.", "Le dôme pleural dépasse la clavicule et la 1re côte de 2 à 3 cm, dans la base du cou.");
  v(true, 'clin', "Lors d'une ponction pleurale, on introduit l'aiguille au bord supérieur d'une côte, sous le niveau de l'épanchement, dans le récessus costo-diaphragmatique.", "On évite le paquet intercostal et le poumon.");
  v(false, 'def', "La cavité pleurale contient normalement 500 ml de liquide qui maintiennent le poumon décollé de la paroi.", "Elle contient une fine lame de quelques millilitres ; c'est la pression négative qui maintient le poumon accolé à la paroi.");
  v(true, 'vasc', "La plèvre pariétale est vascularisée par les artères de la paroi (intercostales, thoraciques internes, phréniques) et la plèvre viscérale par les artères bronchiques.", "Les veines suivent ces artères.");
  v(false, 'lymph', "La lymphe de la plèvre pariétale gagne uniquement les nœuds broncho-pulmonaires du hile.", "Elle gagne les nœuds de la paroi (intercostaux, parasternaux, phréniques) ; c'est la plèvre viscérale qui se draine vers les nœuds broncho-pulmonaires.");
  v(true, 'def', "La plèvre pariétale comprend des parties costale, médiastinale, diaphragmatique et cervicale, cette dernière formant le dôme pleural.", "Les récessus correspondent aux lignes de réflexion entre ces parties.");
  v(false, 'clin', "Une douleur pleurale liée à une atteinte de la plèvre médiastinale est typiquement projetée sur la paroi abdominale.", "Elle est projetée à l'épaule (nerf phrénique) ; la projection abdominale concerne la périphérie diaphragmatique (intercostaux).");

  /* ---------------- Trachée (17) ---------------- */
  v = add('trachee', SY('médiastin supérieur, la trachée'));
  v(true, 'num', "La trachée commence au bord inférieur du cartilage cricoïde en regard de C6, mesure environ 10 à 12 cm et se divise en regard de T4-T5.", "La bifurcation descend un peu en inspiration et en position debout.");
  v(false, 'num', "La trachée commence en regard de C2, au bord inférieur du cartilage thyroïde, et se termine en regard de T8.", "Elle commence en C6 (bord inférieur du cricoïde) et se divise en T4-T5.");
  v(true, 'rap', "À gauche de la trachée thoracique se trouvent la crosse de l'aorte, l'artère carotide commune gauche, l'artère subclavière gauche et le nerf laryngé récurrent gauche.", "Le récurrent gauche chemine dans le sillon trachéo-œsophagien.");
  v(false, 'rap', "À droite de la trachée thoracique se trouvent la crosse de l'aorte et le nerf laryngé récurrent gauche.", "À droite : plèvre et poumon droits, crosse de l'azygos, nerf vague droit, VCS et veine brachio-céphalique droite.");
  v(true, 'rap', "La veine brachio-céphalique gauche et le tronc brachio-céphalique croisent la face antérieure de la trachée dans le médiastin supérieur.", "Ils sont eux-mêmes en arrière du manubrium et du thymus.");
  v(false, 'rap', "La crosse de la veine azygos croise la trachée par la gauche avant de se jeter dans la veine brachio-céphalique gauche.", "Elle passe à droite de la trachée et se jette dans la VCS.");
  v(true, 'def', "Les cartilages trachéaux, au nombre de 16 à 20, sont ouverts en arrière où la paroi membraneuse, contenant le muscle trachéal, répond à l'œsophage.", "Ce muscle lisse modifie le calibre de la trachée.");
  v(false, 'def', "La bronche principale gauche est plus courte, plus large et plus verticale que la droite, ce qui explique que les corps étrangers s'y engagent plus souvent.", "C'est la bronche principale droite qui a ces caractéristiques.");
  v(true, 'rap', "La bronche principale gauche passe sous la crosse de l'aorte et en avant de l'œsophage et de l'aorte descendante avant d'atteindre le hile gauche.", "Elle est plus longue (environ 5 cm) et plus horizontale que la droite.");
  v(false, 'nerf', "Le nerf laryngé récurrent droit contourne la crosse de l'aorte puis remonte dans le sillon trachéo-œsophagien droit.", "Le récurrent droit contourne l'artère subclavière droite ; c'est le gauche qui contourne la crosse de l'aorte.");
  v(true, 'rap', "L'isthme thyroïdien croise en avant les anneaux trachéaux 2 et 3, et la trachéotomie est réalisée sous le cartilage cricoïde en écartant ou en sectionnant cet isthme.", "Les veines thyroïdiennes inférieures sont un risque hémorragique.");
  v(false, 'vasc', "La trachée thoracique est vascularisée par des branches de l'artère thoracique interne et sa lymphe gagne les nœuds axillaires.", "Elle reçoit des branches des thyroïdiennes inférieures et des artères bronchiques ; sa lymphe gagne les nœuds paratrachéaux et trachéo-bronchiques.");
  v(true, 'def', "La carène est l'éperon cartilagineux de la bifurcation trachéale ; son élargissement en bronchoscopie peut révéler des adénopathies inter-trachéo-bronchiques.", "Les nœuds trachéo-bronchiques inférieurs sont sous la bifurcation.");
  v(false, 'nerf', "La trachée est innervée exclusivement par le système sympathique, dont la stimulation provoque une bronchoconstriction.", "Elle reçoit des fibres sympathiques et parasympathiques (vagues, récurrents) ; la bronchoconstriction est parasympathique.");
  v(true, 'clin', "Un anévrisme de la crosse de l'aorte peut comprimer la trachée ou la bronche principale gauche et léser le nerf récurrent gauche, entraînant une voix rauque.", "La crosse surplombe la bronche gauche et le récurrent passe dessous.");
  v(false, 'rap', "En arrière, la trachée thoracique répond directement à la colonne vertébrale, l'œsophage étant situé en avant d'elle.", "L'œsophage est en arrière de la trachée, entre elle et la colonne.");
  v(true, 'def', "La trachée est mobile : elle s'allonge à l'inspiration et suit les mouvements du larynx lors de la déglutition.", "Sa bifurcation descend lors de l'inspiration profonde.");

  ANAT.register('thorax', { vf: out });
})();
