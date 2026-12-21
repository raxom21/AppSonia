BP.chapter({
id: 'glucides', num: '5', order: 5, prio: 1, freq: 9,
title: 'Métabolisme des glucides : glycolyse, glycogénoses, pentoses, maladies lysosomales',
src: 'Chap 5 Glucidique, parties 1 et 2 (270 diapositives)',
synth: `
<p class="lead">Chapitre volumineux mais très « questionnable » : chaque maladie illustre le blocage d'une enzyme. Pour chaque pathologie, retenez le trio <b>enzyme déficiente &rarr; ce qui s'accumule ou manque &rarr; signes</b>. Les glycogénoses (Von Gierke, Pompe, McArdle) et le déficit en G6PD tombent régulièrement. Le diabète est traité au chapitre 6.1.</p>

<h3>1. Glycolyse : bilan, tissus, NAD<sup>+</sup></h3>
<ul>
<li>Glycolyse aérobie : glucose + 2 ADP + 2 NAD<sup>+</sup> + 2 Pi &rarr; <b>2 pyruvate + 2 ATP + 2 NADH</b>. Oxydation complète : <b>~32 ATP</b> par glucose.</li>
<li>Glycolyse anaérobie : pyruvate + NADH &rarr; L-lactate + NAD<sup>+</sup> (lactate déshydrogénase) : <b>2 lactate et 2 ATP</b> par glucose.</li>
<li><b>Pourquoi le NAD<sup>+</sup> est essentiel</b> (examen 2017) : la glycéraldéhyde-3-P déshydrogénase consomme du NAD<sup>+</sup>. En l'absence d'O<sub>2</sub>, réduire le pyruvate en lactate <b>régénère le NAD<sup>+</sup></b> et permet à la glycolyse de continuer. En aérobie, le NADH entre dans la mitochondrie par les navettes malate-aspartate et glycérol-phosphate.</li>
<li>Dépendent de la glycolyse anaérobie : <b>GR</b> (pas de mitochondries), cornée, cristallin, rétine, médullaire rénale, testicule, leucocytes ; tous les tissus brièvement (naissance). Le <b>cerveau</b> est strictement aérobie (~120 g de glucose/j).</li>
</ul>
<table class="tbl"><tr><th>Tissu</th><th>Transporteur</th><th>Devenir du glucose</th></tr>
<tr><td>GR</td><td>GLUT1</td><td>Lactate ; voie des pentoses (NADPH pour le glutathion)</td></tr>
<tr><td>Cerveau</td><td>GLUT3</td><td>Oxydation complète en CO<sub>2</sub> (pyruvate déshydrogénase)</td></tr>
<tr><td>Muscle, cœur</td><td>GLUT4 (insuline)</td><td>Glycogène, CO<sub>2</sub>, lactate à l'effort</td></tr>
<tr><td>Tissu adipeux</td><td>GLUT4 (insuline)</td><td>Glycérol-3-P et lipogenèse</td></tr>
<tr><td>Foie</td><td>GLUT2 (équilibre rapide avec le sang)</td><td>Glycogène, lipides (VLDL), néoglucogenèse, glucuronides (bilirubine), cycle de Cori</td></tr></table>

<h3>2. Les trois étapes régulées</h3>
<figure class="fig">
<svg viewBox="0 0 680 400" role="img" aria-label="Glycolyse et néoglucogenèse : étapes irréversibles">
<g text-anchor="middle">
<text class="th tn" x="190" y="18">GLYCOLYSE &#8595;</text><text class="th tw" x="510" y="18">NÉOGLUCOGENÈSE &#8593;</text>
<rect class="bx" x="290" y="28" width="100" height="26" rx="6"/><text class="tb" x="340" y="46">Glucose</text>
<line class="ar" x1="320" y1="54" x2="320" y2="84"/><line class="arw" x1="360" y1="84" x2="360" y2="54"/>
<text class="ts tn" x="200" y="66">Hexokinase I-III (inhibée par G6P)</text><text class="ts tn" x="200" y="80">Glucokinase IV (foie, cellule &#946;)</text>
<text class="ts tw" x="500" y="72">Glucose-6-phosphatase (foie, rein)</text>
<rect class="bx" x="290" y="86" width="100" height="26" rx="6"/><text class="tb" x="340" y="104">G6P</text>
<line class="ar" x1="340" y1="112" x2="340" y2="130"/>
<rect class="bx" x="290" y="132" width="100" height="26" rx="6"/><text class="tb" x="340" y="150">F6P</text>
<line class="ar" x1="320" y1="158" x2="320" y2="190"/><line class="arw" x1="360" y1="190" x2="360" y2="158"/>
<rect class="bB" x="30" y="148" width="250" height="62" rx="8"/><text class="tb tn" x="155" y="166">PFK-1 (étape d'engagement)</text><text class="ts" x="155" y="182">+ AMP, fructose-2,6-bisphosphate</text><text class="ts" x="155" y="198">&#8722; ATP, citrate, H&#8314; (pH bas)</text>
<rect class="bA" x="400" y="148" width="250" height="44" rx="8"/><text class="tb tw" x="525" y="166">Fructose-1,6-bisphosphatase</text><text class="ts" x="525" y="182">+ ATP ; &#8722; AMP, F-2,6-bisP</text>
<rect class="bx" x="290" y="192" width="100" height="26" rx="6"/><text class="tb" x="340" y="210">F-1,6-bisP</text>
<line class="ar" x1="340" y1="218" x2="340" y2="242"/><text class="ts" x="420" y="234">aldolase, 2 trioses-P (+ glycérol)</text>
<rect class="bx" x="290" y="244" width="100" height="26" rx="6"/><text class="tb" x="340" y="262">PEP</text>
<line class="ar" x1="320" y1="270" x2="320" y2="302"/>
<rect class="bB" x="30" y="262" width="250" height="44" rx="8"/><text class="tb tn" x="155" y="280">Pyruvate kinase</text><text class="ts" x="155" y="296">+ F-1,6-bisP ; &#8722; ATP</text>
<rect class="bx" x="290" y="304" width="100" height="26" rx="6"/><text class="tb" x="340" y="322">Pyruvate</text>
<line class="arw" x1="390" y1="317" x2="430" y2="317"/>
<rect class="bA" x="432" y="304" width="120" height="26" rx="6"/><text class="tb" x="492" y="322">Oxaloacétate</text>
<path class="arw" d="M552 317 C 640 300, 640 270, 392 257"/>
<text class="ts tw" x="492" y="296">pyruvate carboxylase (+ acétyl-CoA)</text><text class="ts tw" x="598" y="246">PEP carboxykinase</text>
<line class="ar" x1="290" y1="317" x2="240" y2="317"/><text class="tb" x="210" y="321">Lactate</text><text class="ts" x="210" y="336">(LDH, régénère NAD&#8314;)</text>
<line class="ar" x1="340" y1="330" x2="340" y2="356"/><text class="tb" x="340" y="372">Acétyl-CoA &#8594; Krebs</text><text class="ts" x="340" y="388">(pyruvate déshydrogénase, thiamine ; inhibée par acétyl-CoA et NADH)</text>
<text class="ts" x="560" y="372">Substrats : lactate, alanine,</text><text class="ts" x="560" y="386">glycérol, propionate (pas les AG pairs)</text>
</g>
</svg>
<figcaption>Les 3 étapes irréversibles de la glycolyse (bleu) et leurs contournements par la néoglucogenèse (rouge), avec leurs effecteurs (diapositives 22-119 de la partie 1, 3-20 de la partie 2).</figcaption>
</figure>
<ul>
<li><b>Hexokinase vs glucokinase</b> : hexokinases I-III (la plupart des tissus) fortement inhibées par le G6P. <b>Glucokinase</b> (foie, cellules &beta;) : peu sensible au G6P, freinée par le F6P via sa protéine régulatrice (séquestration dans le noyau), frein levé par un afflux de glucose : le foie « tamponne » la glycémie. Le <b>fructose-1-P</b> libère la glucokinase (effet délétère d'un excès de fructose). L'<b>insuline induit</b> la transcription de la glucokinase (diabète : moins de glucokinase, moins de tamponnement).</li>
<li><b>PFK-1</b> intègre 4 signaux : charge énergétique (AMP, qui varie beaucoup quand l'ATP baisse un peu), pH intracellulaire, carburants alternatifs (le <b>citrate</b> issu de l'oxydation des AG et CC épargne le glucose pour le cerveau), rapport insuline/glucagon via le <b>F-2,6-bisP</b>.</li>
<li><b>F-2,6-bisP</b> : produit par la PFK-2, détruit par la F-2,6-bisphosphatase, deux activités d'une même protéine. Dans le foie, <b>glucagon/adrénaline</b> &rarr; AMPc &rarr; PKA &rarr; phosphatase active : F-2,6-bisP &darr;, glycolyse &darr;, glucose laissé aux autres tissus. <b>Insuline</b> &rarr; phosphodiestérase, AMPc &darr; : F-2,6-bisP &uarr;, glycolyse &uarr;. Dans le <b>cœur</b>, l'adrénaline <b>augmente</b> le F-2,6-bisP (isoenzyme différente) et stimule la glycolyse.</li>
<li><b>Néoglucogenèse</b> : coûteuse (<b>6 ATP</b> depuis le lactate, <b>10 ATP</b> depuis l'alanine), l'ATP vient de l'<b>oxydation des AG</b> (en CC). L'acétyl-CoA et le NADH mitochondriaux inhibent la pyruvate déshydrogénase (via ses kinases) et activent la pyruvate carboxylase. Tous les AA sont glucoformateurs sauf <b>leucine et lysine</b> (strictement cétogènes). Glucagon : induit PEPCK, F-1,6-bisphosphatase, G6Pase, aminotransférases ; insuline : l'inverse.</li>
<li><b>Cycles</b> : <b>Cori</b> (lactate du GR/muscle &rarr; glucose hépatique) et <b>alanine</b> (alanine musculaire &rarr; glucose + urée).</li>
</ul>

<h3>3. Pathologies de la glycolyse et des sucres</h3>
<ul>
<li><b>Hyperglycémie et NADH</b> : les tissus qui ne limitent pas leur entrée de glucose (rétine, rein, nerfs périphériques) produisent du <b>superoxyde</b> mitochondrial ; la <b>PARP</b> activée inactive la glycéraldéhyde-3-P déshydrogénase : glycolyse partiellement bloquée, lésions (sites précoces du diabète).</li>
<li><b>Déficit en pyruvate kinase</b> (récessif, isoenzymes L et R) : 5-25 % d'activité, ATP du GR &darr; &rarr; <b>anémie hémolytique</b> ; intermédiaires en amont accumulés, notamment le <b>2,3-DPG &uarr;</b> : l'anémie est <b>bien tolérée</b> (affinité de l'Hb pour l'O<sub>2</sub> &darr;). Complications : lithiase biliaire, HTAP, surcharge en fer. Traitement : transfusions, splénectomie, greffe, <b>mitapivat</b> (activateur allostérique de la PK).</li>
<li><b>PKM2 et cancer</b> : toutes les cellules cancéreuses expriment la PKM2 (isoforme embryonnaire) : glycolyse aérobie rapide, lactate produit même en présence d'O<sub>2</sub> (effet Warburg).</li>
<li><b>Intolérance héréditaire au fructose</b> : déficit en <b>aldolase B</b> hépatique ; fructose-1-P accumulé, Pi et ATP effondrés : pompes ioniques arrêtées, lyse cellulaire. Signes : <b>hypoglycémie sévère</b> (le F-1-P inhibe la glycogène phosphorylase), ictère, hémorragies, hépatomégalie, <b>hyperuricémie</b>, insuffisance rénale, décès si la consommation continue.</li>
<li><b>Galactosémie</b> : galactose du lactose non métabolisé ; déficit en galactokinase (forme légère), <b>galactose-1-P uridyltransférase</b> (forme sévère) ou épimérase. Signes : <b>cataracte</b> (galactitol), retard de croissance et mental, atteinte hépatique mortelle. Traitement : régime sans galactose.</li>
<li><b>Alcool et hypoglycémie</b> : réserves de glycogène faibles chez le dénutri ; le NADH de l'éthanol bloque la néoglucogenèse depuis le lactate et convertit l'alanine en lactate (acidose lactique modérée) ; l'alcool potentialise l'insuline (danger chez le diabétique).</li>
</ul>

<h3>4. Voie des pentoses phosphates et déficit en G6PD</h3>
<div class="key"><b>Caractéristiques</b> (examen 2015) : voie <b>cytosolique</b>, qui ne produit <b>pas d'ATP</b> ; utilise le <b>NADP<sup>+</sup></b> (et non le NAD<sup>+</sup>) et libère du <b>CO<sub>2</sub></b>. Phase <b>oxydative</b> irréversible (NADPH) et phase <b>non oxydative</b> réversible (ribose-5-P &harr; F6P + glycéraldéhyde-3-P). Bilan : 3 G6P + 6 NADP<sup>+</sup> &rarr; 3 CO<sub>2</sub> + 2 G6P + G3P + 6 NADPH.<br>Rôles : <b>NADPH</b> (synthèse des AG et stéroïdes, glutathion réduit) et <b>ribose</b> (nucléotides). Active dans le foie, le tissu adipeux, la corticosurrénale, la thyroïde, les <b>GR</b>, les testicules, la glande mammaire en lactation.</div>
<figure class="fig">
<svg viewBox="0 0 680 190" role="img" aria-label="Déficit en G6PD et hémolyse">
<g text-anchor="middle">
<rect class="bx" x="10" y="20" width="90" height="34" rx="8"/><text class="tb" x="55" y="42">G6P</text>
<line class="arw" x1="100" y1="37" x2="160" y2="37"/><text class="ts tw" x="130" y="28">G6PD</text>
<rect class="bB" x="162" y="20" width="110" height="34" rx="8"/><text class="tb" x="217" y="42">NADPH</text>
<line class="ar" x1="272" y1="37" x2="330" y2="37"/><text class="ts" x="301" y="28">GSH réductase</text>
<rect class="bC" x="332" y="20" width="150" height="34" rx="8"/><text class="tb" x="407" y="42">Glutathion réduit</text>
<line class="ar" x1="482" y1="37" x2="540" y2="37"/><text class="ts" x="511" y="28">peroxydase</text>
<rect class="bC" x="542" y="20" width="128" height="34" rx="8"/><text class="tb" x="606" y="36">H&#8322;O&#8322; &#8594; H&#8322;O</text><text class="ts" x="606" y="49">neutralisé</text>
<rect class="bA" x="10" y="90" width="300" height="88" rx="8"/><text class="tb tw" x="160" y="110">Déficit en G6PD + stress oxydant</text><text class="ts" x="160" y="128">infection ; médicaments (primaquine,</text><text class="ts" x="160" y="142">sulfamides) ; fèves (favisme)</text><text class="ts" x="160" y="162">pas de NADPH &#8594; pas de GSH &#8594; H&#8322;O&#8322; s'accumule</text>
<line class="arw" x1="310" y1="134" x2="360" y2="134"/>
<rect class="bD" x="362" y="90" width="308" height="88" rx="8"/><text class="ts" x="516" y="110">méthémoglobine &#8593;</text><text class="ts" x="516" y="126">corps de Heinz (Hb dénaturée)</text><text class="ts" x="516" y="142">peroxydation lipidique membranaire</text><text class="tb tw" x="516" y="164">HÉMOLYSE : anémie, ictère</text>
</g>
</svg>
<figcaption>Diapositives 45-49 : 400 millions de porteurs, la plupart asymptomatiques ; la crise hémolytique survient lors d'un stress oxydant. Le GR n'a pas d'autre source de NADPH que cette voie.</figcaption>
</figure>

<h3>5. Glycogène et glycogénoses</h3>
<ul>
<li>Liaisons &alpha;-1,4 et ramifications &alpha;-1,6. Synthèse : <b>glycogène synthase</b> (UDP-glucose) + enzyme branchante. Dégradation : <b>glycogène phosphorylase</b> (jusqu'à 4 résidus d'une ramification ; activée par l'AMP et une cascade de kinases, inhibée par glucose et ATP), transférase, <b>enzyme débranchante</b> (hydrolyse des liaisons 1-6).</li>
<li>Le <b>foie</b> libère du glucose (glucose-6-phosphatase) pour la glycémie ; le <b>muscle</b> n'a pas de G6Pase : il utilise son glycogène pour lui-même et <b>ne peut pas corriger une hypoglycémie</b> (examen 2011). Le muscle capte l'essentiel du glucose après un repas riche en glucides.</li>
</ul>
<table class="tbl"><tr><th>Réserves (adulte de 70 kg)</th><th>% du poids du tissu</th><th>Poids du tissu</th><th>Quantité</th></tr>
<tr><td>Glycogène hépatique</td><td>5 %</td><td>1,8 kg</td><td>90 g</td></tr>
<tr><td><b>Glycogène musculaire</b></td><td>0,7 %</td><td>35 kg</td><td><b>245 g</b> (plus grande réserve, examen 2012)</td></tr>
<tr><td>Glucose extracellulaire</td><td>0,1 %</td><td>10 L</td><td>10 g</td></tr></table>
<div class="tip"><b>Pourquoi stocker sous forme de glycogène ?</b> Les AG sont libérés moins vite, ne servent pas sans O<sub>2</sub> et ne donnent pas de glucose pour le cerveau. Pourquoi pas du glucose libre ? Il est osmotiquement actif : le pomper coûterait de l'ATP et l'eau ferait éclater la cellule. À l'inverse, à l'examen 2014 (« pourquoi les AG plutôt que le glycogène ? ») : les TG stockent beaucoup plus d'énergie par gramme, sans eau associée.</div>
<figure class="fig">
<svg viewBox="0 0 680 210" role="img" aria-label="Glycogénolyse et sites des glycogénoses">
<g text-anchor="middle">
<rect class="bx" x="10" y="80" width="120" height="40" rx="8"/><text class="tb" x="70" y="104">Glycogène</text>
<line class="ar" x1="130" y1="100" x2="210" y2="100"/><text class="ts" x="170" y="92">phosphorylase</text><text class="ts" x="170" y="116">+ débranchante</text>
<rect class="bx" x="212" y="80" width="80" height="40" rx="8"/><text class="tb" x="252" y="104">G1P</text>
<line class="ar" x1="292" y1="100" x2="340" y2="100"/>
<rect class="bx" x="342" y="80" width="80" height="40" rx="8"/><text class="tb" x="382" y="104">G6P</text>
<line class="ar" x1="422" y1="92" x2="500" y2="56"/><text class="ts" x="450" y="60">G6Pase</text>
<rect class="bC" x="502" y="34" width="168" height="40" rx="8"/><text class="tb" x="586" y="52">Glucose sanguin</text><text class="ts" x="586" y="66">(foie, rein, intestin)</text>
<line class="ar" x1="422" y1="108" x2="500" y2="144"/>
<rect class="bB" x="502" y="126" width="168" height="40" rx="8"/><text class="tb" x="586" y="144">Glycolyse</text><text class="ts" x="586" y="158">lactate / CO&#8322; (muscle)</text>
<rect class="bA" x="400" y="2" width="96" height="26" rx="6"/><text class="ts tw" x="448" y="19">Type I Von Gierke</text>
<rect class="bA" x="10" y="20" width="150" height="40" rx="6"/><text class="ts tw" x="85" y="36">Type II Pompe : &#945;-1,4-</text><text class="ts tw" x="85" y="50">glucosidase LYSOSOMALE</text>
<rect class="bA" x="112" y="138" width="156" height="26" rx="6"/><text class="ts tw" x="190" y="155">Type III Cori : débranchante</text>
<rect class="bA" x="106" y="172" width="208" height="26" rx="6"/><text class="ts tw" x="210" y="189">McArdle : phosphorylase musculaire</text>
</g>
</svg>
<figcaption>Les glycogénoses sont des défauts héréditaires de la dégradation du glycogène ; le foie est le plus souvent atteint, parfois le cœur et le muscle.</figcaption>
</figure>
<table class="tbl"><tr><th>Maladie</th><th>Enzyme</th><th>Signes clés</th><th>Diagnostic / traitement</th></tr>
<tr><td><b>Von Gierke (type I)</b>, la plus fréquente, 1/200 000, récessive</td><td>Ia : <b>glucose-6-phosphatase</b> (80 %) ; Ib : translocase</td><td>1. <b>Hypoglycémie de jeûne</b> ; 2. <b>acidose lactique</b> (le glucagon produit du lactate au lieu de glucose) ; 3. <b>hyperuricémie</b> (dégradation des purines) ; 4. <b>hyperlipidémie</b> (lactate vers la lipogenèse, catécholamines) ; hépatomégalie, retard de croissance, ostéoporose, insuffisance hépatique et rénale</td><td>Pas de réponse glycémique au glucagon (ou hypoglycémie + hyperlactatémie après 4 h de jeûne), génétique. Traitement : <b>glucides répartis</b> toute la journée, <b>sonde nasogastrique nocturne</b></td></tr>
<tr><td><b>Pompe (type II)</b></td><td><b>&alpha;-1,4-glucosidase lysosomale</b></td><td>Glycogène accumulé dans les lysosomes de tous les tissus. Nourrisson : <b>hypotonie</b> sévère, <b>cardiomégalie</b> massive, décès par insuffisance cardiaque. <b>Adulte : faiblesse des muscles respiratoires (diaphragme), insuffisance respiratoire</b></td><td>Alglucosidase &alpha; (peu efficace). Adulte : <b>ventilation non invasive</b> (examen 2025)</td></tr>
<tr><td><b>Cori (type III)</b></td><td>Enzyme <b>débranchante</b></td><td>Comme Von Gierke en moins sévère (néoglucogenèse intacte) ; hépatomégalie qui régresse avec l'âge</td><td></td></tr>
<tr><td><b>McArdle (type V)</b></td><td><b>Phosphorylase musculaire</b></td><td><b>Crampes douloureuses à l'effort</b>, intolérance à l'effort intense ; CK, aldolase, myoglobine &uarr;</td><td>Test d'effort ischémique de l'avant-bras : <b>pas d'élévation du lactate</b> ; biopsie (glycogène &uarr;, phosphorylase &darr;)</td></tr></table>

<h3>6. Glycoprotéines, glycolipides et maladies lysosomales</h3>
<ul>
<li><b>Acides sialiques</b> (acide N-acétylneuraminique, liés à la glycophorine A) : <b>60 à 90 % de la charge négative</b> du GR ; les GR se repoussent et ne s'agrègent pas. Groupes sanguins ABO : l'allèle A code une N-acétylgalactosamine transférase, B une galactosyltransférase, O une protéine inactive.</li>
<li><b>Glycoprotéines</b> : rôles structuraux, protecteurs (mucines), transport, immunité, hormones (TSH), enzymes, adhésion. Défauts congénitaux de glycosylation (type I : épilepsie, retard psychomoteur, cardiomyopathie, décès avant 10 mois).</li>
<li><b>Glycocalyx</b> endothélial (protéoglycanes) : altéré par l'inflammation et l'hyperglycémie (300 mg/dL), avec activation de la coagulation.</li>
<li><b>Mucopolysaccharidoses</b> (hydrolases lysosomales des dermatane/héparane sulfates) : Hurler et Sanfilippo (récessives), <b>Hunter (liée à l'X)</b> ; anomalies squelettiques, retard mental.</li>
</ul>
<table class="tbl"><tr><th>Sphingolipidose</th><th>Enzyme</th><th>Signes</th></tr>
<tr><td><b>Fabry</b> (liée à l'X, gène GLA, 1/10 000)</td><td><b>&alpha;-galactosidase A</b> : accumulation de Gb3 et lyso-Gb3</td><td>Enfance : <b>douleurs des extrémités</b>, <b>angiokératomes</b>, hypo- ou anhidrose, intolérance chaleur/effort, troubles digestifs, atteinte cornéenne. Adulte : <b>insuffisance rénale</b> (dialyse entre 30 et 50 ans), <b>cardiomyopathie</b> (HVG, arythmies, mort subite), <b>AVC</b>, surdité</td></tr>
<tr><td><b>Gaucher</b> (GBA, 1/130 000)</td><td><b>Glucocérébrosidase</b> : glucosylcéramide dans les macrophages (cellules de Gaucher)</td><td>Type 1 (95 %) : splénomégalie, hépatomégalie, atteinte osseuse, cytopénies ; type 2 : neurologique aigu, décès avant 3 ans ; type 3 : neurologique subaigu</td></tr>
<tr><td>Tay-Sachs / Sandhoff</td><td>&beta;-hexosaminidase A / A et B</td><td>Retard mental, cécité, faiblesse musculaire</td></tr>
<tr><td>Krabbe ; leucodystrophie métachromatique</td><td>&beta;-galactocéramidase ; arylsulfatase A</td><td>Démyélinisation, retard mental</td></tr>
<tr><td>Niemann-Pick</td><td></td><td>Hépatosplénomégalie, retard mental</td></tr></table>
<ul>
<li><b>Fabry</b> : diagnostic tardif (29 ans en moyenne) ; chez l'homme, activité enzymatique dans les leucocytes + génétique, chez la femme génétique d'emblée (phénotype variable selon l'inactivation de l'X). Forme classique (activité &lt; 3 %) multisystémique ; forme tardive (1-20 %) surtout cardiaque. Traitement précoce : <b>agalsidase &alpha;</b> (0,2 mg/kg) ou <b>&beta;</b> (1 mg/kg) IV toutes les 2 semaines (anticorps possibles), <b>migalastat</b> per os (chaperon, variants sensibles, dès 16 ans), antalgiques.</li>
<li><b>Gaucher</b> : diagnostic par dosage leucocytaire de la glucocérébrosidase + gène GBA. Traitement : enzyme de substitution (imiglucérase, vélaglucérase &alpha;) ou réduction de substrat (éliglustat, miglustat : inhibiteurs de la glucosylcéramide synthase) ; inefficaces dans le type 2.</li>
</ul>
`,
exercises: [
{ t: 'Enfant hypoglycémique', q: 'Nourrisson de 6 mois : hépatomégalie, hypoglycémies dès 4 h de jeûne, lactate élevé, acide urique et TG élevés. Le glucagon ne relève pas la glycémie. Diagnostic, enzyme, explication de chaque signe, traitement ?', a: '<b>Maladie de Von Gierke</b> (glycogénose I), déficit en <b>glucose-6-phosphatase</b>. Hypoglycémie : le foie ne libère pas de glucose (ni du glycogène, ni de la néoglucogenèse). Lactate : le G6P est dévié vers la glycolyse (le glucagon produit du lactate). Acide urique : dégradation accrue des purines. TG : lactate utilisé pour la lipogenèse, lipolyse stimulée par les catécholamines. Traitement : glucides répartis, nutrition entérale nocturne.' },
{ t: 'Crampes à l\'effort', q: 'Jeune homme : crampes douloureuses dès un effort intense, urines foncées après un match ; CK élevées. Au test d\'effort ischémique, le lactate ne monte pas. Diagnostic ?', a: '<b>Maladie de McArdle</b> : absence de <b>phosphorylase musculaire</b>. Le glycogène musculaire n\'est pas mobilisable : pas de lactate produit, énergie insuffisante, lésions musculaires (CK, myoglobine).' },
{ t: 'Crise hémolytique', q: 'Homme d\'origine méditerranéenne : ictère et urines foncées 48 h après un traitement par primaquine. Frottis : corps de Heinz. Mécanisme ?', a: '<b>Déficit en G6PD</b> : pas de NADPH dans le GR, donc pas de glutathion réduit ; le H<sub>2</sub>O<sub>2</sub> s\'accumule sous l\'effet du médicament oxydant : méthémoglobine, Hb dénaturée (corps de Heinz), peroxydation membranaire, <b>hémolyse</b>.' }
],
open: [
{ q: 'Un nouveau-né est atteint de la maladie de Pompe. Décrivez les signes et symptômes, le déficit enzymatique responsable, l\'évolution et les traitements ; que devient la maladie chez l\'adulte ?', src: 'Examens 2011 et 2025',
  grid: ['Glycogénose de type II', 'Déficit en α-1,4-glucosidase lysosomale', 'Accumulation de glycogène dans les lysosomes de tous les tissus (cœur, muscle)', 'Hypotonie sévère', 'Cardiomégalie massive, cardiomyopathie', 'Décès par insuffisance cardiaque dans les premiers mois / avant 2 ans', 'Traitement enzymatique : alglucosidase α (efficacité limitée)', 'Forme adulte : faiblesse musculaire, surtout respiratoire (diaphragme)', 'Défaillance de l\'adulte : insuffisance respiratoire', 'Traitement de cette défaillance : ventilation non invasive'] },
{ q: 'Maladie de Von Gierke : enzyme déficiente et son rôle, symptômes (expliquez chacun), diagnostic et traitement.', src: 'Examen août 2011',
  grid: ['Glycogénose de type I, la plus fréquente, autosomique récessive', 'Ia : glucose-6-phosphatase ; Ib : translocase', 'Rôle : G6P → glucose libre (foie, rein, intestin), dernière étape de la glycogénolyse et de la néoglucogenèse', 'Hypoglycémie de jeûne', 'Acidose lactique (G6P dévié vers la glycolyse)', 'Hyperuricémie (purines)', 'Hyperlipidémie (lipogenèse, catécholamines)', 'Hépatomégalie, retard de croissance, insuffisance hépatique/rénale', 'Diagnostic : absence de réponse glycémique au glucagon, génétique', 'Traitement : apports glucidiques répartis, sonde nasogastrique nocturne'] },
{ q: 'Décrivez la voie des pentoses phosphates (localisation, phases, bilan, rôles, tissus) et la physiopathologie du déficit en G6PD.', src: 'Examen janvier 2015 + 2017',
  grid: ['Voie cytosolique, pas d\'ATP produit', 'NADP+ (et non NAD+), production de CO2', 'Phase oxydative irréversible : NADPH', 'Phase non oxydative réversible : ribose-5-P, retour vers F6P et G3P', 'Rôles : NADPH (AG, stéroïdes, glutathion) et ribose (nucléotides)', 'Tissus : foie, adipeux, surrénale, GR, glande mammaire...', 'G6PD : enzyme de la phase oxydative', 'Déficit : pas de NADPH, pas de GSH, H2O2 accumulé', 'Déclencheurs : infections, primaquine, sulfamides, fèves', 'Méthémoglobine, corps de Heinz, peroxydation : hémolyse, anémie, ictère'] },
{ q: 'Expliquez la régulation de la glycolyse et de la néoglucogenèse hépatiques : enzymes clés, effecteurs allostériques et contrôle hormonal (insuline, glucagon).', src: 'Diapositives 22-92 et partie 2',
  grid: ['3 étapes irréversibles : hexokinase/glucokinase, PFK-1, pyruvate kinase', 'Glucokinase hépatique : peu inhibée par G6P, régulée par F6P/protéine régulatrice, induite par l\'insuline', 'PFK-1 : + AMP, F-2,6-bisP ; − ATP, citrate, H+', 'F-2,6-bisP produit par la PFK-2 (enzyme bifonctionnelle)', 'Glucagon : AMPc, PKA, F-2,6-bisP ↓, glycolyse ↓', 'Insuline : phosphodiestérase, AMPc ↓, F-2,6-bisP ↑, glycolyse ↑', 'Néoglucogenèse : G6Pase, F-1,6-bisphosphatase, pyruvate carboxylase + PEPCK', 'Acétyl-CoA : active la pyruvate carboxylase, inhibe la PDH', 'ATP fourni par l\'oxydation des AG', 'Glucagon induit PEPCK, F-1,6-bisPase, G6Pase ; insuline réprime'] },
{ q: 'Maladie de Fabry : mécanisme, transmission, signes selon l\'âge, diagnostic et traitements.', src: 'Tuyaux (« maladie de Fabry ! »)',
  grid: ['Sphingolipidose lysosomale liée à l\'X (gène GLA)', 'Déficit en α-galactosidase A', 'Accumulation de Gb3 et lyso-Gb3', 'Enfance : douleurs des extrémités, angiokératomes, hypohidrose, troubles digestifs, cornée', 'Adulte : insuffisance rénale avec protéinurie, cardiomyopathie (HVG, arythmies), AVC, surdité', 'Femmes hétérozygotes : phénotype variable (inactivation de l\'X)', 'Diagnostic : activité enzymatique leucocytaire (homme) + recherche du variant GLA', 'Enzymothérapie : agalsidase α ou β IV', 'Chaperon : migalastat per os (variants sensibles)', 'Traitement précoce, avant les défaillances d\'organe'] }
],
short: [
{ q: 'Bilan en ATP de la glycolyse anaérobie ?', a: '2 ATP et 2 lactate par glucose.' },
{ q: 'Pourquoi le NAD<sup>+</sup> est-il indispensable à la glycolyse anaérobie ?', a: 'La glycéraldéhyde-3-P déshydrogénase en consomme ; la réduction du pyruvate en lactate le régénère.' },
{ q: 'Quel est l\'enzyme d\'engagement de la glycolyse ?', a: 'La phosphofructokinase-1 (F6P &rarr; F-1,6-bisP).' },
{ q: 'Deux activateurs et deux inhibiteurs de la PFK-1 ?', a: 'Activateurs : AMP, fructose-2,6-bisphosphate. Inhibiteurs : ATP, citrate (et H<sup>+</sup>).' },
{ q: 'Différence entre hexokinase et glucokinase ?', a: 'Hexokinases I-III fortement inhibées par le G6P ; glucokinase (foie, cellule &beta;) peu sensible au G6P, régulée par F6P et induite par l\'insuline.' },
{ q: 'Pourquoi le muscle ne peut-il pas limiter une hypoglycémie ?', a: 'Il n\'a pas de glucose-6-phosphatase : son G6P ne peut pas être libéré en glucose.' },
{ q: 'Quel organe contient la plus grande réserve de glycogène chez un adulte de 70 kg ?', a: 'Le muscle (~245 g contre ~90 g pour le foie).' },
{ q: 'Coût en ATP de la néoglucogenèse ?', a: '6 ATP depuis le lactate, 10 ATP depuis l\'alanine.' },
{ q: 'Quels AA ne sont pas glucoformateurs ?', a: 'La leucine et la lysine (strictement cétogènes).' },
{ q: 'Enzyme déficiente dans la maladie de Von Gierke ?', a: 'La glucose-6-phosphatase (type Ia) ou la translocase (Ib).' },
{ q: 'Pourquoi une acidose lactique dans la maladie de Von Gierke ?', a: 'Le G6P ne peut pas être hydrolysé en glucose : il part en glycolyse et le glucagon génère du lactate.' },
{ q: 'Défaillance organique de l\'adulte dans la maladie de Pompe et traitement ?', a: 'Insuffisance respiratoire (diaphragme) ; ventilation non invasive.' },
{ q: 'Enzyme déficiente dans la maladie de Pompe ?', a: 'L\'&alpha;-1,4-glucosidase lysosomale.' },
{ q: 'Symptôme de la maladie de McArdle et test diagnostique ?', a: 'Crampes douloureuses à l\'effort ; pas de montée du lactate au test d\'effort ischémique de l\'avant-bras.' },
{ q: 'Trois caractéristiques de la voie des pentoses phosphates ?', a: 'Cytosolique, sans production d\'ATP, produit du NADPH (NADP<sup>+</sup>) et du ribose, libère du CO<sub>2</sub>.' },
{ q: 'Un signe biologique du déficit en G6PD ?', a: 'Hémolyse : anémie, bilirubine non conjuguée &uarr;, corps de Heinz, ictère.' },
{ q: 'Trois déclencheurs d\'une crise hémolytique chez un déficitaire en G6PD ?', a: 'Infection, primaquine ou sulfamides, fèves (favisme).' },
{ q: 'Pourquoi l\'anémie du déficit en pyruvate kinase est-elle bien tolérée ?', a: 'Le 2,3-DPG s\'accumule en amont et diminue l\'affinité de l\'Hb pour l\'O<sub>2</sub>.' },
{ q: 'Quelle isoforme de pyruvate kinase exprime la cellule cancéreuse ?', a: 'La PKM2 (embryonnaire) : glycolyse aérobie rapide, lactate en présence d\'O<sub>2</sub>.' },
{ q: 'Enzyme déficiente dans l\'intolérance héréditaire au fructose ?', a: 'L\'aldolase B hépatique (accumulation de fructose-1-P, Pi et ATP &darr;).' },
{ q: 'Pourquoi une cataracte dans la galactosémie ?', a: 'Accumulation de galactitol dans le cristallin.' },
{ q: 'Pourquoi l\'alcool provoque-t-il des hypoglycémies ?', a: 'Le NADH formé bloque la néoglucogenèse depuis le lactate ; réserves de glycogène faibles chez le dénutri.' },
{ q: 'Enzyme déficiente et substrat accumulé dans la maladie de Fabry ?', a: '&alpha;-galactosidase A ; globotriaosylcéramide (Gb3).' },
{ q: 'Enzyme déficiente dans la maladie de Gaucher ?', a: 'La glucocérébrosidase (glucosylcéramide accumulé dans les macrophages).' },
{ q: 'Rôle des acides sialiques du GR ?', a: '60-90 % de la charge négative de surface : les GR se repoussent et ne s\'agrègent pas.' }
]
});
