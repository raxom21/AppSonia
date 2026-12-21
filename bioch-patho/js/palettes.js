/* Palettes de couleurs interchangeables. Chargé dans le <head> : applique la palette mémorisée avant l'affichage.
   Chaque palette part de quelques couleurs « graines » ; les teintes claires et sombres sont calculées. */
window.Palettes = (function () {
  const P = {
    encre:    { name: 'Encre et or',          desc: 'Bleu nuit profond, or doux : sobre et élégant.',            primary: '#1c2541', accent: '#c9a227', key: '#b08a1e', trap: '#b3412f', tip: '#3c6e9f', paper: '#f4f2ec' },
    ocean:    { name: 'Océan',                desc: 'Bleu marine et bleu ciel : frais, très reposant.',           primary: '#0b3c5d', accent: '#2f8ac4', key: '#b8861b', trap: '#c0443a', tip: '#5a7f99', paper: '#eef4f8' },
    indigo:   { name: 'Indigo et safran',     desc: 'Bleu indigo et jaune safran : contraste stimulant.',        primary: '#26296b', accent: '#e39b2d', key: '#c98516', trap: '#c2413b', tip: '#4f62b0', paper: '#f3f2f8' },
    carmin:   { name: 'Carmin',               desc: 'Rouge carmin et crème : chaleureux, affirmé.',              primary: '#5e1220', accent: '#b8283d', key: '#a36d1c', trap: '#d0611f', tip: '#4f6b8a', paper: '#f8f1ef' },
    framboise:{ name: 'Framboise et graphite',desc: 'Rose framboise sur gris graphite : moderne et vif.',        primary: '#26262c', accent: '#c2185b', key: '#a8730f', trap: '#d24a2b', tip: '#4d6a86', paper: '#f5f2f3' },
    mandarine:{ name: 'Anthracite et mandarine', desc: 'Gris anthracite et orange mandarine : énergique.',        primary: '#24272c', accent: '#e2711d', key: '#b78a16', trap: '#c43a35', tip: '#4c6c8c', paper: '#f2f1ef' },
    ardoise:  { name: 'Ardoise et moutarde',  desc: 'Gris-bleu ardoise et jaune moutarde : calme, lisible.',     primary: '#2f3e4e', accent: '#d4a017', key: '#b88a10', trap: '#b84a3a', tip: '#55789a', paper: '#eef0f2' },
    royal:    { name: 'Bleu roi et ambre',    desc: 'Bleu roi éclatant et ambre : dynamique, net.',              primary: '#1e3a8a', accent: '#f59e0b', key: '#d08508', trap: '#d1453b', tip: '#4b6fd1', paper: '#f1f4fb' },
    givre:    { name: 'Givre',                desc: 'Bleu acier et gris perle : très doux pour les yeux.',       primary: '#2c4560', accent: '#5b8fc7', key: '#7b6a2e', trap: '#b5524a', tip: '#5d7f9e', paper: '#f0f3f7' },
    poudre:   { name: 'Rose poudré et marine',desc: 'Vieux rose et bleu marine : délicat, raffiné.',             primary: '#23305a', accent: '#cf6f7d', key: '#a9772a', trap: '#bf3f3a', tip: '#4f6f9d', paper: '#faf2f2' },
    cacao:    { name: 'Cacao (version précédente)', desc: 'Brun et crème.',                                       primary: '#3e2a1e', accent: '#b0602c', key: '#9a7a3a', trap: '#a8442f', tip: '#4d6b78', paper: '#f4ede3' }
  };
  const DEFAULT = 'ocean';
  const KEY = 'biochPathoPalette';

  /* Petits utilitaires de couleur */
  const hex2rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const rgb2hex = c => '#' + c.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => { const x = hex2rgb(a), y = hex2rgb(b); return rgb2hex(x.map((v, i) => v + (y[i] - v) * t)); };
  const rgba = (h, a) => { const c = hex2rgb(h); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; };

  function vars(p, dark) {
    const v = {};
    if (!dark) {
      Object.assign(v, {
        '--paper': p.paper, '--surface': rgba(mix(p.paper, '#ffffff', .75), .88), '--surface-solid': mix(p.paper, '#ffffff', .8), '--surface-2': mix(p.paper, '#ffffff', .4),
        '--ink': mix(p.primary, '#000000', .35), '--ink-2': mix(p.primary, '#6b6b6b', .45), '--muted': mix(p.primary, '#a0a0a0', .65),
        '--line': rgba(p.primary, .13), '--line-strong': rgba(p.primary, .24),
        '--accent': p.accent, '--accent-ink': mix(p.accent, '#000000', .38), '--accent-soft': mix(p.accent, '#ffffff', .85),
        '--tA': mix(p.trap, '#ffffff', .86), '--tB': mix(p.tip, '#ffffff', .86), '--tC': mix(p.key, '#ffffff', .84), '--tD': mix(p.accent, '#ffffff', .84), '--tX': mix(p.primary, p.paper, .9),
        '--cA': p.trap, '--cB': p.tip, '--cC': p.key, '--cD': p.accent,
        '--ok': '#4f8a5b', '--ok-soft': '#e7f1e8', '--ko': p.trap, '--ko-soft': mix(p.trap, '#ffffff', .86),
        '--zebra': rgba(p.accent, .05), '--blob1': rgba(p.accent, .18), '--blob2': rgba(p.primary, .12), '--blob3': rgba(p.tip, .12),
        '--shadow': `0 2px 6px ${rgba(p.primary, .05)}, 0 20px 44px -22px ${rgba(p.primary, .3)}`
      });
    } else {
      const base = mix(p.primary, '#000000', .72);
      Object.assign(v, {
        '--paper': base, '--surface': rgba(mix(p.primary, '#000000', .55), .88), '--surface-solid': mix(p.primary, '#000000', .55), '--surface-2': mix(p.primary, '#000000', .48),
        '--ink': mix(p.paper, '#ffffff', .2), '--ink-2': mix(p.paper, p.primary, .25), '--muted': mix(p.paper, p.primary, .45),
        '--line': 'rgba(255,255,255,.11)', '--line-strong': 'rgba(255,255,255,.2)',
        '--accent': mix(p.accent, '#ffffff', .25), '--accent-ink': mix(p.accent, '#ffffff', .35), '--accent-soft': mix(p.accent, base, .75),
        '--tA': mix(p.trap, base, .76), '--tB': mix(p.tip, base, .76), '--tC': mix(p.key, base, .76), '--tD': mix(p.accent, base, .76), '--tX': mix(p.primary, base, .55),
        '--cA': mix(p.trap, '#ffffff', .35), '--cB': mix(p.tip, '#ffffff', .4), '--cC': mix(p.key, '#ffffff', .35), '--cD': mix(p.accent, '#ffffff', .3),
        '--ok': '#9fd0a8', '--ok-soft': '#1d2e22', '--ko': mix(p.trap, '#ffffff', .35), '--ko-soft': mix(p.trap, base, .76),
        '--zebra': 'rgba(255,255,255,.03)', '--blob1': rgba(p.accent, .14), '--blob2': rgba(p.tip, .10), '--blob3': rgba(p.primary, .18),
        '--shadow': '0 2px 6px rgba(0,0,0,.3), 0 20px 44px -22px rgba(0,0,0,.7)'
      });
    }
    Object.assign(v, {
      '--primary': p.primary,
      '--grad': `linear-gradient(135deg, ${mix(p.accent, '#ffffff', .2)} 0%, ${p.accent} 40%, ${mix(p.accent, p.primary, .55)} 70%, ${p.primary} 100%)`,
      '--grad-soft': `linear-gradient(135deg, ${rgba(p.accent, dark ? .14 : .14)}, ${rgba(p.primary, .07)} 55%, ${rgba(p.tip, .08)})`,
      '--chrome': rgba(dark ? mix(p.primary, '#000000', .6) : mix(p.primary, '#000000', .25), .88),
      '--glow': rgba(p.accent, .75)
    });
    return v;
  }

  function current() { let k = null; try { k = localStorage.getItem(KEY); } catch (e) {} return P[k] ? k : DEFAULT; }
  function apply(key) {
    key = P[key] ? key : current();
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    const v = vars(P[key], dark), s = document.documentElement.style;
    Object.keys(v).forEach(k => s.setProperty(k, v[k]));
    document.documentElement.setAttribute('data-palette', key);
  }
  function choose(key) { try { localStorage.setItem(KEY, key); } catch (e) {} apply(key); }
  return { P, apply, choose, current, vars, DEFAULT };
})();
