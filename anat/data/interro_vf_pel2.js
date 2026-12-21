/* Prépa interro · Appareil urogénital (pelvis) : V/F de niveau interro (lot 2 : testicule, prostate, pénis et scrotum, utérus). */
(function () {
  const DP = t => `Diaporama Pelvis : ${t}`;
  const out = []; let n = 0;
  const add = (ch, src) => (a, trap, s, exp) => out.push({ id: 'ivu2' + String(++n).padStart(3, '0'), ch, a, trap, s, src, scope: 'interro',
    exp: `<p><b>${a ? 'Vrai' : 'Faux'}.</b> ${exp}</p>` });

  /* ---------------- Testicule, épididyme, conduit déférent, cordon ---------------- */
  let v = add('testicule', DP('testicule, voies spermatiques'));
  v(true, 'def', "Le testicule est recouvert par la tunique vaginale, reliquat du processus vaginal du péritoine.", "Elle a un feuillet pariétal et un feuillet viscéral ; un épanchement entre eux est une hydrocèle.");
  v(true, 'def', "L'albuginée est l'enveloppe fibreuse épaisse du testicule.", "Elle envoie des cloisons qui délimitent les lobules testiculaires.");
  v(true, 'def', "Les spermatozoïdes passent des tubes séminifères au rete testis, puis aux conduits efférents et à l'épididyme.", "L'épididyme se continue par le conduit déférent.");
  v(true, 'def', "L'épididyme comprend une tête, un corps et une queue.", "La tête est au pôle supérieur du testicule, la queue se continue par le conduit déférent.");
  v(true, 'lr', "Le testicule gauche descend habituellement plus bas que le droit.", "C'est une asymétrie classique.");
  v(true, 'vasc', "L'artère testiculaire naît de l'aorte abdominale, vers L2.", "Elle descend sur le psoas et rejoint le cordon spermatique par l'anneau inguinal profond.");
  v(false, 'vasc', "L'artère testiculaire est une branche de l'artère iliaque interne.", "Elle naît de l'aorte abdominale, sous les artères rénales.");
  v(true, 'vasc', "L'artère du conduit déférent naît le plus souvent de l'artère vésicale inférieure.", "Elle s'anastomose avec l'artère testiculaire.");
  v(true, 'vasc', "Le plexus pampiniforme participe à la thermorégulation du testicule.", "Il refroidit le sang artériel par échange de chaleur.");
  v(true, 'lr', "La veine testiculaire gauche se jette dans la veine rénale gauche, la droite dans la VCI.", "D'où la plus grande fréquence des varicocèles à gauche.");
  v(false, 'lymph', "La lymphe du testicule se draine vers les nœuds inguinaux superficiels.", "Elle suit les vaisseaux testiculaires vers les nœuds lombaires (latéro-aortiques) ; c'est la peau du scrotum qui se draine vers les nœuds inguinaux.");
  v(true, 'def', "Le testicule descend de la paroi abdominale postérieure vers le scrotum en passant par le canal inguinal.", "Il est guidé par le gubernaculum.");
  v(true, 'clin', "La cryptorchidie est l'absence de descente d'un testicule dans le scrotum.", "Le testicule peut rester dans l'abdomen ou le canal inguinal.");
  v(true, 'clin', "La torsion du cordon spermatique est une urgence chirurgicale.", "Elle interrompt la vascularisation du testicule ; il faut détordre en quelques heures.");
  v(true, 'num', "Le conduit déférent mesure environ 45 cm.", "Il va de la queue de l'épididyme au conduit éjaculateur.");
  v(true, 'def', "Le conduit déférent est palpable dans le cordon spermatique comme un cordon dur.", "C'est ce qu'on sectionne lors d'une vasectomie.");
  v(true, 'rap', "Après l'anneau inguinal profond, le conduit déférent contourne en dehors les vaisseaux épigastriques inférieurs.", "Il descend ensuite dans le pelvis le long de la paroi latérale.");
  v(true, 'def', "La partie terminale dilatée du conduit déférent, derrière la vessie, est l'ampoule.", "Elle est médiale à la vésicule séminale.");
  v(true, 'def', "Le conduit déférent et le conduit de la vésicule séminale s'unissent pour former le conduit éjaculateur.", "Le conduit éjaculateur traverse la prostate.");
  v(false, 'def', "Le conduit éjaculateur s'ouvre dans la vessie.", "Il s'ouvre dans l'urètre prostatique, sur le colliculus séminal.");
  v(true, 'nerf', "La douleur testiculaire peut être ressentie dans la région péri-ombilicale.", "Le testicule est innervé par le segment T10, d'où il provient embryologiquement.");
  v(true, 'def', "La spermatogenèse nécessite une température inférieure de quelques degrés à celle du corps.", "D'où la position extra-abdominale du testicule.");
  v(true, 'def', "Le muscle crémaster élève le testicule.", "Il est innervé par la branche génitale du nerf génito-fémoral (réflexe crémastérien).");
  v(false, 'def', "Le cordon spermatique contient l'artère fémorale.", "Il contient le conduit déférent, les artères testiculaire, déférentielle et crémastérique, le plexus pampiniforme, des lymphatiques et des nerfs.");
  v(true, 'clin', "Une hydrocèle se traduit par une masse scrotale transilluminable.", "Elle contient du liquide clair dans la tunique vaginale.");
  v(true, 'def', "La vasectomie ne supprime pas l'éjaculation.", "L'essentiel du volume du sperme vient des vésicules séminales et de la prostate.");

  /* ---------------- Prostate et vésicules séminales ---------------- */
  v = add('prostate', DP('prostate, vésicules séminales'));
  v(true, 'rap', "La prostate est située sous la vessie, autour de l'urètre prostatique.", "Sa base est contre le col vésical, son apex repose sur le périnée.");
  v(true, 'num', "La prostate normale pèse environ 20 g, la taille d'une châtaigne.", "Elle augmente de volume avec l'âge.");
  v(true, 'rap', "La face postérieure de la prostate est palpable au toucher rectal.", "Elle est séparée du rectum par le fascia recto-prostatique (de Denonvilliers).");
  v(false, 'rap', "La prostate est située en avant de la symphyse pubienne.", "Elle est en arrière de la symphyse, dont la sépare l'espace rétro-pubien.");
  v(true, 'def', "La zone périphérique de la prostate est le siège de la majorité des cancers prostatiques.", "Elle est postérieure, donc accessible au toucher rectal.");
  v(true, 'def', "L'hypertrophie bénigne de la prostate se développe surtout dans la zone de transition, autour de l'urètre.", "Elle comprime l'urètre et gêne la miction.");
  v(false, 'clin', "L'hypertrophie bénigne de la prostate commence dans la zone périphérique et ne gêne pas la miction.", "Elle naît surtout dans la zone de transition, péri-urétrale, et gêne la miction.");
  v(true, 'clin', "Un lobe médian hypertrophié peut faire saillie dans la vessie sous le col.", "Il gêne l'écoulement de l'urine.");
  v(true, 'def', "Les sécrétions prostatiques s'écoulent dans l'urètre prostatique par de nombreux canalicules.", "Ils s'ouvrent dans les sinus prostatiques de part et d'autre du colliculus.");
  v(true, 'vasc', "La prostate est vascularisée par des branches de l'artère vésicale inférieure.", "Ainsi que par les artères rectale moyenne et pudendale interne.");
  v(true, 'vasc', "Le plexus veineux prostatique communique avec les plexus veineux vertébraux.", "Ce qui explique les métastases vertébrales du cancer de la prostate.");
  v(true, 'nerf', "Les nerfs caverneux, responsables de l'érection, longent les faces postéro-latérales de la prostate.", "Ils peuvent être lésés lors d'une prostatectomie (troubles de l'érection).");
  v(true, 'lymph', "La lymphe de la prostate gagne principalement les nœuds iliaques internes et sacraux.", "Ce sont les premiers relais à explorer en cas de cancer.");
  v(true, 'def', "Les ligaments pubo-prostatiques relient la prostate au pubis.", "Ils contribuent à la fixité de la prostate et du col vésical.");
  v(true, 'def', "Les vésicules séminales sont situées derrière la vessie, au-dessus de la prostate.", "Elles sont latérales aux ampoules des conduits déférents.");
  v(false, 'def', "Les vésicules séminales servent de réservoir aux spermatozoïdes.", "Ce sont des glandes : elles sécrètent un liquide riche en fructose ; les spermatozoïdes sont stockés dans l'épididyme et l'ampoule du déférent.");
  v(true, 'def', "Les vésicules séminales produisent la plus grande partie du volume du sperme.", "Environ 60 à 70 % du volume.");
  v(true, 'def', "Le liquide des vésicules séminales est riche en fructose.", "C'est une source d'énergie pour les spermatozoïdes.");
  v(true, 'rap', "En arrière, les vésicules séminales répondent au rectum.", "Par l'intermédiaire du fascia recto-prostatique.");
  v(true, 'clin', "Les vésicules séminales normales sont difficilement palpables au toucher rectal.", "Elles deviennent palpables si elles sont augmentées de volume.");
  v(false, 'def', "La prostate n'est traversée par aucun conduit génital.", "Elle est traversée par l'urètre prostatique et par les deux conduits éjaculateurs.");
  v(true, 'def', "La prostate est entourée d'une capsule fibro-musculaire.", "Le plexus veineux prostatique se trouve entre cette capsule et la gaine fasciale.");
  v(true, 'def', "Le stroma fibromusculaire antérieur de la prostate est pauvre en glandes.", "Il est en avant de l'urètre.");
  v(true, 'nerf', "La prostate reçoit une innervation du plexus hypogastrique inférieur.", "Le sympathique provoque la contraction de ses fibres lisses lors de l'émission.");
  v(false, 'rap', "La prostate est séparée du rectum par le cul-de-sac recto-vésical.", "Elle est sous le péritoine ; elle est séparée du rectum par le fascia recto-prostatique, le cul-de-sac étant plus haut.");
  v(true, 'def', "La prostate est l'homologue des glandes para-urétrales de la femme.", "Les glandes de Skene.");
  v(true, 'clin', "Le dosage du PSA est utilisé dans le dépistage et le suivi du cancer de la prostate.", "Le toucher rectal reste un examen complémentaire.");

  /* ---------------- Pénis, scrotum, érection ---------------- */
  v = add('penis', DP('pénis, scrotum, érection'));
  v(true, 'def', "Le pénis comprend une racine, un corps et un gland.", "La racine est fixée au périnée et aux branches ischio-pubiennes.");
  v(true, 'def', "Le corps du pénis contient deux corps caverneux et un corps spongieux.", "Les corps caverneux sont dorsaux, le corps spongieux ventral.");
  v(true, 'def', "Le corps spongieux contient l'urètre et se termine par le gland.", "En arrière, il s'élargit en bulbe du pénis.");
  v(false, 'def', "L'urètre traverse les corps caverneux.", "Il traverse le corps spongieux.");
  v(true, 'def', "Les piliers des corps caverneux sont fixés aux branches ischio-pubiennes.", "Ils sont recouverts par les muscles ischio-caverneux.");
  v(true, 'def', "Le muscle bulbo-spongieux entoure le bulbe du pénis.", "Il vide l'urètre après la miction et participe à l'éjaculation.");
  v(true, 'def', "Le muscle ischio-caverneux recouvre les piliers des corps caverneux.", "Il participe au maintien de l'érection.");
  v(true, 'def', "Les corps caverneux sont entourés par une albuginée épaisse.", "L'ensemble des corps érectiles est enveloppé par le fascia profond du pénis (de Buck).");
  v(true, 'def', "Le ligament suspenseur du pénis le relie à la symphyse pubienne.", "Le ligament fundiforme, plus superficiel, vient de la ligne blanche.");
  v(true, 'vasc', "Les artères du pénis sont des branches de l'artère pudendale interne.", "Artères du bulbe, artères profondes (caverneuses) et artères dorsales du pénis.");
  v(true, 'vasc', "L'artère profonde du pénis chemine au centre de chaque corps caverneux.", "Ses artères hélicines se dilatent lors de l'érection.");
  v(false, 'vasc', "L'artère dorsale du pénis chemine au centre du corps spongieux.", "Elle chemine sur la face dorsale, sous le fascia de Buck ; c'est l'artère profonde qui est au centre du corps caverneux.");
  v(true, 'vasc', "La veine dorsale profonde du pénis se draine vers le plexus veineux prostatique.", "La veine dorsale superficielle rejoint les veines pudendales externes.");
  v(true, 'nerf', "Le nerf dorsal du pénis, branche du nerf pudendal, assure la sensibilité du pénis.", "En particulier celle du gland.");
  v(true, 'nerf', "L'érection est sous la dépendance du parasympathique (nerfs splanchniques pelviens S2 à S4).", "Il provoque la vasodilatation des artères caverneuses.");
  v(false, 'nerf', "L'érection est déclenchée par le système sympathique.", "Elle dépend du parasympathique ; le sympathique intervient dans l'émission du sperme.");
  v(true, 'nerf', "L'émission du sperme dans l'urètre est commandée par le sympathique.", "L'expulsion dépend ensuite de contractions rythmiques du bulbo-spongieux (nerf pudendal).");
  v(true, 'lymph', "La peau du pénis et du scrotum se draine vers les nœuds inguinaux superficiels.", "Le gland se draine plutôt vers les nœuds inguinaux profonds.");
  v(true, 'def', "Le dartos est une couche de muscle lisse sous la peau du scrotum.", "Sa contraction plisse la peau et participe à la thermorégulation.");
  v(true, 'def', "Le scrotum est divisé en deux compartiments par un septum.", "Chacun contient un testicule.");
  v(true, 'nerf', "La partie antérieure du scrotum est innervée par des branches de L1 (ilio-inguinal, génito-fémoral).", "La partie postérieure dépend surtout du nerf pudendal (S3).");
  v(true, 'vasc', "Le scrotum est vascularisé par les artères pudendales externes et internes.", "Les artères pudendales externes sont des branches de l'artère fémorale.");
  v(true, 'def', "Le prépuce recouvre le gland et est relié à sa face ventrale par le frein.", "Un rétrécissement du prépuce est un phimosis.");
  v(true, 'clin', "Dans l'hypospadias, le méat urétral s'ouvre sur la face ventrale du pénis.", "C'est une malformation congénitale.");
  v(true, 'clin', "Le priapisme est une érection prolongée et douloureuse non liée à une stimulation sexuelle.", "C'est une urgence (risque de fibrose des corps caverneux).");
  v(false, 'def', "Le gland est formé par l'extrémité des corps caverneux.", "Il est formé par l'extrémité du corps spongieux.");
  v(true, 'def', "Le fascia superficiel du périnée (de Colles) se continue avec le fascia superficiel de la paroi abdominale (de Scarpa).", "D'où la diffusion d'une infiltration d'urine vers la paroi abdominale.");
  v(true, 'def', "La couronne du gland est le bord saillant qui le sépare du corps du pénis.", "Le sillon balano-préputial est juste derrière.");
  v(true, 'def', "Lors de l'érection, la compression des veines contre l'albuginée limite le retour veineux.", "Le sang est retenu dans les corps caverneux.");
  v(true, 'def', "Le corps spongieux reste relativement souple pendant l'érection.", "Ce qui permet le passage du sperme dans l'urètre.");

  /* ---------------- Utérus ---------------- */
  v = add('uterus', DP('utérus'));
  v(true, 'def', "L'utérus comprend un fond, un corps, un isthme et un col.", "Le col a une portion supravaginale et une portion vaginale.");
  v(true, 'num', "L'utérus non gravide mesure environ 7 à 8 cm de long.", "Il est piriforme, aplati d'avant en arrière.");
  v(true, 'def', "L'utérus est habituellement en antéversion et en antéflexion.", "Antéversion : axe du col incliné en avant par rapport au vagin ; antéflexion : corps penché en avant sur le col.");
  v(true, 'def', "La paroi de l'utérus comprend le périmétrium, le myomètre et l'endomètre.", "L'endomètre se renouvelle à chaque cycle menstruel.");
  v(true, 'def', "Chez la nullipare, l'orifice externe du col est arrondi ; il devient une fente transversale après un accouchement.", "C'est un repère à l'examen au spéculum.");
  v(true, 'rap', "En avant, l'utérus répond à la vessie, par l'intermédiaire du cul-de-sac vésico-utérin.", "En arrière, il répond au rectum par le cul-de-sac recto-utérin.");
  v(true, 'def', "Le diaphragme pelvien est le principal soutien de l'utérus.", "Les ligaments cardinaux et utéro-sacrés complètent ce soutien.");
  v(true, 'def', "Les ligaments cardinaux (transverses du col) relient le col utérin aux parois latérales du pelvis.", "Ils contiennent les vaisseaux utérins.");
  v(true, 'def', "Les ligaments utéro-sacrés relient le col utérin au sacrum.", "Ils maintiennent le col en arrière.");
  v(true, 'def', "Le ligament rond de l'utérus va de la corne utérine aux grandes lèvres en passant par le canal inguinal.", "Il contribue à maintenir l'antéversion.");
  v(false, 'def', "Le ligament rond de l'utérus est le principal moyen de soutien de l'utérus.", "Il joue un rôle mineur (orientation) ; le soutien principal est assuré par le diaphragme pelvien et les ligaments du col.");
  v(true, 'vasc', "L'artère utérine est une branche de l'artère iliaque interne.", "Elle croise l'uretère par au-dessus près du col, puis monte le long du bord latéral de l'utérus.");
  v(false, 'vasc', "L'artère utérine naît de l'aorte abdominale.", "Elle naît de l'artère iliaque interne ; c'est l'artère ovarique qui naît de l'aorte.");
  v(true, 'vasc', "L'artère utérine s'anastomose avec l'artère ovarique.", "L'anastomose se fait près de la corne utérine.");
  v(true, 'vasc', "Les veines utérines forment un plexus qui se draine vers les veines iliaques internes.", "Le plexus utérin est dans le ligament large.");
  v(true, 'lymph', "La lymphe du fond de l'utérus peut gagner les nœuds lombaires avec celle de l'ovaire.", "Une partie, le long du ligament rond, atteint les nœuds inguinaux superficiels.");
  v(true, 'lymph', "La lymphe du col utérin gagne les nœuds iliaques internes, externes et sacraux.", "Ce sont les premiers relais du cancer du col.");
  v(true, 'clin', "Le prolapsus utérin est une descente de l'utérus dans le vagin.", "Il résulte d'une faiblesse des moyens de soutien (diaphragme pelvien, ligaments).");
  v(true, 'num', "Vers 20 semaines de grossesse, le fond utérin atteint environ l'ombilic.", "Il atteint le processus xiphoïde vers 36 semaines.");
  v(false, 'def', "La cavité du corps utérin est cylindrique.", "Elle est triangulaire en coupe frontale, avec les ostiums des trompes aux angles supérieurs.");
  v(true, 'def', "L'isthme utérin forme le segment inférieur pendant la grossesse.", "C'est là qu'on incise lors d'une césarienne.");
  v(true, 'nerf', "L'utérus est innervé par le plexus utéro-vaginal, issu du plexus hypogastrique inférieur.", "Il reçoit des fibres sympathiques et parasympathiques.");
  v(true, 'clin', "Lors d'une hystérectomie, l'uretère est exposé au niveau du croisement avec l'artère utérine.", "Il passe sous l'artère, à 1,5 à 2 cm du col.");
  v(true, 'perit', "Le ligament large contient l'artère utérine dans sa base.", "Il contient aussi la trompe dans son bord supérieur et le ligament rond.");

  ANAT.register('urogenital', { vf: out });
})();
