BP.chapter({
id: 'hemostase', num: '11.3', order: 16, prio: 3, freq: 2,
title: 'Sang (3) : hémostase, coagulation, fibrinolyse, CIVD',
src: 'Chap 11.3 Hémostase (77 diapositives)',
synth: `
<p class="lead">Dernier chapitre du cours (« fin du cours théorique au point coagulation »). Il fournit des <b>points faciles à ne pas perdre</b> : le facteur d'initiation (<b>facteur tissulaire</b>), la protéine centrale (<b>thrombine</b>), la protéine principale de la fibrinolyse (<b>plasmine</b>), les D-dimères, le score de CIVD.</p>

<h3>1. Hémostase primaire</h3>
<ul>
<li>Objectif : arrêter le saignement vite, <b>seulement au site de la lésion</b>, de façon limitée (sans occlure le vaisseau), résistante au flux et <b>temporaire</b>.</li>
<li>Vasoconstriction et <b>adhésion plaquettaire</b> par des récepteurs : <b>collagène &harr; GpIa/IIa</b> ; <b>facteur de von Willebrand &harr; GpIb</b> ; <b>fibrinogène &harr; GpIIb/IIIa</b> (agrégation). La thrombine active les plaquettes (récepteur couplé aux protéines G) : libération des granules, amplification de la coagulation.</li>
<li><b>Thrombasthénie de Glanzmann</b> : déficit en <b>GpIIb/IIIa</b> : pas de liaison au fibrinogène, pas d'agrégation.</li>
</ul>

<h3>2. Hémostase secondaire : le modèle cellulaire de la coagulation</h3>
<figure class="fig">
<svg viewBox="0 0 680 300" role="img" aria-label="Phases de la coagulation">
<g text-anchor="middle">
<rect class="bA" x="10" y="10" width="200" height="120" rx="10"/><text class="tb" x="110" y="30">1. INITIATION</text>
<text class="ts" x="110" y="52">lésion : facteur tissulaire (TF)</text><text class="ts" x="110" y="68">TF + VII &#8594; VIIa</text><text class="ts" x="110" y="84">TF-VIIa active X &#8594; Xa</text><text class="ts" x="110" y="100">Xa : prothrombine</text><text class="ts" x="110" y="116">&#8594; un peu de thrombine</text>
<line class="ar" x1="210" y1="70" x2="238" y2="70"/>
<rect class="bD" x="240" y="10" width="200" height="120" rx="10"/><text class="tb" x="340" y="30">2. PROPAGATION</text>
<text class="ts" x="340" y="52">la thrombine active V, VIII,</text><text class="ts" x="340" y="68">XI et les plaquettes</text><text class="ts" x="340" y="84">IXa + VIIIa : X &#8594; Xa</text><text class="ts" x="340" y="100">Xa + Va : explosion</text><text class="ts" x="340" y="116">de thrombine</text>
<line class="ar" x1="440" y1="70" x2="468" y2="70"/>
<rect class="bB" x="470" y="10" width="200" height="120" rx="10"/><text class="tb" x="570" y="30">3. STABILISATION</text>
<text class="ts" x="570" y="52">thrombine : fibrinogène</text><text class="ts" x="570" y="68">&#8594; fibrine (coupe α et β)</text><text class="ts" x="570" y="84">thrombine active XIII</text><text class="ts" x="570" y="100">XIIIa : fibrine réticulée</text><text class="ts" x="570" y="116">(caillot stable)</text>
<rect class="bC" x="10" y="150" width="660" height="70" rx="10"/><text class="tb" x="340" y="170">ANTICOAGULANTS NATURELS (endothélium)</text>
<text class="ts" x="340" y="190">TFPI (inhibe TF-VIIa / Xa) ; antithrombine (+ héparine, cofacteur II de l'héparine) ;</text><text class="ts" x="340" y="206">thrombomoduline + protéine C / protéine S (inactivent Va et VIIIa)</text>
<rect class="bx" x="10" y="236" width="660" height="56" rx="10"/><text class="tb" x="340" y="256">Anticoagulants oraux directs : anti-Xa (rivaroxaban, apixaban, édoxaban) ; anti-IIa (dabigatran)</text><text class="ts" x="340" y="276">Héparine et HBPM : potentialisent l'antithrombine, suivies par l'activité anti-Xa</text>
</g>
</svg>
<figcaption>Diapositives 10-15 et 77 (d'après Pusateri, Crit Care 2005) : la <b>thrombine</b> est la protéine centrale, à la fois procoagulante (fibrine, amplification) et éliminée par l'antithrombine et la thrombomoduline.</figcaption>
</figure>
<ul>
<li><b>Fibrinogène</b> : glycoprotéine hépatique de 6 chaînes (2 &alpha;, 2 &beta;, 2 &gamma;) ; la thrombine coupe les extrémités centrales des chaînes &alpha; et &beta; ; le gel est stabilisé par le <b>facteur XIII</b> (activé par la thrombine).</li>
<li><b>Exploration</b> : <b>TP</b> (temps de prothrombine) : VII, X, V, prothrombine, fibrinogène ; <b>TCA</b> (aPTT) : voie intrinsèque (IX, XI, VIII...), héparine ; <b>anti-Xa</b> : héparine et HBPM (meilleur suivi de l'héparine IV que le TCA).</li>
</ul>

<h3>3. Fibrinolyse</h3>
<figure class="fig">
<svg viewBox="0 0 680 230" role="img" aria-label="Fibrinolyse et ses régulateurs">
<g text-anchor="middle">
<rect class="bx" x="10" y="80" width="150" height="40" rx="8"/><text class="tb" x="85" y="98">Plasminogène</text><text class="ts" x="85" y="112">(foie, 5 boucles, sites lysine)</text>
<line class="arw" x1="160" y1="100" x2="268" y2="100"/>
<rect class="bA" x="270" y="80" width="130" height="40" rx="8"/><text class="tb" x="335" y="105">PLASMINE</text>
<line class="ar" x1="400" y1="100" x2="458" y2="100"/>
<rect class="bD" x="460" y="62" width="210" height="76" rx="8"/><text class="ts" x="565" y="80">lyse fibrine et fibrinogène</text><text class="ts" x="565" y="94">&#8594; produits de dégradation, D-dimères</text><text class="ts" x="565" y="110">protéolyse V, VIII, IX, XI</text><text class="ts" x="565" y="124">et GpIb/IX plaquettaires</text>
<rect class="bC" x="20" y="8" width="300" height="56" rx="8"/><text class="tb" x="170" y="26">Activateurs</text><text class="ts" x="170" y="42">t-PA (principal, actif sur la fibrine) ; u-PA</text><text class="ts" x="170" y="56">kallicréine (système contact, bradykinine)</text>
<line class="ar" x1="214" y1="64" x2="214" y2="92"/>
<rect class="bB" x="20" y="150" width="380" height="72" rx="8"/><text class="tb" x="210" y="168">Inhibiteurs</text><text class="ts" x="210" y="184">PAI-1 (foie, endothélium, plaquettes ; &#8593; endotoxine, IL-1, TNF, grossesse)</text><text class="ts" x="210" y="198">PAI-2 (placenta, macrophages : anti-u-PA) ; TAFI (thrombine-thrombomoduline)</text><text class="ts" x="210" y="212">&#945;2-antiplasmine (inhibe la plasmine libre, pas celle fixée sur la fibrine)</text>
<line class="ar" x1="214" y1="150" x2="214" y2="110"/><line class="ar" x1="335" y1="150" x2="335" y2="122"/>
</g>
</svg>
<figcaption>Diapositives 18-39 (d'après Fourrier, Réanimation 2002). La <b>plasmine</b> est l'acteur principal de la fibrinolyse ; le t-PA n'est vraiment actif qu'adsorbé avec le plasminogène sur la fibrine, ce qui localise la lyse au caillot.</figcaption>
</figure>

<h3>4. Coagulation et inflammation : la CIVD</h3>
<ul>
<li><b>CIVD</b> : syndrome acquis d'activation systémique et excessive de la coagulation (infection, ischémie-reperfusion, embolie, cancer) avec formation exagérée de thrombine et de fibrine et <b>consommation</b> de plaquettes et de facteurs. Dans le sepsis, les anticoagulants naturels (antithrombine, protéine C) sont effondrés, la fibrinolyse est freinée (PAI-1).</li>
<li>Témoins : <b>D-dimères &uarr;</b> (thrombine en excès) ; purpura, saignement diffus, <b>thrombopénie</b> (plaquettes consommées) ; syndrome hémorragique, <b>TP &darr;</b>, <b>fibrinogène &darr;</b> (facteurs consommés). 29 % des sepsis ; mortalité 38 % contre 24 %.</li>
</ul>
<table class="tbl"><tr><th>Score ISTH de CIVD</th><th>0</th><th>1</th><th>2</th><th>3</th></tr>
<tr><td>Plaquettes (10<sup>9</sup>/L)</td><td>&gt; 100</td><td>50-100</td><td>&lt; 50</td><td></td></tr>
<tr><td>D-dimères</td><td>&lt; 2 &times; seuil</td><td></td><td>2-10 &times; seuil</td><td>&gt; 10 &times; seuil</td></tr>
<tr><td>Fibrinogène</td><td>&gt; 1 g/L</td><td>&le; 1 g/L</td><td></td><td></td></tr>
<tr><td>Allongement du temps de coagulation</td><td>&lt; 3 s</td><td>3-6 s</td><td>&gt; 6 s</td><td></td></tr></table>
<p><b>CIVD décompensée (« overt ») si score &ge; 5.</b></p>

<h3>5. Maladie thromboembolique</h3>
<ul>
<li>Facteurs de risque : antécédent de thrombose, traumatisme, chirurgie, <b>grossesse</b>, cancer, voyage, obésité, contraception œstroprogestative, traitement hormonal, groupe sanguin non O, thrombophilies, âge.</li>
<li>Grossesse : hypercoagulabilité ; ~1 thrombose pour 1000 grossesses, risque 6 fois plus élevé, maximal en <b>post-partum</b> ; une des premières causes de décès maternel. Facteurs : âge &gt; 35 ans, grossesse multiple, diabète gestationnel, PMA, tabac, IMC &ge; 25, immobilisation ; après : césarienne, hématome rétroplacentaire, placenta prævia, prééclampsie, hémorragie du post-partum.</li>
<li>COVID-19 en réanimation : 9 à 49 % de thromboses ; endothélite, activation plaquettaire, anticoagulant lupique ; doses d'HBPM adaptées au poids (au moins 50 UI/kg) et guidées par l'anti-Xa.</li>
</ul>
`,
exercises: [
{ t: 'Choc septique et saignements', q: 'Choc septique à J2 : plaquettes 45 &times; 10<sup>9</sup>/L, D-dimères 15 fois le seuil, fibrinogène 0,9 g/L, temps de coagulation allongé de 4 s ; suintements aux points de ponction. Score ISTH et mécanisme ?', a: 'Plaquettes &lt; 50 : 2 ; D-dimères &gt; 10 &times; : 3 ; fibrinogène &le; 1 : 1 ; allongement 3-6 s : 1. <b>Total 7 &ge; 5 : CIVD décompensée</b>. Le sepsis (TF exprimé par monocytes et endothélium, cytokines) active la coagulation partout ; antithrombine et protéine C sont consommées, PAI-1 freine la fibrinolyse : microthromboses, puis consommation des plaquettes et des facteurs : saignements.' }
],
open: [
{ q: 'Décrivez l\'hémostase : hémostase primaire (récepteurs plaquettaires), les trois phases de la coagulation, les anticoagulants naturels et la fibrinolyse (activateurs et inhibiteurs). Expliquez enfin la CIVD.', src: 'Examens 2011, 2015, 2017',
  grid: ['Hémostase primaire : vasoconstriction, adhésion plaquettaire', 'GpIa/IIa-collagène, GpIb-vWF, GpIIb/IIIa-fibrinogène (Glanzmann)', 'Initiation : facteur tissulaire + VIIa → Xa → peu de thrombine', 'Propagation : thrombine active V, VIII, XI, plaquettes ; explosion de thrombine', 'Stabilisation : fibrinogène → fibrine ; XIIIa réticule', 'Anticoagulants naturels : TFPI, antithrombine, thrombomoduline-protéine C/S', 'Fibrinolyse : plasminogène → plasmine (t-PA, u-PA) ; D-dimères', 'Inhibiteurs : PAI-1, PAI-2, TAFI, α2-antiplasmine', 'CIVD : activation systémique, consommation, D-dimères ↑, plaquettes et fibrinogène ↓, score ISTH ≥ 5'] }
],
short: [
{ q: 'Quel facteur initie la coagulation ?', a: 'Le facteur tissulaire, qui active le facteur VII en VIIa.' },
{ q: 'Protéine principale de la fibrinolyse ?', a: 'La plasmine (issue du plasminogène).' },
{ q: 'Protéine centrale de la coagulation, activée lors de l\'hémostase ?', a: 'La thrombine (fibrinogène &rarr; fibrine, activation de V, VIII, XI, XIII et des plaquettes).' },
{ q: 'Déficit responsable de la thrombasthénie de Glanzmann ?', a: 'Déficit en GpIIb/IIIa plaquettaire.' },
{ q: 'Récepteur plaquettaire du facteur de von Willebrand ?', a: 'La GpIb.' },
{ q: 'Quel facteur stabilise la fibrine ?', a: 'Le facteur XIII (activé par la thrombine).' },
{ q: 'Activateur principal du plasminogène ?', a: 'Le t-PA (tissulaire), actif surtout adsorbé sur la fibrine.' },
{ q: 'Que mesurent les D-dimères ?', a: 'Les produits de dégradation de la fibrine : témoins de la fibrinolyse (et d\'une formation de fibrine).' },
{ q: 'Pourquoi l\'&alpha;2-antiplasmine n\'empêche-t-elle pas la lyse du caillot ?', a: 'Elle se fixe aux sites lysine de la plasmine libre ; sur la plasmine liée à la fibrine, ces sites sont occupés.' },
{ q: 'Facteurs explorés par le TP ?', a: 'VII, X, V, prothrombine (II), fibrinogène.' },
{ q: 'Comment suivre une héparine de bas poids moléculaire ?', a: 'Par l\'activité anti-Xa.' },
{ q: 'Trois anticoagulants naturels ?', a: 'TFPI, antithrombine, système thrombomoduline-protéine C-protéine S.' },
{ q: 'Seuil du score ISTH de CIVD décompensée ?', a: '&ge; 5.' },
{ q: 'Quand le risque thromboembolique de la grossesse est-il maximal ?', a: 'En post-partum.' }
]
});
