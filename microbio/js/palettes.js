/* Palettes interchangeables, propres à MICROBIO. Chargé dans le <head> : applique la palette mémorisée avant l'affichage.
   La palette par défaut (terracotta) est celle de la feuille de style ; les autres sont calculées à partir de 4 couleurs « graines ». */
window.Palettes = (function () {
  const P = {
    terracotta: { name: 'Terracotta et ocre', desc: 'Terre cuite et ocre doré sur fond pêche : chaleureux, reposant.', primary: '#a4472b', second: '#c8922e', trap: '#7a2e1f', paper: '#faf3ec' },
    cannelle:   { name: 'Cannelle et miel',   desc: 'Brun cannelle et jaune miel : doux, très lisible.',            primary: '#8b4a2b', second: '#d9a441', trap: '#9c2f24', paper: '#fbf5ea' },
    bordeaux:   { name: 'Bordeaux et sable',  desc: 'Rouge bordeaux profond et sable doré : élégant.',              primary: '#7a2232', second: '#c79a4b', trap: '#b0452b', paper: '#f9f3ee' },
    rouille:    { name: 'Rouille et ardoise', desc: 'Orange rouille et gris-bleu ardoise : contraste calme.',       primary: '#a14a22', second: '#4f6b80', trap: '#7d2a1c', paper: '#f5f2ee' },
    corail:     { name: 'Corail et nuit',     desc: 'Corail lumineux et bleu nuit : vif et stimulant.',             primary: '#c0563c', second: '#2b3f63', trap: '#8c2a1e', paper: '#fbf2ee' },
    argile:     { name: 'Argile et pierre',   desc: 'Rose argile et gris pierre : le plus doux pour les yeux.',     primary: '#9a5a4a', second: '#8a8173', trap: '#8a2f25', paper: '#f6f2ef' }
  };
  const DEFAULT = 'terracotta', KEY = 'microbioPalette';
  const hex2rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const rgb2hex = c => '#' + c.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => { const x = hex2rgb(a), y = hex2rgb(b); return rgb2hex(x.map((v, i) => v + (y[i] - v) * t)); };
  const rgba = (h, a) => { const c = hex2rgb(h); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; };
  const NAMES = ['--terra', '--terra-2', '--ocre', '--brick', '--grad', '--grad-soft', '--paper', '--surface', '--surface-solid', '--surface-2', '--ink', '--ink-2', '--muted', '--line', '--line-strong', '--navy', '--navy-soft', '--accent', '--accent-soft', '--warn', '--warn-soft', '--chrome', '--solid', '--on-solid', '--glow'];

  function vars(p, dark) {
    const v = {
      '--terra': p.primary, '--terra-2': mix(p.primary, p.second, .4), '--ocre': p.second, '--brick': p.trap,
      '--grad': `linear-gradient(135deg, ${mix(p.primary, '#000000', .12)} 0%, ${p.primary} 32%, ${mix(p.primary, p.second, .5)} 66%, ${p.second} 100%)`,
      '--grad-soft': `linear-gradient(135deg, ${rgba(p.primary, .10)}, ${rgba(p.second, .12)})`,
      '--glow': rgba(p.primary, .45)
    };
    if (!dark) Object.assign(v, {
      '--paper': p.paper, '--surface': 'rgba(255,255,255,.86)', '--surface-solid': '#ffffff', '--surface-2': mix(p.paper, '#ffffff', .5),
      '--ink': mix(p.primary, '#000000', .78), '--ink-2': mix(p.primary, '#3a3a3a', .7), '--muted': mix(p.primary, '#8a8a8a', .7),
      '--line': rgba(mix(p.primary, '#000000', .3), .13), '--line-strong': rgba(mix(p.primary, '#000000', .3), .26),
      '--navy': p.primary, '--navy-soft': mix(p.primary, '#ffffff', .86), '--accent': p.trap, '--accent-soft': mix(p.trap, '#ffffff', .86),
      '--warn': mix(p.second, '#000000', .2), '--warn-soft': mix(p.second, '#ffffff', .84),
      '--chrome': rgba(mix(p.primary, '#000000', .62), .86), '--solid': mix(p.primary, '#000000', .62), '--on-solid': '#ffffff'
    });
    else {
      const base = mix(p.primary, '#000000', .84);
      Object.assign(v, {
        '--paper': base, '--surface': rgba(mix(p.primary, '#000000', .72), .86), '--surface-solid': mix(p.primary, '#000000', .72), '--surface-2': mix(p.primary, '#000000', .66),
        '--ink': mix(p.paper, '#ffffff', .2), '--ink-2': mix(p.paper, p.primary, .22), '--muted': mix(p.paper, p.primary, .42),
        '--line': 'rgba(255,255,255,.11)', '--line-strong': 'rgba(255,255,255,.22)',
        '--navy': mix(p.primary, '#ffffff', .42), '--navy-soft': mix(p.primary, base, .72), '--accent': mix(p.trap, '#ffffff', .5), '--accent-soft': mix(p.trap, base, .7),
        '--warn': mix(p.second, '#ffffff', .3), '--warn-soft': mix(p.second, base, .78),
        '--chrome': rgba(mix(p.primary, '#000000', .85), .86), '--solid': mix(p.paper, '#ffffff', .2), '--on-solid': base
      });
    }
    return v;
  }
  function current() { let k = null; try { k = localStorage.getItem(KEY); } catch (e) {} return P[k] ? k : DEFAULT; }
  function apply(key) {
    key = P[key] ? key : current();
    const s = document.documentElement.style;
    NAMES.forEach(n => s.removeProperty(n));
    if (key !== DEFAULT) {
      const v = vars(P[key], document.documentElement.getAttribute('data-theme') === 'dark');
      Object.keys(v).forEach(k => s.setProperty(k, v[k]));
    }
    document.documentElement.setAttribute('data-palette', key);
  }
  function choose(key) { try { localStorage.setItem(KEY, key); } catch (e) {} apply(key); }
  return { P, apply, choose, current, DEFAULT };
})();
