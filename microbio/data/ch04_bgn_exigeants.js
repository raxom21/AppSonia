MB.add({
  id: 'bgnex', n: 4, group: 'Bactéries d\'intérêt médical', title: 'Pseudomonas, BGN exigeants, capnophiles et microaérophiles', stars: 2,
  exam: '≈ 10 questions ou propositions sur 74 (H. pylori, Haemophilus, morsures, P. aeruginosa)', src: 'Cours 2, diapositives 11 à 48',
  synth: `
<h2>1. Bacilles à Gram négatif non fermentants</h2>
<p>Pathogènes <b>opportunistes</b> de l'hôpital, des immunodéprimés et des traumatisés. Quatre genres : <b>Pseudomonas</b> (P. aeruginosa), <b>Acinetobacter</b>, <b>Stenotrophomonas</b>, <b>Burkholderia</b>.</p>
<div class="grid2">
<div class="box"><h4>P. aeruginosa : la bactérie</h4><ul>
<li>BGN <b>aérobie strict</b>, non fermentant, <b>oxydase +</b></li>
<li>Pousse de 4 à 42 °C avec peu de nutriments</li>
<li>Pigments (pyocyanine, pyoverdine), odeur caractéristique, reflet métallique</li>
<li>Réservoir <b>ubiquitaire hydrique</b> : sols, eaux ; à l'hôpital, lavabos, siphons, douches, fleurs, endoscopes, nébuliseurs, dialyse, solutions désinfectantes</li>
<li>Pas de portage sauf chez l'hospitalisé ou l'immunodéprimé</li></ul></div>
<div class="box"><h4>P. aeruginosa : la clinique</h4><ul>
<li><b>Respiratoire</b> : mucoviscidose (souches <b>muqueuses</b>, <b>biofilm</b> : éradication quasi impossible), ventilation, neutropénie</li>
<li><b>Cutanée</b> : brûlures → sepsis ; folliculite (jacuzzi, épilation)</li>
<li><b>Urinaire</b> : sonde à demeure, antibiotiques larges</li>
<li><b>Otite externe maligne</b> (âgé, diabétique)</li>
<li><b>Ulcère ou abcès cornéen</b> : lentilles de contact, traumatisme</li>
<li><b>Bactériémie</b> grave ; <b>ecthyma gangréneux</b> (ulcération nécrotique) chez le neutropénique</li></ul></div>
</div>

<h2>2. Gardnerella et vaginose bactérienne</h2>
<p><i>G. vaginalis</i> est commensale du vagin ; sa prolifération, souvent avec <i>Mobiluncus</i>, au détriment des <b>lactobacilles</b>, réalise la <b>vaginose bactérienne</b>. Diagnostic de référence : <b>examen microscopique après coloration de Gram</b> (clue cells), quantifié par le <b>score de Nugent</b>.</p>
<figure class="fig"><svg viewBox="0 0 760 120" role="img" aria-label="Score de Nugent">
<rect x="20" y="40" width="210" height="34" rx="6" class="f-oksoft"/><rect x="230" y="40" width="210" height="34" rx="6" class="f-warnsoft"/><rect x="440" y="40" width="300" height="34" rx="6" class="f-accsoft"/>
<text x="34" y="62" class="s-ok" font-size="15">0 à 3 : flore normale</text><text x="244" y="62" class="s-warn" font-size="15">4 à 6 : intermédiaire</text><text x="454" y="62" class="s-acc" font-size="15">7 à 10 : vaginose</text>
<text x="20" y="28" class="s-mut" font-size="13">Lactobacilles nombreux</text><text x="440" y="28" class="s-mut" font-size="13">Gardnerella et Mobiluncus ↑, lactobacilles ↓</text>
<text x="20" y="104" class="s-ink" font-size="13">Le score augmente quand les lactobacilles diminuent et que Gardnerella et Mobiluncus augmentent.</text>
</svg></figure>
<div class="callout trap"><b>Piège (2024)</b>« Score de Nugent : <b>baisse</b> de Gardnerella et Mobiluncus et <b>hausse</b> de Lactobacillus » est faux : c'est l'inverse.</div>

<h2>3. Haemophilus</h2>
<ul>
<li>Coccobacilles à Gram négatif, <b>auxotrophes</b> : exigent les facteurs <b>X (hémine) et V (NAD)</b>, gélose <b>chocolat</b>.</li>
<li>6 types capsulaires (a à f) ; les souches <b>non capsulées</b> (non typables) colonisent les voies respiratoires supérieures.</li>
<li><b>Infections invasives</b> : méningite, épiglottite, pneumonie, cellulite, bactériémie, arthrite septique. <b>Non invasives</b> : otite, sinusite, exacerbation de BPCO, conjonctivite.</li>
<li>Facteurs favorisants : surinfection de virose, obstruction des sécrétions, escalator mucociliaire altéré, immunodépression.</li>
<li><b>Vaccination Hib</b> (Belgique, années 1990) : chute drastique des infections invasives à type b ; aujourd'hui la majorité des infections invasives sont dues à des souches <b>non typables</b>.</li>
<li><i>H. parainfluenzae</i> et <i>H. parahaemolyticus</i> : commensaux, parfois opportunistes. <i>H. ducreyi</i> : chancre mou, <b>rare</b> en Europe.</li></ul>
<div class="callout trap"><b>Pièges</b>« H. ducreyi est une cause <b>fréquente</b> d'IST » : faux (2021). « Depuis le vaccin, plus de sérotype a que b car le vaccin est inefficace contre a » : faux, ce sont les souches <b>non typables</b> qui dominent (2024).</div>

<h2>4. Germes des morsures et du groupe HACEK</h2>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Germe</th><th>Réservoir</th><th>Clinique</th></tr>
<tr><td><b>Pasteurella multocida, P. canis</b></td><td>Oropharynx des animaux sains (chat surtout pour multocida, <b>chien</b> pour canis)</td><td>Morsure, griffure, léchage d'une plaie : cellulite locale rapide, septicémie chez l'immunodéprimé ; capsule d'acide hyaluronique</td></tr>
<tr><td><b>Capnocytophaga canimorsus</b></td><td>Gueule du chien et du chat</td><td>Capnophile ; peu virulent chez le sujet sain, <b>états septiques graves</b> chez l'immunodéprimé (asplénique, alcoolique)</td></tr>
<tr><td><b>Eikenella corrodens</b></td><td>Oropharynx <b>humain</b></td><td>Morsure <b>humaine</b> (« coup de poing »), traumatisme buccal, endocardite ; colonies qui « creusent » la gélose, odeur d'eau de Javel</td></tr>
<tr><td><b>Aggregatibacter</b></td><td>Bouche</td><td>Endocardite sur valve lésée, croissance lente</td></tr>
</table></div>
<div class="callout mnemo"><b>HACEK</b><b>H</b>aemophilus (par)aphrophilus, <b>A</b>ggregatibacter actinomycetemcomitans, <b>C</b>ardiobacterium hominis, <b>E</b>ikenella corrodens, <b>K</b>ingella kingae. Bactéries de l'<b>oropharynx</b>, à croissance lente, causes d'<b>endocardites</b> à hémocultures longtemps négatives. Kingella kingae : ostéomyélites et arthrites de l'enfant (le « K » n'est pas Klebsiella).</div>
<details class="case"><summary>Plaie de morsure infectée au poignet. Quels germes attendre, et lequel n'a rien à faire là ?</summary>
<div class="ans">Pasteurella multocida ou canis, Capnocytophaga canimorsus (morsure animale), Eikenella corrodens (morsure humaine), anaérobies associés. <b>Helicobacter pylori</b> (estomac) n'a rien à faire dans une morsure : c'était la réponse de l'annale 2022.</div></details>

<h2>5. Campylobacter (microaérophile)</h2>
<ul>
<li>Bacilles incurvés « en virgule » ou « en vol d'oiseau », microaérophiles, 37 à 42 °C, milieux sélectifs. <i>C. jejuni</i> et <i>C. coli</i>.</li>
<li><b>1<sup>re</sup> cause de diarrhée bactérienne en Europe</b> (137 107 cas confirmés dans l'UE en 2022, 43,1/100 000) ; syndrome <b>dysentérique</b> souvent spontanément résolutif.</li>
<li>Réservoir : la plupart des animaux à sang chaud ; source majeure : <b>volaille insuffisamment cuite</b>.</li>
<li>Données sous-estimées dans les pays à bas revenus (jusqu'à 50 % chez les moins de 5 ans et les VIH+).</li></ul>

<h2>6. Helicobacter pylori</h2>
<div class="flow">
<div class="st"><b>Mobilité</b>flagelles polaires : nage dans le mucus gastrique</div>
<div class="st"><b>Uréase puissante</b>NH<sub>3</sub> alcalinise le micro-environnement : survie à l'acidité</div>
<div class="st"><b>Colonisation</b>muqueuse gastrique exclusivement</div>
<div class="st red"><b>Évolution</b>gastrite chronique, ulcère, rarement cancer (≈ 1 %) ou lymphome</div>
</div>
<ul>
<li>Bacille à <b>Gram négatif</b>, <b>microaérophile</b>, culture difficile (milieu sélectif, 30 à 37 °C).</li>
<li>Transmission <b>féco-orale</b> : 70 à 90 % de colonisation avant 10 ans dans les pays en développement, <b>&lt; 40 %</b> dans les pays industrialisés.</li></ul>
<div class="callout trap"><b>Pièges (2022, 2023)</b>« 85 % des infections évoluent vers un cancer gastrique » : faux (≈ <b>1 %</b>). « Bacille à Gram <b>positif</b> » : faux.</div>
`,
  series: [
    [
      { k: 'fausse', q: 'À propos de H. pylori :', annale: 'Examen 2022, Q1', src: 'Cours 2, diapositives 46 à 48',
        o: ['H. pylori est une bactérie microaérophile, flagellée et de culture difficile.', 'Cette bactérie produit une uréase puissante qui lui permet d\'alcaliniser le milieu environnant et donc de survivre à l\'acidité stomacale.', 'Environ 85 % des infections à H. pylori vont évoluer vers un cancer gastrique.', 'La bactérie est transmise par voie féco-orale, ce qui explique une colonisation plus importante de la population des pays en cours d\'industrialisation (70 % contre &lt; 40 % dans les pays industrialisés).', 'La mobilité conférée à cette bactérie par ses flagelles lui permet d\'évoluer dans le mucus présent au niveau de la muqueuse gastrique.'],
        a: 2, exp: '<b>Faux</b> : environ <b>1 %</b> des personnes infectées développeront un cancer gastrique (formulation corrigée vraie dans l\'annale 2023). La grande majorité des porteurs restent asymptomatiques ou font une gastrite chronique ; le cancer est une évolution rare.' },
      { k: 'fausse', q: 'Au sujet des Haemophilus :', annale: 'Examen 2021, Q5 (corrigé officiel)', src: 'Cours 2, diapositives 27 à 33',
        o: ['H. influenzae est responsable d\'infections invasives (méningites, septicémies) et non invasives (otites, sinusites et conjonctivites, entre autres).', 'L\'introduction d\'une vaccination a fait diminuer de manière drastique le nombre d\'infections invasives causées par Haemophilus influenzae de type b.', 'La croissance d\'H. influenzae nécessite un milieu enrichi en facteurs de croissance V et X, il s\'agit en effet d\'un germe auxotrophe.', 'H. parainfluenzae et H. parahaemolyticus sont des bactéries commensales des voies respiratoires supérieures, parfois impliquées dans des infections opportunistes.', 'H. ducreyi est une cause fréquente d\'infection sexuellement transmissible (chancre).'],
        a: 4, exp: '<b>Faux</b> : H. ducreyi (chancre mou) est une IST <b>rare</b> dans nos régions. Les quatre autres propositions sont le corrigé officiel.' },
      { k: 'une', q: 'Un patient se présente aux urgences pour une plaie de morsure infectée au poignet gauche. Quel germe ne s\'attend-on pas à retrouver en culture ?', annale: 'Examen 2022 (2e session), Q8', src: 'Cours 2, diapositives 34 à 40',
        o: ['Eikenella corrodens', 'Helicobacter pylori', 'Pasteurella multocida', 'Pasteurella canis', 'Capnocytophaga canimorsus'],
        a: 1, exp: '<b>H. pylori</b> colonise exclusivement la muqueuse gastrique. Les quatre autres sont des commensaux buccaux humains (Eikenella) ou animaux (Pasteurella, Capnocytophaga) typiques des morsures.' },
      { k: 'une', q: 'Les germes suivants font partie de la flore commensale des voies respiratoires supérieures de l\'humain, sauf un :', annale: 'Examen 2022 (2e session), Q7', src: 'Cours 1 et 2',
        o: ['Streptococcus pneumoniae', 'Haemophilus influenzae', 'Streptocoques viridans', 'Bartonella henselae', 'Staphylococcus aureus'],
        a: 3, exp: '<b>Bartonella henselae</b> est un agent de zoonose (chat, puces) responsable de la maladie des griffes du chat ; il ne fait pas partie de la flore respiratoire humaine. Les autres colonisent normalement le nasopharynx.' },
      { k: 'fausse', q: 'Au sujet de Pseudomonas aeruginosa :', src: 'Cours 2, diapositives 13 à 18',
        o: ['C\'est un bacille à Gram négatif aérobie strict, non fermentant, oxydase positive.', 'Il pousse entre 4 et 42 °C avec peu de nutriments, d\'où sa persistance.', 'L\'hôpital lui offre des réservoirs humides (lavabos, siphons, endoscopes, nébuliseurs).', 'Il est commensal du tube digestif de la majorité des personnes en bonne santé.', 'Il peut causer un ecthyma gangréneux chez le patient neutropénique bactériémique.'],
        a: 3, exp: '<b>Faux</b> : il n\'y a <b>pas de portage</b> chez le sujet sain ; le portage concerne l\'hospitalisé ou l\'immunodéprimé. C\'est un opportuniste type.' }
    ],
    [
      { k: 'fausse', q: 'Vaginose bactérienne :', src: 'Cours 2, diapositives 23 à 25 ; souvenirs d\'examen janvier 2024',
        o: ['G. vaginalis est une bactérie commensale du vagin, à Gram variable.', 'La vaginose correspond à un déséquilibre de la flore vaginale.', 'Mobiluncus, bacille incurvé, est souvent associé à Gardnerella.', 'Un score de Nugent de 7 à 10 signe une vaginose bactérienne.', 'Le score de Nugent augmente avec les lactobacilles et baisse avec Gardnerella.'],
        a: 4, exp: '<b>Faux</b> : c\'est l\'inverse. Le score augmente avec la <b>diminution des lactobacilles</b> et l\'<b>augmentation</b> de Gardnerella et Mobiluncus. 0 à 3 : flore normale ; 4 à 6 : intermédiaire ; 7 à 10 : vaginose.' },
      { k: 'vraie', q: 'Concernant les bactéries à Gram négatif exigeantes :', annale: 'Souvenirs d\'examen janvier 2024 (reconstruit)', src: 'Cours 2, diapositives 35 à 38',
        o: ['Les bactéries du groupe HACEK colonisent l\'oropharynx et peuvent causer des endocardites.', 'Dans le groupe HACEK, Klebsiella kingae cause ostéomyélites et arthrites chez l\'enfant de 6 mois à 3 ans.', 'Pasteurella canis est une bactérie commensale de la gueule des chats.', 'Eikenella corrodens isolée d\'un frottis de plaie signe une morsure animale.', 'Depuis la vaccination, on observe plus de sérotype a que b car le vaccin est inefficace contre a.'],
        a: 0, exp: '<b>Vrai</b> : HACEK = commensaux de l\'oropharynx, endocardites à croissance lente. Le K est <b>Kingella</b> kingae (pas Klebsiella) ; P. canis vient du <b>chien</b> ; Eikenella est un commensal <b>humain</b> (morsure humaine) ; après le vaccin Hib, ce sont les souches <b>non typables</b> qui dominent.' },
      { k: 'fausse', q: 'Campylobacter :', src: 'Cours 2, diapositives 41 à 45 ; annale 2023 Q14',
        o: ['C\'est la première cause de diarrhée bactérienne en Europe.', 'Il est microaérophile et prend une forme en virgule ou en vol d\'oiseau.', 'La viande de volaille insuffisamment cuite est une source majeure de contamination.', 'Il donne habituellement un syndrome dysentérique, souvent spontanément résolutif.', 'Salmonella cause plus de diarrhées bactériennes que Campylobacter en Europe.'],
        a: 4, exp: '<b>Faux</b> : <b>Campylobacter</b> est la première cause de diarrhée bactérienne en Europe, devant Salmonella.' },
      { k: 'une', q: 'Un patient asplénique est mordu par son chien et développe en 48 h un choc septique avec purpura. Quel germe capnophile évoquer ?', src: 'Cours 2, diapositive 40',
        o: ['Capnocytophaga canimorsus', 'Eikenella corrodens', 'Gardnerella vaginalis', 'Campylobacter jejuni', 'Haemophilus parainfluenzae'],
        a: 0, exp: '<b>C. canimorsus</b> (« mord le chien ») : commensal de la gueule du chien et du chat, peu virulent chez le sujet sain, mais responsable d\'<b>états septiques graves</b> chez l\'immunodéprimé (asplénie notamment).' },
      { k: 'fausse', q: 'Manifestations cliniques de P. aeruginosa :', src: 'Cours 2, diapositives 16 à 18 ; annales 2023 Q4 et Q7',
        o: ['Abcès cornéen, favorisé par le port de lentilles de contact', 'Otite externe maligne chez le sujet âgé ou diabétique', 'Folliculite après jacuzzi', 'Infection chronique pulmonaire du mucoviscidosique avec biofilm', 'Méningite du nouveau-né transmise par voie vaginale'],
        a: 4, exp: '<b>Faux</b> : les méningites néonatales sont dues surtout au <b>streptocoque B</b> et à <b>E. coli K1</b> (et Listeria). Les quatre autres sont des manifestations typiques de P. aeruginosa.' }
    ],
    [
      { k: 'fausse', q: 'Au sujet des infections du tractus digestif :', annale: 'Examen juin 2023, Q13 (proposition b réécrite : la retranscription ne contenait pas de piège)', src: 'Cours 1, 2 et 4',
        o: ['Vibrio vulnificus (germe halophile) est associé à diverses espèces marines (crustacés, poissons). Très virulent, il peut causer des septicémies graves ou une infection nécrosante des plaies après ingestion de fruits de mer (surtout huîtres) ou exposition à l\'eau de mer.', 'L\'infection à H. pylori est répandue. Ce bacille à Gram positif microaérophile colonise exclusivement la muqueuse gastrique. En Europe, la prévalence est inférieure à 40 % ; elle atteint environ 80 % dans des pays à hygiène précaire (transmission féco-orale). Environ 1 % des infectés développera un cancer gastrique.', 'Norovirus a un taux d\'attaque élevé (dose infectante faible, excrétion fécale abondante, résistance environnementale de ce virus nu). Il est responsable d\'environ la moitié des épidémies de gastro-entérites, toutes causes confondues.', 'La colite pseudomembraneuse est une inflammation très sévère du côlon causée par Clostridioides difficile, souvent après antibiotiques. Diagnostic sur selles : détection des toxines A et B (et/ou test combiné). Le lavage des mains à l\'eau et au savon est indispensable (spores résistantes aux SHA) et la bactérie peut générer des épidémies.', 'Bacillus cereus est responsable d\'intoxinations à symptômes émétiques (toxine thermorésistante) et de toxi-infections avec diarrhée (toxine thermosensible).'],
        a: 1, exp: '<b>Faux</b> : H. pylori est un bacille à <b>Gram négatif</b>. Le reste de la phrase est exact, ce qui en fait un piège typique « un seul mot changé ».' },
      { k: 'vraie', q: 'Haemophilus influenzae et vaccination :', src: 'Cours 2, diapositives 28 à 33 ; annales 2022 (2e session) Q12 et 2023 Q2',
        o: ['La vaccination Hib a été introduite en Belgique dans les années 2010, chez le nourrisson.', 'Aujourd\'hui, la majorité des infections invasives sont causées par des souches non typables.', 'Le vaccin Hib protège contre tous les types capsulaires, de a à f.', 'Les souches capsulées sont les principales colonisatrices des voies respiratoires.', 'L\'épiglottite est une infection non invasive, de localisation muqueuse.'],
        a: 1, exp: '<b>Vrai</b> : après l\'introduction du vaccin (années <b>1990</b>), les infections invasives à type b ont chuté et ce sont les souches <b>non typables</b> qui dominent. Ce sont les souches non capsulées qui colonisent les voies respiratoires ; l\'épiglottite est une infection invasive.' },
      { k: 'une', q: 'Quel milieu et quels facteurs permettent la culture de H. influenzae ?', src: 'Cours 2, diapositive 27',
        o: ['Gélose CLED, facteur X seul', 'Gélose chocolat, facteurs X et V', 'Milieu de Löwenstein-Jensen', 'Gélose TCBS', 'Aucun milieu : culture impossible'],
        a: 1, exp: 'H. influenzae est <b>auxotrophe</b> pour les facteurs <b>X</b> (hémine) et <b>V</b> (NAD), apportés par la <b>gélose chocolat</b> (sang cuit). TCBS est le milieu des Vibrio, Löwenstein-Jensen celui des mycobactéries.' },
      { k: 'fausse', q: 'Facteurs favorisant les infections à H. influenzae :', src: 'Cours 2, diapositive 30',
        o: ['Surinfection d\'une virose respiratoire', 'Obstruction de l\'élimination des sécrétions respiratoires', 'Diminution de la clairance par l\'escalator mucociliaire', 'Diminution de l\'immunité de l\'hôte', 'Infection virale récente, qui protège de la surinfection'],
        a: 4, exp: '<b>Faux</b> : la virose est au contraire un facteur <b>favorisant</b> (surinfection de viroses). Le cours retient aussi l\'obstruction des sécrétions, l\'altération de l\'escalator mucociliaire et la diminution de l\'immunité.' },
      { k: 'fausse', q: 'Eikenella corrodens :', src: 'Cours 2, diapositives 37 et 38',
        o: ['Pousse sur gélose chocolat en atmosphère enrichie en CO<sub>2</sub>.', 'Donne un aspect de piqûre de la gélose et une odeur d\'eau de Javel.', 'Colonise l\'oropharynx humain.', 'Est souvent retrouvée dans des infections polymicrobiennes avec des anaérobies.', 'Est le germe typique des morsures de chat.'],
        a: 4, exp: '<b>Faux</b> : Eikenella est un commensal <b>humain</b> ; elle signe plutôt une <b>morsure humaine</b> ou un traumatisme buccal. Les morsures de chat évoquent Pasteurella multocida (et Bartonella pour les griffures).' }
    ],
    [
      { k: 'vraie', q: 'Concernant les bacilles à Gram négatif non fermentants :', src: 'Cours 2, diapositive 12',
        o: ['Ce sont surtout des pathogènes communautaires de l\'immunocompétent, rarement hospitaliers.', 'Pseudomonas, Acinetobacter, Stenotrophomonas et Burkholderia sont surtout opportunistes.', 'P. aeruginosa est aéro-anaérobie facultatif, fermentant et oxydase négative.', 'P. aeruginosa exige des milieux enrichis et ne pousse pas au-delà de 37 °C.', 'P. aeruginosa fait partie de la flore digestive de la majorité des sujets sains.'],
        a: 1, exp: '<b>Vrai</b>. P. aeruginosa est <b>aérobie strict</b>, <b>oxydase positive</b>, pousse de <b>4 à 42 °C</b> avec peu de nutriments, et n\'est porté que par les hospitalisés ou immunodéprimés.' },
      { k: 'fausse', q: 'Pasteurella :', src: 'Cours 2, diapositive 34 ; annale 2023 Q14',
        o: ['Fait partie de la flore buccale des chats et des chiens.', 'Se transmet surtout par morsure, griffure ou léchage d\'une plaie.', 'Donne une cellulite locale pouvant évoluer en septicémie chez l\'immunodéprimé.', 'Possède une capsule d\'acide hyaluronique.', 'Se transmet surtout par inhalation de poussières de déjections animales.'],
        a: 4, exp: '<b>Faux</b> : Pasteurella se transmet par <b>morsure, griffure ou léchage</b> d\'une plaie. L\'inhalation de poussières de déjections d\'oiseaux est le mode de transmission de <b>C. psittaci</b>.' },
      { k: 'une', q: 'Quelle combinaison de caractères décrit Helicobacter pylori ?', src: 'Cours 2, diapositives 46 à 48',
        o: ['Bacille à Gram négatif microaérophile, uréase positive, flagellé, de culture difficile', 'Bacille à Gram positif microaérophile, uréase positive, immobile, de culture difficile', 'Bacille à Gram négatif aérobie strict, oxydase négative, capsulé, de culture aisée', 'Bacille à Gram négatif microaérophile, uréase négative, culture aisée sur gélose au sang', 'Coque à Gram négatif capnophile, uréase positive, de culture difficile'],
        a: 0, exp: 'H. pylori : bacille à <b>Gram négatif</b>, <b>microaérophile</b>, <b>uréase</b> très active (survie à l\'acidité), <b>flagelles polaires</b> (mobilité dans le mucus), culture et identification <b>difficiles</b> sur milieu sélectif à 30-37 °C.' },
      { k: 'fausse', q: 'Épidémiologie de Campylobacter :', src: 'Cours 2, diapositive 43',
        o: ['Plus de 137 000 cas confirmés dans l\'Union européenne en 2022.', 'Les données sont sous-estimées dans les pays à bas revenus.', 'La prévalence peut atteindre 50 % chez les enfants de moins de 5 ans en Afrique subsaharienne.', 'Une augmentation est attendue avec le réchauffement climatique.', 'Les cas ont fortement augmenté pendant la période COVID.'],
        a: 4, exp: '<b>Faux</b> : les cas ont <b>diminué</b> pendant la période COVID (moins de déclarations et de voyages).' },
      { k: 'vraie', q: 'Infections oculaires :', annale: 'Inspiré de l\'examen juin 2023, Q4', src: 'Cours 1, 2 et 4',
        o: ['La rétinite à EBV est la principale cause de cécité chez le patient VIH+.', 'P. aeruginosa cause des abcès cornéens, favorisés par le port de lentilles.', 'Le gonocoque ne cause jamais de conjonctivite chez le nouveau-né.', 'Les adénovirus ne causent jamais d\'épidémies de conjonctivite.', 'Le zona ophtalmique est une primo-infection à HSV-2 touchant l\'hémiface.'],
        a: 1, exp: '<b>Vrai</b> : abcès cornéen à P. aeruginosa, lentilles de contact. La rétinite opportuniste du VIH+ est due au <b>CMV</b> ; le gonocoque et C. trachomatis causent des conjonctivites purulentes néonatales ; certains adénovirus donnent des épidémies (piscines) ; le zona ophtalmique est une réactivation du <b>VZV</b>.' }
    ]
  ]
});
