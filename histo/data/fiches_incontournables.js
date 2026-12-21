/* Fiches « incontournables » : thèmes les plus récurrents des annales (août 2017, août 2018, janvier 2018).
   freq = nombre d'apparitions recensées (QCM, groupes de V/F, lignes de tableaux) ; refs = questions concernées. */
(function () {
  const F = (ch, freq, refs, title, src, html) => ({ ch, inc: true, freq, refs, title, src, html });
  HISTO.register({ fiches: [
    F('male', 12, 'Août 2017 Q44, 45, 47, 48 ; août 2018 Q44, 45, 47, 48 ; janvier 2018 Q44, 47 ; V/F Cowper et décapacitation',
      'Voies spermatiques et glandes annexes', 'Cours 9, p. 30-43',
      `<h4>Ce qui est demandé</h4><ul><li>Quel segment est cilié ? <b>Les canaux efférents</b> (jamais l'épididyme, qui porte des stéréocils immobiles).</li><li>Où a lieu la décapacitation ? <b>Dans l'épididyme</b> ; la capacitation se fait dans le tractus féminin (glaire cervicale).</li><li>Quel segment est entouré d'un anneau de muscle lisse ? <b>L'épididyme</b>.</li></ul>
      <table><tr><th>Glande</th><th>Part du sperme</th><th>Signatures</th></tr>
      <tr><td>Vésicules séminales</td><td>70 %</td><td>Fructose, séménogéline, <b>prostaglandines</b> ; épais muscle lisse ; ne stockent pas les spermatozoïdes</td></tr>
      <tr><td>Prostate</td><td>25 %</td><td>Tubulo-<b>alvéolaire</b> ramifiée, acide citrique, Zn, PSA, sympexions qui augmentent avec l'âge</td></tr>
      <tr><td>Cowper</td><td></td><td>Mucus alcalin, débouche dans l'urètre membraneux</td></tr></table>
      <h4>Pièges vus</h4><ul><li>« La prostate produit 75 % du fluide séminal » : faux (25 %).</li><li>« La prostate est tubulo-acineuse » : faux (tubulo-alvéolaire).</li><li>« Les vésicules séminales stockent les spermatozoïdes » : faux (queue de l'épididyme, ampoule du déférent).</li></ul>`),
    F('femelle', 11, 'Août 2017 Q49, 50, 51, 53 ; août 2018 Q49, 50, 51, 53 ; janvier 2018 Q49, 50, 53',
      "Ovaire : follicules, méiose et corps jaune", 'Cours 10, p. 7-29',
      `<h4>Ce qui est demandé</h4><ul><li>Stade de l'ovocyte : <b>ovocyte I bloqué en diplotène</b> du follicule primordial au quaternaire ; reprise de la méiose au pic de LH ; expulsé en <b>ovocyte II en métaphase II</b> ; division équationnelle achevée <b>à la fécondation</b>.</li><li>Anaphase I : dans le <b>follicule de De Graaf</b>.</li><li>Follicules quaternaires immatures : 3-4 par ovaire, antrum unique, cumulus oophorus, croissance sous <b>FSH</b>.</li></ul>
      <table><tr><th>Cellule</th><th>Origine</th><th>Signatures</th></tr>
      <tr><td>Folliculaires (granulosa)</td><td></td><td>Aromatase, FSH, liquor folliculi, œstrogènes, inhibine, AMH ; <b>pas de progestérone</b> avant l'ovulation</td></tr>
      <tr><td>Thèque interne</td><td>Stroma</td><td><b>Sans aromatase</b>, fournit l'androstènedione ; séparée de la granulosa (pas de la thèque externe) par la membrane de Slavjanski</td></tr>
      <tr><td>Lutéiniques</td><td>Folliculaires</td><td>Aromatase, progestérone et œstrogènes, récepteurs FSH et LH</td></tr>
      <tr><td>Paralutéiniques</td><td>Thèque interne</td><td>Progestérone et androstènedione sous LH</td></tr></table>
      <h4>Pièges vus</h4><ul><li>« Les lutéiniques sécrètent la liquor folliculi » ; « elles dérivent de la thèque interne » : faux.</li><li>« Les follicules primordiaux ont une monocouche cubique » : faux (pavimenteuse).</li></ul>`),
    F('digestif', 10, 'Août 2017 Q16, 17, 18, 20, 62 ; août 2018 Q16, 17, 18, 20 ; V/F muscularis mucosae et appendice',
      "L'intestin : segments et glandes de Lieberkühn", 'Cours 4, p. 32-59',
      `<table><tr><th>Question type</th><th>Réponse</th></tr>
      <tr><td>Signe de l'iléon</td><td>Plaques de Peyer ; villosités courtes (pas absentes) ; plus de caliciformes</td></tr>
      <tr><td>Signe du duodénum</td><td>Glandes de Brünner dans la sous-muqueuse <b>et</b> le chorion</td></tr>
      <tr><td>Contenu des glandes de Lieberkühn</td><td>Cellules souches (les plus nombreuses), Paneth, caliciformes, DNES ; tubuleuses simples, présentes aussi dans le côlon</td></tr>
      <tr><td>Rôle des cellules M</td><td>Transmettre les antigènes au système immunitaire</td></tr>
      <tr><td>Entérokinase</td><td>Bordure en brosse, convertit le trypsinogène en trypsine</td></tr>
      <tr><td>Protéine absente de la membrane des microvillosités</td><td>La FABP (cytoplasmique)</td></tr>
      <tr><td>Appendice</td><td>Muscularis mucosae discontinue, cellules M, IgA, DNES présent</td></tr></table>
      <h4>Pièges vus</h4><ul><li>« Les cellules souches sont dans les villosités » : faux (glandes).</li><li>« Mucus basique des glandes de Lieberkühn » : faux (Brünner).</li></ul>`),
    F('urinaire', 8, 'Août 2017 Q36, 38, 40, 41 ; août 2018 Q36, 38, 40, 41',
      'Zonation du rein', 'Cours 8, p. 5-12 et 40',
      `<table><tr><th>Zone</th><th>Contenu</th></tr>
      <tr><td>Cortex</td><td>Glomérules, tubes contournés proximaux (S1, S2) et distaux, collecteurs corticaux, macula densa</td></tr>
      <tr><td>OSOM</td><td><b>Tube proximal droit (S3, uniquement ici)</b>, tube distal droit, collecteur</td></tr>
      <tr><td>ISOM</td><td>Tube distal droit, anse grêle, collecteur</td></tr>
      <tr><td>Médullaire profonde</td><td>Tubes de Bellini, anses grêles des juxtamédullaires</td></tr></table>
      <ul><li>Artères et veines <b>arquées</b> : jonction cortex-OSOM ; artères interlobaires : colonnes de Bertin.</li><li>Néphrons corticaux (75 %) : petit glomérule, anse courte (ISOM) ; ils ont une macula densa.</li><li>Colonnes de Bertin = cortex entre les pyramides : elles contiennent des glomérules. Les pyramides de Malpighi sont séparées par les colonnes de Bertin, pas par les pyramides de Ferrein.</li></ul>`),
    F('foie', 8, 'Août 2017 Q21, 22 ; août 2018 Q21, 22, 24 ; V/F vésicule biliaire (janvier 2018, deux fois) ; V/F canaux biliaires (août 2018)',
      'Foie et voies biliaires', 'Cours 5, p. 3-22',
      `<ul><li>Hépatocytes : albumine et fibrinogène vers l'espace de Disse, sels biliaires (acide taurocholique) dans la bile, <b>VLDL vers le sang</b> (piège récurrent).</li><li>Détoxication des barbituriques : <b>REL</b> (cytochrome P450) ; alcool : peroxysomes.</li><li>Canalicule biliaire : espace entre hépatocytes fermé par des jonctions, sans épithélium propre, débouche dans le passage de Hering.</li><li>Espace porte : veinule porte, artériole hépatique, lymphatique, canal biliaire, canaux de Hering ; il est au <b>sommet</b> de l'acinus, pas au centre.</li><li>Vésicule : épithélium cylindrique simple, concentre la bile, se contracte sous cholécystokinine, ne synthétise pas les sels biliaires.</li></ul>`),
    F('femelle', 8, 'Août 2017 Q54, 55, 56, 61 ; août 2018 Q54 ; janvier 2018 Q55 ; V/F glandes utérines et progestérone',
      'Utérus, col et cellules déciduales', 'Cours 10, p. 41-53',
      `<ul><li>Glandes utérines : <b>tubuleuses droites</b>, desquament avec la couche fonctionnelle ; glycogène infranucléaire au 16-17e jour ; dents de scie en phase lutéale ; elles prolifèrent sous œstrogènes.</li><li>Cellules déciduales : glycogène β, prostaglandines, IGF-binding protein qui freine les glandes ; récepteurs aux œstrogènes et à la progestérone, <b>pas de différenciation sous FSH</b>.</li><li>Col : glandes muqueuses de l'endocol ; glaire abondante et fluide (pH > 8) à l'ovulation ; le col <b>ne desquame pas</b> aux règles.</li><li>Progestérone : freine FSH et LH, mitoses dans les glandes mammaires au 22-24e jour, pas dans les glandes utérines.</li></ul>`),
    F('respiratoire', 7, 'Août 2017 Q31, 32, 34 ; août 2018 Q31, 34 ; janvier 2018 Q31, 32',
      "L'arbre respiratoire : glandes, cartilage, muscle", 'Cours 7, p. 3-23',
      `<table><tr><th>Question type</th><th>Réponse</th></tr>
      <tr><td>Sans glandes dans la lamina propria</td><td>Vraies cordes vocales, bronchioles terminales et respiratoires (l'épithélium olfactif a les glandes de Bowman)</td></tr>
      <tr><td>Sans épithélium pseudostratifié cilié</td><td>Vestibule nasal</td></tr>
      <tr><td>Bronchiole terminale</td><td>Marguerite, Clara, <b>sans caliciformes</b>, sans glandes, un peu de muscle lisse, dessert un lobule</td></tr>
      <tr><td>Bronchiole respiratoire</td><td>Cubique simple, Clara, <b>encore quelques fibres musculaires</b>, dessert un acinus</td></tr>
      <tr><td>Canal alvéolaire</td><td>Pavimenteux, élastine et réticuline, s'ouvre sur plusieurs alvéoles</td></tr></table>`),
    F('respiratoire', 7, 'Août 2017 Q33, 35 ; août 2018 Q32, 33, 35 ; V/F épithélium olfactif (janvier 2018) et fosses nasales (août 2018)',
      'Cellules respiratoires à connaître', 'Cours 7, p. 4-12 et 22-28',
      `<ul><li>Silicose : <b>macrophages alvéolaires</b> (tombé deux fois à l'identique).</li><li>Pneumocytes II : synthétisent le surfactant (DPPC), Golgi développé, jonctions tight et desmosomes ; ce sont les <b>pneumocytes I</b> qui recyclent le surfactant par pinocytose.</li><li>Clara : CC16, surfactant, Cl-, P450, cellules souches ; <b>pas de mucus</b>.</li><li>Olfactif : cils <b>peu mobiles</b>, un seul récepteur par cellule (environ 1000 gènes), cellules sensorielles renouvelées par les basales (elles ne se divisent pas), glandes de Bowman.</li><li>Fosses nasales : cellules en brosse I, DNES, cellules souches basales.</li></ul>`),
    F('endocrine', 7, 'Août 2017 Q27, 29, 30 ; août 2018 Q27, 28, 29 ; V/F ADH (janvier 2018)',
      'Hypophyse : régulations et pièges', 'Cours 6, p. 7-27',
      `<ul><li>GnRH <b>stimule</b> FSH et LH ; inhibine freine la FSH, activine la stimule ; la testostérone et la progestérone freinent la LH.</li><li>Somatostatine <b>inhibe</b> la GH ; cellules à GH les plus nombreuses (50 %), acromégalie chez l'adulte.</li><li>Lobe postérieur : pituicytes, capillaires fenestrés, corps de Herring avec ADH et ocytocine (pas de POMC).</li><li>Chez l'humain, les cellules mélanotropes se trouvent dans le lobe antérieur.</li><li>Maladie de Graves : excès de T3 et T4. ADH libérée en cas d'hypotension, agit sur les cellules <b>claires</b> du collecteur.</li></ul>`),
    F('digestif', 6, 'Août 2017 Q13, 14, 15 ; août 2018 Q13, 14, 15',
      "L'estomac : glandes et cellules", 'Cours 4, p. 10-25',
      `<ul><li>Gastrine : <b>cellules argentaffines du DNES</b> (tombé deux fois à l'identique).</li><li>Fundus : glandes serrées sur 3/4 à 4/5 de la muqueuse ; pylore : aspect en chou-fleur, glandes sur le tiers inférieur.</li><li>Muqueuses de surface : anhydrase carbonique, bicarbonates ; présentes partout.</li><li>Pariétales : HCl et facteur intrinsèque, canalicules intracellulaires, inhibées par la somatostatine, rares au cardia ; <b>pas de chymosine</b> (cellules principales).</li><li>Glandes pyloriques : pas de facteur intrinsèque.</li></ul>`),
    F('vaisseaux', 8, 'Août 2017 Q1, 2, 3, 4 ; août 2018 Q1, 2, 3, 4',
      "Endothélium et capillaires", 'Cours 1, p. 6-28',
      `<ul><li>Vasoconstricteur de la média : <b>endothéline 1 sécrétée côté basal</b> (deux fois à l'identique) ; NO, prostacyclines, EDHF, ANF dilatent.</li><li>Capture des leucocytes : <b>sélectines P et E</b> ; l'angiotensinogène n'est pas endothélial (hépatique).</li><li>Sinusoïdes : moelle osseuse, foie, rate. Continus : cerveau, poumons, muscles. Fenestrés : intestin, glandes endocrines (dont la neurohypophyse), glomérules.</li><li>Anastomoses artério-veineuses : peau. Mode non terminal : adénohypophyse (système porte).</li></ul>`),
    F('peau', 6, 'Août 2017 Q6, 9 ; août 2018 Q6, 9 ; V/F glandes sudoripares (janvier et août 2018)',
      'Peaux fines, peaux épaisses et glandes sudoripares', 'Cours 2, p. 6 et 35-38',
      `<table><tr><th></th><th>Peau fine</th><th>Peau épaisse</th></tr>
      <tr><td>Poils</td><td>Oui</td><td>Non</td></tr><tr><td>Stratum lucidum</td><td>Non</td><td>Oui</td></tr>
      <tr><td>Papilles</td><td>Peu développées</td><td>Très développées</td></tr><tr><td>Renouvellement</td><td>40-50 j</td><td>25-30 j</td></tr>
      <tr><td>Eccrines</td><td>Peu nombreuses</td><td>Très nombreuses</td></tr><tr><td>Apocrines</td><td>Oui (zones pileuses)</td><td>Non</td></tr></table>
      <ul><li>Eccrines : myoépithéliales, indépendantes des poils, pas sous hormones sexuelles.</li><li>Apocrines : phéromones, canal bistratifié, associées aux poils, actives à la puberté.</li></ul>`),
    F('peau', 5, 'Août 2017 Q5, 7, 8 ; août 2018 Q7, 8',
      "Mélanocytes et cellules de Langerhans", 'Cours 2, p. 11-18',
      `<ul><li>Mélanocytes : couche basale, crêtes neurales, densité <b>identique</b> dans toutes les ethnies, <b>présents chez l'albinos</b>, récepteurs à l'α-MSH (ils ne la produisent pas), cèdent les mélanosomes par cytocrinie (ce sont les kératinocytes qui phagocytent).</li><li>Les peaux intermédiaires contiennent eumélanine et phaeomélanine.</li><li>Langerhans : MHC II, granules de Birbeck, moelle osseuse, présentes aussi dans les épithéliums non kératinisés.</li><li>Hémidesmosomes : couche basale.</li></ul>`),
    F('male', 6, 'Août 2017 Q42, 46 ; août 2018 Q42, 46 ; janvier 2018 Q46 ; V/F phase de la coiffe',
      'Spermatogenèse : phases et divisions', 'Cours 9, p. 5-19',
      `<table><tr><th>Phase</th><th>Cellules</th><th>Où</th></tr>
      <tr><td>Multiplication</td><td>Spermatogonies (mitoses), de la puberté à la mort</td><td>Compartiment basal</td></tr>
      <tr><td>Accroissement</td><td>Spermatocytes I (prophase I, 23 j)</td><td>Compartiment apical</td></tr>
      <tr><td>Maturation</td><td>Division réductionnelle (spermatocyte I), équationnelle (spermatocyte II)</td><td></td></tr>
      <tr><td>Spermiogenèse</td><td>Spermatides : golgienne, coiffe, acrosomienne, finale</td><td>Apex des cellules de Sertoli</td></tr></table>`),
    F('male', 4, 'Août 2017 Q43 ; août 2018 Q43 ; janvier 2018 Q43 ; tableaux A et A2',
      'Sertoli ou Leydig : le piège classique', 'Cours 9, p. 7-9 et 21-25',
      `<ul><li>« Ne correspond pas à Sertoli » : récepteurs à la <b>LH</b>, facteur de décapacitation (épididyme).</li><li>« Ne correspond pas à Leydig » : <b>jonctions tight</b>.</li><li>Sertoli : FSH, ABP, inhibine, activine, AMH, jonctions tight, spermiation, noyau euchromatique à nucléole.</li><li>Leydig : LH, testostérone, REL, mitochondries tubulaires, cristalloïdes de Reinke.</li></ul>`),
    F('urinaire', 6, 'Août 2017 Q37 ; août 2018 Q37, 39 ; janvier 2018 Q37, 38 ; V/F cellules juxtaglomérulaires',
      'Glomérule et labyrinthe basal', 'Cours 8, p. 13-39',
      `<ul><li>Feuillet viscéral : <b>podocytes</b>. EPO : cellules du lacis (mésangiales externes) selon le cours.</li><li>Sans labyrinthe basal : <b>macula densa</b>, cellules claires des collecteurs, donc tubes de Bellini.</li><li>Lamina densa : collagène IV en mailles.</li><li>Juxtaglomérulaires : CML modifiées de l'artériole afférente, rénine (pas d'angiotensine II), libérée si la pression baisse.</li></ul>`),
    F('lymphoide', 9, 'Août 2017 Q57, 58, 59, 60, 63, 64, 65 ; août 2018 Q57, 58, 60 ; janvier 2018 Q58, 61',
      'Rate, ganglion, thymus : les zones', 'Cours 11, p. 10-41',
      `<ul><li>Zone T du ganglion : <b>paracortex</b> (tombé trois fois). Zone T de la rate : manchon autour de l'<b>artère centrale</b>.</li><li>Pulpe blanche : artères centrales. Pulpe rouge : Billroth, sinusoïdes <b>sanguins</b>, fer, hématopoïèse embryonnaire.</li><li>Corps de Hassal : <b>médullaire</b> du thymus uniquement. Cellules nurses : thymus, pas ganglion.</li><li>Pas spécialisés dans les IgA : les ganglions ; producteurs d'IgA : plaques de Peyer, amygdales, appendice, MALT.</li></ul>`),
    F('buccale', 8, 'Août 2018 Q11, 12 ; V/F canaux striés, organe adamantin, dentine (janvier 2018), papilles et amygdales pharyngées (août 2018)',
      'Cavité buccale : ce qui tombe', 'Cours 3',
      `<ul><li>Parotide : 95 % séreux, adipocytes, amylase ; mais c'est la <b>sous-maxillaire</b> qui fait 70 % de la salive.</li><li>Canaux striés : cylindriques simples, labyrinthe basal constant, transit des IgA.</li><li>Organe adamantin : présent pour les dents de lait, disparaît à l'éruption, ne forme pas le ligament.</li><li>Dentine : odontoblastes, fibres de Tomes, formée toute la vie.</li><li>Papilles circumvallées : en V lingual postérieur, glandes de von Ebner.</li><li>Amygdales : pas d'irrigation lymphatique afférente ; la pharyngée est ciliée (végétations).</li></ul>`),
    // ---------- Transversal : tableaux d'examen
    F('endocrine', null, 'Tableaux de cellules (séries A et A2), liste « Indiquer le type cellulaire » (août 2017, janvier 2018)',
      'Qui produit quoi ? (tableaux et mots mystères)', 'Tableaux histo spéciale ; Goat p. 63-66 et 116-117',
      `<table><tr><th>Produit</th><th>Cellule</th></tr>
      <tr><td>Rénine</td><td>Juxtaglomérulaires</td></tr><tr><td>EPO</td><td>Mésangiales externes (lacis)</td></tr>
      <tr><td>Aquaporines-2</td><td>Cellules de Bellini (claires)</td></tr><tr><td>ABP, activine, inhibine</td><td>Sertoli</td></tr>
      <tr><td>Fibrinogène, VLDL</td><td>Hépatocytes</td></tr><tr><td>Caroténoïdes (vit. A)</td><td>Ito</td></tr>
      <tr><td>Ivoire / émail</td><td>Odontoblastes / adamantoblastes</td></tr><tr><td>Profilaggrine</td><td>Kératinocytes</td></tr>
      <tr><td>POMC I / II</td><td>Mélanotropes / adrénocorticotropes</td></tr><tr><td>Calcitonine / PTH</td><td>Cellules C / principales de la parathyroïde</td></tr>
      <tr><td>Glucagon</td><td>Cellules alpha des îlots</td></tr><tr><td>Catécholamines</td><td>Médullosurrénale</td></tr>
      <tr><td>IGF-binding protein</td><td>Déciduales</td></tr><tr><td>Présure (chymosine)</td><td>Principales de l'estomac</td></tr>
      <tr><td>Proélastase, trypsinogène</td><td>Acineuses pancréatiques</td></tr><tr><td>Urogastrone (EGF), défensines</td><td>Paneth</td></tr>
      <tr><td>Facteur intrinsèque</td><td>Bordantes</td></tr><tr><td>CC16</td><td>Clara</td></tr>
      <tr><td>Mélatonine</td><td>Épiphysaires (pinéalocytes)</td></tr><tr><td>Androstènedione</td><td>Paralutéiniques</td></tr>
      <tr><td>Carnitine, facteur de décapacitation</td><td>Épididyme</td></tr><tr><td>Zygotène</td><td>Spermatocytes I</td></tr></table>`)
  ] });

  // Thèmes : clé courte et questions d'annales rattachées (mode Incontournables, lien « Voir la fiche »).
  const THEMES = {
    'Voies spermatiques et glandes annexes': ['spermvoies', 'a17_44 a17_45 a17_47 a17_48 a18_44 a18_45 a18_47 a18_48 j18_44 j18_47 va18_11a va18_11b va18_11c vj18b_4a vj18b_4b vj18b_4c'],
    'Ovaire : follicules, méiose et corps jaune': ['ovaire', 'a17_49 a17_50 a17_51 a17_53 a18_49 a18_50 a18_51 a18_53 j18_49 j18_50 j18_53'],
    "L'intestin : segments et glandes de Lieberkühn": ['intestin', 'a17_16 a17_17 a17_18 a17_20 a17_62 a18_16 a18_17 a18_18 a18_20 va18_2a va18_2b va18_2c vj18b_5a vj18b_5b vj18b_5c'],
    'Zonation du rein': ['reinzones', 'a17_36 a17_38 a17_40 a17_41 a18_36 a18_38 a18_40 a18_41'],
    'Foie et voies biliaires': ['foie', 'a17_21 a17_22 a18_21 a18_22 a18_24 vj18_5a vj18_5b vj18_5c vj18b_3c va18_8a va18_8b va18_8c'],
    'Utérus, col et cellules déciduales': ['uterus', 'a17_54 a17_55 a17_56 a17_61 a18_54 j18_55 va18_9a va18_9b va18_9c vj18_2a vj18_2b vj18_2c'],
    "L'arbre respiratoire : glandes, cartilage, muscle": ['arbreresp', 'a17_31 a17_32 a17_34 a18_31 a18_34 j18_31 j18_32'],
    'Cellules respiratoires à connaître': ['cellresp', 'a17_33 a17_35 a18_32 a18_33 a18_35 vj18_8a vj18_8b vj18_8c va18_4a va18_4b va18_4c'],
    'Hypophyse : régulations et pièges': ['hypophyse', 'a17_27 a17_29 a17_30 a18_27 a18_28 a18_29 vj18_3a vj18_3b vj18_3c'],
    "L'estomac : glandes et cellules": ['estomac', 'a17_13 a17_14 a17_15 a18_13 a18_14 a18_15'],
    'Endothélium et capillaires': ['endothelium', 'a17_1 a17_2 a17_3 a17_4 a18_1 a18_2 a18_3 a18_4'],
    'Peaux fines, peaux épaisses et glandes sudoripares': ['peautypes', 'a17_6 a17_9 a18_6 a18_9 vj18_1a vj18_1b vj18_1c va18_1a va18_1b va18_1c'],
    'Mélanocytes et cellules de Langerhans': ['melanocytes', 'a17_5 a17_7 a17_8 a18_7 a18_8'],
    'Spermatogenèse : phases et divisions': ['spermatogenese', 'a17_42 a17_46 a18_42 a18_46 j18_46 va18_10a va18_10b va18_10c'],
    'Sertoli ou Leydig : le piège classique': ['sertoli', 'a17_43 a18_43 j18_43'],
    'Glomérule et labyrinthe basal': ['glomerule', 'a17_37 a18_37 a18_39 j18_37 j18_38 va18_12a va18_12b va18_12c'],
    'Rate, ganglion, thymus : les zones': ['lymphozones', 'a17_57 a17_58 a17_59 a17_60 a17_63 a17_64 a17_65 a18_57 a18_58 a18_60 j18_58'],
    'Cavité buccale : ce qui tombe': ['buccale', 'a18_11 a18_12 vj18_7a vj18_7b vj18_7c vj18_4a vj18_4b vj18_4c vj18b_1a vj18b_1b vj18b_1c va18_5a va18_5b va18_5c va18_6a va18_6b va18_6c'],
    'Qui produit quoi ? (tableaux et mots mystères)': ['quiproduit', '']
  };
  HISTO.fiches.forEach(f => {
    const t = THEMES[f.title];
    if (t) { f.key = t[0]; f.ids = t[1].split(' ').filter(Boolean); }
  });
})();
