/* Correction, explications et génération assistées par Gemini (facultatif). La clé reste dans le navigateur de l'utilisatrice.
   Reprise de l'implémentation de référence testée de l'app ANAT : seuls la clé de stockage et les prompts changent. */
window.Gemini = (function () {
  const DEFAULT_MODEL = 'gemini-flash-latest';
  const API = 'https://generativelanguage.googleapis.com/v1beta/models/';
  const STORE = 'biochPathoV1'; // propre à cette app : les apps ouvertes en file:// partagent le même localStorage
  const COURSE = 'biochimie pathologique (3e bachelier en médecine, Université de Mons, cours du Pr Michaël Piagnerelli)';
  const STYLE = 'Français soigné, ton d\'enseignant, phrases courtes, aucun tiret cadratin, aucun emoji, pas de titres Markdown.';

  function settings() {
    try { return JSON.parse(localStorage.getItem(STORE) || '{}').settings || {}; } catch (e) { return {}; }
  }
  function available() { return !!settings().geminiKey; }

  // Modèles de secours essayés si le modèle choisi est saturé (503), indisponible (404) ou trop lent (délai dépassé).
  const FALLBACKS = ['gemini-flash-latest', 'gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-flash-lite-latest', 'gemini-2.0-flash'];
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  // Les modèles récents « réfléchissent » avant de répondre : inutile (et lent) pour une explication de cours.
  // Selon le modèle, le réglage accepté diffère (Gemini 2.5 : thinkingBudget ; Gemini 3 : thinkingLevel) :
  // on essaie du plus rapide au plus permissif, puis sans réglage. Index = niveau d'essai.
  const THINK = [{ thinkingConfig: { thinkingBudget: 0 } }, { thinkingConfig: { thinkingLevel: 'low' } }, {}];
  const keyError = err => (err.status === 400 && /api key/i.test(err.message || '')) || err.status === 401 || err.status === 403;

  function httpError(status, message) { const e = new Error(message || ''); e.status = status; return e; }
  async function readError(res) {
    let detail = '';
    try { const j = await res.json(); detail = (j.error && j.error.message) || ''; } catch (e) {}
    return httpError(res.status, detail);
  }

  /* Requête simple (réponse complète), avec délai maximal. */
  async function callModel(model, key, body, timeoutMs) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch(API + encodeURIComponent(model) + ':generateContent', {
        method: 'POST', signal: ctrl.signal,
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify(body)
      });
      if (!res.ok) throw await readError(res);
      const data = await res.json();
      return textOf(data);
    } catch (e) {
      if (e.name === 'AbortError') throw httpError('timeout');
      throw e;
    } finally { clearTimeout(timer); }
  }
  const textOf = data => ((((data.candidates || [])[0] || {}).content || {}).parts || []).filter(p => !p.thought).map(p => p.text || '').join('');

  /* Requête en continu (SSE) : le texte s'affiche au fur et à mesure.
     Délai maximal avant le premier morceau, puis délai maximal global ; signal externe pour « Annuler ». */
  async function streamModel(model, key, body, onText, outer, firstMs, totalMs) {
    const ctrl = new AbortController();
    let why = null;
    const stop = r => { why = r; ctrl.abort(); };
    const onOuter = () => stop('cancel');
    if (outer) { if (outer.aborted) throw httpError('cancel'); outer.addEventListener('abort', onOuter); }
    let tFirst = setTimeout(() => stop('timeout'), firstMs);
    const tTotal = setTimeout(() => stop('timeout'), totalMs);
    let full = '';
    try {
      const res = await fetch(API + encodeURIComponent(model) + ':streamGenerateContent?alt=sse', {
        method: 'POST', signal: ctrl.signal,
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify(body)
      });
      if (!res.ok) throw await readError(res);
      const reader = res.body.getReader(), dec = new TextDecoder();
      let buf = '';
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        let i;
        while ((i = buf.indexOf('\n')) >= 0) {
          const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
          if (!line.startsWith('data:')) continue;
          let j; try { j = JSON.parse(line.slice(5)); } catch (e) { continue; }
          if (j.error) throw httpError(j.error.code || 500, j.error.message);
          const t = textOf(j);
          if (t) { if (tFirst) { clearTimeout(tFirst); tFirst = null; } full += t; onText(full); }
        }
      }
      if (!full.trim()) throw httpError('empty');
      return full;
    } catch (e) {
      if (e.name === 'AbortError') throw httpError(why || 'timeout');
      throw e;
    } finally {
      clearTimeout(tFirst); clearTimeout(tTotal);
      if (outer) outer.removeEventListener('abort', onOuter);
    }
  }

  function friendly(err) {
    const s = err.status;
    if (s === 'cancel') return 'Demande annulée.';
    if (s === 'timeout') return 'Gemini ne répond pas (délai dépassé, y compris avec les modèles de secours). Réessayez dans un instant ; si cela persiste, laissez le champ « Modèle » vide dans Réglages.';
    if (s === 'empty') return 'Gemini a renvoyé une réponse vide. Réessayez.';
    if (s === 400 && /api key/i.test(err.message)) return 'Clé API refusée : vérifiez qu\'elle a été copiée entièrement.';
    if (s === 401 || s === 403) return 'Clé API refusée ou non autorisée pour ce modèle (erreur ' + s + ').';
    if (s === 429) return 'Quota gratuit atteint pour le moment (erreur 429). Réessayez dans une minute.';
    if (s === 503 || s === 500) return 'Les serveurs de Google sont momentanément saturés (erreur ' + s + '). La clé est valide : réessayez dans quelques instants.';
    if (s === 404) return 'Modèle introuvable (erreur 404). Laissez le champ « Modèle » vide pour utiliser le modèle par défaut.';
    return 'Erreur ' + (s || 'réseau') + (err.message ? ' : ' + String(err.message).replace(/[.\s]+$/, '') : '') + '.';
  }

  function keyAndModels() {
    const s = settings();
    const key = (s.geminiKey || '').trim();
    if (!key) throw new Error('Aucune clé API enregistrée (bouton Réglages).');
    const chosen = (s.geminiModel || DEFAULT_MODEL).trim();
    return { key, models: [chosen, ...FALLBACKS.filter(m => m !== chosen)] };
  }

  /* Boucle commune : essaie chaque modèle ; sans « réflexion » d'abord, avec si le modèle l'exige. */
  async function withFallback(run, onModel) {
    const { key, models } = keyAndModels();
    let last;
    for (const model of models) {
      if (onModel) onModel(model);
      let level = 0, retried = false;
      while (level < THINK.length) {
        try { const r = await run(model, key, THINK[level], level); lastModel = model; return r; }
        catch (err) {
          last = err;
          if (err.status === 'cancel') throw new Error(friendly(err));
          if (keyError(err)) throw new Error(friendly(err));                 // clé refusée : inutile d'insister
          if (err.status === 400) { level++; continue; }                     // réglage refusé par ce modèle : réglage suivant
          if ([404, 'timeout', 'empty'].includes(err.status) || retried) break; // modèle suivant
          retried = true; await sleep(1500);                                  // saturation / quota : une seconde tentative
        }
      }
    }
    throw new Error(friendly(last));
  }
  let lastModel = null;

  /* Réponse JSON complète (correction, génération) avec la même boucle de secours. */
  const parseJSON = raw => {
    try { return JSON.parse(raw); } catch (e) {
      const m = String(raw).match(/\{[\s\S]*\}/);
      if (m) { try { return JSON.parse(m[0]); } catch (e2) {} }
      throw new Error('Réponse illisible du modèle. Réessayez.');
    }
  };
  const jsonCall = (prompt, temperature, timeoutMs) => withFallback((model, key, cfg) => callModel(model, key, {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: Object.assign({ temperature, responseMimeType: 'application/json' }, cfg)
  }, timeoutMs));

  async function test() {
    const t = await withFallback((model, key, cfg) => callModel(model, key, {
      contents: [{ role: 'user', parts: [{ text: 'Réponds uniquement par le JSON {"ok": true}.' }] }],
      generationConfig: Object.assign({ temperature: 0, responseMimeType: 'application/json' }, cfg)
    }, 30000));
    return { ok: JSON.parse(t).ok === true, model: lastModel };
  }

  /* grid : [{ item, detail }] ; renvoie { checks: [bool], comments: [str], feedback: str } */
  async function grade({ question, grid, answerText }) {
    const list = grid.map((g, i) => `${i + 1}. ${g.item}${g.detail ? ' (' + g.detail + ')' : ''}`).join('\n');
    const prompt =
`Tu es examinateur en ${COURSE}.
Corrige la réponse de l'étudiante à l'aide de la GRILLE fournie. Pour chaque élément de la grille, indique s'il est présent ET exact dans la réponse.

Règles :
- Accepte les synonymes et abréviations usuelles (TA = trou anionique, CC = corps cétoniques, HMG-CoA réductase = hydroxyméthylglutaryl-CoA réductase, etc.).
- Un élément est « présent » seulement s'il est exact : une valeur chiffrée fausse, un sens de variation inversé, une enzyme ou un mécanisme erroné rend l'élément absent.
- N'invente aucun élément hors grille ; signale toutefois dans l'appréciation les erreurs factuelles graves présentes dans la réponse.

QUESTION :
${question}

GRILLE :
${list}

RÉPONSE DE L'ÉTUDIANTE :
${answerText && answerText.trim() ? answerText.trim() : '(pas de réponse)'}

Réponds uniquement en JSON, au format :
{"items":[{"i":1,"present":true,"commentaire":"..."}],"appreciation":"2 à 4 phrases en français, précises et bienveillantes : ce qui est acquis, ce qui manque"}`;
    const j = parseJSON(await jsonCall(prompt, 0.1, 45000));
    const checks = grid.map(() => false), comments = grid.map(() => '');
    (j.items || []).forEach(it => {
      const k = (+it.i) - 1;
      if (k >= 0 && k < grid.length) { checks[k] = !!it.present; comments[k] = it.commentaire || ''; }
    });
    return { checks, comments, feedback: j.appreciation || '' };
  }

  /* Explications et questions de suivi, affichées au fil de l'eau.
     context : énoncé, réponse officielle, réponse de l'étudiante, correction de l'app ;
     history : [{ role: 'user' | 'model', text }] ; opts : { onText(texteCumulé), onModel(nom), signal }. */
  async function explain(context, history, opts = {}) {
    const intro =
`Tu es un tuteur en ${COURSE}.
Une étudiante révise et la correction ci-dessous ne lui suffit pas. Explique de façon claire, rigoureuse et pédagogique, en français :
- pars de ce qu'elle a mal compris, puis déroule le raisonnement biochimique pas à pas (enzyme, substrat, régulation, conséquence biologique ou clinique) ;
- donne un repère concret quand c'est utile (valeur normale, exemple clinique, moyen mnémotechnique) ;
- respecte la réponse et la correction officielles fournies : ne les contredis jamais ; si un point te semble discutable, dis-le prudemment sans changer la réponse attendue ;
- 120 à 250 mots, paragraphes courts, listes à puces si utile. ${STYLE}

CONTEXTE DE LA QUESTION :
${context}`;
    const contents = [{ role: 'user', parts: [{ text: intro }] }, { role: 'model', parts: [{ text: 'Compris. Je réponds à ses questions sur cette notion.' }] }]
      .concat(history.map(h => ({ role: h.role === 'model' ? 'model' : 'user', parts: [{ text: h.text }] })));
    const onText = opts.onText || (() => {});
    const text = await withFallback((model, key, cfg, level) => {
      onText('');
      return streamModel(model, key, {
        contents,
        generationConfig: Object.assign({ temperature: 0.4, maxOutputTokens: 2048 }, cfg)
      }, onText, opts.signal, level === 2 ? 40000 : 15000, 90000);
    }, opts.onModel);
    return text.trim();
  }

  /* Génère une nouvelle grande question ouverte à partir de la synthèse du chapitre. */
  async function newOpen(title, synthText, avoid) {
    const prompt =
`Tu es examinateur en ${COURSE}. À partir de la SYNTHÈSE du chapitre « ${title} », rédige UNE grande question ouverte d'examen (5 points), de préférence un cas clinique à plusieurs étapes ou un mécanisme à schématiser, avec une grille de correction de 7 à 10 éléments vérifiables (un élément = une notion exacte du cours).
N'utilise que des notions présentes dans la synthèse. Évite ces questions déjà posées : ${avoid.join(' | ')}. ${STYLE}

SYNTHÈSE :
${synthText}

Réponds uniquement en JSON : {"q":"énoncé","grid":["élément 1","élément 2"]}`;
    const j = parseJSON(await jsonCall(prompt, 0.8, 60000));
    if (!j.q || !Array.isArray(j.grid) || !j.grid.length) throw new Error('Question générée incomplète, réessayez.');
    return { q: String(j.q), grid: j.grid.map(String), src: 'Générée par Gemini', ai: true, lvl: 3 };
  }

  /* Génère n petites questions (réponse courte) à partir de la synthèse, niveaux mélangés. */
  async function newShort(title, synthText, n) {
    const prompt =
`Tu es examinateur en ${COURSE}. À partir de la SYNTHÈSE du chapitre « ${title} », rédige ${n} petites questions d'examen à réponse courte (1 point chacune), avec leur réponse exacte et brève et leur niveau.
Mélange les niveaux : environ un tiers de restitution (niveau 1 : valeur, enzyme, signe), un tiers d'application (niveau 2 : interpréter un résultat, faire un calcul), un tiers de raisonnement exigeant (niveau 3 : expliquer un « pourquoi », relier deux notions, trancher un diagnostic différentiel, prédire l'évolution d'un marqueur). Évite les questions évidentes.
N'utilise que des notions présentes dans la synthèse. ${STYLE}

SYNTHÈSE :
${synthText}

Réponds uniquement en JSON : {"items":[{"q":"...","a":"...","lvl":1}]}`;
    const j = parseJSON(await jsonCall(prompt, 0.8, 60000));
    const items = (j.items || []).filter(x => x && x.q && x.a)
      .map(x => ({ q: String(x.q), a: String(x.a), lvl: [1, 2, 3].includes(+x.lvl) ? +x.lvl : 2, ai: true }));
    if (!items.length) throw new Error('Aucune question générée, réessayez.');
    return items.slice(0, n);
  }

  /* Corrige une réponse courte (petite question à 1 point) par rapport à la réponse officielle de l'app.
     Renvoie { verdict: 'juste' | 'partiel' | 'faux', comment }. */
  async function gradeShort({ question, official, answerText }) {
    const prompt =
`Tu es examinateur en ${COURSE}. Corrige la réponse d'une étudiante à une petite question d'examen (1 point), en la comparant à la RÉPONSE OFFICIELLE.

Règles :
- « juste » : l'élément attendu (le mot, la valeur, l'enzyme, le mécanisme principal) est présent et exact, même formulé autrement ou de façon abrégée (synonymes et abréviations usuelles acceptés).
- « partiel » : l'idée principale est là mais il manque un élément important, ou une imprécision gênante.
- « faux » : l'élément attendu manque, ou la réponse contient une erreur (valeur fausse, sens de variation inversé, mauvaise enzyme).
- Ne pénalise pas l'absence des détails secondaires de la réponse officielle.
- La réponse officielle fait foi : ne la contredis pas.

QUESTION :
${question}

RÉPONSE OFFICIELLE :
${official}

RÉPONSE DE L'ÉTUDIANTE :
${answerText && answerText.trim() ? answerText.trim() : '(pas de réponse)'}

Réponds uniquement en JSON : {"verdict":"juste|partiel|faux","commentaire":"1 à 3 phrases en français : ce qui est juste, ce qui manque ou est faux, et la réponse attendue en une ligne. ${STYLE}"}`;
    const j = parseJSON(await jsonCall(prompt, 0.1, 45000));
    const v = String(j.verdict || '').toLowerCase();
    return { verdict: ['juste', 'partiel', 'faux'].includes(v) ? v : 'faux', comment: String(j.commentaire || '') };
  }

  return { available, test, grade, gradeShort, explain, newOpen, newShort, DEFAULT_MODEL, STORE, lastModel: () => lastModel };
})();
