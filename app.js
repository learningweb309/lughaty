/* ===============================
   لُغتي — تطبيق القاموس الإنجليزي–العربي
   =============================== */

/* --- معانٍ محتملة وبدائل إنجليزية مع تنبيه سياقي --- */
const LEXICAL_SENSES = (window.LUGHATY_SENSES || { words:{}, verbs:{} });
const LEXICAL_ALTERNATIVES = (window.LUGHATY_ALTERNATIVES || { words:{}, verbs:{}, phrases:{} });
function extraMeanings(word, kind){
  const map = kind === 'verb' ? LEXICAL_SENSES.verbs : LEXICAL_SENSES.words;
  return (map && map[String(word || '').toLowerCase()]) || [];
}
function lexicalAlternatives(word, kind){
  const map = kind === 'verb' ? LEXICAL_ALTERNATIVES.verbs : kind === 'phrase' ? LEXICAL_ALTERNATIVES.phrases : LEXICAL_ALTERNATIVES.words;
  return (map && map[String(word || '').trim().toLowerCase()]) || [];
}
function meaningExtrasHTML(word, kind){
  const more = extraMeanings(word, kind);
  if(!more.length) return '';
  return `<details class="sense-more"><summary>معانٍ عربية محتملة أخرى (${arabicNumber(more.length)})</summary><span>${more.map(escapeHtml).join(' · ')}</span><small class="sense-context">المعنى يتحدد من سياق الجملة.</small></details>`;
}
function alternativesHTML(word, kind){
  const alternatives = lexicalAlternatives(word, kind);
  if(!alternatives.length) return '';
  const groups = alternatives.map(item => typeof item === 'string' ? { terms:[item], context:'' } : item);
  const count = groups.reduce((total, group) => total + (group.terms || []).length, 0);
  return `<details class="sense-more"><summary>بدائل بحسب المعنى والصياغة (${arabicNumber(count)})</summary>${groups.map(group => `<span class="sense-alt-group">${group.context ? `<small class="sense-context">${escapeHtml(group.context)}</small>` : ''}${(group.terms || []).map(escapeHtml).join(' · ')}</span>`).join('')}<small class="sense-context">قد يختلف الاستعمال بحسب السياق؛ لا تستبدل البدائل آلياً في كل جملة.</small></details>`;
}

/* --- دمج المجالات --- */
const categories = [...baseCategories, ...(extraCategories || []), ...(moreCategories || [])];

/* كلمات إضافية لمجالات موجودة */
Object.entries(extraWordsByCategory || {}).forEach(([catId, block]) => {
  const cat = categories.find(c => c.id === catId);
  if(cat) cat.words = cat.words + '\n' + block;
});

/* توسعة ١٠ آلاف كلمة (data-10k.js) */
Object.entries((typeof words10kByCategory !== 'undefined' && words10kByCategory) || {}).forEach(([catId, block]) => {
  const cat = categories.find(c => c.id === catId);
  if(cat) cat.words = cat.words + '\n' + block;
});

categories.forEach(c => {
  const seenEn = new Set();
  c.wordList = [];
  c.words.split('\n').filter(Boolean).forEach((line, i) => {
    const [en, ar, pron, emoji, example, exampleAr] = line.split('|');
    if(!en) return;
    const key = en.trim().toLowerCase();
    if(seenEn.has(key)) return;           // تجاهل التكرار داخل نفس المجال
    seenEn.add(key);
    c.wordList.push({ id: c.id + '-' + i, en, ar, pron, emoji, example, exampleAr, meanings: extraMeanings(en, 'word'), category: c });
  });
});

const allWords = categories.flatMap(c => c.wordList);

const allPhraseGroups = [...phrasebook, ...morePhrasebook, ...(typeof phrasebook2 !== 'undefined' ? phrasebook2 : [])]
  .reduce((acc, g) => { if(!acc.some(x => x.id === g.id)) acc.push(g); return acc; }, []);
const allPhrases = allPhraseGroups.flatMap(group =>
  group.phrases.split('\n').filter(Boolean).map((line, i) => {
    const [en, ar] = line.split('|');
    return { id: group.id + '-' + i, en, ar, category: group };
  })
);

const allRules = grammarSections.flatMap(sec =>
  sec.items.map((item, i) => ({ ...item, id: sec.id + '-' + i, section: sec }))
);

/* --- صفحات الموقع --- */
const PAGES = {
  home:'index.html', translate:'translate.html', categories:'categories.html', words:'words.html', dict:'dict.html', verbs:'verbs.html',
  expressions:'expressions.html', grammar:'grammar.html',
  speech:'speech.html', saved:'saved.html'
};
const CURRENT_PAGE = (document.body && document.body.dataset.page) || 'home';
const pageHref = p => PAGES[p] || 'index.html';

