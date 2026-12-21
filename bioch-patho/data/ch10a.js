BP.chapter({
id: 'reinionique', num: '10.1', order: 12, prio: 2, freq: 4,
title: 'Rein (1) : compartiments, osmolalité, fonction rénale, rénine-angiotensine, Addison',
src: 'Chap 10.1 Reins 1re partie : homéostasie ionique (93 diapositives)',
synth: `
<p class="lead">Ce chapitre fournit surtout les <b>outils</b> du chapitre 10.2 : compartiments, osmolalité, trou anionique et trou osmolaire, créatinine, kaliémie, ADH et aldostérone. Sa seule question récurrente propre est la <b>maladie d'Addison</b> (partie 4). Les annales de natrémie (natrémie à 104, SIADH du traumatisé crânien, déficit en eau) se trouvent au chapitre 10.2, avec leur théorie (partie 7).</p>

<h3>1. Compartiments et Na<sup>+</sup>/K<sup>+</sup>-ATPase</h3>
<div class="atexam"><b>À l'examen.</b> Jamais demandé directement : sert à comprendre la kaliémie et la répartition de l'eau. La pompe Na<sup>+</sup>/K<sup>+</sup> revient dans la résorption de l'œdème pulmonaire (chapitre 7).</div>
<div class="tip"><b>Conventions de lecture.</b> [X] désigne la concentration de X : [Na<sup>+</sup>] plasmatique est la natrémie, [K<sup>+</sup>] la kaliémie. IC = intracellulaire (dans les cellules), EC = extracellulaire (hors des cellules). Pour les ions à une charge (Na<sup>+</sup>, K<sup>+</sup>, Cl<sup>-</sup>, HCO<sub>3</sub><sup>-</sup>), mmol/L et mEq/L donnent le même nombre ; le cours emploie l'une pour l'autre.</div>
<p>L'eau représente environ <b>60 % du poids</b> corporel. La <b>membrane des cellules</b> la partage entre le compartiment <b>intracellulaire</b> (40 % du poids) et le compartiment <b>extracellulaire</b> (20 %). Ce dernier est lui-même divisé par la <b>paroi des capillaires</b> en <b>liquide interstitiel</b>, qui baigne les cellules, et <b>plasma</b>, dans les vaisseaux (diapositives 5 à 11).</p>
<figure class="fig"><svg class="big" viewBox="0 0 760 270" role="img" aria-label="Répartition de l'eau entre les compartiments intracellulaire, interstitiel et intravasculaire">
<rect class="bA" x="10" y="40" width="300" height="140" rx="10"/>
<text class="th" x="160" y="72" text-anchor="middle">Intracellulaire (IC)</text>
<text class="t" x="160" y="100" text-anchor="middle">40 % du poids · 30 L</text>
<text class="t" x="160" y="126" text-anchor="middle">cation principal : K⁺</text>
<text class="ts" x="160" y="150" text-anchor="middle">anions : protéines, phosphates</text>
<line class="ln" x1="330" y1="34" x2="330" y2="186" style="stroke-width:3"/>
<text class="tb tw" x="330" y="24" text-anchor="middle">Membrane cellulaire</text>
<rect class="bD" x="350" y="40" width="200" height="140" rx="10"/>
<text class="th" x="450" y="72" text-anchor="middle">Interstitiel</text>
<text class="ts" x="450" y="94" text-anchor="middle">baigne les cellules</text>
<text class="t" x="450" y="120" text-anchor="middle">10 L</text>
<text class="ts" x="450" y="148" text-anchor="middle">peu de protéines</text>
<line class="ln dash" x1="570" y1="34" x2="570" y2="186" style="stroke-width:2.5"/>
<text class="tb tn" x="570" y="24" text-anchor="middle">Paroi capillaire</text>
<rect class="bB" x="590" y="40" width="160" height="140" rx="10"/>
<text class="th" x="670" y="72" text-anchor="middle">Plasma</text>
<text class="ts" x="670" y="94" text-anchor="middle">dans les vaisseaux</text>
<text class="t" x="670" y="120" text-anchor="middle">5 L</text>
<text class="ts" x="670" y="148" text-anchor="middle">protéines × 4 à 5</text>
<path class="ln" d="M350 196 v8 h400 v-8"/>
<text class="tb" x="550" y="228" text-anchor="middle">Extracellulaire (EC) : 20 % du poids · 15 L</text><text class="t" x="550" y="252" text-anchor="middle">cation principal : Na⁺</text>
</svg>
<figcaption>Figure 1. Les trois secteurs de l'eau corporelle (volumes de la figure du cours, pour 45 L d'eau totale). La <b>membrane cellulaire</b> laisse passer l'eau librement mais pas les ions, qui doivent être transportés par des pompes : c'est donc la concentration en particules de part et d'autre, l'osmolalité, qui décide du partage de l'eau entre IC et EC (partie 2). La <b>paroi capillaire</b> laisse passer l'eau et les ions mais retient les protéines : celles du plasma, surtout l'albumine, retiennent l'eau dans les vaisseaux, c'est la pression oncotique (partie 2).</figcaption></figure>
<p>La paroi capillaire laisse passer l'eau et les ions : leurs concentrations sont donc les mêmes dans le plasma et dans l'interstitium, et une prise de sang renseigne sur tout le secteur extracellulaire. Seules les protéines restent dans les vaisseaux (4 à 5 fois plus concentrées dans le plasma). La membrane cellulaire, elle, sépare deux milieux très différents : dehors domine le <b>sodium</b> (140 mmol/L), dedans le <b>potassium</b> (environ 110 mmol/L, contre 4 dans le plasma). Presque tout le potassium du corps est donc dans les cellules : un petit transfert de K<sup>+</sup> entre l'intérieur et le plasma suffit à modifier fortement la kaliémie sans que le potassium total change. C'est ce qui se passe dans les troubles acido-basiques (chapitre 10.2).</p>
<p><b>La pompe Na<sup>+</sup>/K<sup>+</sup>-ATPase</b> entretient ces différences. Les ions ne traversent pas librement la membrane ; par leurs canaux, ils fuient passivement selon leur gradient (le Na<sup>+</sup> entre, le K<sup>+</sup> sort). La pompe les ramène activement, contre leur gradient, en consommant de l'ATP : à chaque ATP hydrolysé, elle <b>fait sortir 3 Na<sup>+</sup> et entrer 2 K<sup>+</sup></b>. Elle comporte une sous-unité <b>&alpha;</b>, catalytique (10 segments transmembranaires, un aspartate phosphorylé à chaque cycle), et une sous-unité <b>&beta;</b>, structurale. La phosphorylation fait alterner deux conformations : E1, qui fixe le Na<sup>+</sup> à l'intérieur, et E2, qui le relâche dehors et fixe le K<sup>+</sup> (diapositives 13 à 16).</p>
<p>En gardant le Na<sup>+</sup> intracellulaire bas, la pompe règle le <b>volume cellulaire</b> et, par les échangeurs Na<sup>+</sup>/H<sup>+</sup> et Na<sup>+</sup>/Ca<sup>2+</sup>, le <b>pH</b> et le <b>Ca<sup>2+</sup></b> du cytoplasme. Le gradient de Na<sup>+</sup> qu'elle crée sert aussi de réserve d'énergie : le Na<sup>+</sup> qui rentre entraîne avec lui le glucose, les acides aminés et le phosphate (<b>cotransport</b>). Dans le <b>rein</b>, elle est le moteur de la réabsorption du sodium : le rein réabsorbe chaque jour 18 moles de Na<sup>+</sup> pour 6 moles d'ATP, soit exactement 3 Na<sup>+</sup> par ATP. Son activité est réglée à long terme par l'<b>aldostérone</b>, la <b>vasopressine</b> et la <b>parathormone</b>, par l'intermédiaire de kinases (PKA, PKC) qui phosphorylent la sous-unité &alpha; (diapositives 37 à 41).</p>

<h3>2. Osmolalité, trou anionique, trou osmolaire</h3>
<div class="atexam"><b>À l'examen.</b> Pas de question directe, mais des outils de calcul : le <b>trou anionique</b> (gazométries, chapitre 10.2), l'<b>osmolalité</b> (coma hyperosmolaire, dysnatrémies), le <b>trou osmolaire</b> (intoxications).</div>
<div class="tip"><b>Conventions de lecture.</b> Une <b>osmole</b> est une mole de particules dissoutes, quelle que soit leur nature. L'<b>osmolalité</b> est le nombre de particules par kilogramme d'eau (mOsm/kg), l'<b>osmolarité</b> par litre de solution (mOsm/L) ; dans le plasma la différence est négligeable et le cours emploie les deux. Une substance est <b>osmotiquement active</b> si elle ne traverse pas librement la membrane : elle retient alors l'eau de son côté.</div>
<h4>L'osmolalité décide où va l'eau</h4>
<p>L'osmolalité plasmatique vaut environ <b>290 mOsm/kg</b>, la même dedans et dehors des cellules. L'eau traverse librement la membrane, pas les ions : toute différence d'osmolalité fait donc bouger l'eau, <b>toujours vers le côté le plus concentré</b>, jusqu'à l'égalité (figure 2, diapositive 21).</p>
<figure class="fig"><svg class="big" viewBox="0 0 760 250" role="img" aria-label="Mouvements d'eau selon l'osmolalité extracellulaire">
<text class="th" x="130" y="22" text-anchor="middle">Osmolalité normale</text>
<rect class="bD" x="20" y="36" width="220" height="150" rx="10"/><text class="ts" x="32" y="54">EC</text>
<circle class="bA" cx="130" cy="111" r="38"/><text class="tb" x="130" y="116" text-anchor="middle">IC</text>
<text class="ts" x="130" y="210" text-anchor="middle">IC = EC ≈ 290 mmol/kg</text>
<text class="ts" x="130" y="230" text-anchor="middle">pas de mouvement net d'eau</text>
<text class="th" x="380" y="22" text-anchor="middle">Osmolalité EC ↓</text>
<rect class="bD" x="270" y="36" width="220" height="150" rx="10"/><text class="ts" x="282" y="54">EC</text>
<circle class="bA" cx="380" cy="111" r="56"/><text class="tb" x="380" y="116" text-anchor="middle">IC</text>
<path class="arw" d="M276 111 H318"/><path class="arw" d="M484 111 H442"/>
<text class="ts" x="297" y="100" text-anchor="middle">H₂O</text><text class="ts" x="463" y="100" text-anchor="middle">H₂O</text>
<text class="tb tw" x="380" y="210" text-anchor="middle">Œdème cellulaire</text>
<text class="ts" x="380" y="230" text-anchor="middle">l'eau passe de l'EC vers l'IC</text>
<text class="th" x="630" y="22" text-anchor="middle">Osmolalité EC ↑</text>
<rect class="bD" x="520" y="36" width="220" height="150" rx="10"/><text class="ts" x="532" y="54">EC</text>
<circle class="bA" cx="630" cy="111" r="26"/><text class="tb" x="630" y="116" text-anchor="middle">IC</text>
<path class="arw" d="M602 111 H552"/><path class="arw" d="M658 111 H708"/>
<text class="ts" x="577" y="100" text-anchor="middle">H₂O</text><text class="ts" x="683" y="100" text-anchor="middle">H₂O</text>
<text class="tb tw" x="630" y="210" text-anchor="middle">Déshydratation cellulaire</text>
<text class="ts" x="630" y="230" text-anchor="middle">l'eau passe de l'IC vers l'EC</text>
</svg>
<figcaption>Figure 2. Redistribution de l'eau selon l'osmolalité extracellulaire (diapositive 21). L'eau va toujours vers le côté le plus concentré, jusqu'à un nouvel équilibre où l'osmolalité est de nouveau la même de part et d'autre de la membrane.</figcaption></figure>
<p>Le <b>sodium</b>, ion le plus abondant hors des cellules, est le principal déterminant de l'osmolalité : c'est pourquoi une hyponatrémie fait gonfler les cellules et une hypernatrémie les déshydrate (chapitre 10.2). Dans le <b>diabète</b>, le glucose en excès devient lui aussi déterminant : il attire l'eau hors des cellules, et cette eau dilue le sodium, si bien que la natrémie peut baisser alors que l'osmolalité monte. Les cellules se défendent en rejetant le Na<sup>+</sup> (pompe) et en fabriquant leurs propres osmoles (acides aminés dans le cerveau, sorbitol et taurine dans la médullaire rénale) ; cette adaptation du cerveau explique qu'il faille corriger lentement les dysnatrémies chroniques (chapitre 10.2).</p>
<h4>Osmolalité calculée et trou osmolaire</h4>
<div class="key"><b>Osmolalité calculée = 2 &times; Na<sup>+</sup> + glucose/18 + urée/2,8</b> (Na<sup>+</sup> en mmol/L, glucose et urée en mg/dL).<br>
<b>Trou osmolaire = osmolalité mesurée &minus; osmolalité calculée</b>, normalement <b>&lt; 10</b>.</div>
<p>Le sodium est multiplié par 2 parce que chaque Na<sup>+</sup> est accompagné d'un anion, qui compte aussi comme une particule ; les divisions convertissent les mg/dL en mmol/L (masse molaire du glucose : 180 g/mol). Le facteur 2,8 est celui du cours : il s'applique à l'azote uréique (BUN) ; pour l'urée elle-même, le diviseur serait 6 (précision qui n'est pas sur les diapositives). Un trou osmolaire <b>&gt; 10</b> signale des particules non dosées : le cours cite les <b>corps cétoniques</b>, l'<b>éthanol</b>, le <b>lactate</b> et le <b>méthanol</b> ; l'éthylène glycol, autre alcool toxique classique, en fait aussi partie (il n'est pas sur les diapositives).</p>
<p><b>Exemple :</b> Na<sup>+</sup> 140, glucose 90 mg/dL, urée 28 mg/dL : 280 + 5 + 10 = <b>295</b>. Si l'osmolalité mesurée est 325, le trou osmolaire vaut 30 : il faut chercher un toxique, par exemple un alcool.</p>
<h4>Le trou anionique</h4>
<div class="key"><b>TA = (Na<sup>+</sup> + K<sup>+</sup>) &minus; (Cl<sup>-</sup> + HCO<sub>3</sub><sup>-</sup>) = 10 &plusmn; 2 mmol/L</b> si l'albumine est normale (40 g/L).<br>
<b>TA corrigé = TA + 0,25 &times; (40 &minus; albumine en g/L)</b>.</div>
<p>Le plasma est électriquement neutre, mais l'ionogramme ne dose que les principaux ions ; le TA représente les <b>anions non dosés</b> : surtout l'albumine, puis phosphates, sulfates et anions organiques (lactate, corps cétoniques). Il <b>augmente quand un acide s'accumule</b> : le H<sup>+</sup> consomme du bicarbonate et laisse son anion, non dosé. L'albumine étant le principal anion non dosé, une hypoalbuminémie abaisse le TA et peut masquer un acide : TA 12 avec albumine 20 g/L donne un TA corrigé de 17, augmenté. Le chapitre 10.2 (partie 5) en fait l'outil central des acidoses métaboliques.</p>
<h4>La pression oncotique</h4>
<p>Entre plasma et interstitium, seules les protéines, surtout l'albumine, ne passent pas la paroi capillaire : elles retiennent l'eau dans les vaisseaux. C'est la <b>pression oncotique</b>, environ <b>25 mmHg</b>, opposée à la pression hydrostatique du sang qui pousse le liquide dehors. Dans la <b>cirrhose</b>, le foie fabrique moins d'albumine, la pression oncotique baisse et le liquide fuit vers les tissus et le péritoine : œdèmes et ascite (diapositive 26).</p>

<h3>3. Fonction rénale</h3>
<div class="atexam"><b>À l'examen.</b> Aucune question repérée : retiens où agissent l'aldostérone et la vasopressine, ce que mesure la créatinine et pourquoi on surveille la kaliémie.</div>
<p>Le rein maintient la composition, l'osmolalité, le volume et l'équilibre acide-base du liquide extracellulaire. Il élimine l'<b>urée</b>, l'<b>acide urique</b> et la <b>créatinine</b> et retient le glucose, les acides aminés et les protéines. Il produit aussi la vitamine D active (calcitriol) et l'érythropoïétine. Ce travail est coûteux : sa consommation d'oxygène égale celle du cœur, et <b>70 %</b> sert au transport actif du Na<sup>+</sup> (diapositives 28 à 30).</p>
<h4>Le néphron</h4>
<p>Chaque rein compte environ un million de néphrons. Le <b>glomérule</b> filtre le plasma (filtrat à environ 300 mOsm/L, sans protéines ni cellules), puis le filtrat est transformé le long du tubule (figure 3).</p>
<figure class="fig"><svg class="big" viewBox="0 0 760 230" role="img" aria-label="Segments du néphron et transformation du filtrat">
<rect class="bx" x="8" y="20" width="136" height="160" rx="10"/>
<text class="tb" x="76" y="44" text-anchor="middle">Glomérule</text>
<text class="ts" x="76" y="72" text-anchor="middle">filtration</text><text class="ts" x="76" y="90" text-anchor="middle">du plasma</text>
<text class="ts" x="76" y="118" text-anchor="middle">protéines et</text><text class="ts" x="76" y="136" text-anchor="middle">cellules retenues</text>
<text class="ts tn" x="76" y="166" text-anchor="middle">filtrat : 300</text>
<path class="ar" d="M146 100 H156"/>
<rect class="bC" x="158" y="20" width="136" height="160" rx="10"/>
<text class="tb" x="226" y="44" text-anchor="middle">Tubule proximal</text>
<text class="ts" x="226" y="72" text-anchor="middle">80 % du filtrat</text><text class="ts" x="226" y="90" text-anchor="middle">réabsorbé</text>
<text class="ts" x="226" y="118" text-anchor="middle">Na⁺ : échange H⁺,</text><text class="ts" x="226" y="136" text-anchor="middle">cotransports</text>
<text class="ts tn" x="226" y="166" text-anchor="middle">isotonique : 300</text>
<path class="ar" d="M296 100 H306"/>
<rect class="bD" x="308" y="20" width="136" height="160" rx="10"/>
<text class="tb" x="376" y="44" text-anchor="middle">Anse de Henle</text>
<text class="ts" x="376" y="72" text-anchor="middle">rend la médullaire</text><text class="ts" x="376" y="90" text-anchor="middle">hyperosmolaire</text>
<text class="ts" x="376" y="118" text-anchor="middle">(jusqu'à 1 200 au</text><text class="ts" x="376" y="136" text-anchor="middle">fond de l'anse)</text>
<text class="ts tn" x="376" y="166" text-anchor="middle">hypotonique : 100</text>
<path class="ar" d="M446 100 H456"/>
<rect class="bB" x="458" y="20" width="136" height="160" rx="10"/>
<text class="tb" x="526" y="44" text-anchor="middle">Tubule distal</text>
<text class="ts" x="526" y="72" text-anchor="middle">Na⁺ réabsorbé</text><text class="ts" x="526" y="90" text-anchor="middle">contre K⁺ ou H⁺</text>
<text class="tb tw" x="526" y="126" text-anchor="middle">aldostérone</text>
<path class="ar" d="M596 100 H606"/>
<rect class="bA" x="608" y="20" width="144" height="160" rx="10"/>
<text class="tb" x="680" y="44" text-anchor="middle">Tube collecteur</text>
<text class="ts" x="680" y="72" text-anchor="middle">Na⁺ contre K⁺ ou H⁺</text>
<text class="tb tw" x="680" y="92" text-anchor="middle">aldostérone</text>
<text class="ts" x="680" y="118" text-anchor="middle">eau réabsorbée</text>
<text class="tb tw" x="680" y="138" text-anchor="middle">vasopressine</text>
<text class="ts tn" x="680" y="166" text-anchor="middle">urine : 80 à 1 200</text>
<text class="ts" x="380" y="212" text-anchor="middle">Osmolalités en mmol/L (diapositives 34 à 36). En rouge : hormones qui règlent le segment.</text>
</svg>
<figcaption>Figure 3. Ce que chaque segment du néphron fait au filtrat (schéma simplifié des diapositives 31 à 36). L'osmolalité finale de l'urine dépend de la vasopressine : sans elle, le tube collecteur reste imperméable à l'eau et l'urine reste diluée ; avec elle, l'eau est réabsorbée vers une médullaire très concentrée et l'urine peut atteindre 1 200 mmol/L.</figcaption></figure>
<p>Le <b>tubule proximal</b> réabsorbe 80 % du filtrat ; le Na<sup>+</sup> entre passivement dans la cellule (échange contre H<sup>+</sup>, cotransport avec glucose et acides aminés) parce que la pompe, de l'autre côté, garde le Na<sup>+</sup> cellulaire bas, et l'eau suit. L'<b>anse de Henle</b> rend la médullaire très concentrée (jusqu'à 1 200 mOsm/L), ce qui permettra plus loin de réabsorber l'eau. Dans le <b>tubule distal et le tube collecteur</b>, le Na<sup>+</sup> est réabsorbé <b>en échange d'un K<sup>+</sup> ou d'un H<sup>+</sup></b>, sous l'effet de l'<b>aldostérone</b> ; la <b>vasopressine</b> y règle la réabsorption de l'eau. L'urine va de 0,5 à 10 L/j (minimum de 0,5 L pour éliminer les déchets) et de 80 à 1 200 mOsm/L ; elle ne contient normalement pas de glucose. Sa composition oriente le diagnostic : protéines (maladie rénale, myélome), microalbuminurie (néphropathie diabétique débutante), glucose et corps cétoniques (diabète mal équilibré), sang (hémolyse, rhabdomyolyse).</p>
<h4>Mesurer la fonction rénale</h4>
<p>Le <b>débit de filtration glomérulaire</b> (DFG) est le volume de plasma filtré par minute. On l'estime par une <b>clairance</b> : le volume de plasma entièrement débarrassé d'une substance en une minute. Pour une substance filtrée puis ni réabsorbée ni sécrétée (l'<b>inuline</b>), ce qui est filtré égale ce qui est excrété : P &times; DFG = U &times; V, d'où <b>DFG = U &times; V / P</b> (U et P : concentrations urinaire et plasmatique, V : débit urinaire). Normes : <b>120 mL/min chez l'homme, 100 chez la femme</b>. En pratique on utilise la <b>créatinine</b>, produite à débit constant par les muscles. Sa clairance est proche de celle de l'inuline parce que la petite quantité réabsorbée par les tubules est compensée par une quantité équivalente sécrétée. Sa concentration sérique (normes du cours : 0,3 à 1,2 mg/dL) varie en sens inverse du DFG : <b>elle double quand le DFG baisse de moitié</b>. Elle monte donc tard : une personne peu musclée, à 0,6 mg/dL, peut perdre la moitié de sa filtration et rester « normale » à 1,2.</p>
<p>L'<b>urée</b>, fabriquée par le foie à partir de l'ammoniac des acides aminés, monte aussi quand le DFG baisse, mais elle dépend des apports en protéines et du catabolisme (elle augmente avec un régime riche en protéines et pendant le jeûne) : c'est un moins bon marqueur rénal, mais un <b>marqueur de gravité</b> en réanimation. De nouveaux marqueurs plus précoces sont étudiés : cystatine C, IL-18, NGAL.</p>
<h4>Le potassium</h4>
<p>Normes : <b>3,5 à 5 mmol/L</b>. Une <b>hyperkaliémie</b> sévère (&gt; 6) est surtout due à l'<b>insuffisance rénale</b> et expose aux <b>arythmies cardiaques</b> ; une <b>hypokaliémie</b> vient de pertes urinaires ou digestives. La kaliémie varie aussi avec l'équilibre acide-base, par échange H<sup>+</sup>/K<sup>+</sup> à travers la membrane (mécanisme détaillé au chapitre 10.2, pas sur ces diapositives).</p>

<h3>4. Système rénine-angiotensine-aldostérone</h3>
<div class="atexam"><b>À l'examen.</b> « Citez un ou deux signes de la <b>maladie d'Addison</b> » (2015, 2017, 2018) : donne le signe <b>et</b> son mécanisme (tableau de l'aldostérone), sans confondre avec le Conn, aux troubles opposés. Le Conn revient aussi comme cause d'alcalose métabolique, et l'ADH à travers le SIADH (chapitre 10.2).</div>
<p>Cette partie présente les hormones qui règlent le sodium, le potassium et l'eau : le système rénine-angiotensine-aldostérone, la vasopressine et les peptides natriurétiques, puis les trois maladies surrénaliennes du cours (diapositives 57 à 93).</p>
<h4>De la rénine à l'angiotensine II</h4>
<p>La <b>rénine</b> est une enzyme qui coupe les protéines (protéase), produite par l'<b>appareil juxtaglomérulaire</b>, un groupe de cellules au contact du glomérule. Elle est libérée quand la <b>pression de perfusion rénale baisse</b> (volume circulant, débit sanguin rénal ou DFG diminués), ce que le rein détecte par des barorécepteurs et par la quantité de Cl<sup>-</sup> qui arrive au tubule distal. Ensuite, deux coupures se suivent (figure 4) : la rénine transforme l'<b>angiotensinogène</b> (protéine du foie) en <b>angiotensine I</b> (10 acides aminés), puis l'<b>enzyme de conversion</b> (ECA) en retire 2 et forme l'<b>angiotensine II</b> (8 acides aminés), la forme active.</p>
<figure class="fig"><svg class="big" viewBox="0 0 760 320" role="img" aria-label="Système rénine-angiotensine : formation de l'angiotensine II et ses récepteurs">
<rect class="bx" x="8" y="14" width="170" height="60" rx="10"/><text class="tb" x="93" y="40" text-anchor="middle">Angiotensinogène</text><text class="ts" x="93" y="60" text-anchor="middle">foie, ≈ 400 AA</text>
<path class="ar" d="M180 44 H286"/><text class="tb tw" x="233" y="36" text-anchor="middle">rénine</text><text class="ts" x="233" y="62" text-anchor="middle">(rein)</text>
<rect class="bx" x="290" y="14" width="170" height="60" rx="10"/><text class="tb" x="375" y="40" text-anchor="middle">Angiotensine I</text><text class="ts" x="375" y="60" text-anchor="middle">10 AA</text>
<path class="ar" d="M462 44 H568"/><text class="tb tw" x="515" y="36" text-anchor="middle">ECA</text><text class="ts" x="515" y="62" text-anchor="middle">cible des IEC</text>
<rect class="bA" x="572" y="14" width="180" height="60" rx="10"/><text class="tb" x="662" y="40" text-anchor="middle">Angiotensine II</text><text class="ts" x="662" y="60" text-anchor="middle">8 AA, forme active</text>
<rect class="bx" x="8" y="104" width="270" height="88" rx="10"/><text class="tb" x="143" y="126" text-anchor="middle">Libération de la rénine si :</text><text class="ts" x="143" y="148" text-anchor="middle">pression de perfusion rénale ↓,</text><text class="ts" x="143" y="166" text-anchor="middle">volume circulant ↓, DFG ↓</text><text class="ts" x="143" y="184" text-anchor="middle">(barorécepteurs, Cl⁻ au tubule distal)</text>
<path class="ar dash" d="M233 102 V76"/>
<rect class="bC" x="8" y="212" width="270" height="100" rx="10"/><text class="tb" x="143" y="234" text-anchor="middle">Voie de l'ECA2</text><text class="ts" x="143" y="256" text-anchor="middle">Ang I → Ang 1-9 → Ang 1-7</text><text class="ts" x="143" y="274" text-anchor="middle">Ang II → Ang 1-7</text><text class="ts" x="143" y="294" text-anchor="middle">Ang 1-7 → récepteur MAS : cardioprotection</text>
<path class="ar" d="M630 76 L440 106"/><path class="ar" d="M690 76 V106"/>
<rect class="bA" x="300" y="108" width="270" height="204" rx="10"/><text class="tb" x="435" y="130" text-anchor="middle">Récepteur AT1 (bloqué par les sartans)</text>
<text class="ts" x="435" y="154" text-anchor="middle">vasoconstriction : PA ↑, débit rénal et DFG ↓</text>
<text class="ts" x="435" y="174" text-anchor="middle">surrénale : aldostérone ↑</text>
<text class="ts" x="435" y="194" text-anchor="middle">rein : Na⁺ réabsorbé ↑, K⁺ excrété ↑</text>
<text class="ts" x="435" y="214" text-anchor="middle">cœur : contractilité ↑</text>
<text class="ts" x="435" y="234" text-anchor="middle">SNC : adrénaline et noradrénaline ↑</text>
<text class="ts" x="435" y="254" text-anchor="middle">muscle lisse : contraction et prolifération ↑</text>
<text class="ts" x="435" y="274" text-anchor="middle">inflammation, ROS, dépôt de matrice,</text>
<text class="ts" x="435" y="294" text-anchor="middle">effet prothrombotique</text>
<rect class="bB" x="582" y="108" width="170" height="110" rx="10"/><text class="tb" x="667" y="130" text-anchor="middle">Récepteur AT2</text><text class="ts" x="667" y="154" text-anchor="middle">vasodilatation (NO)</text><text class="ts" x="667" y="174" text-anchor="middle">perte de Na⁺</text><text class="ts" x="667" y="194" text-anchor="middle">antiprolifératif</text>
</svg>
<figcaption>Figure 4. Le système rénine-angiotensine (diapositives 57 à 68). Les effets de l'angiotensine II passent surtout par le récepteur AT1 ; le récepteur AT2 et la voie ECA2 / angiotensine 1-7 / récepteur MAS ont des effets globalement opposés, protecteurs. Les deux familles de médicaments agissent à deux niveaux : les IEC empêchent la formation de l'angiotensine II, les sartans bloquent son récepteur AT1.</figcaption></figure>
<p>Par le <b>récepteur AT1</b>, l'angiotensine II <b>contracte les vaisseaux</b> (la pression artérielle monte) et <b>stimule la sécrétion d'aldostérone</b>. Le mécanisme de la contraction suit une chaîne classique (diapositives 63 à 65) : AT1 active une protéine G puis la phospholipase C, qui produit l'IP<sub>3</sub> ; l'IP<sub>3</sub> libère le Ca<sup>2+</sup> stocké, qui se lie à la calmoduline ; le complexe active la kinase des chaînes légères de la myosine, et la cellule musculaire lisse se contracte. AT1 stimule aussi la prolifération du muscle lisse vasculaire, l'inflammation, la production d'espèces réactives de l'oxygène (ROS) et la thrombose, d'où son rôle dans les maladies cardiovasculaires. Deux familles de médicaments en découlent : les <b>IEC</b> (inhibiteurs de l'enzyme de conversion) empêchent la formation de l'angiotensine II, les <b>sartans</b> bloquent AT1. Le <b>récepteur AT2</b> et l'axe <b>ECA2 / angiotensine 1-7 / récepteur MAS</b> ont des effets opposés, protecteurs ; l'ECA2 est aussi la porte d'entrée du SARS-CoV-2 dans les cellules.</p>
<h4>L'aldostérone : la clé des maladies surrénaliennes</h4>
<p>L'aldostérone est l'hormone <b>minéralocorticoïde</b> de la corticosurrénale. Elle agit sur quatre transporteurs du néphron : la Na<sup>+</sup>/K<sup>+</sup>-ATPase, l'échangeur Na<sup>+</sup>/H<sup>+</sup> (NHE3) du tubule proximal, le cotransporteur Na<sup>+</sup>/Cl<sup>-</sup> du tubule distal et le canal sodique ENaC du tube collecteur. Son effet tient en une phrase, à savoir par cœur : <b>elle fait réabsorber le Na<sup>+</sup> (et l'eau qui le suit) et éliminer le K<sup>+</sup> et le H<sup>+</sup> dans l'urine</b>. Il suffit de partir de là pour retrouver les signes de ses maladies : trop d'aldostérone retient le sodium et fait perdre potassium et acide ; trop peu fait l'inverse.</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Maladie</th><th>Ce qui ne va pas</th><th>Signes et leur explication</th></tr>
<tr><td><b>Maladie d'Addison</b><br>insuffisance surrénalienne primaire</td><td><b>Manque d'aldostérone et de cortisol</b> (la glande entière est détruite). Causes : auto-immune (auto-anticorps), tuberculose, métastases, médicaments.</td><td><b>Hyponatrémie</b> et <b>hyperkaliémie</b> : pas d'aldostérone, le Na<sup>+</sup> est perdu et le K<sup>+</sup> retenu.<br><b>Hypotension</b> : perte de sel et d'eau.<br><b>Hypoglycémie</b> : pas de cortisol.<br><b>Mélanodermie</b> (peau brune) : le cortisol bas ne freine plus l'hypophyse, l'ACTH monte, et la voie qui produit l'ACTH est commune à celle de la mélanogenèse.</td></tr>
<tr><td><b>Syndrome de Conn</b><br>hyperaldostéronisme primaire</td><td><b>Excès d'aldostérone</b> : adénome ou hyperplasie surrénalienne.</td><td><b>Hypertension</b> et œdèmes : sodium et eau retenus.<br><b>Hypokaliémie</b> et <b>alcalose métabolique</b> : K<sup>+</sup> et H<sup>+</sup> perdus dans l'urine.</td></tr>
<tr><td><b>Maladie de Cushing</b><br>hypercortisolisme</td><td><b>Excès de cortisol</b> : adénome surrénalien ou hypophysaire, sécrétion ectopique d'ACTH (tumeur du poumon, du pancréas).</td><td>Mêmes troubles que le Conn (HTA, hypokaliémie, alcalose), car à forte dose le cortisol active le récepteur de l'aldostérone (explication classique, absente des diapositives).<br>Signes propres : faciès lunaire, bosse de bison, vergetures, amyotrophie, hirsutisme.</td></tr>
</table></div>
<h4>La vasopressine (ADH)</h4>
<p>La <b>vasopressine</b>, ou hormone antidiurétique (ADH), vient de la <b>posthypophyse</b>. Elle est sécrétée quand l'osmolalité plasmatique monte de seulement <b>1 %</b>, ou quand le volume circulant baisse d'environ <b>10 %</b> : elle est donc d'abord l'hormone de l'osmolalité. Par le récepteur <b>V2</b> du rein, elle fait insérer l'<b>aquaporine 2</b> (un canal à eau) dans la membrane du tube collecteur : l'eau est réabsorbée et l'urine se concentre. Par le récepteur <b>V1</b>, elle contracte les vaisseaux. Les autres aquaporines du néphron (AQP1 dans le tubule proximal et l'anse descendante, AQP3 et AQP4 du côté sanguin du tube collecteur) ne sont pas réglées par elle. Quand l'ADH est sécrétée à tort, le rein retient trop d'eau : c'est le SIADH, cause majeure d'hyponatrémie (chapitre 10.2, partie 7).</p>
<h4>Les peptides natriurétiques</h4>
<p>L'<b>ANP</b> (produit par les oreillettes, forme active de 28 acides aminés) et le <b>BNP</b> (produit par les ventricules, 32 acides aminés) sont libérés quand le cœur est étiré par une surcharge de volume. Ils font éliminer du sodium et baisser la pression : ils s'opposent au système rénine-angiotensine-aldostérone. Ils sont <b>augmentés dans l'insuffisance cardiaque</b>.</p>
<h4>Comment l'eau et le sodium sont réglés ensemble</h4>
<p>La diapositive 93 réunit le tout en deux boucles (figure 5). La première défend le <b>volume</b> par le sodium (aldostérone), la seconde défend l'<b>osmolalité</b> par l'eau (ADH et soif). C'est le raisonnement de base des dysnatrémies du chapitre 10.2 : la natrémie dépend surtout de l'eau, le volume surtout du sodium.</p>
<figure class="fig"><svg class="big" viewBox="0 0 760 330" role="img" aria-label="Liens entre le métabolisme de l'eau et du sodium">
<text class="th" x="190" y="22" text-anchor="middle">Boucle du volume (sodium)</text>
<text class="th" x="570" y="22" text-anchor="middle">Boucle de l'osmolalité (eau)</text>
<rect class="bx" x="20" y="36" width="340" height="38" rx="8"/><text class="tb" x="190" y="60" text-anchor="middle">Volume circulant ↓, débit sanguin rénal ↓</text>
<path class="ar" d="M190 76 V88"/>
<rect class="bx" x="20" y="90" width="340" height="38" rx="8"/><text class="ts" x="190" y="113" text-anchor="middle">appareil juxtaglomérulaire : pression, Cl⁻ distal</text>
<path class="ar" d="M190 130 V142"/>
<rect class="bA" x="20" y="144" width="340" height="38" rx="8"/><text class="tb" x="190" y="168" text-anchor="middle">rénine ↑ → angiotensine II ↑ → aldostérone ↑</text>
<path class="ar" d="M190 184 V196"/>
<rect class="bA" x="20" y="198" width="340" height="38" rx="8"/><text class="tb" x="190" y="222" text-anchor="middle">rétention rénale de Na⁺ (l'eau suit)</text>
<path class="ar" d="M190 238 V250"/>
<rect class="bC" x="20" y="252" width="340" height="38" rx="8"/><text class="tb" x="190" y="276" text-anchor="middle">volume circulant ↑</text>
<rect class="bx" x="400" y="36" width="340" height="38" rx="8"/><text class="tb" x="570" y="60" text-anchor="middle">Osmolalité extracellulaire ↑</text>
<path class="ar" d="M570 76 V88"/>
<rect class="bx" x="400" y="90" width="340" height="38" rx="8"/><text class="ts" x="570" y="113" text-anchor="middle">osmorécepteurs du système nerveux central</text>
<path class="ar" d="M570 130 V142"/>
<rect class="bB" x="400" y="144" width="340" height="38" rx="8"/><text class="tb" x="570" y="168" text-anchor="middle">vasopressine (ADH) ↑ et soif</text>
<path class="ar" d="M570 184 V196"/>
<rect class="bB" x="400" y="198" width="340" height="38" rx="8"/><text class="tb" x="570" y="222" text-anchor="middle">réabsorption rénale d'eau + eau bue</text>
<path class="ar" d="M570 238 V250"/>
<rect class="bC" x="400" y="252" width="340" height="38" rx="8"/><text class="tb" x="570" y="276" text-anchor="middle">osmolalité ↓ et volume ↑</text>
<path class="ar dash" d="M362 55 C385 55 380 163 398 163"/><text class="ts" x="380" y="318" text-anchor="middle">Pointillé : une baisse de volume d'environ 10 % stimule aussi la vasopressine.</text>
</svg>
<figcaption>Figure 5. Liens entre le métabolisme de l'eau et du sodium (diapositive 93). À gauche, une baisse du volume circulant déclenche la rétention de sodium par le système rénine-angiotensine-aldostérone ; à droite, une hausse de l'osmolalité déclenche la rétention et l'apport d'eau par la vasopressine et la soif. Les deux boucles ramènent le volume et l'osmolalité à la normale.</figcaption></figure>

`,
exercises: [
{ t: 'Trou osmolaire chez un patient confus', q: 'Na 140 mEq/L, glucose 90 mg/dL, urée 28 mg/dL, osmolalité mesurée 325 mOsm/kg ; HCO<sub>3</sub><sup>-</sup> 10, Cl 102, K 4. Interprétez.', a: 'Osmolalité calculée = 2 &times; 140 + 90/18 + 28/2,8 = 280 + 5 + 10 = <b>295</b>. Trou osmolaire = 325 &minus; 295 = <b>30 : augmenté</b>. TA = 144 &minus; 112 = <b>32 : augmenté</b>. Acidose métabolique à TA et trou osmolaire augmentés : penser à une intoxication par <b>méthanol ou éthylène glycol</b> (l\'éthanol augmente le trou osmolaire sans grande acidose).' },
{ t: 'Hypotension et pigmentation', q: 'Femme de 40 ans : asthénie, hypotension, peau bronzée, Na 128, K 5,8, glycémie 60 mg/dL. Diagnostic et mécanisme de chaque anomalie ?', a: '<b>Maladie d\'Addison</b>. Mélanodermie : ACTH élevée (rétrocontrôle levé), issue de la POMC comme la MSH. Hyponatrémie et hyperkaliémie : déficit en aldostérone (moins de Na<sup>+</sup> réabsorbé, moins de K<sup>+</sup> sécrété). Hypotension : hypovolémie et manque de cortisol. Hypoglycémie : manque de cortisol (néoglucogenèse).' }
],
open: [
{ q: 'Décrivez le système rénine-angiotensine-aldostérone (étapes, enzymes, récepteurs, effets) et les pathologies surrénaliennes qui perturbent l\'équilibre hydrosodé et potassique.', src: 'Diapositives 57-83 + examens 2015, 2017',
  grid: ['Rénine (appareil juxtaglomérulaire) libérée si pression de perfusion ↓', 'Angiotensinogène hépatique → Ang I → Ang II (ECA, chymase)', 'AT1 : PLC, IP3, Ca2+, vasoconstriction, aldostérone, prolifération, ROS', 'AT2 et Ang 1-7 (ECA2, récepteur MAS) : vasodilatation, cardioprotection', 'Aldostérone : Na+/K+-ATPase, NHE3, NCC, ENaC ; Na+ retenu, K+ et H+ sécrétés', 'IEC et sartans', 'Addison : mélanodermie, hypoNa, hyperK, hypotension, hypoglycémie', 'Conn : HTA, hypokaliémie, alcalose métabolique', 'Cushing : faciès lunaire, HTA, hypokaliémie, alcalose'] },
{ q: 'Comment évalue-t-on la fonction rénale ? Expliquez la clairance, la créatinine, l\'urée, et l\'intérêt du trou osmolaire et du trou anionique.', src: 'Diapositives 23-52',
  grid: ['Clairance = U × V / P', 'Inuline : ni sécrétée ni réabsorbée, DFG 120 mL/min (homme)', 'Clairance de la créatinine ≈ DFG en pratique', 'Créatinine sérique 0,3-1,2 mg/dL, double si DFG −50 %', 'Urée dépendante des apports protéiques et du catabolisme', 'Nouveaux marqueurs : cystatine C, NGAL, IL-18', 'Osmolalité calculée = 2 Na + glucose/18 + urée/2,8', 'Trou osmolaire > 10 : éthanol, méthanol, éthylène glycol, CC', 'TA = (Na + K) − (Cl + HCO3) = 10 ± 2'] }
],
short: [
{ q: 'Un symptôme de la maladie d\'Addison ?', a: 'Mélanodermie, hypotension, hyponatrémie, hyperkaliémie, hypoglycémie, asthénie.' },
{ q: 'Pourquoi une mélanodermie dans la maladie d\'Addison ?', a: 'L\'ACTH est élevée (pas de rétrocontrôle par le cortisol) ; elle dérive de la POMC comme la MSH.' },
{ q: 'Trouble acide-base et ionique du syndrome de Conn ?', a: 'Alcalose métabolique avec hypokaliémie, HTA.' },
{ q: 'Formule de l\'osmolalité calculée et valeur du trou osmolaire normal ?', a: '2 Na + glucose/18 + urée/2,8 (en mg/dL) ; trou &lt; 10 mOsm/L.' },
{ q: 'Trois substances qui augmentent le trou osmolaire ?', a: 'Éthanol, méthanol, éthylène glycol (aussi CC, lactate).' },
{ q: 'Stœchiométrie de la Na<sup>+</sup>/K<sup>+</sup>-ATPase ?', a: '3 Na<sup>+</sup> sortent, 2 K<sup>+</sup> entrent pour 1 ATP.' },
{ q: 'Quelle part de la VO<sub>2</sub> rénale sert au transport du Na<sup>+</sup> ?', a: 'Environ 70 %.' },
{ q: 'Que devient la créatinine sérique quand le DFG baisse de 50 % ?', a: 'Elle double.' },
{ q: 'Pourquoi la clairance de la créatinine approche-t-elle celle de l\'inuline ?', a: 'La créatinine réabsorbée est compensée par une sécrétion tubulaire équivalente.' },
{ q: 'Quel pourcentage du filtrat est réabsorbé dans le tubule proximal ?', a: '80 %.' },
{ q: 'Stimuli de la vasopressine ?', a: 'Hausse de 1 % de l\'osmolalité plasmatique ou baisse de 10 % du volume circulant.' },
{ q: 'Effets de l\'angiotensine II via AT1 ?', a: 'Vasoconstriction, sécrétion d\'aldostérone, prolifération des muscles lisses, inflammation, ROS, effet prothrombotique.' },
{ q: 'Où agissent l\'aldostérone et la vasopressine dans le néphron ?', a: 'Aldostérone : tube distal et collecteur (Na<sup>+</sup> contre K<sup>+</sup>/H<sup>+</sup>, ENaC) ; vasopressine : tube collecteur (aquaporines).' },
{ q: 'Où sont produits l\'ANP et le BNP et quel est leur effet ?', a: 'Oreillettes (ANP), ventricules (BNP) ; natriurèse et baisse de pression, élevés dans l\'insuffisance cardiaque.' },
{ q: 'Cause la plus fréquente d\'hyperkaliémie sévère et risque ?', a: 'L\'insuffisance rénale ; arythmie cardiaque.' }
]
});
