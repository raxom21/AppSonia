/* Registre central des données. Chaque fichier data/<module>.js appelle ANAT.register(). */
window.ANAT = {
  modules: {},          // id -> { label, short, chapters: { id: label } }
  vf: [],               // affirmations Vrai/Faux
  open: [],             // questions ouvertes (rapports, descriptions)
  imaging: [],          // exercices de radioanatomie au stylet
  clinical: [],         // cas cliniques
  fiches: {},           // id module -> [ { title, html } ]

  register(id, data) {
    const m = this.modules[id] || { label: id, short: id, chapters: {} };
    if (data.label) { m.label = data.label; m.short = data.short || data.label; }
    if (data.chapters) Object.assign(m.chapters, data.chapters);
    this.modules[id] = m;
    // scope : 'exam' (préparation d'examen), 'interro' (onglet Prépa interro uniquement) ou 'both'.
    // Les items issus d'une interrogation sont réservés à la Prépa interro (niveau plus abordable que l'examen).
    const tag = (arr, kind) => (arr || []).forEach(q => { q.module = id; q.kind = kind; q.scope = q.scope || (/^Interro/i.test(q.annale || '') ? 'interro' : 'exam'); });
    tag(data.vf, 'vf'); tag(data.open, 'open'); tag(data.imaging, 'imaging'); tag(data.clinical, 'clinical');
    this.vf.push(...(data.vf || []));
    this.open.push(...(data.open || []));
    this.imaging.push(...(data.imaging || []));
    this.clinical.push(...(data.clinical || []));
    if (data.fiches) this.fiches[id] = (this.fiches[id] || []).concat(data.fiches);
  },

  // Pas de question ouverte à l'examen 2027 : elles restent dans les données, mais l'app ne les propose plus.
  all() { return [...this.vf, ...this.imaging, ...this.clinical]; },
  exam() { return this.all().filter(q => q.scope !== 'interro'); },
  interro(mod) { return this.all().filter(q => q.scope !== 'exam' && (!mod || q.module === mod)); },
  byId(id) { return this.all().find(q => q.id === id); }
};
