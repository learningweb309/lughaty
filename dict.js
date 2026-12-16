/* ============================================================
   قاموسي الشامل — كلمات + أفعال، ناطق، ١٠ لغات، حفظ في مكتبتي
   ============================================================ */
(function(){
  'use strict';
  if(!document.getElementById('dictList')) return;
  if(document.readyState === 'loading'){ document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 0)); return; }
  boot();

function boot(){
  const $ = s => document.querySelector(s);
  const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  const LANGS = [
    { code:'ar', name:'العربية',    flag:'🇸🇦', tag:'ar-SA', dir:'rtl' },
    { code:'en', name:'الإنجليزية', flag:'🇺🇸', tag:'en-US', dir:'ltr' },
    { code:'fr', name:'الفرنسية',   flag:'🇫🇷', tag:'fr-FR', dir:'ltr' },
    { code:'es', name:'الإسبانية',  flag:'🇪🇸', tag:'es-ES', dir:'ltr' },
    { code:'de', name:'الألمانية',  flag:'🇩🇪', tag:'de-DE', dir:'ltr' },
    { code:'tr', name:'التركية',    flag:'🇹🇷', tag:'tr-TR', dir:'ltr' },
    { code:'ur', name:'الأردية',    flag:'🇵🇰', tag:'ur-PK', dir:'rtl' },
    { code:'id', name:'الإندونيسية',flag:'🇮🇩', tag:'id-ID', dir:'ltr' },
    { code:'ru', name:'الروسية',    flag:'🇷🇺', tag:'ru-RU', dir:'ltr' },
    { code:'zh', name:'الصينية',    flag:'🇨🇳', tag:'zh-CN', dir:'ltr' }
  ];
  const EXTRA = LANGS.filter(l => l.code !== 'ar' && l.code !== 'en');

  /* ---------- فهرس القاموس ---------- */
  const ENTRIES = [];
  const seen = new Set();
  function push(e){
    const k = (e.en || '').toLowerCase().trim();
    if(!k || seen.has(k)) return;
    seen.add(k);
    const cache = (typeof dictGloss !== 'undefined' && dictGloss[k]) || {};
    const senseMap = window.LUGHATY_SENSES || {words:{},verbs:{}};
    e.more = ((e.kind === 'v' ? senseMap.verbs : senseMap.words) || {})[k] || [];
    e.tr = { ar: e.ar };
    LANGS.forEach(l => { if(l.code !== 'ar') e.tr[l.code] = cache[l.code] || ''; });
    e.n = ENTRIES.length + 1;
    ENTRIES.push(e);
  }
  (typeof allWords !== 'undefined' ? allWords : []).forEach(w => push({
    en: w.en, ar: w.ar, kind: 'w', ex: w.example || '', exAr: w.exampleAr || '',
    emoji: w.emoji || '📘', cat: (w.category && w.category.ar) || '', sub: w.pron || '', rawId: w.id
  }));
  (typeof verbsData !== 'undefined' ? Object.values(verbsData).flatMap(b => b.items) : []).forEach(v => push({
    en: v.v, ar: v.ar, kind: 'v', ex: '', exAr: '', emoji: '🏃',
    cat: 'الأفعال', sub: [v.ps, v.pp].filter(Boolean).join(' · ')
  }));

  const state = { type:'all', q:'', page:1, per:10, live:{} };
  const SPEEDV = { slow:.35, normal:.82, fast:1.4 };

  function filtered(){
    const q = state.q.trim().toLowerCase();
    return ENTRIES.filter(e => {
      if(state.type !== 'all' && e.kind !== state.type) return false;
      if(!q) return true;
      if(e.en.toLowerCase().includes(q)) return true;
      if((e.ar || '').includes(q)) return true;
      if((e.more || []).some(t => String(t).toLowerCase().includes(q))) return true;
      if(q.length > 2 && Object.values(e.tr).some(t => String(t).toLowerCase().includes(q))) return true;
      return false;
    });
  }
  function valueOf(e, code){
    if(code === 'ar') return e.ar;
    if(code === 'en') return e.en;
    const live = state.live[e.en.toLowerCase()];
    if(live && live[code]) return live[code];
    return e.tr[code] || '';
  }
  function matrixHTML(e){
    return LANGS.filter(l => l.code !== 'en').map(l => {
      const v = valueOf(e, l.code);
      return `<div class="dl-cell ${v ? '' : 'empty'}" dir="${l.dir}" lang="${l.tag}">
        <span class="dl-cell-top"><span>${l.flag}</span>${v ? `<button class="dl-mini-say" data-dsay="${esc(v)}" data-dlang="${l.tag}" title="نطق ${l.name}">${icon('speaker')}</button>` : ''}</span>
        <span class="dl-cell-val">${v ? esc(v) : '…'}</span>
      </div>`;
    }).join('');
  }
  function cardHTML(e, idx){
    const savedNow = (typeof saved !== 'undefined' && e.kind === 'w' && saved.has(e.rawId)) || (e.kind === 'v' && typeof savedVerbs === 'function' && savedVerbs().some(x => x.v === e.en));
    return `
    <article class="dcard" data-dn="${idx}">
      <div class="dcard-head">
        <span class="item-num">${arabicNumber(e.n)}</span>
        <span class="dcard-emoji">${e.emoji}</span>
        <div class="dcard-title"><h3 lang="en">${esc(e.en)}</h3><p>${esc(e.ar)}</p>${e.more && e.more.length ? `<details class="sense-more"><summary>معاني أخرى محتملة (${ar(e.more.length)})</summary><span>${e.more.map(esc).join(' · ')}</span></details>` : ''}</div>
        <div class="dcard-acts">
          <button class="mini-speak" data-dsay="${esc(e.en)}" data-dlang="en-US" title="نطق عادي">${icon('speaker')}</button>
          <button class="mini-speak" data-dsay="${esc(e.en)}" data-dlang="en-US" data-drate="slow" title="مبطّئ">${icon('turtle')}</button>
          <button class="mini-speak" data-dsay="${esc(e.en)}" data-dlang="en-US" data-drate="fast" title="سريع">${icon('rabbit')}</button>
          <button class="mini-speak" data-dmic="${esc(e.en)}" title="تدرّب بالمايك">${icon('mic')}</button>
          <button class="dcard-save ${savedNow ? 'saved' : ''}" data-dsave="${idx}" title="حفظ في مكتبتي">${icon(savedNow ? 'heart-fill' : 'heart')}</button>
        </div>
      </div>
      <div class="dcard-meta">
        <span class="dchip">${e.kind === 'v' ? 'فعل' : 'كلمة'}</span>
        ${e.cat ? `<span class="dchip soft">${esc(e.cat)}</span>` : ''}
        ${e.sub ? `<span class="dchip soft" lang="en">${esc(e.sub)}</span>` : ''}
      </div>
      ${e.ex ? `<p class="dcard-ex" lang="en">${esc(e.ex)}</p><p class="dcard-exar">${esc(e.exAr)}</p>` : ''}
      <div class="dcard-langs">
        <div class="dl-top">
          <span class="dl-title">المعنى في اللغات الأساسية العشر · اضغط 🔊 تسمع النطق</span>
          <button class="dl-live" data-dlt="${idx}">🌐 ترجم أونلاين لكل اللغات</button>
        </div>
        <div class="dl-matrix">${matrixHTML(e)}</div>
      </div>
    </article>`;
  }

  function render(){
    const list = $('#dictList');
    const items = filtered();
    const total = items.length;
    const from = Math.min((state.page - 1) * state.per + 1, Math.max(1, total));
    const to = Math.min(total, from + state.per - 1);
    const slice = items.slice(from - 1, to);

    $('#dictStats').innerHTML = `<b>${ar(total)}</b> مدخل${state.q ? ` يطابق «${esc(state.q)}»` : ''} · بتشوف ${ar(from)}–${ar(to)}`;
    const pb = document.querySelector('[data-prog="dict"]');
    if(pb) pb.outerHTML = progressBarHTML('dict', Math.max(total, 1), 'مدخل');

    list.innerHTML = slice.length ? slice.map((e, i) => cardHTML(e, from + i)).join('') + `
      <div class="list-foot">
        <span class="lf-range">بتشوف من ${arabicNumber(from)} إلى ${arabicNumber(to)} من ${arabicNumber(total)}</span>
        ${to < total ? `<button class="lf-more" id="dictMore">عرض المزيد (١٠) ${icon('arrow-down')}</button>` : `<span class="lf-done">✓ خلصت النتائج</span>`}
      </div>`
      : `<div class="empty-state"><span class="empty-emoji">🔍</span><strong>مفيش نتيجة</strong><p>جرّب كلمة إنجليزي أو عربي، أو غيّر نوع البحث.</p></div>`;
  }

  function say(text, langTag, rate){
    if(!text || text === '…') return;
    try{
      if(!('speechSynthesis' in window)) return;
      if(window.LughatySpeech) LughatySpeech.speak(text, langTag || 'en-US', rate || SPEEDV.normal);
      else { const u = new SpeechSynthesisUtterance(text); u.lang = langTag || 'en-US'; u.rate = rate || SPEEDV.normal; speechSynthesis.cancel(); speechSynthesis.speak(u); }
    }catch(e){}
  }

  /* ترجمة أونلاين لكل اللغات العشر */
  async function translateAll(idx){
    const item = filtered()[idx - 1];
    if(!item) return;
    if(!window.LughatyCloud || !navigator.onLine){ notify('الترجمة الأونلاين محتاجة إنترنت'); return; }
    const key = item.en.toLowerCase();
    state.live[key] = state.live[key] || {};
    const btn = document.querySelector(`[data-dlt="${idx}"]`);
    if(btn) btn.textContent = '… بنترجم';
    for(const l of EXTRA){
      try{
        const r = await window.LughatyCloud.translateOnline(item.en, 'en', l.code);
        if(r && r.text) state.live[key][l.code] = r.text.trim();
      }catch(e){}
    }
    try{ localStorage.setItem('lughaty-dict-live', JSON.stringify(Object.assign(JSON.parse(localStorage.getItem('lughaty-dict-live') || '{}'), { [key]: state.live[key] }))); }catch(e){}
    render();
  }

  try{ state.live = JSON.parse(localStorage.getItem('lughaty-dict-live') || '{}'); }catch(e){}

  $('#dictSearch').addEventListener('input', ev => {
    clearTimeout($('#dictSearch')._t);
    $('#dictSearch')._t = setTimeout(() => { state.q = ev.target.value; state.page = 1; render(); }, 170);
  });
  document.addEventListener('click', ev => {
    const tab = ev.target.closest('[data-dict-type]');
    if(tab){
      state.type = tab.dataset.dictType; state.page = 1;
      document.querySelectorAll('[data-dict-type]').forEach(b => b.classList.toggle('active', b === tab));
      render(); return;
    }
    const sp = ev.target.closest('[data-dsay]');
    if(sp){ say(sp.dataset.dsay, sp.dataset.dlang, sp.dataset.drate ? SPEEDV[sp.dataset.drate] : SPEEDV.normal); return; }
    const mic = ev.target.closest('[data-dmic]');
    if(mic && typeof openMicModal === 'function'){ openMicModal({ text: mic.dataset.dmic, ar: '', label: 'تدريب النطق — القاموس', kind: 'word' }); return; }
    const lt = ev.target.closest('[data-dlt]');
    if(lt){ translateAll(Number(lt.dataset.dlt)); return; }
    if(ev.target.id === 'dictMore'){ state.page += 1; render(); return; }
    const sv = ev.target.closest('[data-dsave]');
    if(sv){
      const item = filtered()[Number(sv.dataset.dsave) - 1];
      if(!item) return;
      if(item.kind === 'w' && typeof toggleSave === 'function') toggleSave(item.rawId);
      else if(item.kind === 'v') addSavedVerb(item.en, item.ar);
      render(); return;
    }
  });
  render();
}
})();
