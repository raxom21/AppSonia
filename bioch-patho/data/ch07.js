BP.chapter({
id: 'poumons', num: '7', order: 9, prio: 2, freq: 8,
title: 'Poumons : hypoxie, HIF, radicaux libres, mucoviscidose',
src: 'Chap 7 Poumons (91 diapositives) + radicaux libres du chap 5',
synth: `
<p class="lead">Trois sujets d'examen : le <b>schéma de la synthèse et de la régulation des radicaux libres</b> (grande question 2011 et 2015), l'<b>adaptation à l'hypoxie (HIF)</b> en lien avec l'inflammation et le cancer (grande question 2014), la <b>mucoviscidose</b> (diagnostic, nouvelles thérapies : tuyaux +++).</p>

<h3>1. Transport et consommation d'O<sub>2</sub></h3>
<ul>
<li><b>DO<sub>2</sub></b> (transport) = débit cardiaque (index) &times; Hb &times; SaO<sub>2</sub> &times; 1,34 &times; 10. <b>VO<sub>2</sub></b> (consommation) = IC &times; (CaO<sub>2</sub> &minus; CvO<sub>2</sub>) &times; 10. <b>Extraction</b> O<sub>2</sub>ER = VO<sub>2</sub>/DO<sub>2</sub> &asymp; (SaO<sub>2</sub> &minus; SvO<sub>2</sub>)/SaO<sub>2</sub>.</li>
<li>Normalement la VO<sub>2</sub> est <b>indépendante</b> du transport : quand DO<sub>2</sub> baisse, l'extraction augmente. Sous un seuil, la <b>DO<sub>2</sub> critique</b>, la VO<sub>2</sub> devient dépendante du transport : hypoxie tissulaire, apparition de <b>lactate</b>. Dans l'inflammation (anémie inflammatoire), on atteint ce seuil plus vite.</li>
</ul>

<h3>2. Adaptation à l'hypoxie : HIF (Nobel 2019)</h3>
<figure class="fig">
<svg viewBox="0 0 680 250" role="img" aria-label="Régulation de HIF par l'oxygène">
<g text-anchor="middle">
<rect class="bB" x="10" y="10" width="320" height="230" rx="10" fill-opacity=".5"/><text class="tb tn" x="170" y="30">NORMOXIE</text>
<rect class="bx" x="100" y="44" width="140" height="28" rx="6"/><text class="tb" x="170" y="63">HIF-&#945;</text>
<line class="ar" x1="170" y1="72" x2="170" y2="98"/><text class="ts" x="250" y="88">prolyl-hydroxylases (PHD)</text><text class="ts" x="250" y="100">+ O&#8322;</text>
<rect class="bx" x="80" y="100" width="180" height="28" rx="6"/><text class="t" x="170" y="119">HIF-&#945; hydroxylé</text>
<line class="ar" x1="170" y1="128" x2="170" y2="154"/><text class="ts" x="252" y="146">pVHL (E3 ubiquitine ligase)</text>
<rect class="bA" x="60" y="156" width="220" height="40" rx="6"/><text class="tb" x="170" y="174">ubiquitinylation</text><text class="ts" x="170" y="188">&#8594; dégradation par le protéasome</text>
<text class="ts" x="170" y="222">pas de réponse transcriptionnelle</text>
<rect class="bA" x="350" y="10" width="320" height="230" rx="10" fill-opacity=".5"/><text class="tb tw" x="510" y="30">HYPOXIE</text>
<rect class="bx" x="380" y="44" width="260" height="28" rx="6"/><text class="tb" x="510" y="63">HIF-&#945; stable (PHD inactives)</text>
<line class="ar" x1="510" y1="72" x2="510" y2="98"/>
<rect class="bx" x="380" y="100" width="260" height="40" rx="6"/><text class="tb" x="510" y="118">HIF-&#945; + HIF-1&#946; &#8594; noyau</text><text class="ts" x="510" y="132">fixation sur les HRE des gènes cibles</text>
<line class="ar" x1="510" y1="140" x2="510" y2="160"/>
<rect class="bC" x="362" y="162" width="296" height="70" rx="6"/><text class="ts" x="510" y="180">EPO (GR) ; VEGF, PDGF, TGF (angiogenèse)</text><text class="ts" x="510" y="196">GLUT et enzymes de la glycolyse</text><text class="ts" x="510" y="212">TLR et NF-&#954;B (inflammation)</text><text class="ts" x="510" y="226">hepcidine &#8595; (absorption du fer &#8593;)</text>
</g>
</svg>
<figcaption>Diapositives 8-19 : HIF est un hétérodimère (HIF-1&alpha; ubiquitaire ou HIF-2&alpha; restreint à certains tissus, + HIF-1&beta;). En présence d'O<sub>2</sub>, la sous-unité &alpha; est hydroxylée puis reconnue par le produit du gène de von Hippel-Lindau et détruite.</figcaption>
</figure>
<ul>
<li><b>Hypoxie et inflammation</b> : HIF stimule <b>NF-&kappa;B</b> et l'expression des <b>Toll-like receptors</b> (TLR : récepteurs des cellules de l'immunité innée qui reconnaissent les motifs conservés des pathogènes et activent NF-&kappa;B) ; NF-&kappa;B stimule à son tour HIF : <b>boucle d'amplification</b>. L'hypoxie renforce l'immunité innée et freine l'immunité adaptative, ce qui limite les dégâts tissulaires collatéraux.</li>
<li><b>Hypoxie et cancer</b> (examen 2014) : au centre de la tumeur hypoxique, HIF augmente les GLUT et les enzymes glycolytiques (PKM2), l'angiogenèse et, avec NF-&kappa;B, la transition épithélio-mésenchymateuse : la tumeur devient plus invasive. Voir aussi le chapitre 3.</li>
</ul>

<h3>3. Radicaux libres de l'oxygène (ROS)</h3>
<p><b>Stress oxydant</b> : production de ROS supérieure aux capacités de défense, avec lésions des biomolécules. Les ROS sont aussi des <b>seconds messagers</b> (adhésion leucocytaire, tonus vasculaire, NF-&kappa;B).</p>
<figure class="fig">
<svg viewBox="0 0 680 360" role="img" aria-label="Synthèse et régulation des radicaux libres">
<g text-anchor="middle">
<text class="th tn" x="340" y="18">SOURCES (3 mécanismes in vivo + phagocyte)</text>
<rect class="bx" x="10" y="28" width="160" height="56" rx="8"/><text class="ts" x="90" y="44">1. Métaux décompartimentés</text><text class="ts" x="90" y="58">(fer, cuivre libres)</text><text class="ts" x="90" y="72">+ O&#8322;</text>
<rect class="bx" x="180" y="28" width="160" height="56" rx="8"/><text class="ts" x="260" y="44">2. Chaîne respiratoire</text><text class="ts" x="260" y="58">fuite aux complexes I</text><text class="ts" x="260" y="72">(NADH DH) et III (ubiquinone)</text>
<rect class="bx" x="350" y="28" width="160" height="56" rx="8"/><text class="ts" x="430" y="44">3. Réactions enzymatiques</text><text class="ts" x="430" y="58">oxydases des AG</text><text class="ts" x="430" y="72">(peroxysome) &#8594; H&#8322;O&#8322;</text>
<rect class="bx" x="520" y="28" width="150" height="56" rx="8"/><text class="ts" x="595" y="44">Phagocyte : NADPH</text><text class="ts" x="595" y="58">oxydase (burst respiratoire,</text><text class="ts" x="595" y="72">NADPH des pentoses)</text>
<line class="ar" x1="260" y1="84" x2="190" y2="110"/><line class="ar" x1="595" y1="84" x2="250" y2="114"/>
<rect class="bA" x="110" y="112" width="150" height="34" rx="8"/><text class="tb" x="185" y="128">O&#8322;&#8226;&#8315; superoxyde</text><text class="ts" x="185" y="141">(O&#8322; + 1 e&#8315;)</text>
<line class="arw" x1="260" y1="129" x2="370" y2="129"/><text class="ts tn" x="315" y="121">SOD</text><text class="ts" x="315" y="143">(Mn mito, CuZn)</text>
<rect class="bA" x="372" y="112" width="120" height="34" rx="8"/><text class="tb" x="432" y="134">H&#8322;O&#8322;</text>
<line class="ar" x1="430" y1="84" x2="430" y2="110"/>
<line class="arw" x1="432" y1="146" x2="300" y2="196"/><text class="ts tw" x="310" y="170">Fenton : Fe&#178;&#8314; + H&#8322;O&#8322;</text><text class="ts tw" x="310" y="182">(Haber-Weiss avec O&#8322;&#8226;&#8315;)</text>
<line class="ar" x1="90" y1="84" x2="210" y2="196"/>
<rect class="bA" x="170" y="198" width="180" height="34" rx="8"/><text class="tb tw" x="260" y="220">&#8226;OH radical hydroxyle</text>
<line class="arw" x1="492" y1="129" x2="560" y2="129"/><text class="ts" x="526" y="121">MPO + Cl&#8315;</text>
<rect class="bA" x="562" y="112" width="108" height="34" rx="8"/><text class="tb" x="616" y="128">HOCl</text><text class="ts" x="616" y="141">(bactéricide)</text>
<line class="ar" x1="185" y1="146" x2="85" y2="196"/><text class="ts" x="100" y="166">+ NO</text>
<rect class="bA" x="10" y="198" width="150" height="34" rx="8"/><text class="tb" x="85" y="220">ONOO&#8315; peroxynitrite</text>
<rect class="bD" x="10" y="246" width="340" height="40" rx="8"/><text class="tb" x="180" y="263">CIBLES : lipides (peroxydation membranaire),</text><text class="tb" x="180" y="278">protéines, ADN, glucides (AGE)</text>
<line class="ar" x1="180" y1="232" x2="180" y2="246"/>
<rect class="bC" x="370" y="160" width="300" height="190" rx="10"/><text class="tb" x="520" y="178">DÉFENSES (4 lignes)</text>
<text class="ts" x="520" y="198">1. Séquestration des métaux : transferrine,</text><text class="ts" x="520" y="211">ferritine (fer), albumine, céruloplasmine</text><text class="ts" x="520" y="224">(cuivre), haptoglobine (Hb)</text>
<text class="ts" x="520" y="244">2. Enzymes : SOD (O&#8322;&#8226;&#8315; &#8594; H&#8322;O&#8322;),</text><text class="ts" x="520" y="257">catalase (peroxysome : H&#8322;O&#8322; &#8594; H&#8322;O + O&#8322;)</text>
<text class="ts" x="520" y="277">3. Glutathion (1-5 mM, GSH/GSSG = 100/1) :</text><text class="ts" x="520" y="290">GPx (sélénium) H&#8322;O&#8322; &#8594; H&#8322;O ; GSSG réduit</text><text class="ts" x="520" y="303">par la GSH réductase grâce au NADPH (pentoses)</text>
<text class="ts" x="520" y="323">4. Vitamines : C (phase aqueuse, recycle la E),</text><text class="ts" x="520" y="336">E (phase lipidique), A ; acide urique</text>
</g>
</svg>
<figcaption>Schéma de synthèse et de régulation des espèces radicalaires (diapositives 22-45 et chap 5, figure de Huet et al., Réanimation 2008), à savoir reproduire.</figcaption>
</figure>
<ul>
<li><b>Facteurs qui augmentent les ROS</b> : métaux (surcharge, décompartimentation), inflammation (NADPH oxydase, MPO), médicaments, alcool, tabac, O<sub>2</sub> hyperbare, ozone, <b>hyperglycémie</b> (AGE, voie des polyols).</li>
<li><b>Effets bénéfiques</b> : substrats d'enzymes, molécules de signalisation (H<sub>2</sub>O<sub>2</sub>), <b>bactéricidie</b> des phagocytes (O<sub>2</sub>&bull;<sup>-</sup> &rarr; H<sub>2</sub>O<sub>2</sub> &rarr; HOCl, principal oxydant des eaux de Javel).</li>
<li><b>Effets délétères</b> : peroxydation de la membrane (gradients ioniques et asymétrie des phospholipides perdus), produits avancés de lipoxydation, AGE.</li>
</ul>
<div class="trap"><b>Examen 2014 :</b> « citez une manière de contrer les radicaux libres » : SOD, catalase, glutathion peroxydase, vitamines C et E, séquestration du fer par la transferrine et la ferritine.</div>

<h3>4. Syndrome de détresse respiratoire aiguë et Na<sup>+</sup>/K<sup>+</sup>-ATPase</h3>
<ul>
<li>SDRA : lésion de la barrière alvéolo-capillaire, œdème alvéolaire riche en protéines, neutrophiles, ROS ; la résolution passe par la <b>réabsorption du liquide alvéolaire</b>.</li>
<li><b>Rôle de la Na<sup>+</sup>/K<sup>+</sup>-ATPase alvéolaire</b> (examen 2017) : située au pôle basolatéral des pneumocytes, elle expulse le Na<sup>+</sup> entré par les canaux apicaux (ENaC) ; l'eau suit le gradient osmotique : <b>clairance de l'œdème alvéolaire</b>. Son altération (hypoxie, hypercapnie) entretient l'œdème.</li>
</ul>

<h3>5. Mucoviscidose (fibrose kystique)</h3>
<ul>
<li>Maladie <b>autosomique récessive</b> du gène <b>CFTR</b> (chromosome 7), 1/3500 à 1/5000 naissances. Mutation la plus fréquente : <b>délétion de la phénylalanine 508</b> (F508del, ~70 % des patients). 2000 variants, 700 pathogènes.</li>
<li>CFTR = principal <b>canal Cl<sup>-</sup></b> apical : il contrôle la sécrétion de NaCl et d'eau. Dans le canal sudoral, il <b>réabsorbe</b> le Cl<sup>-</sup>. Son défaut explique la <b>sueur salée</b> (test de la sueur) et les sécrétions déshydratées et épaisses.</li>
<li><b>Poumon</b> : mucus épais, obstruction des petites voies aériennes, transport mucociliaire &darr;, <b>infections bactériennes récidivantes</b> et inflammation inappropriée (risque de pneumonie). <b>Pancréas</b> : canaux bouchés, maldigestion, <b>stéatorrhée</b>, autodigestion, kystes (80 %). <b>Intestin</b> : iléus méconial, fécalome.</li>
</ul>
<table class="tbl"><tr><th>Diagnostic (tuyau)</th><th>Traitements</th></tr>
<tr><td>1. <b>Test de la sueur</b> : Cl<sup>-</sup> &gt; 60-70 mmol/L<br>2. <b>Trypsine sanguine</b> au 5e jour : élevée (le pancréas enflammé la libère)<br>3. <b>Potentiel transépithélial nasal</b> (dès 5 ans)<br>4. <b>Génétique</b> : confirme</td><td>Enzymes pancréatiques, kinésithérapie et drainage, antibiotiques, transplantation. Espérance de vie passée de 15 à 53 ans (2021).<br><b>Nouvelles thérapies</b> : <b>correcteurs</b> (lumacaftor, tézacaftor, élexacaftor : plus de CFTR à la membrane) + <b>potentialisateur</b> (ivacaftor : augmente la probabilité d'ouverture du canal) : VEMS &uarr;, exacerbations et inflammation &darr;.</td></tr></table>
<p>Des anomalies acquises du CFTR existent aussi hors mucoviscidose (BPCO du fumeur).</p>

<h3>6. SARS-CoV-2</h3>
<p>Entrée virale par l'ACE2, atteinte endothéliale (endothélite), <b>immunothrombose</b> et angiogenèse pulmonaire ; fréquence élevée d'<b>embolies pulmonaires</b> en réanimation ; mortalité importante des SDRA COVID.</p>
`,
exercises: [
{ t: 'Calculer un transport d\'O<sub>2</sub>', q: 'Index cardiaque 3 L/min/m<sup>2</sup>, Hb 12 g/dL, SaO<sub>2</sub> 98 %, SvO<sub>2</sub> 70 %. DO<sub>2</sub>, extraction ?', a: 'DO<sub>2</sub> = 3 &times; 12 &times; 0,98 &times; 1,34 &times; 10 &asymp; <b>473 mL/min/m<sup>2</sup></b>. Extraction = (0,98 &minus; 0,70)/0,98 &asymp; <b>29 %</b>. Si l\'Hb tombe à 6 g/dL (anémie inflammatoire), la DO<sub>2</sub> est divisée par deux : l\'extraction doit doubler, et on approche la DO<sub>2</sub> critique (lactate).' }
],
open: [
{ q: 'Schématisez et expliquez la synthèse et la régulation des espèces radicalaires (radicaux libres de l\'oxygène).', src: 'Examens août 2011 et janvier 2015',
  grid: ['Définition du stress oxydant (production > défenses)', 'Sources : métaux libres (Fenton, Haber-Weiss) → •OH', 'Chaîne respiratoire mitochondriale (complexes I et III) → O2•-', 'Oxydases peroxysomales → H2O2', 'Phagocyte : NADPH oxydase (burst), MPO → HOCl', 'SOD : O2•- → H2O2 (Mn mitochondriale, CuZn)', 'Catalase (peroxysome) : H2O2 → H2O + O2', 'Glutathion peroxydase (sélénium), GSH régénéré par NADPH (pentoses phosphates)', 'Séquestration des métaux (transferrine, ferritine, céruloplasmine, haptoglobine) et vitamines C, E, A', 'Cibles : peroxydation lipidique, protéines, ADN ; rôle physiologique de signalisation et bactéricidie'] },
{ q: 'Décrivez l\'adaptation cellulaire à l\'hypoxie (HIF) et ses liens avec l\'inflammation et la croissance tumorale.', src: 'Examen mai 2014',
  grid: ['HIF : hétérodimère HIF-α (1α ubiquitaire, 2α restreint) + HIF-1β', 'Normoxie : hydroxylation par les PHD, reconnaissance par pVHL (E3), protéasome', 'Hypoxie : HIF-α stable, noyau, HRE', 'Gènes cibles : EPO, VEGF/PDGF (angiogenèse)', 'GLUT et enzymes de la glycolyse (lactate)', 'HIF stimule NF-κB et les TLR ; boucle HIF/NF-κB', 'DO2 critique : VO2 dépendante du transport, lactate', 'Tumeur : glycolyse anaérobie accrue, angiogenèse, invasion (TEM)'] },
{ q: 'Mucoviscidose : génétique, physiopathologie (poumon, pancréas, sueur), diagnostic et traitements, dont les nouvelles thérapies.', src: 'Tuyaux +++',
  grid: ['Autosomique récessive, gène CFTR (chromosome 7), F508del ≈ 70 %', 'CFTR = canal Cl- contrôlant la sécrétion de NaCl et d\'eau', 'Sueur : défaut de réabsorption du Cl- (sueur salée)', 'Poumon : mucus épais, clairance mucociliaire ↓, infections, inflammation', 'Pancréas : obstruction, maldigestion, stéatorrhée, kystes ; iléus méconial', 'Diagnostic : test de la sueur (Cl- > 60-70 mmol/L)', 'Trypsine sanguine élevée (J5), potentiel nasal, génétique', 'Traitements classiques : enzymes, kiné, antibiotiques, greffe', 'Correcteurs (lumacaftor, tézacaftor, élexacaftor) + potentialisateur (ivacaftor)'] }
],
short: [
{ q: 'Citez les trois grands mécanismes de production des ROS in vivo.', a: 'Réaction de l\'O<sub>2</sub> avec les métaux décompartimentés, fuite de la chaîne respiratoire (complexes I et III), réactions enzymatiques (oxydases peroxysomales).' },
{ q: 'Réaction catalysée par la superoxyde dismutase ?', a: '2 O<sub>2</sub>&bull;<sup>-</sup> + 2 H<sup>+</sup> &rarr; H<sub>2</sub>O<sub>2</sub> + O<sub>2</sub>.' },
{ q: 'Où se trouve la catalase et quel est son rôle ?', a: 'Dans les peroxysomes : H<sub>2</sub>O<sub>2</sub> &rarr; H<sub>2</sub>O + O<sub>2</sub>.' },
{ q: 'Que produit la myéloperoxydase ?', a: 'De l\'acide hypochloreux (HOCl) à partir de H<sub>2</sub>O<sub>2</sub> et Cl<sup>-</sup> : bactéricide.' },
{ q: 'Pourquoi le NADPH est-il indispensable à la défense antioxydante ?', a: 'Il régénère le glutathion réduit (GSH réductase) ; il vient de la voie des pentoses phosphates.' },
{ q: 'Une manière utilisée par les cellules pour contrer les radicaux libres ?', a: 'SOD, catalase, glutathion peroxydase, vitamines C et E, séquestration du fer (transferrine, ferritine).' },
{ q: 'Rapport GSH/GSSG dans la cellule ?', a: 'Environ 100/1.' },
{ q: 'Quelle vitamine antioxydante agit en phase lipidique ?', a: 'La vitamine E (&alpha;-tocophérol) ; la C agit en phase aqueuse et recycle la E.' },
{ q: 'Comment HIF-&alpha; est-il détruit en normoxie ?', a: 'Hydroxylé par les prolyl-hydroxylases, reconnu par pVHL (E3 ubiquitine ligase), dégradé par le protéasome.' },
{ q: 'Trois gènes cibles de HIF ?', a: 'EPO, VEGF, transporteurs du glucose / enzymes de la glycolyse.' },
{ q: 'Qu\'est-ce que la DO<sub>2</sub> critique ?', a: 'Le seuil de transport d\'O<sub>2</sub> sous lequel la consommation devient dépendante du transport (hypoxie, lactate).' },
{ q: 'Rôle de la Na<sup>+</sup>/K<sup>+</sup>-ATPase dans les alvéoles ?', a: 'Expulser le Na<sup>+</sup> au pôle basolatéral : l\'eau suit, ce qui assure la clairance de l\'œdème alvéolaire.' },
{ q: 'Mutation la plus fréquente de la mucoviscidose ?', a: 'Délétion de la phénylalanine 508 (F508del) du CFTR.' },
{ q: 'Seuil du test de la sueur évocateur de mucoviscidose ?', a: 'Cl<sup>-</sup> &gt; 60-70 mmol/L.' },
{ q: 'Pourquoi la trypsine sanguine est-elle élevée chez le nouveau-né atteint de mucoviscidose ?', a: 'Le pancréas obstrué et enflammé la relâche dans le sang.' },
{ q: 'Mode d\'action de l\'ivacaftor ?', a: 'Potentialisateur : augmente la probabilité d\'ouverture du canal CFTR.' },
{ q: 'Mode d\'action du lumacaftor ?', a: 'Correcteur : augmente la quantité de CFTR à la surface cellulaire.' },
{ q: 'Pourquoi une mutation du CFTR expose-t-elle aux pneumonies ?', a: 'Sécrétions déshydratées et épaisses, clairance mucociliaire réduite, inflammation inappropriée : infections récidivantes.' }
]
});