/* --- أدوات --- */
const img = (id, w = 600) => `https://images.unsplash.com/${id}?w=${w}&q=80&fit=crop`;
const $ = s => document.querySelector(s);
const arabicNumber = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
/* تطبيع نص البحث: يتجاهل التشكيل وصيغ الحروف العربية والمسافات والشرطات */
const normalizeSearch = s => String(s ?? '')
  .toLowerCase()
  .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
  .replace(/[أإآٱ]/g, 'ا')
  .replace(/ى/g, 'ي')
  .replace(/ؤ/g, 'و')
  .replace(/ئ/g, 'ي')
  .replace(/ة/g, 'ه')
  .replace(/[\u200c\u200d\u200e\u200f]/g, '')
  .replace(/[-_\u2010-\u2015]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();
/* صيغ بديلة: إزالة «ال» التعريف من بداية كل كلمة + تبسيط الجمع الإنجليزي */
const variantCache = new Map();
const searchVariantsCached = text => {
  const key = String(text ?? '');
  let v = variantCache.get(key);
  if(v) return v;
  v = searchVariants(key);
  if(variantCache.size < 20000) variantCache.set(key, v);
  return v;
};
const searchVariants = text => {
  const base = normalizeSearch(text);
  const out = new Set([base]);
  const noArticle = base.split(' ').map(w => (w.length > 3 && w.startsWith('ال')) ? w.slice(2) : w).join(' ');
  out.add(noArticle);
  const singular = base.split(' ').map(w => (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) ? w.slice(0, -1) : w).join(' ');
  out.add(singular);
  out.add(noArticle.replace(/ /g, ''));
  out.add(singular.replace(/ /g, ''));
  return [...out].filter(Boolean);
};
const makeMatcher = raw => {
  const qs = searchVariants(raw);
  if(!normalizeSearch(raw)) return () => true;
  return (...fields) => {
    const pool = new Set();
    fields.forEach(f => searchVariantsCached(f).forEach(v => pool.add(v)));
    const poolArr = [...pool];
    return qs.some(q => poolArr.some(n => n.includes(q)));
  };
};

/* --- أزرار مدرّب النطق داخل كل كارت --- */
function pronouncePayload(obj){ return escapeHtml(JSON.stringify(obj)); }
function pronBtn(obj, opts){
  const o = opts || {};
  return `<button class="pron-dot ${o.cls || ''}" data-pronounce="${pronouncePayload(obj)}" title="تدرّب على النطق بصوتك" aria-label="تدرّب على نطق: ${escapeHtml(obj.text || '')}">${icon('mic')}</button>`;
}
const escapeHtml = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const arCount = (n, one, two, few, many) => {
  const num = arabicNumber(n);
  if(n === 1) return `${num} ${one}`;
  if(n === 2) return two;
  if(n >= 3 && n <= 10) return `${num} ${few}`;
  return `${num} ${many}`;
};
const wordCount = n => arCount(n, 'كلمة', 'كلمتان', 'كلمات', 'كلمة');
const phraseCount = n => arCount(n, 'تعبير', 'تعبيران', 'تعبيرات', 'تعبيراً');
const catCount = n => arCount(n, 'مجال', 'مجالان', 'مجالات', 'مجالاً');

const FORMULA_TRANSLATIONS = {
  'Subject + V1 / V1+s':'الفاعل + الفعل في صورته الأساسية؛ ونضيف s للفعل مع he / she / it في المضارع البسيط.',
  'Subject + am/is/are + V-ing':'الفاعل + am أو is أو are حسب الفاعل + الفعل مضافاً إليه ing؛ للتعبير عن حدث مستمر.',
  'Subject + have/has + V3':'الفاعل + have أو has حسب الفاعل + التصريف الثالث للفعل.',
  'Subject + have/has been + V-ing':'الفاعل + have أو has + been + الفعل مضافاً إليه ing؛ لفعل بدأ سابقاً وما زال مستمراً.',
  'Subject + V2 (ed / irregular)':'الفاعل + التصريف الثاني للفعل: نضيف ed للفعل المنتظم أو نستخدم شكله الشاذ.',
  'Subject + was/were + V-ing':'الفاعل + was أو were حسب الفاعل + الفعل مضافاً إليه ing؛ لحدث كان مستمراً في الماضي.',
  'Subject + had + V3':'الفاعل + had + التصريف الثالث؛ لحدث وقع قبل حدث ماضٍ آخر.',
  'Subject + had been + V-ing':'الفاعل + had been + الفعل مضافاً إليه ing؛ لفعل استمر قبل نقطة ماضية.',
  'Subject + will + V(base)':'الفاعل + will + الفعل في المصدر دون to؛ للتعبير عن المستقبل.',
  'Subject + am/is/are + going to + V(base)':'الفاعل + am أو is أو are + going to + الفعل في المصدر؛ لنية أو خطة مستقبلية.',
  'Subject + will be + V-ing':'الفاعل + will be + الفعل مضافاً إليه ing؛ لحدث سيكون جارياً في وقت مستقبلي.',
  'Subject + will have + V3':'الفاعل + will have + التصريف الثالث؛ لحدث سيكتمل قبل وقت مستقبلي.',
  'object + be + V3 (+ by agent)':'المفعول به + تصريف be المناسب + التصريف الثالث؛ ويمكن إضافة الفاعل بعد by.',
  'If + present, present':'إذا جاء فعل الشرط في المضارع، يأتي جواب الشرط في المضارع أيضاً؛ للحقائق العامة.',
  'If + present, will + V':'إذا جاء فعل الشرط في المضارع، نستخدم will مع المصدر في جواب الشرط؛ لاحتمال مستقبلي.',
  'If + past simple, would + V':'إذا جاء فعل الشرط في الماضي البسيط، نستخدم would مع المصدر في جواب الشرط؛ لافتراض غير واقعي.',
  'If + had + V3, would have + V3':'إذا جاء الشرط بـ had والتصريف الثالث، يأتي الجواب بـ would have والتصريف الثالث؛ لافتراض ماضٍ لم يحدث.',
  'Subject + Verb + Object + Manner + Place + Time':'ترتيب الجملة: فاعل + فعل + مفعول به + كيفية الفعل + المكان + الزمان.',
  'Aux + Subject + Verb (?) · Wh- + Aux + Subject + Verb':'السؤال: أداة مساعدة + فاعل + فعل؟ أو أداة استفهام + أداة مساعدة + فاعل + فعل.',
  'V + V-ing · V + to + V':'بعض الأفعال يأتي بعدها فعل منتهٍ بـ ing، وأفعال أخرى يأتي بعدها to ثم المصدر.',
  'person · place · thing · idea':'الاسم: كلمة تدل على شخص أو مكان أو شيء أو فكرة.',
  'I · you · he · she · it · we · they':'الضمائر: أنا، أنت، هو، هي، هو/هي لغير العاقل، نحن، هم.',
  'action (run) · state (know) · auxiliary (be, do, have)':'الفعل قد يدل على حركة، أو حالة، أو يعمل فعلاً مساعداً مثل be وdo وhave.',
  'before noun · after be/seem/look':'تأتي الصفة غالباً قبل الاسم، أو بعد أفعال الربط مثل be وseem وlook.',
  'quickly · very · always · here · yesterday':'الظرف يوضح كيفية الفعل أو درجته أو تكراره أو مكانه أو زمنه.',
  'in · on · at · to · with · for · by':'حروف جر شائعة: في، على، عند، إلى، مع، من أجل، بواسطة؛ ويحدد السياق الاختيار.',
  'and · but · because · although · so':'روابط بمعنى: و، لكن، لأن، رغم أن، لذلك.',
  'a/an + countable singular · the + known / unique':'نستخدم a أو an مع اسم مفرد معدود غير محدد، وthe مع المعروف أو الفريد.',
  '+s · +es · irregular (child → children)':'الجمع غالباً بإضافة s أو es، وبعض الأسماء لها جمع شاذ مثل child تصبح children.',
  'much + uncountable · many + countable':'much مع الاسم غير المعدود، وmany مع الاسم المعدود الجمع.',
  "'s for people · of for things":"نستخدم ’s غالباً للملكية مع الأشخاص، وof كثيراً مع الأشياء.",
  'some / any / few / little / a lot of':'محددات كمية: some بعض، any أيّ/بعض في السؤال والنفي، few للقليل المعدود، little للقليل غير المعدود، وa lot of للكثير.',
  'my/your/his · this/that/these/those':'صفات ملكية مثل my وyour وhis، وأسماء إشارة مثل this وthat وthese وthose.',
  'adj + er + than · more + adj + than':'للمقارنة: صفة قصيرة + er + than، أو more قبل الصفة الأطول + than.',
  'the + adj + est · the most + adj':'للتفضيل: the + صفة قصيرة + est، أو the most قبل الصفة الأطول.',
  'opinion + size + age + shape + color + origin + material':'ترتيب الصفات عادةً: رأي، حجم، عمر، شكل، لون، منشأ، ثم مادة.',
  "always > usually > often > sometimes > rarely > never":'ترتيب ظروف التكرار من الأكثر إلى الأقل: دائماً، عادةً، غالباً، أحياناً، نادراً، أبداً.',
  'too + adj · adj + enough · very + adj':'too قبل الصفة للمبالغة، enough بعدها للدلالة على الكفاية، وvery قبلها للتأكيد.',
  'so + adj · such + (a/an) + noun':'so يأتي قبل الصفة، وsuch قبل الاسم أو (a/an + صفة + اسم).',
  'can + V(base) · could for past/polite':'can + مصدر للتعبير عن القدرة أو الإمكان؛ وcould للماضي أو الطلب المهذب.',
  'may / might + V(base)':'may أو might + مصدر للتعبير عن الاحتمال.',
  'must + V · have to + V':'must أو have to + مصدر للتعبير عن الإلزام.',
  'should + V · ought to + V':'should أو ought to + مصدر للنصيحة أو ما ينبغي فعله.',
  'would + V · used to + V':'would + مصدر لعادة ماضية في سياق مناسب، وused to + مصدر لعادة أو حالة سابقة انتهت.',
  'If + past simple, would + V':'ماضٍ بسيط في جملة الشرط، ثم would + المصدر في النتيجة الافتراضية.',
  'He said (that) + back-shifted tense':'في الكلام المنقول قد يرجع زمن الفعل خطوة إلى الماضي بعد said.',
  'at + time · on + day/date · in + month/year/season':'نستخدم at مع الساعة، وon مع اليوم أو التاريخ، وin مع الشهر أو السنة أو الفصل.',
  'in (inside) · on (surface) · at (point)':'in للداخل، وon لسطح، وat لنقطة أو موقع محدد.',
  'to · into · onto · through · across · along':'حروف اتجاه وحركة: إلى، إلى داخل، إلى فوق سطح، عبر الداخل، من جانب لآخر، على امتداد.',
  'verb/adj + fixed preposition':'بعض الأفعال والصفات ترتبط بحرف جر ثابت؛ احفظ التركيب كاملاً.',
  'not after aux · do not + V':'ضع not بعد الفعل المساعد؛ ومع do not استخدم الفعل في المصدر.',
  'positive statement + negative tag (and vice versa)':'جملة مثبتة يتبعها سؤال تأكيدي منفي، أو جملة منفية يتبعها سؤال تأكيدي مثبت.',
  'noun + who/which/that/whose/where':'اسم + أداة وصل مناسبة: who للأشخاص، which للأشياء، that لكليهما غالباً، whose للملكية، where للمكان.',
  'however · therefore · although · besides · in addition':'روابط للانتقال والتباين والنتيجة والإضافة: مع ذلك، لذلك، رغم أن، بالإضافة، علاوة على ذلك.',
  'for + duration · since + point in time':'for مع مدة زمنية، وsince مع نقطة بداية محددة.',
  'Wow! · Oh no! · Great! · Oops!':'أمثلة على التعجب: يا للروعة!، أوه لا!، رائع!، عفواً/أوبس! وتُستخدم للتعبير عن المشاعر.',
  "'s for people · of for things":"نستخدم ’s غالباً لملكية الأشخاص، مثل Sara’s book، وof كثيراً لملكية الأشياء أو العلاقة بينها.",
  '✗ I student → ✓ I am a student':'الخطأ: I student؛ والصحيح: I am a student. نحتاج الفعل be قبل الاسم في هذه الجملة.',
  '✗ He have → ✓ He has':'الخطأ: He have؛ والصحيح: He has. نستخدم has مع he وshe وit في المضارع البسيط.',
  "✗ I don't know nothing → ✓ I don't know anything":"في الإنجليزية القياسية نتجنب النفي المزدوج: نقول I don't know anything، لا I don't know nothing.",
  '✗ depend of → ✓ depend on':'التركيب الصحيح هو depend on، أي يعتمد على؛ وليس depend of.',
  'say something · tell somebody something':'say يتبعه الكلام المنقول غالباً، أما tell فيأتي بعده الشخص الذي نخبره: tell someone something.',
  '✗ He drives careful → ✓ He drives carefully':'الخطأ: He drives careful؛ والصحيح: He drives carefully. نستخدم الظرف carefully لوصف طريقة القيادة.',
  'make a decision · do homework':'نقول make a decision بمعنى يتخذ قراراً، وdo homework بمعنى يؤدي/يعمل الواجب.',
  '✗ informations → ✓ information':'information اسم غير معدود؛ لا نضيف إليه s للجمع، ونقول some information أو a piece of information.',
  '✗ Where you are going? → ✓ Where are you going?':'في السؤال نضع الفعل المساعد قبل الفاعل: Where are you going?'
};
function formulaArabic(formula){
  const exact=FORMULA_TRANSLATIONS[formula]; if(exact) return exact;
  const map=[['V1+s','الفعل الأساسي مع s للغائب المفرد'],['am/is/are','am أو is أو are حسب الفاعل'],['was/were','was أو were حسب الفاعل'],['have/has','have أو has حسب الفاعل'],['V(base)','الفعل في المصدر دون to'],['V-ing','الفعل مضافاً إليه ing'],['V3','التصريف الثالث للفعل'],['V2','التصريف الثاني للفعل'],['Subject','الفاعل'],['Object','المفعول به'],['Aux','الفعل المساعد'],['adj','صفة'],['noun','اسم'],['verb','فعل'],['present','المضارع'],['past simple','الماضي البسيط'],['irregular','شاذ'],['countable','معدود'],['uncountable','غير معدود'],['duration','مدة زمنية'],['point in time','نقطة زمنية'],['by agent','بواسطة الفاعل']];
  let out=String(formula); map.forEach(([a,b])=>{out=out.replace(new RegExp(a.replace(/[.*+?^${}()|[\]\\]/g,'\$&'),'gi'),b);});
  out=out.replace(/\s+\+\s+/g,' ثم ').replace(/\s+\/\s+/g,' أو ').replace(/\s+·\s+/g,'، ').replace(/→/g,' تصبح ').replace(/\bIf\b/g,'إذا').replace(/\bthan\b/gi,'من').replace(/\bfor\b/gi,'لمدة').replace(/\bto\b/gi,'إلى');
  return `المعنى بالعربي: ${out}.`;
}
const ruleCount = n => arCount(n, 'قاعدة', 'قاعدتان', 'قواعد', 'قاعدة');

/* --- الحالة --- */
let saved = new Set(JSON.parse(localStorage.getItem('lughaty-saved') || '[]'));
let savedPhrases = new Set(JSON.parse(localStorage.getItem('lughaty-saved-phrases') || '[]'));
let currentCategory = null;
let phraseCategory = 'all';
let grammarSection = 'all';
let currentFilter = 'all';
let query = '';
let phraseQuery = '';
let visibleCount = 10;
let wordStart = 1;
let visiblePhrases = 10;
let phraseStart = 1;
let expandedCategories = false;
const expandedRules = new Set();
let toastTimer;

/* --- اللهجة (أمريكية / بريطانية) --- */
let accent = localStorage.getItem('lughaty-accent') === 'UK' ? 'UK' : 'US';
const ACCENTS = {
  US: { lang: 'en-US', name: 'أمريكية', short: 'US', flag: '🇺🇸' },
  UK: { lang: 'en-GB', name: 'بريطانية', short: 'UK', flag: '🇬🇧' }
};
const US_VOICES = ['samantha', 'alex', 'google us english', 'microsoft aria', 'microsoft guy', 'microsoft jenny', 'ava', 'allison', 'susan', 'zira', 'david', 'mark'];
const UK_VOICES = ['daniel', 'kate', 'serena', 'google uk english female', 'google uk english male', 'microsoft libby', 'microsoft ryan', 'microsoft sonia', 'arthur', 'oliver', 'hazel'];

function pickVoice(code){
  if(window.LughatySpeech) return LughatySpeech.pickVoice(ACCENTS[code].lang);
  return null;
}

function applyAccentUI(){
  document.documentElement.dataset.accent = accent;
  const btn = $('#accentToggle');
  if(!btn) return;
  const flag = btn.querySelector('[data-accent-flag]');
  if(flag) flag.textContent = ACCENTS[accent].short;
  btn.title = `اللهجة الافتراضية للنطق: ${ACCENTS[accent].name} — اضغط للتبديل`;
  btn.setAttribute('aria-label', `اللهجة الافتراضية للنطق: ${ACCENTS[accent].name}. اضغط للتبديل`);
  document.querySelectorAll('[data-accent-name]').forEach(el => el.textContent = ACCENTS[accent].name);
  document.querySelectorAll('[data-accent-pill]').forEach(el => el.classList.toggle('active', el.dataset.accentPill === accent));
}

function setAccent(next, silent){
  accent = next === 'UK' ? 'UK' : 'US';
  localStorage.setItem('lughaty-accent', accent);
  // مزامنة خيار القائمة الرئيسية مع إعدادات الصوت المحفوظة، من غير أن تغيّره أزرار البطاقات.
  settings.accent = accent;
  saveSettings();
  applyAccentUI();
  if(!silent) notify(`أصبح النطق باللهجة ال${ACCENTS[accent].name} ${ACCENTS[accent].flag}`);
}

/* --- سرعة النطق --- */
const SPEEDS = {
  slow:   { value: .35, name: 'مبطئ',  hint: 'نطق بطيء جداً وواضح — مناسب للمبتدئين والتكرار' },
  normal: { value: .82, name: 'عادي',  hint: 'سرعة طبيعية هادية' },
  fast:   { value: 1.4, name: 'مسرّع', hint: 'نطق سريع — مناسب لمن يريد تدريب الأذن' }
};
let speed = SPEEDS[localStorage.getItem('lughaty-speed')] ? localStorage.getItem('lughaty-speed') : 'normal';

function setSpeed(next, silent){
  if(!SPEEDS[next]) return;
  speed = next;
  localStorage.setItem('lughaty-speed', speed);
  if(typeof settings !== 'undefined'){ settings.speed = speed; saveSettings(); }
  applySpeedUI();
  if(!silent) notify(`سرعة النطق: ${SPEEDS[speed].name}`);
}

function applySpeedUI(){
  document.querySelectorAll('[data-speed]').forEach(b => {
    b.classList.toggle('active', b.dataset.speed === speed);
    b.setAttribute('aria-pressed', String(b.dataset.speed === speed));
  });
}

function speak(text, code, rateOverride){
  if(!('speechSynthesis' in window)){ notify('ميزة النطق غير متاحة في هذا المتصفح'); return; }
  const target = code || accent;
  const base = (rateOverride || SPEEDS[speed].value) * (target === 'UK' ? .97 : 1);
  if(window.LughatySpeech) LughatySpeech.speak(text, ACCENTS[target].lang, base);
  else { const u = new SpeechSynthesisUtterance(text); u.lang = ACCENTS[target].lang; u.rate = Math.min(Math.max(base,.25),2); speechSynthesis.cancel(); speechSynthesis.speak(u); }
}

/* --- شريط السرعة (HTML صغير قابل للإعادة) --- */
function speedRow(cls){
  return `<div class="speed-row ${cls || ''}">
    <span class="speed-label">${icon('turtle')} سرعة النطق</span>
    ${Object.entries(SPEEDS).map(([k, v]) => `
      <button class="speed-btn ${speed === k ? 'active' : ''}" data-speed="${k}" aria-pressed="${speed === k}" title="${v.hint}">
        ${k === 'slow' ? icon('turtle') : k === 'fast' ? icon('rabbit') : icon('speaker')} ${v.name}
      </button>`).join('')}
  </div>`;
}

if('speechSynthesis' in window && window.LughatySpeech){ LughatySpeech.getVoices(); }

/* --- إحصاءات --- */
function updateStats(){
  const ws = $('#wordStat'); if(ws) ws.textContent = '+' + arabicNumber(allWords.length);
  const cs = $('#categoryStat'); if(cs) cs.textContent = arabicNumber(categories.length);
  const ps = $('#phraseStat'); if(ps) ps.textContent = arabicNumber(allPhrases.length);
  const gs = $('#grammarStat');
  if(gs) gs.textContent = arabicNumber(allRules.length);
  const fc = $('#favCount'); if(fc) fc.textContent = arabicNumber(saved.size);
  const pst = $('#phraseStat'); if(pst) pst.textContent = arabicNumber(allPhrases.length);
}

/* ===============================
   المجالات
   =============================== */
function renderCategories(){
  if(!$('#categoryGrid')){ renderCatPicker(); return; }
  const shown = expandedCategories ? categories : categories.slice(0, 8);
  $('#categoryGrid').innerHTML = shown.map(c => `
    <button class="category-card" data-category="${c.id}" aria-label="استكشف ${c.ar}">
      <img src="${img(c.image, 500)}" alt="صورة توضيحية لمجال ${c.ar}" loading="lazy">
      <span class="category-top">${catIcon(c.id)}</span>
      <span class="category-bottom">
        <span><strong>${c.ar}</strong><small>${c.en} · ${wordCount(c.wordList.length)}</small></span>
        <span class="cat-arrow"><svg class="ic" aria-hidden="true"><use href="#ic-arrow-ul"></use></svg></span>
      </span>
    </button>`).join('');
  renderCatPicker();
}

function renderCategorySelect(){
  const sel = $('#wordCategorySelect');
  if(!sel){ if(typeof renderWordCatDD === 'function') renderWordCatDD(); return; }
  sel.innerHTML = `<option value="all">كل المجالات (${arabicNumber(categories.length)})</option>` +
    categories.map(c => `<option value="${c.id}">${c.ar} · ${arabicNumber(c.wordList.length)} كلمة</option>`).join('');
  sel.value = currentCategory ? currentCategory.id : 'all';
  if(typeof renderWordCatDD === 'function') renderWordCatDD();
}


/* --- منتقي المجالات: بحث + اختيار + شبكة كاملة --- */
let cpQuery = '';

function catPickerItems(){
  const q = cpQuery.trim();
  if(!q) return categories;
  const m = makeMatcher(q);
  return categories.filter(c => m(c.ar, c.en) || String(c.wordList.length) === q);
}

function renderCatPicker(){
  const list = $('#cpList');
  if(!list) return;
  const items = catPickerItems();
  const activeId = currentCategory ? currentCategory.id : 'all';
  const row = (id, name, en, count, ico) => `
    <button class="cp-item ${activeId === id ? 'active' : ''}" data-cp-pick="${id}" role="option" aria-selected="${activeId === id}">
      <span class="cp-ico">${ico}</span>
      <span class="cp-name">${escapeHtml(name)}<br><span style="font-size:10px;color:#a3b0aa">${escapeHtml(en)}</span></span>
      <span class="cp-num">${arabicNumber(count)}</span>
    </button>`;
  list.innerHTML =
    (cpQuery ? '' : row('all', 'كل المجالات', 'All categories', allWords.length, icon('grid'))
      + `<div class="cp-group-label">المجالات (${arabicNumber(categories.length)})</div>`)
    + items.map(c => row(c.id, c.ar, c.en, c.wordList.length, catIcon(c.id))).join('')
    || `<div class="cp-empty">لا يوجد مجال بهذا الاسم — جرّب كلمة أخرى.</div>`;

  const total = $('#cpTotal');
  if(total) total.textContent = `${arabicNumber(items.length)} من ${arabicNumber(categories.length)} مجالاً — ${wordCount(allWords.length)}`;
  const val = $('#cpValue'), cnt = $('#cpCount');
  if(val) val.textContent = currentCategory ? currentCategory.ar : 'كل المجالات';
  if(cnt) cnt.textContent = currentCategory ? arabicNumber(currentCategory.wordList.length) : arabicNumber(categories.length);
}

function openCatPicker(open){
  const panel = $('#catPickerPanel'), trigger = $('#catPickerTrigger');
  if(!panel || !trigger) return;
  const next = typeof open === 'boolean' ? open : !panel.classList.contains('open');
  panel.classList.toggle('open', next);
  trigger.setAttribute('aria-expanded', String(next));
  if(next){
    cpQuery = '';
    const input = $('#cpSearchInput');
    if(input){ input.value = ''; setTimeout(() => input.focus(), 30); }
    renderCatPicker();
    const act = panel.querySelector('.cp-item.active');
    if(act) act.scrollIntoView({ block: 'nearest' });
  }
}

function animateCategoryDisplay(){
  const box = $('#categoryDisplay');
  if(!box) return;
  box.classList.remove('collapsed');
  box.classList.toggle('collapsed', !expandedCategories);
}

/* ===============================
   الكلمات
   =============================== */
function matches(w, matcher){
  const m = matcher || makeMatcher(query);
  return (!currentCategory || w.category.id === currentCategory.id)
    && m(w.en, w.ar, w.category.ar, w.category.en, ...extraMeanings(w.en, 'word'))
    && (currentFilter !== 'saved' || saved.has(w.id));
}

function renderWords(){
  if(!$('#wordGrid')){ if(typeof renderWordCatDD==='function') renderWordCatDD(); return; }
  const matcher = makeMatcher(query);
  const items = allWords.filter(w => matches(w, matcher));
  const rg = applyRange(items, 'words', { start: wordStart, step: visibleCount, notSaved: wordStart > 1 || !!query || !!currentCategory || currentFilter !== 'all' });
  const shown = rg.slice;
  if(rg.from !== wordStart) wordStart = rg.from;
  const shownHTML = shown.map((w, k) => `
    <article class="word-card" data-word="${w.id}" tabindex="0" role="button" aria-label="تفاصيل كلمة ${w.en}">
      <div class="word-card-top">
        ${numBadge(rg.from + k)}
        <span class="word-emoji">${w.emoji}</span>
        <button class="icon-btn heart ${saved.has(w.id) ? 'saved' : ''}" data-save="${w.id}" aria-label="${saved.has(w.id) ? 'إزالة من المحفوظات' : 'حفظ الكلمة'}">
          ${icon(saved.has(w.id) ? 'heart-fill' : 'heart')}
        </button>
      </div>
      <strong class="word-en" lang="en">${w.en}</strong>
      <div class="word-card-bottom">
        <span class="word-ar">${w.ar}</span>
        ${meaningExtrasHTML(w.en, 'word')}
        ${alternativesHTML(w.en, 'word')}
        <span class="word-tag">${catIcon(w.category.id)} ${w.category.ar}</span>
      </div>
      <div class="word-card-audio">
        <button class="phrase-audio word-accent-audio" data-speak="${w.id}" data-say-accent="US" aria-label="نطق أمريكي" title="نطق أمريكي">🇺🇸 ${icon('speaker')}</button>
        <button class="phrase-audio word-accent-audio" data-speak="${w.id}" data-say-accent="UK" aria-label="نطق بريطاني" title="نطق بريطاني">🇬🇧 ${icon('speaker')}</button>
        <button class="mini-speak" data-speak="${w.id}" data-speak-text="${escapeHtml(w.en)}" aria-label="نطق عادي باللهجة الافتراضية" title="نطق باللهجة الافتراضية">${icon('speaker')}</button>
        <button class="mini-speak" data-speak="${w.id}" data-speak-text="${escapeHtml(w.en)}" data-speak-rate="slow" aria-label="نطق مبطّئ" title="مبطّئ">${icon('turtle')}</button>
        <button class="mini-speak" data-speak="${w.id}" data-speak-text="${escapeHtml(w.en)}" data-speak-rate="fast" aria-label="نطق مسرّع" title="مسرّع">${icon('rabbit')}</button>
        ${pronBtn({ text:w.en, ar:w.ar, kind:'word', label:'تدريب النطق — كلمة' })}
      </div>
    </article>`).join('');
  const emptyHTML = `
    <div class="empty-state">
      <span class="empty-emoji">${icon('search')}</span>
      <strong>${currentFilter === 'saved' ? 'لا توجد كلمات محفوظة بعد' : 'لم نعثر على كلمات مطابقة'}</strong>
      <p>${currentFilter === 'saved' ? 'اضغط على أيقونة القلب بجانب أي كلمة لإضافتها هنا.' : 'جرّب البحث بكلمة أخرى أو استكشف المجالات.'}</p>
      <button id="resetSearch">استكشف جميع الكلمات</button>
    </div>`;

  $('#wordGrid').innerHTML = shown.length
    ? shownHTML + `
      <div class="list-foot">
        <span class="lf-range">بتشوف من ${arabicNumber(rg.from)} إلى ${arabicNumber(rg.to)} من ${wordCount(rg.total)} كلمة</span>
        ${rg.hasMore
          ? `<button class="lf-more" id="loadMore">عرض المزيد من الكلمات (${arabicNumber(Math.min(visibleCount, rg.total - rg.to))}) ${icon('arrow-down')}</button>`
          : `<span class="lf-done">✓ وصلت لآخر كلمة</span>`}
      </div>`
    : emptyHTML;

  if(typeof observeReveals === 'function') observeReveals();

  const filterEl = $('#activeFilter');
  if(filterEl){
    filterEl.hidden = !currentCategory && !query;
    if(!filterEl.hidden){
      filterEl.innerHTML = `<span>النتائج: ${wordCount(rg.total)}</span>
        ${currentCategory ? `<button data-clear="category">${currentCategory.ar} ${icon('close')}</button>` : ''}
        ${query ? `<button data-clear="query">«${escapeHtml(query)}» ${icon('close')}</button>` : ''}`;
    }
  }
  const wc = $('#wordsCount');
  if(wc) wc.textContent = currentFilter === 'saved'
      ? `المحفوظات: ${wordCount(rg.total)}`
      : `${wordCount(rg.total)} كلمة · بتشوف ${arabicNumber(rg.from)}–${arabicNumber(rg.to)}`;
  const fc = $('#favCount'); if(fc) fc.textContent = arabicNumber(saved.size);
  const pb = document.querySelector('[data-prog="words"]');
  if(pb) pb.outerHTML = progressBarHTML('words', rg.total, 'كلمة');
}



/* ===============================
   التعبيرات
   =============================== */
const QUICK_PHRASE_GROUPS = ['greet', 'work', 'travel', 'food', 'emergency'];

function renderPhraseChips(){
  const sel = $('#phraseSelect');
  if(sel){
    sel.innerHTML = `<option value="all">كل الأبواب (${arabicNumber(allPhraseGroups.length)})</option>` +
      allPhraseGroups.map(g => `<option value="${g.id}">${g.ar} · ${arabicNumber(g.phrases.split('\n').filter(Boolean).length)} تعبيراً</option>`).join('');
    sel.value = phraseCategory;
  }
  if(typeof renderPhraseDD === 'function') renderPhraseDD();
  const quick = $('#phraseQuickChips');
  if(quick){
    quick.innerHTML = QUICK_PHRASE_GROUPS.map(id => {
      const g = allPhraseGroups.find(x => x.id === id);
      return g ? `<button class="chip chip-sm ${phraseCategory === id ? 'active' : ''}" data-phrase-chip="${id}">${phraseIcon(id)} ${g.ar}</button>` : '';
    }).join('');
  }
}

function matchesPhrase(p, matcher){
  const m = matcher || makeMatcher(phraseQuery);
  return (phraseCategory === 'all' || p.category.id === phraseCategory) && m(p.en, p.ar);
}

function renderPhrases(){
  if(!$('#phraseGrid')){ if(typeof renderPhraseDD==='function') renderPhraseDD(); return; }
  const phraseMatcher = makeMatcher(phraseQuery);
  const items = allPhrases.filter(p => matchesPhrase(p, phraseMatcher));
  const rg = applyRange(items, 'phrases', { start: phraseStart, step: visiblePhrases });
  const shown = rg.slice;
  if(rg.from !== phraseStart) phraseStart = rg.from;
  const cards = shown.map((p, k) => `
    <article class="phrase-card" data-phrase="${p.id}" tabindex="0" role="button" aria-label="تفاصيل تعبير ${escapeHtml(p.en)}">
      <div class="phrase-art" aria-hidden="true">
        <span class="pa-emoji">${phraseIcon(p.category.id)}</span>
        <span class="pa-wave">${Array.from({length:7}, (_, i) => `<i style="animation-delay:${(i*0.11).toFixed(2)}s"></i>`).join('')}</span>
      </div>
      <div class="phrase-card-top">
        ${numBadge(rg.from + k)}
        <span class="phrase-tag">${phraseIcon(p.category.id)} ${escapeHtml(p.category.ar)}</span>
        <button class="icon-btn heart ${savedPhrases.has(p.id) ? 'saved' : ''}" data-save-phrase="${p.id}" aria-label="حفظ التعبير">
          ${icon(savedPhrases.has(p.id) ? 'heart-fill' : 'heart')}
        </button>
      </div>
      <p class="phrase-en" lang="en">${escapeHtml(p.en)}</p>
      <p class="phrase-ar">${escapeHtml(p.ar)}</p>
      <div class="phrase-card-bottom">
        <span class="phrase-actions">
          <button class="phrase-audio" data-speak-phrase="${p.id}" data-say-accent="US" aria-label="نطق أمريكي">🇺🇸 ${icon('speaker')}</button>
          <button class="phrase-audio" data-speak-phrase="${p.id}" data-say-accent="UK" aria-label="نطق بريطاني">🇬🇧 ${icon('speaker')}</button>
          <span class="card-speed">
            <button class="normal-speed" data-speak-phrase="${p.id}" data-speak-rate="normal" title="سرعة عادية" aria-label="سرعة عادية">${icon('speaker')}</button>
            <button data-speak-phrase="${p.id}" data-speak-rate="slow" title="مبطّئ" aria-label="مبطّئ">${icon('turtle')}</button>
            <button data-speak-phrase="${p.id}" data-speak-rate="fast" title="مسرّع" aria-label="مسرّع">${icon('rabbit')}</button>
            ${pronBtn({ text:p.en, ar:p.ar, kind:'phrase', label:'تدريب النطق — تعبير' })}
          </span>
        </span>
        <span class="phrase-more">التفاصيل ${icon('arrow-ur')}</span>
      </div>
    </article>`).join('');

  const emptyP = `
    <div class="empty-state">
      <span class="empty-emoji">${icon('translate')}</span>
      <strong>لا توجد تعبيرات مطابقة</strong>
      <p>جرّب اختيار باب آخر أو ابحث بكلمة مختلفة.</p>
      <button id="resetPhrases">اعرض كل التعبيرات</button>
    </div>`;

  $('#phraseGrid').innerHTML = shown.length ? cards + `
    <div class="list-foot">
      <span class="lf-range">بتشوف من ${arabicNumber(rg.from)} إلى ${arabicNumber(rg.to)} من ${phraseCount(rg.total)}</span>
      ${rg.hasMore ? `<button class="lf-more" id="loadMorePhrases">عرض المزيد من التعبيرات (${arabicNumber(Math.min(visiblePhrases, rg.total - rg.to))}) ${icon('arrow-down')}</button>` : `<span class="lf-done">✓ وصلت لآخر تعبير</span>`}
    </div>` : emptyP;

  const groups = new Set(items.map(i => i.category.id)).size;
  const pc = $('#phraseCount'); if(pc) pc.textContent = `${phraseCount(rg.total)} · بتشوف ${arabicNumber(rg.from)}–${arabicNumber(rg.to)}`;
  const pb = document.querySelector('[data-prog="phrases"]');
  if(pb) pb.outerHTML = progressBarHTML('phrases', rg.total, 'تعبير');
}

/* ===============================
   القواعد
   =============================== */
function renderGrammarChips(){
  const box=$('#grammarChips');if(!box)return;
  const total=grammarSections.reduce((n,s)=>n+s.items.length,0),selected=grammarSection==='all'?{ar:'كل أبواب القواعد',items:Array(total)}:(grammarSections.find(s=>s.id===grammarSection)||{ar:'كل أبواب القواعد',items:Array(total)});
  const options=[['all',{id:'all',ar:'كل أبواب القواعد',items:Array(total)}],...grammarSections.map(s=>[s.id,s])];
  const optionHTML=options.map(([id,s])=>`<button type="button" class="dd-item ${grammarSection===id?'active':''}" data-grammar-option="${escapeHtml(id)}" role="option" aria-selected="${grammarSection===id}">
    <span class="dd-ico">${id==='all'?'📚':ruleIcon(id)}</span><span class="dd-text"><strong>${escapeHtml(s.ar)}</strong><small>${id==='all'?'عرض جميع القواعد':'قواعد هذا الباب'}</small></span>
    <span class="dd-num">${arabicNumber(s.items.length)} <em>قاعدة</em></span><span class="dd-check">${grammarSection===id?'✓':''}</span>
  </button>`).join('');
  box.innerHTML=`<div class="grammar-picker dd-wrap" id="grammarPicker">
    <span class="select-label">اختر باب القواعد</span>
    <button type="button" class="dd-trigger grammar-category-trigger" id="grammarSectionTrigger" aria-expanded="false" aria-haspopup="listbox" aria-controls="grammarSectionPanel">
      <span class="dd-trigger-ico">${grammarSection==='all'?'📚':ruleIcon(grammarSection)}</span>
      <span class="dd-trigger-text"><strong id="grammarSectionValue">${escapeHtml(selected.ar)}</strong><small>${arabicNumber(selected.items.length)} قاعدة في ${grammarSection==='all'?'المكتبة':'هذا الباب'}</small></span>
      <span class="dd-trigger-count">${arabicNumber(selected.items.length)}</span><svg class="ic dd-chevron" aria-hidden="true"><use href="#ic-chevron-down"></use></svg>
    </button>
    <div class="dd-panel grammar-picker-panel" id="grammarSectionPanel" hidden>
      <div class="dd-search"><svg class="ic" aria-hidden="true"><use href="#ic-search"></use></svg><input id="grammarSectionSearch" type="search" placeholder="ابحث عن باب بالعربية أو الإنجليزية…" aria-label="ابحث عن باب القواعد" autocomplete="off"></div>
      <div class="dd-list" id="grammarSectionList" role="listbox" aria-label="أبواب القواعد">${optionHTML}</div>
      <div class="dd-foot"><span>${arabicNumber(grammarSections.length)} باباً · ${arabicNumber(total)} قاعدة</span><span>اختر باباً للعرض</span></div>
    </div>
    <select id="grammarSectionSelect" class="grammar-native-select" aria-hidden="true" tabindex="-1" hidden><option value="all" ${grammarSection==='all'?'selected':''}>كل أبواب القواعد</option>${grammarSections.map(s=>`<option value="${escapeHtml(s.id)}" ${grammarSection===s.id?'selected':''}>${escapeHtml(s.ar)}</option>`).join('')}</select>
  </div>`;
  const search=$('#grammarSectionSearch');
  if(search)search.addEventListener('input',()=>{
    const normalize=s=>String(s||'').normalize('NFD').replace(/[\u064B-\u065F\u0670\u0640]/g,'').toLocaleLowerCase(),q=normalize(search.value.trim());let visible=0;
    document.querySelectorAll('#grammarSectionList [data-grammar-option]').forEach(item=>{const id=item.dataset.grammarOption,s=grammarSections.find(x=>x.id===id)||{ar:'كل أبواب القواعد'};const match=!q||normalize(`${s.ar} ${id} ${id==='all'?'grammar rules':''}`).includes(q);item.hidden=!match;if(match)visible++});
    let empty=$('#grammarSectionEmpty');if(!visible&&!empty){empty=document.createElement('div');empty.id='grammarSectionEmpty';empty.className='dd-empty';empty.textContent='لم نعثر على باب بهذا الاسم';$('#grammarSectionList').appendChild(empty)}if(visible&&empty)empty.remove();
  });
}

function ruleNum(secId, idx){
  let n = 0;
  for(const sec of grammarSections){
    for(let i = 0; i < sec.items.length; i++){
      n++;
      if(sec.id === secId && i === idx) return n;
    }
  }
  return n;
}
function renderGrammar(){
  if(!$('#grammarGrid')) return;
  const sections = grammarSection === 'all' ? grammarSections : grammarSections.filter(s => s.id === grammarSection);
  $('#grammarGrid').innerHTML = sections.map(sec => {
    const open = expandedRules.has(sec.id) || grammarSection === sec.id;
    const limit = open ? sec.items.length : 4;
    const shown = sec.items.slice(0, limit);
    return `
    <div class="grammar-block">
      <div class="grammar-block-head">
        <span class="grammar-block-icon">${ruleIcon(sec.id)}</span>
        <div>
          <h3>${sec.ar}</h3>
          <p>${sec.en} · ${ruleCount(sec.items.length)}</p>
        </div>
        <span class="grammar-block-levels">${[...new Set(sec.items.map(i => i.level))].join(' · ')}</span>
      </div>
      <p class="grammar-intro">${sec.intro}</p>
      <div class="rule-list">
        ${shown.map((it, i) => `
          <div class="rule-card" data-rule="${sec.id}-${i}" role="button" tabindex="0">
            ${numBadge(ruleNum(sec.id, i))}
            <span class="rule-level">${it.level}</span>
            <span class="rule-main">
              <strong lang="en" dir="ltr">${it.en}</strong>
              <small lang="ar" dir="rtl">${it.ar}</small>
              <div class="grammar-formula"><code dir="ltr">${escapeHtml(it.formula)}</code><small class="formula-ar" lang="ar" dir="rtl">${escapeHtml(formulaArabic(it.formula))}</small></div>
            </span>
            <span class="rule-arrow">${icon('chevron-down')}</span>
            <span class="rule-tools">
              <button class="rule-hear" data-say="${escapeHtml(it.formula)}" data-say-rate="normal" title="اسمع الصيغة بسرعة عادية" aria-label="اسمع الصيغة">${icon('speaker')}</button>
              ${pronBtn({ text:(it.examples && it.examples[0] ? it.examples[0][0] : it.formula), ar:it.ar, kind:'rule', label:'تدريب النطق — قاعدة' })}
            </span>
          </div>`).join('')}
      </div>
      ${(sec.notes && sec.notes.length) ? `<details class="grammar-notes">
        <summary>${icon('info')} ملاحظات سريعة (${arabicNumber(sec.notes.length)})</summary>
        <ul>${sec.notes.map(n => `<li>${n}</li>`).join('')}</ul>
      </details>` : ''}
      ${sec.items.length > 4 ? `<button class="rule-toggle" data-rules-toggle="${sec.id}">
        ${open ? 'عرض أقل' : `عرض كل ${sec.ar} (${arabicNumber(sec.items.length)})`}
        ${icon(open ? 'chevron-up' : 'chevron-down')}
      </button>` : ''}
    </div>`;
  }).join('');
}

function openGrammar(id){
  const r = allRules.find(x => x.id === id);
  if(!r) return;
  const siblings = r.section.items
    .map((it, i) => ({ ...it, id: r.section.id + '-' + i }))
    .filter(x => x.id !== id).slice(0, 5);
  $('#grammarModalContent').innerHTML = `
    <div class="grammar-modal-body">
      <span class="modal-category">${ruleIcon(r.section.id)} &nbsp; ${r.section.ar} · ${r.section.en}</span>
      <div class="modal-title-row grammar-title-row">
        <h2 class="modal-title" id="grammarTitle" lang="en">${r.en}</h2>
        <div class="modal-title-actions">
          ${pronBtn({ text:(r.examples && r.examples[0] ? r.examples[0][0] : r.formula), ar:r.ar, kind:'rule', label:'تدريب النطق — قاعدة' }, { cls:'big' })}
          <button class="round-action ${savedRules.has(id) ? 'saved' : ''}" data-save-rule="${id}" title="حفظ القاعدة">${icon(savedRules.has(id) ? 'heart-fill' : 'heart')}</button>
          <span class="rule-level big">${r.level}</span>
        </div>
      </div>
      <p class="grammar-ar-title">${r.ar}</p>
      <div class="formula-box" dir="ltr">${escapeHtml(r.formula)}</div><p class="formula-ar formula-ar-modal" lang="ar" dir="rtl">${escapeHtml(formulaArabic(r.formula))}</p>
      <div class="modal-section-title">متى نستخدمها؟</div>
      <p class="grammar-usage">${r.usage}</p>
      <div class="modal-section-title">أمثلة مترجمة</div>
      <div class="grammar-examples">
        ${r.examples.map(([en, ar]) => `<div class="g-example">
          <p class="g-en" lang="en" dir="ltr">${escapeHtml(en)}</p><p class="g-ar" lang="ar" dir="rtl">${escapeHtml(ar)}</p>
          <div class="mic-row-2">
            ${sentenceAudio(en, { label: 'اسمع (عادي أو مبطّئة)' })}
            ${pronBtn({ text:en, ar, kind:'sentence', label:'تدريب النطق — مثال' }, { cls:'wide-btn' })}
          </div>
        </div>`).join('')}
      </div>
      <div class="grammar-tip">${icon('info')}<span><strong>تنبيه:</strong> ${r.tip}</span></div>
      ${(r.section.notes && r.section.notes.length) ? `<div class="modal-section-title">ملاحظات ونصائح إضافية</div>
      <ul class="grammar-notes-list">${r.section.notes.map(n => `<li>${n}</li>`).join('')}</ul>` : ''}
      ${siblings.length ? `<div class="modal-section-title">قواعد من نفس الباب</div>
      <div class="related-list">${siblings.map(s => `<button data-rule="${s.id}" lang="en">${s.en}</button>`).join('')}</div>` : ''}
    </div>`;
  const modal = $('#grammarModal');
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

/* ===============================
   البحث والاقتراحات
   =============================== */
function renderSuggestions(){
  const inp = $('#searchInput'); const el = $('#searchSuggestions');
  if(!inp || !el) return;
  const q = inp.value.trim();
  if(!q){ el.hidden = true; inp.setAttribute('aria-expanded','false'); return; }
  const m = makeMatcher(q.toLowerCase());
  const rank = (a,b) => {
    const qn=normalizeSearch(q);
    const score=x=>{const fields=[x.en,x.ar].map(v=>normalizeSearch(v||''));return fields.some(v=>v===qn)?0:fields.some(v=>v.startsWith(qn))?1:2;};
    return score(a)-score(b);
  };
  const words = allWords.filter(w => m(w.en, w.ar, w.category.ar, ...extraMeanings(w.en, 'word'))).sort(rank).slice(0, 5)
    .map(w => `<button type="button" role="option" aria-label="كلمة: ${escapeHtml(w.en)}، ${escapeHtml(w.ar)}" class="suggestion" data-suggest="${escapeHtml(w.id)}"><span class="suggestion-emoji">${escapeHtml(w.emoji||'✦')}</span><span class="suggestion-copy"><strong lang="en" dir="ltr">${escapeHtml(w.en)}</strong><small lang="ar" dir="rtl">${escapeHtml(w.ar)}</small></span><span class="suggestion-kind">كلمة</span></button>`);
  const phrases = allPhrases.filter(p => m(p.en, p.ar)).sort(rank).slice(0, 2)
    .map(p => `<button type="button" role="option" aria-label="تعبير: ${escapeHtml(p.en)}، ${escapeHtml(p.ar)}" class="suggestion suggestion-phrase" data-suggest-phrase="${escapeHtml(p.id)}"><span class="suggestion-emoji">${icon('translate')}</span><span class="suggestion-copy"><strong lang="en" dir="ltr">${escapeHtml(p.en)}</strong><small lang="ar" dir="rtl">${escapeHtml(p.ar)}</small></span><span class="suggestion-kind">تعبير</span></button>`);
  const rules = allRules.filter(r => m(r.en, r.ar)).sort(rank).slice(0, 2)
    .map(r => `<button type="button" role="option" aria-label="قاعدة: ${escapeHtml(r.en)}، ${escapeHtml(r.ar)}" class="suggestion suggestion-rule" data-suggest-rule="${escapeHtml(r.id)}"><span class="suggestion-emoji">${icon('book')}</span><span class="suggestion-copy"><strong lang="en" dir="ltr">${escapeHtml(r.en)}</strong><small lang="ar" dir="rtl">${escapeHtml(r.ar)}</small></span><span class="suggestion-kind">قاعدة</span></button>`);
  const results=[...words,...phrases,...rules];
  el.innerHTML = results.length ? `<div class="suggestion-heading"><span>أفضل النتائج</span><small>${results.length.toLocaleString('ar')} اقتراحات</small></div>${results.join('')}<button type="button" class="suggestion-more" data-search-more>عرض كل النتائج عن «${escapeHtml(q)}» <span aria-hidden="true">←</span></button>` : `<div class="suggestion-empty"><span>⌕</span><div><strong>لا توجد اقتراحات مطابقة</strong><small>جرّب كلمة أخرى بالعربية أو الإنجليزية.</small></div></div>`;
  el.hidden = false;
  inp.setAttribute('aria-expanded','true');
}

function setSearch(value){
  query = value.trim();
  phraseQuery = query;
  if($('#searchInput')) $('#searchInput').value = value;
  { const _ss=$('#searchSuggestions'); if(_ss) _ss.hidden = true; }
  visibleCount = 10; visiblePhrases = 10; wordStart = 1; phraseStart = 1;
  currentFilter = 'all'; phraseCategory = 'all'; currentCategory = null;
  updateFilterButtons(); renderPhrases(); renderPhraseChips(); renderWords();
  { const wv=$('#words'); if(wv) wv.scrollIntoView({ behavior:'smooth', block:'start' }); }
}

function updateFilterButtons(){
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.filter === currentFilter));
}

