/* Compléments (audit de couverture) : chapitre « snc ». */
(function () {
  var sn = MB.get('snc');
  if (!sn) return;
  sn.synth += `
<h2>Compléments du cours</h2>
<h3>Les genres de Picornaviridae</h3>
<p>Le cours ouvre le chapitre par la classification de la famille : <b><i>Enterovirus</i></b> (les <i>Rhinovirus</i> y ont été <b>intégrés</b>), <b><i>Hepatovirus</i></b>, <b><i>Parechovirus</i></b>, <b><i>Cardiovirus</i></b>, <b><i>Cosavirus</i></b> et <b><i>Kobuvirus</i></b>. L'expression clinique d'une infection à entérovirus dépend de plusieurs facteurs : le <b>sérotype</b>, la <b>dose infectante</b>, le <b>tropisme</b>, la <b>porte d'entrée</b> et l'<b>hôte</b>.</p>
<h3>Poliovirus : épidémiologie des trois types sauvages</h3>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Type sauvage</th><th>Statut</th></tr>
<tr><td><b>WPV1</b></td><td><b>Circule encore</b></td></tr>
<tr><td><b>WPV2</b></td><td>Déclaré <b>éradiqué en 2015</b></td></tr>
<tr><td><b>WPV3</b></td><td>Déclaré <b>éradiqué en 2019</b></td></tr>
</table></div>
<ul>
<li><b>En 2025 à ce jour</b> : <b>40 cas de WPV1</b> rapportés, soit <b>9 en Afghanistan</b> et <b>31 au Pakistan</b>. À comparer aux <b>99 cas</b> de WPV1 rapportés sur l'ensemble de l'année <b>2024</b>.</li>
<li>Les pays concernés par la circulation du virus sauvage sont l'<b>Afghanistan</b> et le <b>Pakistan</b> ; le <b>Nigéria</b> figure sur la liste du cours comme pays désormais <b>sorti</b> de l'endémie.</li>
<li>La comparaison des cartes de <b>1988</b> et de <b>2023</b> montre le passage d'une diffusion quasi mondiale à deux foyers résiduels.</li>
</ul>
<div class="callout mnemo"><b>Deux comptages à ne pas mélanger</b>Les <b>virus sauvages</b> (WPV) ne circulent plus que dans deux pays. Les <b>virus dérivés des souches vaccinales</b> sont aujourd'hui bien plus nombreux : <b>463 cas en 2024</b>, contre <b>99</b> dus au virus sauvage la même année.</div>
<h3>Le poumon d'acier</h3>
<p>Les décès de la poliomyélite paralytique (<b>5 à 10 %</b> des formes paralytiques) surviennent par atteinte des <b>muscles respiratoires</b>. Le poumon d'acier est un <b>système à pression négative</b> : le patient est enfermé dans une chambre étanche dont on fait varier la pression autour du thorax.</p>
<div class="flow">
<div class="st"><b>Inspiration</b>P<sub>chambre</sub> <b>&lt;</b> P<sub>poumon</sub> : la dépression autour du thorax fait entrer l'air</div>
<div class="st"><b>Expiration</b>P<sub>chambre</sub> <b>&gt;</b> P<sub>poumon</sub> : la pression autour du thorax chasse l'air</div>
</div>
<div class="callout key"><b>À comprendre</b>Le poumon d'acier est l'<b>inverse</b> d'un respirateur moderne. Il ne pousse pas l'air dans les voies aériennes en <b>pression positive</b> : il reproduit la mécanique ventilatoire normale en agissant de l'<b>extérieur</b> sur la cage thoracique.</div>
<h3>Syndrome post-polio</h3>
<ul>
<li>Survient <b>30 à 40 ans après</b> l'épisode initial, chez <b>20 à 80 % des cas</b> selon les séries.</li>
<li>Il se traduit par une <b>détérioration des muscles initialement touchés</b>.</li>
<li>Le mécanisme avancé est une <b>perte de neurones dans les nerfs initialement affectés</b> : il ne s'agit donc <b>pas</b> d'une réinfection ni d'une réactivation virale.</li>
</ul>
`;
  sn.series.push([
    { k: 'fausse', q: 'Au sujet de l\'épidémiologie du poliovirus sauvage :', src: 'Cours 5, diapositive 6',
      o: ['Le WPV1 continue de circuler dans quelques pays.',
          'Le WPV2 a été déclaré éradiqué en 2015.',
          'Le WPV3 a été déclaré éradiqué en 2019.',
          'En 2025, les cas de WPV1 rapportés se répartissent entre l\'Afghanistan et le Pakistan.',
          'Les cas de WPV1 sont passés de 40 à 99 entre 2024 et 2025.'],
      a: 4, exp: '<b>Faux</b> : les chiffres sont inversés. Le cours indique <b>99 cas</b> de WPV1 sur l\'ensemble de <b>2024</b>, contre <b>40 cas</b> en <b>2025</b> à la date de la diapositive, soit <b>9 en Afghanistan</b> et <b>31 au Pakistan</b>. La tendance est donc à la <b>diminution</b> des cas dus au virus sauvage.' },
    { k: 'fausse', q: 'Concernant le poumon d\'acier :', src: 'Cours 5, diapositives 9 et 11',
      o: ['Il a été utilisé devant les atteintes des muscles respiratoires de la poliomyélite paralytique.',
          '5 à 10 % des formes paralytiques décèdent d\'une atteinte des muscles respiratoires.',
          'Il s\'agit d\'un système fonctionnant en pression négative.',
          'L\'inspiration survient lorsque la pression de la chambre devient inférieure à la pression pulmonaire.',
          'Il insuffle l\'air dans les voies aériennes par pression positive, comme un respirateur.'],
      a: 4, exp: '<b>Faux</b> : c\'est exactement l\'inverse. Le poumon d\'acier est un <b>système à pression négative</b> qui agit de l\'<b>extérieur</b> sur la cage thoracique : quand la pression de la chambre devient <b>inférieure</b> à la pression pulmonaire, l\'air entre (inspiration) ; quand elle devient <b>supérieure</b>, l\'air sort (expiration). Aucun air n\'est insufflé dans les voies aériennes.' },
    { k: 'vraie', q: 'Concernant le syndrome post-polio :', src: 'Cours 5, diapositive 12',
      o: ['Il survient 30 à 40 ans après l\'épisode initial et toucherait 20 à 80 % des cas.',
          'Il correspond à une réactivation du poliovirus resté latent dans les motoneurones.',
          'Il se manifeste par l\'atteinte de groupes musculaires jusque-là épargnés.',
          'Il survient dans les 5 années qui suivent l\'infection aiguë.',
          'Il est prévenu par une dose de rappel du vaccin inactivé.'],
      a: 0, exp: '<b>Vrai</b> : le cours situe le syndrome post-polio <b>30 à 40 ans</b> après l\'épisode initial, chez <b>20 à 80 % des cas</b>. Les autres propositions sont fausses : il ne s\'agit pas d\'une réactivation virale mais d\'une <b>perte de neurones dans les nerfs initialement affectés</b> ; il atteint les muscles <b>initialement touchés</b>, et non des groupes épargnés ; le délai n\'est pas de 5 ans ; et aucun rappel vaccinal ne le prévient, le vaccin protégeant contre l\'infection et non contre cette séquelle tardive.' },
    { k: 'fausse', q: 'Au sujet des Picornaviridae et des entérovirus :', src: 'Cours 5, diapositives 3 et 5',
      o: ['Les <i>Rhinovirus</i> ont été intégrés au genre <i>Enterovirus</i>.',
          'Les genres <i>Parechovirus</i>, <i>Cardiovirus</i>, <i>Cosavirus</i> et <i>Kobuvirus</i> appartiennent à cette famille.',
          'Le genre <i>Hepatovirus</i> est celui du virus de l\'hépatite A.',
          'L\'expression clinique dépend du sérotype, de la dose infectante, du tropisme, de la porte d\'entrée et de l\'hôte.',
          'Le poliovirus constitue un genre distinct des <i>Enterovirus</i> au sein de la famille.'],
      a: 4, exp: '<b>Faux</b> : le <b>poliovirus</b> est un <b><i>Enterovirus</i></b>, il ne forme pas un genre distinct. Les genres cités par la diapositive 3 sont <i>Enterovirus</i> (<i>Rhinovirus</i> inclus), <i>Hepatovirus</i>, <i>Parechovirus</i>, <i>Cardiovirus</i>, <i>Cosavirus</i> et <i>Kobuvirus</i>.' },
    { k: 'une', q: 'Un homme de 70 ans, paralysé d\'un membre inférieur depuis une poliomyélite contractée dans l\'enfance, constate depuis quelques mois un affaiblissement progressif de ce même membre. Quelle est l\'explication retenue par le cours ?', src: 'Cours 5, diapositive 12',
      o: ['Un syndrome post-polio, par perte de neurones dans les nerfs initialement affectés.',
          'Une réinfection par un poliovirus sauvage de type 1.',
          'Une poliomyélite due à un virus dérivé d\'une souche vaccinale.',
          'Une réactivation du virus latent dans les ganglions nerveux, comme pour le virus varicelle-zona.',
          'Une complication tardive de la vaccination par voie orale.'],
      a: 0, exp: 'Il s\'agit du <b>syndrome post-polio</b> : <b>30 à 40 ans</b> après l\'épisode initial, chez <b>20 à 80 % des cas</b>, on observe une <b>détérioration des muscles initialement touchés</b>, par <b>perte de neurones dans les nerfs initialement affectés</b>. Le poliovirus n\'établit <b>pas de latence</b> : il n\'y a donc ni réactivation sur le modèle du VZV, ni réinfection en cause ici.' }
  ]);
})();
