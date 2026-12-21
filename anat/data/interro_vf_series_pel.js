/* Prépa interro · Anat Pelvis : 5 séries d'interro blanche (20 V/F chacune), comme pour l'abdomen.
   Niveau calqué sur les interros pelvis du 15 décembre 2017 et du 3 décembre 2018 : une notion par affirmation,
   un piège précis (côté, origine d'une artère, urètre / uretère, sens d'un rapport, chiffre). Contenu tiré de la
   synthèse du cours (diaporamas Pelvis). Chaque série couvre tous les chapitres, avec plus d'items sur les thèmes
   les plus fréquents aux annales (utérus, péritoine, prostate, annexes, uretère, vessie). 50 vrais et 50 faux au total,
   répartis de 9 à 11 par série. L'ordre est mélangé une fois pour toutes (graine fixe), comme le jour de l'interro.
   Chargé après interro_vf_pieges.js : ces énoncés ne sont pas retouchés par ce fichier. */
(function () {
  const DP = t => `Diaporama Pelvis : ${t}`;
  const SRC = {
    peritoine: DP('cavité pelvienne, péritoine pelvien'), uretere: DP('uretère pelvien'), vessie: DP('vessie'),
    uretre: DP('urètre'), testicule: DP('testicule, voies spermatiques, cordon'), prostate: DP('prostate, vésicules séminales'),
    penis: DP('pénis, scrotum, érection'), uterus: DP('utérus'), ovaire: DP('ovaire, trompe utérine'),
    vagin: DP('vagin, vulve'), plancher: DP('diaphragme pelvien, périnée'), vaisseaux: DP('vaisseaux et nerfs du pelvis')
  };
  const V = t => `<p><b>Vrai.</b> ${t}</p>`, F = t => `<p><b>Faux.</b> ${t}</p>`;
  const S = {};
  const q = (serie, ch, a, trap, s, exp) => (S[serie] = S[serie] || []).push({ ch, a, trap, s, exp: a ? V(exp) : F(exp) });

  /* ---------------- Série 1 ---------------- */
  q(1, 'peritoine', false, 'perit', "Chez la femme, le cul-de-sac vésico-utérin descend en avant du col jusqu'au cul-de-sac vaginal antérieur.", "Le cul-de-sac vésico-utérin est <b>peu profond</b>. Seul le cul-de-sac <b>recto-utérin</b> descend jusqu'au vagin (cul-de-sac vaginal postérieur).");
  q(1, 'peritoine', true, 'def', "L'espace rétro-pubien (de Retzius) permet d'aborder chirurgicalement la vessie et la prostate sans ouvrir la cavité péritonéale.", "C'est un espace extrapéritonéal, entre la symphyse pubienne et la vessie.");
  q(1, 'uretere', true, 'rap', "Chez la femme, l'uretère pelvien chemine dans le paramètre, sous l'artère utérine, avant de longer le cul-de-sac vaginal latéral.", "C'est là, à 1,5 à 2 cm du col, qu'il est menacé lors de la ligature de l'artère utérine.");
  q(1, 'uretere', false, 'rap', "Chez la femme, l'uretère forme le bord antérieur de la fosse ovarique.", "Il en forme le bord <b>postérieur</b>, avec les vaisseaux iliaques internes. En avant de la fosse : les vaisseaux iliaques externes.");
  q(1, 'vessie', false, 'vasc', "L'artère vésicale supérieure naît directement de l'artère iliaque externe.", "Elle naît de la <b>partie perméable de l'artère ombilicale</b>, branche du tronc antérieur de l'artère iliaque interne.");
  q(1, 'vessie', true, 'nerf', "La contraction du détrusor lors de la miction dépend du parasympathique sacré (S2 à S4).", "Il passe par les nerfs splanchniques pelviens. Le sympathique (T11-L2) favorise la continence.");
  q(1, 'uretre', false, 'def', "L'urètre prostatique est la partie la plus étroite et la moins dilatable de l'urètre masculin.", "L'urètre prostatique est la partie la <b>plus large</b>. La plus étroite et la moins dilatable est l'urètre <b>intermédiaire</b> (membranacé).");
  q(1, 'testicule', true, 'vasc', "La veine testiculaire gauche se jette dans la veine rénale gauche, ce qui explique la plus grande fréquence des varicocèles à gauche.", "La veine testiculaire droite se jette directement dans la veine cave inférieure.");
  q(1, 'testicule', false, 'rap', "Le nerf ilio-inguinal chemine à l'intérieur du cordon spermatique, sous le fascia spermatique interne.", "Il accompagne le cordon <b>en dehors de ses enveloppes</b>. C'est la branche génitale du nerf génito-fémoral qui chemine dans le cordon.");
  q(1, 'prostate', true, 'rap', "La face postérieure de la prostate répond au rectum, dont elle est séparée par le fascia recto-prostatique (de Denonvilliers).", "C'est pourquoi la prostate est palpable au toucher rectal.");
  q(1, 'prostate', false, 'clin', "Le cancer de la prostate naît le plus souvent dans la zone de transition, autour de l'urètre.", "La majorité des cancers naissent dans la zone <b>périphérique</b> (postérieure et latérale), palpable au toucher rectal. La zone de transition est le siège de l'hypertrophie bénigne.");
  q(1, 'penis', true, 'def', "Les corps caverneux occupent la partie dorsale du pénis et le corps spongieux, traversé par l'urètre, sa partie ventrale.", "Le corps spongieux se termine en avant par le gland et forme en arrière le bulbe.");
  q(1, 'uterus', false, 'def', "L'antéversion de l'utérus désigne l'angle formé entre le corps et le col utérin.", "C'est l'<b>antéflexion</b> (corps sur col). L'antéversion est l'angle entre l'axe du col et l'axe du vagin.");
  q(1, 'uterus', true, 'vasc', "L'artère utérine chemine dans la base du ligament large, puis remonte, flexueuse, le long du bord latéral de l'utérus.", "Elle croise l'uretère par au-dessus près du col et s'anastomose en haut avec l'artère ovarique.");
  q(1, 'uterus', false, 'def', "L'endomètre est la couche musculaire de la paroi utérine.", "La couche musculaire est le <b>myomètre</b>. L'endomètre est la muqueuse, qui desquame à chaque cycle ; le périmétrium est la séreuse.");
  q(1, 'ovaire', true, 'num', "La trompe utérine mesure environ 10 cm et l'ovaire environ 3 cm.", "La trompe va de la corne utérine à l'infundibulum, ouvert près de l'ovaire.");
  q(1, 'ovaire', false, 'perit', "La trompe utérine chemine dans le bord inférieur du ligament large.", "Elle occupe le <b>bord supérieur</b> du ligament large, dans le mésosalpinx.");
  q(1, 'vagin', true, 'def', "Le col utérin fait saillie dans le vagin, entouré d'un fornix antérieur, d'un fornix postérieur et de deux fornix latéraux.", "Le fornix postérieur est le plus profond ; il répond au cul-de-sac recto-utérin.");
  q(1, 'plancher', false, 'rap', "La fosse ischio-anale est limitée en dedans par le muscle obturateur interne.", "L'obturateur interne la limite <b>en dehors</b>. En dedans : le canal anal et le muscle élévateur de l'anus.");
  q(1, 'vaisseaux', true, 'vasc', "L'artère glutéale supérieure, branche du tronc postérieur de l'artère iliaque interne, quitte le bassin au-dessus du muscle piriforme.", "La glutéale inférieure, branche du tronc antérieur, sort sous le piriforme.");

  /* ---------------- Série 2 ---------------- */
  q(2, 'peritoine', true, 'perit', "Chez la femme, le péritoine descend plus bas en arrière de l'utérus qu'en avant.", "En arrière, le cul-de-sac recto-utérin atteint le cul-de-sac vaginal postérieur ; en avant, le cul-de-sac vésico-utérin est peu profond.");
  q(2, 'peritoine', false, 'perit', "Le mésovarium est la partie du ligament large qui entoure la trompe utérine.", "La trompe est dans le <b>mésosalpinx</b>, au bord supérieur du ligament large. Le mésovarium fixe l'ovaire à la face postérieure du ligament large.");
  q(2, 'uretere', true, 'rap', "Chez la femme, l'uretère se termine sur la face postérieure de la vessie, en avant du vagin.", "Chez l'homme, il atteint la vessie au-dessus des vésicules séminales.");
  q(2, 'uretere', false, 'clin', "La jonction pyélo-urétérale est le plus étroit des trois rétrécissements de l'uretère.", "Le plus étroit est la <b>jonction urétéro-vésicale</b>, où les calculs se bloquent le plus souvent.");
  q(2, 'vessie', false, 'def', "L'ostium urétral interne occupe l'angle supérieur du trigone vésical.", "Il en occupe l'angle <b>inférieur</b>. Les deux ostiums urétéraux forment les angles supéro-latéraux.");
  q(2, 'vessie', true, 'rap', "La face supérieure de la vessie répond, à travers le péritoine, aux anses grêles et au côlon sigmoïde.", "Chez la femme, le corps utérin vient aussi s'y coucher.");
  q(2, 'uretre', true, 'def', "Le sphincter urétral externe, strié, entoure l'urètre intermédiaire (membranacé).", "Le sphincter interne, lisse, entoure la partie préprostatique, au col vésical.");
  q(2, 'testicule', false, 'lymph', "La lymphe du testicule gagne les nœuds inguinaux superficiels.", "Elle gagne les nœuds <b>lombaires</b>, en suivant les vaisseaux testiculaires. Seule la peau du scrotum se draine vers les nœuds inguinaux superficiels.");
  q(2, 'testicule', true, 'def', "Le fascia spermatique interne dérive du fascia transversalis.", "Il se forme au niveau de l'anneau inguinal profond, ouverture du fascia transversalis.");
  q(2, 'prostate', false, 'rap', "La base de la prostate est tournée vers le périnée et son apex vers le col vésical.", "C'est l'inverse : la <b>base</b> est appliquée contre le col vésical, l'<b>apex</b> regarde le périnée (urètre intermédiaire).");
  q(2, 'prostate', true, 'vasc', "Le plexus veineux prostatique communique avec les plexus veineux vertébraux, ce qui explique les métastases vertébrales du cancer de la prostate.", "Ces plexus n'ont pas de valvules.");
  q(2, 'penis', false, 'nerf', "L'érection est commandée par le système sympathique.", "Elle est commandée par le <b>parasympathique</b> (nerfs splanchniques pelviens, S2-S4). Le sympathique commande l'émission du sperme : « Point and Shoot ».");
  q(2, 'uterus', true, 'num', "L'utérus est un organe musculaire creux d'environ 7,5 cm de long.", "Il comprend un fond, un corps, un isthme et un col.");
  q(2, 'uterus', false, 'def', "Le ligament rond de l'utérus se termine à l'anneau inguinal profond.", "Il <b>traverse</b> tout le canal inguinal et se termine dans les <b>grandes lèvres</b> (et le mont du pubis).");
  q(2, 'uterus', true, 'def', "Les ligaments utéro-sacrés relient le col utérin au sacrum et maintiennent le col en arrière.", "Avec les ligaments cardinaux, ils comptent parmi les vrais moyens de soutien du col.");
  q(2, 'ovaire', false, 'lymph', "La lymphe de l'ovaire gagne d'abord les nœuds iliaques internes.", "Elle suit les vaisseaux ovariques jusqu'aux nœuds <b>lombaires</b>, à hauteur des vaisseaux rénaux : c'est une exception au drainage pelvien.");
  q(2, 'ovaire', true, 'def', "L'ostium abdominal de la trompe est bordé de franges, dont l'une, la frange ovarique, s'attache à l'ovaire.", "Il s'ouvre dans la cavité péritonéale, ce qui permet de capter l'ovocyte.");
  q(2, 'vagin', false, 'num', "Le vagin mesure environ 4 cm de long.", "Il mesure <b>8 à 10 cm</b>. C'est l'urètre féminin qui mesure environ 4 cm.");
  q(2, 'plancher', true, 'def', "Le muscle ischio-coccygien est tendu de l'épine ischiatique au coccyx et au bord du sacrum.", "Avec le muscle élévateur de l'anus, il forme le diaphragme pelvien.");
  q(2, 'vaisseaux', false, 'nerf', "Le nerf obturateur quitte le pelvis sous le muscle piriforme pour innerver les muscles fessiers.", "Il longe la paroi latérale du pelvis et sort par le <b>canal obturateur</b> pour innerver les <b>adducteurs</b> de la cuisse.");

  /* ---------------- Série 3 ---------------- */
  q(3, 'peritoine', false, 'perit', "Chez la femme, le cul-de-sac recto-utérin s'arrête au niveau de l'isthme utérin, sans atteindre le vagin.", "Il descend jusqu'au <b>cul-de-sac vaginal postérieur</b> : c'est le cul-de-sac le plus profond et le point le plus déclive de la cavité péritonéale.");
  q(3, 'peritoine', true, 'def', "Sur une coupe sagittale médiane du pelvis masculin, on trouve d'avant en arrière la symphyse pubienne, la vessie, les vésicules séminales et le rectum.", "La prostate est sous la vessie ; le cul-de-sac recto-vésical est au-dessus des vésicules séminales.");
  q(3, 'uretere', false, 'rap', "Chez l'homme, l'uretère atteint la vessie sous les vésicules séminales, au contact de la prostate.", "Il atteint la face postérieure de la vessie <b>au-dessus</b> des vésicules séminales, juste après avoir été croisé par le conduit déférent.");
  q(3, 'uretere', true, 'nerf', "Les afférences douloureuses de l'uretère gagnent les segments médullaires T11 à L2, d'où une douleur qui irradie vers les organes génitaux externes.", "C'est la colique néphrétique d'un calcul de l'uretère.");
  q(3, 'vessie', false, 'def', "Le ligament ombilical médian est le reliquat de l'artère ombilicale.", "Il est le reliquat de l'<b>ouraque</b>. Les artères ombilicales oblitérées donnent les ligaments ombilicaux <b>médiaux</b>.");
  q(3, 'vessie', false, 'nerf', "Le sphincter urétral externe est innervé par les nerfs splanchniques pelviens.", "Muscle strié volontaire, il est innervé par le <b>nerf pudendal</b>. Les nerfs splanchniques pelviens (parasympathiques) commandent le détrusor.");
  q(3, 'uretre', true, 'def', "L'urètre prostatique reçoit les canalicules prostatiques, qui s'ouvrent dans les sinus prostatiques de part et d'autre du colliculus séminal.", "Le colliculus porte en son centre l'utricule prostatique, encadré par les orifices des conduits éjaculateurs.");
  q(3, 'testicule', true, 'vasc', "L'artère du conduit déférent naît de l'artère vésicale inférieure.", "L'artère testiculaire naît de l'aorte (L2) et l'artère crémastérique de l'épigastrique inférieure.");
  q(3, 'testicule', false, 'clin', "Une hydrocèle est une accumulation de liquide entre l'albuginée et le tissu testiculaire.", "Le liquide s'accumule entre les deux <b>feuillets de la tunique vaginale</b>. La transillumination est positive.");
  q(3, 'prostate', true, 'def', "Les vésicules séminales sécrètent un liquide riche en fructose qui représente la plus grande partie du volume du sperme.", "Environ 60 à 70 % du volume du sperme.");
  q(3, 'prostate', false, 'rap', "Les vésicules séminales sont situées en dedans des ampoules des conduits déférents.", "Elles sont <b>latérales</b> aux ampoules déférentielles ; en arrière se trouve le rectum.");
  q(3, 'penis', true, 'vasc', "Les artères profondes du pénis cheminent au centre des corps caverneux et donnent les artères hélicines.", "Elles viennent de l'artère pudendale interne, comme les artères du bulbe et les artères dorsales.");
  q(3, 'uterus', false, 'lymph', "La lymphe du fond de l'utérus se draine exclusivement vers les nœuds iliaques internes.", "Le fond se draine vers les nœuds <b>lombaires</b> et, le long du ligament rond, vers les nœuds <b>inguinaux superficiels</b>. Le col gagne les nœuds iliaques et sacraux.");
  q(3, 'uterus', true, 'clin', "Vers 36 semaines de grossesse, le fond utérin atteint le niveau du processus xiphoïde.", "Il atteint l'ombilic vers 20 semaines.");
  q(3, 'uterus', false, 'def', "L'isthme utérin sépare le col utérin du vagin.", "L'isthme sépare le <b>corps</b> du <b>col</b>. Le col comprend une portion supravaginale et une portion vaginale.");
  q(3, 'ovaire', true, 'rap', "Le nerf obturateur passe près de la fosse ovarique, d'où une possible douleur de la face médiale de la cuisse en cas d'atteinte ovarienne.", "Il longe la paroi latérale du pelvis jusqu'au canal obturateur.");
  q(3, 'ovaire', false, 'def', "L'infundibulum de la trompe utérine s'ouvre dans la cavité utérine.", "Il s'ouvre dans la <b>cavité péritonéale</b> (ostium abdominal, franges). C'est la partie utérine de la trompe qui débouche dans l'utérus.");
  q(3, 'vagin', false, 'rap', "Les glandes vestibulaires majeures (de Bartholin) s'ouvrent dans le vestibule en avant du méat urétral.", "Elles sont en position <b>postéro-latérale</b>, de part et d'autre de l'orifice vaginal. Le méat urétral est en avant de l'orifice vaginal.");
  q(3, 'plancher', true, 'def', "Le hiatus uro-génital du diaphragme pelvien livre passage à l'urètre et, chez la femme, au vagin.", "Il est situé en avant, entre les bords médiaux des muscles élévateurs de l'anus.");
  q(3, 'vaisseaux', true, 'nerf', "Le plexus sacral est situé devant le muscle piriforme.", "Il donne notamment le nerf sciatique, qui sort du bassin sous le piriforme, et le nerf pudendal.");

  /* ---------------- Série 4 ---------------- */
  q(4, 'peritoine', true, 'perit', "Le péritoine pelvien forme le toit d'un espace extrapéritonéal où se trouvent notamment la vessie, la prostate et le bas rectum.", "Ces organes sont sous-péritonéaux : la vessie n'est recouverte de péritoine que sur sa face supérieure, la prostate pas du tout.");
  q(4, 'peritoine', false, 'perit', "Chez l'homme, la face postérieure de la prostate est recouverte par le péritoine du cul-de-sac recto-vésical.", "La prostate est <b>sous-péritonéale</b> : le cul-de-sac recto-vésical s'arrête au-dessus des vésicules séminales.");
  q(4, 'uretere', false, 'rap', "Chez la femme, l'uretère gagne la vessie en passant en arrière du vagin.", "Il longe le cul-de-sac vaginal latéral puis passe <b>en avant</b> du vagin pour atteindre la face postérieure de la vessie.");
  q(4, 'uretere', true, 'clin', "Une ligature accidentelle de l'uretère lors d'une hystérectomie entraîne une dilatation des cavités rénales en amont.", "La patiente présente une douleur lombaire. L'uretère est menacé lors de la ligature de l'artère utérine, près du col.");
  q(4, 'vessie', false, 'clin', "La ponction sus-pubienne d'une vessie pleine oblige à traverser la cavité péritonéale.", "En se remplissant, la vessie <b>refoule le péritoine vers le haut</b> : on la ponctionne au-dessus du pubis sans traverser la cavité péritonéale.");
  q(4, 'vessie', true, 'rap', "Chez la femme, une vessie pleine soulève le corps utérin et redresse l'utérus antéversé.", "Le corps utérin est normalement couché sur la face supérieure de la vessie.");
  q(4, 'uretre', false, 'def', "Les glandes bulbo-urétrales s'ouvrent dans l'urètre intermédiaire, au sein de l'espace profond du périnée.", "Elles sont <b>situées</b> dans l'espace profond du périnée, mais leurs conduits s'ouvrent dans l'<b>urètre spongieux</b> proximal (bulbe).");
  q(4, 'testicule', false, 'vasc', "L'artère crémastérique est une branche de l'artère testiculaire.", "Elle naît de l'artère <b>épigastrique inférieure</b>. L'artère testiculaire vient de l'aorte, l'artère du déférent de la vésicale inférieure.");
  q(4, 'testicule', true, 'nerf', "Le réflexe crémastérien passe par la branche génitale du nerf génito-fémoral.", "Cette branche chemine dans le cordon spermatique.");
  q(4, 'prostate', true, 'rap', "Les nerfs caverneux cheminent au contact des faces postéro-latérales de la prostate.", "D'où le risque de troubles de l'érection après une prostatectomie radicale.");
  q(4, 'prostate', false, 'vasc', "La prostate est vascularisée surtout par des branches de l'artère iliaque externe.", "Ses artères (vésicale inférieure, rectale moyenne, pudendale interne) viennent de l'artère <b>iliaque interne</b>.");
  q(4, 'penis', false, 'vasc', "La veine dorsale profonde du pénis se draine dans les veines pudendales externes.", "Elle se draine dans le <b>plexus veineux prostatique</b>. C'est la veine dorsale <b>superficielle</b> qui gagne les veines pudendales externes.");
  q(4, 'uterus', true, 'def', "L'orifice externe du col utérin est arrondi chez la nullipare et prend la forme d'une fente après un accouchement.", "Il s'ouvre au fond du vagin, au centre des culs-de-sac vaginaux.");
  q(4, 'uterus', false, 'vasc', "L'artère utérine naît du tronc postérieur de l'artère iliaque interne.", "Elle naît du tronc <b>antérieur</b>, viscéral. Le tronc postérieur est pariétal (ilio-lombaire, sacrales latérales, glutéale supérieure).");
  q(4, 'uterus', true, 'def', "Le ligament rond contribue au maintien de l'antéversion de l'utérus, mais son rôle de soutien reste mineur.", "Il va de la corne utérine aux grandes lèvres en traversant le canal inguinal.");
  q(4, 'ovaire', false, 'vasc', "Le ligament suspenseur de l'ovaire contient l'artère utérine.", "Il contient les <b>vaisseaux ovariques</b>. L'artère utérine chemine dans la base du ligament large.");
  q(4, 'ovaire', true, 'clin', "Lors d'une hystérosalpingographie, le passage du produit de contraste dans la cavité péritonéale montre que les trompes sont perméables.", "L'ostium abdominal de la trompe s'ouvre dans la cavité péritonéale.");
  q(4, 'vagin', true, 'def', "La glande vestibulaire majeure (de Bartholin) est l'homologue féminin de la glande bulbo-urétrale.", "Elle est en position postéro-latérale dans le vestibule ; son abcès gonfle la partie postérieure de la grande lèvre.");
  q(4, 'plancher', false, 'def', "Le canal pudendal (d'Alcock) est creusé dans l'épaisseur du muscle élévateur de l'anus.", "C'est un <b>dédoublement du fascia obturateur</b>, sur la paroi latérale de la fosse ischio-anale. Il contient les vaisseaux pudendaux internes et le nerf pudendal.");
  q(4, 'vaisseaux', false, 'nerf', "Le nerf sciatique quitte le bassin au-dessus du muscle piriforme.", "Il sort <b>sous</b> le piriforme. Au-dessus passent les vaisseaux et le nerf glutéaux supérieurs.");

  /* ---------------- Série 5 ---------------- */
  q(5, 'peritoine', true, 'def', "L'ouverture supérieure du bassin masculin est étroite et en forme de cœur.", "Chez la femme, elle est large et ovale, adaptée à l'accouchement.");
  q(5, 'peritoine', false, 'perit', "L'espace situé entre le péritoine pariétal et la paroi abdominale antérieure, en avant de la vessie, est un espace rétropéritonéal.", "C'est un espace <b>extrapéritonéal</b> (prépéritonéal, rétro-pubien). Le terme rétropéritonéal concerne la paroi postérieure.");
  q(5, 'uretere', false, 'rap', "Sur la paroi latérale du pelvis, l'uretère passe en dehors des vaisseaux et du nerf obturateurs.", "Il passe <b>en dedans</b> (médialement) des vaisseaux et du nerf obturateurs.");
  q(5, 'uretere', true, 'cross', "Le croisement des vaisseaux iliaques par l'uretère correspond à son deuxième rétrécissement.", "Le premier est la jonction pyélo-urétérale, le troisième (le plus étroit) la jonction urétéro-vésicale.");
  q(5, 'vessie', true, 'num', "Le besoin d'uriner apparaît habituellement vers 150 à 300 ml de remplissage vésical.", "La capacité physiologique de la vessie est d'environ 300 à 500 ml.");
  q(5, 'vessie', false, 'vasc', "Chez l'homme, l'artère vaginale remplace l'artère vésicale inférieure.", "C'est l'inverse : chez la <b>femme</b>, l'artère vaginale remplace la vésicale inférieure.");
  q(5, 'uretre', false, 'clin', "Après une rupture de l'urètre bulbaire, l'urine infiltrée diffuse vers la face médiale des cuisses.", "Elle diffuse sous le fascia superficiel du périnée vers le scrotum, le pénis et la paroi abdominale, <b>jamais vers les cuisses</b> : le fascia est fixé aux branches ischio-pubiennes et au fascia lata.");
  q(5, 'testicule', true, 'nerf', "L'innervation du testicule dépend du segment T10, d'où une douleur testiculaire parfois ressentie autour de l'ombilic.", "Le testicule se forme sur la paroi abdominale postérieure avant de descendre dans le scrotum.");
  q(5, 'testicule', false, 'def', "La tunique vaginale du testicule dérive du fascia transversalis.", "Elle dérive du <b>péritoine</b> (processus vaginal). Le fascia transversalis donne le fascia spermatique interne.");
  q(5, 'prostate', true, 'rap', "En avant, la prostate répond à la symphyse pubienne, dont la séparent l'espace rétro-pubien et le plexus veineux prostatique.", "Les ligaments pubo-prostatiques la fixent aussi au pubis.");
  q(5, 'prostate', false, 'def', "La zone centrale de la prostate entoure l'urètre et est le siège de l'hypertrophie bénigne.", "C'est la zone <b>de transition</b> qui entoure l'urètre et donne l'hypertrophie bénigne. La zone centrale entoure les conduits éjaculateurs.");
  q(5, 'penis', true, 'def', "Les piliers du pénis sont fixés aux branches ischio-pubiennes et recouverts par les muscles ischio-caverneux.", "Le bulbe, médian, est recouvert par le muscle bulbo-spongieux.");
  q(5, 'uterus', false, 'def', "À l'état normal, l'utérus est en rétroversion, couché sur le rectum.", "Il est normalement en <b>antéversion et antéflexion</b>, couché sur la vessie.");
  q(5, 'uterus', true, 'vasc', "Les veines de l'utérus forment un plexus utérin drainé vers les veines iliaques internes.", "Comme les autres plexus pelviens, il n'a pas de valvules.");
  q(5, 'uterus', true, 'clin', "La césarienne se fait habituellement par une incision du segment inférieur de l'utérus, au niveau de l'isthme.", "Le segment inférieur se forme à partir de l'isthme pendant la grossesse.");
  q(5, 'ovaire', true, 'vasc', "La veine ovarique droite se draine dans la veine cave inférieure.", "La gauche se draine dans la veine rénale gauche.");
  q(5, 'ovaire', false, 'rap', "L'ovaire est logé dans une fosse de la paroi postérieure du pelvis, contre le sacrum.", "La fosse ovarique est sur la paroi <b>latérale</b> du pelvis, entre les vaisseaux iliaques externes en avant et l'uretère en arrière.");
  q(5, 'vagin', true, 'def', "Les bulbes du vestibule sont les homologues féminins du bulbe du pénis.", "Le clitoris est l'homologue des corps caverneux, les grandes lèvres celui du scrotum.");
  q(5, 'plancher', true, 'def', "L'espace profond du périnée contient le sphincter urétral externe, le muscle transverse profond et les glandes bulbo-urétrales.", "L'espace superficiel contient les muscles bulbo-spongieux, ischio-caverneux et transverses superficiels.");
  q(5, 'vaisseaux', false, 'vasc', "L'artère rectale supérieure est une branche du tronc antérieur de l'artère iliaque interne.", "Elle vient de l'<b>artère mésentérique inférieure</b>. C'est la rectale <b>moyenne</b> qui naît de l'iliaque interne.");

  /* Mélange fixe (graine par série) : l'ordre ne suit ni les chapitres ni l'alternance vrai / faux. */
  const out = [];
  Object.keys(S).forEach(k => {
    const arr = S[k], n = +k;
    let seed = 7919 * n + 17;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
    arr.forEach((x, i) => out.push({ id: 'isp' + n + String(i + 1).padStart(2, '0'), ch: x.ch, a: x.a, trap: x.trap, s: x.s, exp: x.exp,
      src: SRC[x.ch], serie: n, scope: 'interro' }));
  });

  ANAT.register('urogenital', { vf: out });
})();