/* ===============================
   الحفظ والتنبيهات
   =============================== */
function notify(message){
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function toggleSave(id){
  if(saved.has(id)){ saved.delete(id); notify('أزلنا الكلمة من المحفوظات'); }
  else { saved.add(id); notify('أضفنا الكلمة إلى محفوظاتك'); gameAdd(2); if(saved.size % 10 === 0 && typeof celebrate === 'function') celebrate(); }
  localStorage.setItem('lughaty-saved', JSON.stringify([...saved]));
  renderWords();
  if(typeof renderSaved === 'function') renderSaved();
  const modal = $('#wordModal');
  if(modal && !modal.hidden && modal.dataset.currentWord === id){
    const btn = modal.querySelector('.modal-save');
    btn.classList.toggle('saved', saved.has(id));
    btn.innerHTML = icon(saved.has(id) ? 'heart-fill' : 'heart');
  }
}

function toggleSavePhrase(id){
  if(savedPhrases.has(id)){ savedPhrases.delete(id); notify('أزلنا التعبير من المحفوظات'); }
  else { savedPhrases.add(id); notify('أضفنا التعبير إلى محفوظاتك'); gameAdd(2); }
  localStorage.setItem('lughaty-saved-phrases', JSON.stringify([...savedPhrases]));
  if(typeof renderSaved === 'function') renderSaved();
  renderPhrases();
  const modal = $('#phraseModal');
  if(modal && !modal.hidden && modal.dataset.currentPhrase === id){
    const btn = modal.querySelector('.modal-save');
    btn.classList.toggle('saved', savedPhrases.has(id));
    btn.innerHTML = icon(savedPhrases.has(id) ? 'heart-fill' : 'heart');
  }
}

/* ===============================
   نوافذ التفاصيل
   =============================== */
function accentButtons(text, idAttr){
  return `<div class="accent-pills">
    <button class="accent-pill" ${idAttr} data-speak-accent="US"><span class="pill-flag">🇺🇸</span> نطق أمريكي ${icon('speaker')}</button>
    <button class="accent-pill" ${idAttr} data-speak-accent="UK"><span class="pill-flag">🇬🇧</span> نطق بريطاني ${icon('speaker')}</button>
  </div>`;
}


/* --- أزرار نطق موحّدة لأي جملة (اللهجة × السرعة) --- */
function sentenceAudio(text, opts){
  const o = opts || {};
  const id = o.id || '';
  const key = o.key || '';
  const label = o.label || '';
  return `<div class="sentence-audio">
    <span class="sa-label">${icon('speaker')} ${label || 'اسمع الجملة'}</span>
    <span class="sa-btns">
      <button class="sa-btn sa-normal" data-say="${escapeHtml(text)}" data-say-accent="US" data-say-rate="normal" title="نطق أمريكي — سرعة عادية">
        <span class="sa-flag">🇺🇸</span> ${icon('speaker')}
      </button>
      <button class="sa-btn sa-normal" data-say="${escapeHtml(text)}" data-say-accent="UK" data-say-rate="normal" title="نطق بريطاني — سرعة عادية">
        <span class="sa-flag">🇬🇧</span> ${icon('speaker')}
      </button>
      <span class="sa-divider"></span>
      <button class="sa-btn sa-normal" data-say="${escapeHtml(text)}" data-say-accent="${accent}" data-say-rate="normal" title="سرعة عادية">
        ${icon('speaker')} <span class="sa-word">عادي</span>
      </button>
      <button class="sa-btn sa-slow" data-say="${escapeHtml(text)}" data-say-rate="slow" title="نطق مبطّئ (أمريكي)">
        ${icon('turtle')}
      </button>
      <button class="sa-btn sa-fast" data-say="${escapeHtml(text)}" data-say-rate="fast" title="نطق مسرّع (أمريكي)">
        ${icon('rabbit')}
      </button>
    </span>
  </div>`;
}

function openWord(id){
  const w = allWords.find(x => x.id === id);
  if(!w) return;
  const related = allWords.filter(x => x.category.id === w.category.id && x.id !== id).slice(0, 6);
  $('#modalContent').innerHTML = `
    <div class="modal-cover">
      <img src="${img(w.category.image, 900)}" alt="صورة توضيحية لمجال ${w.category.ar}">
      <span class="modal-cover-emoji">${w.emoji}</span>
    </div>
    <div class="modal-body">
      <span class="modal-category">${catIcon(w.category.id)} &nbsp; ${w.category.ar} · ${w.category.en}</span>
      <div class="modal-title-row">
        <div class="modal-title-main">
          <h2 class="modal-title" id="modalWord" lang="en">${w.en}</h2>
        </div>
        <div class="modal-title-actions">
          <button class="round-action" data-speak="${w.id}" title="استمع للنطق" aria-label="استمع للنطق">${icon('speaker')}</button>
          ${pronBtn({ text:w.en, ar:w.ar, kind:'word', label:'تدريب النطق — كلمة' }, { cls:'big' })}
          <button class="round-action modal-save ${saved.has(id) ? 'saved' : ''}" data-save="${id}" title="حفظ الكلمة" aria-label="حفظ الكلمة">${icon(saved.has(id) ? 'heart-fill' : 'heart')}</button>
        </div>
      </div>
      ${accentButtons(w.en, `data-speak="${w.id}"`)}
      ${speedRow('modal-speed')}
      <div class="translation-box"><small>المعنى الأساسي</small><strong>${w.ar}</strong></div>
      ${meaningExtrasHTML(w.en, 'word')}
        ${alternativesHTML(w.en, 'word')}
      <div class="modal-section-title">في جملة مفيدة</div>
      <div class="example-box">
        <p class="example-en" lang="en">${w.example}</p>
        <p class="example-ar">${w.exampleAr}</p>
        ${sentenceAudio(w.example, { label: 'اسمع المثال' })}
        ${pronBtn({ text:w.example, ar:w.exampleAr, kind:'sentence', label:'تدريب النطق — مثال' }, { cls:'wide-btn' })}
      </div>
      <div class="mic-row-2">
        <button class="load-more" data-mic-with="${escapeHtml(w.example)}" style="flex:1">${icon('mic')} نطق المثال</button>
        ${pronBtn({ text:w.example, ar:w.exampleAr, kind:'sentence', label:'تدريب النطق — جملة المثال' }, { cls:'wide-btn' })}
      </div>
      <div class="modal-section-title">كلمات من نفس المجال</div>
      <div class="related-list">${related.map(r => `<button data-open="${r.id}">${r.en} · ${r.ar}</button>`).join('')}</div>
    </div>`;
  const modal = $('#wordModal');
  if(!modal) return;
  modal.dataset.currentWord = id;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  if(settings.autoSpeak && 'speechSynthesis' in window) setTimeout(() => { if(!modal.hidden) speak(w.en); }, 140);
}

function openPhrase(id){
  const p = allPhrases.find(x => x.id === id);
  if(!p) return;
  const related = allPhrases.filter(x => x.category.id === p.category.id && x.id !== id).slice(0, 6);
  $('#phraseModalContent').innerHTML = `
    <div class="phrase-modal-body">
      <span class="modal-category">${phraseIcon(p.category.id)} &nbsp; ${p.category.ar} · ${p.category.en}</span>
      <div class="modal-title-row">
        <h2 class="modal-title phrase-title" id="phraseTitle" lang="en">${escapeHtml(p.en)}</h2>
        <div class="modal-title-actions">
          <button class="round-action" data-speak-phrase="${p.id}" title="استمع للنطق" aria-label="استمع للنطق">${icon('speaker')}</button>
          <button class="round-action modal-save ${savedPhrases.has(id) ? 'saved' : ''}" data-save-phrase="${id}" title="حفظ التعبير" aria-label="حفظ التعبير">${icon(savedPhrases.has(id) ? 'heart-fill' : 'heart')}</button>
        </div>
      </div>
      ${accentButtons(p.en, `data-speak-phrase="${p.id}"`)}
      ${speedRow('modal-speed')}
      <div class="translation-box"><small>المعنى بالعربية</small><strong>${escapeHtml(p.ar)}</strong></div>
      ${alternativesHTML(p.en, 'phrase')}
      ${sentenceAudio(p.en, { label: 'اسمع التعبير كاملاً' })}
      <div class="ar-audio-row">
        <span>اسمع المعنى بصوت عربي واضح</span>
        <button class="sa-btn" data-say-lang="ar" data-say-en="${escapeHtml(p.ar)}" title="اسمع المعنى بصوت عربي">${icon('speaker')} نطق عربي</button>
      </div>
      <div class="mic-row-2">
        <button class="load-more" data-mic-with="${escapeHtml(p.en)}" style="flex:1">${icon('mic')} تدريب سريع</button>
        ${pronBtn({ text:p.en, ar:p.ar, kind:'phrase', label:'تدريب النطق — تعبير' }, { cls:'wide-btn' })}
      </div>
      <div class="modal-section-title">تعبيرات من نفس الباب</div>
      <div class="related-list">${related.map(r => `<button data-open-phrase="${r.id}" dir="ltr" lang="en">${escapeHtml(r.en)}</button>`).join('')}</div>
    </div>`;
  const modal = $('#phraseModal');
  if(!modal) return;
  modal.dataset.currentPhrase = id;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  if(settings.autoSpeak && 'speechSynthesis' in window) setTimeout(() => { if(!modal.hidden) speak(p.en); }, 140);
}

function closeModal(id){
  const el = $('#' + id);
  if(el) el.hidden = true;
  document.body.style.overflow = '';
}

/* ===============================
   التحدّي
   =============================== */
let quizWords = [], quizIndex = 0, quizScore = 0, quizSelected = false;

function startQuiz(){
  quizWords = [...allWords].sort(() => Math.random() - .5).slice(0, 5);
  quizIndex = 0; quizScore = 0;
  $('#quizModal').hidden = false;
  document.body.style.overflow = 'hidden';
  renderQuiz();
}

function renderQuiz(){
  const el = $('#quizContent');
  if(quizIndex >= quizWords.length){
    el.innerHTML = `<div class="quiz-result">
      <div class="result-icon">${quizScore >= 4 ? '🏆' : '🌟'}</div>
      <h2 id="quizTitle">أحسنت! أكملت التحدّي</h2>
      <p>أجبت بشكل صحيح عن ${arabicNumber(quizScore)} من ${arabicNumber(quizWords.length)} أسئلة. ${quizScore >= 4 ? 'مستواك رائع!' : 'كل كلمة تتعلّمها خطوة للأمام.'}</p>
      <button class="quiz-next" id="quizAgain">حاول مرة أخرى ${icon('arrow-ul')}</button>
    </div>`;
    return;
  }
  quizSelected = false;
  const w = quizWords[quizIndex];
  const wrong = allWords.filter(x => x.id !== w.id && x.ar !== w.ar).sort(() => Math.random() - .5).slice(0, 3);
  const options = [w, ...wrong].sort(() => Math.random() - .5);
  el.innerHTML = `
    <span class="quiz-kicker">اختبر معلوماتك · السؤال ${arabicNumber(quizIndex + 1)} من ${arabicNumber(quizWords.length)}</span>
    <h2 id="quizTitle">ما معنى هذه الكلمة؟</h2>
    <div class="quiz-progress"><div style="width:${quizIndex / quizWords.length * 100}%"></div></div>
    <div class="quiz-question">ما ترجمة <strong lang="en">${w.en}</strong> ؟
      <button class="skip-speak" data-speak="${w.id}" aria-label="استمع للنطق">${icon('speaker')}</button>
    </div>
    <div class="quiz-options">${options.map(o => `<button data-answer="${o.id}">${o.ar}</button>`).join('')}</div>
    <div id="quizFeedback"></div>`;
}

/* ===============================
   الأحداث
   =============================== */
document.addEventListener('click', e => {
  /* المعاني البديلة داخل البطاقة لا تفتح نافذة الكلمة */
  if(e.target.closest('.sense-more')){ e.stopPropagation(); return; }
  /* اللهجة */
  const pill = e.target.closest('[data-speak-accent]');
  if(pill){
    const code = pill.dataset.speakAccent;
    const target = e.target.closest('[data-speak]') || e.target.closest('[data-speak-phrase]');
    if(target){
      const text = target.dataset.speak
        ? (allWords.find(x => x.id === target.dataset.speak) || {}).en
        : (allPhrases.find(x => x.id === target.dataset.speakPhrase) || {}).en;
      if(text) speak(text, code);
    }
    return;
  }
  if(e.target.closest('#accentToggle')){
    setAccent(accent === 'US' ? 'UK' : 'US');
    return;
  }

  /* مجالات */
  const cat = e.target.closest('[data-category]');
  if(cat){
    const id = cat.dataset.category;
    if(CURRENT_PAGE !== 'words'){
      window.location.href = 'words.html?cat=' + encodeURIComponent(id);
      return;
    }
    currentCategory = categories.find(c => c.id === id);
    query = ''; { const si=$('#searchInput'); if(si) si.value = ''; }
    currentFilter = 'all'; visibleCount = 10; wordStart = 1;
    updateFilterButtons(); renderCategorySelect(); renderWords();
    { const wv=$('#words'); if(wv) wv.scrollIntoView({ behavior:'smooth' }); }
    return;
  }
  const pchip = e.target.closest('[data-phrase-chip]');
  if(pchip){
    phraseCategory = phraseCategory === pchip.dataset.phraseChip ? 'all' : pchip.dataset.phraseChip;
    phraseQuery = ''; const pi = $('#phraseSearchInput'); if(pi) pi.value = '';
    visiblePhrases = 9; phraseStart = 1; renderPhraseChips(); renderPhrases();
    return;
  }
  const rtoggle = e.target.closest('[data-rules-toggle]');
  if(rtoggle){
    const id = rtoggle.dataset.rulesToggle;
    if(expandedRules.has(id)) expandedRules.delete(id); else expandedRules.add(id);
    renderGrammar();
    return;
  }
  const rchip = e.target.closest('[data-rule-chip]');
  if(rchip){
    grammarSection = rchip.dataset.ruleChip;
    renderGrammarChips(); renderGrammar();
    return;
  }

  /* حفظ */
  const save = e.target.closest('[data-save]');
  if(save){ e.stopPropagation(); toggleSave(save.dataset.save); return; }
  const saveP = e.target.closest('[data-save-phrase]');
  if(saveP){ e.stopPropagation(); toggleSavePhrase(saveP.dataset.savePhrase); return; }
  const saveR = e.target.closest('[data-save-rule]');
  if(saveR){ e.stopPropagation(); toggleSaveRule(saveR.dataset.saveRule); return; }

  /* نطق أي جملة (أمثلة/تعبيرات/رموز صوتية) */
  const say = e.target.closest('[data-say]');
  if(say){
    e.stopPropagation();
    const code = say.dataset.sayAccent || accent;
    const rate = say.dataset.sayRate === 'slow' ? SPEEDS.slow.value
               : say.dataset.sayRate === 'fast' ? SPEEDS.fast.value : null;
    speak(say.dataset.say, code, rate);
    return;
  }

  /* سرعة النطق */
  const spd = e.target.closest('[data-speed]');
  if(spd){ e.stopPropagation(); setSpeed(spd.dataset.speed); return; }

  /* نطق كلمة */
  const speakBtn = e.target.closest('[data-speak]');
  if(speakBtn){
    e.stopPropagation();
    const w = allWords.find(x => x.id === speakBtn.dataset.speak);
    if(!w) return;
    const code = speakBtn.dataset.sayAccent || accent;
    const rate = speakBtn.dataset.speakRate === 'slow' ? SPEEDS.slow.value
               : speakBtn.dataset.speakRate === 'fast' ? SPEEDS.fast.value : null;
    speak(w.en, code, rate);
    return;
  }
  /* نطق تعبير */
  const speakP = e.target.closest('[data-speak-phrase]');
  if(speakP){
    e.stopPropagation();
    const p = allPhrases.find(x => x.id === speakP.dataset.speakPhrase);
    if(!p) return;
    const code = speakP.dataset.sayAccent || accent;
    const rate = speakP.dataset.speakRate === 'slow' ? SPEEDS.slow.value
               : speakP.dataset.speakRate === 'fast' ? SPEEDS.fast.value : null;
    speak(p.en, code, rate);
    return;
  }

  /* فتح بطاقات */
  const card = e.target.closest('[data-word]');
  if(card){ openWord(card.dataset.word); return; }
  const phraseCard = e.target.closest('[data-phrase]');
  if(phraseCard){ openPhrase(phraseCard.dataset.phrase); return; }
  const rule = e.target.closest('[data-rule]');
  if(rule){ openGrammar(rule.dataset.rule); return; }
  const open = e.target.closest('[data-open]');
  if(open){ openWord(open.dataset.open); return; }
  const openP = e.target.closest('[data-open-phrase]');
  if(openP){ openPhrase(openP.dataset.openPhrase); return; }

  /* اقتراحات البحث */
  const moreSearch=e.target.closest('[data-search-more]');
  if(moreSearch){const value=$('#searchInput')?.value||'';const box=$('#searchSuggestions');if(box)box.hidden=true;goSearch(value);return;}
  const sug = e.target.closest('[data-suggest]');
  if(sug){ const _ss=$('#searchSuggestions'); if(_ss) _ss.hidden = true; openWord(sug.dataset.suggest); return; }
  const sugP = e.target.closest('[data-suggest-phrase]');
  if(sugP){ const _ss=$('#searchSuggestions'); if(_ss) _ss.hidden = true; openPhrase(sugP.dataset.suggestPhrase); return; }
  const sugR = e.target.closest('[data-suggest-rule]');
  if(sugR){ const _ss=$('#searchSuggestions'); if(_ss) _ss.hidden = true; openGrammar(sugR.dataset.suggestRule); return; }

  /* أزرار عامة */
  const pop = e.target.closest('[data-search]');
  if(pop){ setSearch(pop.dataset.search); return; }
  const close = e.target.closest('[data-close]');
  if(close){ closeModal(close.dataset.close); return; }
  const clear = e.target.closest('[data-clear]');
  if(clear){
    if(clear.dataset.clear === 'category') currentCategory = null;
    else { query = ''; phraseQuery = ''; $('#searchInput').value = ''; renderPhrases(); }
    renderCategorySelect();
    renderWords();
    return;
  }

  /* التحدّي */
  const answer = e.target.closest('[data-answer]');
  if(answer && !quizSelected){
    quizSelected = true;
    const right = quizWords[quizIndex].id;
    if(answer.dataset.answer === right) quizScore++;
    document.querySelectorAll('[data-answer]').forEach(b => {
      b.disabled = true;
      if(b.dataset.answer === right) b.classList.add('correct');
      else if(b === answer) b.classList.add('wrong');
    });
    $('#quizFeedback').innerHTML = `<button class="quiz-next" id="nextQuestion">${quizIndex === quizWords.length - 1 ? 'شاهد نتيجتك' : 'السؤال التالي'} ${icon('arrow-left')}</button>`;
    return;
  }

  if(e.target.id === 'nextQuestion'){ quizIndex++; renderQuiz(); }
  if(e.target.id === 'quizAgain') startQuiz();

  if(e.target.id === 'resetSearch' || e.target.id === 'resetPhrases'){
    currentCategory = null; query = ''; phraseQuery = ''; phraseCategory = 'all';
    { const si=$('#searchInput'); if(si) si.value=''; } currentFilter = 'all';
    updateFilterButtons(); renderCategorySelect(); renderPhraseChips(); renderWords(); renderPhrases();
  }

  if(e.target.id === 'searchButton'){ const si=$('#searchInput'); if(si) setSearch(si.value); }
  if(e.target.id === 'phraseSearchButton'){ const pi=$('#phraseSearchInput'); if(pi){ phraseQuery = pi.value; visiblePhrases = 9; phraseStart = 1; renderPhrases(); } }

  /* منتقي المجالات */
  if(e.target.closest('#catPickerTrigger')){ openCatPicker(); return; }
  if(e.target.closest('#cpShowGrid')){
    expandedCategories = !expandedCategories;
    renderCategories(); animateCategoryDisplay();
    openCatPicker(false);
    $('#categories').scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  const cpPick = e.target.closest('[data-cp-pick]');
  if(cpPick){
    const id = cpPick.dataset.cpPick;
    currentCategory = id === 'all' ? null : categories.find(c => c.id === id);
    currentFilter = 'all'; currentFilter = 'all';
    query = ''; phraseQuery = ''; visibleCount = 10; wordStart = 1;
    const si = $('#searchInput'); if(si) si.value = '';
    updateFilterButtons(); renderCategorySelect(); renderCatPicker(); renderWords();
    openCatPicker(false);
    { const wv=$('#words'); if(wv) wv.scrollIntoView({ behavior:'smooth', block:'start' }); }
    return;
  }
  if(!e.target.closest('#catPicker')) openCatPicker(false);
  if(e.target.id === 'loadMore'){ visibleCount += 12; renderWords(); }
  if(e.target.id === 'loadMorePhrases'){ visiblePhrases += 9; renderPhrases(); }

  if(e.target.id === 'headerFav'){
    window.location.href = 'saved.html';
    return;
  }
  if(e.target.id === 'startQuiz'){ const q=document.getElementById('quizModal'); if(q) startQuiz(); }
  if(e.target.id === 'randomWord') openWord(allWords[Math.floor(Math.random() * allWords.length)].id);
  if(e.target.id === 'randomPhrase') openPhrase(allPhrases[Math.floor(Math.random() * allPhrases.length)].id);
  if(e.target.id === 'randomRule') openGrammar(allRules[Math.floor(Math.random() * allRules.length)].id);

  const filter = e.target.closest('[data-filter]');
  if(filter){ currentFilter = filter.dataset.filter; visibleCount = 10; wordStart = 1; updateFilterButtons(); renderWords(); }

  if(e.target.classList.contains('modal-backdrop')) closeModal(e.target.id);
  if(e.target.closest('#menuButton')) $('.main-nav').classList.toggle('open');
  if(e.target.closest('.nav-link')){
    $('.main-nav').classList.remove('open');
    document.querySelectorAll('.nav-link').forEach(x => x.classList.toggle('active', x === e.target.closest('.nav-link')));
  }
});

document.addEventListener('click',e=>{
  const trigger=e.target.closest('#grammarSectionTrigger');
  if(trigger){const panel=$('#grammarSectionPanel'),open=panel.hidden;panel.hidden=!open;panel.classList.toggle('show',open);trigger.setAttribute('aria-expanded',String(open));if(open)setTimeout(()=>$('#grammarSectionSearch')?.focus(),40);return;}
  const option=e.target.closest('[data-grammar-option]');
  if(option){grammarSection=option.dataset.grammarOption;renderGrammarChips();renderGrammar();return;}
  if(!e.target.closest('#grammarPicker')){const panel=$('#grammarSectionPanel'),button=$('#grammarSectionTrigger');if(panel&&!panel.hidden){panel.hidden=true;panel.classList.remove('show');button?.setAttribute('aria-expanded','false')}}
});
document.addEventListener('keydown',e=>{
  const panel=$('#grammarSectionPanel'),trigger=$('#grammarSectionTrigger');if(!panel||!trigger)return;
  if(e.key==='Escape'&&!panel.hidden){panel.hidden=true;panel.classList.remove('show');trigger.setAttribute('aria-expanded','false');trigger.focus();e.preventDefault();return;}
  if(e.target===trigger&&e.key==='ArrowDown'){if(panel.hidden){panel.hidden=false;panel.classList.add('show');trigger.setAttribute('aria-expanded','true')}panel.querySelector('[data-grammar-option]:not([hidden])')?.focus();e.preventDefault();return;}
  if(e.target.matches('#grammarSectionList [data-grammar-option]')&&['ArrowDown','ArrowUp','Home','End'].includes(e.key)){const items=[...panel.querySelectorAll('[data-grammar-option]:not([hidden])')];let i=items.indexOf(e.target);i=e.key==='Home'?0:e.key==='End'?items.length-1:(i+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;items[i]?.focus();e.preventDefault();}
});

const phraseSelect = $('#phraseSelect');
if(phraseSelect){
  phraseSelect.addEventListener('change', e => {
    phraseCategory = e.target.value;
    phraseQuery = ''; const pi = $('#phraseSearchInput'); if(pi) pi.value = '';
    visiblePhrases = 9;
    renderPhraseChips(); renderPhrases();
  });
}

const catSelect = $('#wordCategorySelect');
if(catSelect){
  catSelect.addEventListener('change', e => {
    currentCategory = e.target.value === 'all' ? null : categories.find(c => c.id === e.target.value);
    currentFilter = 'all'; visibleCount = 12;
    updateFilterButtons(); renderCategorySelect(); renderWords();
  });
}

const cpInput = $('#cpSearchInput');
if(cpInput){
  cpInput.addEventListener('input', e => { cpQuery = e.target.value; renderCatPicker(); });
  cpInput.addEventListener('keydown', e => {
    if(e.key === 'Enter'){
      e.preventDefault();
      const first = $('#cpList .cp-item');
      if(first) first.click();
    }
    if(e.key === 'Escape'){ e.preventDefault(); openCatPicker(false); }
  });
}

const _searchInput = $('#searchInput');
if(_searchInput){
  _searchInput.addEventListener('input', renderSuggestions);
  _searchInput.setAttribute('aria-controls','searchSuggestions');
  _searchInput.setAttribute('aria-expanded','false');
  _searchInput.addEventListener('keydown', e => {
    const box=$('#searchSuggestions');
    if(e.key === 'ArrowDown' && box && !box.hidden){e.preventDefault();const first=box.querySelector('[role="option"]');if(first)first.focus();return;}
    if(e.key === 'Enter'){ e.preventDefault(); if(CURRENT_PAGE === 'words') setSearch(e.target.value); else goSearch(e.target.value); }
  });
  $('#searchSuggestions')?.addEventListener('keydown',e=>{
    const options=[...e.currentTarget.querySelectorAll('[role="option"]')],i=options.indexOf(document.activeElement);
    if(e.key==='ArrowDown'){e.preventDefault();options[Math.min(i+1,options.length-1)]?.focus();}
    if(e.key==='ArrowUp'){e.preventDefault();if(i<=0)_searchInput.focus();else options[i-1].focus();}
    if(e.key==='Escape'){e.preventDefault();e.currentTarget.hidden=true;_searchInput.setAttribute('aria-expanded','false');_searchInput.focus();}
  });
}
const phraseInput = $('#phraseSearchInput');
if(phraseInput){
  phraseInput.addEventListener('input', e => { phraseQuery = e.target.value; visiblePhrases = 9; phraseStart = 1; renderPhrases(); });
  phraseInput.addEventListener('keydown', e => { if(e.key === 'Enter'){ e.preventDefault(); phraseQuery = e.target.value; visiblePhrases = 9; phraseStart = 1; renderPhrases(); } });
}

document.addEventListener('keydown', e => {
  if(e.key === 'Escape'){
    ['wordModal', 'quizModal', 'phraseModal', 'grammarModal'].forEach(closeModal);
    const ss=$('#searchSuggestions'); if(ss) ss.hidden = true;
    openCatPicker(false);
  }
  if((e.key === 'Enter' || e.key === ' ') && e.target.matches('.floating-word')){
    e.preventDefault(); speak('Discover'); return;
  }
  if((e.key === 'Enter' || e.key === ' ') && e.target.matches('.word-card')){
    e.preventDefault(); openWord(e.target.dataset.word);
  }
  if((e.key === 'Enter' || e.key === ' ') && e.target.matches('.phrase-card')){
    e.preventDefault(); openPhrase(e.target.dataset.phrase);
  }
  if((e.key === 'Enter' || e.key === ' ') && e.target.matches('.rule-card')){
    e.preventDefault(); openGrammar(e.target.dataset.rule);
  }
});

document.addEventListener('click', e => {
  if(!e.target.closest('.hero-search-wrap') && !e.target.closest('.page-search')){ const ss=$('#searchSuggestions'); if(ss) ss.hidden = true; }
});

/* --- التشغيل --- */
applyAccentUI();
applySpeedUI();
updateStats();
renderCategories();
renderCategorySelect();
renderCatPicker();
renderWords();
renderPhraseChips();
renderPhrases();
renderGrammarChips();
renderGrammar();

/* ============================================================================
   المحفوظات المتقدّمة · تدريب النطق بالمايك
   ========================================================================== */

/* ---------- المحفوظات: كلمات + تعبيرات + قواعد مقسّمة حسب المجال ---------- */
let savedView = 'words';
let savedRules = new Set(JSON.parse(localStorage.getItem('lughaty-saved-rules') || '[]'));
try{ localStorage.removeItem('lughaty-saved-stories'); }catch(e){}

function persistSaved(){
  localStorage.setItem('lughaty-saved', JSON.stringify([...saved]));
  localStorage.setItem('lughaty-saved-phrases', JSON.stringify([...savedPhrases]));
  if(typeof renderSaved === 'function') renderSaved();
  localStorage.setItem('lughaty-saved-rules', JSON.stringify([...savedRules]));
}

function toggleSaveRule(id){
  if(savedRules.has(id)) savedRules.delete(id); else savedRules.add(id);
  persistSaved(); renderSaved(); syncSaveButtons();
  notify(savedRules.has(id) ? 'تم حفظ القاعدة' : 'تم حذف القاعدة من المحفوظات');
}

function savedItems(){
  const kind = savedView;
  if(kind === 'words') return [...saved].map(id => allWords.find(w => w.id === id)).filter(Boolean).map(w => ({ kind:'word', id:w.id, en:w.en, ar:w.ar, group:(w.category && w.category.ar) || 'متنوع', data:w }));
  if(kind === 'phrases') return [...savedPhrases].map(id => allPhrases.find(p => p.id === id)).filter(Boolean).map(p => ({ kind:'phrase', id:p.id, en:p.en, ar:p.ar, group:(p.category && p.category.ar) || 'متنوع', data:p }));
  if(kind === 'rules') return [...savedRules].map(id => allRules.find(r => r.id === id)).filter(Boolean).map(r => ({ kind:'rule', id:r.id, en:r.en, ar:r.ar, group:(r.section && r.section.ar) || 'قواعد عامة', data:r }));
  return [];
}

function renderSaved(){
  const grid = document.getElementById('savedGrid');
  if(!grid) return;
  const items = savedItems();
  document.querySelectorAll('[data-saved-view]').forEach(b => {
    const on = b.dataset.savedView === savedView;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', String(on));
  });
  const counts = {
    words: saved.size, phrases: savedPhrases.size, rules: savedRules.size
  };
  document.querySelectorAll('[data-saved-count]').forEach(el => {
    el.textContent = arabicNumber(counts[el.dataset.savedCount] || 0);
  });
  const groups = {};
  items.forEach(it => { const g = it.group || 'متنوع'; (groups[g] = groups[g] || []).push(it); });
  const groupEntries = Object.entries(groups).sort((a, b) => b[1].length - a[1].length);
  const sumEl = document.getElementById('savedSummary');
  if(sumEl){
    const total = saved.size + savedPhrases.size + savedRules.size;
    sumEl.innerHTML = total
      ? `<span class="saved-sum-ico">${icon('heart-fill')}</span> عندك <b>${arabicNumber(total)}</b> عنصر محفوظ في <b>${arabicNumber(Object.keys(groups).length || 0)}</b> مجال — ${arabicNumber(saved.size)} كلمة · ${arabicNumber(savedPhrases.size)} تعبير · ${arabicNumber(savedRules.size)} قاعدة`
      : `<span class="saved-sum-ico">${icon('heart')}</span> مكتبتك لسه فاضية — ابدأ احفظ أي كلمة أو تعبير`;
  }
  const progBox = document.getElementById('savedProgress');
  if(progBox){
    const totalS = saved.size + savedPhrases.size + savedRules.size + savedVerbs().length;
    progBox.dataset.prog = 'saved';
    progBox.innerHTML = progressBarHTML('saved', Math.max(totalS, 1), 'عنصر محفوظ');
  }

  /* قائمة الاستماع بنفس ترتيب الأرقام الظاهرة */
  const orderedSeq = [];
  groupEntries.forEach(([g, list]) => list.forEach(it => orderedSeq.push({ n: orderedSeq.length + 1, en: it.en || '', ar: it.ar || '', kind: it.kind, group: g })));
  window.__savedSeq = () => orderedSeq;
  if(!items.length){
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
      <span class="empty-emoji">${icon('heart')}</span>
      <strong>لا يوجد شيء محفوظ هنا بعد</strong>
      <p>اضغط على أيقونة القلب في أي كلمة أو تعبير أو قاعدة لتظهر في هذه المساحة.</p>
      <button id="savedGoBrowse">استكشف الآن</button>
    </div>`;
    return;
  }
  const kindLabel = { words:'كلمة', phrases:'تعبير', rules:'قاعدة' }[savedView] || 'عنصر';
  let gnum = 0;
  grid.innerHTML = groupEntries.map(([g, list]) => `
    <div class="saved-group" style="grid-column:1/-1">
      <div class="saved-group-head"><strong>${escapeHtml(g)}</strong><span>${arabicNumber(list.length)} ${kindLabel}</span></div>
      <div class="saved-grid-cards">
        ${list.map(it => {
          gnum++;
          return `
          <button class="saved-card" data-open-saved="${it.kind}:${it.id}">
            <span class="item-num saved-num">${arabicNumber(gnum)}</span>
            <span class="sc-kind">${kindLabel}</span>
            <strong dir="ltr">${escapeHtml(it.en)}</strong>
            <small>${escapeHtml(it.ar || '')}</small>
            <span class="saved-actions">
              <span class="saved-mini" data-say="${escapeHtml(it.en)}" data-say-rate="normal" title="اسمع">${icon('speaker')}</span>
              <span class="saved-mini" data-unsave="${it.kind}:${it.id}" title="إزالة">${icon('close')}</span>
            </span>
          </button>`;}).join('')}
      </div>
    </div>`).join('');
}

function openSavedItem(kind, id){
  if(kind === 'word') openWord(id);
  else if(kind === 'phrase') openPhrase(id);
  else if(kind === 'rule') openGrammar(id);
}

function unsaveItem(kind, id){
  if(kind === 'word') saved.delete(id);
  if(kind === 'phrase') savedPhrases.delete(id);
  if(kind === 'rule') savedRules.delete(id);
  persistSaved(); renderSaved(); syncSaveButtons(); renderWords(); renderPhrases();
  updateStats();
}

function syncSaveButtons(){
}

/* ---------- تدريب النطق بالمايك ---------- */
const micState = { target:null, targetAr:'', kind:'word', lang:'en', rec:null, listening:false, heard:'' };

function pickMicSentence(){
  const pool = [];
  allWords.slice(0, 2500).forEach(w => {
    const ex = w.example || '';
    if(ex && ex.length < 62 && ex.split(' ').length <= 9 && !/[A-Z][a-z]+/.test(ex.slice(1)) && !ex.includes(',')){
      pool.push({ en:ex, ar:w.exampleAr, kind:'sentence' });
    }
  });
  allPhrases.forEach(p => { if(p.en.length < 60) pool.push({ en:p.en, ar:p.ar, kind:'phrase' }); });
  const pick = pool[Math.floor(Math.random() * pool.length)];
  micState.target = pick.en; micState.targetAr = pick.ar; micState.kind = pick.kind;
  const el = document.getElementById('micSentence');
  const arEl = document.getElementById('micSentenceAr');
  if(el) el.textContent = pick.en;
  if(arEl) arEl.textContent = pick.ar;
  const heard = document.getElementById('micHeard');
  if(heard) heard.innerHTML = `<span class="placeholder">اضغط المايك واقرأ الجملة بصوت واضح…</span>`;
  setMicScore(0, 'في انتظار صوتك');
}

function setMicScore(pct, verdict, words){
  const ring = document.getElementById('micRingFg');
  const R = 27, C = 2 * Math.PI * R;
  if(ring){
    ring.style.strokeDasharray = String(C);
    ring.style.strokeDashoffset = String(C * (1 - Math.max(0, Math.min(100, pct)) / 100));
  }
  const v = document.getElementById('micVerdict');
  if(v) v.innerHTML = `<strong>${arabicNumber(Math.round(pct))}%</strong>${escapeHtml(verdict || '')}`;
  const heard = document.getElementById('micHeard');
  if(heard){
    heard.innerHTML = words && words.length
      ? words.map(w => `<span class="${w.ok ? 'w-ok' : 'w-bad'}">${escapeHtml(w.w)}</span>`).join(' ')
      : `<span class="placeholder">${escapeHtml(verdict || 'بانتظار نتيجة التعرّف على كلامك…')}</span>`;
  }
}

const MIC_WORD_ALIASES = {
  'im':'i am', 'dont':'do not', 'cant':'cannot', 'its':'it is', 'thats':'that is', "i'm":'i am',
  "can't":'cannot', "don't":'do not', "it's":'it is', "that's":'that is', "you're":'you are',
  "we're":'we are', "they're":'they are', "isn't":'is not', "aren't":'are not', "wasn't":'was not'
};
const normMic = t => String(t || '').toLowerCase()
  .replace(/[’‘`´]/g, "'")
  .replace(/[^\w'\s\u0600-\u06FF]/g, ' ')
  .replace(/'/g, '')
  .replace(/\s+/g, ' ').trim();

function wordsOf(t){
  return normMic(t).split(' ').filter(Boolean).map(w => MIC_WORD_ALIASES[w] ? MIC_WORD_ALIASES[w] : w).join(' ').split(' ').filter(Boolean);
}
function editDistance(a, b){
  const m = a.length, n = b.length;
  if(!m) return n; if(!n) return m;
  let prev = Array.from({length:n+1}, (_, i) => i);
  for(let i = 1; i <= m; i++){
    const cur = [i];
    for(let j = 1; j <= n; j++){
      cur[j] = Math.min(prev[j] + 1, cur[j-1] + 1, prev[j-1] + (a[i-1] === b[j-1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

function scorePronunciation(target, heard){
  const T = wordsOf(target), H = wordsOf(heard);
  if(!H.length) return { pct:0, words:[], verdict:'لم ألتقط كلاماً — اقترب من المايك وأعد المحاولة' };
  const used = new Array(H.length).fill(false);
  const words = T.map(tw => {
    let best = -1, bestSim = -1;
    H.forEach((hw, i) => {
      if(used[i]) return;
      const maxLen = Math.max(tw.length, hw.length);
      const sim = maxLen ? 1 - editDistance(tw, hw) / maxLen : 0;
      if(sim > bestSim){ bestSim = sim; best = i; }
    });
    const ok = bestSim >= 0.72;
    if(best >= 0) used[best] = true;
    return { w: tw, ok, sim: Math.max(0, bestSim) };
  });
  const matched = words.filter(w => w.ok).length;
  const extra = H.filter((_, i) => !used[i]).length;
  const base = matched / Math.max(words.length, 1);
  const pct = Math.max(0, Math.min(100, Math.round(base * 100 - Math.min(extra, 6) * 2)));
  let verdict = 'ابدأ بالكلمات نفسها ثم أضف السرعة تدريجياً';
  if(pct >= 92) verdict = 'نطق ممتاز — كأنك متحدث أصلي!';
  else if(pct >= 78) verdict = 'جيد جداً — انتبه لبعض الأصوات فقط';
  else if(pct >= 55) verdict = 'مقبول — أعِد المحاولة ببطء أكبر';
  else verdict = 'قريب — اسمع النطق العادي أولاً ثم أعد القراءة';
  return { pct, words, verdict };
}

function micSupported(){
  return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
}

function startMic(){
  const btn = document.getElementById('micBtn');
  if(!micSupported()){
    notify('المتصفح لا يدعم التعرّف على الصوت — جرّب Chrome أو Edge');
    return;
  }
  if(micState.listening){ stopMic(); return; }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const rec = new SR();
  rec.lang = micState.lang === 'ar' ? 'ar-SA' : 'en-US';
  rec.interimResults = true;
  rec.continuous = false;
  rec.maxAlternatives = 3;
  micState.rec = rec; micState.listening = true; micState.heard = '';
  if(btn){ btn.classList.add('recording'); btn.setAttribute('aria-pressed','true'); }
  const heardEl = document.getElementById('micHeard');
  if(heardEl) heardEl.innerHTML = `<span class="placeholder">أنا أسمعك… اقرأ الجملة</span>`;
  rec.onresult = ev => {
    let txt = '';
    for(let i = ev.resultIndex; i < ev.results.length; i++) txt += ev.results[i][0].transcript;
    micState.heard = txt.trim();
    const res = scorePronunciation(micState.target, micState.heard);
    setMicScore(res.pct, res.verdict, res.words);
  };
  rec.onerror = e => {
    micState.listening = false;
    if(btn){ btn.classList.remove('recording'); btn.setAttribute('aria-pressed','false'); }
    const map = {
      'not-allowed':'المايك محتاج إذن من المتصفح — اسمح بالوصول ثم أعد المحاولة',
      'no-speech':'لم أسمع شيئاً — اقترب من المايك',
      'audio-capture':'لا يوجد مايك متاح على هذا الجهاز',
      'network':'التعرّف على الصوت يحتاج اتصال إنترنت'
    };
    const message = map[e.error] || 'تعذّر التقاط الصوت، حاول مرة أخرى';
    setMicScore(0, message, []);
    notify(message);
  };
  rec.onend = () => {
    micState.listening = false;
    if(btn){ btn.classList.remove('recording'); btn.setAttribute('aria-pressed','false'); }
    if(micState.heard){
      const res = scorePronunciation(micState.target, micState.heard);
      setMicScore(res.pct, res.verdict, res.words);
      if(res.pct >= 85) notify('أحسنت! ' + res.pct + '% مطابقة');
    }
  };
  try { rec.start(); } catch(err){ notify('بدأ التسجيل بالفعل'); }
}
function stopMic(){
  if(micState.rec){ try{ micState.rec.stop(); }catch(e){} }
  micState.listening = false;
  const btn = document.getElementById('micBtn');
  if(btn){ btn.classList.remove('recording'); btn.setAttribute('aria-pressed','false'); }
}

/* ---------- كلمة اليوم ---------- */
var wotdCurrent = null;
function renderWotd(force){
  const box = document.getElementById('wotdEn');
  if(!box) return; // لوحة كلمة اليوم اتشالت من الصفحة
  const pool = allWords.filter(w => w.example && w.example.length < 60);
  const pick = pool[Math.floor(Math.random() * pool.length)] || allWords[0];
  wotdCurrent = pick;
  document.getElementById('wotdEmoji').textContent = pick.emoji || '✨';
  box.textContent = pick.en;
  document.getElementById('wotdAr').textContent = pick.ar + ' · ' + pick.category.ar;
  document.getElementById('wotdExample').textContent = pick.example || '';
}
document.addEventListener('click', e => {
  const sBtn = e.target.closest('[data-wotd-say]');
  if(sBtn && wotdCurrent){ speak(wotdCurrent.en, sBtn.dataset.wotdSay === 'slow' ? 'slow' : 'normal'); return; }
  if(e.target.closest('[data-wotd-other]')){ renderWotd(true); return; }
  if(e.target.closest('[data-wotd-open]') && wotdCurrent){ openWord(wotdCurrent.id); return; }
});

/* ---------- حركة الظهور ---------- */
var revealObserver = null;
function observeReveals(){
  if(!('IntersectionObserver' in window)){
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
    return;
  }
  if(!revealObserver){
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(en => { if(en.isIntersecting){ en.target.classList.add('in'); revealObserver.unobserve(en.target); } });
    }, { threshold:.12, rootMargin:'0px 0px -40px 0px' });
  }
  document.querySelectorAll('.reveal:not(.in), .stagger:not(.in)').forEach(el => revealObserver.observe(el));
}

function initReadProgress(){
  const bar = document.querySelector('.read-progress span');
  if(!bar) return;
  const onScroll = () => {
    const h = document.documentElement;
    const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
    bar.style.width = (p * 100).toFixed(2) + '%';
  };
  window.addEventListener('scroll', onScroll, { passive:true });
  onScroll();
}

function initSignatureAnimations(){
  document.querySelectorAll('.stagger').forEach(el => observeReveals());
  // حركة خفيفة عند تحويم بطاقات الكلمات لتلوين الشريط العلوي
  const tints = ['#EAF1E7','#FDF1E3','#E9EFF6','#F6EBEA','#EFF3E4','#F3EEF7','#E8F3F1'];
  document.querySelectorAll('.word-card').forEach((c, i) => c.style.setProperty('--card-tint', tints[i % tints.length]));
}

/* ---------- الأحداث ---------- */
document.addEventListener('click', e => {
  const micBtn = e.target.closest('#micBtn');
  if(micBtn){ startMic(); return; }
  if(e.target.closest('#micNew')){ pickMicSentence(); return; }
  const mw = e.target.closest('[data-mic-with]');
  if(mw){
    e.preventDefault(); e.stopPropagation();
    ['wordModal','phraseModal','grammarModal'].forEach(closeModal);
    micState.target = mw.dataset.micWith;
    micState.targetAr = '';
    const el = document.getElementById('micSentence');
    const arEl = document.getElementById('micSentenceAr');
    if(el) el.textContent = micState.target;
    if(arEl) arEl.textContent = 'اقرأها كما تسمعها من النطق العادي ثم قارن النتيجة.';
    const heard = document.getElementById('micHeard');
    if(heard) heard.innerHTML = '<span class="placeholder">اضغط المايك واقرأ الجملة…</span>';
    setMicScore(0, 'في انتظار صوتك');
    document.getElementById('speech').scrollIntoView({ behavior:'smooth', block:'center' });
    return;
  }
  if(e.target.closest('#micListen')){
    speak(micState.target, accent, SPEEDS.normal.value); return;
  }
  if(e.target.closest('#micSlow')){
    speak(micState.target, accent, SPEEDS.slow.value); return;
  }
  const ml = e.target.closest('[data-mic-lang]');
  if(ml){
    micState.lang = ml.dataset.micLang;
    document.querySelectorAll('[data-mic-lang]').forEach(b => b.classList.toggle('active', b === ml));
    notify(micState.lang === 'ar' ? 'التعرّف سيكون على العربية' : 'التعرّف سيكون على الإنجليزية');
    return;
  }

  const sv = e.target.closest('[data-saved-view]');
  if(sv){ savedView = sv.dataset.savedView; renderSaved(); return; }
  const un = e.target.closest('[data-unsave]');
  if(un){ e.stopPropagation(); const [kind, id] = un.dataset.unsave.split(':'); unsaveItem(kind, id); return; }
  const os = e.target.closest('[data-open-saved]');
  if(os){
    if(e.target.closest('[data-say]')) return;
    const [kind, id] = os.dataset.openSaved.split(':');
    openSavedItem(kind, id); return;
  }
  if(e.target.id === 'savedGoBrowse'){ document.getElementById('words').scrollIntoView({ behavior:'smooth' }); return; }


}, true);

/* صوت عربي للجُمل العربية */
document.addEventListener('click', ev => {
  const ar = ev.target.closest('[data-say-lang="ar"]');
  if(ar){
    ev.preventDefault(); ev.stopPropagation();
    if('speechSynthesis' in window){
      speechSynthesis.cancel();
      const txt = ar.dataset.say || ar.dataset.sayEn || '';
      const u = new SpeechSynthesisUtterance(txt);
      u.lang = 'ar-SA'; u.rate = .9;
      speechSynthesis.speak(u);
    }
  }
}, true);

/* التحديث النهائي */
renderSaved(); if(typeof wrRange === 'function'){ try{ wrRange(); }catch(e){} }
renderWotd(); pickMicSentence(); initReadProgress();
initSignatureAnimations(); observeReveals();
window.addEventListener('load', () => { observeReveals(); initSignatureAnimations(); });

/* ============================================================
   القوائم المنسدلة الاحترافية (جولة ١٢)
   ============================================================ */
var DD = { open: null };

function ddRows(items, activeId, opts){
  const { withIcon = true, allRow = null, groupLabel = '' } = opts || {};
  const rowHtml = (it) => `
    <button class="dd-item ${it.id === activeId ? 'active' : ''}" role="option" aria-selected="${it.id === activeId}" data-dd-pick="${it.id}">
      ${withIcon ? `<span class="dd-ico">${it.ico || icon('book')}</span>` : ''}
      <span class="dd-text"><strong>${escapeHtml(it.ar)}</strong><small dir="ltr">${escapeHtml(it.en || '')}</small></span>
      <span class="dd-num">${arabicNumber(it.count)}<em>${escapeHtml(it.unit || 'كلمة')}</em></span>
      ${it.id === activeId ? `<span class="dd-check">${icon('check')}</span>` : ''}
    </button>`;
  return (allRow ? rowHtml(allRow) : '')
    + (groupLabel ? `<div class="dd-group-label">${groupLabel}</div>` : '')
    + items.map(rowHtml).join('');
}

/* --- قائمة المجالات --- */
var wordCatQuery = '';
function wordCatItems(){
  const q = String(wordCatQuery || '').trim();
  const list = !q ? categories : categories.filter(c => makeMatcher(q)(c.ar, c.en));
  return list.map(c => ({ id: c.id, ar: c.ar, en: c.en, count: c.wordList.length, ico: catIcon(c.id) }));
}
function renderWordCatDD(){
  const list = $('#wordCatList');
  if(!list) return;
  const activeId = currentCategory ? currentCategory.id : 'all';
  const items = wordCatItems();
  const allRow = { id:'all', ar:'كل المجالات', en:'All categories', count: allWords.length, ico: icon('grid') };
  list.innerHTML = items.length
    ? ddRows(items, activeId, { allRow: wordCatQuery ? null : allRow, groupLabel: wordCatQuery ? '' : `المجالات (${arabicNumber(categories.length)})` })
    : `<div class="dd-empty">${icon('search')} لا يوجد مجال بهذا الاسم — جرّب كلمة أخرى.</div>`;
  const cur = currentCategory;
  $('#wordCatValue').textContent = cur ? cur.ar : 'كل المجالات';
  $('#wordCatSub').textContent = cur ? cur.en : 'All categories';
  $('#wordCatCount').textContent = arabicNumber(cur ? cur.wordList.length : allWords.length);
  const ico = $('#wordCatIco');
  if(ico) ico.innerHTML = cur ? catIcon(cur.id) : icon('grid');
  $('#wordCatFoot').textContent = `${arabicNumber(categories.length)} مجالاً · ${arabicNumber(allWords.length)} كلمة`;
}

/* --- قائمة أبواب التعبيرات --- */
var phraseDDQuery = '';
function phraseDDItems(){
  const q = String(phraseDDQuery || '').trim();
  const list = !q ? allPhraseGroups : allPhraseGroups.filter(g => makeMatcher(q)(g.ar, g.en || ''));
  return list.map(g => ({ id: g.id, ar: g.ar, en: g.en || '', count: g.phrases.split('\n').filter(Boolean).length, unit:'تعبير', ico: phraseIcon(g.id) }));
}
function renderPhraseDD(){
  const list = $('#phraseList');
  if(!list) return;
  const items = phraseDDItems();
  list.innerHTML = items.length
    ? ddRows(items, phraseCategory, { allRow: phraseDDQuery ? null : { id:'all', ar:'كل الأبواب', en:'All topics', count: allPhrases.length, unit:'تعبير', ico: icon('grid') } })
    : `<div class="dd-empty">${icon('search')} لا يوجد باب بهذا الاسم.</div>`;
  const cur = allPhraseGroups.find(g => g.id === phraseCategory);
  $('#phraseValue').textContent = cur ? cur.ar : 'كل الأبواب';
  $('#phraseSub').textContent = cur ? (cur.en || '') : 'All topics';
  $('#phraseCount2').textContent = arabicNumber(cur ? cur.phrases.split('\n').filter(Boolean).length : allPhrases.length);
  const ico = $('#phraseIco');
  if(ico) ico.innerHTML = cur ? phraseIcon(cur.id) : icon('grid');
}

function setDD(wrapId, on){
  const wrap = document.getElementById(wrapId);
  if(!wrap) return;
  const panel = wrap.querySelector('.dd-panel');
  const trig = wrap.querySelector('.dd-trigger');
  if(on){
    document.querySelectorAll('.dd-panel').forEach(p => { if(p !== panel) p.hidden = true; });
    document.querySelectorAll('.dd-trigger').forEach(t => { if(t !== trig) t.setAttribute('aria-expanded','false'); });
    panel.hidden = false; trig.setAttribute('aria-expanded','true');
    DD.open = wrapId;
    const inp = panel.querySelector('input');
    if(inp){ inp.value = ''; if(wrapId === 'wordCatDD') wordCatQuery = ''; else phraseDDQuery = ''; }
    if(wrapId === 'wordCatDD') renderWordCatDD(); else renderPhraseDD();
    requestAnimationFrame(() => {
      panel.classList.add('show');
      // اقلب اللوحة لأعلى لو مفيش مساحة تحت
      const rect = trig.getBoundingClientRect();
      const ph = panel.offsetHeight;
      const spaceBelow = window.innerHeight - rect.bottom - 16;
      panel.classList.toggle('up', spaceBelow < ph && rect.top > ph);
    });
  } else {
    panel.classList.remove('show'); panel.hidden = true; trig.setAttribute('aria-expanded','false');
    if(DD.open === wrapId) DD.open = null;
  }
}
function closeAllDD(){ document.querySelectorAll('.dd-panel').forEach(p => { p.hidden = true; p.classList.remove('show'); }); document.querySelectorAll('.dd-trigger').forEach(t => t.setAttribute('aria-expanded','false')); DD.open = null; }

document.addEventListener('click', e => {
  const trig = e.target.closest('#wordCatTrigger, #phraseTrigger');
  if(trig){
    e.preventDefault();
    if(trig.id === 'wordCatTrigger') setDD('wordCatDD', DD.open !== 'wordCatDD');
    else setDD('phraseDD', DD.open !== 'phraseDD');
    return;
  }
  const pick = e.target.closest('[data-dd-pick]');
  if(pick){
    e.preventDefault();
    const id = pick.dataset.ddPick;
    const wordWrap = document.getElementById('wordCatDD');
    if(wordWrap && wordWrap.contains(pick)){
      currentCategory = id === 'all' ? null : categories.find(c => c.id === id) || null;
      currentFilter = 'all'; visibleCount = 12;
      updateFilterButtons(); renderCategorySelect(); renderWords(); renderWordCatDD(); setDD('wordCatDD', false);
      notify(currentCategory ? `المجال: ${currentCategory.ar}` : 'عرضنا كل المجالات');
    } else {
      phraseCategory = id; phraseQuery = ''; const pi = $('#phraseSearchInput'); if(pi) pi.value = '';
      visiblePhrases = 9; phraseStart = 1; renderPhraseChips(); renderPhrases(); renderPhraseDD(); setDD('phraseDD', false);
      const g = allPhraseGroups.find(x => x.id === id);
      notify(g ? `الباب: ${g.ar}` : 'عرضنا كل الأبواب');
    }
    return;
  }
  if(e.target.closest('#wordCatGridBtn')){ setDD('wordCatDD', false); openCatPicker(true); return; }
  if(!e.target.closest('.dd-wrap')) closeAllDD();
});
document.addEventListener('input', e => {
  if(e.target.id === 'wordCatSearch'){ wordCatQuery = e.target.value; renderWordCatDD(); }
  if(e.target.id === 'phraseDD_Search'){ phraseDDQuery = e.target.value; renderPhraseDD(); }
});
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && DD.open) closeAllDD();
  if(e.key === 'Enter' && e.target.matches('.dd-search input')){
    e.preventDefault();
    const first = e.target.closest('.dd-panel').querySelector('[data-dd-pick]');
    if(first) first.click();
  }
});
renderWordCatDD(); renderPhraseDD();

/* ============================================================
   مدرّب النطق المنبثق — أيقونة داخل كل كلمة/تعبير/جملة/قصة/قاعدة
   ============================================================ */
const MIC_STORE = 'lughaty-mic-attempts';
const micModalState = { attempts: JSON.parse(localStorage.getItem(MIC_STORE) || '{}'), autoStart: true, rec:null, listening:false, heard:'', target:'', targetAr:'', label:'', kind:'word' };

/* هل الجهاز فيه مايك؟ (بيعطّل الزر لو مفيش) */
let hasMicDevice = null;
async function detectMicDevice(){
  if(hasMicDevice !== null) return hasMicDevice;
  try{
    if(!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices){ hasMicDevice = false; return hasMicDevice; }
    const devices = await navigator.mediaDevices.enumerateDevices();
    hasMicDevice = devices.some(d => d.kind === 'audioinput');
  }catch(e){ hasMicDevice = false; }
  return hasMicDevice;
}
function micDeviceChip(){
  const chip = document.getElementById('micDeviceChip');
  return chip;
}
async function refreshMicDeviceChip(){
  const chip = micDeviceChip();
  if(!chip) return;
  let label = 'المايك جاهز';
  let ok = true;
  try{
    const devices = await navigator.mediaDevices.enumerateDevices();
    const mic = devices.find(d => d.kind === 'audioinput');
    if(!microphoneGranted){ label = 'المايك يحتاج إذن'; ok = false; }
    else if(mic && mic.label) label = mic.label;
    else if(!mic){ label = 'لا يوجد مايك'; ok = false; }
  }catch(e){ label = 'المايك غير متاح'; ok = false; }
  chip.innerHTML = `<span class="mdc-name">${escapeHtml(label)}</span><span class="mdc-dot ${ok ? 'ok' : 'bad'}"></span><span class="mdc-state">${ok ? 'حاضر ومتصل' : 'غير مُتصل'}</span>`;
}

/* إذن المايك: يُطلب مرة واحدة ويُحفظ للأبد (كل مرة تفتح الموقع) */
const MIC_PERM_KEY = 'lughaty-mic-permission';
let microphoneGranted = localStorage.getItem(MIC_PERM_KEY) === 'granted';

async function ensureMicPermission(interactive = true){
  if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){
    return { ok:false, reason:'هذا المتصفح لا يدعم التقاط الصوت' };
  }
  if(microphoneGranted){
    // تحقق سريع (لو المستخدم سحب الإذن من إعدادات المتصفح)
    try{
      if(navigator.permissions && navigator.permissions.query){
        const st = await navigator.permissions.query({ name:'microphone' });
        if(st.state === 'denied'){ microphoneGranted = false; localStorage.removeItem(MIC_PERM_KEY); return { ok:false, reason:'الإذن مرفوض — افتح أيقونة القفل في شريط العنوان واسمح بالمايك' }; }
      }
    }catch(e){}
    return { ok:true };
  }
  if(!interactive) return { ok:false, reason:'منتظر الإذن' };
  try{
    const stream = await navigator.mediaDevices.getUserMedia({ audio:{ echoCancellation:true, noiseSuppression:true, autoGainControl:true } });
    stream.getTracks().forEach(t => t.stop());
    microphoneGranted = true;
    localStorage.setItem(MIC_PERM_KEY, 'granted');
    hasMicDevice = true;
    refreshMicDeviceChip();
    return { ok:true, granted:true };
  }catch(err){
    const name = err && err.name;
    const reason = name === 'NotAllowedError' ? 'الإذن مرفوض — اضغط أيقونة القفل بجانب العنوان واسمح بالمايك مرة واحدة'
      : name === 'NotFoundError' ? 'لا يوجد مايك على هذا الجهاز'
      : name === 'NotReadableError' ? 'المايك مستخدم في تطبيق آخر — اقفله وأعد المحاولة'
      : 'تعذّر الوصول للمايك';
    return { ok:false, reason };
  }
}

/* نافذة المدرّب */
function openMicModal(opts){
  const o = opts || {};
  const modal = document.getElementById('micCoachModal');
  if(!modal) return;
  micModalState.target = o.text || '';
  micModalState.targetAr = o.ar || '';
  micModalState.label = o.label || 'تدريب النطق';
  micModalState.kind = o.kind || 'word';
  micModalState.heard = '';
  micModalState.autoStart = o.autoStart !== false;
  modal.dataset.kind = micModalState.kind;

  document.getElementById('micCoachKicker').textContent = micModalState.label;
  const kindNames = { word:'الكلمة المطلوب نطقها', phrase:'التعبير المطلوب نطقه', sentence:'الجملة المطلوب نطقها', rule:'الصيغة المطلوب نطقها', ar:'النص العربي المطلوب نطقه' };
  const kEl = document.getElementById('micCoachKind');
  if(kEl) kEl.textContent = kindNames[micModalState.kind] || 'النص المطلوب نطقه';
  const wordEl = document.getElementById('micCoachWord');
  wordEl.textContent = micModalState.target;
  const isAr = (o.lang || 'en') === 'ar';
  wordEl.setAttribute('dir', isAr ? 'rtl' : 'ltr');
  document.getElementById('micCoachHeard').setAttribute('dir', isAr ? 'rtl' : 'ltr');
  document.getElementById('micCoachWordAr').textContent = micModalState.targetAr || '';

  document.getElementById('micCoachHeard').innerHTML = '<span class="placeholder">اضغط المايك أو مفتاح المسافة واقرأ بصوت واضح…</span>';
  document.getElementById('micCoachVerdict').innerHTML = '<strong>—</strong>لسه ما سمعتش';
  document.getElementById('micCoachBest').textContent = '';
  const best = micModalState.attempts[micModalState.target];
  if(best){ document.getElementById('micCoachBest').innerHTML = `<span class="star">★</span> أفضل نتيجة: <b>${arabicNumber(Math.round(best))}%</b>`; }
  const ring = document.getElementById('micCoachRing');
  if(ring){ ring.style.strokeDashoffset = String(2 * Math.PI * 27); }
  const lang = document.getElementById('micCoachLang');
  if(lang) lang.textContent = (o.lang || 'en') === 'ar' ? 'عربي' : 'إنجليزي';

  modal.hidden = false;
  document.body.classList.add('modal-open');
  document.body.style.overflow = 'hidden';
  refreshMicDeviceChip();
  setTimeout(() => {
    const btn = document.getElementById('micCoachBtn');
    if(btn) btn.focus({ preventScroll:true });
    if(micModalState.autoStart) startCoach();
  }, 260);
}
function closeMicModal(){
  stopCoach();
  const modal = document.getElementById('micCoachModal');
  if(modal) modal.hidden = true;
  document.body.style.overflow = '';
  document.querySelectorAll('.modal-backdrop:not([hidden])').length || document.body.classList.remove('modal-open');
}

function setCoachScore(pct, verdict, words){
  const ring = document.getElementById('micCoachRing');
  const C = 2 * Math.PI * 27;
  if(ring) ring.style.strokeDashoffset = String(C * (1 - Math.max(0, Math.min(100, pct)) / 100));
  const v = document.getElementById('micCoachVerdict');
  if(v) v.innerHTML = `<strong>${arabicNumber(Math.round(pct))}%</strong>${escapeHtml(verdict || '')}`;
  const heard = document.getElementById('micCoachHeard');
  if(heard && words && words.length){
    heard.innerHTML = words.map(w => `<span class="${w.ok ? 'w-ok' : 'w-bad'}" title="${w.ok ? 'صحيحة' : 'تحتاج تحسين'}">${escapeHtml(w.w)}</span>`).join(' ');
  }
  if(pct > 0){
    const key = micModalState.target;
    const prev = micModalState.attempts[key] || 0;
    if(pct > prev){
      micModalState.attempts[key] = pct;
      localStorage.setItem(MIC_STORE, JSON.stringify(micModalState.attempts));
      const best = document.getElementById('micCoachBest');
      if(best) best.innerHTML = `<span class="star">★</span> أفضل نتيجة: <b>${arabicNumber(Math.round(pct))}%</b>`;
    }
  }
}

async function startCoach(){
  const btn = document.getElementById('micCoachBtn');
  if(micModalState.listening){ stopCoach(); return; }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!SR){
    notify('التعرّف على الصوت يعمل في Chrome أو Edge — جرّب فتح الموقع فيهما');
    return;
  }
  const perm = await ensureMicPermission(true);
  if(!perm.ok){ notify(perm.reason); return; }
  refreshMicDeviceChip();

  const rec = new SR();
  rec.lang = (micModalState.kind === 'ar' ? 'ar-SA' : 'en-US');
  rec.interimResults = true;
  rec.continuous = false;
  rec.maxAlternatives = 3;
  micModalState.rec = rec; micModalState.listening = true; micModalState.heard = '';
  if(btn){ btn.classList.add('recording'); btn.setAttribute('aria-pressed','true'); }
  const heardEl = document.getElementById('micCoachHeard');
  if(heardEl) heardEl.innerHTML = '<span class="placeholder">أنا أسمعك… اقرأ الآن</span>';

  rec.onresult = ev => {
    let txt = '';
    for(let i = ev.resultIndex; i < ev.results.length; i++) txt += ev.results[i][0].transcript;
    micModalState.heard = txt.trim();
    const res = scorePronunciation(micModalState.target, micModalState.heard);
    setCoachScore(res.pct, res.verdict, res.words);
  };
  rec.onerror = e => {
    micModalState.listening = false;
    if(btn){ btn.classList.remove('recording'); btn.setAttribute('aria-pressed','false'); }
    const map = {
      'not-allowed':'الإذن مرفوض — اضغط أيقونة القفل في شريط العنوان واسمح بالمايك',
      'no-speech':'لم أسمع شيئاً — اقترب من المايك واقرأ بصوت أعلى',
      'audio-capture':'لا يوجد مايك متاح',
      'network':'التعرّف على الصوت يحتاج اتصال إنترنت'
    };
    notify(map[e.error] || 'تعذّر التقاط الصوت');
  };
  rec.onend = () => {
    micModalState.listening = false;
    if(btn){ btn.classList.remove('recording'); btn.setAttribute('aria-pressed','false'); }
    if(micModalState.heard){
      const res = scorePronunciation(micModalState.target, micModalState.heard);
      setCoachScore(res.pct, res.verdict, res.words);
    }
  };
  try { rec.start(); } catch(e){ /* بدأ بالفعل */ }
}
function stopCoach(){
  if(micModalState.rec){ try{ micModalState.rec.stop(); }catch(e){} }
  micModalState.listening = false;
  const btn = document.getElementById('micCoachBtn');
  if(btn){ btn.classList.remove('recording'); btn.setAttribute('aria-pressed','false'); }
}

/* أزرار داخل النافذة */
document.addEventListener('click', e => {
  if(e.target.closest('#micCoachBtn')){ startCoach(); return; }
  if(e.target.closest('#micCoachClose')){ closeMicModal(); return; }
  if(e.target.closest('#micCoachNormal')){
    LughatySpeech ? LughatySpeech.speak(micModalState.target, ACCENTS[accent].lang, SPEEDS.normal.value) : speak(micModalState.target, accent, SPEEDS.normal.value); return;
  }
  if(e.target.closest('#micCoachSlow')){
    LughatySpeech ? LughatySpeech.speak(micModalState.target, ACCENTS[accent].lang, SPEEDS.slow.value) : speak(micModalState.target, accent, SPEEDS.slow.value); return;
  }
  if(e.target.closest('#micCoachAuto')){
    micModalState.autoStart = !micModalState.autoStart;
    const cb = document.getElementById('micCoachAuto');
    cb.checked = micModalState.autoStart;
    settings.micAuto = micModalState.autoStart;
    saveSettings();
    localStorage.setItem('lughaty-mic-autostart', micModalState.autoStart ? '1' : '0');
    syncSettingsUI();
    notify(micModalState.autoStart ? 'هنبدأ التسجيل تلقائياً عند فتح النافذة' : 'التسجيل هيتشغّل بالضغط فقط');
    return;
  }
});
/* فتح المدرّب من أي زر/أيقونة في الموقع */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-pronounce]');
  if(!t) return;
  e.preventDefault(); e.stopPropagation();
  const payload = t.dataset.pronounce ? JSON.parse(t.dataset.pronounce) : {};
  openMicModal(payload);
}, true);
/* مفتاح المسافة يشغّل/يوقف التسجيل داخل النافذة */
document.addEventListener('keydown', e => {
  const modal = document.getElementById('micCoachModal');
  if(!modal || modal.hidden) return;
  if(e.key === ' ' && !e.target.matches('input, textarea')){
    e.preventDefault(); startCoach();
  }
  if(e.key === 'Escape'){ closeMicModal(); }
});

/* ============================================================
   الإعدادات + المظهر + الحساب (كل حساب ليه بياناته لوحده)
   ============================================================ */
const SETTINGS_KEY = 'lughaty-settings';
const ACCOUNTS_KEY = 'lughaty-accounts';
const SESSION_KEY  = 'lughaty-session';
const PER_USER_KEYS = ['lughaty-saved','lughaty-saved-phrases','lughaty-saved-rules','lughaty-mic-attempts','lughaty-speed','lughaty-accent','lughaty-settings'];

const DEFAULT_SETTINGS = { dark:false, reduceMotion:false, sounds:true, fontSize:'md', accent:'US', lang:'ar', theme:'teal', density:'cozy', speed:'normal', micAuto:true, autoSpeak:false };
let settings = Object.assign({}, DEFAULT_SETTINGS, JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}'));

function saveSettings(){ localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); }

function applySettings(){
  const html = document.documentElement;
  const sizeScale = { sm:.92, md:1, lg:1.12, xl:1.24 };
  if(!sizeScale[settings.fontSize]) settings.fontSize = DEFAULT_SETTINGS.fontSize;
  if(!['teal','sage','amber','indigo','rose'].includes(settings.theme)) settings.theme = DEFAULT_SETTINGS.theme;
  if(!['ar','en'].includes(settings.lang)) settings.lang = DEFAULT_SETTINGS.lang;
  if(!['cozy','compact'].includes(settings.density)) settings.density = DEFAULT_SETTINGS.density;
  html.dataset.theme = settings.theme;
  html.dataset.fontsize = settings.fontSize;
  html.dataset.density = settings.density;
  html.style.setProperty('--site-scale', String(sizeScale[settings.fontSize]));
  html.classList.toggle('dark-mode', !!settings.dark);
  html.classList.toggle('reduce-motion', !!settings.reduceMotion);
  html.lang = 'ar';
  html.dir = settings.lang === 'en' ? 'ltr' : 'rtl';
  // Keep the header, card controls, and each pronunciation tool in sync with the saved defaults.
  setAccent(settings.accent === 'UK' ? 'UK' : 'US', true);
  setSpeed(SPEEDS[settings.speed] ? settings.speed : 'normal', true);
  if(typeof micModalState !== 'undefined'){
    micModalState.autoStart = settings.micAuto !== false;
    localStorage.setItem('lughaty-mic-autostart', micModalState.autoStart ? '1' : '0');
  }
  syncSettingsUI();
}

function syncSettingsUI(){
  document.querySelectorAll('[data-setting]').forEach(inp => {
    const k = inp.dataset.setting;
    if(!(k in settings)) return;
    if(inp.type === 'checkbox') inp.checked = !!settings[k];
    else inp.value = settings[k];
  });
  document.querySelectorAll('#themeSwatches .sw').forEach(b => b.classList.toggle('active', b.dataset.theme === settings.theme));
}

window.addEventListener('storage', e => {
  if(e.key !== SETTINGS_KEY) return;
  try{ settings = Object.assign({}, DEFAULT_SETTINGS, JSON.parse(e.newValue || '{}')); applySettings(); }
  catch(_){ /* ignore malformed preferences from another tab */ }
});

document.addEventListener('change', e => {
  if(e.target.id === 'grammarSectionSelect'){ grammarSection=e.target.value; renderGrammarChips(); renderGrammar(); return; }
  if(e.target.id === 'verbCategorySelect'){ verbCat=e.target.value; verbStart=1; visibleVerbs=10; renderVerbs(); return; }
  const inp = e.target.closest('[data-setting]');
  if(!inp) return;
  const k = inp.dataset.setting;
  settings[k] = inp.type === 'checkbox' ? inp.checked : inp.value;
  if(k === 'micAuto'){
    micModalState.autoStart = !!settings.micAuto;
    localStorage.setItem('lughaty-mic-autostart', micModalState.autoStart ? '1' : '0');
  }
  if(k === 'dark'){ /* بيظهر في تابين */ }
  saveSettings(); applySettings();
  if(typeof saveAccountSnapshot === 'function') saveAccountSnapshot();
  notify('تم حفظ الإعداد');
});
document.addEventListener('click', e => {
  const sw = e.target.closest('#themeSwatches .sw');
  if(sw){ settings.theme = sw.dataset.theme; saveSettings(); applySettings(); if(typeof saveAccountSnapshot === 'function') saveAccountSnapshot(); return; }
  const tab = e.target.closest('[data-settings-tab]');
  if(tab){
    document.querySelectorAll('[data-settings-tab]').forEach(b => b.classList.toggle('active', b === tab));
    document.querySelectorAll('.settings-pane').forEach(p => p.classList.toggle('active', p.dataset.pane === tab.dataset.settingsTab));
    return;
  }
  if(e.target.closest('#settingsBtn')){
    const m = document.getElementById('settingsModal');
    m.hidden = false; document.body.style.overflow = 'hidden';
    refreshSettingsStatus(); return;
  }
  if(e.target.closest('#enableMicBtn')){
    ensureMicPermission(true).then(r => {
      notify(r.ok ? 'تم! المايك مسموح ومسجّل للمتصفح ده' : r.reason);
      refreshSettingsStatus();
    });
    return;
  }
  if(e.target.closest('#exportBtn')){
    const data = { exportedAt:new Date().toISOString(), settings, saved:[...saved], phrases:[...savedPhrases], rules:[...savedRules], mic:micModalState.attempts };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type:'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'lughaty-backup.json'; a.click();
    URL.revokeObjectURL(a.href);
    notify('نزّلنا نسخة احتياطية بكل بياناتك');
    return;
  }
  if(e.target.closest('#clearMicScores')){
    localStorage.removeItem(MIC_STORE); micModalState.attempts = {};
    notify('مسحنا سجل نتائج النطق'); return;
  }
  if(e.target.closest('#resetAll')){
    if(confirm('متأكد؟ هيتحذف كل المحفوظات والإعدادات من المتصفح ده.')){
      PER_USER_KEYS.forEach(k => localStorage.removeItem(k));
      location.reload();
    }
    return;
  }
  if(e.target.closest('[data-goto]')){
    const target = e.target.closest('[data-goto]').dataset.goto;
    document.getElementById('settingsModal').hidden = true;
    document.body.style.overflow = '';
    const el = document.getElementById(target);
    if(el) el.scrollIntoView({ behavior:'smooth' });
    return;
  }
});

document.addEventListener('change', e => {
  if(e.target.id !== 'importBtn') return;
  const file = e.target.files[0]; if(!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try{
      const d = JSON.parse(reader.result);
      if(d.settings) { settings = Object.assign({}, DEFAULT_SETTINGS, d.settings); saveSettings(); applySettings(); }
      if(Array.isArray(d.saved)) { saved = new Set(d.saved); }
      if(Array.isArray(d.phrases)) { savedPhrases = new Set(d.phrases); }
      if(Array.isArray(d.rules)) { savedRules = new Set(d.rules); }
      persistSaved(); renderSaved(); renderWords(); renderPhrases();
      notify('رجّعنا بياناتك من الملف بنجاح');
    }catch(err){ notify('الملف غير صالح'); }
  };
  reader.readAsText(file);
});

async function refreshSettingsStatus(){
  const el = document.getElementById('settingsMicState');
  if(el){
    let txt = 'غير معروف';
    try{
      if(navigator.permissions && navigator.permissions.query){
        const st = await navigator.permissions.query({ name:'microphone' });
        txt = st.state === 'granted' ? 'مسموح ✓ (مش هيطلب تاني)' : st.state === 'denied' ? 'مرفوض — افتح أيقونة القفل في شريط العنوان' : 'هيطلب الإذن أول مرة فقط';
      }
    }catch(e){ txt = microphoneGranted ? 'مسموح ✓' : 'هيطلب الإذن أول مرة'; }
    el.textContent = txt;
  }
  const dc = document.getElementById('dataSavedCount');
  if(dc) dc.textContent = `${arabicNumber(saved.size)} كلمة · ${arabicNumber(savedPhrases.size)} تعبير · ${arabicNumber(savedRules.size)} قاعدة`;
}

/* ---------------- الحساب ---------------- */
function loadAccounts(){ try{ return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '{}'); }catch(e){ return {}; } }
function saveAccounts(a){ localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(a)); }
function currentUser(){
  const id = localStorage.getItem(SESSION_KEY);
  if(!id || id === 'guest') return null;
  const a = loadAccounts()[id];
  return a ? { id, ...a } : null;
}
function snapshotData(){
  return {
    saved:[...saved], phrases:[...savedPhrases], rules:[...savedRules],
    mic:micModalState.attempts, settings
  };
}
function saveAccountSnapshot(){
  const u = currentUser(); if(!u) return;
  const accs = loadAccounts();
  accs[u.id].data = snapshotData();
  accs[u.id].updatedAt = Date.now();
  saveAccounts(accs);
}
function applyData(d){
  if(!d) return;
  saved = new Set(d.saved || []); savedPhrases = new Set(d.phrases || []);
  savedRules = new Set(d.rules || []);
  micModalState.attempts = d.mic || {};
  if(d.settings){ settings = Object.assign({}, DEFAULT_SETTINGS, d.settings); saveSettings(); }
  persistSaved(); applySettings();
  renderSaved(); renderWords(); renderPhrases(); renderGrammar(); 
  document.getElementById('favCount').textContent = arabicNumber(saved.size);
}
function signIn(provider, name, extra){
  extra = extra || {};
  const id = provider + ':' + (extra.email || name || 'user').trim().toLowerCase().replace(/\s+/g,'-');
  const accs = loadAccounts();
  const wasGuest = !currentUser();
  if(!accs[id]){
    // زائر بيعمل حساب أول مرة → ننقل بياناته الحالية للحساب
    // أما لو داخل بحساب تاني وبيعمل حساب جديد → يبدأ فاضي وبيانات كل حساب مستقلة
    const fresh = { saved:[], phrases:[], rules:[], mic:{}, settings:Object.assign({}, settings) };
    accs[id] = { provider, name: name || 'مستخدم', email: extra.email || '', picture: extra.picture || '', data: wasGuest ? snapshotData() : fresh, createdAt: Date.now() };
    saveAccounts(accs);
    notify(`أهلاً ${name || 'بيك'}! عملنا حسابك — ابدأ احفظ كلماتك وهتتحفظ عليه`);
  }else{
    if(extra.picture || extra.email){ accs[id].picture = extra.picture || accs[id].picture; accs[id].email = extra.email || accs[id].email; saveAccounts(accs); }
    notify(`أهلاً بعودتك يا ${accs[id].name}`);
  }
  localStorage.setItem(SESSION_KEY, id);
  applyData(accs[id].data);
  renderAccount();
}
function signOut(){
  saveAccountSnapshot();
  localStorage.setItem(SESSION_KEY, 'guest');
  renderAccount();
  notify('خرجت من الحساب — بياناتك محفوظة في الحساب');
}

