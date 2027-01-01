/* Lexique officiel de l'examen de splanchnologie (version janvier 2027, 200 structures).
   Seules ces structures sont évaluées dans les exercices d'image (radio, scanner, photos cadavériques, schémas).
   Pour mettre à jour : remplacer la liste LEXIQUE, puis vérifier LEX_MAP (correspondance repère -> terme du lexique). */
ANAT.lexiqueVersion = 'Lexique examen Splanchnologie, janvier 2027';
ANAT.lexique = [
  'aorte abdominale','aorte ascendante','aorte descendante','appendice','artère carotide commune droite','artère carotide commune gauche',
  'artère carotide primitive droite','artère carotide primitive gauche','artère circonflexe','artère coronaire droite','artère coronaire gauche','artère fémorale',
  'artère gastrique droite','artère gastrique gauche','artère gastro-duodénale','artère gonadique droite','artère gonadique gauche','artère hépatique commune',
  'artère hépatique propre','artère iliaque externe droite','artère iliaque externe gauche','artère iliaque interne droite','artère iliaque interne gauche','artère interventriculaire antérieure',
  'artère interventriculaire postérieure','artère marginale droite','artère mésentérique inférieure','artère mésentérique supérieure','artère pulmonaire droite','artère pulmonaire gauche',
  'artère rectale inférieure','artère rectale moyenne','artère rectale supérieure','artère rénale droite','artère rénale gauche','artère sigmoidienne',
  'artère splénique','artère subclavière droite','artère subclavière gauche','artère utérine','artère vaginale','artère vésicale inférieure',
  'atrium droit','atrium gauche','auricule droit','auricule gauche','bassinet droit','bassinet gauche',
  'bronche souche droite','bronche souche gauche','caecum','canal anal','canal cystique','canal de Santorini',
  'canal de Wirsung','canal déférent','canal éjaculateur','canal thoracique','cardia','clitoris',
  'colon ascendant','colon descendant','colon sigmoïde','colon transverse','conduit cholédoque','cul de sac de douglas',
  'crosse de l\'aorte','diaphragme','duodénum 1','duodénum 2','duodénum 3','duodénum 4',
  'estomac','fosse ischio-anale','fosse ovale','glande surrénale droite','glande surrénale gauche','grand omentum',
  'grande courbure gastrique','grande veine cardiaque','grandes lèvres (vulve)','iléum','jejunum','ligament coronaire',
  'ligament falciforme','ligament inguinal','ligament large','ligament propre de l\'ovaire','ligament rond de l\'utérus','ligament rond du foie',
  'lobe carré du foie','lobe caudé du foie','lobe droit du foie','lobe gauche du foie','lobe pulmonaire inférieur droit','lobe pulmonaire inférieur gauche',
  'lobe pulmonaire supérieur droit','lobe pulmonaire supérieur gauche','loge de Barety','mésentère','mésocolon sigmoide','mésocolon transverse',
  'muscle dentelé antérieur','muscle élévateur de l\'anus','muscle grand droit de l\'abdomen','muscle grand fessier','muscle grand pectoral','muscle iliaque',
  'muscle oblique externe','muscle oblique interne','muscle obturateur externe','muscle obturateur interne','muscle petit pectoral','muscle piriforme',
  'muscle psoas','muscle psoas iliaque','muscle transverse','nerf honteux','nerf laryngé récurrent droit','nerf laryngé récurrent gauche',
  'nerf obturateur','nerf phrénique droit','nerf phrénique gauche','nerf rectal inférieur','nerf sciatique','nerf vague droit',
  'nerf vague gauche','noeud atrio-ventriculaire','noeud sinu-atrial','œsophage','os coxal','ovaire',
  'pancréas','penis','petit omentum','petit pancréas (processus unciné)','petite courbure gastrique','petite veine cardiaque',
  'petites lèvres (vulve)','pilier du diaphragme','poumon droit','poumon gauche','prostate','pylore',
  'rate','rectum','rein droit','rein gauche','sacrum','sinus coronaire',
  'sternum','testicule','thymus','thyroide','trabécule septo-marginal','trachée',
  'trompe utérine','tronc brachio-céphalique','tronc coeliaque','tronc pulmonaire','uretère droit','uretère gauche',
  'urètre','urètre intermédiaire','urètre prostatique','urètre spongieux','utérus','vagin',
  'valve aortique','valve mitrale','valve pulmonaire','valve tricuspide','veine azygos','veine brachio-céphalique droite',
  'veine brachio-céphalique gauche','veine cardiaque moyenne','veine cave inférieure','veine cave supérieure','veine fémorale','veine gonadique droite',
  'veine gonadique gauche','veine hémi-azygos','veine hémi-azygos accessoire','veine iliaque commune droite','veine iliaque commune gauche','veine iliaque externe droite',
  'veine iliaque externe gauche','veine mésentérique inférieure','veine mésentérique supérieure','veine porte','veine pulmonaire inférieure droite','veine pulmonaire inférieure gauche',
  'veine pulmonaire supérieure droite','veine pulmonaire supérieure gauche','veine rénale droite','veine rénale gauche','veine splénique','vésicule biliaire',
  'vésicules séminales','vessie'
];

