/* Compléments issus de l'audit cours / annales (novembre 2026) : questions d'annales et notions des diapositives
   encore absentes de l'app. Chargé après expert.js. */
(function () {
  const add = (id, synth, short) => {
    const c = BP.get(id); if (!c) return;
    if (synth) c.synth += synth;
    BP.extend(id, { short });
  };

  add('glucides', ``, [
    { lvl: 2, q: 'Un patient est retrouvé dans le coma en hypoglycémie. Pourquoi peut-il ne pas se réveiller malgré une perfusion de glucose ?', a: 'Le cerveau dépend du glucose et n\'a presque pas de réserve. Si l\'hypoglycémie a été prolongée avant le traitement, les neurones ont subi des lésions <b>irréversibles</b> : corriger la glycémie ne suffit plus.' },
    { lvl: 2, q: 'Pourquoi un patient cirrhotique est-il susceptible de faire une hypoglycémie ? (août 2024)', a: 'Perte d\'hépatocytes : moins de <b>glycogène</b> à mobiliser et <b>néoglucogenèse</b> diminuée ; l\'insuline est moins dégradée par le foie. Au jeûne, la glycémie n\'est plus maintenue.' }
  ]);

  add('lipides', ``, [
    { lvl: 2, q: 'Quel est le rôle des HDL dans la modulation de l\'immunité ?', a: 'Hausse de l\'eNOS et baisse de l\'iNOS (moins d\'adhésion et de migration des monocytes, endothélium protégé) ; <b>paraoxonase</b> : anti-oxydante et productrice de <b>lysophosphatidylcholine</b> (bascule Th2 → Th1, meilleure bactéricidie des neutrophiles, baisse de HMGB1) ; PAF-acétylhydrolase.' },
    { lvl: 3, q: 'Que produit la paraoxonase des HDL et quel en est l\'intérêt dans le sepsis ?', a: 'Elle convertit la phosphatidylcholine en <b>lysophosphatidylcholine</b>, protectrice dans les modèles animaux de sepsis (meilleure bactéricidie, baisse de HMGB1). Elle protège aussi les lipoprotéines de l\'oxydation.' }
  ]);

  add('foie', `
<h3>Compléments : le calcul dans la voie biliaire principale</h3>
<div class="atexam"><b>À l'examen.</b> Un cas des tuyaux : « calcul du cholédoque : complications et signes ». Le sujet ne figure pas sur les diapositives ; les définitions ci-dessous sont les définitions médicales usuelles.</div>
<p>Le <b>cholédoque</b> est le canal qui conduit la bile du foie et de la vésicule vers le duodénum. Un calcul de quelques millimètres qui y migre donne une <b>colique hépatique</b> (douleur de l'hypochondre droit) s'il finit par passer. S'il bloque complètement le canal, la bile reflue vers le foie puis le sang : c'est un <b>ictère posthépatique</b>, à bilirubine conjuguée (partie 4). La bile stagnante s'infecte : c'est l'<b>angiocholite</b> (fièvre, douleur, ictère), avec un risque de choc septique. Le calcul peut aussi déclencher une pancréatite. Le traitement associe le drainage de la voie biliaire par endoscopie, des antibiotiques en cas d'infection, puis l'ablation de la vésicule (cholécystectomie).</p>
<p>Deux signes d'examen clinique sont à distinguer. Le <b>signe de Murphy</b> : la palpation de l'hypochondre droit arrête net l'inspiration profonde par la douleur ; il évoque une cholécystite. Le <b>signe de Courvoisier-Terrier</b> : une grosse vésicule palpable avec un ictère ; il oriente vers une <b>tumeur</b> qui bloque la voie biliaire en aval (tête du pancréas) plutôt que vers un calcul. Les tuyaux d'étudiants confondent souvent ces deux signes.</p>`, [
    { lvl: 2, q: 'Quelles sont les conséquences d\'un calcul obstruant complètement le cholédoque ?', a: 'Reflux de bile vers le foie et le sang : <b>ictère</b> (bilirubine conjuguée) ; stase infectée : <b>angiocholite</b>, risque de choc septique. S\'il passe : colique hépatique.' },
    { lvl: 2, q: 'Que sont le signe de Murphy et le signe de Courvoisier-Terrier ?', a: '<b>Murphy</b> : douleur qui bloque l\'inspiration profonde à la palpation de l\'hypochondre droit (cholécystite). <b>Courvoisier-Terrier</b> : grosse vésicule palpable avec ictère, évoquant un obstacle tumoral (tête du pancréas) plutôt qu\'un calcul.' }
  ]);

  add('poumons', `
<h3>Compléments d'annales : améliorer le transport d'O<sub>2</sub></h3>
<p>Le transport d'O<sub>2</sub> vaut <b>DO<sub>2</sub> = débit cardiaque × CaO<sub>2</sub></b> (contenu artériel en O<sub>2</sub>, surtout lié à l'hémoglobine et à sa saturation). Pour l'augmenter : augmenter le débit cardiaque (remplissage, <b>inotropes</b> comme la dobutamine), l'hémoglobine (transfusion si anémie sévère) ou la SaO<sub>2</sub> (oxygène). Sous un seuil critique de DO<sub>2</sub>, la consommation d'O<sub>2</sub> devient dépendante du transport : hypoxie tissulaire et hausse du lactate.</p>`, [
    { lvl: 2, q: 'Quelle classe de médicaments peut-on utiliser pour augmenter le débit cardiaque et donc le transport d\'O<sub>2</sub> ?', a: 'Les <b>inotropes</b> (par exemple la dobutamine, bêta-mimétique). DO<sub>2</sub> = débit cardiaque × CaO<sub>2</sub> : augmenter le débit augmente le transport d\'O<sub>2</sub>.' },
    { lvl: 2, q: 'Que se passe-t-il quand le transport d\'O<sub>2</sub> descend sous le seuil critique ?', a: 'La consommation d\'O<sub>2</sub> devient <b>dépendante du transport</b> : hypoxie tissulaire, métabolisme anaérobie et hausse du <b>lactate</b>. En inflammation (anémie inflammatoire), ce seuil est atteint plus vite.' }
  ]);

  add('reinionique', `
<h3>Compléments : corticosurrénale</h3>
<div class="atexam"><b>À l'examen.</b> Pas de question repérée. Ce complément explique seulement pourquoi la maladie d'Addison fait manquer à la fois l'aldostérone et le cortisol.</div>
<p>La corticosurrénale fabrique trois familles d'hormones <b>stéroïdes</b>, toutes dérivées du cholestérol (diapositives 72 à 75) : les <b>minéralocorticoïdes</b> (aldostérone : sodium et potassium), les <b>glucocorticoïdes</b> (cortisol : glycémie, entre autres) et les <b>androgènes</b> surrénaliens (DHEA, androstènedione). La première étape, commune aux trois, est la coupure de la chaîne latérale du cholestérol en <b>prégnénolone</b> par une enzyme mitochondriale (cytochrome P450scc), stimulée par l'<b>ACTH</b> via l'AMPc. La prégnénolone part ensuite vers l'une des trois familles selon les enzymes présentes ; l'aldostérone et le cortisol partagent même deux enzymes (21-hydroxylase et 11&beta;-hydroxylase). C'est pourquoi une destruction de la glande entière, comme dans la maladie d'Addison, prive à la fois d'aldostérone et de cortisol. Ces familles sont produites dans trois couches de la glande (glomérulée, fasciculée, réticulée), répartition qui n'est pas sur les diapositives.</p>
`, [
    { lvl: 1, q: 'Quelles sont les trois familles d\'hormones de la corticosurrénale ?', a: '<b>Minéralocorticoïdes</b> (aldostérone, zone glomérulée), <b>glucocorticoïdes</b> (cortisol, zone fasciculée), <b>androgènes</b> (zone réticulée).' },
    { lvl: 1, q: 'Citez des causes d\'insuffisance surrénalienne primaire.', a: 'Auto-immune (auto-anticorps), infectieuse (<b>tuberculose</b>), métastases surrénaliennes, médicaments.' }
  ]);

  add('regulation', ``, [
    { lvl: 2, q: 'Quelles sont les recommandations d\'apports journaliers pour un adulte sain ?', a: 'Environ <b>20 kcal/kg/j</b> au repos (1 500 kcal pour 70 kg), plus avec l\'activité ; lipides <b>&lt; 30 %</b> des calories ; glucides environ 50 % ; protéines environ 0,8 g/kg/j (10 à 15 %). Les deux derniers chiffres sont des repères usuels, absents des diapositives.' }
  ]);
})();