/* ===== تسجيل الدخول: جوجل + زائر فقط ===== */
const LX_GOOGLE_SVG = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"/><path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';
function lxGoogleClientId(){ return (window.LUGHATY_CONFIG && window.LUGHATY_CONFIG.googleClientId || '').trim(); }
function lxLoginMarkup(){
  const real = !!lxGoogleClientId();
  return `<div class="lx-login">
    <div class="lx-login-hero">
      <span class="lx-login-logo"><img src="brand-mark.svg" alt="" width="40" height="40"></span>
      <h3>أهلاً بك في لُغتي</h3>
      <p>سجّل الدخول بحساب جوجل لتبقى محفوظاتك وتقدّمك وإعداداتك معك على أي جهاز.</p>
    </div>
    <ul class="lx-perks">
      <li><b>❤️</b>محفوظاتك في مكان واحد</li>
      <li><b>📈</b>تقدّمك في التعلّم</li>
      <li><b>⚙️</b>إعداداتك على كل جهاز</li>
    </ul>
    ${real
      ? '<div class="lx-gbtn-slot" id="lxGoogleSlot" aria-label="تسجيل الدخول بجوجل"></div>'
      : '<button class="lx-google" type="button" data-provider="Google">'+LX_GOOGLE_SVG+'<span>المتابعة باستخدام جوجل</span></button>'}
    <div class="lx-or"><span>أو</span></div>
    <button class="lx-guest" type="button" data-guest>👤 المتابعة كزائر</button>
    <p class="lx-note">${real ? 'نستخدم حساب جوجل لتعريفك فقط (الاسم والبريد والصورة). لا نصل إلى أي شيء آخر في حسابك.' : 'وضع تجريبي: الحساب يُحفظ على هذا المتصفح فقط. لتفعيل دخول جوجل الحقيقي ضع Client ID في ملف config.js.'}</p>
  </div>`;
}
function lxMountGoogle(){
  const id = lxGoogleClientId(); const slot = document.getElementById('lxGoogleSlot');
  if(!id || !slot) return;
  const init = () => {
    try{
      google.accounts.id.initialize({ client_id:id, callback:(resp)=>{
        try{
          const b64 = resp.credential.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');
          const p = JSON.parse(decodeURIComponent(escape(atob(b64))));
          signIn('Google', p.name || (p.email||'').split('@')[0] || 'مستخدم', { email:p.email, picture:p.picture });
          document.getElementById('accountModal').hidden = true; document.body.style.overflow = '';
        }catch(_){ notify('تعذّر إتمام الدخول بجوجل'); }
      }});
      google.accounts.id.renderButton(slot, { theme:'outline', size:'large', shape:'pill', text:'continue_with', locale:'ar', width:300 });
    }catch(_){ slot.innerHTML = '<p class="lx-note">تعذّر تحميل زر جوجل — تحقق من الاتصال بالإنترنت.</p>'; }
  };
  if(window.google && window.google.accounts) return init();
  const sc = document.createElement('script'); sc.src = 'https://accounts.google.com/gsi/client'; sc.async = true; sc.onload = init;
  sc.onerror = () => { slot.innerHTML = '<p class="lx-note">تعذّر تحميل زر جوجل — تحقق من الاتصال بالإنترنت.</p>'; };
  document.head.appendChild(sc);
}

