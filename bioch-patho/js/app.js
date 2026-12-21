/* BIOCH PATHO : synthèse par chapitre, exercices, grande question ouverte, 10 petites questions, aide Gemini. */
(function () {
  const $ = s => document.querySelector(s);
  const STORE = Gemini.STORE;
  const N_SHORT = 10;
  const MIX = { 1: 4, 2: 3, 3: 3 }; // composition visée d'une série de petites questions

  /* ---------- État persistant (localStorage) ---------- */
  function load() { try { return JSON.parse(localStorage.getItem(STORE) || '{}'); } catch (e) { return {}; } }
  let state = Object.assign({ settings: {}, chapter: null, stats: {} }, load());
  function save() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {} }
  function stat(id) { return state.stats[id] || (state.stats[id] = { open: [], short: [] }); }

  /* ---------- Utilitaires ---------- */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const plain = html => { const d = document.createElement('div'); d.innerHTML = html; d.querySelectorAll('svg').forEach(s => s.remove()); return d.textContent.replace(/\s+/g, ' ').trim(); };
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2600); }
  /* Bouton occupé avec compteur de secondes ; renvoie la fonction qui le libère. */
  function busy(b, label) {
    const html = b.innerHTML, t0 = Date.now(); b.disabled = true;
    const show = () => { b.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${label} ${Math.round((Date.now() - t0) / 1000)} s`; };
    show(); const tick = setInterval(show, 500);
    return () => { clearInterval(tick); b.disabled = false; b.innerHTML = html; };
  }
  const lvlTag = l => `<span class="lvl lvl-${l}">${BP.LVL[l]}</span>`;

  /* ---------- Progression par chapitre et carnet d'erreurs (localStorage) ----------
     state.prog[id] : étapes cochées du parcours ; state.errs : questions notées « Faux », retirées quand on les réussit ;
     state.plan : séances terminées ; state.exams : scores des examens blancs. */
  state.prog = state.prog || {}; state.errs = state.errs || []; state.plan = state.plan || {}; state.exams = state.exams || [];
  const prog = id => state.prog[id] || (state.prog[id] = {});
  function logAns(c, q, a, ok) {
    const k = plain(q).slice(0, 200);
    state.errs = state.errs.filter(e => e.k !== k);
    if (!ok) state.errs.push({ k, c: c.id, q, a, d: Date.now() });
    save();
  }

  /* ---------- Correction des réponses courtes par Gemini (toutes les listes de petites questions) ----------
     Chaque .sq-item porte data-gk (question, réponse officielle, chapitre), un champ input.sq, un bouton .gem-grade,
     un bouton « Réponse » (data-show, data-ashow, data-xshow ou data-eshow) et des boutons Juste / Faux (data-v).
     Gemini rend un verdict ; l'app affiche la réponse officielle et note l'item comme si l'étudiante avait cliqué
     (« partiel » compte comme Faux : la question va au carnet d'erreurs). */
  const GQ = new Map(); let gqN = 0;
  const gk = (q, a, c) => { const k = 'g' + (gqN++); GQ.set(k, { q, a, c }); return k; };
  const GEM_BTN = '<button class="btn small accent gem-grade" type="button" title="Gemini compare votre réponse à la réponse officielle"><i class="fa-solid fa-wand-magic-sparkles"></i> Corriger avec Gemini</button>';
  const VERD = { juste: ['Juste', 'v-ok'], partiel: ['Partiellement juste', 'v-mid'], faux: ['Faux', 'v-ko'] };
  function gqCtx(item) {
    const d = GQ.get(item.dataset.gk) || {}, c = d.c || cur;
    const mine = (item.querySelector('input.sq') || {}).value || '', v = item.querySelector('.gem-verdict .ai-box');
    return `Chapitre ${c.num} : ${plain(c.title)}
Type : petite question d'examen (1 point)
Question : ${plain(d.q || '')}
Réponse officielle : ${plain(d.a || '')}
Réponse de l'étudiante : ${mine.trim() || '(aucune)'}${v ? '\nCorrection de Gemini : ' + plain(v.innerHTML) : ''}`;
  }
  document.addEventListener('click', async e => {
    const b = e.target.closest('.gem-grade'); if (!b) return;
    const item = b.closest('.sq-item'), d = item && GQ.get(item.dataset.gk); if (!d) return;
    if (needKey()) return;
    const ans = (item.querySelector('input.sq') || {}).value || '';
    if (!ans.trim()) { toast('Écrivez d\'abord votre réponse'); return; }
    const done = busy(b, 'Correction…');
    try {
      const r = await Gemini.gradeShort({ question: plain(d.q), official: plain(d.a), answerText: ans });
      const [lab, cls] = VERD[r.verdict];
      item.querySelector('.gem-verdict').innerHTML = `<div class="ai-box ${cls}"><span class="who">Correction de Gemini : ${lab}</span>${esc(r.comment)}</div>`;
      const show = item.querySelector('[data-show],[data-ashow],[data-xshow],[data-eshow]'); if (show) show.click();
      const mk = item.querySelector(`[data-v="${r.verdict === 'juste' ? 1 : 0}"]`); if (mk) mk.click();
      b.remove(); return;
    } catch (err) { toast(err.message); }
    done();
  });
  function needKey() {
    if (Gemini.available()) return false;
    modal(`<h3>Clé Gemini nécessaire</h3><p class="note">Cette fonction utilise Gemini. Enregistrez d'abord votre clé (gratuite) dans les Réglages.</p>
      <div class="row" style="margin-top:18px"><button class="btn primary" data-act="settings">Ouvrir les réglages</button><button class="btn" data-act="close">Fermer</button></div>`,
      { settings: () => openSettings() });
    return true;
  }

  /* ---------- Modale maison (pas d'alert / confirm natifs) ---------- */
  function modal(html, actions = {}) {
    const root = $('#modalRoot');
    root.innerHTML = `<div class="modal-bg"><div class="modal">${html}</div></div>`;
    const bg = root.firstChild;
    const close = () => { root.innerHTML = ''; };
    bg.addEventListener('click', e => {
      if (e.target === bg) return close();
      const pb = e.target.closest('[data-pal]');
      if (pb) { Palettes.choose(pb.dataset.pal); bg.querySelectorAll('.pal').forEach(x => x.classList.toggle('on', x === pb)); return; }
      const b = e.target.closest('[data-act]'); if (!b) return;
      const a = b.dataset.act;
      if (a === 'close') return close();
      if (actions[a]) { const keep = actions[a](bg, close); if (keep !== true) close(); }
    });
    return bg;
  }

  /* ---------- Thème ---------- */
  function setThemeIcon() { $('#btnTheme').innerHTML = `<i class="fa-solid fa-${document.documentElement.dataset.theme === 'dark' ? 'sun' : 'moon'}"></i>`; }
  $('#btnTheme').onclick = () => {
    const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = t; try { localStorage.setItem('biochPathoTheme', t); } catch (e) {}
    Palettes.apply(); setThemeIcon();
  };
  setThemeIcon();

  /* ---------- Réglages ---------- */
  function openSettings() {
    const s = state.settings;
    const bg = modal(`<h3>Réglages</h3>
      <p class="note">La clé Gemini sert uniquement aux boutons « Gemini ». Elle reste dans ce navigateur et n'est jamais écrite dans les fichiers de l'application.
      Clé gratuite : <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener"><span class="nw">aistudio.google.com/apikey</span></a> (<span class="nw">Create API key</span>).</p>
      <label>Couleurs de l'application</label><div class="pal-grid">${Object.keys(Palettes.P).map(k => { const p = Palettes.P[k]; return `<button class="pal${k === Palettes.current() ? ' on' : ''}" data-pal="${k}" title="${esc(p.desc)}"><div class="sw" style="background:linear-gradient(135deg, ${p.accent}, ${p.primary})"></div><b>${esc(p.name)}</b><span>${esc(p.desc)}</span></button>`; }).join('')}</div>
      <label for="stKey">Clé API Gemini (propre à ce cours)</label><input id="stKey" type="password" autocomplete="off" value="${esc(s.geminiKey || '')}">
      <label for="stModel">Modèle (laisser vide = <span class="nw">${Gemini.DEFAULT_MODEL}</span>)</label><input id="stModel" value="${esc(s.geminiModel || '')}">
      <div class="row" style="margin-top:20px"><button class="btn primary" data-act="save">Enregistrer</button><button class="btn" data-act="test">Tester la connexion</button><button class="btn" data-act="reset">Effacer les scores</button><button class="btn" data-act="close">Fermer</button></div>
      <p class="note" id="stMsg"></p>
      <label>Ma progression</label>
      <p class="note">Elle est enregistrée dans ce navigateur. Pour la transférer (ordinateur → tablette, version locale → site), exportez-la ici puis importez le fichier sur l'autre appareil. La clé Gemini n'est jamais incluse.</p>
      <div class="row"><button class="btn" data-act="export"><i class="fa-solid fa-download"></i> Exporter ma progression</button><button class="btn" data-act="import"><i class="fa-solid fa-upload"></i> Importer</button></div>
      <input type="file" id="stImport" accept=".json,application/json" hidden>`, {
      save: bg => { s.geminiKey = bg.querySelector('#stKey').value.trim(); s.geminiModel = bg.querySelector('#stModel').value.trim(); save(); toast('Réglages enregistrés'); if (!$('#planView').classList.contains('hidden')) renderPlan(); },
      test: bg => {
        s.geminiKey = bg.querySelector('#stKey').value.trim(); s.geminiModel = bg.querySelector('#stModel').value.trim(); save();
        const m = bg.querySelector('#stMsg'), done = busy(bg.querySelector('[data-act="test"]'), 'Test…'); m.textContent = '';
        Gemini.test().then(r => { m.textContent = r.ok ? 'Connexion réussie (modèle ' + r.model + ').' : 'Réponse inattendue.'; }).catch(e => { m.textContent = e.message; }).finally(done);
        return true;
      },
      reset: () => { state.stats = {}; save(); renderPicker(); toast('Scores effacés'); },
      export: () => { exportProgress(); return true; },
      import: bg => { bg.querySelector('#stImport').click(); return true; }
    });
    bg.querySelector('#stImport').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) importProgress(f); };
  }

  /* ---------- Export / import de la progression (sans la clé Gemini) ---------- */
  function exportProgress() {
    const copie = JSON.parse(JSON.stringify(state));
    if (copie.settings) { delete copie.settings.geminiKey; }
    const blob = new Blob([JSON.stringify({ app: 'biochPatho', format: 1, date: new Date().toISOString(), state: copie })], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = 'biochpatho-progression-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    toast('Progression exportée');
  }
  function importProgress(f) {
    f.text().then(t => {
      let j; try { j = JSON.parse(t); } catch (e) { j = null; }
      if (!j || j.app !== 'biochPatho' || !j.state || typeof j.state !== 'object') { toast('Ce fichier n\'est pas une progression BIOCH PATHO'); return; }
      const quand = new Date(j.date).toLocaleDateString('fr-BE');
      modal(`<h3>Importer la progression ?</h3><p class="note">La progression actuelle de cet appareil sera remplacée par celle exportée le ${esc(quand)}. Votre clé Gemini et vos réglages actuels sont conservés.</p>
        <div class="row" style="margin-top:18px"><button class="btn primary" data-act="ok">Importer</button><button class="btn" data-act="close">Annuler</button></div>`, {
        ok: () => {
          const garde = state.settings || {};
          state = Object.assign({ settings: {}, chapter: null, stats: {}, prog: {}, errs: [], plan: {}, exams: [] }, j.state);
          state.settings = Object.assign({}, j.state.settings || {}, { geminiKey: garde.geminiKey || '', geminiModel: garde.geminiModel || '' });
          save(); toast('Progression importée'); setTimeout(() => location.reload(), 700);
        }
      });
    });
  }
  $('#btnSettings').onclick = openSettings;

  /* ---------- Sélecteur de chapitre ---------- */
  const chapters = BP.list();
  let cur = null;
  function renderPicker() {
    const sel = $('#chSel');
    sel.innerHTML = chapters.map(c => {
      const st = state.stats[c.id], last = st && st.short.length ? ` · dernier score ${st.short[st.short.length - 1]}/10` : '';
      return `<option value="${c.id}">${esc(c.num)}. ${plain(c.title)}${last}</option>`;
    }).join('');
    if (cur) sel.value = cur.id;
  }
  $('#chSel').onchange = e => show(e.target.value);

  function chipsHTML(c) {
    const n = 4 - c.prio, dots = [1, 2, 3].map(i => `<i class="${i <= n ? 'on' : ''}"></i>`).join('');
    const st = state.stats[c.id];
    return `<span class="chip"><span class="dots">${dots}</span> Priorité examen</span>
      <span class="chip"><i class="fa-solid fa-chart-simple"></i> ≈ ${c.freq} % des points d'examen</span>
      <span class="chip"><i class="fa-solid fa-list-check"></i> ${c.short.length} petites · ${c.open.length} grandes · ${c.exercises.length} exercices</span>
      ${st && st.short.length ? `<span class="chip"><i class="fa-solid fa-trophy"></i> Dernière série : ${st.short[st.short.length - 1]}/10</span>` : ''}`;
  }

  /* ---------- Sommaire latéral ---------- */
  function buildToc() {
    const hs = [...document.querySelectorAll('#synth h3')];
    hs.forEach((h, i) => { h.id = 'h' + i; });
    $('#toc').innerHTML = `<a class="big" href="#secGuide"><i class="fa-solid fa-compass"></i> Par où commencer</a><div class="sep"></div><h4>Synthèse</h4>${hs.map(h => `<a href="#${h.id}">${esc(h.dataset.t || h.textContent)}${h.dataset.p ? ` <span class="prio p${h.dataset.p}">${'★'.repeat(+h.dataset.p)}</span>` : ''}</a>`).join('')}
      <div class="sep"></div>
      ${((BP.ANN || {})[cur.id] || []).length ? '<a class="big" href="#secAnn"><i class="fa-solid fa-clock-rotate-left"></i> Annales vérifiées</a>' : ''}
      <a class="big" href="#secEx"><i class="fa-solid fa-flask"></i> Exercices résolus</a>
      <a class="big" href="#secOpen"><i class="fa-solid fa-pen-nib"></i> Grande question</a>
      <a class="big" href="#secShort"><i class="fa-solid fa-list-check"></i> 10 petites questions</a>`;
  }
  function onScroll() {
    const h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    $('#readbar').style.width = (max > 0 ? 100 * h.scrollTop / max : 0) + '%';
    const targets = [...document.querySelectorAll('#secGuide, #synth h3, #secAnn, #secEx, #secOpen, #secShort')];
    let active = null;
    targets.forEach(t => { if (t.getBoundingClientRect().top < 140) active = t.id; });
    document.querySelectorAll('#toc a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + active));
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  function show(id) {
    cur = BP.get(id) || chapters[0];
    state.chapter = cur.id; save();
    $('#chSel').value = cur.id;
    $('#chNum').textContent = 'Chapitre ' + cur.num;
    $('#chTitle').innerHTML = cur.title;
    $('#chChips').innerHTML = chipsHTML(cur);
    $('#chMeta').textContent = 'Source : ' + cur.src;
    // Synthèse PDF du chapitre (générée depuis print_chapitre.html, voir docs/chapitres).
    const pdf = `docs/chapitres/Synthese_ch${cur.num}_${cur.id}.pdf`;
    $('#chPdf').href = pdf; $('#chPdfDl').href = pdf; $('#chPdfDl').setAttribute('download', `BIOCH_PATHO_chapitre_${cur.num}.pdf`);
    $('#synth').innerHTML = cur.synth;
    $('#synth').querySelectorAll('table.tbl').forEach(t => { const w = document.createElement('div'); w.className = 'tbl-wrap'; t.replaceWith(w); w.appendChild(t); });
    BP.enrichSynth($('#synth'), cur.id);
    $('#synthAI').innerHTML = '';
    renderGuide();
    renderAnn();
    buildToc();
    renderEx();
    openDeck = shuffle(cur.open.map((_, i) => i)).sort((a, b) => cur.open[b].lvl - cur.open[a].lvl);
    openPos = 0; renderOpen(cur.open[openDeck[0]]);
    drawShort();
    window.scrollTo({ top: 0 });
    onScroll();
  }

  /* ---------- Exercices résolus ---------- */
  function renderEx() {
    const list = cur.exercises.map((x, i) => ({ x, i })).sort((a, b) => a.x.lvl - b.x.lvl);
    $('#exList').innerHTML = list.length ? list.map(({ x, i }, k) => `
      <div class="ex"><div class="ex-h">${lvlTag(x.lvl)}<h4>${k + 1}. ${x.t}</h4></div><div class="q">${x.q}</div>
      <button class="btn small" data-ex="${i}" style="margin-top:14px"><i class="fa-solid fa-eye"></i> Voir le corrigé</button>
      <div class="ans hidden" id="exA${i}">${x.a}<div class="gem-host" id="exG${i}"></div></div></div>`).join('') : '<p class="meta">Pas d\'exercice pour ce chapitre.</p>';
    $('#exList').querySelectorAll('[data-ex]').forEach(b => b.onclick = () => {
      const a = document.getElementById('exA' + b.dataset.ex); a.classList.toggle('hidden');
      const g = document.getElementById('exG' + b.dataset.ex);
      if (!g.dataset.on) { g.dataset.on = '1'; const x = cur.exercises[+b.dataset.ex]; askGemini(g, () => exContext(x)); }
      b.innerHTML = a.classList.contains('hidden') ? '<i class="fa-solid fa-eye"></i> Voir le corrigé' : '<i class="fa-solid fa-eye-slash"></i> Masquer';
    });
  }

  /* ---------- Gemini : explications et questions de suivi (reprise de l'app ANAT) ---------- */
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
  const chapCtx = () => `Chapitre ${cur.num} : ${plain(cur.title)}`;
  function exContext(x) {
    return `${chapCtx()}
Type : exercice résolu (${BP.LVL[x.lvl]})
Énoncé : ${plain(x.t)}. ${plain(x.q)}
Corrigé officiel de l'application : ${plain(x.a)}
Réponse de l'étudiante : non saisie (elle a cherché sur papier puis lu le corrigé)`;
  }
  function shortContext(i) {
    const x = shortSet[i], mine = (document.querySelector(`#sq${i} input`) || {}).value || '';
    const mk = marks[i] === true ? 'juste' : marks[i] === false ? 'fausse' : 'pas encore évaluée';
    return `${chapCtx()}
Type : petite question d'examen (1 point, niveau ${BP.LVL[x.lvl || 2]})
Question : ${plain(x.q)}
Réponse officielle : ${plain(x.a)}
Réponse de l'étudiante : ${mine.trim() || '(aucune)'}
Correction de l'application : réponse officielle affichée ; auto-évaluation de l'étudiante : ${mk}`;
  }
  function openContext(q) {
    const checked = q.grid.map((g, i) => { const c = document.getElementById('g' + i); return `${i + 1}. ${plain(g)} : ${c && c.checked ? 'présent' : 'absent'}`; });
    const fb = document.querySelector('#gradeFb .ai-box');
    return `${chapCtx()}
Type : grande question ouverte (5 points)
Question : ${plain(q.q)}
Grille de correction officielle (avec ce qui est coché dans la réponse de l'étudiante) :
${checked.join('\n')}
Réponse de l'étudiante : ${($('#openAns') || {}).value || '(pas encore rédigée)'}${fb ? '\nAppréciation de la correction automatique : ' + plain(fb.innerHTML) : ''}`;
  }
  /* host : conteneur ; ctxFn : contexte envoyé ; opts.free : pas de première question automatique, opts.first : texte de départ. */
  function askGemini(host, ctxFn, opts = {}) {
    if (!host) return;
    host.innerHTML = `<div class="gem">
      ${opts.free ? '' : '<button type="button" class="btn small gem-ask"><i class="fa-solid fa-wand-magic-sparkles"></i> Demander plus d\'explications à Gemini</button>'}
      <div class="gem-thread" hidden></div>
      <form class="gem-form" ${opts.free ? '' : 'hidden'}><input class="sq" placeholder="${opts.free ? 'Posez votre question sur ce chapitre à Gemini…' : 'Posez une question de suivi à Gemini…'}" autocomplete="off"><button class="btn small primary" type="submit"><i class="fa-solid fa-paper-plane"></i></button></form>
    </div>`;
    const thread = host.querySelector('.gem-thread'), form = host.querySelector('.gem-form'), btn = host.querySelector('.gem-ask');
    const hist = [];
    const bubble = (cls, html) => { const b = document.createElement('div'); b.className = 'gem-msg ' + cls; b.innerHTML = html; thread.appendChild(b); return b; };
    const noKey = () => {
      thread.hidden = false;
      thread.innerHTML = `<div class="gem-msg ai">Pour utiliser Gemini, collez votre clé gratuite dans <b>Réglages</b> (une minute, avec votre compte Google). <button type="button" class="btn small gem-open">Ouvrir les réglages</button></div>`;
      thread.querySelector('.gem-open').onclick = openSettings;
    };
    const send = async (text, label) => {
      if (!Gemini.available()) return noKey();
      thread.hidden = false;
      bubble('me', esc(label || text));
      hist.push({ role: 'user', text });
      const wait = bubble('ai', `<div class="gem-body"></div><div class="gem-status"><span class="gem-dots"><i></i><i></i><i></i></span> <span class="gem-st">Connexion à Gemini…</span> <span class="gem-sec">0 s</span> <button type="button" class="gem-cancel">Annuler</button></div>`);
      const body = wait.querySelector('.gem-body'), st = wait.querySelector('.gem-st'), sec = wait.querySelector('.gem-sec'), status = wait.querySelector('.gem-status');
      const ctrl = new AbortController();
      wait.querySelector('.gem-cancel').onclick = () => ctrl.abort();
      const t0 = Date.now();
      const tick = setInterval(() => { sec.textContent = Math.round((Date.now() - t0) / 1000) + ' s'; }, 500);
      form.querySelector('button').disabled = true;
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
      } catch (e) { hist.pop(); status.remove(); wait.classList.add('err'); body.textContent = e.message; if (!hist.length && btn) btn.hidden = false; }
      clearInterval(tick);
      form.querySelector('button').disabled = false;
    };
    if (btn) btn.onclick = () => {
      if (!Gemini.available()) return noKey();
      btn.hidden = true;
      send("Je n'ai pas bien compris cette correction. Peux-tu m'expliquer plus en détail le raisonnement, avec un repère simple pour retenir ?", "Pouvez-vous m'expliquer plus en détail ?");
    };
    form.onsubmit = e => { e.preventDefault(); const i = form.querySelector('input'); const v = i.value.trim(); if (!v) return; i.value = ''; send(v); };
    if (opts.first) send(opts.first, opts.firstLabel);
  }

  $('#btnAskSynth').onclick = () => {
    const sel = String(window.getSelection() || '').trim();
    const host = $('#synthAI');
    askGemini(host, () => `${chapCtx()}
Type : question libre sur la synthèse du chapitre
Synthèse officielle du cours :
${plain(cur.synth).slice(0, 12000)}`, { free: true, first: sel ? `Explique-moi plus en détail ce passage du cours : « ${sel} »` : '', firstLabel: sel ? `Expliquer : « ${sel.slice(0, 120)}${sel.length > 120 ? '…' : ''} »` : '' });
    host.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (!sel) { const i = host.querySelector('input'); if (i) i.focus(); }
  };

  /* ---------- Grande question ouverte ---------- */
  let openDeck = [], openPos = 0;
  function renderOpen(q) {
    if (!q) { $('#openBox').innerHTML = '<p class="meta">Banque vide pour ce chapitre.</p>'; return; }
    const pos = q.ai ? 'Question générée par Gemini' : `Question ${openPos + 1} / ${cur.open.length} de la banque`;
    $('#openBox').innerHTML = `
      <div class="row">${lvlTag(q.lvl || 2)}<span class="src">${pos}${q.src && !q.ai ? ' · ' + esc(q.src) : ''}</span></div>
      <div class="q-big">${q.q}</div>
      <textarea id="openAns" placeholder="Rédigez votre réponse comme à l'examen : plan, mécanismes enchaînés, valeurs chiffrées, schéma décrit en mots…"></textarea>
      <div class="row" style="margin-top:14px">
        <button class="btn primary" id="btnGrid"><i class="fa-solid fa-list-ol"></i> Grille de correction</button>
        <button class="btn accent" id="btnGrade"><i class="fa-solid fa-wand-magic-sparkles"></i> Corriger avec Gemini</button>
      </div>
      <div id="gridBox" class="hidden">
        <p class="meta" style="margin-top:20px">Cochez les éléments réellement présents et exacts dans votre réponse.</p>
        <ul class="grid-list">${q.grid.map((g, i) => `<li><input type="checkbox" id="g${i}"><label for="g${i}">${g}<span class="cm" id="gc${i}"></span></label></li>`).join('')}</ul>
        <div class="row"><span class="score" id="openScore"></span><button class="btn small" id="btnSaveOpen">Enregistrer ce score</button></div>
        <div id="gradeFb"></div>
        <div id="openAI"></div>
      </div>`;
    const upd = () => {
      let n = 0; q.grid.forEach((_, i) => { const c = document.getElementById('g' + i); c.closest('li').classList.toggle('ok', c.checked); if (c.checked) n++; });
      $('#openScore').textContent = `${n} / ${q.grid.length} éléments · ${(5 * n / q.grid.length).toFixed(1).replace('.', ',')} / 5`;
      return n;
    };
    $('#gridBox').addEventListener('change', upd); upd();
    const showGrid = () => { $('#gridBox').classList.remove('hidden'); const h = $('#openAI'); if (!h.dataset.on) { h.dataset.on = '1'; askGemini(h, () => openContext(q)); } };
    $('#btnGrid').onclick = showGrid;
    $('#btnSaveOpen').onclick = () => { stat(cur.id).open.push(Math.round(5 * upd() / q.grid.length * 10) / 10); save(); toast('Score enregistré'); };
    $('#btnGrade').onclick = async () => {
      if (needKey()) return;
      const ans = $('#openAns').value;
      if (!ans.trim()) return toast('Rédigez d\'abord une réponse');
      const done = busy($('#btnGrade'), 'Correction…');
      try {
        const r = await Gemini.grade({ question: plain(q.q), grid: q.grid.map(g => ({ item: plain(g) })), answerText: ans });
        showGrid();
        r.checks.forEach((c, i) => { document.getElementById('g' + i).checked = c; document.getElementById('gc' + i).textContent = r.comments[i]; });
        upd();
        $('#gradeFb').innerHTML = `<div class="ai-box"><span class="who">Appréciation de Gemini</span>${esc(r.feedback)}</div><p class="note">Gemini pré-coche la grille : vérifiez et ajustez avant d'enregistrer.</p>`;
      } catch (e) { toast(e.message); }
      done();
    };
  }
  $('#btnOpenNext').onclick = () => {
    if (!cur.open.length) return;
    openPos = (openPos + 1) % openDeck.length;
    renderOpen(cur.open[openDeck[openPos]]);
  };
  $('#btnOpenGen').onclick = async () => {
    if (needKey()) return;
    const done = busy($('#btnOpenGen'), 'Génération…');
    try { renderOpen(await Gemini.newOpen(plain(cur.title), plain(cur.synth).slice(0, 14000), cur.open.map(o => plain(o.q)))); }
    catch (e) { toast(e.message); }
    done();
  };

  /* ---------- 10 petites questions (tirage mélangé par niveau) ---------- */
  let shortSet = [], marks = [], saved = false;
  function drawShort() {
    const by = { 1: shuffle(cur.short.filter(q => q.lvl === 1)), 2: shuffle(cur.short.filter(q => q.lvl === 2)), 3: shuffle(cur.short.filter(q => q.lvl === 3)) };
    let pick = [];
    [3, 2, 1].forEach(l => { pick = pick.concat(by[l].splice(0, MIX[l])); });
    const rest = shuffle([].concat(by[1], by[2], by[3]));
    while (pick.length < N_SHORT && rest.length) pick.push(rest.shift());
    shortSet = pick.sort((a, b) => a.lvl - b.lvl);
    renderShort();
  }
  function renderShort() {
    marks = shortSet.map(() => null); saved = false;
    $('#shortBox').innerHTML = shortSet.map((x, i) => `
      <div class="sq-item" id="sq${i}" data-gk="${gk(x.q, x.a, cur)}">
        <div class="sq-top"><span class="num">QUESTION ${i + 1}</span>${lvlTag(x.lvl || 2)}${x.ai ? '<span class="src">générée</span>' : ''}</div>
        <div class="qtxt">${x.q}</div>
        <input class="sq" placeholder="Votre réponse">
        <div class="row" style="margin-top:12px">
          <button class="btn small" data-show="${i}"><i class="fa-solid fa-eye"></i> Réponse</button>${GEM_BTN}
          <span class="row mk hidden" id="mk${i}"><button class="btn small" data-mark="${i}" data-v="1"><i class="fa-solid fa-check"></i> Juste</button>
          <button class="btn small" data-mark="${i}" data-v="0"><i class="fa-solid fa-xmark"></i> Faux</button></span>
        </div>
        <div class="gem-verdict"></div><div class="ans hidden" id="sa${i}">${x.a}</div>
        <div class="gem-host" id="sai${i}"></div>
      </div>`).join('') + `<div class="scorebar"><span id="shortScore">Corrigez-vous question par question.</span><span id="shortCount"></span></div>`;
    $('#shortBox').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.show) { const i = +b.dataset.show; document.getElementById('sa' + i).classList.remove('hidden'); document.getElementById('mk' + i).classList.remove('hidden'); b.remove(); askGemini(document.getElementById('sai' + i), () => shortContext(i)); }
      if (b.dataset.mark) {
        const i = +b.dataset.mark; marks[i] = b.dataset.v === '1';
        if (!shortSet[i].ai) logAns(cur, shortSet[i].q, shortSet[i].a, marks[i]);
        const it = document.getElementById('sq' + i); it.classList.toggle('good', marks[i]); it.classList.toggle('bad', !marks[i]);
        updShort();
      }
    };
    updShort();
  }
  function updShort() {
    const done = marks.filter(m => m !== null).length, ok = marks.filter(m => m).length;
    $('#shortCount').textContent = `${done} / ${shortSet.length} corrigées`;
    if (done) $('#shortScore').textContent = `Score : ${ok} / ${done}`;
    if (done === shortSet.length && shortSet.length && !saved) {
      saved = true; stat(cur.id).short.push(ok); save(); renderPicker(); $('#chChips').innerHTML = chipsHTML(cur); renderGuide();
      $('#shortScore').textContent = `Série terminée : ${ok} / ${shortSet.length}`;
    }
  }
  $('#btnShortNext').onclick = drawShort;
  $('#btnShortGen').onclick = async () => {
    if (needKey()) return;
    const done = busy($('#btnShortGen'), 'Génération…');
    try { shortSet = (await Gemini.newShort(plain(cur.title), plain(cur.synth).slice(0, 14000), N_SHORT)).map(q => Object.assign({ lvl: 2 }, q)); renderShort(); }
    catch (e) { toast(e.message); }
    done();
  };

  /* ---------- Entraînement sur plusieurs chapitres ----------
     On coche des chapitres, on choisit le type (petites questions, grandes questions, exercices) et le nombre :
     la session mélange les questions de tous les chapitres cochés. */
  const MT = Object.assign({ chs: [], type: 'short', n: 10 }, state.multi || {});
  const MT_TYPES = {
    short: { label: 'Petites questions', icon: 'fa-list-check', pool: c => c.short, counts: [10, 20, 30, 0] },
    open: { label: 'Grandes questions', icon: 'fa-pen-nib', pool: c => c.open, counts: [1, 3, 5, 0] },
    ex: { label: 'Exercices résolus', icon: 'fa-flask', pool: c => c.exercises, counts: [3, 5, 10, 0] }
  };
  const ctxOf = c => `Chapitre ${c.num} : ${plain(c.title)}`;
  function multiOpen() {
    $('#planView').classList.add('hidden');
    $('.hero').classList.add('hidden'); $('.layout').classList.add('hidden'); $('#multiView').classList.remove('hidden');
    renderMultiSetup(); window.scrollTo({ top: 0 });
  }
  function multiClose() {
    $('#multiView').classList.add('hidden'); $('.hero').classList.remove('hidden'); $('.layout').classList.remove('hidden');
    window.scrollTo({ top: 0 }); onScroll();
  }
  const multiPool = () => (MT.chs.length ? chapters.filter(c => MT.chs.includes(c.id)) : chapters)
    .flatMap(c => MT_TYPES[MT.type].pool(c).map(x => ({ c, x })));
  function renderMultiSetup() {
    const T = MT_TYPES[MT.type];
    if (!T.counts.includes(MT.n)) MT.n = T.counts[0];
    $('#multiView').innerHTML = `
      <div class="panel-h"><div><div class="eyebrow">Entraînement</div><h2 class="sec-title">Plusieurs chapitres à la fois</h2>
        <p class="meta">Cochez les chapitres à mélanger (aucun coché = tout le cours), puis le type de questions.</p></div>
        <button class="btn small" id="mtBack"><i class="fa-solid fa-arrow-left"></i> Retour au chapitre</button></div>
      <div class="mlabel">1. Chapitres</div>
      <div class="mchips" id="mtChs"><button class="mchip${MT.chs.length ? '' : ' on'}" data-c="">Tout le cours</button>${chapters.map(c =>
        `<button class="mchip${MT.chs.includes(c.id) ? ' on' : ''}" data-c="${c.id}">${esc(c.num)}. ${plain(c.title)} <span class="mn">${T.pool(c).length}</span></button>`).join('')}</div>
      <div class="mlabel">2. Type de questions</div>
      <div class="mseg" id="mtType">${Object.entries(MT_TYPES).map(([k, t]) => `<button data-t="${k}" class="${k === MT.type ? 'on' : ''}"><i class="fa-solid ${t.icon}"></i> ${t.label}</button>`).join('')}</div>
      <div class="mlabel">3. Nombre</div>
      <div class="mseg" id="mtN">${T.counts.map(n => `<button data-n="${n}" class="${n === MT.n ? 'on' : ''}">${n || 'Toutes'}</button>`).join('')}</div>
      <div class="row" style="margin-top:26px"><button class="btn primary" id="mtGo"><i class="fa-solid fa-play"></i> Commencer</button><span class="meta" id="mtInfo"></span></div>
      <div id="mtRun"></div>`;
    const info = () => { const p = multiPool(), n = MT.n ? Math.min(MT.n, p.length) : p.length;
      $('#mtInfo').textContent = `${p.length} disponibles · ${n} dans la session`; $('#mtGo').disabled = !n; };
    $('#mtBack').onclick = multiClose;
    $('#mtChs').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; const v = b.dataset.c;
      MT.chs = !v ? [] : MT.chs.includes(v) ? MT.chs.filter(x => x !== v) : [...MT.chs, v];
      if (MT.chs.length === chapters.length) MT.chs = [];
      $('#mtChs').querySelectorAll('[data-c]').forEach(x => x.classList.toggle('on', x.dataset.c ? MT.chs.includes(x.dataset.c) : !MT.chs.length)); info(); };
    $('#mtType').onclick = e => { const b = e.target.closest('[data-t]'); if (b) { MT.type = b.dataset.t; renderMultiSetup(); } };
    $('#mtN').onclick = e => { const b = e.target.closest('[data-n]'); if (!b) return; MT.n = +b.dataset.n;
      $('#mtN').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); info(); };
    $('#mtGo').onclick = () => {
      state.multi = { chs: MT.chs, type: MT.type, n: MT.n }; save();
      let items = shuffle(multiPool()); if (MT.n) items = items.slice(0, MT.n);
      if (MT.type === 'short') items.sort((a, b) => (a.x.lvl || 2) - (b.x.lvl || 2));
      ({ short: runMultiShort, open: runMultiOpen, ex: runMultiEx })[MT.type](items);
      $('#mtRun').scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    info();
  }
  const chTag = c => `<span class="mtag">${esc(c.num)}. ${plain(c.title)}</span>`;
  function runMultiShort(items) {
    const marks = items.map(() => null);
    $('#mtRun').innerHTML = items.map(({ c, x }, i) => `
      <div class="sq-item" id="msq${i}" data-gk="${gk(x.q, x.a, c)}">
        <div class="sq-top"><span class="num">QUESTION ${i + 1}</span>${lvlTag(x.lvl || 2)}${chTag(c)}</div>
        <div class="qtxt">${x.q}</div>
        <input class="sq" placeholder="Votre réponse">
        <div class="row" style="margin-top:12px"><button class="btn small" data-show="${i}"><i class="fa-solid fa-eye"></i> Réponse</button>${GEM_BTN}
          <span class="row mk hidden" id="mmk${i}"><button class="btn small" data-mark="${i}" data-v="1"><i class="fa-solid fa-check"></i> Juste</button>
          <button class="btn small" data-mark="${i}" data-v="0"><i class="fa-solid fa-xmark"></i> Faux</button></span></div>
        <div class="gem-verdict"></div><div class="ans hidden" id="msa${i}">${x.a}</div><div class="gem-host" id="msai${i}"></div>
      </div>`).join('') + `<div class="scorebar"><span id="msScore">Corrigez-vous question par question.</span><span id="msCount"></span></div>`;
    const upd = () => {
      const done = marks.filter(m => m !== null).length, ok = marks.filter(m => m).length;
      $('#msCount').textContent = `${done} / ${items.length} corrigées`;
      if (done) $('#msScore').textContent = done === items.length ? `Session terminée : ${ok} / ${items.length} (${(20 * ok / items.length).toFixed(1).replace('.', ',')} / 20)` : `Score : ${ok} / ${done}`;
    };
    $('#mtRun').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.show) { const i = +b.dataset.show, { c, x } = items[i];
        document.getElementById('msa' + i).classList.remove('hidden'); document.getElementById('mmk' + i).classList.remove('hidden'); b.remove();
        askGemini(document.getElementById('msai' + i), () => `${ctxOf(c)}
Type : petite question d'examen (1 point, niveau ${BP.LVL[x.lvl || 2]})
Question : ${plain(x.q)}
Réponse officielle : ${plain(x.a)}
Réponse de l'étudiante : ${(document.querySelector('#msq' + i + ' input') || {}).value || '(aucune)'}`); }
      if (b.dataset.mark) { const i = +b.dataset.mark; marks[i] = b.dataset.v === '1'; logAns(items[i].c, items[i].x.q, items[i].x.a, marks[i]);
        const it = document.getElementById('msq' + i); it.classList.toggle('good', marks[i]); it.classList.toggle('bad', !marks[i]); upd(); }
    };
    upd();
  }
  function runMultiOpen(items) {
    $('#mtRun').innerHTML = items.map(({ c, x }, i) => `
      <div class="sq-item" id="mo${i}">
        <div class="sq-top"><span class="num">GRANDE QUESTION ${i + 1}</span>${lvlTag(x.lvl || 2)}${chTag(c)}</div>
        <div class="q-big">${x.q}</div>
        <textarea id="moA${i}" placeholder="Rédigez votre réponse comme à l'examen."></textarea>
        <div class="row" style="margin-top:12px"><button class="btn small primary" data-grid="${i}"><i class="fa-solid fa-list-ol"></i> Grille de correction</button>
          <button class="btn small accent" data-grade="${i}"><i class="fa-solid fa-wand-magic-sparkles"></i> Corriger avec Gemini</button></div>
        <div class="hidden" id="moG${i}"><ul class="grid-list">${x.grid.map((g, j) => `<li><input type="checkbox" id="mo${i}g${j}"><label for="mo${i}g${j}">${g}<span class="cm" id="mo${i}c${j}"></span></label></li>`).join('')}</ul>
          <div class="row"><span class="score" id="moS${i}"></span></div><div id="moF${i}"></div></div>
      </div>`).join('');
    const upd = i => { const x = items[i].x; let n = 0;
      x.grid.forEach((_, j) => { const cb = document.getElementById(`mo${i}g${j}`); cb.closest('li').classList.toggle('ok', cb.checked); if (cb.checked) n++; });
      document.getElementById('moS' + i).textContent = `${n} / ${x.grid.length} éléments · ${(5 * n / x.grid.length).toFixed(1).replace('.', ',')} / 5`; };
    items.forEach((_, i) => { document.getElementById('moG' + i).addEventListener('change', () => upd(i)); upd(i); });
    $('#mtRun').onclick = async e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.grid) document.getElementById('moG' + b.dataset.grid).classList.remove('hidden');
      if (b.dataset.grade) {
        if (needKey()) return;
        const i = +b.dataset.grade, x = items[i].x, ans = document.getElementById('moA' + i).value;
        if (!ans.trim()) return toast('Rédigez d\'abord une réponse');
        const done = busy(b, 'Correction…');
        try {
          const r = await Gemini.grade({ question: plain(x.q), grid: x.grid.map(g => ({ item: plain(g) })), answerText: ans });
          document.getElementById('moG' + i).classList.remove('hidden');
          r.checks.forEach((ok, j) => { document.getElementById(`mo${i}g${j}`).checked = ok; document.getElementById(`mo${i}c${j}`).textContent = r.comments[j]; });
          upd(i);
          document.getElementById('moF' + i).innerHTML = `<div class="ai-box"><span class="who">Appréciation de Gemini</span>${esc(r.feedback)}</div><p class="note">Gemini pré-coche la grille : vérifiez et ajustez.</p>`;
        } catch (err) { toast(err.message); }
        done();
      }
    };
  }
  function runMultiEx(items) {
    $('#mtRun').innerHTML = items.map(({ c, x }, i) => `
      <div class="ex"><div class="ex-h">${lvlTag(x.lvl)}<h4>${i + 1}. ${x.t}</h4>${chTag(c)}</div><div class="q">${x.q}</div>
      <button class="btn small" data-mex="${i}" style="margin-top:14px"><i class="fa-solid fa-eye"></i> Voir le corrigé</button>
      <div class="ans hidden" id="mexA${i}">${x.a}<div class="gem-host" id="mexG${i}"></div></div></div>`).join('');
    $('#mtRun').onclick = e => {
      const b = e.target.closest('[data-mex]'); if (!b) return;
      const i = +b.dataset.mex, { c, x } = items[i], a = document.getElementById('mexA' + i), g = document.getElementById('mexG' + i);
      a.classList.toggle('hidden');
      if (!g.dataset.on) { g.dataset.on = '1'; askGemini(g, () => `${ctxOf(c)}
Type : exercice résolu (${BP.LVL[x.lvl]})
Énoncé : ${plain(x.t)}. ${plain(x.q)}
Corrigé officiel de l'application : ${plain(x.a)}`); }
      b.innerHTML = a.classList.contains('hidden') ? '<i class="fa-solid fa-eye"></i> Voir le corrigé' : '<i class="fa-solid fa-eye-slash"></i> Masquer';
    };
  }
  $('#btnMulti').onclick = multiOpen;

  /* ---------- Parcours du chapitre : « Par où commencer » ----------
     5 étapes cochables, ce que le professeur demande, méthodes de résolution avec exemple d'annale, chiffres à savoir.
     Contenu : data/methode.js (BP.GUIDE). L'étape « petites questions » se coche seule dès une série ≥ 7/10. */
  const STEPS = [
    ['read', 'Lire la synthèse', 'Lecture active : à la fin de chaque partie, fermez et redites l\'essentiel à voix haute.', '#secSynth'],
    ['schema', 'Redessiner les schémas de mémoire', '', ''],
    ['ann', 'Répondre aux annales vérifiées', 'De tête ou par écrit, avant d\'afficher la réponse attendue.', '#secAnn'],
    ['ex', 'Faire les exercices résolus', 'Repérez le type d\'exercice, suivez la méthode ci-dessous, cherchez avant d\'ouvrir le corrigé.', '#secEx'],
    ['short', 'Réussir une série de 10 petites questions (au moins 7/10)', 'Se coche toute seule. En dessous de 7, relisez les encadrés et refaites un tirage.', '#secShort']
  ];
  const stepOk = (c, k) => k === 'short' ? !!(state.stats[c.id] && state.stats[c.id].short.some(x => x >= 7)) : !!prog(c.id)[k];
  const stepsDone = c => STEPS.filter(s => stepOk(c, s[0])).length;
  function renderGuide() {
    const g = (BP.GUIDE || {})[cur.id], host = $('#secGuide');
    if (!g) { host.classList.add('hidden'); return; }
    host.classList.remove('hidden');
    const ann = ((BP.ANN || {})[cur.id] || []).length;
    host.innerHTML = `
      <div class="panel-h"><div><div class="eyebrow">Par où commencer</div><h2 class="sec-title">Comment travailler ce chapitre</h2></div>
        <span class="gprog" id="gProg"></span></div>
      <p class="focus"><i class="fa-solid fa-bullseye"></i><span><b>Ce que le professeur demande.</b> ${g.focus}</span></p>
      <ol class="steps">${STEPS.map(([k, t, d, href]) => {
        const desc = k === 'schema' ? g.schema.join(' ; ') : k === 'ann' && !ann ? 'Pas d\'annale propre à ce chapitre : passez aux exercices.' : d;
        return `<li data-k="${k}"><label><input type="checkbox" data-step="${k}"${k === 'short' ? ' disabled' : ''}><span><b>${t}</b><small>${desc}</small></span></label>${href ? `<a href="${href}" class="go">Y aller <i class="fa-solid fa-arrow-down"></i></a>` : ''}</li>`; }).join('')}</ol>
      ${g.meth.length ? `<h3 class="gh"><i class="fa-solid fa-compass"></i> Méthodes pour les exercices</h3>
        <p class="meta">Vous bloquez sur un exercice ? Repérez son type ci-dessous et suivez les étapes dans l'ordre. L'exemple corrigé est une vraie question d'examen.</p>
        ${g.meth.map((m, i) => `<details class="meth"><summary><b>${m.t}</b><span>${m.quand}</span></summary>
          <ol>${m.steps.map(x => `<li>${x}</li>`).join('')}</ol>
          <div class="meth-ex"><div class="eyebrow">Exemple d'annale</div><p>${m.ex.q}</p>
            <button class="btn small" data-gex="${i}"><i class="fa-solid fa-eye"></i> Voir le corrigé</button><div class="ans hidden" id="gexa${i}">${m.ex.a}</div></div></details>`).join('')}` : ''}
      <details class="meth coeur"><summary><b>À savoir par cœur</b><span>${g.coeur.length} chiffres et listes : relisez-les au début de chaque séance</span></summary>
        <ul>${g.coeur.map(x => `<li>${x}</li>`).join('')}</ul></details>
      <p class="meta" style="margin-top:18px"><i class="fa-solid fa-route"></i> Le plan complet (ordre des chapitres, examen blanc, carnet d'erreurs) est dans <a href="#" data-plan="1">Mon plan</a>.</p>`;
    updGuide();
    host.onchange = e => { const k = e.target.dataset.step; if (!k) return; prog(cur.id)[k] = e.target.checked; save(); updGuide(); };
    host.onclick = e => {
      const b = e.target.closest('[data-gex]'); if (b) { document.getElementById('gexa' + b.dataset.gex).classList.remove('hidden'); b.remove(); }
      if (e.target.closest('[data-plan]')) { e.preventDefault(); planOpen(); }
    };
  }
  function updGuide() {
    const host = $('#secGuide');
    STEPS.forEach(([k]) => { const ok = stepOk(cur, k), li = host.querySelector(`li[data-k="${k}"]`); if (!li) return; li.classList.toggle('ok', ok); li.querySelector('input').checked = ok; });
    const n = stepsDone(cur), el = $('#gProg'); if (el) el.innerHTML = n === STEPS.length ? '<i class="fa-solid fa-circle-check"></i> Chapitre terminé' : `${n} / ${STEPS.length} étapes`;
  }

  /* ---------- Annales vérifiées du chapitre (data/annales_tuyaux.js) ---------- */
  function renderAnn() {
    const list = (BP.ANN || {})[cur.id] || [];
    $('#secAnn').classList.toggle('hidden', !list.length);
    if (!list.length) { $('#annList').innerHTML = ''; return; }
    const marks = list.map(() => null);
    $('#annList').innerHTML = list.map((x, i) => `
      <div class="sq-item" id="an${i}" data-gk="${gk(x.q, x.a, cur)}">
        <div class="sq-top"><span class="num">${x.src}</span></div>
        <div class="qtxt">${x.q}</div>
        <input class="sq" placeholder="Votre réponse (facultatif, nécessaire pour la correction par Gemini)">
        <div class="row" style="margin-top:12px"><button class="btn small" data-ashow="${i}"><i class="fa-solid fa-eye"></i> Réponse attendue</button>${GEM_BTN}
          <span class="row mk hidden" id="amk${i}"><button class="btn small" data-amark="${i}" data-v="1"><i class="fa-solid fa-check"></i> Juste</button>
          <button class="btn small" data-amark="${i}" data-v="0"><i class="fa-solid fa-xmark"></i> Faux</button></span></div>
        <div class="gem-verdict"></div><div class="ans hidden" id="aa${i}">${x.a}${x.err ? `<div class="err-tuyau"><b>Erreur de tuyau :</b> ${x.err}</div>` : ''}</div><div class="gem-host"></div>
      </div>`).join('') + `<div class="scorebar"><span id="annScore">${list.length} questions d'examen sur ce chapitre.</span><span id="annCount"></span></div>`;
    const upd = () => {
      const done = marks.filter(m => m !== null).length, ok = marks.filter(m => m).length;
      $('#annCount').textContent = `${done} / ${list.length} corrigées`;
      if (done) $('#annScore').textContent = `Score : ${ok} / ${done}`;
      if (done === list.length && !prog(cur.id).ann) { prog(cur.id).ann = true; save(); updGuide(); toast('Étape « annales » cochée'); }
    };
    $('#annList').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.ashow) { const i = +b.dataset.ashow, it = document.getElementById('an' + i); document.getElementById('aa' + i).classList.remove('hidden'); document.getElementById('amk' + i).classList.remove('hidden'); b.remove(); askGemini(it.querySelector('.gem-host'), () => gqCtx(it)); }
      if (b.dataset.amark) {
        const i = +b.dataset.amark; marks[i] = b.dataset.v === '1'; logAns(cur, list[i].q, list[i].a, marks[i]);
        const it = document.getElementById('an' + i); it.classList.toggle('good', marks[i]); it.classList.toggle('bad', !marks[i]); upd();
      }
    };
    upd();
  }

  /* ---------- Mon plan : séances, format de l'examen, examen blanc, carnet d'erreurs ----------
     14 séances d'environ une journée de travail, dans l'ordre du poids des chapitres aux examens (10.2 en premier,
     avec 10.1 avant comme base). Les séances ne sont pas datées : on peut commencer après les autres examens. */
  const SESS = [
    { id: 'rein', chs: ['reinionique'], t: 'Les bases du rein', note: 'Compartiments, osmolalité, ADH, aldostérone, Addison. Court, mais c\'est la base du chapitre le plus rentable.' },
    { id: 'gaz', chs: ['acidobase'], t: 'Gaz du sang : la méthode en 5 étapes', note: 'Synthèse parties 1 à 6, méthode « gazométrie », exercices de gaz du sang. À partir d\'aujourd\'hui : un exercice de gaz du sang par jour (15 min).' },
    { id: 'na', chs: ['acidobase'], t: 'Natrémies et annales du 10.2', note: 'Hypo- et hypernatrémie, SIADH, déficit en eau. Terminez les annales et une série de 10 petites questions.' },
    { id: 'foie', chs: ['foie'], t: 'Foie : ammoniac, bilirubine, porphyries, paracétamol' },
    { id: 'reg', chs: ['regulation'], t: 'Régulation du métabolisme', note: 'Repas / jeûne, insuline et glucagon, corps cétoniques : c\'est la base du diabète, des lipides et des glucides, d\'où sa place ici.' },
    { id: 'dig', chs: ['digestif'], t: 'Digestif et diabète', note: 'Glucotoxicité (5 voies), coma diabétique, absorption des lipides (5 phases).' },
    { id: 'lip', chs: ['lipides'], t: 'Lipides', note: 'Beaucoup de petites questions : apprenez la liste « À savoir par cœur ».' },
    { id: 'fer', chs: ['fer'], t: 'Fer', note: 'Entraînez-vous à écrire la grande question « fer dans le cancer » avec le schéma.' },
    { id: 'glu', chs: ['glucides'], t: 'Glucides et glycogénoses' },
    { id: 'poum', chs: ['poumons', 'gr'], t: 'Poumons et globules rouges', note: 'Schéma des radicaux libres ; petites questions P50, 2,3-BPG, CO, hémolyse.' },
    { id: 'adip', chs: ['adipeux', 'membrane', 'hemostase'], t: 'Tissu adipeux, membrane, hémostase', note: 'En retard ? Faites l\'adiponectine (grande question type) et survolez 1-2 et 11.3 : moins de 5 % des points à eux deux.' },
    { id: 'ex1', exam: 1, t: 'Examen blanc n°1', note: 'En conditions réelles, sans notes. Puis corrigez et relisez vos erreurs.' },
    { id: 'weak', weak: true, t: 'Carnet d\'erreurs et chapitres faibles', note: 'Refaites le carnet d\'erreurs, redessinez tous les schémas, retravaillez les chapitres sous 7/10.' },
    { id: 'ex2', exam: 2, t: 'Examen blanc n°2', note: 'Dernier entraînement complet. La veille de l\'examen : seulement « À savoir par cœur » et le carnet.' }
  ];
  /* Anciennes versions : séances cochées repérées par leur numéro (ordre de décembre 2026, régulation en 8e) ;
     on les convertit en identifiants stables pour que l'ordre puisse changer sans perdre la progression. */
  const OLD_ORDER = ['rein', 'gaz', 'na', 'foie', 'dig', 'lip', 'fer', 'reg', 'glu', 'poum', 'adip', 'ex1', 'weak', 'ex2'];
  Object.keys(state.plan).filter(k => /^\d+$/.test(k)).forEach(k => { if (state.plan[k] && OLD_ORDER[k]) state.plan[OLD_ORDER[k]] = true; delete state.plan[k]; });
  const fmtDate = d => d.toLocaleDateString('fr-BE', { weekday: 'long', day: 'numeric', month: 'long' });
  const examDate = () => new Date((BP.EXAM && BP.EXAM.date || '2027-01-18') + 'T08:00:00');
  function planOpen() {
    $('#multiView').classList.add('hidden'); $('.hero').classList.add('hidden'); $('.layout').classList.add('hidden');
    $('#planView').classList.remove('hidden'); renderPlan(); window.scrollTo({ top: 0 });
  }
  function planClose() {
    $('#planView').classList.add('hidden'); $('.hero').classList.remove('hidden'); $('.layout').classList.remove('hidden');
    window.scrollTo({ top: 0 }); onScroll();
  }
  $('#btnPlan').onclick = planOpen;
  const lastShort = c => { const st = state.stats[c.id]; return st && st.short.length ? st.short[st.short.length - 1] : null; };
  function renderPlan() {
    const E = BP.EXAM || { format: [], short: [], open: [] };
    const ed = examDate(), today = new Date(); today.setHours(0, 0, 0, 0);
    const days = Math.round((new Date(ed.getFullYear(), ed.getMonth(), ed.getDate()) - today) / 864e5);
    const latest = new Date(ed); latest.setDate(latest.getDate() - SESS.length - 1);
    const next = SESS.findIndex(s => !state.plan[s.id]);
    const nDone = SESS.filter(s => state.plan[s.id]).length;
    const weak = chapters.filter(c => { const l = lastShort(c); return l !== null && l < 7; });
    $('#planView').innerHTML = `
      <div class="panel-h"><div><div class="eyebrow">Préparation de l'examen</div><h2 class="sec-title">Mon plan de révision</h2></div>
        <button class="btn small" id="plBack"><i class="fa-solid fa-arrow-left"></i> Retour au chapitre</button></div>
      <div class="chips plan-chips">
        <span class="chip"><i class="fa-solid fa-calendar-day"></i> ${days > 0 ? `J−${days} avant l'examen` : days === 0 ? 'Examen aujourd\'hui' : 'Examen passé'} (${fmtDate(ed)})</span>
        <span class="chip"><i class="fa-solid fa-list-check"></i> ${nDone} / ${SESS.length} séances faites</span>
        <span class="chip"><i class="fa-solid fa-flag"></i> Pour tout faire, commencez au plus tard le ${fmtDate(latest)}</span>
        ${Gemini.available() ? '<span class="chip"><i class="fa-solid fa-wand-magic-sparkles"></i> Correction par Gemini activée</span>' : '<button class="btn small accent" data-gemkey="1"><i class="fa-solid fa-key"></i> Activer la correction par Gemini</button>'}
      </div>
      <div class="plan-grid">
        <div class="plan-box"><h3 class="gh"><i class="fa-solid fa-file-lines"></i> Le format de l'examen</h3><ul>${E.format.map(x => `<li>${x}</li>`).join('')}</ul></div>
        <div class="plan-box"><h3 class="gh"><i class="fa-solid fa-sun"></i> Une séance type (5 à 7 h)</h3><ol>
          <li><b>20 min</b> : carnet d'erreurs et « À savoir par cœur » des chapitres déjà vus.</li>
          <li><b>2 à 3 h</b> : synthèse du chapitre du jour, en lecture active.</li>
          <li><b>30 min</b> : redessiner les schémas de mémoire, puis comparer.</li>
          <li><b>1 h 30</b> : annales et exercices, en suivant les méthodes du chapitre.</li>
          <li><b>20 min</b> : 10 petites questions. Notez-vous honnêtement : les « Faux » vont au carnet d'erreurs.</li></ol></div>
        <div class="plan-box"><h3 class="gh"><i class="fa-solid fa-pen"></i> Répondre à une petite question (1 point)</h3><ul>${E.short.map(x => `<li>${x}</li>`).join('')}</ul></div>
        <div class="plan-box"><h3 class="gh"><i class="fa-solid fa-pen-nib"></i> Répondre à une grande question (5 points)</h3><ol>${E.open.map(x => `<li>${x}</li>`).join('')}</ol></div>
      </div>
      <h3 class="gh" style="margin-top:34px"><i class="fa-solid fa-route"></i> Les ${SESS.length} séances</h3>
      <p class="meta">Une séance = une journée de travail. Faites-les dans l'ordre, quand vos autres examens vous le permettent. Cochez une séance quand elle est finie.</p>
      <ol class="sess">${SESS.map((s, i) => {
        const cs = (s.chs || []).map(id => BP.get(id)).filter(Boolean);
        const info = s.exam ? (state.exams[s.exam - 1] ? `Score : ${String(state.exams[s.exam - 1].score).replace('.', ',')} / 20` : '')
          : s.weak ? (weak.length ? 'Sous 7/10 : ' + weak.map(c => c.num).join(', ') : '') : '';
        return `<li class="${state.plan[s.id] ? 'ok' : ''}${i === next ? ' next' : ''}">
          <label class="sess-ck"><input type="checkbox" data-sess="${s.id}"${state.plan[s.id] ? ' checked' : ''}><span class="sess-n">${i + 1}</span></label>
          <div class="sess-b"><b>${s.t}</b>${i === next ? ' <span class="exam">prochaine séance</span>' : ''}
            ${s.note ? `<small>${s.note}</small>` : ''}
            <div class="row" style="margin-top:8px">${cs.map(c => { const l = lastShort(c); return `<button class="mchip" data-open="${c.id}">${esc(c.num)}. ${plain(c.title).slice(0, 48)}${plain(c.title).length > 48 ? '…' : ''} <span class="mn">${stepsDone(c)}/5${l !== null ? ' · ' + l + '/10' : ''}</span></button>`; }).join('')}
              ${s.exam ? '<button class="btn small accent" data-exam="1"><i class="fa-solid fa-stopwatch"></i> Lancer l\'examen blanc</button>' : ''}
              ${s.weak ? `<button class="btn small" data-errs="1"><i class="fa-solid fa-book-bookmark"></i> Carnet d'erreurs (${state.errs.length})</button>` : ''}
              ${info ? `<span class="meta">${info}</span>` : ''}</div></div></li>`; }).join('')}</ol>
      <div class="row" style="margin-top:26px">
        <button class="btn primary" data-exam="1"><i class="fa-solid fa-stopwatch"></i> Examen blanc</button>
        <button class="btn" data-errs="1"><i class="fa-solid fa-book-bookmark"></i> Carnet d'erreurs (${state.errs.length})</button>
        ${state.exams.length ? `<span class="meta">Examens blancs : ${state.exams.map(x => String(x.score).replace('.', ',') + '/20').join(' · ')}</span>` : ''}
      </div>
      <div id="planRun"></div>`;
    $('#plBack').onclick = planClose;
    $('#planView').onchange = e => { const i = e.target.dataset.sess; if (i === undefined) return; state.plan[i] = e.target.checked; save(); renderPlan(); };
    $('#planView').onclick = e => {
      const o = e.target.closest('[data-open]'); if (o) { planClose(); show(o.dataset.open); return; }
      if (e.target.closest('[data-exam]')) { runExam(); return; }
      if (e.target.closest('[data-errs]')) { runErrs(); }
      if (e.target.closest('[data-gemkey]')) openSettings();
    };
  }

  /* Tirage pondéré sans remise : w = poids (part du chapitre dans les points d'examen). */
  function pickWeighted(pool, n) {
    pool = pool.slice(); const out = [];
    while (out.length < n && pool.length) {
      let r = Math.random() * pool.reduce((s, p) => s + p.w, 0), k = 0;
      while (k < pool.length - 1 && (r -= pool[k].w) > 0) k++;
      out.push(pool.splice(k, 1)[0]);
    }
    return out;
  }
  /* Examen blanc au format réel : 2 grandes questions (5 points) de deux chapitres différents + 10 petites (1 point),
     tirées selon le poids de chaque chapitre ; petites = annales vérifiées et questions de niveau intermédiaire ou examen. */
  function runExam() {
    const opens = pickWeighted(chapters.filter(c => c.open.length).map(c => ({ c, w: c.freq })), 2)
      .map(({ c }) => ({ c, x: c.open[Math.floor(Math.random() * c.open.length)] }));
    const pool = chapters.flatMap(c => {
      const qs = ((BP.ANN || {})[c.id] || []).filter(a => !/pts/.test(a.src)).concat(c.short.filter(q => (q.lvl || 1) >= 2));
      return qs.map(x => ({ c, x, w: c.freq / qs.length }));
    });
    const shorts = pickWeighted(pool, 10);
    const t0 = Date.now(), marks = shorts.map(() => null);
    $('#planRun').innerHTML = `
      <div class="exam-head"><h3 class="gh"><i class="fa-solid fa-stopwatch"></i> Examen blanc</h3>
        <p class="meta">Sans notes, réponses écrites. Grandes questions : rédigez, puis cochez dans la grille ce qui est présent. Petites questions : répondez, affichez la réponse, notez-vous.</p></div>
      <div class="mlabel">Partie 1 · Grandes questions (2 × 5 points)</div>
      ${opens.map(({ c, x }, i) => `<div class="sq-item"><div class="sq-top"><span class="num">GRANDE QUESTION ${i + 1}</span>${chTag(c)}</div>
        <div class="q-big">${x.q}</div><textarea id="xt${i}" placeholder="Introduction, schéma décrit, mécanismes enchaînés, valeurs, conclusion."></textarea>
        <div class="row" style="margin-top:12px"><button class="btn small primary" data-xgrid="${i}"><i class="fa-solid fa-list-ol"></i> Grille de correction</button>
          <button class="btn small accent" data-xgrade="${i}"><i class="fa-solid fa-wand-magic-sparkles"></i> Corriger avec Gemini</button></div>
        <div class="hidden" id="xg${i}"><ul class="grid-list">${x.grid.map((g, j) => `<li><input type="checkbox" id="x${i}g${j}" data-xo="${i}"><label for="x${i}g${j}">${g}<span class="cm" id="x${i}c${j}"></span></label></li>`).join('')}</ul><div id="xf${i}"></div><div class="gem-host" id="xh${i}"></div></div></div>`).join('')}
      <div class="mlabel">Partie 2 · Petites questions (10 × 1 point)</div>
      ${shorts.map(({ c, x }, i) => `<div class="sq-item" id="xs${i}" data-gk="${gk(x.q, x.a, c)}"><div class="sq-top"><span class="num">QUESTION ${i + 1}</span>${chTag(c)}</div>
        <div class="qtxt">${x.q}</div><input class="sq" placeholder="Votre réponse">
        <div class="row" style="margin-top:12px"><button class="btn small" data-xshow="${i}"><i class="fa-solid fa-eye"></i> Réponse</button>${GEM_BTN}
          <span class="row mk hidden" id="xmk${i}"><button class="btn small" data-xmark="${i}" data-v="1"><i class="fa-solid fa-check"></i> Juste</button>
          <button class="btn small" data-xmark="${i}" data-v="0"><i class="fa-solid fa-xmark"></i> Faux</button></span></div>
        <div class="gem-verdict"></div><div class="ans hidden" id="xa${i}">${x.a}${x.err ? `<div class="err-tuyau"><b>Erreur de tuyau :</b> ${x.err}</div>` : ''}</div><div class="gem-host"></div></div>`).join('')}
      <div class="scorebar"><span id="xScore"></span><span class="row"><span id="xTime"></span><button class="btn small accent" id="xSave">Terminer</button></span></div>`;
    const total = () => {
      let pts = 0;
      opens.forEach(({ x }, i) => { const n = x.grid.filter((_, j) => document.getElementById(`x${i}g${j}`).checked).length; pts += 5 * n / x.grid.length; });
      pts += marks.filter(m => m).length;
      return Math.round(pts * 10) / 10;
    };
    const upd = () => { $('#xScore').textContent = `Score provisoire : ${String(total()).replace('.', ',')} / 20 · ${marks.filter(m => m !== null).length} / 10 petites corrigées`; };
    const tick = setInterval(() => { const el = $('#xTime'); if (!el) return clearInterval(tick); const m = Math.floor((Date.now() - t0) / 60000); el.textContent = `${m} min`; }, 1000);
    $('#planRun').onchange = e => { if (e.target.dataset.xo !== undefined) { e.target.closest('li').classList.toggle('ok', e.target.checked); upd(); } };
    $('#planRun').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.xgrid) document.getElementById('xg' + b.dataset.xgrid).classList.remove('hidden');
      if (b.dataset.xshow) { const i = +b.dataset.xshow, it = document.getElementById('xs' + i); document.getElementById('xa' + i).classList.remove('hidden'); document.getElementById('xmk' + i).classList.remove('hidden'); b.remove(); askGemini(it.querySelector('.gem-host'), () => gqCtx(it)); }
      if (b.dataset.xgrade) xGrade(b, +b.dataset.xgrade);
      if (b.dataset.xmark) { const i = +b.dataset.xmark; marks[i] = b.dataset.v === '1'; logAns(shorts[i].c, shorts[i].x.q, shorts[i].x.a, marks[i]);
        const it = document.getElementById('xs' + i); it.classList.toggle('good', marks[i]); it.classList.toggle('bad', !marks[i]); upd(); }
      if (b.id === 'xSave') {
        if (marks.some(m => m === null)) return toast('Corrigez d\'abord les 10 petites questions');
        clearInterval(tick); state.exams.push({ d: Date.now(), score: total() }); save();
        toast(`Examen blanc enregistré : ${String(total()).replace('.', ',')} / 20`); renderPlan();
      }
    };
    /* Grande question : Gemini coche la grille (même correction que dans les chapitres), puis fil de questions de suivi. */
    async function xGrade(b, i) {
      if (needKey()) return;
      const { c, x } = opens[i], ans = document.getElementById('xt' + i).value;
      if (!ans.trim()) return toast('Rédigez d\'abord votre réponse');
      const done = busy(b, 'Correction…');
      try {
        const r = await Gemini.grade({ question: plain(x.q), grid: x.grid.map(g => ({ item: plain(g) })), answerText: ans });
        document.getElementById('xg' + i).classList.remove('hidden');
        r.checks.forEach((ok, j) => { const cb = document.getElementById(`x${i}g${j}`); cb.checked = ok; cb.closest('li').classList.toggle('ok', ok); document.getElementById(`x${i}c${j}`).textContent = r.comments[j]; });
        document.getElementById('xf' + i).innerHTML = `<div class="ai-box"><span class="who">Appréciation de Gemini</span>${esc(r.feedback)}</div><p class="note">Gemini pré-coche la grille : vérifiez et ajustez.</p>`;
        upd();
        const h = document.getElementById('xh' + i);
        if (!h.dataset.on) { h.dataset.on = '1'; askGemini(h, () => `${ctxOf(c)}
Type : grande question ouverte (5 points), examen blanc
Question : ${plain(x.q)}
Grille : ${x.grid.map((g, j) => `${j + 1}. ${plain(g)} : ${document.getElementById(`x${i}g${j}`).checked ? 'présent' : 'absent'}`).join(' ; ')}
Réponse de l'étudiante : ${document.getElementById('xt' + i).value}
Appréciation de Gemini : ${plain(r.feedback)}`); }
      } catch (err) { toast(err.message); }
      done();
    }
    upd(); $('#planRun').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  /* Carnet d'erreurs : toutes les questions notées « Faux » (chapitre, annales, plusieurs chapitres, examen blanc). */
  function runErrs() {
    const list = state.errs.slice().reverse();
    if (!list.length) { $('#planRun').innerHTML = '<p class="meta" style="margin-top:20px">Carnet vide : chaque question notée « Faux » viendra s\'ajouter ici jusqu\'à ce que vous la réussissiez.</p>'; return; }
    $('#planRun').innerHTML = `<div class="exam-head"><h3 class="gh"><i class="fa-solid fa-book-bookmark"></i> Carnet d'erreurs (${list.length})</h3>
      <p class="meta">Une question réussie (« Juste ») quitte le carnet. Refaites-le au début de chaque séance.</p></div>` +
      list.map((e, i) => { const c = BP.get(e.c); return `<div class="sq-item" id="er${i}" data-gk="${gk(e.q, e.a, c)}"><div class="sq-top"><span class="num">QUESTION ${i + 1}</span>${c ? chTag(c) : ''}</div>
        <div class="qtxt">${e.q}</div><input class="sq" placeholder="Votre réponse">
        <div class="row" style="margin-top:12px"><button class="btn small" data-eshow="${i}"><i class="fa-solid fa-eye"></i> Réponse</button>${GEM_BTN}
          <span class="row mk hidden" id="emk${i}"><button class="btn small" data-emark="${i}" data-v="1"><i class="fa-solid fa-check"></i> Juste</button>
          <button class="btn small" data-emark="${i}" data-v="0"><i class="fa-solid fa-xmark"></i> Encore faux</button></span></div>
        <div class="gem-verdict"></div><div class="ans hidden" id="ea${i}">${e.a}</div><div class="gem-host"></div></div>`; }).join('');
    $('#planRun').onchange = null;
    $('#planRun').onclick = ev => {
      const b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.eshow) { const i = +b.dataset.eshow, it = document.getElementById('er' + i); document.getElementById('ea' + i).classList.remove('hidden'); document.getElementById('emk' + i).classList.remove('hidden'); b.remove(); askGemini(it.querySelector('.gem-host'), () => gqCtx(it)); }
      if (b.dataset.emark) { const i = +b.dataset.emark, ok = b.dataset.v === '1', e = list[i], c = BP.get(e.c) || { id: e.c };
        logAns(c, e.q, e.a, ok); const it = document.getElementById('er' + i); it.classList.toggle('good', ok); it.classList.toggle('bad', !ok);
        document.getElementById('emk' + i).remove(); }
    };
    $('#planRun').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- Démarrage ---------- */
  BP.watch(document.body); // typographie française appliquée à tout texte affiché
  renderPicker();
  show(state.chapter && BP.get(state.chapter) ? state.chapter : chapters[0].id);
})();
