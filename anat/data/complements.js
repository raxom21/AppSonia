/* Compléments : schémas légendés du thorax (lot 4), cas cliniques supplémentaires, V/F vagin-vulve-pénis, fiches par chapitre.
   Chargé après lexique.js (complète ANAT.lexMap). */
(function () {
  const T = (n, label, x, y) => ({ n, label, x, y });
  const PIN = "Écrivez au stylet le nom de chaque structure désignée par une pastille (les traits de légende d'origine sont à ignorer), puis affichez la correction.";
  const ST = p => `Syllabus « Anatomie du thorax », p. ${p}`;
  const SA = p => `Syllabus « L'abdomen », p. ${p}`;
  const DV = s => `Diaporama Pelvis : ${s}`;
  const g = (item, detail) => ({ item, detail });
  const v = (id, ch, a, trap, src, s, exp) => ({ id, ch, a, trap, src, s, exp: `<p><b>${a ? 'Vrai' : 'Faux'}.</b> ${exp}</p>` });

  /* ---------------- Images (schémas légendés du diaporama Thorax) ---------------- */
  const thxImg = [
    { id: 'tl01', ch: 'coeur', modality: 'Schéma', task: 'identify', pins: true, img: 'img/thorax/schema_atrium_droit.jpg', src: 'Diaporama Thorax, intérieur de l\'atrium et de l\'auricule droits (fig. 2.32, schéma légendé)',
      prompt: "Atrium droit ouvert, paroi antérieure réclinée et réséquée. " + PIN,
      targets: [T(1, 'Artère pulmonaire droite', .091, .124), T(2, 'Veine cave supérieure', .277, .224), T(3, 'Fosse ovale', .277, .619), T(4, 'Orifice du sinus coronaire', .421, .735), T(5, 'Veine cave inférieure et sa valvule', .234, .840), T(6, 'Auricule droite', .617, .456)],
      note: "Le sinus coronaire s'ouvre en avant et à gauche de l'ostium de la VCI ; la fosse ovale occupe la paroi septale." },
    { id: 'tl02', ch: 'poumons', modality: 'Schéma', task: 'identify', pins: true, img: 'img/thorax/schema_poumon_droit.jpg', src: 'Diaporama Thorax, face médiale du poumon droit (fig. 2.21, schéma légendé)',
      prompt: "Face médiale du poumon droit (avant à gauche de l'image). " + PIN,
      targets: [T(1, 'Artère pulmonaire droite (branche)', .423, .356), T(2, 'Bronche principale droite', .518, .388), T(3, 'Veines pulmonaires droites', .544, .532)],
      note: "Les veines sont les éléments les plus inférieurs et antérieurs du hile ; la bronche est postérieure, enjambée par la crosse de l'azygos (sillon bleu)." },
    { id: 'tl03', ch: 'poumons', modality: 'Schéma', task: 'identify', pins: true, img: 'img/thorax/schema_poumon_gauche.jpg', src: 'Diaporama Thorax, face médiale du poumon gauche (fig. 2.22, schéma légendé)',
      prompt: "Face médiale du poumon gauche (avant à droite de l'image). " + PIN,
      targets: [T(1, 'Artère pulmonaire gauche', .409, .349), T(2, 'Bronche principale gauche', .333, .407), T(3, 'Veine pulmonaire inférieure gauche', .301, .503), T(4, 'Lingula (lobe supérieur gauche)', .796, .907)],
      note: "À gauche, l'artère pulmonaire est l'élément le plus haut du hile ; le sillon rose est l'empreinte de l'aorte." }
  ];
  Object.assign(ANAT.lexMap, {
    tl01: { 1: 'artère pulmonaire droite', 2: 'veine cave supérieure', 3: 'fosse ovale', 4: 'sinus coronaire', 5: 'veine cave inférieure', 6: 'auricule droit' },
    tl02: { 1: 'artère pulmonaire droite', 2: 'bronche souche droite', 3: 'veine pulmonaire inférieure droite' },
    tl03: { 1: 'artère pulmonaire gauche', 2: 'bronche souche gauche', 3: 'veine pulmonaire inférieure gauche', 4: 'lobe pulmonaire supérieur gauche' }
  });

  /* ---------------- Cas cliniques supplémentaires ---------------- */
  const thxCas = [
    { id: 'tc20', ch: 'oesophage', src: ST('65-66, 86'),
      scenario: "Une patiente avale accidentellement un os de poulet. Quelques heures plus tard, elle présente une douleur rétrosternale et l'endoscopie montre l'os bloqué à environ 25 cm des arcades dentaires.",
      q: "Citez les rétrécissements de l'œsophage. À quel niveau l'os est-il probablement bloqué et quelles structures voisines risque-t-il de léser ?",
      grid: [g("Rétrécissements : cricoïdien, aortique, bronchique, diaphragmatique"), g("Niveau probable : rétrécissement aortico-bronchique (crosse aortique, bronche principale gauche)"), g("Risque : perforation vers l'aorte (fistule aorto-œsophagienne)"), g("Risque : médiastinite, rapport avec l'atrium gauche plus bas")] },
    { id: 'tc21', ch: 'plevre', src: ST('49, 52'),
      scenario: "Un homme de 30 ans, grand et mince, ressent une douleur thoracique brutale latérale droite avec dyspnée. La radiographie montre une ligne pleurale et l'absence de trame pulmonaire en périphérie.",
      q: "Quel est le diagnostic ? Expliquez le mécanisme et la base anatomique de la douleur.",
      grid: [g("Pneumothorax spontané"), g("Rupture d'une bulle sous-pleurale : air dans la cavité pleurale, collapsus pulmonaire"), g("Cavité pleurale normalement virtuelle, en pression négative"), g("Douleur par irritation de la plèvre pariétale, innervée par les nerfs intercostaux (la viscérale est peu sensible)")] },
    { id: 'tc22', ch: 'vaisseaux', src: ST('62-63'),
      scenario: "Après une thyroïdectomie totale, une patiente présente une voix bitonale et des fausses routes.",
      q: "Quel nerf a pu être lésé ? Pourquoi est-il exposé dans le cou, et pourquoi le droit et le gauche n'ont-ils pas le même trajet ?",
      grid: [g("Nerf laryngé récurrent"), g("Il remonte dans l'angle trachéo-œsophagien, au contact de la face postérieure de la thyroïde et de l'artère thyroïdienne inférieure"), g("Droit : naît du vague devant la subclavière droite et la contourne par en dessous"), g("Gauche : naît sous l'arc aortique, à gauche du ligament artériel")] },
    { id: 'tc23', ch: 'medpost', src: ST(85),
      scenario: "Un homme hypertendu présente une douleur thoracique déchirante irradiant dans le dos, entre les omoplates. Le scanner montre une dissection de l'aorte thoracique descendante.",
      q: "Décrivez le trajet de l'aorte thoracique et ses rapports dans le médiastin postérieur.",
      grid: [g("Commence sur le flanc gauche du bord inférieur de T4, prolonge l'arc aortique"), g("Descend sur le flanc gauche de T5 à T12, se rapproche du plan médian"), g("Passe derrière la racine du poumon gauche, le péricarde et l'œsophage"), g("Conduit thoracique et azygos à sa droite ; franchit l'hiatus aortique en T12")] },
    { id: 'tc24', ch: 'sein', src: ST('17-19'),
      scenario: "Une patiente présente une masse du sein gauche ; la peau en regard est rétractée en « peau d'orange ».",
      q: "Quelles structures anatomiques expliquent la rétraction cutanée ? Où siègent les premiers relais ganglionnaires à explorer ?",
      grid: [g("Ligaments suspenseurs (de Cooper), ancrant la glande au derme"), g("Envahissement et raccourcissement : rétraction cutanée ; œdème lymphatique : peau d'orange"), g("Nœuds axillaires (pectoraux antérieurs) pour la majorité de la lymphe"), g("Nœuds parasternaux pour les quadrants médiaux")] }
  ];
  const abdCas = [
    { id: 'ac20', ch: 'foie', src: SA('84-85'),
      scenario: "Un patient opéré présente une fièvre et une douleur de l'hypochondre droit irradiant à l'épaule ; le scanner montre une collection entre le foie et la coupole diaphragmatique droite.",
      q: "Où se situe la collection ? Pourquoi la douleur irradie-t-elle à l'épaule ?",
      grid: [g("Abcès du récessus sub-phrénique droit"), g("Récessus entre foie et diaphragme, séparés à droite et à gauche par le ligament falciforme"), g("Communication avec la gouttière paracolique droite"), g("Irritation du péritoine diaphragmatique central innervé par le nerf phrénique (C3-C5) : douleur projetée à l'épaule")] },
    { id: 'ac21', ch: 'estomac', src: SA('45, 31'),
      scenario: "Un ulcère de la face postérieure de l'estomac perfore. Le liquide gastrique se collecte d'abord derrière l'estomac.",
      q: "Dans quel espace le liquide se collecte-t-il ? Quels organes peuvent être atteints par un ulcère térébrant de cette face ?",
      grid: [g("Bourse omentale (arrière-cavité des épiploons)"), g("Communication avec la grande cavité par le foramen épiploïque"), g("Pancréas (corps, queue) : pancréatite, douleur dorsale"), g("Artère splénique le long du bord supérieur du pancréas : hémorragie")] },
    { id: 'ac22', ch: 'pancreas', src: SA('99-100'),
      scenario: "Un patient alcoolique présente une douleur épigastrique transfixiante irradiant dans le dos, soulagée en position penchée en avant.",
      q: "Quel organe est en cause ? Expliquez l'irradiation dorsale par sa situation.",
      grid: [g("Pancréas (pancréatite aiguë)"), g("Organe rétropéritonéal, devant L1-L2, l'aorte et les piliers"), g("En arrière de l'estomac, dans le lit gastrique (bourse omentale)"), g("Innervation par les plexus cœliaque et mésentérique supérieur, proches de la paroi postérieure")] },
    { id: 'ac23', ch: 'rectum', src: SA('74, 78-79'),
      scenario: "Un patient constipé décrit une douleur anale intense lors de la défécation, avec un peu de sang rouge ; l'examen montre une fissure sous la ligne pectinée.",
      q: "Pourquoi cette lésion est-elle si douloureuse, alors que les hémorroïdes internes le sont peu ?",
      grid: [g("La ligne pectinée sépare deux territoires d'origine embryologique différente"), g("Sous la ligne : origine ectodermique, innervation somatique par le nerf rectal inférieur (honteux)"), g("Au-dessus : innervation autonome, sensible à la distension seulement"), g("Spasme réflexe du sphincter externe qui entretient la douleur")] },
    { id: 'ac24', ch: 'diaphragme', src: SA('121') + ' ; diaporama Estomac (hernie hiatale)',
      scenario: "Une patiente obèse se plaint de brûlures rétrosternales en position couchée. Le transit baryté montre une partie de l'estomac au-dessus du diaphragme.",
      q: "Quel est le diagnostic ? Décrivez l'orifice concerné et ses rapports.",
      grid: [g("Hernie hiatale (par glissement le plus souvent)"), g("Hiatus œsophagien, uniquement musculaire, formé par les piliers (surtout le droit), en T10"), g("Livre passage à l'œsophage, aux nerfs vagues et à la veine gastrique gauche"), g("Perte de l'angle de His et de la jonction œso-gastrique sous-diaphragmatique : reflux")] },
    { id: 'ac25', ch: 'paroi', src: 'Diaporama Parois abdominales et diaphragme : hernies, p. 48, 56',
      scenario: "Une femme de 75 ans présente une tuméfaction douloureuse, irréductible, sous le pli de l'aine droit, avec vomissements et arrêt des gaz.",
      q: "Quel type de hernie suspectez-vous ? Quel est son trajet et pourquoi est-ce une urgence ?",
      grid: [g("Hernie crurale (fémorale) étranglée"), g("Passe sous le ligament inguinal par l'anneau fémoral, en dedans de la veine fémorale"), g("Collet étroit limité par le ligament lacunaire : risque élevé d'étranglement"), g("Étranglement : occlusion et ischémie de l'anse, urgence chirurgicale")] },
    { id: 'ac26', ch: 'rein', src: SA('109, 121'),
      scenario: "Lors d'une lombotomie pour chirurgie rénale, le chirurgien ouvre accidentellement la plèvre.",
      q: "Expliquez anatomiquement le risque pleural lors d'un abord du pôle supérieur du rein.",
      grid: [g("La portion thoracique de la face postérieure du rein répond au diaphragme et aux dernières côtes"), g("Le récessus costo-diaphragmatique descend jusqu'au niveau de L1"), g("Le rein gauche, plus haut, a une portion thoracique plus étendue"), g("Trigone lombo-costal : contact possible entre graisse pararénale et tissu sous-pleural")] }
  ];
  const uroCas = [
    { id: 'uc20', ch: 'vagin', src: DV('kyste de la glande de Bartholin ; vulve'),
      scenario: "Une femme de 25 ans consulte pour une tuméfaction douloureuse de la partie postérieure de la grande lèvre gauche, fébrile.",
      q: "Quelle structure est en cause ? Où s'abouche-t-elle et quel est son homologue masculin ?",
      grid: [g("Glande vestibulaire majeure (de Bartholin) : abcès"), g("Située à l'extrémité postérieure du bulbe vestibulaire"), g("S'abouche dans le vestibule, entre petite lèvre et hymen"), g("Homologue : glande bulbo-urétrale (de Cowper)")] },
    { id: 'uc21', ch: 'penis', src: DV('érection ; vascularisation du pénis'),
      scenario: "Un patient diabétique se plaint d'une dysfonction érectile ; l'écho-doppler montre une insuffisance de remplissage des corps caverneux.",
      q: "Décrivez la vascularisation artérielle du pénis et les mécanismes de l'érection.",
      grid: [g("Artère honteuse interne (iliaque interne) : artères profondes (caverneuses), dorsales et du bulbe"), g("Relâchement des artères hélicines par stimulation parasympathique (nerfs caverneux, S2-S4)"), g("Remplissage des corps caverneux"), g("Compression du retour veineux par les ischio-caverneux et bulbo-spongieux")] },
    { id: 'uc22', ch: 'vessie', src: DV('vessie, systématisation'),
      scenario: "Après un traumatisme de la moelle sacrée (S2-S4), un patient ne parvient plus à vider sa vessie.",
      q: "Expliquez la rétention par l'innervation de la vessie.",
      grid: [g("Le détrusor est commandé par le parasympathique sacré S2-S4"), g("Voie : nerfs splanchniques pelviens puis plexus hypogastrique inférieur"), g("Lésion : détrusor non contractile, vessie flasque, rétention"), g("Le sympathique (T11-L2) maintient la continence (col vésical)")] },
    { id: 'uc23', ch: 'ovaire', src: DV('trompe utérine ; vascularisation des ovaires'),
      scenario: "Une adolescente présente une douleur pelvienne droite brutale avec vomissements ; l'échographie montre un ovaire droit augmenté de volume, mal vascularisé.",
      q: "Quel diagnostic évoquez-vous ? Quelles structures vasculaires sont concernées ?",
      grid: [g("Torsion d'annexe (ovaire et trompe)"), g("Rotation autour du ligament suspenseur de l'ovaire (lombo-ovarien) et du ligament propre"), g("Ligament suspenseur contenant les vaisseaux ovariques (artère ovarique née de l'aorte)"), g("Anastomose avec la branche ovarique de l'artère utérine dans le mésovarium")] },
    { id: 'uc24', ch: 'plancher', src: DV('nerf honteux ; canal d\'Alcock'),
      scenario: "Un cycliste de compétition se plaint de douleurs et d'engourdissement du périnée et des organes génitaux en position assise.",
      q: "Quel nerf est comprimé ? Décrivez son trajet.",
      grid: [g("Nerf honteux (pudendal), S2-S4"), g("Sort du pelvis par le grand foramen sciatique, contourne l'épine sciatique, revient par le petit"), g("Chemine dans le canal d'Alcock (fascia de l'obturateur interne)"), g("Branches : rectal inférieur, périnéal, dorsal du pénis ou du clitoris")] }
  ];

  /* ---------------- V/F : vagin, vulve, pénis, scrotum ---------------- */
  const uroVF = [
    v('uv01','vagin',true,'rap',DV('organes génitaux féminins, coupe médiane'),"Le vagin est un conduit musculo-membraneux oblique en bas et en avant, entre la vessie et l'urètre en avant et le rectum en arrière.","Sa paroi antérieure est plus courte que la postérieure."),
    v('uv02','vagin',false,'rap',DV('organes génitaux féminins, coupe médiane'),"La paroi postérieure du vagin est plus courte que sa paroi antérieure.","La paroi <b>postérieure</b> est la plus longue ; son extrémité supérieure forme le fornix postérieur, le plus profond."),
    v('uv03','vagin',true,'rap',DV('organes génitaux féminins'),"Dans sa partie inférieure, le vagin est séparé du canal anal par le centre tendineux du périnée.","Plus haut, le septum recto-vaginal le sépare du rectum."),
    v('uv04','vagin',true,'def',DV('vulve'),"Le vestibule du vagin, limité par les petites lèvres, reçoit le méat urétral en avant et l'ostium du vagin en arrière.","Les glandes vestibulaires majeures s'y abouchent de chaque côté de l'ostium."),
    v('uv05','vagin',false,'def',DV('vulve ; clitoris'),"Les bulbes vestibulaires sont homologues des corps caverneux du pénis.","Ils sont homologues du <b>bulbe et du corps spongieux</b> ; ce sont les corps caverneux du clitoris qui sont homologues des corps caverneux du pénis."),
    v('uv06','vagin',true,'def',DV('vulve'),"Les grandes lèvres sont homologues du scrotum.","Elles reçoivent la terminaison du ligament rond, comme le scrotum reçoit le gubernaculum."),
    v('uv07','vagin',false,'nerf',DV('périnée féminin, vascularisation'),"La sensibilité du clitoris est assurée par le nerf ilio-inguinal.","Elle est assurée par le nerf <b>dorsal du clitoris</b>, branche du nerf honteux. L'ilio-inguinal innerve la partie antérieure des grandes lèvres."),
    v('uv08','vagin',true,'lymph',DV('drainage lymphatique du petit bassin'),"La lymphe de la partie inférieure du vagin et de la vulve se draine vers les nœuds inguinaux superficiels.","La partie supérieure du vagin rejoint les nœuds iliaques internes et externes."),
    v('uv09','penis',true,'def',DV('pénis'),"La racine du pénis comprend le bulbe, médian, et les deux piliers, fixés aux branches ischio-pubiennes.","Le bulbe se prolonge par le corps spongieux, les piliers par les corps caverneux."),
    v('uv10','penis',false,'def',DV('pénis, corps spongieux et caverneux'),"L'urètre spongieux chemine dans les corps caverneux.","Il chemine dans le <b>corps spongieux</b>, ventral, qui se termine par le gland."),
    v('uv11','penis',true,'def',DV('pénis'),"Le ligament suspenseur du pénis le rattache à la face antérieure de la symphyse pubienne.","Le ligament fundiforme naît de la ligne blanche et entoure le pénis."),
    v('uv12','penis',true,'vasc',DV('irrigation du pénis'),"La veine dorsale profonde du pénis se draine dans le plexus veineux prostatique.","Elle passe sous la symphyse pubienne."),
    v('uv13','penis',false,'nerf',DV('érection'),"L'érection est principalement sous commande sympathique.","Elle dépend du <b>parasympathique</b> (nerfs caverneux, S2-S4) ; le sympathique intervient dans l'émission et la fermeture du col vésical lors de l'éjaculation."),
    v('uv14','penis',true,'def',DV('scrotum'),"Le muscle dartos est un muscle lisse du tissu sous-cutané du scrotum.","Il plisse la peau du scrotum et participe à la thermorégulation testiculaire, avec le crémaster (strié)."),
    v('uv15','penis',false,'lymph',DV('drainage lymphatique, pénis/scrotum/testicule'),"Les lymphatiques de la peau du pénis et du scrotum rejoignent les nœuds lombaires.","Ils rejoignent les nœuds <b>inguinaux superficiels</b> ; ce sont ceux du testicule qui gagnent les nœuds lombaires.")
  ];

  /* ---------------- Fiches par chapitre manquantes ---------------- */
  const thxFiches = [
    { title: 'Seins', html: `<ul><li>Base : 2e à 6e côte, bord latéral du sternum à la ligne médio-axillaire ; prolongement axillaire.</li><li>2/3 sur le fascia du grand pectoral, 1/3 sur le dentelé antérieur ; espace rétro-mammaire.</li><li>Ligaments de Cooper (vers le derme) ; 15-20 lobules et conduits lactifères.</li><li>Artères : thoracique interne (subclavière), thoracique latérale et thoraco-acromiale (axillaire), intercostales 2-4 (aorte).</li><li>Veines : surtout axillaire.</li><li>Lymphe : &gt; 75 % axillaire (pectoraux antérieurs) ; quadrants médiaux vers les parasternaux.</li><li>Nerfs : rameaux cutanés des 4e-6e intercostaux.</li></ul>` },
    { title: 'Plèvres', html: `<ul><li>Viscérale (adhère au poumon, s'insinue dans les scissures, artères bronchiques, peu sensible).</li><li>Pariétale : costale, diaphragmatique (sauf centre tendineux), médiastinale, dôme (membrane de Sibson, dépasse la clavicule de 2-3 cm).</li><li>Ligament pulmonaire sous la racine.</li><li>Récessus costo-médiastinal (plus profond à gauche) ; costo-diaphragmatique (épanchements).</li><li>Innervation pariétale : intercostaux et phrénique, très sensible.</li><li>Pneumothorax = air ; hémothorax = sang ; épanchement = liquide.</li></ul>` },
    { title: 'Trachée et œsophage', html: `<h4>Trachée</h4><ul><li>12 cm (homme), 16-20 anneaux ouverts en arrière (muscle trachéal) ; de C6 à l'angle sternal (T4-T5).</li><li>Thoracique : en arrière l'œsophage ; en avant crosse aortique et TABC ; à gauche crosse, récurrent gauche, carotide commune gauche ; à droite crosse de l'azygos, vague droit (loge de Barety).</li></ul><h4>Œsophage</h4><ul><li>Cervical 5 cm, thoracique 16 cm, abdominal 2 cm ; hiatus en T10.</li><li>Rétrécissements : cricoïdien, aortique, bronchique, diaphragmatique.</li><li>Sus-aortique : déborde la trachée à gauche (récurrent gauche dans l'angle).</li><li>Inter-azygo-aortique : crosse aortique à gauche, crosse de l'azygos à droite, bronche gauche en avant.</li><li>Sous-azygo-aortique : atrium gauche en avant, aorte en arrière.</li><li>Veines : 2/3 supérieurs vers l'azygos, 1/3 inférieur vers la porte (varices).</li></ul>` }
  ];
  const uroFiches = [
    { title: 'Organes génitaux externes', html: `<h4>Pénis</h4><ul><li>Racine : bulbe (corps spongieux) + piliers (corps caverneux) sur les branches ischio-pubiennes.</li><li>Urètre spongieux dans le corps spongieux, gland.</li><li>Artères : honteuse interne (profondes, dorsales, du bulbe) ; veine dorsale profonde vers le plexus prostatique.</li><li>Érection : parasympathique (nerfs caverneux) ; ischio-caverneux et bulbo-spongieux.</li><li>Lymphe : peau vers inguinaux superficiels ; testicule vers lombaires.</li></ul><h4>Vulve</h4><ul><li>Grandes lèvres (homologues du scrotum, ligament rond), petites lèvres, vestibule (méat urétral en avant de l'ostium vaginal).</li><li>Clitoris : gland, corps, piliers ; bulbes vestibulaires (homologues du corps spongieux) ; glandes de Bartholin.</li><li>Nerf dorsal du clitoris (honteux).</li></ul><h4>Vagin</h4><ul><li>Entre vessie/urètre et rectum ; paroi postérieure plus longue ; fornix postérieur au contact du Douglas.</li><li>Artères : vaginale, utérine, rectale moyenne, honteuse interne.</li></ul>` }
  ];

  const uroOpen = [
    { id: 'uo20', ch: 'peritoine', type: 'rapports', src: 'Syllabus abdomen p. 71-73',
      q: "Décrivez les <b>rapports du rectum pelvien</b> (ampoule rectale) chez l'homme et chez la femme.",
      grid: [g("En arrière : sacrum et coccyx, fascia présacral, vaisseaux sacraux, plexus sacral"), g("Haut rectum partiellement péritonisé ; bas rectum sous-péritonéal"), g("Homme en avant : cul-de-sac recto-vésical, puis vésicules séminales, ampoules déférentielles, prostate (septum de Denonvilliers)"), g("Femme en avant : cul-de-sac recto-utérin, puis vagin (septum recto-vaginal)"), g("Latéralement : fosses para-rectales, élévateur de l'anus, fosse ischio-anale, uretère pelvien (et ovaire chez la femme)")] },
    { id: 'uo21', ch: 'testicule', type: 'description', src: 'Diaporama Pelvis : testicule, cordon spermatique',
      q: "Énumérez les <b>enveloppes du testicule</b> et le <b>contenu du cordon spermatique</b>.",
      grid: [g("Peau du scrotum et dartos"), g("Fascia spermatique externe (oblique externe)"), g("Muscle et fascia crémastériens (oblique interne)"), g("Fascia spermatique interne (fascia transversalis)"), g("Tunique vaginale (vestige du processus vaginal), puis albuginée"), g("Cordon : conduit déférent et son artère, artère testiculaire (aorte), plexus pampiniforme, lymphatiques, nerfs, branche génitale du génito-fémoral")] },
    { id: 'uo22', ch: 'uretre', type: 'description', src: 'Diaporama Pelvis : urètre ; vessie chez la femme',
      q: "Comparez l'<b>urètre masculin et l'urètre féminin</b> (longueur, trajet, sphincters, conséquences cliniques).",
      grid: [g("Masculin : 16-20 cm, quatre parties (prépostatique, prostatique, membranacée, spongieuse), deux courbures"), g("Féminin : environ 4 cm, devant le vagin, méat dans le vestibule en avant de l'ostium vaginal"), g("Sphincter interne lisse au col vésical ; sphincter externe strié (nerf honteux)"), g("Femme : urètre court, infections urinaires ascendantes plus fréquentes"), g("Homme : sondage gêné par les courbures et la partie membranacée, compression par la prostate")] },
    { id: 'uo23', ch: 'vaisseaux', type: 'description', src: 'Syllabus abdomen p. 131-133 ; diaporama Pelvis : plexus hypogastrique',
      q: "Décrivez les <b>plexus hypogastriques</b> et l'innervation autonome des viscères pelviens.",
      grid: [g("Plexus hypogastrique supérieur (nerf présacré) devant la bifurcation aortique"), g("Nerfs hypogastriques droit et gauche vers les plexus hypogastriques inférieurs"), g("Plexus inférieurs de part et d'autre du rectum, du col utérin et de la vessie"), g("Sympathique : T10-L2, splanchniques lombaires, ganglions sacraux"), g("Parasympathique : nerfs splanchniques pelviens S2-S4"), g("Plexus viscéraux : rectaux, vésicaux, prostatiques (nerfs caverneux), utéro-vaginaux")] },
    { id: 'uo24', ch: 'vagin', type: 'description', src: 'Diaporama Pelvis : vulve, muscles et vascularisation du périnée féminin',
      q: "Décrivez la <b>vulve</b> : constituants, structures érectiles, glandes, vascularisation et innervation.",
      grid: [g("Mont du pubis, grandes lèvres (ligament rond), petites lèvres, vestibule"), g("Méat urétral en avant de l'ostium vaginal"), g("Clitoris (gland, corps, piliers sous les ischio-caverneux) ; bulbes vestibulaires sous les bulbo-spongieux"), g("Glandes vestibulaires majeures (Bartholin)"), g("Artères : honteuse interne (périnéale, labiales, du clitoris) et honteuses externes (fémorale)"), g("Nerfs : honteux (périnéal, dorsal du clitoris), ilio-inguinal et génito-fémoral en avant")] },
    { id: 'uo25', ch: 'prostate', type: 'rapports', src: 'Diaporama Pelvis : vésicules séminales, canal déférent',
      q: "Décrivez les <b>vésicules séminales et les ampoules des conduits déférents</b> : situation, rapports et terminaison.",
      grid: [g("À la face postérieure de la vessie, au-dessus de la prostate"), g("Ampoules déférentielles médiales, vésicules latérales"), g("En avant : vessie (triangle inter-déférentiel) ; en arrière : rectum (septum de Denonvilliers)"), g("Uretère passant sous le déférent et entre vessie et vésicule"), g("Conduit de la vésicule + ampoule = conduit éjaculateur, à travers la prostate vers le colliculus séminal"), g("Sécrétion riche en fructose et prostaglandines")] }
  ];

  ANAT.register('thorax', { imaging: thxImg, clinical: thxCas, fiches: thxFiches });
  ANAT.register('abdomen', { clinical: abdCas });
  ANAT.register('urogenital', { clinical: uroCas, vf: uroVF, fiches: uroFiches, open: uroOpen });
})();
