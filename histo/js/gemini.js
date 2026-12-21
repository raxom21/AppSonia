/* Correction et explications assistées par Gemini (facultatif). La clé reste dans le navigateur de l'utilisatrice.
   Moteur repris tel quel de l'app ANAT (délais, modèles de secours, réflexion par niveaux, flux SSE) ; seuls les prompts
   et le nom de la clé de stockage changent. */
window.Gemini = (function () {
  const DEFAULT_MODEL = 'gemini-flash-latest';
  const API = 'https://generativelanguage.googleapis.com/v1beta/models/';
  const STORE = 'histoQuizV1'; // propre à HISTO : les apps ouvertes en file:// partagent le même localStorage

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
    return 'Erreur ' + (s || 'réseau') + (err.message ? ' : ' + err.message.replace(/\.+$/, '') : '') + '.';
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

  /* Appel JSON non diffusé (corrections), avec la même boucle de secours. */
  async function json(prompt, temperature, timeoutMs) {
    const raw = await withFallback((model, key, cfg) => callModel(model, key, {
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: Object.assign({ temperature, responseMimeType: 'application/json' }, cfg)
    }, timeoutMs));
    try { return JSON.parse(raw); } catch (e) { throw new Error('Réponse illisible du modèle. Réessayez.'); }
  }

  async function test() {
    const j = await json('Réponds uniquement par le JSON {"ok": true}.', 0, 30000);
    return { ok: j.ok === true, model: lastModel };
  }

  const ROLE = "Tu es examinateur d'histologie spéciale (2e bachelier en médecine, Université de Mons). Réponds en français, avec la nomenclature du cours.";

  /* Mots mystères : juge si chaque réponse libre désigne bien le terme attendu. items : [{def, expected, alt, given}] */
  async function judgeWords(items) {
    const list = items.map((x, i) => `${i + 1}. Définition : ${x.def}\n   Terme attendu : ${x.expected}${x.alt && x.alt.length ? ' (variantes admises : ' + x.alt.join(', ') + ')' : ''}\n   Réponse de l'étudiante : ${x.given || '(vide)'}`).join('\n');
    const j = await json(`${ROLE}
Pour chaque item, l'étudiante devait retrouver le terme exact à partir de sa définition. Juge si sa réponse désigne bien le même terme.
Règles : accepte les synonymes reconnus en histologie, les fautes d'orthographe mineures, le singulier ou le pluriel ; refuse un terme différent, plus vague (ex. « cellules » seul) ou une autre structure voisine.

${list}

Réponds uniquement en JSON : {"items":[{"i":1,"ok":true,"commentaire":"une phrase"}]}`, 0.1, 45000);
    const out = items.map(() => ({ ok: false, comment: '' }));
    (j.items || []).forEach(it => { const k = (+it.i) - 1; if (k >= 0 && k < out.length) out[k] = { ok: !!it.ok, comment: it.commentaire || '' }; });
    return out;
  }

  /* Définition libre : note de 0 à 1 et commentaire. */
  async function gradeDefinition({ word, reference, answer }) {
    const j = await json(`${ROLE}
L'étudiante devait définir le terme ci-dessous en une à deux phrases. Compare sa définition à la définition de référence.
Note de 0 à 1 : 1 = définition exacte et suffisante, 0,5 = partiellement juste ou incomplète, 0 = fausse ou hors sujet. Signale toute erreur factuelle.

TERME : ${word}
DÉFINITION DE RÉFÉRENCE : ${reference}
DÉFINITION DE L'ÉTUDIANTE : ${answer}

Réponds uniquement en JSON : {"note":0.5,"commentaire":"2 ou 3 phrases précises et bienveillantes"}`, 0.1, 45000);
    return { score: Math.max(0, Math.min(1, +j.note || 0)), comment: j.commentaire || '' };
  }

  /* Explications et questions de suivi, affichées au fil de l'eau.
     context : énoncé, réponse officielle, réponse de l'étudiante, correction de l'app ;
     history : [{ role: 'user' | 'model', text }] ; opts : { onText(texteCumulé), onModel(nom), signal }. */
  async function explain(context, history, opts = {}) {
    const intro =
`Tu es un tuteur d'histologie spéciale (2e bachelier en médecine, Université de Mons). Les onze cours portent sur les vaisseaux, la peau, la cavité buccale, le tube digestif, le foie et le pancréas, les glandes endocrines, les appareils respiratoire, urinaire, génitaux masculin et féminin, et les organes lymphoïdes.
Une étudiante révise et la correction ci-dessous ne lui suffit pas. Explique de façon claire, rigoureuse et pédagogique, en français :
- pars de ce qu'elle a mal compris (si sa réponse est fausse), puis donne le raisonnement histologique : structure, cellules, ultrastructure, fonction, régulation, lien avec la pathologie ;
- si c'est un QCM, dis brièvement pourquoi chaque proposition fausse l'est ;
- propose un moyen mnémotechnique ou un repère visuel simple quand c'est utile ;
- la réponse officielle et la correction de l'application font foi : ne les contredis jamais ; si un point te semble discutable, dis-le prudemment sans changer la réponse ;
- 120 à 250 mots, paragraphes courts, listes à puces si utile, pas de titres Markdown, pas de tirets cadratins, pas d'emoji, pas de formules creuses (« excellente question », « en résumé », « il est important de noter »).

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

  return { available, test, judgeWords, gradeDefinition, explain, DEFAULT_MODEL, lastModel: () => lastModel };
})();
