/* Registre central des données. Chaque fichier data/*.js appelle HISTO.register(). */
window.HISTO = {
  chapters: [
    // color : couleur d'identification du cours (interface, cartes, logo d'onglet) ; icon : icône Font Awesome
    { id: 'vaisseaux',    label: 'Cœur et vaisseaux',          cours: 1,  color: '#b03a48', icon: 'fa-heart-pulse' },
    { id: 'peau',         label: 'Peau et annexes',            cours: 2,  color: '#b0652a', icon: 'fa-hand' },
    { id: 'buccale',      label: 'Cavité buccale',             cours: 3,  color: '#c0507d', icon: 'fa-tooth' },
    { id: 'digestif',     label: 'Tube digestif',              cours: 4,  color: '#7d6a1a', icon: 'fa-bowl-food' },
    { id: 'foie',         label: 'Foie et pancréas',           cours: 5,  color: '#7a4630', icon: 'fa-droplet' },
    { id: 'endocrine',    label: 'Glandes endocrines',         cours: 6,  color: '#6a4c93', icon: 'fa-vial' },
    { id: 'respiratoire', label: 'Appareil respiratoire',      cours: 7,  color: '#2b7aa3', icon: 'fa-lungs' },
    { id: 'urinaire',     label: 'Appareil urinaire',          cours: 8,  color: '#a37a0c', icon: 'fa-filter' },
    { id: 'male',         label: 'Appareil génital masculin',  cours: 9,  color: '#2d5596', icon: 'fa-mars' },
    { id: 'femelle',      label: 'Appareil génital féminin',   cours: 10, color: '#9b3f86', icon: 'fa-venus' },
    { id: 'lymphoide',    label: 'Organes lymphoïdes',         cours: 11, color: '#2e7d55', icon: 'fa-shield-virus' }
  ],
  qcm: [],      // { id, ch, q, opts:[...], a:index, origin:'banque'|'annale'|'gen', ansSrc:'officiel'|'document'|'cours', src, annale?, exp?, note? }
  vf: [],       // { id, ch, s, a:bool, exp, src, annale?, origin }
  tables: [],   // { id, cat, title, left, right, src, rows:[{ l, r, ch, note? }] }
  defs: [],     // { id, ch, cat, w, alt:[], d, src, origin }
  fiches: [],   // { ch, title, html, src } : fiches de révision (synthèses et pièges)

  register(data) {
    const tag = (arr, kind) => (arr || []).forEach(x => { x.kind = kind; });
    tag(data.qcm, 'qcm'); tag(data.vf, 'vf'); tag(data.defs, 'def');
    this.qcm.push(...(data.qcm || []));
    this.vf.push(...(data.vf || []));
    this.defs.push(...(data.defs || []));
    this.fiches.push(...(data.fiches || []));
    (data.tables || []).forEach(t => {
      t.rows.forEach((r, i) => { r.id = `${t.id}-${i + 1}`; r.kind = 'row'; r.table = t.id; });
      this.tables.push(t);
    });
  },

  // Mise à niveau des QCM existants (data/niveau_chNN.js) : propositions ajoutées (plus), explication, correction d'après le cours.
  amend(map) {
    this.qcm.forEach(x => {
      const p = map[x.id]; if (!p) return;
      if (p.opts) x.opts = p.opts.slice();
      if (p.plus) x.opts = x.opts.concat(p.plus);
      ['q', 'a', 'exp', 'note', 'ansSrc'].forEach(k => { if (p[k] !== undefined) x[k] = p[k]; });
      if (p.page) x.src = x.src.replace(/^(Cours \d+[^,;]*, p\. )[^;]+/, '$1' + p.page);
      if (p.src) x.src = x.src + ' ; ' + p.src;
      x.niveau = true; delete map[x.id];
    });
    (this.amendMissing = this.amendMissing || []).push(...Object.keys(map));
  },

  chapter(id) { return this.chapters.find(c => c.id === id); },
  rows() { return this.tables.flatMap(t => t.rows); },
  table(id) { return this.tables.find(t => t.id === id); },
  all() { return [...this.qcm, ...this.vf, ...this.defs, ...this.rows()]; },
  byId(id) {
    if (!this._index) { this._index = {}; this.all().forEach(x => { this._index[x.id] = x; }); }
    return this._index[id];
  }
};
