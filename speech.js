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
  if (global.document && !global.document.getElementById('lughaty-speech-styles')) {
    const style = global.document.createElement('style');
    style.id = 'lughaty-speech-styles';
    style.textContent = '.lughaty-speech-token{border-radius:.22em;transition:background-color .12s ease,color .12s ease,box-shadow .12s ease}.lughaty-speech-token.is-current{background:#F4D478;color:#26311F;box-shadow:0 0 0 2px rgba(212,159,48,.24);font-weight:800}.speaking{outline:2px solid rgba(42,139,130,.42)!important;outline-offset:2px!important}html.dark-mode .lughaty-speech-token.is-current{background:#9BE5B7;color:#123523;box-shadow:0 0 0 2px rgba(111,224,157,.25)}@media(prefers-reduced-motion:reduce){.lughaty-speech-token{transition:none}}';
    (global.document.head || global.document.documentElement).appendChild(style);
  }
  let activeHighlight = null;
  let pendingTrigger = null;
  let pendingTriggerAt = 0;
  const SPEECH_CONTEXTS = '.g-example,.word-card,.phrase-card,.grammar-block,.rule-card,.saved-card,.lc-card,.pte-collocation-card,.pte-vocabulary-card,.lc-library-item,.pte-task-panel,.pte-source-pages,.word-modal,.phrase-modal,.grammar-modal,.modal,.tr-card,.tr-panel,.dcard,.wotd-card';
  const TOKEN_RE = /[A-Za-z0-9\u0600-\u06FF]+(?:['’][A-Za-z0-9\u0600-\u06FF]+)*/g;

  // Capture the clicked sound control before page-level delegated handlers run.
  if (global.document) global.document.addEventListener('click', event => {
    const target = event.target && event.target.closest ? event.target : event.target && event.target.parentElement;
    const trigger = target && target.closest('.sa-btn,.mini-speak,.phrase-audio,.rule-hear,.lc-say,.normal-speed,.slow-speed,[data-say],[data-say-en],[data-say-text],[data-speak],[data-speak-text],[data-speak-word],[data-speak-phrase],[data-lc-say],[data-wotd-say],[data-say-lang],#micCoachNormal,#micCoachSlow,#micListen,#micSlow');
    if (trigger) { pendingTrigger = trigger; pendingTriggerAt = Date.now(); }
  }, true);

  function visibleTextNode(node) {
    const parent = node && node.parentElement;
    return !!parent && !parent.closest('script,style,textarea,input,select,option,button,svg,[aria-hidden="true"]') && !!parent.getClientRects().length;
  }
  function locateSpeechText(text, trigger) {
    const body = global.document && global.document.body;
    if (!body) return null;
    const escaped = String(text).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
    if (!escaped) return null;
    const matcher = new RegExp(escaped, 'i');
    const local = trigger && trigger.closest(SPEECH_CONTEXTS);
    const roots = local && local !== body ? [local, body] : [body];
    for (const root of roots) {
      const walker = global.document.createTreeWalker(root, global.NodeFilter.SHOW_TEXT);
      const candidates = [];
      let node;
      while ((node = walker.nextNode())) {
        if (!visibleTextNode(node)) continue;
        const value = node.nodeValue || '';
        const match = matcher.exec(value);
        if (match) candidates.push({ node, start: match.index, length: match[0].length, excess: value.length - match[0].length });
      }
      if (candidates.length) {
        candidates.sort((a, b) => a.excess - b.excess);
        return candidates[0];
      }
      if (root === body) break;
    }
    return null;
  }
  function unwrapTokens(session) {
    if (!session || !session.spans) return;
    const parents = new Set();
    for (const span of session.spans) {
      if (!span.isConnected || !span.parentNode) continue;
      const parent = span.parentNode;
      parent.replaceChild(global.document.createTextNode(span.textContent || ''), span);
      parents.add(parent);
    }
    // Normalize after replacement: replaceChild detaches span.parentNode, so
    // normalizing through the old span reference leaves split text nodes behind.
    parents.forEach(parent => parent.normalize());
    session.spans = [];
  }
  function clearHighlight(session) {
    const active = session || activeHighlight;
    if (!active) return;
    clearTimeout(active.timer);
    unwrapTokens(active);
    if (active.trigger) active.trigger.classList.remove('speaking');
    if (activeHighlight === active) activeHighlight = null;
    if (active.started) global.document.dispatchEvent(new CustomEvent('lughaty:speechend', { detail: { text: active.text, lang: active.lang } }));
  }
  function wrapSpeechTokens(session) {
    if (!session.match || !session.match.node.isConnected) return;
    const node = session.match.node;
    const matched = node.nodeValue.slice(session.match.start, session.match.start + session.match.length);
    session.matchedText = matched;
    const parts = [...matched.matchAll(TOKEN_RE)];
    session.spans = new Array(parts.length);
    for (let i = parts.length - 1; i >= 0; i--) {
      const part = parts[i];
      const start = session.match.start + part.index;
      const range = global.document.createRange();
      range.setStart(node, start);
      range.setEnd(node, start + part[0].length);
      const span = global.document.createElement('span');
      span.className = 'lughaty-speech-token';
      span.dataset.speechIndex = String(i);
      range.surroundContents(span);
      session.spans[i] = span;
      session.tokens[i] = { start: part.index, end: part.index + part[0].length, text: part[0] };
    }
  }
  function setSpeechWord(session, index) {
    if (!session || !session.spans || !session.spans.length) return;
    const next = Math.max(0, Math.min(session.spans.length - 1, index));
    session.spans.forEach((span, i) => {
      if (!span || !span.isConnected) return;
      span.classList.toggle('is-current', i === next);
      if (i === next) span.setAttribute('aria-current', 'true'); else span.removeAttribute('aria-current');
    });
    session.index = next;
    clearTimeout(session.timer);
    session.timer = null;
    // Once the browser reports word boundaries, follow those timestamps instead
    // of advancing on an estimate that can drift from the selected voice.
    scheduleFallbackWord(session);
  }
  function estimatedWordDuration(session, index) {
    const token = session.tokens[index];
    const nextToken = session.tokens[index + 1];
    const punctuation = nextToken ? (session.matchedText || '').slice(token.end, nextToken.start) : '';
    const letters = token.text.replace(/[^A-Za-z\u0600-\u06FF0-9]/g, '').length;
    const pause = /[.!?…]/.test(punctuation) ? 250 : /[,;:]/.test(punctuation) ? 145 : 0;
    // Conservative estimate for engines that do not expose word boundaries;
    // engines with boundary callbacks bypass this estimate entirely.
    return Math.max(220, Math.min(1400, (140 + letters * 45) / session.rate + pause));
  }
  function scheduleFallbackWord(session) {
    if (!session || session.boundaryDriven || !session.spans.length || session.index >= session.spans.length - 1) return;
    const duration = estimatedWordDuration(session, session.index);
    session.timer = setTimeout(() => {
      if (activeHighlight === session && !session.boundaryDriven) setSpeechWord(session, session.index + 1);
    }, duration);
  }
  function activateSpeech(session) {
    if (!session || session.started || activeHighlight !== session) return;
    session.started = true;
    if (session.trigger) session.trigger.classList.add('speaking');
    wrapSpeechTokens(session);
    if (session.spans.length) setSpeechWord(session, 0);
    global.document.dispatchEvent(new CustomEvent('lughaty:speechstart', { detail: { text: session.text, lang: session.lang } }));
  }
  function makeSpeechSession(text, lang, rate) {
    clearHighlight();
    const trigger = pendingTrigger && pendingTrigger.isConnected && Date.now() - pendingTriggerAt < 1600 ? pendingTrigger : null;
    pendingTrigger = null;
    pendingTriggerAt = 0;
    const session = { text, lang, rate, trigger, match: locateSpeechText(text, trigger), tokens: [], spans: [], index: 0, timer: null, started: false };
    activeHighlight = session;
    return session;
  }
  function boundarySpeech(session, event) {
    if (activeHighlight !== session) return;
    if (!session.started) activateSpeech(session);
    if (!session.spans.length || !Number.isFinite(event.charIndex)) return;
    // Ignore sentence-level notifications; a word boundary is the accurate
    // timing signal and should replace the approximate fallback immediately.
    if (event.name && event.name !== 'word') return;
    const offset = event.charIndex;
    let index = session.tokens.findIndex(token => offset >= token.start && offset < token.end);
    if (index < 0) index = session.tokens.findIndex(token => token.start >= offset);
    if (index >= 0) {
      session.boundaryDriven = true;
      clearTimeout(session.timer);
      session.timer = null;
      setSpeechWord(session, index);
    }
  }

  function refresh() {
    if (!synth) return [];
    try { cachedVoices = synth.getVoices() || []; } catch (_) { cachedVoices = []; }
    if (cachedVoices.length) voiceResolved = true;
    return cachedVoices;
  }
  function normalizeTag(tag) { return String(tag || 'en-US').replace('_', '-').toLowerCase(); }
  // Respect the accent explicitly requested by the clicked control. The saved
  // default is selected by the caller only when no per-item choice was made.
  function preferredTag(langTag) {
    return langTag || 'en-US';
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
    clearHighlight();
    try { if (global.LughatyNativeSpeech) global.LughatyNativeSpeech.cancel(); } catch (_) {}
    try { if (synth) synth.cancel(); } catch (_) {}
  }
  function speakBrowser(text, tag, rate, options, id, nativeKey, session) {
    if (!synth || !global.SpeechSynthesisUtterance) return false;
    waitForVoices(options.voiceWait || 120).then(voices => {
      if (id !== requestId || activeHighlight !== session) return;
      const u = new global.SpeechSynthesisUtterance(text);
      u.lang = tag;
      const voice = pickVoice(voices, tag);
      if (voice) u.voice = voice;
      u.rate = rate; u.pitch = 1; u.volume = 1;
      u.onstart = event => { activateSpeech(session); if (options.onstart) options.onstart(event); };
      u.onboundary = event => { boundarySpeech(session, event); if (options.onboundary) options.onboundary(event); };
      u.onend = event => {
        if (nativeKey) nativeRequests.delete(nativeKey);
        clearHighlight(session);
        if (options.onend) options.onend(event);
      };
      u.onerror = event => {
        if (nativeKey) nativeRequests.delete(nativeKey);
        clearHighlight(session);
        if (options.onerror) options.onerror(event);
      };
      try { synth.resume(); synth.speak(u); }
      catch (error) { clearHighlight(session); if (options.onerror) options.onerror(error); }
    }).catch(error => { clearHighlight(session); if (options.onerror) options.onerror(error); });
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
    const session = makeSpeechSession(phrase, tag, speed);
    const native = global.LughatyNativeSpeech;
    if (native && typeof native.speak === 'function') {
      const key = String(id);
      nativeRequests.set(key, { text: phrase, tag, rate: speed, options: opts, fallback: false, session });
      try {
        activateSpeech(session);
        native.speak(phrase, tag, speed, key);
        return true;
      } catch (_) { nativeRequests.delete(key); clearHighlight(session); }
    }
    return speakBrowser(phrase, tag, speed, opts, id, null, session);
  }
  function nativeEnded(id, failed) {
    const key = String(id);
    const req = nativeRequests.get(key);
    if (!req) return;
    if (failed && !req.fallback && synth && global.SpeechSynthesisUtterance) {
      req.fallback = true;
      speakBrowser(req.text, req.tag, req.rate, req.options, requestId, key, req.session);
      return;
    }
    nativeRequests.delete(key);
    clearHighlight(req.session);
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
