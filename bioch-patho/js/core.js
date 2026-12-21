/* Registre central des chapitres. Chaque fichier data/chXX.js appelle BP.chapter({...}) ;
   data/expert.js ajoute la couche « niveau examen » avec BP.extend(id, {...}).
   Niveaux (champ lvl) : 1 = base, 2 = intermédiaire, 3 = examen difficile. */
window.BP = (function () {
  const chapters = [];
  function chapter(c) {
    c.open = c.open || []; c.short = c.short || []; c.exercises = c.exercises || [];
    c.short.forEach(q => { q.lvl = q.lvl || 1; });
    c.exercises.forEach(x => { x.lvl = x.lvl || 1; });
    c.open.forEach(o => { o.lvl = o.lvl || 2; });
    chapters.push(c);
  }
  function extend(id, add) {
    const c = get(id); if (!c) return;
    (add.short || []).forEach(q => c.short.push(Object.assign({ lvl: 3 }, q)));
    (add.exercises || []).forEach(x => c.exercises.push(Object.assign({ lvl: 3 }, x)));
    (add.open || []).forEach(o => c.open.push(Object.assign({ lvl: 3 }, o)));
  }
  function list() { return chapters.slice().sort((a, b) => a.order - b.order); }
  function get(id) { return chapters.find(c => c.id === id); }
  const LVL = { 1: 'Base', 2: 'Intermédiaire', 3: 'Examen ++' };

  /* ---------- Typographie française : aucune coupure de ligne fautive ----------
     Espaces insécables : avant « : ; ! ? » % », après « « », entre un nombre et son unité ou le mot qui le suit,
     autour des opérateurs (7,40 ± 0,05 ; < 300), entre un symbole court et sa valeur (Na 140, type 1),
     séparateur de milliers (15 000). Les termes comme PFK-1, IL-6, HIF-1α ou α-cétoglutarate ne sont jamais coupés.
     Idempotent : peut être réappliqué sans effet. */
  const NB = ' ', NNB = ' ';
  // Termes jamais coupés : PFK-1, IL-6, HIF-1α ; α-cétoglutarate ; mots composés courts (acido-basique, anti-acides, Na-K).
  const NOWRAP = /(?:[A-Za-zÀ-ÿα-ω0-9]{1,8}-\d{1,3}(?:[,.]\d)?[A-Za-zα-ω]?(?![\wÀ-ÿ])|[αβγδεκ]-[A-Za-zÀ-ÿ]+|(?<![\wÀ-ÿ-])[A-Za-zÀ-ÿ]{1,7}-[A-Za-zÀ-ÿ]{1,9}(?![\wÀ-ÿ-]))/g;
  function fixText(s) {
    return s
      .replace(/(\d) (?=\d{3}(?!\d))/g, '$1' + NB)                       // 15 000 (espace bien visible avec Jost)
      .replace(/ ([;!?»])/g, NNB + '$1')                                  // fines insécables
      .replace(/ ([:%‰])/g, NB + '$1')
      .replace(/« /g, '«' + NNB)
      .replace(/(\d) (?=[A-Za-zÀ-ÿµ°%α-ω±\/(])/g, '$1' + NB)              // 4 °C, 16 %, 120 mL, 7,40 ±, 4 (2 jours)
      .replace(/([<>≤≥=±≈~×→]) (?=[\d−+\-.,(])/g, '$1' + NB)             // ± 0,05 ; < 300
      .replace(/(^|[\s(])([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ0-9.]{0,5}) (?=[\d−])/g, '$1$2' + NB) // Na 140, type 1, pH 7,40
      .replace(/(\)) (?=\d)/g, '$1' + NB)
      .replace(/([ \u00A0\u202F])([=→←↔⇒±≈×<>≤≥+−]) /g, '$1$2' + NB)     // l'opérateur reste avec le terme qui suit
      .replace(/([ \u00A0\u202F])([=→←↔⇒±≈×<>≤≥+−]) ?$/g, '$1$2' + NB)  // ... même si ce terme est dans l'élément suivant (gras, indice)
      .replace(/\(([+−]) /g, '($1' + NB)                                    // (+ diabète
      .replace(/(\d) ([−+]) /g, '$1 $2' + NB)                                // 7,40 − 0,24 : coupure possible avant « − » seulement
      .replace(/ ([↑↓])/g, NB + '$1')                                     // PaCO2 ↓
      .replace(/(^|[;:,] )(\d{1,2}[.)]) /g, '$1$2' + NB)                    // 1. ... ; 2. acidose lactique (numéros d'énumération)
      .replace(/(^|[;:,] |^ )(\d{1,2}[.)]) $/, '$1$2' + NB);                // ... même suivi d'un mot en gras
  }
  const SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, svg: 1, SVG: 1, SELECT: 1, OPTION: 1, CODE: 1 };
  function typo(root) {
    if (!root) return;
    if (root.nodeType === 3) return fixNode(root);
    if (root.nodeType !== 1 || SKIP[root.nodeName] || root.closest && root.closest('svg,textarea,script,style,select')) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => {
      for (let p = n.parentNode; p && p !== root.parentNode; p = p.parentNode) if (SKIP[p.nodeName] || (p.classList && p.classList.contains('nw'))) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT; } });
    const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(fixNode);
  }
  function fixNode(n) {
    const p = n.parentNode; if (!p || p.nodeType !== 1 || (p.classList && p.classList.contains('nw')) || p.closest('svg,textarea,script,style,select')) return;
    let s0 = n.nodeValue;
    // Espace en début de nœud après un nombre ou un opérateur situé dans l'élément précédent (« <b>32,6</b> augmenté »).
    if (/^ /.test(s0) && n.previousSibling) { const prev = n.previousSibling.textContent || ''; if (/[\d=→±×<>≤≥+−]$/.test(prev) && !/^(SUB|SUP)$/.test(n.previousSibling.nodeName)) s0 = NB + s0.slice(1); }
    const s = n.nodeValue, f = fixText(s0);
    NOWRAP.lastIndex = 0;
    if (!NOWRAP.test(f)) { if (f !== s) n.nodeValue = f; return; }
    NOWRAP.lastIndex = 0;
    const frag = document.createDocumentFragment(); let last = 0, m;
    while ((m = NOWRAP.exec(f))) {
      if (m.index > last) frag.appendChild(document.createTextNode(f.slice(last, m.index)));
      const sp = document.createElement('span'); sp.className = 'nw'; sp.textContent = m[0]; frag.appendChild(sp);
      last = m.index + m[0].length;
    }
    if (last < f.length) frag.appendChild(document.createTextNode(f.slice(last)));
    p.replaceChild(frag, n);
  }
  /* Applique la typographie à tout contenu ajouté dynamiquement (synthèses, questions, réponses Gemini en continu). */
  function watch(root) {
    typo(root);
    new MutationObserver(ms => ms.forEach(m => {
      if (m.type === 'characterData') return fixNode(m.target);
      m.addedNodes.forEach(n => typo(n));
    })).observe(root, { childList: true, subtree: true, characterData: true });
  }
  /* ---------- Aides à l'apprentissage dans une synthèse (décembre 2026) ----------
     Pour chaque partie (h3 « 1. … » ou « Compléments … ») : étoiles de priorité, encadré « L'essentiel » sous le titre,
     encadré « Teste-toi » à la fin de la partie (données : data/essentiel.js, BP.ESS). Les mentions « examen 2012 »,
     « Examens 2014 et 2017 »… deviennent des étiquettes visibles. print = true : réponses affichées (PDF). */
  const MOIS = '(?:janvier|février|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)';
  const EXAM_RE = new RegExp(`\\b[Ee]xamens?\\s+(?:${MOIS}\\s+)?\\d{4}(?:\\s*(?:,|et)\\s*(?:${MOIS}\\s+)?\\d{4})*`, 'g');
  const STARS = { 3: ['★★★', 'Tombe souvent à l\'examen'], 2: ['★★', 'Tombe parfois'], 1: ['★', 'Rarement demandé : à survoler'] };
  function examTags(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n =>
      n.parentNode.closest('svg,.exam,.ess,.testy,button,h3') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(n => {
      const s = n.nodeValue; EXAM_RE.lastIndex = 0; if (!EXAM_RE.test(s)) return;
      EXAM_RE.lastIndex = 0; const frag = document.createDocumentFragment(); let last = 0, m;
      while ((m = EXAM_RE.exec(s))) {
        if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
        const sp = document.createElement('span'); sp.className = 'exam'; sp.textContent = m[0]; frag.appendChild(sp);
        last = m.index + m[0].length;
      }
      if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
      n.parentNode.replaceChild(frag, n);
    });
  }
  function enrichSynth(root, id, print) {
    if (!root) return;
    examTags(root);
    const E = (window.BP.ESS || {})[id] || {};
    const hs = [...root.querySelectorAll('h3')].filter(h => !h.classList.contains('part')), fin = [];
    hs.forEach((h, i) => {
      const txt = h.textContent.trim(), m = txt.match(/^(\d+)\./), key = m ? m[1] : /^Compl/i.test(txt) ? 'C' : null;
      const d = key && E[key]; if (!d) return;
      h.dataset.t = txt; h.dataset.p = d.p;
      const st = document.createElement('span'); st.className = 'prio p' + d.p; st.title = STARS[d.p][1]; st.textContent = STARS[d.p][0];
      h.appendChild(st);
      const ess = document.createElement('div'); ess.className = 'ess';
      ess.innerHTML = `<div class="ess-h">L'essentiel <span>${STARS[d.p][0]} ${STARS[d.p][1].toLowerCase()}</span></div><ul>${d.e.map(x => `<li>${x}</li>`).join('')}</ul>`;
      h.after(ess);
      const ty = document.createElement('div'); ty.className = 'testy';
      ty.innerHTML = `<div class="ess-h">Teste-toi <span>répondez de tête avant d'afficher la réponse</span></div>` +
        d.t.map(([q, a]) => `<div class="ty-q"><p><b>Q.</b> ${q}</p>${print ? `<p class="ty-a"><b>R.</b> ${a}</p>` : `<button class="btn small ty-show" type="button"><i class="fa-solid fa-eye"></i> Réponse</button><p class="ty-a hidden"><b>R.</b> ${a}</p>`}</div>`).join('');
      // Chapitres réécrits en version courte (E.fin, choix de Sonia du 20/12/2026) : tous les « Teste-toi » en fin de chapitre.
      if (E.fin) { ty.querySelector('.ess-h').firstChild.textContent = 'Teste-toi · ' + txt + ' '; fin.push(ty); return; }
      // Fin de la partie : juste avant le titre h3 suivant (quel qu'il soit), sinon à la fin du conteneur.
      let next = h.nextElementSibling; while (next && next.tagName !== 'H3') next = next.nextElementSibling;
      if (next) next.before(ty); else (h.parentNode || root).appendChild(ty);
    });
    if (fin.length) {
      const h = document.createElement('h3'); h.className = 'part'; h.textContent = 'Teste-toi : tout le chapitre';
      const p = document.createElement('p'); p.textContent = 'Après la lecture : répondez de tête, partie par partie, puis vérifiez. Une réponse manquée renvoie à la partie du même nom.';
      // Juste après la dernière partie de la synthèse : avant le titre de section suivant (PDF : « Annales… »), sinon à la fin.
      let next = hs[hs.length - 1].nextElementSibling; while (next && !(next.tagName === 'H3' && next.classList.contains('part'))) next = next.nextElementSibling;
      if (next) next.before(h, p, ...fin); else root.append(h, p, ...fin);
    }
    if (!print && !root.dataset.tyOn) root.dataset.tyOn = '1', root.addEventListener('click', e => { const b = e.target.closest('.ty-show'); if (!b) return; b.nextElementSibling.classList.remove('hidden'); b.remove(); });
  }
  return { chapter, extend, list, get, LVL, typo, fixText, watch, enrichSynth, examTags };
})();
