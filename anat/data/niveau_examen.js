/* Niveau examen : dans « S'entraîner » et l'examen blanc, on garde les vraies annales et les phrases assez longues.
   Les phrases courtes (moins de 18 mots), plus faciles que l'examen, passent dans l'onglet Prépa interro : rien n'est supprimé. */
(function () {
  const mots = s => s.replace(/<[^>]+>/g, '').split(/\s+/).length;
  const reprises = new Set(ANAT.vf.filter(q => q.de).map(q => q.de));
  ANAT.vf.forEach(q => { if (reprises.has(q.id)) q.scope = 'interro'; });
  ANAT.vf.forEach(q => { if (q.scope === 'exam' && !q.annale && !q.niveau && mots(q.s) < 18) q.scope = 'interro'; });
})();
