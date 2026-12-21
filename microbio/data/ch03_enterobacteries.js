MB.add({
  id: 'entero', n: 3, group: 'Bactéries d\'intérêt médical', title: 'Entérobactéries et Vibrio', stars: 3,
  exam: '≈ 12 questions ou propositions sur 74 (E. coli, choléra, Salmonella, gastro-entérites)', src: 'Cours 1, diapositives 99 à 154 ; cours 2, diapositives 1 à 10',
  synth: `
<h2>1. Orientation des bacilles à Gram négatif</h2>
<ul class="tree">
<li><span class="node test">Bacille à Gram négatif</span>
<ul>
<li><span class="node test">Oxydase −, fermente le glucose, AAF, non sporulé</span> → <span class="node end">Entérobactéries</span> <span class="muted">(E. coli, Klebsiella, Proteus, Salmonella, Shigella, Yersinia…)</span></li>
<li><span class="node test">Oxydase +, fermentant, incurvé</span> → <span class="node end">Vibrio</span> <span class="muted">(et Aeromonas)</span></li>
<li><span class="node test">Oxydase +, non fermentant, aérobie strict</span> → <span class="node end">Pseudomonas</span> <span class="muted">(chapitre 4)</span></li>
<li><span class="node test">Exigeant (facteurs X et V, CO<sub>2</sub>)</span> → <span class="node">Haemophilus, Pasteurella, HACEK</span> <span class="muted">(chapitre 4)</span></li>
</ul></li></ul>
<p>Le test de l'<b>oxydase</b> repose sur la cytochrome oxydase : elle oxyde le cytochrome c qui oxyde à son tour le réactif (tétraméthyl-p-phénylènediamine), incolore réduit et <b>violet oxydé</b>. Les entérobactéries forment la collection la plus large (≈ 50 genres) : ubiquitaires (sol, eau, végétaux, flore intestinale), pathogènes stricts, opportunistes ou commensaux. Identification par galerie API 20E.</p>

<h2>2. Diarrhée : deux mécanismes à reconnaître</h2>
<div class="grid2">
<div class="box"><h4>Syndrome cholériforme (toxinique)</h4><ul><li>Toxine qui fait sécréter l'eau et les électrolytes, <b>sans invasion</b></li><li>Diarrhée aqueuse profuse, pas de fièvre importante, pas de sang</li><li>Exemples : <b>V. cholerae</b>, <b>ETEC</b> (diarrhée du voyageur)</li></ul></div>
<div class="box"><h4>Syndrome dysentérique (invasif)</h4><ul><li>Invasion de la muqueuse colique</li><li>Fièvre, crampes, ténesme, <b>glaires, pus et sang</b></li><li>Exemples : <b>Campylobacter, Salmonella, Shigella, Yersinia, EIEC, EHEC</b></li></ul></div>
</div>
<div class="callout trap"><b>Piège (2022)</b>« La toxine cholérique… diarrhée en eau de riz. On parle de syndrome <b>dysentérique</b> » : faux, c'est le <b>syndrome cholériforme</b>.</div>

<h2>3. Escherichia coli</h2>
<p>Entérobactérie la plus abondante du tube digestif, <b>commensale</b>, mais capable d'acquérir des facteurs de pathogénicité (phages, plasmides). Repères chiffrés : responsable d'<b>environ la moitié des bactériémies à entérobactéries</b> (devant K. pneumoniae et Enterobacter) et de <b>80 % des infections urinaires communautaires</b>.</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Pathovar</th><th>Mécanisme</th><th>Tableau</th></tr>
<tr><td><b>ETEC</b> entérotoxinogène</td><td>Entérotoxines (thermolabile, thermostable)</td><td><b>Cholériforme</b> ; cause majeure de <b>diarrhée du voyageur</b> et des enfants des pays à faible revenu</td></tr>
<tr><td><b>EPEC</b> entéropathogène</td><td>Attachement-effacement des microvillosités</td><td>Diarrhée du nourrisson</td></tr>
<tr><td><b>EHEC</b> entérohémorragique (O157:H7…)</td><td><b>Shiga-toxine</b></td><td>Diarrhée <b>sanglante</b> dans les pays industrialisés ; complication : <b>SHU</b></td></tr>
<tr><td><b>EAEC</b> entéroaggrégant</td><td>Adhérence en briques, toxine plasmidique</td><td>Diarrhée persistante</td></tr>
<tr><td><b>EIEC</b> entéroinvasif</td><td>Invasion de la muqueuse (comme Shigella)</td><td>Dysentérique</td></tr>
</table></div>
<div class="callout key"><b>Syndrome hémolytique et urémique (SHU)</b>Complication grave, le plus souvent d'une infection à E. coli producteur de Shiga-toxine : <b>anémie hémolytique + thrombopénie + insuffisance rénale aiguë</b>. Surtout chez l'enfant.</div>
<h3>Infections extra-digestives</h3>
<ul>
<li><b>Infections urinaires</b> : origine intestinale → urètre → vessie → rein ; adhésines (pili de type 1) et hémolysines.</li>
<li><b>Méningites néonatales</b> : cause majeure avec le streptocoque B avant 1 mois ; antigène capsulaire <b>K1</b> (≈ 75 % des souches).</li>
<li><b>Septicémies</b> d'origine urinaire ou digestive ; mortalité élevée si immunodépression ou origine abdominale ou neurologique.</li></ul>
<div class="callout trap"><b>Pièges des annales</b>Le MALDI-TOF ne distingue pas E. coli de <b>Shigella</b> (génétiquement, Shigella est un E. coli). Les « souches muqueuses formant des biofilms chez les mucoviscidosiques » décrivent <b>P. aeruginosa</b>, pas E. coli (2021). L'épidémie des « œufs en chocolat » (2022) était à <b>Salmonella</b>, pas à E. coli.</div>

<h2>4. Klebsiella, Proteus et opportunistes</h2>
<div class="grid3">
<div class="box"><h4>Klebsiella pneumoniae, oxytoca</h4>Colonies muqueuses. Pneumonies lobaires communautaires ou nosocomiales nécrosantes (cavités), plaies, infections urinaires. <i>K. granulomatis</i> : donovanose ; <i>K. ozaenae</i> : rhinite.</div>
<div class="box"><h4>Proteus mirabilis</h4>Lactose −, TDA +, <b>H<sub>2</sub>S +</b> (précipité noir), <b>uréase +</b> très active (indole − ; P. vulgaris indole +). Uréase → NH<sub>3</sub> → pH urinaire ↑ → cristaux de <b>struvite</b> et apatite → <b>lithiases</b>.</div>
<div class="box"><h4>Enterobacter, Citrobacter, Morganella, Serratia</h4>Rares chez l'immunocompétent ; infections <b>nosocomiales</b> chez nouveau-nés et immunodéprimés ; profils de résistance difficiles.</div>
</div>

<h2>5. Salmonella</h2>
<p>Taxinomie : 3 espèces, &gt; 2500 sérovars ; <i>S. enterica</i> subsp. <i>enterica</i> = 99 % des infections humaines. Nomenclature simplifiée : <i>Salmonella</i> Typhi, Enteritidis (le sérovar n'est pas une espèce).</p>
<div class="grid2">
<div class="box"><h4>Salmonelloses (non Typhi)</h4><ul><li>Réservoir <b>animal</b> : œufs, produits laitiers, poulet</li><li>Incubation courte (6 à 72 h)</li><li>Asymptomatique, gastro-entérite, bactériémie, infection extra-intestinale</li><li>Facteurs : gastrectomie, MICI, antibiotiques, déficit immunitaire, vésicule biliaire</li></ul></div>
<div class="box"><h4>Fièvres typhoïde et paratyphoïde</h4><ul><li><b>S. Typhi, S. Paratyphi</b> : réservoir <b>strictement humain</b>, féco-oral</li><li>Incubation longue (10 à 14 j), fièvre croissante, tropisme sanguin</li><li>Bactériémie → colonisation de la <b>vésicule biliaire</b> → réinfection de l'intestin</li><li>10 % de mortalité sans antibiotique ; <b>2 à 5 % de porteurs chroniques</b></li></ul></div>
</div>
<div class="callout trap"><b>Piège (2021)</b>Dans « lequel n'est pas un agent de zoonose ? », la réponse est <b>S. Typhi</b> (strictement humain).</div>

<h2>6. Shigella</h2>
<p>4 espèces : <i>S. dysenteriae</i> (formes les plus sévères), <i>S. flexneri</i> (pays en développement), <i>S. sonnei</i> (pays industrialisés), <i>S. boydii</i>. Réservoir <b>strictement humain</b>, transmission féco-orale, <b>dose infectante très faible</b>. Diarrhée aqueuse initiale (entérotoxine) puis dysenterie (invasion colique, Shiga-toxine) : crampes, ténesme, pus et sang.</p>

<h2>7. Yersinia</h2>
<div class="grid2">
<div class="box"><h4>Y. pestis : la peste</h4><ul><li>Rat et sa puce (<i>Xenopsylla cheopis</i>) : <b>vecteur arthropode</b></li><li><b>Bubonique</b> : inoculation dermique, bubon, sepsis, 70 % de mortalité sans traitement</li><li><b>Pulmonaire</b> : interhumaine par gouttelettes (&lt; 2 m), très contagieuse, 100 % de mortalité sans traitement rapide</li><li>Aujourd'hui traitée par antibiotiques ; Madagascar = 75 % des cas mondiaux (épidémie urbaine 2017, 80 % pulmonaires)</li></ul></div>
<div class="box"><h4>Y. enterocolitica, pseudotuberculosis</h4><ul><li>Aliments ou eau contaminés, saison froide</li><li>Pousse à <b>4 °C</b> (transfusions : choc endotoxique)</li><li>Incubation ≈ 10 j ; atteinte de l'iléon terminal qui <b>mime une appendicite</b></li><li>Sérogroupes O3 et O9</li></ul></div>
</div>

<h2>8. Vibrio et Aeromonas</h2>
<p>Vibrio : &gt; 100 espèces, milieu <b>marin</b> (halophiles), bacilles à Gram négatif <b>incurvés</b>, AAF, <b>oxydase +</b>, gélose TCBS.</p>
<figure class="fig"><svg viewBox="0 0 760 210" role="img" aria-label="Mécanisme de la toxine cholérique">
<rect x="10" y="20" width="740" height="40" rx="8" class="f-soft"/><text x="24" y="45" class="s-nav" font-size="15">Lumière intestinale : V. cholerae O1 ou O139 sécrète la toxine cholérique</text>
<rect x="10" y="80" width="740" height="60" rx="8" class="f-surf k-line" stroke-width="1.5"/>
<circle cx="90" cy="80" r="12" class="s-acc"/><text x="110" y="76" class="s-ink" font-size="14">1. Fixation au ganglioside GM1</text>
<text x="110" y="120" class="s-ink" font-size="14">2. Activation de l'adénylate cyclase</text>
<text x="370" y="120" class="s-ink" font-size="14">3. AMPc intracellulaire ↑</text>
<text x="560" y="120" class="s-ink" font-size="14">4. Sécrétion de NaCl</text>
<path d="M650 140 v40" class="k-acc" stroke-width="3"/><path d="M642 150 l8 -12 l8 12" class="k-acc" stroke-width="3" fill="none"/>
<text x="745" y="200" text-anchor="end" class="s-acc" font-size="14">5. Eau par osmose vers la lumière : diarrhée « eau de riz »</text>
<text x="24" y="170" class="s-mut" font-size="13">Entérocyte (pas d'invasion : syndrome cholériforme)</text>
</svg><figcaption>Toxine cholérique : dimérique, thermolabile, produite par les sérogroupes O1 et O139 (sur ≈ 200).</figcaption></figure>
<ul>
<li><b>Traitement</b> : compenser les pertes d'eau et d'électrolytes (voie orale ou IV) ; amélioration en quelques heures, guérison sans séquelle en quelques jours.</li>
<li>Épidémies lors de catastrophes, guerres, famines (pas d'eau potable ni de sanitaires) ; pas d'épidémie là où l'hygiène élémentaire est respectée.</li>
<li><b>V. parahaemolyticus</b> : fruits de mer (croisière, taux d'attaque 29 %).</li>
<li><b>V. vulnificus</b> : 90 % des décès à Vibrio aux USA ; plaie exposée à l'eau de mer ou ingestion (huîtres) : gastro-entérite, <b>infection nécrosante de plaie</b>, <b>septicémie</b>.</li>
<li><b>Aeromonas</b> : 30 espèces ; diarrhée, infection de plaie, infection opportuniste.</li></ul>
<details class="case"><summary>Un homme cirrhotique se baigne en mer avec une plaie à la jambe ; 24 h plus tard, nécrose extensive et choc. Quel germe ?</summary>
<div class="ans"><b>Vibrio vulnificus</b>, halophile très virulent : infection nécrosante de plaie et septicémie, surtout chez les patients fragiles (cirrhose). Mortalité élevée.</div></details>
`,
  series: [
    [
      { k: 'fausse', q: 'Au sujet d\'Escherichia coli :', annale: 'Examen 2021, Q14 (corrigé officiel)', src: 'Cours 1, diapositives 107 à 119',
        o: ['Les infections par E. coli entérohémorragiques sont une cause importante de diarrhée sanglante dans les pays industrialisés, pouvant se compliquer d\'un syndrome hémolyse-urémie.', 'La spectrométrie de masse MALDI-TOF ne permet pas de distinguer E. coli des souches du genre Shigella.', 'E. coli est responsable d\'environ 80 % des infections communautaires du tractus urinaire.', 'Avec S. agalactiae, E. coli est une cause majeure de méningite chez les nouveau-nés de moins de 1 mois.', 'Certaines souches muqueuses sont impliquées dans la formation de biofilms, souvent à l\'origine d\'infections difficiles à traiter chez les patients atteints de mucoviscidose.'],
        a: 4, exp: '<b>Faux</b> : les souches <b>muqueuses</b> productrices de biofilm chez le mucoviscidosique sont celles de <b>Pseudomonas aeruginosa</b>. Les quatre autres propositions sont exactes (EHEC et SHU, MALDI-TOF, 80 % des infections urinaires, méningite néonatale avec le streptocoque B).' },
      { k: 'fausse', q: 'À propos d\'E. coli :', annale: 'Examen 2022, Q14', src: 'Cours 1, diapositives 108 à 119 et 138',
        o: ['Les E. coli uropathogènes, responsables d\'environ 80 % des infections urinaires, ont la particularité de pouvoir adhérer aux parois des voies urinaires grâce à des pili de type 1.', 'Le syndrome hémolytique et urémique (SHU) est une complication grave d\'une infection le plus souvent causée par E. coli. Ses principales caractéristiques sont une anémie, une thrombopénie et une insuffisance rénale aiguë.', 'En mars dernier (2022), une importante épidémie de gastro-entérites à E. coli s\'est déclarée en Europe, liée à la consommation d\'œufs en chocolat.', 'E. coli constitue, avec S. agalactiae, une cause majeure de méningite chez les nouveau-nés. Les souches possédant l\'antigène capsulaire K1 semblent majoritairement impliquées.', 'E. coli est responsable de près de la moitié des bactériémies à entérobactéries, avant K. pneumoniae et Enterobacter.'],
        a: 2, exp: '<b>Faux</b> : l\'épidémie liée aux œufs en chocolat (printemps 2022) était due à <b>Salmonella</b> Typhimurium ; elle est présentée au cours dans la partie Salmonella. Le reste est exact.' },
      { k: 'fausse', q: 'Au sujet des vibrios :', annale: 'Examen 2022 (2e session), Q10', src: 'Cours 2, diapositives 2 à 9',
        o: ['Les bactéries du genre Vibrio appartiennent à la famille des Vibrionaceae. Ce sont de petits bacilles à Gram négatif incurvés. Elles sont communes dans les habitats aquatiques salés en raison de leur caractère halophile.', 'La contamination de l\'homme par V. vulnificus peut se faire par l\'intermédiaire d\'une plaie ouverte lors de la baignade dans des eaux infectées ou par ingestion d\'eau ou d\'huîtres. Cette bactérie très virulente peut causer 3 types d\'infections : gastro-entérite, infection nécrosante de plaies, septicémie invasive. Ces infections peuvent s\'avérer mortelles.', 'La toxine cholérique est le facteur pathogène de la maladie du choléra. Elle engendre une sécrétion importante de chlorure de sodium et, par osmose, d\'eau en direction de la lumière intestinale, avec pour conséquence une diarrhée aqueuse profuse dite « en eau de riz ». On parle de syndrome dysentérique.', 'Le traitement du choléra consiste essentiellement à compenser les pertes digestives d\'eau et d\'électrolytes. La réhydratation est assurée par voie orale ou IV, selon le degré de déshydratation. L\'amélioration est perceptible au bout de quelques heures et la guérison, sans séquelle, est obtenue en quelques jours.', 'En principe, les épidémies de choléra ne se développent pas dans les milieux où les règles élémentaires d\'hygiène sont respectées (hygiène personnelle, alimentaire et des sanitaires). Elles surviennent lors de catastrophes naturelles, séismes, inondations, de famines ou de guerre (pas d\'accès à l\'eau potable, absence de toilettes correctes).'],
        a: 2, exp: '<b>Faux</b> : le choléra est l\'exemple type du syndrome <b>cholériforme</b> (toxinique, sans invasion). Le syndrome dysentérique (sang, glaires, fièvre) correspond aux germes invasifs : Shigella, Salmonella, Campylobacter, EIEC, EHEC.' },
      { k: 'fausse', q: 'Divers agents bactériens et viraux sont responsables de gastro-entérites. À ce sujet :', annale: 'Examen 2022, Q3', src: 'Cours 2 (C. difficile, Campylobacter, Vibrio) ; cours 4 (rotavirus, norovirus)',
        o: ['La colite pseudomembraneuse est une inflammation très sévère du côlon causée par une infection à C. difficile, dans un contexte de prise d\'antibiotiques récente.', 'De manière générale, on pense que la principale voie de transmission des campylobactérioses est alimentaire et passe par la consommation de viande et de produits dérivés de la viande insuffisamment cuits, particulièrement la volaille.', 'La vaccination contre le rotavirus, qui permet d\'éviter environ 4000 hospitalisations par an, est recommandée dès l\'âge de 2 mois.', 'Les norovirus sont des virus à ARN appartenant aux Caliciviridae. Leur nom a été choisi en raison de la description de ce virus à Norwalk. En Europe, les infections à norovirus sont saisonnières (pic estival). Ils sont responsables d\'épidémies de gastro-entérites, notamment en milieu hospitalier.', 'La toxine cholérique est le facteur de pathogénicité de la maladie du choléra. Elle est produite par les sérogroupes O1 et O139. L\'exotoxine se fixe au ganglioside GM1, récepteur glycolipidique de la membrane des entérocytes, et provoque l\'excrétion anormale d\'ions sodium et la fuite hydrique.'],
        a: 3, exp: '<b>Faux</b> : le norovirus a un pic <b>hivernal</b> (octobre à mars dans l\'hémisphère Nord ; « winter vomiting disease »), favorisé par le froid et le faible ensoleillement. Des épidémies ponctuelles restent possibles en été.' },
      { k: 'une', q: 'Diarrhée aqueuse profuse sans fièvre ni sang chez un voyageur revenant du Mexique. Quel pathovar d\'E. coli est le plus probable ?', src: 'Cours 1, diapositives 112 et 118 ; annale 2021 Q12',
        o: ['EHEC', 'EIEC', 'ETEC', 'E. coli K1', 'E. coli uropathogène'],
        a: 2, exp: 'Les <b>ETEC</b> (entérotoxinogènes) sont la cause majeure de <b>diarrhée du voyageur</b>, avec un syndrome <b>cholériforme</b> (aqueux, non invasif). EHEC et EIEC donnent des diarrhées sanglantes ou dysentériques.' }
    ],
    [
      { k: 'fausse', q: 'Salmonella Typhi et fièvre typhoïde :', src: 'Cours 1, diapositives 132 à 137',
        o: ['Le réservoir est strictement humain.', 'L\'incubation (10 à 14 jours) est plus longue que celle des salmonelloses non typhiques (6 à 72 h).', 'La vésicule biliaire peut devenir un réservoir chez les porteurs sains.', 'Environ 2 à 5 % des individus restent porteurs chroniques.', 'C\'est une zoonose transmise surtout par les œufs et le poulet.'],
        a: 4, exp: '<b>Faux</b> : œufs, produits laitiers et poulet sont les réservoirs des salmonelles <b>non typhiques</b>. S. Typhi et Paratyphi sont <b>strictement humains</b> (transmission féco-orale) : ce n\'est pas une zoonose.' },
      { k: 'une', q: 'Parmi les organismes suivants, lequel n\'est pas un agent de zoonose ?', annale: 'Examen 2021, Q9 (corrigé officiel)', src: 'Cours 1 et 2 ; cours 5 (rage)',
        o: ['Mycobacterium marinum', 'Campylobacter jejuni', 'Bartonella henselae', 'Salmonella Typhi', 'Lyssavirus'],
        a: 3, exp: '<b>S. Typhi</b> a un réservoir strictement humain. M. marinum (poissons, granulome des aquariums), Campylobacter (volailles), B. henselae (chat) et le lyssavirus de la rage (chien, chauve-souris) sont des agents de zoonoses.' },
      { k: 'fausse', q: 'Au sujet de Proteus mirabilis :', src: 'Cours 1, diapositives 123 à 127',
        o: ['Il ne fermente pas le lactose.', 'Il produit du H<sub>2</sub>S, révélé par un précipité noir de sulfure métallique.', 'Son uréase très active alcalinise l\'urine.', 'L\'augmentation du pH urinaire favorise les cristaux de struvite et les lithiases.', 'Il est indole positif, ce qui le distingue de P. vulgaris, indole négatif.'],
        a: 4, exp: '<b>Faux</b> : c\'est l\'inverse. <b>P. mirabilis est indole négatif</b>, <b>P. vulgaris indole positif</b>. Les autres caractères (lactose −, TDA +, H<sub>2</sub>S +, uréase +, struvite) sont exacts.' },
      { k: 'fausse', q: 'Shigellose et salmonellose :', src: 'Cours 1, diapositives 143 à 146',
        o: ['Shigella a un réservoir strictement humain.', 'La dose infectante de Shigella est très faible, d\'où une transmission rapide.', 'S. sonnei prédomine dans les pays industrialisés.', 'L\'analyse ADN rapproche Shigella d\'E. coli.', 'Les shigelloses sont plus fréquentes que les salmonelloses dans nos régions.'],
        a: 4, exp: '<b>Faux</b> : le tableau comparatif du cours donne une fréquence « + » pour Shigella et « ++++ » pour Salmonella. Les autres affirmations sont exactes.' },
      { k: 'vraie', q: 'À propos de la peste :', src: 'Cours 1, diapositives 148 à 151 ; annales 2022 (2e session) Q14 et 2023 Q5',
        o: ['La forme bubonique se transmet surtout d\'homme à homme par gouttelettes.', 'La forme pulmonaire est peu contagieuse et rarement mortelle.', 'Y. pestis est transmise par la puce du rat (vecteur arthropode).', 'La peste n\'est plus traitable par antibiotiques en raison des résistances.', 'L\'essentiel des cas mondiaux actuels est rapporté en Europe.'],
        a: 2, exp: '<b>Vrai</b> : la puce (Xenopsylla cheopis) est un arthropode ; la peste figure donc parmi les infections à vecteur, contrairement à Ebola. La forme <b>pulmonaire</b> est la forme interhumaine très contagieuse ; la peste se traite aisément par antibiotiques ; Madagascar concentre ≈ 75 % des cas.' }
    ],
    [
      { k: 'fausse', q: 'Infections extra-digestives à E. coli :', src: 'Cours 1, diapositive 119',
        o: ['Les infections urinaires suivent un trajet intestin, urètre, vessie, rein.', 'Adhésines et hémolysines sont des facteurs des souches uropathogènes.', 'L\'antigène capsulaire K1 est retrouvé dans environ 75 % des souches de méningite néonatale.', 'La mortalité des septicémies est plus élevée si l\'origine est abdominale ou neurologique.', 'E. coli n\'est jamais en cause dans les septicémies d\'origine urinaire.'],
        a: 4, exp: '<b>Faux</b> : les septicémies à E. coli sont justement d\'origine <b>urinaire</b> ou digestive. Les quatre autres phrases sont reprises de la diapositive 119.' },
      { k: 'fausse', q: 'Vibrio cholerae :', src: 'Cours 2, diapositives 3 et 4 ; annale 2021 Q12',
        o: ['C\'est un bacille à Gram négatif aéro-anaérobie facultatif, oxydase positive, incurvé.', 'On compte environ 200 sérogroupes selon l\'antigène O.', 'Les sérogroupes O1 et O139, toxinogènes, sont les plus souvent en cause dans les épidémies.', 'La toxine active l\'adénylate cyclase des entérocytes et augmente l\'AMPc intracellulaire.', 'La toxine est thermostable et provoque une invasion de la muqueuse colique.'],
        a: 4, exp: '<b>Faux</b> : la toxine cholérique est <b>thermolabile</b> et agit <b>sans invasion</b> (syndrome cholériforme). Elle se fixe au GM1 et active l\'adénylate cyclase.' },
      { k: 'une', q: 'Un adolescent présente fièvre et douleurs de la fosse iliaque droite évoquant une appendicite, 10 jours après avoir consommé du porc mal cuit en hiver. Quel germe évoquer ?', src: 'Cours 1, diapositive 153',
        o: ['Yersinia enterocolitica', 'Vibrio parahaemolyticus', 'Shigella sonnei', 'Klebsiella oxytoca', 'Proteus mirabilis'],
        a: 0, exp: '<b>Y. enterocolitica</b> : aliments ou eau contaminés, saison froide, incubation ≈ 10 jours, atteinte de l\'<b>iléon terminal</b> qui mime une appendicite (adénite mésentérique). Elle pousse à 4 °C.' },
      { k: 'fausse', q: 'Klebsiella :', src: 'Cours 1, diapositives 120 et 121',
        o: ['K. pneumoniae cause des pneumonies lobaires communautaires ou nosocomiales.', 'Les pneumonies à Klebsiella peuvent détruire les alvéoles et former des cavités.', 'Elle peut causer des infections urinaires, de plaies et des bactériémies.', 'K. granulomatis est l\'agent de la donovanose (granulome inguinal).', 'K. pneumoniae est oxydase positive, contrairement aux autres entérobactéries.'],
        a: 4, exp: '<b>Faux</b> : comme toutes les entérobactéries, Klebsiella est <b>oxydase négative</b> (bacille à Gram négatif AAF fermentant le glucose). L\'oxydase positive oriente vers Vibrio, Aeromonas ou Pseudomonas.' },
      { k: 'vraie', q: 'Concernant les syndromes diarrhéiques :', src: 'Cours 1, diapositive 118',
        o: ['EIEC donne, comme ETEC, un syndrome cholériforme.', 'V. cholerae et ETEC sont des exemples de syndrome cholériforme.', 'Campylobacter donne un syndrome cholériforme, ce qui le distingue de Salmonella.', 'EHEC agit par invasion sans toxine, d\'où l\'absence de SHU.', 'Yersinia enterocolitica donne une diarrhée cholériforme sans atteinte iléale.'],
        a: 1, exp: '<b>Vrai</b> : V. cholerae et ETEC agissent par toxine sans invasion. Campylobacter, Salmonella, Shigella, Yersinia, EIEC et EHEC donnent un syndrome <b>dysentérique</b> (souvent fébrile, sang possible).' }
    ],
    [
      { k: 'fausse', q: 'Facteurs prédisposant aux infections à Salmonella :', src: 'Cours 1, diapositive 133',
        o: ['Altération de la barrière gastrique (gastrectomie)', 'Maladie inflammatoire de l\'intestin', 'Antibiothérapie modifiant le microbiome', 'Atteinte de la vésicule biliaire (biofilms)', 'Hyperacidité gastrique'],
        a: 4, exp: 'L\'acidité gastrique <b>protège</b> contre Salmonella ; c\'est son altération (gastrectomie, anti-acides) qui prédispose. Les autres facteurs sont ceux du cours, avec déficits immunitaires et tumeurs solides.' },
      { k: 'une', q: 'Un enfant de 4 ans présente une diarrhée sanglante puis, une semaine plus tard, une pâleur, des pétéchies et une oligurie. Quel diagnostic ?', src: 'Cours 1, diapositive 112 ; annale 2022 Q14',
        o: ['Choléra sévère avec déshydratation', 'Syndrome hémolytique et urémique', 'Fièvre typhoïde compliquée', 'Méningite à E. coli K1', 'Infection urinaire à Proteus'],
        a: 1, exp: 'Diarrhée sanglante puis triade <b>anémie hémolytique, thrombopénie, insuffisance rénale aiguë</b> : <b>SHU</b>, complication des E. coli producteurs de Shiga-toxine (EHEC, ex. O157:H7).' },
      { k: 'fausse', q: 'Vibrio parahaemolyticus, V. vulnificus et Aeromonas :', src: 'Cours 2, diapositives 6 à 10',
        o: ['V. parahaemolyticus est associé à la consommation de fruits de mer.', 'V. vulnificus cause environ 90 % des décès à Vibrio aux USA.', 'V. vulnificus peut s\'acquérir par exposition d\'une plaie à l\'eau de mer.', 'Aeromonas cause diarrhées, infections de plaies et infections opportunistes.', 'V. vulnificus est un germe d\'eau douce non halophile, peu virulent.'],
        a: 4, exp: '<b>Faux</b> : V. vulnificus est <b>halophile</b> (milieu marin, huîtres, crustacés) et <b>très virulent</b> (septicémies, nécroses de plaies).' },
      { k: 'fausse', q: 'Les entérobactéries :', src: 'Cours 1, diapositives 103 et 104',
        o: ['Sont des bacilles à Gram négatif aéro-anaérobies facultatifs.', 'Fermentent le glucose, avec ou sans production de gaz.', 'Sont oxydase négative, contrairement à Pseudomonas.', 'Ne forment pas de spores, quel que soit le genre.', 'Forment une dizaine de genres, homogènes sur le plan biochimique.'],
        a: 4, exp: '<b>Faux</b> : c\'est la collection <b>la plus large et la plus hétérogène</b> de BGN d\'intérêt clinique : ≈ 50 genres et des centaines d\'espèces, mobiles ou immobiles, commensales, opportunistes ou pathogènes strictes.' },
      { k: 'vraie', q: 'Traitement et prévention du choléra :', src: 'Cours 2 ; annale 2022 (2e session) Q10',
        o: ['Le traitement repose d\'abord sur l\'antibiothérapie, la réhydratation n\'étant nécessaire que dans les formes graves.', 'La réhydratation orale ou IV compense les pertes ; la guérison, sans séquelle, survient en quelques jours.', 'La toxine cholérique est produite par la totalité des quelque 200 sérogroupes de V. cholerae.', 'La toxine cholérique est thermostable et inhibe l\'adénylate cyclase des entérocytes, d\'où la diarrhée.', 'V. cholerae est un germe halophobe qui ne pousse pas en présence de NaCl, d\'où des milieux sans sel.'],
        a: 1, exp: '<b>Vrai</b>. La réhydratation est le traitement essentiel. Seuls les sérogroupes <b>O1 et O139</b> sont toxinogènes ; la toxine est <b>thermolabile</b> et <b>active</b> l\'adénylate cyclase (AMPc ↑) ; V. cholerae pousse de 14 à 40 °C en présence de NaCl (gélose TCBS).' }
    ]
  ]
});
