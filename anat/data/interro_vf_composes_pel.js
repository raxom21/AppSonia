/* Prépa interro · Pelvis : affirmations composées et pièges (2 ou 3 notions par phrase, un seul élément faux suffit).
   Niveau égal ou légèrement supérieur aux interros. 12 items par chapitre. La péritonisation de l'ovaire est évitée. */
(function () {
  const DP = t => `Diaporama Pelvis : ${t}`;
  const out = []; let n = 0;
  const add = (ch, src) => (a, trap, s, exp) => out.push({ id: 'icu' + String(++n).padStart(3, '0'), ch, a, trap, s, src, scope: 'interro',
    exp: `<p><b>${a ? 'Vrai' : 'Faux'}.</b> ${exp}</p>` });

  let v = add('peritoine', DP('cavité pelvienne, péritoine pelvien'));
  v(false, 'perit', "Chez la femme, le cul-de-sac vésico-utérin est plus profond que le cul-de-sac recto-utérin et atteint le cul-de-sac vaginal antérieur.", "C'est le recto-utérin (Douglas) qui est le plus profond et atteint le cul-de-sac vaginal postérieur.");
  v(false, 'perit', "Le ligament large relie l'utérus aux ovaires et contient dans sa base l'artère ovarique.", "Il relie l'utérus aux parois pelviennes ; sa base contient l'artère utérine.");
  v(true, 'perit', "Chez l'homme, le péritoine passe de la face supérieure de la vessie au rectum en formant le cul-de-sac recto-vésical, situé au-dessus des vésicules séminales.", "C'est le point le plus déclive chez l'homme.");
  v(false, 'perit', "L'espace rétro-pubien de Retzius est intrapéritonéal et sépare la vessie du rectum.", "Il est extrapéritonéal, entre la symphyse et la vessie.");
  v(false, 'def', "Le détroit supérieur est formé par le promontoire, les lignes arquées et les tubérosités ischiatiques.", "Les tubérosités ischiatiques appartiennent au détroit inférieur ; le supérieur comprend aussi pectens et bord supérieur de la symphyse.");
  v(false, 'def', "Le bassin féminin a une ouverture supérieure étroite en cœur et un angle sous-pubien plus fermé que l'homme.", "C'est le bassin masculin ; le féminin a une ouverture large et ovale et un angle ≥ 90°.");
  v(true, 'perit', "Le ligament large comprend le mésomètre, le mésosalpinx, qui entoure la trompe, et le mésovarium.", "Trois parties d'un même repli.");
  v(false, 'rap', "Les parois latérales du petit bassin sont tapissées par le piriforme et la paroi postérieure par l'obturateur interne.", "C'est l'inverse : obturateur interne latéralement, piriforme en arrière.");
  v(false, 'perit', "Chez la femme, la vessie est entièrement recouverte de péritoine et l'utérus est sous-péritonéal.", "Seule la face supérieure de la vessie est péritonisée ; le fond et le corps de l'utérus sont recouverts.");
  v(false, 'clin', "Une grossesse extra-utérine rompue donne un hémopéritoine qui se collecte dans le cul-de-sac vésico-utérin, accessible par le cul-de-sac vaginal antérieur.", "Il se collecte dans le Douglas, accessible par le cul-de-sac vaginal postérieur.");
  v(true, 'perit', "Les fosses para-vésicales et para-rectales sont des dépressions péritonéales situées de part et d'autre de la vessie et du rectum.", "Le péritoine pelvien épouse les organes.");
  v(false, 'perit', "La vessie pleine refoule le péritoine vers le bas, ce qui interdit toute ponction sus-pubienne.", "Elle le refoule vers le haut, permettant une ponction sus-pubienne extrapéritonéale.");

  v = add('uretere', DP('uretère pelvien'));
  v(false, 'cross', "Chez la femme, l'uretère passe au-dessus de l'artère utérine, à environ 5 cm du col utérin.", "Il passe sous l'artère utérine, à 1,5-2 cm du col.");
  v(false, 'cross', "Chez l'homme, l'uretère croise le conduit déférent par-dessus, avant d'atteindre la vessie au-dessus des vésicules séminales.", "C'est le déférent qui croise l'uretère par-dessus.");
  v(true, 'cross', "L'uretère pelvien croise en avant la bifurcation de l'iliaque commune, puis descend en avant de l'artère iliaque interne.", "Il est sous-péritonéal sur la paroi latérale.");
  v(false, 'def', "L'uretère traverse perpendiculairement la paroi vésicale, ce qui empêche le reflux vésico-urétéral.", "Il la traverse obliquement (≈ 2 cm) ; c'est l'obliquité qui fait l'anti-reflux.");
  v(false, 'rap', "Chez la femme, l'uretère longe le bord antérieur de la fosse ovarique, en arrière des vaisseaux iliaques externes.", "Il longe le bord postérieur de la fosse ovarique, avec les vaisseaux iliaques internes.");
  v(false, 'num', "Le rétrécissement le plus étroit de l'uretère est le croisement iliaque, et l'uretère mesure environ 40 cm.", "Le plus étroit est la jonction urétéro-vésicale ; il mesure environ 25 cm.");
  v(true, 'clin', "La ligature de l'uretère lors d'une hystérectomie se fait au moment de la ligature de l'artère utérine, près du col.", "« L'eau passe sous le pont ».");
  v(false, 'perit', "L'uretère pelvien est intrapéritonéal, suspendu par un méso-uretère.", "Il est sous-péritonéal, accolé à la paroi.");
  v(false, 'nerf', "La douleur de colique néphrétique irradie vers l'épaule par le nerf phrénique.", "Elle irradie vers les organes génitaux et la racine de la cuisse (T11-L2, génito-fémoral).");
  v(false, 'rap', "Dans le pelvis, l'uretère est latéral aux vaisseaux et au nerf obturateurs.", "Il est médial à eux.");
  v(true, 'rap', "Chez la femme, l'uretère termine son trajet devant le vagin, près du cul-de-sac vaginal latéral.", "Un calcul pelvien peut être palpé au toucher vaginal.");
  v(false, 'def', "Les ostiums urétéraux s'ouvrent à l'angle inférieur du trigone.", "Ils s'ouvrent aux angles supéro-latéraux ; l'angle inférieur est l'ostium urétral interne.");

  v = add('vessie', DP('vessie'));
  v(false, 'def', "Le trigone vésical est une zone plissée et mobile, limitée par les deux ostiums urétéraux et l'apex vésical.", "Il est lisse et fixe, limité par les ostiums urétéraux et l'ostium urétral interne.");
  v(false, 'def', "Le ligament ombilical médian est le reliquat des artères ombilicales et les ligaments ombilicaux médiaux celui de l'ouraque.", "C'est l'inverse.");
  v(true, 'vasc', "Les artères vésicales supérieures naissent de la partie perméable de l'artère ombilicale, branche de l'iliaque interne.", "La vésicale inférieure (ou vaginale) complète.");
  v(false, 'nerf', "La contraction du détrusor lors de la miction est commandée par le sympathique (T11-L2) et la continence par le parasympathique (S2-S4).", "C'est l'inverse.");
  v(false, 'rap', "Chez l'homme, la vessie répond en arrière à l'utérus et en bas aux vésicules séminales.", "En arrière : vésicules, ampoules déférentielles, rectum ; en bas : prostate.");
  v(false, 'nerf', "Le sphincter urétral externe est un muscle lisse innervé par le plexus hypogastrique inférieur.", "Il est strié et innervé par le nerf pudendal.");
  v(true, 'rap', "Le col vésical est fixé au pubis par les ligaments pubo-prostatiques chez l'homme et pubo-vésicaux chez la femme.", "Le reste de la vessie est mobile.");
  v(false, 'num', "La capacité physiologique de la vessie est de 1,5 à 2 litres, et le besoin d'uriner apparaît vers 50 ml.", "300 à 500 ml ; le besoin apparaît vers 150-250 ml.");
  v(false, 'clin', "La rupture d'une vessie pleine au niveau du dôme est extrapéritonéale, l'urine diffusant dans l'espace de Retzius.", "Elle est intrapéritonéale (dôme péritonisé) ; les ruptures extrapéritonéales accompagnent les fractures du bassin.");
  v(false, 'lymph', "La lymphe de la vessie gagne les nœuds inguinaux superficiels.", "Elle gagne les nœuds iliaques externes et internes.");
  v(true, 'nerf', "Le sympathique ferme le col vésical lors de l'éjaculation, ce qui empêche l'éjaculation rétrograde.", "Une lésion sympathique peut donner une éjaculation rétrograde.");
  v(false, 'vasc', "Le plexus veineux vésical se draine dans la veine porte par la veine mésentérique inférieure.", "Il se draine dans les veines iliaques internes.");

  v = add('uretre', DP('urètre'));
  v(false, 'def', "L'urètre intermédiaire est la partie la plus large et la plus dilatable de l'urètre masculin, et reçoit les conduits éjaculateurs.", "C'est la plus étroite et la moins dilatable ; les conduits éjaculateurs s'ouvrent dans l'urètre prostatique.");
  v(false, 'def', "Les glandes bulbo-urétrales sont dans le périnée superficiel et s'ouvrent dans l'urètre prostatique.", "Elles sont dans le périnée profond et s'ouvrent dans l'urètre spongieux.");
  v(true, 'def', "Le colliculus séminal porte l'utricule prostatique et les orifices des conduits éjaculateurs, sur la paroi postérieure de l'urètre prostatique.", "Les canalicules prostatiques s'ouvrent autour.");
  v(false, 'clin', "Lors d'une chute à califourchon, l'urètre bulbaire se rompt et l'urine diffuse vers les cuisses et le scrotum.", "Elle diffuse vers le scrotum, le pénis et la paroi abdominale, jamais vers les cuisses.");
  v(false, 'num', "L'urètre masculin mesure environ 8 cm et l'urètre féminin 1 cm.", "Masculin 18 à 20 cm ; féminin environ 4 cm.");
  v(false, 'def', "La courbure pré-pubienne de l'urètre est fixe et la courbure sous-pubienne mobile.", "C'est l'inverse : la pré-pubienne s'efface quand on relève le pénis.");
  v(true, 'clin', "Une fracture du bassin peut rompre l'urètre intermédiaire, qui traverse le périnée profond.", "Pas de sondage à l'aveugle.");
  v(false, 'rap', "L'urètre féminin est accolé à la paroi postérieure du vagin et s'ouvre en arrière de l'orifice vaginal.", "Il est accolé à la paroi antérieure et s'ouvre en avant de l'orifice vaginal.");
  v(false, 'def', "Les glandes para-urétrales de Skene sont les homologues des glandes bulbo-urétrales.", "Elles sont les homologues de la prostate ; les glandes de Bartholin sont les homologues des bulbo-urétrales.");
  v(false, 'def', "La fosse naviculaire est située dans l'urètre prostatique, au niveau du col vésical.", "Elle est dans le gland, juste avant le méat.");
  v(true, 'def', "Le méat urétral externe est l'endroit le plus étroit de l'urètre spongieux.", "Avec l'urètre intermédiaire, c'est un site de blocage.");
  v(false, 'clin', "Les infections urinaires sont plus fréquentes chez l'homme car l'urètre masculin est plus court.", "Elles sont plus fréquentes chez la femme (urètre court, proche de l'anus).");

  v = add('testicule', DP('testicule, épididyme, conduit déférent, cordon'));
  v(false, 'def', "Le crémaster provient de l'oblique externe et le fascia spermatique externe du fascia transversalis.", "Crémaster : oblique interne ; fascia spermatique externe : oblique externe ; interne : transversalis.");
  v(false, 'vasc', "La veine testiculaire gauche se jette dans la VCI et la droite dans la veine rénale droite.", "Gauche → veine rénale gauche ; droite → VCI.");
  v(true, 'lymph', "La lymphe du testicule gagne les nœuds lombaires, alors que celle de la peau du scrotum gagne les nœuds inguinaux superficiels.", "Origine embryonnaire lombaire du testicule.");
  v(false, 'vasc', "L'artère testiculaire naît de l'iliaque interne et l'artère du déférent de l'aorte.", "Testiculaire : aorte (L2) ; déférentielle : vésicale inférieure.");
  v(false, 'def', "La tunique vaginale provient du fascia transversalis et l'albuginée du péritoine.", "Tunique vaginale : péritoine (processus vaginal) ; albuginée : capsule propre.");
  v(false, 'def', "Le conduit déférent naît de la tête de l'épididyme et passe sous l'uretère dans le pelvis.", "Il naît de la queue de l'épididyme et croise l'uretère par-dessus.");
  v(true, 'def', "Le cordon spermatique contient le conduit déférent, l'artère testiculaire, le plexus pampiniforme et la branche génitale du génito-fémoral.", "Le nerf ilio-inguinal est hors des enveloppes.");
  v(false, 'nerf', "Le réflexe crémastérien met en jeu le nerf ilio-hypogastrique et le nerf pudendal.", "Afférence : branche fémorale du génito-fémoral (et ilio-inguinal) ; efférence : branche génitale du génito-fémoral.");
  v(false, 'clin', "La varicocèle est plus fréquente à droite car la veine testiculaire droite se jette à angle droit.", "Elle est plus fréquente à gauche (abouchement à angle droit dans la veine rénale gauche).");
  v(false, 'clin', "Dans la torsion du cordon, la douleur est progressive sur plusieurs jours et ne nécessite pas d'intervention urgente.", "Douleur brutale, urgence chirurgicale dans les heures.");
  v(true, 'def', "Le conduit déférent fait un crochet autour des vaisseaux épigastriques inférieurs à l'anneau inguinal profond.", "Puis il descend sur la paroi pelvienne.");
  v(false, 'nerf', "La douleur testiculaire est projetée dans la région lombaire basse par les segments S2-S4.", "Elle est projetée autour de l'ombilic (T10).");

  v = add('prostate', DP('prostate et vésicules séminales'));
  v(false, 'rap', "La prostate répond en avant au rectum par le fascia de Denonvilliers et en arrière à la symphyse pubienne.", "C'est l'inverse.");
  v(false, 'def', "Le cancer de la prostate siège surtout dans la zone de transition, et l'hypertrophie bénigne dans la zone périphérique.", "Cancer : zone périphérique ; HBP : zone de transition.");
  v(true, 'vasc', "Le plexus veineux prostatique se draine dans les veines iliaques internes et communique avec les plexus vertébraux, expliquant les métastases vertébrales.", "Plexus avalvulés.");
  v(false, 'def', "Les vésicules séminales sont des réservoirs de spermatozoïdes et sécrètent 10 % du liquide séminal.", "Ce sont des glandes ; elles sécrètent 60 à 70 % du sperme (riche en fructose).");
  v(false, 'num', "La prostate pèse environ 100 g et son apex est en contact avec le col vésical.", "Environ 20 g ; c'est la base qui est au contact du col, l'apex repose sur le périnée.");
  v(false, 'nerf', "Les nerfs caverneux passent à la face antérieure de la prostate, en avant du plexus de Santorini.", "Ils passent en postéro-latéral.");
  v(true, 'def', "Le conduit éjaculateur est formé par la réunion du conduit de la vésicule séminale et de l'ampoule du déférent, et traverse la prostate.", "Il s'ouvre sur le colliculus.");
  v(false, 'vasc', "La prostate est vascularisée par l'artère testiculaire et l'artère épigastrique inférieure.", "Vésicale inférieure, rectale moyenne, pudendale interne.");
  v(false, 'rap', "Les vésicules séminales sont médiales aux ampoules déférentielles et en avant de la vessie.", "Elles sont latérales aux ampoules, en arrière de la vessie.");
  v(false, 'lymph', "La lymphe de la prostate gagne les nœuds lombaires directement.", "Elle gagne les nœuds iliaques internes et sacraux.");
  v(true, 'clin', "Le toucher rectal permet de palper la face postérieure de la prostate et sa zone périphérique.", "C'est là que débute la plupart des cancers.");
  v(false, 'clin', "Une prostatectomie radicale expose à l'incontinence par lésion du détrusor et à la stérilité par lésion des nerfs caverneux.", "Incontinence : sphincter urétral ; nerfs caverneux : troubles de l'érection.");

  v = add('penis', DP('pénis, scrotum, érection'));
  v(false, 'def', "L'urètre traverse les corps caverneux, et le gland est l'extrémité des corps caverneux.", "Il traverse le corps spongieux, dont le gland est l'extrémité.");
  v(false, 'nerf', "L'érection est d'origine sympathique et l'émission d'origine parasympathique.", "Érection parasympathique (S2-S4), émission sympathique.");
  v(true, 'def', "Les piliers du pénis sont fixés aux branches ischio-pubiennes et recouverts par les muscles ischio-caverneux, alors que le bulbe est recouvert par le bulbo-spongieux.", "Racine dans le périnée superficiel.");
  v(false, 'vasc', "Les artères profondes du pénis naissent de l'artère fémorale et cheminent sous le fascia de Buck à la face dorsale.", "Elles naissent de la pudendale interne et cheminent au centre des corps caverneux ; ce sont les dorsales qui sont sous le fascia de Buck.");
  v(false, 'vasc', "La veine dorsale profonde du pénis se jette dans la veine fémorale.", "Elle rejoint le plexus prostatique ; la veine dorsale superficielle va aux veines pudendales externes.");
  v(false, 'nerf', "Le nerf dorsal du pénis est une branche du nerf génito-fémoral et assure la motricité du bulbo-spongieux.", "Branche sensitive du nerf pudendal ; le bulbo-spongieux est innervé par le nerf périnéal.");
  v(true, 'nerf', "L'expulsion du sperme est assurée par les contractions du bulbo-spongieux, commandées par le nerf pudendal.", "Phase somatique.");
  v(false, 'def', "Le dartos est un muscle strié qui élève le testicule.", "C'est un muscle lisse sous la peau du scrotum (thermorégulation) ; le crémaster élève le testicule.");
  v(false, 'lymph', "La lymphe de la peau du pénis gagne les nœuds iliaques internes.", "Elle gagne les nœuds inguinaux superficiels.");
  v(false, 'nerf', "La peau de la face antérieure du scrotum est innervée par le nerf pudendal (S3) et la face postérieure par l'ilio-inguinal (L1).", "C'est l'inverse.");
  v(true, 'def', "L'albuginée entoure chaque corps caverneux, et le fascia profond (de Buck) entoure l'ensemble des trois corps érectiles.", "Le ligament suspenseur le fixe à la symphyse.");
  v(false, 'def', "Le pénis contient trois corps caverneux et un corps spongieux.", "Deux corps caverneux et un corps spongieux.");

  v = add('uterus', DP('utérus'));
  v(false, 'def', "L'utérus est normalement en rétroversion et rétroflexion, couché sur le rectum.", "Antéversion et antéflexion, couché sur la vessie.");
  v(false, 'def', "Le ligament rond est le principal moyen de soutien de l'utérus et se termine dans la grande lèvre après le canal fémoral.", "Le soutien principal est le diaphragme pelvien ; le ligament rond passe par le canal inguinal.");
  v(true, 'def', "Les ligaments cardinaux relient le col aux parois latérales du pelvis et contiennent les vaisseaux utérins.", "Ligaments transverses du col.");
  v(false, 'vasc', "L'artère utérine naît de l'aorte et croise l'uretère par-dessous.", "Elle naît de l'iliaque interne et croise l'uretère par-dessus.");
  v(false, 'def', "L'antéversion est l'angle entre le corps et le col, et l'antéflexion l'angle entre le col et le vagin.", "C'est l'inverse.");
  v(false, 'lymph', "La lymphe du fond utérin gagne exclusivement les nœuds iliaques internes.", "Elle gagne les nœuds lombaires et, par le ligament rond, les inguinaux superficiels.");
  v(true, 'rap', "L'utérus répond en avant à la vessie par le cul-de-sac vésico-utérin et en arrière au rectum par le cul-de-sac recto-utérin.", "Rapports clés.");
  v(false, 'def', "La paroi utérine comprend de dehors en dedans l'endomètre, le myomètre et le périmétrium.", "De dehors en dedans : périmétrium, myomètre, endomètre.");
  v(false, 'def', "Les ligaments utéro-sacrés relient le fond utérin au pubis.", "Ils relient le col au sacrum.");
  v(false, 'num', "Le fond utérin atteint l'ombilic vers 36 semaines et le processus xiphoïde vers 20 semaines.", "Ombilic vers 20 semaines ; xiphoïde vers 36.");
  v(true, 'vasc', "L'artère utérine monte flexueuse le long du bord latéral de l'utérus et s'anastomose avec l'artère ovarique.", "Double vascularisation.");
  v(false, 'clin', "Le prolapsus utérin résulte surtout d'un allongement du ligament rond.", "Il résulte surtout d'une faiblesse du diaphragme pelvien et des ligaments du col.");

  v = add('ovaire', DP('ovaires et trompes'));
  v(false, 'def', "Le ligament suspenseur de l'ovaire relie l'ovaire à la corne utérine, et le ligament propre contient les vaisseaux ovariques.", "C'est l'inverse.");
  v(false, 'vasc', "L'artère ovarique naît de l'iliaque interne et la veine ovarique gauche se jette dans la VCI.", "Artère : aorte ; veine gauche → veine rénale gauche.");
  v(true, 'rap', "La fosse ovarique est limitée en avant par les vaisseaux iliaques externes et en arrière par l'uretère et les vaisseaux iliaques internes.", "Le nerf obturateur est tout proche.");
  v(false, 'def', "La fécondation a lieu dans l'isthme de la trompe, qui est la partie la plus large.", "Elle a lieu dans l'ampoule, la partie la plus large et la plus longue.");
  v(false, 'lymph', "La lymphe de l'ovaire gagne les nœuds iliaques internes puis les nœuds inguinaux.", "Elle gagne directement les nœuds lombaires.");
  v(false, 'def', "L'ostium abdominal de la trompe s'ouvre dans la cavité utérine, et l'infundibulum est la partie intramurale.", "L'ostium abdominal s'ouvre dans le péritoine ; l'infundibulum porte les franges.");
  v(true, 'clin', "Une inflammation de l'ovaire peut donner une douleur à la face médiale de la cuisse par irritation du nerf obturateur.", "Proximité de la fosse ovarique.");
  v(false, 'num', "La trompe utérine mesure environ 25 cm et l'ovaire environ 8 cm.", "Trompe ≈ 10 cm ; ovaire ≈ 3 cm.");
  v(false, 'def', "La trompe utérine est située dans le bord inférieur du ligament large, le mésovarium.", "Elle est dans le bord supérieur, le mésosalpinx.");
  v(false, 'clin', "La grossesse extra-utérine siège le plus souvent dans l'ovaire.", "Le plus souvent dans l'ampoule tubaire.");
  v(true, 'def', "Le ligament rond et le ligament propre de l'ovaire sont tous deux des dérivés du gubernaculum.", "Homologue du gubernaculum testis.");
  v(false, 'vasc', "La trompe est vascularisée uniquement par l'artère ovarique.", "Par l'utérine et l'ovarique.");

  v = add('vagin', DP('vagin et vulve'));
  v(false, 'def', "Le cul-de-sac vaginal antérieur est le plus profond et répond au cul-de-sac vésico-utérin.", "Le postérieur est le plus profond et répond au Douglas.");
  v(false, 'lymph', "La lymphe de la partie basse du vagin gagne les nœuds iliaques internes et celle de la partie haute les nœuds inguinaux.", "C'est l'inverse.");
  v(true, 'def', "Les glandes vestibulaires majeures (Bartholin) sont situées en position postéro-latérale par rapport à l'orifice vaginal et sont homologues des glandes bulbo-urétrales.", "Kyste de Bartholin : partie postérieure de la grande lèvre.");
  v(false, 'def', "La paroi vaginale contient de nombreuses glandes qui assurent la lubrification.", "Elle est sans glandes ; lubrification par le col, les glandes vestibulaires et une transsudation.");
  v(false, 'def', "Les grandes lèvres sont homologues du pénis et le clitoris du scrotum.", "Grandes lèvres → scrotum ; clitoris → pénis.");
  v(false, 'nerf', "Toute la muqueuse vaginale a une sensibilité somatique assurée par le nerf pudendal.", "Seule la partie basse ; la partie haute a une innervation viscérale.");
  v(true, 'rap', "Le vagin répond en avant à la vessie et à l'urètre, et en arrière au rectum par le septum recto-vaginal.", "Plus bas, au centre tendineux du périnée.");
  v(false, 'def', "Dans le vestibule, le méat urétral est situé en arrière de l'orifice vaginal.", "Il est en avant de l'orifice vaginal.");
  v(false, 'num', "Le vagin mesure environ 20 cm et se termine au fond utérin.", "Environ 8 à 10 cm ; il entoure le col.");
  v(false, 'nerf', "La partie antérieure de la vulve est innervée par le nerf pudendal et la partie postérieure par l'ilio-inguinal.", "C'est l'inverse.");
  v(true, 'def', "Les bulbes du vestibule, homologues du bulbe du pénis, sont recouverts par les muscles bulbo-spongieux.", "Tissu érectile.");
  v(false, 'clin', "Le bloc pudendal s'effectue au niveau de la tubérosité ischiatique, où le nerf sort du petit bassin.", "Au niveau de l'épine ischiatique, que le nerf contourne.");

  v = add('plancher', DP('diaphragme pelvien, périnée, fosse ischio-anale'));
  v(false, 'def', "Le diaphragme pelvien est formé par les muscles obturateurs internes et piriformes.", "Il est formé par les élévateurs de l'anus et les ischio-coccygiens.");
  v(false, 'def', "La ligne bi-pubienne sépare le périnée en triangle uro-génital en arrière et triangle anal en avant.", "La ligne bi-ischiatique sépare le triangle uro-génital (avant) et le triangle anal (arrière).");
  v(true, 'nerf', "Le nerf pudendal (S2-S4) sort par le grand foramen ischiatique, contourne l'épine ischiatique et rentre par le petit foramen dans le canal pudendal.", "Canal d'Alcock.");
  v(false, 'def', "La fosse ischio-anale est limitée en dedans par l'obturateur interne et en dehors par le canal anal.", "En dedans : canal anal et élévateur ; en dehors : obturateur interne.");
  v(false, 'def', "Le canal pudendal est un dédoublement du fascia de l'élévateur de l'anus, sur la paroi médiale de la fosse ischio-anale.", "C'est un dédoublement du fascia obturateur, sur la paroi latérale.");
  v(false, 'def', "Le sphincter urétral externe et les glandes bulbo-urétrales sont dans l'espace superficiel du périnée.", "Ils sont dans l'espace profond.");
  v(true, 'def', "Le faisceau pubo-rectal de l'élévateur de l'anus forme une sangle autour de la jonction ano-rectale et participe à la continence.", "Muscle strié.");
  v(false, 'nerf', "Le nerf pudendal donne le nerf rectal supérieur, le nerf périnéal et le nerf dorsal du pénis.", "Il donne le nerf rectal inférieur.");
  v(false, 'def', "Les deux fosses ischio-anales sont séparées par une cloison étanche, empêchant un abcès de passer d'un côté à l'autre.", "Elles communiquent en arrière du canal anal (abcès en fer à cheval).");
  v(false, 'def', "L'ischio-coccygien s'insère sur la tubérosité ischiatique et sur le pubis.", "Il va de l'épine ischiatique au coccyx et au sacrum.");
  v(true, 'clin', "Une déchirure du centre tendineux du périnée lors de l'accouchement favorise le prolapsus et l'incontinence.", "L'épisiotomie vise à l'éviter.");
  v(false, 'def', "L'espace superficiel du périnée contient le transverse profond et le sphincter de l'urètre.", "Il contient bulbo-spongieux, ischio-caverneux, transverses superficiels et racines érectiles.");

  v = add('vaisseaux', DP('vaisseaux et nerfs du pelvis'));
  v(false, 'vasc', "L'artère sacrale médiane et les artères gonadiques naissent de l'iliaque interne.", "Elles naissent de l'aorte.");
  v(false, 'vasc', "L'artère glutéale supérieure sort sous le piriforme, avec le nerf sciatique.", "Elle sort au-dessus du piriforme ; la glutéale inférieure et la pudendale interne sortent dessous.");
  v(true, 'vasc', "L'artère obturatrice, branche de l'iliaque interne, sort par le canal obturateur avec le nerf obturateur.", "Corona mortis possible.");
  v(false, 'vasc', "L'artère rectale supérieure naît de l'iliaque interne et la rectale moyenne de l'AMI.", "Rectale supérieure : AMI ; moyenne : iliaque interne.");
  v(false, 'vasc', "Les plexus veineux pelviens sont valvulés et ne communiquent pas avec les plexus vertébraux.", "Ils sont avalvulés et communiquent avec les plexus vertébraux.");
  v(false, 'nerf', "Les nerfs splanchniques pelviens (S2-S4) sont sympathiques et rejoignent le plexus hypogastrique supérieur.", "Ils sont parasympathiques et rejoignent le plexus hypogastrique inférieur.");
  v(true, 'nerf', "Le plexus sacral, situé devant le piriforme, donne le nerf sciatique, les nerfs glutéaux et le nerf pudendal.", "L4-S4.");
  v(false, 'nerf', "Les troncs sympathiques sacrés se terminent séparément sur chaque face latérale du coccyx.", "Ils se réunissent devant le coccyx (ganglion impar).");
  v(false, 'lymph', "La lymphe des gonades gagne les nœuds iliaques internes, et celle du périnée superficiel les nœuds lombaires.", "Gonades → lombaires ; périnée superficiel → inguinaux.");
  v(false, 'vasc', "La corona mortis est une anastomose entre l'artère glutéale et l'artère pudendale interne.", "Anastomose obturatrice / épigastrique inférieure au bord du ligament lacunaire.");
  v(true, 'vasc', "Le tronc antérieur de l'iliaque interne donne surtout des branches viscérales, dont l'ombilicale, l'utérine et la rectale moyenne.", "Le tronc postérieur est pariétal.");
  v(false, 'vasc', "L'artère ilio-lombaire et les sacrales latérales naissent du tronc antérieur de l'iliaque interne.", "Elles naissent du tronc postérieur.");

  ANAT.register('urogenital', { vf: out });
})();
