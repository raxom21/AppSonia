/* Révision des images : toutes les images de l'app avec les noms affichés sur les côtés et reliés par un trait. */
(function () {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const MODS = [['thorax', 'Thorax'], ['abdomen', 'Abdomen'], ['urogenital', 'Pelvis']];
  const TYPES = [
    ['toutes', 'Toutes'],
    ['cadavre', 'Photos cadavériques'],
    ['coupe', 'Coupes anatomiques'],
    ['scan', 'Scanners et IRM'],
    ['radio', 'Radiographies'],
    ['oper', 'Vues opératoires'],
    ['schema', 'Schémas']
  ];
  const typeDe = m => /schéma/i.test(m) ? 'schema' : /coupe anatomique/i.test(m) ? 'coupe' : /TDM|IRM/.test(m) ? 'scan' : /opératoire/i.test(m) ? 'oper' : /cadavérique/i.test(m) ? 'cadavre' : 'radio';
  const CONSIGNE = /identifie|nommez|écri(s|vez) |affiche|entourez|ignore|les numéros sont|masquée/i;
  const description = p => p.replace(/<[^>]+>/g, '').split(/(?<=[.!?])\s+/).filter(s => s && !CONSIGNE.test(s)).join(' ');

  let CARTES = null;
  /* Une seule carte par image : les exercices qui partagent une image sont réunis. */
  function cartes() {
    if (CARTES) return CARTES;
    const par = new Map();
    ANAT.imaging.forEach(q => {
      const pins = !!q.pins || q.targets.some(t => !/^\d+$/.test(t.n));
      const k = q.img;
      if (!par.has(k)) par.set(k, { id: q.id, img: q.img, module: q.module, type: typeDe(q.modality), modality: q.modality, src: q.src, pins: false, titre: '', notes: [], t: [] });
      const c = par.get(k);
      const d = description(q.prompt); if (d.length > c.titre.length) c.titre = d;
      if (q.note && !c.notes.includes(q.note)) c.notes.push(q.note);
      q.targets.forEach(t => {
        const meme = c.t.find(o => o.label === t.label);
        if (meme && (pins !== meme.pin || Math.hypot(meme.x - t.x, meme.y - t.y) < .08)) return;
        c.t.push({ n: t.n, label: t.label, detail: t.detail || '', x: t.x, y: t.y, pin: pins });
      });
    });
    CARTES = [...par.values()];
    // Pastilles de l'app : numérotées de haut en bas. Numéros imprimés sur l'image : conservés.
    CARTES.forEach(c => {
      const p = c.t.filter(t => t.pin);
      if (p.length === c.t.length) p.forEach((t, i) => t.n = i + 1);
      else p.forEach((t, i) => t.n = String.fromCharCode(65 + i));
      c.t.sort((a, b) => (+a.n || 99) - (+b.n || 99));
    });
    return CARTES;
  }

  const nom = (t, i) => `<button type="button" class="ri-nom" data-i="${i}"><b>${esc(t.n)}</b><span class="ri-txt">${esc(t.label)}${t.detail ? `<small>${esc(t.detail)}</small>` : ''}</span><span class="ri-cache">Voir le nom</span></button>`;
  const figure = c => `<div class="ri-fig"><div class="ri-img"><img src="${esc(c.img)}" alt="${esc(c.modality)}" loading="lazy">${c.t.map((t, i) => `<span class="ri-pt${t.pin ? '' : ' imp'}" data-i="${i}" style="left:${t.x * 100}%;top:${t.y * 100}%">${t.pin ? esc(t.n) : ''}</span>`).join('')}</div><svg class="ri-traits" aria-hidden="true"></svg><div class="ri-noms">${c.t.map(nom).join('')}</div></div>`;

  /* Place les noms à gauche et à droite de l'image, à la hauteur de leur structure, sans chevauchement. */
  function placer(fig, c) {
    const img = fig.querySelector('img'), svg = fig.querySelector('.ri-traits'), boite = fig.querySelector('.ri-img'), W = fig.clientWidth;
    if (!img.naturalWidth || !W) return;
    fig.classList.add('pret');
    const large = W >= 760; fig.classList.toggle('large', large);
    const bordImp = c.t.filter(t => !t.pin && (t.x < .13 || t.x > .87 || t.y < .17 || t.y > .85)).length;
    fig.classList.toggle('discret', bordImp >= c.t.length / 2);
    const noms = [...fig.querySelectorAll('.ri-nom')];
    if (!large) { svg.innerHTML = ''; fig.style.height = ''; boite.style.cssText = ''; noms.forEach(n => { n.style.cssText = ''; }); return; }
    const COL = Math.min(230, W * .23), ECART = 22, r = img.naturalHeight / img.naturalWidth;
    const hMax = fig.closest('.ri-zoom') ? Math.max(560, innerHeight - 150) : Math.max(460, Math.min(innerHeight * .78, 760));
    const w = Math.min(W - 2 * (COL + ECART), hMax / r), h = w * r, x0 = (W - w) / 2;
    const tri = c.t.map((t, i) => ({ t, i })).sort((a, b) => a.t.x - b.t.x), moitie = Math.ceil(tri.length / 2);
    const cotes = [tri.slice(0, moitie), tri.slice(moitie)];
    noms.forEach(n => { n.style.width = COL + 'px'; });
    const haut = cotes.map(l => l.reduce((s, o) => s + (o.h = noms[o.i].offsetHeight) + 6, 0));
    const H = Math.max(h, ...haut), y0 = (H - h) / 2;
    fig.style.height = H + 'px'; boite.style.cssText = `position:absolute;left:${x0}px;top:${y0}px;width:${w}px;height:${h}px`;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.style.height = H + 'px';
    let s = '';
    cotes.forEach((l, k) => {
      l.sort((a, b) => a.t.y - b.t.y);
      let y = 0; l.forEach(o => { o.y = Math.max(y, y0 + o.t.y * h - o.h / 2); y = o.y + o.h + 6; });
      let bas = H; for (let j = l.length - 1; j >= 0; j--) { const o = l[j]; o.y = Math.min(o.y, bas - o.h); bas = o.y - 6; }
      const bord = k ? x0 + w + ECART : x0 - ECART;
      l.forEach(o => {
        const n = noms[o.i]; n.style.top = o.y + 'px'; n.style.left = (k ? bord : bord - COL) + 'px'; n.classList.toggle('d', !k);
        let px = x0 + o.t.x * w, py = y0 + o.t.y * h; const ly = o.y + o.h / 2;
        const d = Math.hypot(bord - px, ly - py) || 1, ray = o.t.pin ? 9 : 11;
        px += (bord - px) / d * ray; py += (ly - py) / d * ray;
        s += `<g data-i="${o.i}"><line class="h" x1="${bord}" y1="${ly}" x2="${px}" y2="${py}"/><line class="l" x1="${bord}" y1="${ly}" x2="${px}" y2="${py}"/></g>`;
      });
    });
    svg.innerHTML = s;
  }
  function brancher(el, c) {
    const fig = el.querySelector('.ri-fig'), img = fig.querySelector('img');
    const f = () => placer(fig, c);
    if (img.complete) f(); img.addEventListener('load', f);
    new ResizeObserver(() => { if (fig._w !== fig.clientWidth) { fig._w = fig.clientWidth; f(); } }).observe(fig);
    const viser = i => { fig.classList.toggle('vise', i != null); fig.querySelectorAll('[data-i]').forEach(x => x.classList.toggle('on', x.dataset.i === i)); };
    fig.addEventListener('mouseover', e => { const x = e.target.closest('[data-i]'); viser(x ? x.dataset.i : null); });
    fig.addEventListener('mouseleave', () => viser(null));
    fig.addEventListener('click', e => {
      const x = e.target.closest('[data-i]'); if (!x) return;
      viser(x.dataset.i); fig.querySelector(`.ri-nom[data-i="${x.dataset.i}"]`).classList.toggle('vu');
    });
  }

  let mod = 'thorax', type = 'toutes', cache = false;
  function agrandir(c) {
    const z = document.createElement('div'); z.className = 'ri-zoom' + (cache ? ' ri-masque' : '');
    z.innerHTML = `<div class="ri-zbar"><b>${esc(c.modality)}</b><button type="button" class="btn">Fermer</button></div><div class="ri-zcorps"><div class="ri-zin">${figure(c)}</div></div>`;
    document.body.appendChild(z); document.body.style.overflow = 'hidden'; brancher(z, c);
    const fermer = () => { z.remove(); document.body.style.overflow = ''; removeEventListener('keydown', k); };
    const k = e => { if (e.key === 'Escape') fermer(); }; addEventListener('keydown', k);
    z.querySelector('.btn').onclick = fermer; z.querySelector('.btn').focus();
  }
  function render() {
    const $ = s => document.querySelector(s), tout = cartes(), dMod = tout.filter(c => c.module === mod);
    if (type !== 'toutes' && !dMod.some(c => c.type === type)) type = 'toutes';
    $('#ri-modules').innerHTML = MODS.map(([k, l]) => `<button type="button" class="chip${k === mod ? ' on' : ''}" data-m="${k}">${l}<span class="chip-n">${tout.filter(c => c.module === k).length}</span></button>`).join('');
    $('#ri-types').innerHTML = TYPES.map(([k, l]) => [k, l, k === 'toutes' ? dMod.length : dMod.filter(c => c.type === k).length]).filter(x => x[2]).map(([k, l, n]) => `<button type="button" class="chip${k === type ? ' on' : ''}" data-t="${k}">${l}<span class="chip-n">${n}</span></button>`).join('');
    document.querySelectorAll('#ri-modules .chip').forEach(b => b.onclick = () => { mod = b.dataset.m; render(); });
    document.querySelectorAll('#ri-types .chip').forEach(b => b.onclick = () => { type = b.dataset.t; render(); });
    const liste = dMod.filter(c => type === 'toutes' || c.type === type), L = $('#ri-liste'), cb = $('#ri-cacher');
    cb.checked = cache; cb.onchange = () => { cache = cb.checked; L.classList.toggle('ri-masque', cache); L.querySelectorAll('.vu').forEach(n => n.classList.remove('vu')); };
    L.classList.toggle('ri-masque', cache);
    L.innerHTML = liste.map((c, i) => `<article class="card ri-carte" data-c="${i}"><div class="ri-tete"><div><p class="eyebrow">${esc(c.modality)}</p>${c.titre ? `<p class="ri-titre">${esc(c.titre)}</p>` : ''}</div><button type="button" class="btn btn-ghost ri-plus">Agrandir</button></div>${figure(c)}<p class="ri-aide">Suis le trait imprimé qui part de chaque numéro : il mène à la structure.</p>${c.notes.map(n => `<p class="ri-note">${n}</p>`).join('')}<p class="ri-src">${esc(c.src)}</p></article>`).join('');
    L.querySelectorAll('.ri-carte').forEach((el, i) => { brancher(el, liste[i]); el.querySelector('.ri-plus').onclick = () => agrandir(liste[i]); });
  }
  window.RevisionImages = { render, cartes };
})();
