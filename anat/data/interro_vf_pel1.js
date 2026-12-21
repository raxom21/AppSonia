/* Prépa interro · Appareil urogénital (pelvis) : V/F de niveau interro (lot 1 : péritoine pelvien, uretère, vessie, urètre). */
(function () {
  const DP = t => `Diaporama Pelvis : ${t}`;
  const out = []; let n = 0;
  const add = (ch, src) => (a, trap, s, exp) => out.push({ id: 'ivu1' + String(++n).padStart(3, '0'), ch, a, trap, s, src, scope: 'interro',
    exp: `<p><b>${a ? 'Vrai' : 'Faux'}.</b> ${exp}</p>` });

  /* ---------------- Cavité pelvienne et péritoine pelvien ---------------- */
  let v = add('peritoine', DP('cavité pelvienne, péritoine pelvien'));
  v(true, 'def', "Le détroit supérieur sépare le grand bassin du petit bassin.", "Il passe par le promontoire, les lignes arquées, les pectens du pubis et le bord supérieur de la symphyse.");
  v(true, 'num', "Le promontoire correspond au bord antérieur de la première vertèbre sacrée.", "C'est un repère du détroit supérieur.");
  v(true, 'def', "Chez la femme, l'ouverture supérieure du bassin est plus large et plus ovale que chez l'homme.", "C'est une adaptation à l'accouchement.");
  v(true, 'def', "L'angle sous-pubien est plus ouvert chez la femme que chez l'homme.", "Environ 90° ou plus chez la femme, nettement plus fermé chez l'homme.");
  v(false, 'def', "Le bassin masculin a une cavité plus large et moins profonde que le bassin féminin.", "Le bassin masculin est plus étroit et plus profond ; le bassin féminin est plus large et moins profond.");
  v(true, 'perit', "Chez la femme, le cul-de-sac vésico-utérin sépare la vessie de l'utérus.", "Le cul-de-sac recto-utérin (Douglas) sépare l'utérus du rectum.");
  v(true, 'perit', "Le cul-de-sac recto-utérin (de Douglas) est le point le plus déclive de la cavité péritonéale chez la femme.", "Les épanchements (sang, pus) s'y collectent.");
  v(true, 'perit', "Chez l'homme, le péritoine descend entre la vessie et le rectum pour former le cul-de-sac recto-vésical.", "C'est le point le plus déclive de la cavité péritonéale masculine.");
  v(false, 'perit', "Chez l'homme, il existe un cul-de-sac recto-utérin.", "L'utérus n'existe pas chez l'homme ; on parle de cul-de-sac recto-vésical.");
  v(true, 'perit', "Le péritoine recouvre la face supérieure de la vessie.", "La vessie est un organe sous-péritonéal.");
  v(true, 'perit', "Le ligament large est un repli péritonéal qui va des bords latéraux de l'utérus aux parois du pelvis.", "Il comprend le mésomètre, le mésosalpinx et le mésovarium.");
  v(true, 'perit', "Le mésosalpinx est la partie du ligament large qui entoure la trompe utérine.", "Il est situé au-dessus du mésovarium.");
  v(false, 'perit', "Le mésovarium enveloppe entièrement l'ovaire comme une séreuse.", "Le mésovarium fixe l'ovaire à la face postérieure du ligament large ; l'ovaire lui-même n'est pas recouvert de péritoine mais d'un épithélium de surface.");
  v(true, 'def', "L'espace rétro-pubien (de Retzius) est un espace extrapéritonéal situé entre la symphyse pubienne et la vessie.", "Il permet d'aborder la vessie et la prostate sans ouvrir le péritoine.");
  v(true, 'clin', "Le cul-de-sac recto-utérin peut être exploré par le toucher vaginal ou rectal.", "Une douleur au toucher du Douglas évoque une collection ou une inflammation pelvienne.");
  v(true, 'clin', "Une collection du cul-de-sac recto-utérin peut être ponctionnée à travers le cul-de-sac vaginal postérieur.", "C'est la culdocentèse.");
  v(true, 'def', "La paroi latérale du petit bassin est tapissée par le muscle obturateur interne.", "La paroi postérieure est formée par le sacrum et le muscle piriforme.");
  v(false, 'def', "Le muscle piriforme tapisse la paroi antérieure du petit bassin.", "Il occupe la paroi postéro-latérale et sort du bassin par la grande incisure ischiatique.");
  v(true, 'def', "Le diaphragme pelvien forme le plancher de la cavité pelvienne.", "Il est constitué des muscles élévateurs de l'anus et ischio-coccygiens.");
  v(true, 'perit', "Les fosses para-rectales sont des dépressions péritonéales de part et d'autre du rectum.", "Les fosses para-vésicales sont de part et d'autre de la vessie.");
  v(true, 'def', "Le détroit inférieur est limité par la symphyse pubienne, les branches ischio-pubiennes, les tubérosités ischiatiques et le coccyx.", "Il est fermé par le périnée.");
  v(false, 'def', "Le grand bassin appartient à la cavité pelvienne proprement dite.", "Le grand bassin (au-dessus du détroit supérieur) fait partie de la cavité abdominale ; la cavité pelvienne correspond au petit bassin.");
  v(true, 'perit', "Chez la femme, le péritoine recouvre le fond et le corps de l'utérus.", "Il descend plus bas en arrière (jusqu'au cul-de-sac vaginal postérieur) qu'en avant.");
  v(true, 'def', "Le fascia pelvien tapisse les parois du pelvis et entoure les viscères pelviens.", "Il comporte un feuillet pariétal et un feuillet viscéral.");
  v(true, 'clin', "La grossesse extra-utérine rompue peut provoquer un hémopéritoine collecté dans le cul-de-sac de Douglas.", "Le toucher vaginal est alors très douloureux (cri du Douglas).");

  /* ---------------- Uretère pelvien ---------------- */
  v = add('uretere', DP('uretère pelvien'));
  v(true, 'cross', "L'uretère entre dans le pelvis en croisant les vaisseaux iliaques, près de la bifurcation de l'iliaque commune.", "C'est un des trois rétrécissements de l'uretère.");
  v(true, 'rap', "L'uretère pelvien descend sur la paroi latérale du pelvis, en avant de l'artère iliaque interne.", "Il se dirige ensuite en avant et en dedans vers la vessie.");
  v(true, 'cross', "Chez la femme, l'uretère passe sous l'artère utérine, à environ 1,5 à 2 cm du col utérin.", "« L'eau passe sous le pont » : risque de ligature de l'uretère lors d'une hystérectomie.");
  v(false, 'cross', "Chez la femme, l'artère utérine passe sous l'uretère.", "C'est l'inverse : l'artère utérine croise l'uretère par au-dessus (en avant).");
  v(true, 'cross', "Chez l'homme, le conduit déférent croise l'uretère par au-dessus (en avant) près de la vessie.", "Le déférent passe ensuite en dedans de l'uretère vers la face postérieure de la vessie.");
  v(true, 'rap', "Chez la femme, l'uretère longe en arrière la fosse ovarique.", "Il forme le bord postérieur de la fosse où se loge l'ovaire.");
  v(true, 'def', "L'uretère traverse la paroi vésicale obliquement sur environ 2 cm.", "Ce trajet intramural forme un mécanisme anti-reflux lors du remplissage vésical.");
  v(false, 'def', "L'uretère s'abouche perpendiculairement dans la vessie, sans trajet intramural.", "Il a un trajet oblique intramural qui empêche le reflux vésico-urétéral.");
  v(true, 'def', "Les ostiums urétéraux marquent les angles supéro-latéraux du trigone vésical.", "L'ostium urétral interne en forme l'angle inférieur.");
  v(true, 'clin', "La jonction urétéro-vésicale est le rétrécissement le plus étroit de l'uretère.", "Un calcul s'y bloque fréquemment.");
  v(true, 'vasc', "L'uretère pelvien est vascularisé par des branches de l'artère iliaque interne.", "Notamment des artères vésicales et, chez la femme, utérines.");
  v(true, 'def', "L'uretère pelvien est sous-péritonéal, accolé à la paroi latérale du pelvis.", "Il est visible par transparence sous le péritoine.");
  v(false, 'rap', "Chez l'homme, l'uretère passe en arrière du rectum.", "Il reste latéral puis antérieur au rectum et gagne la face postérieure de la vessie, au-dessus des vésicules séminales.");
  v(true, 'rap', "Chez la femme, l'uretère passe près du cul-de-sac vaginal latéral avant d'atteindre la vessie.", "Un calcul urétéral bas peut parfois être perçu au toucher vaginal.");
  v(true, 'clin', "Lors d'une hystérectomie, l'uretère est menacé au moment de la ligature de l'artère utérine.", "Il passe juste sous elle, près du col.");
  v(true, 'def', "L'uretère transporte l'urine par des ondes péristaltiques.", "Sa musculeuse est lisse.");
  v(false, 'num', "L'uretère pelvien mesure environ 40 cm.", "L'uretère entier mesure environ 25 cm, dont environ la moitié dans le pelvis.");
  v(true, 'rap', "Chez l'homme, l'uretère atteint la vessie juste au-dessus de l'extrémité supérieure des vésicules séminales.", "Le conduit déférent l'a croisé juste avant.");
  v(true, 'nerf', "L'uretère reçoit une innervation autonome par les plexus rénal, intermésentérique et hypogastriques.", "Les afférences de douleur suivent les nerfs sympathiques (T11 à L2).");
  v(true, 'clin', "La douleur d'un calcul de l'uretère pelvien irradie vers les organes génitaux externes.", "Elle suit les dermatomes L1-L2.");
  v(false, 'cross', "L'uretère croise les vaisseaux iliaques en passant derrière eux.", "Il les croise en passant en avant.");
  v(true, 'rap', "Sur la paroi latérale du pelvis, l'uretère est médial aux vaisseaux et nerf obturateurs.", "Il les croise en descendant.");
  v(true, 'def', "Les deux uretères convergent vers la vessie en avant.", "Ils sont plus proches l'un de l'autre à leur arrivée sur la vessie.");
  v(true, 'clin', "Un reflux vésico-urétéral favorise les infections urinaires hautes (pyélonéphrites).", "Il est lié à un trajet intramural trop court, surtout chez l'enfant.");
  v(false, 'def', "L'uretère s'ouvre dans l'urètre.", "Il s'ouvre dans la vessie, au niveau du trigone.");
  v(true, 'lymph', "La lymphe de l'uretère pelvien gagne les nœuds iliaques communs, externes et internes.", "Selon le niveau.");

  /* ---------------- Vessie ---------------- */
  v = add('vessie', DP('vessie'));
  v(true, 'rap', "Vide, la vessie est entièrement contenue dans le petit bassin, derrière la symphyse pubienne.", "Pleine, elle monte au-dessus du pubis dans le grand bassin.");
  v(true, 'clin', "Une vessie pleine peut être ponctionnée au-dessus du pubis sans traverser la cavité péritonéale.", "Elle refoule le péritoine vers le haut en se remplissant.");
  v(true, 'def', "La vessie comprend un apex, un corps, un fond et un col.", "L'apex est relié à l'ombilic par le ligament ombilical médian.");
  v(true, 'def', "Le ligament ombilical médian est le reliquat de l'ouraque.", "Il relie l'apex de la vessie à l'ombilic.");
  v(false, 'def', "Les ligaments ombilicaux médiaux sont les reliquats de l'ouraque.", "Les ligaments ombilicaux médiaux sont les reliquats des artères ombilicales ; l'ouraque donne le ligament ombilical médian.");
  v(true, 'def', "Le trigone vésical est une zone lisse limitée par les deux ostiums urétéraux et l'ostium urétral interne.", "Sa muqueuse reste lisse même quand la vessie est vide.");
  v(true, 'def', "Le muscle de la paroi vésicale est le détrusor.", "Sa contraction assure la miction.");
  v(true, 'num', "La capacité physiologique de la vessie est d'environ 300 à 500 ml.", "Le besoin d'uriner apparaît vers 150 à 300 ml.");
  v(true, 'rap', "Chez l'homme, la face postérieure de la vessie répond aux vésicules séminales, aux ampoules des conduits déférents et au rectum.", "Le cul-de-sac recto-vésical s'interpose en haut.");
  v(true, 'rap', "Chez l'homme, le col de la vessie repose sur la prostate.", "L'urètre prostatique fait suite au col vésical.");
  v(true, 'rap', "Chez la femme, la vessie est en avant de l'utérus et du vagin.", "Le cul-de-sac vésico-utérin sépare vessie et utérus.");
  v(false, 'rap', "Chez la femme, la vessie repose sur la prostate.", "La prostate n'existe pas chez la femme ; la vessie y repose sur le diaphragme pelvien et la paroi antérieure du vagin.");
  v(true, 'vasc', "L'artère vésicale supérieure naît de la partie perméable de l'artère ombilicale.", "Celle-ci est une branche de l'artère iliaque interne.");
  v(true, 'vasc', "Chez l'homme, l'artère vésicale inférieure vascularise aussi la prostate et les vésicules séminales.", "Chez la femme, elle est remplacée par l'artère vaginale.");
  v(true, 'vasc', "Les veines de la vessie forment un plexus vésical drainé vers les veines iliaques internes.", "Chez l'homme, il communique avec le plexus prostatique.");
  v(true, 'nerf', "La contraction du détrusor (miction) est commandée par le parasympathique, via les nerfs splanchniques pelviens (S2 à S4).", "Le sympathique favorise au contraire le remplissage.");
  v(false, 'nerf', "Le sphincter urétral externe est un muscle lisse commandé par le sympathique.", "C'est un muscle strié, volontaire, innervé par le nerf pudendal.");
  v(true, 'nerf', "Chez l'homme, le sphincter interne du col vésical se contracte lors de l'éjaculation.", "Sous l'effet du sympathique : il empêche le reflux du sperme dans la vessie.");
  v(true, 'def', "Les ligaments pubo-prostatiques chez l'homme et pubo-vésicaux chez la femme fixent le col vésical au pubis.", "Ils font partie des moyens de fixité de la vessie.");
  v(true, 'clin', "La rupture d'une vessie pleine au niveau de son dôme est intrapéritonéale.", "L'urine s'écoule dans la cavité péritonéale.");
  v(false, 'perit', "La vessie est un organe intrapéritonéal mobile suspendu par un méso.", "Elle est sous-péritonéale ; seule sa face supérieure est recouverte de péritoine.");
  v(true, 'lymph', "La lymphe de la vessie gagne surtout les nœuds iliaques externes et internes.", "Le col vésical se draine aussi vers les nœuds sacraux.");
  v(true, 'def', "La muqueuse vésicale, hors trigone, forme des plis quand la vessie est vide.", "Ils disparaissent lors du remplissage.");
  v(true, 'def', "La vessie pleine prend une forme ovoïde et devient palpable au-dessus du pubis.", "C'est le globe vésical en cas de rétention.");
  v(true, 'clin', "Une hypertrophie de la prostate peut entraîner une rétention d'urine.", "Elle comprime l'urètre prostatique sous le col vésical.");
  v(false, 'def', "L'ouraque relie la vessie au rectum chez l'embryon.", "L'ouraque relie la vessie à l'allantoïde et à l'ombilic ; il devient le ligament ombilical médian.");

  /* ---------------- Urètre ---------------- */
  v = add('uretre', DP('urètre'));
  v(true, 'num', "L'urètre masculin mesure environ 18 à 20 cm.", "Il comprend des parties prostatique, intermédiaire (membranacée) et spongieuse.");
  v(true, 'def', "L'urètre prostatique traverse la prostate de la base vers l'apex.", "C'est la partie la plus large et la plus dilatable.");
  v(true, 'def', "Le colliculus séminal fait saillie sur la paroi postérieure de l'urètre prostatique.", "Il porte l'utricule prostatique et les orifices des conduits éjaculateurs.");
  v(true, 'def', "Les conduits éjaculateurs s'ouvrent dans l'urètre prostatique.", "De part et d'autre de l'utricule prostatique, sur le colliculus séminal.");
  v(false, 'def', "Les conduits éjaculateurs s'ouvrent dans l'urètre spongieux.", "Ils s'ouvrent dans l'urètre prostatique, sur le colliculus séminal.");
  v(true, 'def', "L'urètre intermédiaire (membranacé) est la partie la plus courte et la plus étroite de l'urètre masculin.", "Il traverse le sphincter urétral externe et la membrane du périnée.");
  v(true, 'clin', "L'urètre intermédiaire est exposé aux ruptures lors des fractures du bassin.", "Il est fixé entre la prostate et le périnée.");
  v(true, 'def', "L'urètre spongieux est la partie la plus longue de l'urètre masculin (environ 15 cm).", "Il chemine dans le corps spongieux du pénis.");
  v(true, 'def', "Les glandes bulbo-urétrales (de Cowper) s'ouvrent dans la partie proximale de l'urètre spongieux.", "Elles sont situées dans le périnée profond, de part et d'autre de l'urètre intermédiaire.");
  v(false, 'def', "Les glandes bulbo-urétrales sont situées dans le bulbe du pénis et s'y ouvrent.", "Elles sont situées dans l'espace profond du périnée (près de l'urètre intermédiaire) et leurs conduits s'ouvrent dans l'urètre spongieux proximal.");
  v(true, 'def', "La fosse naviculaire est une dilatation de l'urètre spongieux dans le gland.", "Elle précède le méat urétral externe.");
  v(true, 'def', "L'urètre masculin présente une courbure sous-pubienne fixe et une courbure pré-pubienne mobile.", "La courbure pré-pubienne s'efface quand on relève le pénis (sondage) et lors de l'érection.");
  v(true, 'clin', "Lors du sondage urétral masculin, on relève le pénis pour effacer la courbure pré-pubienne.", "La courbure sous-pubienne, fixe, doit ensuite être franchie avec douceur.");
  v(true, 'num', "L'urètre féminin mesure environ 4 cm.", "Il est court et droit.");
  v(true, 'rap', "L'urètre féminin s'ouvre dans le vestibule, entre le clitoris en avant et l'orifice vaginal en arrière.", "Le méat est juste en avant de l'orifice vaginal.");
  v(true, 'rap', "L'urètre féminin repose sur la paroi antérieure du vagin.", "Il y est intimement accolé.");
  v(true, 'clin', "Les infections urinaires basses sont plus fréquentes chez la femme, en partie à cause de la brièveté de l'urètre.", "Les germes atteignent facilement la vessie.");
  v(true, 'def', "Les glandes para-urétrales (de Skene) s'ouvrent près du méat urétral féminin.", "Elles sont homologues de la prostate.");
  v(false, 'num', "L'urètre féminin est plus long que l'urètre masculin.", "Il mesure environ 4 cm contre 18 à 20 cm chez l'homme.");
  v(true, 'clin', "Une rupture de l'urètre bulbaire après une chute à califourchon entraîne une infiltration d'urine sous le fascia superficiel du périnée.", "L'urine peut gagner le scrotum, le pénis et la paroi abdominale, mais pas la cuisse.");
  v(true, 'def', "Le sphincter urétral externe est un muscle strié volontaire.", "Il est innervé par le nerf pudendal.");
  v(true, 'def', "L'utricule prostatique est un petit cul-de-sac reliquat embryonnaire situé sur le colliculus séminal.", "Il est l'homologue de l'utérus et du vagin.");
  v(false, 'def', "L'urètre masculin ne transporte que l'urine.", "Il transporte l'urine et le sperme.");
  v(true, 'vasc', "L'urètre spongieux est vascularisé par les artères du bulbe et urétrale, branches de l'artère pudendale interne.", "Ainsi que par les artères dorsales et profondes du pénis.");
  v(true, 'def', "Le méat urétral externe est la partie la plus étroite de l'urètre spongieux.", "Un calcul peut s'y bloquer.");
  v(true, 'def', "L'urètre prostatique fait suite au col vésical.", "Il commence à l'ostium urétral interne.");
  v(true, 'lymph', "La lymphe de l'urètre spongieux gagne surtout les nœuds inguinaux profonds.", "Celle de l'urètre prostatique gagne les nœuds iliaques internes.");
  v(false, 'def', "L'urètre intermédiaire traverse la prostate.", "Il fait suite à l'urètre prostatique, sous l'apex de la prostate, et traverse le périnée profond.");
  v(true, 'def', "Le corps spongieux entoure l'urètre et se termine par le gland.", "En arrière, il forme le bulbe du pénis.");

  ANAT.register('urogenital', { vf: out });
})();