function renderAccount(){
  const body = document.getElementById('accountBody');
  const u = currentUser();
  const btnName = document.getElementById('accName');
  const avatar = document.getElementById('accAvatar');
  if(u){
    if(btnName) btnName.textContent = u.name;
    if(avatar){ if(u.picture){ avatar.innerHTML = '<img class="lx-avatar-img" referrerpolicy="no-referrer" alt="" src="'+escapeHtml(u.picture)+'">'; } else avatar.textContent = u.provider === 'Google' ? 'G' : '👤'; }
  }else{
    if(btnName) btnName.textContent = 'حسابي';
    if(avatar) avatar.textContent = '👤';
  }
  if(!body) return;

  if(u){
    body.innerHTML = `
      <div class="acc-card">
        <span class="acc-big">${u.picture ? '<img class="lx-avatar-img" referrerpolicy="no-referrer" alt="" src="'+escapeHtml(u.picture)+'">' : (u.provider === 'Google' ? 'G' : '👤')}</span>
        <div><strong>${escapeHtml(u.name)}</strong><small>${escapeHtml(u.email || u.provider)} · بياناتك محفوظة في الحساب ده بس</small></div>
      </div>
      <div class="acc-stats">
        <div><strong>${arabicNumber(saved.size)}</strong><span>كلمة</span></div>
        <div><strong>${arabicNumber(savedPhrases.size)}</strong><span>تعبير</span></div>
        <div><strong>${arabicNumber(savedRules.size)}</strong><span>قاعدة</span></div>
        
      </div>
      <div class="acc-actions">
        <button class="acc-primary" data-sync-now>حفظ بياناتي دلوقتي <svg class="ic" aria-hidden="true"><use href="#ic-check"></use></svg></button>
        <button class="acc-ghost" data-goto="saved">افتح مكتبتي</button>
        <button class="acc-ghost danger" data-signout>تسجيل الخروج</button>
      </div>
      <p class="acc-note">كل حساب بيتحفظ له المحفوظات والإعدادات ونتائج النطق لوحده. لو دخلت من جهاز تاني بنفس الحساب هتلاقي بياناتك.</p>`;
  }else{
    body.innerHTML = lxLoginMarkup();
    lxMountGoogle();
  }
}

