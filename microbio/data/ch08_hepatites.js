MB.add({
  id: 'hep', n: 8, group: 'Virus d\'intérêt médical', title: 'Hépatites virales A, B, C, D, E', stars: 3,
  exam: '6 questions entières sur 74 : le chapitre le plus interrogé', src: 'Cours 3, diapositives 2 à 53',
  synth: `
<h2>1. Tableau comparatif : la base de toutes les questions</h2>
<div class="tbl-wrap"><table class="tbl">
<tr><th></th><th>VHA</th><th>VHB</th><th>VHC</th><th>VHD</th><th>VHE</th></tr>
<tr><td>Famille</td><td>Picornaviridae (Hepatovirus), ARN, nu</td><td>Hepadnaviridae, <b>ADN</b> circulaire partiellement double brin, enveloppé</td><td>Flaviviridae, ARN simple brin +, enveloppé</td><td>Deltavirus, ARN, <b>défectif</b></td><td>Hepevirus, ARN, nu</td></tr>
<tr><td>Transmission</td><td><b>Féco-orale</b> +++</td><td><b>Sexuelle</b>, parentérale, mère-enfant</td><td><b>Sanguine</b> +++</td><td>Parentérale, sexuelle (comme VHB)</td><td>Féco-orale ; alimentaire (porc) en pays industrialisés</td></tr>
<tr><td>Incubation</td><td>15-45 j</td><td>30-120 j</td><td>15-90 j</td><td>30-45 j</td><td>10-40 j</td></tr>
<tr><td>Chronicité</td><td><b>Jamais</b></td><td>Oui (selon l'âge)</td><td><b>65-85 %</b></td><td>Surtout si surinfection</td><td>Seulement chez l'immunodéprimé</td></tr>
<tr><td>Fulminante</td><td>3/1000</td><td>≈ 1 %</td><td>Exceptionnelle</td><td>≈ 5 %, 10× plus que les autres</td><td><b>Femme enceinte, 3<sup>e</sup> trimestre (mortalité ≈ 20 %)</b></td></tr>
<tr><td>Vaccin</td><td>Oui</td><td>Oui</td><td><b>Non</b></td><td>Celui du VHB protège</td><td>Non (en Belgique)</td></tr>
</table></div>

<h2>2. Hépatite A</h2>
<ul>
<li>Virus nu, capside très stable, <b>un seul sérotype</b>, strictement humain, très résistant dans l'environnement.</li>
<li>Transmission féco-orale (eau, aliments, mains, pratiques sexuelles oro-anales) ; <b>contagiosité avant les symptômes</b> (excrétion massive dans les selles).</li>
<li>≈ 40 % des hépatites aiguës ; souvent asymptomatique chez l'enfant ; gravité qui augmente avec l'âge.</li>
<li>Clinique : phase pré-ictérique (asthénie, anorexie, douleur de l'hypochondre droit, syndrome pseudo-grippal) puis ictère (selles décolorées, urines foncées). Évolution favorable en 10-15 jours, rechutes possibles, <b>jamais de chronicité</b>.</li>
<li>Prévention : hygiène, vaccin inactivé (2 doses à 6-12 mois d'intervalle, protection ≥ 10 ans).</li></ul>

<h2>3. Hépatite B</h2>
<div class="grid2">
<div class="box"><h4>Structure et marqueurs</h4><ul>
<li><b>Particule de Dane</b> (42 nm) = virion complet ; sphères et tubules d'antigène vides en excès</li>
<li><b>AgHBs</b> : enveloppe (surface)</li>
<li><b>AgHBc</b> : core (non détecté dans le sérum) ; <b>AgHBe</b> : marqueur de réplication</li>
<li>8 génotypes ; l'ADN est stabilisé en <b>cccDNA dans le noyau</b> de l'hépatocyte</li></ul></div>
<div class="box"><h4>Transmission et épidémiologie</h4><ul>
<li>Virémie très élevée (10<sup>8</sup>/mL) ; parentérale (transfusion, drogues, soins)</li>
<li><b>Sexuelle : mode principal dans les pays de basse endémie</b> (&lt; 2 % : Europe de l'Ouest)</li>
<li>Haute endémie (&gt; 8 % : Asie du Sud-Est, Afrique subsaharienne) : <b>mère-enfant</b> et petite enfance</li>
<li>400 millions de porteurs, 600 000 décès/an</li></ul></div>
</div>
<h3>Risque de chronicité selon l'âge (AgHBs &gt; 6 mois)</h3>
<figure class="fig"><svg viewBox="0 0 760 170" role="img" aria-label="Risque de chronicité de l'hépatite B selon l'âge">
<text x="10" y="40" class="s-ink" font-size="14">Nouveau-né</text><rect x="210" y="25" width="450" height="22" rx="4" class="s-acc"/><text x="670" y="41" class="s-acc" font-size="14" font-weight="600">90 %</text>
<text x="10" y="80" class="s-ink" font-size="14">Enfant de moins de 5 ans</text><rect x="210" y="65" width="125" height="22" rx="4" class="s-warn"/><text x="345" y="81" class="s-warn" font-size="14" font-weight="600">20 à 30 %</text>
<text x="10" y="120" class="s-ink" font-size="14">Adulte de moins de 50 ans</text><rect x="210" y="105" width="38" height="22" rx="4" class="s-nav"/><text x="258" y="121" class="s-nav" font-size="14" font-weight="600">5 à 10 %</text>
<text x="10" y="160" class="s-ink" font-size="14">Plus de 50 ans, immunodéprimé</text><rect x="210" y="145" width="150" height="22" rx="4" class="s-mut"/><text x="370" y="161" class="s-mut" font-size="14" font-weight="600">≈ 30 %</text>
</svg><figcaption>Plus l'infection est précoce, plus le risque de chronicité est élevé ; d'où la prévention de la transmission périnatale.</figcaption></figure>
<p><b>Infection aiguë</b> : incubation 4 à 28 semaines (souvent 2-5 mois) ; 90 % asymptomatique ; 10 % forme ictérique ; rarement fulminante. <b>Formes chroniques</b> (5 phases non séquentielles) : immunotolérance (AgHBe +, charge virale élevée, très contagieux), hépatite chronique AgHBe +, portage inactif, hépatite chronique AgHBe − (mutant, réplication intense), perte de l'AgHBs. Complications : <b>cirrhose</b> (homme, origine africaine, alcool, co-infections VIH/VHD/VHC) et <b>carcinome hépatocellulaire</b> (le VHB agit comme oncogène ; risque lié à la charge virale).</p>
<h3>Lire une sérologie d'hépatite B</h3>
<div class="tbl-wrap"><table class="tbl">
<tr><th>AgHBs</th><th>Anti-HBc</th><th>Anti-HBs</th><th>Interprétation</th></tr>
<tr><td>−</td><td>−</td><td>−</td><td>Jamais infecté, non vacciné : <b>à vacciner</b></td></tr>
<tr><td>−</td><td>−</td><td><b>+</b></td><td><b>Vacciné</b> (le vaccin ne contient que l'AgHBs : pas d'anti-HBc)</td></tr>
<tr><td>−</td><td><b>+</b></td><td><b>+</b></td><td><b>Infection ancienne guérie</b> (immunité naturelle)</td></tr>
<tr><td><b>+</b></td><td>+ (IgM)</td><td>−</td><td>Hépatite B <b>aiguë</b></td></tr>
<tr><td><b>+</b></td><td>+ (IgG)</td><td>−</td><td>Hépatite B <b>chronique</b> si AgHBs &gt; 6 mois ; AgHBe + = réplication active, très contagieux</td></tr>
</table></div>
<div class="callout mnemo"><b>Repère</b><b>Anti-HBc = a rencontré le virus</b> (jamais après vaccin). <b>Anti-HBs = protégé</b> (vaccin ou guérison). <b>AgHBs = virus présent</b>. <b>AgHBe = virus qui se réplique</b>.</div>
<details class="case"><summary>Un infirmier se pique avec l'aiguille d'un patient : AgHBs +, anti-HBc +, anti-HBs −, AgHBe +. Que conclure ? (examen 2021)</summary>
<div class="ans">Le patient a une <b>hépatite B active</b> et répliquante (AgHBs et AgHBe +), donc très contagieuse. On contrôle le <b>statut sérologique de l'infirmier</b>, normalement vacciné (obligation légale) : s'il a des anti-HBs protecteurs, pas de traitement. L'anti-HBc ne signe ni une guérison ni une vaccination, et n'a rien à voir avec l'hépatite C.</div></details>
<p><b>Traitement</b> : aiguë = repos, pas d'alcool ; fulminante = symptomatique, greffe, antiviraux ; chronique = interférons et analogues nucléos(t)idiques. <b>Prévention</b> : vaccination <b>obligatoire par arrêté royal (1999)</b> pour les travailleurs exposés au sang (laboratoire, infirmières, médecins, embaumeurs) ; sérothérapie (immunoglobulines) ; limitation des actes à risque.</p>

<h2>4. Hépatite C</h2>
<ul>
<li>Flaviviridae, ARN simple brin positif enveloppé ; <b>6 génotypes</b> ; pas d'effet cytopathique : la sévérité des lésions dépend de la réponse immunitaire.</li>
<li>Transmission essentiellement <b>sanguine</b> (aiguilles, transfusion, matériel) ; piqûre accidentelle : 1-10 % ; sexuelle faible (plus élevée chez les HSH) ; mère-enfant ≈ 5 % ; inconnue dans 20-30 %.</li>
<li>58 millions de cas chroniques. Aiguë : 90 % peu symptomatique ; <b>65-85 % de chronicité</b>.</li>
<li><b>Hépatite chronique la plus fréquente</b>, souvent asymptomatique, parfois asthénie très invalidante ; transaminases normales n'excluent pas la fibrose ; cirrhose dans 20 % après 10-30 ans.</li>
<li>Antiviraux directs : <b>guérison de 95 %</b> des patients. <b>Aucun vaccin.</b></li></ul>
<div class="callout trap"><b>Piège (2022)</b>« Une vaccination contre l'hépatite C est fortement recommandée après 65 ans » : faux, <b>il n'existe pas de vaccin</b> contre le VHC.</div>

<h2>5. Hépatite D (Delta)</h2>
<p>Virus <b>défectif</b> : il a besoin de l'AgHBs du VHB pour s'assembler. Il n'infecte donc que des personnes porteuses du VHB.</p>
<div class="grid2">
<div class="box"><h4>Co-infection (B et D en même temps)</h4>Hépatites aiguës généralement <b>spontanément résolutives</b> ; chronicité du VHD &lt; 5 %.</div>
<div class="box" style="border-color:var(--accent)"><h4>Surinfection (D chez un porteur chronique de B)</h4>Hépatite aiguë <b>sévère</b>, incubation courte ; <b>chronicité &gt; 80 %</b> ; évolution vers la <b>cirrhose</b>. Plus grave que la co-infection.</div>
</div>
<p>Épidémiologie calquée sur le VHB (bassin amazonien, méditerranéen, Afrique centrale) ; 10 millions de cas. Pas de vaccin spécifique : <b>le vaccin anti-VHB protège</b>.</p>

<h2>6. Hépatite E</h2>
<div class="grid2">
<div class="box"><h4>Génotypes 1 et 2</h4>Réservoir <b>strictement humain</b>, féco-oral, pays en développement, épidémies (camps de réfugiés, zones de conflit).</div>
<div class="box"><h4>Génotypes 3 et 4</h4>Réservoir <b>humain et animal</b> (suidés : porc, sanglier), transmission <b>alimentaire</b> ; <b>génotype 3 dans nos régions</b>.</div>
</div>
<p>Clinique proche de l'hépatite A ; symptomatique surtout entre 15 et 40 ans. <b>Femme enceinte</b> : hépatite fulminante plus fréquente, mortalité jusqu'à ≈ 20 % au 3<sup>e</sup> trimestre. Diagnostic : sérologie, RT-PCR.</p>
`,
  series: [
    [
      { k: 'vraie', q: 'Au sujet des hépatites virales :', annale: 'Examen 2021, Q6 (corrigé officiel)', src: 'Cours 3, diapositives 17, 30, 43, 48 et 12',
        o: ['Le virus de l\'hépatite C est un virus enveloppé, à ARN simple brin de polarité positive, appartenant à la famille des Togaviridae.', 'Dans les pays en développement, les cas d\'hépatite E sont surtout dus au génotype 3 du virus, dont le réservoir est strictement humain (transmission féco-orale).', 'La surinfection, par le Deltavirus, d\'un patient déjà atteint d\'hépatite B chronique est plus sévère que lorsque le patient est infecté simultanément par les deux virus.', 'Dans le cycle de réplication du virus HBV, des enzymes cellulaires stabilisent le génome viral en « covalently closed circular DNA » ou cccDNA dans le cytoplasme de l\'hépatocyte.', 'Les formes chroniques de l\'hépatite A sont difficiles à traiter et évoluent dans 15 % des cas vers un hépatocarcinome.'],
        a: 2, exp: '<b>Vrai</b> : surinfection = forme sévère, chronicité &gt; 80 %, cirrhose. Le VHC est un <b>Flaviviridae</b> ; dans les pays en développement ce sont les génotypes <b>1 et 2</b> (le 3 a un réservoir animal) ; le cccDNA est dans le <b>noyau</b> ; l\'hépatite A ne devient <b>jamais</b> chronique.' },
      { k: 'une', q: 'Un infirmier se pique avec une aiguille. Le statut sérologique du patient préalablement prélevé avec cette aiguille est le suivant : AgHBs positif, anti-HBc positif, anti-HBs négatif, AgHBe positif. Quelle est la proposition la plus adéquate ?', annale: 'Examen 2021, Q13 (corrigé officiel)', src: 'Cours 3, diapositives 17 à 28',
        o: ['Le patient ayant des anticorps anti-HBc, il a eu une infection par le virus de l\'hépatite B qui est à présent résolue, et l\'infirmier n\'a donc pas à craindre une infection par ce virus.', 'Le patient a une hépatite B active (AgHBs et AgHBe positifs) et une hépatite C résolue (anti-HBc positif) : l\'infection par le virus de l\'hépatite C n\'est pas à craindre par l\'infirmier.', 'Le patient ayant des AgHBs et AgHBe, il a probablement une hépatite B active. Une sérologie peut être réalisée suite au contact à risque pour vérifier le statut sérologique de l\'infirmier, qui a normalement dû être vacciné dans le cadre de sa profession.', 'Le patient ayant des AgHBs et AgHBe, il a probablement une hépatite B active et un traitement doit être administré sans tarder à l\'infirmier.', 'Le patient ayant des anticorps anti-HBc, il a probablement été vacciné contre l\'hépatite B et l\'infirmier n\'a donc pas à craindre une infection par ce virus.'],
        a: 2, exp: 'AgHBs et AgHBe positifs = hépatite B <b>active</b> et répliquante. L\'infirmier est en principe vacciné (arrêté royal) : on vérifie ses anti-HBs avant toute décision. L\'anti-HBc indique un contact avec le virus (jamais une vaccination), et concerne le VHB, pas le VHC.' },
      { k: 'fausse', q: 'Au sujet de l\'hépatite B :', annale: 'Examen 2022, Q2', src: 'Cours 3, diapositives 18 à 28',
        o: ['La vaccination du personnel de santé contre le HBV est obligatoire et fait d\'ailleurs l\'objet d\'un arrêté royal.', 'La surinfection d\'un patient atteint d\'hépatite B chronique par le Deltavirus est plus sévère que lorsque le patient est infecté simultanément par les deux virus.', 'L\'évolution de l\'infection vers une forme chronique est plus élevée chez les enfants de moins de 5 ans que chez les adultes de moins de 50 ans.', 'La présence d\'anticorps anti-HBs et anti-HBc dans le sérum d\'un patient indique une infection résolue par le virus de l\'hépatite B.', 'La transmission parentérale (sang contaminé : contexte professionnel, transfusion ou injection de drogues) est le principal mode de transmission dans les pays de basse endémie.'],
        a: 4, exp: '<b>Faux</b> : dans les pays de basse endémie (Europe de l\'Ouest), le mode principal est la transmission <b>sexuelle</b> (à l\'âge adulte, avec la drogue IV). La transmission mère-enfant domine en haute endémie.' },
      { k: 'fausse', q: 'Au sujet des hépatites virales :', annale: 'Examen 2022 (2e session), Q4', src: 'Cours 3, diapositives 7 à 51',
        o: ['L\'hépatite A est une maladie infectieuse aiguë du foie provoquée par un virus. Elle se transmet principalement par voie féco-orale ou alimentaire et se distingue aussi de l\'hépatite B ou C par le fait qu\'elle ne devient jamais chronique.', 'Cliniquement, l\'hépatite E ressemble à l\'hépatite A, mais chez la femme enceinte la maladie est plus souvent grave et associée à un syndrome clinique appelé « hépatite fulminante ». Les femmes enceintes, en particulier au cours du troisième trimestre, présentent une élévation du taux de mortalité de la maladie jusqu\'à environ 20 %.', 'Le Deltavirus est un virus défectif. Sa transmission peut se produire soit par le biais d\'une infection simultanée par le HBV (co-infection), soit par infection d\'une personne déjà porteuse du virus de l\'hépatite B (surinfection). Dans ce dernier cas, les formes sont plus sévères avec risque d\'évolution vers la cirrhose.', 'L\'hépatite C est la plus fréquente des hépatites chroniques. Souvent asymptomatique, elle peut néanmoins s\'accompagner d\'asthénie très invalidante, raison pour laquelle une vaccination est fortement recommandée chez les individus de plus de 65 ans.', 'Le virus de l\'hépatite B est le plus souvent transmis par la mère à l\'enfant lors de la naissance et de l\'accouchement, ou par contact avec du sang ou d\'autres liquides biologiques dans le cadre de relations sexuelles avec un partenaire infecté, d\'injections à risque ou d\'une exposition à des instruments tranchants ou piquants.'],
        a: 3, exp: '<b>Faux</b> : il n\'existe <b>aucun vaccin</b> contre l\'hépatite C. Le traitement par antiviraux directs guérit ≈ 95 % des patients. Le début de la phrase (hépatite chronique la plus fréquente, asthénie invalidante) est exact.' },
      { k: 'fausse', q: 'Hépatites virales :', annale: 'Examen juin 2023, Q15', src: 'Cours 3',
        o: ['Le Deltavirus est un virus défectif. Transmission soit par co-infection avec le HBV, soit par surinfection chez un porteur du HBV ; dans ce dernier cas, formes plus sévères avec risque de cirrhose.', 'Cliniquement, l\'hépatite E ressemble à l\'hépatite A, mais chez la femme enceinte elle est plus souvent grave, avec hépatite fulminante et mortalité pouvant atteindre environ 20 % (surtout au 3e trimestre).', 'Le virus de l\'hépatite B se transmet de la mère à l\'enfant à la naissance ou à l\'accouchement, ou par contact avec du sang ou des liquides biologiques (rapports sexuels, injections à risque, instruments tranchants ou piquants).', 'L\'hépatite C est la plus fréquente des hépatites chroniques. Souvent asymptomatique, elle peut s\'accompagner d\'asthénie très invalidante. La transmission est majoritairement sanguine.', 'L\'hépatite A est une maladie infectieuse du foie transmise surtout par voie féco-orale ou alimentaire. Les formes chroniques d\'hépatite A sont difficiles à traiter et évoluent dans 15 % des cas vers un hépatocarcinome.'],
        a: 4, exp: '<b>Faux</b> : l\'hépatite A <b>n\'évolue jamais vers la chronicité</b>. Ce distracteur revient dans plusieurs sessions (2021, 2023).' }
    ],
    [
      { k: 'une', q: 'Sérologie d\'un étudiant en médecine : AgHBs −, anti-HBc −, anti-HBs + (120 UI/L). Interprétation ?', src: 'Cours 3, diapositive 26',
        o: ['Hépatite B aiguë', 'Hépatite B chronique', 'Infection ancienne guérie', 'Vaccination efficace', 'Absence d\'immunité'],
        a: 3, exp: 'Anti-HBs seuls : <b>immunité vaccinale</b>. Le vaccin ne contient que l\'AgHBs, il n\'induit pas d\'anti-HBc. Une infection guérie donnerait anti-HBs <b>et</b> anti-HBc.' },
      { k: 'fausse', q: 'Hépatite A :', src: 'Cours 3, diapositives 4 à 15',
        o: ['Le virus est strictement humain et très résistant dans l\'environnement.', 'La contagion commence avant les symptômes.', 'Il n\'existe qu\'un seul sérotype.', 'La gravité augmente avec l\'âge.', 'Elle représente environ 5 % des hépatites aiguës.'],
        a: 4, exp: '<b>Faux</b> : l\'hépatite A représente environ <b>40 %</b> des hépatites aiguës, sur un mode endémique ou épidémique.' },
      { k: 'vraie', q: 'Hépatite D :', src: 'Cours 3, diapositives 40 à 45',
        o: ['Le VHD peut se répliquer seul, sans l\'aide du VHB.', 'La co-infection B et D guérit souvent : moins de 5 % de chronicité.', 'La surinfection évolue vers la chronicité dans moins de 10 % des cas.', 'Un vaccin spécifique anti-VHD est disponible et recommandé.', 'Le diagnostic se recherche surtout chez les patients AgHBs négatifs.'],
        a: 1, exp: '<b>Vrai</b>. Le VHD est <b>défectif</b> ; la surinfection devient chronique dans <b>&gt; 80 %</b> ; c\'est le vaccin anti-VHB qui protège ; on le recherche chez les porteurs de l\'<b>AgHBs</b>.' },
      { k: 'fausse', q: 'Hépatite C :', src: 'Cours 3, diapositives 29 à 39',
        o: ['Le virus est un Flaviviridae avec 6 génotypes.', 'La transmission lors d\'une piqûre accidentelle survient dans 1 à 10 % des cas.', '65 à 85 % des infections aiguës deviennent chroniques.', 'Des transaminases normales n\'excluent pas des lésions hépatiques.', 'Le virus a un effet cytopathique direct, indépendant de l\'immunité.'],
        a: 4, exp: '<b>Faux</b> : le VHC n\'a <b>pas d\'effet cytopathique</b> ; la sévérité des lésions dépend du système immunitaire (élimination des cellules infectées, effets délétères sur les cellules saines).' },
      { k: 'fausse', q: 'Hépatite E :', src: 'Cours 3, diapositives 46 à 52 ; annale 2022 Q6',
        o: ['Les génotypes 1 et 2 sont strictement humains.', 'Les génotypes 3 et 4 ont un réservoir animal (suidés).', 'Dans nos régions, les cas sont surtout liés au génotype 3.', 'Des épidémies surviennent dans les camps de réfugiés et zones de conflit.', 'L\'hépatite E est fréquemment chronique chez l\'adulte immunocompétent.'],
        a: 4, exp: '<b>Faux</b> : comme l\'hépatite A, l\'hépatite E est une hépatite <b>aiguë</b> ; la chronicité ne s\'observe que chez l\'<b>immunodéprimé</b>.' }
    ],
    [
      { k: 'fausse', q: 'Phases de l\'hépatite B chronique :', src: 'Cours 3, diapositive 24',
        o: ['La phase d\'immunotolérance associe AgHBe +, charge virale et contagiosité élevées, peu ou pas de fibrose.', 'Le portage inactif s\'accompagne de transaminases normales et d\'une réplication faible.', 'La forme AgHBe négative correspond à un échappement viral avec réplication fulgurante.', 'La perte de l\'AgHBs s\'accompagne d\'une amélioration histologique.', 'Ces cinq phases se succèdent toujours dans le même ordre.'],
        a: 4, exp: '<b>Faux</b> : le cours précise que ces 5 phases sont <b>non séquentielles</b>.' },
      { k: 'une', q: 'Une femme de 30 ans, immunocompétente, contracte une hépatite B aiguë. Quel est son risque approximatif d\'évolution vers la chronicité ?', src: 'Cours 3, diapositive 23',
        o: ['Environ 90 %', '20 à 30 %', '5 à 10 %', 'Environ 30 %', 'Nul : l\'adulte élimine toujours le virus'],
        a: 2, exp: 'Adulte de moins de 50 ans : <b>5 à 10 %</b>. Nouveau-né ≈ 90 %, enfant de moins de 5 ans 20-30 %, plus de 50 ans et immunodéprimé ≈ 30 %.' },
      { k: 'fausse', q: 'Complications de l\'hépatite B :', src: 'Cours 3, diapositive 25',
        o: ['La cirrhose complique la forme chronique active.', 'Le sexe masculin, l\'origine africaine et l\'alcool sont des facteurs de risque de cirrhose.', 'Le VHB agit comme oncogène sur le génome de l\'hépatocyte.', 'Le risque de carcinome augmente avec la charge virale.', 'Le carcinome n\'apparaît qu\'en cas de co-infection par le VHC.'],
        a: 4, exp: '<b>Faux</b> : le VHB seul est oncogène, au décours d\'une infection chronique avec production continue de virions depuis au moins 2 ans. Les co-infections aggravent mais ne sont pas nécessaires.' },
      { k: 'vraie', q: 'Prévention de l\'hépatite B :', src: 'Cours 3, diapositive 28',
        o: ['La vaccination anti-VHB des soignants est recommandée mais non obligatoire en Belgique.', 'La vaccination est obligatoire (arrêté royal) pour les travailleurs exposés au sang.', 'Le vaccin anti-VHB ne confère aucune protection contre le VHD.', 'Une vaccination efficace se traduit par l\'apparition d\'anticorps anti-HBc.', 'La sérothérapie (immunoglobulines) n\'a aucune place dans la prévention.'],
        a: 1, exp: '<b>Vrai</b> : laboratoire, infirmières, médecins, embaumeurs. Le vaccin anti-VHB <b>protège aussi contre le VHD</b> (défectif) ; le vaccin induit des anti-<b>HBs</b> (jamais d\'anti-HBc) ; la sérothérapie (immunoglobulines) fait partie de la prévention.' },
      { k: 'fausse', q: 'Hépatite A : prophylaxie et clinique.', src: 'Cours 3, diapositives 10 à 15',
        o: ['La phase pré-ictérique dure 1 à 3 semaines, avec asthénie et nausées.', 'La phase ictérique associe selles décolorées et urines foncées.', 'L\'hépatite fulminante est rare (3/1000) mais mortelle dans 80 %.', 'Le vaccin s\'administre en 2 injections à 6-12 mois d\'intervalle.', 'L\'ictère vient d\'une élimination accrue de bilirubine dans les selles.'],
        a: 4, exp: '<b>Faux</b> : l\'ictère résulte d\'un <b>défaut d\'élimination biliaire</b> : la bilirubine conjuguée reflue dans le sang et s\'élimine par les urines (urines foncées, selles décolorées).' }
    ],
    [
      { k: 'une', q: 'Un patient a : AgHBs −, anti-HBc +, anti-HBs +. Interprétation ?', src: 'Cours 3 ; annale 2022 Q2d',
        o: ['Hépatite B aiguë', 'Hépatite B chronique répliquante', 'Infection ancienne résolue', 'Vaccination seule', 'Hépatite C'],
        a: 2, exp: 'Anti-HBc (contact avec le virus) + anti-HBs (protection) sans AgHBs : <b>infection résolue</b>. Proposition corrigée vraie en 2022.' },
      { k: 'fausse', q: 'Transmission des hépatites :', src: 'Cours 3, diapositive 3',
        o: ['VHA : féco-orale principalement (eau, aliments).', 'VHB : materno-fœtale, sexuelle et parentérale.', 'VHC : parentérale principalement (drogues IV).', 'VHE : féco-orale, et alimentaire (porc) en Europe.', 'VHC : surtout sexuelle chez les couples hétérosexuels.'],
        a: 4, exp: '<b>Faux</b> : le risque sexuel du VHC est <b>faible</b> chez les hétérosexuels (plus élevé chez les HSH : rapports traumatiques, drogues). La voie principale est sanguine.' },
      { k: 'fausse', q: 'Physiopathologie de l\'hépatite B : réactions immunes.', src: 'Cours 3, diapositive 21',
        o: ['Une réponse forte donne une forme aiguë avec guérison, parfois une hépatite fulminante.', 'Une réponse faible mais adaptée donne une forme asymptomatique et une guérison.', 'Une réponse faible inadéquate mène à la persistance, à l\'hépatite chronique, à la cirrhose.', 'Une réponse nulle donne un portage chronique asymptomatique sans lésion.', 'Une réponse forte mène toujours à la chronicité.'],
        a: 4, exp: '<b>Faux</b> : une réponse forte élimine le virus (forme aiguë, guérison) au prix parfois d\'une nécrose massive (fulminante). C\'est la réponse <b>inadéquate</b> qui mène à la chronicité.' },
      { k: 'vraie', q: 'Hépatite E et grossesse :', src: 'Cours 3, diapositive 51 ; annale 2022 (2e session) Q4',
        o: ['L\'hépatite E est plus bénigne chez la femme enceinte que dans la population générale.', 'Les formes fulminantes sont plus fréquentes chez la femme enceinte, surtout au 3e trimestre.', 'Le risque de forme fulminante est maximal au 1er trimestre de grossesse.', 'En Belgique, la contamination se fait surtout par voie féco-orale interhumaine (génotype 1).', 'L\'incubation est courte, de 2 à 5 jours seulement.'],
        a: 1, exp: '<b>Vrai</b>. Le risque est maximal au <b>3e trimestre</b> ; en Belgique, c\'est le <b>génotype 3</b>, d\'origine animale et alimentaire (porc) ; l\'incubation est de <b>2 à 6 semaines</b> (moyenne 40 jours).' },
      { k: 'fausse', q: 'Hépatite C : traitement et évolution.', src: 'Cours 3, diapositives 35 à 39',
        o: ['Les traitements actuels guérissent environ 95 % des patients.', 'La fibrose hépatique régresse progressivement après guérison.', 'L\'évolution vers la cirrhose survient dans environ 20 % des cas après 10 à 30 ans.', 'L\'alcool, le VIH et le sexe masculin aggravent l\'évolution.', 'La guérison spontanée survient dans 90 % des infections aiguës.'],
        a: 4, exp: '<b>Faux</b> : seuls <b>15 à 35 %</b> guérissent spontanément ; 65 à 85 % passent à la chronicité.' }
    ]
  ]
});
