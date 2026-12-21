/* Typographie française automatique, appliquée à tout le texte affiché (app, réponses de Gemini, PDF).
   Évite les coupures de ligne non professionnelles : « 4 | °C », « 13 | % », « S. | aureus », « anti- | acides », « ≈ | 20 ». */
window.Typo = (function () {
  const NB = ' ';
  const SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|OPTION|CODE|PRE)$/;
  const RULES = [
    [/(\d) (\d{3})(?!\d)/g, '$1' + NB + '$2'],                       // milliers : 10 000
    [/(\d)[ ]+(?=[^\s\d–-])/g, '$1' + NB],                           // nombre + unité ou nom : 4 °C, 13 %, 10 jours
    [/([≈<>≤≥±~×→←↑↓=]) +(?=\S)/g, '$1' + NB],                       // ≈ 20, < 200, → fibrine
    [/(?<=\S|^) +(?=[:;!?»%‰→←↑↓=])/g, NB],                           // espace avant : ; ! ? » % → (y compris en début de nœud, après une balise)
    [/« +/g, '«' + NB],                                               // après «
    [/\b([A-Z][a-z]?)\. (?=[a-zé])/g, '$1.' + NB],                    // S. aureus, E. coli, Cl. difficile
    [/\b(Dr|Dre|Pr|n°|p\.|cf\.) /g, '$1' + NB],
    [/ (et al\.)/g, NB + '$1']
  ];
  const HYPH = /[\wÀ-ÿαβγ]+(?:-[\wÀ-ÿαβγ]+)+/g;                    // mots composés courts : insécables
  function skip(node) {
    for (let p = node.parentNode; p && p.nodeType === 1; p = p.parentNode) {
      if (SKIP.test(p.nodeName) || p.classList.contains('nw') || p.namespaceURI === 'http://www.w3.org/2000/svg') return p.namespaceURI === 'http://www.w3.org/2000/svg' ? 'svg' : true;
    }
    return false;
  }
  /* Texte qui précède immédiatement ce nœud (le nombre peut se trouver dans une balise : <b>type 1</b> persiste). */
  function prevText(node) {
    let n = node;
    while (n && !n.previousSibling) { n = n.parentNode; if (n && n.nodeType === 1 && /^(P|LI|TD|TH|DIV|H\d|BODY)$/.test(n.nodeName)) return ''; }
    if (!n) return '';
    n = n.previousSibling;
    if (n.nodeType === 3) return n.nodeValue;
    // Élément affiché en bloc (date d'une frise, titre d'étape) : l'espace suivante est invisible, ne pas la rendre insécable.
    if (n.nodeType === 1 && window.getComputedStyle && getComputedStyle(n).display !== 'inline') return '';
    return n.textContent || '';
  }
  function fixNode(node) {
    const sk = skip(node);
    if (sk === true) return;
    const s = node.nodeValue;
    let t = s;
    RULES.forEach(([re, rep]) => { t = t.replace(re, rep); });
    if (/^ +[^\s\d–-]/.test(t) && /\d$/.test(prevText(node))) t = t.replace(/^ +/, NB);
    if (t !== s) node.nodeValue = t;
    if (sk === 'svg' || !node.parentNode) return;
    // Mots composés courts (≤ 18 caractères) : on les entoure d'un span insécable.
    HYPH.lastIndex = 0;
    if (!HYPH.test(t)) return;
    HYPH.lastIndex = 0;
    const frag = document.createDocumentFragment();
    let last = 0, m, changed = false;
    while ((m = HYPH.exec(t))) {
      if (m[0].length > 18) continue;
      changed = true;
      if (m.index > last) frag.appendChild(document.createTextNode(t.slice(last, m.index)));
      const sp = document.createElement('span'); sp.className = 'nw'; sp.textContent = m[0];
      frag.appendChild(sp); last = m.index + m[0].length;
    }
    if (!changed) return;
    if (last < t.length) frag.appendChild(document.createTextNode(t.slice(last)));
    node.parentNode.replaceChild(frag, node);
  }
  function fix(root) {
    if (!root) return;
    if (root.nodeType === 3) return fixNode(root);
    for (let pass = 0; pass < 2; pass++) { // 2e passe : nœuds créés autour des mots composés protégés
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [];
      while (w.nextNode()) list.push(w.currentNode);
      list.forEach(fixNode);
    }
  }
  /* Surveille un conteneur : tout texte ajouté ou modifié est corrigé (rendu des chapitres, séries, flux Gemini). */
  function watch(root) {
    fix(root);
    let busy = false;
    new MutationObserver(muts => {
      if (busy) return; busy = true;
      muts.forEach(m => {
        if (m.type === 'characterData') fixNode(m.target);
        else m.addedNodes.forEach(n => { if (n.nodeType === 1 && n.classList.contains('nw')) return; fix(n); });
      });
      busy = false;
    }).observe(root, { childList: true, subtree: true, characterData: true });
  }
  return { fix, watch };
})();
