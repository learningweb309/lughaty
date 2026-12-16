/* المؤثرات الصوتية ملغاة نهائياً؛ النطق عبر TTS منفصل. */

if(typeof arabicNumber !== 'function'){
  window.arabicNumber = n => String(n).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[+d]);
}

/* احتفال بصري اختياري، بلا صوت. */
function celebrate(opts){
  const o = opts || {};
  if(o.noConfetti === true) return;
  const wrap = document.createElement('div');
  wrap.className = 'confetti-wrap';
  const colors = ['#E1A268', '#7FA98F', '#0E3B37', '#F2C88A', '#C8644F'];
  for(let i = 0; i < (o.count || 26); i++){
    const sp = document.createElement('i');
    sp.style.left = (Math.random() * 100) + '%';
    sp.style.background = colors[i % colors.length];
    sp.style.animationDelay = (Math.random() * 0.35) + 's';
    sp.style.animationDuration = (1.1 + Math.random() * 0.9) + 's';
    sp.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px');
    wrap.appendChild(sp);
  }
  document.body.appendChild(wrap);
  setTimeout(() => wrap.remove(), 2400);
}

function rewardToast(text, emoji){
  const t = document.createElement('div');
  t.className = 'reward-toast';
  t.innerHTML = `<span class="rt-emoji">${emoji || '🎉'}</span><span>${text}</span>`;
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, 2600);
}

/* حفظ النقاط والتقدم، بلا تشغيل صوتي. */
const GAME_KEY = 'lughaty-game';
function gameLoad(){
  try{ return Object.assign({ points: 0, streak: 0, best: 0, badges: [], last: '' }, JSON.parse(localStorage.getItem(GAME_KEY) || '{}')); }
  catch(e){ return { points: 0, streak: 0, best: 0, badges: [], last: '' }; }
}
function gameSave(g){ try{ localStorage.setItem(GAME_KEY, JSON.stringify(g)); }catch(e){} }
function gameAdd(points, why){
  const g = gameLoad();
  g.points += points;
  const today = new Date().toISOString().slice(0, 10);
  if(g.last !== today){
    const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    g.streak = (g.last === y) ? (g.streak || 0) + 1 : 1;
    g.last = today;
    if(g.streak > (g.best || 0)) g.best = g.streak;
  }
  gameSave(g);
  if(typeof syncGameChip === 'function') syncGameChip();
  if(why) rewardToast(why, '⭐');
  return g;
}
function syncGameChip(){
  document.querySelectorAll('[data-game-points]').forEach(el => {
    el.textContent = arabicNumber(gameLoad().points);
  });
  document.querySelectorAll('[data-game-streak]').forEach(el => {
    el.textContent = arabicNumber(gameLoad().streak);
  });
}
window.addEventListener('DOMContentLoaded', () => { try{ syncGameChip(); }catch(e){} });