/* Correspondance : exercice -> { numéro du repère : terme du lexique }.
   Un repère absent de la table n'est pas évalué. Un exercice avec moins de 2 structures retenues est retiré. */
ANAT.lexMap = {
  /* Thorax */
  ti02: { 2: 'œsophage', 3: 'trachée' },
  ti03: { 1: 'poumon droit', 3: 'œsophage', 4: 'trachée', 5: 'veine brachio-céphalique gauche', 6: 'artère carotide commune gauche', 8: 'poumon gauche' },
  ti04: { 1: 'trachée', 3: 'tronc brachio-céphalique', 4: 'veine brachio-céphalique gauche', 5: 'muscle grand pectoral', 6: 'muscle petit pectoral', 7: 'artère carotide commune gauche', 8: 'artère subclavière gauche', 9: 'œsophage' },
  ti05: { 1: 'poumon droit', 2: 'trachée', 3: 'veine cave supérieure', 4: 'crosse de l\'aorte', 5: 'poumon gauche' },
  ti06: { 1: 'artère pulmonaire droite', 2: 'poumon droit', 3: 'veine cave supérieure', 4: 'aorte ascendante', 5: 'tronc pulmonaire', 6: 'veine pulmonaire supérieure gauche', 7: 'artère pulmonaire gauche', 10: 'poumon gauche' },
  ti07: { 1: 'poumon droit', 2: 'artère pulmonaire droite', 3: 'veine cave supérieure', 4: 'aorte ascendante', 5: 'tronc pulmonaire', 6: 'veine pulmonaire supérieure gauche', 7: 'artère pulmonaire gauche', 9: 'aorte descendante' },
  ti08: { 1: 'poumon droit', 2: 'lobe droit du foie', 3: 'veine cave inférieure', 6: 'œsophage', 7: 'poumon gauche', 8: 'aorte descendante' },
  ti09: { 1: 'aorte ascendante', 3: 'aorte descendante', 4: 'veine cave supérieure', 5: 'bronche souche droite' },
  ti10: { 1: 'auricule droit', 2: 'veine cave supérieure', 3: 'œsophage', 4: 'aorte ascendante', 5: 'atrium gauche' },
  ti11: { 1: 'trachée', 2: 'veine azygos', 3: 'œsophage', 4: 'nerf vague gauche', 5: 'crosse de l\'aorte' },
  ti12: { 2: 'artère pulmonaire gauche', 3: 'bronche souche gauche' },
  ti13: { 1: 'tronc brachio-céphalique', 2: 'veine cave supérieure', 4: 'fosse ovale' },
  ti14: { 1: 'artère pulmonaire gauche', 2: 'nerf phrénique gauche', 4: 'bronche souche gauche', 5: 'diaphragme' },
  ti15: { 1: 'valve aortique (ou aorte ascendante)', 2: 'œsophage', 3: 'atrium gauche', 4: 'bronche souche gauche', 5: 'aorte descendante' },
  ti16: { 1: 'crosse de l\'aorte', 2: 'tronc brachio-céphalique', 3: 'trachée', 4: 'artère pulmonaire droite', 5: 'tronc pulmonaire', 6: 'veine pulmonaire supérieure gauche' },
  ti17: { A: 'aorte ascendante', B: 'tronc pulmonaire (en avant et à gauche)', C: 'veine cave supérieure (à droite)', D: 'artère pulmonaire droite (en arrière)' },
  /* Abdomen */
  ai01: { 32: 'œsophage', 4: 'veine azygos', 14: 'estomac', 42: 'rate', 41: 'muscle dentelé antérieur', 18: 'veine hémi-azygos', 50: 'lobe pulmonaire inférieur droit', 51: 'lobe pulmonaire inférieur gauche' },
  ai02: { 52: 'lobe caudé du foie', 1: 'lobe droit du foie', 49: 'lobe gauche du foie', 2: 'aorte abdominale', 37: 'pilier du diaphragme', 24: 'pilier du diaphragme' },
  ai03: { 45: 'duodénum 1', 31: 'pancréas', 19: 'veine cave inférieure', 2: 'aorte abdominale', 27: 'glande surrénale gauche', 40: 'glande surrénale droite' },
  ai04: { 44: 'veine splénique', 6: 'estomac', 15: 'vésicule biliaire', 10: 'duodénum 2', 17: 'pancréas', 9: 'artère hépatique commune', 8: 'tronc coeliaque', 48: 'colon transverse', 38: 'rein droit', 26: 'rein gauche', 3: 'colon descendant' },
  ai05: { 1: 'tronc coeliaque', 2: 'artère hépatique commune', 3: 'artère splénique', 4: 'artère gastrique gauche', 5: 'artère gastro-duodénale', 6: 'artère hépatique propre', 8: 'rate' },
  ai07: { 5: 'bassinet gauche', 6: 'uretère gauche', 7: 'rein gauche' },
  ai08: { 3: 'canal cystique', 4: 'conduit cholédoque', 5: 'canal de Santorini', 6: 'canal de Wirsung' },
  ai09: { 1: 'rate', 2: 'œsophage', 3: 'artère splénique', 6: 'pancréas', 4: 'rein gauche' },
  ai10: { 1: 'lobe droit du foie', 2: 'vésicule biliaire', 3: 'pylore', 4: 'pancréas' },
  ai12: { 1: 'rein gauche', 3: 'veine mésentérique inférieure', 4: 'artère sigmoidienne', 5: 'colon descendant' },
  ai13: { 1: 'veine porte', 2: 'duodénum 2', 3: 'veine mésentérique supérieure', 4: 'veine mésentérique inférieure', 5: 'veine splénique' },
  ai14: { 1: 'muscle psoas', 2: 'muscle iliaque', 4: 'muscle grand droit de l\'abdomen', 5: 'veine iliaque commune gauche' },
  ai15: { 1: 'conduit cholédoque', 2: 'duodénum 2', 5: 'petit pancréas (processus unciné)', 6: 'canal de Santorini', 7: 'canal de Wirsung', 8: 'pancréas', 9: 'artère mésentérique supérieure' },
  ai16: { 1: 'artère gastrique gauche', 3: 'tronc coeliaque', 4: 'artère hépatique commune', 5: 'artère hépatique propre', 6: 'artère gastrique droite', 7: 'artère gastro-duodénale' },
  ai17: { 3: 'ligament falciforme', 4: 'ligament rond du foie' },
  /* Appareil urogénital */
  ui01: { 88: 'os coxal', 28: 'muscle obturateur interne', 53: 'muscle obturateur externe', 47: 'prostate', 48: 'muscle élévateur de l\'anus', 34: 'rectum' },
  ui02: { 14: 'colon sigmoïde', 39: 'vessie', 34: 'rectum', 47: 'prostate', 48: 'muscle élévateur de l\'anus', 88: 'os coxal', 65: 'penis', 89: 'testicule' },
  ui03: { 1: 'muscle grand droit de l\'abdomen', 2: 'vessie', 3: 'canal anal', 4: 'veine fémorale', 5: 'muscle obturateur interne' },
  ui05: { 1: 'artère utérine', 7: 'ligament rond de l\'utérus', 12: 'petites lèvres (vulve)', 13: 'grandes lèvres (vulve)' },
  ui06: { 1: 'ovaire', 3: 'artère utérine', 5: 'trompe utérine', 6: 'ligament rond de l\'utérus', 7: 'ligament large', 8: 'vessie' },
  ui07: { 1: 'urètre', 3: 'vagin', 5: 'rectum', 9: 'ligament inguinal', 12: 'muscle obturateur interne', 14: 'muscle piriforme' }
};

/* Applique le lexique aux exercices d'image : ne garde que les structures du lexique, sous leur nom officiel. */
ANAT.applyLexique = function () {
  if (this._lexApplied) return; this._lexApplied = true;
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  this.imaging = this.imaging.filter(q => {
    const m = this.lexMap[q.id];
    if (!m) return false;
    const interro = q.scope === 'interro';
    q.targets = q.targets.filter(t => m[t.n] || interro).map(t => {
      if (!m[t.n]) return Object.assign({}, t, { detail: "Hors lexique de l'examen, mais demandé à l'interro" });
      const term = m[t.n];
      const norm = s => s.toLowerCase().replace(/œ/g, 'oe').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z]/g, '');
      const same = norm(term) === norm(t.label);
      return Object.assign({}, t, { label: cap(term), detail: same ? (t.detail || '') : `Sur l'image : ${t.label.toLowerCase()}` });
    });
    q.prompt = q.prompt.replace(/Identifiez (les \d+ structures[^.]*|les structures (portant les numéros|numérotées)[^.]*|chaque structure numérotée)\./, 'Identifiez les structures indiquées ci-dessous.');
    return q.targets.length >= (q.doc ? 1 : 2);
  });
};
