/* ============================================================================
   لُغتي · Pro layer — حركة وتفاعل خفيفان (بلا مكتبات)
   - رأس متفاعل مع التمرير، زر «للأعلى» بحلقة تقدّم، توهّج يتبع المؤشر
   - لمعة تتبّع الماوس في البطاقات، تأثير Ripple على الأزرار
   - كلمات عائمة في الهيرو + شريط كلمات متحرّك في الرئيسية
   - بدائل آمنة للصور المعطوبة، وتصحيح تبويب التنقل النشط
   ========================================================================== */
(function () {
  'use strict';
  var d = document, w = window;
  var reduced = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var page = (d.body && d.body.dataset.page) || ((w.location.pathname.split('/').pop() || 'index.html').replace(/\.html?$/, '') === 'index' ? 'home' : 'x');

  function ready(fn) { d.readyState === 'loading' ? d.addEventListener('DOMContentLoaded', fn) : fn(); }

  ready(function () {
    /* ١) تبويب التنقل النشط الصحيح */
    var map = { home: 'home', translate: 'translate', categories: 'categories', words: 'words', verbs: 'verbs',
      expressions: 'expressions', grammar: 'grammar', learning: 'learning', speech: 'speech', saved: 'saved' };
    var file = (w.location.pathname.split('/').pop() || 'index.html').replace(/\.html?$/, '');
    var cur = file === 'index' ? 'home' : (map[file] || map[page] || page);
    d.querySelectorAll('.main-nav .nav-link').forEach(function (a) {
      var on = a.getAttribute('data-nav') === cur;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });

    /* ٢) الرأس + زر العودة للأعلى */
    var header = d.querySelector('.site-header');
    var top = d.createElement('button');
    top.className = 'pro-top'; top.type = 'button'; top.setAttribute('aria-label', 'العودة لأعلى الصفحة');
    top.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
    top.addEventListener('click', function () { w.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); });
    d.body.appendChild(top);

    var ticking = false;
    function onScroll() {
      ticking = false;
      var y = w.scrollY || d.documentElement.scrollTop;
      var max = Math.max(1, d.documentElement.scrollHeight - w.innerHeight);
      if (header) header.classList.toggle('is-scrolled', y > 12);
      top.classList.toggle('show', y > 520);
      top.style.setProperty('--p', Math.min(100, Math.round(y / max * 100)));
    }
    w.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();

    /* ٣) لمعة تتبّع الماوس في البطاقات + توهّج المؤشر */
    var cardSel = '.word-card,.phrase-card,.rule-card,.verb-card,.saved-card,.lc-card,.dict-card,.home-tile,.category-card,.novel-card,.dcard';
    var glow = null;
    var fine = w.matchMedia && w.matchMedia('(hover:hover) and (pointer:fine)').matches;
    if (fine && !reduced) {
      glow = d.createElement('div'); glow.className = 'pro-glow'; d.body.appendChild(glow);
    }
    var raf = 0, mx = 0, my = 0;
    d.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      if (!raf) raf = requestAnimationFrame(function () {
        raf = 0;
        if (glow) { glow.classList.add('on'); glow.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0)'; }
        var card = e.target && e.target.closest && e.target.closest(cardSel);
        if (card) {
          var r = card.getBoundingClientRect();
          card.style.setProperty('--mx', ((mx - r.left) / r.width * 100).toFixed(1) + '%');
          card.style.setProperty('--my', ((my - r.top) / r.height * 100).toFixed(1) + '%');
        }
      });
    }, { passive: true });
    d.addEventListener('mouseleave', function () { if (glow) glow.classList.remove('on'); });

    /* ٤) Ripple على الأزرار الرئيسية */
    d.addEventListener('pointerdown', function (e) {
      var b = e.target.closest && e.target.closest('.search-button,.load-more,.quiz-cta,.quiz-next,.lc-complete,.tr-go');
      if (!b || reduced) return;
      var r = b.getBoundingClientRect(), s = Math.max(r.width, r.height);
      var i = d.createElement('i'); i.className = 'pro-ripple';
      i.style.cssText = 'width:' + s + 'px;height:' + s + 'px;left:' + (e.clientX - r.left - s / 2) + 'px;top:' + (e.clientY - r.top - s / 2) + 'px';
      b.appendChild(i); setTimeout(function () { i.remove(); }, 700);
    });

    /* ٥) الهيرو: كلمات عائمة */
    var hv = d.querySelector('.hero-visual');
    if (hv && !hv.querySelector('.hv-chip')) {
      [
        ['Hello', 'مرحباً', 'top:12%;right:10%', '7s', '0s', ''],
        ['Dream', 'حلم', 'top:30%;left:8%', '8s', '-2s', 'gold'],
        ['Voice', 'صوت', 'top:50%;right:6%', '9s', '-4s', ''],
        ['Grow', 'نموّ', 'top:8%;left:34%', '6.5s', '-1s', 'gold']
      ].forEach(function (c) {
        var el = d.createElement('div');
        el.className = 'hv-chip ' + c[5];
        el.style.cssText = c[2] + ';--d:' + c[3] + ';--dl:' + c[4];
        el.innerHTML = '<b>' + c[0] + '</b><i>' + c[1] + '</i>';
        hv.appendChild(el);
      });
    }

    /* ٦) شريط الكلمات المتحرك في الرئيسية */
    var strip = d.querySelector('.stats-strip');
    if (page === 'home' && strip && !d.querySelector('.pro-marquee')) {
      var pairs = [['Hello', 'مرحباً'], ['Discover', 'اكتشف'], ['Inspire', 'ألهم'], ['Journey', 'رحلة'], ['Courage', 'شجاعة'],
        ['Knowledge', 'معرفة'], ['Together', 'معاً'], ['Wisdom', 'حكمة'], ['Future', 'مستقبل'], ['Curious', 'فضولي'],
        ['Achieve', 'يُنجز'], ['Gratitude', 'امتنان']];
      var html = pairs.map(function (p) { return '<span>' + p[0] + ' <em>' + p[1] + '</em></span>'; }).join('');
      var m = d.createElement('div');
      m.className = 'pro-marquee'; m.setAttribute('aria-hidden', 'true');
      m.innerHTML = '<div class="pro-marquee-track">' + html + html + '</div>';
      strip.insertAdjacentElement('afterend', m);
    }

    /* ٧) صور المجالات: إن تعذّر تحميل الصورة نُبقي الخلفية المتدرّجة */
    d.addEventListener('error', function (e) {
      var t = e.target;
      if (t && t.tagName === 'IMG' && t.closest && t.closest('.category-card')) t.style.display = 'none';
    }, true);
  });
})();
