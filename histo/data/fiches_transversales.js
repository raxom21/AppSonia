/* Fiches transversales : comparaisons qui traversent les chapitres (ch: null, trans: true). */
HISTO.register({ fiches: [
  { ch: null, trans: true, title: "Les épithéliums de l'organisme : lequel où ?", src: 'Cours 1 à 11 ; tableaux C et G',
    html: `<table><tr><th>Épithélium</th><th>Où le trouver (exemples d'examen)</th></tr>
      <tr><td>Monostratifié pavimenteux</td><td>Endothélium, endocarde, feuillet pariétal de Bowman, anses grêles de Henlé, alvéoles (pneumocytes I), rete testis, mésothéliums</td></tr>
      <tr><td>Cubique simple</td><td>Canaux biliaires, bronchioles respiratoires, tubes droits, épithélium germinal de l'ovaire, canaux intralobulaires du pancréas</td></tr>
      <tr><td>Cylindrique (prismatique) simple</td><td>Estomac, intestin, vésicule biliaire, tubes de Bellini, trompe (cellules ciliées et sécrétoires), endomètre, vésicules séminales</td></tr>
      <tr><td>Absorbant (bordure en brosse)</td><td>Entérocytes, tube proximal du néphron</td></tr>
      <tr><td>Pseudostratifié cilié (respiratoire)</td><td>Fosses nasales, sinus, trachée, bronches, amygdale pharyngée, fausses cordes vocales</td></tr>
      <tr><td>Pseudostratifié à stéréocils</td><td>Épididyme</td></tr>
      <tr><td>Pseudostratifié cylindrique</td><td>Urètre membraneux, canal déférent</td></tr>
      <tr><td>Bistratifié cubique</td><td>Canal excréteur des glandes sudoripares, sinus lactifères</td></tr>
      <tr><td>Pluristratifié cubique</td><td>Gros canaux collecteurs des glandes salivaires</td></tr>
      <tr><td>Pluristratifié pavimenteux kératinisé</td><td>Épiderme, palais dur, marge anale, zone antérieure de la lèvre</td></tr>
      <tr><td>Pluristratifié pavimenteux non kératinisé</td><td>Cavité buccale, œsophage, canal anal, exocol, vagin, vraies cordes vocales, épiglotte, urètre terminal, amygdale palatine</td></tr>
      <tr><td>De transition (urothélium)</td><td>Calices, bassinet, uretère, vessie, urètre prostatique</td></tr></table>` },
  { ch: null, trans: true, title: 'Signatures cellulaires : REL, labyrinthe basal, stéréocils, cils', src: 'Cours 2, 5, 6, 7, 8, 9, 10',
    html: `<h4>REL très développé</h4><ul><li>Cellules à stéroïdes : zones de la corticosurrénale (fasciculée surtout), Leydig, lutéiniques et paralutéiniques (avec mitochondries à crêtes tubulaires et lipides).</li><li>Hépatocytes (glycogène, lipides, sels biliaires, P450) ; pinéalocytes ; cellules de Clara (P450).</li><li>Piège : les cellules α des îlots (hormone peptidique) n'ont pas de REL développé.</li></ul>
      <h4>Labyrinthe basal</h4><ul><li>Présent : tube proximal (S1 très développé, S3 peu), tube distal droit et contourné distal, cellules sombres du collecteur, canaux striés salivaires, cellules claires des glandes sudoripares eccrines.</li><li>Absent : macula densa, cellules claires du collecteur (donc tubes de Bellini).</li></ul>
      <h4>Microvillosités, stéréocils, cils</h4><ul><li>Bordure en brosse : entérocytes, tube proximal.</li><li>Stéréocils (microvillosités immobiles) : épididyme.</li><li>Cils mobiles : épithélium respiratoire, canaux efférents, trompe, endocol.</li><li>Cils peu mobiles atypiques : cellules olfactives (9 singlets distaux).</li></ul>
      <h4>Cellules myoépithéliales</h4><ul><li>Présentes : glandes sudoripares (eccrines et apocrines), glandes salivaires, glandes mammaires (récepteurs à l'ocytocine).</li><li>Absentes : pancréas exocrine, glandes du col utérin.</li></ul>` },
  { ch: null, trans: true, title: 'Hormones : origine, cible, effet', src: 'Cours 1, 4, 6, 8, 9, 10 ; tableau D',
    html: `<table><tr><th>Hormone</th><th>Origine</th><th>Cible et effet</th></tr>
      <tr><td>GnRH</td><td>Hypothalamus</td><td>Stimule FSH et LH</td></tr>
      <tr><td>Somatostatine</td><td>Hypothalamus, cellules D</td><td>Inhibe GH, gastrine, HCl, insuline, glucagon</td></tr>
      <tr><td>GH</td><td>Somatotropes</td><td>IGF-1 hépatique, croissance ; excès : gigantisme ou acromégalie</td></tr>
      <tr><td>ACTH</td><td>Corticotropes (POMC II)</td><td>Zone fasciculée : cortisol</td></tr>
      <tr><td>TSH</td><td>Thyréotropes</td><td>Thyréocytes : capture d'iode, libération de T3 et T4</td></tr>
      <tr><td>FSH</td><td>Gonadotropes</td><td>Granulosa (œstrogènes, croissance folliculaire) ; Sertoli (ABP, inhibine)</td></tr>
      <tr><td>LH</td><td>Gonadotropes</td><td>Ovulation, corps jaune ; Leydig (testostérone)</td></tr>
      <tr><td>Prolactine</td><td>Lactotropes</td><td>Sécrétion lactée ; excès : stérilité, galactorrhée</td></tr>
      <tr><td>ADH</td><td>Hypothalamus, stockée dans les corps de Herring</td><td>Aquaporines des cellules claires du collecteur ; libérée en cas d'hypotension</td></tr>
      <tr><td>Ocytocine</td><td>Hypothalamus (et utérus, testicule)</td><td>Myomètre, cellules myoépithéliales mammaires, prostate</td></tr>
      <tr><td>Aldostérone</td><td>Zone glomérulée</td><td>Réabsorption de Na+ (tube distal), sous angiotensine II</td></tr>
      <tr><td>Rénine</td><td>Juxtaglomérulaires</td><td>Angiotensinogène en angiotensine I</td></tr>
      <tr><td>ANF</td><td>Myoendocrines atriales</td><td>Baisse de la pression, natriurèse, freine rénine et endothéline</td></tr>
      <tr><td>PTH / calcitonine</td><td>Parathyroïde / cellules C</td><td>Hypercalcémiante (ostéoclastes) / hypocalcémiante (freine les ostéoclastes)</td></tr>
      <tr><td>Gastrine</td><td>Cellules G (argentaffines)</td><td>HCl et pepsinogène</td></tr>
      <tr><td>Cholécystokinine</td><td>Cellules I du duodénum</td><td>Bile, enzymes pancréatiques ; freine la gastrine</td></tr>
      <tr><td>Sécrétine</td><td>Cellules S</td><td>Bicarbonates pancréatiques, mucus de Brünner</td></tr>
      <tr><td>HCG</td><td>Placenta</td><td>Maintient le corps jaune 3 mois ; tests de grossesse</td></tr>
      <tr><td>Mélatonine</td><td>Pinéalocytes, la nuit</td><td>Freine gonadotrophines et GH</td></tr></table>` }
] });
