/* ==========================================================================
   ANAT · moteur de l'application
   ========================================================================== */
(function () {
  'use strict';

  const KEY = 'anatQuizV1';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fmt = n => (Math.round(n * 10) / 10).toString().replace('.', ',');

  const KIND_LABEL = { vf: 'Vrai / Faux', imaging: 'Annotations et imagerie', clinical: 'Cas clinique (Vrai / Faux)' };
  const TRAP_LABEL = {
    lr: 'Asymétrie gauche / droite', rap: 'Rapports topographiques', cross: 'Croisements',
    perit: 'Péritonisation', vasc: 'Vascularisation', nerf: 'Innervation', lymph: 'Lymphatiques',
    def: 'Définition / constitution', clin: 'Anatomie clinique', num: 'Repères et mesures'
  };

  /* ---------------------------------------------------------------- état */
  function defaults() {
    return {
      xp: 0,
      stats: { answered: 0, vf: 0, vfOk: 0, annaleOk: 0, imaging: 0, clinicalGood: 0, openGood: 0, exams: 0 },
      seen: {},            // id -> { n, ok }
      errors: {},          // id -> { miss, streak, last }
      history: [],         // { date, mode, label, score }
      records: { sudden: 0, clock: 0 },
      badges: {},
      settings: { penOnly: false, geminiKey: '', geminiModel: '' }
    };
  }
  let S;
  try { S = Object.assign(defaults(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = defaults(); }
  S.stats = Object.assign(defaults().stats, S.stats || {});
  S.settings = Object.assign(defaults().settings, S.settings || {});
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  /* ------------------------------------------------------------ badges */
  const BADGES = [
    { id: 'assidu', name: 'Assiduité', icon: 'fa-book-open', tiers: [25, 100, 250, 500, 1000], desc: 'Questions traitées', val: () => S.stats.answered },
    { id: 'precision', name: 'Précision chirurgicale', icon: 'fa-scalpel', alt: 'fa-crosshairs', tiers: [10, 50, 150, 400, 800], desc: 'Vrai / Faux réussis', val: () => S.stats.vfOk },
    { id: 'annales', name: 'Annaliste', icon: 'fa-scroll', tiers: [10, 40, 100, 180, 250], desc: 'Affirmations d\'annales réussies', val: () => S.stats.annaleOk },
    { id: 'topo', name: 'Topographe', icon: 'fa-map-location-dot', tiers: [1, 5, 15, 30, 60], desc: 'Exercices d\'imagerie réalisés', val: () => S.stats.imaging },
    { id: 'rapports', name: 'Rapports', icon: 'fa-diagram-project', tiers: [1, 5, 15, 30, 60], desc: 'Questions ouvertes réussies (série terminée)', val: () => S.stats.openGood, old: true },
    { id: 'clinicien', name: 'Clinicien', icon: 'fa-stethoscope', tiers: [1, 5, 15, 30, 60], desc: 'Cas cliniques réussis à 70 % ou plus', val: () => S.stats.clinicalGood },
    { id: 'examen', name: 'Examen blanc', icon: 'fa-file-signature', tiers: [1, 3, 5, 10, 20], desc: 'Examens blancs terminés', val: () => S.stats.exams },
    { id: 'serie', name: 'Sang-froid', icon: 'fa-heart-pulse', tiers: [10, 20, 35, 50, 80], desc: 'Record en mort subite', val: () => S.records.sudden }
  ];
  const TIERS = ['Bronze', 'Argent', 'Or', 'Platine', 'Diamant'];

  function checkBadges() {
    BADGES.forEach(b => {
      let cur = S.badges[b.id] || 0;
      while (cur < 5 && b.val() >= b.tiers[cur]) {
        cur++;
        toast(`Distinction · ${TIERS[cur - 1]}`, `${b.name} : ${b.desc.toLowerCase()} (${b.tiers[cur - 1]}).`);
      }
      S.badges[b.id] = cur;
    });
    save();
  }

  function toast(title, text) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = `<h4>${esc(title)}</h4><p>${esc(text)}</p>`;
    $('#toasts').appendChild(t);
    setTimeout(() => { t.style.transition = 'opacity .4s'; t.style.opacity = 0; setTimeout(() => t.remove(), 400); }, 4200);
  }

  function modal(title, html, buttons) {
    return new Promise(resolve => {
      const root = $('#modal-root');
      root.innerHTML = `<div class="modal-back"><div class="card modal"><h3>${esc(title)}</h3><div class="muted">${html}</div><div class="modal-actions">${buttons.map((b, i) => `<button class="btn ${b.cls || ''}" data-i="${i}">${esc(b.label)}</button>`).join('')}</div></div></div>`;
      root.querySelectorAll('[data-i]').forEach(btn => btn.onclick = () => { root.innerHTML = ''; resolve(buttons[+btn.dataset.i].value); });
    });
  }

  /* ---------------------------------------------------- enregistrement */
  function record(q, ratio, opts = {}) {
    // ratio : 0..1 (V/F : 0 ou 1)
    const ok = ratio >= 0.7;
    S.stats.answered++;
    const s = S.seen[q.id] || { n: 0, ok: 0 };
    s.n++; if (ok) s.ok++;
    S.seen[q.id] = s;
    if (q.kind === 'vf') { S.stats.vf++; if (ok) { S.stats.vfOk++; if (q.annale) S.stats.annaleOk++; } S.xp += ok ? 10 : 0; }
    else if (q.kind === 'imaging') { S.stats.imaging++; S.xp += Math.round(25 * ratio); }
    else if (q.kind === 'open') { if (ok) S.stats.openGood++; S.xp += Math.round(30 * ratio); }
    else if (q.kind === 'clinical') { if (ok) S.stats.clinicalGood++; S.xp += Math.round(25 * ratio); }
    // suivi des erreurs
    const e = S.errors[q.id];
    if (!ok) S.errors[q.id] = { miss: (e ? e.miss : 0) + 1, streak: 0, last: Date.now() };
    else if (e) { e.streak++; if (e.streak >= 2) delete S.errors[q.id]; }
    if (!opts.silent) checkBadges(); else save();
  }

  function pushHistory(mode, label, score) {
    S.history.unshift({ date: Date.now(), mode, label, score });
    S.history = S.history.slice(0, 40);
    save();
  }

  /* ------------------------------------------------------------ router */
  let currentView = 'home';
  let cleanup = null;           // fonction d'arrêt de la session en cours (chronos…)
  function go(view) {
    if (cleanup) { cleanup(); cleanup = null; }
    currentView = view;
    $$('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + view));
    $$('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.go === view));
    window.scrollTo({ top: 0 });
    const r = RENDER[view]; if (r) r();
  }
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-go]');
    if (g) { e.preventDefault(); go(g.dataset.go); }
  });

  const modIds = () => Object.keys(ANAT.modules);
  const modLabel = id => (ANAT.modules[id] || {}).label || id;
  const chLabel = q => ((ANAT.modules[q.module] || {}).chapters || {})[q.ch] || '';

  /* ========================================================= ACCUEIL */
  function renderHome() {
    $('#st-xp').textContent = S.xp.toLocaleString('fr-BE');
    $('#st-acc').textContent = S.stats.vf ? Math.round(100 * S.stats.vfOk / S.stats.vf) + ' %' : '–';
    $('#st-done').textContent = S.stats.answered;
    $('#st-badges').textContent = Object.values(S.badges).reduce((a, b) => a + b, 0);
    const all = ANAT.all();
    const order = ['thorax', 'abdomen', 'urogenital'];
    const labels = { thorax: 'Thorax', abdomen: 'Abdomen', urogenital: 'Appareil urogénital' };
    $('#home-modules').innerHTML = order.map(id => {
      const qs = all.filter(q => q.module === id);
      const seen = qs.filter(q => S.seen[q.id]).length;
      const pct = qs.length ? Math.round(100 * seen / qs.length) : 0;
      const counts = ['vf', 'imaging', 'clinical'].map(k => qs.filter(q => q.kind === k).length);
      return `<div class="card module-card">
        <p class="eyebrow" style="margin:0">${qs.length ? 'Disponible' : 'En préparation'}</p>
        <h3>${labels[id]}</h3>
        <div class="bar"><span style="width:${pct}%"></span></div>
        <div class="module-meta"><span>${seen} / ${qs.length} vues</span><span>${pct} %</span></div>
        <div class="small muted">${counts[0]} V/F · ${counts[1]} imagerie · ${counts[2]} cas cliniques</div>
        ${qs.length ? `<button class="btn btn-ghost btn-sm" data-train="${id}" style="align-self:flex-start">S'entraîner</button>` : ''}
      </div>`;
    }).join('');
    $$('[data-train]').forEach(b => b.onclick = () => { TR.modules = [b.dataset.train]; TR.chapters = []; go('training'); });
    const h = S.history.slice(0, 8);
    $('#home-history').innerHTML = h.length ? h.map(x => `<div class="list-row"><div class="grow"><div>${esc(x.label)}</div><div class="small muted">${new Date(x.date).toLocaleString('fr-BE', { dateStyle: 'medium', timeStyle: 'short' })}</div></div><div style="font-weight:500">${esc(x.score)}</div></div>`).join('')
      : `<div class="empty">Aucune session pour l'instant.</div>`;
  }

  /* ===================================================== ENTRAÎNEMENT */
  /* modules : [] = tous ; chapters : clés « module|chapitre », [] = tous les chapitres des modules retenus.
     Plusieurs modules et plusieurs chapitres peuvent être combinés dans une même session. */
  const TR = { modules: [], chapters: [], types: ['vf', 'imaging', 'clinical'], amount: 20, origin: 'all' };
  const MOD_ORDER = ['thorax', 'abdomen', 'urogenital'];
  const MOD_LABELS = { thorax: 'Thorax', abdomen: 'Abdomen', urogenital: 'Appareil urogénital' };
  const chKey = q => q.module + '|' + q.ch;

  function trainingPool() {
    let pool = ANAT.exam().filter(q => TR.types.includes(q.kind));
    if (TR.modules.length) pool = pool.filter(q => TR.modules.includes(q.module));
    if (TR.chapters.length) pool = pool.filter(q => TR.chapters.includes(chKey(q)));
    if (TR.origin === 'annale') pool = pool.filter(q => q.annale);
    if (TR.origin === 'gen') pool = pool.filter(q => !q.annale);
    if (TR.origin === 'doc') pool = pool.filter(q => q.doc); // images des documents de Sonia
    if (TR.origin === 'rec') pool = pool.filter(q => q.annale || q.rec);
    return pool;
  }

  function renderTraining() {
    const mods = modIds(), exam = ANAT.exam();
    const hasMod = id => mods.includes(id) && exam.some(q => q.module === id);
    $('#tr-modules').innerHTML = [`<span class="chip${TR.modules.length ? '' : ' on'}" data-m="all">Tous les modules</span>`]
      .concat(MOD_ORDER.map(id => {
        const has = hasMod(id);
        return `<span class="chip${TR.modules.includes(id) ? ' on' : ''}${has ? '' : ' muted'}" data-m="${id}" ${has ? '' : 'style="opacity:.45;cursor:not-allowed"'}>${MOD_LABELS[id]}${has ? '' : ' · bientôt'}</span>`;
      })).join('');
    $$('#tr-modules .chip').forEach(c => c.onclick = () => {
      if (c.style.cursor === 'not-allowed') return;
      const m = c.dataset.m;
      TR.modules = m === 'all' ? [] : TR.modules.includes(m) ? TR.modules.filter(x => x !== m) : [...TR.modules, m];
      if (TR.modules.length === MOD_ORDER.filter(hasMod).length) TR.modules = [];
      // On ne garde que les chapitres des modules encore sélectionnés.
      if (TR.modules.length) TR.chapters = TR.chapters.filter(k => TR.modules.includes(k.split('|')[0]));
      renderTraining();
    });
    renderTrChapters();
    $('#tr-types').innerHTML = Object.entries(KIND_LABEL).map(([k, v]) => `<span class="chip${TR.types.includes(k) ? ' on' : ''}" data-k="${k}">${v}</span>`).join('');
    $$('#tr-types .chip').forEach(c => c.onclick = () => {
      const k = c.dataset.k;
      TR.types = TR.types.includes(k) ? TR.types.filter(x => x !== k) : [...TR.types, k];
      c.classList.toggle('on'); renderTrSummary();
    });
    segBind('#tr-amount', v => { TR.amount = +v; renderTrSummary(); }, String(TR.amount));
    segBind('#tr-origin', v => { TR.origin = v; renderTrSummary(); }, TR.origin);
    $('#tr-start').onclick = startTraining;
    renderTrSummary();
  }

  /* Chapitres à cocher, groupés par module (seuls ceux qui ont des questions d'examen). */
  function renderTrChapters() {
    const exam = ANAT.exam();
    const shown = (TR.modules.length ? TR.modules : MOD_ORDER).filter(m => exam.some(q => q.module === m));
    $('#tr-chapters').innerHTML = `<div class="chips" style="margin-bottom:10px"><span class="chip${TR.chapters.length ? '' : ' on'}" data-c="">Tous les chapitres${TR.modules.length === 1 ? ' du module' : TR.modules.length ? ' de ces modules' : ''}</span></div>` +
      shown.map(m => {
        const chs = (ANAT.modules[m] || {}).chapters || {};
        const used = Object.keys(chs).filter(k => exam.some(q => q.module === m && q.ch === k));
        if (!used.length) return '';
        return `<div class="tr-chgroup"><p class="eyebrow" style="margin:6px 0 6px">${esc(MOD_LABELS[m] || modLabel(m))}</p><div class="chips">` +
          used.map(k => { const key = m + '|' + k, n = exam.filter(q => q.module === m && q.ch === k).length;
            return `<span class="chip${TR.chapters.includes(key) ? ' on' : ''}" data-c="${esc(key)}">${esc(chs[k])} <span class="chip-n">${n}</span></span>`; }).join('') + '</div></div>';
      }).join('');
    $$('#tr-chapters .chip').forEach(c => c.onclick = () => {
      const k = c.dataset.c;
      TR.chapters = !k ? [] : TR.chapters.includes(k) ? TR.chapters.filter(x => x !== k) : [...TR.chapters, k];
      $$('#tr-chapters .chip').forEach(x => x.classList.toggle('on', x.dataset.c ? TR.chapters.includes(x.dataset.c) : !TR.chapters.length));
      renderTrSummary();
    });
  }

  /* Libellé lisible de la sélection (historique, en-tête de session). */
  function trSelectionLabel() {
    if (TR.chapters.length === 1) { const [m, k] = TR.chapters[0].split('|'); return modLabel(m) + ' · ' + ANAT.modules[m].chapters[k]; }
    const mods = TR.modules.length ? TR.modules.map(m => MOD_LABELS[m] || modLabel(m)).join(' + ') : 'Tous les modules';
    return TR.chapters.length ? `${TR.chapters.length} chapitres (${[...new Set(TR.chapters.map(k => MOD_LABELS[k.split('|')[0]]))].join(' + ')})` : mods;
  }

  function segBind(sel, fn, current) {
    $$(sel + ' button').forEach(b => {
      if (current != null) b.classList.toggle('on', b.dataset.v === current);
      b.onclick = () => { $$(sel + ' button').forEach(x => x.classList.toggle('on', x === b)); fn(b.dataset.v); };
    });
  }

  function renderTrSummary() {
    const pool = trainingPool();
    const n = TR.amount ? Math.min(TR.amount, pool.length) : pool.length;
    const by = k => pool.filter(q => q.kind === k).length;
    $('#tr-summary').innerHTML = `
      <div class="summary-row"><span>Questions disponibles</span><b>${pool.length}</b></div>
      ${Object.entries(KIND_LABEL).map(([k, v]) => `<div class="summary-row"><span class="muted">${v}</span><span>${by(k)}</span></div>`).join('')}
      <div class="summary-row"><span>Questions de la session</span><b>${n}</b></div>`;
    $('#tr-start').disabled = !n;
    // Les questions de niveau interro sont séparées : on signale leur existence et on y mène directement.
    // La Prépa interro fonctionne module par module : le lien n'a de sens que si un seul module est en jeu.
    const selMods = TR.chapters.length ? [...new Set(TR.chapters.map(k => k.split('|')[0]))] : TR.modules;
    const izMod = selMods.length === 1 ? selMods[0] : null;
    const izChs = izMod ? TR.chapters.map(k => k.split('|')[1]) : [];
    const iz = izMod ? ANAT.interro(izMod).filter(q => !izChs.length || izChs.includes(q.ch)).length : ANAT.interro().length;
    const hint = $('#tr-iz-hint') || $('#tr-summary').insertAdjacentElement('afterend', Object.assign(document.createElement('div'), { id: 'tr-iz-hint', className: 'iz-hint' }));
    hint.hidden = !iz;
    hint.innerHTML = `<b>+ ${iz} questions</b> de niveau interro ${izChs.length === 1 ? 'sur ce chapitre' : izChs.length ? 'sur ces chapitres' : izMod ? 'sur ce module' : ''} dans l'onglet <b>Prépa interro</b>.
      <button type="button" class="btn btn-soft btn-sm" id="tr-iz-go"><i class="fa-solid fa-arrow-right"></i> Y aller</button>`;
    $('#tr-iz-go').onclick = () => { if (izMod && INTERRO[izMod]) IZ.mod = izMod; IZ.chapters = izChs; go('interro'); };
  }

  function startTraining() {
    const pool = trainingPool();
    let items = shuffle(pool);
    if (TR.amount) items = items.slice(0, TR.amount);
    startSession({ mode: 'training', items, label: 'Entraînement · ' + trSelectionLabel() });
  }

  /* ============================================================ SESSION */
  let SES = null;

  function startSession(cfg) {
    SES = Object.assign({ index: 0, results: [], streak: 0 }, cfg);
    go('runner');
  }

  function renderRunner() {
    if (!SES) { go('home'); return; }
    if (SES.index >= SES.items.length) return finishSession();
    const q = SES.items[SES.index];
    const total = SES.items.length;
    const host = $('#runner');
    const progress = SES.mode === 'sudden' ? '' : `<div class="runner-progress"><div class="bar"><span style="width:${100 * SES.index / total}%"></span></div></div>`;
    host.innerHTML = `
      <div class="runner-top">
        <button class="btn-link" id="rn-quit"><i class="fa-solid fa-arrow-left"></i> Quitter</button>
        ${progress}
        <span class="runner-count">${SES.mode === 'sudden' ? 'Série · ' + SES.streak : `Question ${SES.index + 1} / ${total}`}</span>
        <span class="timer" id="rn-timer"></span>
      </div>
      <div class="card q-card" id="rn-card"></div>`;
    $('#rn-quit').onclick = async () => {
      const answered = SES.results.length;
      if (answered && SES.mode !== 'sudden') {
        const v = await modal('Quitter la session ?', 'Les réponses déjà données sont enregistrées.', [{ label: 'Continuer', cls: 'btn-ghost', value: false }, { label: 'Quitter', value: true }]);
        if (!v) return;
      }
      finishSession(true);
    };
    const card = $('#rn-card');
    card.innerHTML = tagsHtml(q);
    const ctx = {
      done: (ratio) => {
        SES.results.push({ q, ratio });
        if (SES.mode === 'sudden') { if (ratio >= 1) SES.streak++; }
        record(q, ratio);
      },
      next: () => { SES.index++; renderRunner(); },
      mode: SES.mode
    };
    if (q.kind === 'vf') renderVF(card, q, ctx);
    else if (q.kind === 'clinical') renderCase(card, q, ctx);
    else if (q.kind === 'imaging') renderImaging(card, q, ctx);
  }

  function tagsHtml(q) {
    const t = [`<span class="tag tag-module">${esc(modLabel(q.module))}</span>`];
    if (chLabel(q)) t.push(`<span class="tag">${esc(chLabel(q))}</span>`);
    if (q.annale) t.push(`<span class="tag tag-annale">Annale</span>`);
    return `<div class="q-tags">${t.join('')}</div><div class="q-type">${KIND_LABEL[q.kind]}${q.kind === 'imaging' && q.modality ? ' · ' + esc(q.modality) : ''}</div>`;
  }

  function sourceHtml(q) {
    const parts = [];
    if (q.annale) parts.push(`<b>Annale</b> : ${esc(q.annale)}`);
    if (q.src) parts.push(`<b>Source</b> : ${esc(q.src)}`);
    return parts.length ? `<div class="source">${parts.join('<br>')}</div>` : '';
  }

  /* ---------------------------------------------------------------- V/F */
  function renderVF(card, q, ctx) {
    card.insertAdjacentHTML('beforeend', `
      <div class="q-text">${q.s}</div>
      <div class="vf-actions">
        <button class="vf-btn" data-a="1">Vrai</button>
        <button class="vf-btn" data-a="0">Faux</button>
      </div>
      <div id="vf-fb"></div>
      <div class="runner-nav"><span></span><span id="vf-next"></span></div>`);
    let answered = false, timer = null;
    const answer = (val) => {
      if (answered) return; answered = true;
      if (timer) clearInterval(timer);
      const ok = val === q.a;
      $$('.vf-btn', card).forEach(b => {
        b.disabled = true;
        const bv = b.dataset.a === '1';
        if (bv === q.a) b.classList.add('correct');
        else if (val !== null && bv === val) b.classList.add('wrong');
      });
      ctx.done(ok ? 1 : 0);
      $('#vf-fb', card).innerHTML = `
        <div class="feedback${ok ? '' : ' ko'}">
          <div class="feedback-head">
            <span class="verdict ${ok ? 'ok' : 'ko'}">${val === null ? 'Temps écoulé' : ok ? 'Bonne réponse' : 'Réponse inexacte'}</span>
            <span class="answer-pill">${q.a ? 'VRAI' : 'FAUX'}</span>
            ${q.trap ? `<span class="tag tag-trap">${esc(TRAP_LABEL[q.trap] || q.trap)}</span>` : ''}
          </div>
          <div class="feedback-body">${q.exp}</div>
          ${sourceHtml(q)}
          <div class="gem-host"></div>
        </div>`;
      askGemini($('.gem-host', card), () => vfContext(q, val));
      const last = SES.index + 1 >= SES.items.length;
      const stop = SES.mode === 'sudden' && !ok;
      $('#vf-next', card).innerHTML = `<button class="btn" id="vf-go">${stop ? 'Voir le résultat' : last ? 'Terminer' : 'Suivante'} <i class="fa-solid fa-arrow-right"></i></button>`;
      $('#vf-go', card).onclick = () => stop ? finishSession() : ctx.next();
      $('#vf-go', card).focus();
    };
    $$('.vf-btn', card).forEach(b => b.onclick = () => answer(b.dataset.a === '1'));
    if (SES.mode === 'clock') {
      let left = 15; const el = $('#rn-timer');
      const tick = () => { el.textContent = left + ' s'; el.classList.toggle('danger', left <= 5); };
      tick();
      timer = setInterval(() => { left--; tick(); if (left <= 0) { clearInterval(timer); answer(null); } }, 1000);
      cleanup = () => clearInterval(timer);
    }
  }

  /* ------------------------------------------- grille d'auto-correction */
  // container : élément hôte ; cfg : { question, grid, model, getAnswer() -> {text, image}, onScore(ratio) }
  function gradingPanel(container, cfg) {
    const id = 'g' + Math.random().toString(36).slice(2, 8);
    container.innerHTML = `
      <div class="feedback neutral">
        <div class="feedback-head"><span class="verdict" style="color:var(--navy)">Grille de correction</span><span class="small muted">Cochez chaque élément présent et exact dans votre réponse.</span></div>
        <ul class="grid-list" id="${id}-list">
          ${cfg.grid.map((g, i) => `<li class="grid-item"><input type="checkbox" data-i="${i}"><div><div class="gi-main">${g.item}</div>${g.detail ? `<div class="gi-detail">${g.detail}</div>` : ''}<div class="gi-ai" data-ai="${i}"></div></div></li>`).join('')}
        </ul>
        ${cfg.model ? `<div class="model-answer">${cfg.model}</div>` : ''}
        <div id="${id}-ai"></div>
        <div class="score-line">
          <div><span class="score-big" id="${id}-score">0 / ${cfg.grid.length}</span> <span class="muted small" id="${id}-pct"></span></div>
          ${window.Gemini && Gemini.available() && cfg.getAnswer ? `<button class="btn btn-ghost btn-sm" id="${id}-gem"><i class="fa-solid fa-wand-magic-sparkles"></i> Corriger avec Gemini</button>` : ''}
        </div>
        ${cfg.extra || ''}
        <div class="gem-host"></div>
      </div>`;
    const boxes = $$(`#${id}-list input`, container);
    const upd = () => {
      const n = boxes.filter(b => b.checked).length;
      $(`#${id}-score`, container).textContent = `${n} / ${cfg.grid.length}`;
      $(`#${id}-pct`, container).textContent = Math.round(100 * n / cfg.grid.length) + ' %';
      if (cfg.onChange) cfg.onChange(n / cfg.grid.length);
    };
    boxes.forEach(b => b.onchange = upd);
    upd();
    askGemini($('.gem-host', container), () => gradedContext(cfg));
    const gem = $(`#${id}-gem`, container);
    if (gem) gem.onclick = async () => {
      const ans = cfg.getAnswer();
      if ((!ans.text || !ans.text.trim()) && !ans.image) { $(`#${id}-ai`, container).innerHTML = `<div class="ai-box">Aucune réponse à corriger.</div>`; return; }
      gem.disabled = true; gem.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Correction…';
      try {
        const r = await Gemini.grade({ question: cfg.question, grid: cfg.grid, answerText: ans.text, imageDataURL: ans.image });
        boxes.forEach((b, i) => { b.checked = r.checks[i]; });
        $$('[data-ai]', container).forEach((d, i) => d.textContent = r.comments[i] ? 'Gemini : ' + r.comments[i] : '');
        $(`#${id}-ai`, container).innerHTML = `<div class="ai-box"><b>Appréciation de Gemini.</b> ${esc(r.feedback)}<br><span class="small">Vérifiez la grille : vous pouvez cocher ou décocher avant d'enregistrer.</span></div>`;
        upd();
      } catch (err) {
        $(`#${id}-ai`, container).innerHTML = `<div class="ai-box" style="border-color:var(--ko);color:var(--ko)">${esc(err.message)}</div>`;
      }
      gem.disabled = false; gem.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> Corriger avec Gemini';
    };
    return { ratio: () => boxes.filter(b => b.checked).length / cfg.grid.length, lock: () => { boxes.forEach(b => b.disabled = true); if (gem) gem.remove(); } };
  }

  /* ------------------------------------------- cas cliniques en Vrai/Faux */
  /* Trois affirmations tirées au hasard, dans un ordre variable : le nombre de « vrai » n'est donc jamais prévisible. */
  const pickCase = q => shuffle(q.vf).slice(0, CASE_N);
  const caseItems = ex => ex.clinical.flatMap(q => q.ask);
  const caseCtx = (q, x) => Object.assign({}, q, x, { s: q.scenario + ' Affirmation à juger : ' + x.s });
  function caseRow(x, i, a, done) {
    const cls = v => !done ? (a === v ? 'on' : '') : x.a === v ? (a === v ? 'ok' : 'miss') : (a === v ? 'ko' : '');
    const mark = done ? (a === undefined ? '<span class="small muted">abstention · 0</span>' : a === x.a ? '<span class="small" style="color:var(--ok)">+1</span>' : '<span class="small" style="color:var(--ko)">−1</span>') : '';
    return `<div class="card vf-row" data-x="${x.id}">
      <span class="num">${i + 1}</span><div>${x.s}</div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px"><div class="opts"><button data-v="1" class="${cls(true)}">VRAI</button><button data-v="0" class="${cls(false)}">FAUX</button></div>${mark}</div>
      ${done ? `<details${a !== x.a ? ' open' : ''}><summary>Correction : ${x.a ? 'VRAI' : 'FAUX'}</summary><div class="feedback-body" style="margin-top:8px">${x.exp}</div><div class="gem-host" data-gx="${x.id}"></div></details>` : ''}
    </div>`;
  }
  const bindCaseRows = (root, ans, onChange) => $$('.vf-row', root).forEach(row => $$('.opts button', row).forEach(b => b.onclick = () => {
    const id = row.dataset.x, v = b.dataset.v === '1';
    if (ans[id] === v) delete ans[id]; else ans[id] = v;
    $$('.opts button', row).forEach(x => x.classList.toggle('on', ans[id] === (x.dataset.v === '1')));
    if (onChange) onChange();
  }));
  function renderCase(card, q, ctx) {
    const ask = pickCase(q), ans = {};
    card.insertAdjacentHTML('beforeend', `
      <div class="scenario">${q.scenario}</div>
      <p class="small muted" style="margin:14px 0">Jugez chaque affirmation, puis validez. Sans réponse, elle compte comme non réussie.</p>
      <div class="vf-sheet" id="cs-list">${ask.map((x, i) => caseRow(x, i, undefined, false)).join('')}</div>
      <div id="cs-src"></div>
      <div class="runner-nav"><span></span><span id="cs-actions"><button class="btn" id="cs-validate" disabled>Valider mes réponses</button></span></div>`);
    bindCaseRows(card, ans, () => { $('#cs-validate', card).disabled = !Object.keys(ans).length; });
    $('#cs-validate', card).onclick = () => {
      const ok = ask.filter(x => ans[x.id] === x.a).length;
      ctx.done(ok / ask.length);
      $('#cs-list', card).innerHTML = ask.map((x, i) => caseRow(x, i, ans[x.id], true)).join('');
      $('#cs-src', card).innerHTML = `<p style="margin:14px 0 0"><b>${ok} / ${ask.length}</b> affirmations bien jugées.</p>${sourceHtml(q)}`;
      $$('[data-gx]', card).forEach(h => { const x = ask.find(y => y.id === h.dataset.gx); askGemini(h, () => vfContext(caseCtx(q, x), ans[x.id] === undefined ? null : ans[x.id])); });
      $('#cs-actions', card).innerHTML = `<button class="btn" id="cs-next">${SES.index + 1 >= SES.items.length ? 'Terminer' : 'Suivante'} <i class="fa-solid fa-arrow-right"></i></button>`;
      $('#cs-next', card).onclick = () => ctx.next();
    };
  }

  /* ------------------------------------------------------------ imagerie */
  function imagingIntro(q) {
    const nums = q.task === 'identify' && !q.pins
      ? `<p class="small" style="margin:12px 0 0"><b>Structures évaluées${q.scope === 'interro' ? '' : ' (présentes dans le lexique)'} :</b> n° ${q.targets.map(t => t.n).join(', ')}</p>` : '';
    return `<div class="q-text">${q.prompt}</div>${nums}${lexiquePanel()}`;
  }

  function lexiquePanel() {
    if (!ANAT.lexique) return '';
    return `<details class="lexique"><summary><i class="fa-solid fa-list-ol"></i> Lexique de l'examen (${ANAT.lexique.length} structures)</summary>
      <p class="small muted">${esc(ANAT.lexiqueVersion || '')} : seules ces structures sont évaluées. Répondez par le nom de la structure.</p>
      <ol class="lexique-list">${ANAT.lexique.map(t => `<li>${esc(t)}</li>`).join('')}</ol></details>`;
  }

  function renderImaging(card, q, ctx) {
    card.insertAdjacentHTML('beforeend', `
      ${imagingIntro(q)}
      <div id="im-stage"></div>
      <div id="im-correction"></div>
      <div class="runner-nav"><span class="small muted">Dessinez directement sur l'image avec le stylet.</span><span id="im-actions"><button class="btn" id="im-reveal">Afficher la correction</button></span></div>`);
    const d = Draw.create($('#im-stage', card), { img: q.img });
    if (q.pins) setTimeout(() => d.reveal(q.targets.map(t => ({ n: t.n, x: t.x, y: t.y, label: '' }))), 60);
    $('#im-reveal', card).onclick = () => {
      d.reveal(q.targets.map(t => ({ n: t.n, x: t.x, y: t.y, label: t.label })));
      const gp = gradingPanel($('#im-correction', card), {
        question: q.prompt,
        grid: q.targets.map(t => ({ item: `${t.n}. ${t.label}`, detail: t.detail || '' })),
        model: q.note || '',
        extra: sourceHtml(q)
      });
      $('#im-actions', card).innerHTML = `<button class="btn" id="im-save">Enregistrer et continuer <i class="fa-solid fa-arrow-right"></i></button>`;
      $('#im-save', card).onclick = () => { ctx.done(gp.ratio()); ctx.next(); };
    };
    const prev = cleanup;
    cleanup = () => { d.destroy(); if (prev) prev(); };
  }

  /* -------------------------------------------------------- fin de session */
  function finishSession(aborted) {
    if (!SES) return go('home');
    const res = SES.results;
    let score = '';
    if (SES.mode === 'sudden') {
      const best = SES.streak > S.records.sudden;
      if (best) S.records.sudden = SES.streak;
      score = `Série de ${SES.streak}`;
      pushHistory('sudden', 'Compétition · Mort subite', score);
      checkBadges();
      showResult('Mort subite', `<div class="result-note">${SES.streak}</div><p class="muted">${best ? 'Nouveau record personnel.' : 'Record actuel : ' + S.records.sudden}</p>`);
    } else if (SES.mode === 'clock') {
      const ok = res.filter(r => r.ratio >= 1).length;
      const best = ok > S.records.clock;
      if (best) S.records.clock = ok;
      score = `${ok} / ${SES.items.length}`;
      pushHistory('clock', 'Compétition · Contre la montre', score);
      checkBadges();
      showResult('Contre la montre', `<div class="result-note">${ok}<small> / ${SES.items.length}</small></div><p class="muted">${best ? 'Nouveau record personnel.' : 'Record actuel : ' + S.records.clock}</p>`);
    } else {
      if (!res.length) { SES = null; return go(aborted ? 'training' : 'home'); }
      const mean = res.reduce((a, r) => a + r.ratio, 0) / res.length;
      score = `${Math.round(mean * 100)} %`;
      pushHistory(SES.mode, SES.label, `${score} · ${res.length} q.`);
      const by = k => res.filter(r => r.q.kind === k);
      const rows = Object.keys(KIND_LABEL).map(k => {
        const r = by(k); if (!r.length) return '';
        return `<div class="card"><div class="stat-label" style="margin:0 0 6px">${KIND_LABEL[k]}</div><div class="stat-value" style="font-size:1.5rem">${Math.round(100 * r.reduce((a, x) => a + x.ratio, 0) / r.length)} %</div><div class="small muted">${r.length} question${r.length > 1 ? 's' : ''}</div></div>`;
      }).join('');
      showResult(SES.label, `<div class="result-note">${Math.round(mean * 100)}<small> %</small></div><p class="muted">${res.length} question${res.length > 1 ? 's' : ''} traitée${res.length > 1 ? 's' : ''}</p><div class="breakdown">${rows}</div>`);
    }
  }

  function showResult(title, html) {
    const mode = SES ? SES.mode : 'training';
    SES = null;
    $('#runner').innerHTML = `
      <div class="card result-hero">
        <p class="eyebrow">Résultat</p><h2 style="margin-bottom:24px">${esc(title)}</h2>
        ${html}
        <div style="display:flex;gap:10px;justify-content:center;margin-top:32px;flex-wrap:wrap">
          <button class="btn" data-go="${mode === 'sudden' || mode === 'clock' ? 'competition' : mode === 'errors' ? 'errors' : 'training'}">Nouvelle session</button>
          <button class="btn btn-ghost" data-go="errors">Voir mes erreurs</button>
          <button class="btn btn-ghost" data-go="home">Accueil</button>
        </div>
      </div>`;
  }

  /* ========================================================= COMPÉTITION */
  function renderCompetition() {
    $('#rec-sudden').textContent = S.records.sudden;
    $('#rec-clock').textContent = S.records.clock;
    $$('[data-comp]').forEach(c => c.onclick = () => {
      if (!ANAT.vf.length) return;
      if (c.dataset.comp === 'sudden') startSession({ mode: 'sudden', items: shuffle(ANAT.exam().filter(q => q.kind === 'vf')), label: 'Mort subite' });
      else startSession({ mode: 'clock', items: shuffle(ANAT.exam().filter(q => q.kind === 'vf')).slice(0, 30), label: 'Contre la montre' });
    });
  }

  /* ============================================================ ERREURS */
  function renderErrors() {
    const ids = Object.keys(S.errors).filter(id => ANAT.byId(id));
    const list = ids.map(id => ({ q: ANAT.byId(id), e: S.errors[id] })).sort((a, b) => b.e.miss - a.e.miss);
    $('#err-list').innerHTML = list.length ? list.map(({ q, e }) => `
      <div class="list-row">
        <span class="count-badge">${e.miss}×</span>
        <div class="grow">
          <div class="small muted">${esc(modLabel(q.module))}${chLabel(q) ? ' · ' + esc(chLabel(q)) : ''} · ${KIND_LABEL[q.kind]}${e.streak ? ' · 1 réussite sur 2' : ''}</div>
          <div>${q.kind === 'vf' ? q.s : q.kind === 'imaging' ? q.prompt : q.scenario}</div>
        </div>
      </div>`).join('') : `<div class="empty">Aucune erreur enregistrée.</div>`;
    $('#err-start').disabled = !list.length;
    $('#err-start').onclick = () => startSession({ mode: 'errors', items: shuffle(list.map(x => x.q)), label: 'Révision des erreurs' });
    $('#err-clear').onclick = async () => {
      if (!list.length) return;
      if (await modal('Vider la liste ?', 'Toutes les erreurs suivies seront retirées.', [{ label: 'Annuler', cls: 'btn-ghost', value: false }, { label: 'Vider', value: true }])) { S.errors = {}; save(); renderErrors(); }
    };
  }

  /* ============================================================= FICHES */
  let ficheMod = null;
  function renderFiches() {
    const mods = Object.keys(ANAT.fiches);
    if (!ficheMod || !mods.includes(ficheMod)) ficheMod = mods[0];
    $('#fi-modules').innerHTML = mods.map(m => `<span class="chip${m === ficheMod ? ' on' : ''}" data-f="${m}">${esc(modLabel(m))}</span>`).join('');
    $$('#fi-modules .chip').forEach(c => c.onclick = () => { ficheMod = c.dataset.f; renderFiches(); });
    $('#fi-content').innerHTML = ficheMod ? ANAT.fiches[ficheMod].map(f => `<div class="card fiche"><h3>${esc(f.title)}</h3>${f.html}</div>`).join('') : `<div class="empty">Aucune fiche disponible.</div>`;
  }

  /* ========================================================= COLLECTION */
  function renderCollection() {
    $('#badges').innerHTML = BADGES.filter(b => !b.old || S.badges[b.id]).map(b => {
      const t = S.badges[b.id] || 0;
      const next = t < 5 ? b.tiers[t] : null;
      const v = b.val();
      return `<div class="card badge-card t${t}">
        <div class="badge-ring"><i class="fa-solid ${b.alt || b.icon}"></i></div>
        <div class="badge-tier">${t ? TIERS[t - 1] : 'Non obtenue'}</div>
        <div class="badge-name">${esc(b.name)}</div>
        <div class="badge-desc">${esc(b.desc)}</div>
        <div class="bar" style="margin-top:14px"><span style="width:${next ? Math.min(100, 100 * v / next) : 100}%"></span></div>
        <div class="small muted" style="margin-top:6px">${next ? `${v} / ${next}` : 'Rang maximal'}</div>
      </div>`;
    }).join('');
  }

  /* ============================================================ RÉGLAGES */
  function renderSettings() {
    $('#set-key').value = S.settings.geminiKey || '';
    $('#set-model').value = S.settings.geminiModel || '';
    $('#set-model').placeholder = Gemini.DEFAULT_MODEL;
    $('#set-penonly').checked = !!S.settings.penOnly;
    $('#set-penonly').onchange = e => { S.settings.penOnly = e.target.checked; save(); };
    const msg = (t, ok) => { $('#set-msg').textContent = t; $('#set-msg').style.color = ok ? 'var(--ok)' : 'var(--ko)'; };
    $('#set-save').onclick = () => { S.settings.geminiKey = $('#set-key').value.trim(); S.settings.geminiModel = $('#set-model').value.trim(); save(); msg('Réglages enregistrés.', true); };
    $('#set-test').onclick = async () => {
      S.settings.geminiKey = $('#set-key').value.trim(); S.settings.geminiModel = $('#set-model').value.trim(); save();
      msg('Test en cours…', true);
      try { const r = await Gemini.test(); msg(`Connexion réussie (modèle ${r.model}) : la correction assistée est active.`, true); } catch (e) { msg(e.message, false); }
    };
    $('#set-export').onclick = () => {
      const blob = new Blob([JSON.stringify(Object.assign({}, S, { settings: Object.assign({}, S.settings, { geminiKey: '' }) }), null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'anat-progression.json'; a.click();
    };
    $('#set-import').onclick = () => $('#set-import-file').click();
    $('#set-import-file').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => { try { const d = JSON.parse(r.result); const key = S.settings.geminiKey; S = Object.assign(defaults(), d); S.settings.geminiKey = S.settings.geminiKey || key; save(); msg('Progression importée.', true); } catch (err) { msg('Fichier invalide.', false); } };
      r.readAsText(f);
    };
    $('#set-reset').onclick = async () => {
      if (await modal('Réinitialiser la progression ?', 'XP, statistiques, badges, historique et erreurs seront effacés. La clé Gemini est conservée.', [{ label: 'Annuler', cls: 'btn-ghost', value: false }, { label: 'Réinitialiser', value: true }])) {
        const st = S.settings; S = defaults(); S.settings = st; save(); msg('Progression réinitialisée.', true);
      }
    };
  }

  /* ============================================================== EXAMEN */
  const EX = { timerMode: 'up', duration: 120 };
  const CASE_N = 3; // affirmations tirées au hasard par cas clinique
  const WEIGHTS = { vf: 50, imaging: 20, clinical: 12 };
  const COUNTS = { vf: 50, imaging: 4, clinical: 4 };

  /* Synthèses PDF proposées dans l'onglet Examen : une ligne par module, ajoutée après validation par Sonia
     (pelvis : docs/Synthese_Anat_Pelvis.pdf). */
  const EXAM_PDFS = [
    { pdf: 'docs/Synthese_Thorax.pdf', title: 'Synthèse du thorax', text: "Le cours expliqué (63 pages), qui suit tout le syllabus au niveau de l'examen, avec une méthode pas à pas pour lire une radio ou un scanner et reconnaître les organes du lexique 2027, puis les vraies phrases des examens 2015, 2024 et 2025 et des cas cliniques en Vrai/Faux, corrigés." },
    { pdf: 'docs/Synthese_Abdomen.pdf', title: "Synthèse de l'abdomen", text: "Le cours expliqué (79 pages), qui suit tout le syllabus au niveau de l'examen : organes, vaisseaux, nerfs, parois et péritoine, avec une méthode pas à pas pour lire une radio ou un scanner et le lexique 2027, puis les vraies phrases des examens 2014, 2015, 2024 et 2025 et des cas cliniques en Vrai/Faux, corrigés." },
    { pdf: 'docs/Synthese_Pelvis.pdf', title: 'Synthèse du pelvis', text: "Le cours expliqué au niveau de l'examen (52 pages), avec les priorités indiquées à chaque chapitre : péritoine, voies urinaires, organes génitaux, plancher pelvien, vaisseaux et nerfs, puis la lecture des images avec le lexique 2027, les vraies phrases des examens 2014, 2015, 2024 et 2025 et des cas cliniques en Vrai/Faux, corrigés." }
  ];

  function renderExamSetup() {
    $('#exam-setup').hidden = false; $('#exam-run').hidden = true;
    $('#exam-pdfs').innerHTML = EXAM_PDFS.map((c, i) => `
      <div class="synth-card"${i ? ' style="margin-top:14px"' : ''}>
        <div class="synth-art"><i class="fa-solid fa-book-medical"></i></div>
        <div class="grow">
          <p class="eyebrow" style="margin:0 0 6px">Synthèse pour l'examen · PDF</p>
          <h3>${esc(c.title)}</h3>
          <p class="small">${esc(c.text)}</p>
        </div>
        <div class="synth-actions">
          <a class="btn btn-light" href="${c.pdf}" target="_blank" rel="noopener"><i class="fa-solid fa-book-open"></i> Ouvrir</a>
          <a class="btn btn-ghost-light" href="${c.pdf}" download><i class="fa-solid fa-download"></i> Télécharger</a>
        </div>
      </div>`).join('');
    segBind('#ex-timer-mode', v => {
      EX.timerMode = v;
      $('#ex-duration-field').hidden = v !== 'down';
      $('#ex-timer-help').textContent = v === 'down' ? 'Le décompte démarre au lancement ; la copie est rendue automatiquement à zéro.' : 'Le temps écoulé s\'affiche sans interrompre l\'épreuve.';
    }, EX.timerMode);
    $('#ex-duration-field').hidden = EX.timerMode !== 'down';
    segBind('#ex-duration', v => { EX.duration = +v; }, String(EX.duration));
    const mods = ['thorax', 'abdomen', 'urogenital'];
    const labels = { thorax: 'Thorax', abdomen: 'Abdomen', urogenital: 'Appareil urogénital' };
    const avail = mods.map(m => ({ m, n: ANAT.exam().filter(q => q.module === m).length }));
    $('#ex-availability').innerHTML = avail.map(a => `<div class="summary-row"><span>${labels[a.m]}</span><span class="${a.n ? '' : 'muted'}">${a.n ? a.n + ' questions' : 'en préparation'}</span></div>`).join('') +
      (avail.some(a => !a.n) ? `<p class="small muted" style="margin-top:12px">L'examen pioche dans les modules disponibles. Il couvrira les trois modules dès qu'ils seront complets.</p>` : '');
    $('#ex-start').disabled = !ANAT.vf.length;
    $('#ex-start').onclick = () => startExam();
  }

  function pickBalanced(arr, n) {
    // répartit équitablement entre modules
    const groups = {}; shuffle(arr).forEach(q => (groups[q.module] = groups[q.module] || []).push(q));
    const keys = shuffle(Object.keys(groups)); const out = [];
    while (out.length < n && keys.some(k => groups[k].length)) keys.forEach(k => { if (out.length < n && groups[k].length) out.push(groups[k].shift()); });
    return out;
  }

  /* cfg (facultatif, interro blanche) : { pool, counts, weights, imgPlan:{schema,radio,cadav}, label, history } */
  function startExam(cfg) {
    cfg = cfg && cfg.pool ? cfg : null;
    const pool = cfg ? cfg.pool : ANAT.exam();
    const C = cfg ? cfg.counts : COUNTS, W = cfg ? cfg.weights : WEIGHTS;
    // Examen blanc : les images viennent uniquement des documents « Schémas Anatomie » et « Tout à étudier » (doc:true).
    const IM = pool.filter(q => q.kind === 'imaging' && (cfg || q.doc));
    const radio = IM.filter(q => /TDM|IRM|Radio|Scanner|Échographie|graphie/i.test(q.modality || ''));
    const cadav = IM.filter(q => /anatomique|cadav|dissection|cœlioscopie/i.test(q.modality || ''));
    const schema = IM.filter(q => /Schéma/i.test(q.modality || ''));
    const plan = cfg ? cfg.imgPlan : { schema: 0, radio: 2, cadav: 2 };
    let imgs = [...pickBalanced(schema, plan.schema), ...pickBalanced(radio, plan.radio), ...pickBalanced(cadav, plan.cadav)];
    if (imgs.length < C.imaging) imgs = imgs.concat(pickBalanced(IM.filter(q => !imgs.includes(q)), C.imaging - imgs.length));
    const of = k => pool.filter(q => q.kind === k);
    const exam = {
      vf: pickBalanced(of('vf'), C.vf),
      imaging: imgs.slice(0, C.imaging),
      clinical: pickBalanced(of('clinical'), C.clinical).map(q => Object.assign({}, q, { ask: pickCase(q) })), caseAns: {},
      vfAns: {}, start: Date.now(), submitted: false, tab: 'vf', widgets: {},
      W, C, label: cfg ? cfg.label : 'Examen blanc', history: cfg ? cfg.history : null
    };
    EXAM = exam;
    $('#exam-setup').hidden = true; $('#exam-run').hidden = false;
    renderExamRun();
    // chrono
    const tick = () => {
      const el = $('#ex-timer'); if (!el) return;
      const elapsed = Math.floor((Date.now() - exam.start) / 1000);
      if (EX.timerMode === 'down') {
        const left = EX.duration * 60 - elapsed;
        el.textContent = hms(Math.max(0, left));
        el.classList.toggle('danger', left <= 300);
        if (left <= 0 && !exam.submitted) { submitExam(true); }
      } else el.textContent = hms(elapsed);
    };
    tick();
    exam.interval = setInterval(tick, 1000);
    cleanup = () => { clearInterval(exam.interval); Object.values(exam.widgets).forEach(w => w.destroy && w.destroy()); };
  }
  let EXAM = null;
  const hms = s => [Math.floor(s / 3600), Math.floor(s % 3600 / 60), s % 60].map((x, i) => i ? String(x).padStart(2, '0') : x).join(':');

  function renderExamRun() {
    const ex = EXAM;
    const host = $('#exam-run');
    const tabs = [['vf', 'Vrai / Faux', ex.vf.length], ['imaging', 'Annotations et reconnaissance', ex.imaging.length], ['clinical', 'Cas cliniques', ex.clinical.length]].filter(x => x[2]);
    host.innerHTML = `
      <div class="runner-top" style="max-width:none">
        <div><p class="eyebrow" style="margin:0">${ex.submitted ? 'Correction · ' + esc(ex.label) : esc(ex.label) + ' en cours'}</p></div>
        <div style="display:flex;align-items:center;gap:18px">
          <span class="timer" id="ex-timer" style="font-size:1.2rem"></span>
          ${ex.submitted ? '' : '<button class="btn btn-accent btn-sm" id="ex-submit">Rendre la copie</button>'}
        </div>
      </div>
      <p class="small muted ex-intro">L'épreuve compte ${tabs.length} partie${tabs.length > 1 ? 's' : ''}, toutes sur cette page : faites défiler, ou utilisez les boutons ci-dessous pour aller directement à une partie.</p>
      <div class="exam-tabs">${tabs.map(([k, l, n]) => `<button class="exam-tab${ex.tab === k ? ' on' : ''}" data-tab="${k}">${l}<span class="cnt">${n}</span></button>`).join('')}${ex.submitted ? '<button class="exam-tab" data-tab="result">Note finale</button>' : ''}</div>
      <div id="ex-panels">
        ${tabs.map(([k, l, n], i) => `<section class="ex-sec" data-sec="${k}"><div class="ex-sec-h"><span class="ex-sec-n">${i + 1}</span><div><h3>${l}</h3><p class="small muted">${n} ${k === 'vf' ? 'affirmation' : k === 'imaging' ? 'image' : 'cas'}${n > 1 && k !== 'clinical' ? 's' : ''} · ${fmt(ex.W[k])} points${k !== 'imaging' ? ' · cotation +1 / −1 / 0' : ''}</p></div></div><div data-panel="${k}"></div></section>`).join('')}
        <section class="ex-sec" data-sec="result"><div data-panel="result"></div></section>
      </div>`;
    $$('.exam-tab', host).forEach(t => t.onclick = () => { ex.tab = t.dataset.tab; showTab(true); });
    if (!ex.submitted) $('#ex-submit').onclick = async () => {
      const unanswered = ex.vf.length - Object.keys(ex.vfAns).length + caseItems(ex).length - Object.keys(ex.caseAns).length;
      const ok = await modal('Rendre la copie ?', `${unanswered ? unanswered + ' affirmation(s) sans réponse seront comptées comme abstentions (0). ' : ''}Vous ne pourrez plus modifier vos réponses.`, [{ label: 'Continuer l\'épreuve', cls: 'btn-ghost', value: false }, { label: 'Rendre', value: true }]);
      if (ok) submitExam(false);
    };
    buildVfPanel(); buildPanels(); showTab();
  }

  function showTab(scroll) {
    const ex = EXAM;
    $$('#ex-panels .ex-sec').forEach(s => { s.hidden = s.dataset.sec === 'result' ? !ex.submitted : !(ex[s.dataset.sec] || []).length; });
    if (ex.submitted) renderExamResult();
    $$('.exam-tab').forEach(t => t.classList.toggle('on', t.dataset.tab === ex.tab));
    if (scroll) {
      const el = $(`#ex-panels .ex-sec[data-sec="${ex.tab}"]`), bar = $('.exam-tabs');
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - (bar ? bar.getBoundingClientRect().bottom + 12 : 120), behavior: 'smooth' });
    }
    window.dispatchEvent(new Event('resize'));
  }

  function buildVfPanel() {
    const ex = EXAM, p = $('[data-panel="vf"]');
    p.innerHTML = `<p class="small muted" style="margin-bottom:14px">Cotation : +1 bonne réponse, −1 mauvaise réponse, 0 sans réponse. Cliquez une seconde fois sur votre choix pour revenir à l'abstention.</p>
      <div class="vf-sheet">${ex.vf.map((q, i) => {
        const a = ex.vfAns[q.id];
        let cls1 = a === true ? 'on' : '', cls0 = a === false ? 'on' : '';
        if (ex.submitted) { cls1 = q.a === true ? (a === true ? 'ok' : '') : (a === true ? 'ko' : ''); cls0 = q.a === false ? (a === false ? 'ok' : '') : (a === false ? 'ko' : ''); }
        const mark = ex.submitted ? (a === undefined ? '<span class="small muted">abstention · 0</span>' : a === q.a ? '<span class="small" style="color:var(--ok)">+1</span>' : '<span class="small" style="color:var(--ko)">−1</span>') : '';
        return `<div class="card vf-row" data-q="${q.id}">
          <span class="num">${i + 1}</span>
          <div><div class="small muted" style="margin-bottom:2px">${esc(modLabel(q.module))}${q.annale ? ' · Annale' : ''}</div>${q.s}</div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px"><div class="opts"><button data-v="1" class="${cls1}">VRAI</button><button data-v="0" class="${cls0}">FAUX</button></div>${mark}</div>
          ${ex.submitted ? `<details><summary>Correction : ${q.a ? 'VRAI' : 'FAUX'}</summary><div class="feedback-body" style="margin-top:8px">${q.exp}</div>${sourceHtml(q)}<div class="gem-host" data-gq="${q.id}"></div></details>` : ''}
        </div>`;
      }).join('')}</div>`;
    if (ex.submitted) $$('[data-gq]', p).forEach(h => { const q = ex.vf.find(x => x.id === h.dataset.gq); askGemini(h, () => vfContext(q, ex.vfAns[q.id] === undefined ? null : ex.vfAns[q.id])); });
    if (!ex.submitted) $$('.vf-row', p).forEach(row => {
      $$('.opts button', row).forEach(b => b.onclick = () => {
        const id = row.dataset.q, v = b.dataset.v === '1';
        if (ex.vfAns[id] === v) delete ex.vfAns[id]; else ex.vfAns[id] = v;
        $$('.opts button', row).forEach(x => x.classList.toggle('on', ex.vfAns[id] === (x.dataset.v === '1')));
        const cnt = $('.exam-tab[data-tab="vf"] .cnt'); if (cnt) cnt.textContent = `${Object.keys(ex.vfAns).length}/${ex.vf.length}`;
      });
    });
  }

  function buildCasePanel() {
    const ex = EXAM, p = $('[data-panel="clinical"]');
    if (!p) return;
    p.innerHTML = ex.clinical.map((q, i) => `
      <div class="card q-card" style="margin-bottom:20px" data-q="${q.id}">
        <div class="q-type">Cas clinique ${i + 1} · ${esc(modLabel(q.module))}</div>
        <div class="scenario">${q.scenario}</div>
        <div class="vf-sheet" style="margin-top:16px">${q.ask.map((x, j) => caseRow(x, j, ex.caseAns[x.id], ex.submitted)).join('')}</div>
        ${ex.submitted ? sourceHtml(q) : ''}
      </div>`).join('');
    if (!ex.submitted) return bindCaseRows(p, ex.caseAns);
    ex.clinical.forEach(q => q.ask.forEach(x => askGemini($(`[data-gx="${x.id}"]`, p), () => vfContext(caseCtx(q, x), ex.caseAns[x.id] === undefined ? null : ex.caseAns[x.id]))));
  }

  function buildPanels() {
    const ex = EXAM;
    buildCasePanel();
    const p = $('[data-panel="imaging"]');
    p.innerHTML = ex.imaging.map((q, i) => `
      <div class="card q-card" style="margin-bottom:20px" data-q="${q.id}">
        <div class="q-type">Annotation ${i + 1} · ${esc(modLabel(q.module))} · ${esc(q.modality || '')} · ${fmt(ex.W.imaging / Math.max(1, ex.imaging.length))} points</div>
        ${imagingIntro(q)}
        <div class="ex-stage"></div><div class="ex-corr"></div>
      </div>`).join('') || '<div class="empty">Aucun exercice disponible.</div>';
    ex.imaging.forEach(q => {
      const box = $(`[data-q="${q.id}"]`, p);
      const d = Draw.create($('.ex-stage', box), { img: q.img });
      if (q.pins) setTimeout(() => d.reveal(q.targets.map(t => ({ n: t.n, x: t.x, y: t.y, label: '' }))), 60);
      ex.widgets[q.id] = { draw: d, destroy: d.destroy };
    });
  }

  function submitExam(auto) {
    const ex = EXAM;
    if (ex.submitted) return;
    ex.submitted = true;
    ex.end = Date.now();
    clearInterval(ex.interval);
    if (auto) toast('Temps écoulé', 'La copie a été rendue automatiquement.');
    // verrouiller et basculer en correction : on conserve les widgets de réponse
    ex.tab = 'vf';
    const host = $('#exam-run');
    host.querySelector('.runner-top p').textContent = 'Correction · ' + ex.label;
    const sb = $('#ex-submit'); if (sb) sb.remove();
    $('.exam-tabs').insertAdjacentHTML('beforeend', '<button class="exam-tab" data-tab="result">Note finale</button>');
    $$('.exam-tab').forEach(t => t.onclick = () => { ex.tab = t.dataset.tab; showTab(true); });
    $('#ex-timer').textContent = 'Durée : ' + hms(Math.floor((ex.end - ex.start) / 1000));
    buildVfPanel(); buildCasePanel();
    ex.ratios = {};
    ex.clinical.forEach(q => { ex.ratios[q.id] = q.ask.filter(x => ex.caseAns[x.id] === x.a).length / q.ask.length; });
    ex.imaging.forEach(q => {
      const box = $(`[data-panel="imaging"] [data-q="${q.id}"]`);
      const w = ex.widgets[q.id];
      w.draw.reveal(q.targets.map(t => ({ n: t.n, x: t.x, y: t.y, label: t.label })));
      w.draw.lock();
      ex.ratios[q.id] = 0;
      w.gp = gradingPanel($('.ex-corr', box), {
        question: q.prompt, grid: q.targets.map(t => ({ item: `${t.n}. ${t.label}`, detail: t.detail || '' })),
        model: q.note || '', extra: sourceHtml(q), onChange: r => { ex.ratios[q.id] = r; if (ex.live) renderExamResult(); }
      });
    });
    ex.live = true;
    showTab();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function examScore() {
    const ex = EXAM;
    let raw = 0;
    ex.vf.forEach(q => { const a = ex.vfAns[q.id]; if (a !== undefined) raw += a === q.a ? 1 : -1; });
    const WT = ex.W; const vfPts = ex.vf.length ? WT.vf * Math.max(0, raw) / ex.vf.length : 0;
    const part = kind => ex[kind].length ? WT[kind] * ex[kind].reduce((a, q) => a + (ex.ratios[q.id] || 0), 0) / ex[kind].length : 0;
    const maxTotal = (ex.vf.length ? WT.vf : 0) + ['imaging', 'clinical'].reduce((a, k) => a + (ex[k].length ? WT[k] : 0), 0);
    const ci = caseItems(ex), craw = ci.reduce((a, x) => a + (ex.caseAns[x.id] === undefined ? 0 : ex.caseAns[x.id] === x.a ? 1 : -1), 0);
    const pts = { vf: vfPts, imaging: part('imaging'), clinical: ci.length ? WT.clinical * Math.max(0, craw) / ci.length : 0 };
    const total = pts.vf + pts.imaging + pts.clinical;
    return { raw, craw, pts, total, maxTotal, note: maxTotal ? 20 * total / maxTotal : 0 };
  }

  function renderExamResult() {
    const ex = EXAM, sc = examScore();
    const p = $('[data-panel="result"]');
    const ok = ex.vf.filter(q => ex.vfAns[q.id] === q.a).length, ko = ex.vf.filter(q => ex.vfAns[q.id] !== undefined && ex.vfAns[q.id] !== q.a).length;
    p.innerHTML = `
      <div class="card result-hero">
        <p class="eyebrow">Note · ${esc(ex.label)}</p>
        <div class="result-note">${fmt(sc.note)}<small> / 20</small></div>
        <p class="muted">${fmt(sc.total)} points sur ${sc.maxTotal} · durée ${hms(Math.floor((ex.end - ex.start) / 1000))}</p>
        <div class="breakdown">
          <div class="card"><div class="stat-label" style="margin:0 0 6px">Vrai / Faux</div><div class="stat-value" style="font-size:1.4rem">${fmt(sc.pts.vf)} / ${ex.W.vf}</div><div class="small muted">${ok} justes · ${ko} fausses · ${ex.vf.length - ok - ko} abstentions · brut ${sc.raw > 0 ? '+' : ''}${sc.raw}</div></div>
          <div class="card"><div class="stat-label" style="margin:0 0 6px">Annotations</div><div class="stat-value" style="font-size:1.4rem">${fmt(sc.pts.imaging)} / ${ex.W.imaging}</div><div class="small muted">1 point par structure</div></div>
          <div class="card"><div class="stat-label" style="margin:0 0 6px">Cas cliniques</div><div class="stat-value" style="font-size:1.4rem">${fmt(sc.pts.clinical)} / ${ex.W.clinical}</div><div class="small muted">${caseItems(ex).length} affirmations · brut ${sc.craw > 0 ? '+' : ''}${sc.craw}</div></div>
        </div>
        <p class="small muted" style="margin-top:24px">Corrigez d'abord les annotations d'images (onglet ci-dessus) : la note se met à jour. Une partie Vrai/Faux négative est ramenée à 0.</p>
        <div style="display:flex;gap:10px;justify-content:center;margin-top:20px;flex-wrap:wrap">
          ${ex.finalized ? '<span class="tag tag-module">Note enregistrée</span>' : '<button class="btn btn-accent" id="ex-final">Enregistrer la note</button>'}
          <button class="btn btn-ghost" id="ex-new">Nouvel examen</button>
        </div>
      </div>`;
    const fin = $('#ex-final');
    if (fin) fin.onclick = () => {
      ex.finalized = true;
      ex.vf.forEach(q => { if (ex.vfAns[q.id] !== undefined) record(q, ex.vfAns[q.id] === q.a ? 1 : 0, { silent: true }); else record(q, 0, { silent: true }); });
      ['imaging', 'clinical'].forEach(k => ex[k].forEach(q => record(q, ex.ratios[q.id] || 0, { silent: true })));
      S.stats.exams++; S.xp += 100;
      pushHistory('exam', ex.history || `Examen blanc (${EX.timerMode === 'down' ? 'durée imposée' : 'chronomètre'})`, `${fmt(sc.note)} / 20`);
      checkBadges();
      renderExamResult();
    };
    $('#ex-new').onclick = () => { if (cleanup) { cleanup(); cleanup = null; } const back = ex.history; EXAM = null; if (back) go('interro'); else renderExamSetup(); };
  }

  /* ================================================ GEMINI : EXPLICATIONS */
  const strip = html => { const d = document.createElement('div'); d.innerHTML = String(html || ''); return (d.textContent || '').replace(/\s+/g, ' ').trim(); };
  const mdLite = s => {
    const lines = esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<i>$2</i>').split(/\n/);
    let out = '', list = false;
    lines.forEach(l => {
      const m = l.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
      if (m) { if (!list) { out += '<ul>'; list = true; } out += `<li>${m[1]}</li>`; return; }
      if (list) { out += '</ul>'; list = false; }
      if (l.trim()) out += `<p>${l}</p>`;
    });
    return out + (list ? '</ul>' : '');
  };
  function vfContext(q, val) {
    return `Type : affirmation Vrai/Faux${q.annale ? ' (annale : ' + q.annale + ')' : ''}
Affirmation : ${strip(q.s)}
Réponse officielle : ${q.a ? 'VRAI' : 'FAUX'}
Réponse de l'étudiante : ${val === null || val === undefined ? 'aucune' : val ? 'VRAI' : 'FAUX'}
Correction proposée par l'application : ${strip(q.exp)}
Source : ${q.src || ''}`;
  }
  function gradedContext(cfg) {
    const ans = cfg.getAnswer ? cfg.getAnswer() : null;
    return `Question : ${strip(cfg.question)}
Grille de correction :
${cfg.grid.map((g, i) => `${i + 1}. ${strip(g.item)}${g.detail ? ' (' + strip(g.detail) + ')' : ''}`).join('\n')}${cfg.model ? '\nCommentaire ou réponse modèle : ' + strip(cfg.model) : ''}
Réponse de l'étudiante : ${ans && ans.text && ans.text.trim() ? ans.text.trim() : '(réponse manuscrite ou absente)'}`;
  }
  function askGemini(host, ctxFn) {
    if (!host) return;
    const mic = window.Voice && Voice.supported();
    host.innerHTML = `<div class="gem">
      <div class="gem-starts">
        <button type="button" class="btn btn-soft btn-sm gem-ask"><i class="fa-solid fa-wand-magic-sparkles"></i> Demander plus d'explications à Gemini</button>
        <button type="button" class="btn btn-ghost btn-sm gem-own"><i class="fa-solid fa-${mic ? 'microphone' : 'keyboard'}"></i> Poser ma propre question</button>
      </div>
      <div class="gem-thread" hidden></div>
      <form class="gem-form" hidden>
        <input class="input" placeholder="${mic ? 'Écrivez ou dictez votre question à Gemini…' : 'Posez une question à Gemini…'}" autocomplete="off">
        ${mic ? '<button class="btn btn-sm btn-ghost gem-mic" type="button" title="Dicter la question (cliquez de nouveau pour arrêter)" aria-label="Dicter la question"><i class="fa-solid fa-microphone"></i></button>' : ''}
        <button class="btn btn-sm gem-send" type="submit" aria-label="Envoyer"><i class="fa-solid fa-paper-plane"></i></button>
      </form>
      <div class="gem-voice small" hidden></div>
    </div>`;
    const thread = $('.gem-thread', host), form = $('.gem-form', host), btn = $('.gem-ask', host);
    const own = $('.gem-own', host), micBtn = $('.gem-mic', host), vmsg = $('.gem-voice', host), input = form.querySelector('input');
    const needKey = () => {
      if (window.Gemini && Gemini.available()) return false;
      thread.hidden = false;
      thread.innerHTML = `<div class="gem-msg ai">Pour utiliser Gemini, collez votre clé gratuite dans <b>Réglages</b> (une minute, avec votre compte Google). <button class="btn-link" data-go="settings">Ouvrir les réglages</button></div>`;
      return true;
    };
    own.onclick = () => { if (needKey()) return; own.hidden = true; form.hidden = false; input.focus(); };
    // Dictée : le texte reconnu arrive dans le champ, l'étudiante relit puis envoie.
    let dict = null;
    const vstate = s => {
      if (!micBtn) return;
      micBtn.classList.toggle('rec', s === 'listening');
      micBtn.disabled = s === 'transcribing';
      micBtn.innerHTML = `<i class="fa-solid fa-${s === 'listening' ? 'stop' : s === 'transcribing' ? 'spinner fa-spin' : 'microphone'}"></i>`;
      vmsg.hidden = s === 'idle' && !vmsg.dataset.keep;
      if (s === 'listening') { vmsg.className = 'gem-voice small'; vmsg.textContent = 'Je vous écoute… cliquez sur ■ quand vous avez fini.'; delete vmsg.dataset.keep; }
      if (s === 'transcribing') { vmsg.className = 'gem-voice small'; vmsg.textContent = 'Transcription par Gemini…'; }
      if (s === 'idle') dict = null;
    };
    if (micBtn) micBtn.onclick = () => {
      if (dict) { dict.stop(); return; }
      const before = input.value.trim();
      dict = Voice.start({
        onState: vstate,
        onText: (t, fin) => {
          input.value = (before ? before + ' ' : '') + t;
          if (fin && t) { vmsg.hidden = false; vmsg.dataset.keep = '1'; vmsg.className = 'gem-voice small ok'; vmsg.textContent = 'Vérifiez le texte, corrigez si besoin, puis envoyez.'; input.focus(); }
        },
        onError: m => { vmsg.hidden = false; vmsg.dataset.keep = '1'; vmsg.className = 'gem-voice small err'; vmsg.textContent = m; }
      });
    };
    const hist = [];
    const bubble = (cls, html) => { const b = document.createElement('div'); b.className = 'gem-msg ' + cls; b.innerHTML = html; thread.appendChild(b); return b; };
    const send = async (text, label) => {
      thread.hidden = false;
      bubble('me', esc(label || text));
      hist.push({ role: 'user', text });
      const wait = bubble('ai', `<div class="gem-body"></div><div class="gem-status"><span class="gem-dots"><i></i><i></i><i></i></span> <span class="gem-st">Connexion à Gemini…</span> <span class="gem-sec">0 s</span> <button type="button" class="btn-link gem-cancel">Annuler</button></div>`);
      const body = $('.gem-body', wait), st = $('.gem-st', wait), sec = $('.gem-sec', wait), status = $('.gem-status', wait);
      const ctrl = new AbortController();
      $('.gem-cancel', wait).onclick = () => ctrl.abort();
      const t0 = Date.now();
      const tick = setInterval(() => { sec.textContent = Math.round((Date.now() - t0) / 1000) + ' s'; }, 500);
      form.querySelector('.gem-send').disabled = true;
      try {
        const r = await Gemini.explain(ctxFn(), hist, {
          signal: ctrl.signal,
          onModel: m => { st.textContent = 'Gemini rédige (' + m + ')…'; },
          onText: txt => { body.innerHTML = mdLite(txt); }
        });
        hist.push({ role: 'model', text: r });
        body.innerHTML = mdLite(r);
        status.remove();
        form.hidden = false;
      } catch (e) { hist.pop(); status.remove(); wait.classList.add('err'); body.textContent = e.message; if (!hist.length) { btn.hidden = false; own.hidden = false; } }
      clearInterval(tick);
      form.querySelector('.gem-send').disabled = false;
    };
    btn.onclick = () => {
      if (needKey()) return;
      btn.hidden = true; own.hidden = true;
      send("Je n'ai pas bien compris cette correction. Peux-tu m'expliquer plus en détail le raisonnement, avec un repère simple pour retenir ?", "Pouvez-vous m'expliquer plus en détail ?");
    };
    form.onsubmit = e => {
      e.preventDefault(); if (dict) dict.stop();
      const v = input.value.trim(); if (!v) return;
      input.value = ''; vmsg.hidden = true; delete vmsg.dataset.keep; btn.hidden = true; own.hidden = true; send(v);
    };
  }

  /* ======================================================= PRÉPA INTERRO */
  const INTERRO = {
    thorax: { label: 'Anat Thorax', icon: 'fa-lungs', pdf: 'docs/Synthese_Thorax.pdf', counts: { vf: 20, imaging: 3, clinical: 2 }, weights: { vf: 20, imaging: 15, clinical: 6 }, imgPlan: { schema: 1, radio: 1, cadav: 1 },
      format: "20 affirmations Vrai/Faux à cotation négative, 3 images à légender et 2 cas cliniques en Vrai/Faux. Note sur 20." },
    abdomen: { label: 'Anat Abdo', icon: 'fa-notes-medical', pdf: 'docs/Synthese_Anat_Abdo.pdf',
      chapPdfs: [{ pdf: 'docs/Synthese_Parois_Abdominales.pdf', title: 'Parois abdominales, bassin et diaphragme', text: "Synthèse détaillée du chapitre (35 pages) : schémas et photos du cours légendés, tableaux, moyens mnémotechniques, pièges officiels des annales, radio-anatomie, exercices corrigés. Niveau interro et examen." }],
      counts: { vf: 20, imaging: 4, clinical: 2 }, weights: { vf: 20, imaging: 20, clinical: 6 }, imgPlan: { schema: 2, radio: 1, cadav: 1 },
      format: "Calquée sur l'interro de décembre 2013 : 2 schémas, 1 scanner et 1 coupe à légender, 20 Vrai/Faux à cotation négative et 2 cas cliniques en Vrai/Faux. Note sur 20." },
    urogenital: { label: 'Anat Pelvis', icon: 'fa-venus-mars', pdf: 'docs/Synthese_Anat_Pelvis.pdf', counts: { vf: 20, imaging: 3, clinical: 2 }, weights: { vf: 20, imaging: 15, clinical: 6 }, imgPlan: { schema: 1, radio: 1, cadav: 1 },
      format: "20 affirmations Vrai/Faux à cotation négative, 3 images à légender et 2 cas cliniques en Vrai/Faux. Note sur 20." }
  };
  const IZ = { mod: 'abdomen', chapters: [], types: ['vf', 'imaging', 'clinical'], amount: 20 };

  function interroPool(mod, forBlank) {
    let pool = ANAT.interro(mod);
    if (forBlank) {
      const cfg = INTERRO[mod];
      ['imaging', 'clinical'].forEach(k => {
        if (pool.filter(q => q.kind === k).length < cfg.counts[k]) pool = pool.concat(ANAT.exam().filter(q => q.module === mod && q.kind === k && q.scope === 'exam'));
      });
    }
    return pool;
  }

  function renderInterro() {
    S.series = S.series || {};
    $('#iz-tabs').innerHTML = Object.entries(INTERRO).map(([m, c]) =>
      `<button class="subtab${IZ.mod === m ? ' on' : ''}" data-m="${m}" style="--mod:var(--mod-${m})"><i class="fa-solid ${c.icon}"></i> ${c.label}<span class="cnt">${ANAT.interro(m).length}</span></button>`).join('');
    $$('#iz-tabs .subtab').forEach(b => b.onclick = () => { IZ.mod = b.dataset.m; IZ.chapters = []; renderInterro(); });
    const m = IZ.mod, cfg = INTERRO[m], chs = (ANAT.modules[m] || {}).chapters || {};
    const pool = ANAT.interro(m);
    const series = [...new Set(pool.filter(q => q.serie).map(q => q.serie))].sort();
    const usedCh = Object.keys(chs).filter(k => pool.some(q => q.ch === k));
    const html = [];
    if (cfg.pdf) html.push(`
      <div class="synth-card">
        <div class="synth-art"><i class="fa-solid fa-book-medical"></i></div>
        <div class="grow">
          <p class="eyebrow" style="margin:0 0 6px">Synthèse du cours · PDF</p>
          <h3>Synthèse globale ${esc(cfg.label)}</h3>
          <p class="small">Les points les plus demandés aux interros et examens, avec schémas, repères visuels, pièges et exercices corrigés.</p>
        </div>
        <div class="synth-actions">
          <a class="btn btn-light" href="${cfg.pdf}" target="_blank" rel="noopener"><i class="fa-solid fa-book-open"></i> Ouvrir</a>
          <a class="btn btn-ghost-light" href="${cfg.pdf}" download><i class="fa-solid fa-download"></i> Télécharger</a>
        </div>
      </div>`);
    (cfg.chapPdfs || []).forEach(c => html.push(`
      <div class="synth-card" style="margin-top:14px">
        <div class="synth-art"><i class="fa-solid fa-book-medical"></i></div>
        <div class="grow">
          <p class="eyebrow" style="margin:0 0 6px">Synthèse de chapitre · PDF</p>
          <h3>${esc(c.title)}</h3>
          <p class="small">${esc(c.text)}</p>
        </div>
        <div class="synth-actions">
          <a class="btn btn-light" href="${c.pdf}" target="_blank" rel="noopener"><i class="fa-solid fa-book-open"></i> Ouvrir</a>
          <a class="btn btn-ghost-light" href="${c.pdf}" download><i class="fa-solid fa-download"></i> Télécharger</a>
        </div>
      </div>`));
    if (series.length) html.push(`
      <div class="section-head" style="margin-top:36px"><p class="eyebrow">Interros d'entraînement</p><h2>Séries de 20 Vrai / Faux</h2>
        <p class="lead">Une feuille de réponses comme le jour J, cotation +1 / −1 / 0, correction détaillée et aide de Gemini.</p></div>
      <div class="grid grid-5 series-grid">${series.map(n => {
        const best = S.series[m + n];
        return `<button class="serie-card" data-serie="${n}" style="--i:${n}">
          <span class="serie-num">${n}</span><span class="serie-label">Série ${n}</span>
          <span class="serie-best">${best != null ? 'Meilleure note ' + fmt(best) + ' / 20' : 'Pas encore faite'}</span>
          <span class="serie-go">Commencer <i class="fa-solid fa-arrow-right"></i></span></button>`;
      }).join('')}</div>`);
    html.push(`
      <div class="grid grid-2" style="margin-top:36px;align-items:start">
        <div class="card card-pad">
          <p class="eyebrow">S'entraîner par sujet</p><h3 style="margin-bottom:16px">Choisir les chapitres</h3>
          <div class="chips" id="iz-ch"><span class="chip${IZ.chapters.length ? '' : ' on'}" data-c="">Tous les sujets</span>${usedCh.map(k => `<span class="chip${IZ.chapters.includes(k) ? ' on' : ''}" data-c="${k}">${esc(chs[k])}</span>`).join('')}</div>
          <div class="field" style="margin-top:18px"><span class="field-label">Types de questions</span><div class="chips" id="iz-types">${Object.entries(KIND_LABEL).map(([k, v]) => `<span class="chip${IZ.types.includes(k) ? ' on' : ''}" data-k="${k}">${v}</span>`).join('')}</div></div>
          <div class="field"><span class="field-label">Volume</span><div class="seg" id="iz-amount"><button data-v="10">10</button><button data-v="20">20</button><button data-v="40">40</button><button data-v="0">Tout</button></div></div>
          <div class="summary-row" style="border:0"><span id="iz-count"></span><button class="btn" id="iz-start">Lancer <i class="fa-solid fa-arrow-right"></i></button></div>
        </div>
        <div class="card card-pad blank-card">
          <p class="eyebrow">Interro blanche</p><h3 style="margin-bottom:10px">Conditions réelles</h3>
          <p class="small muted">${esc(cfg.format)}</p>
          <div class="mini-stats">${['vf', 'imaging', 'clinical'].map(k => `<div><b>${pool.filter(q => q.kind === k).length}</b><span>${KIND_LABEL[k]}</span></div>`).join('')}</div>
          <button class="btn btn-accent btn-block" id="iz-blank" style="margin-top:18px"><i class="fa-solid fa-file-pen"></i> Commencer l'interro blanche</button>
        </div>
      </div>`);
    $('#iz-body').innerHTML = html.join('');

    const izPool = () => pool.filter(q => IZ.types.includes(q.kind) && (!IZ.chapters.length || IZ.chapters.includes(q.ch)));
    const upd = () => { const n = izPool().length; $('#iz-count').innerHTML = `<b>${n}</b> question${n > 1 ? 's' : ''} disponible${n > 1 ? 's' : ''}`; $('#iz-start').disabled = !n; };
    $$('#iz-ch .chip').forEach(c => c.onclick = () => {
      const k = c.dataset.c;
      IZ.chapters = !k ? [] : IZ.chapters.includes(k) ? IZ.chapters.filter(x => x !== k) : [...IZ.chapters, k];
      $$('#iz-ch .chip').forEach(x => x.classList.toggle('on', x.dataset.c ? IZ.chapters.includes(x.dataset.c) : !IZ.chapters.length));
      upd();
    });
    $$('#iz-types .chip').forEach(c => c.onclick = () => { const k = c.dataset.k; IZ.types = IZ.types.includes(k) ? IZ.types.filter(x => x !== k) : [...IZ.types, k]; c.classList.toggle('on'); upd(); });
    segBind('#iz-amount', v => { IZ.amount = +v; }, String(IZ.amount));
    upd();
    $('#iz-start').onclick = () => {
      let items = shuffle(izPool()); if (IZ.amount) items = items.slice(0, IZ.amount);
      const lbl = IZ.chapters.length === 1 ? ' · ' + chs[IZ.chapters[0]] : IZ.chapters.length ? ` · ${IZ.chapters.length} sujets` : '';
      startSession({ mode: 'training', items, label: 'Prépa interro · ' + cfg.label + lbl });
    };
    $('#iz-blank').onclick = () => {
      const p = interroPool(m, true);
      if (!p.some(q => q.kind === 'vf')) return;
      go('exam');
      startExam({ pool: p, counts: cfg.counts, weights: cfg.weights, imgPlan: cfg.imgPlan, label: 'Interro blanche ' + cfg.label, history: 'Interro blanche · ' + cfg.label });
    };
    $$('[data-serie]').forEach(b => b.onclick = () => startSerie(m, +b.dataset.serie));
  }

  /* --------------------------------------------------- séries de 20 V/F */
  let SERIE = null;
  function startSerie(mod, n) {
    SERIE = { mod, n, items: ANAT.interro(mod).filter(q => q.serie === n && q.kind === 'vf'), ans: {}, submitted: false };
    go('serie');
  }
  function renderSerie() {
    if (!SERIE) return go('interro');
    const sr = SERIE, cfg = INTERRO[sr.mod];
    const raw = sr.items.reduce((a, q) => a + (sr.ans[q.id] === undefined ? 0 : sr.ans[q.id] === q.a ? 1 : -1), 0);
    const note = Math.max(0, raw) * 20 / sr.items.length;
    $('#serie').innerHTML = `
      <div class="runner-top" style="max-width:none">
        <button class="btn-link" id="sr-back"><i class="fa-solid fa-arrow-left"></i> Prépa interro</button>
        <div><p class="eyebrow" style="margin:0">${esc(cfg.label)} · Série ${sr.n}</p></div>
        ${sr.submitted ? `<span class="score-pill">${fmt(note)} / 20</span>` : `<span class="small muted" id="sr-cnt">${Object.keys(sr.ans).length} / ${sr.items.length} répondues</span>`}
      </div>
      ${sr.submitted ? `<div class="card result-hero" style="margin-bottom:24px"><p class="eyebrow">Résultat de la série</p><div class="result-note">${fmt(note)}<small> / 20</small></div>
        <p class="muted">${sr.items.filter(q => sr.ans[q.id] === q.a).length} justes · ${sr.items.filter(q => sr.ans[q.id] !== undefined && sr.ans[q.id] !== q.a).length} fausses · ${sr.items.filter(q => sr.ans[q.id] === undefined).length} abstentions · brut ${raw > 0 ? '+' : ''}${raw}</p>
        <p class="small muted">Dépliez chaque correction ci-dessous ; le bouton Gemini développe l'explication si elle n'est pas claire.</p></div>`
        : `<p class="small muted" style="margin-bottom:14px">Cotation : +1 bonne réponse, −1 mauvaise réponse, 0 sans réponse. Cliquez une seconde fois sur votre choix pour revenir à l'abstention.</p>`}
      <div class="vf-sheet">${sr.items.map((q, i) => {
        const a = sr.ans[q.id];
        let c1 = a === true ? 'on' : '', c0 = a === false ? 'on' : '';
        if (sr.submitted) { c1 = q.a ? (a === true ? 'ok' : 'miss') : (a === true ? 'ko' : ''); c0 = !q.a ? (a === false ? 'ok' : 'miss') : (a === false ? 'ko' : ''); }
        const mark = sr.submitted ? (a === undefined ? '<span class="small muted">abstention · 0</span>' : a === q.a ? '<span class="small" style="color:var(--ok)">+1</span>' : '<span class="small" style="color:var(--ko)">−1</span>') : '';
        return `<div class="card vf-row" data-q="${q.id}">
          <span class="num">${i + 1}</span>
          <div><div class="small muted" style="margin-bottom:2px">${esc(chLabel(q))}</div>${q.s}</div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px"><div class="opts"><button data-v="1" class="${c1}">VRAI</button><button data-v="0" class="${c0}">FAUX</button></div>${mark}</div>
          ${sr.submitted ? `<details${a !== q.a ? ' open' : ''}><summary>Correction : ${q.a ? 'VRAI' : 'FAUX'}${q.trap ? ' · ' + esc(TRAP_LABEL[q.trap] || '') : ''}</summary><div class="feedback-body" style="margin-top:8px">${q.exp}</div>${sourceHtml(q)}<div class="gem-host" data-gq="${q.id}"></div></details>` : ''}
        </div>`;
      }).join('')}</div>
      <div style="display:flex;justify-content:center;gap:10px;margin-top:24px;flex-wrap:wrap">
        ${sr.submitted ? `<button class="btn" id="sr-again">Refaire la série</button><button class="btn btn-ghost" id="sr-back2">Autres séries</button>` : `<button class="btn btn-accent" id="sr-submit">Rendre la copie</button>`}
      </div>`;
    const back = () => { SERIE = null; go('interro'); };
    $('#sr-back').onclick = back;
    if (sr.submitted) {
      $('#sr-back2').onclick = back;
      $('#sr-again').onclick = () => startSerie(sr.mod, sr.n);
      $$('#serie [data-gq]').forEach(h => { const q = sr.items.find(x => x.id === h.dataset.gq); askGemini(h, () => vfContext(q, sr.ans[q.id])); });
      return;
    }
    $$('#serie .vf-row').forEach(row => $$('.opts button', row).forEach(b => b.onclick = () => {
      const id = row.dataset.q, v = b.dataset.v === '1';
      if (sr.ans[id] === v) delete sr.ans[id]; else sr.ans[id] = v;
      $$('.opts button', row).forEach(x => x.classList.toggle('on', sr.ans[id] === (x.dataset.v === '1')));
      $('#sr-cnt').textContent = `${Object.keys(sr.ans).length} / ${sr.items.length} répondues`;
    }));
    $('#sr-submit').onclick = async () => {
      const left = sr.items.length - Object.keys(sr.ans).length;
      if (!await modal('Rendre la copie ?', `${left ? left + ' affirmation(s) sans réponse compteront comme abstentions. ' : ''}La correction s'affiche ensuite.`, [{ label: 'Continuer', cls: 'btn-ghost', value: false }, { label: 'Rendre', value: true }])) return;
      sr.submitted = true;
      sr.items.forEach(q => record(q, sr.ans[q.id] === q.a ? 1 : 0, { silent: true }));
      const raw2 = sr.items.reduce((a, q) => a + (sr.ans[q.id] === undefined ? 0 : sr.ans[q.id] === q.a ? 1 : -1), 0);
      const n2 = Math.max(0, raw2) * 20 / sr.items.length;
      S.series = S.series || {};
      S.series[sr.mod + sr.n] = Math.max(S.series[sr.mod + sr.n] || 0, n2);
      S.xp += 40;
      pushHistory('serie', `Prépa interro · ${cfg.label} · Série ${sr.n}`, `${fmt(n2)} / 20`);
      checkBadges();
      if (n2 >= 16) celebrate();
      renderSerie(); window.scrollTo({ top: 0, behavior: 'smooth' });
    };
  }

  /* Petite animation de réussite (confettis sobres) */
  function celebrate() {
    const box = document.createElement('div'); box.className = 'confetti';
    for (let i = 0; i < 36; i++) { const s = document.createElement('i'); s.style.setProperty('--x', (Math.random() * 100) + 'vw'); s.style.setProperty('--d', (0.8 + Math.random() * 1.2) + 's'); s.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg'); s.style.setProperty('--c', ['var(--coral)', 'var(--plum)', 'var(--sky)', 'var(--gold)'][i % 4]); box.appendChild(s); }
    document.body.appendChild(box); setTimeout(() => box.remove(), 2600);
  }

  /* ============================================================ RENDERS */
  const RENDER = {
    home: renderHome,
    training: renderTraining,
    exam: () => { if (EXAM && !EXAM.finalized && $('#exam-run') && !$('#exam-run').hidden) return; renderExamSetup(); },
    competition: renderCompetition,
    runner: renderRunner,
    images: () => window.RevisionImages.render(),
    errors: renderErrors,
    fiches: renderFiches,
    collection: renderCollection,
    settings: renderSettings,
    interro: renderInterro,
    serie: renderSerie
  };

  // Un examen en cours n'est pas interrompu par la navigation : on ne nettoie qu'en quittant explicitement.
  const _go = go;
  go = function (view) {
    if (EXAM && !EXAM.finalized && currentView === 'exam' && view !== 'exam') {
      modal('Quitter l\'examen ?', EXAM.submitted ? 'La correction en cours sera perdue si la note n\'est pas enregistrée.' : 'L\'épreuve en cours sera abandonnée.', [{ label: 'Rester', cls: 'btn-ghost', value: false }, { label: 'Quitter', value: true }])
        .then(v => { if (v) { if (cleanup) { cleanup(); cleanup = null; } EXAM = null; _go(view); } });
      return;
    }
    _go(view);
  };

  /* Bascule mode clair / mode sombre (mémorisée dans le navigateur) */
  const themeBtn = $('#theme-toggle');
  const syncThemeBtn = () => {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeBtn.innerHTML = `<i class="fa-solid ${dark ? 'fa-sun' : 'fa-moon'}"></i>`;
    themeBtn.title = dark ? 'Passer en mode clair' : 'Passer en mode sombre';
  };
  themeBtn.onclick = () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('anatTheme', next); } catch (e) {}
    syncThemeBtn();
  };
  syncThemeBtn();

  if (ANAT.applyLexique) ANAT.applyLexique();
  go('home');
})();
