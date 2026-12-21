/* Compléments (audit de couverture) : chapitres « spiro » et « hep ». */
(function () {
  var sp = MB.get('spiro');
  if (sp) {
    sp.synth += `
<h2>Compléments du cours</h2>
<h3><i>Mycoplasma</i> et <i>Ureaplasma</i> : généralités</h3>
<ul>
<li>Ce sont les <b>plus petites bactéries autonomes</b> connues, à <b>croissance lente</b>.</li>
<li><b>Absence de paroi</b> : d'où une <b>résistance à de nombreux antibiotiques</b>, en particulier à toutes les familles qui agissent sur la synthèse du peptidoglycane.</li>
<li><b>Stérols membranaires</b>, caractère exceptionnel chez les bactéries, et aspect <b>pléomorphe</b>.</li>
<li><b>Anaérobies facultatifs</b>, à une exception près : <i>M. pneumoniae</i> est <b>aérobie strict</b>.</li>
</ul>
<div class="callout key"><b>Pourquoi ce ne sont pas des virus</b>Ils <b>passent les filtres de 0,45 µm</b>, comme des virus, mais trois arguments les en distinguent : <b>division binaire</b>, <b>croissance sur milieux artificiels</b> et présence simultanée d'<b>ADN et d'ARN</b>.</div>
<h3>Facteurs de pathogénicité de <i>M. pneumoniae</i></h3>
<div class="grid2">
<div class="box"><h4>Installation</h4><ul>
<li>Germe <b>extracellulaire</b> et <b>strictement humain</b></li>
<li><b>Adhésine P1</b> : fixation sur l'épithélium respiratoire</li></ul></div>
<div class="box"><h4>Agression et échappement</h4><ul>
<li><b>Destruction des cellules ciliées</b>, à l'origine de la toux prolongée</li>
<li>Action <b>superantigénique</b></li>
<li><b>Modification des lipoprotéines de surface</b> : échappement à la réponse immunitaire</li></ul></div>
</div>
<h3>Les quatre espèces du cours</h3>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Espèce</th><th>Site</th><th>Pathologies humaines</th></tr>
<tr><td><i>Mycoplasma pneumoniae</i></td><td>Tractus respiratoire</td><td>Trachéobronchite, pharyngite, <b>pneumonie</b> ; complications secondaires neurologiques, péricardite, anémie hémolytique, arthrite, lésions cutanéomuqueuses</td></tr>
<tr><td><i>Mycoplasma genitalium</i></td><td>Tractus génito-urinaire</td><td>Urétrite <b>non gonococcique</b>, maladie inflammatoire pelvienne</td></tr>
<tr><td><i>Mycoplasma hominis</i></td><td>Tractus respiratoire et génito-urinaire</td><td>Pyélonéphrite, <b>fièvre du post-partum</b>, infections systémiques chez l'immunodéprimé</td></tr>
<tr><td><i>Ureaplasma urealyticum</i></td><td>Tractus respiratoire et génito-urinaire</td><td>Urétrite non gonococcique, pyélonéphrite, <b>avortement spontané</b>, <b>naissance prématurée</b></td></tr>
</table></div>
<div class="callout mnemo"><b>Repère</b>Un seul est avant tout <b>respiratoire</b> (<i>M. pneumoniae</i>, aérobie strict, adhésine P1). Un seul est avant tout <b>génital</b> (<i>M. genitalium</i>). Les deux autres sont <b>mixtes</b>, et ce sont eux que l'on retrouve en pathologie <b>obstétricale</b> (<i>M. hominis</i> : fièvre du post-partum ; <i>U. urealyticum</i> : avortement spontané et prématurité).</div>
`;
    sp.series.push([
      { k: 'fausse', q: 'Au sujet des généralités sur <i>Mycoplasma</i> et <i>Ureaplasma</i> :', src: 'Cours 2, diapositive 112',
        o: ['Ce sont les plus petites bactéries autonomes connues.',
            'L\'absence de paroi explique leur résistance à de nombreux antibiotiques.',
            'Ils possèdent des stérols membranaires et sont pléomorphes.',
            'Leur croissance est lente, sur milieux spécifiques.',
            'Ils sont tous aérobies stricts, sans exception.'],
        a: 4, exp: '<b>Faux</b> : ils sont <b>anaérobies facultatifs</b>, <b>sauf <i>M. pneumoniae</i></b> qui est le seul <b>aérobie strict</b> du groupe (diapositive 112). Les quatre autres propositions sont exactes : plus petites bactéries autonomes, absence de paroi et résistance à de nombreux antibiotiques, stérols membranaires, pléomorphisme et croissance lente.' },
      { k: 'fausse', q: '<i>Mycoplasma</i> et <i>Ureaplasma</i> passent les filtres de 0,45 µm. Pourtant, ce ne sont pas des virus. À ce sujet :', src: 'Cours 2, diapositive 112',
        o: ['Ils se divisent par division binaire, comme les autres bactéries.',
            'Ils poussent sur des milieux artificiels acellulaires.',
            'Ils contiennent à la fois de l\'ADN et de l\'ARN, contrairement aux virus.',
            'Leur très petite taille explique leur passage à travers les filtres de 0,45 µm.',
            'Ils sont dépourvus de ribosomes et dépendent de la cellule hôte, comme les virus.'],
        a: 4, exp: '<b>Faux</b> : ce sont des <b>bactéries autonomes</b>, donc pourvues de leur propre machinerie de traduction. C\'est d\'ailleurs ce qui permet leur <b>croissance sur milieu artificiel</b>. Les trois arguments du cours qui les distinguent des virus sont la <b>division binaire</b>, la <b>croissance sur milieux artificiels</b> et la présence simultanée d\'<b>ADN et d\'ARN</b>.' },
      { k: 'vraie', q: 'Concernant les facteurs de pathogénicité de <i>Mycoplasma pneumoniae</i> :', src: 'Cours 2, diapositive 113',
        o: ['L\'adhésine P1 permet la fixation à l\'épithélium respiratoire, avec destruction des cellules ciliées.',
            'Il s\'agit d\'une bactérie intracellulaire stricte, ce qui explique l\'échec des bêta-lactamines.',
            'Son réservoir est principalement animal, notamment aviaire, d\'où des cas groupés.',
            'La modification des lipoprotéines de surface est le mécanisme par lequel il adhère aux cellules ciliées.',
            'Son pouvoir pathogène repose sur une endotoxine libérée par lyse bactérienne.'],
        a: 0, exp: '<b>Vrai</b> : l\'<b>adhésine P1</b> assure l\'adhérence et l\'infection s\'accompagne d\'une <b>destruction des cellules ciliées</b>, avec en outre une action <b>superantigénique</b>. Les autres propositions sont fausses : <i>M. pneumoniae</i> est <b>extracellulaire</b> et <b>strictement humain</b> ; l\'échec des bêta-lactamines tient à l\'<b>absence de paroi</b>, pas à une localisation intracellulaire ; la <b>modification des lipoprotéines de surface</b> est un mécanisme d\'<b>échappement immunitaire</b>, pas d\'adhérence ; une endotoxine suppose un LPS de paroi, absent ici.' },
      { k: 'fausse', q: 'À propos des espèces de <i>Mycoplasma</i> et d\'<i>Ureaplasma</i> et de leurs pathologies :', src: 'Cours 2, diapositive 113',
        o: ['<i>M. pneumoniae</i> est responsable de trachéobronchites, de pharyngites et de pneumonies.',
            '<i>M. genitalium</i> est associé aux urétrites non gonococciques et à la maladie inflammatoire pelvienne.',
            '<i>M. hominis</i> est associé à la pyélonéphrite et à la fièvre du post-partum.',
            '<i>U. urealyticum</i> est associé à l\'avortement spontané et à la naissance prématurée.',
            '<i>M. genitalium</i> est la seule espèce colonisant voies respiratoires et génito-urinaires.'],
        a: 4, exp: '<b>Faux</b> : <i>M. genitalium</i> est associé au seul tractus <b>génito-urinaire</b>. Ce sont <b><i>M. hominis</i></b> et <b><i>U. urealyticum</i></b> qui figurent dans le tableau du cours avec une double localisation, respiratoire <b>et</b> génito-urinaire. Les quatre autres associations espèce-pathologie sont celles de la diapositive 113.' },
      { k: 'une', q: 'Une femme présente une fièvre dans les suites immédiates d\'un accouchement. Les hémocultures restent négatives sur les milieux usuels et aucune bactérie n\'est visible au Gram. Quelle espèce du cours évoquer en priorité ?', src: 'Cours 2, diapositives 112 et 113',
        o: ['<i>Mycoplasma hominis</i>', '<i>Mycoplasma pneumoniae</i>', '<i>Mycoplasma genitalium</i>', '<i>Chlamydia psittaci</i>', '<i>Treponema pallidum</i>'],
        a: 0, exp: '<b><i>M. hominis</i></b> est l\'espèce associée par le cours à la <b>fièvre du post-partum</b>, ainsi qu\'à la pyélonéphrite et aux infections systémiques de l\'immunodéprimé. L\'absence de coloration au Gram s\'explique par l\'<b>absence de paroi</b>, et la négativité des hémocultures usuelles par la <b>croissance lente</b> et les exigences de culture. <i>M. pneumoniae</i> est respiratoire, <i>M. genitalium</i> donne urétrite et maladie inflammatoire pelvienne, <i>C. psittaci</i> est une pneumopathie d\'inhalation liée aux oiseaux, et <i>T. pallidum</i> n\'est pas cultivable.' }
    ]);
  }

  var hp = MB.get('hep');
  if (hp) {
    hp.synth += `
<h2>Compléments du cours</h2>
<h3>Structure des Picornaviridae</h3>
<p>Le virus de l'hépatite A appartient aux <b>Picornaviridae</b>. Le cours en donne la structure détaillée, qui vaut pour toute la famille, poliovirus compris.</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Caractère</th><th>Valeur</th></tr>
<tr><td>Taille</td><td><b>30 nm</b> (d'où le nom : <i>pico</i>, très petit, et <i>RNA</i>)</td></tr>
<tr><td>Capside</td><td><b>Icosaédrique à symétrie cubique</b>, formée de <b>60 protomères</b></td></tr>
<tr><td>Protéines de capside</td><td><b>4 polypeptides</b> : <b>VP1, VP2, VP3 et VP4</b> (VP4 interne)</td></tr>
<tr><td>Génome</td><td><b>ARN simple brin linéaire</b>, de <b>polarité positive</b>, lié à la protéine <b>VPg</b></td></tr>
<tr><td>Enveloppe</td><td><b>Aucune</b> : ce sont des <b>virus nus</b></td></tr>
</table></div>
<div class="callout key"><b>Le lien à faire</b>Virus <b>nu</b> et <b>capside très stable</b> expliquent toute l'épidémiologie du VHA : <b>résistance dans l'environnement</b>, transmission <b>féco-orale</b> par l'eau et les aliments, résistance aux désinfectants usuels. Un virus enveloppé ne survivrait pas à ce trajet.</div>
<h3>Place du VHA parmi les virus à ARN</h3>
<p>Le cours situe le VHA dans un tableau des virus à <b>ARN monocaténaire</b> à capside icosaédrique, partagé entre <b>virus nus</b> et <b>virus enveloppés</b>.</p>
<div class="grid2">
<div class="box"><h4>Virus nus</h4><ul>
<li><b>Picornaviridae (+)</b> : <i>Enterovirus</i> (poliovirus, coxsackievirus, échovirus), <i>Rhinovirus</i>, <b><i>Hepatovirus</i> : le VHA</b>, <i>Parechovirus</i></li>
<li><b>Astroviridae (+)</b></li>
<li><b>Caliciviridae (+)</b> : <i>Norovirus</i> (virus Norwalk), <i>Sapovirus</i> (virus Sapporo)</li>
<li><b>« Hepatitis E like virus » (+)</b> : le <b>VHE</b>, non classé</li></ul></div>
<div class="box"><h4>Virus enveloppés</h4><ul>
<li><b>Togaviridae (+)</b> : <i>Alphavirus</i> (chikungunya), <i>Rubivirus</i> (rubéole)</li>
<li><b>Flaviviridae (+)</b> : <i>Flavivirus</i> (dengue, fièvre jaune), <b><i>Hepacivirus</i> : le VHC</b></li></ul></div>
</div>
<h3>Classification du VHA : une histoire de reclassement</h3>
<div class="flow">
<div class="st"><b>D'abord</b>classé parmi les <b>entérovirus</b></div>
<div class="st"><b>Puis</b>reclassé sur la base de son <b>génome unique</b> (le cours écrit <i>Heparnavirus</i> ; le tableau de classification le place dans le genre <i>Hepatovirus</i>)</div>
<div class="st red"><b>Conséquences</b><b>capside très stable</b> et <b>un seul sérotype</b></div>
</div>
<div class="callout mnemo"><b>Un seul sérotype</b>C'est ce qui rend possible un <b>vaccin efficace</b> et une <b>immunité définitive</b> après infection. À opposer aux virus à sérotypes multiples, comme la dengue, où une seconde infection par un autre sérotype aggrave la maladie.</div>
`;
    hp.series.push([
      { k: 'fausse', q: 'Concernant la structure des Picornaviridae :', src: 'Cours 3, diapositive 5',
        o: ['Le virion, de petite taille, mesure environ 30 nm.',
            'La capside est constituée de 60 protomères.',
            'Quatre polypeptides, VP1 à VP4, composent la capside.',
            'Le génome est un ARN simple brin linéaire de polarité positive.',
            'Le virion possède une enveloppe lipidique.'],
        a: 4, exp: '<b>Faux</b> : les Picornaviridae sont des <b>virus nus</b>, sans enveloppe. C\'est précisément ce qui explique la <b>résistance du VHA dans l\'environnement</b> et sa transmission féco-orale par l\'eau et les aliments. Les quatre autres caractères sont ceux de la diapositive 5 : 30 nm, 60 protomères, 4 polypeptides VP1 à VP4, ARN simple brin linéaire lié à la protéine VPg.' },
      { k: 'fausse', q: 'Au sujet de la classification du virus de l\'hépatite A :', src: 'Cours 3, diapositives 4 et 6',
        o: ['Il appartient à la famille des Picornaviridae.',
            'Il a d\'abord été classé parmi les entérovirus.',
            'Son reclassement s\'est fait sur la base de son génome unique.',
            'Sa capside est très stable et il n\'existe qu\'un seul sérotype.',
            'Il est classé parmi les virus à ARN enveloppés.'],
        a: 4, exp: '<b>Faux</b> : le tableau du cours place les <b>Picornaviridae</b> du côté des <b>virus nus</b>. Les <b>Flaviviridae</b>, qui hébergent le <b>VHC</b> (<i>Hepacivirus</i>), sont du côté des <b>virus enveloppés</b>. Le reste est exact : classement initial parmi les entérovirus, reclassement sur la base du génome, capside très stable, <b>un seul sérotype</b>.' },
      { k: 'vraie', q: 'Dans le tableau de classification des virus à ARN monocaténaire présenté par le cours :', src: 'Cours 3, diapositive 4',
        o: ['Les Caliciviridae, qui comprennent les <i>Norovirus</i> et les <i>Sapovirus</i>, sont des virus nus.',
            'Le virus de l\'hépatite C est classé parmi les virus nus, dans la famille des Picornaviridae.',
            'Le virus de la rubéole est un virus nu de la famille des Caliciviridae.',
            'Les <i>Rhinovirus</i> appartiennent aux Flaviviridae.',
            'Le virus de l\'hépatite E est classé dans la famille des Togaviridae.'],
        a: 0, exp: '<b>Vrai</b> : les <b>Caliciviridae</b> (<i>Norovirus</i>, virus Norwalk ; <i>Sapovirus</i>, virus Sapporo) figurent parmi les <b>virus nus</b>, ce qui concorde avec la résistance du norovirus dans l\'environnement. Les autres propositions sont fausses : le <b>VHC</b> est un <i>Hepacivirus</i> des <b>Flaviviridae</b> (enveloppés) ; la <b>rubéole</b> est un <i>Rubivirus</i> des <b>Togaviridae</b> (enveloppés) ; les <b><i>Rhinovirus</i></b> sont des <b>Picornaviridae</b> ; le <b>VHE</b> est rangé parmi les « Hepatitis E like virus », <b>non classés</b>.' },
      { k: 'fausse', q: 'Le virus de l\'hépatite A ne possède qu\'un seul sérotype. Quelles conséquences en tirer ?', src: 'Cours 3, diapositives 4 à 6',
        o: ['Un vaccin dirigé contre ce sérotype protège contre l\'ensemble des souches circulantes.',
            'Une infection naturelle confère une immunité durable.',
            'Cette situation contraste avec celle de la dengue, où coexistent plusieurs sérotypes.',
            'Ce caractère est associé à une capside très stable.',
            'Ce sérotype unique explique le passage à la chronicité d\'environ 1 % des infections.'],
        a: 4, exp: '<b>Faux</b> : l\'hépatite A ne passe <b>jamais</b> à la chronicité, et cela n\'a rien à voir avec le nombre de sérotypes. Le taux de 1 % d\'hépatite fulminante correspond au <b>VHB</b>, le VHA se situant à moins de 5 pour 1000. Les quatre autres propositions découlent correctement du sérotype unique et de la stabilité de la capside.' },
      { k: 'une', q: 'Quelle caractéristique structurale du VHA rend compte, à elle seule, de sa grande résistance dans l\'environnement et de sa transmission féco-orale ?', src: 'Cours 3, diapositives 5 à 7',
        o: ['L\'absence d\'enveloppe, associée à une capside très stable.',
            'La polarité positive de son ARN, qui le rend directement traductible.',
            'La présence de la protéine VPg liée à son génome.',
            'Sa petite taille, qui lui permet de traverser les filtres.',
            'La présence de 60 protomères dans sa capside.'],
        a: 0, exp: 'C\'est l\'<b>absence d\'enveloppe</b>, associée à une <b>capside très stable</b>, qui permet au virus de survivre dans l\'eau, les aliments et le milieu extérieur, et d\'emprunter la voie <b>féco-orale</b>. Les virus enveloppés, fragiles, exigent un contact plus direct. Les autres caractères cités sont exacts mais concernent la réplication ou la morphologie, pas la résistance.' }
    ]);
  }
})();
