MB.add({
  id: 'bgp', n: 2, group: 'Bactéries d\'intérêt médical', title: 'Bacilles à Gram positif et Neisseria', stars: 2,
  exam: '≈ 8 propositions sur 74 (Bacillus, Listeria, diphtérie, gonocoque)', src: 'Cours 1, diapositives 51 à 97',
  synth: `
<h2>1. Vue d'ensemble des bacilles à Gram positif aérobies</h2>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Genre</th><th>Signes distinctifs</th><th>Ce qu'il faut retenir</th></tr>
<tr><td><b>Lactobacillus</b></td><td>&gt; 70 espèces, AAF ou anaérobies</td><td>Flore normale (bouche, tube digestif, vagin). Protecteur (acide lactique), probiotiques. Bacilles de <b>Döderlein</b> ≈ 90 % du microbiote vaginal. Rarement : caries, endocardite, bactériémie chez l'immunodéprimé.</td></tr>
<tr><td><b>Bacillus</b></td><td>Gros bacilles <b>sporulés</b>, 250 espèces surtout saprophytes</td><td><b>B. anthracis</b> (charbon), <b>B. cereus</b> (toxi-infections alimentaires)</td></tr>
<tr><td><b>Corynebacterium</b></td><td>Ubiquitaires, colonisent peau et muqueuses</td><td><b>C. diphtheriae</b> (toxine diphtérique), <b>C. ulcerans</b> (zoonose, formes cutanées)</td></tr>
<tr><td><b>Listeria</b></td><td>Catalase +, mobilité péritriche, intracellulaire, pousse de 4 à 45 °C</td><td><b>L. monocytogenes</b> : femme enceinte, nouveau-né, immunodéprimé</td></tr>
</table></div>

<h2>2. Bacillus anthracis et Bacillus cereus</h2>
<div class="grid2">
<div class="box"><h4>B. anthracis : le charbon (anthrax)</h4><ul>
<li><b>Anthropozoonose</b> (animal et homme) ; Robert Koch en a démontré l'étiologie au XIX<sup>e</sup> siècle.</li>
<li>Spores qui survivent des décennies dans le sol ; <b>arme biologique</b> (enveloppes postales, USA 2001).</li>
<li>Facteurs : capsule, toxine œdémateuse, toxine létale.</li>
<li>Trois portes : <b>inoculation</b> (cutané, 20 % de décès non traité), <b>ingestion</b> (intestinal), <b>inhalation</b> (pulmonaire, 100 % non traité ; spores transportées par les macrophages alvéolaires vers les ganglions).</li></ul></div>
<div class="box"><h4>B. cereus : deux tableaux alimentaires</h4><ul>
<li>Nom tiré de l'aspect des colonies évoquant la <b>cire</b>.</li>
<li><b>Intoxination émétique</b> : toxine <b>préformée thermorésistante</b> (riz réchauffé), vomissements rapides.</li>
<li><b>Toxi-infection diarrhéique</b> : toxine <b>thermosensible</b> produite dans l'intestin.</li>
<li>Rarement infections (oculaires : perte de perception en 48 h).</li></ul></div>
</div>
<div class="callout trap"><b>Piège d'examen (2022)</b>Inversion classique : « toxi-infections à symptômes <b>émétiques</b> et intoxications <b>diarrhéiques</b> » est faux. Retenez : <b>émétique = intoxination</b> (toxine déjà dans l'aliment), <b>diarrhée = toxi-infection</b>.</div>

<h2>3. Corynebacterium diphtheriae : la diphtérie</h2>
<div class="flow">
<div class="st"><b>Transmission</b>gouttelettes ou contact ; incubation 4 à 10 jours</div>
<div class="st"><b>Colonisation</b>oropharynx ou peau (réservoir principalement humain)</div>
<div class="st"><b>Toxine</b>exotoxine pantrope (si souche toxinogène)</div>
<div class="st red"><b>Lésions</b>fausses membranes, adénite nécrosante, ulcère cutané</div>
</div>
<p><b>Pseudo-membrane</b> : couche adhérente de bactéries, lymphocytes, débris cellulaires et fibrine. <b>Complications</b> : croup (asphyxie), atteintes neurologiques, <b>myocardite</b>.</p>
<div class="tl">
<div class="ev"><span class="when">1821</span> Description par Bretonneau</div>
<div class="ev"><span class="when">XIX<sup>e</sup> siècle</span> 1 personne sur 20 ; 40 % des cas avant 5 ans</div>
<div class="ev"><span class="when">1923</span> Vaccin de Gaston Ramon (anatoxine diphtérique)</div>
<div class="ev"><span class="when">1959 (Belgique)</span> Vaccination généralisée : prévient la maladie, <b>pas le portage</b> ; recommandée, <b>non obligatoire</b></div>
<div class="ev"><span class="when">2000-2009</span> Aucun cas belge ; ensuite une dizaine de cas, surtout cutanés à <i>C. ulcerans</i></div>
<div class="ev red"><span class="when">Depuis 2022</span> 92 cas en Europe chez des demandeurs d'asile ; <b>66 % cutanés</b> à souche toxinogène (≈ 1/3 de migrants afghans)</div>
</div>
<p><b>Prise en charge</b> : prélèvements gorge et plaie vers le centre de référence, antitoxine, antibiotiques (84 % résistants à la pénicilline, rifampicine efficace), isolement jusqu'à 2 cultures négatives, déclaration obligatoire (Corynebacterium toxinogène), vaccination des contacts. Sujets à risque : non vaccinés, précarité, voyageurs, vétérinaires, soignants, immunodéprimés.</p>

<h2>4. Listeria monocytogenes</h2>
<div class="grid2">
<div class="box"><h4>Bactérie</h4><ul><li>BGP, catalase +, AAF, mobile (péritriche)</li><li><b>Psychrophile</b> : se multiplie au réfrigérateur (4 °C)</li><li>Ubiquitaire (eau, sol, végétaux), résiste au pH, au sel ; tuée par la pasteurisation</li><li>Intracellulaire : internaline A (entrée), listériolysine et phospholipase C (sortie de la vacuole)</li><li><b>Ne modifie ni le goût ni l'aspect</b> de l'aliment</li></ul></div>
<div class="box"><h4>Terrain et clinique</h4><ul><li>Femmes enceintes et nouveau-nés, cancer, cirrhose, hémodialyse, immunodépression, anti-acides</li><li>Du syndrome grippal (fièvre, nausées, diarrhée) à la <b>méningite</b></li><li>Épidémies : mortalité ≈ 13 %</li><li>Néonatale précoce transplacentaire : <b>granulomatosis infantiseptica</b> ; tardive : méningite, sepsis</li></ul></div>
</div>
<p><b>Aliments à risque</b> : fromages au lait cru, charcuterie cuite, viande crue, poissons crus ou fumés, produits pré-emballés, <b>melon pré-découpé</b>. Conseils : laver fruits et légumes, hygiène, température du réfrigérateur, respect des dates.</p>
<details class="case"><summary>Une femme enceinte de 30 semaines fait un syndrome grippal 2 semaines après avoir mangé du saumon fumé. L'odeur et l'aspect du produit étaient parfaits. Faut-il s'inquiéter ?</summary>
<div class="ans">Oui : <b>Listeria</b> n'altère pas le goût ni l'aspect des aliments et se multiplie au froid. Le risque est une transmission <b>transplacentaire</b> (granulomatosis infantiseptica, mort fœtale, ≈ 20 % de décès chez les nouveau-nés vivants infectés). Hémocultures et traitement adapté.</div></details>

<h2>5. Neisseria : cocci à Gram négatif capnophiles</h2>
<div class="grid2">
<div class="box"><h4>N. gonorrhoeae (gonocoque)</h4><ul>
<li>Diplocoques à <b>Gram négatif</b> en grains de café, souvent intracellulaires dans les PMN</li>
<li>IST très fréquente : urétrite purulente, cervicite</li>
<li><b>Toujours significatif</b> : sa présence signe une infection (jamais une colonisation)</li>
<li>Conjonctivite purulente du nouveau-né (avec C. trachomatis)</li></ul></div>
<div class="box"><h4>N. meningitidis (méningocoque)</h4><ul>
<li>Portage pharyngé ≈ 20 % (colonisation possible)</li>
<li>Facteurs : capsule, endotoxine, IgA protéase</li>
<li>Méningite et/ou septicémie fulminante : fièvre élevée, céphalées, raideur de nuque, <b>pétéchies, purpura</b>, choc inexpliqué</li></ul></div>
</div>
<div class="callout trap"><b>Pièges</b>« Diplocoques intracellulaires à Gram <b>positif</b> » dans un écoulement urétral : faux (2023). Moraxella est l'autre coque à Gram négatif du cours (voies respiratoires).</div>
`,
  series: [
    [
      { k: 'fausse', q: 'Au sujet des infections à Bacillus :', annale: 'Examen 2022 (2e session), Q1', src: 'Cours 1, diapositives 55 à 60',
        o: ['La maladie du charbon est une anthropozoonose, c\'est-à-dire qu\'elle touche aussi bien l\'animal que l\'homme. C\'est Robert Koch qui en a démontré l\'origine bactérienne au XIX<sup>e</sup> siècle, en obtenant la culture du germe.', 'L\'anthrax est une arme biologique potentielle, car les spores peuvent être répandues dans l\'air et être inhalées. Lors des attaques biologiques à l\'anthrax en 2001 aux États-Unis, des spores ont été dispersées dans des enveloppes envoyées par le biais du service postal américain.', 'L\'anthrax est une infection causée par la bactérie Bacillus anthracis. Cette bactérie forme des spores pouvant survivre dans le sol pendant de nombreuses décennies. L\'infection chez l\'homme peut se produire par contact des spores avec une coupure ou une égratignure de la peau (charbon cutané), par inhalation des spores (charbon pulmonaire) ou par ingestion de viande contenant ces spores (charbon intestinal).', 'Bacillus cereus est responsable de toxi-infections bactériennes à symptômes émétiques, ainsi que d\'intoxications se traduisant par des symptômes diarrhéiques.', 'Bacillus cereus tire son nom de l\'aspect macroscopique des colonies sur gélose au sang évoquant la cire.'],
        a: 3, exp: '<b>Faux</b> : les termes sont inversés. Les symptômes <b>émétiques</b> relèvent d\'une <b>intoxination</b> (toxine thermorésistante préformée dans l\'aliment) ; les symptômes <b>diarrhéiques</b> d\'une <b>toxi-infection</b> (toxine thermosensible produite dans l\'intestin). La formulation correcte est tombée en 2023.' },
      { k: 'fausse', q: 'Concernant Listeria monocytogenes :', src: 'Cours 1, diapositives 76 à 84',
        o: ['C\'est un bacille à Gram positif, catalase positive, aéro-anaérobie facultatif.', 'Elle est psychrophile et se multiplie aux températures du réfrigérateur.', 'La porte d\'entrée est digestive, par consommation d\'aliments contaminés.', 'On évite la contamination en sentant l\'aliment et en vérifiant son aspect.', 'Le melon pré-découpé fait partie des aliments à éviter pendant la grossesse.'],
        a: 3, exp: '<b>Faux</b> : Listeria <b>n\'altère ni le goût ni l\'aspect</b> des aliments, contrairement à la plupart des pathogènes alimentaires ; c\'est ce qui explique l\'ingestion répétée de grandes quantités. Cette proposition est tombée dans les souvenirs d\'examen de janvier 2024.' },
      { k: 'une', q: 'Un patient présente un écoulement urétral purulent. La coloration de Gram montre des diplocoques intracellulaires dans les polynucléaires. Quel germe et quelle coloration ?', src: 'Cours 1, diapositives 91 à 93 ; annale 2023 Q12',
        o: ['Neisseria gonorrhoeae, Gram négatif', 'Neisseria gonorrhoeae, Gram positif', 'Streptococcus pneumoniae, Gram positif', 'Chlamydia trachomatis, Gram négatif', 'Moraxella catarrhalis, Gram négatif'],
        a: 0, exp: 'Le gonocoque est un <b>diplocoque à Gram négatif</b>, typiquement intracellulaire dans les PMN d\'un écoulement urétral. En 2023, la proposition « diplocoques intracellulaires à Gram positif » était fausse. Chlamydia, intracellulaire obligatoire, ne se voit pas au Gram.' },
      { k: 'fausse', q: 'À propos de la diphtérie :', src: 'Cours 1, diapositives 62 à 75',
        o: ['La toxine diphtérique est une exotoxine pantrope.', 'La pseudo-membrane est formée de bactéries, lymphocytes, débris cellulaires et fibrine.', 'La vaccination, généralisée en Belgique en 1959, prévient l\'infection mais pas le portage.', 'La vaccination antidiphtérique est obligatoire en Belgique.', 'Les complications comprennent le croup, des atteintes neurologiques et des myocardites.'],
        a: 3, exp: '<b>Faux</b> : la vaccination antidiphtérique est <b>recommandée mais non obligatoire</b> en Belgique (seule la polio est obligatoire). D\'où le cas d\'un enfant non vacciné cité au cours, alors que 99 % des bébés sont vaccinés.' },
      { k: 'vraie', q: 'Au sujet des infections invasives à méningocoque :', src: 'Cours 1, diapositives 94 et 95 ; annale 2022 (2e session) Q2',
        o: ['N. meningitidis est un diplocoque à Gram positif, capsulé et catalase positive.', 'Le portage pharyngé asymptomatique est impossible : toute colonisation devient invasive.', 'Fièvre, raideur de nuque, pétéchies et choc inexpliqué évoquent une méningococcie invasive.', 'La capsule polysaccharidique est absente chez les souches responsables d\'infections invasives.', 'L\'infection reste toujours localisée aux méninges, sans septicémie ni purpura.'],
        a: 2, exp: '<b>Vrai</b> : c\'est le tableau d\'alerte (purpura fulminans possible). N. meningitidis est un diplocoque à Gram <b>négatif</b>, porté dans le pharynx par ≈ 20 % de la population ; capsule, endotoxine et IgA protéase sont ses facteurs de pathogénicité ; il cause méningite et/ou <b>septicémie</b>.' }
    ],
    [
      { k: 'fausse', q: 'Au sujet de B. anthracis :', src: 'Cours 1, diapositive 59',
        o: ['Ses facteurs de pathogénicité sont la capsule, la toxine œdémateuse et la toxine létale.', 'Les spores inhalées sont transportées par les macrophages alvéolaires vers le système lymphatique.', 'Le charbon pulmonaire non traité est mortel dans près de 100 % des cas.', 'Le charbon cutané non traité entraîne environ 20 % de décès.', 'La transmission interhumaine par voie aérienne est le mode principal de contamination.'],
        a: 4, exp: '<b>Faux</b> : l\'homme se contamine au contact d\'<b>animaux ou produits contaminés</b> (spores), par inoculation, ingestion ou inhalation ; la transmission interhumaine n\'est pas le mode de contamination. Les autres données sont celles de la diapositive 59.' },
      { k: 'fausse', q: 'Populations à risque de listériose :', src: 'Cours 1, diapositive 80',
        o: ['Femmes enceintes et nourrissons', 'Patients cancéreux', 'Patients cirrhotiques et hémodialysés', 'Patients traités par anti-acides', 'Patients splénectomisés'],
        a: 4, exp: '<b>Faux</b> : Listeria n\'est pas une bactérie encapsulée ; c\'est un germe <b>intracellulaire</b>, contrôlé par l\'immunité cellulaire. L\'asplénie expose aux germes encapsulés (pneumocoque, Hib, méningocoque). Le cours cite : cancéreux, infection du système immunitaire, cirrhose, hémodialyse, femmes enceintes et nourrissons, traitement anti-acide.' },
      { k: 'fausse', q: 'Recrudescence récente de la diphtérie en Europe :', src: 'Cours 1, diapositives 71 à 75 ; annale 2023 Q10',
        o: ['92 cas ont été signalés depuis septembre 2022 dans 7 pays.', 'Environ deux tiers sont des formes cutanées dues à une souche toxinogène.', 'Les cas ont été diagnostiqués surtout à l\'accueil dans des centres de réfugiés.', 'Le risque est jugé élevé pour la population générale.', 'Les mesures comprennent une dose de rappel pour les personnes non ou incomplètement vaccinées.'],
        a: 3, exp: '<b>Faux</b> : le risque est <b>très bas</b> pour la population générale, bas pour le personnel des centres complètement vacciné, modéré pour le personnel immunodéprimé ou incomplètement vacciné.' },
      { k: 'une', q: 'Lequel de ces germes est un bacille à Gram positif commensal du vagin, dont l\'acide lactique protège contre les pathogènes ?', src: 'Cours 1, diapositive 53 ; annale 2022 (2e session) Q5',
        o: ['Gardnerella vaginalis', 'Lactobacillus crispatus', 'Listeria monocytogenes', 'Mobiluncus', 'Streptococcus agalactiae'],
        a: 1, exp: 'Les <b>lactobacilles</b> (bacilles de Döderlein) représentent ≈ 90 % du microbiote vaginal et acidifient le milieu. Leur diminution au profit de Gardnerella et Mobiluncus définit la vaginose bactérienne (score de Nugent).' },
      { k: 'vraie', q: 'À propos de N. gonorrhoeae :', src: 'Cours 1, diapositive 91 ; annale 2022 Q13',
        o: ['Sa présence dans les voies génitales peut correspondre à une simple colonisation.', 'Sa présence dans les voies urinaires ou génitales est toujours synonyme d\'infection.', 'Il est rare comme agent d\'IST, loin derrière Treponema pallidum.', 'C\'est un coque à Gram positif, groupé en diplocoques intracellulaires.', 'Il n\'est jamais en cause dans les conjonctivites du nouveau-né.'],
        a: 1, exp: '<b>Vrai</b> : le cours souligne « toujours significatif » pour le gonocoque, à l\'opposé du méningocoque (portage possible). C\'est une IST très fréquente, cause de conjonctivite purulente du nouveau-né avec C. trachomatis.' }
    ],
    [
      { k: 'fausse', q: 'Physiopathologie de Listeria monocytogenes :', src: 'Cours 1, diapositives 76 à 78',
        o: ['C\'est une bactérie intracellulaire.', 'L\'internaline A intervient dans l\'entrée dans les cellules.', 'La listériolysine permet l\'échappement de la vacuole.', 'Elle croît entre 4 et 45 °C.', 'Elle est détruite par la réfrigération à 4 °C.'],
        a: 4, exp: '<b>Faux</b> : la réfrigération ne détruit pas Listeria, elle continue même à s\'y <b>multiplier</b> (psychrophile). C\'est la <b>pasteurisation</b> qui la détruit.' },
      { k: 'une', q: 'Un étudiant vomit 2 heures après avoir mangé du riz cuit la veille et réchauffé. Quel mécanisme ?', src: 'Cours 1, diapositive 60 ; annale 2023 Q13',
        o: ['Toxi-infection à B. cereus par toxine thermosensible', 'Intoxination à B. cereus par toxine thermostable préformée', 'Infection invasive à Listeria par contamination du riz', 'Choléra par toxine cholérique fixée sur GM1', 'Botulisme alimentaire par toxine préformée neurotrope'],
        a: 1, exp: 'Délai très court et vomissements : <b>intoxination émétique</b> par la toxine <b>thermorésistante</b> de B. cereus, déjà présente dans l\'aliment (le réchauffage ne la détruit pas). La forme diarrhéique, plus tardive, est une toxi-infection à toxine thermosensible.' },
      { k: 'fausse', q: 'Facteurs de pathogénicité de N. meningitidis :', src: 'Cours 1, diapositive 94',
        o: ['Capsule', 'Endotoxine (LPS)', 'IgA protéase', 'Portage pharyngé asymptomatique chez environ 20 % de la population', 'Exotoxine pantrope responsable de fausses membranes pharyngées'],
        a: 4, exp: '<b>Faux</b> : l\'exotoxine pantrope et les fausses membranes caractérisent <b>C. diphtheriae</b>. Les facteurs de pathogénicité du méningocoque cités au cours sont la capsule, l\'endotoxine et l\'IgA protéase ; le portage pharyngé ≈ 20 % est exact.' },
      { k: 'fausse', q: 'Prise en charge d\'un cas de diphtérie :', src: 'Cours 1, diapositive 69',
        o: ['Prélèvement de gorge et de plaie envoyé au centre national de référence.', 'Administration d\'antitoxine selon la situation clinique.', 'Pénicilline en première intention : toutes les souches y sont sensibles.', 'Isolement respiratoire et/ou de contact du patient.', 'Déclaration obligatoire, vaccination et recherche de la source.'],
        a: 2, exp: '<b>Faux</b> : dans les données du cours, <b>84 %</b> des souches sont résistantes à la pénicilline et 6 % à l\'érythromycine ; la rifampicine reste efficace.' },
      { k: 'vraie', q: 'Les bacilles à Gram positif suivants et leur caractère :', src: 'Cours 1, diapositives 53 à 77',
        o: ['B. cereus tire son nom de colonies évoquant la cire et ne forme pas de spores.', 'Listeria est catalase négative, ce qui la distingue des autres bacilles à Gram positif aérobies.', 'C. diphtheriae sécrète une exotoxine ; le vaccin prévient la maladie mais pas le portage.', 'Les lactobacilles causent surtout des endocardites chez l\'immunocompétent sans facteur favorisant.', 'Listeria est immobile à toute température, contrairement à Bacillus cereus.'],
        a: 2, exp: '<b>Vrai</b>. B. cereus est <b>sporulé</b> ; Listeria est <b>catalase positive</b> et <b>mobile</b> (ciliature péritriche) ; les lactobacilles, le plus souvent non pathogènes, ne causent d\'endocardite que sur valve lésée avec mauvaise hygiène dentaire, surtout chez l\'immunodéprimé.' }
    ],
    [
      { k: 'fausse', q: 'Infections transmises au fœtus ou au nouveau-né : Listeria.', src: 'Cours 1, diapositive 81 ; annale 2023 Q3e',
        o: ['La listériose néonatale précoce est due à une infection transplacentaire.', 'Elle peut entraîner des granulomes disséminés (granulomatosis infantiseptica).', 'Elle est associée à une mortalité élevée.', 'Les femmes enceintes doivent éviter poissons crus ou fumés, fromages non pasteurisés et melon pré-découpé.', 'La forme tardive est toujours bénigne, sans méningite.'],
        a: 4, exp: '<b>Faux</b> : la forme tardive (contamination à la délivrance) donne justement <b>méningite et sepsis</b>. Les quatre autres phrases reprennent l\'annale de juin 2023 (corrigée vraie).' },
      { k: 'une', q: 'Sans traitement, quelle est la mortalité respective du charbon cutané et du charbon pulmonaire ?', src: 'Cours 1, diapositive 59',
        o: ['Cutané ≈ 20 %, pulmonaire ≈ 100 %', 'Cutané ≈ 100 %, pulmonaire ≈ 20 %', 'Cutané ≈ 5 %, pulmonaire ≈ 50 %', 'Cutané ≈ 50 %, pulmonaire ≈ 50 %', 'Cutané ≈ 1 %, pulmonaire ≈ 20 %'],
        a: 0, exp: 'Sans traitement : charbon <b>cutané ≈ 20 %</b> de décès, charbon <b>pulmonaire ≈ 100 %</b> (spores transportées par les macrophages alvéolaires vers les ganglions, dissémination).' },
      { k: 'fausse', q: 'Sujets à risque d\'infection à C. diphtheriae :', src: 'Cours 1, diapositive 70',
        o: ['Personnes non vaccinées ou mal protégées', 'Voyageurs en pays endémiques', 'Vétérinaires (réservoir animal de C. ulcerans)', 'Personnel de santé', 'Enfants correctement vaccinés'],
        a: 4, exp: '<b>Faux</b> : c\'est l\'inverse. La vaccination (anatoxine) prévient la <b>maladie</b> mais <b>pas le portage</b>. Sujets à risque du cours : non vaccinés ou mal protégés, précarité, voyageurs, vétérinaires, personnel de santé, immunodéprimés.' },
      { k: 'fausse', q: 'Comparaison des deux Neisseria pathogènes :', src: 'Cours 1, diapositives 90 à 95',
        o: ['Les deux sont des cocci à Gram négatif.', 'Les deux sont capnophiles (préfèrent le CO<sub>2</sub>).', 'Le méningocoque peut coloniser le pharynx sans maladie.', 'Le gonocoque est toujours significatif lorsqu\'il est isolé.', 'Le gonocoque cause surtout les méningites du nourrisson.'],
        a: 4, exp: '<b>Faux</b> : le gonocoque est un agent d\'IST et de conjonctivite néonatale, pas de méningite. Les méningites du nouveau-né sont dues surtout à <b>S. agalactiae</b> et <b>E. coli K1</b>.' },
      { k: 'vraie', q: 'Au sujet de Bacillus cereus (annale 2023, réécrite) :', src: 'Cours 1, diapositive 60',
        o: ['Bacillus cereus est responsable d\'intoxinations à symptômes émétiques (toxine thermorésistante) et de toxi-infections avec diarrhée (toxine thermosensible).', 'Bacillus cereus est responsable d\'intoxinations et de toxi-infections dont les deux toxines, émétique et diarrhéique, sont détruites par la cuisson.', 'Bacillus cereus est un coque à Gram négatif aéro-anaérobie, responsable de toxi-infections alimentaires surtout liées aux produits laitiers.', 'Bacillus cereus ne forme jamais de spores, ce qui explique qu\'une cuisson suffisante du riz suffise à prévenir toute intoxination.', 'Bacillus cereus est l\'agent du charbon ; il provoque des formes cutanées, pulmonaires et intestinales après contact avec ses spores.'],
        a: 0, exp: '<b>Vrai</b> : c\'est la formulation exacte de l\'annale de juin 2023 (Q13e). B. cereus est un bacille à Gram positif <b>sporulé</b> ; l\'agent du charbon est B. anthracis.' }
    ]
  ]
});
