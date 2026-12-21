/* Prépa interro · Appareil urogénital (pelvis) : V/F de niveau interro (lot 3 : ovaires et trompes, vagin et vulve,
   diaphragme pelvien et périnée, vaisseaux et nerfs du pelvis). La péritonisation de l'ovaire, discutée dans les annales, est volontairement évitée. */
(function () {
  const DP = t => `Diaporama Pelvis : ${t}`;
  const out = []; let n = 0;
  const add = (ch, src) => (a, trap, s, exp) => out.push({ id: 'ivu3' + String(++n).padStart(3, '0'), ch, a, trap, s, src, scope: 'interro',
    exp: `<p><b>${a ? 'Vrai' : 'Faux'}.</b> ${exp}</p>` });

  /* ---------------- Ovaires et trompes utérines ---------------- */
  let v = add('ovaire', DP('ovaire, trompe utérine'));
  v(true, 'rap', "Chez la nullipare, l'ovaire est logé dans la fosse ovarique, sur la paroi latérale du pelvis.", "Entre les vaisseaux iliaques externes en avant et l'uretère et les vaisseaux iliaques internes en arrière.");
  v(true, 'def', "Le ligament suspenseur de l'ovaire contient les vaisseaux ovariques.", "Il relie l'ovaire à la paroi pelvienne.");
  v(true, 'def', "Le ligament propre de l'ovaire relie l'ovaire à la corne utérine.", "Il est situé sous l'origine de la trompe, dans le ligament large.");
  v(false, 'def', "Le ligament propre de l'ovaire contient l'artère ovarique.", "L'artère ovarique chemine dans le ligament suspenseur de l'ovaire.");
  v(true, 'vasc', "L'artère ovarique naît de l'aorte abdominale.", "Elle naît sous les artères rénales, vers L2.");
  v(true, 'lr', "La veine ovarique gauche se jette dans la veine rénale gauche, la droite dans la VCI.", "Même disposition que les veines testiculaires.");
  v(false, 'lymph', "La lymphe de l'ovaire se draine principalement vers les nœuds inguinaux superficiels.", "Elle suit les vaisseaux ovariques vers les nœuds lombaires (latéro-aortiques).");
  v(true, 'clin', "Une douleur ovarienne peut irradier à la face médiale de la cuisse.", "Le nerf obturateur passe tout près de la fosse ovarique.");
  v(true, 'num', "La trompe utérine mesure environ 10 cm.", "Elle s'étend de la corne utérine jusqu'à l'ovaire.");
  v(true, 'def', "La trompe comprend, de dehors en dedans, l'infundibulum, l'ampoule, l'isthme et la partie utérine.", "L'infundibulum porte les franges (fimbriae).");
  v(true, 'def', "La fécondation a lieu le plus souvent dans l'ampoule de la trompe.", "C'est la partie la plus longue et la plus large.");
  v(true, 'clin', "L'ampoule tubaire est le site le plus fréquent des grossesses extra-utérines.", "La rupture provoque une hémorragie intrapéritonéale.");
  v(true, 'def', "L'ostium abdominal de la trompe s'ouvre dans la cavité péritonéale.", "C'est pourquoi la cavité péritonéale féminine n'est pas close.");
  v(false, 'def', "L'isthme est la partie la plus large de la trompe utérine.", "C'est la partie étroite, proche de l'utérus ; l'ampoule est la plus large.");
  v(true, 'def', "La frange ovarique relie l'infundibulum tubaire à l'ovaire.", "Elle guide l'ovocyte vers la trompe.");
  v(true, 'vasc', "La trompe utérine est vascularisée par des branches des artères utérine et ovarique.", "Elles cheminent dans le mésosalpinx.");
  v(true, 'clin', "L'hystérosalpingographie permet de visualiser la cavité utérine et la perméabilité des trompes.", "Le produit de contraste passe dans le péritoine si les trompes sont perméables.");
  v(true, 'clin', "Une salpingite peut entraîner une stérilité tubaire.", "L'inflammation obstrue la lumière de la trompe.");
  v(true, 'def', "La ligature des trompes est une méthode de contraception définitive.", "Elle empêche la rencontre de l'ovocyte et des spermatozoïdes.");
  v(false, 'def', "La partie utérine de la trompe s'ouvre dans le col de l'utérus.", "Elle traverse la paroi de la corne utérine et s'ouvre dans la cavité du corps utérin.");
  v(true, 'def', "Le mésovarium relie l'ovaire à la face postérieure du ligament large.", "Les vaisseaux entrent dans l'ovaire par le hile.");
  v(true, 'def', "L'ovaire a une double fonction : production des ovocytes et sécrétion d'hormones.", "Œstrogènes et progestérone.");
  v(true, 'num', "L'ovaire mesure environ 3 cm de long chez la femme adulte.", "Il diminue de volume après la ménopause.");
  v(true, 'rap', "La trompe utérine chemine dans le bord supérieur du ligament large.", "Le mésosalpinx la rattache au reste du ligament.");
  v(false, 'lr', "Les deux veines ovariques se jettent directement dans la veine cave inférieure.", "Seule la droite se jette dans la VCI ; la gauche rejoint la veine rénale gauche.");
  v(true, 'nerf', "L'ovaire est innervé par le plexus ovarique, qui accompagne les vaisseaux ovariques.", "Il provient du plexus intermésentérique et rénal.");

  /* ---------------- Vagin et vulve ---------------- */
  v = add('vagin', DP('vagin, vulve'));
  v(true, 'num', "Le vagin mesure environ 8 à 10 cm.", "Sa paroi postérieure est plus longue que l'antérieure.");
  v(true, 'def', "Le vagin s'étend du col utérin jusqu'au vestibule de la vulve.", "Il est dirigé en haut et en arrière.");
  v(true, 'def', "Le cul-de-sac vaginal postérieur est le plus profond.", "Il est en rapport avec le cul-de-sac recto-utérin (Douglas).");
  v(true, 'rap', "En avant, le vagin répond à la vessie et à l'urètre.", "L'urètre est intimement accolé à sa paroi antérieure.");
  v(true, 'rap', "En arrière, le vagin répond de haut en bas au cul-de-sac recto-utérin, au rectum et au centre tendineux du périnée.", "Le septum recto-vaginal le sépare du rectum.");
  v(false, 'rap', "Le vagin est situé en avant de la vessie.", "Il est en arrière de la vessie et de l'urètre, en avant du rectum.");
  v(true, 'rap', "Latéralement, le vagin est en rapport avec les muscles élévateurs de l'anus.", "Et, près du cul-de-sac latéral, avec l'uretère et l'artère utérine.");
  v(true, 'vasc', "Le vagin est vascularisé par l'artère vaginale et des branches de l'artère utérine.", "Ainsi que par les artères rectale moyenne et pudendale interne.");
  v(true, 'lymph', "La partie inférieure du vagin se draine vers les nœuds inguinaux superficiels.", "La partie supérieure se draine vers les nœuds iliaques internes et externes.");
  v(true, 'nerf', "Seule la partie inférieure du vagin a une sensibilité somatique, par le nerf pudendal.", "La partie supérieure a une innervation viscérale, peu sensible à la douleur.");
  v(false, 'nerf', "Tout le vagin est innervé par le nerf pudendal.", "Seule sa partie inférieure l'est ; la partie supérieure dépend du plexus utéro-vaginal.");
  v(true, 'def', "L'hymen est un repli muqueux qui borde l'orifice vaginal.", "Il est remplacé après la défloration par des caroncules hyménéales.");
  v(true, 'def', "Les grandes lèvres sont les homologues du scrotum.", "Le ligament rond de l'utérus s'y termine.");
  v(true, 'def', "Le vestibule est l'espace situé entre les petites lèvres.", "Il contient le méat urétral et l'orifice vaginal.");
  v(true, 'def', "Le clitoris est l'homologue du pénis.", "Il comprend un gland, un corps et deux piliers.");
  v(false, 'def', "Le clitoris contient l'urètre féminin.", "L'urètre féminin s'ouvre dans le vestibule, en arrière du clitoris ; le clitoris n'est pas traversé par l'urètre.");
  v(true, 'def', "Les bulbes du vestibule sont les homologues du bulbe du pénis.", "Ils sont situés de part et d'autre de l'orifice vaginal, sous les muscles bulbo-spongieux.");
  v(true, 'def', "Les glandes vestibulaires majeures (de Bartholin) sont situées en position postéro-latérale par rapport à l'orifice vaginal.", "Leur conduit s'ouvre dans le vestibule.");
  v(true, 'clin', "L'obstruction du conduit d'une glande de Bartholin peut donner un kyste ou un abcès.", "Il se manifeste par une tuméfaction de la partie postérieure de la grande lèvre.");
  v(true, 'nerf', "La partie antérieure de la vulve est innervée par le nerf ilio-inguinal.", "La partie postérieure dépend surtout du nerf pudendal.");
  v(true, 'clin', "L'anesthésie du nerf pudendal se fait au voisinage de l'épine ischiatique.", "C'est le bloc pudendal utilisé en obstétrique.");
  v(true, 'clin', "L'épisiotomie est une incision du périnée réalisée lors de l'accouchement.", "Elle vise à éviter une déchirure incontrôlée, notamment du centre tendineux.");
  v(false, 'def', "Les petites lèvres sont les homologues du scrotum.", "Ce sont les grandes lèvres qui sont homologues du scrotum.");
  v(true, 'def', "Le mont du pubis est une saillie graisseuse située en avant de la symphyse pubienne.", "Il se couvre de poils à la puberté.");
  v(true, 'def', "La paroi vaginale est très extensible.", "Elle se distend lors de l'accouchement.");
  v(true, 'def', "La portion vaginale du col fait saillie dans la partie haute du vagin.", "Les culs-de-sac vaginaux l'entourent.");
  v(true, 'clin', "Le toucher vaginal permet de palper le col utérin et le cul-de-sac recto-utérin.", "Ainsi que les annexes de part et d'autre.");
  v(false, 'num', "Le cul-de-sac vaginal antérieur est le plus profond.", "C'est le postérieur.");
  v(true, 'nerf', "Le nerf dorsal du clitoris est une branche du nerf pudendal.", "Il assure la sensibilité du clitoris.");
  v(true, 'def', "Le vagin est dépourvu de glandes dans sa paroi.", "Sa lubrification vient du col et des glandes vestibulaires, et d'une transsudation.");

  /* ---------------- Diaphragme pelvien, périnée, fosse ischio-anale ---------------- */
  v = add('plancher', DP('diaphragme pelvien, périnée'));
  v(true, 'def', "Le diaphragme pelvien est formé par les muscles élévateurs de l'anus et ischio-coccygiens.", "Il ferme le petit bassin en bas.");
  v(true, 'def', "Le muscle élévateur de l'anus comprend les faisceaux pubo-rectal, pubo-coccygien et ilio-coccygien.", "Le pubo-rectal forme une sangle derrière la jonction ano-rectale.");
  v(true, 'def', "Le muscle élévateur de l'anus s'insère en partie sur l'arcade tendineuse du fascia obturateur.", "Cette arcade s'étend du pubis à l'épine ischiatique.");
  v(true, 'def', "Le hiatus uro-génital est l'ouverture antérieure du diaphragme pelvien.", "Il livre passage à l'urètre et, chez la femme, au vagin.");
  v(false, 'def', "Le diaphragme pelvien est formé par le muscle obturateur interne.", "L'obturateur interne tapisse la paroi latérale ; le diaphragme pelvien est fait des élévateurs de l'anus et ischio-coccygiens.");
  v(true, 'def', "Le diaphragme pelvien soutient les viscères pelviens et participe à la continence.", "Sa faiblesse favorise les prolapsus et l'incontinence.");
  v(true, 'def', "Le périnée a la forme d'un losange limité par la symphyse pubienne, les tubérosités ischiatiques et le coccyx.", "Il est situé sous le diaphragme pelvien.");
  v(true, 'def', "La ligne joignant les tubérosités ischiatiques divise le périnée en un triangle uro-génital en avant et un triangle anal en arrière.", "Le triangle anal contient le canal anal et les fosses ischio-anales.");
  v(true, 'def', "Le centre tendineux du périnée est un nœud fibro-musculaire situé entre le canal anal et l'urètre ou le vagin.", "De nombreux muscles du périnée s'y insèrent.");
  v(true, 'clin', "Le centre tendineux du périnée peut être lésé lors d'un accouchement.", "Sa rupture affaiblit le soutien du plancher pelvien.");
  v(true, 'def', "La membrane du périnée sépare l'espace superficiel de l'espace profond du périnée.", "Elle est tendue entre les branches ischio-pubiennes.");
  v(true, 'def', "L'espace superficiel du périnée contient les muscles bulbo-spongieux, ischio-caverneux et transverses superficiels.", "Ainsi que les racines des organes érectiles.");
  v(false, 'def', "Le sphincter urétral externe se trouve dans l'espace superficiel du périnée.", "Il se trouve dans l'espace profond du périnée.");
  v(true, 'def', "La fosse ischio-anale est située de part et d'autre du canal anal, sous le muscle élévateur de l'anus.", "Elle est limitée latéralement par le muscle obturateur interne.");
  v(true, 'def', "La fosse ischio-anale est remplie de graisse.", "Elle permet la distension du canal anal lors de la défécation.");
  v(true, 'def', "Le canal pudendal (d'Alcock) est un dédoublement du fascia obturateur sur la paroi latérale de la fosse ischio-anale.", "Il contient les vaisseaux pudendaux internes et le nerf pudendal.");
  v(false, 'def', "Le canal pudendal (d'Alcock) est situé dans le canal inguinal.", "Il est situé sur la paroi latérale de la fosse ischio-anale, dans le fascia obturateur.");
  v(true, 'clin', "Un abcès de la fosse ischio-anale peut s'étendre d'un côté à l'autre en arrière du canal anal.", "Les deux fosses communiquent en arrière (abcès en fer à cheval).");
  v(true, 'nerf', "Le nerf pudendal naît des racines S2 à S4.", "Il est le nerf principal du périnée.");
  v(true, 'nerf', "Le nerf pudendal quitte le pelvis par le grand foramen ischiatique et y revient par le petit, en contournant l'épine ischiatique.", "Il gagne ensuite le canal pudendal.");
  v(true, 'nerf', "Le nerf pudendal donne le nerf rectal inférieur, le nerf périnéal et le nerf dorsal du pénis ou du clitoris.", "Il est sensitif et moteur.");
  v(false, 'nerf', "Le nerf pudendal naît du plexus lombaire.", "Il naît du plexus sacral (S2 à S4).");
  v(true, 'nerf', "Le muscle élévateur de l'anus est innervé par le nerf du muscle élévateur de l'anus (S4) et par des branches du nerf pudendal.", "Il est sous contrôle volontaire.");
  v(true, 'clin', "La rééducation périnéale renforce le muscle élévateur de l'anus.", "Elle est proposée après accouchement ou en cas d'incontinence d'effort.");
  v(true, 'def', "Le muscle transverse profond du périnée se situe dans l'espace profond.", "Avec le sphincter urétral externe.");
  v(true, 'def', "Le noyau fibreux central du périnée est un autre nom du centre tendineux du périnée.", "Il est la clé de voûte du soutien périnéal.");
  v(false, 'def', "Le triangle anal contient l'urètre.", "L'urètre appartient au triangle uro-génital (antérieur).");
  v(true, 'def', "Le muscle ischio-coccygien s'étend de l'épine ischiatique au coccyx et au sacrum.", "Il forme la partie postérieure du diaphragme pelvien.");

  /* ---------------- Vaisseaux, lymphatiques et nerfs du pelvis ---------------- */
  v = add('vaisseaux', DP('vaisseaux et nerfs du pelvis'));
  v(true, 'vasc', "L'artère iliaque interne naît de la bifurcation de l'iliaque commune, en avant de l'articulation sacro-iliaque.", "En regard du disque L5-S1.");
  v(true, 'vasc', "L'artère iliaque interne se divise habituellement en un tronc antérieur et un tronc postérieur.", "Le tronc antérieur est surtout viscéral, le postérieur pariétal.");
  v(true, 'vasc', "Les artères ilio-lombaire, sacrales latérales et glutéale supérieure naissent du tronc postérieur de l'iliaque interne.", "Ce sont des branches pariétales.");
  v(true, 'vasc', "L'artère utérine, l'artère rectale moyenne et l'artère pudendale interne naissent du tronc antérieur de l'iliaque interne.", "Avec l'ombilicale, la vésicale inférieure ou vaginale, l'obturatrice et la glutéale inférieure.");
  v(false, 'vasc', "L'artère glutéale supérieure est une branche du tronc antérieur de l'iliaque interne.", "Elle est la branche terminale du tronc postérieur.");
  v(true, 'vasc', "L'artère glutéale supérieure quitte le pelvis au-dessus du muscle piriforme.", "Par le grand foramen ischiatique.");
  v(true, 'vasc', "L'artère pudendale interne sort du pelvis sous le muscle piriforme puis entre dans le périnée par le petit foramen ischiatique.", "Elle chemine ensuite dans le canal pudendal.");
  v(true, 'vasc', "L'artère obturatrice traverse le canal obturateur vers la cuisse.", "Elle accompagne le nerf obturateur.");
  v(true, 'clin', "Une anastomose entre les vaisseaux obturateurs et épigastriques inférieurs peut croiser le bord du ligament lacunaire (« corona mortis »).", "Elle peut saigner lors d'une cure de hernie fémorale.");
  v(false, 'vasc', "L'artère ombilicale est entièrement oblitérée chez l'adulte.", "Sa partie proximale reste perméable et donne les artères vésicales supérieures ; seule sa partie distale devient le ligament ombilical médial.");
  v(true, 'vasc', "Les plexus veineux pelviens se drainent dans les veines iliaques internes.", "Ils communiquent aussi avec les plexus veineux vertébraux.");
  v(true, 'lymph', "La plupart des organes pelviens se drainent vers les nœuds iliaques internes, externes et sacraux.", "La lymphe rejoint ensuite les nœuds iliaques communs puis lombaires.");
  v(true, 'nerf', "Le plexus sacral est formé par les rameaux antérieurs de L4 à S4, devant le muscle piriforme.", "Il reçoit le tronc lombo-sacral (L4-L5).");
  v(true, 'nerf', "Le nerf sciatique quitte le pelvis par le grand foramen ischiatique, habituellement sous le muscle piriforme.", "C'est le plus gros nerf du corps.");
  v(false, 'nerf', "Le nerf sciatique naît du plexus lombaire.", "Il naît du plexus sacral (L4 à S3).");
  v(true, 'nerf', "Le nerf obturateur chemine sur la paroi latérale du pelvis vers le canal obturateur.", "Il innerve les muscles adducteurs de la cuisse.");
  v(true, 'nerf', "Le plexus hypogastrique inférieur reçoit des fibres sympathiques (nerfs hypogastriques) et parasympathiques (nerfs splanchniques pelviens).", "Il innerve les viscères pelviens.");
  v(true, 'nerf', "Les nerfs splanchniques pelviens naissent des racines S2 à S4.", "Ce sont des nerfs parasympathiques (« nervi erigentes »).");
  v(false, 'nerf', "Les nerfs splanchniques pelviens sont sympathiques.", "Ils sont parasympathiques ; les nerfs splanchniques sacraux, issus du tronc sympathique, sont sympathiques.");
  v(true, 'nerf', "Les deux troncs sympathiques se réunissent en avant du coccyx dans le ganglion impar.", "C'est la terminaison inférieure de la chaîne sympathique.");
  v(true, 'vasc', "L'artère sacrale médiane naît de l'aorte et descend sur la face antérieure du sacrum.", "Elle n'est pas une branche de l'iliaque interne.");
  v(true, 'vasc', "L'artère iliaque externe sort du bassin sous le ligament inguinal et devient l'artère fémorale.", "Elle donne avant l'artère épigastrique inférieure.");
  v(false, 'vasc', "L'artère iliaque externe vascularise les viscères pelviens.", "Elle est destinée au membre inférieur ; les viscères pelviens dépendent de l'iliaque interne.");
  v(true, 'nerf', "Les nerfs glutéaux supérieur et inférieur sont des branches du plexus sacral.", "Le supérieur sort au-dessus du piriforme, l'inférieur en dessous.");
  v(true, 'clin', "Les métastases du cancer de la prostate atteignent souvent les vertèbres par les plexus veineux pelviens et vertébraux.", "Ces plexus sont avalvulés.");
  v(true, 'vasc', "La veine iliaque interne rejoint la veine iliaque externe pour former la veine iliaque commune.", "Les deux veines iliaques communes forment la VCI en L5.");
  v(true, 'nerf', "Le nerf pudendal et les vaisseaux pudendaux internes contournent le ligament sacro-épineux.", "Au niveau de l'épine ischiatique.");

  ANAT.register('urogenital', { vf: out });
})();
