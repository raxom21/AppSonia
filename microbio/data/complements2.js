/* Compléments (audit de couverture) : chapitres « entero » et « bgnex ». */
(function () {
  var en = MB.get('entero');
  if (en) {
    en.synth += `
<h2>Compléments du cours</h2>
<h3>Les milieux de culture illustrés par le cours</h3>
<p>Le cours présente chaque entérobactérie sur une série de géloses. Il faut savoir à quoi sert chaque milieu et reconnaître les deux lectures qui tombent le plus souvent : la <b>fermentation du lactose</b> et la <b>production d'H<sub>2</sub>S</b>.</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Milieu</th><th>Nature</th><th>Ce que le cours en montre</th></tr>
<tr><td><b>Columbia</b></td><td>Milieu riche, non sélectif (gélose au sang)</td><td>Milieu de base : culture de <i>E. coli</i>, <i>Klebsiella</i> (colonies muqueuses) et <i>Proteus</i> (envahissement de la gélose)</td></tr>
<tr><td><b>CLED</b></td><td>Milieu des urines, sans électrolytes</td><td>L'absence d'électrolytes <b>empêche l'envahissement par <i>Proteus</i></b> et permet de dénombrer les colonies d'une uroculture</td></tr>
<tr><td><b>Mc Conkey</b></td><td>Sélectif des bacilles à Gram négatif, avec lactose</td><td>Sépare les bactéries <b>lactose +</b> (<i>E. coli</i>, <i>Klebsiella</i>) des <b>lactose −</b> (<i>Proteus</i>, <i>Salmonella</i>)</td></tr>
<tr><td><b>EMB</b> (éosine bleu de méthylène)</td><td>Sélectif et différentiel, avec lactose</td><td>Illustré pour <i>E. coli</i>, qui y prend un aspect caractéristique à reflets métalliques</td></tr>
<tr><td><b>Milieu chromogène</b></td><td>Différentiel par substrats enzymatiques colorés</td><td>Une couleur par espèce ou par groupe : orientation immédiate sur <i>E. coli</i>, <i>Klebsiella</i>, <i>Proteus</i></td></tr>
<tr><td><b>Hektoen</b></td><td>Sélectif des entéropathogènes, <b>avec sel de fer</b></td><td>Milieu des coprocultures : révèle l'<b>H<sub>2</sub>S</b> (centre noir) de <i>Salmonella</i> et de <i>Proteus</i></td></tr>
<tr><td><b>XLD</b> (xylose lysine désoxycholate)</td><td>Sélectif des entéropathogènes, <b>avec sel de fer</b></td><td>Même usage : colonies à <b>centre noir</b> pour les souches H<sub>2</sub>S positives</td></tr>
<tr><td><b>SS</b> (<i>Salmonella</i>-<i>Shigella</i>)</td><td>Sélectif, <b>avec sel de fer</b></td><td>Cité par le cours parmi les milieux contenant l'indicateur qui révèle l'H<sub>2</sub>S</td></tr>
</table></div>
<div class="callout mnemo"><b>Les trois milieux à sel de fer</b><b>SS</b>, <b>Hektoen</b> et <b>XLD</b> contiennent un <b>sel de fer</b> : ce sont eux qui font apparaître le <b>centre noir</b> des colonies productrices d'H<sub>2</sub>S. Ce sont aussi les milieux de la <b>coproculture</b>.</div>
<h3>Production d'H<sub>2</sub>S : le mécanisme</h3>
<div class="flow">
<div class="st"><b>Origine du soufre</b>dégradation des <b>acides aminés soufrés</b> ou <b>réduction du thiosulfate</b></div>
<div class="st"><b>Production</b>libération de sulfure d'hydrogène (H<sub>2</sub>S)</div>
<div class="st"><b>Révélation</b>en présence d'un <b>indicateur</b> (sel de fer des milieux SS, Hektoen, XLD)</div>
<div class="st red"><b>Lecture</b>précipitation en <b>sulfure métallique noir</b></div>
</div>
<p>Le noircissement n'est donc pas la couleur de la bactérie : c'est un <b>précipité</b> formé par la réaction entre l'H<sub>2</sub>S produit et le <b>fer</b> du milieu. Un milieu sans sel de fer ne révélera aucune production d'H<sub>2</sub>S, même chez une souche H<sub>2</sub>S positive. Chez les entérobactéries du cours, <i>Proteus</i> et <i>Salmonella</i> sont les deux genres H<sub>2</sub>S positifs à retenir.</p>
<h3>Test de l'oxydase : le mécanisme exact</h3>
<p>Le réactif est le <b>dihydrochlorure de N,N,N',N'-tétraméthyl-p-phénylènediamine</b>, une <b>amine aromatique</b> dont les <b>deux fonctions amine sont diméthylées</b>. Il est <b>incolore sous sa forme réduite</b> et <b>violet sous sa forme oxydée</b>.</p>
<div class="callout key"><b>Le point souvent manqué</b>La cytochrome oxydase <b>n'oxyde pas directement</b> le réactif. Elle oxyde le <b>cytochrome c</b>, qui oxyde à son tour la p-phénylènediamine pour former le composé violet. Le cytochrome c est donc un <b>intermédiaire obligatoire</b> de la réaction.</div>
<h3>Nomenclature des sérovars de <i>Salmonella</i></h3>
<ul>
<li>Le genre compte <b>3 espèces</b> et <b>plus de 2500 sérovars</b>. <i>S. enterica</i> subsp. <i>enterica</i> rassemble <b>60 % des sérovars</b> et <b>99 % des infections humaines</b>.</li>
<li>La dénomination complète (<i>Salmonella enterica</i> subsp. <i>enterica</i> sérovar Typhi) est <b>simplifiée</b> en <i>Salmonella</i> Typhi, <i>S.</i> Enteritidis, <i>S.</i> Newport. Le <b>sérovar prend une majuscule</b> et n'est <b>pas en italique</b>, contrairement au nom d'espèce.</li>
</ul>
<div class="callout trap"><b>Les trois inconvénients de cette simplification (cités par le cours)</b>1. Elle favorise la <b>confusion entre espèce et sérovar</b>. 2. Elle est <b>formatée comme une désignation taxonomique</b> alors que c'est incorrect. 3. L'abréviation « <i>S.</i> » devient <b>problématique vu la diversité des sérovars</b>.</div>
`;
    en.series.push([
      { k: 'fausse', q: 'Au sujet des milieux de culture utilisés pour les entérobactéries :', src: 'Cours 1, diapositives 107, 120, 123 et 129',
        o: ['La gélose Columbia est un milieu riche non sélectif.',
            'Le milieu CLED est dépourvu d\'électrolytes, ce qui empêche l\'envahissement de la gélose par <i>Proteus</i>.',
            'Le milieu de Mc Conkey permet de distinguer les bactéries fermentant le lactose de celles qui ne le fermentent pas.',
            'Les milieux Hektoen et XLD sont utilisés pour la recherche des entéropathogènes dans les selles.',
            'Le milieu EMB est un milieu non sélectif réservé à l\'hémoculture.'],
        a: 4, exp: '<b>Faux</b> : l\'<b>EMB</b> (éosine bleu de méthylène) est un milieu <b>sélectif et différentiel</b> contenant du lactose, illustré dans le cours pour <i>E. coli</i>. Il n\'a rien à voir avec l\'hémoculture. Les quatre autres propositions sont exactes.' },
      { k: 'fausse', q: 'Concernant la production de sulfure d\'hydrogène (H<sub>2</sub>S) par les entérobactéries :', src: 'Cours 1, diapositive 125',
        o: ['Elle résulte de la dégradation d\'acides aminés soufrés ou de la réduction du thiosulfate.',
            'Elle se traduit par la précipitation d\'un sulfure métallique noir.',
            'Elle nécessite la présence d\'un indicateur, le sel de fer des milieux SS, Hektoen ou XLD.',
            '<i>Proteus</i> et <i>Salmonella</i> en sont des producteurs classiques sur milieu Hektoen.',
            'Le noircissement est un pigment produit par la bactérie elle-même, visible sur tout milieu.'],
        a: 4, exp: '<b>Faux</b> : le noircissement n\'est pas un pigment bactérien mais un <b>précipité de sulfure métallique</b>, formé par la réaction entre l\'H<sub>2</sub>S et le <b>sel de fer</b> du milieu. Sur un milieu dépourvu de cet indicateur, une souche H<sub>2</sub>S positive ne noircira pas. Les quatre autres propositions reprennent la diapositive 125.' },
      { k: 'fausse', q: 'À propos du test de l\'oxydase :', src: 'Cours 1, diapositive 101',
        o: ['Le réactif est le dihydrochlorure de N,N,N\',N\'-tétraméthyl-p-phénylènediamine.',
            'Il s\'agit d\'une amine aromatique dont les deux fonctions amine sont diméthylées.',
            'Le réactif est incolore sous sa forme réduite et violet sous sa forme oxydée.',
            'Les entérobactéries sont oxydase négative, contrairement aux <i>Vibrio</i> et aux <i>Pseudomonas</i>.',
            'La cytochrome oxydase oxyde directement la p-phénylènediamine, sans intermédiaire.'],
        a: 4, exp: '<b>Faux</b> : c\'est le point précis de la diapositive 101. La cytochrome oxydase <b>n\'oxyde pas directement</b> le réactif : elle oxyde le <b>cytochrome c</b>, qui oxyde ensuite la p-phénylènediamine pour donner le composé violet. Le reste est exact, y compris la place de l\'oxydase dans l\'orientation des bacilles à Gram négatif.' },
      { k: 'vraie', q: 'Concernant la taxinomie et la nomenclature de <i>Salmonella</i> :', src: 'Cours 1, diapositives 130 et 131',
        o: ['<i>S. enterica</i> subsp. <i>enterica</i> regroupe 60 % des sérovars et 99 % des infections humaines.',
            'Le genre compte 3 sérovars répartis en plus de 2500 espèces.',
            'La nomenclature simplifiée a été adoptée parce qu\'elle supprime toute confusion entre espèce et sérovar.',
            'L\'écriture <i>Salmonella</i> Typhi désigne une espèce à part entière du genre <i>Salmonella</i>.',
            'L\'abréviation « <i>S.</i> » est recommandée car elle lève l\'ambiguïté entre les sérovars.'],
        a: 0, exp: '<b>Vrai</b> : <i>S. enterica</i> subsp. <i>enterica</i> rassemble <b>60 % des sérovars</b> et <b>99 % des infections humaines</b>. Les autres propositions inversent ou contredisent le cours : le genre compte <b>3 espèces</b> et plus de <b>2500 sérovars</b> ; la simplification est justement critiquée parce qu\'elle <b>entretient</b> la confusion espèce/sérovar, qu\'elle est <b>formatée comme une désignation taxonomique</b> à tort, et que l\'abréviation « <i>S.</i> » devient <b>problématique</b> vu la diversité des sérovars. Typhi est un <b>sérovar</b>, pas une espèce.' },
      { k: 'une', q: 'Une coproculture est ensemencée sur gélose XLD. Après 24 h, des colonies à <b>centre noir</b> apparaissent. Quelle conclusion tirer de cette seule lecture ?', src: 'Cours 1, diapositives 124, 125 et 129',
        o: ['La souche produit de l\'H<sub>2</sub>S, ce qui oriente vers <i>Salmonella</i> ou <i>Proteus</i>.',
            'La souche fermente le lactose, ce qui oriente vers <i>E. coli</i>.',
            'La souche est oxydase positive, ce qui oriente vers <i>Vibrio</i>.',
            'La souche produit une uréase très active, ce qui oriente vers <i>Proteus mirabilis</i>.',
            'La souche est productrice de Shiga-toxine, ce qui oriente vers un EHEC.'],
        a: 0, exp: 'Le <b>centre noir</b> sur XLD signe la <b>production d\'H<sub>2</sub>S</b>, révélée par le sel de fer du milieu. Parmi les entérobactéries du cours, <i>Salmonella</i> et <i>Proteus</i> sont H<sub>2</sub>S positives. Ce seul caractère ne dit rien du lactose, de l\'oxydase (toutes les entérobactéries sont oxydase négative), de l\'uréase ni de la production de toxine : il faudra d\'autres tests, comme la tryptophane désaminase ou l\'uréase, pour trancher entre les deux genres.' }
    ]);
  }

  var bx = MB.get('bgnex');
  if (bx) {
    bx.synth += `
<h2>Compléments du cours</h2>
<h3><i>Haemophilus influenzae</i> : virulence et terrain</h3>
<p>Coccobacilles à Gram négatif <b>fermentants</b>, exigeant les <b>facteurs X et V</b>, cultivés sur <b>gélose chocolat</b>. Le cours distingue <b>6 types capsulaires</b> et <b>8 biotypes</b> : ce sont les souches <b>non capsulées</b> qui colonisent les voies respiratoires supérieures, tandis que la vaccination a visé le <b>sérotype b</b>.</p>
<div class="grid2">
<div class="box"><h4>Facteurs de virulence</h4><ul>
<li><b>Capsule</b> : facteur majeur des formes invasives (sérotype b)</li>
<li><b>Fimbriae</b> : adhérence à la muqueuse respiratoire</li>
<li><b>IgA protéases</b> : clivage des IgA sécrétoires des muqueuses</li>
<li><b>LPS</b> : endotoxine de la paroi</li></ul></div>
<div class="box"><h4>Facteurs favorisants</h4><ul>
<li><b>Surinfection de viroses</b></li>
<li><b>Obstruction de l'élimination</b> des sécrétions respiratoires</li>
<li>Diminution de la <b>clairance des micro-organismes par l'escalateur mucociliaire</b></li>
<li><b>Diminution de l'immunité</b></li></ul></div>
</div>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Infections invasives</th><th>Infections non invasives</th></tr>
<tr><td>Méningite, <b>épiglottite</b>, pneumonie, cellulite, bactériémie ou septicémie, arthrite septique</td><td>Otite, sinusites, <b>exacerbation de BPCO</b>, conjonctivite</td></tr>
</table></div>
<div class="callout mnemo"><b>Logique à retenir</b>Les facteurs de virulence (capsule, fimbriae, IgA protéases, LPS) expliquent les formes <b>invasives</b>. Les facteurs favorisants (virose, obstruction, escalateur mucociliaire, immunité) expliquent les formes <b>non invasives</b>, qui surviennent sur une muqueuse déjà colonisée par des souches non capsulées.</div>
<h3><i>Campylobacter</i> : culture, espèces et épidémiologie</h3>
<ul>
<li><b>Culture</b> : atmosphère <b>microaérophile</b>, incubation à <b>37 à 42 °C</b>, <b>milieux sélectifs</b> et technique de <b>filtration</b> (la finesse de la bactérie lui permet de traverser un filtre qui retient la flore fécale).</li>
<li><b>Espèces principales</b> : <i>C. jejuni</i> et <i>C. coli</i>. <b>Espèces secondaires</b> : <i>C. lari</i>, <i>C. fetus</i>, <i>C. upsaliensis</i>. <b>Espèces émergentes</b> : <i>C. concisus</i>, <i>C. rectus</i>.</li>
<li>Le genre comprend aujourd'hui <b>45 espèces et 13 sous-espèces</b>, dont <b>plus de 10 sont formellement associées à des infections humaines</b>.</li>
</ul>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Épidémiologie</th><th>Chiffres du cours</th></tr>
<tr><td>Union européenne, 2022</td><td><b>137 107 cas confirmés</b>, soit <b>43,1 cas pour 100 000 habitants</b></td></tr>
<tr><td>États-Unis, la même année</td><td><b>19,2 cas pour 100 000 habitants</b></td></tr>
<tr><td>Afrique subsaharienne</td><td>Prévalence estimée entre <b>8 et 14 %</b>, atteignant <b>50 %</b> chez les enfants de moins de 5 ans et les patients VIH positifs</td></tr>
<tr><td>Tendance</td><td><b>Diminution pendant la période COVID</b> (effet sur la déclaration et sur les voyages), mais <b>augmentation attendue</b> en lien avec le <b>réchauffement climatique</b></td></tr>
</table></div>
<div class="callout trap"><b>Nuance</b>Les données des pays à bas revenus sont <b>sous-estimées</b> : les chiffres européens et américains ne reflètent pas la charge réelle de la maladie dans le monde.</div>
`;
    bx.series.push([
      { k: 'fausse', q: 'Au sujet des facteurs de virulence d\'<i>Haemophilus influenzae</i> :', src: 'Cours 2, diapositives 27 à 29',
        o: ['La capsule est un facteur de virulence des souches invasives.',
            'Les fimbriae interviennent dans l\'adhérence.',
            'Les IgA protéases clivent les immunoglobulines A des muqueuses.',
            'Le LPS fait partie des facteurs de virulence cités.',
            'Une exotoxine pantrope est le principal facteur de virulence.'],
        a: 4, exp: '<b>Faux</b> : le cours cite quatre facteurs de virulence pour <i>H. influenzae</i> : <b>capsule, fimbriae, IgA protéases et LPS</b> (diapositive 29). L\'<b>exotoxine pantrope</b> est le facteur de <i>Corynebacterium diphtheriae</i>. Rappel : <i>H. influenzae</i> est un coccobacille à Gram négatif <b>fermentant</b>, exigeant les facteurs <b>X et V</b>, cultivé sur <b>gélose chocolat</b>.' },
      { k: 'fausse', q: 'Concernant les infections à <i>Haemophilus influenzae</i> :', src: 'Cours 2, diapositives 29 et 30',
        o: ['La méningite, l\'épiglottite et l\'arthrite septique font partie des infections invasives.',
            'La pneumonie, la cellulite et la bactériémie sont des infections invasives.',
            'L\'otite, la sinusite et la conjonctivite sont des infections non invasives.',
            'L\'exacerbation de BPCO fait partie des infections non invasives de l\'adulte.',
            'L\'épiglottite est une infection non invasive, en raison de sa localisation muqueuse.'],
        a: 4, exp: '<b>Faux</b> : l\'<b>épiglottite</b> figure bien parmi les infections <b>invasives</b> (diapositive 29), aux côtés de la méningite, de la pneumonie, de la cellulite, de la bactériémie ou septicémie et de l\'arthrite septique. Les infections non invasives sont l\'otite, les sinusites, l\'exacerbation de BPCO et la conjonctivite.' },
      { k: 'vraie', q: 'Parmi les facteurs favorisant les infections non invasives à <i>H. influenzae</i> :', src: 'Cours 2, diapositive 30',
        o: ['La diminution de la clairance par l\'escalateur mucociliaire.',
            'L\'asplénie anatomique ou fonctionnelle, premier facteur cité par le cours.',
            'Le déficit en properdine, comme pour les infections à méningocoque.',
            'La vaccination par le vaccin conjugué contre le sérotype b.',
            'Le portage nasal chronique de <i>Staphylococcus aureus</i>.'],
        a: 0, exp: '<b>Vrai</b> : la diapositive 30 cite quatre facteurs favorisants : <b>surinfection de viroses</b>, <b>obstruction de l\'élimination des sécrétions respiratoires</b>, <b>diminution de la clairance des micro-organismes par l\'escalateur mucociliaire</b> et <b>diminution de l\'immunité</b>. L\'asplénie et le déficit en properdine concernent respectivement les bactéries encapsulées en général et les neisseries ; la vaccination est protectrice et non favorisante.' },
      { k: 'fausse', q: 'À propos de <i>Campylobacter</i> et de sa culture :', src: 'Cours 2, diapositive 41',
        o: ['Les bacilles sont incurvés, en « virgules » ou en « vol d\'oiseaux ».',
            'La culture se fait en atmosphère microaérophile, entre 37 et 42 °C.',
            'Des milieux sélectifs et une technique de filtration sont utilisés.',
            '<i>C. jejuni</i> et <i>C. coli</i> sont les deux espèces principales en pathologie humaine.',
            '<i>C. concisus</i> et <i>C. rectus</i> sont les espèces les plus fréquentes en clinique.'],
        a: 4, exp: '<b>Faux</b> : <i>C. concisus</i> et <i>C. rectus</i> sont au contraire des <b>espèces émergentes</b> (diapositive 41). Les espèces principales restent <i>C. jejuni</i> et <i>C. coli</i>, les espèces secondaires étant <i>C. lari</i>, <i>C. fetus</i> et <i>C. upsaliensis</i>. Le genre compte <b>45 espèces et 13 sous-espèces</b>, dont plus de 10 sont associées à des infections humaines.' },
      { k: 'fausse', q: 'Concernant l\'épidémiologie des campylobactérioses :', src: 'Cours 2, diapositive 43',
        o: ['137 107 cas ont été confirmés dans l\'Union européenne en 2022, soit 43,1 cas pour 100 000 habitants.',
            'La même année, l\'incidence était de 19,2 cas pour 100 000 habitants aux États-Unis.',
            'En Afrique subsaharienne, la prévalence est estimée entre 8 et 14 %, et atteint 50 % chez les enfants de moins de 5 ans et les patients VIH positifs.',
            'Le nombre de cas a diminué pendant la période COVID, du fait de la déclaration et de la réduction des voyages.',
            'Une diminution durable des cas est attendue, le réchauffement climatique étant défavorable à la survie de la bactérie.'],
        a: 4, exp: '<b>Faux</b> : le cours annonce au contraire une <b>augmentation attendue</b> des cas en lien avec le <b>réchauffement climatique</b>. La diminution observée pendant la période COVID était liée à la déclaration et aux voyages, et non à un recul réel durable. Les autres chiffres sont ceux de la diapositive 43, avec un rappel : les données des pays à bas revenus sont <b>sous-estimées</b>.' }
    ]);
  }
})();