document.addEventListener('click', e => {
  if(e.target.closest('#accountBtn')){
    const m = document.getElementById('accountModal');
    m.hidden = false; document.body.style.overflow = 'hidden'; renderAccount(); return;
  }
  const prov = e.target.closest('[data-provider]');
  if(prov){
    // وضع تجريبي محلي (لما مفيش Google Client ID في config.js)
    const email = prompt('اكتب بريد جوجل بتاعك (هيتحفظ على المتصفح ده بس):', '');
    if(email === null) return;
    const clean = (email || '').trim();
    signIn('Google', clean.split('@')[0] || 'مستخدم', { email: clean });
    document.getElementById('accountModal').hidden = true;
    document.body.style.overflow = '';
    return;
  }
  if(e.target.closest('[data-guest]')){
    localStorage.setItem(SESSION_KEY, 'guest');
    document.getElementById('accountModal').hidden = true;
    document.body.style.overflow = '';
    renderAccount();
    notify('كمّل كزائر — محفوظاتك بتتحفظ في المتصفح ده');
    return;
  }
  if(e.target.closest('[data-sync-now]')){ saveAccountSnapshot(); notify('حفظنا كل بياناتك في حسابك'); return; }
  if(e.target.closest('[data-signout]')){ signOut(); document.getElementById('accountModal').hidden = true; document.body.style.overflow=''; return; }
});
document.addEventListener('submit', e => {
  if(e.target.id !== 'accForm') return;
  e.preventDefault();
  const val = document.getElementById('accNameInput').value;
  signIn('حساب', val);
  document.getElementById('accountModal').hidden = true;
  document.body.style.overflow = '';
});

