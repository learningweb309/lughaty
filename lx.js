/* لُغتي · lx.js — إصلاحات الواجهة: أزرار اختيار بدل القوائم + سلوك النوافذ */
(function(){
  'use strict';
  function build(sel){
    if(sel.dataset.lxDone) return;
    sel.dataset.lxDone = '1';
    sel.classList.add('lx-hidden');
    const seg = document.createElement('div');
    seg.className = 'lx-seg';
    seg.setAttribute('role','radiogroup');
    const label = sel.closest('.set-row')?.querySelector('strong');
    if(label) seg.setAttribute('aria-label', label.textContent);
    [...sel.options].forEach(o=>{
      const b = document.createElement('button');
      b.type = 'button'; b.setAttribute('role','radio'); b.dataset.v = o.value; b.textContent = o.textContent.trim();
      seg.appendChild(b);
    });
    sel.insertAdjacentElement('afterend', seg);
    const sync = () => seg.querySelectorAll('button').forEach(b => b.setAttribute('aria-checked', String(b.dataset.v === sel.value)));
    seg.addEventListener('click', e => {
      const b = e.target.closest('button'); if(!b) return;
      e.preventDefault(); e.stopPropagation();
      sel.value = b.dataset.v;
      sel.dispatchEvent(new Event('change', { bubbles:true }));
      setTimeout(syncAll, 30);
    });
    sel._lxSync = sync; sync();
  }
  function syncAll(){ document.querySelectorAll('select.set-select').forEach(s => s._lxSync && s._lxSync()); }
  let queued = false;
  function scan(){
    queued = false;
    document.querySelectorAll('select.set-select:not([data-lx-done])').forEach(build);
  }
  function queue(){ if(!queued){ queued = true; requestAnimationFrame(scan); } }
  scan();
  new MutationObserver(queue).observe(document.documentElement, { childList:true, subtree:true });
  document.addEventListener('click', () => setTimeout(syncAll, 60), true);
  window.addEventListener('lughaty:settings-change', syncAll);

  // Esc يغلق أي نافذة مفتوحة
  document.addEventListener('keydown', e => {
    if(e.key !== 'Escape') return;
    document.querySelectorAll('.modal-backdrop:not([hidden])').forEach(m => { if(m.id !== 'micCoachModal') m.hidden = true; });
    document.body.style.overflow = '';
  });
})();
