/* Correction et explications assistées par Gemini (facultatif). La clé reste dans le navigateur de l'utilisatrice. */
window.Gemini = (function () {
  const DEFAULT_MODEL = 'gemini-flash-latest';
  const API = 'https://generativelanguage.googleapis.com/v1beta/models/';

  function settings() {
    try { return JSON.parse(localStorage.getItem('anatQuizV1') || '{}').settings || {}; } catch (e) { return {}; }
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
    return 'Erreur ' + (s || 'réseau') + (err.message ? ' : ' + err.message : '') + '.';
  }

  function keyAndModels() {
    const s = settings();
    const key = (s.geminiKey || '').trim();
    if (!key) throw new Error('Aucune clé API enregistrée (onglet Réglages).');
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

  async function test() {
    const t = await withFallback((model, key, cfg) => callModel(model, key, {
      contents: [{ role: 'user', parts: [{ text: 'Réponds uniquement par le JSON {"ok": true}.' }] }],
      generationConfig: Object.assign({ temperature: 0, responseMimeType: 'application/json' }, cfg)
    }, 30000));
    return { ok: JSON.parse(t).ok === true, model: lastModel };
  }

  /* grid : [{ item, detail }] ; renvoie { checks: [bool], comments: [str], feedback: str } */
  async function grade({ question, grid, answerText, imageDataURL }) {
    const list = grid.map((g, i) => `${i + 1}. ${g.item}${g.detail ? ' (' + g.detail + ')' : ''}`).join('\n');
    const prompt =
`Tu es examinateur d'anatomie humaine (splanchnologie) à l'Université de Mons, pour des étudiants de 2e bachelier en médecine.
Corrige la réponse de l'étudiante à l'aide de la GRILLE fournie. Pour chaque élément de la grille, indique s'il est présent et correct dans la réponse.

Règles :
- Accepte les synonymes de la nomenclature française classique et internationale (atrium = oreillette, nerf vague = pneumogastrique, conduit = canal, artère coronaire = artère coronarienne, etc.).
- Un élément est « présent » seulement s'il est exact : une inversion gauche/droite, un rapport mal orienté (antérieur/postérieur, supérieur/inférieur) ou une origine vasculaire fausse rend l'élément absent.
- N'invente aucun élément hors grille ; signale toutefois dans l'appréciation les erreurs factuelles graves présentes dans la réponse.
- Si une image manuscrite est jointe, lis-la (elle peut contenir des schémas et des flèches).

QUESTION :
${question}

GRILLE :
${list}

RÉPONSE DE L'ÉTUDIANTE (texte) :
${answerText && answerText.trim() ? answerText.trim() : '(pas de texte, voir image manuscrite)'}

Réponds uniquement en JSON, au format :
{"items":[{"i":1,"present":true,"commentaire":"..."}],"appreciation":"2 à 4 phrases en français, précises et bienveillantes"}`;
    const parts = [{ text: prompt }];
    if (imageDataURL) parts.push({ inline_data: { mime_type: 'image/png', data: imageDataURL.split(',')[1] } });
    // La lecture d'une copie manuscrite garde un peu de réflexion ; le texte seul s'en passe.
    const raw = await withFallback((model, key, cfg, level) => (imageDataURL && level < 2) ? Promise.reject(Object.assign(new Error(''), { status: 400 })) : callModel(model, key, {
      contents: [{ role: 'user', parts }],
      generationConfig: Object.assign({ temperature: 0.1, responseMimeType: 'application/json' }, cfg)
    }, imageDataURL ? 90000 : 45000));
    let j;
    try { j = JSON.parse(raw); } catch (e) { throw new Error('Réponse illisible du modèle.'); }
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
`Tu es un tuteur d'anatomie humaine (splanchnologie, 2e bachelier en médecine, Université de Mons, cours du Pr Saussez).
Une étudiante révise et la correction ci-dessous ne lui suffit pas. Explique de façon claire, rigoureuse et pédagogique, en français :
- pars de ce qu'elle a mal compris, puis donne le raisonnement anatomique (rapports, orientation, origine vasculaire, péritonisation…) ;
- propose un moyen mnémotechnique ou un repère visuel simple quand c'est utile ;
- respecte la nomenclature et la correction officielle fournie : ne la contredis pas ; si elle te semble discutable, dis-le prudemment ;
- 120 à 250 mots, paragraphes courts, listes à puces si utile, pas de tirets cadratins, pas de titres Markdown.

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

  /* Dictée : transcription d'un enregistrement WAV (base64) en texte français, avec le vocabulaire anatomique. */
  async function transcribe(wavBase64) {
    const prompt = "Transcris fidèlement en français la question orale d'une étudiante en médecine (anatomie, splanchnologie). " +
      "Écris correctement les termes anatomiques (par exemple : duodénum, cholédoque, plexus hypogastrique, artère gastro-duodénale). " +
      "Réponds uniquement par le texte transcrit, sans guillemets ni commentaire. Si rien n'est audible, réponds par une chaîne vide.";
    const text = await withFallback((model, key, cfg, level) => callModel(model, key, {
      contents: [{ role: 'user', parts: [{ text: prompt }, { inline_data: { mime_type: 'audio/wav', data: wavBase64 } }] }],
      generationConfig: Object.assign({ temperature: 0 }, cfg)
    }, level === 2 ? 60000 : 30000));
    return text.trim().replace(/^["«\s]+|["»\s]+$/g, '');
  }

  return { available, test, grade, explain, transcribe, DEFAULT_MODEL, lastModel: () => lastModel };
})();
