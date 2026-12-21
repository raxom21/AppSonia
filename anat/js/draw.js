/* Atelier stylet : dessin vectoriel sur image + superposition des repères corrigés.
   Les traits sont stockés en coordonnées normalisées (0..1) pour rester justes à toute taille d'écran. */
window.Draw = (function () {
  const COLORS = ['#e0313b', '#2f6fde', '#16a36a', '#f2c230', '#ffffff', '#1b1e25'];
  let lastPenTime = 0;

  function penOnly() {
    try { return !!(JSON.parse(localStorage.getItem('anatQuizV1') || '{}').settings || {}).penOnly; } catch (e) { return false; }
  }

  function create(host, opts) {
    opts = opts || {};
    const pad = !opts.img;                       // mode « feuille blanche » pour réponses manuscrites
    const state = { tool: 'pen', color: pad ? '#1b1e25' : COLORS[0], width: 3, strokes: [], current: null, revealed: false };

    const wrap = document.createElement('div');
    wrap.className = 'stage-wrap';
    wrap.innerHTML = `
      <div class="toolbar">
        <button class="tool on" data-tool="pen" title="Stylo"><i class="fa-solid fa-pen"></i></button>
        <button class="tool" data-tool="arrow" title="Flèche (relier deux structures)"><i class="fa-solid fa-arrow-right-long"></i></button>
        <button class="tool" data-tool="circle" title="Entourer"><i class="fa-regular fa-circle"></i></button>
        <button class="tool" data-tool="eraser" title="Gomme"><i class="fa-solid fa-eraser"></i></button>
        <span class="tool-sep"></span>
        ${(pad ? ['#1b1e25', '#2f6fde', '#e0313b', '#16a36a'] : COLORS).map((c, i) => `<span class="swatch${i === 0 ? ' on' : ''}" data-color="${c}" style="background:${c}"></span>`).join('')}
        <span class="tool-sep"></span>
        <button class="tool" data-width="2" title="Trait fin"><i class="fa-solid fa-minus" style="font-size:.6rem"></i></button>
        <button class="tool on" data-width="3" title="Trait moyen"><i class="fa-solid fa-minus"></i></button>
        <button class="tool" data-width="6" title="Trait épais"><i class="fa-solid fa-minus" style="font-size:1.3rem"></i></button>
        <span class="tool-sep"></span>
        <button class="tool" data-act="undo" title="Annuler"><i class="fa-solid fa-rotate-left"></i></button>
        <button class="tool" data-act="clear" title="Tout effacer"><i class="fa-solid fa-trash-can"></i></button>
        <span class="tool-label">${pad ? 'Réponse manuscrite' : 'Atelier stylet'}</span>
      </div>
      <div class="stage"${pad ? ' style="background:#fff"' : ''}>
        ${pad ? `<div style="height:${opts.height || 420}px;background:repeating-linear-gradient(#fff,#fff 35px,#e9ecf2 36px)"></div>` : `<img alt="" draggable="false">`}
        <canvas></canvas>
        <svg class="overlay" xmlns="http://www.w3.org/2000/svg"></svg>
      </div>`;
    host.appendChild(wrap);

    const stage = wrap.querySelector('.stage');
    const canvas = wrap.querySelector('canvas');
    const svg = wrap.querySelector('svg');
    const ctx = canvas.getContext('2d');
    const img = wrap.querySelector('img');

    function size() {
      const r = stage.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      redraw();
      if (state.revealed && state.markers) drawMarkers(state.markers);
    }

    function W() { return stage.getBoundingClientRect().width; }
    function H() { return stage.getBoundingClientRect().height; }

    function drawStroke(s) {
      const w = W(), h = H();
      ctx.save();
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.strokeStyle = s.color; ctx.fillStyle = s.color;
      const scale = w / 900;
      ctx.lineWidth = Math.max(1.2, s.width * Math.max(.6, scale));
      if (s.type === 'pen') {
        ctx.beginPath();
        s.pts.forEach((p, i) => {
          const x = p[0] * w, y = p[1] * h;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        if (s.pts.length === 1) ctx.lineTo(s.pts[0][0] * w + .1, s.pts[0][1] * h + .1);
        ctx.stroke();
      } else if (s.type === 'arrow' && s.pts.length === 2) {
        const [a, b] = s.pts;
        const x1 = a[0] * w, y1 = a[1] * h, x2 = b[0] * w, y2 = b[1] * h;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        const ang = Math.atan2(y2 - y1, x2 - x1), L = 8 + ctx.lineWidth * 3;
        ctx.beginPath();
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - L * Math.cos(ang - .45), y2 - L * Math.sin(ang - .45));
        ctx.lineTo(x2 - L * Math.cos(ang + .45), y2 - L * Math.sin(ang + .45));
        ctx.closePath(); ctx.fill();
      } else if (s.type === 'circle' && s.pts.length === 2) {
        const [a, b] = s.pts;
        const cx = (a[0] + b[0]) / 2 * w, cy = (a[1] + b[1]) / 2 * h;
        const rx = Math.abs(b[0] - a[0]) / 2 * w, ry = Math.abs(b[1] - a[1]) / 2 * h;
        ctx.beginPath(); ctx.ellipse(cx, cy, Math.max(rx, 2), Math.max(ry, 2), 0, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
    }

    function redraw() {
      ctx.clearRect(0, 0, W(), H());
      state.strokes.forEach(drawStroke);
      if (state.current) drawStroke(state.current);
    }

    function norm(e) {
      const r = canvas.getBoundingClientRect();
      return [Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))];
    }

    function hitErase(p) {
      const w = W(), h = H(), tol = 14;
      for (let i = state.strokes.length - 1; i >= 0; i--) {
        const s = state.strokes[i];
        const pts = s.type === 'pen' ? s.pts : s.pts;
        for (const q of pts) {
          if (Math.hypot((q[0] - p[0]) * w, (q[1] - p[1]) * h) < tol) { state.strokes.splice(i, 1); redraw(); return; }
        }
        if (s.type !== 'pen' && s.pts.length === 2) {
          const [a, b] = s.pts, mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
          if (Math.hypot((mid[0] - p[0]) * w, (mid[1] - p[1]) * h) < tol) { state.strokes.splice(i, 1); redraw(); return; }
        }
      }
    }

    function accept(e) {
      if (e.pointerType === 'pen') { lastPenTime = Date.now(); return true; }
      if (e.pointerType === 'touch') {
        if (penOnly()) return false;
        if (Date.now() - lastPenTime < 1500) return false;   // rejet de la paume juste après un trait de stylet
      }
      return true;
    }

    let activeId = null;
    canvas.addEventListener('pointerdown', e => {
      if (!accept(e) || activeId !== null) return;
      e.preventDefault();
      activeId = e.pointerId;
      canvas.setPointerCapture(e.pointerId);
      const p = norm(e);
      if (state.tool === 'eraser') { hitErase(p); return; }
      state.current = { type: state.tool, color: state.color, width: state.width, pts: state.tool === 'pen' ? [p] : [p, p] };
      redraw();
    });
    canvas.addEventListener('pointermove', e => {
      if (e.pointerId !== activeId) return;
      e.preventDefault();
      const p = norm(e);
      if (state.tool === 'eraser') { hitErase(p); return; }
      if (!state.current) return;
      const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      if (state.current.type === 'pen') evs.forEach(ev => state.current.pts.push(norm(ev)));
      else state.current.pts[1] = p;
      redraw();
    });
    const end = e => {
      if (e.pointerId !== activeId) return;
      activeId = null;
      if (state.current) { state.strokes.push(state.current); state.current = null; redraw(); }
    };
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);

    wrap.querySelector('.toolbar').addEventListener('click', e => {
      const t = e.target.closest('[data-tool],[data-color],[data-width],[data-act]');
      if (!t) return;
      if (t.dataset.tool) {
        state.tool = t.dataset.tool;
        wrap.querySelectorAll('[data-tool]').forEach(b => b.classList.toggle('on', b === t));
        canvas.style.cursor = state.tool === 'eraser' ? 'cell' : 'crosshair';
      } else if (t.dataset.color) {
        state.color = t.dataset.color;
        wrap.querySelectorAll('[data-color]').forEach(b => b.classList.toggle('on', b === t));
        if (state.tool === 'eraser') wrap.querySelector('[data-tool="pen"]').click();
      } else if (t.dataset.width) {
        state.width = +t.dataset.width;
        wrap.querySelectorAll('[data-width]').forEach(b => b.classList.toggle('on', b === t));
      } else if (t.dataset.act === 'undo') {
        state.strokes.pop(); redraw();
      } else if (t.dataset.act === 'clear') {
        state.strokes = []; redraw();
      }
    });

    /* ---- Repères corrigés ---- */
    function drawMarkers(markers) {
      const r = stage.getBoundingClientRect();
      const VW = 1000, VH = Math.round(1000 * r.height / Math.max(1, r.width));
      svg.setAttribute('viewBox', `0 0 ${VW} ${VH}`);
      const fs = r.width < 600 ? 24 : 19, rad = fs * .8, bh = fs * 1.7;
      const boxes = [];   // étiquettes déjà placées
      const dots = markers.map(m => ({ x: m.x * VW, y: m.y * VH }));
      const hits = (b) => boxes.some(o => b.x < o.x + o.w + 4 && b.x + b.w + 4 > o.x && b.y < o.y + o.h + 3 && b.y + b.h + 3 > o.y)
        || dots.some(d => d.x > b.x - rad && d.x < b.x + b.w + rad && d.y > b.y - rad && d.y < b.y + b.h + rad);
      let lines = '', labels = '', pins = '';
      markers.forEach((m, k) => {
        const { x, y } = dots[k];
        pins += `<circle class="marker-dot" cx="${x}" cy="${y}" r="${rad}"/><text class="marker-num" x="${x}" y="${y + 1}" font-size="${fs * .9}">${m.n}</text>`;
        const label = m.label || '';
        if (!label) return;
        const tw = label.length * fs * .47 + 18;
        const prefLeft = m.x > .6;
        let best = null;
        for (let step = 0; step < 14 && !best; step++) {
          const dy = step === 0 ? 0 : Math.ceil(step / 2) * (bh + 3) * (step % 2 ? 1 : -1);
          for (const left of prefLeft ? [true, false] : [false, true]) {
            const bx = left ? x - rad - 10 - tw : x + rad + 10;
            const b = { x: Math.max(3, Math.min(VW - tw - 3, bx)), y: Math.max(3, Math.min(VH - bh - 3, y - bh / 2 + dy)), w: tw, h: bh };
            if (!hits(b)) { best = b; break; }
          }
        }
        if (!best) best = { x: Math.max(3, Math.min(VW - tw - 3, x + rad + 10)), y: Math.max(3, Math.min(VH - bh - 3, y - bh / 2)), w: tw, h: bh };
        boxes.push(best);
        const ex = best.x > x ? best.x : best.x + best.w, ey = best.y + bh / 2;
        lines += `<line x1="${x}" y1="${y}" x2="${ex}" y2="${ey}" stroke="#8a2c37" stroke-width="1.6"/>`;
        labels += `<rect class="marker-label-bg" x="${best.x}" y="${best.y}" width="${tw}" height="${bh}" rx="3"/><text class="marker-label" x="${best.x + 9}" y="${ey}" font-size="${fs}">${escapeXml(label)}</text>`;
      });
      svg.innerHTML = lines + labels + pins;
    }
    function escapeXml(s) { return String(s).replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c])); }

    const api = {
      el: wrap,
      reveal(markers) { state.revealed = true; state.markers = markers; drawMarkers(markers); },
      hide() { state.revealed = false; svg.innerHTML = ''; },
      isEmpty() { return state.strokes.length === 0; },
      lock() { canvas.style.pointerEvents = 'none'; wrap.querySelector('.toolbar').style.opacity = .5; },
      toDataURL() {
        // Pour la feuille manuscrite (sans image de fond) : fond blanc + traits.
        const c = document.createElement('canvas');
        c.width = canvas.width; c.height = canvas.height;
        const x = c.getContext('2d');
        x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
        x.drawImage(canvas, 0, 0);
        return c.toDataURL('image/png');
      },
      destroy() { window.removeEventListener('resize', size); }
    };

    window.addEventListener('resize', size);
    if (img) { img.onload = size; img.src = opts.img; if (img.complete) setTimeout(size, 0); }
    else setTimeout(size, 0);
    return api;
  }

  return { create };
})();
