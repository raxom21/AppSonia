/* Entraînement (niveau examen) : questions ouvertes et cas cliniques complémentaires,
   pour que chaque chapitre ait au moins 2 questions ouvertes et 1 cas clinique. */
(function () {
  const g = (item, detail) => ({ item, detail });
  const T = c => `Syllabus « Anatomie du thorax », ${c}`, A = c => `Syllabus « L'abdomen », chapitre ${c}`, P = t => `Diaporama Pelvis : ${t}`;
  const CH = p => `Diaporama « Aorte, VCI, plexus nerveux », p. ${p}`;

  ANAT.register('thorax', {
    open: [
      { id: 'xot01', ch: 'paroi', type: 'description', src: T('paroi thoracique'), q: "Décrivez le <b>contenu d'un espace intercostal</b> et justifiez le site de ponction pleurale.",
        grid: [g("Muscles intercostaux externes (fibres en bas et en avant)"), g("Muscles intercostaux internes"), g("Muscles intercostaux intimes (couche profonde)"), g("Paquet vasculo-nerveux entre intercostaux internes et intimes"), g("Dans le sillon costal, sous la côte : veine, artère, nerf de haut en bas"), g("Fascia endothoracique et plèvre pariétale en profondeur"), g("Ponction au bord supérieur de la côte inférieure pour éviter le paquet")] },
      { id: 'xot02', ch: 'sein', type: 'description', src: T('les seins'), q: "Décrivez la <b>vascularisation et le drainage lymphatique du sein</b>.",
        grid: [g("Rameaux perforants de l'artère thoracique interne (partie médiale)"), g("Artère thoracique latérale, branche de l'axillaire (partie latérale)"), g("Rameaux des artères intercostales postérieures"), g("Veines vers la veine axillaire et la thoracique interne"), g("Environ 75 % de la lymphe vers les nœuds axillaires"), g("Quadrants médiaux en partie vers les nœuds parasternaux"), g("Conséquence : curage axillaire et lymphœdème du membre supérieur")] },
      { id: 'xot03', ch: 'plevre', type: 'description', src: T('les plèvres'), q: "Décrivez les <b>plèvres</b> : feuillets, parties, récessus et innervation.",
        grid: [g("Plèvre viscérale sur le poumon, dans les fissures"), g("Plèvre pariétale : costale, médiastinale, diaphragmatique, cervicale (dôme)"), g("Cavité pleurale virtuelle, fine lame de liquide"), g("Récessus costo-diaphragmatique, le plus déclive"), g("Récessus costo-médiastinal antérieur, plus marqué à gauche"), g("Limites : 8e côte (médio-claviculaire), 10e (axillaire moyenne), 12e (en arrière)"), g("Plèvre costale innervée par les intercostaux, médiastinale par le phrénique"), g("Plèvre viscérale insensible (autonome)")] },
      { id: 'xot04', ch: 'trachee', type: 'rapports', src: T('médiastin supérieur, la trachée'), q: "Listez les <b>rapports de la trachée thoracique</b>.",
        grid: [g("En avant : thymus (ou reliquat), veine brachio-céphalique gauche"), g("En avant : tronc brachio-céphalique, carotide commune gauche, crosse de l'aorte"), g("En arrière : œsophage"), g("À gauche : crosse de l'aorte, carotide commune et subclavière gauches"), g("À gauche : nerf laryngé récurrent gauche (sillon trachéo-œsophagien)"), g("À droite : plèvre et poumon droits, crosse de l'azygos, nerf vague droit"), g("À droite : veine brachio-céphalique droite et VCS"), g("Bifurcation en T4-T5, nœuds trachéo-bronchiques")] },
      { id: 'xot05', ch: 'oesophage', type: 'rapports', src: T('médiastin postérieur, l\'œsophage'), q: "Listez les <b>rapports de l'œsophage thoracique</b>.",
        grid: [g("En avant : trachée puis bronche principale gauche"), g("En avant, plus bas : péricarde et atrium gauche"), g("En arrière : colonne vertébrale, veine azygos, conduit thoracique"), g("En arrière et à gauche, plus bas : aorte descendante"), g("À gauche : crosse de l'aorte, nerf récurrent gauche"), g("À droite : crosse de l'azygos, plèvre médiastinale droite"), g("Nerfs vagues formant le plexus œsophagien")] },
      { id: 'xot06', ch: 'conduction', type: 'description', src: T('le cœur, système de conduction'), q: "Décrivez le <b>système de conduction du cœur</b> et sa vascularisation.",
        grid: [g("Nœud sinu-atrial : paroi de l'atrium droit, près de la VCS, haut de la crête terminale"), g("Nœud atrio-ventriculaire : septum interatrial, près de l'orifice du sinus coronaire"), g("Faisceau de His : traverse le squelette fibreux, seule connexion atrio-ventriculaire"), g("Branches droite et gauche dans le septum interventriculaire"), g("Branche droite par la trabécule septo-marginale"), g("Fibres de Purkinje sous l'endocarde ventriculaire"), g("Nœuds vascularisés le plus souvent par la coronaire droite"), g("Sympathique accélère, vague ralentit")] },
      { id: 'xot07', ch: 'pericarde', type: 'description', src: T('le péricarde'), q: "Décrivez le <b>péricarde</b> : constitution, sinus, vascularisation et innervation.",
        grid: [g("Péricarde fibreux externe, fixé au centre tendineux du diaphragme et au sternum"), g("Péricarde séreux : feuillet pariétal et viscéral (épicarde)"), g("Cavité péricardique entre les deux feuillets séreux, 15 à 50 ml"), g("Sinus transverse : derrière aorte et tronc pulmonaire, devant VCS et atriums"), g("Sinus oblique : derrière l'atrium gauche, entre les veines pulmonaires"), g("Artères péricardiaco-phréniques (thoraciques internes)"), g("Innervation du fibreux et du pariétal par les nerfs phréniques")] }
    ],
    clinical: [
      { id: 'xct01', ch: 'trachee', src: T('médiastin supérieur, la trachée'),
        scenario: "Un enfant de 3 ans s'étouffe en mangeant une cacahuète. Après une quinte de toux, il présente une respiration sifflante unilatérale.",
        q: "Dans quelle bronche le corps étranger s'est-il le plus probablement logé ? Justifiez anatomiquement.",
        grid: [g("Bronche principale droite"), g("Plus courte et plus large que la gauche"), g("Plus verticale, dans le prolongement de la trachée"), g("La gauche est plus horizontale car elle passe sous la crosse de l'aorte")] },
      { id: 'xct02', ch: 'conduction', src: T('le cœur, système de conduction'),
        scenario: "Un patient de 65 ans fait un infarctus inférieur par occlusion de la coronaire droite. L'électrocardiogramme montre ensuite une bradycardie avec dissociation entre ondes P et complexes QRS.",
        q: "Quelle structure de conduction est atteinte et pourquoi ?",
        grid: [g("Nœud atrio-ventriculaire (bloc atrio-ventriculaire)"), g("Artère du nœud atrio-ventriculaire issue le plus souvent de la coronaire droite"), g("Naissance près de la croix du cœur, avec l'interventriculaire postérieure"), g("Rythme d'échappement ventriculaire lent")] }
    ]
  });

  ANAT.register('abdomen', {
    open: [
      { id: 'xoa01', ch: 'estomac', type: 'description', src: A('Estomac'), q: "Décrivez la <b>vascularisation artérielle et veineuse de l'estomac</b>.",
        grid: [g("Gastrique gauche (tronc cœliaque) et droite (hépatique propre) : petite courbure"), g("Gastro-omentale droite (gastro-duodénale) et gauche (splénique) : grande courbure"), g("Gastriques courtes (splénique) : fundus"), g("Gastrique postérieure (splénique)"), g("Veines gastriques gauche et droite vers la veine porte"), g("Gastro-omentale droite vers la VMS, gauche et courtes vers la splénique"), g("Anastomose porto-cave œsophagienne par la gastrique gauche")] },
      { id: 'xoa02', ch: 'duodenum', type: 'description', src: A('Duodénum'), q: "Décrivez la <b>vascularisation du duodénum</b> et son intérêt chirurgical.",
        grid: [g("Artère pancréatico-duodénale supérieure, branche de la gastro-duodénale"), g("Artère pancréatico-duodénale inférieure, branche de l'AMS"), g("Arcades antérieure et postérieure"), g("Artère supraduodénale pour D1"), g("Limite tronc cœliaque / AMS à la papille majeure"), g("Veines vers la veine porte et la VMS"), g("Tête du pancréas et duodénum indissociables chirurgicalement")] },
      { id: 'xoa03', ch: 'jejuno', type: 'description', src: A('Jéjuno-iléon'), q: "Comparez le <b>jéjunum et l'iléon</b>.",
        grid: [g("Jéjunum : 2/5 proximaux, en haut à gauche ; iléon : 3/5 distaux, en bas à droite"), g("Jéjunum : paroi plus épaisse, calibre plus grand"), g("Jéjunum : plis circulaires hauts et nombreux"), g("Jéjunum : 1 ou 2 arcades, vaisseaux droits longs"), g("Iléon : arcades nombreuses, vaisseaux droits courts"), g("Iléon : graisse mésentérique abondante"), g("Iléon : plaques de Peyer")] },
      { id: 'xoa04', ch: 'jejuno', type: 'description', src: A('Jéjuno-iléon'), q: "Décrivez le <b>mésentère</b> : racine, contenu et rapports.",
        grid: [g("Racine d'environ 15 cm, oblique"), g("De l'angle duodéno-jéjunal (gauche de L2) à l'articulation sacro-iliaque droite"), g("Croise D3, l'aorte, la VCI"), g("Croise l'uretère droit, les vaisseaux gonadiques droits, le psoas droit"), g("Contient l'AMS et ses branches jéjunales et iléales"), g("Contient la VMS, des nœuds mésentériques, des nerfs et lymphatiques"), g("Sépare l'étage sous-mésocolique en deux espaces")] },
      { id: 'xoa05', ch: 'colon', type: 'description', src: A('Côlon'), q: "Décrivez la <b>vascularisation artérielle du côlon</b>.",
        grid: [g("AMS : iléo-colique (cæcum, appendice par l'appendiculaire)"), g("AMS : colique droite (côlon ascendant)"), g("AMS : colique moyenne dans le mésocôlon transverse"), g("AMI : colique gauche"), g("AMI : artères sigmoïdiennes"), g("AMI : rectale supérieure (terminaison)"), g("Arcade marginale reliant les territoires"), g("Zone de faiblesse à l'angle colique gauche")] },
      { id: 'xoa06', ch: 'colon', type: 'rapports', src: A('Côlon'), q: "Listez les <b>rapports du côlon descendant</b>.",
        grid: [g("En avant : paroi abdominale, anses grêles, grand omentum"), g("En arrière, par le fascia de Toldt gauche : muscle iliaque, carré des lombes, transverse"), g("En arrière : nerfs cutané latéral de la cuisse, ilio-inguinal, ilio-hypogastrique"), g("En haut et en arrière : rein gauche"), g("Médialement : anses jéjunales, uretère gauche, vaisseaux gonadiques gauches"), g("Latéralement : gouttière paracolique gauche")] },
      { id: 'xoa07', ch: 'rectum', type: 'rapports', src: A('Rectum et canal anal'), q: "Comparez les <b>rapports antérieurs du rectum</b> chez l'homme et chez la femme.",
        grid: [g("Homme : cul-de-sac recto-vésical en haut"), g("Homme : vessie, vésicules séminales, ampoules déférentielles"), g("Homme : prostate, par le fascia recto-prostatique"), g("Femme : cul-de-sac recto-utérin (Douglas) en haut"), g("Femme : utérus et cul-de-sac vaginal postérieur"), g("Femme : vagin, par le septum recto-vaginal"), g("Application : toucher rectal et palpation de la prostate ou du Douglas")] },
      { id: 'xoa08', ch: 'pancreas', type: 'rapports', src: A('Pancréas'), q: "Listez les <b>rapports postérieurs du pancréas</b>, partie par partie.",
        grid: [g("Tête : VCI, veines rénales"), g("Tête : cholédoque"), g("Processus uncinatus : derrière la VMS et l'AMS, devant l'aorte"), g("Col : naissance de la veine porte"), g("Corps : aorte et origine de l'AMS, veine splénique"), g("Corps et queue : rein et surrénale gauches"), g("Queue : hile de la rate, dans le ligament spléno-rénal")] },
      { id: 'xoa09', ch: 'rate', type: 'description', src: A('Rate'), q: "Décrivez la <b>rate</b> : situation, faces, moyens de fixité et vaisseaux.",
        grid: [g("Hypochondre gauche, côtes 9 à 11, grand axe selon la 10e côte"), g("Face diaphragmatique, face viscérale avec empreintes gastrique, rénale, colique"), g("Bord supérieur crénelé"), g("Ligament gastro-splénique : gastriques courtes, gastro-omentale gauche"), g("Ligament spléno-rénal : vaisseaux spléniques, queue du pancréas"), g("Ligament phrénico-colique sous le pôle inférieur"), g("Artère splénique (tronc cœliaque), branches segmentaires terminales"), g("Veine splénique vers la veine porte")] },
      { id: 'xoa10', ch: 'plexus', type: 'description', src: CH(18), q: "Décrivez les <b>branches du plexus lombaire</b> et leur rapport avec le muscle psoas.",
        grid: [g("Formé dans le psoas par les rameaux antérieurs de L1 à L4"), g("Ilio-hypogastrique (L1) : peau sus-pubienne et supéro-latérale de la cuisse"), g("Ilio-inguinal (L1) : suit le cordon ou le ligament rond"), g("Génito-fémoral (L1-L2) : face antérieure du psoas, branches génitale et fémorale"), g("Cutané latéral de la cuisse (L2-L3) : sous le ligament inguinal"), g("Fémoral (L2-L4) : bord latéral du psoas, quadriceps"), g("Obturateur : bord médial du psoas, adducteurs")] },
      { id: 'xoa11', ch: 'plexus', type: 'description', src: CH(29), q: "Décrivez les <b>plexus autonomes pré-aortiques</b> de l'abdomen et leurs afférences.",
        grid: [g("Nerfs splanchniques thoraciques : grand (T5-T9), petit (T10-T11), imus (T12)"), g("Ils traversent les piliers et font synapse dans les ganglions pré-aortiques"), g("Plexus cœliaque : nerfs vagues + grand et petit splanchniques"), g("Plexus mésentérique supérieur : vagues + petit et imus + contingent cœliaque"), g("Plexus intermésentérique : plexus rénaux, gonadiques, urétériques"), g("Plexus mésentérique inférieur : intermésentérique + splanchniques lombaires"), g("Plexus hypogastrique supérieur devant la bifurcation aortique, puis inférieur avec les splanchniques pelviens")] }
    ],
    clinical: [
      { id: 'xca01', ch: 'plexus', src: CH(18),
        scenario: "Une femme de 35 ans, enceinte de 8 mois, se plaint de brûlures et de fourmillements de la face antéro-latérale de la cuisse droite, sans faiblesse musculaire.",
        q: "Quel nerf est atteint, où est-il comprimé, et pourquoi n'y a-t-il pas de déficit moteur ?",
        grid: [g("Nerf cutané latéral de la cuisse (L2-L3)"), g("Compression sous le ligament inguinal, près de l'épine iliaque antéro-supérieure"), g("Méralgie paresthésique"), g("Nerf purement sensitif : pas de déficit moteur")] }
    ]
  });

  ANAT.register('urogenital', {
    open: [
      { id: 'xou01', ch: 'uretere', type: 'rapports', src: P('uretère pelvien'), q: "Décrivez le <b>trajet et les rapports de l'uretère pelvien chez la femme</b>.",
        grid: [g("Entrée dans le pelvis en croisant en avant les vaisseaux iliaques"), g("Descente sur la paroi latérale, en avant de l'artère iliaque interne"), g("Bord postérieur de la fosse ovarique"), g("Passage sous l'artère utérine, à 1,5 à 2 cm du col"), g("Proximité du cul-de-sac vaginal latéral"), g("Trajet intramural oblique dans la vessie (anti-reflux)"), g("Risque de ligature lors d'une hystérectomie")] },
      { id: 'xou02', ch: 'uretere', type: 'rapports', src: P('uretère pelvien'), q: "Décrivez le <b>trajet et les rapports de l'uretère pelvien chez l'homme</b>.",
        grid: [g("Croisement des vaisseaux iliaques en avant"), g("Paroi latérale du pelvis, en avant de l'iliaque interne"), g("Médial aux vaisseaux et nerf obturateurs"), g("Croisé au-dessus par le conduit déférent"), g("Arrivée sur la face postérieure de la vessie au-dessus des vésicules séminales"), g("Trajet intramural oblique, ostium à l'angle du trigone")] },
      { id: 'xou03', ch: 'penis', type: 'description', src: P('pénis, érection'), q: "Décrivez la <b>constitution du pénis et la physiologie de l'érection et de l'éjaculation</b>.",
        grid: [g("Deux corps caverneux dorsaux, un corps spongieux ventral contenant l'urètre"), g("Racine : bulbe (bulbo-spongieux) et piliers (ischio-caverneux)"), g("Albuginée et fascia profond (de Buck)"), g("Artères profondes (pudendale interne) et artères hélicines"), g("Érection parasympathique (nerfs splanchniques pelviens S2-S4)"), g("Émission sympathique"), g("Expulsion par le bulbo-spongieux (nerf pudendal)")] },
      { id: 'xou04', ch: 'ovaire', type: 'description', src: P('ovaire, trompe utérine'), q: "Décrivez les <b>moyens de fixité et la vascularisation de l'ovaire</b>.",
        grid: [g("Fosse ovarique sur la paroi latérale du pelvis"), g("Ligament suspenseur vers la paroi pelvienne, contenant les vaisseaux ovariques"), g("Ligament propre vers la corne utérine"), g("Mésovarium vers la face postérieure du ligament large"), g("Artère ovarique (aorte) anastomosée avec l'utérine"), g("Veine ovarique droite vers la VCI, gauche vers la rénale gauche"), g("Lymphe vers les nœuds lombaires")] },
      { id: 'xou05', ch: 'vagin', type: 'rapports', src: P('vagin, vulve'), q: "Listez les <b>rapports du vagin</b> et ses particularités de drainage.",
        grid: [g("En avant : vessie et urètre"), g("En arrière : cul-de-sac recto-utérin, rectum (septum recto-vaginal)"), g("En arrière en bas : centre tendineux du périnée, canal anal"), g("Latéralement : élévateurs de l'anus, uretère près du cul-de-sac latéral"), g("Culs-de-sac autour du col, le postérieur le plus profond"), g("Lymphe haute vers les iliaques, basse vers les inguinaux superficiels"), g("Sensibilité somatique (pudendal) seulement dans la partie basse")] }
    ],
    clinical: [
      { id: 'xcu01', ch: 'peritoine', src: P('cavité pelvienne'),
        scenario: "Une femme de 28 ans, en retard de règles, présente une douleur pelvienne brutale et un malaise. Le toucher vaginal est très douloureux au niveau du cul-de-sac postérieur.",
        q: "Quel est le diagnostic le plus probable, où se collecte le sang, et comment peut-on le confirmer par une ponction ?",
        grid: [g("Grossesse extra-utérine rompue (le plus souvent ampullaire)"), g("Hémopéritoine collecté dans le cul-de-sac recto-utérin (Douglas)"), g("Point le plus déclive de la cavité péritonéale féminine"), g("Culdocentèse à travers le cul-de-sac vaginal postérieur")] },
      { id: 'xcu02', ch: 'uretre', src: P('urètre'),
        scenario: "Un homme de 30 ans tombe à califourchon sur une poutre. Il ne parvient plus à uriner ; un gonflement apparaît dans le scrotum puis remonte sur la paroi abdominale, sans toucher les cuisses.",
        q: "Quelle partie de l'urètre est rompue et pourquoi l'infiltration épargne-t-elle les cuisses ?",
        grid: [g("Urètre spongieux, au niveau du bulbe"), g("Urine infiltrée sous le fascia superficiel du périnée (de Colles)"), g("Continuité avec le fascia de Scarpa de la paroi abdominale"), g("Fixation du fascia aux branches ischio-pubiennes et au fascia lata : cuisses épargnées")] },
      { id: 'xcu03', ch: 'uterus', src: P('utérus'),
        scenario: "Après une hystérectomie, une patiente présente une douleur lombaire droite et l'échographie montre une dilatation des cavités rénales droites.",
        q: "Quelle structure a probablement été lésée, à quel endroit et pourquoi ?",
        grid: [g("Uretère droit (ligature ou lésion)"), g("Au croisement avec l'artère utérine, près du col"), g("L'uretère passe sous l'artère utérine, à 1,5 à 2 cm du col"), g("Obstacle : dilatation des cavités rénales en amont")] },
      { id: 'xcu04', ch: 'vaisseaux', src: P('vaisseaux du pelvis'),
        scenario: "Un homme de 70 ans est suivi pour un cancer de la prostate. Il se plaint de douleurs lombaires et l'imagerie montre des lésions des corps vertébraux lombaires.",
        q: "Expliquez anatomiquement la voie de dissémination vers les vertèbres.",
        grid: [g("Plexus veineux prostatique"), g("Communication avec les plexus veineux vertébraux"), g("Plexus avalvulés : reflux possible lors des efforts"), g("Métastases osseuses vertébrales sans passage par le poumon")] }
    ]
  });
})();
