BP.chapter({
id: 'acidobase', num: '10.2', order: 13, prio: 1, freq: 16,
title: 'Rein (2) : équilibre acido-basique et dysnatrémies',
src: 'Chap 10.2 Reins 2e partie (126 diapositives) + Exercices gaz sanguins',
synth: `
<p class="lead">Chapitre le plus rentable de l'examen : une gazométrie à interpréter tombe presque chaque année, et la natrémie (SIADH, déficit en eau) revient très souvent. Il faut savoir dérouler une <b>démarche systématique</b>, faire les <b>calculs</b> et proposer des <b>diagnostics différentiels</b>.</p>

<h3>1. Les bases : pH, tampons, Henderson-Hasselbalch</h3>
<div class="atexam"><b>À l'examen.</b> Pas de question de cours, mais un calcul indispensable : quand la gazométrie ne donne pas le bicarbonate (2012, 2014), il faut le calculer. Les valeurs normales servent dans toutes les questions.</div>
<div class="tip"><b>Conventions.</b> Un <b>acide</b> libère un proton (H<sup>+</sup>), une <b>base</b> en capte un. <b>PaCO<sub>2</sub></b> : pression partielle du CO<sub>2</sub> artériel, en mmHg ; elle reflète la ventilation. <b>HCO<sub>3</sub><sup>-</sup></b> : bicarbonate plasmatique, en mmol/L (= mEq/L). <b>Gazométrie</b> : prélèvement artériel qui donne pH, PaCO<sub>2</sub>, PaO<sub>2</sub>, souvent le bicarbonate, les électrolytes et le lactate.</div>
<p>L'organisme subit une <b>agression acide permanente</b> (diapositives 25 et 31) : <b>50 à 100 mEq/j d'acides fixes</b> (acides phosphorique et sulfurique), éliminés par le <b>rein</b>, et environ <b>15 000 mmol/j de CO<sub>2</sub></b>, éliminé par les <b>poumons</b>. Le CO<sub>2</sub> devient un acide au contact de l'eau : CO<sub>2</sub> + H<sub>2</sub>O &#8652; H<sub>2</sub>CO<sub>3</sub> &#8652; HCO<sub>3</sub><sup>-</sup> + H<sup>+</sup>, réaction accélérée par l'<b>anhydrase carbonique</b>. Comme il est produit en quantité énorme, une défaillance respiratoire acidifie en <b>quelques heures</b> ; une défaillance rénale, en quelques heures à quelques jours.</p>
<p>La concentration en H<sup>+</sup> vaut <b>40 &plusmn; 5 nmol/L</b>. On l'exprime par le <b>pH = &minus;log [H<sup>+</sup>]</b>, normalement <b>7,40 &plusmn; 0,05</b>. L'échelle est inverse (plus d'acide, pH plus bas) et logarithmique : de 7,40 à 7,10, la concentration en H<sup>+</sup> double (40 à 80 nmol/L, diapositive 27).</p>
<p>Pour un acide, le <b>pKa</b> (&minus;log Ka, Ka étant sa constante de dissociation) est le pH où la forme acide et la forme base sont à concentrations égales, et pH = pKa + log (base / acide). Appliquée au bicarbonate, en remplaçant l'acide carbonique par le CO<sub>2</sub> dissous (0,03 &times; PaCO<sub>2</sub>), c'est l'équation de <b>Henderson-Hasselbalch</b> (diapositives 28 et 29).</p>
<div class="key"><b>pH = 6,1 + log ( HCO<sub>3</sub><sup>-</sup> / (0,03 &times; PaCO<sub>2</sub>) )</b><br>
Normales : <b>pH 7,40 &plusmn; 0,05</b> ; <b>PaCO<sub>2</sub> 40 &plusmn; 5 mmHg</b> ; <b>HCO<sub>3</sub><sup>-</sup> 24 &plusmn; 1 mmol/L</b>.<br>
Si le bicarbonate manque : <b>HCO<sub>3</sub><sup>-</sup> = 0,03 &times; PaCO<sub>2</sub> &times; 10<sup>(pH &minus; 6,1)</sup></b>. Par exemple, pH 7,1 et PaCO<sub>2</sub> 45 donnent 1,35 &times; 10 = <b>13,5</b>.</div>
<p>Le pH dépend donc du <b>rapport</b> entre le bicarbonate, réglé par le <b>rein</b> (composante <b>métabolique</b>), et la PaCO<sub>2</sub>, réglée par le <b>poumon</b> (composante <b>respiratoire</b>). Avec les normales, ce rapport vaut 24 / 1,2 = 20 (log 20 = 1,3, d'où pH 7,40). Si un terme change, l'autre organe fait varier le second dans le même sens pour ramener le rapport vers 20 : c'est la <b>compensation</b>.</p>
<p>Les <b>tampons</b> captent ou libèrent des H<sup>+</sup> : ils <b>atténuent</b> les variations du pH sans le régler (diapositive 30). Le couple CO<sub>2</sub>/bicarbonate est un tampon <b>ouvert</b>, parce que ses deux membres peuvent quitter l'organisme (figure 1) ; les tampons <b>fermés</b> (phosphates, protéines comme l'albumine, os) restent dans le corps.</p>
<figure class="fig"><svg class="big" viewBox="0 0 760 200" role="img" aria-label="Le tampon bicarbonate, tampon ouvert éliminé par le poumon et réglé par le rein">
<rect class="bB" x="20" y="70" width="150" height="50" rx="10"/><text class="tb" x="95" y="100" text-anchor="middle">CO₂ + H₂O</text>
<path class="ar" d="M174 88 H268"/><path class="ar" d="M268 104 H174"/><text class="ts" x="221" y="80" text-anchor="middle">anhydrase</text><text class="ts" x="221" y="124" text-anchor="middle">carbonique</text>
<rect class="bx" x="272" y="70" width="150" height="50" rx="10"/><text class="tb" x="347" y="100" text-anchor="middle">H₂CO₃</text>
<path class="ar" d="M426 88 H520"/><path class="ar" d="M520 104 H426"/>
<rect class="bD" x="524" y="70" width="216" height="50" rx="10"/><text class="tb" x="632" y="100" text-anchor="middle">HCO₃⁻ + H⁺</text>
<path class="arw" d="M95 66 V22"/><text class="tb tw" x="105" y="34">Poumons</text><text class="ts" x="105" y="52">éliminent le CO₂ (minutes)</text>
<path class="arw" d="M632 124 V170"/><text class="tb tw" x="622" y="152" text-anchor="end">Reins</text><text class="ts" x="622" y="170" text-anchor="end">règlent HCO₃⁻, excrètent H⁺ (jours)</text>
<text class="ts" x="20" y="160">Composante respiratoire : PaCO₂</text><text class="ts" x="20" y="178">Composante métabolique : HCO₃⁻</text>
</svg>
<figcaption>Figure 1. Le tampon ouvert CO<sub>2</sub> / bicarbonate : le poumon ajuste la PaCO<sub>2</sub> en quelques minutes, le rein ajuste le bicarbonate et élimine les acides fixes en quelques jours.</figcaption></figure>
<p>Le métabolisme produit bien plus de H<sup>+</sup> qu'il n'en élimine, mais il les <b>réutilise</b> (diapositives 32 à 37) : le lactate de la glycolyse (environ 1 500 mmol/j) est reconverti en glucose par le foie (<b>cycle de Cori</b>) ; les H<sup>+</sup> des corps cétoniques (300 mmol/j) sont consommés par la synthèse des graisses, ceux de la synthèse de l'urée (1 000 mmol/j) par l'oxydation des acides aminés. Qu'une production s'emballe ou qu'un recyclage se bloque, et une acidose métabolique apparaît (partie 5).</p>

<h3>2. La démarche d'interprétation d'une gazométrie</h3>
<div class="atexam"><b>À l'examen.</b> La question la plus rentable du cours (2011, 2012, 2014, 2015, 2017, 2025), sur 5 points ou en petite question. On attend le nom du trouble, aigu ou chronique, compensé ou mixte, la cause, et les examens ou diagnostics différentiels.</div>
<h4>Le vocabulaire et trois principes</h4>
<p><b>Acidémie</b> (pH &lt; 7,38) et <b>alcalémie</b> (pH &gt; 7,45) décrivent l'<b>état du sang</b> ; <b>acidose</b> et <b>alcalose</b> désignent le <b>processus</b> en cause (diapositive 41). Un trouble est <b>respiratoire</b> s'il part de la PaCO<sub>2</sub>, <b>métabolique</b> s'il part du bicarbonate. La <b>compensation</b> est la réponse de l'autre organe ; un trouble est <b>mixte</b> quand deux processus coexistent. Trois principes (diapositive 39) :</p>
<ol>
<li><b>L'organisme ne surcorrige jamais</b> : la compensation est déclenchée par l'écart de pH lui-même, et son stimulus disparaît quand le pH revient vers 7,40-7,42. Le côté du pH désigne donc le trouble primaire ; un pH du côté opposé signe un second trouble.</li>
<li><b>En aigu, 10 mmHg de PaCO<sub>2</sub> font varier le pH de 0,08</b>, en sens inverse : c'est l'outil pour distinguer aigu, chronique et mixte.</li>
<li><b>On ne calcule le trou anionique sanguin que pour une acidose métabolique.</b></li>
</ol>
<h4>Les compensations attendues</h4>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Trouble primaire</th><th>Départ</th><th>Compensation attendue</th></tr>
<tr><td><b>Acidose respiratoire</b></td><td>PaCO<sub>2</sub> &gt; 45</td><td>Aigu : pH &minus;0,08 par 10 mmHg de plus. Chronique (rein, 3 à 5 jours) : le bicarbonate monte, le pH se rapproche de la normale.</td></tr>
<tr><td><b>Alcalose respiratoire</b></td><td>PaCO<sub>2</sub> &lt; 35</td><td>Aigu : pH +0,08 par 10 mmHg de moins. Chronique (2 h à 3 jours) : bicarbonate &minus;0,4 &times; la baisse de PaCO<sub>2</sub>, jamais sous 10.</td></tr>
<tr><td><b>Acidose métabolique</b></td><td>HCO<sub>3</sub><sup>-</sup> &lt; 22</td><td>Hyperventilation en quelques minutes : <b>PaCO<sub>2</sub> attendue &asymp; 40 &minus; 1,2 &times; (24 &minus; HCO<sub>3</sub><sup>-</sup>)</b>, plancher 10 à 15 mmHg.</td></tr>
<tr><td><b>Alcalose métabolique</b></td><td>HCO<sub>3</sub><sup>-</sup> &gt; 26</td><td>Hypoventilation : la PaCO<sub>2</sub> monte (pas de règle chiffrée au cours).</td></tr>
</table></div>
<h4>La démarche pas à pas</h4>
<figure class="fig"><svg class="big" viewBox="0 0 760 470" role="img" aria-label="Démarche d'interprétation d'une gazométrie en cinq étapes">
<rect class="bx" x="200" y="8" width="360" height="40" rx="10"/><text class="tb" x="380" y="33" text-anchor="middle">① pH : acidémie (&lt; 7,38) ou alcalémie (&gt; 7,45) ?</text>
<path class="ar" d="M300 50 L190 80"/><path class="ar" d="M460 50 L570 80"/>
<rect class="bA" x="20" y="82" width="340" height="96" rx="10"/><text class="tb" x="190" y="104" text-anchor="middle">Acidémie : ② qui l'explique ?</text>
<text class="t" x="190" y="126" text-anchor="middle">PaCO₂ &gt; 45 → acidose respiratoire</text>
<text class="t" x="190" y="148" text-anchor="middle">HCO₃⁻ &lt; 22 → acidose métabolique</text>
<text class="ts" x="190" y="168" text-anchor="middle">(HCO₃⁻ absent : le calculer)</text>
<rect class="bB" x="400" y="82" width="340" height="96" rx="10"/><text class="tb" x="570" y="104" text-anchor="middle">Alcalémie : ② qui l'explique ?</text>
<text class="t" x="570" y="126" text-anchor="middle">PaCO₂ &lt; 35 → alcalose respiratoire</text>
<text class="t" x="570" y="148" text-anchor="middle">HCO₃⁻ &gt; 26 → alcalose métabolique</text>
<path class="ar" d="M190 180 V204"/><path class="ar" d="M570 180 V204"/>
<rect class="bx" x="20" y="206" width="720" height="100" rx="10"/><text class="tb" x="380" y="228" text-anchor="middle">③ La compensation est-elle celle attendue ?</text>
<text class="t" x="34" y="254">Trouble respiratoire : pH attendu en aigu = 7,40 ∓ 0,08 par 10 mmHg d'écart de PaCO₂.</text>
<text class="ts" x="48" y="274">pH plus proche de 7,40 que prévu → chronique · plus éloigné → trouble métabolique associé (mixte)</text>
<text class="ts" x="34" y="296">Acidose métabolique : PaCO₂ attendue ≈ 40 − 1,2 × (24 − HCO₃⁻) ; plus haute → acidose respiratoire associée</text>
<path class="ar" d="M190 308 V332"/><path class="ar" d="M570 308 V332"/>
<rect class="bA" x="20" y="334" width="340" height="126" rx="10"/><text class="tb" x="190" y="356" text-anchor="middle">④ Acidose métabolique : TA sanguin</text>
<text class="ts" x="190" y="378" text-anchor="middle">(Na⁺ + K⁺) − (Cl⁻ + HCO₃⁻), normal 10 ± 2</text>
<text class="t" x="190" y="402" text-anchor="middle">augmenté → lactate, insuffisance rénale,</text>
<text class="t" x="190" y="420" text-anchor="middle">acidocétose, intoxication</text>
<text class="t" x="190" y="446" text-anchor="middle">normal → hyperchlorémique : TA urinaire</text>
<rect class="bB" x="400" y="334" width="340" height="126" rx="10"/><text class="tb" x="570" y="356" text-anchor="middle">④ Alcalose métabolique : Cl⁻ urinaire</text>
<text class="ts" x="570" y="378" text-anchor="middle">(à distance des diurétiques)</text>
<text class="t" x="570" y="402" text-anchor="middle">&lt; 25 mEq/L → état hypovolémique</text>
<text class="t" x="570" y="420" text-anchor="middle">(vomissements, aspiration gastrique)</text>
<text class="t" x="570" y="446" text-anchor="middle">&gt; 40 mEq/L → hypervolémique (Conn…)</text>
</svg>
<figcaption>Figure 2. La démarche des corrigés du professeur. La cinquième étape est la conclusion rédigée : nom complet du trouble, cause probable, examens à demander, traitement de la cause.</figcaption></figure>
<p>Lecture de la figure 2. <b>① Le pH</b> : écris « acidémie » ou « alcalémie ». <b>② Qui l'explique ?</b> Le terme qui va dans le sens du pH (PaCO<sub>2</sub> haute ou bicarbonate bas pour une acidémie, l'inverse pour une alcalémie) ; calcule le bicarbonate s'il manque. <b>③ La compensation</b> : pour un trouble respiratoire, calcule le pH d'un trouble aigu pur ; un pH réel <b>plus proche de 7,40</b> signifie que le rein a compensé (<b>chronique</b>, bicarbonate élevé), un pH <b>plus éloigné</b> qu'un trouble métabolique s'ajoute (<b>mixte</b>). Pour une acidose métabolique, une PaCO<sub>2</sub> plus haute que l'attendue signifie une acidose respiratoire associée. <b>④ La cause</b> : trou anionique (partie 5), chlore urinaire (partie 6) ou cause clinique. <b>⑤ La conclusion.</b></p>
<p>Exemple corrigé du cours : pH 7,34 ; PaCO<sub>2</sub> 44 ; HCO<sub>3</sub><sup>-</sup> 24 ; Na 140 ; K 3,7 ; Cl 105 ; lactate 1,6. En aigu pur, +4 mmHg donneraient 7,40 &minus; 0,03 &asymp; 7,37 ; le pH réel est plus bas : <b>acidose mixte</b>. TA = (140 + 3,7) &minus; (24 + 105) &asymp; 15, augmenté ; le lactate oriente vers une origine lactique. Le professeur utilise ces références : HCO<sub>3</sub><sup>-</sup> 25, lactate &lt; 1,3 mmol/L, créatinine &lt; 1,2 mg/dL, chlore &le; 110.</p>
<div class="trap"><b>Piège.</b> Un bicarbonate bas n'est pas toujours une acidose métabolique : c'est aussi la compensation d'une alcalose respiratoire chronique. Il ne descend alors jamais sous 10 et le pH reste du côté alcalin (diapositive 65).</div>

<h3>3. Acidose respiratoire</h3>
<div class="atexam"><b>À l'examen.</b> Le calcul aigu ou chronique (2011, 2014, 2015) et « pourquoi une hypochlorémie dans l'acidose respiratoire chronique compensée, que devient le trou anionique ? » (2012, 2018).</div>
<p>L'acidose respiratoire est l'accumulation de CO<sub>2</sub> (<b>hypercapnie</b>, PaCO<sub>2</sub> &gt; 45 mmHg) par une ventilation insuffisante (diapositives 42 à 53).</p>
<p><b>Phase aiguë.</b> Quand la PaCO<sub>2</sub> monte, la réaction CO<sub>2</sub> + H<sub>2</sub>O &rarr; HCO<sub>3</sub><sup>-</sup> + H<sup>+</sup> se déplace vers la droite : des H<sup>+</sup> se forment (acidémie), avec un peu de bicarbonate, trop peu pour corriger le rapport. <b>Le pH baisse de 0,08 pour 10 mmHg de PaCO<sub>2</sub> en plus.</b> Ainsi, un pH de 7,24 en aigu pur correspond à une baisse de 0,16 (2 &times; 0,08), donc à 20 mmHg de plus : PaCO<sub>2</sub> &asymp; 60 mmHg. Avec une PaCO<sub>2</sub> de 85, un trouble aigu pur donnerait 7,40 &minus; 4,5 &times; 0,08 = 7,04 ; un pH réel de 7,15, plus proche de la normale, révèle une <b>composante chronique</b>.</p>
<p><b>Phase chronique.</b> Si l'hypercapnie dure, le rein compense en <b>3 à 5 jours</b> : le tubule proximal active l'échangeur Na<sup>+</sup>/H<sup>+</sup>, sécrète plus d'acide et réabsorbe plus de bicarbonate. Le bicarbonate monte et le pH se rapproche de la normale sans l'atteindre. En même temps, la <b>chlorémie baisse</b> : le chlore est échangé contre du bicarbonate dans les globules rouges, et la chlorurie augmente. Le bicarbonate gagné remplace le chlore perdu : le <b>trou anionique reste constant</b> (diapositives 44, 45 et 47).</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th></th><th>PaCO<sub>2</sub></th><th>pH</th><th>Na<sup>+</sup></th><th>Cl<sup>-</sup></th><th>HCO<sub>3</sub><sup>-</sup></th><th>TA</th></tr>
<tr><td><b>Normal</b></td><td>40</td><td>7,40</td><td>140</td><td>106</td><td>24</td><td>10</td></tr>
<tr><td><b>Aiguë</b></td><td>80</td><td>7,17</td><td>142</td><td>104</td><td>28</td><td>10</td></tr>
<tr><td><b>Chronique</b></td><td>80</td><td>7,28</td><td>140</td><td><b>94</b></td><td><b>36</b></td><td>10</td></tr>
</table></div>
<p>Lecture du tableau (diapositive 47, TA calculé sans le potassium) : à PaCO<sub>2</sub> égale, le patient chronique a retenu 12 mmol/L de bicarbonate, perdu autant de chlore, et son pH est meilleur. En aigu, le bicarbonate ne monte que de quelques mmol/L.</p>
<p><b>Alcalose post-hypercapnique</b> (diapositive 46). Si l'on corrige brutalement la ventilation d'un hypercapnique chronique, la PaCO<sub>2</sub> se normalise en minutes mais le bicarbonate retenu reste élevé : une <b>alcalose métabolique</b> apparaît. On la traite par un apport de chlore (KCl ou NaCl) ou par l'<b>acétazolamide</b>, inhibiteur de l'anhydrase carbonique qui fait éliminer le bicarbonate dans l'urine.</p>
<p><b>Causes</b> (diapositives 48 à 51) : une <b>production de CO<sub>2</sub> accrue</b> (fièvre, hyperthyroïdie), rarement suffisante car la ventilation augmente en même temps, sauf quand le poumon (BPCO) ou les muscles respiratoires ne suivent pas ; une <b>baisse de la ventilation minute</b> (atteinte cérébrale, morphiniques, atteinte nerveuse périphérique ou de la jonction neuromusculaire ; après une opération, atélectasie ou pneumonie, deux pistes des corrigés) ; une <b>augmentation de l'espace mort</b>, volume ventilé qui ne participe pas aux échanges (asthme, broncho- et pneumopathies). <b>Conséquences</b> (diapositives 52 et 53) : du trémor et de la somnolence au coma, avec <b>œdème cérébral</b> parce que le CO<sub>2</sub> dilate les vaisseaux cérébraux ; tachycardie par les catécholamines et, si l'acidose est sévère, baisse de la contractilité ; baisse de l'affinité de l'hémoglobine pour l'O<sub>2</sub> ; rétention hydrosodée en cas d'hypercapnie chronique.</p>

<h3>4. Alcalose respiratoire</h3>
<div class="atexam"><b>À l'examen.</b> « Hyperlactatémie avec alcalémie : pourquoi ? » (2014) et le trouble mixte de janvier 2015, repéré grâce à la règle du 0,4.</div>
<p>L'alcalose respiratoire est la baisse de la PaCO<sub>2</sub> (<b>hypocapnie</b>, &lt; 35 mmHg) par une <b>hyperventilation</b> : du CO<sub>2</sub> est éliminé, des H<sup>+</sup> sont consommés et le pH monte ; après une dizaine de minutes, des H<sup>+</sup> sortent des cellules et le bicarbonate baisse un peu (diapositives 54 et 55).</p>
<p><b>Lactate modérément élevé sans acidémie.</b> L'alcalose stimule la <b>phosphofructokinase</b>, enzyme clé de la glycolyse, qui produit alors plus de pyruvate et de lactate ; les cellules excrètent aussi plus de lactate et le foie en capte moins (diapositives 56 et 57). <b>Effets ioniques</b> (diapositive 58) : le <b>Ca<sup>2+</sup> ionisé baisse</b>, d'où la <b>tétanie</b> d'hyperventilation ; le K<sup>+</sup> monte brièvement puis <b>baisse de 0,3 mEq/L par hausse de pH de 0,1</b>, en entrant dans les cellules ; le phosphate baisse aussi.</p>
<div class="key"><b>Compensation chronique : le bicarbonate baisse de 0,4 &times; la baisse de PaCO<sub>2</sub></b> (le rein sécrète moins de H<sup>+</sup> ; début après 2 h, maximum en 2 à 3 jours, diapositive 59). Avec une PaCO<sub>2</sub> à 28 (12 de moins), le bicarbonate attendu est &asymp; 24 &minus; 0,4 &times; 12 &asymp; 19 ; un bicarbonate plus bas signale une <b>acidose métabolique</b> associée.</div>
<p><b>Causes</b> (diapositive 60) : stimulation <b>périphérique</b> de la ventilation par l'<b>hypoxémie</b> (maladie respiratoire, insuffisance cardiaque, hypotension, anémie sévère) ou une maladie pulmonaire (pneumonie, embolie, fibrose, œdème pulmonaire) ; stimulation <b>centrale</b> (cause psychiatrique, grossesse, sepsis, fièvre). <b>Conséquences</b> : hyperexcitabilité nerveuse (vertiges, crampes, paresthésies, convulsions), arythmies par l'hypokaliémie. <b>Traitement</b> : celui de la cause.</p>

<h3>5. Acidose métabolique</h3>
<div class="atexam"><b>À l'examen.</b> La partie la plus interrogée après la démarche (2011 à 2025) : calcul du trou anionique et ses causes, trou anionique urinaire, lactate qui reste élevé, bicarbonate qui aggrave, acidocétose.</div>
<div class="tip"><b>Conventions.</b> <b>Trou anionique (TA)</b> : anions plasmatiques non dosés (voir plus bas). <b>Hyperchlorémique</b> : avec un chlore élevé. <b>Ammoniogenèse</b> : production d'ammoniac par le tubule, qui élimine les H<sup>+</sup> sous forme d'ammonium (NH<sub>4</sub><sup>+</sup>). <b>Acidité titrable</b> : H<sup>+</sup> éliminés fixés sur les phosphates et sulfates urinaires.</div>
<h4>Définition et réponses de l'organisme</h4>
<p>Acidose métabolique : <b>bicarbonate &lt; 22 mEq/L</b>. Deux mécanismes seulement (diapositive 64) : le bicarbonate est <b>consommé</b> par un acide ajouté, dont l'anion non dosé prend sa place (<b>TA élevé</b>), ou il est <b>perdu</b> par les selles ou les urines, et le chlore prend sa place (<b>TA normal, hyperchlorémique</b>). Les réponses de l'organisme, de la plus rapide à la plus lente (diapositives 66 à 69) :</p>
<ul>
<li>tamponnement par le bicarbonate, qui produit du CO<sub>2</sub> ;</li>
<li>tamponnement intracellulaire : les H<sup>+</sup> entrent dans les cellules en échange de K<sup>+</sup> (<b>hyperkaliémie</b>) ; les cellules les rejettent par l'échangeur Na<sup>+</sup>/H<sup>+</sup> et des ATPases, ce qui demande de l'énergie, si bien qu'en cas de choc le pH intracellulaire n'est plus protégé ;</li>
<li><b>hyperventilation</b> en quelques minutes (respiration ample) : la PaCO<sub>2</sub> baisse de <b>1,2 mmHg par mEq/L</b> de bicarbonate perdu, jusqu'à 10 à 15 mmHg ; une PaCO<sub>2</sub> plus haute que prévu signale une défaillance respiratoire ;</li>
<li>freinage de la phosphofructokinase, qui produit moins de lactate ;</li>
<li>en quelques jours, excrétion rénale de H<sup>+</sup> jusqu'à <b>200 à 250 mEq/j</b>, par récupération du bicarbonate, ammoniogenèse et acidité titrable.</li>
</ul>
<p><b>Conséquences</b> (diapositive 70) : sous un pH de <b>7,1</b>, la contractilité cardiaque baisse et une <b>vasoplégie</b> (perte du tonus vasculaire) s'installe, parce que les récepteurs adrénergiques se désensibilisent ; s'y ajoutent l'hyperkaliémie et une résistance à l'insuline.</p>
<h4>Le trou anionique sanguin</h4>
<div class="key"><b>TA = (Na<sup>+</sup> + K<sup>+</sup>) &minus; (Cl<sup>-</sup> + HCO<sub>3</sub><sup>-</sup>) = 10 &plusmn; 2 mmol/L</b> (diapositive 72).<br>
<b>TA corrigé = TA + 0,25 &times; (40 &minus; albumine en g/L)</b> (diapositive 73).</div>
<p>Le plasma est électriquement neutre, mais l'ionogramme ne dose que Na<sup>+</sup>, K<sup>+</sup>, Cl<sup>-</sup> et HCO<sub>3</sub><sup>-</sup> : le TA représente les anions non dosés (albumine surtout, phosphates, sulfates, lactate, corps cétoniques). Il <b>augmente quand un acide s'accumule</b> (figure 3). L'albumine étant le principal anion non dosé, une hypoalbuminémie abaisse le TA et peut cacher un acide : un TA de 12 avec une albumine à 20 g/L donne un TA corrigé de 17. Le professeur admet un TA bas comme normal : en janvier 2017, un TA de 5 chez un patient très transfusé (Cl 114) concluait à une acidose hyperchlorémique.</p>
<figure class="fig"><svg class="big" viewBox="0 0 760 330" role="img" aria-label="Ionogrammes comparés : normal, acidose à trou anionique élevé, acidose hyperchlorémique">
<g text-anchor="middle">
<text class="tb" x="125" y="20">Normal</text>
<rect class="bB" x="60" y="34" width="62" height="248"/><text class="tb" x="91" y="150">Na⁺+K⁺</text><text class="ts" x="91" y="168">142</text>
<rect class="bC" x="128" y="34" width="62" height="187"/><text class="tb" x="159" y="122">Cl⁻</text><text class="ts" x="159" y="140">108</text>
<rect class="bD" x="128" y="221" width="62" height="42"/><text class="ts" x="159" y="246">HCO₃⁻ 24</text>
<rect class="bx" x="128" y="263" width="62" height="19"/><text class="ts" x="159" y="277">TA 10</text>
<text class="tb" x="380" y="20">Acide ajouté : TA élevé</text>
<rect class="bB" x="315" y="34" width="62" height="248"/><text class="tb" x="346" y="150">Na⁺+K⁺</text><text class="ts" x="346" y="168">142</text>
<rect class="bC" x="383" y="34" width="62" height="187"/><text class="tb" x="414" y="122">Cl⁻</text><text class="ts" x="414" y="140">108</text>
<rect class="bD" x="383" y="221" width="62" height="21"/><text class="ts" x="414" y="236">HCO₃⁻ 12</text>
<rect class="bA" x="383" y="242" width="62" height="40"/><text class="ts" x="414" y="266">TA 22</text>
<text class="tb" x="635" y="20">Bicarbonate perdu : TA normal</text>
<rect class="bB" x="570" y="34" width="62" height="248"/><text class="tb" x="601" y="150">Na⁺+K⁺</text><text class="ts" x="601" y="168">142</text>
<rect class="bC" x="638" y="34" width="62" height="208"/><text class="tb" x="669" y="132">Cl⁻</text><text class="ts" x="669" y="150">120</text>
<rect class="bD" x="638" y="242" width="62" height="21"/><text class="ts" x="669" y="257">HCO₃⁻ 12</text>
<rect class="bx" x="638" y="263" width="62" height="19"/><text class="ts" x="669" y="277">TA 10</text>
<text class="ts" x="125" y="306">cations = anions</text>
<text class="ts" x="380" y="306">l'anion de l'acide remplace HCO₃⁻</text>
<text class="ts" x="635" y="306">le Cl⁻ remplace HCO₃⁻</text>
</g>
</svg>
<figcaption>Figure 3. Pourquoi le TA distingue les deux familles d'acidose métabolique (valeurs illustratives). Chaque paire de colonnes a la même hauteur, car le plasma est neutre. Au centre, un acide est ajouté : son anion non dosé remplace le bicarbonate, le TA monte. À droite, le bicarbonate est perdu : le chlore le remplace, le TA reste normal.</figcaption></figure>
<div class="tbl-wrap"><table class="tbl">
<tr><th>TA augmenté : un acide est ajouté</th><th>TA normal : acidose hyperchlorémique</th></tr>
<tr><td>1. <b>Acidose lactique</b><br>2. <b>Insuffisance rénale</b><br>3. <b>Acidocétose</b> (diabétique)<br>4. <b>Intoxication</b> : salicylés, éthylène glycol, méthanol</td>
<td>1. <b>Excès de solutés chlorés</b> (NaCl 0,9 %, transfusions massives)<br>2. <b>Compensation d'une alcalose respiratoire</b><br>3. <b>Perte de bicarbonate</b> digestive ou urinaire</td></tr>
</table></div>
<p>C'est la classification de la diapositive 74, celle des corrigés : devant un TA augmenté, on cite les <b>quatre diagnostics différentiels</b>, puis on tranche avec le lactate, la créatinine, la glycémie et les corps cétoniques (le trou osmolaire du chapitre 10.1 repère le méthanol et l'éthylène glycol).</p>
<h4>TA normal : perte digestive ou rénale, et trou anionique urinaire</h4>
<p>La perte de bicarbonate est <b>digestive</b> (diarrhée, aspiration digestive : 50 à 70 mEq/L de bicarbonate dans les sécrétions distales) ou <b>urinaire</b> (acétazolamide, acidoses tubulaires, état post-hypercapnique). Elle entraîne aussi sodium et eau ; pour défendre la volémie, le rein retient du NaCl, et le chlore retenu remplace le bicarbonate : d'où l'hyperchlorémie (diapositives 76 et 77). Pour savoir si le rein est la victime ou la cause, on estime sa réponse : un rein sain en acidose élimine beaucoup d'<b>ammonium</b>, que l'on ne dose pas, mais l'ammonium sort accompagné de chlore, que l'on dose.</p>
<div class="key"><b>TA urinaire = Na<sup>+</sup> + K<sup>+</sup> &minus; Cl<sup>-</sup></b> urinaires, normal de &minus;30 à +20 (diapositive 78).<br>
<b>Perte digestive</b> : beaucoup de NH<sub>4</sub><sup>+</sup>, donc de Cl<sup>-</sup> : <b>TA urinaire &lt; 0</b>, pH urinaire &lt; 5,5. <b>Perte rénale</b> (acidose tubulaire) : peu de NH<sub>4</sub><sup>+</sup> et de Cl<sup>-</sup> : <b>TA urinaire &gt; 0</b>.</div>
<p>Les <b>acidoses tubulaires rénales</b> sont des atteintes du tubule : types 1 et 4 distaux, types 2 et 3 proximaux (diapositive 85). La forme <b>distale</b> donne un <b>pH urinaire &ge; 5,3</b> (le rein n'acidifie plus l'urine), une <b>hypokaliémie</b> et une <b>hypercalciurie</b> : l'os tamponne les H<sup>+</sup> en libérant son calcium, qui forme des <b>calculs urinaires</b> (diapositives 87 et 88). Causes : atteinte auto-immune de la pompe H<sup>+</sup>-ATPase, médicaments (amphotéricine B, lithium) ; pour les formes proximales, l'amylose, le syndrome de Sjögren, la maladie de Wilson (diapositives 86 et 89).</p>
<h4>TA élevé : l'acidose lactique</h4>
<p>Le lactate humain est la forme <b>L</b> ; la forme <b>D</b> vient des bactéries intestinales en cas de pullulation (diapositive 94). Plus le lactate est haut, plus la mortalité en réanimation l'est, et sa baisse dans les premières heures est de bon pronostic (diapositives 95 à 97). Mais le professeur insiste : le lactate <b>n'est pas seulement un marqueur d'hypoxie</b> (diapositives 98 à 108, figure 4).</p>
<figure class="fig"><svg class="big" viewBox="0 0 760 270" role="img" aria-label="Mécanismes de l'hyperlactatémie : production augmentée anaérobie ou aérobie, clairance diminuée">
<rect class="bx" x="290" y="8" width="180" height="38" rx="10"/><text class="th" x="380" y="33" text-anchor="middle">Hyperlactatémie</text>
<path class="ar" d="M330 48 L210 78"/><path class="ar" d="M430 48 L560 78"/>
<rect class="bA" x="90" y="80" width="240" height="36" rx="8"/><text class="tb" x="210" y="104" text-anchor="middle">Production augmentée</text>
<rect class="bB" x="440" y="80" width="240" height="36" rx="8"/><text class="tb" x="560" y="104" text-anchor="middle">Clairance diminuée</text>
<path class="ar" d="M170 118 L110 146"/><path class="ar" d="M250 118 L310 146"/><path class="ar" d="M560 118 V146"/>
<rect class="bx" x="10" y="148" width="200" height="110" rx="8"/><text class="tb" x="110" y="170" text-anchor="middle">Anaérobie</text>
<text class="t" x="110" y="196" text-anchor="middle">hypoxie tissulaire</text><text class="t" x="110" y="220" text-anchor="middle">métabolisme accru</text><text class="t" x="110" y="240" text-anchor="middle">des globules blancs</text>
<rect class="bx" x="220" y="148" width="200" height="110" rx="8"/><text class="tb" x="320" y="170" text-anchor="middle">Aérobie</text>
<text class="t" x="320" y="196" text-anchor="middle">glycolyse accélérée</text><text class="t" x="320" y="218" text-anchor="middle">(catécholamines…)</text><text class="t" x="320" y="242" text-anchor="middle">PDH inhibée (thiamine)</text>
<rect class="bx" x="460" y="148" width="200" height="110" rx="8"/><text class="tb" x="560" y="170" text-anchor="middle">Foie</text>
<text class="t" x="560" y="196" text-anchor="middle">fonction hépatique</text><text class="t" x="560" y="216" text-anchor="middle">altérée</text><text class="t" x="560" y="242" text-anchor="middle">débit sanguin hépatique ↓</text>
</svg>
<figcaption>Figure 4. Les trois mécanismes d'une hyperlactatémie, d'après De Backer (diapositive 95) : production anaérobie, production aérobie, ou clairance hépatique diminuée. PDH : pyruvate déshydrogénase.</figcaption></figure>
<p>Avec de l'oxygène, la <b>pyruvate déshydrogénase</b> (PDH) transforme le pyruvate en acétyl-CoA pour le cycle de Krebs ; elle a besoin de <b>thiamine</b> (vitamine B1). Sans oxygène, ou si la PDH est bloquée, le pyruvate devient du lactate. D'où des productions de lactate <b>en présence d'oxygène</b> :</p>
<ul>
<li>le <b>déficit en thiamine</b> (après chirurgie cardiaque, dans le choc septique ; chez les carencés, la thiamine fait baisser le lactate) ;</li>
<li>les <b>catécholamines</b> : l'adrénaline, par le récepteur &beta;-adrénergique et l'AMPc, active la Na<sup>+</sup>/K<sup>+</sup>-ATPase, qui consomme l'ATP de la glycolyse ; la glycolyse s'accélère et produit du lactate (l'ouabaïne, qui bloque la pompe, fait baisser ce lactate) ;</li>
<li>le <b>cancer</b> (glycolyse emballée) et l'<b>alcalose</b> (phosphofructokinase stimulée).</li>
</ul>
<p>S'y ajoute la baisse de <b>clairance par le foie</b>. En pratique, après une opération, on évoque un choc septique, une ischémie digestive ou une fistule (pistes des corrigés). C'est pourquoi un lactate peut rester élevé alors que la volémie et le transport d'oxygène ont été corrigés.</p>
<h4>TA élevé : les autres causes</h4>
<p><b>Acidocétose</b> (diapositive 110). Sans insuline, les acides gras affluent au foie ; leur &beta;-oxydation produit de l'acétyl-CoA en excès, transformé (via l'HMG-CoA) en <b>acétoacétate</b> et <b>3-hydroxybutyrate</b>, des acides qui consomment le bicarbonate et augmentent le TA. L'acétone donne une haleine fruitée (« pomme de reinette ») et les corps cétoniques se recherchent rapidement dans les urines par bandelette (deux éléments de la correction d'août 2025, absents des diapositives). Devant une glycémie très élevée avec coma, on distingue l'acidocétose (TA augmenté, corps cétoniques) du coma hyperosmolaire (osmolalité très élevée, peu de cétose ; chapitre 10.1, partie 2).</p>
<p><b>Causes exogènes</b> (diapositive 111) : méthanol, éthylène glycol, metformine, propofol, salicylés, cyanure. <b>Insuffisance rénale</b> (diapositive 112) : l'acidose apparaît <b>tard</b>, car les néphrons restants excrètent chacun plus d'ammonium ; elle s'installe sous une <b>clairance de 50 mL/min</b> (moins de bicarbonate réabsorbé, moins d'acidité titrable).</p>
<p><b>Traitement</b> : celui de la <b>cause</b>. Le <b>bicarbonate de sodium</b> peut être donné, mais H<sup>+</sup> + HCO<sub>3</sub><sup>-</sup> &rarr; CO<sub>2</sub> + H<sub>2</sub>O : il produit du CO<sub>2</sub> qui doit être ventilé, sinon l'acidose s'aggrave (diapositive 113). Les corrigés précisent que ce CO<sub>2</sub> diffuse dans les cellules (acidose intracellulaire paradoxale), et que le bicarbonate de sodium apporte une surcharge de sodium et de volume et abaisse le Ca<sup>2+</sup> ionisé ; dans l'insuffisance rénale, on traite plutôt la cause, par l'épuration extrarénale (dialyse) (hors diapositives).</p>

<h3>6. Alcalose métabolique</h3>
<div class="atexam"><b>À l'examen.</b> Août 2025 : pH 7,66 ; PaCO<sub>2</sub> 41 ; HCO<sub>3</sub><sup>-</sup> 48 ; K 3,2 : quel désordre, quelle cause ?</div>
<p>Alcalose métabolique : <b>pH &gt; 7,45</b> par <b>perte de H<sup>+</sup></b> ou <b>accumulation de bicarbonate</b> (diapositive 115). Pour en trouver la cause, on dose le <b>chlore urinaire</b>, à distance des diurétiques (qui l'augmentent) : <b>&lt; 25 mEq/L</b>, état <b>hypovolémique</b> où le rein retient le NaCl (vomissements, aspiration gastrique) ; <b>&gt; 40 mEq/L</b>, état <b>hypervolémique</b> (hyperaldostéronisme primaire, charge en bicarbonate).</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Perte de H<sup>+</sup> (diapositive 116)</th><th>Rétention de bicarbonate (diapositive 117)</th></tr>
<tr><td><b>Digestive</b> : vomissements, aspiration nasogastrique (suc gastrique riche en HCl), antiacides, diarrhée chlorée<br><b>Rénale</b> : diurétiques de l'anse et thiazidiques, <b>syndrome de Conn</b> (avec hypokaliémie), régime pauvre en chlore, hypercalcémie et syndrome des buveurs de lait</td>
<td>Apport de bicarbonate<br><b>Transfusions massives</b> : le citrate des poches devient du bicarbonate (précision hors diapositive)<br><b>Alcalose de contraction</b> : l'hypovolémie active la rénine-angiotensine-aldostérone, qui fait réabsorber le bicarbonate</td></tr>
</table></div>
<p>Les diurétiques en sont la cause la plus fréquente (corrigé du cours : pH 7,51 ; PaCO<sub>2</sub> 41 ; HCO<sub>3</sub><sup>-</sup> 32,7).</p>
<h4>Pourquoi elle persiste</h4>
<p>Un rein normal élimine facilement un excès de bicarbonate. Si l'alcalose dure, trois facteurs l'en empêchent (diapositives 118 à 124, figure 5) :</p>
<ul>
<li><b>l'hypovolémie</b> : pour défendre la volémie, le rein réabsorbe du bicarbonate de sodium, et l'aldostérone active la pompe H<sup>+</sup>-ATPase distale (sécrétion de H<sup>+</sup>, récupération de bicarbonate) ;</li>
<li><b>l'hypochlorémie</b> : sans chlore, le cotransporteur Na<sup>+</sup>-K<sup>+</sup>-2Cl<sup>-</sup> de l'anse de Henle réabsorbe moins de Na<sup>+</sup>, l'aldostérone monte et le rein perd des H<sup>+</sup> (<b>acidurie paradoxale</b> : urines acides chez un patient alcalémique) ; et l'échangeur distal HCO<sub>3</sub><sup>-</sup>/Cl<sup>-</sup>, qui sécrète le bicarbonate contre du chlore, tourne au ralenti ;</li>
<li><b>l'hypokaliémie</b> : le K<sup>+</sup> sort des cellules contre des H<sup>+</sup>, les cellules tubulaires s'acidifient et sécrètent plus de H<sup>+</sup> ; la H<sup>+</sup>-K<sup>+</sup>-ATPase distale réabsorbe du K<sup>+</sup> en sécrétant des H<sup>+</sup> ; l'hypokaliémie réduit aussi l'excrétion de bicarbonate.</li>
</ul>
<figure class="fig"><svg class="big" viewBox="0 0 760 300" role="img" aria-label="Le cercle vicieux qui entretient l'alcalose métabolique après des vomissements">
<rect class="bx" x="250" y="6" width="260" height="44" rx="10"/><text class="tb" x="380" y="26" text-anchor="middle">Vomissements</text><text class="ts" x="380" y="42" text-anchor="middle">perte de HCl, d'eau et de K⁺</text>
<path class="ar" d="M300 52 L150 92"/><path class="ar" d="M380 52 V92"/><path class="ar" d="M460 52 L610 92"/>
<rect class="bB" x="40" y="94" width="220" height="40" rx="8"/><text class="tb" x="150" y="119" text-anchor="middle">Hypovolémie</text>
<rect class="bC" x="270" y="94" width="220" height="40" rx="8"/><text class="tb" x="380" y="119" text-anchor="middle">Hypochlorémie</text>
<rect class="bD" x="500" y="94" width="220" height="40" rx="8"/><text class="tb" x="610" y="119" text-anchor="middle">Hypokaliémie</text>
<path class="ar" d="M150 136 L270 172"/><path class="ar" d="M380 136 V172"/><path class="ar" d="M610 136 L490 172"/>
<rect class="bx" x="170" y="174" width="420" height="58" rx="10"/><text class="tb" x="380" y="196" text-anchor="middle">Aldostérone ↑ et rein qui retient le bicarbonate</text><text class="ts" x="380" y="218" text-anchor="middle">H⁺ sécrétés (acidurie paradoxale), HCO₃⁻ réabsorbé, peu excrété</text>
<path class="ar" d="M380 234 V258"/>
<rect class="bA" x="230" y="260" width="300" height="34" rx="8"/><text class="tb" x="380" y="282" text-anchor="middle">L'alcalose métabolique persiste</text>
</svg>
<figcaption>Figure 5. Pourquoi l'alcalose des vomissements s'entretient : hypovolémie, hypochlorémie et hypokaliémie poussent le rein à retenir le bicarbonate. D'où le traitement : rendre du sodium, du chlore et du potassium.</figcaption></figure>
<p><b>Compensation</b> : hypoventilation, la PaCO<sub>2</sub> monte ; une PaCO<sub>2</sub> restée normale (cas de 2025) signifie une alcalose non compensée. <b>Traitement</b> (diapositive 126) : la cause d'abord ; <b>NaCl</b> si hypovolémie, <b>KCl</b> si hypokaliémie ; <b>spironolactone</b> si hyperaldostéronisme ; <b>acétazolamide</b> pour éliminer le bicarbonate ; <b>HCl</b> en dernier recours, rarement.</p>

<h3>7. Dysnatrémies</h3>
<div class="atexam"><b>À l'examen.</b> Très fréquent (2011, 2012, tuyaux) : établir le diagnostic d'une hyponatrémie (SIADH), juger l'urgence, la vitesse de correction, et calculer le déficit en eau d'une hypernatrémie.</div>
<div class="tip"><b>Conventions.</b> <b>Natrémie</b> normale : 135 à 145 mEq/L. Le Na<sup>+</sup> étant le principal osmole extracellulaire, la natrémie reflète surtout le rapport sodium / <b>eau</b> : hyponatrémie = excès relatif d'eau, hypernatrémie = manque relatif d'eau. <b>Volémie</b> : volume sanguin, estimé cliniquement (pression, pouls, pli cutané, muqueuses, œdèmes). <b>ADH</b> (vasopressine) : fait réabsorber l'eau au tube collecteur, par les aquaporines (chapitre 10.1). <b>Osmolalité urinaire</b> : concentration de l'urine, en mOsm/kg.</div>
<h4>Hypernatrémie (Na<sup>+</sup> &gt; 145)</h4>
<p>Elle s'accompagne <b>toujours d'une hyperosmolarité</b>, donc d'une <b>déshydratation cellulaire</b>, et souvent d'un déficit de volume. Son symptôme est la <b>soif</b> : elle ne survient que chez qui ne peut pas boire (âges extrêmes, patient dépendant), sauf diurèse osmotique (diapositives 5 et 6). L'<b>osmolalité urinaire</b> oriente (diapositive 7) : <b>&gt; 600</b>, le rein concentre au maximum, il manque des apports face à des pertes extrarénales ; <b>300 à 600</b>, diurèse osmotique ou récupération d'une insuffisance rénale ; <b>&lt; 300</b>, le rein dilue malgré un plasma concentré, l'ADH manque : <b>diabète insipide</b>.</p>
<div class="key"><b>Déficit en eau = 0,6 &times; poids &times; (Na<sup>+</sup> &minus; 140) / 140</b> (litres à apporter, diapositive 8) : 0,6 &times; poids est l'eau totale, (Na &minus; 140)/140 la fraction qui manque. Pour 50 kg et Na<sup>+</sup> 160 : 30 &times; 20 / 140 &asymp; <b>4,3 L</b>.</div>
<p>La correction doit être <b>lente</b>, surtout si l'hypernatrémie est chronique (diapositive 9) : les neurones ont fabriqué des <b>osmoles idiogéniques</b> pour garder leur eau ; si l'on dilue trop vite le plasma, l'eau s'y précipite (<b>œdème cérébral</b>).</p>
<h4>Hyponatrémie (Na<sup>+</sup> &lt; 135) : le diagnostic par la volémie</h4>
<p>On évalue d'abord la <b>volémie</b> (diapositive 11), selon l'arbre de Schrier (figure 6), puis le <b>sodium urinaire</b>.</p>
<figure class="fig"><svg class="big" viewBox="0 0 760 440" role="img" aria-label="Arbre diagnostique de l'hyponatrémie selon la volémie, d'après Schrier 2008">
<rect class="bx" x="270" y="6" width="220" height="36" rx="10"/><text class="th" x="380" y="30" text-anchor="middle">Hyponatrémie</text>
<path class="ar" d="M300 44 L130 70"/><path class="ar" d="M380 44 V70"/><path class="ar" d="M460 44 L630 70"/>
<rect class="bD" x="10" y="72" width="240" height="62" rx="8"/><text class="tb" x="130" y="94" text-anchor="middle">Hypovolémie</text><text class="ts" x="130" y="112" text-anchor="middle">manque de Na et d'eau</text><text class="ts" x="130" y="127" text-anchor="middle">eau ↓, Na total ↓↓</text>
<rect class="bC" x="260" y="72" width="240" height="62" rx="8"/><text class="tb" x="380" y="94" text-anchor="middle">Euvolémie</text><text class="ts" x="380" y="112" text-anchor="middle">excès d'eau</text><text class="ts" x="380" y="127" text-anchor="middle">eau ↑, Na total normal</text>
<rect class="bB" x="510" y="72" width="240" height="62" rx="8"/><text class="tb" x="630" y="94" text-anchor="middle">Hypervolémie</text><text class="ts" x="630" y="112" text-anchor="middle">excès de Na et d'eau</text><text class="ts" x="630" y="127" text-anchor="middle">eau ↑↑, Na total ↑</text>
<path class="ar" d="M80 136 V152"/><path class="ar" d="M190 136 V152"/><path class="ar" d="M380 136 V152"/><path class="ar" d="M570 136 V152"/><path class="ar" d="M690 136 V152"/>
<g text-anchor="middle">
<rect class="bx" x="10" y="154" width="120" height="150" rx="6"/><text class="tb" x="70" y="172">Pertes rénales</text><text class="ts" x="70" y="192">diurétiques</text><text class="ts" x="70" y="208">déficit en miné-</text><text class="ts" x="70" y="222">ralocorticoïdes</text><text class="ts" x="70" y="238">néphropathie</text><text class="ts" x="70" y="252">avec perte de sel</text><text class="ts" x="70" y="268">acidose tubulaire</text><text class="ts" x="70" y="284">diurèse osmotique</text>
<rect class="bx" x="135" y="154" width="115" height="150" rx="6"/><text class="tb" x="192" y="172">Pertes</text><text class="tb" x="192" y="188">extrarénales</text><text class="ts" x="192" y="208">vomissements</text><text class="ts" x="192" y="224">diarrhée</text><text class="ts" x="192" y="240">« 3ᵉ secteur »,</text><text class="ts" x="192" y="254">brûlures</text><text class="ts" x="192" y="270">pancréatite</text><text class="ts" x="192" y="286">muscle traumatisé</text>
<rect class="bx" x="260" y="154" width="240" height="150" rx="6"/><text class="ts" x="380" y="176">déficit en glucocorticoïdes</text><text class="ts" x="380" y="194">hypothyroïdie</text><text class="ts" x="380" y="212">douleur</text><text class="ts" x="380" y="230">troubles psychiatriques</text><text class="ts" x="380" y="248">médicaments</text><text class="tb" x="380" y="272">SIADH</text><text class="ts" x="380" y="290">(sécrétion inappropriée d'ADH)</text>
<rect class="bx" x="510" y="154" width="120" height="150" rx="6"/><text class="ts" x="570" y="190">syndrome</text><text class="ts" x="570" y="206">néphrotique</text><text class="ts" x="570" y="230">insuffisance</text><text class="ts" x="570" y="246">cardiaque</text><text class="ts" x="570" y="270">cirrhose</text>
<rect class="bx" x="635" y="154" width="115" height="150" rx="6"/><text class="ts" x="692" y="206">insuffisance</text><text class="ts" x="692" y="222">rénale aiguë</text><text class="ts" x="692" y="238">ou chronique</text>
<path class="ar" d="M70 306 V322"/><path class="ar" d="M192 306 V322"/><path class="ar" d="M380 306 V322"/><path class="ar" d="M570 306 V322"/><path class="ar" d="M692 306 V322"/>
<text class="tb" x="70" y="340">Na u &gt; 20</text><text class="tb" x="192" y="340">Na u &lt; 10</text><text class="tb" x="380" y="340">Na u &gt; 20</text><text class="tb" x="570" y="340">Na u &lt; 10</text><text class="tb" x="692" y="340">Na u &gt; 20</text>
<rect class="bD" x="30" y="368" width="200" height="36" rx="8"/><text class="tb" x="130" y="391">NaCl isotonique</text>
<rect class="bC" x="280" y="368" width="200" height="36" rx="8"/><text class="tb" x="380" y="391">Restriction hydrique</text>
<rect class="bB" x="530" y="368" width="200" height="36" rx="8"/><text class="tb" x="630" y="391">Restriction de Na et d'eau</text>
<text class="ts" x="380" y="430">Na u : sodium urinaire, en mmol/L</text>
</g>
</svg>
<figcaption>Figure 6. Démarche devant une hyponatrémie, d'après Schrier (diapositive 12). Le sodium urinaire dit si le rein retient le sodium (&lt; 10 mmol/L : rein sain qui défend la volémie) ou le laisse partir (&gt; 20 mmol/L). Chaque branche a son traitement : sel pour l'hypovolémique, restriction d'eau pour l'euvolémique, restriction de sel et d'eau pour l'hypervolémique.</figcaption></figure>
<p>L'<b>hypovolémique</b> a perdu plus de sodium que d'eau : sodium urinaire élevé si la perte est rénale (diurétiques, manque d'aldostérone comme dans l'Addison), bas si elle est digestive ou cutanée. L'<b>euvolémique</b> a trop d'eau avec un sodium total normal, sans œdème ni déshydratation : c'est le domaine du <b>SIADH</b>. L'<b>hypervolémique</b> a des œdèmes : il retient sodium et plus encore eau (insuffisance cardiaque, cirrhose, syndrome néphrotique, insuffisance rénale).</p>
<h4>Le SIADH (sécrétion inappropriée d'ADH)</h4>
<p>L'ADH est sécrétée alors que le plasma est déjà dilué et la volémie normale : le rein réabsorbe une eau qu'il devrait éliminer. Critères essentiels (Ellison, diapositive 13) : osmolalité plasmatique <b>&lt; 275</b> ; urines <b>trop concentrées</b> pour la situation (osmolalité urinaire <b>&gt; 100</b>) ; <b>euvolémie</b> clinique ; <b>sodium urinaire &gt; 40 mmol/L</b> ; fonctions <b>thyroïdienne et surrénalienne normales</b> (l'hypothyroïdie et le déficit en cortisol donnent le même tableau) ; pas de diurétique récent.</p>
<p><b>Causes</b> (diapositive 14) : atteintes du <b>système nerveux central</b> (<b>traumatisme crânien</b>, hémorragie, méningite, tumeur) ; <b>cancers</b>, surtout bronchique à petites cellules ; <b>maladies pulmonaires</b> (pneumonie, tuberculose, ventilation en pression positive) ; <b>médicaments</b> (antidépresseurs, carbamazépine, certaines chimiothérapies, desmopressine) ; <b>douleur, nausées, stress</b>, notamment après une opération.</p>
<p><b>Traitements</b> (diapositives 15 à 19) : le SIADH ne se corrige pas par du NaCl 0,9 % mais par la <b>restriction hydrique</b> ; puis les <b>diurétiques</b> ; les <b>antagonistes des récepteurs V2</b> (vaptans), qui empêchent l'ADH d'agir au tube collecteur ; l'<b>urée par la bouche</b>, qui augmente un peu la diurèse en modifiant le gradient de la médullaire et diminue l'excrétion de Na<sup>+</sup> : le patient élimine de l'eau et garde son sel.</p>
<h4>Risques et vitesse de correction</h4>
<p>Les risques dépendent de la <b>sévérité</b> et de la <b>vitesse d'installation</b> (diapositive 20). Une hyponatrémie modérée donne céphalées, léthargie, nausées, troubles du comportement ; une hyponatrémie <b>sévère</b> donne obnubilation, coma et convulsions : c'est une <b>urgence</b>. Devant une natrémie très basse avec confusion, on demande l'osmolalité plasmatique, on évalue la volémie, on dose sodium et osmolalité urinaires, la TSH et le cortisol. La figure 7 explique les règles de correction.</p>
<figure class="fig"><svg class="big" viewBox="0 0 760 250" role="img" aria-label="Adaptation du neurone à l'hyponatrémie et risque de démyélinisation osmotique">
<g text-anchor="middle">
<text class="tb" x="95" y="20">① État normal</text>
<circle class="bx" cx="95" cy="100" r="46"/><text class="ts" x="95" y="96">osmoles</text><text class="ts" x="95" y="112">équilibrées</text>
<text class="ts" x="95" y="170">pas de mouvement</text><text class="ts" x="95" y="186">d'eau</text>
<text class="tb" x="285" y="20">② Hyponatrémie aiguë</text>
<circle class="bB" cx="285" cy="100" r="60"/><path class="ar" d="M205 100 H222"/><path class="ar" d="M365 100 H348"/>
<text class="ts" x="285" y="104">l'eau entre</text>
<text class="ts" x="285" y="182">œdème cérébral</text><text class="ts" x="285" y="198">(urgence)</text>
<text class="tb" x="475" y="20">③ Adaptation (jours)</text>
<circle class="bx" cx="475" cy="100" r="46"/><path class="ar" d="M521 80 L548 64"/><text class="ts" x="552" y="58" text-anchor="start">osmoles</text>
<text class="ts" x="475" y="96">K⁺, Na⁺ puis</text><text class="ts" x="475" y="112">osmoles organiques</text>
<text class="ts" x="475" y="170">expulsés : le volume</text><text class="ts" x="475" y="186">revient à la normale</text>
<text class="tb" x="665" y="20">④ Correction trop rapide</text>
<circle class="bA" cx="665" cy="100" r="32"/><path class="ar" d="M665 70 V40"/><path class="ar" d="M697 100 H730"/><path class="ar" d="M633 100 H600"/>
<text class="ts" x="665" y="104">l'eau sort</text>
<text class="ts" x="665" y="170">démyélinisation</text><text class="ts" x="665" y="186">osmotique</text><text class="ts" x="665" y="202">(myélinolyse pontine)</text>
</g>
<text class="ts" x="10" y="238">Le neurone, privé de ses osmoles, se retrouve dans un plasma redevenu « trop concentré » pour lui.</text>
</svg>
<figcaption>Figure 7. Le neurone face à l'hyponatrémie, d'après Vaidya (diapositive 23). ② Une dilution brutale fait entrer l'eau : œdème cérébral. ③ En quelques jours, le neurone expulse des osmoles et retrouve son volume (forme chronique). ④ Si l'on remonte alors trop vite la natrémie, l'eau sort brutalement et la myéline est lésée.</figcaption></figure>
<div class="key"><b>Vitesse de correction</b> (diapositive 21). <b>Forme sévère</b> (urgence neurologique) : <b>NaCl hypertonique</b>, <b>1 mEq/L par heure pendant 6 à 8 h</b>. <b>Forme chronique</b> : <b>0,5 mEq/L par heure au maximum</b>.<br>
Trop vite : <b>myélinolyse pontine centrale</b> (démyélinisation du pont, dans le tronc cérébral), qui se manifeste <b>après quelques jours</b> par une paraparésie, une dysarthrie, une dysphagie et une altération de la conscience.</div>

`,
exercises: [
{ t: 'Gazométrie 1 (exercice du cours)', q: 'pH 7,33 ; PaCO<sub>2</sub> 37 mmHg ; HCO<sub>3</sub><sup>-</sup> 19,5 ; Na 140 ; K 2,4 ; Cl 107 ; glycémie 304 mg/dL ; lactate 7,2 mmol/L.',
  a: '<ol><li>pH 7,33 : <b>acidémie</b>.</li><li>HCO<sub>3</sub><sup>-</sup> bas, PaCO<sub>2</sub> légèrement basse : <b>acidose métabolique</b> avec début de compensation respiratoire.</li><li>TA = (140 + 2,4) &minus; (107 + 19,5) &asymp; <b>16 : augmenté</b>.</li><li>Diagnostics différentiels du TA augmenté : lactique, insuffisance rénale, acidocétose, toxiques. Ici lactate 7,2 (N &lt; 1,3) : <b>acidose lactique</b> ; glycémie 304 : rechercher aussi une acidocétose (corps cétoniques urinaires, haleine).</li></ol>' },
{ t: 'Gazométrie 2 (examen août 2025)', q: 'pH 7,66 ; PaO<sub>2</sub> 88 ; PaCO<sub>2</sub> 41 mmHg ; Na 137 ; K 3,2 ; Cl 107 ; HCO<sub>3</sub><sup>-</sup> 48 ; lactate 1,7. Quel désordre ? Une étiologie ?',
  a: '<b>Alcalémie sur alcalose métabolique</b> (HCO<sub>3</sub><sup>-</sup> 48, PaCO<sub>2</sub> normale donc pas encore de compensation). Étiologie : <b>vomissements</b> répétés ou aspiration gastrique (perte d\'HCl), avec hypokaliémie qui entretient l\'alcalose.' },
{ t: 'Gazométrie 3 (exercice du cours)', q: 'pH 7,33 ; PaCO<sub>2</sub> 69 mmHg ; HCO<sub>3</sub><sup>-</sup> 36,4.',
  a: 'Acidémie sur <b>acidose respiratoire</b>. Si aiguë : PaCO<sub>2</sub> +30 &rarr; pH attendu 7,40 &minus; 3 &times; 0,08 = 7,16. Or pH 7,33 : <b>acidose respiratoire chronique partiellement compensée</b> par rétention rénale de HCO<sub>3</sub><sup>-</sup> (36).' },
{ t: 'Gazométrie 4 (exercice du cours)', q: 'pH 7,12 ; PaCO<sub>2</sub> 60 ; HCO<sub>3</sub><sup>-</sup> 12 ; Na 139 ; K 5 ; Cl 120.',
  a: 'Acidémie. Si l\'acidose respiratoire était seule : pH 7,24 attendu. Le pH est plus bas et HCO<sub>3</sub><sup>-</sup> est effondré : <b>acidose mixte</b>. TA = 144 &minus; 132 = 12 : normal, Cl 120 : composante métabolique <b>hyperchlorémique</b>.' },
{ t: 'Gazométrie 5 (examen janvier 2015)', q: 'Patient dyspnéique : pH 7,52 ; PaCO<sub>2</sub> 28 ; Na 135 ; K 3 ; HCO<sub>3</sub><sup>-</sup> 15 ; Cl 100 ; lactate 2,5.',
  a: 'Alcalémie, PaCO<sub>2</sub> basse : <b>alcalose respiratoire</b>. En chronique, HCO<sub>3</sub><sup>-</sup> devrait baisser de 0,4 &times; 12 &asymp; 5 (vers 19). Il est à 15 : il y a en plus une <b>acidose métabolique</b>. TA = 138 &minus; 115 = 23 : <b>augmenté</b> (lactate). Trouble mixte. Le lactate peut rester élevé malgré une correction de l\'oxygénation (production aérobie, thiamine, foie).' },
{ t: 'Natrémie (examen 2011)', q: 'Patiente de 50 kg, natrémie 160 mEq/L. Quel volume d\'eau faut-il apporter ?',
  a: 'Déficit en eau = 0,6 &times; 50 &times; (160 &minus; 140) / 140 = 30 &times; 0,143 &asymp; <b>4,3 L</b>, à corriger lentement (risque d\'œdème cérébral).' }
],
open: [
{ q: 'Un patient opéré d\'un traumatisme crânien, stabilisé, présente quelques jours plus tard à l\'USI une natrémie à 122 mEq/L ; il est agité et confus. (a) Diagnostic ? (b) Examens pour l\'étayer ? (c) Symptômes ? (d) Trois traitements et la vitesse de correction.', src: 'Examen août 2011',
  grid: ['Diagnostic : SIADH (hyponatrémie euvolémique post-traumatisme crânien)', 'Évaluation clinique de la volémie (euvolémie)', 'Osmolalité plasmatique basse et osmolalité urinaire inadaptée (> 100 mOsm/kg)', 'Natriurèse élevée ; TSH et cortisol normaux, pas de diurétique', 'Symptômes : céphalées, nausées, léthargie, confusion ; sévère : coma, convulsions', 'Restriction hydrique', 'NaCl hypertonique si forme sévère symptomatique', 'Antagoniste des récepteurs V2 (vaptan) ou urée per os', 'Vitesse : 1 mEq/L/h pendant 6-8 h si sévère, max 0,5 mEq/L/h si chronique', 'Risque de myélinolyse centropontine si correction trop rapide'] },
{ q: 'Patiente de 55 ans en postopératoire de colectomie : pH 7,21 ; PaCO<sub>2</sub> 45 ; PaO<sub>2</sub> 54 ; Na 139 ; Cl 108 ; K 4 ; HCO<sub>3</sub><sup>-</sup> 18. Analysez la gazométrie et donnez les diagnostics différentiels.', src: 'Examen avril 2011',
  grid: ['Acidémie (pH < 7,38)', 'HCO3- bas : acidose métabolique', 'PaCO2 attendue ≈ 40 − 1,2 × 6 ≈ 33 mmHg ; 45 mmHg = absence de compensation', 'Donc acidose mixte : métabolique + respiratoire (hypoventilation, PaO2 54 = hypoxémie)', 'TA = (139 + 4) − (108 + 18) = 17 : augmenté', 'Différentiel TA augmenté : acidose lactique (choc, sepsis postopératoire)', 'Insuffisance rénale aiguë', 'Acidocétose', 'Intoxications (méthanol, éthylène glycol, salicylés, metformine)', 'Démarche : lactate, créatinine, glycémie et cétonémie, osmolalité'] },
{ q: 'Décrivez la compensation d\'une acidose respiratoire : mécanisme, délai, évolution des ions et du trou anionique. Que se passe-t-il si on corrige brutalement la ventilation ?', src: 'Tuyaux',
  grid: ['Aigu : tampons, HCO3- +4 mmol/L par 7,5 mmHg, pH −0,08 par 10 mmHg', 'Compensation rénale en 3 à 5 jours si rein normal', 'Activation de l\'échangeur Na+/H+ proximal, sécrétion distale de H+', 'Résorption accrue de HCO3-', 'Chlorémie diminuée (échange dans le GR, chlorurie)', 'TA constant (hausse de HCO3- compensée par baisse de Cl-)', 'Pas de surcorrection (pH ≤ 7,40-7,42)', 'Correction rapide : alcalose post-hypercapnique', 'Traitement : KCl/NaCl, acétazolamide'] },
{ q: 'Acidose métabolique : définition, mécanismes de défense de l\'organisme, conséquences et stratégie diagnostique (trou anionique sanguin et urinaire).', src: 'Diapositives 63-113',
  grid: ['HCO3- < 22 mEq/L : consommation (TA élevé) ou perte (TA normal)', 'Tamponnement EC et IC (Na+/H+, ATPases)', 'Hyperventilation : PaCO2 −1,2 mmHg par mEq/L de HCO3-', 'Hyperkaliémie par échange H+/K+', 'Excrétion rénale de H+ : HCO3-, ammoniogenèse, acidité titrable', 'pH < 7,1 : contractilité ↓, vasoplégie ; insulinorésistance', 'TA = (Na + K) − (Cl + HCO3) = 10 ± 2, corrigé pour l\'albumine', 'TA augmenté : lactate, IR, acidocétose, toxiques', 'TA normal : TA urinaire < 0 digestif, > 0 rénal', 'Traitement : cause ; bicarbonate prudent (CO2 produit)'] },
{ q: 'Patiente âgée de 50 kg, adressée pour déshydratation : natrémie à 160 mEq/L. Interprétation, démarche diagnostique, calcul et modalités de correction.', src: 'Examen avril 2011 + tuyaux',
  grid: ['Hypernatrémie > 145 = hyperosmolarité, déshydratation cellulaire', 'Soif non assouvie (âge, dépendance)', 'Osmolalité urinaire > 600 : manque d\'apport / pertes extrarénales', '300-600 : diurèse osmotique ; < 300 : diabète insipide', 'Déficit en eau = 0,6 × poids × (Na − 140)/140', 'Calcul : ≈ 4,3 L', 'Apport d\'eau supérieur à celui de sel', 'Correction lente (osmoles idiogéniques, risque d\'œdème cérébral)'] }
],
short: [
{ q: 'Valeurs normales de pH, PaCO<sub>2</sub>, HCO<sub>3</sub><sup>-</sup> et trou anionique ?', a: 'pH 7,40 &plusmn; 0,05 ; PaCO<sub>2</sub> 40 &plusmn; 5 mmHg ; HCO<sub>3</sub><sup>-</sup> 24 &plusmn; 1 mmol/L ; TA 10 &plusmn; 2 mEq/L.' },
{ q: 'Écrivez l\'équation de Henderson-Hasselbalch appliquée au bicarbonate.', a: 'pH = 6,1 + log [HCO<sub>3</sub><sup>-</sup>] / (0,03 &times; PaCO<sub>2</sub>).' },
{ q: 'Patient en détresse respiratoire, pH 7,24. Quelle PaCO<sub>2</sub> pour une acidose respiratoire aiguë pure ?', a: '&Delta;pH 0,16 = 2 &times; 0,08, soit +20 mmHg : PaCO<sub>2</sub> &asymp; <b>60 mmHg</b> (examens 2011 et 2015).' },
{ q: 'PaCO<sub>2</sub> 85 mmHg et pH 7,15 : acidose respiratoire aiguë ?', a: 'Non : en aigu on attendrait 7,40 &minus; 4,5 &times; 0,08 &asymp; 7,04. Le pH est plus haut : composante chronique compensée (examen 2014).' },
{ q: 'Formule du trou anionique sanguin et ses 4 grandes causes d\'élévation ?', a: '(Na + K) &minus; (Cl + HCO<sub>3</sub>) ; acidose lactique, insuffisance rénale, acidocétose, intoxications (méthanol, éthylène glycol, salicylés).' },
{ q: 'Intérêt du trou anionique urinaire ?', a: 'Dans une acidose hyperchlorémique, savoir si le rein excrète le NH<sub>4</sub><sup>+</sup> : TAU &lt; 0 = perte digestive (rein normal), TAU &gt; 0 = origine rénale (acidose tubulaire).' },
{ q: 'Pourquoi une hypochlorémie dans l\'acidose respiratoire chronique compensée ?', a: 'Le rein retient HCO<sub>3</sub><sup>-</sup> ; pour l\'électroneutralité, Cl<sup>-</sup> est échangé dans le GR et perdu dans les urines. Le TA reste constant.' },
{ q: 'Comment expliquer une hyperlactatémie avec alcalémie ?', a: 'L\'alcalose (respiratoire) stimule la phosphofructokinase : glycolyse accélérée, pyruvate et lactate augmentent ; captation hépatique diminuée.' },
{ q: 'Pourquoi l\'acidose métabolique s\'accompagne-t-elle d\'une hyperkaliémie ?', a: 'Les H<sup>+</sup> entrent dans les cellules et, pour l\'électroneutralité, le K<sup>+</sup> (principal cation IC) en sort.' },
{ q: 'Quelle baisse de PaCO<sub>2</sub> attendre dans une acidose métabolique ?', a: '1,2 mmHg par mEq/L de HCO<sub>3</sub><sup>-</sup> perdu, jusqu\'à un plancher de 10-15 mmHg.' },
{ q: 'Comment corriger le TA en cas d\'hypoalbuminémie ?', a: 'TA corrigé = TA + 0,25 &times; (40 &minus; albumine en g/L).' },
{ q: 'Deux situations d\'acidose métabolique à TA augmenté ?', a: 'Acidose lactique (choc), acidocétose diabétique (aussi IR, toxiques).' },
{ q: 'Deux causes d\'acidose métabolique hyperchlorémique ?', a: 'Diarrhée (perte digestive de HCO<sub>3</sub><sup>-</sup>), excès de NaCl perfusé, acidose tubulaire rénale.' },
{ q: 'Que mesurer pour orienter une alcalose métabolique ?', a: 'Le Cl<sup>-</sup> urinaire : &lt; 25 mEq/L hypovolémie (vomissements), &gt; 40 mEq/L hypervolémie (Conn, charge alcaline).' },
{ q: 'Trois facteurs qui entretiennent une alcalose métabolique ?', a: 'Hypovolémie, hypochlorémie (acidurie paradoxale), hypokaliémie (et hyperaldostéronisme).' },
{ q: 'Pourquoi des transfusions massives donnent-elles une alcalose métabolique ?', a: 'Le citrate des poches est métabolisé en bicarbonate.' },
{ q: 'Formule du déficit en eau dans l\'hypernatrémie ?', a: '0,6 &times; poids &times; (Na &minus; 140) / 140.' },
{ q: 'Orientation d\'une hypernatrémie avec osmolalité urinaire &lt; 300 mOsm/kg ?', a: 'Diabète insipide (défaut d\'ADH ou de son action).' },
{ q: 'Vitesse maximale de correction d\'une hyponatrémie chronique et risque ?', a: '0,5 mEq/L/h ; myélinolyse centropontine.' },
{ q: 'Comment agissent les vaptans dans le SIADH ?', a: 'Antagonistes des récepteurs V2 du tube collecteur : bloquent la réabsorption d\'eau, augmentent l\'excrétion d\'eau libre.' },
{ q: 'Pourquoi une perfusion de bicarbonate peut-elle aggraver une acidose ?', a: 'H<sup>+</sup> + HCO<sub>3</sub><sup>-</sup> donne du CO<sub>2</sub> : s\'il n\'est pas éliminé par la ventilation, la PaCO<sub>2</sub> monte et le pH intracellulaire baisse.' },
{ q: 'Rôle de la thiamine dans l\'hyperlactatémie ?', a: 'Cofacteur de la pyruvate déshydrogénase : son déficit dévie le pyruvate vers le lactate (examen 2017).' },
{ q: 'Conséquences de l\'acidose tubulaire distale ?', a: 'pH urinaire &ge; 5,3, hypokaliémie, hypercalciurie et lithiases.' }
]
});
