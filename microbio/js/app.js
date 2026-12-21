/* MICROBIO : moteur de l'application.
   Étudier : bandeau du chapitre, sommaire latéral qui suit la lecture, synthèse, puis 4 séries de QCM sur la même page.
   Examen blanc : 15 QCM, 1 h, sans retour. Réglages : palette, clé Gemini, progression. */
(function () {
  const KEY = Gemini.STORE; // nom de stockage propre à l'app (partagé avec gemini.js)
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const plain = html => { const d = document.createElement('div'); d.innerHTML = html; d.querySelectorAll('svg').forEach(s => s.remove()); return d.textContent.replace(/\s+/g, ' ').trim(); };
  const L = 'abcde';
  const KIND = { fausse: '1 réponse fausse', vraie: '1 réponse vraie', une: '1 seule réponse' };
  const shuffle = () => [0, 1, 2, 3, 4].map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(p => p[1]);

  /* ---------- État persistant ---------- */
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } }
  let S = Object.assign({ settings: {}, series: {}, exams: [], annales: {}, errors: {}, train: {}, trainPrefs: {}, last: null }, load());
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  /* ---------- Identifiant stable de chaque question (pour le suivi des erreurs) ---------- */
  const QKEY = new Map(), QBYKEY = new Map();
  MB.chapters.forEach(ch => (ch.series || []).forEach((s, si) => s.forEach((q, qi) => {
    const k = ch.id + ':' + si + ':' + qi; QKEY.set(q, k); QBYKEY.set(k, { q, ch });
  })));
  (MB.annalesExtra || []).forEach(q => {
    const k = 'ann:' + q.annale; QKEY.set(q, k); QBYKEY.set(k, { q, ch: MB.get(q.ch) || MB.chapters[0] });
  });
  (MB.themeQuestions || []).forEach((q, i) => {
    const k = 'th:' + q.th + ':' + i; QKEY.set(q, k); QBYKEY.set(k, { q, ch: MB.get(q.ch) || MB.chapters[0] });
  });
  /* Questions d'un thème : celles écrites pour lui, puis celles des chapitres dont l'énoncé (ou assez de propositions) en relève. */
  const themeCache = {};
  function themePool(th) {
    if (themeCache[th.id]) return themeCache[th.id];
    const txt = h => h.replace(/<[^>]+>/g, ' ');
    const out = [];
    QBYKEY.forEach((e, k) => {
      const q = e.q;
      if (q.th) { if (q.th === th.id) out.push(k); return; }
      if (th.re.test(txt(q.q)) || q.o.filter(o => th.re.test(txt(o))).length >= (th.minOpts || 2)) out.push(k);
    });
    return (themeCache[th.id] = out);
  }
  /* Une erreur reste à revoir jusqu'à deux bonnes réponses consécutives. */
  function track(q, chosen) {
    const k = QKEY.get(q); if (!k) return;
    const e = S.errors[k];
    if (chosen === q.a) { if (e) { e.ok = (e.ok || 0) + 1; if (e.ok >= 2) delete S.errors[k]; } }
    else S.errors[k] = { n: (e ? e.n : 0) + 1, ok: 0, d: Date.now() };
  }
  const errorCount = () => Object.keys(S.errors).filter(k => QBYKEY.has(k)).length;
  function navBadge() {
    const b = $('#err-badge'); if (!b) return;
    const n = errorCount(); b.textContent = n; b.hidden = !n;
  }

  /* ---------- Annales : reconstitution de chaque examen dans l'ordre d'origine ---------- */
  function annaleItems(ex) {
    const found = [];
    const re = new RegExp('^' + ex.match.replace(/[()]/g, '\\$&') + ', Q(\\d+)\\b');
    QBYKEY.forEach(({ q, ch }) => { const m = re.exec(q.annale || ''); if (m) found.push({ n: +m[1], q, ch }); });
    found.sort((x, y) => x.n - y.n);
    return found.filter((f, i) => i === 0 || f.n !== found[i - 1].n);
  }

  /* ---------- Modales et notifications maison ---------- */
  function modal(title, html, buttons = [{ label: 'Fermer', cls: 'primary' }]) {
    return new Promise(resolve => {
      $('#modal-title').textContent = title;
      $('#modal-body').innerHTML = html;
      const foot = $('#modal-foot'); foot.innerHTML = '';
      const close = v => { $('#modal-back').hidden = true; resolve(v); };
      buttons.forEach((b, i) => {
        const el = document.createElement('button');
        el.className = 'btn ' + (b.cls || ''); el.textContent = b.label;
        el.onclick = () => close(b.value !== undefined ? b.value : i);
        foot.appendChild(el);
      });
      $('#modal-x').onclick = () => close(null);
      $('#modal-back').hidden = false;
    });
  }
  const confirmBox = (title, msg, ok = 'Confirmer') => modal(title, '<p>' + msg + '</p>', [{ label: 'Annuler', value: false }, { label: ok, cls: 'accent', value: true }]);
  function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2600); }

  /* ---------- Thème ---------- */
  function setThemeIcon() { $('#theme-toggle').innerHTML = `<i class="fa-solid fa-${document.documentElement.dataset.theme === 'dark' ? 'sun' : 'moon'}"></i>`; }
  $('#theme-toggle').onclick = () => {
    const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem('microbioTheme', t); } catch (e) {}
    Palettes.apply(); setThemeIcon();
  };
  setThemeIcon();

  /* ---------- Routeur ---------- */
  let examTimer = null, examRunning = false;
  async function go(view) {
    if (examRunning) {
      if (!(await confirmBox('Quitter l\'examen ?', 'L\'examen en cours sera perdu.', 'Quitter'))) return;
      stopExam();
    }
    document.querySelectorAll('.nav-btn[data-go]').forEach(b => b.classList.toggle('on', b.dataset.go === view));
    window.scrollTo(0, 0);
    ({ study: renderStudy, train: renderTrain, exam: renderExamHome, annales: renderAnnales, errors: renderErrors, settings: renderSettings }[view] || renderStudy)();
    navBadge();
    onScroll();
  }
  document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));

  /* ---------- Barre de lecture et sommaire qui suit la lecture ---------- */
  function onScroll() {
    const h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    $('#readbar').style.width = (max > 0 ? 100 * h.scrollTop / max : 0) + '%';
    const toc = $('#toc'); if (!toc) return;
    let active = null;
    document.querySelectorAll('[data-spy]').forEach(t => { if (t.getBoundingClientRect().top < 150) active = t.id; });
    toc.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + active));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('click', e => {
    const a = e.target.closest('#toc a'); if (!a) return;
    e.preventDefault();
    const t = document.getElementById(a.getAttribute('href').slice(1));
    if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 96, behavior: 'smooth' });
  });

  /* ---------- Utilitaires QCM ---------- */
  const stars = n => '<span class="stars" title="Poids à l\'examen">' + '★'.repeat(n) + '<span class="off">' + '★'.repeat(3 - n) + '</span></span>';
  const dots = n => '<span class="dots">' + [1, 2, 3].map(i => `<i class="${i <= n ? 'on' : ''}"></i>`).join('') + '</span>';
  function seriesStat(ch) {
    if (!ch.series) return null;
    let done = 0, ok = 0;
    ch.series.forEach((s, i) => { const r = S.series[ch.id + ':' + i]; if (r) { done++; if (r.best / s.length >= .8) ok++; } });
    return { done, ok, total: ch.series.length };
  }
  function dotClass(rec, n) { if (!rec) return ''; const r = rec.best / n; return r >= .8 ? 'ok' : r >= .5 ? 'mid' : 'ko'; }

  /* ---------- Gemini : explications (même mécanique qu'ANAT : flux continu, compteur, Annuler, suivi) ---------- */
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
  /* Contexte d'un QCM : énoncé, propositions dans l'ordre affiché, réponse officielle, réponse de l'étudiante, correction de l'app. */
  function qcmContext(q, chosen, order, ch) {
    const lt = o => L[order.indexOf(o)];
    return `Type : QCM (${KIND[q.k]})${q.annale ? ' ; annale : ' + q.annale : ''}${ch ? ' ; chapitre : ' + ch.title : ''}
Énoncé : ${plain(q.q)}
Propositions :
${order.map((o, j) => `${L[j]}. ${plain(q.o[o])}`).join('\n')}
Réponse officielle : ${lt(q.a)}. ${plain(q.o[q.a])}
Réponse de l'étudiante : ${chosen == null ? 'aucune' : lt(chosen) + '. ' + plain(q.o[chosen])}
Correction proposée par l'application : ${plain(q.exp)}
Source : ${q.src || ''}`;
  }
  /* host : conteneur ; ctxFn : fonction qui renvoie le contexte ; opts : { label, first, firstLabel, auto } */
  function askGemini(host, ctxFn, opts = {}) {
    if (!host) return;
    host.innerHTML = `<div class="gem">
      <button type="button" class="btn small gem-ask"><i class="fa-solid fa-wand-magic-sparkles"></i> ${esc(opts.label || 'Demander plus d\'explications à Gemini')}</button>
      <div class="gem-thread" hidden></div>
      <form class="gem-form" hidden><input placeholder="Posez une question de suivi à Gemini…" autocomplete="off"><button class="btn small primary" type="submit" aria-label="Envoyer"><i class="fa-solid fa-paper-plane"></i></button></form>
    </div>`;
    const thread = $('.gem-thread', host), form = $('.gem-form', host), btn = $('.gem-ask', host);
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
      const tick = setInterval(() => { sec.textContent = Math.round((Date.now() - t0) / 1000) + ' s'; }, 500);
      form.hidden = true;
      try {
        const r = await Gemini.explain(ctxFn(), hist, {
          signal: ctrl.signal,
          onModel: m => { st.textContent = 'Gemini rédige (' + m + ')…'; },
          onText: txt => { body.innerHTML = mdLite(txt); }
        });
        hist.push({ role: 'model', text: r });
        body.innerHTML = mdLite(r);
        status.remove();
      } catch (e) { hist.pop(); status.remove(); wait.classList.add('err'); body.textContent = e.message; if (!hist.length) btn.hidden = false; }
      clearInterval(tick);
      form.hidden = !hist.length;
      if (!form.hidden) $('input', form).focus({ preventScroll: true });
    };
    btn.onclick = () => {
      if (!(window.Gemini && Gemini.available())) {
        thread.hidden = false;
        thread.innerHTML = `<div class="gem-msg ai">Pour utiliser Gemini, collez votre clé gratuite dans <b>Réglages</b> (une minute, avec votre compte Google). <button type="button" class="btn-link gem-go">Ouvrir les réglages</button></div>`;
        $('.gem-go', thread).onclick = () => go('settings');
        return;
      }
      btn.hidden = true;
      const first = typeof opts.first === 'function' ? opts.first() : opts.first;
      if (first) send(first.text, first.label);
      else { thread.hidden = false; form.hidden = false; $('input', form).focus(); }
    };
    form.onsubmit = e => { e.preventDefault(); const i = $('input', form); const v = i.value.trim(); if (!v) return; i.value = ''; send(v); };
    if (opts.auto) btn.click();
  }
  function correctionHTML(q, chosen, order) {
    const ok = chosen === q.a;
    return `<div class="corr">
      <div class="verdict ${ok ? 'ok' : 'ko'}">${chosen == null ? 'Sans réponse.' : ok ? 'Correct.' : 'Incorrect.'} Réponse attendue : ${L[order.indexOf(q.a)]}.</div>
      <div>${q.exp}</div>
      <div class="src">${esc(q.src || '')}${q.annale ? ' · ' + esc(q.annale) : ''}</div>
      <div class="gem-slot"></div></div>`;
  }
  function wireAI(root, q, chosen, order, ch) {
    askGemini($('.gem-slot', root), () => qcmContext(q, chosen, order, ch), {
      first: chosen === q.a
        ? { text: 'J\'ai trouvé la bonne réponse, mais explique-moi en détail le raisonnement et le détail qui rend chaque autre proposition vraie ou fausse, avec un repère simple pour retenir.', label: 'Pouvez-vous détailler le raisonnement ?' }
        : { text: 'Je n\'ai pas bien compris cette correction. Explique-moi pourquoi ma réponse est fausse, comment reconnaître la bonne, avec un repère simple pour retenir.', label: 'Pouvez-vous m\'expliquer plus en détail ?' }
    });
  }
  function qcmCard(q, idx, order) {
    return `<div class="card qcm" data-i="${idx}">
      <div class="qhead"><span class="qnum">Question ${idx + 1}</span><span class="row">${q.annale ? '<span class="ann">Annale</span>' : ''}<span class="kind">${KIND[q.k]}</span></span></div>
      <div class="qtext">${q.q}</div>
      ${order.map((oi, j) => `<button class="opt" data-o="${oi}"><span class="l">${L[j]}</span><span>${q.o[oi]}</span></button>`).join('')}
      <div class="corr-slot"></div></div>`;
  }

  /* ---------- Vue Étudier ---------- */
  function chipsHTML(ch) {
    if (!ch.series) return '<span class="chip"><i class="fa-solid fa-compass"></i> Point de départ : méthode et priorités</span>';
    const st = seriesStat(ch), all = ch.series.flat(), ann = all.filter(q => q.annale).length;
    const cases = (ch.synth.match(/class="case"/g) || []).length;
    return `<span class="chip">${dots(ch.stars)} Priorité examen</span>
      <span class="chip"><i class="fa-solid fa-chart-simple"></i> ${esc(ch.exam)}</span>
      <span class="chip"><i class="fa-solid fa-list-check"></i> ${ch.series.length} séries · ${all.length} QCM · ${ann} d'annales · ${cases} cas pratique${cases > 1 ? 's' : ''}</span>
      <span class="chip"><i class="fa-solid fa-trophy"></i> Séries faites : ${st.done}/${st.total} · réussies (≥ 80 %) : ${st.ok}</span>`;
  }

  function renderStudy(chId) {
    chId = chId || S.last || MB.chapters[0].id;
    const ch = MB.get(chId) || MB.chapters[0];
    S.last = ch.id; save();
    const idx = MB.chapters.indexOf(ch);
    const groups = {};
    MB.chapters.forEach(c => (groups[c.group] = groups[c.group] || []).push(c));
    const opts = Object.entries(groups).map(([g, list]) => `<optgroup label="${esc(g)}">` + list.map(c => {
      const st = seriesStat(c);
      return `<option value="${c.id}" ${c.id === ch.id ? 'selected' : ''}>${c.n ? c.n + '. ' : ''}${esc(c.title)}${c.stars ? '  ' + '★'.repeat(c.stars) + '☆'.repeat(3 - c.stars) : ''}${st && st.done ? '  ·  séries ' + st.done + '/' + st.total : ''}</option>`;
    }).join('') + '</optgroup>').join('');

    $('#view').innerHTML = `
      <section class="chap-hero">
        <div class="chap-head"><div><div class="label">${esc(ch.group)}${ch.n ? ' · Chapitre ' + ch.n : ''}</div><h1>${esc(ch.title)}</h1></div>
          ${ch.stars ? `<div style="text-align:right">${stars(ch.stars)}</div>` : ''}</div>
        <div class="chips" id="chips">${chipsHTML(ch)}</div>
        <div class="picker">
          <label class="field"><span class="label">Changer de chapitre</span><select id="chap">${opts}</select></label>
          <div class="row">
            <button class="btn" id="prev" ${idx === 0 ? 'disabled' : ''} aria-label="Chapitre précédent"><i class="fa-solid fa-arrow-left"></i></button>
            <button class="btn" id="next" ${idx === MB.chapters.length - 1 ? 'disabled' : ''} aria-label="Chapitre suivant"><i class="fa-solid fa-arrow-right"></i></button>
            ${ch.series ? '<button class="btn" id="longSess" title="Toutes les séries du chapitre mélangées, corrigées en une fois"><i class="fa-solid fa-dumbbell"></i> Session longue</button>' : ''}
            <button class="btn" id="askSynth" title="Surlignez un passage de la synthèse avant de cliquer pour le faire expliquer"><i class="fa-solid fa-wand-magic-sparkles"></i> Question à Gemini</button>
          </div>
        </div>
      </section>
      <div class="layout">
        <aside class="card toc" id="toc"></aside>
        <div>
          <section class="card panel" id="secSynth" data-spy>
            <div class="eyebrow">Synthèse du chapitre</div>
            <div class="meta">Source : ${esc(ch.src || '')}</div>
            <div class="synth" id="synth">${ch.synth}</div>
            <div id="synthAI"></div>
          </section>
          ${(ch.series || []).map((s, i) => `<section class="card panel" id="secS${i}" data-spy>
            <div class="panel-h"><div><div class="eyebrow">Série ${i + 1} sur ${ch.series.length} · ${s.length} QCM niveau examen</div><h2 class="sec-title">Série ${i + 1}</h2>
            <p class="meta">Une seule proposition à cocher, pas de point négatif ; propositions mélangées à chaque tentative.</p></div>
            <span class="best" id="best${i}"></span></div>
            <div id="ser${i}"></div></section>`).join('')}
        </div>
      </div>`;

    $('#chap').onchange = e => go2(e.target.value);
    $('#prev').onclick = () => go2(MB.chapters[idx - 1].id);
    $('#next').onclick = () => go2(MB.chapters[idx + 1].id);
    const ls = $('#longSess'); if (ls) ls.onclick = () => { S.trainPrefs = Object.assign({ n: 15, mode: 'end' }, S.trainPrefs, { srcs: ['ch:' + ch.id] }); delete S.trainPrefs.src; save(); go('train'); };
    $('#askSynth').onclick = () => {
      const sel = String(window.getSelection() || '').trim().slice(0, 1500);
      askGemini($('#synthAI'), () => `Type : question sur la synthèse du cours\nChapitre ${ch.n} : ${ch.title}\nSynthèse du cours :\n${plain(ch.synth).slice(0, 12000)}`, {
        label: 'Poser une question à Gemini sur ce chapitre', auto: true,
        first: sel ? { text: `Explique-moi plus en détail ce passage de la synthèse : « ${sel} »`, label: `Expliquer : « ${sel.length > 140 ? sel.slice(0, 140) + '…' : sel} »` } : null
      });
      $('#synthAI').scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    /* Sommaire : titres de la synthèse, cas pratiques, puis les séries avec leur état */
    const hs = [...document.querySelectorAll('#synth > h2')];
    hs.forEach((h, i) => { h.id = 'h' + i; h.setAttribute('data-spy', ''); });
    const cases = [...document.querySelectorAll('#synth details.case')];
    cases.forEach((c, i) => { c.id = 'case' + i; });
    $('#toc').innerHTML = `<h4>Synthèse</h4>${hs.map(h => `<a href="#${h.id}">${esc(h.textContent)}</a>`).join('')}` +
      (cases.length ? `<div class="sep"></div><h4>Cas pratiques</h4>${cases.map((c, i) => `<a href="#case${i}" class="small"><i class="fa-solid fa-flask"></i> Cas ${i + 1}</a>`).join('')}` : '') +
      (ch.series ? `<div class="sep"></div><h4>Entraînement</h4>${ch.series.map((s, i) => `<a class="big" href="#secS${i}"><i class="fa-solid fa-list-check"></i> Série ${i + 1}<span class="dot ${dotClass(S.series[ch.id + ':' + i], s.length)}" id="tdot${i}"></span></a>`).join('')}` : '');
    (ch.series || []).forEach((_, i) => renderSeries(ch, i));
  }
  function go2(id) { window.scrollTo(0, 0); renderStudy(id); onScroll(); }

  function renderSeries(ch, si) {
    const qs = ch.series[si], answers = qs.map(() => null), key = ch.id + ':' + si, box = $('#ser' + si);
    const orders = qs.map(() => shuffle());
    const showBest = () => { const r = S.series[key]; $('#best' + si).innerHTML = r ? `<span class="chip solid"><i class="fa-solid fa-trophy"></i> Meilleur : ${r.best}/${qs.length}</span>` : ''; };
    showBest();
    box.innerHTML = qs.map((q, i) => qcmCard(q, i, orders[i])).join('') +
      `<div class="row" style="margin-top:16px"><button class="btn primary check">Corriger la série</button></div><div class="res"></div>`;
    box.querySelectorAll('.qcm').forEach(card => {
      const i = +card.dataset.i;
      card.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        if (card.classList.contains('done')) return;
        answers[i] = +b.dataset.o;
        card.querySelectorAll('.opt').forEach(x => x.classList.toggle('sel', x === b));
      });
    });
    $('.check', box).onclick = async () => {
      const missing = answers.filter(a => a == null).length;
      if (missing && !(await confirmBox('Corriger maintenant ?', missing + ' question(s) sans réponse seront comptées fausses.', 'Corriger'))) return;
      let score = 0;
      box.querySelectorAll('.qcm').forEach(card => {
        const i = +card.dataset.i, q = qs[i], c = answers[i];
        if (c === q.a) score++;
        if (c != null) track(q, c);
        card.classList.add('done');
        card.querySelectorAll('.opt').forEach(b => {
          const o = +b.dataset.o; b.disabled = true; b.classList.remove('sel');
          if (o === q.a) b.classList.add('good'); else if (o === c) b.classList.add('bad');
        });
        $('.corr-slot', card).innerHTML = correctionHTML(q, c, orders[i]);
        wireAI(card, q, c, orders[i], ch);
      });
      const rec = S.series[key];
      S.series[key] = { best: Math.max(score, rec ? rec.best : 0), last: score, date: Date.now() }; save();
      $('.check', box).remove();
      $('.res', box).innerHTML = `<div class="card score" style="margin-top:16px"><div class="big">${score}/${qs.length}</div><div>${score === qs.length ? 'Série parfaite.' : score >= qs.length * .8 ? 'Très bon niveau : relisez les corrections des erreurs.' : score >= qs.length * .6 ? 'Correct, mais les pièges restent à maîtriser : relisez les corrections.' : 'À retravailler : relisez la synthèse, puis refaites la série.'}</div>
        <div class="row" style="margin-left:auto"><button class="btn again">Recommencer</button>${si + 1 < ch.series.length ? '<button class="btn primary nexts">Série suivante</button>' : ''}</div></div>`;
      $('.again', box).onclick = () => renderSeries(ch, si);
      const n = $('.nexts', box); if (n) n.onclick = () => { const t = $('#secS' + (si + 1)); window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 96, behavior: 'smooth' }); };
      $('#tdot' + si).className = 'dot ' + dotClass(S.series[key], qs.length);
      $('#chips').innerHTML = chipsHTML(ch);
      navBadge(); save();
      showBest(); toast('Score enregistré : ' + score + '/' + qs.length);
    };
  }

  /* ---------- Examen blanc ---------- */
  function renderExamHome() {
    const hist = (S.exams || []).slice(-5).reverse();
    $('#view').innerHTML = `<section class="chap-hero"><div class="label">Examen blanc</div><h1>Conditions réelles</h1>
      <div class="chips"><span class="chip"><i class="fa-solid fa-list-check"></i> 15 QCM</span><span class="chip"><i class="fa-solid fa-stopwatch"></i> 1 heure</span><span class="chip"><i class="fa-solid fa-ban"></i> Pas de point négatif</span><span class="chip"><i class="fa-solid fa-shuffle"></i> Tirage pondéré par les annales</span></div></section>
      <div class="card panel">
      <p>Calqué sur l'examen de la Dre Martiny : une seule proposition à cocher et pas de retour sur une question validée. Les questions sont tirées de tous les chapitres, en proportion de leur poids aux annales (au plus 2 par chapitre), et les propositions sont mélangées : chaque tirage est un examen différent.</p>
      <label class="row" style="margin:14px 0"><input type="checkbox" id="noback" checked> Pas de retour en arrière (comme à l'examen)</label>
      <button class="btn primary" id="start"><i class="fa-solid fa-play"></i> Commencer</button>
      ${hist.length ? '<h3 style="font-weight:500;margin-top:28px">Derniers examens</h3><ul>' + hist.map(e => `<li>${new Date(e.date).toLocaleDateString('fr-BE')} : <b>${e.score}/15</b> (${(e.score * 20 / 15).toFixed(1).replace('.', ',')}/20)</li>`).join('') + '</ul>' : ''}
    </div>`;
    $('#start').onclick = () => startExam($('#noback').checked, drawExam(), {
      done: score => { S.exams.push({ date: Date.now(), score }); },
      again: renderExamHome
    });
  }
  function drawExam() {
    const pool = [];
    MB.chapters.forEach(ch => (ch.series || []).forEach(s => s.forEach(q => pool.push({ q, ch, w: ch.stars || 1 }))));
    const picked = [], perCh = {};
    while (picked.length < 15 && pool.length) {
      const tot = pool.reduce((a, p) => a + p.w, 0); let r = Math.random() * tot, k = 0;
      while ((r -= pool[k].w) > 0) k++;
      const p = pool.splice(k, 1)[0];
      if ((perCh[p.ch.id] || 0) >= 2) continue;
      perCh[p.ch.id] = (perCh[p.ch.id] || 0) + 1; picked.push(p);
    }
    return picked.map(p => ({ q: p.q, ch: p.ch, order: shuffle(), ans: null }));
  }
  function stopExam() { clearInterval(examTimer); examRunning = false; }
  /* items : [{ q, ch, order, ans }] ; cfg : { done(score, total), again(), label } */
  function startExam(noBack, items, cfg) {
    const N = items.length; let cur = 0; const end = Date.now() + 60 * 60 * 1000;
    examRunning = true;
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('on'));
    function tick() {
      const left = Math.max(0, end - Date.now()), m = Math.floor(left / 60000), s = Math.floor(left / 1000) % 60;
      const t = $('#timer'); if (t) { t.textContent = m + ':' + String(s).padStart(2, '0'); t.classList.toggle('low', left < 5 * 60000); }
      if (!left) finish();
    }
    function screen() {
      const it = items[cur];
      $('#view').innerHTML = `<div class="card exam-bar"><span class="timer" id="timer"></span><div class="progress"><div style="width:${cur / N * 100}%"></div></div><span class="muted">${cfg.label ? esc(cfg.label) + ' · ' : ''}${cur + 1}/${N}</span></div>` +
        qcmCard(it.q, cur, it.order) +
        `<div class="row">${!noBack && cur > 0 ? '<button class="btn" id="back"><i class="fa-solid fa-arrow-left"></i> Précédente</button>' : ''}<button class="btn primary" id="val" style="margin-left:auto">${cur === N - 1 ? 'Terminer l\'examen' : 'Valider et continuer'}</button></div>`;
      document.querySelectorAll('.qcm .opt').forEach(b => {
        if (+b.dataset.o === it.ans) b.classList.add('sel');
        b.onclick = () => { it.ans = +b.dataset.o; document.querySelectorAll('.qcm .opt').forEach(x => x.classList.toggle('sel', x === b)); };
      });
      const back = $('#back'); if (back) back.onclick = () => { cur--; screen(); };
      $('#val').onclick = async () => {
        if (it.ans == null && !(await confirmBox('Aucune réponse', 'Passer cette question sans répondre ?', 'Passer'))) return;
        if (cur === N - 1) return finish();
        cur++; screen();
      };
      tick();
    }
    function finish() {
      stopExam();
      const score = items.filter(it => it.ans === it.q.a).length;
      items.forEach(it => { if (it.ans != null) track(it.q, it.ans); });
      cfg.done(score, N); save(); navBadge();
      $('#view').innerHTML = `<div class="card score"><div><div class="label">Résultat${cfg.label ? ' · ' + esc(cfg.label) : ''}</div><div class="big">${score}/${N}</div></div><div class="big">${(score * 20 / N).toFixed(1).replace('.', ',')}/20</div><div class="row" style="margin-left:auto"><button class="btn" id="redo">${cfg.againLabel || 'Nouvel examen'}</button></div></div>
        <h2 class="sec-title" style="margin:28px 0 6px">Correction détaillée</h2>` + items.map((it, i) => qcmCard(it.q, i, it.order)).join('');
      document.querySelectorAll('.qcm').forEach((card, i) => {
        const it = items[i];
        $('.qnum', card).textContent = 'Question ' + (i + 1) + ' · ' + it.ch.title;
        card.querySelectorAll('.opt').forEach(b => { const o = +b.dataset.o; b.disabled = true; if (o === it.q.a) b.classList.add('good'); else if (o === it.ans) b.classList.add('bad'); });
        $('.corr-slot', card).innerHTML = correctionHTML(it.q, it.ans, it.order);
        wireAI(card, it.q, it.ans, it.order, it.ch);
      });
      $('#redo').onclick = () => cfg.again();
      window.scrollTo(0, 0);
    }
    screen(); examTimer = setInterval(tick, 1000);
  }

  /* ---------- Annales : chaque examen, complet et dans son ordre d'origine ---------- */
  function renderAnnales() {
    const list = MB.annales || [];
    $('#view').innerHTML = `<section class="chap-hero"><div class="label">Annales</div><h1>Les examens tels qu'ils ont été posés</h1>
      <div class="chips"><span class="chip"><i class="fa-solid fa-scroll"></i> ${list.length} examens</span><span class="chip"><i class="fa-solid fa-quote-left"></i> Formulation d'origine</span><span class="chip"><i class="fa-solid fa-stopwatch"></i> 1 heure</span></div></section>
      <div class="card panel">
      <p>Chaque examen est repris <b>mot pour mot</b> (seules l'orthographe et les coquilles de retranscription sont corrigées), avec ses questions dans l'ordre d'origine. Par défaut, les propositions restent aussi dans l'ordre de l'examen ; cochez la case pour les mélanger si vous refaites un examen déjà connu.</p>
      <p class="muted">Bon à savoir : dans les vrais examens, la proposition la plus longue n'est pas plus souvent la bonne. Ne vous fiez jamais à la longueur.</p>
      <label class="row" style="margin:6px 0 18px"><input type="checkbox" id="annShuffle"> Mélanger les propositions</label>
      <div class="ann-grid">${list.map(ex => {
        const its = annaleItems(ex), r = S.annales[ex.id];
        return `<div class="ann-card">
          <div class="ann-top"><span class="ann">${esc(ex.label)}</span><span class="muted">${its.length} questions</span></div>
          <h3>${esc(ex.title)}</h3>
          <p class="muted">${esc(ex.note)}</p>
          <div class="ann-foot">${r ? `<span class="chip solid"><i class="fa-solid fa-trophy"></i> Meilleur : ${r.best}/${its.length}</span>` : '<span class="muted">Pas encore tenté</span>'}
          <button class="btn primary" data-ann="${ex.id}"><i class="fa-solid fa-play"></i> Commencer</button></div></div>`;
      }).join('')}</div></div>`;
    document.querySelectorAll('[data-ann]').forEach(b => b.onclick = () => {
      const ex = list.find(e => e.id === b.dataset.ann), mix = $('#annShuffle').checked;
      const items = annaleItems(ex).map(f => ({ q: f.q, ch: f.ch, order: mix ? shuffle() : [0, 1, 2, 3, 4], ans: null }));
      startExam(true, items, {
        label: ex.title,
        done: score => { const r = S.annales[ex.id]; S.annales[ex.id] = { best: Math.max(score, r ? r.best : 0), last: score, date: Date.now() }; },
        again: () => { go('annales'); }, againLabel: 'Retour aux annales'
      });
    });
  }

  /* ---------- Entraînement libre : par thème, par chapitre ou sur tout le cours ---------- */
  const COUNTS = [5, 10, 15, 20, 30, 0]; // 0 = toutes
  function trainSources() {
    const src = [];
    (MB.themes || []).forEach(th => src.push({ id: 'th:' + th.id, kind: 'th', title: th.title, icon: th.icon, keys: themePool(th) }));
    MB.chapters.filter(c => c.series).forEach(c => src.push({ id: 'ch:' + c.id, kind: 'ch', title: (c.n ? c.n + '. ' : '') + c.title, keys: [...QBYKEY.keys()].filter(k => QBYKEY.get(k).ch === c && !QBYKEY.get(k).q.th) }));
    src.push({ id: 'all', kind: 'all', title: 'Tout le cours', keys: [...QBYKEY.keys()] });
    return src;
  }
  function renderTrain() {
    const P = Object.assign({ srcs: ['th:ist'], n: 15, mode: 'end' }, S.trainPrefs);
    if (!Array.isArray(P.srcs)) P.srcs = P.src && P.src !== 'all' ? [P.src] : []; // anciennes préférences (une seule source)
    delete P.src;
    const srcs = trainSources(), get = id => srcs.find(s => s.id === id) || srcs[0];
    /* Plusieurs thèmes et chapitres peuvent être cochés : la session réunit leurs questions, sans doublon. */
    const combined = () => {
      const picked = P.srcs.map(get).filter(Boolean);
      if (!picked.length) return get('all');
      if (picked.length === 1) return picked[0];
      const keys = [...new Set(picked.flatMap(s => s.keys))];
      const title = picked.length <= 3 ? picked.map(s => s.title).join(' + ') : picked.length + ' thèmes et chapitres combinés';
      return { id: 'mix:' + P.srcs.slice().sort().join(','), title, keys };
    };
    const isOn = id => id === 'all' ? !P.srcs.length : P.srcs.includes(id);
    const best = id => { const r = S.train[id]; return r ? `<span class="tb-best">Meilleur : ${r.best} %</span>` : ''; };
    $('#view').innerHTML = `<section class="chap-hero"><div class="label">Entraînement</div><h1>Une session à votre mesure</h1>
      <div class="chips"><span class="chip"><i class="fa-solid fa-layer-group"></i> ${(MB.themes || []).length} thèmes transversaux</span><span class="chip"><i class="fa-solid fa-list-ol"></i> De 5 questions à tout le cours</span><span class="chip"><i class="fa-solid fa-shuffle"></i> Nouveau tirage à chaque session</span></div></section>
      <div class="card panel">
      <div class="eyebrow">1. Que voulez-vous travailler ?</div>
      <p class="muted">Les thèmes reprennent les questions transversales de l'examen (« De nombreux agents… À ce sujet ») : questions écrites pour le thème et questions des chapitres qui s'y rapportent.</p>
      <p class="muted"><b>Cochez autant de thèmes et de chapitres que vous voulez</b> : la session mélange leurs questions. Rien de coché = tout le cours.</p>
      <div class="theme-grid">${srcs.filter(s => s.kind === 'th').map(s => `<button class="theme-card${isOn(s.id) ? ' on' : ''}" data-src="${s.id}"><i class="fa-solid ${s.icon}"></i><b>${esc(s.title)}</b><span class="muted">${s.keys.length} questions</span>${best(s.id)}</button>`).join('')}</div>
      <div class="label" style="margin:20px 0 8px">Chapitres (toutes leurs séries)</div>
      <div class="ch-chips">${srcs.filter(s => s.kind === 'ch').map(s => `<button class="ch-chip${isOn(s.id) ? ' on' : ''}" data-src="${s.id}">${esc(s.title)} <span class="muted">${s.keys.length}</span></button>`).join('')}
        <button class="ch-chip all${isOn('all') ? ' on' : ''}" data-src="all"><i class="fa-solid fa-globe"></i> Tout le cours <span class="muted">${get('all').keys.length}</span></button></div>
      <div class="eyebrow" style="margin-top:28px">2. Combien de questions avant la correction ?</div>
      <div class="seg" id="trN">${COUNTS.map(n => `<button data-n="${n}" class="${n === P.n ? 'on' : ''}">${n || 'Toutes'}</button>`).join('')}</div>
      <div class="eyebrow" style="margin-top:28px">3. Quand corriger ?</div>
      <div class="seg" id="trMode"><button data-m="end" class="${P.mode === 'end' ? 'on' : ''}">À la fin de la session</button><button data-m="each" class="${P.mode === 'each' ? 'on' : ''}">Après chaque question</button></div>
      <div class="row" style="margin-top:26px"><button class="btn primary" id="trGo"><i class="fa-solid fa-play"></i> Commencer</button><span class="muted" id="trInfo"></span></div>
      </div>`;
    const info = () => { const s = combined(); const n = P.n ? Math.min(P.n, s.keys.length) : s.keys.length; $('#trInfo').textContent = `${s.title} : ${n} question${n > 1 ? 's' : ''}${n < (P.n || 0) ? ' (toutes celles disponibles)' : ''}, correction ${P.mode === 'end' ? 'à la fin' : 'après chaque question'}.`; };
    const pick = id => {
      P.srcs = id === 'all' ? [] : P.srcs.includes(id) ? P.srcs.filter(x => x !== id) : [...P.srcs, id];
      document.querySelectorAll('[data-src]').forEach(b => b.classList.toggle('on', isOn(b.dataset.src)));
      info();
    };
    document.querySelectorAll('[data-src]').forEach(b => b.onclick = () => pick(b.dataset.src));
    document.querySelectorAll('#trN button').forEach(b => b.onclick = () => { P.n = +b.dataset.n; document.querySelectorAll('#trN button').forEach(x => x.classList.toggle('on', x === b)); info(); });
    document.querySelectorAll('#trMode button').forEach(b => b.onclick = () => { P.mode = b.dataset.m; document.querySelectorAll('#trMode button').forEach(x => x.classList.toggle('on', x === b)); info(); });
    $('#trGo').onclick = () => {
      S.trainPrefs = P; save();
      const s = combined(), keys = s.keys.slice().sort(() => Math.random() - .5);
      runSession(P.n ? keys.slice(0, P.n) : keys, s, P.mode);
    };
    info();
  }
  /* Session : toutes les questions sur une page, correction à la fin (ou à chaque clic). */
  function runSession(keys, src, mode) {
    const items = keys.map(k => ({ k, q: QBYKEY.get(k).q, ch: QBYKEY.get(k).ch, order: shuffle(), ans: null, done: false }));
    const N = items.length;
    $('#view').innerHTML = `<div class="card exam-bar"><span class="muted">${esc(src.title)}</span><div class="progress"><div id="sProg" style="width:0%"></div></div><span class="muted" id="sCount">0/${N}</span><button class="btn small primary" id="sTop">${mode === 'end' ? 'Corriger' : 'Terminer'}</button></div>
      <div id="sList">${items.map((it, i) => qcmCard(it.q, i, it.order)).join('')}</div>
      <div class="row" style="margin-top:16px"><button class="btn primary" id="sCheck">${mode === 'end' ? 'Corriger la session' : 'Terminer la session'}</button></div><div id="sRes"></div>`;
    const cards = [...document.querySelectorAll('#sList .qcm')];
    cards.forEach((card, i) => { const h = $('.qnum', card); h.textContent = 'Question ' + (i + 1) + ' sur ' + N + ' · ' + items[i].ch.title; });
    const progress = () => {
      const n = items.filter(it => it.ans != null).length;
      $('#sCount').textContent = n + '/' + N; $('#sProg').style.width = (100 * n / N) + '%';
    };
    const reveal = (card, it) => {
      it.done = true; card.classList.add('done');
      card.querySelectorAll('.opt').forEach(b => { const o = +b.dataset.o; b.disabled = true; b.classList.remove('sel'); if (o === it.q.a) b.classList.add('good'); else if (o === it.ans) b.classList.add('bad'); });
      $('.corr-slot', card).innerHTML = correctionHTML(it.q, it.ans, it.order);
      wireAI(card, it.q, it.ans, it.order, it.ch);
      if (it.ans != null) track(it.q, it.ans);
    };
    const finish = () => {
      cards.forEach((card, i) => { if (!items[i].done) reveal(card, items[i]); });
      const score = items.filter(it => it.ans === it.q.a).length, pct = Math.round(100 * score / N);
      const r = S.train[src.id]; S.train[src.id] = { best: Math.max(pct, r ? r.best : 0), last: pct, date: Date.now() };
      save(); navBadge();
      ['#sTop', '#sCheck'].forEach(s => { const b = $(s); if (b) b.remove(); });
      const missed = items.filter(it => it.ans !== it.q.a).map(it => it.k);
      $('#sRes').innerHTML = `<div class="card score" style="margin-top:16px"><div><div class="label">${esc(src.title)}</div><div class="big">${score}/${N}</div></div><div class="big">${(score * 20 / N).toFixed(1).replace('.', ',')}/20</div>
        <div class="row" style="margin-left:auto">${missed.length ? `<button class="btn" id="sMissed">Refaire les ${missed.length} ratée${missed.length > 1 ? 's' : ''}</button>` : ''}<button class="btn" id="sNew">Nouveau tirage</button><button class="btn" id="sBack">Autre session</button></div></div>`;
      const m = $('#sMissed'); if (m) m.onclick = () => { runSession(missed.sort(() => Math.random() - .5), src, mode); window.scrollTo(0, 0); };
      $('#sNew').onclick = () => { const keys = src.keys.slice().sort(() => Math.random() - .5); runSession(keys.slice(0, N), src, mode); window.scrollTo(0, 0); };
      $('#sBack').onclick = () => go('train');
      $('#sRes').scrollIntoView({ behavior: 'smooth', block: 'center' });
      toast('Session corrigée : ' + score + '/' + N);
    };
    cards.forEach((card, i) => card.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      const it = items[i]; if (it.done) return;
      it.ans = +b.dataset.o;
      card.querySelectorAll('.opt').forEach(x => x.classList.toggle('sel', x === b));
      progress();
      if (mode === 'each') { reveal(card, it); save(); navBadge(); if (items.every(x => x.done)) finish(); }
    }));
    const check = async () => {
      const missing = items.filter(it => it.ans == null).length;
      if (missing && !(await confirmBox('Corriger maintenant ?', missing + ' question(s) sans réponse seront comptées fausses.', 'Corriger'))) return;
      finish();
    };
    ['#sTop', '#sCheck'].forEach(s => { const b = $(s); if (b) b.onclick = check; });
    window.scrollTo(0, 0);
  }

  /* ---------- Mes erreurs : révision des questions ratées ---------- */
  function renderErrors() {
    const keys = Object.keys(S.errors).filter(k => QBYKEY.has(k));
    const byCh = {};
    keys.forEach(k => { const { ch } = QBYKEY.get(k); (byCh[ch.id] = byCh[ch.id] || []).push(k); });
    $('#view').innerHTML = `<section class="chap-hero"><div class="label">Mes erreurs</div><h1>Revoir ce qui a coincé</h1>
      <div class="chips"><span class="chip"><i class="fa-solid fa-rotate"></i> ${keys.length} question${keys.length > 1 ? 's' : ''} à revoir</span><span class="chip"><i class="fa-solid fa-check-double"></i> Retirée après 2 réussites de suite</span></div></section>
      <div class="card panel">
      ${keys.length ? `<p>Toute question ratée dans une série, un examen blanc ou une annale est notée ici. Elle disparaît de la liste quand vous y répondez juste <b>deux fois de suite</b>. Les questions les plus souvent ratées passent en premier.</p>
      <div class="row" style="margin:6px 0 20px"><button class="btn primary" id="revAll"><i class="fa-solid fa-play"></i> Réviser (${Math.min(15, keys.length)} questions)</button></div>
      <div class="err-list">${MB.chapters.filter(c => byCh[c.id]).map(c => `<div class="err-row"><span>${c.n ? c.n + '. ' : ''}${esc(c.title)}</span><span class="muted">${byCh[c.id].length}</span><button class="btn small" data-rev="${c.id}">Réviser ce chapitre</button></div>`).join('')}</div>`
      : '<p>Aucune erreur à revoir pour le moment. Faites des séries, un examen blanc ou une annale : les questions ratées apparaîtront ici.</p>'}
      </div>`;
    const start = list => {
      list.sort((a, b) => (S.errors[b].n - S.errors[a].n) || (S.errors[a].d - S.errors[b].d));
      renderReview(list.slice(0, 15));
    };
    const all = $('#revAll'); if (all) all.onclick = () => start(keys.slice());
    document.querySelectorAll('[data-rev]').forEach(b => b.onclick = () => start(byCh[b.dataset.rev].slice()));
  }
  /* Révision : une question à la fois, correction immédiate. */
  function renderReview(keys) {
    let cur = 0, good = 0;
    const screen = () => {
      const { q, ch } = QBYKEY.get(keys[cur]), order = shuffle();
      $('#view').innerHTML = `<div class="card exam-bar"><span class="muted">${esc(ch.title)}</span><div class="progress"><div style="width:${cur / keys.length * 100}%"></div></div><span class="muted">${cur + 1}/${keys.length}</span></div>` +
        qcmCard(q, cur, order) + '<div class="row" id="revNav"></div>';
      const card = $('.qcm');
      card.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        if (card.classList.contains('done')) return;
        const c = +b.dataset.o; card.classList.add('done');
        if (c === q.a) good++;
        track(q, c); save(); navBadge();
        card.querySelectorAll('.opt').forEach(x => { const o = +x.dataset.o; x.disabled = true; if (o === q.a) x.classList.add('good'); else if (o === c) x.classList.add('bad'); });
        $('.corr-slot', card).innerHTML = correctionHTML(q, c, order);
        wireAI(card, q, c, order, ch);
        $('#revNav').innerHTML = `<button class="btn primary" id="revNext" style="margin-left:auto">${cur === keys.length - 1 ? 'Voir le bilan' : 'Question suivante'}</button>`;
        $('#revNext').onclick = () => { if (++cur < keys.length) { screen(); window.scrollTo(0, 0); } else done(); };
      });
    };
    const done = () => {
      $('#view').innerHTML = `<div class="card score"><div><div class="label">Révision terminée</div><div class="big">${good}/${keys.length}</div></div><div>${errorCount()} question${errorCount() > 1 ? 's' : ''} encore à revoir.</div><div class="row" style="margin-left:auto"><button class="btn" id="back">Retour à mes erreurs</button></div></div>`;
      $('#back').onclick = () => go('errors');
      window.scrollTo(0, 0);
    };
    screen();
  }

  /* ---------- Réglages ---------- */
  function renderSettings() {
    const st = S.settings || {};
    $('#view').innerHTML = `<section class="chap-hero"><div class="label">Réglages</div><h1>Couleurs, Gemini et progression</h1></section>
      <div class="card panel">
      <div class="eyebrow">Couleurs de l'application</div>
      <div class="pal-grid">${Object.keys(Palettes.P).map(k => { const p = Palettes.P[k]; return `<button class="pal${k === Palettes.current() ? ' on' : ''}" data-pal="${k}"><div class="sw" style="background:linear-gradient(135deg, ${p.primary}, ${p.second})"></div><b>${esc(p.name)}</b><span>${esc(p.desc)}</span></button>`; }).join('')}</div>
      <div class="eyebrow" style="margin-top:30px">Aide Gemini</div>
      <p>Les boutons <b>Aide Gemini</b> (sous chaque correction) et <b>Question à Gemini</b> (synthèse, ou passage surligné) ouvrent un tuteur qui répond à vos questions de suivi. Créez une clé gratuite propre à ce cours sur <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a> (« Create API key »). La clé reste dans ce navigateur : elle n'est ni écrite dans les fichiers, ni incluse dans l'export.</p>
      <label class="field"><span class="label">Clé API</span><input id="k" type="password" autocomplete="off" value="${esc(st.geminiKey || '')}" placeholder="Collez votre clé ici"></label>
      <label class="field"><span class="label">Modèle (facultatif)</span><input id="m" value="${esc(st.geminiModel || '')}" placeholder="${Gemini.DEFAULT_MODEL}"></label>
      <div class="row"><button class="btn primary" id="sv">Enregistrer</button><button class="btn" id="ts">Tester la connexion</button><span id="msg" class="muted"></span></div>
      <div class="eyebrow" style="margin-top:30px">Progression</div>
      <p class="muted">La progression est enregistrée dans ce navigateur. Exportez-la pour la transférer sur un autre appareil.</p>
      <div class="row"><button class="btn" id="ex"><i class="fa-solid fa-download"></i> Exporter</button><label class="btn"><i class="fa-solid fa-upload"></i> Importer<input type="file" id="im" accept=".json" hidden></label><button class="btn" id="rs"><i class="fa-solid fa-rotate-left"></i> Réinitialiser</button></div>
    </div>`;
    document.querySelectorAll('.pal').forEach(b => b.onclick = () => {
      Palettes.choose(b.dataset.pal);
      document.querySelectorAll('.pal').forEach(x => x.classList.toggle('on', x === b));
      toast('Palette : ' + Palettes.P[b.dataset.pal].name);
    });
    $('#sv').onclick = () => { S.settings = { geminiKey: $('#k').value.trim(), geminiModel: $('#m').value.trim() }; save(); toast('Réglages enregistrés'); };
    $('#ts').onclick = async () => {
      S.settings = { geminiKey: $('#k').value.trim(), geminiModel: $('#m').value.trim() }; save();
      $('#msg').textContent = 'Test en cours…';
      try { const r = await Gemini.test(); $('#msg').textContent = r.ok ? 'Connexion réussie (' + r.model + ').' : 'Réponse inattendue.'; }
      catch (e) { $('#msg').textContent = e.message; }
    };
    $('#ex').onclick = () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify({ series: S.series, exams: S.exams, annales: S.annales, errors: S.errors, train: S.train }, null, 1)], { type: 'application/json' }));
      a.download = 'microbio_progression.json'; a.click();
    };
    $('#im').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      f.text().then(t => { try { const j = JSON.parse(t); S.series = j.series || {}; S.exams = j.exams || []; S.annales = j.annales || {}; S.errors = j.errors || {}; S.train = j.train || {}; save(); navBadge(); toast('Progression importée'); } catch (err) { toast('Fichier illisible'); } });
    };
    $('#rs').onclick = async () => { if (await confirmBox('Réinitialiser ?', 'Toutes les séries, examens, annales et erreurs enregistrés seront effacés (la clé Gemini est conservée).', 'Réinitialiser')) { S.series = {}; S.exams = []; S.annales = {}; S.errors = {}; S.train = {}; save(); navBadge(); toast('Progression effacée'); } };
  }

  Typo.watch($('#view')); Typo.watch($('#modal-back'));
  const hm = /ch=([\w-]+)/.exec(location.hash); if (hm && MB.get(hm[1])) S.last = hm[1]; // lien direct vers un chapitre
  go('study');
})();
