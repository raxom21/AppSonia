/* Typographie française automatique : espaces insécables là où une coupure de ligne serait fautive
   (« 4 °C », « 13 % », « n° 5 », « p. 73 », « T12 : », « « mot » », « 1 240 »).
   S'applique à tout texte affiché, y compris le contenu généré ensuite (MutationObserver) et les réponses de Gemini. */
window.Typo = (function () {
  const NB = '\u00A0', NN = '\u202F';   // espace insécable, espace fine insécable
  const UNITS = '°C|°F|°|%|‰|cm|mm|m|km|ml|mL|l|L|g|kg|mg|µg|mmHg|cmH2O|s|min|h|j|ans?|mois|semaines?|jours?|heures?|points?|pts?|cas|V\\/F|questions?|items?|structures?|vertèbres?|côtes?|fois|×|x';
  const rules = [
    [new RegExp(`(\\d)[ \\u00A0](?=(?:${UNITS})(?![\\p{L}]))`, 'gu'), `$1${NB}`], // nombre + unité
    [/(\d)[ \u00A0](\d{3})(?!\d)/g, `$1${NN}$2`],                                     // 1 240
    [/[ \u00A0]([:;!?»])/g, `${NN}$1`],                                               // ponctuation haute
    [/«[ \u00A0]/g, `«${NN}`],
    [/(^|[\s(])(n°|N°|p\.|pp\.|fig\.|Fig\.|chap\.|art\.|§)[ ](?=[\dIVX])/g, `$1$2${NB}`], // n° 5, p. 73
    [/(^|[\s(])([+−-]|≈|<|>|≤|≥|=)[ ](?=\d)/g, `$1$2${NB}`],                    // ≈ 13, + 1
    [/(\d)[ ]([\/–-])[ ](?=[+−-]?\d)/g, `$1${NB}$2${NB}`],                       // +1 / −1, 9 à 11 reste libre
    [/(\S) ([+=/→↔×]) (?=\S)/g, `$1 $2${NB}`],
    [/(^|[(\[])([+=→]) (?=\S)/g, `$1$2${NB}`],                                         // « (+ conduit »                                       // « A + B », « A = B » : le signe reste avec ce qui suit
    [/(^|\s)([àaÀyô]|[A-ZÉ]\.?)[ ](?=\S)/g, `$1$2${NB}`]                           // mot d'une lettre en fin de ligne
  ];
  const fix = s => rules.reduce((t, [re, rep]) => t.replace(re, rep), s);
  const SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|CODE|PRE)$/;
  const set = (n, v) => { if (v !== n.nodeValue) n.nodeValue = v; };
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) root = root.parentNode;
    if (!root || root.nodeType !== 1 || SKIP.test(root.nodeName) || root.isContentEditable) return;
    const it = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => (n.parentNode && SKIP.test(n.parentNode.nodeName)) ? 2 : 1 });
    const nodes = []; while (it.nextNode()) if (it.currentNode.nodeValue) nodes.push(it.currentNode);
    nodes.forEach(n => set(n, fix(n.nodeValue)));
    // Jonctions entre deux nœuds (« à <b>gauche</b> », « 4 <b>°C</b> », « <b>mot</b> : ») : les règles ne remplacent
    // qu'un caractère par un autre, on peut donc corriger la fin de l'un et le début de l'autre ensemble.
    for (let i = 0; i + 1 < nodes.length; i++) {
      const a = nodes[i], b = nodes[i + 1], av = a.nodeValue, bv = b.nodeValue;
      if (!/[\s  ]$/.test(av) && !/^[\s  ]/.test(bv)) continue;
      const k = Math.min(16, av.length), h = Math.min(16, bv.length);
      const joined = av.slice(-k) + bv.slice(0, h), fixed = fix(joined);
      if (fixed === joined || fixed.length !== joined.length) continue;
      set(a, av.slice(0, av.length - k) + fixed.slice(0, k));
      set(b, fixed.slice(k) + bv.slice(h));
    }
  }
  function start() {
    if (/[?&]notypo\b/.test(location.search)) return; // diagnostic : comparer avec et sans la passe typographique
    walk(document.body);
    let pending = new Set(), queued = false;
    new MutationObserver(ms => {
      ms.forEach(m => pending.add(m.type === 'characterData' ? m.target.parentNode : m.target));
      if (queued) return; queued = true;
      queueMicrotask(() => { const p = pending; pending = new Set(); queued = false; p.forEach(walk); });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  return { fix };
})();
