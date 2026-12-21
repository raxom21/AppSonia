MB.add({
  id: 'vih', n: 13, group: 'Virus d\'intérêt médical', title: 'VIH et infections du patient immunodéprimé', stars: 2,
  exam: '≈ 8 questions ou propositions sur 74 (immunodéprimé dans 3 sessions)', src: 'Cours 5, diapositives 68 à 91 ; synthèse transversale des cours 1 à 4',
  synth: `
<h2>1. Le virus</h2>
<div class="grid2">
<div class="box"><h4>Origine et classification</h4>Passage zoonotique du VIS (singe d'Afrique) vers les années 1920 (Kinshasa) ; premiers cas décrits en 1959 ; SIDA nommé en 1982 ; virus découvert en 1983 (Barré-Sinoussi, Montagnier). Retroviridae, ARN, enveloppé, 80-120 nm ; transcriptase inverse. <b>VIH-1</b> (groupes M, N, O, P ; M ≈ 90 %) et <b>VIH-2</b> (Afrique de l'Ouest, moins pathogène).</div>
<div class="box"><h4>Épidémiologie</h4>Monde (2025) : 41 millions de personnes vivant avec le VIH, 1,2 million de nouvelles infections, 570 000 décès. Belgique (2023) : 665 nouveaux diagnostics (1,8 par jour) ; 49 % hétérosexuels, 45 % HSH ; <b>32 % de diagnostics tardifs</b> ; 97 % des patients traités depuis 6 mois ont une charge virale contrôlée ; ≈ 1325 personnes non diagnostiquées.</div>
</div>
<p><b>Transmission</b> : sang, sperme, sécrétions vaginales, <b>lait maternel</b>, mère-enfant. <b>Pas</b> par baiser, étreinte, partage de nourriture ou piqûre de moustique. Cible : lymphocytes <b>T CD4</b> (récepteur CD4 et corécepteurs CCR5 ou CXCR4).</p>

<h2>2. Histoire naturelle</h2>
<figure class="fig"><svg viewBox="0 0 780 230" role="img" aria-label="Évolution des CD4 et de la charge virale">
<line x1="60" y1="190" x2="760" y2="190" class="k-mut" stroke-width="2"/><line x1="60" y1="190" x2="60" y2="20" class="k-mut" stroke-width="2"/>
<rect x="60" y="20" width="110" height="170" class="f-accsoft"/><rect x="170" y="20" width="420" height="170" class="f-soft"/><rect x="590" y="20" width="170" height="170" class="f-warnsoft"/>
<text x="70" y="40" class="s-acc" font-size="13" font-weight="600">Primo-infection</text><text x="300" y="40" class="s-nav" font-size="13" font-weight="600">Phase chronique (années)</text><text x="630" y="40" class="s-warn" font-size="13" font-weight="600">SIDA</text>
<path d="M60 60 C 90 60, 110 110, 170 95 S 520 85, 590 120 S 700 170, 760 182" fill="none" class="k-nav" stroke-width="4"/>
<path d="M60 185 C 85 50, 110 50, 140 140 S 450 150, 590 120 S 700 60, 760 50" fill="none" class="k-acc" stroke-width="4" stroke-dasharray="9 6"/>
<line x1="590" y1="160" x2="760" y2="160" class="k-warn" stroke-width="2" stroke-dasharray="4 4"/><text x="600" y="155" class="s-warn" font-size="12">CD4 &lt; 200/mm³</text>
<text x="70" y="214" class="s-nav" font-size="13">━ Lymphocytes T CD4</text><text x="260" y="214" class="s-acc" font-size="13">┅ Charge virale (ARN)</text>
</svg><figcaption>Sans traitement : pic viral et syndrome mononucléosique à la primo-infection, phase cliniquement latente mais biologiquement active, puis chute des CD4 et infections opportunistes.</figcaption></figure>
<div class="grid3">
<div class="box"><h4>Primo-infection (2-6 semaines)</h4>Syndrome pseudo-grippal, éruption maculo-papuleuse, pharyngite, polyadénopathies, diarrhée ; biologie : <b>syndrome mononucléosique</b>, thrombopénie, cytolyse. Traitement immédiat pour tous dès le diagnostic.</div>
<div class="box"><h4>Phase chronique</h4>La plus longue ; réplication virale constante ; adénopathies persistantes ; en fin de phase : zona, <b>leucoplasie chevelue</b>, candidoses, condylomes, cytopénies, fièvre, sueurs, amaigrissement, diarrhée.</div>
<div class="box"><h4>SIDA</h4>Manifestations opportunistes infectieuses ou tumorales liées à une immunodépression cellulaire avancée, en général <b>CD4 &lt; 200/mm³</b>.</div>
</div>

<h2>3. Diagnostic : la fenêtre sérologique</h2>
<div class="tl">
<div class="ev red"><span class="when">J0</span> Contamination</div>
<div class="ev"><span class="when">≈ J10</span> <b>ARN viral</b> (charge virale, PCR) détectable : seul marqueur de la primo-infection très précoce</div>
<div class="ev"><span class="when">≈ J17</span> <b>Antigène p24</b></div>
<div class="ev"><span class="when">≈ J23</span> <b>Anticorps</b></div>
<div class="ev"><span class="when">6 semaines</span> Test combiné de 4<sup>e</sup> génération (Ag p24 + anticorps) au laboratoire : fiable</div>
<div class="ev"><span class="when">3 mois</span> Autotest en pharmacie (anticorps seuls) : fiable</div>
</div>
<p><b>Démarche</b> : dépistage par test combiné 4<sup>e</sup> génération → <b>confirmation</b> par immunoblot (distingue VIH-1 et VIH-2) au laboratoire de référence sur un 2<sup>e</sup> prélèvement → si primo-infection suspectée, charge virale → bilan initial (CD4, charge virale, test de résistance). Le Western blot et l'agglutination au latex ne sont plus utilisés.</p>

<h2>4. Prévention</h2>
<ul><li><b>I = I</b> : Indétectable = Intransmissible. Une mère traitée à charge virale indétectable ne transmet pas le virus (en l'absence d'allaitement).</li>
<li><b>PrEP</b> (pré-exposition, remboursée en Belgique depuis 2017) : antirétroviral pris par une personne <b>non infectée</b> à haut risque ; 8727 utilisateurs en 2023, 99 % d'hommes.</li>
<li><b>PEP</b> (post-exposition) : 2242 personnes en 2023 ; chez les femmes, le viol est la circonstance la plus fréquente (71 %).</li></ul>

<h2>5. Le patient immunodéprimé : synthèse transversale</h2>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Agent</th><th>Ce qui change chez l'immunodéprimé</th><th>Chapitre</th></tr>
<tr><td>CMV</td><td><b>Rétinite</b> (principale cause de cécité du VIH+), colite, pneumonie</td><td>9</td></tr>
<tr><td>EBV</td><td><b>Leucoplasie orale chevelue</b> (production chronique), lymphomes non hodgkiniens, Hodgkin</td><td>9</td></tr>
<tr><td>HHV-8</td><td><b>Sarcome de Kaposi</b>, Castleman, lymphome des séreuses</td><td>9</td></tr>
<tr><td>VZV</td><td>Varicelle hémorragique polyviscérale, zona généralisé, mortalité accrue</td><td>9</td></tr>
<tr><td>Parvovirus B19</td><td><b>Érythroblastopénie profonde et durable</b> (pas de rash : pas d'anticorps)</td><td>10</td></tr>
<tr><td>HPV</td><td>Lésions plus fréquentes, étendues, dysplasies</td><td>10</td></tr>
<tr><td>Mpox</td><td>Formes graves, 15 % de mortalité au stade sida</td><td>10</td></tr>
<tr><td>P. aeruginosa</td><td><b>Ecthyma gangréneux</b> (ulcérations nécrotiques) lors de bactériémie du neutropénique</td><td>4</td></tr>
<tr><td>M. tuberculosis, MAC</td><td>Tuberculose miliaire et extra-pulmonaire, mycobactérioses disséminées</td><td>7</td></tr>
<tr><td>Bartonella</td><td><b>Angiomatose bacillaire</b>, péliose hépatique</td><td>6</td></tr>
<tr><td>Capnocytophaga</td><td>Septicémies graves après morsure (asplénie)</td><td>4</td></tr>
<tr><td>Listeria</td><td>Méningite, bactériémie</td><td>2</td></tr>
<tr><td>Pneumocoque</td><td>Infections invasives chez l'asplénique (vaccination)</td><td>1</td></tr>
<tr><td>SARS-CoV-2</td><td>Formes <b>sévères</b> plus fréquentes, surinfections fongiques (aspergillose, mucormycose)</td><td>11</td></tr>
</table></div>
<div class="callout trap"><b>Pièges des annales</b>« Les immunodéprimés ne sont pas à risque de COVID sévère » (2023), « la rétinite à <b>EBV</b> est la principale cause de cécité du VIH+ » (2023), « la plupart des cas de Mpox 2022 concernent des greffés rénaux » (2022), « le VIH se transmet par un baiser » (2023) : tous faux.</div>
<details class="case"><summary>Un homme a eu un rapport à risque il y a 12 jours. Il a de la fièvre, une pharyngite et une éruption. Le test combiné de 4<sup>e</sup> génération est négatif. Peut-on le rassurer ?</summary>
<div class="ans">Non. À J12, les anticorps (≈ J23) et souvent l'Ag p24 (≈ J17) ne sont pas encore détectables : il est dans la <b>fenêtre sérologique</b>. Une primo-infection est suspectée : il faut une <b>charge virale (ARN)</b>, positive dès ≈ J10, et refaire le test combiné à 6 semaines.</div></details>
`,
  series: [
    [
      { k: 'fausse', q: 'Au sujet des infections du patient immunodéprimé :', annale: 'Examen juin 2023, Q1', src: 'Cours 2, 3, 4 et 5',
        o: ['Le syndrome d\'immunodéficience acquise ou SIDA se définit par la survenue d\'infections opportunistes liées à une immunodépression cellulaire avancée, en général lorsque le taux de lymphocytes T CD4 est inférieur à 200/mm³.', 'Les patients immunodéprimés (cancer, VIH…) ne sont pas à risque de développer une forme sévère de la COVID-19 : la diminution de leur système immunitaire les préserve d\'une tempête cytokinique et de l\'ARDS.', 'Chez le patient immunodéprimé, l\'infection par le parvovirus B19 engendre une érythroblastopénie profonde en raison de l\'inefficacité de la réponse humorale et du tropisme du virus pour les précurseurs des globules rouges.', 'L\'ecthyma gangréneux est rare. Il provoque des ulcérations nécrotiques. Il est surtout associé à une septicémie à Pseudomonas aeruginosa chez des patients immunodéprimés avec neutropénie.', 'En cas d\'immunodépression, la varicelle est grave, avec des lésions cutanées hémorragiques et une dissémination du virus à tous les organes (atteinte polyviscérale). Les formes sont atypiques et la mortalité est accrue.'],
        a: 1, exp: '<b>Faux</b> : l\'immunodépression est un <b>facteur de risque</b> de forme sévère de COVID-19 (et d\'infections secondaires fongiques). Les quatre autres propositions sont exactes.' },
      { k: 'fausse', q: 'De nombreux agents infectieux engendrent des tableaux cliniques plus sévères lorsqu\'ils infectent des patients dont l\'immunité est compromise. À ce sujet :', annale: 'Examen 2022 (2e session), Q6', src: 'Cours 3, 4 et 5',
        o: ['Le cytomégalovirus (CMV), un herpesvirus de type 5, peut entraîner des infections dont la sévérité est variable. Un syndrome de mononucléose infectieuse est fréquent. Des rétinites ou des colites sévères peuvent se développer chez le patient VIH+.', 'La leucoplasie orale chevelue est une forme particulière d\'infection à EBV surtout rencontrée chez le patient VIH+. Elle se caractérise par des stries verticales blanchâtres sur les bords de la langue, résultant de la production chronique d\'EBV par les cellules épithéliales de la langue.', 'Une aplasie érythrocytaire chronique peut survenir chez les individus immunodéprimés infectés par le parvovirus B19.', 'Les affections opportunistes fréquemment documentées chez les patients VIH au stade sida sont, entre autres, les infections à CMV, la tuberculose et la maladie de Kaposi.', 'La plupart des cas de Monkeypox rapportés dans l\'épidémie qui a débuté en mai 2022 concernent des patients greffés rénaux sous traitement immunosuppresseur.'],
        a: 4, exp: '<b>Faux</b> : l\'épidémie de 2022 a touché majoritairement des <b>hommes ayant des rapports avec des hommes</b>, pas des greffés. Note : l\'annale décrivait la leucoplasie comme « une forme de primo-infection », ce qui est inexact (production chronique) ; la formulation a été corrigée ici.' },
      { k: 'vraie', q: 'Diagnostic du VIH : chronologie des marqueurs après contamination.', src: 'Cours 5, diapositive 90',
        o: ['Les anticorps apparaissent vers J10, avant même l\'ARN viral.', 'L\'antigène p24 est détectable avant l\'ARN viral plasmatique.', 'L\'ARN viral (J10) précède l\'antigène p24 (J17), puis les anticorps (J23).', 'L\'autotest en pharmacie est fiable 6 semaines après l\'exposition.', 'Le Western blot reste le test de confirmation de référence.'],
        a: 2, exp: '<b>Vrai</b> : ARN puis p24 puis anticorps. Le test combiné de laboratoire est fiable à <b>6 semaines</b>, l\'autotest (anticorps seuls) à <b>3 mois</b> ; la confirmation se fait par <b>immunoblot</b>, le Western blot n\'est plus utilisé.' },
      { k: 'fausse', q: 'VIH : transmission et prévention.', annale: 'Inspiré des examens 2022 Q11e et Q13d, 2023 Q12b', src: 'Cours 5, diapositives 78 à 89',
        o: ['Une mère dont la charge virale est indétectable pendant la grossesse et qui n\'allaite pas ne transmet pas le virus à son enfant.', 'La PrEP s\'adresse à des personnes non infectées exposées à un haut risque.', 'Le lait maternel fait partie des liquides contaminants.', 'La PrEP est remboursée en Belgique depuis 2017.', 'Une personne sous traitement efficace à charge virale indétectable reste contagieuse lors des rapports sexuels non protégés.'],
        a: 4, exp: '<b>Faux</b> : principe <b>I = I</b> (Indétectable = Intransmissible) : une charge virale indétectable sous traitement ne transmet pas le VIH par voie sexuelle.' },
      { k: 'une', q: 'Un patient VIH+ à 45 CD4/mm³ se plaint d\'une baisse progressive de la vision. Quelle étiologie infectieuse est la plus probable ?', src: 'Cours 3, diapositive 85 ; annale 2023 Q4e',
        o: ['Rétinite à CMV', 'Rétinite à EBV', 'Kératite à adénovirus 8', 'Zona ophtalmique', 'Kératite à P. aeruginosa'],
        a: 0, exp: 'La <b>rétinite à CMV</b> est l\'infection opportuniste oculaire typique du sida (CD4 très bas) et la principale cause de cécité du VIH+. La proposition « rétinite à EBV » était le piège de l\'annale 2023.' }
    ],
    [
      { k: 'fausse', q: 'Histoire naturelle de l\'infection par le VIH :', src: 'Cours 5, diapositives 80 à 83',
        o: ['La primo-infection survient 2 à 6 semaines après la contamination.', 'Elle peut associer syndrome pseudo-grippal, éruption, pharyngite et polyadénopathies.', 'La biologie de primo-infection peut montrer un syndrome mononucléosique et une cytolyse hépatique.', 'La phase chronique est cliniquement latente mais biologiquement active.', 'Pendant la phase chronique, la réplication virale s\'interrompt complètement.'],
        a: 4, exp: '<b>Faux</b> : la réplication virale est <b>constante</b> pendant la phase chronique ; c\'est ce qui fait chuter progressivement les CD4.' },
      { k: 'fausse', q: 'Épidémiologie belge du VIH (rapport 2023) :', src: 'Cours 5, diapositives 87 à 89',
        o: ['665 nouveaux diagnostics, soit environ 1,8 par jour.', 'Environ un tiers des diagnostics sont tardifs.', 'Les contaminations hétérosexuelles et HSH représentent la grande majorité des nouveaux diagnostics.', '97 % des patients traités depuis au moins 6 mois ont une charge virale contrôlée.', 'Les usagers de drogues IV représentent la moitié des nouveaux diagnostics.'],
        a: 4, exp: '<b>Faux</b> : les drogues IV ne représentent que ≈ <b>3 %</b> (49 % hétérosexuels, 45 % HSH).' },
      { k: 'une', q: 'Quel test confirme un dépistage VIH positif et distingue VIH-1 et VIH-2 ?', src: 'Cours 5, diapositive 90',
        o: ['Un second test combiné de 4e génération', 'Un immunoblot au laboratoire de référence', 'Un Western blot en laboratoire de première ligne', 'Une agglutination au latex sur sérum', 'Un autotest acheté en pharmacie'],
        a: 1, exp: 'Confirmation par <b>immunoblot</b> dans un laboratoire de référence, avec un 2e prélèvement. Western blot et latex ne sont plus utilisés.' },
      { k: 'fausse', q: 'Agents opportunistes et terrain :', src: 'Cours 2, 3 et 4',
        o: ['Bartonella henselae : angiomatose bacillaire chez l\'immunodéprimé.', 'HHV-8 : sarcome de Kaposi au stade sida, cutané ou viscéral.', 'P. aeruginosa : ecthyma gangréneux chez le neutropénique.', 'Mycobacterium avium : infections disséminées chez l\'immunodéprimé.', 'Parvovirus B19 : rash intense et arthralgies chez l\'immunodéprimé.'],
        a: 4, exp: '<b>Faux</b> : sans réponse humorale efficace, l\'immunodéprimé ne fait <b>ni rash ni arthralgies</b> (phase immune) mais une érythroblastopénie profonde et durable.' },
      { k: 'vraie', q: 'Origine et classification du VIH :', src: 'Cours 5, diapositives 69 et 70',
        o: ['Le VIH-2 représente environ 90 % des infections mondiales.', 'Le VIH-1 groupe M représente environ 90 % des infections.', 'Le VIH a été découvert en 1959 à Kinshasa.', 'Le VIH dérive d\'un virus d\'oiseau.', 'Le SIDA a été décrit avant 1950 aux USA.'],
        a: 1, exp: '<b>Vrai</b>. Les premiers signes d\'infection ont été décrits à Kinshasa en 1959 (rétrospectivement), le virus a été découvert en <b>1983</b> ; origine simienne (VIS).' }
    ],
    [
      { k: 'fausse', q: 'Infections du patient immunodéprimé : herpèsvirus.', src: 'Cours 3, diapositives 75, 85, 99, 100 et 105',
        o: ['La varicelle de l\'immunodéprimé peut être hémorragique et polyviscérale.', 'Les lymphomes non hodgkiniens sont 60 à 150 fois plus fréquents chez le VIH+.', 'HHV-8 est retrouvé dans 100 % des lésions de maladie de Castleman chez le VIH+.', 'Les réactivations d\'HHV-6 chez le greffé sont associées à celles du CMV.', 'La leucoplasie orale chevelue est due au HHV-8.'],
        a: 4, exp: '<b>Faux</b> : la leucoplasie chevelue est due à l\'<b>EBV</b> (production chronique par l\'épithélium lingual).' },
      { k: 'une', q: 'À J12 d\'un rapport à risque, un patient fébrile avec pharyngite et éruption a un test combiné négatif. Quel examen demander ?', src: 'Cours 5, diapositive 90',
        o: ['Aucun : le test combiné négatif exclut l\'infection.', 'Une charge virale (ARN VIH par PCR).', 'Un autotest en pharmacie.', 'Un immunoblot immédiat.', 'Une sérologie EBV seulement.'],
        a: 1, exp: 'Fenêtre sérologique : l\'<b>ARN</b> est détectable dès ≈ J10, avant l\'Ag p24 (≈ J17) et les anticorps (≈ J23). Le test combiné est fiable à 6 semaines.' },
      { k: 'fausse', q: 'Phase chronique tardive du VIH (avant le SIDA) :', src: 'Cours 5, diapositive 82',
        o: ['Zona, leucoplasie chevelue, condylomes et candidoses.', 'Thrombopénie, anémie, leucopénie.', 'Fièvre modérée constante et perte de poids.', 'Sueurs nocturnes et diarrhée persistante sans cause identifiée.', 'Remontée spontanée et durable des CD4 au-dessus de 1000/mm³.'],
        a: 4, exp: '<b>Faux</b> : la fin de la phase chronique est marquée par la <b>chute</b> des CD4.' },
      { k: 'fausse', q: 'PrEP et PEP en Belgique (2023) :', src: 'Cours 5, diapositive 89',
        o: ['8727 personnes ont utilisé une PrEP en Belgique en 2023.', 'Les hommes représentent environ 99 % des utilisateurs de la PrEP.', '2242 personnes ont reçu une PEP au cours de la même année.', 'Chez les femmes, le viol est la circonstance la plus fréquente de PEP.', 'Chez les HSH, la PEP suit surtout des rapports rémunérés.'],
        a: 4, exp: '<b>Faux</b> : chez les HSH, <b>86 %</b> des PEP font suite à des rapports sexuels <b>consensuels non rémunérés</b>. Ce sont les hommes hétérosexuels qui rapportent rapports non rémunérés (48 %) et rémunérés (45 %).' },
      { k: 'vraie', q: 'Patient splénectomisé :', src: 'Cours 1, diapositive 35 ; cours 2, diapositive 40 ; annale 2023 Q2d',
        o: ['Il est surtout exposé aux infections virales chroniques.', 'Il est exposé aux infections invasives à germes encapsulés.', 'Il ne risque rien de particulier après une morsure de chien.', 'La vaccination est contre-indiquée en l\'absence de rate.', 'Il n\'a plus aucun lymphocyte B fonctionnel.'],
        a: 1, exp: '<b>Vrai</b>. Il est aussi exposé aux septicémies fulminantes à <b>Capnocytophaga canimorsus</b> après morsure.' }
    ],
    [
      { k: 'fausse', q: 'Caractéristiques du VIH :', src: 'Cours 5, diapositives 70 à 77',
        o: ['C\'est un Retroviridae enveloppé, du genre Lentivirus.', 'Il possède une transcriptase inverse et une intégrase.', 'Il infecte les lymphocytes T CD4 et les macrophages.', 'Le VIH-2 est surtout présent en Afrique de l\'Ouest.', 'Le groupe O du VIH-1 cause environ 90 % des infections.'],
        a: 4, exp: '<b>Faux</b> : c\'est le groupe <b>M</b> (sous-types A à L) qui représente ≈ 90 % des infections ; les groupes N, O et P sont rares.' },
      { k: 'une', q: 'Un patient neutropénique sous chimiothérapie développe une bactériémie et des ulcérations nécrotiques noirâtres de la peau. Quel germe ?', src: 'Cours 2, diapositive 18 ; annale 2023 Q1d',
        o: ['Pseudomonas aeruginosa', 'Streptococcus pyogenes', 'Staphylococcus epidermidis', 'Bartonella henselae', 'Listeria monocytogenes'],
        a: 0, exp: 'L\'<b>ecthyma gangréneux</b> est associé à la bactériémie à <b>P. aeruginosa</b> chez le neutropénique.' },
      { k: 'fausse', q: 'Le SIDA :', src: 'Cours 5, diapositive 83 ; annale 2023 Q1a',
        o: ['Il regroupe les manifestations opportunistes infectieuses ou tumorales.', 'Il survient en général lorsque les CD4 sont inférieurs à 200/mm³.', 'Les infections opportunistes peuvent se succéder ou être simultanées.', 'La tuberculose, le CMV et le Kaposi sont des affections fréquentes à ce stade.', 'Il est défini par une charge virale supérieure à 200 copies/mL.'],
        a: 4, exp: '<b>Faux</b> : le SIDA se définit cliniquement (infections opportunistes) avec une immunodépression cellulaire avancée (CD4 &lt; 200/mm³). Le seuil « &lt; 200 copies/mL » sert, lui, à classer un patient comme contrôlé sous traitement.' },
      { k: 'vraie', q: 'Infections transmises de la mère à l\'enfant :', annale: 'Inspiré de l\'examen 2022, Q11', src: 'Cours 1, 3, 5',
        o: ['Le VIH se transmet obligatoirement à l\'enfant, même sous traitement efficace bien conduit.', 'Une charge virale indétectable sous traitement, sans allaitement, évite la transmission du VIH.', 'Le VHB ne se transmet jamais à la naissance, d\'où l\'absence de vaccination néonatale.', 'Le CMV se transmet surtout au 1er trimestre, quand la gravité est maximale.', 'Le risque de rubéole congénitale est maximal après 18 semaines de grossesse.'],
        a: 1, exp: '<b>Vrai</b> (corrigé vrai en 2022). Le VHB se transmet à la naissance (90 % de chronicité chez le nouveau-né) ; la transmission du CMV augmente avec le terme ; le risque de rubéole congénitale est faible après 18 semaines.' },
      { k: 'fausse', q: 'Manifestations opportunistes et agents :', src: 'Cours 2, 3, 4 et 5',
        o: ['Sarcome de Kaposi : HHV-8.', 'Rétinite du patient VIH+ : CMV.', 'Leucoplasie chevelue : EBV.', 'Angiomatose bacillaire : Bartonella.', 'Lymphome primitif des séreuses : CMV.'],
        a: 4, exp: '<b>Faux</b> : le lymphome primitif des séreuses (péricarde, plèvre, péritoine) est associé au <b>HHV-8</b>, la plupart des patients étant co-infectés par l\'EBV.' }
    ]
  ]
});
