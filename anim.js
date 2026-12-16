/* ============================================================
   لُغتي — طبقة الحركة والتفاعل (خفيفة، بدون مكتبات)
   ============================================================ */
(function(){
  'use strict';
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced) return;

  /* ١) ظهور تدريجي عند التمرير */
  const sel = '.section, .home-tile, .word-card, .phrase-card, .rule-card, .novel-card, .verb-card, .dcard, .category-card, .saved-card, .home-saved';
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if(en.isIntersecting){ en.target.classList.add('in-view'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

  function observeAll(){
    document.querySelectorAll(sel).forEach((el, i) => {
      if(el.classList.contains('in-view')) return;
      el.style.transitionDelay = Math.min(i % 6, 5) * 40 + 'ms';
      el.classList.add('reveal');
      io.observe(el);
    });
  }
  document.addEventListener('DOMContentLoaded', observeAll);
  if(document.readyState !== 'loading') observeAll();
  setTimeout(observeAll, 1200);
  setTimeout(observeAll, 3000);

  /* ٢) عدّاد الأرقام في الهيرو */
  document.querySelectorAll('.hero-badges strong, .hero-stats strong, .tr-hero-stats strong').forEach(el => {
    const raw = el.textContent.trim();
    const digits = raw.replace(/[^\d٠-٩]/g, '');
    if(!digits) return;
    const latin = digits.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
    const target = parseInt(latin, 10);
    if(!target || target < 5) return;
    let cur = 0;
    const step = Math.max(1, Math.round(target / 28));
    const frag = el.innerHTML;
    const timer = setInterval(() => {
      cur += step;
      if(cur >= target){ cur = target; clearInterval(timer); }
      el.textContent = String(cur).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) + (frag.includes('+') ? '+' : '');
    }, 34);
  });

  /* ٣) لمعة تتبع الماوس في الكروت الكبيرة */
  document.addEventListener('mousemove', e => {
    const card = e.target.closest('.home-tile, .category-card, .novel-card, .dcard');
    if(!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
    card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
  }, { passive: true });
})();
