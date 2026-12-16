/* LughatySpeech — أصوات إنجليزية حسب اللهجة، مع TTS أصلي داخل Android */
(function (global) {
  'use strict';
  const synth = global.speechSynthesis;
  let requestId = 0;
  let cachedVoices = [];
  let voiceWait = null;
  let voiceResolved = false;
  const nativeRequests = new Map();
  const FAVORITES = {
    'en-us': ['google us english', 'samantha', 'ava', 'aria', 'jenny', 'guy', 'davis', 'andrew', 'jane', 'allison', 'susan', 'zira', 'alex'],
    'en-gb': ['google uk english female', 'google uk english male', 'daniel', 'serena', 'kate', 'libby', 'ryan', 'sonia', 'arthur', 'oliver', 'hazel', 'rishi']
  };
  const GOOD_QUALITY = ['natural', 'neural', 'enhanced', 'premium', 'online', 'google', 'microsoft', 'samantha', 'ava', 'aria', 'jenny', 'daniel', 'serena', 'kate', 'libby', 'sonia', 'hazel'];

  function refresh() {
    if (!synth) return [];
    try { cachedVoices = synth.getVoices() || []; } catch (_) { cachedVoices = []; }
    if (cachedVoices.length) voiceResolved = true;
    return cachedVoices;
  }
  function normalizeTag(tag) { return String(tag || 'en-US').replace('_', '-').toLowerCase(); }
  function preferredTag(langTag) {
    let tag = langTag || 'en-US';
    if (normalizeTag(tag).startsWith('en-')) {
      const pref = (() => { try { return localStorage.getItem('lughaty-accent'); } catch (_) { return ''; } })();
      if (pref === 'UK') tag = 'en-GB';
      else if (pref === 'US') tag = 'en-US';
    }
    return tag;
  }
  function waitForVoices(maxMs) {
    const voices = refresh();
    if (voices.length || voiceResolved) return Promise.resolve(voices);
    if (voiceWait) return voiceWait;
    voiceWait = new Promise(resolve => {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        clearInterval(timer); clearTimeout(timeout);
        if (synth) synth.removeEventListener && synth.removeEventListener('voiceschanged', check);
        voiceWait = null;
        voiceResolved = true;
        resolve(refresh());
      };
      const check = () => { if (refresh().length) finish(); };
      const timer = setInterval(check, 40);
      const timeout = setTimeout(finish, maxMs || 900);
      if (synth && synth.addEventListener) synth.addEventListener('voiceschanged', check);
      check();
    });
    return voiceWait;
  }
  function scoreVoice(v, target) {
    const lang = normalizeTag(v.lang);
    const exact = lang === target;
    const english = lang.startsWith('en-') || lang === 'en';
    if (!english) return -1000;
    let score = exact ? 100 : 45;
    if (target === 'en-us' && lang === 'en') score += 8;
    if (target === 'en-gb' && lang === 'en') score += 8;
    const name = String(v.name || '').toLowerCase();
    const favorites = FAVORITES[target] || [];
    const favIndex = favorites.findIndex(x => name.includes(x));
    if (favIndex >= 0) score += 55 - favIndex * 2;
    if (GOOD_QUALITY.some(x => name.includes(x))) score += 14;
    if (v.localService === false) score += 4;
    if (v.default) score += 1;
    return score;
  }
  function pickVoice(voices, langTag) {
    const target = normalizeTag(langTag);
    if (!target.startsWith('en-') && target !== 'en') return null;
    return (voices || []).filter(v => scoreVoice(v, target) > -100)
      .sort((a, b) => scoreVoice(b, target) - scoreVoice(a, target))[0] || null;
  }
  function cancelCurrent() {
    nativeRequests.clear();
    try { if (global.LughatyNativeSpeech) global.LughatyNativeSpeech.cancel(); } catch (_) {}
    try { if (synth) synth.cancel(); } catch (_) {}
  }
  function speakBrowser(text, tag, rate, options, id, nativeKey) {
    if (!synth || !global.SpeechSynthesisUtterance) return false;
    waitForVoices(options.voiceWait || 120).then(voices => {
      if (id !== requestId) return;
      const u = new global.SpeechSynthesisUtterance(text);
      u.lang = tag;
      const voice = pickVoice(voices, tag);
      if (voice) u.voice = voice;
      u.rate = rate; u.pitch = 1; u.volume = 1;
      if (options.onend) u.onend = () => { if (nativeKey) nativeRequests.delete(nativeKey); options.onend(); };
      else if (nativeKey) u.onend = () => nativeRequests.delete(nativeKey);
      if (options.onerror) u.onerror = e => { if (nativeKey) nativeRequests.delete(nativeKey); options.onerror(e); };
      else if (nativeKey) u.onerror = () => nativeRequests.delete(nativeKey);
      try { synth.resume(); synth.speak(u); } catch (e) { if (options.onerror) options.onerror(e); }
    }).catch(() => {});
    return true;
  }
  function speak(text, langTag, rate, options) {
    const opts = options || {};
    const phrase = String(text || '').trim();
    if (!phrase) return false;
    const tag = preferredTag(langTag);
    const speed = Math.min(2, Math.max(0.25, Number(rate) || 0.82));
    const id = ++requestId;
    cancelCurrent();
    const native = global.LughatyNativeSpeech;
    if (native && typeof native.speak === 'function') {
      const key = String(id);
      nativeRequests.set(key, { text: phrase, tag, rate: speed, options: opts, fallback: false });
      try { native.speak(phrase, tag, speed, key); return true; }
      catch (_) { nativeRequests.delete(key); }
    }
    return speakBrowser(phrase, tag, speed, opts, id, null);
  }
  function nativeEnded(id, failed) {
    const key = String(id);
    const req = nativeRequests.get(key);
    if (!req) return;
    if (failed && !req.fallback && synth && global.SpeechSynthesisUtterance) {
      req.fallback = true;
      const fallbackOptions = Object.assign({}, req.options);
      speakBrowser(req.text, req.tag, req.rate, fallbackOptions, requestId, key);
      return;
    }
    nativeRequests.delete(key);
    if (failed) { if (req.options.onerror) req.options.onerror(new Error('Native TTS failed')); }
    else if (req.options.onend) req.options.onend();
  }
  function cancel() { requestId++; cancelCurrent(); }
  function getVoices(langTag) {
    const voices = refresh();
    return langTag ? voices.filter(v => normalizeTag(v.lang).startsWith(normalizeTag(langTag).slice(0, 2))) : voices;
  }
  if (synth) synth.addEventListener ? synth.addEventListener('voiceschanged', refresh) : (synth.onvoiceschanged = refresh);
  refresh();
  global.LughatySpeechNativeEnded = nativeEnded;
  global.LughatySpeech = { speak, cancel, pickVoice: (tag) => pickVoice(refresh(), tag || 'en-US'), getVoices };
})(window);
