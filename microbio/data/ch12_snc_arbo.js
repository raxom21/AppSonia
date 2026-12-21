MB.add({
  id: 'snc', n: 12, group: 'Virus d\'intérêt médical', title: 'SNC (polio, entérovirus, rage), fièvres hémorragiques et arboviroses', stars: 3,
  exam: '≈ 12 questions ou propositions sur 74 (« pas transmis par un arthropode » dans 4 sessions)', src: 'Cours 5, diapositives 2 à 65',
  synth: `
<h2>1. Poliovirus (Picornaviridae, Enterovirus)</h2>
<div class="flow">
<div class="st"><b>Entrée</b>féco-orale, réplication dans les tissus lymphoïdes digestifs</div>
<div class="st"><b>Barrière franchie</b>virémie, manifestations générales</div>
<div class="st red"><b>SNC</b>destruction des <b>motoneurones</b> : paralysie flasque</div>
</div>
<ul>
<li><b>Strictement humain</b> (aucun réservoir animal) : rhinopharynx puis excrétion fécale plusieurs semaines ; transmission manuportée, parfois eau ou aliments.</li>
<li>Surtout enfants &lt; 5 ans : 90-95 % asymptomatique, ≈ 10 % pseudo-grippe, <b>≈ 0,5 % paralysie irréversible</b> (85 % type 1), 5-10 % de décès par atteinte respiratoire (poumons d'acier). Syndrome post-polio 30-40 ans plus tard.</li>
<li>Poliovirus sauvage : types 2 (2015) et 3 (2019) éradiqués ; <b>type 1</b> persiste au <b>Pakistan et en Afghanistan</b>.</li>
<li><b>Vaccination obligatoire en Belgique depuis 1967</b> (certificat à la commune) ; uniquement le vaccin <b>injectable inactivé</b> en Belgique. Le vaccin oral vivant (Sabin) protège l'intestin mais peut redevenir paralysant (virus dérivés : 463 cas en 2024 contre 99 sauvages).</li></ul>
<div class="callout trap"><b>Piège (2023)</b>« Un important réservoir animal explique les difficultés de la lutte contre la polio » : faux, le poliovirus est strictement humain (c'est ce qui rend l'éradication possible).</div>
<p><b>Entérovirus non poliomyélitiques</b> (Coxsackie, Echovirus) : quadruple tropisme intestinal, nerveux, méningé et musculaire ; <b>80-90 % des méningites virales aiguës</b> (lymphocytaires, bénignes) ; Coxsackie A : herpangine, syndrome mains-pieds-bouche ; Echovirus 11 : sepsis néonatal avec hépatite fulminante (2022-2023). Diagnostic par PCR.</p>

<h2>2. Rage (Rhabdoviridae, Lyssavirus)</h2>
<ul>
<li>Rage urbaine (chiens : 98 % des décès), sylvatique, des chiroptères. Transmission par la <b>salive</b> : morsure, griffure, <b>léchage d'une muqueuse ou d'une peau lésée</b> (jamais à travers la peau saine) ; exceptionnellement inhalation (grottes) ; interhumaine par <b>greffe</b> (cornée, rein, pancréas). L'animal est contagieux 5-7 j avant ses signes.</li>
<li>Le virus migre par voie nerveuse. Forme furieuse (hydrophobie, aérophobie) ou paralytique (30 %). <b>Une fois les symptômes déclarés, l'issue est toujours fatale.</b></li>
<li>Après exposition : lavage abondant à l'eau et au savon puis antiseptique ; évaluation du risque ; <b>immunoglobulines antirabiques + vaccin post-exposition</b>, le plus tôt possible, avant les symptômes.</li>
<li><b>Vaccination préventive</b> (voyageurs, vétérinaires, spéléologues, laborantins) : protection non complète ; en cas d'exposition, <b>2 injections de rappel</b> suffisent et <b>dispensent des immunoglobulines</b>, mais pas du traitement post-exposition.</li></ul>
<details class="case"><summary>Un randonneur vacciné préventivement contre la rage est mordu par un chien errant au Maroc. Que faire ?</summary>
<div class="ans">Lavage immédiat eau et savon puis antiseptique ; consultation rapide. Le vaccin préventif ne dispense <b>pas</b> du traitement post-exposition : <b>2 nouvelles injections</b> de vaccin, mais <b>pas d'immunoglobulines</b>. Non vacciné, il aurait reçu immunoglobulines et schéma vaccinal complet.</div></details>

<h2>3. Arboviroses et fièvres hémorragiques : définitions</h2>
<div class="grid2">
<div class="box"><h4>Arbovirose</h4>Virose transmise par un <b>arthropode</b> (moustique, tique, phlébotome). Syndrome fébrile et algique, parfois hémorragie, hépatite, encéphalite.</div>
<div class="box"><h4>Fièvre hémorragique virale (OMS)</h4>Maladie grave, parfois hémorragique : Arenaviridae (Lassa, Junin, Machupo), Bunyavirales (Crimée-Congo, Vallée du Rift, <b>Hantaan</b>), Filoviridae (<b>Ebola</b>, Marburg), Flaviviridae (fièvre jaune, <b>dengue</b>, Omsk, Kyasanur).</div>
</div>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Virus</th><th>Vecteur</th><th>Hôte, réservoir</th><th>Tableau</th></tr>
<tr><td>Dengue (4 sérotypes)</td><td><b>Aedes</b> aegypti, albopictus (jour)</td><td>Homme</td><td>Fièvre, douleurs rétro-orbitaires ; dengue sévère (fuite plasmatique)</td></tr>
<tr><td>Fièvre jaune</td><td>Aedes (urbaine), Haemagogus</td><td>Primates</td><td>Hépatonéphrite hémorragique (20-50 % de décès)</td></tr>
<tr><td>Zika</td><td>Aedes aegypti</td><td>Primates, homme</td><td>Microcéphalie fœtale, Guillain-Barré</td></tr>
<tr><td>Chikungunya (Togaviridae, Alphavirus)</td><td>Aedes</td><td>Homme, primates</td><td>Fièvre, <b>arthralgies persistantes</b></td></tr>
<tr><td>West Nile</td><td><b>Culex</b></td><td><b>Oiseaux</b></td><td>80 % asymptomatique ; méningo-encéphalite ≈ 3 % (âgés)</td></tr>
<tr><td>Encéphalite japonaise</td><td>Culex</td><td>Porcs, échassiers</td><td>Encéphalite (1/250), létalité 30 %, vaccin</td></tr>
<tr><td>Encéphalite à tiques</td><td>Tique</td><td>Rongeurs</td><td>Encéphalite (Europe)</td></tr>
<tr style="background:var(--accent-soft)"><td><b>Ebola, Marburg</b></td><td><b>Aucun : contact direct</b></td><td>Chauves-souris</td><td>Fièvre hémorragique</td></tr>
<tr style="background:var(--accent-soft)"><td>Hantaan</td><td>Aucun : excreta de rongeurs</td><td>Rongeurs</td><td>Fièvre hémorragique avec syndrome rénal</td></tr>
<tr style="background:var(--accent-soft)"><td>Lassa (Arenaviridae)</td><td>Aucun : rongeurs (Mastomys)</td><td>Rongeurs</td><td>Fièvre hémorragique</td></tr>
</table></div>
<div class="callout key"><b>La question qui tombe presque chaque année</b>« Laquelle n'est pas transmise par un arthropode ? » Réponse : <b>Ebola</b> (2022, 2023, 2024). La peste (puce), Lyme (tique), dengue, Zika, chikungunya, fièvre jaune, encéphalite japonaise (moustiques) sont bien vectorielles. Et Sapovirus n'est pas une fièvre hémorragique (2022).</div>

<h2>4. Dengue</h2>
<ul><li>Flaviviridae (Orthoflavivirus), ARN enveloppé ; <b>4 sérotypes</b> : immunité à vie contre le sérotype rencontré, <b>seulement temporaire</b> contre les 3 autres ; endémique dans &gt; 100 pays.</li>
<li>Aedes aegypti et <b>moustique tigre</b> (A. albopictus : très adaptable, pneus et marchandises ; présent dans le sud de l'Europe, cas autochtones en France). Pas de transmission interhumaine directe.</li>
<li>Dengue sévère : perméabilité vasculaire, fuite plasmatique, hémorragies, défaillances ; létalité &lt; 1 % traitée, 20 % non traitée. Pas de traitement spécifique.</li>
<li>Vaccins vivants tétravalents : Dengvaxia (seulement si dengue antérieure ; leçon des Philippines 2017), <b>Qdenga</b> (Belgique : voyageurs ayant déjà eu la dengue, séjours longs ou fréquents). Pas de recommandation générale pour tous les voyageurs. Lutte par <b>Wolbachia</b>.</li></ul>
<div class="callout trap"><b>Pièges (2021)</b>« Protection croisée persistante contre les 4 sérotypes » : faux. « Le moustique tigre ou Aedes <b>aegypti</b> » : le moustique tigre est <b>A. albopictus</b>. « La fièvre de Lassa transmise par Aedes, soignée par antiviral, sans vaccin » : faux (rongeurs).</div>

<h2>5. Ebola (Filoviridae)</h2>
<ul><li>Filaments de 800-1400 nm ; 6 espèces d'Orthoebolavirus (Zaïre, Soudan, Bundibugyo, Taï Forest, Reston, Bombali) et Marburg. Réservoir : <b>chauves-souris</b> frugivores.</li>
<li>Transmission par <b>contact avec le sang et les fluides corporels</b> d'un malade ou d'un défunt ; le patient n'est contagieux <b>qu'à partir des symptômes</b> (incubation 2-21 j non infectieuse). Persistance dans le sperme des survivants (résurgences, Kivu 2018-2020).</li>
<li>Fièvre brutale, fatigue, myalgies, puis vomissements, diarrhée, rash, atteintes rénale et hépatique, hémorragies ; réplication dans les monocytes, tempête cytokinique, choc ; mortalité très élevée. Diagnostic en laboratoire de niveau 4.</li></ul>
`,
  series: [
    [
      { k: 'une', q: 'Laquelle des infections suivantes n\'est pas transmise par un vecteur arthropode ?', annale: 'Examen 2022 (2e session), Q14', src: 'Cours 1 (peste), cours 2 (Lyme), cours 5',
        o: ['Maladie de Lyme', 'Peste', 'Dengue', 'Zika', 'Ebola'],
        a: 4, exp: '<b>Ebola</b> se transmet par contact direct avec le sang et les fluides corporels. Lyme (tique), peste (puce), dengue et Zika (moustique Aedes) sont vectorielles.' },
      { k: 'une', q: 'Parmi les agents suivants, lequel n\'est pas responsable de fièvre hémorragique ?', annale: 'Examen 2022, Q4', src: 'Cours 5, diapositive 29 ; cours 4, diapositive 115',
        o: ['Virus Hantaan', 'Zaïre Ebolavirus', 'Virus de la dengue', 'Virus Junin', 'Sapovirus'],
        a: 4, exp: 'Le <b>Sapovirus</b> (Caliciviridae, comme le norovirus) cause des gastro-entérites. Hantaan (Hantaviridae), Ebola (Filoviridae), dengue (Flaviviridae) et Junin (Arenaviridae) figurent dans la définition OMS des fièvres hémorragiques.' },
      { k: 'vraie', q: 'Au sujet des arboviroses et fièvres hémorragiques :', annale: 'Examen 2021, Q11 (corrigé officiel)', src: 'Cours 5, diapositives 33 à 62',
        o: ['Les patients malades d\'Ebola ne sont contagieux qu\'à partir du moment où ils présentent des symptômes. La contagion s\'effectue par contact avec le sang et les fluides corporels.', 'La vaccination contre la dengue est recommandée aux personnes voyageant en zones endémiques comme l\'Amérique latine ou l\'Asie du Sud-Est.', 'Il existe 4 sérotypes du virus de la dengue. En cas d\'infection par l\'un d\'eux, une protection croisée et persistante est conférée contre l\'ensemble des 4 sérotypes.', 'Le moustique tigre ou Aedes aegypti a de grandes facultés d\'adaptation, ce qui explique, en plus du réchauffement climatique, l\'apparition de certaines arboviroses dans le sud de l\'Europe.', 'La fièvre de Lassa, causée par un Arenaviridae transmis par Aedes aegypti, peut être soignée par traitement antiviral. Il n\'existe par contre pas de prévention vaccinale à l\'heure actuelle.'],
        a: 0, exp: '<b>Vrai</b>. Le vaccin dengue n\'est pas recommandé à tous (Qdenga : voyageurs ayant déjà eu la dengue) ; l\'immunité croisée n\'est que temporaire ; le moustique tigre est <b>A. albopictus</b> ; Lassa est transmise par des <b>rongeurs</b>.' },
      { k: 'fausse', q: 'De nombreux agents microbiens sont impliqués dans des infections du système nerveux central (SNC). À ce sujet :', annale: 'Examen 2022 (2e session), Q2', src: 'Cours 1, 2 et 5',
        o: ['Les méningocoques sont des bactéries qui peuvent provoquer des méningites ou des septicémies pouvant être mortelles ou laisser des séquelles importantes. Une fièvre élevée, une raideur de nuque, des taches rouges ou violacées (pétéchies) et un état de choc non expliqué sont les signes évoquant une infection invasive à méningocoque.', 'La poliomyélite est une maladie très contagieuse provoquée par le poliovirus. Il envahit le système nerveux et peut entraîner des paralysies irréversibles. Cette maladie peut être prévenue grâce à des vaccins efficaces. Un programme mondial visant à éradiquer la maladie par la vaccination a été lancé sous le contrôle de l\'OMS.', 'En cas de morsure par un animal potentiellement enragé, un traitement doit être mis en route le plus rapidement possible, avant l\'apparition des premiers symptômes qui signent une évolution inexorablement fatale.', 'La neurosyphilis est une manifestation tertiaire de l\'infection par Borrelia burgdorferi, un spirochète capable d\'infecter presque tous les organes ou tissus de l\'organisme, causant des complications neurologiques sévères.', 'Le virus West Nile appartient à la famille des Flaviviridae. Les oiseaux jouent le rôle de réservoir du virus et la transmission se fait via la piqûre de moustiques du genre Culex. Si 80 % des personnes infectées restent asymptomatiques ou peu symptomatiques, le virus West Nile peut être à l\'origine d\'atteintes neurologiques sévères (méningites, encéphalites et méningo-encéphalites).'],
        a: 3, exp: '<b>Faux</b> : la neurosyphilis est due à <b>Treponema pallidum</b>. Borrelia burgdorferi cause la neuroborréliose (maladie de Lyme).' },
      { k: 'fausse', q: 'Infections du système nerveux central :', annale: 'Examen juin 2023, Q8', src: 'Cours 1, 2, 3 et 5',
        o: ['Le botulisme alimentaire survient lorsque C. botulinum produit sa toxine dans un aliment ; paralysie flasque descendante, risque d\'insuffisance respiratoire ; début : fatigue, faiblesse, vertiges ; puis troubles visuels, xérostomie, dysphagie, dysarthrie.', 'La plupart des cas humains de rage proviennent de morsure, griffure ou léchage d\'une peau lésée par un animal infecté ; transmission exceptionnelle par inhalation, ou interhumaine lors d\'une greffe (cornée, rein). Une fois les symptômes présents, la maladie est incurable.', 'L\'encéphalite herpétique due à HSV-1 a une létalité élevée et nécessite une prise en charge urgente.', 'Les infections invasives à méningocoque : méningite (fièvre, céphalées intenses, nausées ou vomissements, raideur de nuque, pétéchies) et/ou septicémie menaçant le pronostic vital ; Neisseria meningitidis est un diplocoque à Gram négatif.', 'La présence d\'un important réservoir animal explique les difficultés dans la lutte contre la poliomyélite ; malgré la vaccination universelle, une dizaine de pays comptent encore des cas en 2023.'],
        a: 4, exp: '<b>Faux</b> : le poliovirus est <b>strictement humain</b>. Les difficultés viennent des zones de conflit, de la couverture vaccinale insuffisante et des virus dérivés du vaccin oral.' }
    ],
    [
      { k: 'une', q: 'Qu\'est-ce qui n\'est pas une arbovirose ?', annale: 'Souvenirs d\'examen janvier 2024 ; examen juin 2023, Q5', src: 'Cours 5',
        o: ['Fièvre jaune', 'Dengue', 'Ebola', 'Zika', 'Chikungunya'],
        a: 2, exp: '<b>Ebola</b> n\'a pas de vecteur arthropode. La même question est tombée en 2022, 2023 et 2024 avec des listes différentes (chikungunya, encéphalite japonaise, peste…).' },
      { k: 'fausse', q: 'Rage :', src: 'Cours 5, diapositives 20 à 26 ; souvenirs janvier 2024',
        o: ['La transmission se fait principalement par la salive d\'animaux infectés.', 'Le virus ne traverse pas la peau saine, mais bien les muqueuses.', 'Des transmissions interhumaines ont été décrites lors de greffes de cornée ou de rein.', 'En cas de lésion chez un non-vacciné : immunoglobulines et première dose de vaccin.', 'Une fois les symptômes apparus, un antiviral guérit la majorité des patients.'],
        a: 4, exp: '<b>Faux</b> : la rage déclarée est <b>toujours mortelle</b> ; tout repose sur le traitement post-exposition précoce.' },
      { k: 'fausse', q: 'Maladies à prévention vaccinale :', annale: 'Inspiré de l\'examen juin 2023, Q2c', src: 'Cours 5, diapositive 25',
        o: ['La vaccination préventive contre la rage ne confère pas de protection complète.', 'En cas d\'exposition, elle permet une réponse rapide après 2 nouvelles injections.', 'Elle ne dispense pas d\'un traitement post-exposition.', 'Elle évite le recours aux immunoglobulines antirabiques.', 'Elle est recommandée à toute la population belge dès 2 mois.'],
        a: 4, exp: '<b>Faux</b> : elle est réservée aux personnes exposées (voyageurs en zone d\'endémie, laborantins, vétérinaires, forestiers, spéléologues…).' },
      { k: 'vraie', q: 'Poliomyélite :', src: 'Cours 5, diapositives 6 à 14',
        o: ['La forme paralytique concerne environ 50 % des infections.', 'La vaccination est obligatoire en Belgique (vaccin injectable).', 'Le poliovirus sauvage de type 1 est éradiqué depuis 2019.', 'Le vaccin oral vivant ne peut jamais redevenir pathogène.', 'La transmission est essentiellement vectorielle, par moustique.'],
        a: 1, exp: '<b>Vrai</b>. La paralysie touche ≈ 0,5 % des infections ; le type <b>1</b> persiste (Pakistan, Afghanistan) ; le vaccin oral peut donner des virus dérivés paralysants ; la transmission est féco-orale et manuportée.' },
      { k: 'fausse', q: 'Dengue :', src: 'Cours 5, diapositives 37 à 42',
        o: ['Il existe 4 sérotypes du virus de la dengue.', 'Une infection confère une immunité à vie contre le sérotype rencontré.', 'Le virus est transmis par piqûre d\'Aedes pendant la journée.', 'Il n\'existe pas de traitement antiviral spécifique.', 'La transmission interhumaine directe est le mode principal.'],
        a: 4, exp: '<b>Faux</b> : pas de transmission de personne à personne ; l\'homme virémique sert de réservoir pour contaminer d\'autres moustiques.' }
    ],
    [
      { k: 'une', q: 'Quel vecteur transmet le virus West Nile, dont le réservoir est constitué par les oiseaux ?', src: 'Cours 5, diapositives 33 à 35 et 45',
        o: ['Aedes aegypti', 'Culex', 'Ixodes ricinus', 'Phlébotome', 'Pou de corps'],
        a: 1, exp: 'West Nile et encéphalite japonaise sont transmis par les <b>Culex</b>, moustiques qui préfèrent piquer les oiseaux. Aedes transmet dengue, Zika, chikungunya, fièvre jaune urbaine.' },
      { k: 'fausse', q: 'Ebola :', src: 'Cours 5, diapositives 56 à 63',
        o: ['C\'est un Filoviridae, comme le virus Marburg.', 'L\'incubation est de 2 à 21 jours, période non infectieuse.', 'Le virus peut persister dans le sperme des survivants.', 'Le diagnostic se fait en laboratoire de niveau 4.', 'Le patient est contagieux dès l\'incubation, avant tout symptôme.'],
        a: 4, exp: '<b>Faux</b> : l\'incubation (2 à 21 jours) est <b>non infectieuse</b> ; le patient n\'est contagieux qu\'à partir des symptômes (corrigé officiel 2021), par contact avec le sang et les fluides corporels.' },
      { k: 'fausse', q: 'Entérovirus non poliomyélitiques :', src: 'Cours 5, diapositives 15 et 16',
        o: ['Ils comprennent les Echovirus et Coxsackie.', 'Ils causent 80 à 90 % des méningites aiguës virales.', 'Coxsackie A cause herpangine et syndrome mains-pieds-bouche.', 'L\'Echovirus 11 a causé des formes néonatales sévères en Europe en 2022-2023.', 'Leur tropisme se limite au tube digestif et aux méninges.'],
        a: 4, exp: '<b>Faux</b> : le cours décrit un <b>quadruple tropisme</b> : intestinal, nerveux, méningé et <b>musculaire</b> (sans oublier les atteintes respiratoires et cutanéo-muqueuses).' },
      { k: 'vraie', q: 'Fièvre jaune :', src: 'Cours 5, diapositives 33 et 43 ; annale 2022 (2e session) Q12e',
        o: ['Elle est transmise par les moustiques Culex, actifs surtout la nuit.', 'Une phase secondaire d\'hépatonéphrite hémorragique touche ≈ 15 % des patients.', 'Son incubation est longue, de 2 à 3 semaines après la piqûre infectante.', 'Les oiseaux migrateurs en sont l\'hôte principal, comme pour le West Nile.', 'La phase aiguë dure environ 3 semaines avant la rémission.'],
        a: 1, exp: '<b>Vrai</b>. Vecteurs : <b>Aedes</b> (urbaine) et Haemagogus (sylvatique) ; hôte principal : les <b>primates</b> ; incubation de <b>3 à 6 jours</b> ; phase aiguë bénigne avec rémission en <b>3 jours</b>. Vaccin recommandé, parfois exigé à l\'entrée du pays.' },
      { k: 'fausse', q: 'Zika :', src: 'Cours 5, diapositives 47 à 49 ; annales 2022 Q11 et 2023 Q14',
        o: ['C\'est un Flavivirus.', 'Il est transmis par Aedes.', 'L\'infection de la femme enceinte peut provoquer une microcéphalie.', 'Il est associé au syndrome de Guillain-Barré.', 'Il est transmis par Culex, qui pique surtout les oiseaux.'],
        a: 4, exp: '<b>Faux</b> : Zika est transmis par <b>Aedes aegypti</b>. Culex transmet West Nile et l\'encéphalite japonaise.' }
    ],
    [
      { k: 'vraie', q: 'Physiopathologie de la poliomyélite :', src: 'Cours 5, diapositive 8',
        o: ['Le virus gagne le SNC et y détruit les motoneurones.', 'Environ 10 % des infections aboutissent à une paralysie irréversible.', 'Le type 3 est responsable d\'environ 85 % des formes paralytiques.', 'Le syndrome post-polio survient dans les 2 ans suivant la paralysie.', 'La majorité des infections (≈ 90 %) donnent un syndrome pseudo-grippal.'],
        a: 0, exp: '<b>Vrai</b>. Paralysie chez ≈ <b>0,5 %</b> ; <b>type 1</b> dans 85 % ; syndrome post-polio <b>30 à 40 ans</b> plus tard ; 90-95 % des infections sont <b>asymptomatiques</b> (pseudo-grippe ≈ 10 %).' },
      { k: 'fausse', q: 'Chikungunya :', src: 'Cours 5, diapositives 51 à 55',
        o: ['Il appartient aux Togaviridae (Alphavirus).', 'Il est transmis par Aedes aegypti et A. albopictus.', 'Les arthralgies peuvent persister.', 'Les formes asymptomatiques sont rares (3-25 %).', 'C\'est un Flaviviridae, comme la dengue.'],
        a: 4, exp: '<b>Faux</b> : le chikungunya est un <b>Togaviridae</b> (genre Alphavirus), transmis par Aedes. Dengue, Zika, fièvre jaune et West Nile sont des Flaviviridae.' },
      { k: 'une', q: 'Un patient de 70 ans revenant de Camargue en août présente fièvre, céphalées, confusion et raideur de nuque. Quel arbovirus évoquer en Europe ?', src: 'Cours 5, diapositives 33 et 45',
        o: ['Virus West Nile', 'Virus Ebola', 'Virus de Lassa', 'Virus Junin', 'Virus Hantaan'],
        a: 0, exp: '<b>West Nile</b> : présent en Europe, Culex, oiseaux ; méningite ou encéphalite chez ≈ 3 % des symptomatiques, surtout après 50 ans ou chez l\'immunodéprimé.' },
      { k: 'fausse', q: 'Traitement après une exposition au risque rabique :', src: 'Cours 5, diapositive 24',
        o: ['Lavage abondant à l\'eau et au savon puis antiseptique.', 'Le risque dépend de l\'animal (chauve-souris), du siège (face, cou, extrémités) et de la nature du contact.', 'Le traitement spécifique associe immunoglobulines et vaccin post-exposition.', 'Il doit débuter le plus tôt possible.', 'Un simple léchage d\'une peau saine par un chien suspect impose immunoglobulines et vaccin.'],
        a: 4, exp: '<b>Faux</b> : le virus ne traverse <b>pas la peau saine</b> ; le risque concerne la morsure, la griffure ou le léchage d\'une <b>muqueuse ou d\'une peau lésée</b>.' },
      { k: 'fausse', q: 'Encéphalite japonaise :', src: 'Cours 5, diapositive 46',
        o: ['Elle est transmise par Culex.', 'Les porcs et les échassiers sont les hôtes.', 'Les formes sévères concernent environ 1 cas sur 250.', 'Un vaccin est disponible.', 'Sa létalité reste inférieure à 1 %.'],
        a: 4, exp: '<b>Faux</b> : la létalité atteint <b>30 %</b> des cas symptomatiques, avec 20 à 30 % de séquelles neurologiques.' }
    ]
  ]
});
