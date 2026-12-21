BP.chapter({
id: 'membrane', num: '1-2', order: 1, prio: 3, freq: 3,
title: 'Introduction, membrane cellulaire et transduction du signal',
src: 'Chap 1 et 2 (171 diapositives)',
synth: `
<p class="lead">Chapitre d'introduction, peu interrogé directement mais indispensable pour comprendre l'insuline, le glucagon, la toxine cholérique ou le GR septique. Tuyau d'examen explicite : « les <b>5 types de signaux intercellulaires</b> ». Le cours est orienté réanimation : l'inflammation et le sepsis modifient la biochimie de chaque organe.</p>

<h3>1. Biochimie pathologique et sepsis</h3>
<ul>
<li>Discipline au carrefour de la biochimie humaine, de la physiologie pathologique, de la sémiologie et de la pharmacologie.</li>
<li><b>Sepsis</b> (Sepsis-3, 2016) : dysfonction d'organe menaçant la vie, causée par une réponse dérégulée de l'hôte à une infection. <b>Choc septique</b> : hypotension nécessitant des vasopresseurs pour une PAM &ge; 65 mmHg <b>et</b> lactate &gt; 2 mmol/L malgré un remplissage adéquat ; mortalité hospitalière &gt; 40 %. Dysfonction mitochondriale associée à la gravité.</li>
</ul>

<h3>2. La membrane cellulaire</h3>
<ul>
<li>Trois composants : <b>lipides</b> (majoritaires ; GR : lipides 40 %, protéines 52 %, glucides 8 %), protéines, glucides. La proportion lipides/protéines varie : myéline très riche en lipides, membrane mitochondriale interne très riche en protéines.</li>
<li><b>Glycérophospholipides</b> (les plus abondants ; R1 souvent saturé, R2 insaturé comme l'acide arachidonique) : <b>phosphatidylcholine et phosphatidyléthanolamine</b> les plus fréquentes ; phosphatidylinositol = source de seconds messagers. <b>Sphingolipides</b> : sphingosine + AG = céramide. <b>Cholestérol</b> : en excès, il diminue fluidité et perméabilité.</li>
<li><b>Asymétrie transverse</b> : feuillet externe = choline-phospholipides (PC, sphingomyéline) et glycolipides ; feuillet interne = aminophospholipides (<b>phosphatidylsérine</b>, PE, PI). L'exposition externe de la PS signale la cellule à éliminer (apoptose, GR sénescent ou septique).</li>
<li><b>Protéines</b> (~300 dans le GR) : <b>intégrales</b> (un ou plusieurs segments transmembranaires : bande 3 = 30 % des protéines du GR, glycophorines, canaux, transporteurs) et <b>périphériques</b> (squelette : spectrine, actine, protéines 4.1 et 4.2, ankyrine ; défaut = sphérocytose). Ancrages lipidiques : GPI (anhydrase carbonique, LPL), myristoyl (C14), palmitoyl (C16 : récepteurs couplés aux protéines G, récepteur de la transferrine), isoprényl.</li>
<li><b>Glucides</b> (glycocalyx de ~6 nm) : interactions cellule-cellule, stabilité des glycoprotéines (charge négative), messagers, régulation des récepteurs, demi-vie des glycoprotéines et des cellules. Dans le sepsis, les GR perdent de l'acide sialique, deviennent plus sphériques et moins déformables ; les enzymes glycolytiques sont liées à la bande 3.</li>
</ul>

<h3>3. Transduction du signal</h3>
<ul>
<li>Messagers <b>hydrosolubles</b> (hormones peptidiques, neurotransmetteurs, cytokines, facteurs de croissance) : récepteurs <b>membranaires</b>. <b>Liposolubles</b> (stéroïdes, hormones thyroïdiennes, rétinoïdes, NO) : récepteurs <b>intracellulaires</b>.</li>
</ul>
<figure class="fig">
<svg viewBox="0 0 680 190" role="img" aria-label="Les 5 types de signaux intercellulaires">
<g text-anchor="middle">
<rect class="bD" x="10" y="10" width="124" height="170" rx="10"/><text class="tb" x="72" y="30">Endocrine</text><text class="ts" x="72" y="52">hormone dans le sang,</text><text class="ts" x="72" y="66">cible à distance</text><text class="ts" x="72" y="84">faible concentration</text><text class="ts" x="72" y="98">(10&#8315;&#185;&#178;-10&#8315;&#8313; M),</text><text class="ts" x="72" y="112">récepteur très affin</text><text class="ts" x="72" y="130">rétrocontrôles</text><text class="ts" x="72" y="156">ex. insuline</text>
<rect class="bD" x="144" y="10" width="124" height="170" rx="10"/><text class="tb" x="206" y="30">Paracrine</text><text class="ts" x="206" y="52">médiateur local,</text><text class="ts" x="206" y="66">cellules voisines</text><text class="ts" x="206" y="156">ex. NO, histamine</text>
<rect class="bD" x="278" y="10" width="124" height="170" rx="10"/><text class="tb" x="340" y="30">Autocrine</text><text class="ts" x="340" y="52">la cellule émettrice</text><text class="ts" x="340" y="66">est aussi la cible</text><text class="ts" x="340" y="84">croissance, immunité,</text><text class="ts" x="340" y="98">inflammation</text><text class="ts" x="340" y="156">ex. facteurs de croissance</text>
<rect class="bD" x="412" y="10" width="124" height="170" rx="10"/><text class="tb" x="474" y="30">Juxtacrine</text><text class="ts" x="474" y="52">contact direct par une</text><text class="ts" x="474" y="66">molécule membranaire</text><text class="ts" x="474" y="84">adhésion, forme,</text><text class="ts" x="474" y="98">motilité</text><text class="ts" x="474" y="156">ex. intégrines</text>
<rect class="bD" x="546" y="10" width="124" height="170" rx="10"/><text class="tb" x="608" y="30">Synaptique</text><text class="ts" x="608" y="52">paracrine propre</text><text class="ts" x="608" y="66">aux neurones</text><text class="ts" x="608" y="156">ex. acétylcholine</text>
</g>
</svg>
<figcaption>Diapositives 111-118 : les 5 types de signal intercellulaire (tuyau d'examen).</figcaption>
</figure>
<ul>
<li><b>Caractéristiques d'un récepteur</b> : spécificité, affinité, saturabilité, réversibilité, couplage à un signal.</li>
<li><b>Types de récepteurs membranaires</b> : récepteurs-canaux ioniques ; récepteurs couplés aux <b>protéines G</b> (effecteur = enzyme d'un second messager ou canal) ; récepteurs-enzymes (guanylate cyclase ; <b>tyrosine kinase</b> : insuline, facteurs de croissance ; sérine/thréonine kinase) ; récepteurs couplés à une kinase ; autres (récepteur du TNF).</li>
<li><b>Protéines G</b> (liant GTP/GDP, activité GTPase intrinsèque) : <b>hétérotrimériques</b> &alpha;&beta;&gamma; des RCPG (plus grande famille de récepteurs, cible de nombreux médicaments) : G&alpha;s (AMPc &uarr;), G&alpha;i (AMPc &darr;), G&alpha;q (phospholipase C), G&alpha;12/13 (Rho) ; <b>petites protéines G</b> monomériques de la famille <b>Ras</b> (Ras, Rho, Rab, Arf, Ran) : active liée au GTP, inactive liée au GDP.</li>
</ul>
<table class="tbl"><tr><th>Second messager</th><th>Production</th><th>Cible</th></tr>
<tr><td><b>AMPc</b> (10<sup>-7</sup>-10<sup>-6</sup> M, &times; 2 à 100)</td><td>Adénylate cyclase (Gs), à partir d'ATP ; détruit par les <b>phosphodiestérases</b></td><td>PKA &rarr; phosphorylations, CREB (transcription)</td></tr>
<tr><td><b>IP3 et DAG</b></td><td>Phospholipase C-&beta; (Gq) coupe le PIP2</td><td>IP3 : libération du Ca<sup>2+</sup> du réticulum ; DAG : PKC</td></tr>
<tr><td><b>Ca<sup>2+</sup></b> (10<sup>-7</sup> M IC contre 10<sup>-3</sup> M EC)</td><td>Canaux, IP3 ; repompé par Ca-ATPases et échangeur Na/Ca</td><td>Calmoduline &rarr; CaM-kinases, phosphatases</td></tr>
<tr><td><b>GMPc</b></td><td>Guanylate cyclase membranaire ou cytosolique (récepteur du NO)</td><td>PKG ; détruit par les PDE</td></tr>
<tr><td>PIP3</td><td>PI3-kinase</td><td>PDK, PKB</td></tr>
<tr><td>Acide arachidonique</td><td>Phospholipase A2</td><td>Eicosanoïdes</td></tr></table>
<p><b>Protéines kinases</b> : sérine/thréonine (les plus fréquentes, cytosoliques : PKA, PKG, PKC, CaM-kinases, PKB, MAP-kinases en cascade) ou tyrosine (liées aux récepteurs). Les voies communiquent entre elles (<i>cross-talk</i>).</p>
<div class="tip"><b>Applications thérapeutiques des PDE</b> : sildénafil, vardénafil, tadalafil (<b>inhibiteurs de la PDE5</b>, GMPc &uarr;) dans la dysfonction érectile et l'<b>HTAP sévère</b> (effets secondaires : vision des couleurs, myalgies, hypotension) ; milrinone, cilostazol (PDE3) ; pentoxifylline, roflumilast (PDE4) : anti-inflammatoires (burst oxydatif &darr;). Le GR libère de l'ATP via AMPc, CFTR et pannexine 1 (vasodilatation), voie altérée chez le diabétique.</div>
`,
exercises: [
{ t: 'Raisonnement : relier récepteur et effet', q: 'Pour chacun, donnez le type de récepteur et le second messager : (a) glucagon sur l\'hépatocyte ; (b) insuline ; (c) angiotensine II sur le muscle lisse ; (d) NO sur le muscle lisse ; (e) toxine cholérique.', a: '(a) RCPG, G&alpha;s, <b>AMPc</b>, PKA. (b) <b>Récepteur tyrosine kinase</b>, IRS-1, PI3K/PIP3/PKB et MAPK. (c) RCPG AT1, G&alpha;q, phospholipase C, <b>IP3 + Ca<sup>2+</sup></b>, DAG/PKC. (d) <b>Guanylate cyclase cytosolique</b>, GMPc, PKG (relaxation ; prolongée par les inhibiteurs de PDE5). (e) Pas de récepteur classique : ADP-ribosylation de G&alpha;s qui reste active : AMPc en permanence.' }
],
open: [
{ q: 'Décrivez la transduction du signal : les 5 types de signaux intercellulaires, les caractéristiques et les familles de récepteurs, les protéines G et les principaux seconds messagers (avec un exemple clinique ou thérapeutique pour chacun).', src: 'Tuyaux',
  grid: ['Endocrine, paracrine, autocrine, juxtacrine, synaptique', 'Messagers hydrosolubles (récepteurs membranaires) vs liposolubles (intracellulaires)', 'Caractéristiques : spécificité, affinité, saturabilité, réversibilité, couplage', 'Récepteurs canaux, RCPG, récepteurs-enzymes (tyrosine kinase : insuline)', 'Protéines G hétérotrimériques (Gs, Gi, Gq) et petites protéines G (Ras)', 'AMPc : adénylate cyclase, PKA, PDE (glucagon, toxine cholérique)', 'PLC : IP3 (Ca2+) et DAG (PKC) (angiotensine II)', 'GMPc : guanylate cyclase (NO), PDE5 et sildénafil', 'Kinases sérine/thréonine et tyrosine, cross-talk'] }
],
short: [
{ q: 'Citez les 5 types de signaux intercellulaires.', a: 'Endocrine, paracrine, autocrine, juxtacrine, synaptique.' },
{ q: 'Quels phospholipides sont dans le feuillet interne de la membrane ?', a: 'Les aminophospholipides : phosphatidylsérine, phosphatidyléthanolamine, phosphoinositides.' },
{ q: 'Définition du choc septique (Sepsis-3) ?', a: 'Vasopresseurs pour une PAM &ge; 65 mmHg et lactate &gt; 2 mmol/L malgré le remplissage.' },
{ q: 'Cinq caractéristiques d\'un récepteur ?', a: 'Spécificité, affinité, saturabilité, réversibilité, couplage.' },
{ q: 'Que produit la phospholipase C et quel est l\'effet de chaque produit ?', a: 'IP3 (libère le Ca<sup>2+</sup> du réticulum) et DAG (active la PKC).' },
{ q: 'Quelle enzyme dégrade l\'AMPc et le GMPc ?', a: 'Les phosphodiestérases.' },
{ q: 'Mécanisme du sildénafil ?', a: 'Inhibiteur de la PDE5 : GMPc &uarr;, vasodilatation (dysfonction érectile, HTAP).' },
{ q: 'Différence entre grandes et petites protéines G ?', a: 'Grandes : hétérotrimériques &alpha;&beta;&gamma; liées aux RCPG ; petites : monomériques (famille Ras), ancrées à la face interne.' },
{ q: 'Protéine intégrale majoritaire du GR ?', a: 'La bande 3 (30 % des protéines, échangeur Cl<sup>-</sup>/HCO<sub>3</sub><sup>-</sup>).' },
{ q: 'Effet d\'un excès de cholestérol membranaire ?', a: 'Diminue la fluidité et la perméabilité.' }
]
});
