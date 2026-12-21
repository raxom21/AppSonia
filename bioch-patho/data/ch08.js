BP.chapter({
id: 'adipeux', num: '8', order: 10, prio: 2, freq: 4,
title: 'Tissu adipeux : graisse brune, adiponectine, leptine, obésité',
src: 'Chap 8 Le tissu adipeux (78 diapositives)',
synth: `
<p class="lead">Chapitre court mais avec une <b>grande question type</b> : « l'adiponectine : les 4 grands mécanismes + schéma obligatoire » (janvier 2017). Il faut savoir enchaîner récepteurs &rarr; AMPK &rarr; ACC &rarr; malonyl-CoA &rarr; CPT1, et citer les effets vasculaires. En petite question : « citez deux adipokines ».</p>

<h3>1. Tissu adipeux blanc et brun</h3>
<ul>
<li><b>Blanc</b> : majoritaire, lieu du stockage énergétique ; contient aussi des cellules stromales et vasculaires (endothélium, fibroblastes, leucocytes, <b>macrophages</b>). C'est un <b>organe endocrine</b> : il libère des adipokines qui modulent homéostasie, pression artérielle, athérosclérose, métabolismes lipidique et glucidique, inflammation.</li>
<li><b>Brun</b> : nouveau-né (thermogenèse sans frisson), persiste chez l'adulte (cou, région thoracique supérieure, visible au PET-FDG au froid). Il capte AG et glucose et produit de la <b>chaleur</b> grâce à <b>UCP1</b> (thermogénine) qui rend la membrane interne mitochondriale perméable aux protons : la phosphorylation oxydative est <b>découplée</b>, l'énergie est perdue en chaleur au lieu d'ATP.</li>
<li>UCP1 est régulée par la <b>T3 produite localement</b> par la désiodase de type 2 (DIO2) à partir de la T4 (état « hyperthyroïdien » local sans hausse plasmatique) ; activation aussi par les récepteurs <b>&beta;3-adrénergiques</b> et par l'alimentation.</li>
<li>Lipolyse : lipase hormonosensible activée par AMPc-PKA (adrénaline, glucagon), inhibée par l'insuline (phosphodiestérase). Voir chapitre 4.</li>
</ul>

<h3>2. L'adiponectine</h3>
<ul>
<li>244 AA, 28 kDa ; gène sur le <b>chromosome 3 (3q27)</b>, près d'un locus de susceptibilité au diabète et au syndrome métabolique. Formes monomère, hexamère, et surtout <b>haut poids moléculaire</b> (&gt; 300 kDa, &gt; 80 % de la forme circulante). 3-30 &mu;g/mL (0,05 % des protéines plasmatiques) : l'<b>adipokine la plus sécrétée</b> (aussi par le muscle).</li>
<li>Synthèse <b>augmentée par l'insuline et l'IGF-1</b>, <b>diminuée par les glucocorticoïdes et le TNF-&alpha;</b> (donc basse dans l'inflammation et l'obésité).</li>
<li>Concentration <b>inversement corrélée</b> à l'obésité, l'insulinorésistance, la maladie coronaire, l'AVC, la stéatose et la stéatohépatite non alcooliques, certains cancers. Contrairement à la plupart des adipokines, elle est <b>antidiabétique, anti-athérogène et anti-inflammatoire</b>.</li>
<li>Récepteurs <b>AdipoR1 et AdipoR2</b> (7 domaines transmembranaires), couplés via <b>APPL1</b> ; ils activent l'<b>AMPK</b> et le <b>PPAR-&alpha;</b>. Autre récepteur : <b>T-cadhérine</b> (cœur, muscle lisse, endothélium).</li>
</ul>
<figure class="fig">
<svg viewBox="0 0 680 380" role="img" aria-label="Mécanismes d'action de l'adiponectine">
<g text-anchor="middle">
<rect class="bA" x="250" y="8" width="180" height="34" rx="8"/><text class="tb" x="340" y="30">ADIPONECTINE</text>
<line class="ar" x1="340" y1="42" x2="340" y2="62"/>
<rect class="bB" x="200" y="64" width="280" height="34" rx="8"/><text class="tb" x="340" y="80">AdipoR1 / AdipoR2 (+ APPL1)</text><text class="ts" x="340" y="93">T-cadhérine (cœur, endothélium)</text>
<line class="ar" x1="260" y1="98" x2="130" y2="124"/><line class="ar" x1="330" y1="98" x2="300" y2="124"/><line class="ar" x1="370" y1="98" x2="470" y2="124"/><line class="ar" x1="420" y1="98" x2="600" y2="124"/>
<rect class="bD" x="10" y="126" width="230" height="182" rx="10"/><text class="tb" x="125" y="146">1. AMPK activée</text>
<text class="ts" x="125" y="166">AMPK phosphoryle et inactive l'ACC</text><line class="ar" x1="125" y1="172" x2="125" y2="186"/>
<text class="ts" x="125" y="200">malonyl-CoA &#8595;</text><line class="ar" x1="125" y1="206" x2="125" y2="220"/>
<text class="ts" x="125" y="234">CPT1 n'est plus inhibée</text><line class="ar" x1="125" y1="240" x2="125" y2="254"/>
<text class="tb" x="125" y="268">&#946;-oxydation des AG &#8593;</text><text class="ts" x="125" y="284">TG musculaires et hépatiques &#8595;</text><text class="ts" x="125" y="298">signal insuline amélioré</text>
<rect class="bD" x="250" y="126" width="150" height="182" rx="10"/><text class="tb" x="325" y="146">2. Glucose</text><text class="ts" x="325" y="168">GLUT4 transloqué</text><text class="ts" x="325" y="182">vers la membrane</text><text class="ts" x="325" y="204">captation musculaire</text><text class="ts" x="325" y="218">du glucose &#8593;</text><text class="ts" x="325" y="244">foie : production</text><text class="ts" x="325" y="258">de glucose &#8595;</text><text class="ts" x="325" y="282">(PPAR-&#945; activé)</text>
<rect class="bD" x="410" y="126" width="120" height="182" rx="10"/><text class="tb" x="470" y="146">3. Anti-</text><text class="tb" x="470" y="160">athérogène</text><text class="ts" x="470" y="182">ACAT &#8595; :</text><text class="ts" x="470" y="196">moins d'esters</text><text class="ts" x="470" y="210">de cholestérol,</text><text class="ts" x="470" y="224">moins de cellules</text><text class="ts" x="470" y="238">spumeuses</text>
<rect class="bD" x="540" y="126" width="130" height="182" rx="10"/><text class="tb" x="605" y="146">4. Antioxydant</text><text class="tb" x="605" y="160">et vasculaire</text><text class="ts" x="605" y="182">NADPH oxydase &#8595; :</text><text class="ts" x="605" y="196">ROS &#8595;</text><text class="ts" x="605" y="214">NO endothélial &#8593;</text><text class="ts" x="605" y="228">adhésion leucocytaire &#8595;</text><text class="ts" x="605" y="242">anti-apoptose</text><text class="ts" x="605" y="256">antithrombotique</text><text class="ts" x="605" y="270">prolifération des</text><text class="ts" x="605" y="284">muscles lisses &#8595;</text>
<rect class="bC" x="60" y="326" width="560" height="44" rx="10"/><text class="tb" x="340" y="344">Résultat : insulinosensibilité &#8593; (foie, muscle, tissu adipeux), lipotoxicité évitée,</text><text class="tb" x="340" y="360">effets antidiabétique, anti-athérogène et anti-inflammatoire</text>
</g>
</svg>
<figcaption>Schéma attendu à l'examen (diapositives 26-40, figure de synthèse de Gianoli, Crit Care 2025) : les 4 grands mécanismes sont 1. AMPK/ACC/malonyl-CoA/CPT1, 2. glucose (GLUT4, production hépatique), 3. ACAT, 4. ROS et protection vasculaire.</figcaption>
</figure>
<div class="key"><b>Le raisonnement à savoir dérouler</b> : AMPK &rarr; ACC inactivée &rarr; malonyl-CoA &darr; &rarr; levée de l'inhibition de la CPT1 &rarr; plus d'AG entrent dans la mitochondrie et sont oxydés &rarr; moins de TG ectopiques (muscle, foie) &rarr; moins de DAG et de PKC &rarr; le récepteur de l'insuline fonctionne mieux. L'insulinorésistance se caractérise justement par un excès d'AG libres et de lipides dans les organes : l'adiponectine empêche la <b>lipotoxicité</b>.</div>
<ul>
<li>Dans l'obésité avec insulinorésistance, l'adiponectine <b>et ses récepteurs</b> sont diminués : les augmenter est une piste thérapeutique (antagonistes de l'angiotensine, glitazones, fibrates, certains antidiabétiques). Dans l'infection, l'adiponectine module le roulement leucocytaire et la survie expérimentale.</li>
</ul>

<h3>3. Leptine et autres adipokines</h3>
<ul>
<li><b>Leptine</b> : hormone peptidique surtout adipocytaire, « <b>adipostat</b> » : réduit la prise alimentaire et augmente la dépense énergétique. Sur l'hypothalamus, elle <b>inhibe</b> les voies orexigènes (neuropeptide Y, AgRP) et <b>stimule</b> les voies anorexigènes (POMC, CART). Améliore aussi l'insulinosensibilité hépatique et musculaire et module la cellule &beta;.</li>
<li><b>Résistance à la leptine</b> : dans la plupart des obésités, leptine élevée et récepteur intact mais pas de perte de poids. Déficit congénital en leptine (autosomique) : obésité précoce, traitée par <b>métreleptine</b> ; variants du récepteur : obésité précoce, diabète de type 2, leptine très élevée. Inflammation : résultats contradictoires (hausse chez l'animal septique, baisse chez l'humain).</li>
<li><b>Chémérine</b> (foie, tissu adipeux) : anti-inflammatoire sur les macrophages (récepteur CMKLR1), différenciation adipocytaire, GLUT4, insulinosensibilité &uarr;. <b>Omentine</b> (graisse viscérale) : insulinosensibilisante, inversement corrélée à l'obésité. <b>Résistine</b> (monocytes ; induite par TNF-&alpha;, IL-6) : pro-inflammatoire, <b>augmente l'insulinorésistance</b>. <b>RBP4</b> : élevée dans l'obésité et le diabète de type 2. <b>TNF-&alpha;, IL-6</b> : corrélés à l'IMC et à l'hyperinsulinémie. <b>Vaspine</b> : insulinosensibilisante. <b>Visfatine</b> (PBEF/Nampt) : corrélée à la graisse viscérale et au syndrome métabolique.</li>
</ul>
<table class="tbl"><tr><th>Améliorent l'insulinosensibilité</th><th>Aggravent l'insulinorésistance / inflammation</th></tr>
<tr><td>Adiponectine, leptine (si pas de résistance), chémérine, omentine, vaspine</td><td>Résistine, TNF-&alpha;, IL-6, RBP4, visfatine (associée)</td></tr></table>

<h3>4. Obésité</h3>
<table class="tbl"><tr><th>IMC = poids / taille<sup>2</sup></th><th>Classe</th></tr>
<tr><td>&lt; 20</td><td>Maigreur</td></tr><tr><td>20-25</td><td>Normal</td></tr><tr><td>25-30</td><td>Surcharge pondérale</td></tr><tr><td>30-35</td><td>Obésité de type I (modérée)</td></tr><tr><td>35-40</td><td>Obésité de type II (sévère)</td></tr><tr><td>&gt; 40</td><td>Obésité morbide</td></tr></table>
<p>Prévalence en hausse mondiale, y compris avant 20 ans. Physiopathologie : apports excessifs et jeûnes courts (pas de lipolyse), adipokines déséquilibrées (adiponectine &darr;, résistine et TNF &uarr;), résistance à la leptine, macrophages du tissu adipeux : inflammation chronique de bas grade, insulinorésistance, diabète de type 2.</p>
`,
exercises: [
{ t: 'Raisonnement : obèse insulinorésistant', q: 'Homme de 48 ans, IMC 36, glycémie à jeun 118 mg/dL, adiponectine basse, résistine et CRP élevées. Expliquez le lien entre son tissu adipeux et son insulinorésistance, puis prédisez l\'effet d\'une perte de 10 kg.', a: 'IMC 36 : obésité de type II. Le tissu adipeux hypertrophié, infiltré de macrophages, sécrète TNF-&alpha; et IL-6 (qui <b>diminuent</b> l\'adiponectine) et de la résistine (insulinorésistance). Moins d\'adiponectine : AMPK moins active, ACC active, malonyl-CoA élevé, CPT1 freinée, AG mal oxydés, TG et DAG ectopiques dans le muscle et le foie, PKC, récepteur de l\'insuline inhibé. La perte de poids diminue TNF-&alpha; et RBP4 et remonte l\'adiponectine : meilleure insulinosensibilité.' },
{ t: 'Nouveau-né et froid', q: 'Pourquoi un nouveau-né exposé au froid augmente-t-il sa consommation d\'O<sub>2</sub> et d\'AG sans frissonner ? Quel est le rôle de la T3 ?', a: 'Graisse brune : la noradrénaline (récepteurs &beta;3) active la lipolyse ; les AG alimentent la chaîne respiratoire dont les protons reviennent par <b>UCP1</b> sans produire d\'ATP : la respiration s\'emballe et produit de la chaleur. La T3 formée localement par la DIO2 (T4 &rarr; T3) induit UCP1.' }
],
open: [
{ q: 'L\'adiponectine : structure, régulation, récepteurs et les 4 grands mécanismes d\'action sur les métabolismes glucidique et lipidique. Schéma obligatoire.', src: 'Examen janvier 2017',
  grid: ['244 AA, 28 kDa, chromosome 3q27 ; adipokine la plus sécrétée ; forme HPM majoritaire', 'Augmentée par insuline et IGF-1, diminuée par glucocorticoïdes et TNF-α', 'Inversement corrélée à obésité, insulinorésistance, maladies cardiovasculaires', 'Récepteurs AdipoR1/R2 (APPL1), T-cadhérine', 'AMPK : ACC inactivée, malonyl-CoA ↓, CPT1 libérée, β-oxydation ↑', 'Translocation de GLUT4, captation musculaire du glucose ↑ ; production hépatique ↓', 'PPAR-α activé ; TG musculaires et hépatiques ↓ ; lipotoxicité évitée', 'ACAT ↓ : moins de cellules spumeuses (anti-athérogène)', 'NADPH oxydase ↓ (ROS), NO endothélial ↑, anti-adhésion, antithrombotique', 'Schéma récepteur → AMPK/PPAR-α → effets'] },
{ q: 'Le tissu adipeux comme organe endocrine : citez et expliquez les principales adipokines, la leptine et la résistance à la leptine, et leur rôle dans le passage de l\'obésité au diabète.', src: 'Examen août 2011 (citez deux adipokines) + chap 6.1',
  grid: ['Tissu adipeux blanc : adipocytes + cellules stromales, macrophages', 'Leptine : adipostat, inhibe NPY/AgRP, stimule POMC/CART', 'Résistance à la leptine dans la plupart des obésités ; déficit congénital traité par métreleptine', 'Adiponectine : insulinosensibilisante, diminuée dans l\'obésité', 'Résistine : augmente l\'insulinorésistance, induite par TNF-α, IL-6', 'TNF-α et IL-6 corrélés à l\'IMC et à l\'hyperinsulinémie', 'Chémérine, omentine, vaspine : insulinosensibilisantes ; RBP4, visfatine : associées à l\'obésité', 'Déséquilibre : insulinorésistance, lipotoxicité, diabète de type 2'] }
],
short: [
{ q: 'Citez deux adipokines.', a: 'Adiponectine et leptine (aussi résistine, chémérine, omentine, visfatine, RBP4, TNF-&alpha;, IL-6).' },
{ q: 'Quelle protéine permet la thermogenèse de la graisse brune ?', a: 'UCP1 (thermogénine) : découple la phosphorylation oxydative.' },
{ q: 'Quelle hormone régule UCP1 et d\'où vient-elle ?', a: 'La T3, produite localement par la désiodase de type 2 à partir de la T4.' },
{ q: 'Facteurs qui augmentent et diminuent la synthèse d\'adiponectine ?', a: 'Augmentée par l\'insuline et l\'IGF-1 ; diminuée par les glucocorticoïdes et le TNF-&alpha;.' },
{ q: 'Par quelle enzyme l\'adiponectine favorise-t-elle l\'oxydation des AG ?', a: 'L\'AMPK, qui inactive l\'ACC : malonyl-CoA &darr;, CPT1 libérée.' },
{ q: 'Pourquoi une baisse du malonyl-CoA augmente-t-elle la &beta;-oxydation ?', a: 'Le malonyl-CoA inhibe la CPT1, porte d\'entrée des AG longs dans la mitochondrie.' },
{ q: 'Comment l\'adiponectine est-elle anti-athérogène ?', a: 'Elle diminue l\'ACAT (moins de cellules spumeuses), les ROS (NADPH oxydase) et l\'adhésion leucocytaire, et augmente le NO endothélial.' },
{ q: 'Récepteurs de l\'adiponectine ?', a: 'AdipoR1 et AdipoR2 (7 domaines transmembranaires, APPL1) ; T-cadhérine.' },
{ q: 'Action de la leptine sur l\'hypothalamus ?', a: 'Inhibe NPY et AgRP (orexigènes), stimule POMC et CART (anorexigènes).' },
{ q: 'Qu\'est-ce que la résistance à la leptine ?', a: 'Leptine élevée avec récepteur intact mais sans effet anorexigène ni insulinosensibilisant : cas de la plupart des obésités.' },
{ q: 'Quelle adipokine augmente l\'insulinorésistance et par quoi est-elle induite ?', a: 'La résistine, induite par TNF-&alpha; et IL-6.' },
{ q: 'Classes d\'IMC ?', a: '&lt; 20 maigreur ; 20-25 normal ; 25-30 surpoids ; 30-35 obésité I ; 35-40 obésité II ; &gt; 40 morbide.' },
{ q: 'Traitement du déficit congénital en leptine ?', a: 'La métreleptine (leptine recombinante).' }
]
});
