/* Thorax : fiches de révision (points clés et pièges d'examen). */
ANAT.register('thorax', {
  fiches: [
    { title: 'Asymétries gauche / droite', html: `
      <table>
        <tr><th></th><th>Droite</th><th>Gauche</th></tr>
        <tr><td>Bronche principale</td><td>2,5 cm, large, verticale</td><td>5 cm, presque horizontale</td></tr>
        <tr><td>Artère pulmonaire</td><td>Plus longue (passe derrière aorte et VCS)</td><td>Plus courte</td></tr>
        <tr><td>Bronche épartérielle</td><td>Oui (lobaire supérieure)</td><td>Non : artère au-dessus de la bronche</td></tr>
        <tr><td>Lobes / segments</td><td>3 lobes, 10 segments</td><td>2 lobes, 9 segments, lingula</td></tr>
        <tr><td>Crosse qui enjambe la racine</td><td>Veine azygos</td><td>Arc aortique</td></tr>
        <tr><td>Nerf récurrent</td><td>Sous la subclavière droite</td><td>Sous l'arc aortique (ligament artériel)</td></tr>
        <tr><td>Phrénique : traversée</td><td>Centre tendineux, près de la VCI</td><td>Partie charnue, à gauche du péricarde</td></tr>
        <tr><td>Veines bronchiques</td><td>Azygos</td><td>Hémi-azygos accessoire</td></tr>
        <tr><td>Conduit lymphatique</td><td>Conduit lymphatique droit</td><td>Conduit thoracique</td></tr>
        <tr><td>Coupole</td><td>Plus haute (foie)</td><td>Plus basse</td></tr>
        <tr><td>Récessus costo-médiastinal</td><td>Moins profond</td><td>Plus profond</td></tr>
      </table>` },
    { title: 'Le hile pulmonaire', html: `
      <h4>D'avant en arrière</h4>
      <ul><li>Artère pulmonaire, veines pulmonaires, bronche, vaisseaux et nerfs bronchiques.</li><li>La bronche est toujours l'élément le plus postérieur.</li></ul>
      <h4>De haut en bas</h4>
      <ul><li>Les artères sont supérieures aux veines ; les veines sont les plus antérieures et inférieures.</li><li>Gauche : artère, bronche, veines.</li></ul>
      <h4>Nerfs</h4>
      <ul><li><b>Phrénique en avant</b> de la racine, <b>vague en arrière</b>.</li><li>Ligament pulmonaire <b>sous</b> la racine.</li></ul>` },
    { title: 'Médiastin supérieur', html: `
      <h4>Limites</h4><ul><li>Ouverture thoracique supérieure ; plan angle sternal / disque T4-T5.</li></ul>
      <h4>D'avant en arrière</h4><ul><li>Thymus ; VBC et VCS ; arc aortique et ses 3 branches ; nerfs (X, phréniques, récurrent gauche, plexus cardiaque) ; trachée ; œsophage ; conduit thoracique.</li></ul>
      <h4>Règle</h4><ul><li><b>Veines à droite, artères à gauche</b> de l'axe trachée-œsophage.</li><li>VBC gauche : plus de 2 fois plus longue, croise <b>en avant</b> les 3 branches de l'arc.</li><li>VCS formée au bord inférieur du 1er cartilage droit, entre dans l'atrium au 3e cartilage droit.</li></ul>` },
    { title: 'Cœur : cavités', html: `
      <h4>Atrium droit</h4><ul><li>Sup : VCS (avalvulaire). Inf : VCI (valvule d'Eustachi) + sinus coronaire (valvule de Thébésius) en avant et à gauche de la VCI.</li><li>Post : sinus des veines caves, lisse. Lat : muscles pectinés depuis la crête terminale. Ant : tricuspide. Médiale : fosse ovale + limbe.</li></ul>
      <h4>Atrium gauche</h4><ul><li>Post : 4 veines pulmonaires. Muscles pectinés seulement dans l'auricule. Ant : mitrale.</li></ul>
      <h4>Ventricules</h4><ul><li>VD : tricuspide (ant, post, septale), 3 piliers, trabécule septo-marginale, infundibulum lisse, crête supraventriculaire.</li><li>VG : mitrale (ant = aortique, post), 2 piliers, paroi 2 fois plus épaisse.</li><li>Valves artérielles : 3 valvules, <b>pas de cordages</b>. Aorte : 2 ant + 1 post ; pulmonaire : 1 ant + 2 post.</li></ul>` },
    { title: 'Système cardionecteur', html: `
      <ul>
        <li><b>Nœud sinu-atrial</b> : jonction VCS / atrium droit, sulcus terminalis ; 70/min.</li>
        <li><b>Nœud atrio-ventriculaire</b> : septum interatrial, en avant de l'ostium du sinus coronaire ; 40/min.</li>
        <li><b>Faisceau de His</b> : traverse le <b>trigone fibreux droit</b>, septum membranacé ; 20/min.</li>
        <li>Branche <b>droite</b> par la <b>trabécule septo-marginale</b> ; gauche en éventail.</li>
        <li>Réseau de Purkinje sous-endocardique.</li>
      </ul>
      <h4>Squelette fibreux</h4><ul><li>Trigone droit : entre les 2 anneaux AV (traversé par His). Trigone gauche : entre anneau aortique et mitral.</li></ul>` },
    { title: 'Vascularisation du cœur', html: `
      <h4>Coronaire droite</h4><ul><li>Sinus aortique droit, sillon coronaire droit : artère du nœud sinu-atrial, du cône, marginale droite, artère du nœud AV, interventriculaire postérieure (1/3 post du septum).</li></ul>
      <h4>Coronaire gauche</h4><ul><li>Sinus aortique gauche, entre tronc pulmonaire et auricule gauche : interventriculaire antérieure (2/3 ant du septum) + circonflexe (marginale gauche).</li></ul>
      <h4>Veines</h4><ul><li>Sinus coronaire dans l'atrium droit. Grande veine cardiaque = IV antérieure ; <b>moyenne = IV postérieure</b> ; petite = bord droit avec la coronaire droite ; veine oblique (Marshall).</li><li>Directes : cardiaques antérieures, veines minimes.</li></ul>` },
    { title: 'Péricarde', html: `
      <ul><li>Fibreux (inextensible, uni au centre tendineux) + séreux (pariétal, viscéral = épicarde).</li><li>Tamponnade : accumulation rapide dans la cavité péricardique.</li><li><b>Sinus transverse</b> : derrière aorte et tronc pulmonaire, devant VCS / toit de l'AG.</li><li><b>Sinus oblique (Haller)</b> : derrière l'AG, entre les veines pulmonaires.</li><li>Innervation fibreux + pariétal : <b>phrénique</b>.</li></ul>` },
    { title: 'Médiastin postérieur et diaphragme', html: `
      <ul><li>Aorte thoracique : flanc gauche de T4 à T12, refoule l'œsophage en avant et à droite.</li><li>Œsophage : rétrécissements cricoïdien, aortique, bronchique, diaphragmatique ; 2/3 sup vers l'azygos, 1/3 inf vers la porte.</li><li>Conduit thoracique : hiatus aortique, entre aorte et azygos, passe à gauche en T4-T6, confluent jugulo-subclavier gauche.</li><li>Azygos : flanc droit, crosse sur la racine droite, face <b>postérieure</b> de la VCS.</li></ul>
      <h4>Orifices diaphragmatiques</h4><ul><li>VCI : T8. Œsophage (+ vagues) : T10. Aorte (+ conduit thoracique, azygos) : T12.</li></ul>` },
    { title: 'Foyers d\'auscultation (syllabus)', html: `
      <ul><li>Aortique : 2e articulation chondro-sternale <b>droite</b>.</li><li>Pulmonaire : 2e espace intercostal <b>gauche</b>, contre le sternum.</li><li>Tricuspide : 5e articulation chondro-sternale <b>droite</b>.</li><li>Mitral : 5e espace intercostal gauche, en dedans de la ligne médio-claviculaire.</li></ul>` }
  ]
});
