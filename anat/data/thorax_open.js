/* Thorax : questions ouvertes (rapports, descriptions) et cas cliniques, avec grilles de correction. */
(function () {
  const S = p => `Syllabus « Anatomie du thorax », p. ${p}`;
  const g = (item, detail) => ({ item, detail });

  const open = [
    { id: 'to01', ch: 'conduction', type: 'description', annale: 'Examen janvier 2014, question ouverte 1 (10 points)', src: S('77-78'),
      q: "Décrivez de manière séquentielle la constitution du <b>système cardionecteur</b> (tissu nodal) : éléments, localisation précise et rôle de chacun.",
      grid: [
        g("Nœud sinu-atrial (Keith et Flack) : jonction antéro-latérale VCS / atrium droit, près de l'extrémité supérieure du sulcus terminalis", "pacemaker, environ 70/min"),
        g("Tractus internodaux antérieur, moyen et postérieur vers le nœud atrio-ventriculaire", "existence discutée"),
        g("Nœud atrio-ventriculaire (Aschoff-Tawara) : septum interatrial, près de la cuspide septale tricuspide, en avant de l'ostium du sinus coronaire", "environ 40/min"),
        g("Faisceau de His : traverse le trigone fibreux droit puis la partie membranacée du septum interventriculaire"),
        g("Bifurcation au bord supérieur du septum musculaire en branches droite et gauche, sous l'endocarde septal"),
        g("Branche droite par la trabécule septo-marginale vers le muscle papillaire antérieur du ventricule droit"),
        g("Branche gauche ramifiée en éventail"),
        g("Réseau sous-endocardique de Purkinje dans les muscles papillaires et la paroi ventriculaire"),
        g("Régulation extrinsèque : parasympathique (vague) ralentit, sympathique (T1-T4/T6) accélère"),
        g("Vascularisation des nœuds : classiquement artère coronaire droite")
      ] },
    { id: 'to02', ch: 'trachee', type: 'rapports', src: S('63-64'),
      q: "Listez de manière exhaustive les <b>rapports de la trachée thoracique</b> : en avant, en arrière, à gauche et à droite.",
      grid: [
        g("En arrière : face antérieure de l'œsophage, unie par des tractus fibreux lâches"),
        g("En avant, partie inférieure : jonction des portions ascendante et horizontale de la crosse aortique"),
        g("En avant, partie supérieure : tronc artériel brachio-céphalique qui croise obliquement sa face antérieure"),
        g("À gauche, en bas : segment horizontal de la crosse aortique, nerfs cardiaques, nerf récurrent gauche"),
        g("À gauche, en haut : carotide commune gauche longée par le vague gauche, croisés par la veine intercostale supérieure gauche"),
        g("À droite, en bas : crosse de la veine azygos"),
        g("À droite, en haut : plèvre médiastinale droite, nerf vague droit (loge de Barety), chaîne ganglionnaire paratrachéale")
      ] },
    { id: 'to03', ch: 'oesophage', type: 'rapports', src: S('65-66'),
      q: "Décrivez les <b>rapports de l'œsophage thoracique</b> dans ses trois segments (sus-aortique, inter-azygo-aortique, sous-azygo-aortique).",
      grid: [
        g("Sus-aortique, en arrière : plan prévertébral, muscle long du cou"),
        g("Sus-aortique, en avant : face postérieure de la trachée (muscle trachéo-œsophagien de Gillette)"),
        g("Sus-aortique, à gauche : angle trachéo-œsophagien avec le récurrent gauche ; conduit thoracique, subclavière et carotide commune gauches, vague gauche"),
        g("Sus-aortique, à droite : plèvre médiastinale, vague droit qui gagne le bord droit"),
        g("Moyen, en avant : bronche principale gauche (ligament broncho-œsophagien), puis péricarde / sinus oblique"),
        g("Moyen, à gauche : portion horizontale de la crosse aortique, récurrent gauche ; à droite : crosse de l'azygos"),
        g("Moyen, en arrière : conduit thoracique et artère bronchique droite"),
        g("Inférieur, en arrière : aorte descendante qui le sépare du rachis"),
        g("Inférieur, en avant : face postérieure du péricarde (atrium gauche) puis diaphragme ; latéralement : plèvres médiastinales")
      ] },
    { id: 'to04', ch: 'vaisseaux', type: 'description', src: S('62-63'),
      q: "Comparez le <b>trajet thoracique des nerfs vagues droit et gauche</b>, jusqu'au plexus œsophagien, en précisant l'origine des nerfs récurrents.",
      grid: [
        g("Vague droit : entre dans le thorax en croisant la face antérieure de la subclavière droite"),
        g("Récurrent droit : naît à ce niveau et contourne la subclavière droite par en dessous et en arrière"),
        g("Vague droit : longe le flanc droit de la trachée, derrière VBC droite, VCS puis racine du poumon droit"),
        g("Vague gauche : entre la carotide commune gauche et la subclavière gauche"),
        g("Vague gauche : sur la face gauche de l'arc aortique, en arrière du phrénique gauche, séparé par la veine intercostale supérieure gauche"),
        g("Récurrent gauche : naît au bord inférieur de l'arc, le contourne d'avant en arrière à gauche du ligament artériel"),
        g("Les deux vagues passent en arrière des racines pulmonaires (plexus pulmonaires)"),
        g("Ils forment ensuite le plexus œsophagien et donnent des branches au plexus cardiaque")
      ] },
    { id: 'to05', ch: 'vaisseaux', type: 'description', src: S('62-63'),
      q: "Décrivez le <b>trajet des nerfs phréniques droit et gauche</b> dans le thorax et leur mode de terminaison.",
      grid: [
        g("Origine cervicale C3-C5 ; un tiers de fibres sensitives"),
        g("Entrée dans le médiastin supérieur entre l'artère subclavière et la VBC"),
        g("Droit : longe la VBC droite, la VCS, le péricarde sur l'atrium droit"),
        g("Gauche : entre subclavière et carotide commune gauches, croise la veine intercostale supérieure gauche puis la face gauche de l'arc, en avant du vague"),
        g("Les deux passent en avant des racines pulmonaires"),
        g("Gauche : descend sur le péricarde en regard de l'atrium et du ventricule gauches"),
        g("Droit : traverse le centre tendineux près de l'orifice de la VCI"),
        g("Gauche : traverse la portion charnue du diaphragme à gauche du sac péricardique"),
        g("Accompagnés des vaisseaux péricardo-phréniques ; innervent aussi péricarde fibreux et plèvres médiastinale et diaphragmatique")
      ] },
    { id: 'to06', ch: 'coeur', type: 'description', src: S('73-74'),
      q: "Décrivez la <b>configuration intérieure de l'atrium droit</b> paroi par paroi.",
      grid: [
        g("Paroi supérieure : ostium de la VCS (20 mm, avalvulaire) et orifice de l'auricule droite"),
        g("Paroi inférieure : ostium de la VCI (30 mm) avec valvule d'Eustachi"),
        g("Paroi inférieure : ostium du sinus coronaire en avant et à gauche de la VCI, avec valvule de Thébésius"),
        g("Paroi postérieure : lisse, sinus des veines caves"),
        g("Paroi latérale : muscles pectinés naissant de la crête terminale (répond au sulcus terminalis)"),
        g("Paroi antérieure : orifice atrio-ventriculaire droit (valve tricuspide)"),
        g("Paroi médiale : septum interatrial avec fosse ovale et limbe (anneau de Vieussens)"),
        g("Foramina des veines minimes (Thébésius)")
      ] },
    { id: 'to07', ch: 'coeur', type: 'description', src: S(74),
      q: "Décrivez la <b>configuration intérieure de l'atrium gauche</b>.",
      grid: [
        g("Forme de tonnelet couché, situé en arrière du ventricule gauche ; principal rapport postérieur : œsophage"),
        g("Paroi postérieure lisse avec les 4 ostiums des veines pulmonaires aux quatre coins, avalvulaires"),
        g("Paroi supérieure : orifice de l'auricule gauche, seul site des muscles pectinés"),
        g("Paroi antérieure : orifice atrio-ventriculaire gauche (valve mitrale)"),
        g("Paroi septale : zone translucide correspondant au fond de la fosse ovale"),
        g("Parois latérale et inférieure sans particularité")
      ] },
    { id: 'to08', ch: 'coeur', type: 'description', src: S('70-72'),
      q: "Décrivez la <b>configuration intérieure du ventricule droit</b> et son appareil valvulaire.",
      grid: [
        g("Cavité pyramidale en U couché, en avant et à gauche de l'atrium droit ; trois parois (antérieure, inférieure, septale)"),
        g("Chambre d'entrée (branche inférieure) et cône artériel ou infundibulum à parois lisses (chambre de chasse)"),
        g("Crête supraventriculaire (éperon de Wolf) entre les deux"),
        g("Valve tricuspide : cuspides antérieure, postérieure et septale"),
        g("Muscles papillaires antérieur (le plus développé), postérieur et septal ; chacun envoie des cordages à deux cuspides"),
        g("Trabécule septo-marginale : du septum à la base du pilier antérieur, contient la branche droite du His"),
        g("Trabécules charnues : piliers, ponts, crêtes"),
        g("Valve pulmonaire : trois valvules semi-lunaires, une antérieure et deux postérieures")
      ] },
    { id: 'to09', ch: 'coeur', type: 'description', src: S(71),
      q: "Décrivez la <b>configuration intérieure du ventricule gauche</b> et ses deux appareils valvulaires.",
      grid: [
        g("Paroi au moins deux fois plus épaisse que celle du ventricule droit"),
        g("Forme la face gauche, la majeure partie de la face diaphragmatique et l'apex"),
        g("Chambre d'entrée et vestibule aortique à parois lisses"),
        g("Valve mitrale : cuspides antérieure (aortique) et postérieure (ventriculaire)"),
        g("Deux muscles papillaires, antérieur et postérieur, chacun relié aux deux cuspides"),
        g("Valve aortique : deux valvules antérieures (droite, gauche) et une postérieure, nodules d'Arantius"),
        g("Sinus aortiques de Valsalva ; naissance des coronaires des sinus droit et gauche")
      ] },
    { id: 'to10', ch: 'coronaires', type: 'description', src: S('78-79'),
      q: "Décrivez la <b>vascularisation artérielle du cœur</b> : trajet et branches des deux artères coronaires, et territoires classiques.",
      grid: [
        g("Coronaire droite : sinus aortique droit, derrière le tronc pulmonaire, sillon coronaire droit"),
        g("Branches de la droite : artère du nœud sinu-atrial, artère du cône, marginale droite, artère du nœud atrio-ventriculaire"),
        g("Terminaison : interventriculaire postérieure (tiers postérieur du septum), anastomose avec l'IVA à l'apex"),
        g("Coronaire gauche : sinus aortique gauche, derrière le tronc pulmonaire, entre tronc et auricule gauche"),
        g("Division en interventriculaire antérieure (sillon IV antérieur jusqu'à l'apex, partie antérieure du septum)"),
        g("Et circonflexe (sillon coronaire gauche, marginale gauche, anastomose avec la droite)"),
        g("Territoire droit : VD, atrium droit, septum interatrial, partie postérieure du VG et du septum, nœuds"),
        g("Territoire gauche : majeure partie du VG et de l'atrium gauche, reste du septum (His et branches)")
      ] },
    { id: 'to11', ch: 'coeur', type: 'description', src: S(80),
      q: "Décrivez le <b>drainage veineux du cœur</b>.",
      grid: [
        g("Sinus coronaire : sillon coronaire postérieur entre AG et VG, s'ouvre dans l'atrium droit entre VCI et orifice tricuspide, valvule de Thébésius"),
        g("Grande veine cardiaque : sillon IV antérieur puis sillon coronaire gauche avec la circonflexe"),
        g("Veine cardiaque moyenne = interventriculaire postérieure"),
        g("Veine postérieure du ventricule gauche"),
        g("Petite veine cardiaque : bord droit puis sillon coronaire avec la coronaire droite"),
        g("Veine oblique de l'atrium gauche (Marshall), vestige de la cardinale commune gauche"),
        g("Veines directes : cardiaques antérieures (dans l'atrium droit) et veines minimes (Thébésius)")
      ] },
    { id: 'to12', ch: 'pericarde', type: 'description', src: S('82-84'),
      q: "Décrivez la <b>constitution du péricarde</b>, ses lignes de réflexion et les deux sinus péricardiques.",
      grid: [
        g("Péricarde fibreux externe, inextensible, uni aux gros vaisseaux et au centre tendineux"),
        g("Péricarde séreux : lame pariétale et lame viscérale (épicarde), cavité péricardique virtuelle"),
        g("Ligne de réflexion artérielle autour de l'aorte et du tronc pulmonaire"),
        g("Ligne de réflexion veineuse autour des veines caves et pulmonaires"),
        g("Sinus transverse (Theile) : derrière aorte et tronc pulmonaire, devant VCS et toit de l'atrium gauche"),
        g("Sinus oblique (Haller) : derrière l'atrium gauche, entre veines pulmonaires droites et gauches"),
        g("Ligaments : phréno-, sterno- (supérieur, inférieur), vertébro-, trachéo-péricardiques"),
        g("Innervation du fibreux et du pariétal par le phrénique ; vascularisation par les péricardo-phréniques"),
        g("Clinique : tamponnade si accumulation rapide")
      ] },
    { id: 'to13', ch: 'vaisseaux', type: 'description', src: S('56-58'),
      q: "Citez <b>d'avant en arrière</b> les principaux constituants du médiastin supérieur et précisez ses limites.",
      grid: [
        g("Limites : ouverture thoracique supérieure en haut, plan angle sternal / disque T4-T5 en bas"),
        g("Thymus"),
        g("Veines brachio-céphaliques et veine cave supérieure"),
        g("Arc aortique et ses trois branches (TABC, carotide commune gauche, subclavière gauche)"),
        g("Nerfs vagues, phréniques, plexus cardiaque, récurrent gauche"),
        g("Trachée"),
        g("Œsophage"),
        g("Conduit thoracique et muscles prévertébraux")
      ] },
    { id: 'to14', ch: 'medpost', type: 'description', src: S('85-90'),
      q: "Énumérez le <b>contenu du médiastin postérieur</b> et ses limites.",
      grid: [
        g("Limites : derrière péricarde et diaphragme, entre plèvres, devant T5-T12"),
        g("Aorte thoracique descendante et ses branches"),
        g("Œsophage et plexus œsophagien"),
        g("Conduit thoracique"),
        g("Veines azygos et hémi-azygos (et hémi-azygos accessoire)"),
        g("Nœuds lymphatiques médiastinaux postérieurs"),
        g("Troncs sympathiques thoraciques et nerfs splanchniques")
      ] },
    { id: 'to15', ch: 'poumons', type: 'rapports', src: S('42-46, 89'),
      q: "Décrivez la <b>constitution du pédicule pulmonaire</b> et comparez les rapports des racines pulmonaires droite et gauche.",
      grid: [
        g("D'avant en arrière : artère pulmonaire, veines pulmonaires, bronche, vaisseaux et nerfs bronchiques"),
        g("Une artère, deux veines pulmonaires (supérieure, inférieure) par hile"),
        g("Droite : bronche lobaire supérieure épartérielle"),
        g("Gauche : artère pulmonaire au-dessus de la bronche, pas de bronche épartérielle"),
        g("Droite : derrière la VCS, enjambée par la crosse de l'azygos"),
        g("Gauche : enjambée d'avant en arrière par l'arc aortique ; bronche devant l'œsophage"),
        g("Nerf phrénique en avant, nerf vague en arrière"),
        g("Ligament pulmonaire sous la racine")
      ] },
    { id: 'to16', ch: 'poumons', type: 'description', src: S('44-45'),
      q: "Décrivez la <b>segmentation broncho-pulmonaire</b> des deux poumons avec la numérotation classique.",
      grid: [
        g("Lobe supérieur droit : apical (1), dorsal (2), ventral (3)"),
        g("Lobe moyen droit : latéral (4), médial (5)"),
        g("Lobe inférieur droit : apical de Nelson (6), basal médial (7), basal ventral (8), basal latéral (9), basal dorsal (10)"),
        g("Lobe supérieur gauche, tronc culminal : apical (1), dorsal (2), ventral (3), souvent apico-dorsal commun"),
        g("Tronc lingulaire : lingulaire supérieur (4) et inférieur (5)"),
        g("Lobe inférieur gauche : apical (6), basal ventral (8), basal latéral (9), basal dorsal (10) ; basal médial le plus souvent absent"),
        g("Segments pyramidaux, sommet au hile, cloisons intersegmentaires ; 10 à droite, 9 à gauche")
      ] },
    { id: 'to17', ch: 'plevre', type: 'description', src: S('48-52'),
      q: "Décrivez la <b>plèvre pariétale</b> : ses portions et ses récessus.",
      grid: [
        g("Plèvre diaphragmatique, unie au diaphragme par le fascia phrénico-pleural (sauf centre tendineux)"),
        g("Plèvre costale doublée du fascia endothoracique"),
        g("Plèvre médiastinale : continue au-dessus de la racine, manchon autour de la racine, ligament pulmonaire en dessous"),
        g("Dôme pleural (plèvre cervicale), renforcé par la membrane de Sibson, dépassant la clavicule de 2 à 3 cm"),
        g("Récessus costo-médiastinal, plus profond à gauche"),
        g("Récessus costo-diaphragmatique, siège des épanchements"),
        g("Innervation sensitive par les nerfs intercostaux et phréniques : très sensible à la douleur")
      ] },
    { id: 'to18', ch: 'medpost', type: 'description', src: S('89-90'),
      q: "Décrivez le <b>système des veines azygos</b> : origine, trajet, affluents et terminaison.",
      grid: [
        g("Azygos : racines reliées à la VCI, réunion subcostale et lombaire ascendante droites"),
        g("Monte sur le flanc droit des 8 dernières vertèbres thoraciques"),
        g("Crosse qui enjambe d'arrière en avant la racine du poumon droit, se jette dans la VCS"),
        g("Affluents : intercostales postérieures droites, hémi-azygos, hémi-azygos accessoire, veines médiastinales, œsophagiennes, bronchiques"),
        g("Hémi-azygos : racine reliée à la veine rénale gauche, flanc gauche jusqu'à T9, passe derrière aorte, conduit thoracique et œsophage"),
        g("Hémi-azygos accessoire : espaces 4 à 8 gauches, se coude en T7-T8"),
        g("Veine intercostale supérieure gauche (espaces 1-3) vers la VBC gauche"),
        g("Rôle d'anastomose intercave (VCS / VCI)")
      ] },
    { id: 'to19', ch: 'medpost', type: 'description', src: S(87),
      q: "Décrivez le <b>trajet du conduit thoracique</b> et son territoire de drainage.",
      grid: [
        g("Origine abdominale : citerne du chyle (Pecquet)"),
        g("Entre dans le thorax par le hiatus aortique"),
        g("Monte entre l'aorte (à gauche) et l'azygos (à droite), derrière l'œsophage, devant les vertèbres"),
        g("Vers T4-T6, s'infléchit vers la gauche derrière l'œsophage"),
        g("Monte dans le médiastin supérieur à gauche de l'œsophage, crosse au-dessus de la subclavière gauche"),
        g("Terminaison dans le confluent jugulo-subclavier gauche"),
        g("Draine tout le corps sauf le quart supérieur droit ; aspect moniliforme (valvules)")
      ] },
    { id: 'to20', ch: 'poumons', type: 'rapports', src: 'Syllabus p. 40 et diaporama Thorax, faces médiastinales',
      q: "Comparez les <b>empreintes et rapports des faces médiastinales</b> des poumons droit et gauche.",
      grid: [
        g("Les deux : hile, empreinte cardiaque (plus profonde à gauche), trajet du phrénique en avant du hile, ligament pulmonaire"),
        g("Droit : empreinte de la VCS et de la VBC droite"),
        g("Droit : empreinte de la crosse de l'azygos au-dessus du hile et de l'azygos en arrière"),
        g("Droit : empreinte de l'œsophage en arrière du hile et de la VCI en bas"),
        g("Gauche : empreinte de l'arc aortique au-dessus du hile"),
        g("Gauche : empreinte de l'aorte descendante en arrière du hile"),
        g("Gauche : empreinte de l'artère subclavière gauche ; incisure cardiaque et lingula sur le bord antérieur")
      ] },
    { id: 'to21', ch: 'paroi', type: 'description', src: S('26, 29-30, 33-34'),
      q: "Décrivez le <b>contenu d'un espace intercostal typique</b> et le trajet d'un nerf intercostal typique.",
      grid: [
        g("Muscles intercostaux externe, interne et intime (orientation des fibres)"),
        g("Paquet vasculo-nerveux entre interne et intime, dans la gouttière costale : veine, artère, nerf de haut en bas"),
        g("Artère intercostale postérieure (aorte) et deux intercostales antérieures (thoracique interne ou musculo-phrénique)"),
        g("Nerf intercostal : branche ventrale de T1-T11, d'abord entre plèvre et membrane intercostale interne"),
        g("Rameau collatéral près de l'angle costal"),
        g("Rameau cutané latéral sur la ligne médio-axillaire, rameau cutané antérieur près du sternum"),
        g("Rameaux communicants blanc et gris avec le tronc sympathique ; dermatome correspondant")
      ] },
    { id: 'to22', ch: 'sein', type: 'description', src: S('19-21'),
      q: "Décrivez la <b>vascularisation, le drainage lymphatique et l'innervation du sein</b>.",
      grid: [
        g("Rameaux mammaires médiaux de l'artère thoracique interne (subclavière)"),
        g("Artères thoracique latérale et thoraco-acromiale (axillaire)"),
        g("Intercostales postérieures des 2e à 4e espaces (aorte)"),
        g("Veines vers la veine axillaire et les thoraciques internes"),
        g("Lymphe : plexus subaréolaire, plus de 75 % vers les nœuds axillaires (pectoraux antérieurs)"),
        g("Quadrants médiaux vers les nœuds parasternaux, voire le sein controlatéral ; quadrants inférieurs vers les nœuds diaphragmatiques inférieurs"),
        g("Nerfs : rameaux cutanés antérieurs et latéraux des 4e à 6e nerfs intercostaux")
      ] }
  ];

  const clinical = [
    { id: 'tc01', ch: 'poumons', src: S('42, 45'),
      scenario: "Un enfant de 3 ans est amené aux urgences pour une toux brutale survenue en mangeant des cacahuètes. La radiographie montre une hyperclarté d'un hémithorax.",
      q: "Dans quelle bronche le corps étranger s'est-il le plus probablement logé ? Justifiez anatomiquement. Quel segment serait atteint chez un patient alité ?",
      grid: [
        g("Bronche principale droite"),
        g("Plus courte (2,5 cm), plus large et plus verticale, dans l'axe de la trachée"),
        g("La gauche est longue (5 cm) et presque horizontale"),
        g("Chez l'alité : segment apical du lobe inférieur (6, de Nelson), bronche de direction dorsale")
      ] },
    { id: 'tc02', ch: 'vaisseaux', src: S(60),
      scenario: "Un homme de 68 ans, hypertendu, consulte pour une voix rauque d'installation progressive. Le scanner montre un anévrisme de la crosse aortique.",
      q: "Quelle structure nerveuse est en cause ? Expliquez la relation anatomique.",
      grid: [
        g("Nerf laryngé récurrent gauche"),
        g("Naît du vague gauche au bord inférieur de l'arc aortique"),
        g("Contourne l'arc d'avant en arrière, à gauche du ligament artériel"),
        g("Remonte dans l'angle trachéo-œsophagien gauche vers le larynx : paralysie de la corde vocale gauche")
      ] },
    { id: 'tc03', ch: 'pericarde', src: S(84),
      scenario: "Un jeune homme est poignardé dans la région parasternale gauche. Il est hypotendu, ses veines jugulaires sont turgescentes et les bruits du cœur assourdis.",
      q: "Quel diagnostic évoquez-vous ? Où s'accumule le sang et pourquoi le cœur est-il comprimé ?",
      grid: [
        g("Tamponnade cardiaque (hémopéricarde)"),
        g("Sang dans la cavité péricardique, entre lames pariétale et viscérale du péricarde séreux"),
        g("Péricarde fibreux inextensible, uni aux gros vaisseaux et au diaphragme"),
        g("Accumulation rapide : compression et gêne au retour veineux")
      ] },
    { id: 'tc04', ch: 'paroi', src: S('8, 34'),
      scenario: "Une patiente présente un épanchement pleural abondant ; on décide une thoracocentèse sur la ligne axillaire postérieure.",
      q: "Où introduire l'aiguille par rapport aux côtes, et pourquoi ? Dans quel récessus le liquide se collecte-t-il ?",
      grid: [
        g("Au bord supérieur de la côte inférieure de l'espace"),
        g("Paquet intercostal dans la gouttière costale du bord inférieur de la côte sus-jacente"),
        g("Ordre veine, artère, nerf de haut en bas"),
        g("Liquide dans le récessus costo-diaphragmatique, partie la plus déclive")
      ] },
    { id: 'tc05', ch: 'coronaires', src: S('78-79'),
      scenario: "Un homme de 60 ans fait un infarctus inférieur. L'ECG montre aussi un bloc atrio-ventriculaire.",
      q: "Quelle artère est occluse ? Expliquez le trouble de conduction.",
      grid: [
        g("Artère coronaire droite (dans sa portion distale / interventriculaire postérieure)"),
        g("Elle vascularise la face inférieure (diaphragmatique) et le tiers postérieur du septum"),
        g("Elle donne classiquement l'artère du nœud atrio-ventriculaire"),
        g("Ischémie du nœud atrio-ventriculaire : bloc")
      ] },
    { id: 'tc06', ch: 'coeur', src: S(79),
      scenario: "Une femme de 55 ans présente une douleur thoracique avec un sus-décalage du segment ST dans le territoire antérieur et septal.",
      q: "Quelle artère est en cause et quel territoire est menacé ?",
      grid: [
        g("Artère interventriculaire antérieure, branche de la coronaire gauche"),
        g("Paroi antérieure, surtout du ventricule gauche, et deux tiers antérieurs du septum"),
        g("Risque pour les branches du faisceau de His (septum)")
      ] },
    { id: 'tc07', ch: 'vaisseaux', src: S(63),
      scenario: "Après une chirurgie médiastinale, la radiographie de contrôle montre une ascension de l'hémicoupole diaphragmatique droite, immobile à la radioscopie.",
      q: "Quel nerf a été lésé ? Décrivez brièvement son trajet thoracique.",
      grid: [
        g("Nerf phrénique droit"),
        g("Longe la VBC droite, la VCS et le péricarde sur l'atrium droit"),
        g("Passe en avant de la racine du poumon droit"),
        g("Traverse le centre tendineux près de l'orifice de la VCI")
      ] },
    { id: 'tc08', ch: 'vaisseaux', src: S('59, 89'), annale: 'Diaporama Thorax, cas clinique « syndrome cave supérieur »',
      scenario: "Un fumeur de 66 ans présente un œdème de la face et du cou « en pèlerine », une cyanose et une circulation veineuse collatérale thoracique. Le scanner montre une masse du médiastin supérieur droit.",
      q: "Quel vaisseau est comprimé ? Quelles voies de suppléance veineuse se développent ?",
      grid: [
        g("Veine cave supérieure (syndrome cave supérieur)"),
        g("VCS dans le médiastin supérieur droit, en avant et à droite de la trachée"),
        g("Suppléance par le système azygos (anastomose intercave vers la VCI)"),
        g("Veines thoraciques internes et épigastriques, veines thoraco-épigastriques superficielles")
      ] },
    { id: 'tc09', ch: 'poumons', src: S('41, 51'),
      scenario: "Lors de la pose d'un cathéter veineux sub-clavier droit, le patient devient brutalement dyspnéique ; le murmure vésiculaire est aboli à droite.",
      q: "Quelle complication suspectez-vous et quelle est sa base anatomique ?",
      grid: [
        g("Pneumothorax droit"),
        g("Le dôme pleural et l'apex dépassent la clavicule de 2 à 3 cm (tiers moyen)"),
        g("L'aiguille perfore la plèvre cervicale et le poumon : air dans la cavité pleurale")
      ] },
    { id: 'tc10', ch: 'sein', src: S('18-19'),
      scenario: "Une patiente de 48 ans présente une tumeur du quadrant supéro-latéral du sein gauche.",
      q: "Vers quels nœuds lymphatiques la tumeur va-t-elle préférentiellement diffuser ? Où diffuserait une tumeur du quadrant inféro-médial ?",
      grid: [
        g("Nœuds axillaires, en premier les pectoraux antérieurs"),
        g("Plus de 75 % de la lymphe, surtout des quadrants latéraux"),
        g("Inféro-médial : nœuds parasternaux (chaîne mammaire interne)"),
        g("Possibles : sein controlatéral, nœuds diaphragmatiques inférieurs (abdominaux)")
      ] },
    { id: 'tc11', ch: 'oesophage', src: S(66),
      scenario: "Un patient cirrhotique vomit du sang rouge. L'endoscopie montre des cordons veineux dilatés au tiers inférieur de l'œsophage.",
      q: "Expliquez la formation de ces varices à partir de la vascularisation veineuse de l'œsophage.",
      grid: [
        g("Varices œsophagiennes par hypertension portale"),
        g("Tiers inférieur de l'œsophage drainé vers le système porte (veine gastrique gauche)"),
        g("Deux tiers supérieurs drainés vers le système azygos (cave)"),
        g("Anastomose porto-cave sous-muqueuse qui se dilate")
      ] },
    { id: 'tc12', ch: 'poumons', src: S(42),
      scenario: "Après une intubation en réanimation, la radiographie montre une atélectasie de tout le poumon gauche.",
      q: "Quelle erreur de positionnement est la plus probable ? Pourquoi ?",
      grid: [
        g("Sonde trop enfoncée dans la bronche principale droite (intubation sélective)"),
        g("Bronche droite courte, large, verticale, dans l'axe de la trachée"),
        g("Poumon gauche non ventilé")
      ] },
    { id: 'tc13', ch: 'paroi', src: S(25),
      scenario: "Après un curage ganglionnaire axillaire, une patiente ne parvient plus à pousser contre un mur : le bord médial de sa scapula se soulève.",
      q: "Quel nerf a été lésé et quel muscle est paralysé ?",
      grid: [
        g("Nerf thoracique long (C5-C7)"),
        g("Muscle dentelé antérieur"),
        g("Scapula alata : la scapula n'est plus plaquée contre le thorax")
      ] },
    { id: 'tc14', ch: 'paroi', src: S('29, 31'), annale: 'Diaporama Thorax, note clinique « herpès zoster »',
      scenario: "Un homme de 70 ans présente une éruption vésiculeuse douloureuse en bande, de la colonne au sternum, sur un seul hémithorax, au niveau du 5e espace intercostal.",
      q: "Quelle structure nerveuse est atteinte et pourquoi la distribution est-elle en bande unilatérale ?",
      grid: [
        g("Zona : réactivation du virus dans le ganglion spinal d'une racine dorsale (T5)"),
        g("Distribution au dermatome T5 par la branche dorsale et les rameaux cutanés latéral et antérieur"),
        g("Dermatome unilatéral, de la ligne médiane postérieure à la ligne médiane antérieure")
      ] },
    { id: 'tc15', ch: 'coeur', src: S('74-75'),
      scenario: "Une femme de 35 ans fait un accident vasculaire cérébral après une thrombose veineuse du mollet. L'échographie montre un passage de bulles de l'atrium droit vers l'atrium gauche.",
      q: "Quelle anomalie anatomique explique cette embolie paradoxale ?",
      grid: [
        g("Persistance du foramen ovale (trou de Botal) : communication interatriale"),
        g("Défaut de fusion du septum primum et du septum secundum"),
        g("Fosse ovale prolongée sous le limbe en cul-de-sac ouvert dans l'atrium gauche"),
        g("Le caillot veineux passe du cœur droit au cœur gauche puis à la circulation systémique")
      ] },
    { id: 'tc16', ch: 'medpost', src: S(87),
      scenario: "Après une œsophagectomie, le drain thoracique gauche ramène un liquide laiteux, riche en triglycérides.",
      q: "Quelle structure a été lésée ? Justifiez par son trajet.",
      grid: [
        g("Conduit thoracique (chylothorax)"),
        g("Monte derrière l'œsophage entre aorte et azygos"),
        g("Passe à gauche vers T4-T6 derrière l'œsophage, d'où le risque lors de sa dissection"),
        g("Transporte la lymphe chyleuse intestinale depuis la citerne du chyle")
      ] },
    { id: 'tc17', ch: 'coeur', src: S(81),
      scenario: "Un homme de 58 ans décrit une douleur constrictive rétrosternale à l'effort, irradiant au bord interne du bras gauche.",
      q: "Expliquez anatomiquement cette irradiation.",
      grid: [
        g("Angine de poitrine : douleur projetée (référée)"),
        g("Fibres sensitives cardiaques avec le sympathique, entrée médullaire par T1 à T5"),
        g("Même segments que les dermatomes du bord ulnaire du membre supérieur (T1-T2) et du haut du thorax")
      ] }
  ];

  ANAT.register('thorax', { open, clinical });
})();