/* حفظ تلقائي لبيانات الحساب عند أي تغيير */
const _origPersist = persistSaved;
persistSaved = function(){ _origPersist(); if(currentUser()) saveAccountSnapshot(); };

/* التهيئة */
micModalState.autoStart = settings.micAuto !== false;
localStorage.setItem('lughaty-mic-autostart', micModalState.autoStart ? '1' : '0');
applySettings(); renderAccount();

/* خانة القائمة السريعة (٣ شرط تحت بعض) */
document.addEventListener('click', e => {
  if(e.target.closest('#quickBtn')){
    const p = document.getElementById('quickPanel');
    const open = p.hidden;
    p.hidden = !open;
    document.getElementById('quickBtn').setAttribute('aria-expanded', String(open));
    return;
  }
  const q = e.target.closest('[data-quick]');
  if(q){
    const p = document.getElementById('quickPanel');
    p.hidden = true; document.getElementById('quickBtn').setAttribute('aria-expanded','false');
    const which = q.dataset.quick;
    if(which === 'account'){
      document.getElementById('accountModal').hidden = false;
      document.body.style.overflow = 'hidden';
      renderAccount();
    } else {
      document.getElementById('settingsModal').hidden = false;
      document.body.style.overflow = 'hidden';
      refreshSettingsStatus();
      const tabName = which === 'look' ? 'look' : 'general';
      document.querySelectorAll('[data-settings-tab]').forEach(b => b.classList.toggle('active', b.dataset.settingsTab === tabName));
      document.querySelectorAll('.settings-pane').forEach(pn => pn.classList.toggle('active', pn.dataset.pane === tabName));
    }
    return;
  }
  if(!e.target.closest('.quick-wrap')){
    const p = document.getElementById('quickPanel');
    if(p && !p.hidden){ p.hidden = true; document.getElementById('quickBtn').setAttribute('aria-expanded','false'); }
  }
});

/* ============================================================
   التنقّل بين الصفحات + الأقسام (اختبار تلقائي للتنقل)
   ============================================================ */
/* شارة النقاط في الهيدر اتشالت بطلب المستخدم — النقاط بتتحسب في الخلفية للإنجازات بس */

function markActiveNav(){
  const page = CURRENT_PAGE;
  document.querySelectorAll('.nav-link').forEach(a => {
    a.classList.toggle('active', a.dataset.nav === page);
  });
}
markActiveNav();

/* فتح نفس القسم من صفحة تانية (مثلاً categories.html#words-url) */
function sectionHref(page, anchor){
  return pageHref(page) + (anchor ? '#' + anchor : ''); 
}

/* قسم فرعي: لو الرابط فيه #categories في صفحتها نفسها نعمل scroll */
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-jump]');
  if(!a) return;
  const target = document.getElementById(a.dataset.jump);
  if(target){ e.preventDefault(); target.scrollIntoView({ behavior:'smooth' }); }
});

/* الإعدادات: زر «افتح مكتبتي» يروح الصفحة */
document.addEventListener('click', e => {
  const g = e.target.closest('[data-goto]');
  if(!g) return;
  const page = g.dataset.goto;
  if(PAGES[page]){
    e.preventDefault();
    window.location.href = pageHref(page);
  }
}, true);

/* البحث من الرئيسية يودّي لصفحة الكلمات */
function goSearch(value){
  const q = (value || '').trim();
  try{ sessionStorage.setItem('lughaty-search', q); }catch(err){}
  window.location.href = 'words.html' + (q ? '?q=' + encodeURIComponent(q) : '');
}

/* استقبال المجال من صفحة المجالات */
(function restoreCategory(){
  if(CURRENT_PAGE !== 'words') return;
  let id = '';
  try{ id = new URLSearchParams(location.search).get('cat') || ''; }catch(e){}
  if(!id) return;
  const c = categories.find(x => x.id === id);
  if(!c) return;
  currentCategory = c; query = '';
  setTimeout(() => {
    updateFilterButtons(); renderCategorySelect(); renderWords();
    const wv = document.getElementById('words'); if(wv) wv.scrollIntoView({ behavior:'smooth' });
  }, 80);
})();

/* استقبال البحث في صفحة الكلمات */
(function restoreSearch(){
  if(CURRENT_PAGE !== 'words') return;
  let q = '';
  try{ q = new URLSearchParams(location.search).get('q') || sessionStorage.getItem('lughaty-search') || ''; }catch(e){}
  if(q){
    const inp = document.getElementById('searchInput');
    if(inp) inp.value = q;
    setTimeout(() => { try{ setSearch(q); document.getElementById('words').scrollIntoView({behavior:'smooth'}); }catch(e){} }, 60);
    try{ sessionStorage.removeItem('lughaty-search'); }catch(e){}
  }
})();

/* ============================================================
   اختبار «اللي حفظته» بالمايك — صفحة مكتبتي
   ============================================================ */
const SQ = { items:[], idx:0, score:0, answered:false, rec:null, listening:false, audio:null, pool:[] };

function sqBuildPool(){
  const pool = [];
  [...saved].forEach(id => {
    const w = allWords.find(x => x.id === id);
    if(w) pool.push({ kind:'word', text:w.en, ar:w.ar, group:(w.category && w.category.ar) || 'كلمات' });
  });
  [...savedPhrases].forEach(id => {
    const p = allPhrases.find(x => x.id === id);
    if(p) pool.push({ kind:'phrase', text:p.en, ar:p.ar, group:(p.category && p.category.ar) || 'تعبيرات' });
  });
  [...savedRules].forEach(id => {
    const r = allRules.find(x => x.id === id);
    if(r){ const ex = (r.examples && r.examples[0]) ? r.examples[0] : [r.formula, r.ar]; pool.push({ kind:'rule', text:ex[0], ar:ex[1], group:(r.section && r.section.ar) || 'قواعد' }); }
  });
  return pool;
}
function sqShuffle(a){ return [...a].sort(() => Math.random() - .5); }

function sqStart(){
  const pool = sqBuildPool();
  if(!pool.length){ document.getElementById('sqEmpty').hidden = false; document.getElementById('sqGame').hidden = true; document.getElementById('sqDone').hidden = true; return; }
  document.getElementById('sqEmpty').hidden = true;
  document.getElementById('sqDone').hidden = true;
  document.getElementById('sqGame').hidden = false;
  const n = Math.min(10, pool.length);
  SQ.items = sqShuffle(pool).slice(0, n);
  SQ.idx = 0; SQ.score = 0; SQ.pool = pool;
  const pEl = document.getElementById('sqPool');
  if(pEl) pEl.textContent = `عندك ${arabicNumber(pool.length)} عنصر محفوظ · الاختبار ${arabicNumber(n)} سؤال`;
  sqRender();
}
function sqRender(){
  SQ.answered = false;
  if(SQ.idx >= SQ.items.length){ return sqFinish(); }
  const it = SQ.items[SQ.idx];
  const kindLabel = { word:'كلمة محفوظة', phrase:'تعبير محفوظ', rule:'قاعدة محفوظة' }[it.kind] || 'محفوظ';
  document.getElementById('sqKind').textContent = kindLabel + ' · ' + it.group;
  document.getElementById('sqPrompt').textContent = it.text;
  document.getElementById('sqAr').textContent = it.ar || '';
  document.getElementById('sqProgressText').textContent = `سؤال ${arabicNumber(SQ.idx+1)} من ${arabicNumber(SQ.items.length)}`;
  document.getElementById('sqProgressBar').style.width = ((SQ.idx) / SQ.items.length * 100).toFixed(1) + '%';
  document.getElementById('sqScore').textContent = `${arabicNumber(SQ.score)} صح`;

  // اختيارات الترجمة من المحفوظات + كلمات عشوائية
  const others = SQ.pool.filter(x => x.ar && x.ar !== it.ar);
  const opts = sqShuffle([it, ...sqShuffle(others).slice(0, 3)]);
  document.getElementById('sqOptions').innerHTML = opts.map(o =>
    `<button class="sq-opt" data-sq-answer="${escapeHtml(o.ar)}">${escapeHtml(o.ar)}</button>`).join('');
  document.getElementById('sqFeedback').innerHTML = '';
  document.getElementById('sqMicState').textContent = 'اضغط المايك واقرأ';
  document.getElementById('sqHeard').textContent = 'المايك هيسمعك ويقارن نطقك بالكلمة';
  document.getElementById('sqMic').classList.remove('listening','good','bad');
}
function sqMark(correct, msg){
  SQ.answered = true;
  const fb = document.getElementById('sqFeedback');
  fb.className = 'sq-feedback ' + (correct ? 'ok' : 'bad');
  fb.innerHTML = correct
    ? `<span class="sq-fb-ico">✓</span> ${msg}`
    : `<span class="sq-fb-ico">✕</span> ${msg}`;
  if(correct) SQ.score++;
  document.getElementById('sqScore').textContent = `${arabicNumber(SQ.score)} صح`;
  document.querySelectorAll('#sqOptions .sq-opt').forEach(b => b.classList.add('done'));
  setTimeout(() => { SQ.idx++; sqRender(); }, 2200);
}
function sqFinish(){
  document.getElementById('sqGame').hidden = true;
  document.getElementById('sqDone').hidden = false;
  const pct = Math.round(SQ.score / Math.max(1, SQ.items.length) * 100);
  document.getElementById('sqDonePct').textContent = arabicNumber(pct) + '٪';
  document.getElementById('sqDoneTitle').textContent = pct >= 80 ? 'ممتاز! 🎉' : pct >= 50 ? 'تمام، كمّل!' : 'خلّينا نجرّب تاني';
  document.getElementById('sqDoneText').textContent = `جاوبت صح على ${arabicNumber(SQ.score)} من ${arabicNumber(SQ.items.length)} سؤال من محفوظاتك.`;
}
async function sqStartMic(){
  const btn = document.getElementById('sqMic');
  const stateEl = document.getElementById('sqMicState');
  const heardEl = document.getElementById('sqHeard');
  if(SQ.answered) return;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!SR){ notify('التعرّف على الصوت يعمل في Chrome أو Edge'); return; }
  const perm = await ensureMicPermission(true);
  if(!perm.ok){ notify(perm.reason); if(stateEl) stateEl.textContent = perm.reason; return; }

  const rec = new SR();
  rec.lang = 'en-US'; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 3;
  SQ.rec = rec; SQ.listening = true;
  btn.classList.add('listening'); btn.setAttribute('aria-pressed','true');
  if(stateEl) stateEl.textContent = 'أنا أسمعك… اقرأ الآن';
  if(heardEl) heardEl.textContent = '…';

  rec.onresult = ev => {
    let txt = '';
    for(let i = ev.resultIndex; i < ev.results.length; i++) txt += ev.results[i][0].transcript;
    const target = SQ.items[SQ.idx] ? SQ.items[SQ.idx].text : '';
    const res = scorePronunciation(target, txt);
    if(heardEl) heardEl.textContent = 'سمعت: «' + txt.trim() + '»';
    if(stateEl) stateEl.textContent = `مطابقة ${arabicNumber(res.pct)}٪`;
    const good = res.pct >= 60;
    btn.classList.remove('listening');
    btn.classList.add(good ? 'good' : 'bad');
    if(good) sqMark(true, 'نطقك صح — برافو! ' + arabicNumber(res.pct) + '٪');
    else sqMark(false, `نطقك كان قريب (${arabicNumber(res.pct)}٪) — الصح: «${target}»`);
  };
  rec.onerror = e => {
    SQ.listening = false; btn.classList.remove('listening');
    const map = { 'not-allowed':'الإذن مرفوض — اسمح بالمايك من أيقونة القفل', 'no-speech':'ماسمعتش حاجة — قرّب من المايك', 'network':'التعرّف يحتاج إنترنت' };
    notify(map[e.error] || 'تعذّر التقاط الصوت');
    if(stateEl) stateEl.textContent = map[e.error] || 'تعذّر التقاط الصوت';
  };
  rec.onend = () => { SQ.listening = false; btn.classList.remove('listening'); };
  try{ rec.start(); }catch(e){}
}

