/* ============================================================
   معمل الكتابة: سماع + اختبار كتابة عربي↔إنجليزي على المحفوظات
   ============================================================ */
const WR = { mode: 'listen', pool: [], idx: 0, score: 0, streak: 0, best: 0, answered: false, from: 1, to: 0, total: 0, ROUND: 10 };

function wrSavedPool(){
  const out = [];
  try{
    [...saved].forEach(id => {
      const w = allWords.find(x => x.id === id);
      if(w) out.push({ en: w.en, ar: w.ar, kind: 'كلمة', cat: (w.category && w.category.ar) || '' });
    });
    [...savedPhrases].forEach(id => {
      const p = allPhrases.find(x => x.id === id);
      if(p) out.push({ en: p.en, ar: p.ar, kind: 'تعبير', cat: (p.category && p.category.ar) || '' });
    });
    savedVerbs().forEach(v => out.push({ en: v.v, ar: v.ar, kind: 'فعل', cat: 'أفعال' }));
    [...savedStories].forEach(id => {
      const st = allStories.find(x => x.id === id);
      if(st) out.push({ en: st.t, ar: st.ta, kind: 'قصة', cat: st.g || 'قصص' });
    });
    [...savedRules].forEach(id => {
      const r = allRules.find(x => x.id === id);
      if(r && r.examples && r.examples[0]) out.push({ en: r.examples[0][0], ar: r.examples[0][1], kind: 'قاعدة', cat: (r.section && r.section.ar) || '' });
    });
  }catch(e){}
  return out;
}

/* مفيش اختيار «من رقم لرقم» — الأسئلة توصل أوتوماتيك من أول المحفوظات */
function wrAutoRange(){
  const pool = wrSavedPool();
  WR.total = pool.length;
  WR.from = 1;
  WR.to = pool.length;
  const info = document.getElementById('wrRangeInfo');
  if(info) info.textContent = pool.length
    ? `المحفوظات عندك ${arabicNumber(pool.length)} عنصر — الأسئلة بتيجي عشوائي عليهم كلهم`
    : 'لسه محفظتش حاجة — احفظ كلمات الأول وهنختبرك فيها';
  return pool;
}

function wrShuffle(a){ return a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]); }

function wrBuild(silent){
  WR.silent = !!silent;
  const pool = wrAutoRange();
  if(!pool.length){
    notify('احفظ عناصر الأول من الكلمات أو الأفعال أو التعبيرات');
    return false;
  }
  WR.pool = wrShuffle(pool).slice(0, Math.min(WR.ROUND, pool.length));
  WR.idx = 0; WR.score = 0; WR.streak = 0; WR.answered = false;
  document.getElementById('wrSummary').hidden = true;
  const wc = document.querySelector('.wr-card'); if(wc) wc.style.opacity = 1;
  wrRender();
  return true;
}

function wrNeeds(){
  return WR.mode === 'ar2en';
}

function wrRender(){
  WR.answered = false;
  wrAutoRange();
  const it = WR.pool[WR.idx];
  if(!it) return wrFinish();
  const askEnglish = WR.mode === 'listen' ? true : WR.mode === 'ar2en' ? true : WR.mode === 'en2ar' ? false : (WR.idx % 2 === 0);
  WR.askEnglish = askEnglish;

  const q = document.getElementById('wrQ');
  if(q) q.textContent = `سؤال ${arabicNumber(WR.idx + 1)} من ${arabicNumber(WR.pool.length)}`;
  const bar = document.getElementById('wrBar');
  if(bar) bar.style.width = (WR.idx / WR.pool.length * 100).toFixed(1) + '%';
  const sc = document.getElementById('wrScore');
  if(sc) sc.textContent = `${arabicNumber(WR.score)} نقطة`;
  const st = document.getElementById('wrStreak');
  if(st) st.textContent = `🔥 ${arabicNumber(WR.streak)}`;

  const kind = document.getElementById('wrKind');
  const prompt = document.getElementById('wrPrompt');
  const hint = document.getElementById('wrHint');
  const listenRow = document.getElementById('wrListenRow');
  const inp = document.getElementById('wrInput');
  const fb = document.getElementById('wrFeedback');
  const cases = document.getElementById('wrCases');

  if(kind) kind.textContent = it.kind + (it.cat ? ' · ' + it.cat : '') + ' — ' + (askEnglish ? 'اكتب بالإنجليزي' : 'اكتب بالعربي');
  if(prompt){
    const hide = WR.mode === 'listen';
    prompt.textContent = hide ? '🔊 اسمع… وبعدين اكتب' : (askEnglish ? it.ar : it.en);
    prompt.dir = hide ? 'rtl' : (askEnglish ? 'rtl' : 'ltr');
    prompt.classList.toggle('wr-prompt-hidden', hide);
  }
  if(hint) hint.textContent = WR.mode === 'listen' ? '🔊 اسمع النطق الأول، وبعدين اكتب اللي سمعته بالإنجليزي' : '';
  if(listenRow) listenRow.hidden = WR.mode !== 'listen' && WR.mode !== 'ar2en';
  if(fb) { fb.className = 'wr-feedback'; fb.textContent = ''; }
  if(cases) cases.innerHTML = '';
  ['wrSubmit','wrSkip','wrReveal'].forEach(id => { const bn = document.getElementById(id); if(bn) bn.disabled = false; });
  if(inp){ inp.disabled = false; inp.value = ''; inp.dir = askEnglish ? 'ltr' : 'rtl'; inp.placeholder = askEnglish ? 'Type in English…' : 'اكتب بالعربي…'; setTimeout(() => inp.focus(), 80); }
  if(WR.mode === 'listen' && !WR.silent) wrSay('normal');
  WR.silent = false;
}

