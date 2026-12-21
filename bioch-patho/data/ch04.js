BP.chapter({
id: 'lipides', num: '4', order: 4, prio: 1, freq: 11,
title: 'Lipides : lipoprotéines, &beta;-oxydation, cholestérol, dyslipidémies et traitements',
src: 'Chapitre 4 Lipides (352 diapositives)',
synth: `
<p class="lead">Le plus gros diaporama du cours. À l'examen : des <b>petites questions très ciblées</b> (seuil de LDL de l'hypercholestérolémie familiale, effets secondaires des statines, anti-PCSK9, fibrates, Tangier, apo B commune, inhibiteur de la CPT, déficit en MCAD) et des <b>cas</b> de bilan lipidique à interpréter. Repère des tuyaux : <b>apo A = HDL, apo B = LDL, apo C = VLDL/IDL</b>.</p>

<h3>1. Stockage, synthèse et mobilisation des TG</h3>
<ul>
<li>Les TG stockent <b>~2,5 fois plus d'ATP</b> que le glycogène par gramme et sans eau (le glycogène fixe 2 fois son poids d'eau) : <b>4 fois</b> plus d'énergie que le glycogène hydraté. 70 kg : 250 g de glycogène (1000 kcal, moins d'une journée) contre 16 kg de TG (plusieurs semaines de jeûne).</li>
<li><b>Lipogenèse</b> (cytosol, surtout foie) : étape limitante = <b>acétyl-CoA carboxylase</b> (acétyl-CoA + HCO<sub>3</sub><sup>-</sup> + ATP &rarr; malonyl-CoA), activée par le citrate, inhibée par les acyl-CoA à longue chaîne et par phosphorylation (AMPK, PKA). L'acétyl-CoA sort de la mitochondrie en <b>citrate</b> (citrate lyase). Palmitate : 14 NADPH, dont 8 par la voie du citrate (malique) et 6 par la <b>voie des pentoses</b>.</li>
<li><b>Lipolyse</b> : la <b>lipase hormonosensible</b> est activée par phosphorylation (AMPc-PKA).</li>
</ul>
<table class="tbl"><tr><th>Stimulateurs rapides</th><th>Stimulateurs lents</th><th>Inhibiteurs</th></tr>
<tr><td>Adrénaline, noradrénaline, glucagon, ACTH, sécrétine, vasopressine</td><td>Glucocorticoïdes, hormone de croissance</td><td><b>Insuline</b> (phosphodiestérase), prostaglandine E1</td></tr></table>
<h4>Cycle TG / acides gras et glycéronéogenèse</h4>
<ul>
<li>Au jeûne, plus d'AG sont libérés que nécessaire ; jusqu'à <b>65 %</b> sont réestérifiés (foie, tissus) et renvoyés en VLDL au tissu adipeux. Coût : 3-6 % de l'énergie du TG ; mieux vaut payer que manquer de carburant.</li>
<li>Le <b>glycérol-3-P</b> nécessaire vient du glucose (glycolyse) après repas, mais surtout de la <b>glycéronéogenèse</b> (version courte de la néoglucogenèse : pyruvate, lactate, alanine &rarr; oxaloacétate &rarr; PEP &rarr; DHAP &rarr; glycérol-3-P), prédominante même après repas. Enzymes : pyruvate carboxylase, malate déshydrogénases, <b>PEPCK</b> (enzyme clé, induite au jeûne dans le foie et le tissu adipeux), glycérol-3-P déshydrogénase.</li>
</ul>
<div class="trap"><b>Examen 2025 :</b> souris sans PEPCK dans le tissu adipeux : la <b>glycéronéogenèse</b> est bloquée, moins de glycérol-3-P pour réestérifier les AG, stockage de TG &darr; : <b>oui, perte de poids</b> (à l'inverse, la surexpression de PEPCK rend obèse).</div>

<h3>2. &beta;-oxydation, carnitine et leurs déficits</h3>
<figure class="fig">
<svg viewBox="0 0 680 210" role="img" aria-label="Entrée des AG dans la mitochondrie">
<g text-anchor="middle">
<rect class="bx" x="10" y="10" width="180" height="190" rx="10" fill-opacity=".4"/><text class="tb" x="100" y="28">CYTOSOL</text>
<rect class="bB" x="200" y="10" width="40" height="190" rx="6"/><text class="ts tn" x="220" y="30">ME</text>
<rect class="bB" x="330" y="10" width="40" height="190" rx="6"/><text class="ts tn" x="350" y="30">MI</text>
<rect class="bC" x="380" y="10" width="290" height="190" rx="10"/><text class="tb" x="525" y="28">MATRICE</text>
<text class="t" x="100" y="58">AG + CoA + ATP</text><text class="ts" x="100" y="72">acyl-CoA synthétase</text><line class="ar" x1="100" y1="78" x2="100" y2="96"/><text class="tb" x="100" y="110">Acyl-CoA</text>
<line class="ar" x1="140" y1="106" x2="258" y2="106"/><circle class="bA" cx="220" cy="106" r="16"/><text class="ts" x="220" y="110">CPT1</text>
<rect class="bA" x="70" y="140" width="130" height="44" rx="6"/><text class="ts tw" x="135" y="158">MALONYL-CoA</text><text class="ts tw" x="135" y="172">inhibe la CPT1</text>
<line class="arw" x1="180" y1="140" x2="212" y2="122"/>
<text class="tb" x="285" y="100">acyl-</text><text class="tb" x="285" y="114">carnitine</text>
<circle class="bx" cx="350" cy="106" r="16"/><text class="ts" x="350" y="102">trans-</text><text class="ts" x="350" y="112">locase</text>
<line class="ar" x1="310" y1="106" x2="334" y2="106"/><line class="ar" x1="366" y1="106" x2="420" y2="106"/>
<circle class="bA" cx="438" cy="106" r="16"/><text class="ts" x="438" y="110">CPT2</text>
<line class="ar" x1="454" y1="106" x2="500" y2="106"/><text class="tb" x="550" y="110">Acyl-CoA</text>
<line class="ar" x1="550" y1="118" x2="550" y2="140"/><text class="tb" x="550" y="156">&#946;-oxydation</text><text class="ts" x="550" y="172">acyl-CoA DH (MCAD...)</text><text class="ts" x="550" y="186">&#8594; acétyl-CoA, CC</text>
<text class="ts" x="600" y="60">carnitine recyclée</text><text class="ts" x="600" y="74">(lysine + méthionine)</text>
</g>
</svg>
<figcaption>Diapositives 46-52 : la membrane interne est imperméable au CoA ; les AG à longue chaîne (12-18 C) entrent sous forme d'acylcarnitine. Le malonyl-CoA (premier intermédiaire de la lipogenèse) inhibe la CPT1 : on ne synthétise pas et ne brûle pas les AG en même temps.</figcaption>
</figure>
<ul>
<li><b>Déficit primaire en carnitine</b> (transporteur membranaire du muscle, rein, cœur ; pas du foie) : crampes jusqu'à faiblesse sévère et décès ; traitement : carnitine orale. <b>Secondaire</b> : défauts de &beta;-oxydation (acylcarnitines perdues dans les urines), prématuré, dialyse.</li>
<li><b>Déficit en CPT2</b> (le plus fréquent) : forme partielle musculaire : faiblesse lors d'un effort prolongé, <b>myoglobinurie</b>. <b>Si perte &gt; 90 %</b> (CPT2 ou CPT1 hépatique) : dès l'enfance, déclenché par le jeûne : <b>hypoglycémie hypocétosique</b>, hyperammoniémie, atteinte cardiaque, décès. Traitement : régime pauvre en AG longs, éviter le jeûne, <b>TG à chaîne moyenne</b> (entrent sans carnitine).</li>
<li><b>Déficit en MCAD</b> (acyl-CoA déshydrogénase des chaînes moyennes, 1re étape de la &beta;-oxydation) : avant 2 ans, après &ge; 12 h de jeûne : vomissements, léthargie, coma, <b>hypoglycémie hypocétosique</b>. Diagnostic : produits urinaires ; traitement : éviter le jeûne, régime riche en glucides, carnitine.</li>
</ul>
<div class="key"><b>Pourquoi « hypoglycémie hypocétosique » ?</b> (examen 2017) Le bloc de la &beta;-oxydation hépatique empêche la cétogenèse (pas de CC) et prive la néoglucogenèse de l'ATP et du NADH qu'elle tire des AG ; le muscle, privé d'AG, consomme davantage de glucose : <b>hypoglycémie profonde sans corps cétoniques</b>.</div>
<p>Rapport &beta;-hydroxybutyrate / acétoacétate sanguin = reflet du NAD<sup>+</sup>/NADH mitochondrial hépatique (~3/1 après une nuit de jeûne). Le muscle consomme les CC tôt dans le jeûne puis passe aux AG pour les laisser au cerveau. L'isoenzyme mitochondriale de l'HMG-CoA synthase est induite au jeûne ; l'HMG-CoA lyase n'existe que dans le foie (et le rein).</p>

<h3>3. Cholestérol</h3>
<ul>
<li>70 % estérifié, 30 % libre ; constituant des membranes, abondant dans la bile (excès : <b>lithiase</b>). Le foie reçoit ~1300 mg/j de cholestérol, l'élimine par la bile (sels biliaires 250 mg + cholestérol 550 mg), le stocke en esters ou l'exporte en VLDL, et en synthétise ~800 mg/j.</li>
<li><b>HMG-CoA réductase</b> (HMG-CoA &rarr; mévalonate, 2 NADPH) = étape limitante, <b>inhibée par le cholestérol</b> (rétrocontrôle : c'est l'« inhibiteur physiologique », examen 2011) ; le cholestérol IC diminue aussi la transcription du <b>récepteur LDL</b> (jusqu'à 10 fois). Le foie est le centre de la régulation (récepteurs LDL, acides biliaires, activité réductase maximale).</li>
</ul>
<table class="tbl"><tr><th>Valeurs de référence (ESC 2006)</th><th>mg/dL</th></tr>
<tr><td>Cholestérol total</td><td>130-190 (cible &lt; 175 chez le diabétique / en prévention secondaire)</td></tr>
<tr><td>Triglycérides</td><td>&lt; 150</td></tr><tr><td>HDL</td><td>40-75</td></tr><tr><td>LDL</td><td>&lt; 115</td></tr></table>
<p><b>Formule de Friedewald</b> : LDL = cholestérol total &minus; (TG/5 + HDL), fausse si TG &gt; 400 mg/dL.</p>

<h3>4. Les lipoprotéines</h3>
<figure class="fig">
<svg viewBox="0 0 680 270" role="img" aria-label="Cycle des lipoprotéines">
<g text-anchor="middle">
<rect class="bx" x="10" y="10" width="120" height="40" rx="8"/><text class="tb" x="70" y="35">Intestin</text>
<line class="ar" x1="130" y1="30" x2="178" y2="30"/>
<rect class="bD" x="180" y="10" width="150" height="40" rx="8"/><text class="tb" x="255" y="28">Chylomicron</text><text class="ts" x="255" y="42">apo B-48, C, E, A</text>
<line class="ar" x1="330" y1="30" x2="398" y2="30"/><text class="ts" x="364" y="22">LPL (apo C-II)</text>
<rect class="bD" x="400" y="10" width="150" height="40" rx="8"/><text class="tb" x="475" y="28">Remnant</text><text class="ts" x="475" y="42">apo B-48, E</text>
<line class="ar" x1="550" y1="30" x2="598" y2="58"/>
<rect class="bB" x="560" y="60" width="110" height="60" rx="8"/><text class="tb" x="615" y="84">FOIE</text><text class="ts" x="615" y="100">récepteurs apo E,</text><text class="ts" x="615" y="112">LDL, LRP</text>
<line class="ar" x1="560" y1="100" x2="482" y2="140"/>
<rect class="bD" x="360" y="130" width="120" height="40" rx="8"/><text class="tb" x="420" y="148">VLDL</text><text class="ts" x="420" y="162">apo B-100, C, E</text>
<line class="ar" x1="360" y1="150" x2="302" y2="150"/><text class="ts" x="330" y="142">LPL</text>
<rect class="bD" x="200" y="130" width="100" height="40" rx="8"/><text class="tb" x="250" y="148">IDL</text><text class="ts" x="250" y="162">B-100, E</text>
<line class="ar" x1="200" y1="150" x2="142" y2="150"/><text class="ts" x="172" y="142">LH</text>
<rect class="bA" x="20" y="130" width="120" height="40" rx="8"/><text class="tb" x="80" y="148">LDL</text><text class="ts" x="80" y="162">apo B-100 seule</text>
<line class="ar" x1="80" y1="170" x2="80" y2="200"/><text class="ts" x="80" y="214">récepteur LDL :</text><text class="ts" x="80" y="226">foie 70 %, tissus 30 %</text>
<path class="ar dash" d="M250 170 C 300 250, 520 240, 600 122"/><text class="ts" x="420" y="236">IDL captées par le foie (apo E)</text>
<rect class="bC" x="170" y="200" width="170" height="60" rx="8"/><text class="tb" x="255" y="218">HDL (apo A-I)</text><text class="ts" x="255" y="234">captent le cholestérol (ABCA1,</text><text class="ts" x="255" y="248">LCAT) &#8594; foie (SR-B1)</text>
<path class="ar" d="M340 228 C 470 210, 560 160, 600 122"/>
</g>
</svg>
<figcaption>Diapositives 214-282 : voie exogène (chylomicrons), voie endogène (VLDL &rarr; IDL &rarr; LDL, une seule apo B-100 conservée du VLDL au LDL : chaque LDL vient d'un VLDL) et transport inverse du cholestérol par les HDL. LH = lipase hépatique.</figcaption>
</figure>
<table class="tbl"><tr><th>Classe</th><th>Densité</th><th>Lipides (%)</th><th>Apo principales</th></tr>
<tr><td>Chylomicrons</td><td>&lt; 0,95</td><td>97-99</td><td>B-48, C, E, A</td></tr>
<tr><td>VLDL</td><td>0,95-1,006</td><td>90-95</td><td>B-100, C, E</td></tr>
<tr><td>IDL</td><td>1,006-1,019</td><td>80-85</td><td>B-100, E</td></tr>
<tr><td>LDL</td><td>1,019-1,063</td><td>75-80</td><td><b>B-100</b> (95-100 %)</td></tr>
<tr><td>HDL</td><td>1,063-1,210</td><td>50-55</td><td><b>A-I</b>, A-II, C, D, E</td></tr></table>
<ul>
<li><b>4 enzymes</b> : <b>LPL</b> (endothélium du muscle et du tissu adipeux, ancrée aux héparane sulfates, activée par l'<b>apo C-II</b> ; hydrolyse les TG des chylomicrons et VLDL ; l'insuline l'active dans le tissu adipeux, pas dans le muscle ; énergie dans le muscle, stockage dans le tissu adipeux blanc, thermogenèse dans le brun, lait dans le sein) ; <b>lipase hépatique</b> (VLDL/IDL &rarr; LDL) ; <b>LCAT</b> (hépatique, activée par l'apo A-I : estérifie le cholestérol des HDL, qui deviennent sphériques) ; <b>ACAT</b> (intracellulaire : estérifie pour le stockage). La <b>CETP</b> échange esters de cholestérol (HDL &rarr; VLDL/LDL) contre TG.</li>
<li><b>LDL</b> : corrélation positive avec l'athérosclérose ; à LDL égal, des TG élevés donnent des <b>LDL petites et denses</b>, les plus athérogènes. L'apo B reflète le nombre de particules athérogènes. Accumulation non régulée d'esters par endocytose non spécifique (cellules spumeuses).</li>
<li><b>HDL</b> : naissantes (discoïdes) sécrétées par foie et intestin, enrichies par les débris des chylomicrons et VLDL ; ABCA1 fait sortir le cholestérol des cellules vers les pré-&beta;-HDL ; LCAT l'estérifie ; <b>SR-B1</b> du foie le récupère : <b>transport inverse</b>, d'où la relation inverse HDL / maladie coronaire. Sepsis : HDL et phospholipides &darr;, HDL remodelées (perte d'apo A-I, de LCAT, paraoxonase, PAF-acétylhydrolase) : perte de leurs effets immunomodulateurs.</li>
</ul>

<h3>5. Dyslipidémies</h3>
<table class="tbl"><tr><th>Type (Fredrickson)</th><th>Excès</th><th>Cause, signes</th></tr>
<tr><td><b>I</b></td><td>Chylomicrons</td><td>Déficit en <b>LPL</b> (récessif) ou en apo C-II ; dès la naissance ; TG 5000-10 000 mg/dL ; xanthomes éruptifs, hépatomégalie, <b>pancréatite</b>. Traitement : <b>restriction des graisses</b></td></tr>
<tr><td><b>IIa</b> / IIb</td><td>LDL / LDL + VLDL</td><td>Hypercholestérolémie (familiale = IIa)</td></tr>
<tr><td><b>III</b></td><td>&beta;-VLDL (remnants)</td><td>Anomalie de l'<b>apo E</b> : captation hépatique &darr; ; xanthomes des coudes et genoux, athérome précoce ; perte de poids</td></tr>
<tr><td><b>IV</b></td><td>VLDL</td><td>Surproduction de TG (hypertriglycéridémie familiale, hyperlipidémie combinée), intolérance au glucose, obésité, alcool, diabète de type 2</td></tr>
<tr><td><b>V</b></td><td>Chylomicrons + VLDL</td><td>Pancréatite</td></tr></table>
<h4>Hypercholestérolémie familiale</h4>
<ul>
<li><b>Autosomique dominante</b> (transmission 50 %), <b>1/400</b> (25 000 Belges, &lt; 4 % identifiés). Mutation du <b>récepteur LDL</b> (absent, ne lie pas le LDL, mal adressé ou ne s'internalise pas), de l'<b>apo B</b> ou de <b>PCSK9</b>.</li>
<li>Évoquer si <b>LDL &gt; 190 mg/dL chez l'adulte</b> (examen 2025), &gt; 135 chez l'enfant. Hétérozygote : LDL 320-500 mg/dL, TG et HDL normaux, LDL résidant 2,5 fois plus longtemps, coronaropathie vers 30-40 ans (50 % des hommes à 50 ans sans traitement). <b>Homozygote</b> : 600-1200 mg/dL, xanthélasmas, arc cornéen, <b>infarctus dans la 1re décennie</b> (examens 2012 et 2014 : enfant de 12 ans avec infarctus).</li>
<li>Traitement : enfant : régime dès 4 ans, statines dès 10 ans ; adulte : LDL &lt; 100 (statine &plusmn; ézétimibe) ou &lt; 70 mg/dL après un accident cardiaque (+ anti-PCSK9).</li>
</ul>
<p><b>Hypercholestérolémie secondaire</b> : <b>hypothyroïdie</b> (récepteurs LDL diminués, clairance retardée) et <b>syndrome néphrotique</b> (surproduction de VLDL) (examen 2011), aussi grossesse, Cushing, corticoïdes, immunosuppresseurs, diabète.</p>
<h4>Hypolipoprotéinémies</h4>
<ul>
<li>D'abord <b>exclure</b> : végétarisme strict, malabsorption (pancréatite chronique), <b>cirrhose</b>, malnutrition (<b>anorexie</b>), hyperthyroïdie (examen 2025).</li>
<li><b>Abêtalipoprotéinémie</b> (Bassen-Kornzweig) : pas de lipoprotéines à apo B ; rétinite pigmentaire, malabsorption, neuropathie ataxique, <b>acanthocytes</b>. <b>Hypobêtalipoprotéinémie</b> (mutation apo B) : LDL 10-20 %, stéatose, protection cardiovasculaire.</li>
<li><b>Maladie de Tangier</b> (récessive, 1/1 000 000) : défaut d'<b>ABCA1</b> : <b>absence de HDL</b>, esters de cholestérol dans le système réticulo-endothélial (hépatosplénomégalie, adénopathies, amygdales orange) (examen 2014). Déficit en apo A-I/C-III, en LCAT (HDL discoïdes, dépôts cornéens, insuffisance rénale).</li>
<li>Excès de <b>Lp(a)</b> (LDL liée à une protéine qui ressemble au plasminogène) : athérosclérose et thrombose précoces.</li>
</ul>

<h3>6. Traitements</h3>
<table class="tbl"><tr><th>Médicament</th><th>Mécanisme</th><th>Effets / effets secondaires</th></tr>
<tr><td><b>Statines</b></td><td>Inhibent l'<b>HMG-CoA réductase</b> ; la baisse du cholestérol hépatique active SREBP : <b>récepteurs LDL &uarr;</b></td><td>LDL &darr; 25-50 %. <b>Toxicité musculaire</b> : myalgies (2-11 %), myopathie (0,5 %, CK &gt; 10 N), <b>rhabdomyolyse</b> (0,1 %, CK &gt; 40 N, urines brunes, insuffisance rénale) ; <b>transaminases &uarr;</b> (0,5-3 %, ALAT, ASAT). Interactions via CYP3A4 (ciclosporine, fibrates, azolés, macrolides, amiodarone, antiprotéases)</td></tr>
<tr><td><b>Ézétimibe</b></td><td>Bloque NPC1L1 (transporteur intestinal des stérols)</td><td>LDL &darr; ~20 % ; en complément ou à la place d'une statine</td></tr>
<tr><td><b>Anti-PCSK9</b> (alirocumab, sous-cutané)</td><td>La PCSK9 dégrade les récepteurs LDL ; <b>les statines augmentent la PCSK9</b> (ce qui limite leur effet) : l'anticorps restaure les récepteurs</td><td>LDL &darr; 60-70 % en plus d'une statine ; HF non contrôlée, très haut risque, intolérance aux statines</td></tr>
<tr><td><b>Fibrates</b></td><td>Agonistes <b>PPAR-&alpha;</b> : LPL &uarr;, apo C-III &darr;, &beta;-oxydation &uarr;, apo A-I/A-II &uarr;</td><td><b>TG &darr; 20-50 %</b>, HDL &uarr; 2-20 %, peu d'effet sur le LDL. Transaminases, lithiase, myopathie (surtout avec statine), créatinine &uarr;</td></tr>
<tr><td>Niacine (vit B3)</td><td>Bloque la lipolyse adipeuse : moins d'AG, moins de VLDL</td><td>TG, LDL &darr;, HDL &uarr; ; pas de bénéfice ajouté aux statines (AIM-HIGH). Carence : pellagre (diarrhée, dermatite, démence)</td></tr>
<tr><td>Oméga-3 (EPA)</td><td>VLDL hépatiques &darr;, clairance &uarr;</td><td>TG &darr; 25 % si &gt; 500 mg/dL</td></tr>
<tr><td>Cholestyramine</td><td>Chélate les acides biliaires</td><td>Synthèse des sels biliaires et captation des LDL &uarr;</td></tr>
<tr><td>Acide bempédoïque ; inclisiran ; olézarsen</td><td>Inhibe l'ATP citrate lyase (absente du muscle) ; ARNi anti-PCSK9 (2 fois/an) ; antisens anti-apo C-III</td><td>Alternative en cas d'intolérance aux statines ; LDL ; TG</td></tr></table>
<div class="tip">Levure de riz rouge = monacolines, c'est-à-dire une statine. Tout le monde ne doit pas être traité : le risque se calcule (score SCORE) ; le régime et l'hygiène de vie restent la base.</div>
`,
exercises: [
{ t: 'Bilan lipidique (examen 2015)', q: 'Homme de 27 ans en bonne santé : cholestérol total 325, HDL 35, TG 2760 mg/dL. Interprétation, risque, conseils et traitement ?', a: 'Hypertriglycéridémie majeure (TG &gt; 1000) : hyperchylomicronémie de type I ou V (déficit en LPL/apo C-II ou forme familiale aggravée par l\'alcool, l\'obésité, le diabète). Friedewald inutilisable (TG &gt; 400). Risque immédiat : <b>pancréatite aiguë</b>. Conseils : régime pauvre en graisses et en sucres rapides, arrêt de l\'alcool, perte de poids, traiter un diabète. Traitement : <b>fibrate</b> (PPAR-&alpha;, LPL &uarr;), oméga-3.' },
{ t: 'Calcul du LDL', q: 'Cholestérol total 260, HDL 50, TG 150 mg/dL. LDL ?', a: 'Friedewald : 260 &minus; (150/5 + 50) = 260 &minus; 80 = <b>180 mg/dL</b> (cible &lt; 115 ; si &gt; 190, penser à l\'hypercholestérolémie familiale).' },
{ t: 'Enfant de 12 ans', q: 'Infarctus du myocarde chez un garçon de 12 ans, décès par infarctus d\'adolescents dans la famille, xanthélasmas, cholestérol 850 mg/dL. Diagnostic ?', a: '<b>Hypercholestérolémie familiale homozygote</b> (récepteur LDL absent ou non fonctionnel) : LDL 600-1200 mg/dL, coronaropathie dans la 1re décennie.' }
],
open: [
{ q: 'Hypercholestérolémie : décrivez la régulation de la synthèse du cholestérol et du récepteur LDL, l\'hypercholestérolémie familiale, les causes secondaires et les traitements (mécanismes et effets secondaires).', src: 'Examens 2011, 2017, 2025',
  grid: ['HMG-CoA réductase = étape limitante, inhibée par le cholestérol (rétrocontrôle)', 'Cholestérol IC diminue la transcription du récepteur LDL', 'HF : autosomique dominante, 1/400, récepteur LDL, apo B ou PCSK9', 'LDL > 190 mg/dL chez l\'adulte ; homozygote 600-1200, infarctus précoce', 'Causes secondaires : hypothyroïdie, syndrome néphrotique (+ diabète, Cushing...)', 'Statines : HMG-CoA réductase, récepteurs LDL ↑ (SREBP)', 'Effets secondaires : myalgies à rhabdomyolyse, transaminases ↑', 'Ézétimibe (NPC1L1)', 'Anti-PCSK9 : les statines augmentent PCSK9, l\'anticorps protège les récepteurs', 'Régime et évaluation du risque avant traitement'] },
{ q: 'Décrivez le transport des lipides par les lipoprotéines (classes, apolipoprotéines, enzymes) et le transport inverse du cholestérol.', src: 'Diapositives 214-282',
  grid: ['5 classes selon la densité : chylomicrons, VLDL, IDL, LDL, HDL', 'Chylomicrons : intestin, apo B-48, voie lymphatique, LPL, remnants captés par le foie (apo E)', 'VLDL hépatiques (apo B-100) → IDL → LDL (lipase hépatique), même apo B-100', 'LDL : récepteur LDL (foie 70 %), athérogènes', 'LPL activée par apo C-II, endothéliale (muscle, tissu adipeux), régulée par l\'insuline', 'LCAT activée par apo A-I, ACAT intracellulaire, CETP', 'HDL : ABCA1, LCAT, SR-B1 hépatique = transport inverse', 'HDL inversement corrélées au risque coronarien'] },
{ q: 'Expliquez pourquoi un déficit d\'une enzyme de la β-oxydation (MCAD) ou en CPT entraîne une hypoglycémie hypocétosique ; décrivez l\'entrée des AG dans la mitochondrie et les traitements.', src: 'Examens 2012, 2015, 2017',
  grid: ['Activation en acyl-CoA dans le cytosol', 'Transport par la carnitine : CPT1, translocase, CPT2', 'Malonyl-CoA inhibe la CPT1', 'MCAD : 1re étape de la β-oxydation des chaînes moyennes', 'Bloc hépatique : pas de cétogenèse (hypocétose)', 'Néoglucogenèse privée d\'ATP/NADH issus des AG', 'Muscle sans AG consomme plus de glucose : hypoglycémie profonde', 'Déclenché par le jeûne (> 12 h), avant 2 ans ; CPT2 > 90 % : hyperammoniémie, cœur', 'Traitement : éviter le jeûne, glucides, TG à chaîne moyenne, carnitine'] }
],
short: [
{ q: 'Valeur de LDL-C faisant penser à une hypercholestérolémie familiale chez l\'adulte ?', a: '&gt; 190 mg/dL (&gt; 135 chez l\'enfant).' },
{ q: 'Un effet secondaire des statines ?', a: 'Toxicité musculaire (myalgies jusqu\'à la rhabdomyolyse) ; élévation des transaminases.' },
{ q: 'Autre médicament pour baisser le LDL à la place d\'une statine ?', a: 'Ézétimibe, anticorps anti-PCSK9, acide bempédoïque, inclisiran.' },
{ q: 'Pourquoi associer un anti-PCSK9 à une statine ?', a: 'Les statines augmentent la PCSK9 qui dégrade les récepteurs LDL ; l\'anticorps empêche cette dégradation et potentialise la baisse du LDL.' },
{ q: 'Pourquoi utiliser un fibrate ?', a: 'Pour abaisser les TG (agoniste PPAR-&alpha; : LPL &uarr;, apo C-III &darr;) et augmenter un peu les HDL.' },
{ q: 'Déficit responsable de la maladie de Tangier ?', a: 'Défaut du transporteur ABCA1 : absence de HDL.' },
{ q: 'Quelle apolipoprotéine est commune aux VLDL, IDL et LDL ?', a: 'L\'apo B-100.' },
{ q: 'Inhibiteur de la CPT1 et pourquoi ?', a: 'Le malonyl-CoA : quand on synthétise des AG, on n\'en fait pas entrer pour les oxyder.' },
{ q: 'Risques d\'un déficit en CPT2 à 90 % ?', a: 'Hypoglycémie hypocétosique au jeûne, hyperammoniémie, atteinte cardiaque, décès.' },
{ q: 'Inhibiteur physiologique de l\'HMG-CoA réductase ?', a: 'Le cholestérol (rétrocontrôle négatif).' },
{ q: 'Deux pathologies qui provoquent directement une hypercholestérolémie secondaire ?', a: 'L\'hypothyroïdie et le syndrome néphrotique.' },
{ q: 'Que faut-il exclure devant une hypolipoprotéinémie ?', a: 'Malnutrition / anorexie, cirrhose, malabsorption, végétarisme strict, hyperthyroïdie.' },
{ q: 'Enzyme déficiente dans l\'hyperlipoprotéinémie de type I ?', a: 'La lipoprotéine lipase (ou son cofacteur apo C-II).' },
{ q: 'Formule de Friedewald et sa limite ?', a: 'LDL = CT &minus; (TG/5 + HDL), inutilisable si TG &gt; 400 mg/dL.' },
{ q: 'Activateur de la lipoprotéine lipase ?', a: 'L\'apo C-II.' },
{ q: 'Activateur de la LCAT ?', a: 'L\'apo A-I.' },
{ q: 'Rôle de SR-B1 ?', a: 'Récepteur hépatique des HDL qui récupère leurs esters de cholestérol (transport inverse).' },
{ q: 'Enzyme clé de la glycéronéogenèse ?', a: 'La PEPCK (induite au jeûne dans le foie et le tissu adipeux).' },
{ q: 'Trois stimulateurs rapides de la lipolyse ?', a: 'Adrénaline, glucagon, ACTH (aussi noradrénaline, sécrétine, vasopressine).' },
{ q: 'Pourquoi les TG stockent-ils mieux l\'énergie que le glycogène ?', a: '2,5 fois plus d\'ATP par gramme et stockés sans eau : ~4 fois plus d\'énergie que le glycogène hydraté.' },
{ q: 'Signes d\'une hypercholestérolémie familiale homozygote ?', a: 'Cholestérol 600-1200 mg/dL, xanthélasmas, arc cornéen, infarctus dans l\'enfance.' },
{ q: 'Mode d\'action de l\'ézétimibe ?', a: 'Bloque NPC1L1 : absorption intestinale (et biliaire) du cholestérol &darr;, récepteurs LDL &uarr;.' }
]
});
