MB.add({
  id: 'cocci', n: 1, group: 'Bactéries d\'intérêt médical', title: 'Bases du diagnostic et cocci à Gram positif', stars: 2,
  exam: '≈ 7 questions ou propositions sur 74', src: 'Cours 1, diapositives 4 à 49',
  synth: `
<h2>1. Rappels : du prélèvement à l'identification</h2>
<div class="flow">
  <div class="st"><b>Symptômes</b>ex. douleur à la miction</div>
  <div class="st"><b>Prélèvement adéquat</b>urines de mi-jet</div>
  <div class="st"><b>Milieu approprié</b>gélose CLED</div>
  <div class="st"><b>Incubation optimale</b>37 °C, 24 h, aérobiose</div>
  <div class="st red"><b>Identification</b>Gram, colonies, tests (catalase, oxydase…)</div>
</div>
<h3>Atmosphère de croissance (à connaître avec un exemple)</h3>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Catégorie</th><th>Besoin en O<sub>2</sub></th><th>Exemple du cours</th></tr>
<tr><td>Aérobie strict</td><td>Requis</td><td><i>Pseudomonas aeruginosa</i></td></tr>
<tr><td>Anaérobie strict</td><td>Absent</td><td><i>Bacteroides fragilis</i></td></tr>
<tr><td>Aéro-anaérobie facultatif (AAF)</td><td>Pas nécessaire</td><td><i>Staphylococcus</i>, <i>E. coli</i></td></tr>
<tr><td>Anaérobie aérotolérant</td><td>Toléré</td><td><i>Clostridium perfringens</i></td></tr>
<tr><td>Capnophile</td><td>Préfère le CO<sub>2</sub></td><td><i>Neisseria</i></td></tr>
<tr><td>Microaérophile</td><td>&lt; 5 %</td><td><i>Campylobacter</i> (et <i>H. pylori</i>)</td></tr>
</table></div>
<p>La <b>clé dichotomique</b> est un outil d'identification : une succession d'alternatives à deux réponses (+/−) qui permet d'attribuer un nom (un taxon) à la souche.</p>

<h2>2. Clé d'identification des cocci à Gram positif</h2>
<ul class="tree">
<li><span class="node test">Cocci à Gram positif</span>
  <ul>
  <li><span class="node test">Catalase +</span> <span class="muted">(2 H<sub>2</sub>O<sub>2</sub> → O<sub>2</sub> + 2 H<sub>2</sub>O : bulles)</span>
    <ul>
    <li><span class="node">Amas, coagulase libre +</span> → <span class="node end">S. aureus</span></li>
    <li><span class="node">Coagulase −</span> → <span class="node">staphylocoques à coagulase négative</span></li>
    <li><span class="node">Tétrades</span> → <span class="node">Micrococcus, Kocuria, Kytococcus</span> <span class="muted">(peau, opportunistes)</span></li>
    </ul></li>
  <li><span class="node test">Catalase −</span> <span class="muted">(chaînettes, diplocoques)</span>
    <ul>
    <li><span class="node test">α-hémolyse</span> <span class="muted">(incomplète, verdissement = « viridans »)</span>
      <ul><li><span class="node">Optochine sensible</span> → <span class="node end">S. pneumoniae</span></li>
          <li><span class="node">Optochine résistant</span> → <span class="node">S. « viridans » (oralis, sanguis, salivarius)</span></li></ul></li>
    <li><span class="node test">β-hémolyse</span> <span class="muted">(complète, streptolysine S) → groupage de Lancefield</span>
      <ul><li><span class="node">Groupe A</span> → <span class="node end">S. pyogenes</span></li>
          <li><span class="node">Groupe B</span> → <span class="node end">S. agalactiae</span></li></ul></li>
    <li><span class="node test">γ-hémolyse</span> <span class="muted">(aucune), bile-esculine +, NaCl 6,5 % +</span> → <span class="node end">Enterococcus faecalis, E. faecium</span></li>
    </ul></li>
  </ul></li>
</ul>
<div class="callout mnemo"><b>Repère</b><b>Catalase</b> sépare les <b>Staph</b> (+) des <b>Strep</b> (−). <b>Coagulase</b> isole <b>S. aureus</b>. <b>Optochine</b> isole le <b>pneumocoque</b> parmi les alpha. <b>Lancefield</b> classe les bêta (A, B). <b>Bile-esculine et NaCl 6,5 %</b> signent l'<b>entérocoque</b>.</div>

<h2>3. Staphylococcus aureus</h2>
<p>Réservoir : homme et animaux à sang chaud. Environ <b>30 % de la population</b> est porteuse, surtout dans les <b>fosses nasales</b>.</p>
<div class="grid2">
<div class="box"><h4>Composants bactériens</h4><ul>
<li><b>Capsule</b> : inhibe chimiotactisme et phagocytose</li>
<li><b>Slime</b> : adhérence aux corps étrangers</li>
<li><b>Peptidoglycane</b> : pyrogènes endogènes</li>
<li><b>Acide téichoïque</b> : liaison à la fibronectine</li>
<li><b>Protéine A</b> : se lie aux IgG (fragment Fc), empêche la clairance par les anticorps</li></ul></div>
<div class="box"><h4>Enzymes</h4><ul>
<li><b>Coagulase</b> : fibrinogène → fibrine (identifie S. aureus)</li>
<li><b>Catalase</b> : détruit H<sub>2</sub>O<sub>2</sub>, survie dans le phagolysosome (toutes les souches)</li>
<li><b>Hyaluronidase</b> : dissémination tissulaire</li>
<li><b>Fibrinolysine</b> : dissout les caillots (emboles septiques)</li>
<li><b>Lipase, nucléases</b></li></ul></div>
</div>
<div class="callout trap"><b>Piège d'examen (2021)</b>« La <b>coagulase</b> détruit le peroxyde d'hydrogène » est <b>faux</b> : c'est la <b>catalase</b>. Et la catalase est produite par <b>toutes</b> les souches, pas « 50 % » (2022).</div>
<h3>Toxines</h3>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Toxine</th><th>Fréquence</th><th>Mécanisme</th><th>Maladie</th></tr>
<tr><td>Exfoliatines A et B</td><td>&lt; 5 % des souches</td><td>Sérines protéases qui détruisent les ponts intercellulaires de la <b>couche granuleuse</b> de l'épiderme</td><td>Syndrome de la peau ébouillantée, impétigo bulleux</td></tr>
<tr><td>Entérotoxines (18)</td><td>&gt; 50 % des souches</td><td>Superantigènes, péristaltisme, nausées, vomissements</td><td>Intoxication alimentaire</td></tr>
<tr><td>TSST-1</td><td></td><td>Superantigène (O<sub>2</sub>, pH neutre), lésions endothéliales</td><td>Choc toxique</td></tr>
<tr><td>Leucocidine de Panton-Valentine (PVL)</td><td>Souches communautaires</td><td>Heptamère qui lyse les leucocytes (PMN) : nécrose</td><td>Infections cutanées nécrosantes, pneumonies</td></tr>
</table></div>
<h3>Choc toxique staphylococcique : menstruel ou non</h3>
<div class="tbl-wrap"><table class="tbl">
<tr><th></th><th>Menstruel (CTS-M)</th><th>Non menstruel</th></tr>
<tr><td>Origine</td><td>Colonisation vaginale favorisée par tampon ou stérilet</td><td>Colonisation ou infection locale, bactériémie</td></tr>
<tr><td>Toxine</td><td><b>TSST-1 exclusivement</b></td><td>TSST-1 ou entérotoxines (SEA, SEB, SEC)</td></tr>
<tr><td>Âge médian</td><td>20 ans</td><td>32 ans</td></tr>
<tr><td>Mortalité</td><td>&lt; 10 %</td><td>≈ 30 %</td></tr>
<tr><td>Hémocultures</td><td>Rarement positives : chercher la souche au niveau vaginal</td><td>Positives dans ≈ 50 %</td></tr>
</table></div>
<div class="callout trap"><b>Piège</b>Le choc toxique menstruel n'est <b>pas une IST</b> (2023). Les infections pyogènes de S. aureus : folliculite, furoncle, abcès, impétigo, mastite, ostéomyélite, pneumonie, endocardite, bactériémie.</div>
<p><b>Actualité</b> : clone EEFIC CC121 (impétigo résistant à l'acide fusidique, gènes fusB et eta/etb), surveillé en Flandre depuis 2018 ; l'acide fusidique n'est plus une solution acceptable. <b>MRSA</b> : résistant à <b>toutes les bêta-lactamines</b> (pénicillines, céphalosporines, carbapénèmes), transmis par les mains des soignants.</p>
<details class="case"><summary>Une jeune femme de 20 ans, en période de règles, présente fièvre, hypotension et érythrodermie. Hémocultures négatives. Quelle toxine, et où chercher la souche ?</summary>
<div class="ans">Choc toxique staphylococcique <b>menstruel</b>, dû à la <b>TSST-1 exclusivement</b>. Le passage sanguin est rare : la souche se recherche par un <b>prélèvement vaginal</b> (rôle du tampon). Mortalité faible (&lt; 10 %).</div></details>

<h2>4. Streptocoques et entérocoques</h2>
<h3>S. pneumoniae (alpha, optochine sensible)</h3>
<ul>
<li>Commensal des voies respiratoires supérieures ; capsule (<b>90 sérotypes</b>, 23 responsables de 90 % des méningites et bactériémies).</li>
<li><b>IgA1 protéase</b>, <b>pneumolysine</b> (libérée par autolyse, associée à la mortalité), <b>autolysine</b> (lyse du peptidoglycane, inflammation massive).</li>
<li>Facteurs favorisants : troubles de conscience, alcoolisme, épilepsie, virose respiratoire, bronchite chronique, <b>asplénie</b>, hypogammaglobulinémie, myélome, diabète, insuffisance rénale.</li>
<li>La zone marginale de la rate produit les anticorps contre les bactéries encapsulées : d'où la <b>vaccination antipneumococcique des splénectomisés</b>.</li>
<li>Identification : la spectrométrie de masse distingue mal le pneumocoque du groupe mitis/oralis ; l'<b>optochine</b> reste le test de choix.</li></ul>
<h3>S. pyogenes (groupe A, bêta)</h3>
<div class="grid2">
<div class="box"><h4>Facteurs de virulence</h4><ul>
<li><b>Protéine M</b> : adhérence, résistance à la phagocytose, variabilité antigénique</li>
<li>Protéine F, acides lipotéichoïques (fibronectine)</li>
<li>Capsule d'acide hyaluronique</li>
<li>C5a peptidase ; streptolysine O (immunogène, RAA) et S (bêta-hémolyse)</li>
<li>Hyaluronidase, streptokinase, DNase : dissémination</li>
<li>Exotoxines pyrogènes SPE-A, C (érythrogènes) ; SPE-B (protéinase)</li></ul></div>
<div class="box"><h4>Clinique</h4><ul>
<li><b>Suppurées</b> non invasives : angine, impétigo (pyoderma), érysipèle</li>
<li><b>Suppurées invasives</b> : <b>fasciite nécrosante</b> (« mangeur de chair »), choc toxique</li>
<li><b>Post-streptococciques</b> (à distance) : rhumatisme articulaire aigu, glomérulonéphrite aiguë</li></ul></div>
</div>
<div class="callout trap"><b>Piège (2023)</b>La fasciite nécrosante est due à S. pyogenes, streptocoque <b>bêta</b>-hémolytique, pas alpha.</div>
<h3>S. agalactiae (groupe B)</h3>
<p>Portage sain digestif et <b>vaginal chez 10 à 30 %</b> des femmes. Infections néonatales redoutables : <b>précoces</b> (avant 7 jours, transmission verticale) et tardives. Dépistage <b>vagino-rectal</b> chez la femme enceinte, antibioprophylaxie à l'accouchement si positif. Chez l'adulte immunodéprimé : mortalité élevée. Ce n'est <b>pas</b> un agent d'IST.</p>
<h3>Enterococcus (« streptocoques γ »)</h3>
<ul><li>Flore bucco-pharyngée et intestinale ; 40 espèces dont <i>E. faecalis</i> et <i>E. faecium</i> (<b>VRE</b> : résistant à la vancomycine).</li>
<li>Se distinguent des streptocoques : résistent 30 min à 60 °C, poussent entre 10 et 40 °C, résistent à la bile et au NaCl 6,5 %, hydrolysent l'esculine.</li>
<li><b>Naturellement résistants à toutes les céphalosporines</b> ; virulence : adhésion, biofilms, résistance aux antibiotiques. Infections urinaires sur sonde (nosocomiales).</li>
<li><i>S. gallolyticus</i> (ex-<i>S. bovis</i>) est associé au <b>cancer du côlon</b> (piège 2022 : pas du col de l'utérus).</li></ul>
<details class="case"><summary>Colonies alpha-hémolytiques, catalase négative, chez un patient splénectomisé en choc septique. Quel test confirme l'espèce, et quelle prévention aurait dû être faite ?</summary>
<div class="ans">Test à l'<b>optochine</b> : sensible = <b>S. pneumoniae</b>. Le splénectomisé est exposé aux bactéries <b>encapsulées</b> : la vaccination antipneumococcique est très vivement recommandée.</div></details>
<h3>Glycopeptides (vancomycine) : rappel tombé en 2021</h3>
<p>Inhibition de la synthèse de la paroi par encombrement stérique du site de la transpeptidase ; spectre étroit (<b>Gram positif uniquement</b>) ; bactéricidie lente, synergie avec un aminoglycoside. Réservés aux infections sévères ou résistantes : <b>pas</b> pour un furoncle ou un érysipèle communautaire.</p>
`,
  series: [
    [
      { k: 'fausse', q: 'Au sujet de Staphylococcus aureus :', annale: 'Examen 2021, Q8 (corrigé officiel)', src: 'Cours 1, diapositives 18 à 26',
        o: ['La coagulase qu\'ils produisent détruit le peroxyde d\'hydrogène et leur permet de survivre à la digestion dans les cellules phagocytaires.', 'Les souches de MRSA sont résistantes aux pénicillines, aux céphalosporines de troisième et quatrième générations et aux carbapénèmes.', 'Les exfoliatines A et B, produites par moins de 5 % des souches, sont des toxines épidermolytiques à l\'origine du syndrome de la peau ébouillantée.', 'Environ 30 % de la population est porteuse de S. aureus. Les fosses nasales sont un des principaux sites de colonisation de la bactérie.', 'Le syndrome de choc toxique staphylococcique (SCTS) menstruel est dû à la toxine TSST-1 exclusivement, alors que les SCTS non menstruels peuvent être causés par d\'autres toxines.'],
        a: 0, exp: '<b>Faux</b> : c\'est la <b>catalase</b> qui dismute H<sub>2</sub>O<sub>2</sub> en eau et oxygène et protège la bactérie dans le phagolysosome. La <b>coagulase</b> convertit le fibrinogène en fibrine et sert à identifier S. aureus. Les quatre autres propositions reprennent le cours mot pour mot (MRSA résistant à toutes les bêta-lactamines, exfoliatines &lt; 5 %, portage nasal 30 %, TSST-1 exclusive dans le choc menstruel).' },
      { k: 'fausse', q: 'Staphylococcus aureus possède de nombreux facteurs de pathogénicité et est capable de résister aux défenses de l\'hôte. À ce sujet :', annale: 'Examen 2022, Q7', src: 'Cours 1, diapositives 19 à 27',
        o: ['50 % des souches de S. aureus produisent une catalase leur permettant de résister au phénomène de killing dans le phagolysosome.', 'La leucocidine de Panton-Valentine lyse les globules blancs (PMN), avec pour conséquence une nécrose tissulaire liée à la libération du contenu des granules et à l\'inflammation.', 'Le syndrome du choc toxique staphylococcique menstruel est exclusivement causé par la toxine TSST-1.', 'Le syndrome de la peau ébouillantée résulte de l\'action d\'exfoliatines qui reconnaissent des récepteurs exprimés par les kératinocytes et provoquent un décollement au niveau de la couche granuleuse de l\'épiderme.', '18 entérotoxines distinctes de S. aureus ont été identifiées, impliquées dans des intoxications alimentaires. Elles sont produites par près de la moitié des souches et agissent comme des superantigènes.'],
        a: 0, exp: '<b>Faux</b> : la catalase est produite par <b>toutes</b> les souches de staphylocoques (c\'est même le test qui les distingue des streptocoques, catalase négative). Le chiffre « 50 % » est le détail modifié. PVL, TSST-1 exclusive, exfoliatines et 18 entérotoxines superantigènes sont exacts.' },
      { k: 'fausse', q: 'Au sujet des infections streptococciques :', annale: 'Examen 2022 (2e session), Q3', src: 'Cours 1, diapositives 33 à 48',
        o: ['La différenciation du pneumocoque des autres streptocoques du groupe mitis/oralis est imparfaite en spectrométrie de masse. La sensibilité à l\'optochine est le test de choix pour l\'identification.', 'Le streptocoque B est retrouvé au niveau vaginal chez environ 10 à 30 % des femmes. Cette bactérie peut provoquer des infections redoutables chez le nouveau-né. Le dépistage chez la femme enceinte, s\'il est positif, permet de mettre en place un traitement au moment de l\'accouchement pour limiter le risque d\'infection.', 'S. pyogenes est responsable d\'infections bénignes comme l\'angine ou l\'impétigo, mais peut aussi être à l\'origine d\'infections invasives très sévères voire mortelles. On distingue les infections streptococciques suppurées, qui peuvent être invasives ou non invasives, et les complications post-streptococciques qui surviennent à distance de l\'infection aiguë, telles que le rhumatisme articulaire aigu et la glomérulonéphrite aiguë.', 'Les entérocoques, autrefois classés parmi les streptocoques du groupe D, sont naturellement résistants à toutes les céphalosporines.', 'Streptococcus gallolyticus, autrefois appelé Streptococcus bovis, est associé au cancer du col de l\'utérus.'],
        a: 4, exp: '<b>Faux</b> : S. gallolyticus (ex-S. bovis) est associé au <b>cancer colorectal</b>, pas au cancer du col. Une bactériémie à S. gallolyticus impose une coloscopie. Les autres affirmations sont exactes (optochine, portage vaginal du groupe B, spectre de S. pyogenes, résistance naturelle des entérocoques aux céphalosporines).' },
      { k: 'une', q: 'Un coque à Gram positif en chaînettes, catalase négative, forme des colonies entourées d\'une hémolyse complète et agglutine avec le sérum du groupe A de Lancefield. Il s\'agit de :', src: 'Cours 1, diapositives 29 à 41',
        o: ['Streptococcus pneumoniae', 'Streptococcus pyogenes', 'Streptococcus agalactiae', 'Enterococcus faecalis', 'Staphylococcus aureus'],
        a: 1, exp: 'Catalase négative = streptocoque ; hémolyse <b>complète</b> = bêta ; groupe <b>A</b> = <b>S. pyogenes</b>. Le pneumocoque est alpha (optochine sensible), S. agalactiae est du groupe B, l\'entérocoque est gamma (bile-esculine +), et S. aureus est catalase positive.' },
      { k: 'fausse', q: 'Concernant le choc toxique staphylococcique (CTS) :', src: 'Cours 1, diapositive 26',
        o: ['La forme menstruelle est favorisée par le port de tampons absorbants ou de stérilet.', 'Dans la forme menstruelle, les hémocultures sont positives dans environ 50 % des cas.', 'La mortalité de la forme non menstruelle est plus élevée (≈ 30 %) que celle de la forme menstruelle (&lt; 10 %).', 'Les formes non menstruelles peuvent être dues aux entérotoxines SEA, SEB ou SEC.', 'L\'âge médian des patientes atteintes de la forme menstruelle est d\'environ 20 ans.'],
        a: 1, exp: '<b>Faux</b> : ce sont les formes <b>non menstruelles</b> qui ont des hémocultures positives dans ≈ 50 % des cas. Dans la forme menstruelle, le passage sanguin est <b>rare</b> : il faut rechercher la souche au niveau <b>vaginal</b>.' }
    ],
    [
      { k: 'fausse', q: 'Au sujet de Streptococcus pneumoniae :', src: 'Cours 1, diapositives 33 à 37',
        o: ['Sa capsule compte environ 90 sérotypes, dont 23 sont responsables de 90 % des méningites et bactériémies.', 'La pneumolysine, libérée par autolyse, est associée à la mortalité.', 'Son IgA1 protéase clive les principales immunoglobulines des voies respiratoires supérieures.', 'Il est résistant à l\'optochine, ce qui le distingue des streptocoques « viridans ».', 'L\'asplénie et l\'hypogammaglobulinémie prédisposent aux infections invasives.'],
        a: 3, exp: '<b>Faux</b> : le pneumocoque est <b>sensible</b> à l\'optochine (zone d\'inhibition), les streptocoques viridans y sont résistants. Le reste est exact : 90 sérotypes capsulaires, pneumolysine liée à la mortalité, IgA1 protéase, facteurs prédisposants (asplénie, hypogammaglobulinémie, myélome, alcoolisme, virose).' },
      { k: 'vraie', q: 'Concernant Streptococcus pyogenes :', src: 'Cours 1, diapositives 40 à 43',
        o: ['C\'est un streptocoque alpha-hémolytique du groupe B de Lancefield.', 'La protéine M confère une résistance à la phagocytose et une variabilité antigénique.', 'La fasciite nécrosante est surtout causée par S. agalactiae.', 'La streptolysine S est immunogène et sert au diagnostic du RAA.', 'Les complications post-streptococciques surviennent pendant la phase aiguë de l\'angine.'],
        a: 1, exp: '<b>Vrai</b> : la protéine M est le facteur majeur d\'adhérence et d\'échappement à la phagocytose, avec variabilité antigénique. S. pyogenes est <b>bêta</b>-hémolytique du groupe <b>A</b> ; la fasciite nécrosante est due à <b>S. pyogenes</b> ; c\'est la streptolysine <b>O</b> qui est immunogène (ASLO, RAA) ; les complications post-streptococciques surviennent <b>à distance</b> de l\'infection aiguë.' },
      { k: 'fausse', q: 'À propos des enzymes et composants de S. aureus :', src: 'Cours 1, diapositive 19',
        o: ['La protéine A inhibe la clairance médiée par les anticorps en se liant aux IgG.', 'La hyaluronidase favorise la dissémination dans les tissus.', 'La fibrinolysine dissout les caillots de fibrine, à l\'origine de micro-emboles septiques.', 'Le slime facilite l\'adhérence aux corps étrangers.', 'La coagulase hydrolyse l\'acide hyaluronique du tissu conjonctif.'],
        a: 4, exp: '<b>Faux</b> : la coagulase convertit le <b>fibrinogène en fibrine</b> ; c\'est la <b>hyaluronidase</b> qui hydrolyse l\'acide hyaluronique. Les autres associations enzyme-fonction sont celles du tableau du cours.' },
      { k: 'fausse', q: 'Les entérocoques :', src: 'Cours 1, diapositives 46 à 48',
        o: ['Résistent 30 minutes à 60 °C.', 'Croissent en présence de bile et de NaCl 6,5 % et hydrolysent l\'esculine.', 'Comptent des souches d\'E. faecium résistantes à la vancomycine (VRE).', 'Sont sensibles aux céphalosporines de 3e génération, traitement de choix des infections urinaires sur sonde.', 'Doivent leur virulence à leur capacité d\'adhésion, de formation de biofilms et de résistance aux antibiotiques.'],
        a: 3, exp: '<b>Faux</b> : les entérocoques sont <b>naturellement résistants à toutes les céphalosporines</b>. C\'est une raison de leur sélection à l\'hôpital chez les patients sous antibiotiques. Le reste décrit fidèlement le genre.' },
      { k: 'fausse', q: 'De nombreux agents sont impliqués dans des infections nosocomiales. À ce sujet :', annale: 'Examen 2022 (2e session), Q13', src: 'Cours 1 et 2 ; cours 4 (norovirus)',
        o: ['Les MRSA, agents d\'infections nosocomiales transmis entre autres par le biais des mains des soignants, sont résistants à toutes les bêta-lactamines à l\'exception des céphalosporines.', 'En cas d\'épidémie à C. difficile dans une unité hospitalière, il est recommandé de se laver les mains à l\'eau et au savon, les solutions hydro-alcooliques habituellement utilisées étant inefficaces contre ce germe.', 'P. aeruginosa est un exemple-type de bactérie nosocomiale opportuniste. Son réservoir est dit « ubiquitaire », en étroite relation avec les environnements hydriques. L\'hôpital constitue une niche écologique favorable à son développement (siphons, douches, toilettes, endoscopes, nébulisateurs, humidificateurs, respirateurs).', 'Lors d\'épidémies de norovirus en milieu hospitalier, en raison du taux d\'attaque élevé de ce virus, on observe des cas aussi bien parmi les patients que parmi le personnel soignant, ce qui rend difficile la gestion de l\'épidémie. Il est souvent nécessaire de fermer l\'unité de soins pour enrayer l\'épidémie.', 'E. faecalis et E. faecium engendrent souvent des infections urinaires chez des patients porteurs d\'une sonde vésicale et sont traités par des antibiotiques à large spectre.'],
        a: 0, exp: '<b>Faux</b> : le MRSA est résistant à <b>toutes</b> les bêta-lactamines, <b>céphalosporines comprises</b> (et carbapénèmes). Les spores de C. difficile résistent aux solutions hydro-alcooliques ; P. aeruginosa colonise les réservoirs humides ; le norovirus a un taux d\'attaque très élevé.' }
    ],
    [
      { k: 'vraie', q: 'Parmi ces associations test-germe, laquelle est correcte ?', src: 'Cours 1, diapositives 15 à 47',
        o: ['Catalase positive : Streptococcus', 'Coagulase libre positive : S. aureus', 'Optochine résistant : S. pneumoniae', 'Bile-esculine négative : Enterococcus', 'Tétrades catalase négatives : Micrococcus'],
        a: 1, exp: 'La <b>coagulase libre</b> (coagulation du plasma) discrimine <b>S. aureus</b> des autres staphylocoques. Les streptocoques sont catalase <b>négative</b> ; le pneumocoque est optochine <b>sensible</b> ; l\'entérocoque est bile-esculine <b>positive</b> ; Micrococcus forme des tétrades <b>catalase positive</b>.' },
      { k: 'fausse', q: 'Au sujet de Streptococcus agalactiae :', src: 'Cours 1, diapositives 44 et 45 ; annale 2023 Q3',
        o: ['Il appartient au groupe B de Lancefield.', 'On le retrouve en portage sain au niveau digestif et vaginal.', 'L\'infection néonatale précoce survient dans les 7 premiers jours de vie, par transmission verticale.', 'Un dépistage vagino-rectal est réalisé chez la femme enceinte.', 'C\'est un agent classique d\'infection sexuellement transmissible.'],
        a: 4, exp: '<b>Faux</b> : S. agalactiae est une bactérie <b>commensale</b> du tube digestif et du vagin, <b>pas un agent d\'IST</b>. En 2021, il était justement la réponse à « lequel n\'est pas responsable d\'IST ? ». Son danger est néonatal (transmission à l\'accouchement).' },
      { k: 'fausse', q: 'Au sujet des glycopeptides :', annale: 'Examen 2021, Q3 (corrigé officiel)', src: 'Partie antibiotiques (rappel)',
        o: ['Simple d\'administration et très efficace, la vancomycine est fréquemment utilisée pour des infections communautaires non compliquées comme des furoncles, érysipèles ou panaris.', 'Certains entérocoques comme les E. faecium peuvent devenir résistants à la vancomycine, on parle de VRE. Les options thérapeutiques sont alors très limitées.', 'Les glycopeptides inhibent la synthèse de la paroi bactérienne par encombrement stérique au niveau du site d\'action de la transpeptidase, enzyme clé de la synthèse du peptidoglycane.', 'Ces molécules montrent une bactéricidie lente. On peut les associer à un aminoglycoside pour une action synergique.', 'Ces molécules ont un spectre antibiotique étroit : elles n\'agissent que sur les bactéries à Gram positif.'],
        a: 0, exp: '<b>Faux</b> : la vancomycine est réservée aux infections <b>sévères</b> ou à germes résistants (MRSA) ; elle n\'est pas utilisée pour des infections cutanées communautaires simples. Son administration n\'est d\'ailleurs pas « simple » (voie IV, dosages). Les quatre autres propositions sont le corrigé officiel du cours.' },
      { k: 'une', q: 'Quelle toxine de S. aureus est un heptamère qui lyse les leucocytes et caractérise des souches communautaires à l\'origine d\'infections cutanées nécrosantes ?', src: 'Cours 1, diapositives 21 et 27 ; annale 2022 (2e session) Q11',
        o: ['Toxine du choc toxique (TSST-1)', 'Exfoliatine A (épidermolysine)', 'Leucocidine de Panton-Valentine', 'Entérotoxine staphylococcique B', 'Protéine A (liant les IgG)'],
        a: 2, exp: 'La <b>PVL</b> forme un pore heptamérique dans la membrane des PMN. Les souches communautaires porteuses de PVL disséminent lors de contacts cutanés étroits (sport, collectivités). TSST-1 et entérotoxines sont des superantigènes ; les exfoliatines clivent la couche granuleuse ; la protéine A fixe les IgG.' },
      { k: 'fausse', q: 'À propos des streptocoques alpha-hémolytiques :', src: 'Cours 1, diapositives 31 à 35',
        o: ['L\'alpha-hémolyse est une hémolyse incomplète, avec verdissement autour des colonies.', 'Les streptocoques « viridans » font partie de la flore bucco-pharyngée.', 'S. oralis, S. sanguis et S. salivarius sont des commensaux opportunistes.', 'L\'optochine est un alcaloïde utilisé pour isoler le pneumocoque.', 'L\'alpha-hémolyse est due à la streptolysine S.'],
        a: 4, exp: '<b>Faux</b> : la streptolysine S est responsable de la <b>bêta</b>-hémolyse (complète) de S. pyogenes. L\'alpha-hémolyse est incomplète et donne un verdissement (d\'où « viridans »).' }
    ],
    [
      { k: 'vraie', q: 'Une patiente de 25 ans présente un impétigo du visage résistant à l\'acide fusidique. Quelle affirmation est correcte ?', src: 'Cours 1, diapositives 22 et 23',
        o: ['Il s\'agit probablement d\'un streptocoque du groupe B, transmis par contact cutané.', 'Le clone EEFIC CC121 porte fusB et eta/etb : l\'acide fusidique est à éviter.', 'Les exfoliatines en cause clivent la couche basale du derme, d\'où des bulles profondes.', 'Ce clone touche surtout les personnes de plus de 65 ans vivant en collectivité.', 'Ce clone n\'a jamais été signalé en Belgique ni dans les pays voisins.'],
        a: 1, exp: '<b>Vrai</b> : le clone EEFIC (CC121) associe résistance à l\'acide fusidique (fusB) et exfoliatines (eta/etb). Alerte en Flandre en 2018 : âge moyen 15 ans, 86 % d\'impétigo, 41 % tête et cou, pic en septembre ; risque de résistance à la mupirocine. Les exfoliatines agissent sur la <b>couche granuleuse de l\'épiderme</b>.' },
      { k: 'fausse', q: 'Au sujet des facteurs prédisposant aux infections à pneumocoque :', src: 'Cours 1, diapositive 37',
        o: ['L\'altération de la conscience favorise l\'aspiration du germe dans les voies respiratoires inférieures.', 'Une infection respiratoire virale (grippe) favorise la surinfection.', 'L\'asplénie expose aux infections par germes encapsulés.', 'Le myélome multiple est un facteur favorisant.', 'Une hypergammaglobulinémie polyclonale est le principal facteur de risque.'],
        a: 4, exp: '<b>Faux</b> : c\'est l\'<b>hypo</b>gammaglobulinémie (déficit en anticorps) qui prédispose. Les autres facteurs du cours : troubles de conscience, convulsions, alcoolisme, épilepsie, traumatisme crânien, virose, bronchite chronique, asplénie, myélome, diabète, insuffisance rénale, âge.' },
      { k: 'une', q: 'Quelle bactérie forme des colonies non hémolytiques, pousse en présence de 6,5 % de NaCl et hydrolyse l\'esculine en présence de bile ?', src: 'Cours 1, diapositive 47',
        o: ['Streptococcus pyogenes', 'Enterococcus faecalis', 'Streptococcus pneumoniae', 'Micrococcus luteus', 'Streptococcus agalactiae'],
        a: 1, exp: 'Gamma-hémolyse, croissance en NaCl 6,5 % et bile-esculine positive : <b>Enterococcus</b>. Les streptocoques du groupe D non entérocoques hydrolysent l\'esculine mais <b>ne poussent pas</b> en NaCl 6,5 %.' },
      { k: 'fausse', q: 'Concernant les infections à S. aureus :', src: 'Cours 1, diapositives 20 et 22',
        o: ['Furoncles, abcès et impétigo sont des infections pyogènes.', 'Ostéomyélites et endocardites font partie de son spectre.', 'L\'intoxication alimentaire est médiée par des entérotoxines préformées.', 'Le syndrome de la peau ébouillantée est une infection médiée par une toxine.', 'Le choc toxique menstruel est une infection sexuellement transmissible.'],
        a: 4, exp: '<b>Faux</b> : le choc toxique menstruel résulte d\'une <b>colonisation vaginale</b> par une souche TSST-1 favorisée par les tampons ; ce n\'est <b>pas une IST</b> (piège de l\'annale 2023, Q12).' },
      { k: 'vraie', q: 'Au sujet de la vaccination et des germes encapsulés :', src: 'Cours 1, diapositive 35 ; annale 2023 Q2',
        o: ['Le splénectomisé est surtout exposé aux infections à germes intracellulaires comme Listeria.', 'La vaccination antipneumococcique est très vivement recommandée chez le splénectomisé.', 'La zone marginale de la rate produit surtout des anticorps dirigés contre les toxines protéiques.', 'La pneumolysine est sécrétée activement par la bactérie vivante, indépendamment de toute autolyse.', 'Une vingtaine de sérotypes capsulaires sont décrits, tous couverts par le vaccin.'],
        a: 1, exp: '<b>Vrai</b> : sans rate, les lymphocytes B de la zone marginale ne produisent plus les anticorps contre les bactéries <b>encapsulées</b>. La pneumolysine est une toxine intracellulaire <b>libérée par autolyse</b> (autolysine) ; il existe ≈ <b>90</b> sérotypes, dont 23 responsables de 90 % des infections invasives.' }
    ]
  ]
});
