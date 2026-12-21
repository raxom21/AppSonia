/* Compléments (audit de couverture) : chapitres « erupt » et « respi ». */
(function () {
  var er = MB.get('erupt');
  if (er) {
    er.synth += `
<h2>Compléments du cours</h2>
<h3>Poxviridae : classification</h3>
<p>Le nom vient de l'anglais <b><i>pock</i></b>, « pustule ». Le cours distingue trois ensembles : le genre <b><i>Orthopoxvirus</i></b>, auquel appartient la <b>variole</b> (<i>smallpox</i>) ; le genre <b><i>Molluscipoxvirus</i></b>, celui du <b>molluscum contagiosum</b> ; et des <b>virus animaux responsables de zoonoses</b>.</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Virus</th><th>Maladie</th><th>Source</th><th>Répartition</th></tr>
<tr><td><b>Variola</b></td><td>Variole</td><td>Homme</td><td><b>Éteint</b></td></tr>
<tr><td><b>Vaccinia</b></td><td>Utilisé pour la vaccination antivariolique</td><td>Produit de laboratoire</td><td>Sans objet</td></tr>
<tr><td><b>Cowpox</b></td><td>Lésion localisée</td><td>Zoonose : rongeurs, chats, vaches</td><td><b>Europe</b></td></tr>
<tr><td><b>Pseudocowpox</b></td><td><b>Nodule des trayeurs</b></td><td>Zoonose : vaches laitières</td><td>Mondiale</td></tr>
<tr><td><b>Orf</b></td><td>Lésion localisée</td><td>Zoonose : moutons, chèvres</td><td>Mondiale</td></tr>
<tr><td><b>Monkeypox</b></td><td>Maladie <b>généralisée</b></td><td>Zoonose : singes, écureuils</td><td>Afrique</td></tr>
<tr><td><b>Molluscum contagiosum</b></td><td>Lésions cutanées multiples</td><td>Homme</td><td>Mondiale</td></tr>
</table></div>
<div class="callout mnemo"><b>Repère</b>Seuls <b>Variola</b>, <b>Molluscum contagiosum</b> et <b>Monkeypox</b> donnent une atteinte généralisée ou multiple. Les autres poxvirus du tableau sont des <b>zoonoses à lésion localisée</b>. Et un seul est un <b>produit de laboratoire</b> : <i>Vaccinia</i>.</div>
<h3>Variole : transmission</h3>
<ul>
<li>Transmission <b>essentiellement interhumaine</b>, avec possibilité de transmission <b>indirecte</b>.</li>
<li><b>Incubation de 12 jours</b> en moyenne, avec des extrêmes de <b>7 à 17 jours</b> (la diapositive clinique arrondit à « 2 semaines »).</li>
<li><b>Variola major</b> : mortalité de <b>15 à 40 %</b>. <b>Variola minor</b> : mortalité de <b>1 %</b>.</li>
</ul>
<h3>Variole : clinique</h3>
<div class="flow">
<div class="st"><b>Incubation</b>environ 2 semaines</div>
<div class="st"><b>Phase d'invasion</b>fièvre, fatigue, maux de tête, malaise, <b>douleurs dorsales</b></div>
<div class="st"><b>Éruption</b>rash vésiculaire <b>d'abord dans la bouche</b>, puis sur le corps, <b>généralisé en 24 h</b></div>
<div class="st red"><b>Signes associés</b>vomissements, diarrhée, saignements</div>
</div>
<p><b>Complications</b> : oculaires, neurologiques (<b>encéphalites</b>), osseuses, articulaires et hémorragiques.</p>
<h3>Variole : prévention</h3>
<p>Le principe de la <b>vaccine</b> repose sur l'<b>immunité croisée entre le virus cowpox et le virus de la variole</b> : on inoculait le <b>liquide de vésicule de cowpox</b>. C'est la base de la méthode de Jenner, qui a fait de la variole la <b>1<sup>re</sup> maladie contrôlée par immunisation</b> (1796) puis la <b>1<sup>re</sup> maladie virale éradiquée</b> (dernier cas en 1977, confirmation en 1980).</p>
<div class="callout key"><b>À ne pas confondre</b><b>Variola</b> est le virus de la maladie. <b>Vaccinia</b> est le virus du vaccin, un produit de laboratoire. <b>Cowpox</b> est le virus animal dont l'immunité croisée a fondé la méthode. Les trois sont des <i>Orthopoxvirus</i> distincts.</div>
`;
    er.series.push([
      { k: 'fausse', q: 'Au sujet de la transmission et de la gravité de la variole :', src: 'Cours 4, diapositive 16',
        o: ['La transmission est essentiellement interhumaine.',
            'Une transmission indirecte (linge, objets) est possible.',
            'L\'incubation est en moyenne de 12 jours, avec des extrêmes de 7 à 17 jours.',
            'La mortalité de la <i>Variola major</i> se situe entre 15 et 40 %.',
            'La mortalité de la <i>Variola minor</i> atteint 15 %.'],
        a: 4, exp: '<b>Faux</b> : la <b><i>Variola minor</i></b> a une mortalité de <b>1 %</b>, très inférieure à celle de la <i>Variola major</i> (15 à 40 %). C\'est tout l\'intérêt de la distinction entre les deux formes. Les autres propositions reprennent la diapositive 16.' },
      { k: 'fausse', q: 'Concernant la clinique de la variole :', src: 'Cours 4, diapositive 17',
        o: ['La phase d\'invasion associe fièvre, fatigue, maux de tête, malaise et douleurs dorsales.',
            'Le rash vésiculaire apparaît d\'abord dans la bouche, puis sur le corps.',
            'L\'éruption se généralise en 24 heures.',
            'Des vomissements, une diarrhée et des saignements peuvent survenir.',
            'Les complications sont exclusivement cutanées, sous forme de cicatrices définitives.'],
        a: 4, exp: '<b>Faux</b> : le cours cite des complications <b>oculaires</b>, <b>neurologiques</b> (encéphalites), <b>osseuses</b>, <b>articulaires</b> et <b>hémorragiques</b>. Les quatre autres propositions correspondent à la diapositive 17. Le caractère <b>d\'abord buccal</b> puis généralisé <b>en 24 heures</b> de l\'éruption est un détail classiquement demandé.' },
      { k: 'vraie', q: 'Concernant la prévention de la variole :', src: 'Cours 4, diapositives 18 et 19',
        o: ['La vaccine repose sur l\'immunité croisée entre le cowpox et le virus de la variole.',
            'Le vaccin était constitué d\'une anatoxine, sur le modèle de la diphtérie.',
            'La variole a été la première maladie bactérienne éradiquée, en 1980.',
            'Le virus <i>Vaccinia</i> est le virus sauvage responsable de la variole humaine.',
            'La vaccination antivariolique est toujours recommandée en population générale en Belgique.'],
        a: 0, exp: '<b>Vrai</b> : c\'est le principe de la <b>vaccine</b>, décrit à la diapositive 18. Les autres propositions sont fausses : il s\'agit d\'un <b>virus vivant</b> apparenté, pas d\'une anatoxine ; la variole est la 1<sup>re</sup> maladie <b>virale</b> éradiquée (dernier cas en 1977, confirmation en 1980) ; <b><i>Vaccinia</i></b> est le virus du <b>vaccin</b>, un produit de laboratoire, et non le virus sauvage (<b><i>Variola</i></b>) ; la vaccination généralisée a cessé après l\'éradication.' },
      { k: 'fausse', q: 'À propos de la classification des Poxviridae :', src: 'Cours 4, diapositives 14 et 15',
        o: ['Le nom « pox » vient de l\'anglais <i>pock</i>, qui signifie pustule.',
            'La variole appartient au genre <i>Orthopoxvirus</i>, comme le Mpox.',
            'Le molluscum contagiosum appartient au genre <i>Molluscipoxvirus</i>.',
            'Le cowpox est une zoonose à lésion localisée, décrite en Europe.',
            'Le virus Orf, issu des vaches laitières, cause le nodule des trayeurs.'],
        a: 4, exp: '<b>Faux</b> : le <b>nodule des trayeurs</b>, transmis par les <b>vaches laitières</b>, est dû au <b>pseudocowpox</b>. Le virus <b>Orf</b> est une zoonose des <b>moutons et des chèvres</b>, également à lésion localisée. Les quatre autres propositions sont exactes.' },
      { k: 'une', q: 'Parmi les poxvirus du tableau du cours, lequel est décrit comme un <b>produit de laboratoire</b> et non comme un virus circulant chez l\'homme ou l\'animal ?', src: 'Cours 4, diapositive 15',
        o: ['<i>Vaccinia</i>', '<i>Variola</i>', '<i>Cowpox</i>', '<i>Monkeypox</i>', '<i>Molluscum contagiosum</i>'],
        a: 0, exp: '<b><i>Vaccinia</i></b> est indiqué comme « produit de laboratoire », utilisé pour la <b>vaccination antivariolique</b>. <i>Variola</i> a pour source l\'homme et est aujourd\'hui <b>éteint</b> ; <i>Cowpox</i> est une zoonose européenne (rongeurs, chats, vaches) ; <i>Monkeypox</i> est une zoonose africaine (singes, écureuils) donnant une maladie <b>généralisée</b> ; le <i>Molluscum contagiosum</i> a pour source l\'homme, avec une répartition mondiale.' }
    ]);
  }

  var rs = MB.get('respi');
  if (rs) {
    rs.synth += `
<h2>Compléments du cours</h2>
<h3>Rotavirus : classification et physiopathologie</h3>
<p>Virus de la famille des <b>Reoviridae</b>, d'environ <b>75 nm</b>. Le cours distingue les protéines <b>structurales (VP)</b> et <b>non structurales (NSP)</b>, et fonde sur elles deux niveaux de classification.</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Protéine</th><th>Localisation</th><th>Rôle dans la classification</th></tr>
<tr><td><b>VP7</b> (protéine <b>G</b>) et <b>VP4</b> (protéine <b>P</b>)</td><td>Capside <b>externe</b></td><td>Définissent les <b>sérotypes</b></td></tr>
<tr><td><b>VP6</b></td><td>Capside <b>interne</b></td><td>Définit <b>7 groupes</b>, dont <b>A, B et C</b> en clinique humaine</td></tr>
</table></div>
<div class="callout key"><b>Deux diarrhées en une</b>Le rotavirus provoque <b>deux mécanismes simultanés</b>, ce qui explique la sévérité du tableau chez le nourrisson.</div>
<div class="grid2">
<div class="box"><h4>1. Diarrhée de malabsorption et osmotique</h4>Réplication dans l'<b>épithélium villeux de l'intestin grêle</b> → <b>dérégulation des entérocytes</b> → perte de la capacité d'absorption.</div>
<div class="box"><h4>2. Diarrhée sécrétoire</h4>L'<b>entérotoxine NSP4</b>, protéine <b>non structurale</b>, et l'<b>activation du système nerveux entérique</b> déclenchent une sécrétion active d'eau et d'électrolytes.</div>
</div>
<p><b>Épidémiologie</b> : 1<sup>re</sup> cause de diarrhée sévère chez l'enfant de <b>6 mois à 2 ans</b> ; <b>35 à 60 %</b> des diarrhées aiguës et sévères des moins de 5 ans dans les pays <b>ne disposant pas du vaccin</b> ; <b>215 000 décès en 2013</b> selon l'OMS ; <b>pic hivernal</b> dans les régions tempérées, saisonnalité moins marquée sous les tropiques.</p>
<div class="callout mnemo"><b>NSP4</b>Seule <b>entérotoxine virale</b> citée par le cours. Retenir le lien : <b>NSP</b> = protéine <b>non structurale</b> ; <b>NSP4</b> = la composante <b>sécrétoire</b> de la diarrhée, qui s'ajoute à la malabsorption.</div>
<h3>Norovirus : résistance et transmission par aérosols</h3>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Condition</th><th>Durée de survie</th></tr>
<tr><td>Aliments à <b>−20 °C</b></td><td>Jusqu'à <b>6 mois</b></td></tr>
<tr><td>Aliments au <b>réfrigérateur</b></td><td>Jusqu'à <b>7 jours</b></td></tr>
<tr><td><b>Fomites</b> (surfaces et objets)</td><td><b>Plus de 7 jours</b></td></tr>
<tr><td>Chaleur, acides, désinfectants classiques</td><td>Résistance <b>jusqu'à 60 °C</b>, aux acides et aux désinfectants usuels</td></tr>
</table></div>
<p><b>Deux voies de transmission</b> : <b>féco-orale</b> et <b>oro-orale</b>, c'est-à-dire par ingestion mais aussi par <b>vomissements aérosolisés</b>. La transmission est <b>directe</b> de personne à personne, y compris par des sujets <b>pré-, post- et paucisymptomatiques</b>, ou <b>indirecte</b> par contamination des aliments, de l'eau, des surfaces et des objets. Charge virale : <b>10<sup>9</sup> copies par gramme de selles</b> et <b>4 × 10<sup>4</sup> copies par millilitre de vomissements</b>.</p>
<div class="callout trap"><b>« Vomiting Larry »</b>Ce mannequin expérimental a montré qu'un vomissement projette des éclaboussures jusqu'à <b>3 m en longueur</b> et <b>2,6 m latéralement</b>, soit une surface d'environ <b>7,8 m<sup>2</sup></b> contaminée. Le modèle révèle aussi les <b>zones manquées par le nettoyage manuel</b> et la <b>contamination de l'opérateur</b> qui nettoie.</div>
<p>Une étude sur la <b>chasse d'eau</b> a confirmé l'aérosolisation : après contamination expérimentale de la cuvette, du virus a été retrouvé dans l'air à des concentrations de <b>383 à 684 copies d'ARN par m<sup>3</sup></b>, la plus forte concentration de particules étant mesurée <b>derrière la cuvette, à 0,15 m au-dessus du rebord</b>.</p>
<h3>Norovirus : le rôle des surfaces, démontré par trois épidémies</h3>
<ul>
<li><b>Repas de mariage</b> : un assistant de cuisine vomit et contamine un <b>évier</b>, utilisé ensuite pour préparer les légumes servis aux invités.</li>
<li><b>Deux poseurs de tapis</b> font une gastro-entérite après avoir enlevé un tapis dans une unité, <b>13 jours après le dernier cas</b> d'une épidémie de norovirus.</li>
<li><b>Groupe d'élèves</b> assistant à une pièce de théâtre dans un local où un <b>vomissement</b> avait eu lieu <b>la veille</b>.</li>
</ul>
<p>Une épidémie en restaurant a par ailleurs montré un <b>taux d'attaque corrélé à la distance</b> par rapport à une personne ayant vomi, <b>sans source alimentaire</b> identifiée.</p>
<div class="callout key"><b>Les quatre raisons du caractère épidémique</b>1. <b>Dose infectante faible</b>, avec un taux d'attaque de <b>90 %</b>. 2. <b>Résistance dans l'environnement</b>. 3. <b>Excrétion abondante</b> dans les selles. 4. <b>Modes de transmission multiples</b>.</div>
`;
    rs.series.push([
      { k: 'fausse', q: 'Concernant la classification des rotavirus :', src: 'Cours 4, diapositives 134 et 135',
        o: ['Le virion mesure environ 75 nm et appartient à la famille des Reoviridae.',
            'Les sérotypes sont définis par les protéines externes de capside VP7 (protéine G) et VP4 (protéine P).',
            'Les 7 groupes sont définis sur la base de la protéine interne de capside VP6.',
            'Les groupes A, B et C sont ceux rencontrés en clinique humaine.',
            'Les protéines NSP sont les protéines structurales de la capside externe.'],
        a: 4, exp: '<b>Faux</b> : <b>NSP</b> désigne les protéines <b>non structurales</b> (<i>non structural proteins</i>), par opposition aux protéines <b>VP</b> qui sont structurales. C\'est parmi elles que se trouve l\'entérotoxine <b>NSP4</b>. Les quatre autres propositions sont exactes.' },
      { k: 'fausse', q: 'Au sujet de la physiopathologie de l\'infection à rotavirus :', src: 'Cours 4, diapositive 138',
        o: ['Le virus se réplique dans l\'épithélium villeux de l\'intestin grêle.',
            'La dérégulation des entérocytes entraîne une diarrhée de malabsorption et osmotique.',
            'L\'entérotoxine virale NSP4 contribue à une diarrhée de type sécrétoire.',
            'L\'activation du système nerveux entérique participe au mécanisme sécrétoire.',
            'Le mécanisme est invasif, avec destruction de la muqueuse colique et glaires sanglantes.'],
        a: 4, exp: '<b>Faux</b> : le rotavirus n\'est pas un agent de syndrome <b>dysentérique</b>. Il se réplique dans l\'<b>intestin grêle</b> et associe deux mécanismes : une diarrhée de <b>malabsorption et osmotique</b> par dérégulation des entérocytes, et une diarrhée <b>sécrétoire</b> par l\'entérotoxine <b>NSP4</b> et l\'activation du système nerveux entérique.' },
      { k: 'vraie', q: 'Concernant l\'entérotoxine NSP4 du rotavirus :', src: 'Cours 4, diapositives 135 et 138',
        o: ['C\'est une protéine non structurale, responsable de la composante sécrétoire de la diarrhée.',
            'C\'est une protéine de la capside externe, qui définit les sérotypes P.',
            'Elle correspond à la protéine interne VP6, qui définit les 7 groupes.',
            'Elle agit en détruisant les entérocytes du côlon, provoquant une diarrhée sanglante.',
            'Elle est la cible principale des tests immunochromatographiques utilisés sur les selles.'],
        a: 0, exp: '<b>Vrai</b> : <b>NSP4</b> est une protéine <b>non structurale</b> à activité d\'<b>entérotoxine</b>, qui déclenche, avec l\'activation du système nerveux entérique, la composante <b>sécrétoire</b> de la diarrhée. Les sérotypes sont définis par <b>VP7</b> (G) et <b>VP4</b> (P), les groupes par <b>VP6</b> ; la réplication se fait dans l\'<b>intestin grêle</b>, pas dans le côlon.' },
      { k: 'fausse', q: 'Concernant la résistance du norovirus dans l\'environnement :', src: 'Cours 4, diapositive 120',
        o: ['Il survit jusqu\'à 6 mois dans des aliments conservés à −20 °C.',
            'Il survit jusqu\'à 7 jours dans des aliments conservés au réfrigérateur.',
            'Il persiste plus de 7 jours sur les fomites (surfaces, poignées).',
            'Il résiste aux acides et aux désinfectants classiques.',
            'Il est inactivé dès 37 °C, d\'où l\'absence de transmission alimentaire.'],
        a: 4, exp: '<b>Faux</b> : le norovirus résiste à la chaleur <b>jusqu\'à 60 °C</b>. Cette thermorésistance, associée à la résistance aux acides et aux désinfectants usuels, explique sa transmission par les aliments et la nécessité de recourir à l\'<b>eau de Javel</b>. Les quatre autres valeurs sont celles de la diapositive 120.' },
      { k: 'fausse', q: 'Au sujet de la transmission du norovirus par aérosols et du rôle des surfaces :', src: 'Cours 4, diapositives 121 à 126',
        o: ['La transmission est à la fois féco-orale et oro-orale, les vomissements étant aérosolisés.',
            'Un vomissement contamine une surface d\'environ 7,8 m<sup>2</sup>, avec des projections jusqu\'à 3 m.',
            'Des sujets pré-, post- et paucisymptomatiques peuvent transmettre le virus.',
            'Une épidémie a été décrite chez des poseurs de tapis intervenus 13 jours après le dernier cas d\'une épidémie.',
            'Le nettoyage manuel des surfaces souillées élimine la totalité de la contamination, sans risque pour l\'opérateur.'],
        a: 4, exp: '<b>Faux</b> : les expériences menées avec le mannequin « Vomiting Larry » montrent au contraire l\'existence de <b>zones manquées par le nettoyage manuel</b> et une <b>contamination de l\'opérateur</b> lui-même. Les quatre autres propositions sont exactes et illustrent pourquoi les surfaces jouent un rôle majeur : l\'épisode des poseurs de tapis, survenu <b>13 jours</b> après le dernier cas, en est la démonstration la plus frappante.' }
    ]);
  }
})();
