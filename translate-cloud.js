/* لُغتي — خدمات الترجمة النصية فقط (بدون رفع/قراءة ملفات) */
(function (global) {
  'use strict';
  const LANG = { ar:'ar', en:'en', fr:'fr', es:'es', de:'de', tr:'tr', ur:'ur', id:'id', ru:'ru', zh:'zh-CN' };
  const code = c => LANG[c] || c || 'auto';
  const TM_KEY = 'lughaty-text-tm-v1';
  const TM = new Map();
  try {
    const raw = JSON.parse(localStorage.getItem(TM_KEY) || '{}');
    Object.keys(raw).forEach(k => TM.set(k, raw[k]));
  } catch (_) {}
  let dirty = false;
  const keyOf = (text, from, to) => `${from}>${to}|${String(text).trim()}`;
  function flush() {
    if (!dirty) return;
    try {
      const obj = {}; let n = 0;
      TM.forEach((v,k) => { if (n++ < 6000) obj[k] = v; });
      localStorage.setItem(TM_KEY, JSON.stringify(obj)); dirty = false;
    } catch (_) {}
  }
  async function getJson(url) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 18000);
    try {
      const r = await fetch(url, { signal:ctrl.signal, mode:'cors', credentials:'omit' });
      if (!r.ok) throw new Error('http-' + r.status);
      return JSON.parse(await r.text());
    } finally { clearTimeout(timer); }
  }
  async function googleOne(text, from, to) {
    const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&dt=t'
      + `&sl=${encodeURIComponent(from === 'auto' ? 'auto' : code(from))}`
      + `&tl=${encodeURIComponent(code(to))}&q=${encodeURIComponent(text)}`;
    const d = await getJson(url);
    if (!Array.isArray(d) || !Array.isArray(d[0])) throw new Error('google-shape');
    return d[0].map(x => x && x[0] || '').join('').trim();
  }
  async function myMemory(text, from, to) {
    const src = from === 'auto' ? 'en' : code(from);
    const url = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(String(text).slice(0,460))
      + '&langpair=' + encodeURIComponent(src + '|' + code(to));
    const d = await getJson(url);
    const out = d && d.responseData && d.responseData.translatedText;
    if (!out || /MYMEMORY WARNING|QUERY LENGTH LIMIT/i.test(out)) throw new Error('mymemory');
    return String(out).trim();
  }
  async function translateOnline(text, from, to) {
    const clean = String(text || '').trim();
    if (!clean) return null;
    const k = keyOf(clean, from, to);
    if (TM.has(k)) return { text:TM.get(k), provider:'cache' };
    for (const fn of [() => googleOne(clean, from, to), () => myMemory(clean, from, to)]) {
      try {
        const out = await fn();
        if (out) {
          TM.set(k, out); dirty = true; flush();
          return { text:out, provider:'google' };
        }
      } catch (_) {}
    }
    return null;
  }
  async function translateLines(lines, from, to, opts) {
    const o = opts || {}, out = new Array(lines.length);
    let done = 0;
    for (let i=0; i<lines.length; i++) {
      if (o.shouldStop && o.shouldStop()) break;
      const text = String(lines[i] || '');
      if (!text.trim() || !/[A-Za-z\u0600-\u06FF\u0400-\u04FF\u4E00-\u9FFF]/.test(text)) out[i] = text;
      else {
        const r = await translateOnline(text, from, to);
        out[i] = r && r.text || text;
      }
      done++;
      if (o.onProgress) o.onProgress(done, lines.length);
    }
    for (let i=0; i<lines.length; i++) if (out[i] == null) out[i] = lines[i];
    return out;
  }
  function splitSentences(text, maxLen) {
    const max = maxLen || 900;
    const parts = String(text).match(/[^.!?؟\n]+[.!?؟]*[\s]*|\n+/g) || [String(text)];
    const out=[]; let cur='';
    parts.forEach(p => { if ((cur+p).length>max && cur.trim()) { out.push(cur.trim()); cur=''; } cur+=p; });
    if (cur.trim()) out.push(cur.trim());
    return out.length ? out : [String(text)];
  }
  function detectLang(text) {
    const t=String(text||'');
    const ar=(t.match(/[\u0600-\u06FF]/g)||[]).length;
    const lat=(t.match(/[A-Za-z]/g)||[]).length;
    const cyr=(t.match(/[\u0400-\u04FF]/g)||[]).length;
    const cjk=(t.match(/[\u4E00-\u9FFF]/g)||[]).length;
    const m=Math.max(ar,lat,cyr,cjk);
    if (!m) return 'auto';
    if (m===ar) return 'ar'; if (m===cyr) return 'ru'; if (m===cjk) return 'zh';
    return 'en';
  }
  global.LughatyCloud = { translateOnline, translateLines, splitSentences, detectLang, CODE_MAP:LANG };
})(window);
