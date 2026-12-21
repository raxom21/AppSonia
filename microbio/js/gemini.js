/* Explications assistées par Gemini (facultatif). Implémentation reprise d'ANAT (testée) : délai maximal par appel,
   modèles de secours, réponse en continu (SSE), réglages de réflexion essayés par niveaux.
   La clé reste dans le navigateur, sous le nom de stockage propre à cette app (microbioV1). */
window.Gemini = (function () {
  const STORE = 'microbioV1';
  const DEFAULT_MODEL = 'gemini-flash-latest';
  const API = 'https://generativelanguage.googleapis.com/v1beta/models/';

  function settings() {
    try { return JSON.parse(localStorage.getItem(STORE) || '{}').settings || {}; } catch (e) { return {}; }
  }
  function available() { return !!settings().geminiKey; }

  // Modèles de secours essayés si le modèle choisi est saturé (503), indisponible (404) ou trop lent (délai dépassé).
  const FALLBACKS = ['gemini-flash-latest', 'gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-flash-lite-latest', 'gemini-2.0-flash'];
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  // Les modèles récents « réfléchissent » avant de répondre : inutile (et lent) pour une explication de cours.
  // Gemini 2.5 accepte thinkingBudget, Gemini 3 thinkingLevel : on essaie du plus rapide au plus permissif, puis sans réglage.
  const THINK = [{ thinkingConfig: { thinkingBudget: 0 } }, { thinkingConfig: { thinkingLevel: 'low' } }, {}];
  const keyError = err => (err.status === 400 && /api key/i.test(err.message || '')) || err.status === 401 || err.status === 403;

  function httpError(status, message) { const e = new Error(message || ''); e.status = status; return e; }
  async function readError(res) {
    let detail = '';
    try { const j = await res.json(); detail = (j.error && j.error.message) || ''; } catch (e) {}
    return httpError(res.status, detail);
  }
  const textOf = data => ((((data.candidates || [])[0] || {}).content || {}).parts || []).filter(p => !p.thought).map(p => p.text || '').join('');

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
      return textOf(await res.json());
    } catch (e) {
      if (e.name === 'AbortError') throw httpError('timeout');
      throw e;
    } finally { clearTimeout(timer); }
  }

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
    const s = err.status, msg = String(err.message || '').trim().replace(/\.+$/, ''); // pas de « .. » final
    if (s === 'cancel') return 'Demande annulée.';
    if (s === 'timeout') return 'Gemini ne répond pas (délai dépassé, y compris avec les modèles de secours). Réessayez dans un instant ; si cela persiste, laissez le champ « Modèle » vide dans Réglages.';
    if (s === 'empty') return 'Gemini a renvoyé une réponse vide. Réessayez.';
    if (s === 400 && /api key/i.test(msg)) return 'Clé API refusée : vérifiez qu\'elle a été copiée entièrement.';
    if (s === 401 || s === 403) return 'Clé API refusée ou non autorisée pour ce modèle (erreur ' + s + ').';
    if (s === 429) return 'Quota gratuit atteint pour le moment (erreur 429). Réessayez dans une minute.';
    if (s === 503 || s === 500) return 'Les serveurs de Google sont momentanément saturés (erreur ' + s + '). La clé est valide : réessayez dans quelques instants.';
    if (s === 404) return 'Modèle introuvable (erreur 404). Laissez le champ « Modèle » vide pour utiliser le modèle par défaut.';
    return 'Erreur ' + (s || 'réseau') + (msg ? ' : ' + msg : '') + '.';
  }

  function keyAndModels() {
    const s = settings();
    const key = (s.geminiKey || '').trim();
    if (!key) throw new Error('Aucune clé API enregistrée (Réglages).');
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

  /* Explications et questions de suivi, affichées au fil de l'eau.
     context : énoncé, propositions, réponse officielle, réponse de l'étudiante, correction de l'app (ou passage de la synthèse) ;
     history : [{ role: 'user' | 'model', text }] ; opts : { onText(texteCumulé), onModel(nom), signal }. */
  async function explain(context, history, opts = {}) {
    const intro =
`Tu es un tuteur de microbiologie médicale (bactériologie et virologie, 3e bachelier en médecine, Université de Mons, cours de la Dre D. Martiny).
Une étudiante révise et la correction ou la synthèse ci-dessous ne lui suffit pas. Explique de façon claire, rigoureuse et pédagogique, en français :
- pars de ce qu'elle a mal compris, puis donne le raisonnement (agent, transmission, physiopathologie, clinique, diagnostic, prévention) ;
- pour un QCM, reprends les propositions pièges utiles et dis précisément le détail qui les rend vraies ou fausses ;
- propose un moyen mnémotechnique ou un repère simple quand c'est utile ;
- respecte la réponse officielle et la correction fournies : ne les contredis jamais ; si un point te semble discutable, dis-le prudemment sans changer la réponse ;
- appuie-toi sur le cours fourni ; signale toute notion que tu ajoutes hors cours ;
- 120 à 250 mots, paragraphes courts, listes à puces si utile, pas de tirets cadratins, pas de titres Markdown.

CONTEXTE :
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

  return { STORE, available, test, explain, DEFAULT_MODEL, lastModel: () => lastModel };
})();
