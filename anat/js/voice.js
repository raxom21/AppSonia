/* Dictée vocale pour les questions à Gemini.
   La reconnaissance vocale du navigateur (Edge, Chrome) affiche le texte en direct ; en parallèle, le micro est enregistré.
   À l'arrêt : si le navigateur a produit du texte, on le garde ; sinon (service absent, muet ou refusé, fréquent pour une page
   ouverte en local), l'enregistrement est converti en WAV 16 kHz et transcrit par Gemini avec la clé de l'utilisatrice. */
window.Voice = (function () {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const canRecord = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  const supported = () => !!SR || canRecord();
  let browserBroken = false;   // le service du navigateur a déjà échoué : inutile de le relancer

  function friendly(code) {
    if (code === 'not-allowed' || code === 'NotAllowedError' || code === 'SecurityError') return "Accès au micro refusé. Autorisez le micro pour cette page (icône à gauche de la barre d'adresse), puis réessayez.";
    if (code === 'NotFoundError' || code === 'audio-capture') return "Aucun micro détecté sur cet ordinateur.";
    if (code === 'no-speech') return "Je n'ai rien entendu. Rapprochez-vous du micro et réessayez.";
    return "La dictée a échoué (" + code + ").";
  }

  /* Capture brute du micro ; stop() renvoie une promesse du Blob enregistré. */
  function capture() {
    let mr = null, chunks = [], stream = null, done;
    const ended = new Promise(r => { done = r; });
    const ready = navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true } }).then(s => {
      stream = s; mr = new MediaRecorder(s);
      mr.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      mr.onstop = () => { stream.getTracks().forEach(t => t.stop()); done(new Blob(chunks, { type: mr.mimeType || 'audio/webm' })); };
      mr.start(250);
    });
    return { ready, stop: async () => { await ready; if (mr.state !== 'inactive') mr.stop(); return ended; } };
  }

  /* opts : { onText(texte, final), onState('listening' | 'transcribing' | 'idle'), onError(message) } ; renvoie { stop() } */
  function start(opts) {
    const st = s => opts.onState && opts.onState(s);
    let rec = null, cap = null, browserText = '', interim = '', stopping = false, finished = false, autoStop = null;
    const finish = async () => {
      if (finished) return; finished = true; clearTimeout(autoStop);
      const text = (browserText + ' ' + interim).trim();
      if (text) { if (cap) cap.stop().catch(() => {}); opts.onText(text, true); st('idle'); return; }
      if (!cap) { opts.onError(friendly('no-speech')); st('idle'); return; }
      st('transcribing');
      try {
        const blob = await cap.stop();
        if (!(window.Gemini && Gemini.available())) throw new Error("La reconnaissance vocale du navigateur n'a rien renvoyé ; la transcription de secours passe par Gemini : ajoutez votre clé dans Réglages.");
        const wav = await toWav16k(blob);
        const t = await Gemini.transcribe(wav);
        if (!t) throw new Error(friendly('no-speech'));
        opts.onText(t, true);
      } catch (e) { opts.onError(e.message || String(e)); }
      st('idle');
    };
    const handle = {
      stop() {
        if (stopping) return; stopping = true;
        if (rec) { try { rec.stop(); } catch (e) {} setTimeout(finish, 1500); }   // délai maximal si le navigateur ne répond plus
        else finish();
      }
    };

    if (canRecord()) {
      cap = capture();
      cap.ready.catch(e => { cap = null; if (!rec) { opts.onError(friendly(e.name)); finished = true; st('idle'); } });
    }
    if (SR && !browserBroken) {
      rec = new SR();
      rec.lang = 'fr-FR'; rec.interimResults = true; rec.continuous = true;
      rec.onresult = e => {
        interim = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const t = e.results[i][0].transcript;
          if (e.results[i].isFinal) browserText += t + ' '; else interim += t;
        }
        opts.onText((browserText + interim).trim(), false);
      };
      rec.onerror = e => {
        if (['network', 'service-not-allowed', 'language-not-supported'].includes(e.error)) { browserBroken = true; rec = null; return; } // l'enregistrement prend le relais
        if (e.error === 'not-allowed' && !cap) { opts.onError(friendly(e.error)); finished = true; st('idle'); }
      };
      rec.onend = () => { if (stopping) finish(); };   // fin spontanée (silence) : l'enregistrement continue jusqu'au clic
      try { rec.start(); } catch (e) { rec = null; }
    }
    if (!rec && !cap) { opts.onError("La dictée n'est pas disponible dans ce navigateur."); st('idle'); return handle; }
    st('listening');
    autoStop = setTimeout(() => handle.stop(), 60000);   // une minute maximum
    return handle;
  }

  /* Décode l'enregistrement et le ré-encode en WAV mono 16 kHz (format accepté par Gemini), renvoie le base64. */
  async function toWav16k(blob) {
    const buf = await blob.arrayBuffer();
    const AC = window.AudioContext || window.webkitAudioContext;
    const ctx = new AC();
    const audio = await ctx.decodeAudioData(buf.slice(0));
    if (ctx.close) ctx.close();
    const rate = 16000, len = Math.max(1, Math.round(audio.duration * rate));
    const off = new OfflineAudioContext(1, len, rate);
    const src = off.createBufferSource(); src.buffer = audio; src.connect(off.destination); src.start();
    const pcm = (await off.startRendering()).getChannelData(0);
    const out = new DataView(new ArrayBuffer(44 + pcm.length * 2));
    const w = (o, s) => { for (let i = 0; i < s.length; i++) out.setUint8(o + i, s.charCodeAt(i)); };
    w(0, 'RIFF'); out.setUint32(4, 36 + pcm.length * 2, true); w(8, 'WAVE'); w(12, 'fmt ');
    out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 1, true);
    out.setUint32(24, rate, true); out.setUint32(28, rate * 2, true); out.setUint16(32, 2, true); out.setUint16(34, 16, true);
    w(36, 'data'); out.setUint32(40, pcm.length * 2, true);
    for (let i = 0; i < pcm.length; i++) { const v = Math.max(-1, Math.min(1, pcm[i])); out.setInt16(44 + i * 2, v < 0 ? v * 0x8000 : v * 0x7fff, true); }
    let bin = ''; const bytes = new Uint8Array(out.buffer);
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  }

  return { supported, start, toWav16k };
})();