if(document.getElementById('sqShell')){
  sqStart();
  document.addEventListener('click', e => {
    const opt = e.target.closest('[data-sq-answer]');
    if(opt && !SQ.answered){
      const it = SQ.items[SQ.idx];
      const correct = opt.dataset.sqAnswer === it.ar;
      opt.classList.add(correct ? 'right' : 'wrong');
      if(!correct){
        document.querySelectorAll('#sqOptions .sq-opt').forEach(b => { if(b.dataset.sqAnswer === it.ar) b.classList.add('right'); });
      }
      sqMark(correct, correct ? 'إجابة صحيحة!' : `الإجابة الصح: «${it.ar}»`);
      return;
    }
    if(e.target.closest('#sqMic')){ sqStartMic(); return; }
    if(e.target.closest('#sqSkip')){ SQ.idx++; sqRender(); return; }
    if(e.target.closest('#sqRestart') || e.target.closest('#sqAgain')){ sqStart(); return; }
  });
  // استقبال من رابط مباشر #savedQuiz
  if(location.hash === '#savedQuiz'){ setTimeout(() => document.getElementById('savedQuiz').scrollIntoView({behavior:'smooth'}), 300); }
}

/* ============================================================
   الأفعال — ٥٢٩٠ فعل في ٢٣ باباً
   ============================================================ */
const VERB_DATA = (typeof verbsData !== 'undefined') ? verbsData : {};
let verbCat = 'motion';
let verbQuery = '';
let verbStart = 1;
let visibleVerbs = 10;

function allVerbItems(cat){
  const out = [];
  Object.entries(VERB_DATA).forEach(([cid, block]) => {
    if(cat !== 'all' && cid !== cat) return;
    block.items.forEach(it => out.push(Object.assign({ cat: cid, catAr: block.ar, icon: block.icon }, it)));
  });
  return out;
}
function verbFiltered(){
  const q = verbQuery.trim().toLowerCase();
  let items = allVerbItems(verbCat);
  if(q){
    const m = typeof makeMatcher === 'function' ? makeMatcher(q) : null;
    items = items.filter(it => { const more = extraMeanings(it.v, 'verb'); return m ? m(it.v, it.ar, ...more) : (it.v.includes(q) || it.ar.includes(q) || more.some(x => x.includes(q))); });
  }
  return items;
}
function renderVerbChips(){
  const box = document.getElementById('verbChips');
  if(!box) return;
  const cats = Object.entries(VERB_DATA);
  const total = cats.reduce((n, [, b]) => n + b.items.length, 0);
  const selected = verbCat === 'all' ? {ar:'كل الأفعال',icon:'📚',items:Array(total)} : (VERB_DATA[verbCat] || {ar:'كل الأفعال',icon:'📚',items:Array(total)});
  const options = [['all',{ar:'كل الأفعال',icon:'📚',items:Array(total)}],...cats];
  const optionHTML = options.map(([id,b])=>`<button type="button" class="dd-item ${verbCat===id?'active':''}" data-verb-option="${escapeHtml(id)}" role="option" aria-selected="${verbCat===id}">
    <span class="dd-ico">${b.icon}</span><span class="dd-text"><strong>${escapeHtml(b.ar)}</strong><small>${id==='all'?'عرض القاموس بالكامل':'أفعال هذا المجال'}</small></span>
    <span class="dd-num">${arabicNumber(b.items.length)} <em>فعل</em></span><span class="dd-check">${verbCat===id?'✓':''}</span>
  </button>`).join('');
  box.innerHTML = `<div class="verb-picker dd-wrap" id="verbPicker">
    <span class="select-label">اختر مجال الأفعال</span>
    <button type="button" class="dd-trigger verb-category-trigger" id="verbCategoryTrigger" aria-expanded="false" aria-haspopup="listbox" aria-controls="verbCategoryPanel">
      <span class="dd-trigger-ico" id="verbCategoryIcon">${selected.icon}</span>
      <span class="dd-trigger-text"><strong id="verbCategoryValue">${escapeHtml(selected.ar)}</strong><small id="verbCategorySub">${arabicNumber(selected.items.length)} فعل ضمن ${verbCat==='all'?'القاموس':'هذا المجال'}</small></span>
      <span class="dd-trigger-count">${arabicNumber(selected.items.length)}</span><svg class="ic dd-chevron" aria-hidden="true"><use href="#ic-chevron-down"></use></svg>
    </button>
    <div class="dd-panel verb-picker-panel" id="verbCategoryPanel" hidden>
      <div class="dd-search"><svg class="ic" aria-hidden="true"><use href="#ic-search"></use></svg><input id="verbCategorySearch" type="search" placeholder="ابحث عن مجال بالعربية أو الإنجليزية…" aria-label="ابحث عن مجال الأفعال" autocomplete="off"></div>
      <div class="dd-list" id="verbCategoryList" role="listbox" aria-label="مجالات الأفعال">${optionHTML}</div>
      <div class="dd-foot"><span>${arabicNumber(cats.length)} مجالاً · ${arabicNumber(total)} فعل</span><span>اختر مجالاً للعرض</span></div>
    </div>
    <select id="verbCategorySelect" class="verb-native-select" aria-hidden="true" tabindex="-1" hidden><option value="all" ${verbCat==='all'?'selected':''}>كل الأفعال</option>${cats.map(([id,b])=>`<option value="${escapeHtml(id)}" ${verbCat===id?'selected':''}>${escapeHtml(b.ar)}</option>`).join('')}</select>
  </div>`;
  const search=document.getElementById('verbCategorySearch');
  if(search) search.addEventListener('input',()=>{
    const normalize=s=>String(s||'').normalize('NFD').replace(/[\u064B-\u065F\u0670\u0640]/g,'').toLocaleLowerCase();
    const q=normalize(search.value.trim());let visible=0;
    document.querySelectorAll('#verbCategoryList [data-verb-option]').forEach(item=>{
      const id=item.dataset.verbOption,b=VERB_DATA[id]||{ar:'كل الأفعال',icon:'📚'};
      const hay=normalize(`${b.ar} ${id} ${id==='all'?'كل الأفعال جميع المجالات':''}`);
      const match=!q||hay.includes(q);item.hidden=!match;if(match)visible++;
    });
    let empty=document.getElementById('verbCategoryEmpty');
    if(!visible&&!empty){empty=document.createElement('div');empty.id='verbCategoryEmpty';empty.className='dd-empty';empty.textContent='لم نعثر على مجال بهذا الاسم';document.getElementById('verbCategoryList').appendChild(empty)}
    if(visible&&empty)empty.remove();
  });
}
function renderVerbs(){
  const grid = document.getElementById('verbGrid');
  if(!grid) return;
  renderVerbChips();
  const items = verbFiltered();
  const rg = applyRange(items, 'verbs', { start: verbStart, step: visibleVerbs, notSaved: verbStart > 1 || !!verbQuery || (typeof verbCat !== 'undefined' && verbCat !== 'all') });
  const shown = rg.slice;
  verbStart = rg.from;

  const catIco = document.getElementById('verbCatIco');
  const catName = document.getElementById('verbCatName');
  const catCnt = document.getElementById('verbCatCount');
  if(catIco) catIco.textContent = verbCat === 'all' ? '📚' : (VERB_DATA[verbCat] || {}).icon || '🏃';
  if(catName) catName.textContent = verbCat === 'all' ? 'كل الأفعال' : (VERB_DATA[verbCat] || {}).ar || '';
  if(catCnt) catCnt.textContent = `${arabicNumber(rg.total)} فعل · بتشوف ${arabicNumber(rg.from)}–${arabicNumber(rg.to)}`;

  grid.innerHTML = shown.length ? shown.map((it, k) => `
    <article class="verb-card" data-verb="${escapeHtml(it.v)}">
      ${numBadge(rg.from + k)}
      <div class="verb-main">
        <strong class="verb-en" lang="en">${escapeHtml(it.v)}</strong>
        <span class="verb-ar">${escapeHtml(it.ar)}</span>
        ${meaningExtrasHTML(it.v, 'verb')}
      ${alternativesHTML(it.v, 'verb')}
      </div>
      <div class="verb-forms">
        <span><b>الماضي</b> <i lang="en">${escapeHtml(it.ps)}</i></span>
        <span><b>التصريف الثالث</b> <i lang="en">${escapeHtml(it.pp)}</i></span>
        <span><b>he/she</b> <i lang="en">${escapeHtml(it.s)}</i></span>
      </div>
      <div class="verb-tools">
        <button class="mini-speak" data-vsay="${escapeHtml(it.v)}" data-vsay-rate="normal" title="نطق عادي">${icon('speaker')}</button>
        <button class="mini-speak" data-vsay="${escapeHtml(it.v)}" data-vsay-rate="slow" title="نطق مبطّئ">${icon('turtle')}</button>
        <button class="mini-speak" data-vsay="${escapeHtml(it.v)}" data-vsay-rate="fast" title="نطق مسرّع">${icon('rabbit')}</button>
        <button class="mini-speak verb-hear-forms" data-vsay="${escapeHtml(it.v + ', ' + it.ps + ', ' + it.pp)}" data-vsay-rate="normal" title="اسمع التصريفات">${icon('book')}</button>
        ${pronBtn({ text: it.v, ar: it.ar, kind: 'word', label: 'تدريب النطق — فعل' })}
        <button class="verb-save" data-vsave='${escapeHtml(JSON.stringify({ v: it.v, ar: it.ar }))}' title="احفظ الفعل">${icon('heart')}</button>
      </div>
    </article>`).join('') + `
    <div class="list-foot">
      <span class="lf-range">بتشوف من ${arabicNumber(rg.from)} إلى ${arabicNumber(rg.to)} من ${arabicNumber(rg.total)} فعل</span>
      ${rg.hasMore ? `<button class="lf-more" id="loadMoreVerbs">عرض المزيد من الأفعال (${arabicNumber(Math.min(visibleVerbs, rg.total - rg.to))}) ${icon('arrow-down')}</button>` : `<span class="lf-done">✓ وصلت لآخر فعل في الباب</span>`}
    </div>` : `<div class="empty-state"><span class="empty-emoji">🔍</span><strong>مفيش فعل بالاسم ده</strong><p>جرّب كلمة تانية بالإنجليزي أو بالعربي.</p></div>`;

  const pb = document.querySelector('[data-prog="verbs"]');
  if(pb) pb.outerHTML = progressBarHTML('verbs', rg.total, 'فعل');
}

if(document.getElementById('verbGrid')){
  renderVerbs();
  document.addEventListener('click', e => {
    const pickerTrigger=e.target.closest('#verbCategoryTrigger');
    if(pickerTrigger){
      const panel=document.getElementById('verbCategoryPanel'),open=panel.hidden;
      panel.hidden=!open;panel.classList.toggle('show',open);pickerTrigger.setAttribute('aria-expanded',String(open));
      if(open){const search=document.getElementById('verbCategorySearch');setTimeout(()=>search&&search.focus(),40)}
      return;
    }
    const pickerOption=e.target.closest('[data-verb-option]');
    if(pickerOption){verbCat=pickerOption.dataset.verbOption;verbStart=1;visibleVerbs=10;renderVerbs();return;}
    if(!e.target.closest('#verbPicker')){
      const panel=document.getElementById('verbCategoryPanel'),trigger=document.getElementById('verbCategoryTrigger');
      if(panel&&!panel.hidden){panel.hidden=true;panel.classList.remove('show');if(trigger)trigger.setAttribute('aria-expanded','false')}
    }
    const chip = e.target.closest('[data-verb-cat]');
    if(chip){ verbCat = chip.dataset.verbCat; verbStart = 1; visibleVerbs = 10; renderVerbs(); return; }
    if(e.target.id === 'loadMoreVerbs'){ visibleVerbs += 10; renderVerbs(); return; }
    const say = e.target.closest('[data-vsay]');
    if(say){
      const rates = { slow: SPEEDS.slow.value, fast: SPEEDS.fast.value, normal: SPEEDS.normal.value };
      speak(say.dataset.vsay, undefined, rates[say.dataset.vsayRate] || SPEEDS.normal.value);
      return;
    }
    const save = e.target.closest('[data-vsave]');
    if(save){
      let obj = {};
      try{ obj = JSON.parse(save.dataset.vsave); }catch(err){}
      addSavedVerb(obj.v, obj.ar);
      save.classList.add('saved');
      notify('حفظنا الفعل: ' + obj.v);
    }
  });
  document.addEventListener('keydown',e=>{
    const panel=document.getElementById('verbCategoryPanel'),trigger=document.getElementById('verbCategoryTrigger');
    if(!panel||!trigger)return;
    if(e.key==='Escape'&&!panel.hidden){panel.hidden=true;panel.classList.remove('show');trigger.setAttribute('aria-expanded','false');trigger.focus();e.preventDefault();return;}
    if(e.target===trigger&&e.key==='ArrowDown'){
      if(panel.hidden){panel.hidden=false;panel.classList.add('show');trigger.setAttribute('aria-expanded','true')}
      const first=panel.querySelector('[data-verb-option]:not([hidden])');if(first)first.focus();e.preventDefault();return;
    }
    if(e.target.matches('#verbCategoryList [data-verb-option]')&&['ArrowDown','ArrowUp','Home','End'].includes(e.key)){
      const items=[...panel.querySelectorAll('[data-verb-option]:not([hidden])')];let i=items.indexOf(e.target);
      i=e.key==='Home'?0:e.key==='End'?items.length-1:(i+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;
      if(items[i])items[i].focus();e.preventDefault();
    }
  });
  const vi = document.getElementById('verbSearchInput');
  if(vi){
    let t = null;
    vi.addEventListener('input', ev => {
      clearTimeout(t);
      t = setTimeout(() => { verbQuery = ev.target.value; verbStart = 1; visibleVerbs = 10; renderVerbs(); }, 180);
    });
  }
  if(location.hash === '#verbs'){ setTimeout(() => document.getElementById('verbs').scrollIntoView({behavior:'smooth'}), 250); }
}

/* حفظ الأفعال في مكتبتي */
function savedVerbs(){
  try{ return JSON.parse(localStorage.getItem('lughaty-saved-verbs') || '[]'); }catch(e){ return []; }
}
function addSavedVerb(v, ar){
  const list = savedVerbs();
  if(list.some(x => x.v === v)) return;
  list.push({ v, ar });
  try{ localStorage.setItem('lughaty-saved-verbs', JSON.stringify(list)); }catch(e){}
  if(typeof renderSaved === 'function') renderSaved();
  rewardToast('حفظت الفعل: ' + v, '❤️');
}

/* ============================================================
   لوحة الإنجازات
   ============================================================ */
function renderAchievements(){
  const box = document.getElementById('achGrid');
  if(!box) return;
  const g = gameLoad();
  const savedCount = saved.size + savedPhrases.size + savedRules.size + savedVerbs().length;
  const wrBest = Number(localStorage.getItem('lughaty-wr-best') || 0);
  const badges = [
    { id: 'first', icon: '🌱', name: 'أول خطوة', how: 'احفظ أول عنصر', done: savedCount >= 1 },
    { id: 'ten', icon: '📚', name: 'جامع الكلمات', how: '١٠ عناصر محفوظة', done: savedCount >= 10 },
    { id: 'fifty', icon: '🏛️', name: 'خزنة المعرفة', how: '٥٠ عنصراً محفوظاً', done: savedCount >= 50 },
    { id: 'pts100', icon: '⭐', name: 'مئة نقطة', how: 'اجمع ١٠٠ نقطة', done: g.points >= 100 },
    { id: 'pts500', icon: '🌟', name: 'نجم لُغتي', how: 'اجمع ٥٠٠ نقطة', done: g.points >= 500 },
    { id: 'wr80', icon: '✍️', name: 'كاتب ماهر', how: '٨٠٪ في اختبار الكتابة', done: wrBest >= 80 },
    { id: 'streak3', icon: '🔥', name: '٣ أيام', how: '٣ أيام متتالية', done: (g.streak || 0) >= 3 },
    { id: 'streak7', icon: '🏅', name: 'أسبوع كامل', how: '٧ أيام متتالية', done: (g.streak || 0) >= 7 }
  ];
  box.innerHTML = badges.map(b => `
    <div class="ach-card ${b.done ? 'done' : ''}">
      <span class="ach-ico">${b.done ? b.icon : '🔒'}</span>
      <strong>${b.name}</strong>
      <small>${b.how}</small>
    </div>`).join('') + `
    <div class="ach-stat">
      <span>⭐ نقاطك</span><b>${arabicNumber(g.points)}</b>
    </div>
    <div class="ach-stat">
      <span>🔥 أيام متتالية</span><b>${arabicNumber(g.streak || 0)}</b>
    </div>
    <div class="ach-stat">
      <span>✍️ أفضل نتيجة كتابة</span><b>${arabicNumber(wrBest)}٪</b>
    </div>`;
}
if(document.getElementById('achGrid')){
  renderAchievements();
  setInterval(renderAchievements, 4000);
}

/* ============================================================
   اسمع محفوظاتك: من رقم لرقم، بالترتيب، بكل السرعات
   ============================================================ */
(function savedListen(){
  if(!document.getElementById('savedListen')) return;
  let queue = [], qi = -1, rate = SPEEDS.normal.value, playing = false;

  function savedSeq(){
    const build = window.__savedSeq;
    return typeof build === 'function' ? build() : [];
  }
  function sayNow(){
    if(qi >= queue.length || qi < 0){ stopListen(true); return; }
    const it = queue[qi];
    const now = document.getElementById('slNow');
    if(now) now.innerHTML = `<b>${arabicNumber(it.n)}</b> · <span lang="en">${escapeHtml(it.en)}</span> <em>${escapeHtml(it.ar || '')}</em>`;
    try{
      const next = () => { if(playing){ qi++; setTimeout(sayNow, 220); } };
      if(window.LughatySpeech) LughatySpeech.speak(it.en, ACCENTS[accent] ? ACCENTS[accent].lang : 'en-US', Math.min(Math.max(rate * (accent === 'UK' ? .97 : 1), .25), 2), {onend:next,onerror:next});
      else { const u = new SpeechSynthesisUtterance(it.en); u.lang='en-US'; u.rate=rate; u.onend=next; u.onerror=next; speechSynthesis.cancel(); speechSynthesis.speak(u); }
    }catch(e){}
  }
  function startListen(r){
    const all = savedSeq();
    if(!all.length){ notify('مفيش عناصر محفوظة في التبويب ده'); return; }
    const f = Math.max(1, parseInt(document.getElementById('slFrom').value, 10) || 1);
    const t = Math.min(all.length, parseInt(document.getElementById('slTo').value, 10) || all.length);
    if(t < f){ notify('خلي «لرقم» أكبر من «من رقم»'); return; }
    queue = all.slice(f - 1, t);
    rate = r === 'slow' ? SPEEDS.slow.value : r === 'fast' ? SPEEDS.fast.value : SPEEDS.normal.value;
    qi = 0; playing = true;
    document.getElementById('savedListen').classList.add('playing');
        sayNow();
  }
  function stopListen(done){
    playing = false;
    try{ speechSynthesis.cancel(); }catch(e){}
    document.getElementById('savedListen').classList.remove('playing');
    const now = document.getElementById('slNow');
    if(now) now.textContent = done ? '✓ خلصنا — برافو عليك!' : '';
    if(done) setTimeout(() => { const n = document.getElementById('slNow'); if(n && !playing) n.textContent = ''; }, 3200);
  }
  document.addEventListener('click', e => {
    const p = e.target.closest('[data-sl-play]');
    if(p){ startListen(p.dataset.slPlay); return; }
    if(e.target.closest('[data-sl-stop]')){ stopListen(false); return; }
  });
  window.stopSavedListen = () => stopListen(false);
})();

/* ============================================================
   مكتبتي في الرئيسية: بحث + حفظ + ترقيم (Home saved box)
   ============================================================ */
(function homeSavedBox(){
  const box = document.getElementById('homeSaved');
  if(!box) return;
  function allSaved(){
    const out = [];
    if(typeof saved !== 'undefined') [...saved].forEach(id => {
      const w = allWords.find(x => x.id === id);
      if(w) out.push({ n: out.length + 1, en: w.en, ar: w.ar, emoji: w.emoji || '📘', kind: 'كلمة', id: w.id });
    });
    savedVerbs().forEach(v => out.push({ n: out.length + 1, en: v.v, ar: v.ar, emoji: '🏃', kind: 'فعل' }));
    if(typeof savedPhrases !== 'undefined') [...savedPhrases].forEach(id => {
      const p = allPhrases.find(x => x.id === id);
      if(p) out.push({ n: out.length + 1, en: p.en, ar: p.ar, emoji: '💬', kind: 'تعبير', id: p.id });
    });
    return out;
  }
  function render(){
    const list = allSaved();
    const q = (document.getElementById('hsSearch').value || '').trim().toLowerCase();
    const shown = q ? list.filter(x => x.en.toLowerCase().includes(q) || (x.ar || '').includes(q)) : list;
    document.getElementById('hsCount').textContent = arabicNumber(list.length);
    document.getElementById('hsList').innerHTML = shown.length ? shown.slice(-12).reverse().map(x => `
      <div class="hs-item">
        <span class="item-num">${arabicNumber(x.n)}</span>
        <span class="hs-emoji">${x.emoji}</span>
        <div class="hs-txt"><strong lang="en">${x.en}</strong><small>${x.ar || ''}</small></div>
        <button class="mini-speak" data-hs-say="${x.en.replace(/"/g,'&quot;')}" title="نطق">${icon('speaker')}</button>
      </div>`).join('') : `<p class="hs-empty">لسه محفظتش حاجة — دوس ♥ على أي كلمة في القاموس أو الكلمات وهتلاقيها هنا مرقّمة.</p>`;
  }
  document.getElementById('hsSearch').addEventListener('input', render);
  document.addEventListener('click', e => {
    const s2 = e.target.closest('[data-hs-say]');
    if(s2) speak(s2.dataset.hsSay, undefined, SPEEDS.normal.value);
  });
  document.addEventListener('click', e => {
    if(e.target.closest('[data-save], .modal-save, [data-dsave]')) setTimeout(render, 120);
  });
  render();
})();
