/* Entraînement (niveau examen) · Pelvis, lot 1 : cavité pelvienne et péritoine, uretère pelvien, vessie, urètre, testicule et voies spermatiques. */
(function () {
  const DP = t => `Diaporama Pelvis : ${t}`;
  const out = []; let n = 0;
  const add = (ch, src) => (a, trap, s, exp) => out.push({ id: 'xvu1' + String(++n).padStart(3, '0'), ch, a, trap, s, src,
    exp: `<p><b>${a ? 'Vrai' : 'Faux'}.</b> ${exp}</p>` });

  /* ---------------- Cavité pelvienne et péritoine pelvien (23) ---------------- */
  let v = add('peritoine', DP('cavité pelvienne, péritoine pelvien'));
  v(true, 'def', "Le détroit supérieur passe par le promontoire, les lignes arquées des ilions, les pectens des pubis et le bord supérieur de la symphyse ; il sépare grand et petit bassin.", "La cavité pelvienne proprement dite correspond au petit bassin.");
  v(false, 'def', "Le détroit supérieur passe par le coccyx, les tubérosités ischiatiques et le bord inférieur de la symphyse.", "Ce sont les repères du détroit inférieur.");
  v(true, 'def', "Le bassin féminin a une ouverture supérieure plus large et ovale, une cavité moins profonde et un angle sous-pubien plus ouvert que le bassin masculin.", "Adaptations à l'accouchement.");
  v(false, 'def', "Le bassin masculin a un angle sous-pubien plus ouvert et une cavité moins profonde que le bassin féminin.", "C'est le bassin féminin qui a ces caractéristiques.");
  v(true, 'perit', "Chez la femme, le péritoine forme en avant le cul-de-sac vésico-utérin et en arrière le cul-de-sac recto-utérin, ce dernier descendant jusqu'au cul-de-sac vaginal postérieur.", "Le Douglas est accessible par le cul-de-sac vaginal postérieur.");
  v(false, 'perit', "Chez la femme, le cul-de-sac vésico-utérin est plus profond que le cul-de-sac recto-utérin et constitue le point le plus déclive de la cavité péritonéale.", "C'est le cul-de-sac recto-utérin (Douglas) qui est le plus profond et le plus déclive.");
  v(true, 'perit', "Chez l'homme, le péritoine recouvre la face supérieure de la vessie, le sommet des vésicules séminales et forme le cul-de-sac recto-vésical.", "C'est le point le plus déclive de la cavité péritonéale masculine.");
  v(false, 'perit', "Chez l'homme, le péritoine descend entre la prostate et le rectum jusqu'au périnée.", "Il s'arrête au cul-de-sac recto-vésical, au-dessus de la prostate ; prostate et rectum sont séparés par le fascia recto-prostatique.");
  v(true, 'perit', "Le ligament large comprend le mésomètre, le mésosalpinx autour de la trompe et le mésovarium qui fixe l'ovaire à sa face postérieure.", "Sa base contient l'artère utérine.");
  v(false, 'perit', "Le ligament large est un ligament fibreux épais, principal moyen de soutien de l'utérus.", "C'est un repli péritonéal peu résistant ; le soutien est assuré surtout par le diaphragme pelvien et les ligaments du col.");
  v(true, 'def', "L'espace rétro-pubien (de Retzius), extrapéritonéal, entre symphyse et vessie, permet d'aborder la vessie et la prostate sans ouvrir le péritoine.", "Il contient du tissu graisseux et des veines.");
  v(false, 'def', "L'espace rétro-pubien de Retzius fait partie de la cavité péritonéale.", "Il est extrapéritonéal.");
  v(true, 'def', "La paroi latérale du petit bassin est tapissée par le muscle obturateur interne et la paroi postérieure par le sacrum et le muscle piriforme.", "Le plancher est formé par le diaphragme pelvien.");
  v(false, 'def', "Le muscle obturateur externe tapisse la paroi latérale du petit bassin, à l'intérieur de la cavité pelvienne.", "C'est l'obturateur interne ; l'externe est à l'extérieur du bassin.");
  v(true, 'clin', "Le toucher vaginal ou rectal explore le cul-de-sac recto-utérin ; une douleur vive à ce niveau évoque un épanchement ou une collection pelvienne.", "Exemple : grossesse extra-utérine rompue.");
  v(false, 'clin', "La culdocentèse consiste à ponctionner le cul-de-sac recto-utérin à travers la paroi abdominale antérieure.", "Elle se fait à travers le cul-de-sac vaginal postérieur.");
  v(true, 'perit', "Chez la femme, la cavité péritonéale communique avec l'extérieur par les trompes, l'utérus et le vagin, alors qu'elle est close chez l'homme.", "Voie d'ascension des infections génitales.");
  v(false, 'num', "Le promontoire correspond au bord antérieur de la cinquième vertèbre lombaire.", "Il correspond au bord antérieur de S1.");
  v(true, 'def', "Le fascia pelvien comporte un feuillet pariétal, qui tapisse les muscles des parois, et un feuillet viscéral, qui entoure les organes pelviens.", "Il est sous-péritonéal.");
  v(false, 'perit', "La vessie, l'utérus et le rectum sont trois organes entièrement intrapéritonéaux.", "La vessie est sous-péritonéale (face supérieure seule péritonisée), le rectum inférieur aussi ; l'utérus est recouvert sur son fond et son corps.");
  v(true, 'perit', "Les fosses para-rectales et para-vésicales sont des dépressions péritonéales situées de part et d'autre du rectum et de la vessie.", "Elles se remplissent avec la distension des organes.");
  v(false, 'def', "Le grand bassin, au-dessus du détroit supérieur, appartient à la cavité pelvienne et contient normalement la vessie vide.", "Le grand bassin appartient à la cavité abdominale ; la vessie vide est dans le petit bassin.");
  v(true, 'clin', "Une grossesse extra-utérine rompue entraîne un hémopéritoine qui se collecte dans le cul-de-sac recto-utérin.", "Le toucher vaginal y est très douloureux.");

  /* ---------------- Uretère pelvien (20) ---------------- */
  v = add('uretere', DP('uretère pelvien'));
  v(true, 'cross', "L'uretère entre dans le pelvis en croisant en avant la bifurcation de l'artère iliaque commune ou l'origine de l'iliaque externe.", "C'est le deuxième rétrécissement de l'uretère.");
  v(false, 'cross', "L'uretère entre dans le pelvis en passant en arrière des vaisseaux iliaques communs.", "Il les croise en avant.");
  v(true, 'cross', "Chez la femme, l'uretère passe sous l'artère utérine à 1,5 à 2 cm du col, près du cul-de-sac vaginal latéral.", "Risque majeur de ligature lors d'une hystérectomie.");
  v(false, 'cross', "Chez la femme, l'uretère passe au-dessus de l'artère utérine, au contact du fond utérin.", "Il passe sous l'artère, près du col.");
  v(true, 'cross', "Chez l'homme, le conduit déférent croise l'uretère en passant au-dessus et en avant de lui, juste avant que l'uretère n'atteigne la vessie.", "L'uretère atteint ensuite la vessie au-dessus des vésicules séminales.");
  v(false, 'cross', "Chez l'homme, l'uretère croise le conduit déférent par au-dessus.", "C'est le déférent qui passe au-dessus (en avant) de l'uretère.");
  v(true, 'rap', "Chez la femme, l'uretère pelvien longe en arrière la fosse ovarique, puis passe sous la base du ligament large.", "L'ovaire est en avant de lui.");
  v(false, 'rap', "L'uretère pelvien descend en arrière de l'artère iliaque interne, contre le sacrum.", "Il descend en avant de l'artère iliaque interne, sur la paroi latérale.");
  v(true, 'def', "Le trajet intramural oblique de l'uretère dans la paroi vésicale forme un mécanisme anti-reflux lors du remplissage de la vessie.", "Un trajet trop court favorise le reflux vésico-urétéral.");
  v(false, 'def', "L'uretère s'abouche dans la vessie au niveau de son apex, ce qui empêche le reflux.", "Il s'abouche aux angles supéro-latéraux du trigone, au fond de la vessie.");
  v(true, 'clin', "Un calcul bloqué à la jonction urétéro-vésicale donne une douleur irradiant vers les organes génitaux externes et peut s'accompagner de signes vésicaux.", "C'est le rétrécissement le plus étroit.");
  v(false, 'vasc', "L'uretère pelvien est vascularisé exclusivement par l'artère rénale.", "L'artère rénale vascularise l'uretère proximal ; l'uretère pelvien reçoit des branches de l'iliaque interne (vésicales, utérines).");
  v(true, 'rap', "Sur la paroi latérale du pelvis, l'uretère est médial aux vaisseaux et au nerf obturateurs.", "Il les croise en descendant.");
  v(false, 'rap', "L'uretère pelvien est intrapéritonéal et suspendu par un méso, ce qui le rend très mobile.", "Il est sous-péritonéal, accolé à la paroi latérale.");
  v(true, 'nerf', "Les afférences douloureuses de l'uretère suivent les nerfs sympathiques vers les segments T11 à L2.", "D'où la topographie de la colique néphrétique.");
  v(false, 'lr', "L'uretère droit et l'uretère gauche croisent tous deux les vaisseaux iliaques externes exactement au même niveau, à l'origine de l'iliaque interne gauche.", "Chacun croise ses propres vaisseaux iliaques, souvent la bifurcation iliaque commune à gauche et l'origine de l'iliaque externe à droite.");
  v(true, 'clin', "Un reflux vésico-urétéral, lié à un trajet intramural trop court, favorise les pyélonéphrites chez l'enfant.", "Il peut être opéré (réimplantation).");
  v(false, 'num', "L'uretère mesure environ 50 cm, dont la plus grande partie est pelvienne.", "Il mesure environ 25 cm, environ moitié abdominale, moitié pelvienne.");
  v(true, 'lymph', "La lymphe de l'uretère pelvien rejoint les nœuds iliaques communs, externes et internes selon le niveau.", "Celle de l'uretère abdominal rejoint les nœuds lombaires.");
  v(false, 'rap', "Chez l'homme, l'uretère pelvien passe en arrière du rectum avant de rejoindre la vessie.", "Il reste latéral puis antérieur au rectum ; il rejoint la face postérieure de la vessie au-dessus des vésicules séminales.");

  /* ---------------- Vessie (17) ---------------- */
  v = add('vessie', DP('vessie'));
  v(true, 'rap', "Vide, la vessie est contenue dans le petit bassin derrière la symphyse ; pleine, elle s'élève dans l'abdomen en refoulant le péritoine, ce qui permet une ponction sus-pubienne extrapéritonéale.", "C'est la cystostomie sus-pubienne.");
  v(false, 'rap', "Pleine, la vessie descend dans le périnée et devient palpable au toucher rectal uniquement.", "Pleine, elle monte au-dessus du pubis et devient palpable dans l'hypogastre (globe vésical).");
  v(true, 'def', "Le trigone vésical, à muqueuse lisse et adhérente, est limité par les deux ostiums urétéraux et l'ostium urétral interne.", "Le reste de la muqueuse forme des plis quand la vessie est vide.");
  v(false, 'def', "Le trigone vésical est limité par les deux ostiums urétéraux et l'ouraque.", "Le troisième angle est l'ostium urétral interne ; l'ouraque (ligament ombilical médian) est à l'apex.");
  v(true, 'def', "L'apex de la vessie est relié à l'ombilic par le ligament ombilical médian, reliquat de l'ouraque, alors que les ligaments ombilicaux médiaux sont les reliquats des artères ombilicales.", "Les trois ligaments soulèvent le péritoine pariétal antérieur.");
  v(false, 'def', "Les ligaments ombilicaux médiaux sont les reliquats de l'ouraque et le ligament ombilical médian celui de la veine ombilicale.", "L'ouraque donne le ligament ombilical médian ; les médiaux viennent des artères ombilicales ; la veine ombilicale donne le ligament rond du foie.");
  v(true, 'rap', "Chez l'homme, la face postérieure de la vessie répond aux vésicules séminales, aux ampoules des conduits déférents et, par le cul-de-sac recto-vésical, au rectum ; son col repose sur la prostate.", "Les uretères y arrivent au-dessus des vésicules.");
  v(false, 'rap', "Chez la femme, la vessie repose en arrière sur le rectum, sans interposition d'aucun organe.", "Chez la femme, l'utérus et le vagin s'interposent entre vessie et rectum.");
  v(true, 'vasc', "La vessie est vascularisée par les artères vésicales supérieures, issues de la partie perméable de l'artère ombilicale, et par l'artère vésicale inférieure chez l'homme ou l'artère vaginale chez la femme.", "Toutes dépendent de l'iliaque interne.");
  v(false, 'vasc', "Les artères vésicales sont des branches de l'artère iliaque externe.", "Elles dépendent de l'artère iliaque interne.");
  v(true, 'nerf', "Le parasympathique (S2-S4) contracte le détrusor et relâche le sphincter interne lors de la miction, alors que le sympathique favorise la continence.", "Le sphincter externe strié dépend du nerf pudendal.");
  v(false, 'nerf', "La contraction du détrusor lors de la miction est commandée par le système sympathique issu de T11-L2.", "Elle est commandée par le parasympathique (nerfs splanchniques pelviens S2-S4).");
  v(true, 'clin', "La rupture d'une vessie pleine au niveau de son dôme est intrapéritonéale, alors qu'une rupture du col associée à une fracture du bassin est souvent extrapéritonéale.", "L'urine diffuse alors dans l'espace rétro-pubien.");
  v(false, 'lymph', "La lymphe de la vessie gagne principalement les nœuds inguinaux superficiels.", "Elle gagne surtout les nœuds iliaques externes et internes.");
  v(true, 'def', "Les ligaments pubo-prostatiques chez l'homme et pubo-vésicaux chez la femme fixent le col de la vessie à la face postérieure du pubis.", "Le col est la partie la plus fixe de la vessie.");
  v(false, 'num', "La capacité physiologique de la vessie dépasse habituellement 3 litres.", "Elle est d'environ 300 à 500 ml.");
  v(true, 'clin', "Une hypertrophie prostatique peut provoquer une rétention d'urine avec globe vésical palpable au-dessus du pubis.", "L'obstacle siège sur l'urètre prostatique.");

  /* ---------------- Urètre (20) ---------------- */
  v = add('uretre', DP('urètre'));
  v(true, 'def', "L'urètre masculin comprend une partie prostatique, une partie intermédiaire qui traverse le périnée profond, et une partie spongieuse, la plus longue, dans le corps spongieux.", "Il mesure 18 à 20 cm.");
  v(false, 'def', "L'urètre intermédiaire est la partie la plus large et la plus dilatable de l'urètre masculin.", "C'est la partie la plus étroite et la moins dilatable ; l'urètre prostatique est la plus large.");
  v(true, 'def', "Sur la paroi postérieure de l'urètre prostatique, le colliculus séminal porte l'utricule prostatique et, de part et d'autre, les orifices des conduits éjaculateurs.", "Les canalicules prostatiques s'ouvrent dans les sinus voisins.");
  v(false, 'def', "Les conduits éjaculateurs s'ouvrent dans l'urètre spongieux, au niveau de la fosse naviculaire.", "Ils s'ouvrent dans l'urètre prostatique, sur le colliculus séminal.");
  v(true, 'def', "Les glandes bulbo-urétrales, situées dans le périnée profond près de l'urètre intermédiaire, déversent leur sécrétion dans la partie proximale de l'urètre spongieux.", "Ce sont les glandes de Cowper.");
  v(false, 'def', "Les glandes bulbo-urétrales s'ouvrent dans l'urètre prostatique, sur le colliculus séminal.", "Elles s'ouvrent dans l'urètre spongieux proximal.");
  v(true, 'clin', "L'urètre intermédiaire, fixé entre la prostate et la membrane du périnée, est exposé à la rupture lors des fractures du bassin.", "D'où l'interdiction de sonder à l'aveugle en cas de sang au méat après un traumatisme du bassin.");
  v(false, 'clin', "Lors d'une rupture de l'urètre bulbaire, l'urine infiltre la cuisse car le fascia superficiel du périnée se continue avec le fascia lata.", "L'urine diffuse vers le scrotum, le pénis et la paroi abdominale ; le fascia de Colles est fixé en arrière et latéralement, ce qui protège la cuisse.");
  v(true, 'def', "L'urètre masculin présente une courbure sous-pubienne fixe et une courbure pré-pubienne mobile, qui s'efface quand on relève le pénis.", "Base de la technique du sondage.");
  v(false, 'def', "La courbure sous-pubienne de l'urètre masculin s'efface lorsqu'on relève le pénis.", "C'est la courbure pré-pubienne qui s'efface ; la sous-pubienne est fixe.");
  v(true, 'rap', "L'urètre féminin, long d'environ 4 cm, repose sur la paroi antérieure du vagin et s'ouvre dans le vestibule entre le clitoris et l'orifice vaginal.", "Les glandes para-urétrales s'ouvrent près du méat.");
  v(false, 'rap', "L'urètre féminin s'ouvre dans le vagin, sur sa paroi antérieure.", "Il s'ouvre dans le vestibule, en avant de l'orifice vaginal.");
  v(true, 'clin', "La brièveté de l'urètre féminin et la proximité du méat avec la région anale expliquent la fréquence des infections urinaires basses chez la femme.", "Les germes atteignent facilement la vessie.");
  v(false, 'def', "Les glandes para-urétrales de la femme sont homologues des glandes bulbo-urétrales de l'homme.", "Elles sont homologues de la prostate ; les glandes de Bartholin sont homologues des bulbo-urétrales.");
  v(true, 'def', "Le sphincter urétral externe, strié et volontaire, siège dans l'espace profond du périnée et est innervé par le nerf pudendal.", "Le sphincter interne du col vésical est lisse.");
  v(false, 'def', "Le sphincter urétral externe est un muscle lisse du col vésical innervé par le sympathique.", "C'est un muscle strié du périnée profond (nerf pudendal) ; le sphincter interne est lisse.");
  v(true, 'def', "La fosse naviculaire est une dilatation de l'urètre spongieux dans le gland, juste avant le méat urétral externe, qui est la partie la plus étroite de l'urètre spongieux.", "Le méat est un site de blocage des calculs.");
  v(false, 'lymph', "La lymphe de l'urètre prostatique gagne les nœuds inguinaux superficiels.", "Elle gagne les nœuds iliaques internes ; l'urètre spongieux se draine vers les nœuds inguinaux profonds.");
  v(true, 'def', "L'utricule prostatique est un petit cul-de-sac embryonnaire, homologue de l'utérus et du vagin.", "Il est situé sur le colliculus séminal.");
  v(false, 'def', "L'urètre prostatique commence à l'apex de la prostate et se termine à sa base.", "Il commence à la base (col vésical) et se termine à l'apex.");

  /* ---------------- Testicule, épididyme, déférent, cordon (20) ---------------- */
  v = add('testicule', DP('testicule, voies spermatiques'));
  v(true, 'vasc', "L'artère testiculaire naît de l'aorte vers L2, alors que la veine testiculaire droite rejoint la VCI et la gauche la veine rénale gauche.", "D'où la fréquence des varicocèles gauches.");
  v(false, 'vasc', "La veine testiculaire gauche se jette dans la VCI et la droite dans la veine rénale droite.", "Gauche → veine rénale gauche ; droite → VCI.");
  v(true, 'lymph', "La lymphe du testicule gagne les nœuds lombaires (latéro-aortiques), alors que celle du scrotum gagne les nœuds inguinaux superficiels.", "Un cancer du testicule métastase d'abord vers les nœuds lombaires.");
  v(false, 'lymph', "Un cancer du testicule s'étend d'abord aux nœuds inguinaux superficiels, comme les lésions de la peau du scrotum.", "Il s'étend d'abord aux nœuds lombaires, le long des vaisseaux testiculaires.");
  v(true, 'def', "Les spermatozoïdes passent des tubes séminifères au rete testis, aux conduits efférents, à la tête puis au corps et à la queue de l'épididyme, avant le conduit déférent.", "La maturation se fait dans l'épididyme.");
  v(false, 'def', "La tête de l'épididyme se continue directement par le conduit déférent, au pôle supérieur du testicule.", "C'est la queue de l'épididyme, au pôle inférieur, qui se continue par le déférent.");
  v(true, 'def', "Les enveloppes du testicule comprennent, de dehors en dedans, la peau, le dartos, le fascia spermatique externe, le crémaster, le fascia spermatique interne et la tunique vaginale.", "Les fascias et le crémaster dérivent des couches de la paroi abdominale.");
  v(false, 'def', "Le fascia spermatique interne dérive de l'aponévrose du muscle oblique externe.", "Il dérive du fascia transversalis ; le fascia spermatique externe dérive de l'oblique externe.");
  v(true, 'rap', "Après l'anneau inguinal profond, le conduit déférent contourne en dehors les vaisseaux épigastriques inférieurs, croise les vaisseaux iliaques externes puis l'uretère, et forme son ampoule derrière la vessie.", "Il s'unit au conduit de la vésicule séminale pour former le conduit éjaculateur.");
  v(false, 'rap', "Le conduit déférent quitte le canal inguinal par l'anneau superficiel pour rejoindre directement la prostate en passant sous le pubis.", "Il quitte le canal par l'anneau profond, descend sur la paroi latérale du pelvis et gagne la face postérieure de la vessie.");
  v(true, 'def', "Le cordon spermatique contient le conduit déférent, les artères testiculaire, du conduit déférent et crémastérique, le plexus pampiniforme, des lymphatiques et la branche génitale du nerf génito-fémoral.", "Il est enveloppé par les trois couches spermatiques.");
  v(false, 'def', "Le nerf ilio-inguinal chemine à l'intérieur du fascia spermatique interne, au contact du conduit déférent.", "Il accompagne le cordon dans le canal inguinal mais en dehors de ses enveloppes.");
  v(true, 'clin', "La torsion du cordon spermatique interrompt la vascularisation du testicule et impose une détorsion chirurgicale en quelques heures.", "Douleur scrotale brutale chez l'adolescent.");
  v(false, 'clin', "Une hydrocèle correspond à une dilatation variqueuse du plexus pampiniforme, plus fréquente à gauche.", "C'est la définition de la varicocèle ; l'hydrocèle est un épanchement dans la tunique vaginale.");
  v(true, 'nerf', "La douleur testiculaire peut être ressentie dans la région péri-ombilicale car le testicule est innervé par le segment T10, d'où il migre pendant le développement.", "Plexus testiculaire autour de l'artère testiculaire.");
  v(false, 'nerf', "Le réflexe crémastérien dépend du nerf ilio-hypogastrique.", "Il dépend de la branche génitale du nerf génito-fémoral (L1-L2).");
  v(true, 'def', "La descente du testicule de la paroi abdominale postérieure vers le scrotum se fait par le canal inguinal, guidée par le gubernaculum, et s'accompagne du processus vaginal.", "Un défaut de descente est une cryptorchidie.");
  v(false, 'def', "La tunique vaginale est une enveloppe fibreuse épaisse qui entoure directement les lobules testiculaires.", "C'est l'albuginée ; la tunique vaginale est une séreuse à deux feuillets, reliquat du processus vaginal.");
  v(true, 'vasc', "Le plexus pampiniforme refroidit le sang de l'artère testiculaire par échange de chaleur, ce qui maintient le testicule quelques degrés sous la température du corps.", "Condition nécessaire à la spermatogenèse.");
  v(false, 'vasc', "L'artère du conduit déférent naît de l'aorte et l'artère testiculaire de la vésicale inférieure.", "C'est l'inverse : testiculaire de l'aorte, déférentielle de la vésicale inférieure.");

  ANAT.register('urogenital', { vf: out });
})();
