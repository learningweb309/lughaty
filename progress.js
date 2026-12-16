/* ============================================================
   الترقيم + متابعة التقدم (كلمات / أفعال / تعبيرات / قواعد / مكتبتي)
   ============================================================ */
const PROGRESS_KEY = 'lughaty-progress';

function progLoad(){
  try{ return JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}'); }catch(e){ return {}; }
}
function progGet(kind){ const p = progLoad(); return p[kind] || null; }
function progSet(kind, obj){
  const p = progLoad(); p[kind] = Object.assign({}, p[kind] || {}, obj, { at: Date.now() });
  try{ localStorage.setItem(PROGRESS_KEY, JSON.stringify(p)); }catch(e){}
}
function progClear(kind){ const p = progLoad(); delete p[kind]; try{ localStorage.setItem(PROGRESS_KEY, JSON.stringify(p)); }catch(e){} }

/* شريط الترقيم: كل عنصر بياخد رقمه الثابت من 1 */
function numBadge(n){ return `<span class="item-num">${arabicNumber(n)}</span>`; }

/* لوحة «كم وصلت» — بتظهر فوق أي قائمة مرقّمة */
function progressBarHTML(kind, total, label){
  const p = progGet(kind) || {};
  const last = p.num || 0;
  const pct = total ? Math.min(100, Math.round(last / total * 100)) : 0;
  return `<div class="prog-bar" data-prog="${kind}">
    <div class="pb-left">
      <span class="pb-ico">📍</span>
      <div class="pb-txt">
        <strong>${last ? `وصلت إلى ${arabicNumber(last)} من ${arabicNumber(total)} ${label}` : `لسّه ما بدأتش — ابدأ من ${arabicNumber(1)}`}</strong>
        <small>${last ? `آخر نقطة وقفت عندها: رقم ${arabicNumber(last)} — اضغط «كمّل من رقمي»` : 'اضغط «كمّل من رقمي» وهنفتحلك من أول واحد'}</small>
      </div>
    </div>
    <div class="pb-mid"><div class="pb-track"><span style="width:${pct}%"></span></div><span class="pb-pct">${arabicNumber(pct)}٪</span></div>
    <div class="pb-actions">
      <button class="pb-btn primary" data-prog-continue="${kind}">${icon('arrow-ur')} كمّل من رقم ${arabicNumber(last ? last : 1)}</button>
      <div class="pb-jump">
        <label for="progJump-${kind}">روح لرقم</label>
        <input id="progJump-${kind}" data-prog-jump="${kind}" type="number" min="1" max="${total}" inputmode="numeric" placeholder="مثال ${arabicNumber(Math.min(total, 50))}" />
        <button class="pb-btn" data-prog-go="${kind}">انتقال</button>
      </div>
    </div>
  </div>`;
}
function syncProgressBars(){
  document.querySelectorAll('[data-prog]').forEach(el => {
    const kind = el.dataset.prog;
    const total = Number(el.dataset.progTotal || 0);
    const label = el.dataset.progLabel || 'عنصر';
    if(total) el.outerHTML = progressBarHTML(kind, total, label).replace('<div class="prog-bar"', `<div class="prog-bar" data-prog-total="${total}" data-prog-label="${label}"`);
  });
}

/* عرض «من رقم كذا لرقم كذا» مع 10 عناصر إضافية */
function applyRange(items, kind, opts){
  const o = opts || {};
  const step = o.step || 10;
  const p = progGet(kind) || {};
  let start = Number(o.start || 0);
  if(!start && p.num) start = Math.max(1, p.num);
  if(!start) start = 1;
  const total = items.length;
  const from = Math.min(Math.max(1, start), Math.max(1, total));
  if(!o.notSaved) progSet(kind, { num: from, total });
  const take = o.take || 0;
  const to = Math.min(total, from + (take > 0 ? take : step) - 1);
  return { slice: items.slice(from - 1, to), from, to, total, hasMore: to < total };
}

/* تحويل أي أرقام عربية/فارسية لأرقام لاتينية */
function toLatinDigits(v){
  return String(v == null ? '' : v)
    .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
    .replace(/[^0-9]/g, '');
}

/* فتح العنصر النشط بعد الانتقال */
function flashItem(el){
  if(!el) return;
  el.classList.add('item-flash');
  setTimeout(() => el.classList.remove('item-flash'), 1600);
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

if(document.getElementById('wordGrid') || document.getElementById('verbGrid') || document.getElementById('phraseGrid') || document.getElementById('grammarGrid')){
  document.addEventListener('click', e => {
    const cont = e.target.closest('[data-prog-continue]');
    if(cont){
      const kind = cont.dataset.progContinue;
      const p = progGet(kind) || {};
      const start = Math.max(1, p.num || 1);
      if(kind === 'words'){ currentCategory = null; currentFilter = 'all'; query = ''; visibleCount = 10; wordStart = start; renderWords(); }
      if(kind === 'verbs'){ verbCategory = 'all'; visibleVerbs = 10; verbStart = start; renderVerbs(); }
      if(kind === 'phrases'){ phraseCategory = 'all'; visiblePhrases = 10; phraseStart = start; renderPhrases(); }
      if(kind === 'rules'){ grammarSection = 'all'; visibleRules = 10; ruleStart = start; renderGrammar(); }

      setTimeout(() => flashItem(document.querySelector('.item-num + *')), 120);
      return;
    }
    const go = e.target.closest('[data-prog-go]');
    if(go){
      const kind = go.dataset.progGo;
      const inp = document.querySelector(`[data-prog-jump="${kind}"]`);
      const n = Math.max(1, parseInt(toLatinDigits(inp && inp.value), 10) || 1);
      if(kind === 'words'){ currentCategory = null; currentFilter = 'all'; query = ''; visibleCount = 10; wordStart = n; renderWords(); }
      if(kind === 'verbs'){ verbCategory = 'all'; visibleVerbs = 10; verbStart = n; renderVerbs(); }
      if(kind === 'phrases'){ phraseCategory = 'all'; visiblePhrases = 10; phraseStart = n; renderPhrases(); }
      if(kind === 'rules'){ grammarSection = 'all'; visibleRules = 10; ruleStart = n; renderGrammar(); }

      return;
    }
  });
}