function wrSay(rate){
  const it = WR.pool[WR.idx];
  if(!it) return;
  const r = rate === 'slow' ? (SPEEDS.slow.value) : rate === 'fast' ? (SPEEDS.fast.value) : SPEEDS.normal.value;
  speak(it.en, undefined, r);

}

function normAr(t){
  return String(t || '')
    .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ة/g, 'ه')
    .replace(/[^\u0621-\u064Aa-zA-Z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ').trim().toLowerCase();
}
function normEn(t){
  return String(t || '').toLowerCase().replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim();
}
function similar(a, b){
  if(!a || !b) return 0;
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for(let j = 1; j <= n; j++) dp[0][j] = j;
  for(let i = 1; i <= m; i++) for(let j = 1; j <= n; j++){
    dp[i][j] = Math.min(dp[i-1][j] + 1, dp[i][j-1] + 1, dp[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
  }
  return 1 - dp[m][n] / Math.max(m, n);
}

function wrCheck(){
  if(WR.answered) return;
  const it = WR.pool[WR.idx];
  const inp = document.getElementById('wrInput');
  const val = (inp && inp.value || '').trim();
  if(!val){ notify('اكتب الإجابة الأول ✍️'); return; }
  const target = WR.askEnglish ? it.en : it.ar;
  const a = WR.askEnglish ? normEn(val) : normAr(val);
  const b = WR.askEnglish ? normEn(target) : normAr(target);
  const sim = similar(a, b);
  const exact = a === b;
  const ok = exact || sim >= 0.86;

  WR.answered = true;
  const fb = document.getElementById('wrFeedback');
  if(ok){
    const pts = exact ? 10 : 6;
    WR.score += pts; WR.streak++;
    fb.className = 'wr-feedback ok';
    fb.innerHTML = `<b>${exact ? '✓ إجابة مثالية!' : '✓ قريب جداً — صح'}</b> <span>+${arabicNumber(pts)} نقطة</span>`;
    if(WR.streak === 3) rewardToast('٣ صح ورا بعض — كمّل كده! 🔥', '🔥');
    if(WR.streak === 5) { celebrate(); rewardToast('٥ ورا بعض — إنت شغّال! 🏅', '🏅'); }
    gameAdd(pts);
  }else{
    WR.streak = 0;
    fb.className = 'wr-feedback bad';
    fb.innerHTML = `<b>الإجابة الصح:</b> <span dir="${WR.askEnglish ? 'ltr' : 'rtl'}">${target}</span>${val ? `<small>كتبت: ${val}</small>` : ''}`;

  }
  const sc = document.getElementById('wrScore'); if(sc) sc.textContent = `${arabicNumber(WR.score)} نقطة`;
  const st = document.getElementById('wrStreak'); if(st) st.textContent = `🔥 ${arabicNumber(WR.streak)}`;

  /* تفاعلية الحروف */
  const cases = document.getElementById('wrCases');
  if(cases){
    const t = WR.askEnglish ? b : b;
    cases.innerHTML = [...t].map((ch, i) => {
      const typed = (WR.askEnglish ? a : a)[i] || '';
      const cls = ch === ' ' ? 'sp' : (typed === ch ? 'ok' : (typed ? 'bad' : 'miss'));
      return `<span class="wr-ch ${cls}">${ch === ' ' ? '␣' : ch}</span>`;
    }).join('');
  }
  setTimeout(() => { WR.idx++; wrRender(); }, ok ? 3000 : 2100);
}

function wrFinish(){
  const sum = document.getElementById('wrSummary');
  const card = document.querySelector('.wr-card');
  if(!WR.pool.length) return;
  const pct = Math.round(WR.score / (WR.pool.length * 10) * 100);
  if(card) card.style.opacity = .35;
  if(sum){
    sum.hidden = false;
    sum.innerHTML = `
      <div class="wr-sum-ring"><span>${arabicNumber(pct)}٪</span></div>
      <h3>${pct >= 80 ? 'ماشاء الله! 🎉' : pct >= 50 ? 'كويس، كمّل 💪' : 'يلا نجرب تاني 🌱'}</h3>
      <p>جمعت <b>${arabicNumber(WR.score)}</b> نقطة من ${arabicNumber(WR.pool.length * 10)} — ورصيدك الكلي بقى <b>${arabicNumber(gameLoad().points)}</b> نقطة.</p>
      <div class="wr-foot"><button class="sq-btn" id="wrAgain">اختبرني تاني</button></div>`;
  }
  if(pct >= 80) celebrate();
  else celebrate({ count: 14 });
  const best = Number(localStorage.getItem('lughaty-wr-best') || 0);
  if(pct > best) localStorage.setItem('lughaty-wr-best', String(pct));
}

if(document.getElementById('wrShell')){
  wrAutoRange();
  document.addEventListener('click', e => {
    const tab = e.target.closest('[data-wr-tab]');
    if(tab){
      document.querySelectorAll('[data-wr-tab]').forEach(b => b.classList.toggle('active', b === tab));
      WR.mode = tab.dataset.wrTab;
      WR.pool = []; WR.idx = 0;
      const sum = document.getElementById('wrSummary'); if(sum) sum.hidden = true;
      document.querySelector('.wr-card').style.opacity = 1;
      wrBuild();
      return;
    }
    const say = e.target.closest('[data-wr-say]');
    if(say){ wrSay(say.dataset.wrSay); return; }
    if(e.target.id === 'wrSubmit'){ wrCheck(); return; }
    if(e.target.id === 'wrSkip'){
      const it = WR.pool[WR.idx];
      const fb = document.getElementById('wrFeedback');
      if(it && fb){ fb.className = 'wr-feedback bad'; fb.innerHTML = `<b>الإجابة:</b> <span dir="ltr">${it.en}</span> — <span>${it.ar}</span>`; }
      WR.streak = 0;
      setTimeout(() => { WR.idx++; wrRender(); }, 1200);
      return;
    }
    if(e.target.id === 'wrReveal'){
      const it = WR.pool[WR.idx];
      if(it){ const fb = document.getElementById('wrFeedback'); fb.className = 'wr-feedback hint'; fb.innerHTML = `<b>الكتابة:</b> <span dir="ltr">${it.en}</span>`; }
      return;
    }
    if(e.target.id === 'wrStart' || e.target.id === 'wrAgain'){ wrBuild(); return; }
    if(e.target.id === 'wrReset'){
      WR.pool = []; WR.idx = 0; WR.score = 0; WR.streak = 0;
      document.getElementById('wrSummary').hidden = true;
      document.querySelector('.wr-card').style.opacity = 1;
      wrAutoRange();
      wrBuild();
      return;
    }
  });
  document.addEventListener('keydown', e => {
    if(e.target.id === 'wrInput' && e.key === 'Enter'){ e.preventDefault(); wrCheck(); }
  });
  /* الجولة بتبدأ لوحدها بعد ما كل السكربتات (app.js) تتحمّل — عشان المحفوظات تكون جاهزة */
  wrInit();
  if(location.hash === '#writeLab'){
    setTimeout(() => {
      const sec = document.getElementById('writeLab');
      if(sec) sec.scrollIntoView({behavior:'smooth'});
      if(!WR.pool.length) wrBuild();
    }, 300);
  }
}

function wrInit(tries){
  const pool = wrAutoRange();
  if(pool.length){ if(!WR.pool.length) wrBuild(true); return; }
  wrRenderEmptyState();
  if((tries || 0) < 8) setTimeout(() => { if(!WR.pool.length) wrInit((tries || 0) + 1); }, 500);
}
function wrRenderEmptyState(){
  const k = document.getElementById('wrKind'); if(k) k.textContent = 'جاهز لما تحفظ';
  const p = document.getElementById('wrPrompt'); if(p){ p.classList.remove('wr-prompt-hidden'); p.dir = 'rtl'; p.textContent = 'احفظ كلماتك الأول، والاختبار هيبدأ لوحده 🔒'; }
  const i = document.getElementById('wrInput'); if(i) i.disabled = true;
  ['wrSubmit','wrSkip','wrReveal'].forEach(id => { const b = document.getElementById(id); if(b) b.disabled = true; });
}
document.addEventListener('DOMContentLoaded', wrInit);
if(document.readyState !== 'loading') setTimeout(wrInit, 0);
