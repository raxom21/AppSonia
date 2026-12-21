BP.chapter({
id: 'gr', num: '11.2', order: 15, prio: 2, freq: 6,
title: 'Sang (2) : globules rouges, hémoglobine, CO, hémoglobinopathies',
src: 'Chap 11.2 Globules rouges (88 diapositives)',
synth: `
<p class="lead">Petites questions fréquentes : <b>P50 de l'HbF</b>, <b>2,3-DPG</b> du GR sénescent, <b>carboxyhémoglobine</b> (9 % chez le fumeur, examen 2025), HbS, haptoglobine, déficit en G6PD.</p>

<h3>1. Hémoglobine</h3>
<ul>
<li>Tétramère : 2 chaînes &alpha; (141 AA, chromosome 16) + 2 &beta; (146 AA) = <b>HbA</b> ; 2 &gamma; = <b>HbF</b> ; 2 &delta; = <b>HbA2</b> (&beta;, &gamma;, &delta; : chromosome 11). Hème (Fe<sup>2+</sup>) dans une poche hydrophobe, lié à 2 histidines.</li>
<li>Naissance : 80 % HbF, 20 % HbA. À 1 an : 97 % HbA, 2-3 % HbA2, &lt; 1 % HbF. HbA2 &uarr; dans les thalassémies (&darr; dans la carence martiale) ; HbF &uarr; dans les thalassémies.</li>
<li><b>HbA1c</b> : 5 % de l'HbA glyquée de façon irréversible ; reflet de l'équilibre du diabète sur 3 mois (N &lt; 6 %).</li>
<li>Formes <b>T</b> (tendue, désoxy) et <b>R</b> (relâchée, oxy) : rupture des ponts salins, rotation de 15° d'une paire &alpha;/&beta; : coopérativité, courbe <b>sigmoïde</b> (myoglobine : hyperbole, ne libère son O<sub>2</sub> que sous 5 mmHg).</li>
</ul>
<div class="key"><b>P50</b> (PO<sub>2</sub> à 50 % de saturation) : <b>26 mmHg</b> pour l'HbA, <b>20 mmHg</b> pour l'HbF. L'HbF, plus affine (elle fixe peu le 2,3-DPG), capte l'O<sub>2</sub> de l'HbA maternelle au placenta ; elle diminue après la naissance car elle libère mal l'O<sub>2</sub> aux tissus. Courbe déplacée à droite (P50 &uarr;, affinité &darr;) : acidose, CO<sub>2</sub>, température, 2,3-DPG &uarr;.</div>

<h3>2. 2,3-DPG (shunt de Rapoport-Luebering)</h3>
<ul>
<li>Composé phosphaté le plus abondant du GR (5 mmol/L), formé à partir du 1,3-DPG par la bisphosphoglycérate mutase ; il se fixe sur la désoxyHb et diminue l'affinité pour l'O<sub>2</sub>. Varie de 15 à 25 % en moins de 12 h.</li>
<li>Acidose intraglobulaire : plus de désoxyHb, plus de 2,3-DPG fixé, glycolyse stimulée.</li>
<li><b>GR sénescent : 2,3-DPG diminué</b> (activité enzymatique &darr;) ; l'affinité de l'Hb pour l'O<sub>2</sub> augmente avec l'âge du GR (examen 2011).</li>
</ul>

<h3>3. Transport du CO<sub>2</sub> et du NO, rôle de senseur</h3>
<ul>
<li>70-80 % du CO<sub>2</sub> voyage en HCO<sub>3</sub><sup>-</sup> plasmatique (anhydrase carbonique du GR, échange avec Cl<sup>-</sup> par la bande 3) ; 15 % directement sur l'Hb. <b>Effet Bohr</b> : l'Hb fixe 2 H<sup>+</sup> pour 4 O<sub>2</sub> libérés ; inversion au poumon.</li>
<li><b>NO</b> : fixé sur le Fe<sup>2+</sup> (affinité 8000 fois celle de l'O<sub>2</sub>) et sur la cystéine &beta;93 (S-nitrosothiol), libéré avec l'O<sub>2</sub> dans les tissus : vasodilatation. Le GR désaturé libère de l'ATP (AMPc, CFTR, pannexine 1) : vasodilatation locale.</li>
<li><b>Méthémoglobine</b> (Fe<sup>3+</sup>, 1-2 % normalement), réduite par la metHb réductase (NADPH) et la cytochrome b5 réductase. Héréditaire (10-40 % ; traitement : vitamine C, bleu de méthylène) ou acquise (sulfamides, dérivés nitrés, nitrites, engrais : cyanose ; mortelle &gt; 70 % ; exsanguino-transfusion).</li>
</ul>

<h3>4. Intoxication au CO</h3>
<ul>
<li>Affinité de l'Hb pour le CO <b>200 fois</b> supérieure à celle pour l'O<sub>2</sub>. Sources : fumées, chauffage mal réglé, gaz d'échappement. Signes : vasodilatation, érythème, céphalées jusqu'au coma.</li>
<li><b>Carboxyhémoglobine normale : &lt; 5 % chez le non-fumeur, &lt; 9 % chez le fumeur</b>. Grave si signes cliniques ou &gt; 25 %, très grave &gt; 75 %.</li>
<li>Traitement : <b>oxygène</b>, oxygénothérapie <b>hyperbare</b>.</li>
</ul>

<h3>5. Pathologies du GR</h3>
<table class="tbl"><tr><th>Pathologie</th><th>Mécanisme</th><th>Diagnostic / traitement</th></tr>
<tr><td><b>Sphérocytose</b> (autosomique, 1/5000)</td><td>Cytosquelette anormal (spectrine, protéine 4.1), perméabilité au Na<sup>+</sup> &uarr;, entrée d'eau : sphérocytes ; hémolyse, splénomégalie, subictère</td><td>Sphérocytes au frottis, résistance osmotique &darr; ; splénectomie après 7 ans</td></tr>
<tr><td><b>Déficit en G6PD</b> (lié à l'X, Afrique, Méditerranée)</td><td>Pas de NADPH ni de GSH ; crise hémolytique 2 jours après antipaludéens, analgésiques, sulfamides ou une infection ; parfois collapsus et néphrite anurique</td><td>Corps de Heinz, GSH, activité enzymatique (faussement normale après une crise : réticulocytes) ; hydratation, transfusions</td></tr>
<tr><td><b>Déficit en pyruvate kinase</b> (récessif)</td><td>Anémie hémolytique chronique (ATP &darr;), 2,3-DPG &uarr;</td><td>Splénectomie (voir chap 5)</td></tr>
<tr><td><b>&beta;-thalassémie</b> (Méditerranée)</td><td>Défaut quantitatif de chaîne &beta; ; homozygote : maladie de Cooley (anémie sévère la 1re année, HbF &uarr;) ; hétérozygote : GR nombreux mais <b>microcytaires</b> (VGM &lt; 80), HbA2 4-5 %</td><td>Électrophorèse de l'Hb ; formes majeures : transfusions (surcharge en fer), splénectomie, greffe</td></tr>
<tr><td>&alpha;-thalassémie</td><td>Gravité selon le nombre de gènes &alpha; restants ; &alpha;0/&alpha;0 non viable</td><td></td></tr>
<tr><td><b>Drépanocytose (HbS)</b></td><td>&beta;6 : acide glutamique remplacé par une <b>valine</b> ; en hypoxie l'HbS polymérise, GR en faucille : microthromboses, infarctus osseux, pulmonaires, spléniques ; déclenchée par hypoxémie, infection, froid, effort, déshydratation</td><td>Frottis, électrophorèse (HbS, HbA2 5-10 %) ; prévention, <b>hydroxyurée</b> (HbF &uarr;), inhibiteur de polymérisation (voxelotor), NO inhalé, greffe</td></tr></table>
<div class="key"><b>Hémoglobine libre</b> : vasoconstrictrice (capte le NO), neutralisée par l'<b>haptoglobine</b> hépatique ; le complexe est détruit par le système réticulo-endothélial. <b>Haptoglobine indosable = hémolyse.</b></div>
`,
exercises: [
{ t: 'Céphalées hivernales', q: 'Famille avec céphalées et nausées, chaudière ancienne. HbCO 28 % chez le père (non-fumeur). Interprétation, traitement ?', a: 'Intoxication au CO <b>grave</b> (&gt; 25 %, normale &lt; 5 % chez le non-fumeur) : oxygène à haut débit, discuter l\'oxygénothérapie hyperbare.' }
],
open: [
{ q: 'Décrivez le transport de l\'O<sub>2</sub> et du CO<sub>2</sub> par le GR : structure de l\'Hb, courbe de dissociation, P50 (HbA et HbF), 2,3-DPG et effet Bohr.', src: 'Examens 2011 et 2015',
  grid: ['Tétramère α2β2, hème Fe2+, formes T et R, coopérativité (courbe sigmoïde)', 'P50 HbA 26 mmHg, HbF 20 mmHg', 'HbF plus affine : capte l\'O2 maternel au placenta', 'Déplacement à droite : acidose, CO2, température, 2,3-DPG', '2,3-DPG issu du 1,3-DPG (bisphosphoglycérate mutase), fixé sur la désoxyHb', '2,3-DPG diminué dans le GR sénescent', 'CO2 : 70-80 % en HCO3- (anhydrase carbonique, bande 3), 15 % sur l\'Hb', 'Effet Bohr : 2 H+ fixés pour 4 O2 libérés'] }
],
short: [
{ q: 'Valeur supérieure de carboxyhémoglobine chez un non-fumeur ? chez un fumeur ?', a: '&lt; 5 % chez le non-fumeur ; jusqu\'à 9 % chez le fumeur.' },
{ q: 'Traitement de l\'intoxication au CO ?', a: 'Oxygène, oxygénothérapie hyperbare.' },
{ q: 'Pourquoi la P50 de l\'HbF diffère-t-elle de celle de l\'HbA ?', a: 'L\'HbF (chaînes &gamma;) fixe peu le 2,3-DPG : affinité plus grande, P50 20 contre 26 mmHg, ce qui permet de capter l\'O<sub>2</sub> maternel.' },
{ q: 'Concentration du 2,3-DPG lors de la sénescence du GR ?', a: 'Diminuée (activité enzymatique &darr;).' },
{ q: 'Quelle maladie est causée par l\'HbS ?', a: 'La drépanocytose (valine à la place de l\'acide glutamique en &beta;6).' },
{ q: 'Mécanisme de l\'hydroxyurée dans la drépanocytose ?', a: 'Elle favorise la synthèse d\'HbF au détriment de l\'HbS.' },
{ q: 'Signe biologique d\'une anémie hémolytique ?', a: 'Haptoglobine indosable (aussi bilirubine non conjuguée et LDH &uarr;).' },
{ q: 'Électrophorèse d\'une &beta;-thalassémie hétérozygote ?', a: 'HbA2 modérément augmentée (4-5 %), HbF normale, microcytose.' },
{ q: 'Traitement de la méthémoglobinémie héréditaire ?', a: 'Vitamine C, bleu de méthylène.' },
{ q: 'Quelle part du CO<sub>2</sub> est transportée sous forme de bicarbonate ?', a: '70 à 80 %.' }
]
});
