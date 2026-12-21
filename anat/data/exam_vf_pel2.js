/* Entraînement (niveau examen) · Pelvis, lot 2 : prostate et vésicules séminales, pénis et scrotum, utérus, ovaires et trompes,
   vagin et vulve, diaphragme pelvien et périnée, vaisseaux et nerfs du pelvis. La péritonisation de l'ovaire est volontairement évitée. */
(function () {
  const DP = t => `Diaporama Pelvis : ${t}`;
  const out = []; let n = 0;
  const add = (ch, src) => (a, trap, s, exp) => out.push({ id: 'xvu2' + String(++n).padStart(3, '0'), ch, a, trap, s, src,
    exp: `<p><b>${a ? 'Vrai' : 'Faux'}.</b> ${exp}</p>` });

  /* ---------------- Prostate et vésicules séminales (18) ---------------- */
  let v = add('prostate', DP('prostate, vésicules séminales'));
  v(true, 'rap', "La prostate entoure l'urètre prostatique ; sa base est contre le col vésical, son apex sur le périnée, et sa face postérieure, séparée du rectum par le fascia recto-prostatique, est palpable au toucher rectal.", "Organe sous-péritonéal.");
  v(false, 'rap', "La face antérieure de la prostate est palpable au toucher rectal, à travers le cul-de-sac recto-vésical.", "C'est la face postérieure qui est palpable, à travers la paroi rectale et le fascia recto-prostatique, sous le cul-de-sac.");
  v(true, 'clin', "La zone périphérique, postérieure, est le siège de la majorité des cancers prostatiques, alors que l'hypertrophie bénigne naît surtout dans la zone de transition péri-urétrale.", "D'où un toucher rectal utile pour le cancer et des troubles mictionnels précoces dans l'hypertrophie.");
  v(false, 'clin', "L'hypertrophie bénigne de la prostate naît surtout dans la zone périphérique, ce qui explique qu'elle comprime rarement l'urètre.", "Elle naît dans la zone de transition, autour de l'urètre, qu'elle comprime.");
  v(true, 'vasc', "La prostate est vascularisée par des branches des artères vésicale inférieure, rectale moyenne et pudendale interne ; son plexus veineux communique avec les plexus vertébraux.", "Voie des métastases osseuses vertébrales.");
  v(false, 'vasc', "Le plexus veineux prostatique se draine uniquement vers la veine porte.", "Il se draine vers les veines iliaques internes et communique avec les plexus vertébraux.");
  v(true, 'nerf', "Les nerfs caverneux, issus du plexus hypogastrique inférieur, longent les faces postéro-latérales de la prostate et peuvent être lésés lors d'une prostatectomie radicale.", "Conséquence : troubles de l'érection.");
  v(false, 'nerf', "Les nerfs érecteurs passent en avant de la prostate, dans l'espace rétro-pubien, à l'abri de la prostatectomie.", "Ils passent en postéro-latéral, au contact de la capsule prostatique.");
  v(true, 'def', "Les vésicules séminales, situées derrière la vessie et au-dessus de la prostate, sécrètent un liquide riche en fructose qui forme la majeure partie du volume du sperme.", "Leur conduit s'unit au déférent pour former le conduit éjaculateur.");
  v(false, 'def', "Les vésicules séminales stockent les spermatozoïdes entre deux éjaculations.", "Ce sont des glandes ; les spermatozoïdes sont stockés dans l'épididyme et l'ampoule du déférent.");
  v(true, 'def', "Chaque conduit éjaculateur, formé par l'union du conduit déférent et du conduit de la vésicule séminale, traverse la prostate pour s'ouvrir sur le colliculus séminal.", "Ils sont longs d'environ 2 cm.");
  v(false, 'def', "Les conduits éjaculateurs passent en arrière de la prostate et s'ouvrent dans l'urètre intermédiaire.", "Ils traversent la prostate et s'ouvrent dans l'urètre prostatique.");
  v(true, 'lymph', "La lymphe de la prostate gagne surtout les nœuds iliaques internes et sacraux.", "Ils sont prélevés dans le bilan d'extension du cancer.");
  v(false, 'rap', "En arrière, les vésicules séminales répondent directement à la symphyse pubienne.", "En arrière, elles répondent au rectum ; la symphyse est en avant de la vessie.");
  v(true, 'def', "Les ligaments pubo-prostatiques fixent la prostate à la face postérieure du pubis, de part et d'autre du plexus veineux prostatique.", "Ils participent à la fixité du col vésical.");
  v(false, 'def', "La prostate est entièrement recouverte de péritoine, qui la sépare du rectum.", "Elle est sous-péritonéale ; c'est le fascia recto-prostatique qui la sépare du rectum.");
  v(true, 'clin', "Un lobe médian prostatique hypertrophié peut soulever le trigone et gêner l'évacuation de l'urine à travers le col vésical.", "Il peut provoquer une rétention.");
  v(false, 'def', "La prostate normale de l'adulte pèse environ 200 g.", "Elle pèse environ 20 g.");

  /* ---------------- Pénis, scrotum, érection (16) ---------------- */
  v = add('penis', DP('pénis, scrotum, érection'));
  v(true, 'def', "La racine du pénis comprend le bulbe, recouvert par le muscle bulbo-spongieux, et les deux piliers des corps caverneux fixés aux branches ischio-pubiennes et recouverts par les muscles ischio-caverneux.", "Ces éléments sont dans l'espace superficiel du périnée.");
  v(false, 'def', "Les piliers des corps caverneux sont recouverts par le muscle bulbo-spongieux et le bulbe par les muscles ischio-caverneux.", "C'est l'inverse.");
  v(true, 'vasc', "Les artères profondes du pénis, branches de la pudendale interne, cheminent au centre des corps caverneux et donnent les artères hélicines qui se dilatent lors de l'érection.", "Les artères dorsales cheminent sous le fascia de Buck.");
  v(false, 'vasc', "Les artères du pénis sont des branches de l'artère pudendale externe, issue de l'artère fémorale.", "Les artères érectiles viennent de la pudendale interne ; les pudendales externes irriguent la peau.");
  v(true, 'nerf', "L'érection dépend du parasympathique (nerfs splanchniques pelviens S2-S4), l'émission du sperme du sympathique et l'expulsion des contractions rythmiques du bulbo-spongieux (nerf pudendal).", "Mnémotechnique anglo-saxon « point and shoot ».");
  v(false, 'nerf', "L'érection est déclenchée par le sympathique et l'éjaculation par le parasympathique.", "C'est l'inverse.");
  v(true, 'nerf', "Le nerf dorsal du pénis, branche du nerf pudendal, assure la sensibilité du pénis et notamment du gland.", "Il chemine sur la face dorsale.");
  v(false, 'def', "Le gland est formé par l'extrémité distale des corps caverneux, l'urètre passant sous lui.", "Il est formé par l'extrémité du corps spongieux, traversé par l'urètre.");
  v(true, 'vasc', "La veine dorsale profonde du pénis se draine vers le plexus veineux prostatique, alors que la veine dorsale superficielle rejoint les veines pudendales externes.", "Deux circuits distincts.");
  v(false, 'lymph', "La lymphe de la peau du pénis et du scrotum gagne les nœuds lombaires latéro-aortiques.", "Elle gagne les nœuds inguinaux superficiels ; c'est la lymphe du testicule qui gagne les nœuds lombaires.");
  v(true, 'def', "Le scrotum comprend la peau, le dartos (muscle lisse) et un septum qui le divise en deux loges testiculaires.", "Le dartos plisse la peau et participe à la thermorégulation.");
  v(false, 'nerf', "La partie antérieure du scrotum est innervée par le nerf pudendal et la partie postérieure par le nerf ilio-inguinal.", "C'est l'inverse : antérieure par L1 (ilio-inguinal, génito-fémoral), postérieure par le pudendal (S3).");
  v(true, 'def', "Le fascia superficiel du périnée se continue avec le fascia superficiel de la paroi abdominale, ce qui explique la diffusion d'une infiltration d'urine vers le pénis, le scrotum et l'abdomen.", "Le fascia de Colles est fixé latéralement aux branches ischio-pubiennes.");
  v(false, 'def', "Pendant l'érection, le corps spongieux devient aussi rigide que les corps caverneux, ce qui ferme l'urètre.", "Il reste plus souple, ce qui laisse passer le sperme.");
  v(true, 'clin', "L'hypospadias est une malformation où le méat urétral s'ouvre sur la face ventrale du pénis.", "Il peut être corrigé chirurgicalement.");
  v(false, 'def', "Le ligament suspenseur du pénis le fixe au coccyx.", "Il le fixe à la symphyse pubienne.");

  /* ---------------- Utérus (12) ---------------- */
  v = add('uterus', DP('utérus'));
  v(true, 'def', "L'utérus est normalement en antéversion (axe du col incliné en avant par rapport au vagin) et en antéflexion (corps penché en avant sur le col).", "Il repose sur la face supérieure de la vessie.");
  v(false, 'def', "L'antéflexion désigne l'angle entre le col utérin et le vagin, l'antéversion l'angle entre le corps et le col.", "C'est l'inverse.");
  v(true, 'def', "Le soutien de l'utérus est assuré surtout par le diaphragme pelvien et par les ligaments du col (cardinaux et utéro-sacrés), le ligament rond et le ligament large ayant un rôle mineur.", "Leur faiblesse favorise le prolapsus.");
  v(false, 'def', "Le ligament rond, tendu de la corne utérine au sacrum, est le principal moyen de soutien de l'utérus.", "Le ligament rond va de la corne utérine aux grandes lèvres par le canal inguinal et a un rôle mineur ; ce sont les ligaments utéro-sacrés qui vont au sacrum.");
  v(true, 'vasc', "L'artère utérine, branche de l'iliaque interne, croise l'uretère par au-dessus près du col, monte le long du bord latéral de l'utérus et s'anastomose avec l'artère ovarique.", "Elle chemine dans la base du ligament large.");
  v(false, 'vasc', "L'artère utérine naît de l'aorte abdominale et croise l'uretère par en dessous.", "Elle naît de l'iliaque interne et croise l'uretère par au-dessus.");
  v(true, 'lymph', "La lymphe du col utérin gagne les nœuds iliaques internes, externes et sacraux, alors qu'une partie de celle du fond peut gagner les nœuds lombaires et, par le ligament rond, les nœuds inguinaux.", "D'où des bilans d'extension différents selon le site du cancer.");
  v(false, 'lymph', "La lymphe du col utérin gagne principalement les nœuds inguinaux superficiels.", "Elle gagne les nœuds iliaques et sacraux.");
  v(true, 'def', "La paroi utérine comprend le périmétrium séreux, le myomètre musculaire et l'endomètre, qui desquame à chaque cycle.", "Le myomètre se distend pendant la grossesse.");
  v(false, 'num', "Vers 20 semaines de grossesse, le fond utérin atteint le processus xiphoïde.", "Il atteint environ l'ombilic ; le processus xiphoïde vers 36 semaines.");
  v(true, 'rap', "En avant, l'utérus répond à la vessie par le cul-de-sac vésico-utérin, et en arrière au rectum par le cul-de-sac recto-utérin.", "Le col est entouré par les culs-de-sac vaginaux.");
  v(false, 'def', "L'isthme utérin est la partie située entre le fond et le corps, où l'on incise lors d'une césarienne.", "L'isthme est entre le corps et le col ; il forme le segment inférieur où l'on incise.");

  /* ---------------- Ovaires et trompes (18) ---------------- */
  v = add('ovaire', DP('ovaire, trompe utérine'));
  v(true, 'def', "L'ovaire est relié à la paroi pelvienne par le ligament suspenseur, qui contient les vaisseaux ovariques, et à la corne utérine par le ligament propre de l'ovaire.", "Le mésovarium le fixe au ligament large.");
  v(false, 'def', "Le ligament propre de l'ovaire contient l'artère ovarique et relie l'ovaire à la paroi pelvienne.", "Ce rôle revient au ligament suspenseur ; le ligament propre relie l'ovaire à la corne utérine.");
  v(true, 'rap', "Chez la nullipare, l'ovaire est dans la fosse ovarique, limitée en avant par les vaisseaux iliaques externes et en arrière par l'uretère et les vaisseaux iliaques internes.", "Le nerf obturateur passe tout près.");
  v(false, 'rap', "La fosse ovarique est limitée en arrière par les vaisseaux iliaques externes et en avant par l'uretère.", "C'est l'inverse : vaisseaux iliaques externes en avant, uretère en arrière.");
  v(true, 'clin', "Une douleur ovarienne peut irradier vers la face médiale de la cuisse, en raison de la proximité du nerf obturateur.", "Il longe la paroi latérale du pelvis.");
  v(false, 'vasc', "L'artère ovarique naît de l'artère iliaque interne, comme l'artère utérine.", "Elle naît de l'aorte abdominale ; seule l'utérine vient de l'iliaque interne.");
  v(true, 'lr', "La veine ovarique droite se jette dans la VCI et la gauche dans la veine rénale gauche ; la lymphe de l'ovaire gagne les nœuds lombaires.", "Même disposition que chez l'homme.");
  v(false, 'lymph', "La lymphe de l'ovaire gagne principalement les nœuds inguinaux superficiels.", "Elle gagne les nœuds lombaires (latéro-aortiques).");
  v(true, 'def', "La trompe utérine comprend, de dehors en dedans, l'infundibulum avec ses franges, l'ampoule, l'isthme et la partie utérine qui traverse la paroi de la corne.", "Elle chemine dans le mésosalpinx.");
  v(false, 'def', "De dehors en dedans, la trompe comprend l'isthme, l'ampoule puis l'infundibulum, qui s'ouvre dans la cavité utérine.", "L'ordre est infundibulum, ampoule, isthme ; l'infundibulum s'ouvre dans la cavité péritonéale.");
  v(true, 'clin', "L'ampoule tubaire, site habituel de la fécondation, est aussi le site le plus fréquent des grossesses extra-utérines.", "Leur rupture provoque un hémopéritoine.");
  v(false, 'clin', "La plupart des grossesses extra-utérines se développent dans la partie utérine de la trompe.", "Elles siègent le plus souvent dans l'ampoule.");
  v(true, 'def', "L'ostium abdominal de la trompe s'ouvre dans la cavité péritonéale, ce qui permet le passage du produit de contraste lors d'une hystérosalpingographie quand les trompes sont perméables.", "Il explique aussi la diffusion des infections génitales au péritoine.");
  v(false, 'def', "L'isthme est la partie la plus large et la plus longue de la trompe.", "L'ampoule est la plus large et la plus longue ; l'isthme est étroit.");
  v(true, 'vasc', "La trompe est vascularisée par des branches des artères utérine et ovarique qui s'anastomosent dans le mésosalpinx.", "Double vascularisation.");
  v(false, 'def', "La frange ovarique relie l'ovaire à la corne utérine.", "Elle relie l'infundibulum à l'ovaire ; c'est le ligament propre qui relie l'ovaire à la corne utérine.");
  v(true, 'clin', "Une salpingite peut obstruer la lumière tubaire et entraîner une stérilité ou une grossesse extra-utérine.", "Séquelle classique des infections sexuellement transmissibles.");
  v(false, 'nerf', "L'ovaire est innervé exclusivement par le nerf pudendal.", "Il est innervé par le plexus ovarique, autonome, qui accompagne les vaisseaux ovariques.");

  /* ---------------- Vagin et vulve (15) ---------------- */
  v = add('vagin', DP('vagin, vulve'));
  v(true, 'rap', "Le vagin répond en avant à la vessie et à l'urètre, en arrière au cul-de-sac recto-utérin, au rectum et au centre tendineux du périnée, latéralement aux muscles élévateurs de l'anus.", "L'uretère est proche du cul-de-sac latéral.");
  v(false, 'rap', "Le cul-de-sac vaginal antérieur, le plus profond, est en rapport avec le cul-de-sac recto-utérin.", "C'est le cul-de-sac postérieur qui est le plus profond et répond au Douglas.");
  v(true, 'lymph', "La partie supérieure du vagin se draine vers les nœuds iliaques internes et externes, la partie inférieure vers les nœuds inguinaux superficiels.", "Même logique que pour le canal anal.");
  v(false, 'nerf', "Toute la paroi vaginale a une sensibilité somatique assurée par le nerf pudendal.", "Seule sa partie inférieure ; la partie supérieure a une innervation viscérale.");
  v(true, 'vasc', "Le vagin reçoit l'artère vaginale et des branches de l'utérine, ainsi que des rameaux des artères rectale moyenne et pudendale interne.", "Toutes issues de l'iliaque interne.");
  v(false, 'def', "Les grandes lèvres sont les homologues du pénis et le clitoris l'homologue du scrotum.", "Les grandes lèvres sont homologues du scrotum, le clitoris du pénis.");
  v(true, 'def', "Les bulbes du vestibule, homologues du bulbe du pénis, sont situés de part et d'autre de l'orifice vaginal sous les muscles bulbo-spongieux.", "Ils sont érectiles.");
  v(false, 'def', "Les glandes vestibulaires majeures (de Bartholin) sont situées en avant du méat urétral.", "Elles sont en position postéro-latérale par rapport à l'orifice vaginal.");
  v(true, 'clin', "L'obstruction du conduit d'une glande de Bartholin donne un kyste ou un abcès de la partie postérieure de la grande lèvre.", "Fréquent et douloureux en cas d'abcès.");
  v(false, 'def', "L'urètre féminin traverse le clitoris avant de s'ouvrir dans le vestibule.", "Il ne traverse pas le clitoris ; il s'ouvre dans le vestibule, en arrière de lui.");
  v(true, 'nerf', "La vulve est innervée en avant par le nerf ilio-inguinal et en arrière par le nerf pudendal, dont le nerf dorsal du clitoris est une branche.", "Le bloc pudendal se fait près de l'épine ischiatique.");
  v(false, 'clin', "Le bloc anesthésique du nerf pudendal se réalise au niveau du promontoire sacré.", "Il se réalise près de l'épine ischiatique.");
  v(true, 'num', "Le vagin mesure environ 8 à 10 cm et sa paroi postérieure est plus longue que l'antérieure.", "Il est dirigé en haut et en arrière.");
  v(false, 'def', "La paroi vaginale contient de nombreuses glandes muqueuses qui assurent sa lubrification.", "Elle n'a pas de glandes ; la lubrification vient du col, des glandes vestibulaires et d'une transsudation.");
  v(true, 'clin', "L'épisiotomie, incision du périnée lors de l'accouchement, vise notamment à éviter une déchirure incontrôlée du centre tendineux et du sphincter anal.", "Sa réparation restaure le soutien périnéal.");

  /* ---------------- Diaphragme pelvien, périnée (13) ---------------- */
  v = add('plancher', DP('diaphragme pelvien, périnée'));
  v(true, 'def', "Le muscle élévateur de l'anus, formé des faisceaux pubo-rectal, pubo-coccygien et ilio-coccygien, s'insère en partie sur l'arcade tendineuse du fascia obturateur.", "Avec l'ischio-coccygien, il forme le diaphragme pelvien.");
  v(false, 'def', "Le diaphragme pelvien est formé par les muscles obturateurs interne et externe.", "Il est formé par les élévateurs de l'anus et les ischio-coccygiens.");
  v(true, 'def', "La ligne bi-ischiatique divise le périnée en un triangle uro-génital antérieur et un triangle anal postérieur, qui contient le canal anal et les fosses ischio-anales.", "Le centre tendineux est au milieu de cette ligne.");
  v(false, 'def', "Le triangle anal contient l'urètre et, chez la femme, le vagin.", "Ils sont dans le triangle uro-génital (antérieur).");
  v(true, 'def', "La membrane du périnée sépare l'espace superficiel, qui contient les muscles bulbo-spongieux, ischio-caverneux et transverses superficiels, de l'espace profond, qui contient le sphincter urétral externe.", "Les racines des organes érectiles sont dans l'espace superficiel.");
  v(false, 'def', "Le sphincter urétral externe et le muscle transverse profond sont situés dans l'espace superficiel du périnée.", "Ils sont dans l'espace profond.");
  v(true, 'def', "La fosse ischio-anale, remplie de graisse, est limitée médialement par le canal anal et l'élévateur de l'anus, latéralement par l'obturateur interne qui porte le canal pudendal.", "Les deux fosses communiquent en arrière du canal anal.");
  v(false, 'def', "Le canal pudendal (d'Alcock) est un dédoublement du fascia du muscle élévateur de l'anus, sur la paroi médiale de la fosse ischio-anale.", "C'est un dédoublement du fascia obturateur, sur la paroi latérale.");
  v(true, 'nerf', "Le nerf pudendal (S2-S4) quitte le pelvis par le grand foramen ischiatique, contourne l'épine ischiatique et le ligament sacro-épineux, puis entre dans le périnée par le petit foramen ischiatique.", "Il chemine ensuite dans le canal pudendal.");
  v(false, 'nerf', "Le nerf pudendal naît de L2-L4 et sort du pelvis par le canal obturateur.", "Il naît de S2-S4 ; c'est le nerf obturateur qui passe par le canal obturateur.");
  v(true, 'clin', "Un abcès de la fosse ischio-anale peut s'étendre au côté opposé en arrière du canal anal, formant un abcès en fer à cheval.", "Les deux fosses communiquent en arrière.");
  v(false, 'def', "Le centre tendineux du périnée est situé entre le canal anal et le coccyx.", "Il est situé entre le canal anal et le bulbe du pénis ou le vagin.");
  v(true, 'clin', "Une lésion du centre tendineux lors d'un accouchement affaiblit le soutien du plancher pelvien et favorise prolapsus et incontinence.", "La rééducation périnéale peut compenser en partie.");

  /* ---------------- Vaisseaux et nerfs du pelvis (14) ---------------- */
  v = add('vaisseaux', DP('vaisseaux et nerfs du pelvis'));
  v(true, 'vasc', "L'artère iliaque interne se divise en un tronc postérieur pariétal (ilio-lombaire, sacrales latérales, glutéale supérieure) et un tronc antérieur surtout viscéral.", "Le tronc antérieur donne notamment l'utérine, la rectale moyenne et la pudendale interne.");
  v(false, 'vasc', "La glutéale supérieure et la pudendale interne naissent toutes deux du tronc postérieur de l'iliaque interne.", "La glutéale supérieure vient du tronc postérieur, la pudendale interne du tronc antérieur.");
  v(true, 'vasc', "L'artère glutéale supérieure sort du pelvis au-dessus du muscle piriforme, alors que la pudendale interne et la glutéale inférieure sortent en dessous.", "Toutes passent par le grand foramen ischiatique.");
  v(false, 'vasc', "L'artère obturatrice sort du pelvis par le grand foramen ischiatique, sous le piriforme.", "Elle sort par le canal obturateur.");
  v(true, 'vasc', "La partie perméable de l'artère ombilicale donne les artères vésicales supérieures, sa partie distale oblitérée formant le ligament ombilical médial.", "Reliquat de la circulation fœtale.");
  v(false, 'vasc', "L'artère sacrale médiane est une branche du tronc antérieur de l'artère iliaque interne.", "Elle naît de la face postérieure de l'aorte, juste au-dessus de sa bifurcation.");
  v(true, 'nerf', "Le plexus sacral, formé des rameaux antérieurs de L4 à S4 devant le piriforme, donne le nerf sciatique, les nerfs glutéaux et le nerf pudendal.", "Il reçoit le tronc lombo-sacral.");
  v(false, 'nerf', "Le nerf sciatique naît du plexus lombaire et quitte le pelvis par le canal obturateur.", "Il naît du plexus sacral (L4-S3) et sort par le grand foramen ischiatique, sous le piriforme.");
  v(true, 'nerf', "Le plexus hypogastrique inférieur réunit des fibres sympathiques (nerfs hypogastriques) et parasympathiques (nerfs splanchniques pelviens S2-S4) destinées aux viscères pelviens.", "Il innerve vessie, rectum et organes génitaux.");
  v(false, 'nerf', "Les nerfs splanchniques pelviens, issus de la chaîne sympathique sacrée, sont responsables de l'éjaculation.", "Ils sont parasympathiques (S2-S4) et responsables notamment de l'érection et de la miction.");
  v(true, 'lymph', "La plupart des organes pelviens se drainent vers les nœuds iliaques internes, externes et sacraux, puis iliaques communs et lombaires.", "Exceptions : gonades (lombaires), parties superficielles du périnée (inguinaux).");
  v(false, 'vasc', "Les plexus veineux pelviens sont munis de nombreuses valvules et ne communiquent pas avec les plexus vertébraux.", "Ils sont avalvulés et communiquent avec les plexus vertébraux.");
  v(true, 'clin', "Une anastomose entre vaisseaux obturateurs et épigastriques inférieurs, croisant le ligament lacunaire (corona mortis), peut saigner lors d'une cure de hernie fémorale.", "Variante fréquente.");
  v(false, 'nerf', "Les deux troncs sympathiques se terminent séparément sur chaque face latérale du sacrum, sans se réunir.", "Ils se réunissent en avant du coccyx dans le ganglion impar.");

  ANAT.register('urogenital', { vf: out });
})();
