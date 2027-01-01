/* ==========================================================================
   HISTO · moteur de l'application (architecture reprise de l'app ANAT)
   ========================================================================== */
(function () {
  'use strict';

  const KEY = 'histoQuizV1';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fmt = n => (Math.round(n * 10) / 10).toString().replace('.', ',');
  const LETTERS = 'ABCDEFGH';
  const plural = (n, w) => `${n} ${w}${n > 1 ? 's' : ''}`;

  const CAT = {
    cellules: { label: 'Cellules / Fonctions', icon: 'fa-circle-nodes' },
    pathologies: { label: 'Pathologies / Descriptions', icon: 'fa-virus' },
    structures: { label: 'Structures / Caractéristiques', icon: 'fa-layer-group' },
    hormones: { label: 'Hormones / Fonctions', icon: 'fa-flask' }
  };
  const DEF_CAT = { cellule: 'Cellule', pathologie: 'Pathologie', structure: 'Structure', hormone: 'Hormone', notion: 'Notion' };
  const ORIGIN = { banque: 'Banque de QCM', annale: 'Annale', gen: 'Généré depuis le cours', document: 'Document' };
  const ANS_SRC = { officiel: 'Corrigé officiel', document: 'Corrigé du document', cours: "Réponse établie d'après le cours" };

  /* ---------------------------------------------------------------- état */
  function defaults() {
    return {
      xp: 0,
      stats: { answered: 0, qcm: 0, qcmOk: 0, vf: 0, vfOk: 0, words: 0, wordsOk: 0, flash: 0, rows: 0, rowsOk: 0, exams: 0, bestNote: null },
      seen: {}, errors: {}, srs: {}, history: [],
      records: { sudden: 0, clock: 0, words: 0 },
      badges: {},
      settings: { geminiKey: '', geminiModel: '' }
    };
  }
  let S;
  try { S = Object.assign(defaults(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = defaults(); }
  S.stats = Object.assign(defaults().stats, S.stats || {});
  S.records = Object.assign(defaults().records, S.records || {});
  S.srs = S.srs || {};
  S.settings = Object.assign(defaults().settings, S.settings || {});
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  /* ------------------------------------------------------------ badges */
  const BADGES = [
    { id: 'assidu', name: 'Assiduité', icon: 'fa-book-open', tiers: [25, 100, 300, 700, 1500], desc: 'Réponses données', val: () => S.stats.answered },
    { id: 'qcm', name: 'Œil du microscope', icon: 'fa-microscope', tiers: [10, 50, 150, 300, 600], desc: 'QCM réussis', val: () => S.stats.qcmOk },
    { id: 'relieur', name: 'Relieur', icon: 'fa-link', tiers: [20, 80, 200, 400, 800], desc: 'Lignes de tableaux justes', val: () => S.stats.rowsOk },
    { id: 'lexique', name: 'Lexicologue', icon: 'fa-spell-check', tiers: [10, 40, 120, 250, 500], desc: 'Mots mystères trouvés', val: () => S.stats.wordsOk },
    { id: 'examen', name: 'Examen blanc', icon: 'fa-file-signature', tiers: [1, 3, 5, 10, 20], desc: 'Examens blancs terminés', val: () => S.stats.exams },
    { id: 'excellence', name: 'Excellence', icon: 'fa-award', tiers: [10, 12, 14, 16, 18], desc: "Meilleure note d'examen blanc", val: () => S.stats.bestNote || 0 },
    { id: 'serie', name: 'Sang-froid', icon: 'fa-heart-pulse', tiers: [10, 20, 35, 50, 80], desc: 'Record en mort subite', val: () => S.records.sudden },
    { id: 'eclair', name: 'Éclair', icon: 'fa-bolt', tiers: [5, 10, 14, 17, 20], desc: 'Record aux mots mystères éclair', val: () => S.records.words }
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

  function modal(title, html, buttons, wide) {
    return new Promise(resolve => {
      const root = $('#modal-root');
      root.innerHTML = `<div class="modal-back"><div class="card modal${wide ? ' modal-wide' : ''}"><h3>${esc(title)}</h3><div class="muted">${html}</div><div class="modal-actions">${buttons.map((b, i) => `<button class="btn ${b.cls || ''}" data-i="${i}">${esc(b.label)}</button>`).join('')}</div></div></div>`;
      root.querySelectorAll('[data-i]').forEach(btn => btn.onclick = () => { root.innerHTML = ''; resolve(buttons[+btn.dataset.i].value); });
    });
  }

  /* ------------------------------------- thèmes incontournables et fiches */
  // Une question appartient à un thème incontournable par son champ inc (QCM jumeaux) ou par la liste ids de la fiche (annales).
  const INC_FICHE = {};
  HISTO.fiches.filter(f => f.inc && f.key).forEach(f => {
    (f.ids || []).forEach(id => { INC_FICHE[id] = f; });
    [...HISTO.qcm, ...HISTO.vf].filter(x => x.inc === f.key).forEach(x => { INC_FICHE[x.id] = f; });
  });
  const ficheOf = item => item && INC_FICHE[item.id];
  const isRecurrent = item => { const f = ficheOf(item); return !!f && (f.freq || 0) >= 3; };
  function openFiche(f) {
    modal(f.title, `<div class="fiche">${f.refs ? `<p class="small muted">Annales : ${esc(f.refs)}</p>` : ''}${f.html}<div class="source">Source : ${esc(f.src)}</div></div>`, [{ label: 'Fermer', value: true }], true);
  }
  function ficheButton(host, item) {
    const f = ficheOf(item); if (!f) return;
    host.insertAdjacentHTML('beforeend', `<button class="btn btn-ghost btn-sm fiche-link" style="margin-top:12px"><i class="fa-solid fa-star" style="color:var(--gold)"></i> Voir la fiche « ${esc(f.title)} »</button>`);
    $('.fiche-link', host).onclick = () => openFiche(f);
  }

  /* ------------------------------------- explications approfondies (Gemini) */
  const strip = html => String(html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  // Mise en forme légère du texte de Gemini (gras, italique, listes), après échappement.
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
  // Contexte transmis à Gemini : énoncé, réponse officielle, réponse de l'étudiante, correction de l'app.
  // extra : order et chosen (QCM), given (V/F, ligne de tableau, mot ou définition), mode 'write' (définition rédigée).
  function aiContext(x, extra) {
    const L = [`Chapitre : ${chLabel(x.ch)}`];
    if (x.kind === 'qcm') {
      const order = extra.order || x.opts.map((_, i) => i), lab = oi => `${LETTERS[order.indexOf(oi)]}. ${x.opts[oi]}`;
      L.push(`Type : QCM à une seule bonne réponse${x.annale ? ' (annale : ' + x.annale + ')' : ''}`, `Question : ${x.q}`, 'Propositions :', ...order.map(oi => lab(oi)),
        `Réponse officielle : ${lab(x.a)}`, `Réponse de l'étudiante : ${extra.chosen == null ? 'aucune' : lab(extra.chosen) + (extra.chosen === x.a ? ' (juste)' : ' (fausse)')}`);
    } else if (x.kind === 'vf') {
      L.push(`Type : affirmation Vrai/Faux${x.annale ? ' (annale : ' + x.annale + ')' : ''}`, `Affirmation : ${x.s}`, `Réponse officielle : ${x.a ? 'VRAI' : 'FAUX'}`,
        `Réponse de l'étudiante : ${typeof extra.given === 'boolean' ? (extra.given ? 'VRAI' : 'FAUX') : 'aucune'}`);
    } else if (x.kind === 'row') {
      const t = HISTO.table(x.table);
      L.push(`Type : ligne d'un tableau à relier « ${t.title} » (${t.left} vers ${t.right})`, `Élément : ${x.l}`, `Réponse officielle : ${x.r}`,
        `Réponse de l'étudiante : ${extra.given || 'aucune'}`, `Source : ${t.src}`);
    } else if (x.kind === 'def') {
      L.push(`Type : ${extra.mode === 'write' ? 'définir le terme en une à deux phrases' : 'mot mystère (retrouver le terme à partir de sa définition)'}`,
        extra.mode === 'write' ? `Terme : ${x.w}` : `Définition donnée : ${x.d}`,
        `Réponse officielle : ${extra.mode === 'write' ? x.d : x.w}${(x.alt || []).length ? ' (variantes admises : ' + x.alt.join(', ') + ')' : ''}`,
        `Réponse de l'étudiante : ${extra.given && String(extra.given).trim() ? extra.given : 'aucune'}`);
    }
    L.push(`Correction proposée par l'application : ${x.exp ? strip(x.exp) : '(pas de justification rédigée, la réponse officielle fait foi)'}`);
    if (x.note) L.push(`Remarque du corrigé : ${x.note}`);
    if (x.src) L.push(`Source : ${x.src}`);
    return L.join('\n');
  }
  // Bouton « Demander plus d'explications à Gemini » sous une correction, réponse affichée en continu, fil de questions de suivi.
  function aiDeepen(host, item, extra = {}) {
    if (!host || !item) return;
    const box = document.createElement('div');
    box.className = 'ai-more' + (extra.compact ? ' compact' : '');
    box.innerHTML = `<button type="button" class="btn-ai"><i class="fa-solid fa-wand-magic-sparkles"></i> ${extra.compact ? 'Expliquer' : "Demander plus d'explications à Gemini"}</button>
      <div class="ai-thread" hidden></div>
      <form class="ai-ask" hidden><input class="input" placeholder="Posez une question de suivi à Gemini…" autocomplete="off"><button class="btn btn-sm" type="submit"><i class="fa-solid fa-paper-plane"></i></button></form>`;
    host.appendChild(box);
    const btn = $('.btn-ai', box), thread = $('.ai-thread', box), form = $('.ai-ask', box), hist = [];
    const bubble = (cls, html) => { const b = document.createElement('div'); b.className = cls; b.innerHTML = html; thread.appendChild(b); return b; };
    const send = async (text, label) => {
      thread.hidden = false;
      bubble('ai-q', esc(label || text));
      hist.push({ role: 'user', text });
      const wait = bubble('ai-a', `<div class="ai-body"></div><div class="ai-status"><span class="ai-dots"><i></i><i></i><i></i></span> <span class="ai-st">Connexion à Gemini…</span> <span class="ai-sec">0 s</span> <button type="button" class="btn-link ai-cancel">Annuler</button></div>`);
      const body = $('.ai-body', wait), st = $('.ai-st', wait), sec = $('.ai-sec', wait), status = $('.ai-status', wait);
      const ctrl = new AbortController();
      $('.ai-cancel', wait).onclick = () => ctrl.abort();
      const t0 = Date.now();
      const tick = setInterval(() => { sec.textContent = Math.round((Date.now() - t0) / 1000) + ' s'; }, 500);
      $('button', form).disabled = true;
      try {
        const r = await Gemini.explain(aiContext(item, extra), hist, {
          signal: ctrl.signal,
          onModel: m => { st.textContent = 'Gemini rédige (' + m + ')…'; },
          onText: txt => { body.innerHTML = mdLite(txt); }
        });
        hist.push({ role: 'model', text: r });
        body.innerHTML = mdLite(r);
        status.remove();
        form.hidden = false;
      } catch (e) { hist.pop(); status.remove(); wait.classList.add('err'); body.textContent = e.message; if (!hist.length) btn.hidden = false; }
      clearInterval(tick);
      $('button', form).disabled = false;
    };
    btn.onclick = () => {
      if (!Gemini.available()) {
        thread.hidden = false;
        thread.innerHTML = `<div class="ai-a">Pour utiliser Gemini, collez votre clé gratuite dans <b>Réglages</b> (une minute, avec votre compte Google). <button type="button" class="btn-link" data-go="settings">Ouvrir les réglages</button></div>`;
        return;
      }
      btn.hidden = true; thread.innerHTML = '';
      send("Je n'ai pas bien compris cette correction. Peux-tu m'expliquer plus en détail le raisonnement, avec un repère simple pour retenir ?", 'Pouvez-vous m\'expliquer plus en détail ?');
    };
    form.onsubmit = e => { e.preventDefault(); const i = $('input', form); const v = i.value.trim(); if (!v) return; i.value = ''; send(v); };
  }

  /* ------------------------------------------------- comparaison de mots */
  const STOP = new Set(['le', 'la', 'les', 'l', 'un', 'une', 'des', 'de', 'du', 'd', 'et', 'a', 'au', 'aux', 'cellule', 'cellules']);
  function norm(s) {
    return String(s || '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae')
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9α-ω]+/g, ' ').trim()
      .split(/\s+/).filter(w => w && !STOP.has(w))
      .map(w => w.length > 3 ? w.replace(/(s|x)$/, '') : w).join(' ');
  }
  function lev(a, b) {
    const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  function variants(d) {
    const out = [d.w, ...(d.alt || [])];
    // forme sans parenthèse ET forme avec le contenu de la parenthèse seul : « ABP (androgen binding protein) »
    out.slice().forEach(x => { const m = /\(([^)]+)\)/.exec(x); if (m) out.push(m[1]); });
    return out.map(norm).filter(Boolean);
  }
  function wordMatch(d, given) {
    const g = norm(given);
    if (!g) return false;
    return variants(d).some(v => v === g || lev(v, g) <= Math.max(1, Math.floor(v.length / 8)));
  }

  /* ---------------------------------------------------- enregistrement */
  function record(item, ok, opts = {}) {
    S.stats.answered++;
    const s = S.seen[item.id] || { n: 0, ok: 0 };
    s.n++; if (ok) s.ok++;
    S.seen[item.id] = s;
    const k = opts.as || item.kind;
    if (k === 'qcm') { S.stats.qcm++; if (ok) { S.stats.qcmOk++; S.xp += 10; } }
    else if (k === 'vf') { S.stats.vf++; if (ok) { S.stats.vfOk++; S.xp += 5; } }
    else if (k === 'row') { S.stats.rows++; if (ok) { S.stats.rowsOk++; S.xp += 3; } }
    else if (k === 'word') { S.stats.words++; if (ok) { S.stats.wordsOk++; S.xp += 8; } }
    else if (k === 'flash' || k === 'write') { S.stats.flash++; if (ok) S.xp += 4; }
    const e = S.errors[item.id];
    if (!ok) S.errors[item.id] = { miss: (e ? e.miss : 0) + 1, streak: 0, last: Date.now() };
    else if (e) { e.streak++; if (e.streak >= 2) delete S.errors[item.id]; }
    schedule(item, ok, s.n === 1);
    if (!opts.silent) checkBadges(); else save();
  }

  /* -------------------------------------------------- révision espacée */
  // Une question ratée revient à J+1 ; chaque réussite la repousse (J+3, J+7, J+21) puis elle sort du calendrier.
  // Les questions des thèmes incontournables y entrent dès la première rencontre, même réussie.
  const INTERVALS = [1, 3, 7, 21];
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return Math.round(d.getTime() / 864e5); };
  function schedule(item, ok, first) {
    const r = S.srs[item.id];
    if (!ok) { S.srs[item.id] = { step: 0, due: today() + INTERVALS[0] }; return; }
    if (r) {
      if (r.due > today()) return; // réussite avant l'échéance : le calendrier ne change pas
      r.step++;
      if (r.step >= INTERVALS.length) delete S.srs[item.id];
      else r.due = today() + INTERVALS[r.step];
    } else if (first && ficheOf(item)) S.srs[item.id] = { step: 1, due: today() + INTERVALS[1] };
  }
  // Les Vrai / Faux ne sont plus travaillés (absents de l'examen) : ils sont exclus des révisions et des erreurs.
  const notVF = x => x && x.kind !== 'vf';
  const dueItems = () => Object.keys(S.srs).filter(id => S.srs[id].due <= today()).map(id => HISTO.byId(id)).filter(notVF);

  function pushHistory(mode, label, score) {
    S.history.unshift({ date: Date.now(), mode, label, score });
    S.history = S.history.slice(0, 40);
    save();
  }

  /* ------------------------------------------------------------ router */
  let currentView = 'home';
  let cleanup = null;
  function go(view) {
    if (cleanup) { cleanup(); cleanup = null; }
    currentView = view;
    if (!['training', 'runner', 'fiches'].includes(view)) applyTheme(null);
    $$('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + view));
    $$('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.go === view));
    window.scrollTo({ top: 0 });
    const r = RENDER[view]; if (r) r();
  }
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-go]');
    if (g) { e.preventDefault(); go(g.dataset.go); }
  });

  const chLabel = id => (HISTO.chapter(id) || {}).label || '';
  const chColor = id => (HISTO.chapter(id) || {}).color || '';
  // --ch0 : couleur brute du cours ; la feuille de style en dérive --ch (éclaircie en mode sombre).
  const chStyle = id => chColor(id) ? ` style="--ch0:${chColor(id)}"` : '';
  const byCh = (arr, ch) => ch === 'all' ? arr : arr.filter(x => x.ch === ch);

  /* ------------------------------------------- thème du cours travaillé */
  // Chaque cours a sa couleur : elle teinte l'interface, le titre et le logo de l'onglet.
  const DEFAULT_ACCENT = '#2f6f68';
  const favLink = document.querySelector('link[rel="icon"]');
  const DEFAULT_FAV = favLink.getAttribute('href');
  let currentTheme = null;
  function courseFavicon(c) {
    const n = String(c.cours);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#1e2b29"/>` +
      `<rect x="4" y="4" width="56" height="56" rx="9" fill="none" stroke="${c.color}" stroke-width="5"/>` +
      `<text x="32" y="${n.length > 1 ? 41 : 43}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${n.length > 1 ? 27 : 32}" fill="#ffffff">${n}</text>` +
      `<rect x="20" y="49" width="24" height="5" rx="2.5" fill="${c.color}"/></svg>`;
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }
  function applyTheme(chId) {
    const c = chId && chId !== 'all' ? HISTO.chapter(chId) : null;
    const key = c ? c.id : null;
    if (key === currentTheme) return;
    currentTheme = key;
    document.documentElement.style.setProperty('--accent0', c ? c.color : DEFAULT_ACCENT);
    favLink.setAttribute('href', c ? courseFavicon(c) : DEFAULT_FAV);
    document.title = c ? `HISTO · ${c.cours}. ${c.label}` : 'HISTO · Histologie spéciale';
    const meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.setAttribute('content', c ? c.color : '#1e2b29');
  }

  /* ---------------------------------------------- mode clair / sombre */
  // Le thème initial est posé par le script en tête d'index.html ; le choix est mémorisé dans ce navigateur.
  const themeBtn = $('#theme-btn');
  function syncThemeBtn() {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    const lbl = dark ? 'Passer en mode clair' : 'Passer en mode sombre';
    themeBtn.innerHTML = `<i class="fa-solid ${dark ? 'fa-sun' : 'fa-moon'}"></i>`;
    themeBtn.title = lbl; themeBtn.setAttribute('aria-label', lbl);
  }
  themeBtn.onclick = () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('histoTheme', next); } catch (e) { /* stockage indisponible : le choix vaut pour la session */ }
    syncThemeBtn();
  };
  syncThemeBtn();

  /* ========================================================= ACCUEIL */
  function renderHome() {
    $('#st-xp').textContent = S.xp.toLocaleString('fr-BE');
    $('#st-acc').textContent = S.stats.qcm ? Math.round(100 * S.stats.qcmOk / S.stats.qcm) + ' %' : '–';
    $('#st-done').textContent = S.stats.answered.toLocaleString('fr-BE');
    $('#st-best').textContent = S.stats.bestNote != null ? fmt(S.stats.bestNote) : '–';
    const due = dueItems(), planned = Object.keys(S.srs).length;
    const next = Object.values(S.srs).map(r => r.due).filter(d => d > today()).sort((a, b) => a - b)[0];
    $('#home-review').innerHTML = `<div class="card review-card">
      <div class="big">${due.length}</div>
      <div style="flex:1"><p class="eyebrow" style="margin:0 0 4px">Révision espacée</p>
        <div>${due.length ? `question${due.length > 1 ? 's' : ''} à revoir aujourd'hui` : planned ? 'Rien à revoir aujourd\'hui' : 'Le calendrier de révision se remplit au fil de vos réponses'}</div>
        <div class="small muted">${planned} question${planned > 1 ? 's' : ''} au calendrier (J+1, J+3, J+7, J+21)${next && !due.length ? ` · prochaine échéance ${next - today() === 1 ? 'demain' : 'dans ' + (next - today()) + ' jours'}` : ''}</div></div>
      ${due.length ? '<button class="btn" id="rv-start">Réviser <i class="fa-solid fa-arrow-right"></i></button>' : ''}</div>`;
    const rv = $('#rv-start');
    if (rv) rv.onclick = () => startSession({ mode: 'review', render: 'mystery', items: shuffle(due).slice(0, 40), label: 'Révision espacée du jour' });
    $('#home-chapters').innerHTML = HISTO.chapters.map(c => {
      const items = [...byCh(HISTO.qcm, c.id), ...byCh(HISTO.defs, c.id), ...byCh(HISTO.rows(), c.id)];
      const seen = items.filter(x => S.seen[x.id]).length;
      const pct = items.length ? Math.round(100 * seen / items.length) : 0;
      return `<div class="card module-card ch-card"${chStyle(c.id)}>
        <p class="eyebrow" style="margin:0"><i class="fa-solid ${c.icon}"></i> Cours ${c.cours}</p>
        <h3>${esc(c.label)}</h3>
        <div class="bar"><span style="width:${pct}%"></span></div>
        <div class="module-meta"><span>${seen} / ${items.length} vues</span><span>${pct} %</span></div>
        <div class="small muted">${byCh(HISTO.qcm, c.id).length} QCM · ${byCh(HISTO.rows(), c.id).length} lignes de tableaux · ${byCh(HISTO.defs, c.id).length} définitions</div>
        <button class="btn btn-ghost btn-sm" data-train="${c.id}" style="align-self:flex-start">S'entraîner</button>
      </div>`;
    }).join('');
    $$('[data-train]').forEach(b => b.onclick = () => { TR.ch = b.dataset.train; go('training'); });
    const h = S.history.slice(0, 8);
    $('#home-history').innerHTML = h.length ? h.map(x => `<div class="list-row"><div class="grow"><div>${esc(x.label)}</div><div class="small muted">${new Date(x.date).toLocaleString('fr-BE', { dateStyle: 'medium', timeStyle: 'short' })}</div></div><div style="font-weight:500">${esc(x.score)}</div></div>`).join('')
      : `<div class="empty">Aucune session pour l'instant.</div>`;
  }

  /* ===================================================== ENTRAÎNEMENT */
  /* chs : chapitres cochés ([] = tous). Plusieurs chapitres peuvent être combinés.
     TR.ch reste disponible pour les usages « un seul chapitre » (couleur du cours, fiches) :
     il vaut le chapitre choisi s'il est seul, 'all' sinon ; l'affecter remplace la sélection. */
  const TR = { chs: [], module: 'qcm', amount: 20, origin: 'all', lvl: 'all', cat: 'cellules', dir: 'mystery' };
  Object.defineProperty(TR, 'ch', {
    get() { return this.chs.length === 1 ? this.chs[0] : 'all'; },
    set(v) { this.chs = !v || v === 'all' ? [] : [v]; }
  });
  const byChs = (arr, chs) => chs.length ? arr.filter(x => chs.includes(x.ch)) : arr;
  const MODULES = [
    { id: 'qcm', label: 'QCM', icon: 'fa-list-check', desc: 'Correction immédiate', count: chs => byChs(HISTO.qcm, chs).length },
    { id: 'tables', label: 'Tableaux à relier', icon: 'fa-table-list', desc: 'Menus déroulants', count: chs => byChs(HISTO.rows(), chs).length },
    { id: 'defs', label: 'Définitions', icon: 'fa-book', desc: 'Lire, retrouver, rédiger', count: chs => byChs(HISTO.defs, chs).length },
    { id: 'inc', label: 'Incontournables', icon: 'fa-star', desc: 'Thèmes tombés 3 fois ou plus', count: chs => incPool(chs).length }
  ];
  const incPool = chs => byChs(HISTO.qcm.filter(isRecurrent), chs);
  const selLabel = () => !TR.chs.length ? 'Tous les chapitres' : TR.chs.length === 1 ? chLabel(TR.chs[0])
    : TR.chs.length <= 3 ? TR.chs.map(chLabel).join(' + ') : TR.chs.length + ' chapitres';

  function renderTraining() {
    $('#tr-chapters').innerHTML = [`<span class="chip${TR.chs.length ? '' : ' on'}" data-c="all">Tous les chapitres</span>`]
      .concat(HISTO.chapters.map(c => `<span class="chip ch${TR.chs.includes(c.id) ? ' on' : ''}" data-c="${c.id}"${chStyle(c.id)}><span class="dot"></span>${c.cours}. ${esc(c.label)}</span>`)).join('')
      + `<p class="small muted" style="flex-basis:100%;margin:6px 0 0">Cochez un ou plusieurs chapitres : la session mélange leurs questions.</p>`;
    $$('#tr-chapters .chip').forEach(c => c.onclick = () => {
      const v = c.dataset.c;
      TR.chs = v === 'all' ? [] : TR.chs.includes(v) ? TR.chs.filter(x => x !== v) : [...TR.chs, v];
      if (TR.chs.length === HISTO.chapters.length) TR.chs = [];
      renderTraining();
    });
    applyTheme(TR.ch);
    FI.mode = null; // le bouton « Fiches du chapitre » ouvre les fiches du chapitre choisi
    const cur = HISTO.chapter(TR.ch);
    $('#tr-banner').innerHTML = cur ? `<div class="ch-banner"${chStyle(cur.id)}><span class="ico"><i class="fa-solid ${cur.icon}"></i></span>
      <div class="grow" style="flex:1"><b>Cours ${cur.cours} · ${esc(cur.label)}</b><div class="small muted">La couleur de ce cours teinte l'interface et le logo de l'onglet pendant tout le travail sur ce chapitre.</div></div>
      ${HISTO.fiches.some(f => f.ch === cur.id) ? '<button class="btn btn-ghost btn-sm" data-go="fiches"><i class="fa-solid fa-note-sticky"></i> Fiches du chapitre</button>' : ''}</div>`
      : TR.chs.length > 1 ? `<div class="ch-banner"><span class="ico"><i class="fa-solid fa-layer-group"></i></span>
      <div class="grow" style="flex:1"><b>${TR.chs.length} chapitres combinés</b><div class="small muted">${TR.chs.map(id => { const c = HISTO.chapter(id); return c.cours + '. ' + esc(c.label); }).join(' · ')}</div></div></div>` : '';
    $('#tr-modules').innerHTML = MODULES.map(m => {
      const n = m.count(TR.chs);
      return `<div class="card module-tile${TR.module === m.id ? ' on' : ''}${n ? '' : ' off'}" data-m="${m.id}">
        <div class="icon"><i class="fa-solid ${m.icon}"></i></div>
        <h3>${m.label}</h3><div class="small muted">${m.desc}</div><div class="count">${n ? n + ' éléments' : 'à venir'}</div></div>`;
    }).join('');
    $$('#tr-modules .module-tile').forEach(t => t.onclick = () => { if (t.classList.contains('off')) return; TR.module = t.dataset.m; renderTraining(); });
    if (!MODULES.find(m => m.id === TR.module).count(TR.chs)) {
      const first = MODULES.find(m => m.count(TR.chs)); if (first && first.id !== TR.module) { TR.module = first.id; return renderTraining(); }
    }
    renderTrOptions();
  }

  function seg(id, items, current) {
    return `<div class="seg" id="${id}">${items.map(([v, l]) => `<button data-v="${v}"${String(current) === String(v) ? ' class="on"' : ''}>${l}</button>`).join('')}</div>`;
  }
  function segBind(sel, fn, current) {
    $$(sel + ' button').forEach(b => {
      if (current != null) b.classList.toggle('on', b.dataset.v === String(current));
      b.onclick = () => { $$(sel + ' button').forEach(x => x.classList.toggle('on', x === b)); fn(b.dataset.v); };
    });
  }
  const AMOUNTS = [['10', '10'], ['20', '20'], ['30', '30'], ['40', '40'], ['0', 'Tout']];

  function renderTrOptions() {
    const host = $('#tr-options');
    const m = TR.module;
    if (m === 'tables') return renderTablesMenu(host);
    let extra = '', pool = [];
    const lvlOk = x => TR.lvl === 'all' || x.lvl === 'expert';
    const lvlField = base => base.some(x => x.lvl === 'expert') ? `<div class="field"><span class="field-label">Difficulté</span>${seg('tr-lvl', [['all', 'Toutes les questions'], ['expert', 'Niveau expert uniquement']], TR.lvl)}
        <p class="small muted" style="margin-top:10px">Niveau expert : raisonnement en plusieurs étapes, mini-cas, propositions toutes plausibles.</p></div>` : '';
    if (m === 'qcm') {
      const base = byChs(HISTO.qcm, TR.chs);
      const origins = [['all', 'Toutes'], ...['banque', 'annale', 'gen'].filter(o => base.some(q => q.origin === o)).map(o => [o, o === 'banque' ? 'Banque' : o === 'annale' ? 'Annales' : 'Générées'])];
      if (!origins.some(o => o[0] === TR.origin)) TR.origin = 'all';
      extra = `<div class="field"><span class="field-label">Origine des questions</span>${seg('tr-origin', origins, TR.origin)}</div>` + lvlField(base);
    } else if (m === 'vf') { pool = byChs(HISTO.vf, TR.chs); extra = lvlField(pool); }
    else if (m === 'inc') {
      pool = incPool(TR.chs);
      const themes = [...new Set(pool.map(ficheOf))].sort((a, b) => b.freq - a.freq);
      extra = `<div class="field"><span class="field-label">Thèmes couverts (${themes.length})</span>
        <div class="chips">${themes.map((f, i) => `<span class="chip ch" data-fi="${i}"${chStyle(f.ch)}><span class="dot"></span>${esc(f.title)} · ${f.freq}×</span>`).join('')}</div>
        <p class="small muted" style="margin-top:10px">Annales des thèmes tombés au moins 3 fois et leurs QCM jumeaux. Cliquez sur un thème pour relire sa fiche.</p></div>`;
      setTimeout(() => $$('#tr-options [data-fi]').forEach(c => c.onclick = () => openFiche(themes[+c.dataset.fi])), 0);
    }
    else if (m === 'defs') {
      pool = byChs(HISTO.defs, TR.chs);
      extra = `<div class="field"><span class="field-label">Mode</span>${seg('tr-dir', [['mystery', 'Mots mystères (définition → mot)'], ['flash', 'Lire (mot → définition)'], ['write', 'Rédiger la définition']], TR.dir)}
        <p class="small muted" style="margin-top:10px" id="tr-dir-help"></p></div>`;
    }
    host.innerHTML = `<div class="card card-pad" style="margin-top:6px">
      ${extra}
      <div class="field"><span class="field-label">Nombre de questions</span><div class="amount-row">${seg('tr-amount', AMOUNTS, TR.amount)}
        <div class="stepper" id="tr-step"><button data-d="-10" aria-label="10 questions de moins"><i class="fa-solid fa-minus"></i></button><span id="tr-step-val"></span><button data-d="10" aria-label="10 questions de plus"><i class="fa-solid fa-plus"></i></button></div></div>
        <p class="small muted" style="margin-top:8px">Les boutons − et + ajustent le nombre par tranches de 10.</p></div>
      <div style="display:flex;align-items:center;gap:20px;flex-wrap:wrap">
        <button class="btn" id="tr-start">Lancer la session <i class="fa-solid fa-arrow-right"></i></button>
        <span class="muted small" id="tr-avail"></span>
      </div></div>`;
    const upd = () => {
      let p = pool;
      if (m === 'qcm') p = byChs(HISTO.qcm, TR.chs).filter(q => (TR.origin === 'all' || q.origin === TR.origin) && lvlOk(q));
      else if (m === 'vf') p = pool.filter(lvlOk);
      const n = TR.amount ? Math.min(TR.amount, p.length) : p.length;
      $$('#tr-amount button').forEach(b => b.classList.toggle('on', b.dataset.v === String(TR.amount)));
      $('#tr-step-val').textContent = TR.amount ? TR.amount : 'Tout';
      $('#tr-step [data-d="-10"]').disabled = TR.amount === 10 || (!TR.amount && p.length <= 10);
      $('#tr-step [data-d="10"]').disabled = !TR.amount || TR.amount >= p.length;
      $('#tr-avail').textContent = `${p.length} disponibles · ${n} dans la session`;
      $('#tr-start').disabled = !n;
      const help = $('#tr-dir-help');
      if (help) help.textContent = TR.dir === 'mystery' ? "La définition s'affiche : écrivez le mot exact. L'orthographe est tolérée (accents, pluriel, petite faute)."
        : TR.dir === 'flash' ? 'Le mot s\'affiche : récitez la définition, révélez-la, puis indiquez si vous la saviez.'
        : (Gemini.available() ? 'Rédigez la définition en une ou deux phrases : Gemini la corrige, vous gardez la main sur le verdict.' : 'Rédigez la définition, comparez-la à la référence et évaluez-vous. Avec une clé Gemini (Réglages), la correction est assistée.');
      return p;
    };
    segBind('#tr-amount', v => { TR.amount = +v; upd(); }, TR.amount);
    $$('#tr-step button').forEach(b => b.onclick = () => {
      // Depuis « Tout », − part de la dizaine supérieure au nombre disponible (61 disponibles : 70 puis 60).
      const avail = upd().length, cur = TR.amount || Math.ceil(avail / 10) * 10;
      TR.amount = Math.max(10, cur + +b.dataset.d);
      upd();
    });
    if ($('#tr-origin')) segBind('#tr-origin', v => { TR.origin = v; upd(); }, TR.origin);
    if ($('#tr-dir')) segBind('#tr-dir', v => { TR.dir = v; upd(); }, TR.dir);
    if ($('#tr-lvl')) segBind('#tr-lvl', v => { TR.lvl = v; upd(); }, TR.lvl);
    else TR.lvl = 'all';
    upd();
    $('#tr-start').onclick = () => {
      let items = shuffle(upd());
      if (TR.amount) items = items.slice(0, TR.amount);
      const lbl = selLabel();
      const modeLbl = m === 'qcm' ? 'QCM' : m === 'vf' ? 'Vrai / Faux' : m === 'inc' ? 'Incontournables' : TR.dir === 'mystery' ? 'Mots mystères' : TR.dir === 'flash' ? 'Définitions' : 'Définitions rédigées';
      startSession({ mode: 'training', render: m === 'defs' ? TR.dir : null, items, label: `Entraînement · ${modeLbl} · ${lbl}` });
    };
  }

  /* -------------------------------------------- tableaux (entraînement) */
  function tableSets(cat, chs) {
    return HISTO.tables.filter(t => t.cat === cat).map(t => ({ t, rows: byChs(t.rows, chs) })).filter(x => x.rows.length >= 2);
  }
  function renderTablesMenu(host) {
    const cats = Object.keys(CAT).filter(c => tableSets(c, TR.chs).length);
    if (!cats.includes(TR.cat)) TR.cat = cats[0];
    host.innerHTML = `<div class="card card-pad" style="margin-top:6px">
      <div class="field"><span class="field-label">Catégorie de tableau</span>
        <div class="chips">${Object.keys(CAT).map(c => `<span class="chip${TR.cat === c ? ' on' : ''}${cats.includes(c) ? '' : ' muted'}" data-cat="${c}" ${cats.includes(c) ? '' : 'style="opacity:.45;cursor:not-allowed"'}>${CAT[c].label}</span>`).join('')}</div></div>
      <div class="field" style="margin-bottom:0"><span class="field-label">Série</span>
        <div class="grid grid-2" id="tr-series"></div></div></div>`;
    $$('[data-cat]', host).forEach(c => c.onclick = () => { if (!cats.includes(c.dataset.cat)) return; TR.cat = c.dataset.cat; renderTablesMenu(host); });
    $('#tr-series', host).innerHTML = tableSets(TR.cat, TR.chs).map(({ t, rows }) => {
      const okRows = rows.filter(r => S.seen[r.id] && S.errors[r.id] === undefined).length;
      return `<div class="card module-tile" data-t="${t.id}">
        <h3>${esc(t.title)}</h3>
        ${t.origin === 'gen' ? '<div><span class="tag tag-gen">Complément d\'entraînement</span></div>' : ''}
        <div class="small muted">${esc(t.left)} → ${esc(t.right)} · ${plural(rows.length, 'ligne')}${TR.chs.length === 1 ? ' de ce chapitre' : TR.chs.length ? ' de ces chapitres' : ''}</div>
        <div class="bar" style="margin-top:6px"><span style="width:${Math.round(100 * okRows / rows.length)}%"></span></div>
      </div>`;
    }).join('');
    $$('#tr-series [data-t]', host).forEach(el => el.onclick = () => {
      const set = tableSets(TR.cat, TR.chs).find(x => x.t.id === el.dataset.t);
      startTableExercise(set.t, set.rows);
    });
  }

  /* Choix proposés pour un tableau : comme à l'examen, toutes les réponses de la série, même si seules les lignes d'un chapitre
     sont posées. Une série courte (compléments de 10 lignes) est complétée, jusqu'à 20 choix, par les réponses des séries de même
     catégorie et de même origine qui ne portent que sur d'autres chapitres ; t.avoid écarte celles qui pourraient aussi convenir. */
  /* Lignes d'une même série dont la réponse pourrait se défendre pour l'autre (ex. la trompe a aussi un épithélium
     cylindrique cilié) : quand une seule des deux est posée, la réponse de l'autre ne sert pas de réponse en trop. */
  const PAIRS = {
    tC: [['Couche luminale de la trompe utérine', 'Paroi des fosses nasales']],
    tA2: [['Activation par la PTH', 'Activation par la calcitonine'], ['Synthèse de POMC', "Synthèse d'alpha-MSH"]],
    tcP2: [['Inflammation aiguë', 'Phlébite'], ['Cryptorchidie', 'Azoospermie provisoire'], ['Œdème', 'Inflammation aiguë'],
      ['Splénomégalie', 'Malaria'], ['Splénomégalie', 'Sphérocytose']],
    tMixP: [['Carie dentaire', 'Carie du collet']],
    tgP30: [["Cellules muqueuses de surface de l'estomac", 'Glandes de Brünner']],
    tgB: [['Palais dur', 'Gencive']]
  };
  function pairAvoid(t, rows) {
    const posed = new Set(rows.map(r => r.l)), out = [];
    (t.pairs || PAIRS[t.id] || []).forEach(pr => pr.forEach((a, i) => {
      const b = pr[1 - i];
      if (posed.has(a) && !posed.has(b)) { const rb = t.rows.find(r => r.l === b); if (rb) out.push(rb.r); }
    }));
    return out;
  }
  function tableChoices(t, rows) {
    const pa = new Set(pairAvoid(t, rows));
    const own = [...new Set(t.rows.filter(r => rows.includes(r) || !pa.has(r.r)).map(r => r.r))];
    if (own.length >= 20) return shuffle(own);
    const chs = new Set(rows.map(r => r.ch)), avoid = new Set(t.avoid || []);
    const extra = HISTO.tables.filter(o => o !== t && o.cat === t.cat && o.origin === t.origin && o.rows.every(r => !chs.has(r.ch)))
      .flatMap(o => o.rows.map(r => r.r)).filter(r => !own.includes(r) && !avoid.has(r));
    return shuffle([...own, ...shuffle([...new Set(extra)]).slice(0, 20 - own.length)]);
  }

  /* Construit un tableau à relier. mode 'training' : vérification immédiate ; 'exam' : réponses conservées dans store. */
  function matchTable(host, t, rows, opts) {
    const order = opts.order || shuffle(rows.map((_, i) => i));
    const choices = opts.choices || shuffle([...new Set(rows.map(r => r.r))]);
    const store = opts.store || {};
    host.innerHTML = `<table class="match"><tbody>${order.map((ri, k) => {
      const r = rows[ri];
      return `<tr data-ri="${ri}"${opts.neutral ? '' : chStyle(r.ch)}><td class="numcell"${opts.neutral ? '' : ` title="${esc(chLabel(r.ch))}"`}><span class="num">${k + 1}</span></td><td class="left">${esc(r.l)}</td>
        <td><select ${opts.locked ? 'disabled' : ''}><option value="">Choisir…</option>${choices.map(c => `<option${store[ri] === c ? ' selected' : ''}>${esc(c)}</option>`).join('')}</select><span class="fixbox"></span></td>
        <td class="mark"></td></tr>`;
    }).join('')}</tbody></table>`;
    const refreshUsed = () => {
      const used = new Set(Object.values(store).filter(Boolean));
      $$('select', host).forEach(s => [...s.options].forEach(o => { if (o.value) o.textContent = (used.has(o.value) && s.value !== o.value ? '· ' : '') + o.value; }));
    };
    $$('tr', host).forEach(tr => {
      const sel = $('select', tr);
      sel.onchange = () => { store[tr.dataset.ri] = sel.value; refreshUsed(); if (opts.onChange) opts.onChange(store); };
    });
    refreshUsed();
    return {
      order, choices, store,
      correct() {
        let ok = 0;
        $$('tr', host).forEach(tr => {
          const r = rows[tr.dataset.ri], v = store[tr.dataset.ri] || '';
          const good = v === r.r;
          if (good) ok++;
          tr.classList.toggle('ok', good); tr.classList.toggle('ko', !good);
          $('select', tr).disabled = true;
          $('.mark', tr).innerHTML = good ? '<i class="fa-solid fa-check"></i>' : '<i class="fa-solid fa-xmark"></i>';
          $('.fixbox', tr).innerHTML = (good ? '' : `<span class="fix"><i class="fa-solid fa-arrow-right"></i> ${esc(r.r)}</span>`) + (r.note ? `<span class="rownote">${esc(r.note)}</span>` : '');
          aiDeepen($('.fixbox', tr), r, { given: v, compact: true });
        });
        return ok;
      }
    };
  }

  function startTableExercise(t, rows) {
    go('runner');
    const host = $('#runner'), choices = tableChoices(t, rows);
    host.innerHTML = `
      <div class="runner-top"><button class="btn-link" data-go="training"><i class="fa-solid fa-arrow-left"></i> Retour</button><span class="runner-count">${plural(rows.length, 'ligne')}</span></div>
      <div class="card q-card${TR.ch !== 'all' ? ' chband' : ''}"${TR.ch !== 'all' ? chStyle(TR.ch) : ''}>
        <div class="q-tags"><span class="tag">${esc(CAT[t.cat].label)}</span>${TR.ch !== 'all' ? `<span class="tag tag-module"${chStyle(TR.ch)}>${esc(chLabel(TR.ch))}</span>` : ''}</div>
        <div class="q-type">${esc(t.title)}</div>
        <div class="q-text">Reliez chaque élément de la colonne « ${esc(t.left)} » à l'élément correspondant de la colonne « ${esc(t.right)} ».</div>
        <p class="small muted" style="margin:8px 0 0">Un point précède les choix déjà utilisés ailleurs dans le tableau.${choices.length > rows.length ? ` Comme à l'examen, les menus proposent plus de réponses que de lignes : ${rows.length} lignes posées, ${choices.length} réponses possibles.` : ''}</p>
        <div id="mt"></div>
        <div id="mt-result"></div>
        <div class="runner-nav"><span class="small muted">Source : ${esc(t.src)}</span><span id="mt-actions"><button class="btn" id="mt-check">Vérifier</button></span></div>
      </div>`;
    const mt = matchTable($('#mt'), t, rows, { mode: 'training', choices });
    $('#mt-check').onclick = async () => {
      const filled = Object.values(mt.store).filter(Boolean).length;
      if (filled < rows.length && !(await modal('Vérifier maintenant ?', `${rows.length - filled} ligne(s) sans réponse seront comptées comme fausses.`, [{ label: 'Continuer', cls: 'btn-ghost', value: false }, { label: 'Vérifier', value: true }]))) return;
      const ok = mt.correct();
      rows.forEach((r, i) => record(r, mt.store[i] === r.r, { silent: true }));
      checkBadges();
      pushHistory('table', `Tableau · ${t.title}${TR.chs.length ? ' · ' + selLabel() : ''}`, `${ok} / ${rows.length}`);
      $('#mt-result').innerHTML = `<div class="feedback${ok === rows.length ? '' : ' ko'}"><div class="feedback-head"><span class="verdict ${ok === rows.length ? 'ok' : 'ko'}">${ok} / ${rows.length} associations justes</span></div>
        <div class="feedback-body">Les erreurs rejoignent votre liste de suivi ; elles en sortent après deux réussites.</div></div>`;
      $('#mt-actions').innerHTML = `<button class="btn btn-ghost" id="mt-again">Recommencer</button> <button class="btn" data-go="training">Autre exercice</button>`;
      $('#mt-again').onclick = () => startTableExercise(t, rows);
    };
  }

  /* ============================================================ SESSION */
  let SES = null;
  function startSession(cfg) {
    SES = Object.assign({ index: 0, results: [], streak: 0 }, cfg);
    go('runner');
  }

  function renderRunner() {
    if (!SES) { return; }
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
      if (SES.results.length && !['sudden', 'clock', 'words'].includes(SES.mode)) {
        const v = await modal('Quitter la session ?', 'Les réponses déjà données sont enregistrées.', [{ label: 'Continuer', cls: 'btn-ghost', value: false }, { label: 'Quitter', value: true }]);
        if (!v) return;
      }
      finishSession(true);
    };
    const card = $('#rn-card');
    if (q.ch) { card.classList.add('chband'); card.style.setProperty('--ch0', chColor(q.ch)); applyTheme(q.ch); }
    const ctx = {
      done: (ok, as) => {
        SES.results.push({ q, ok, as: as || q.kind });
        if (SES.mode === 'sudden' && ok) SES.streak++;
        record(q, ok, { as });
      },
      next: () => { SES.index++; renderRunner(); },
      last: () => SES.index + 1 >= SES.items.length,
      mode: SES.mode,
      timer: secs => startItemTimer(secs)
    };
    const how = q.kind === 'def' ? (SES.render || 'mystery') : q.kind;
    if (how === 'qcm') renderQCM(card, q, ctx);
    else if (how === 'vf') renderVF(card, q, ctx);
    else if (how === 'row') renderRow(card, q, ctx);
    else if (how === 'mystery') renderMystery(card, q, ctx);
    else if (how === 'flash') renderFlash(card, q, ctx);
    else if (how === 'write') renderWrite(card, q, ctx);
  }

  let itemTimer = null;
  function startItemTimer(secs, onEnd) {
    clearInterval(itemTimer);
    let left = secs; const el = $('#rn-timer');
    const tick = () => { if (el) { el.textContent = left + ' s'; el.classList.toggle('danger', left <= 5); } };
    tick();
    itemTimer = setInterval(() => { left--; tick(); if (left <= 0) { clearInterval(itemTimer); onEnd(); } }, 1000);
    cleanup = () => clearInterval(itemTimer);
  }
  const stopItemTimer = () => clearInterval(itemTimer);

  function tags(item, extra) {
    const t = [];
    if (item.ch) t.push(`<span class="tag tag-module"${chStyle(item.ch)}>${esc(chLabel(item.ch))}</span>`);
    if (item.origin === 'annale') t.push(`<span class="tag tag-annale">Annale${item.annale ? ' · ' + esc(item.annale) : ''}</span>`);
    else if (item.origin === 'gen') t.push(`<span class="tag tag-gen">Généré depuis le cours</span>`);
    else if (item.origin === 'banque') t.push(`<span class="tag">Banque de QCM</span>`);
    if (item.lvl === 'expert') t.push(`<span class="tag tag-expert"><i class="fa-solid fa-mountain"></i> Niveau expert</span>`);
    if (item.ansSrc === 'cours') t.push(`<span class="tag tag-course">Réponse d'après le cours</span>`);
    if (ficheOf(item)) t.push(`<span class="tag tag-inc"><i class="fa-solid fa-star"></i> Incontournable</span>`);
    if (extra) t.push(extra);
    return `<div class="q-tags">${t.join('')}</div>`;
  }
  function sourceHtml(item) {
    const p = [];
    if (item.ansSrc) p.push(`<b>Réponse</b> : ${esc(ANS_SRC[item.ansSrc])}`);
    if (item.src) p.push(`<b>Source</b> : ${esc(item.src)}`);
    return p.length ? `<div class="source">${p.join('<br>')}</div>` : '';
  }
  function nextBtn(host, ctx, ok, onGo) {
    const stop = ctx.mode === 'sudden' && !ok;
    host.innerHTML = `<button class="btn" id="rn-go">${stop ? 'Voir le résultat' : ctx.last() ? 'Terminer' : 'Suivante'} <i class="fa-solid fa-arrow-right"></i></button>`;
    const b = $('#rn-go', host);
    b.onclick = () => { if (onGo) onGo(); stop ? finishSession() : ctx.next(); };
    b.focus();
  }

  /* ---------------------------------------------------------------- QCM */
  function renderQCM(card, q, ctx) {
    const order = shuffle(q.opts.map((_, i) => i));
    card.innerHTML = `${tags(q)}<div class="q-type">QCM · une seule bonne réponse</div>
      <div class="q-text">${esc(q.q)}</div>
      <div class="opts-list">${order.map((oi, k) => `<button class="opt-btn" data-oi="${oi}"><span class="letter">${LETTERS[k]}</span><span>${esc(q.opts[oi])}</span></button>`).join('')}</div>
      <div id="q-fb"></div>
      <div class="runner-nav"><span></span><span id="q-next"></span></div>`;
    let answered = false;
    const answer = oi => {
      if (answered) return; answered = true; stopItemTimer();
      const ok = oi === q.a;
      $$('.opt-btn', card).forEach(b => {
        b.disabled = true;
        const v = +b.dataset.oi;
        if (v === q.a) b.classList.add('correct'); else if (v === oi) b.classList.add('wrong');
      });
      ctx.done(ok);
      const correctTxt = `${LETTERS[order.indexOf(q.a)]}. ${q.opts[q.a]}`;
      $('#q-fb', card).innerHTML = `
        <div class="feedback${ok ? '' : ' ko'}">
          <div class="feedback-head"><span class="verdict ${ok ? 'ok' : 'ko'}">${oi === null ? 'Temps écoulé' : ok ? 'Bonne réponse' : 'Réponse inexacte'}</span>${ok ? '' : `<span class="answer-pill">${esc(correctTxt)}</span>`}</div>
          ${q.exp ? `<div class="feedback-body">${q.exp}</div>` : ''}
          ${q.note ? `<div class="note-box">${esc(q.note)}</div>` : ''}
          <div id="q-ai"></div>
          ${sourceHtml(q)}
        </div>`;
      ficheButton($('#q-fb .feedback', card), q);
      aiDeepen($('#q-ai', card), q, { order, chosen: oi });
      nextBtn($('#q-next', card), ctx, ok);
    };
    $$('.opt-btn', card).forEach(b => b.onclick = () => answer(+b.dataset.oi));
    if (ctx.mode === 'clock') startItemTimer(20, () => answer(null));
  }

  /* ---------------------------------------------------------------- V/F */
  function renderVF(card, q, ctx) {
    card.innerHTML = `${tags(q)}<div class="q-type">Vrai ou faux</div>
      <div class="q-text">${esc(q.s)}</div>
      <div class="vf-actions"><button class="vf-btn" data-a="1">Vrai</button><button class="vf-btn" data-a="0">Faux</button></div>
      <div id="vf-fb"></div><div class="runner-nav"><span></span><span id="vf-next"></span></div>`;
    let answered = false;
    $$('.vf-btn', card).forEach(b => b.onclick = () => {
      if (answered) return; answered = true;
      const val = b.dataset.a === '1', ok = val === q.a;
      $$('.vf-btn', card).forEach(x => { x.disabled = true; const bv = x.dataset.a === '1'; if (bv === q.a) x.classList.add('correct'); else if (bv === val) x.classList.add('wrong'); });
      ctx.done(ok);
      $('#vf-fb', card).innerHTML = `<div class="feedback${ok ? '' : ' ko'}"><div class="feedback-head"><span class="verdict ${ok ? 'ok' : 'ko'}">${ok ? 'Bonne réponse' : 'Réponse inexacte'}</span><span class="answer-pill">${q.a ? 'VRAI' : 'FAUX'}</span></div>
        ${q.exp ? `<div class="feedback-body">${q.exp}</div>` : ''}<div id="vf-ai"></div>${sourceHtml(q)}</div>`;
      ficheButton($('#vf-fb .feedback', card), q);
      aiDeepen($('#vf-ai', card), q, { given: val });
      nextBtn($('#vf-next', card), ctx, ok);
    });
  }

  /* ----------------------------------------- ligne de tableau (en QCM) */
  function renderRow(card, r, ctx) {
    const t = HISTO.table(r.table);
    const others = shuffle([...new Set(t.rows.map(x => x.r).filter(x => x !== r.r))]).slice(0, 4);
    const opts = shuffle([r.r, ...others]);
    card.innerHTML = `${tags(r, `<span class="tag">${esc(t.title)}</span>`)}<div class="q-type">Ligne de tableau · ${esc(t.left)} → ${esc(t.right)}</div>
      <div class="q-text">${esc(r.l)}</div>
      <div class="opts-list">${opts.map((o, k) => `<button class="opt-btn" data-k="${k}"><span class="letter">${LETTERS[k]}</span><span>${esc(o)}</span></button>`).join('')}</div>
      <div id="r-fb"></div><div class="runner-nav"><span></span><span id="r-next"></span></div>`;
    let answered = false;
    $$('.opt-btn', card).forEach(b => b.onclick = () => {
      if (answered) return; answered = true;
      const ok = opts[+b.dataset.k] === r.r;
      $$('.opt-btn', card).forEach(x => { x.disabled = true; if (opts[+x.dataset.k] === r.r) x.classList.add('correct'); else if (x === b) x.classList.add('wrong'); });
      ctx.done(ok);
      $('#r-fb', card).innerHTML = `<div class="feedback${ok ? '' : ' ko'}"><div class="feedback-head"><span class="verdict ${ok ? 'ok' : 'ko'}">${ok ? 'Bonne association' : 'Association inexacte'}</span></div>
        ${r.note ? `<div class="note-box">${esc(r.note)}</div>` : ''}<div id="r-ai"></div><div class="source"><b>Source</b> : ${esc(t.src)}</div></div>`;
      aiDeepen($('#r-ai', card), r, { given: opts[+b.dataset.k] });
      nextBtn($('#r-next', card), ctx, ok);
    });
  }

  /* --------------------------------------------------- mots mystères */
  function renderMystery(card, d, ctx) {
    card.innerHTML = `${tags(d, `<span class="tag">${DEF_CAT[d.cat]}</span>`)}<div class="q-type">Mot mystère · trouvez le terme exact</div>
      <div class="mystery">${esc(d.d)}</div>
      <input class="input word-input" id="w-in" placeholder="Votre réponse…" autocomplete="off" spellcheck="false">
      <div id="w-fb"></div><div class="runner-nav"><span class="small muted">Entrée pour valider</span><span id="w-next"><button class="btn" id="w-ok">Valider</button></span></div>`;
    const inp = $('#w-in', card); inp.focus();
    let done = false, verdict = false;
    const finish = given => {
      if (done) return; done = true; stopItemTimer();
      inp.readOnly = true;
      verdict = wordMatch(d, given);
      const draw = () => {
        $('#w-fb', card).innerHTML = `<div class="feedback${verdict ? '' : ' ko'}"><div class="feedback-head"><span class="verdict ${verdict ? 'ok' : 'ko'}">${given === null ? 'Temps écoulé' : verdict ? 'Trouvé' : 'Ce n\'est pas le terme attendu'}</span><span class="answer-pill">${esc(d.w)}</span></div>
          ${(d.alt || []).length ? `<div class="feedback-body small">Variantes admises : ${esc(d.alt.join(', '))}</div>` : ''}
          <div id="w-ai"></div><div id="w-more"></div>${sourceHtml(d)}</div>`;
        if (ctx.mode !== 'words') aiDeepen($('#w-more', card), d, { given });
        if (!verdict && given && ctx.mode !== 'words') {
          $('#w-ai', card).innerHTML = `<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">
            ${Gemini.available() ? '<button class="btn btn-ghost btn-sm" id="w-gem"><i class="fa-solid fa-wand-magic-sparkles"></i> Faire juger par Gemini</button>' : ''}
            <button class="btn btn-ghost btn-sm" id="w-force">C'était un synonyme exact : compter juste</button></div>`;
          $('#w-force', card).onclick = () => { verdict = true; draw(); };
          const g = $('#w-gem', card);
          if (g) g.onclick = async () => {
            g.disabled = true; g.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Analyse…';
            try {
              const [r] = await Gemini.judgeWords([{ def: d.d, expected: d.w, alt: d.alt, given }]);
              if (r.ok) verdict = true;
              draw();
              $('#w-ai', card).insertAdjacentHTML('beforeend', `<div class="ai-box">${r.ok ? 'Accepté' : 'Refusé'} par Gemini. ${esc(r.comment)}</div>`);
            } catch (e) { $('#w-ai', card).innerHTML = `<div class="ai-box" style="border-color:var(--ko);color:var(--ko)">${esc(e.message)}</div>`; }
          };
        }
      };
      draw();
      nextBtn($('#w-next', card), ctx, verdict, () => ctx.done(verdict, 'word'));
      if (ctx.mode === 'words' || ctx.mode === 'sudden') { ctx.done(verdict, 'word'); $('#rn-go').onclick = () => (ctx.mode === 'sudden' && !verdict) ? finishSession() : ctx.next(); }
    };
    $('#w-ok', card).onclick = () => finish(inp.value);
    inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); if (!done) finish(inp.value); else $('#rn-go').click(); } };
    if (ctx.mode === 'words') startItemTimer(30, () => finish(inp.value || null));
  }

  /* ------------------------------------------------- lecture des définitions */
  function renderFlash(card, d, ctx) {
    card.classList.add('flash');
    card.innerHTML = `<div class="cat">${DEF_CAT[d.cat]} · ${esc(chLabel(d.ch))}</div><div class="word">${esc(d.w)}</div>
      <div class="def" id="f-def" hidden>${esc(d.d)}<div class="source" style="text-align:left">${esc(d.src)}</div></div>
      <div style="display:flex;gap:10px;margin-top:28px;flex-wrap:wrap;justify-content:center" id="f-act"><button class="btn" id="f-show">Afficher la définition</button></div>`;
    $('#f-show', card).onclick = () => {
      $('#f-def', card).hidden = false;
      aiDeepen($('#f-def', card), d, {});
      $('#f-act', card).innerHTML = `<button class="btn btn-ghost" data-k="0">À revoir</button><button class="btn" data-k="1">Je la savais</button>`;
      $$('#f-act [data-k]', card).forEach(b => b.onclick = () => { card.classList.remove('flash'); ctx.done(b.dataset.k === '1', 'flash'); ctx.next(); });
    };
  }

  /* --------------------------------------------- rédiger une définition */
  function renderWrite(card, d, ctx) {
    card.innerHTML = `${tags(d, `<span class="tag">${DEF_CAT[d.cat]}</span>`)}<div class="q-type">Définir en une à deux phrases</div>
      <div class="q-text" style="font-size:1.6rem">${esc(d.w)}</div>
      <textarea class="textarea" id="wr-in" style="margin-top:20px;min-height:120px" placeholder="Votre définition…"></textarea>
      <div id="wr-fb"></div><div class="runner-nav"><span></span><span id="wr-act"><button class="btn" id="wr-go">${Gemini.available() ? 'Corriger avec Gemini' : 'Voir la définition de référence'}</button></span></div>`;
    $('#wr-go', card).onclick = async () => {
      const txt = $('#wr-in', card).value.trim();
      const b = $('#wr-go', card);
      let ai = '';
      if (Gemini.available() && txt) {
        b.disabled = true; b.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Correction…';
        try {
          const r = await Gemini.gradeDefinition({ word: d.w, reference: d.d, answer: txt });
          ai = `<div class="ai-box"><b>Gemini : ${r.score >= 0.75 ? 'définition satisfaisante' : r.score >= 0.4 ? 'définition incomplète' : 'définition insuffisante'} (${Math.round(r.score * 100)} %).</b> ${esc(r.comment)}</div>`;
        } catch (e) { ai = `<div class="ai-box" style="border-color:var(--ko);color:var(--ko)">${esc(e.message)}</div>`; }
      }
      $('#wr-in', card).readOnly = true;
      $('#wr-fb', card).innerHTML = `<div class="feedback neutral"><div class="feedback-head"><span class="verdict" style="color:var(--navy)">Définition de référence</span></div>
        <div class="feedback-body">${esc(d.d)}</div>${ai}<div id="wr-more"></div>${sourceHtml(d)}</div>`;
      aiDeepen($('#wr-more', card), d, { mode: 'write', given: txt });
      $('#wr-act', card).innerHTML = `<button class="btn btn-ghost" data-k="0">À revoir</button> <button class="btn" data-k="1">Ma définition était juste</button>`;
      $$('#wr-act [data-k]', card).forEach(x => x.onclick = () => { ctx.done(x.dataset.k === '1', 'write'); ctx.next(); });
    };
  }

  /* -------------------------------------------------------- fin de session */
  function finishSession(aborted) {
    stopItemTimer();
    if (!SES) return go('home');
    const res = SES.results;
    const ok = res.filter(r => r.ok).length;
    const recMode = { sudden: 'sudden', clock: 'clock', words: 'words' }[SES.mode];
    if (recMode) {
      const val = recMode === 'sudden' ? SES.streak : ok;
      const best = val > S.records[recMode];
      if (best) S.records[recMode] = val;
      const lbl = { sudden: 'Mort subite', clock: 'Contre la montre', words: 'Mots mystères éclair' }[recMode];
      pushHistory(recMode, 'Compétition · ' + lbl, recMode === 'sudden' ? `Série de ${val}` : `${val} / ${SES.items.length}`);
      checkBadges();
      showResult(lbl, `<div class="result-note">${val}${recMode === 'sudden' ? '' : `<small> / ${SES.items.length}</small>`}</div><p class="muted">${best ? 'Nouveau record personnel.' : 'Record actuel : ' + S.records[recMode]}</p>`);
      return;
    }
    if (!res.length) { SES = null; return go(aborted ? 'training' : 'home'); }
    const pct = Math.round(100 * ok / res.length);
    pushHistory(SES.mode, SES.label, `${pct} % · ${res.length} q.`);
    showResult(SES.label, `<div class="result-note">${pct}<small> %</small></div><p class="muted">${ok} réussite${ok > 1 ? 's' : ''} sur ${res.length}</p>`);
  }

  function showResult(title, html) {
    const mode = SES ? SES.mode : 'training';
    SES = null;
    $('#runner').innerHTML = `
      <div class="card result-hero">
        <p class="eyebrow">Résultat</p><h2 style="margin-bottom:24px">${esc(title)}</h2>
        ${html}
        <div style="display:flex;gap:10px;justify-content:center;margin-top:32px;flex-wrap:wrap">
          <button class="btn" data-go="${['sudden', 'clock', 'words'].includes(mode) ? 'competition' : mode === 'errors' ? 'errors' : mode === 'review' ? 'home' : 'training'}">${mode === 'review' ? "Retour à l'accueil" : 'Nouvelle session'}</button>
          <button class="btn btn-ghost" data-go="errors">Voir mes erreurs</button>
          <button class="btn btn-ghost" data-go="home">Accueil</button>
        </div>
      </div>`;
  }

  /* ========================================================= COMPÉTITION */
  function renderCompetition() {
    ['sudden', 'clock', 'words'].forEach(k => $('#rec-' + k).textContent = S.records[k]);
    $$('[data-comp]').forEach(c => c.onclick = () => {
      const k = c.dataset.comp;
      if (k === 'sudden') startSession({ mode: 'sudden', items: shuffle(HISTO.qcm), label: 'Mort subite' });
      else if (k === 'clock') startSession({ mode: 'clock', items: shuffle(HISTO.qcm).slice(0, 30), label: 'Contre la montre' });
      else startSession({ mode: 'words', render: 'mystery', items: uniqueWords(shuffle(HISTO.defs)).slice(0, 20), label: 'Mots mystères éclair' });
    });
  }
  function uniqueWords(list) {
    const seen = new Set();
    return list.filter(d => { const k = norm(d.w); if (seen.has(k)) return false; seen.add(k); return true; });
  }

  /* ============================================================ ERREURS */
  function errorText(x) {
    if (x.kind === 'qcm') return esc(x.q);
    if (x.kind === 'vf') return esc(x.s);
    if (x.kind === 'def') return `${esc(x.w)} <span class="muted">· ${esc(x.d)}</span>`;
    if (x.kind === 'row') return `${esc(x.l)} <span class="muted">→ ${esc(x.r)}</span>`;
    return '';
  }
  const KIND_LBL = { qcm: 'QCM', vf: 'Vrai / Faux', def: 'Définition', row: 'Tableau' };
  function renderErrors() {
    const list = Object.keys(S.errors).map(id => ({ x: HISTO.byId(id), e: S.errors[id] })).filter(o => notVF(o.x)).sort((a, b) => b.e.miss - a.e.miss);
    $('#err-list').innerHTML = list.length ? list.map(({ x, e }) => `
      <div class="list-row"><span class="count-badge">${e.miss}×</span>
        <div class="grow"><div class="small muted"><i class="dot-ch"${chStyle(x.ch)}></i> ${esc(chLabel(x.ch))} · ${KIND_LBL[x.kind]}${e.streak ? ' · 1 réussite sur 2' : ''}</div><div>${errorText(x)}</div></div></div>`).join('')
      : `<div class="empty">Aucune erreur enregistrée.</div>`;
    $('#err-start').disabled = !list.length;
    $('#err-start').onclick = () => startSession({ mode: 'errors', render: 'mystery', items: shuffle(list.map(o => o.x)), label: 'Révision des erreurs' });
    $('#err-clear').onclick = async () => {
      if (!list.length) return;
      if (await modal('Vider la liste ?', 'Toutes les erreurs suivies seront retirées.', [{ label: 'Annuler', cls: 'btn-ghost', value: false }, { label: 'Vider', value: true }])) { S.errors = {}; save(); renderErrors(); }
    };
  }

  /* ============================================================= FICHES */
  // PDF de la fiche complète (généré par outils_dev/generer_pdf_fiches.ps1 dans docs/fiches).
  function fichePdf(f) {
    const c = HISTO.chapter(f.ch), pdf = `docs/fiches/Fiche_ch${String(c.cours).padStart(2, '0')}_${c.id}.pdf`;
    return `<div class="fiche-pdf"><a class="btn btn-sm" href="${pdf}" target="_blank" rel="noopener"><i class="fa-solid fa-file-pdf"></i> Ouvrir en PDF</a>
      <a class="btn btn-ghost btn-sm" href="${pdf}" download="HISTO_chapitre_${c.cours}_${c.id}.pdf"><i class="fa-solid fa-download"></i> Télécharger le PDF</a></div>`;
  }
  const FI = { mode: null }; // 'inc' (incontournables), 'trans' (transversales) ou null (filtre par chapitre)
  function renderFiches() {
    const chs = HISTO.chapters.filter(c => HISTO.fiches.some(f => f.ch === c.id));
    const mode = FI.mode, on = c => (mode ? c === mode : (c === TR.ch)) ? ' on' : '';
    $('#fi-chapters').innerHTML = [`<span class="chip${on('inc')}" data-c="inc"><i class="fa-solid fa-star" style="color:var(--gold)"></i> Incontournables</span>`,
      `<span class="chip${on('trans')}" data-c="trans"><i class="fa-solid fa-diagram-project"></i> Transversales</span>`,
      `<span class="chip${on('all')}" data-c="all">Toutes les fiches</span>`]
      .concat(chs.map(c => `<span class="chip ch${on(c.id)}" data-c="${c.id}"${chStyle(c.id)}><span class="dot"></span>${c.cours}. ${esc(c.label)}</span>`)).join('');
    $$('#fi-chapters .chip').forEach(c => c.onclick = () => {
      const v = c.dataset.c;
      FI.mode = v === 'inc' || v === 'trans' ? v : null;
      if (!FI.mode) TR.ch = v;
      renderFiches();
    });
    applyTheme(mode ? null : TR.ch);
    // Ordre : fiche complète du chapitre, incontournables (par fréquence décroissante), transversales, puis fiches de chapitre.
    let list = mode === 'inc' ? HISTO.fiches.filter(f => f.inc) : mode === 'trans' ? HISTO.fiches.filter(f => f.trans) : byCh(HISTO.fiches, TR.ch);
    const rank = f => f.complete ? -1 : f.inc ? 0 : f.trans ? 1 : 2;
    list = [...list].sort((a, b) => rank(a) - rank(b) || (b.freq || 0) - (a.freq || 0));
    $('#fi-content').innerHTML = list.length ? list.map(f => `<div class="card fiche q-card chband${f.complete ? ' fiche-complete' : ''}"${f.ch ? chStyle(f.ch) : ' style="--ch:var(--accent)"'}>
        <div class="q-tags">${f.ch ? `<span class="tag tag-module"${chStyle(f.ch)}>${esc(chLabel(f.ch))}</span>` : '<span class="tag tag-module">Transversale</span>'}${f.inc ?`<span class="tag tag-annale"><i class="fa-solid fa-star"></i> ${f.freq ? 'Tombé ' + f.freq + ' fois aux annales' : 'Incontournable'}</span>` : ''}</div>
        <h3>${esc(f.title)}</h3>${f.complete ? fichePdf(f) : ''}${f.refs ? `<p class="small muted" style="margin:-4px 0 10px">Annales : ${esc(f.refs)}</p>` : ''}${f.html}<div class="source">Source : ${esc(f.src)}</div></div>`).join('')
      : '<div class="empty">Aucune fiche pour ce chapitre.</div>';
  }

  /* ========================================================= COLLECTION */
  function renderCollection() {
    $('#badges').innerHTML = BADGES.map(b => {
      const t = S.badges[b.id] || 0, next = t < 5 ? b.tiers[t] : null, v = b.val();
      return `<div class="card badge-card t${t}">
        <div class="badge-ring"><i class="fa-solid ${b.icon}"></i></div>
        <div class="badge-tier">${t ? TIERS[t - 1] : 'Non obtenue'}</div>
        <div class="badge-name">${esc(b.name)}</div><div class="badge-desc">${esc(b.desc)}</div>
        <div class="bar" style="margin-top:14px"><span style="width:${next ? Math.min(100, 100 * v / next) : 100}%"></span></div>
        <div class="small muted" style="margin-top:6px">${next ? `${typeof v === 'number' ? fmt(v) : v} / ${next}` : 'Rang maximal'}</div>
      </div>`;
    }).join('');
  }

  /* ============================================================ RÉGLAGES */
  function renderSettings() {
    $('#set-key').value = S.settings.geminiKey || '';
    $('#set-model').value = S.settings.geminiModel || '';
    $('#set-model').placeholder = Gemini.DEFAULT_MODEL;
    const msg = (t, ok) => { $('#set-msg').textContent = t; $('#set-msg').style.color = ok ? 'var(--ok)' : 'var(--ko)'; };
    const store = () => { S.settings.geminiKey = $('#set-key').value.trim(); S.settings.geminiModel = $('#set-model').value.trim(); save(); };
    $('#set-save').onclick = () => { store(); msg(S.settings.geminiKey ? 'Clé enregistrée dans ce navigateur.' : 'Réglages enregistrés (aucune clé).', true); };
    $('#set-test').onclick = async () => {
      store(); msg('Test en cours…', true);
      try {
        const r = await Gemini.test();
        msg(r.ok ? `Connexion réussie (modèle ${r.model}) : les aides Gemini sont actives.` : 'Gemini a répondu, mais de façon inattendue. Réessayez.', r.ok);
      } catch (e) { msg(e.message, false); }
    };
    $('#set-forget').onclick = () => { $('#set-key').value = ''; store(); msg('Clé effacée de ce navigateur.', true); };
    $('#set-export').onclick = () => {
      const blob = new Blob([JSON.stringify(Object.assign({}, S, { settings: Object.assign({}, S.settings, { geminiKey: '' }) }), null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'histo-progression.json'; a.click();
    };
    $('#set-import').onclick = () => $('#set-import-file').click();
    $('#set-import-file').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => { try { const d = JSON.parse(r.result); const key = S.settings.geminiKey; S = Object.assign(defaults(), d); S.settings = Object.assign(defaults().settings, d.settings || {}, { geminiKey: key }); S.stats = Object.assign(defaults().stats, d.stats || {}); S.records = Object.assign(defaults().records, d.records || {}); save(); msg('Progression importée.', true); } catch (err) { msg('Fichier invalide.', false); } };
      r.readAsText(f);
    };
    $('#set-reset').onclick = async () => {
      if (await modal('Réinitialiser la progression ?', 'XP, statistiques, badges, historique et erreurs seront effacés. La clé Gemini est conservée.', [{ label: 'Annuler', cls: 'btn-ghost', value: false }, { label: 'Réinitialiser', value: true }])) {
        const st = S.settings; S = defaults(); S.settings = st; save(); msg('Progression réinitialisée.', true);
      }
    };
    const cnt = o => HISTO.qcm.filter(q => q.origin === o).length;
    $('#set-content').innerHTML = `
      <div class="summary-row"><span>QCM de la banque (corrigé du document)</span><b>${cnt('banque')}</b></div>
      <div class="summary-row"><span>QCM d'annales</span><b>${cnt('annale')}</b></div>
      <div class="summary-row"><span>QCM générés depuis les cours</span><b>${cnt('gen')}</b></div>
      <div class="summary-row"><span>QCM de niveau expert</span><b>${HISTO.qcm.filter(x => x.lvl === 'expert').length}</b></div>
      <div class="summary-row"><span>Tableaux (lignes)</span><b>${HISTO.tables.length} (${HISTO.rows().length})</b></div>
      <div class="summary-row"><span>Définitions</span><b>${HISTO.defs.length}</b></div>`;
  }

  /* ============================================================== EXAMEN */
  const EX = { timerMode: 'up', duration: 120, words: 'free', link: 'draw' };
  // Composition de l'examen : QCM, tableaux à relier et définitions (pas de Vrai / Faux à l'examen).
  // Tableaux à relier : 10 lignes par tableau (format annoncé pour l'examen 2027).
  const COUNTS = { qcm: 60, words: 20, define: 5, rows: 10, extra: 5 };
  const WEIGHTS = { qcm: 8, tables: 6, words: 4, define: 2 };
  // Pas de définition à rédiger à l'examen (seulement retrouver le mot) : la partie « define » reste vide dans la simulation.
  const SECTIONS = [['qcm', 'QCM de synthèse'], ['tables', 'Tableaux à relier'], ['words', 'Mots mystères']];
  // Termes à définir (format « Définir en une à deux phrases », Goat p. 60) : définitions assez riches, mots absents des mots mystères.
  function pickDefine(n, exclude) {
    const ex = new Set(exclude.map(d => norm(d.w)));
    const pool = uniqueWords(HISTO.defs).filter(d => d.d.length >= 70 && d.cat !== 'hormone' && !ex.has(norm(d.w)));
    return pickBalanced(pool, n);
  }
  let EXAM = null;
  const hms = s => [Math.floor(s / 3600), Math.floor(s % 3600 / 60), s % 60].map((x, i) => i ? String(x).padStart(2, '0') : x).join(':');

  function pickBalanced(arr, n) {
    const groups = {}; shuffle(arr).forEach(q => (groups[q.ch] = groups[q.ch] || []).push(q));
    const keys = shuffle(Object.keys(groups)); const out = [];
    while (out.length < n && keys.some(k => groups[k].length)) keys.forEach(k => { if (out.length < n && groups[k].length) out.push(groups[k].shift()); });
    return out;
  }
  // Ce que les tableaux de l'épreuve laissent voir : le texte des lignes posées et toutes les réponses des menus.
  function tableTerms(tables) {
    const out = new Set();
    tables.forEach(x => { x.rows.forEach(r => out.add(norm(r.l))); x.choices.forEach(c => out.add(norm(c))); });
    return [...out].filter(Boolean);
  }
  /* Un mot mystère est écarté s'il apparaît dans un tableau (ligne ou menu), ou si sa définition cite un terme des tableaux :
     sinon l'une des deux parties souffle la réponse de l'autre. */
  function revealsTable(d, terms) {
    const inside = (hay, n) => !!n && (' ' + hay + ' ').includes(' ' + n + ' ');
    const vs = variants(d), txt = norm(d.d);
    return terms.some(c => vs.some(v => inside(c, v) || (c.length >= 4 && inside(v, c))) || (c.length >= 5 && inside(txt, c)));
  }
  /* Niveau de la simulation : on sert d'abord ce qui n'est pas acquis. 0 = erreur en cours ou déjà ratée, 1 = jamais vue,
     2 = toujours réussie (maîtrisée) ; les questions maîtrisées ne servent qu'à compléter. */
  function tier(x) {
    if (S.errors[x.id]) return 0;
    const s = S.seen[x.id];
    return !s ? 1 : s.ok < s.n ? 0 : 2;
  }
  const byTier = arr => shuffle(arr).sort((a, b) => tier(a) - tier(b));
  function pickHard(arr, n) {
    const groups = {}; byTier(arr).forEach(q => (groups[q.ch] = groups[q.ch] || []).push(q));
    const keys = shuffle(Object.keys(groups)); const out = [];
    while (out.length < n && keys.some(k => groups[k].length)) keys.forEach(k => { if (out.length < n && groups[k].length) out.push(groups[k].shift()); });
    return out;
  }
  // Définition qui contient la racine d'un mot distinctif de la réponse (ex. « Mélanome » → « mélanocytes ») : trop facile pour l'examen.
  const GENERIC = new Set(['glande', 'glandes', 'espace', 'cellule', 'cellules', 'corps', 'muscle', 'muscles', 'plexus', 'reseau', 'anneau', 'cordons', 'systeme', 'barriere', 'structure', 'epithelium', 'tissu', 'couche', 'zone']);
  function givesRoot(d) {
    const low = x => String(x || '').toLowerCase().replace(/œ/g, 'oe').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const txt = low(d.d);
    return [d.w, ...(d.alt || [])].some(w => low(w).replace(/\([^)]*\)/g, ' ').split(/[^a-z0-9]+/)
      .some(t => t.length >= 5 && !GENERIC.has(t) && txt.includes(t.slice(0, Math.max(5, Math.ceil(t.length * 0.7))))));
  }
  function pickWords(n, terms = []) {
    const byCat = {}; byTier(uniqueWords(shuffle(HISTO.defs))).filter(d => !revealsTable(d, terms) && !givesRoot(d)).forEach(d => (byCat[d.cat] = byCat[d.cat] || []).push(d));
    const keys = shuffle(Object.keys(byCat)); const out = [];
    while (out.length < n && keys.some(k => byCat[k].length)) keys.forEach(k => { if (out.length < n && byCat[k].length) out.push(byCat[k].shift()); });
    return shuffle(out);
  }

  function renderExamSetup() {
    $('#exam-setup').hidden = false; $('#exam-run').hidden = true;
    segBind('#ex-timer-mode', v => {
      EX.timerMode = v;
      $('#ex-duration-field').hidden = v !== 'down';
      $('#ex-timer-help').textContent = v === 'down' ? 'Le décompte démarre au lancement ; la copie est rendue automatiquement à zéro.' : 'Le temps écoulé s\'affiche sans interrompre l\'épreuve.';
    }, EX.timerMode);
    $('#ex-duration-field').hidden = EX.timerMode !== 'down';
    segBind('#ex-duration', v => { EX.duration = +v; }, EX.duration);
    segBind('#ex-words-mode', v => { EX.words = v; }, EX.words);
    segBind('#ex-link-mode', v => { EX.link = v; }, EX.link);
    const n = {
      qcm: Math.min(COUNTS.qcm, HISTO.qcm.length),
      tables: Object.keys(CAT).filter(c => HISTO.tables.some(t => t.cat === c)).length, words: Math.min(COUNTS.words, uniqueWords(HISTO.defs).length),
      define: COUNTS.define
    };
    const active = SECTIONS.filter(([k]) => n[k]);
    const totalW = active.reduce((a, [k]) => a + WEIGHTS[k], 0);
    $('#ex-composition').innerHTML = active.map(([k, l]) => `<tr><td>${l}</td><td>${k === 'tables' ? `${n[k]} tableau${n[k] > 1 ? 'x' : ''} de ${COUNTS.rows} lignes` : k === 'define' ? `${n[k]} terme${n[k] > 1 ? 's' : ''} à définir` : plural(n[k], 'question')} · ${fmt(20 * WEIGHTS[k] / totalW)} pts</td></tr>`).join('') +
      `<tr><td><b>Total</b></td><td><b>20 points</b></td></tr>`;
    $('#ex-availability').innerHTML = `
      <div class="summary-row"><span>QCM (une seule bonne réponse)</span><span>${HISTO.qcm.length}</span></div>
      <div class="summary-row"><span>Séries de tableaux (annales et cours)</span><span>${HISTO.tables.length}</span></div>
      <div class="summary-row"><span>Définitions (mots mystères)</span><span>${uniqueWords(HISTO.defs).length}</span></div>
      <p class="small muted" style="margin-top:12px">Les QCM sont répartis équitablement entre les chapitres. Chaque tableau pose ${COUNTS.rows} lignes d'une série de sa catégorie (annale ou tableau rédigé d'après le cours), réparties entre les chapitres comme à l'examen, au plus 2 par chapitre (le tableau des maladies puise dans toutes les séries réunies, sans doublon), et ${COUNTS.rows + COUNTS.extra} réponses proposées : ${COUNTS.extra} ne servent pas. Les questions ratées ou jamais vues passent en premier ; celles que vous réussissez toujours ne servent qu'à compléter. Pendant l'épreuve, le chapitre n'est pas indiqué. Aucun mot mystère ne figure dans les tableaux, et aucune de leurs définitions n'en cite un terme.</p>`;
    $('#ex-start').onclick = startExam;
  }

  /* Tableau des maladies : les 4 séries (annales B et E, grand tableau, série P2) se recoupent (21 maladies présentes dans
     2 ou 3 séries, surtout endocriniennes). On les réunit en une seule réserve, une ligne par maladie (variante tirée au
     hasard ; « Cirrhose » et « Cirrhose hépatique » comptent pour une), puis on tire 10 maladies de chapitres différents. */
  /* Lignes d'un tableau d'examen : tirées au hasard (questions ratées ou jamais vues d'abord), au plus 2 par chapitre,
     pour qu'un tableau mélange les chapitres comme à l'examen sans que la seule maladie d'un petit chapitre revienne à chaque fois. */
  function pickSpread(all, n, cap = 2) {
    const out = [], per = {}, pool = byTier(all);
    pool.forEach(r => { if (out.length < n && (per[r.ch] || 0) < cap) { out.push(r); per[r.ch] = (per[r.ch] || 0) + 1; } });
    pool.forEach(r => { if (out.length < n && !out.includes(r)) out.push(r); });
    return out;
  }
  function mergedPathologies() {
    const srcs = HISTO.tables.filter(t => t.cat === 'pathologies');
    const groups = [];
    const same = (a, b) => a === b || (' ' + a + ' ').includes(' ' + b + ' ') || (' ' + b + ' ').includes(' ' + a + ' ');
    shuffle(srcs.flatMap(t => t.rows)).forEach(r => {
      const k = norm(r.l), g = groups.find(x => x.keys.some(y => same(y, k)));
      if (g) g.keys.push(k); else groups.push({ keys: [k], row: r });
    });
    const rows = groups.map(g => g.row).filter((r, i, a) => a.findIndex(o => o.r === r.r) === i);
    return {
      id: 'tMixP', cat: 'pathologies', origin: 'mix', title: 'Pathologies · toutes les séries réunies (annales et cours)',
      left: 'Pathologies', right: 'Descriptions, mécanismes ou cibles', src: srcs.map(t => t.title).join(' ; '),
      rows, pairs: [...srcs.flatMap(t => PAIRS[t.id] || []), ...PAIRS.tMixP]
    };
  }
  /* Réponses proposées : celles des lignes posées + COUNTS.extra réponses qui ne servent pas. Elles viennent d'abord des
     lignes non posées de la même série (chaque réponse d'une série ne convient qu'à sa propre ligne), en priorité des mêmes
     chapitres que les lignes posées ; sinon des séries de même catégorie, même origine et mêmes colonnes (t.avoid écarté). */
  function examChoices(t, rows) {
    const own = [...new Set(rows.map(r => r.r))], chs = new Set(rows.map(r => r.ch)), avoid = new Set([...(t.avoid || []), ...pairAvoid(t, rows)]);
    const rest = shuffle(t.rows.filter(r => !rows.includes(r) && !own.includes(r.r))).sort((a, b) => chs.has(b.ch) - chs.has(a.ch)).map(r => r.r);
    const other = shuffle(HISTO.tables.filter(o => o !== t && o.cat === t.cat && o.origin === t.origin && o.left === t.left && o.right === t.right && o.rows.every(r => !chs.has(r.ch)))
      .flatMap(o => o.rows.map(r => r.r))).filter(r => !own.includes(r) && !avoid.has(r));
    const extra = [...new Set([...rest, ...other])].slice(0, COUNTS.extra);
    return shuffle([...own, ...extra]);
  }

  function startExam() {
    // Séries d'annales et tableaux rédigés d'après le cours (origin 'gen'), pour varier les thèmes d'un examen à l'autre :
    // 10 lignes par série, réparties entre les chapitres comme à l'examen, et 15 réponses proposées (5 ne servent pas).
    // Les compléments d'un seul chapitre (vaisseaux, bouche, respiratoire, lymphoïde) restent à l'entraînement : à l'examen, un tableau mélange les chapitres.
    const multi = t => new Set(t.rows.map(r => r.ch)).size >= 2;
    const tables = Object.keys(CAT).map(c => c === 'pathologies' ? mergedPathologies() : shuffle(HISTO.tables.filter(t => t.cat === c && multi(t)))[0]).filter(Boolean)
      .map(t => {
        const rows = pickSpread(t.rows, COUNTS.rows);
        return { t, rows, order: shuffle(rows.map((_, i) => i)), choices: examChoices(t, rows), store: {} };
      });
    EXAM = {
      qcm: pickHard(HISTO.qcm, COUNTS.qcm).map(q => ({ q, order: shuffle(q.opts.map((_, i) => i)) })),
      vf: [],
      tables, words: pickWords(COUNTS.words, tableTerms(tables)),
      qcmAns: {}, vfAns: {}, wordAns: {}, wordOk: {}, wordAi: {}, defAns: {}, defScore: {}, defAi: {},
      start: Date.now(), submitted: false, tab: 'qcm'
    };
    EXAM.define = [];
    $('#exam-setup').hidden = true; $('#exam-run').hidden = false;
    renderExamRun();
    const ex = EXAM;
    const tick = () => {
      const el = $('#ex-timer'); if (!el || ex.submitted) return;
      const elapsed = Math.floor((Date.now() - ex.start) / 1000);
      if (EX.timerMode === 'down') {
        const left = EX.duration * 60 - elapsed;
        el.textContent = hms(Math.max(0, left)); el.classList.toggle('danger', left <= 300);
        if (left <= 0) submitExam(true);
      } else el.textContent = hms(elapsed);
    };
    tick();
    ex.interval = setInterval(tick, 1000);
    cleanup = () => clearInterval(ex.interval);
  }

  function examTabs() {
    const ex = EXAM;
    const cnt = {
      qcm: `${Object.keys(ex.qcmAns).length}/${ex.qcm.length}`, vf: `${Object.keys(ex.vfAns).length}/${ex.vf.length}`,
      tables: `${ex.tables.reduce((a, x) => a + Object.values(x.store).filter(Boolean).length, 0)}/${ex.tables.reduce((a, x) => a + x.rows.length, 0)}`, words: `${Object.values(ex.wordAns).filter(v => v && v.trim()).length}/${ex.words.length}`,
      define: `${Object.values(ex.defAns).filter(v => v && v.trim()).length}/${ex.define.length}`
    };
    return SECTIONS.filter(([k]) => k === 'tables' ? ex.tables.length : ex[k].length)
      .map(([k, l]) => `<button class="exam-tab${ex.tab === k ? ' on' : ''}" data-tab="${k}">${l}<span class="cnt">${cnt[k]}</span></button>`).join('') +
      (ex.submitted ? `<button class="exam-tab${ex.tab === 'result' ? ' on' : ''}" data-tab="result">Note finale</button>` : '');
  }
  function bindTabs() {
    $$('.exam-tab').forEach(t => t.onclick = () => { EXAM.tab = t.dataset.tab; showExamTab(); });
  }
  function refreshTabs() { $('.exam-tabs').innerHTML = examTabs(); bindTabs(); }

  function renderExamRun() {
    const ex = EXAM;
    $('#exam-run').innerHTML = `
      <div class="runner-top" style="max-width:none">
        <div><p class="eyebrow" style="margin:0" id="ex-title">${ex.submitted ? "Correction de l'examen blanc" : 'Examen blanc en cours'}</p></div>
        <div style="display:flex;align-items:center;gap:18px">
          <span class="timer" id="ex-timer" style="font-size:1.2rem"></span>
          <span id="ex-submit-box">${ex.submitted ? '' : '<button class="btn btn-accent btn-sm" id="ex-submit">Rendre la copie</button>'}</span>
        </div>
      </div>
      <div class="exam-tabs">${examTabs()}</div>
      <div id="ex-panel"></div>`;
    bindTabs();
    const sb = $('#ex-submit');
    if (sb) sb.onclick = async () => {
      const missing = (ex.qcm.length - Object.keys(ex.qcmAns).length) + (ex.vf.length - Object.keys(ex.vfAns).length) +
        ex.tables.reduce((a, x) => a + x.rows.length - Object.values(x.store).filter(Boolean).length, 0) + (ex.words.length - Object.values(ex.wordAns).filter(v => v && v.trim()).length)
        + (ex.define.length - Object.values(ex.defAns).filter(v => v && v.trim()).length);
      const ok = await modal('Rendre la copie ?', `${missing ? missing + ' réponse(s) manquante(s) compteront 0 point. ' : ''}Vous ne pourrez plus modifier vos réponses.`, [{ label: "Continuer l'épreuve", cls: 'btn-ghost', value: false }, { label: 'Rendre', value: true }]);
      if (ok) submitExam(false);
    };
    showExamTab();
  }

  function showExamTab() {
    const ex = EXAM, p = $('#ex-panel');
    $$('.exam-tab').forEach(t => t.classList.toggle('on', t.dataset.tab === ex.tab));
    if (ex.tab === 'qcm') qcmPanel(p);
    else if (ex.tab === 'vf') vfPanel(p);
    else if (ex.tab === 'tables') tablesPanel(p);
    else if (ex.tab === 'words') wordsPanel(p);
    else if (ex.tab === 'define') definePanel(p);
    else if (ex.tab === 'result') resultPanel(p);
  }

  function qcmPanel(p) {
    const ex = EXAM;
    p.innerHTML = `<p class="small muted section-intro">${ex.submitted ? 'Correction : en vert la bonne réponse, en rouge votre réponse si elle est fausse.' : 'Une seule bonne réponse par question. Cliquez à nouveau sur une lettre pour l\'effacer.'}</p>
      <div class="qcm-sheet">${ex.qcm.map(({ q, order }, i) => {
        const a = ex.qcmAns[q.id];
        return `<div class="card qcm-row" data-q="${q.id}"${ex.submitted ? chStyle(q.ch) : ''}>
          <div class="qhead"><span class="qnum">${i + 1}</span><div>${ex.submitted ? `<div class="small muted">${esc(chLabel(q.ch))}${q.origin === 'annale' ? ' · Annale' : ''}</div>` : ''}${esc(q.q)}</div></div>
          <div class="qopts">${order.map((oi, k) => {
            let cls = a === oi ? 'on' : '';
            if (ex.submitted) cls = oi === q.a ? 'ok' : a === oi ? 'ko' : '';
            return `<div class="qopt ${cls}" data-oi="${oi}"><span class="letter">${LETTERS[k]}</span><span>${esc(q.opts[oi])}</span></div>`;
          }).join('')}</div>
          ${ex.submitted ? `<details><summary>${a === undefined ? 'Sans réponse · 0' : a === q.a ? 'Juste · +1' : 'Faux · 0'} : voir la justification</summary>${q.exp ? `<div class="feedback-body" style="margin-top:8px">${q.exp}</div>` : ''}${q.note ? `<div class="note-box">${esc(q.note)}</div>` : ''}<div class="ai-slot"></div>${sourceHtml(q)}</details>` : ''}
        </div>`;
      }).join('')}</div>`;
    if (ex.submitted) ex.qcm.forEach(({ q, order }) => aiDeepen($(`[data-q="${q.id}"] .ai-slot`, p), q, { order, chosen: ex.qcmAns[q.id] }));
    if (!ex.submitted) $$('.qcm-row', p).forEach(row => $$('.qopt', row).forEach(o => o.onclick = () => {
      const id = row.dataset.q, oi = +o.dataset.oi;
      if (ex.qcmAns[id] === oi) delete ex.qcmAns[id]; else ex.qcmAns[id] = oi;
      $$('.qopt', row).forEach(x => x.classList.toggle('on', ex.qcmAns[id] === +x.dataset.oi));
      refreshTabs();
    }));
  }

  function vfPanel(p) {
    const ex = EXAM;
    p.innerHTML = `<p class="small muted section-intro">+1 par affirmation juste, 0 si fausse ou sans réponse. Cliquez à nouveau pour effacer.</p>
      <div class="vf-sheet">${ex.vf.map((q, i) => {
        const a = ex.vfAns[q.id];
        let c1 = a === true ? 'on' : '', c0 = a === false ? 'on' : '';
        if (ex.submitted) { c1 = q.a === true ? (a === true ? 'ok' : '') : (a === true ? 'ko' : ''); c0 = q.a === false ? (a === false ? 'ok' : '') : (a === false ? 'ko' : ''); }
        return `<div class="card vf-row" data-q="${q.id}"${chStyle(q.ch)}><span class="num">${i + 1}</span>
          <div><div class="small muted" style="margin-bottom:2px">${esc(chLabel(q.ch))}</div>${esc(q.s)}</div>
          <div class="opts"><button data-v="1" class="${c1}">VRAI</button><button data-v="0" class="${c0}">FAUX</button></div>
          ${ex.submitted ? `<details><summary>Correction : ${q.a ? 'VRAI' : 'FAUX'}</summary>${q.exp ? `<div class="feedback-body" style="margin-top:8px">${q.exp}</div>` : ''}<div class="ai-slot"></div>${sourceHtml(q)}</details>` : ''}</div>`;
      }).join('')}</div>`;
    if (ex.submitted) ex.vf.forEach(q => aiDeepen($(`[data-q="${q.id}"] .ai-slot`, p), q, { given: ex.vfAns[q.id] }));
    if (!ex.submitted) $$('.vf-row', p).forEach(row => $$('.opts button', row).forEach(b => b.onclick = () => {
      const id = row.dataset.q, v = b.dataset.v === '1';
      if (ex.vfAns[id] === v) delete ex.vfAns[id]; else ex.vfAns[id] = v;
      $$('.opts button', row).forEach(x => x.classList.toggle('on', ex.vfAns[id] === (x.dataset.v === '1')));
      refreshTabs();
    }));
  }

  /* Tableau à relier « comme sur la copie » : on trace un trait entre une ligne (à gauche) et sa réponse (à droite),
     au stylet, au doigt ou à la souris ; ou on touche l'une puis l'autre. Toucher un trait l'efface. Une réponse ne
     reçoit qu'un trait : la relier ailleurs déplace le trait. Mêmes données que matchTable (store[ri] = réponse). */
  function drawTable(host, rows, opts) {
    const order = opts.order, choices = opts.choices, store = opts.store;
    let locked = !!opts.locked, drag = null, sel = null;
    host.innerHTML = `<div class="draw-wrap${locked ? ' locked' : ''}"><svg class="draw-svg" aria-hidden="true"></svg>
      <div class="draw-col">${order.map((ri, k) => `<div class="draw-item dl" data-ri="${ri}"${locked ? chStyle(rows[ri].ch) : ''}><span class="num">${k + 1}</span><span class="dtxt">${esc(rows[ri].l)}<span class="fixbox"></span></span><span class="dot"></span></div>`).join('')}</div>
      <div class="draw-gap"></div>
      <div class="draw-col">${choices.map((c, j) => `<div class="draw-item dr" data-j="${j}"><span class="dot"></span><span class="letter">${String.fromCharCode(65 + j)}</span><span class="dtxt">${esc(c)}</span></div>`).join('')}</div>
    </div>${locked ? '' : '<div class="draw-tools"><span class="small muted">Tracez un trait d\'une ligne à sa réponse, ou touchez l\'une puis l\'autre. Touchez un trait pour l\'effacer.</span><button class="btn-link draw-clear"><i class="fa-solid fa-eraser"></i> Tout effacer</button></div>'}`;
    const wrap = $('.draw-wrap', host), svg = $('.draw-svg', host);
    const NS = 'http://www.w3.org/2000/svg';
    const center = el => { const d = $('.dot', el).getBoundingClientRect(), w = wrap.getBoundingClientRect(); return [d.left + d.width / 2 - w.left, d.top + d.height / 2 - w.top]; };
    const leftEl = ri => $(`.dl[data-ri="${ri}"]`, wrap), rightEl = v => $(`.dr[data-j="${choices.indexOf(v)}"]`, wrap);
    const mk = (tag, attrs) => { const e = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); return e; };
    let temp = null;
    function redraw() {
      svg.querySelectorAll('.ln').forEach(e => e.remove());
      $$('.draw-item', wrap).forEach(e => e.classList.remove('linked'));
      Object.keys(store).forEach(ri => {
        const v = store[ri]; if (!v) return;
        const a = leftEl(ri), b = rightEl(v); if (!a || !b) return;
        a.classList.add('linked'); b.classList.add('linked');
        const [x1, y1] = center(a), [x2, y2] = center(b);
        const g = mk('g', { class: 'ln' + (locked ? (v === rows[ri].r ? ' ok' : ' ko') : ''), 'data-ri': ri });
        g.appendChild(mk('line', { x1, y1, x2, y2, class: 'ln-hit' }));
        g.appendChild(mk('line', { x1, y1, x2, y2, class: 'ln-ink' }));
        if (!locked) g.onclick = () => { delete store[ri]; redraw(); if (opts.onChange) opts.onChange(store); };
        svg.appendChild(g);
      });
    }
    function link(a, b) {
      const l = a.classList.contains('dl') ? a : b, r = l === a ? b : a;
      const ri = l.dataset.ri, v = choices[+r.dataset.j];
      Object.keys(store).forEach(k => { if (store[k] === v) delete store[k]; });
      store[ri] = v; redraw(); if (opts.onChange) opts.onChange(store);
    }
    const setSel = el => { if (sel) sel.classList.remove('sel'); sel = el; if (sel) sel.classList.add('sel'); };
    const side = el => el.classList.contains('dl') ? 'l' : 'r';
    if (!locked) {
      $$('.draw-item', wrap).forEach(el => el.addEventListener('pointerdown', e => {
        if (e.button > 0) return;
        e.preventDefault();
        drag = { from: el, x: e.clientX, y: e.clientY, moved: false, id: e.pointerId };
        try { wrap.setPointerCapture(e.pointerId); } catch (_) {}
      }));
      wrap.addEventListener('pointermove', e => {
        if (!drag || e.pointerId !== drag.id) return;
        if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 8) return;
        drag.moved = true;
        const [x1, y1] = center(drag.from), w = wrap.getBoundingClientRect();
        if (!temp) { temp = mk('line', { class: 'ln-temp' }); svg.appendChild(temp); }
        temp.setAttribute('x1', x1); temp.setAttribute('y1', y1);
        temp.setAttribute('x2', e.clientX - w.left); temp.setAttribute('y2', e.clientY - w.top);
      });
      const end = e => {
        if (!drag || e.pointerId !== drag.id) return;
        const d = drag; drag = null;
        if (temp) { temp.remove(); temp = null; }
        if (e.type === 'pointercancel') return;
        if (d.moved) {
          const hit = document.elementFromPoint(e.clientX, e.clientY);
          const to = hit && hit.closest('.draw-item');
          if (to && wrap.contains(to) && side(to) !== side(d.from)) { link(d.from, to); setSel(null); }
        } else if (!sel) setSel(d.from);
        else if (sel === d.from) setSel(null);
        else if (side(sel) !== side(d.from)) { link(sel, d.from); setSel(null); }
        else setSel(d.from);
      };
      wrap.addEventListener('pointerup', end);
      wrap.addEventListener('pointercancel', end);
      $('.draw-clear', host).onclick = () => { Object.keys(store).forEach(k => delete store[k]); setSel(null); redraw(); if (opts.onChange) opts.onChange(store); };
    }
    if (window.ResizeObserver) new ResizeObserver(() => redraw()).observe(wrap);
    requestAnimationFrame(redraw);
    return {
      store,
      correct() {
        locked = true; wrap.classList.add('locked'); setSel(null);
        let ok = 0;
        $$('.dl', wrap).forEach(el => {
          const ri = el.dataset.ri, r = rows[ri], v = store[ri] || '', good = v === r.r;
          if (good) ok++;
          el.classList.toggle('ok', good); el.classList.toggle('ko', !good);
          const fb = $('.fixbox', el);
          fb.innerHTML = (good ? '' : `<span class="fix"><i class="fa-solid fa-arrow-right"></i> ${esc(r.r)}</span>`) + (r.note ? `<span class="rownote">${esc(r.note)}</span>` : '');
          aiDeepen(fb, r, { given: v, compact: true });
        });
        redraw();
        return ok;
      }
    };
  }

  function tablesPanel(p) {
    const ex = EXAM, draw = EX.link === 'draw';
    p.innerHTML = `<p class="small muted section-intro">${ex.submitted
      ? 'Correction : trait vert si l\'association est juste, rouge si elle est fausse ; la bonne réponse est indiquée sous chaque ligne fausse.'
      : (draw ? 'Reliez chaque ligne de gauche à sa réponse de droite par un trait, comme sur la copie. ' : 'Choisissez la réponse de chaque ligne. Un point précède les réponses déjà choisies ailleurs dans le tableau. ')
        + `Chaque tableau a ${COUNTS.rows} lignes et ${COUNTS.rows + COUNTS.extra} réponses : ${COUNTS.extra} ne servent pas. Les associations deviennent définitives à la remise de la copie.`}</p>` +
      ex.tables.map((x, i) => `<div class="card q-card" style="margin-bottom:20px"><div class="q-type">Tableau ${i + 1} · ${esc(CAT[x.t.cat].label)}</div>
        <h3>${esc(x.t.title)}</h3>${x.t.origin === 'mix' ? '<div style="margin-top:6px"><span class="tag tag-gen">Annales et cours réunis</span></div>' : x.t.origin === 'gen' ? '<div style="margin-top:6px"><span class="tag tag-gen">Rédigé d\'après le cours</span></div>' : ''}<p class="small muted" style="margin:6px 0 0">${esc(x.t.left)} → ${esc(x.t.right)} · ${plural(x.rows.length, 'ligne')}${ex.submitted ? ` · <b>${x.rows.filter((r, ri) => x.store[ri] === r.r).length} / ${x.rows.length}</b>` : ''}</p><div data-mt="${i}"></div></div>`).join('');
    ex.tables.forEach((x, i) => {
      const host = $(`[data-mt="${i}"]`, p), o = { order: x.order, choices: x.choices, store: x.store, locked: ex.submitted, neutral: !ex.submitted, onChange: refreshTabs };
      const mt = draw ? drawTable(host, x.rows, o) : matchTable(host, x.t, x.rows, o);
      if (ex.submitted) mt.correct();
    });
  }

  function wordsPanel(p) {
    const ex = EXAM;
    p.innerHTML = `<p class="small muted section-intro">${ex.submitted ? 'Correction automatique tolérante (accents, pluriel, petite faute). Vous pouvez valider un synonyme exact ou faire juger les réponses proches par Gemini.' : 'Trouvez le mot exact qui correspond à chaque définition.'}</p>
      ${ex.submitted && Gemini.available() ? '<button class="btn btn-ghost btn-sm" id="w-gem-all" style="margin-bottom:14px"><i class="fa-solid fa-wand-magic-sparkles"></i> Faire juger les réponses refusées par Gemini</button>' : ''}
      <div class="vf-sheet">${ex.words.map((d, i) => {
        const v = ex.wordAns[d.id] || '', ok = ex.wordOk[d.id];
        return `<div class="card word-row ${ex.submitted ? (ok ? 'ok' : 'ko') : ''}" data-d="${d.id}"${ex.submitted ? chStyle(d.ch) : ''}><span class="num">${i + 1}</span>
          <div class="wdef">${esc(d.d)}</div>
          <input class="input" value="${esc(v)}" ${ex.submitted ? 'readonly' : ''} ${EX.words === 'list' ? 'list="words-list"' : ''} autocomplete="off" spellcheck="false" placeholder="Mot exact…">
          ${ex.submitted ? `<div class="wfix">${ok ? '<span style="color:var(--ok)"><i class="fa-solid fa-check"></i> Juste</span>' : `<span style="color:var(--ko)"><i class="fa-solid fa-xmark"></i></span>`}
            <span>Attendu : <b>${esc(d.w)}</b></span>
            ${v.trim() ? `<button class="toggle-ok" data-tog="${d.id}">${ok ? 'Compter faux' : 'Compter juste (synonyme exact)'}</button>` : ''}
            ${ex.wordAi[d.id] ? `<span class="ai-inline">Gemini : ${esc(ex.wordAi[d.id])}</span>` : ''}</div>` : ''}
        </div>`;
      }).join('')}</div>`;
    if (!ex.submitted) $$('.word-row', p).forEach(row => { $('input', row).oninput = e => { ex.wordAns[row.dataset.d] = e.target.value; refreshTabs(); }; });
    else {
      $$('[data-tog]', p).forEach(b => b.onclick = () => { ex.wordOk[b.dataset.tog] = !ex.wordOk[b.dataset.tog]; wordsPanel(p); });
      const g = $('#w-gem-all', p);
      if (g) g.onclick = async () => {
        const todo = ex.words.filter(d => !ex.wordOk[d.id] && (ex.wordAns[d.id] || '').trim());
        if (!todo.length) { toast('Gemini', 'Aucune réponse refusée à faire juger.'); return; }
        g.disabled = true; g.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Analyse…';
        try {
          const r = await Gemini.judgeWords(todo.map(d => ({ def: d.d, expected: d.w, alt: d.alt, given: ex.wordAns[d.id] })));
          r.forEach((x, i) => { const id = todo[i].id; if (x.ok) ex.wordOk[id] = true; ex.wordAi[id] = (x.ok ? 'acceptée. ' : 'refusée. ') + x.comment; });
          wordsPanel(p);
        } catch (e) { g.disabled = false; g.textContent = 'Réessayer avec Gemini'; toast('Gemini', e.message); }
      };
    }
  }

  function definePanel(p) {
    const ex = EXAM;
    const SC = [[0, '0'], [0.5, '½'], [1, '1']];
    p.innerHTML = `<p class="small muted section-intro">${ex.submitted
      ? 'Comparez votre définition à la référence et attribuez-vous 0, ½ ou 1 point par terme ; la note finale se met à jour.' + (Gemini.available() ? ' Gemini peut proposer une note, que vous pouvez modifier.' : '')
      : 'Définissez chaque terme en une à deux phrases (format « Définir les termes suivants » des annales).'}</p>
      ${ex.submitted && Gemini.available() ? '<button class="btn btn-ghost btn-sm" id="df-gem" style="margin-bottom:14px"><i class="fa-solid fa-wand-magic-sparkles"></i> Faire corriger par Gemini</button>' : ''}
      ${ex.define.map((d, i) => `<div class="card q-card chband" data-d="${d.id}"${chStyle(d.ch)} style="margin-bottom:16px;padding:24px 28px">
        <div class="q-type">Terme ${i + 1} · ${esc(chLabel(d.ch))}</div>
        <div class="q-text" style="font-size:1.4rem">${esc(d.w)}</div>
        <textarea class="textarea" style="min-height:90px;margin-top:12px" ${ex.submitted ? 'readonly' : ''} placeholder="Votre définition…">${esc(ex.defAns[d.id] || '')}</textarea>
        ${ex.submitted ? `<div class="feedback neutral" style="margin-top:14px"><div class="feedback-head"><span class="verdict" style="color:var(--navy)">Définition de référence</span></div>
          <div class="feedback-body">${esc(d.d)}</div>
          ${ex.defAi[d.id] ? `<div class="ai-box">${esc(ex.defAi[d.id])}</div>` : ''}
          <div class="score-line"><span class="small muted">Votre note pour ce terme</span>
            <div class="seg">${SC.map(([v, l]) => `<button data-sc="${v}" class="${(ex.defScore[d.id] || 0) === v ? 'on' : ''}">${l}</button>`).join('')}</div></div>
          <div class="ai-slot"></div><div class="source">Source : ${esc(d.src)}</div></div>` : ''}
      </div>`).join('')}`;
    if (ex.submitted) ex.define.forEach(d => aiDeepen($(`[data-d="${d.id}"] .ai-slot`, p), d, { mode: 'write', given: ex.defAns[d.id] }));
    if (!ex.submitted) $$('[data-d] textarea', p).forEach(t => t.oninput = () => { ex.defAns[t.closest('[data-d]').dataset.d] = t.value; refreshTabs(); });
    else {
      $$('[data-d]', p).forEach(card => $$('[data-sc]', card).forEach(b => b.onclick = () => { ex.defScore[card.dataset.d] = +b.dataset.sc; definePanel(p); }));
      const g = $('#df-gem', p);
      if (g) g.onclick = async () => {
        g.disabled = true; g.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Correction…';
        for (const d of ex.define) {
          const txt = (ex.defAns[d.id] || '').trim();
          if (!txt) { ex.defScore[d.id] = 0; continue; }
          try {
            const r = await Gemini.gradeDefinition({ word: d.w, reference: d.d, answer: txt });
            ex.defScore[d.id] = r.score >= 0.75 ? 1 : r.score >= 0.4 ? 0.5 : 0;
            ex.defAi[d.id] = `Gemini (${Math.round(r.score * 100)} %) : ${r.comment}`;
          } catch (e) { ex.defAi[d.id] = e.message; }
        }
        definePanel(p);
      };
    }
  }

  function submitExam(auto) {
    const ex = EXAM;
    if (ex.submitted) return;
    ex.submitted = true; ex.end = Date.now();
    clearInterval(ex.interval);
    ex.words.forEach(d => { ex.wordOk[d.id] = wordMatch(d, ex.wordAns[d.id]); });
    ex.auto = !!auto;
    if (auto) toast('Temps écoulé', 'La copie a été rendue automatiquement.');
    ex.tab = 'result';
    renderExamRun();
    $('#ex-timer').textContent = 'Durée : ' + hms(Math.floor((ex.end - ex.start) / 1000));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function examScore() {
    const ex = EXAM;
    const part = {
      qcm: ex.qcm.length ? { ok: ex.qcm.filter(({ q }) => ex.qcmAns[q.id] === q.a).length, n: ex.qcm.length } : null,
      vf: ex.vf.length ? { ok: ex.vf.filter(q => ex.vfAns[q.id] === q.a).length, n: ex.vf.length } : null,
      tables: ex.tables.length ? { ok: ex.tables.reduce((a, x) => a + x.rows.filter((r, ri) => x.store[ri] === r.r).length, 0), n: ex.tables.reduce((a, x) => a + x.rows.length, 0) } : null,
      words: ex.words.length ? { ok: ex.words.filter(d => ex.wordOk[d.id]).length, n: ex.words.length } : null,
      define: ex.define.length ? { ok: ex.define.reduce((a, d) => a + (ex.defScore[d.id] || 0), 0), n: ex.define.length } : null
    };
    const totalW = Object.keys(part).filter(k => part[k]).reduce((a, k) => a + WEIGHTS[k], 0);
    const pts = {}; let note = 0;
    Object.keys(part).forEach(k => { if (!part[k]) return; pts[k] = 20 * WEIGHTS[k] / totalW * part[k].ok / part[k].n; note += pts[k]; });
    return { part, pts, note, totalW };
  }

  /* ------------------------------------------------ bilan de la séance
     Construit à partir des seules données de l'app (corrigés, justifications, fiches) : aucune explication inventée. */
  const plainText = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  function firstSentence(s, max = 260) {
    const t = plainText(s); if (!t) return '';
    const m = /[.!?](?=\s+[A-ZÀ-ÖØ-Þ«(])/.exec(t);
    let out = m && m.index < max ? t.slice(0, m.index + 1) : t;
    if (out.length > max) out = out.slice(0, out.lastIndexOf(' ', max)) + '…';
    return out;
  }
  const cut = (s, n) => { const t = plainText(s); return t.length > n ? t.slice(0, t.lastIndexOf(' ', n)) + '…' : t; };
  const completeFiche = ch => HISTO.fiches.find(f => f.complete && f.ch === ch);

  /* ----------------------------- passages de la fiche liés aux erreurs
     Chaque paragraphe et chaque ligne de tableau de la fiche complète est comparé aux mots de l'erreur (bonne réponse,
     question, justification) : les mots rares dans la fiche pèsent plus lourd (idf). Le meilleur passage de chaque erreur est
     surligné ; les passages changent donc avec les erreurs de chaque séance. */
  const PSTOP = new Set(['dans', 'sont', 'avec', 'pour', 'elle', 'elles', 'plus', 'leur', 'cette', 'entre', 'chez', 'font', 'fait',
    'partie', 'type', 'role', 'cour', 'comme', 'aussi', 'mais', 'donc', 'tres', 'peut', 'etre', 'sous', 'vers', 'tout', 'tou', 'toute',
    'quel', 'quelle', 'suivant', 'suivante', 'proposition', 'seule', 'correcte', 'incorrecte', 'exacte', 'fausse', 'parmi', 'quoi',
    'lors', 'apre', 'avant', 'autre', 'ceux', 'celle', 'celui', 'dont', 'leurs', 'selon', 'avoir', 'ont', 'qui', 'que', 'est', 'une',
    'par', 'sur', 'ces', 'ses', 'son', 'sans', 'non', 'pa', 'page', 'fiche', 'reponse', 'question', 'annale', 'examen']);
  const ptoks = t => norm(plainText(t)).split(' ').filter(w => w.length >= 3 && !PSTOP.has(w));
  function errQuery(x) {
    const q = new Map(), add = (t, w) => ptoks(t).forEach(k => q.set(k, Math.max(q.get(k) || 0, w)));
    if (x.part === 'qcm') { add(x.q.q, 1); add(firstSentence(x.q.exp, 400), 1.5); add(x.q.opts[x.q.a], 2.5); }
    else if (x.part === 'tables') { add(x.r.note, 1); add(x.r.l, 2); add(x.r.r, 2.5); }
    else { add(x.d.d, 1.2); [x.d.w, ...(x.d.alt || [])].forEach(w => add(w, 3)); }
    return q;
  }
  function findPassages(f, errs) {
    const box = document.createElement('div'); box.innerHTML = f.html;
    const blocks = [...box.querySelectorAll('p, li, tr')].filter(el => !el.matches('.fiche-intro, .fiche-exam') && !el.querySelector('p, li, tr') && !(el.matches('tr') && !el.querySelector('td')));
    const bt = blocks.map(el => new Set(ptoks(el.textContent)));
    const df = new Map(); bt.forEach(set => set.forEach(k => df.set(k, (df.get(k) || 0) + 1)));
    const idf = k => Math.log((blocks.length + 1) / ((df.get(k) || 0) + 0.5));
    const section = el => { let n = el.closest('table, ul, ol') || el; while (n && n.previousElementSibling) { n = n.previousElementSibling; if (n.tagName === 'H4') return n.textContent.trim(); } return ''; };
    // Le titre de section compte aussi : « nodule lymphoïde » dans la question oriente vers la section du nodule.
    const heads = blocks.map(el => new Set(ptoks(section(el))));
    const subject = x => new Set(ptoks(x.part === 'qcm' ? x.q.q : x.part === 'tables' ? x.r.l : [x.d.w, ...(x.d.alt || [])].join(' ')));
    const hits = errs.map(x => {
      const q = errQuery(x), sub = subject(x); let best = -1, bs = 0;
      bt.forEach((set, i) => {
        let sc = 0; q.forEach((w, k) => { if (set.has(k)) sc += w * idf(k); });
        sub.forEach(k => { if (heads[i].has(k)) sc += 2 * idf(k); });
        if (sc > bs) { bs = sc; best = i; }
      });
      return bs >= 6 ? best : -1;
    });
    const used = new Map();
    hits.forEach((b, i) => { if (b >= 0) { if (!used.has(b)) used.set(b, []); used.get(b).push(i); } });
    used.forEach((list, b) => {
      const el = blocks[b]; el.classList.add('hl-err'); el.id = 'hlp-' + b;
      const tag = `<span class="hl-tag">Erreur${list.length > 1 ? 's' : ''} ${list.map(i => i + 1).join(', ')}</span>`;
      if (el.matches('tr')) el.lastElementChild.insertAdjacentHTML('beforeend', ' ' + tag); else el.insertAdjacentHTML('afterbegin', tag + ' ');
    });
    return { html: box.innerHTML, hits: hits.map(b => b >= 0 ? { id: 'hlp-' + b, section: section(blocks[b]) } : null) };
  }
  HISTO.findPassages = findPassages;
  const errLabel = x => x.part === 'qcm' ? `${cut(x.q.q, 90)} → ${cut(x.q.opts[x.q.a], 70)}`
    : x.part === 'tables' ? `${cut(x.r.l, 70)} → ${cut(x.r.r, 70)}` : `Mot mystère → ${x.d.w}`;
  // Ouvre la fiche complète du chapitre : en tête, la liste des erreurs avec un lien vers leur passage surligné.
  function openFicheFocus(ch, errs, focus) {
    const f = completeFiche(ch); if (!f) return;
    const { html, hits } = findPassages(f, errs);
    const found = new Set(hits.filter(Boolean).map(h => h.id)).size;
    const list = errs.map((x, i) => `<li><span class="hl-num">${i + 1}</span><span>${esc(errLabel(x))}</span>${hits[i]
      ? `<button class="btn-link hl-go" data-hl="${hits[i].id}"><i class="fa-solid fa-arrow-down"></i> ${esc(hits[i].section ? cut(hits[i].section, 50) : 'Voir le passage')}</button>`
      : '<span class="small muted">pas de passage précis : relisez la justification dans la correction</span>'}</li>`).join('');
    modal(f.title, `<div class="hl-summary"><p class="eyebrow" style="margin:0 0 6px">Passages à relire pour vos erreurs</p>
      <p class="small muted" style="margin:0 0 10px">${found} passage${found > 1 ? 's' : ''} surligné${found > 1 ? 's' : ''} dans la fiche pour ${plural(errs.length, 'erreur')} de ce chapitre. Cliquez sur une erreur pour aller à son passage.</p>
      <ol class="hl-list">${list}</ol></div>
      <div class="fiche">${html}<div class="source">Source : ${esc(f.src)}</div></div>`, [{ label: 'Fermer', value: true }], true);
    const root = $('#modal-root');
    const goTo = id => {
      const el = root.querySelector('#' + id); if (!el) return;
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.toggle('hl-flash', false); void el.offsetWidth; el.classList.toggle('hl-flash', true);
    };
    root.querySelectorAll('[data-hl]').forEach(b => b.onclick = () => goTo(b.dataset.hl));
    if (focus != null && hits[focus]) setTimeout(() => goTo(hits[focus].id), 250);
  }
  function examMistakes(ex) {
    const all = [];
    ex.qcm.forEach(({ q }) => {
      const a = ex.qcmAns[q.id];
      all.push({ part: 'qcm', ch: q.ch, ok: a === q.a, blank: a === undefined, q, given: a === undefined ? '' : q.opts[a] });
    });
    ex.tables.forEach(x => x.rows.forEach((r, ri) => {
      const v = x.store[ri] || '';
      // inversion : la réponse donnée est celle d'une autre ligne posée du même tableau
      const swap = v && v !== r.r ? x.rows.find(o => o !== r && o.r === v) : null;
      all.push({ part: 'tables', ch: r.ch, ok: v === r.r, blank: !v, r, t: x.t, given: v, swap });
    }));
    ex.words.forEach(d => {
      const v = (ex.wordAns[d.id] || '').trim(), ok = !!ex.wordOk[d.id];
      const g = norm(v), near = !ok && !!g && variants(d).some(w => lev(w, g) <= Math.max(2, Math.floor(w.length / 4)));
      all.push({ part: 'words', ch: d.ch, ok, blank: !v, d, given: v, near });
    });
    return all;
  }
  function examReview(ex, sc) {
    const all = examMistakes(ex), wrong = all.filter(x => !x.ok);
    if (!wrong.length) return `<div class="card card-pad review"><p class="eyebrow">Bilan de la séance</p><p>Aucune erreur : toutes les réponses sont justes. Refaites un examen blanc dans quelques jours pour vérifier que c'est acquis.</p></div>`;
    // 1. Chapitres : taux de réussite toutes parties confondues
    const byCh = {};
    all.forEach(x => { const c = byCh[x.ch] = byCh[x.ch] || { n: 0, ok: 0, err: [] }; c.n++; if (x.ok) c.ok++; else c.err.push(x); });
    const chs = Object.keys(byCh).map(ch => ({ ch, ...byCh[ch], rate: byCh[ch].ok / byCh[ch].n }))
      .sort((a, b) => a.rate - b.rate || b.err.length - a.err.length);
    const level = c => c.err.length >= 2 && c.rate < 0.6 ? 'prio' : c.err.length >= 2 && c.rate < 0.8 ? 'mid' : 'ok';
    const toReview = chs.filter(c => level(c) !== 'ok');
    const chRow = c => {
      const f = completeFiche(c.ch), ch = HISTO.chapter(c.ch) || {};
      const pdf = f ? `docs/fiches/Fiche_ch${String(ch.cours).padStart(2, '0')}_${ch.id}.pdf` : '';
      const lv = level(c);
      return `<div class="rv-ch"${chStyle(c.ch)}><div class="rv-ch-head"><b>${esc(chLabel(c.ch))}</b>
          <span class="tag ${lv === 'prio' ? 'rv-prio' : lv === 'mid' ? 'rv-mid' : ''}">${lv === 'prio' ? 'À revoir en priorité' : lv === 'mid' ? 'À consolider' : 'Acquis'}</span>
          <span class="small muted">${c.ok} / ${c.n} justes · ${plural(c.err.length, 'erreur')}</span></div>
        <div class="bar"><span style="width:${Math.round(100 * c.rate)}%"></span></div>
        ${lv !== 'ok' && f ? `<div class="rv-actions"><button class="btn btn-ghost btn-sm" data-rvf="${c.ch}"><i class="fa-solid fa-highlighter"></i> Relire mes passages</button><a class="btn btn-ghost btn-sm" href="${pdf}" target="_blank" rel="noopener"><i class="fa-solid fa-file-pdf"></i> PDF</a></div>` : ''}</div>`;
    };
    // 2. Astuces tirées des erreurs
    const tips = [];
    const blanks = all.filter(x => x.blank).length;
    if (blanks) tips.push(`<b>${plural(blanks, 'réponse')} laissée${blanks > 1 ? 's' : ''} vide${blanks > 1 ? 's' : ''}</b>${ex.auto ? ' (le temps a manqué)' : ''}. Une réponse fausse ne retire aucun point : ne laissez jamais une case vide. Écartez les propositions impossibles, puis choisissez parmi celles qui restent.${ex.auto ? " Gardez aussi un œil sur l'horloge : environ une minute par QCM, puis les tableaux et les mots." : ''}`);
    const PART = { qcm: 'les QCM', tables: 'les tableaux à relier', words: 'les mots mystères' };
    const pct = SECTIONS.filter(([k]) => sc.part[k]).map(([k]) => ({ k, l: PART[k], r: sc.part[k].ok / sc.part[k].n }));
    if (pct.length > 1) {
      const lo = pct.reduce((a, b) => b.r < a.r ? b : a), hi = pct.reduce((a, b) => b.r > a.r ? b : a);
      if (hi.r - lo.r >= 0.15) tips.push(`<b>Partie la plus faible : ${lo.l}</b> (${Math.round(100 * lo.r)} % de réussite, contre ${Math.round(100 * hi.r)} % pour ${hi.l}). ${{
        qcm: "Lisez la question jusqu'au bout et confrontez chaque proposition au cours : souvent, un seul mot (un chiffre, une localisation, « toujours ») rend une proposition fausse.",
        tables: "Remplissez d'abord les lignes sûres, puis procédez par élimination. Attention, certaines réponses ne servent à aucune ligne, et elles ressemblent volontairement aux bonnes : vérifiez chaque ligne une à une.",
        words: "Apprenez les termes exacts, orthographe comprise : la définition seule ne suffit pas, il faut retrouver le mot précis. Le mode « Mots mystères » de l'entraînement travaille exactement cela."
      }[lo.k]}`);
    }
    const swaps = wrong.filter(x => x.swap);
    if (swaps.length) tips.push(`<b>${plural(swaps.length, 'confusion')} entre deux lignes d'un même tableau</b> : ${swaps.slice(0, 3).map(x => `« ${esc(cut(x.r.l, 50))} » a reçu la réponse de « ${esc(cut(x.swap.l, 50))} »`).join(' ; ')}${swaps.length > 3 ? ', etc' : ''}. Pour ces paires, retenez le détail qui les distingue, plutôt que chaque association séparément.`);
    const near = wrong.filter(x => x.near);
    if (near.length) tips.push(`<b>${plural(near.length, 'mot')} presque ${near.length > 1 ? 'justes' : 'juste'}</b>, refusé${near.length > 1 ? 's' : ''} pour l'orthographe : ${near.slice(0, 4).map(x => `${esc(x.given)} → <b>${esc(x.d.w)}</b>`).join(', ')}. L'idée était bonne : recopiez le terme exact deux ou trois fois.`);
    const annales = wrong.filter(x => x.part === 'qcm' && x.q.origin === 'annale');
    if (annales.length) tips.push(`<b>${plural(annales.length, "QCM d'annale")} raté${annales.length > 1 ? 's' : ''}</b> : ces questions sont déjà tombées à l'examen, refaites-les en priorité.`);
    const incs = [...new Set(wrong.map(x => x.q && ficheOf(x.q)).filter(Boolean))].sort((a, b) => (b.freq || 0) - (a.freq || 0));
    if (incs.length) tips.push(`<b>Thèmes incontournables touchés par vos erreurs</b> (ils reviennent presque chaque année) : ${incs.slice(0, 5).map((f, i) => `<button class="btn-link rv-inc" data-rvi="${i}">${esc(f.title)}</button>`).join(', ')}.`);
    tips.push(ex.finalized ? 'Vos erreurs sont dans la liste « Erreurs » : refaites-les dans un ou deux jours, chacune en sort après deux réussites.'
      : "Enregistrez la note : vos erreurs rejoindront la liste « Erreurs », où chacune reste jusqu'à deux réussites.");
    // 3. Erreurs expliquées en bref, par chapitre
    const line = (x, i) => {
      const pass = completeFiche(x.ch) ? `<button class="btn-link rv-pass" data-rvp="${x.ch}|${i}"><i class="fa-solid fa-book-open"></i> Voir le passage dans la fiche</button>` : '';
      const yours = x.blank ? '<span class="rv-blank">sans réponse</span>' : `vous : <s>${esc(cut(x.given, 90))}</s>`;
      if (x.part === 'qcm') {
        const why = firstSentence(x.q.exp);
        return `<li><span class="rv-kind">QCM</span> ${esc(cut(x.q.q, 160))}<br><span class="rv-ans">${yours} · réponse attendue : <b>${esc(x.q.opts[x.q.a])}</b></span>${why ? `<div class="rv-why">${esc(why)}</div>` : ''}${pass}</li>`;
      }
      if (x.part === 'tables') return `<li><span class="rv-kind">Tableau</span> ${esc(x.r.l)} → <b>${esc(x.r.r)}</b><br><span class="rv-ans">${yours}</span>${x.r.note ? `<div class="rv-why">${esc(x.r.note)}</div>` : ''}${pass}</li>`;
      return `<li><span class="rv-kind">Mot</span> ${esc(cut(x.d.d, 160))}<br><span class="rv-ans">${yours} · attendu : <b>${esc(x.d.w)}</b></span>${pass}</li>`;
    };
    const errBlocks = chs.filter(c => c.err.length).sort((a, b) => b.err.length - a.err.length).map(c =>
      `<details class="rv-err"${chStyle(c.ch)}><summary><b>${esc(chLabel(c.ch))}</b> · ${plural(c.err.length, 'erreur')}</summary><ul>${c.err.map((x, i) => line(x, i)).join('')}</ul></details>`).join('');
    return `<div class="card card-pad review">
      <p class="eyebrow">Bilan de la séance</p>
      <h3>${toReview.length ? `${plural(toReview.length, 'chapitre')} à retravailler` : 'Aucun chapitre en difficulté'}</h3>
      <p class="small muted">Réussite par chapitre, toutes parties confondues (QCM, lignes de tableaux, mots), du plus faible au plus solide. Pour chaque chapitre à retravailler : relisez la fiche complète, puis refaites ses QCM et ses tableaux à l'entraînement.</p>
      <div class="rv-chs">${chs.map(chRow).join('')}</div>
      <h3 style="margin-top:28px">Astuces</h3>
      <ul class="rv-tips">${tips.map(t => `<li>${t}</li>`).join('')}</ul>
      <h3 style="margin-top:28px">Vos erreurs en bref</h3>
      <p class="small muted">Pour chaque erreur, la bonne réponse et, quand elle existe, la première phrase de la justification. La correction complète est dans chaque onglet.</p>
      ${errBlocks}
    </div>`;
  }
  function bindReview(p) {
    const all = examMistakes(EXAM).filter(x => !x.ok);
    const errsOf = ch => all.filter(x => x.ch === ch);
    $$('[data-rvf]', p).forEach(b => b.onclick = () => openFicheFocus(b.dataset.rvf, errsOf(b.dataset.rvf)));
    $$('[data-rvp]', p).forEach(b => b.onclick = () => { const [ch, i] = b.dataset.rvp.split('|'); openFicheFocus(ch, errsOf(ch), +i); });
    const incs = [...new Set(all.map(x => x.q && ficheOf(x.q)).filter(Boolean))].sort((a, b) => (b.freq || 0) - (a.freq || 0));
    $$('[data-rvi]', p).forEach(b => b.onclick = () => openFiche(incs[+b.dataset.rvi]));
  }

  function resultPanel(p) {
    const ex = EXAM, sc = examScore();
    p.innerHTML = `<div class="card result-hero">
      <p class="eyebrow">Note de l'examen blanc</p>
      <div class="result-note">${fmt(sc.note)}<small> / 20</small></div>
      <p class="muted">Durée ${hms(Math.floor((ex.end - ex.start) / 1000))}</p>
      <div class="breakdown">${SECTIONS.filter(([k]) => sc.part[k]).map(([k, l]) => `<div class="card"><div class="stat-label" style="margin:0 0 6px">${l}</div>
        <div class="stat-value" style="font-size:1.4rem">${fmt(sc.pts[k])} / ${fmt(20 * WEIGHTS[k] / sc.totalW)}</div><div class="small muted">${fmt(sc.part[k].ok)} / ${sc.part[k].n} ${k === 'define' ? 'points' : 'justes'}</div></div>`).join('')}</div>
      <p class="small muted" style="margin-top:24px">Votre bilan (chapitres à revoir, astuces, erreurs expliquées) est juste en dessous ; la correction complète est dans chaque onglet. Pour les mots mystères, vous pouvez valider un synonyme exact avant d'enregistrer : la note se met à jour.</p>
      <div style="display:flex;gap:10px;justify-content:center;margin-top:20px;flex-wrap:wrap">
        ${ex.finalized ? '<span class="tag tag-module">Note enregistrée</span>' : '<button class="btn btn-accent" id="ex-final">Enregistrer la note</button>'}
        <button class="btn btn-ghost" id="ex-new">Nouvel examen</button>
      </div></div>${examReview(ex, sc)}`;
    bindReview(p);
    const fin = $('#ex-final');
    if (fin) fin.onclick = () => {
      ex.finalized = true;
      ex.qcm.forEach(({ q }) => record(q, ex.qcmAns[q.id] === q.a, { silent: true }));
      ex.vf.forEach(q => record(q, ex.vfAns[q.id] === q.a, { silent: true }));
      ex.tables.forEach(x => x.rows.forEach((r, ri) => record(r, x.store[ri] === r.r, { silent: true })));
      ex.words.forEach(d => record(d, !!ex.wordOk[d.id], { silent: true, as: 'word' }));
      ex.define.forEach(d => record(d, (ex.defScore[d.id] || 0) >= 0.5, { silent: true, as: 'write' }));
      S.stats.exams++; S.xp += 100;
      const note = Math.round(sc.note * 10) / 10;
      if (S.stats.bestNote == null || note > S.stats.bestNote) S.stats.bestNote = note;
      pushHistory('exam', `Examen blanc (${EX.timerMode === 'down' ? 'durée imposée' : 'chronomètre'})`, `${fmt(sc.note)} / 20`);
      checkBadges();
      resultPanel(p);
    };
    $('#ex-new').onclick = () => { if (cleanup) { cleanup(); cleanup = null; } EXAM = null; renderExamSetup(); };
  }

  /* ============================================================ RENDERS */
  const RENDER = {
    home: renderHome,
    training: renderTraining,
    exam: () => { if (EXAM && !EXAM.finalized && !$('#exam-run').hidden) return; renderExamSetup(); },
    competition: renderCompetition,
    fiches: renderFiches,
    runner: renderRunner,
    errors: renderErrors,
    collection: renderCollection,
    settings: renderSettings
  };

  // Un examen en cours n'est pas abandonné sans confirmation.
  const _go = go;
  go = function (view) {
    if (EXAM && !EXAM.finalized && currentView === 'exam' && view !== 'exam') {
      modal("Quitter l'examen ?", EXAM.submitted ? "La note n'est pas encore enregistrée : elle sera perdue." : "L'épreuve en cours sera abandonnée.", [{ label: 'Rester', cls: 'btn-ghost', value: false }, { label: 'Quitter', value: true }])
        .then(v => { if (v) { if (cleanup) { cleanup(); cleanup = null; } EXAM = null; _go(view); } });
      return;
    }
    _go(view);
  };

  /* ------------------------------------------------- typographie française */
  // Appliquée à tout texte affiché (y compris les réponses de Gemini) : espaces insécables avant « : ; ? ! % »,
  // entre un nombre et ce qui le suit (4 °C, 74 jours), dans les guillemets ; pas de coupure dans 6-8, T3-T4, IGF-1 ;
  // apostrophes typographiques. Les <option> sont exclues : leur texte sert de valeur dans les tableaux à relier.
  const NB = ' ', WJ = '⁠';
  const L_ = 'A-Za-zÀ-ÖØ-öø-ÿœŒæÆα-ωΑ-Ω';
  const TYPO = [
    [new RegExp(`([${L_}])'(?=[${L_}0-9])`, 'g'), '$1’'],
    [/[  ]?([;!?»])/g, (m, p, off, s) => off === 0 && m.length === 1 ? m : NB + p],
    [new RegExp(`([${L_}0-9)\\]])[ \\u00a0]?:(?=\\s|$)`, 'g'), '$1' + NB + ':'],
    [/(\d)[  ]?(%|‰)/g, '$1' + NB + '$2'],
    [/«[  ]?/g, '«' + NB],
    [/(\d) (?=\S)/g, '$1' + NB],
    [/[  ]\/ (?=\d)/g, NB + '/' + NB],
    [/([≈<>≤≥±×=~]) (?=\d)/g, '$1' + NB],
    [/(^|\s)([-−+]) (?=\d)/g, '$1$2' + NB],
    [/(\S) ([+=→↔×]) (?=\S)/g, '$1 $2' + NB],
    [/(^|[\s(])([àÀyô]|[A-ZÉ]\.?) (?=\S)/g, '$1$2' + NB],
    [/\b(p\.|Cours|cours|Question|question|Série|série|Tableau|Terme|type|Type|stade|zone|Zone|n°|J|Ap|B) (?=\d)/g, '$1' + NB],
    [/\bmm Hg\b/g, 'mm' + NB + 'Hg'],
    [/(\d)-(?=\d)/g, '$1' + WJ + '-' + WJ],
    [/(^|[\s(/])([^\s\-⁠]{1,4})-(?=[^\s⁠])/g, '$1$2' + WJ + '-' + WJ]
  ];
  const typo = s => TYPO.reduce((t, [re, to]) => t.replace(re, to), s);
  const TYPO_SKIP = /^(SCRIPT|STYLE|TEXTAREA|OPTION|SELECT|INPUT|DATALIST|CODE|PRE)$/;
  // Ordinaux (6e, 16-17e, 1er, 1re) : le suffixe passe en exposant.
  const ORD = /(\d)(er|re|e)(?=[\s ,;.)]|$)/g;
  // Texte coupé par une balise en ligne (« <b>Source</b> : … », « <b>12</b> jours ») : l'espace de tête du nœud suivant
  // devient insécable. Jamais après un élément en bloc, où une insécable de tête s'afficherait comme un décalage.
  const INLINE = /^(B|STRONG|I|EM|SPAN|A|SUP|SUB|SMALL|ABBR|MARK)$/;
  const fixText = n => {
    const p = n.parentNode;
    if (!p || TYPO_SKIP.test(p.nodeName)) return;
    let t = typo(n.data);
    const prev = n.previousSibling;
    if (t[0] === ' ' && prev && prev.nodeType === 1 && INLINE.test(prev.nodeName) && (/^ [;:!?»%‰]/.test(t) || /\d$/.test(prev.textContent))) t = NB + t.slice(1);
    // « 4 <b>°C</b> », « à <b>gauche</b> » : l'espace de fin reste avec ce qui suit dans la balise en ligne.
    const next = n.nextSibling;
    if (/(\d|(^|\s)[àÀyô]) $/.test(t) && next && next.nodeType === 1 && INLINE.test(next.nodeName)) t = t.slice(0, -1) + NB;
    if (t !== n.data) n.data = t;
    if (p.nodeName === 'SUP' || !ORD.test(n.data)) return;
    ORD.lastIndex = 0;
    const frag = document.createDocumentFragment(); let last = 0, m;
    while ((m = ORD.exec(n.data))) {
      frag.append(n.data.slice(last, m.index + 1));
      const s = document.createElement('sup'); s.className = 'ord'; s.textContent = m[2]; frag.append(s);
      last = m.index + m[0].length;
    }
    frag.append(n.data.slice(last));
    p.replaceChild(frag, n);
  };
  const fixTree = root => {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const list = []; while (w.nextNode()) list.push(w.currentNode);
    list.forEach(fixText);
  };
  fixTree(document.body);
  new MutationObserver(muts => muts.forEach(m => {
    if (m.type === 'characterData') fixText(m.target);
    else m.addedNodes.forEach(n => { if (n.nodeType === 3) fixText(n); else if (n.nodeType === 1 && !TYPO_SKIP.test(n.nodeName)) fixTree(n); });
  })).observe(document.body, { childList: true, subtree: true, characterData: true });

  $('#words-list').innerHTML = uniqueWords(HISTO.defs).map(d => `<option value="${esc(d.w)}">`).join('');
  go('home');
})();
