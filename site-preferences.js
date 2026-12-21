/* Shared preferences bridge for independent site sections (e.g. the translator). */
(() => {
  'use strict';
  const KEY='lughaty-settings';
  const STORAGE_KEYS=['lughaty-saved','lughaty-saved-phrases','lughaty-saved-rules','lughaty-mic-attempts','lughaty-speed','lughaty-accent','lughaty-settings','lughaty-tr-history','lughaty-tr-saved'];
  const defaults={dark:false,reduceMotion:false,sounds:true,fontSize:'md',accent:'US',lang:'ar',theme:'teal',density:'cozy',speed:'normal',micAuto:true,autoSpeak:false};
  const scales={sm:.92,md:1,lg:1.12,xl:1.24};
  const getSettings=()=>{try{return {...defaults,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(_){return {...defaults}}};
  let prefs=getSettings();
  const valid={theme:['teal','sage','amber','indigo','rose'],fontSize:['sm','md','lg','xl'],lang:['ar','en'],density:['cozy','compact'],accent:['US','UK'],speed:['slow','normal','fast']};
  function clean(){for(const [k,values] of Object.entries(valid))if(!values.includes(prefs[k]))prefs[k]=defaults[k]}
  function apply(){
    clean();const root=document.documentElement;
    root.dataset.theme=prefs.theme;root.dataset.fontsize=prefs.fontSize;root.dataset.density=prefs.density;
    root.style.setProperty('--site-scale',String(scales[prefs.fontSize]||1));
    root.classList.toggle('dark-mode',!!prefs.dark);root.classList.toggle('reduce-motion',!!prefs.reduceMotion);
    root.dir=prefs.lang==='en'?'ltr':'rtl';root.lang='ar';
    localStorage.setItem('lughaty-accent',prefs.accent);localStorage.setItem('lughaty-speed',prefs.speed);
    document.querySelectorAll('[data-setting]').forEach(el=>{const k=el.dataset.setting;if(!(k in prefs))return;if(el.type==='checkbox')el.checked=!!prefs[k];else el.value=prefs[k]});
    document.querySelectorAll('#siteThemeSwatches [data-theme]').forEach(b=>b.classList.toggle('active',b.dataset.theme===prefs.theme));
    document.querySelectorAll('[data-accent-flag]').forEach(el=>el.textContent=prefs.accent);
    document.querySelectorAll('[data-out-rate]').forEach(b=>{b.classList.toggle('active',b.dataset.outRate===prefs.speed);b.setAttribute('aria-pressed',String(b.dataset.outRate===prefs.speed))});
  }
  function toast(message){const el=document.getElementById('toast');if(!el)return;el.textContent=message;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2800)}
  function modalMarkup(){
    if(document.getElementById('settingsModal'))return;
    const backdrop=document.createElement('div');backdrop.className='modal-backdrop';backdrop.id='settingsModal';backdrop.hidden=true;
    backdrop.innerHTML=`<section class="modal settings-modal" role="dialog" aria-modal="true" aria-labelledby="settingsTitle" tabindex="-1">
      <button class="modal-close" type="button" data-settings-close aria-label="إغلاق الإعدادات">×</button>
      <h2 class="sm-title" id="settingsTitle">⚙ الإعدادات</h2>
      <div class="settings-tabs" role="tablist" aria-label="أقسام الإعدادات">
        <button type="button" class="active" role="tab" aria-selected="true" data-settings-tab="general">عام</button>
        <button type="button" role="tab" aria-selected="false" data-settings-tab="look">المظهر</button>
        <button type="button" role="tab" aria-selected="false" data-settings-tab="audio">الصوت والنطق</button>
        <button type="button" role="tab" aria-selected="false" data-settings-tab="data">البيانات</button>
      </div>
      <div class="settings-body">
        <div class="settings-pane active" data-pane="general">
          <label class="set-row"><span><strong>الوضع الليلي</strong><small>تطبيق ألوان أغمق على الموقع كله</small></span><input type="checkbox" class="switch" data-setting="dark"></label>
          <label class="set-row"><span><strong>تقليل الحركة</strong><small>إيقاف الحركة غير الضرورية</small></span><input type="checkbox" class="switch" data-setting="reduceMotion"></label>
          <label class="set-row"><span><strong>حجم النص والواجهة</strong><small>يكبّر النصوص والعناصر مع الحفاظ على التخطيط</small></span><select class="set-select" data-setting="fontSize"><option value="sm">أصغر</option><option value="md">عادي</option><option value="lg">كبير</option><option value="xl">كبير جداً</option></select></label>
          <label class="set-row"><span><strong>اتجاه العرض</strong><small>من اليمين إلى اليسار أو العكس</small></span><select class="set-select" data-setting="lang"><option value="ar">يمين ← يسار</option><option value="en">يسار → يمين</option></select></label>
        </div>
        <div class="settings-pane" data-pane="look">
          <div class="set-block"><strong>لون الهوية</strong><small>تبديل لون التمييز في صفحات الموقع</small><div class="swatches" id="siteThemeSwatches">
            <button type="button" data-theme="teal" class="sw" style="--sw:#28685A" aria-label="أخضر اليشم"></button><button type="button" data-theme="sage" class="sw" style="--sw:#2F5A48" aria-label="أخضر مريمي"></button><button type="button" data-theme="amber" class="sw" style="--sw:#875427" aria-label="عنبر"></button><button type="button" data-theme="indigo" class="sw" style="--sw:#365875" aria-label="أزرق"></button><button type="button" data-theme="rose" class="sw" style="--sw:#774451" aria-label="وردي داكن"></button>
          </div></div>
          <label class="set-row"><span><strong>عرض البطاقات</strong><small>مسافات مريحة أو تخطيط مدمج</small></span><select class="set-select" data-setting="density"><option value="cozy">مريح</option><option value="compact">مدمج</option></select></label>
        </div>
        <div class="settings-pane" data-pane="audio">
          <label class="set-row"><span><strong>لهجة النطق</strong><small>الافتراضية للصوت الإنجليزي</small></span><select class="set-select" data-setting="accent"><option value="US">🇺🇸 أمريكي</option><option value="UK">🇬🇧 بريطاني</option></select></label>
          <label class="set-row"><span><strong>سرعة النطق</strong><small>تُحفظ وتُستخدم عبر صفحات الموقع</small></span><select class="set-select" data-setting="speed"><option value="slow">مبطّئ</option><option value="normal">عادي</option><option value="fast">سريع</option></select></label>
          <label class="set-row"><span><strong>تسجيل المايك تلقائياً</strong><small>عند فتح تدريب النطق</small></span><input type="checkbox" class="switch" data-setting="micAuto"></label>
          <label class="set-row"><span><strong>النطق عند فتح البطاقة</strong><small>يبدأ نطق الكلمة أو التعبير تلقائياً</small></span><input type="checkbox" class="switch" data-setting="autoSpeak"></label>
          <div class="set-block"><strong>إذن المايك</strong><small id="settingsMicState">—</small><button class="mc-btn" id="enableMicBtn" type="button">اسمح بالمايك الآن</button></div>
        </div>
        <div class="settings-pane" data-pane="data">
          <div class="set-row"><span><strong>المحفوظات</strong><small>فتح الكلمات والتعبيرات المحفوظة</small></span><a class="mc-btn" href="saved.html">افتح مكتبتي</a></div>
          <div class="set-row"><span><strong>نسخة احتياطية</strong><small>تصدير الإعدادات والمحفو‍ظات</small></span><button class="mc-btn" id="exportSettings" type="button">تصدير</button></div>
          <div class="set-row"><span><strong>استيراد نسخة</strong><small>استعادة البيانات من ملف JSON</small></span><label class="mc-btn" for="importSettingsFile">اختر ملف<input type="file" id="importSettingsFile" accept="application/json" hidden></label></div>
          <div class="set-row"><span><strong>مسح نتائج النطق</strong><small>حذف سجل المايك فقط</small></span><button class="mc-btn" id="clearMicScores" type="button">مسح</button></div>
          <div class="set-row"><span><strong>تصفير الموقع</strong><small>حذف إعدادات ومحفوظات هذا المتصفح</small></span><button class="mc-btn" id="resetAll" type="button">تصفير</button></div>
        </div>
      </div>
    </section>`;
    document.body.appendChild(backdrop);
  }
  function open(){const m=document.getElementById('settingsModal');m.hidden=false;document.body.style.overflow='hidden';refreshMic();m.querySelector('.modal').focus()}
  function close(){const m=document.getElementById('settingsModal');if(m)m.hidden=true;document.body.style.overflow=''}
  async function refreshMic(){const el=document.getElementById('settingsMicState');if(!el)return;try{const p=await navigator.permissions.query({name:'microphone'});el.textContent=p.state==='granted'?'مسموح ✓':p.state==='denied'?'مرفوض من إعدادات المتصفح':'سيُطلب الإذن عند الاستخدام'}catch(_){el.textContent='يُطلب الإذن عند الاستخدام'}}
  function saveAndApply(){clean();localStorage.setItem(KEY,JSON.stringify(prefs));localStorage.setItem('lughaty-accent',prefs.accent);localStorage.setItem('lughaty-speed',prefs.speed);localStorage.setItem('lughaty-mic-autostart',prefs.micAuto?'1':'0');apply();window.dispatchEvent(new CustomEvent('lughaty:settings-change',{detail:{...prefs}}));}
  modalMarkup();apply();
  document.addEventListener('click',async e=>{
    if(e.target.closest('#settingsBtn')){e.preventDefault();open();return}
    if(e.target.closest('[data-settings-close]')||e.target.id==='settingsModal'){close();return}
    const tab=e.target.closest('[data-settings-tab]');if(tab&&document.getElementById('settingsModal')){document.querySelectorAll('[data-settings-tab]').forEach(b=>{const active=b===tab;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active))});document.querySelectorAll('#settingsModal .settings-pane').forEach(p=>p.classList.toggle('active',p.dataset.pane===tab.dataset.settingsTab));return}
    const sw=e.target.closest('#siteThemeSwatches [data-theme]');if(sw){prefs.theme=sw.dataset.theme;saveAndApply();return}
    if(e.target.closest('#enableMicBtn')){try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});stream.getTracks().forEach(t=>t.stop());toast('تم السماح بالمايك');}catch(_){toast('تعذّر السماح بالمايك؛ راجع إذن المتصفح')}refreshMic();return}
    if(e.target.closest('#exportSettings')){const read=(k)=>{try{return JSON.parse(localStorage.getItem(k)||'[]')}catch(_){return []}};const data={exportedAt:new Date().toISOString(),settings:prefs,saved:read('lughaty-saved'),phrases:read('lughaty-saved-phrases'),rules:read('lughaty-saved-rules'),mic:read('lughaty-mic-attempts'),storage:Object.fromEntries(STORAGE_KEYS.map(k=>[k,localStorage.getItem(k)]))};download(data);return}
    if(e.target.closest('#clearMicScores')){localStorage.removeItem('lughaty-mic-attempts');toast('تم مسح نتائج النطق');return}
    if(e.target.closest('#resetAll')){if(confirm('سيتم حذف الإعدادات والمحفو‍ظات من هذا المتصفح. هل تتابع؟')){STORAGE_KEYS.forEach(k=>localStorage.removeItem(k));localStorage.removeItem('lughaty-mic-autostart');location.reload()}return}
  });
  document.addEventListener('change',e=>{
    const inp=e.target.closest('#settingsModal [data-setting]');if(inp){const k=inp.dataset.setting;prefs[k]=inp.type==='checkbox'?inp.checked:inp.value;saveAndApply();toast('تم حفظ الإعداد وتطبيقه');return}
    if(e.target.id==='importSettingsFile'&&e.target.files[0]){const reader=new FileReader();reader.onload=()=>{try{const data=JSON.parse(reader.result);if(data.settings)prefs={...defaults,...data.settings};const storage=data.storage||{};for(const k of STORAGE_KEYS)if(typeof storage[k]==='string')localStorage.setItem(k,storage[k]);if(Array.isArray(data.saved))localStorage.setItem('lughaty-saved',JSON.stringify(data.saved));if(Array.isArray(data.phrases))localStorage.setItem('lughaty-saved-phrases',JSON.stringify(data.phrases));if(Array.isArray(data.rules))localStorage.setItem('lughaty-saved-rules',JSON.stringify(data.rules));localStorage.setItem(KEY,JSON.stringify(prefs));saveAndApply();toast('تم استيراد النسخة');setTimeout(()=>location.reload(),500)}catch(_){toast('الملف غير صالح')} };reader.readAsText(e.target.files[0]);}
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.getElementById('settingsModal').hidden)close()});
  window.addEventListener('storage',e=>{if(e.key===KEY){prefs=getSettings();apply()}});
  window.addEventListener('lughaty:settings-change',e=>{if(e.detail){prefs={...defaults,...e.detail};apply()}});
  function download(data){const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='lughaty-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1200);toast('تم تنزيل النسخة الاحتياطية')}
})();
