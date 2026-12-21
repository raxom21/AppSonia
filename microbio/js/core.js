/* Registre central : chaque fichier data/chXX.js appelle MB.add({...}).
   Chapitre : { id, n, group, title, short, stars (1..3), exam: "occurrences aux annales", src, synth: "HTML", series: [[q,q,q,q,q] x4] }
   Question : { k: 'fausse'|'vraie'|'une', q, o: [5 propositions], a: index de la bonne réponse, exp: "correction", src, annale? } */
window.MB = {
  chapters: [],
  add(ch) { this.chapters.push(ch); this.chapters.sort((x, y) => x.n - y.n); },
  get(id) { return this.chapters.find(c => c.id === id); }
};
