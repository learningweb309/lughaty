// لُغتي — مجالان جديدان في قاموس الكلمات: «الأرقام» و«الأرقام الترتيبية».
// كل سطر في الصيغة نفسها المستخدمة في بقية القاموس:
//   English | العربية | /النطق/ | الرمز (الرقم نفسه) | جملة مثال | ترجمة المثال
// يتم توليد الكلمات برمجياً (من 0 إلى 100 + المئات + الآلاف + المليون ...)،
// وتظهر في القائمة المنسدلة «اختر المجال» وتقبل القلب والحفظ مثل أي كلمة أخرى.

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// ────────────────────────── الأرقام الأساسية ──────────────────────────
const unitsEn = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
const unitsIpa = ["ˈzɪroʊ", "wʌn", "tuː", "θriː", "fɔːr", "faɪv", "sɪks", "ˈsevən", "eɪt", "naɪn"];
const unitsAr = ["صفر", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة"];

const teensEn = ["ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const teensIpa = ["ten", "ɪˈlevən", "twelv", "ˌθɜːrˈtiːn", "ˌfɔːrˈtiːn", "ˌfɪfˈtiːn", "ˌsɪksˈtiːn", "ˌsevənˈtiːn", "ˌeɪˈtiːn", "ˌnaɪnˈtiːn"];
const teensAr = ["عشرة", "أحد عشر", "اثنا عشر", "ثلاثة عشر", "أربعة عشر", "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر"];

const tensEn = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
const tensIpa = ["", "", "ˈtwenti", "ˈθɜːrti", "ˈfɔːrti", "ˈfɪfti", "ˈsɪksti", "ˈsevənti", "ˈeɪti", "ˈnaɪnti"];
const tensAr = ["", "", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"];

const hundredsAr = ["", "مئة", "مئتان", "ثلاثمئة", "أربعمئة", "خمسمئة", "ستمئة", "سبعمئة", "ثمانمئة", "تسعمئة"];

// أمثلة يدوية للأرقام الشائعة
const manual = {
  0: ["The temperature is zero degrees.", "درجة الحرارة صفر."],
  1: ["I have one brother.", "لدي أخ واحد."],
  2: ["She has two cats.", "لديها قطتان."],
  3: ["We waited for three hours.", "انتظرنا ثلاث ساعات."],
  4: ["There are four seasons in a year.", "في السنة أربعة فصول."],
  5: ["Give me five minutes.", "أعطني خمس دقائق."],
  6: ["I wake up at six o'clock.", "أستيقظ في الساعة السادسة."],
  7: ["There are seven days in a week.", "في الأسبوع سبعة أيام."],
  8: ["The shop opens at eight.", "يفتح المحل في الثامنة."],
  9: ["He goes to bed at nine.", "ينام في التاسعة."],
  10: ["Count from one to ten.", "عُدّ من واحد إلى عشرة."],
  11: ["A football team has eleven players.", "يتكوّن فريق كرة القدم من أحد عشر لاعباً."],
  12: ["There are twelve months in a year.", "في السنة اثنا عشر شهراً."],
  13: ["My cousin is thirteen years old.", "عمر ابن عمي ثلاث عشرة سنة."],
  14: ["The trip lasts fourteen days.", "تستمر الرحلة أربعة عشر يوماً."],
  15: ["The meeting is in fifteen minutes.", "الاجتماع بعد خمس عشرة دقيقة."],
  16: ["She turned sixteen yesterday.", "بلغت السادسة عشرة أمس."],
  17: ["There are seventeen students in my class.", "يوجد سبعة عشر طالباً في صفي."],
  18: ["You must be eighteen to vote.", "يجب أن يبلغ عمرك ثماني عشرة سنة لتصوّت."],
  19: ["He bought nineteen books.", "اشترى تسعة عشر كتاباً."],
  20: ["I have twenty dollars.", "معي عشرون دولاراً."],
  30: ["The film lasts thirty minutes.", "يستمر الفيلم ثلاثين دقيقة."],
  40: ["My father is forty years old.", "عمر والدي أربعون سنة."],
  50: ["The ticket costs fifty pounds.", "تكلّف التذكرة خمسين جنيهاً."],
  60: ["There are sixty minutes in an hour.", "في الساعة ستون دقيقة."],
  70: ["My grandmother is seventy.", "جدتي في السبعين من عمرها."],
  80: ["The car goes eighty kilometres an hour.", "تسير السيارة ثمانين كيلومتراً في الساعة."],
  90: ["He scored ninety out of one hundred.", "حصل على تسعين من مئة."],
};

const templates = [
  (w, a) => [`The number is ${w}.`, `الرقم هو ${a}.`],
  (w, a) => [`My lucky number is ${w}.`, `رقمي المحظوظ هو ${a}.`],
  (w, a) => [`The bus number is ${w}.`, `رقم الحافلة هو ${a}.`],
];

const rows = [];
const add = (en, ar, ipa, sym, ex) => rows.push([cap(en), ar, `/${ipa}/`, sym, ex[0], ex[1]].join("|"));

// 0 – 99
for (let n = 0; n < 100; n++) {
  let en, ar, ipa;
  if (n < 10) {
    en = unitsEn[n]; ar = unitsAr[n]; ipa = unitsIpa[n];
  } else if (n < 20) {
    en = teensEn[n - 10]; ar = teensAr[n - 10]; ipa = teensIpa[n - 10];
  } else {
    const t = Math.floor(n / 10), o = n % 10;
    if (o === 0) {
      en = tensEn[t]; ar = tensAr[t]; ipa = tensIpa[t];
    } else {
      en = `${tensEn[t]}-${unitsEn[o]}`;
      ar = `${unitsAr[o]} و${tensAr[t]}`;
      ipa = `${tensIpa[t]} ${unitsIpa[o]}`;
    }
  }
  const ex = manual[n] || templates[n % templates.length](en, ar);
  add(en, ar, ipa, String(n), ex);
}

// 100 – 900
for (let h = 1; h <= 9; h++) {
  const en = `${unitsEn[h]} hundred`;
  const ipa = `${unitsIpa[h]} ˈhʌndrəd`;
  const ex =
    h === 1
      ? ["There are one hundred pages in this book.", "يوجد مئة صفحة في هذا الكتاب."]
      : [`The total is ${en}.`, `المجموع هو ${hundredsAr[h]}.`];
  add(en, hundredsAr[h], ipa, String(h * 100), ex);
}

// أرقام كبيرة
add("one thousand", "ألف", "wʌn ˈθaʊzənd", "1K", ["The laptop costs one thousand dollars.", "يكلّف الحاسوب المحمول ألف دولار."]);
add("two thousand", "ألفان", "tuː ˈθaʊzənd", "2K", ["The course has two thousand students.", "يضم المقرر ألفي طالب."]);
add("five thousand", "خمسة آلاف", "faɪv ˈθaʊzənd", "5K", ["The hall holds five thousand people.", "تتسع القاعة لخمسة آلاف شخص."]);
add("ten thousand", "عشرة آلاف", "ten ˈθaʊzənd", "10K", ["Ten thousand people came to the match.", "حضر عشرة آلاف شخص المباراة."]);
add("one hundred thousand", "مئة ألف", "wʌn ˈhʌndrəd ˈθaʊzənd", "100K", ["The city has one hundred thousand residents.", "يبلغ عدد سكان المدينة مئة ألف نسمة."]);
add("one million", "مليون", "wʌn ˈmɪljən", "1M", ["He won one million dollars.", "ربح مليون دولار."]);
add("one billion", "مليار", "wʌn ˈbɪljən", "1B", ["The country has over one billion people.", "يتجاوز عدد سكان الدولة مليار نسمة."]);
add("one trillion", "تريليون", "wʌn ˈtrɪljən", "1T", ["The economy is worth one trillion dollars.", "يبلغ حجم الاقتصاد تريليون دولار."]);

// ────────────────────────── الأرقام الترتيبية ──────────────────────────
const ordUnitsEn = ["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth"];
const ordUnitsIpa = ["", "fɜːrst", "ˈsekənd", "θɜːrd", "fɔːrθ", "fɪfθ", "sɪksθ", "ˈsevənθ", "eɪtθ", "naɪnθ"];
const ordUnitsAr = ["", "الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس", "السابع", "الثامن", "التاسع"];
// في المركّبات (الحادي والعشرون): الأول ← الحادي
const ordUnitsArCompound = ["", "الحادي", "الثاني", "الثالث", "الرابع", "الخامس", "السادس", "السابع", "الثامن", "التاسع"];

const ordTeensEn = ["tenth", "eleventh", "twelfth", "thirteenth", "fourteenth", "fifteenth", "sixteenth", "seventeenth", "eighteenth", "nineteenth"];
const ordTeensIpa = ["tenθ", "ɪˈlevənθ", "twelfθ", "ˌθɜːrˈtiːnθ", "ˌfɔːrˈtiːnθ", "ˌfɪfˈtiːnθ", "ˌsɪksˈtiːnθ", "ˌsevənˈtiːnθ", "ˌeɪˈtiːnθ", "ˌnaɪnˈtiːnθ"];
const ordTeensAr = ["العاشر", "الحادي عشر", "الثاني عشر", "الثالث عشر", "الرابع عشر", "الخامس عشر", "السادس عشر", "السابع عشر", "الثامن عشر", "التاسع عشر"];

const ordTensEn = ["", "", "twentieth", "thirtieth", "fortieth", "fiftieth", "sixtieth", "seventieth", "eightieth", "ninetieth"];
const ordTensIpa = ["", "", "ˈtwentiəθ", "ˈθɜːrtiəθ", "ˈfɔːrtiəθ", "ˈfɪftiəθ", "ˈsɪkstiəθ", "ˈsevəntiəθ", "ˈeɪtiəθ", "ˈnaɪntiəθ"];
const ordTensAr = ["", "", "العشرون", "الثلاثون", "الأربعون", "الخمسون", "الستون", "السبعون", "الثمانون", "التسعون"];

const suffix = (n) => {
  const m100 = n % 100;
  if (m100 >= 11 && m100 <= 13) return "th";
  return { 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th";
};

const ordManual = {
  1: ["This is my first day at work.", "هذا هو يومي الأول في العمل."],
  2: ["Take the second street on the left.", "اسلك الشارع الثاني على اليسار."],
  3: ["She lives on the third floor.", "تسكن في الطابق الثالث."],
  4: ["The fourth lesson is easy.", "الدرس الرابع سهل."],
  5: ["It is my fifth visit to Cairo.", "هذه زيارتي الخامسة للقاهرة."],
  6: ["June is the sixth month of the year.", "يونيو هو الشهر السادس من السنة."],
  7: ["Please read the seventh chapter.", "من فضلك اقرأ الفصل السابع."],
  8: ["He lives on the eighth floor.", "يسكن في الطابق الثامن."],
  9: ["The ninth question was difficult.", "كان السؤال التاسع صعباً."],
  10: ["Today is the tenth of May.", "اليوم هو العاشر من مايو."],
  20: ["Today is the twentieth of the month.", "اليوم هو العشرون من الشهر."],
  100: ["The company celebrated its one hundredth anniversary.", "احتفلت الشركة بذكراها المئوية."],
};

const ordRows = [];
const addOrd = (en, ar, ipa, sym, ex) => ordRows.push([cap(en), ar, `/${ipa}/`, sym, ex[0], ex[1]].join("|"));

for (let n = 1; n <= 100; n++) {
  let en, ar, ipa;
  if (n < 10) {
    en = ordUnitsEn[n]; ar = ordUnitsAr[n]; ipa = ordUnitsIpa[n];
  } else if (n < 20) {
    en = ordTeensEn[n - 10]; ar = ordTeensAr[n - 10]; ipa = ordTeensIpa[n - 10];
  } else if (n < 100) {
    const t = Math.floor(n / 10), o = n % 10;
    if (o === 0) {
      en = ordTensEn[t]; ar = ordTensAr[t]; ipa = ordTensIpa[t];
    } else {
      en = `${tensEn[t]}-${ordUnitsEn[o]}`;
      ar = `${ordUnitsArCompound[o]} و${ordTensAr[t]}`;
      ipa = `${tensIpa[t]} ${ordUnitsIpa[o]}`;
    }
  } else {
    en = "one hundredth"; ar = "المئة"; ipa = "wʌn ˈhʌndrədθ";
  }
  const arGen = ar.replace(/ون$/, "ين"); // بعد «في المركز» تُجرّ: الحادي والعشرين
  const ex = ordManual[n] || [`He finished in ${en} place.`, `أنهى السباق في المركز ${arGen}.`];
  addOrd(en, ar, ipa, `${n}${suffix(n)}`, ex);
}

// كلمات ترتيب شائعة إضافية
addOrd("last", "الأخير", "læst", "🏁", ["She was the last person to leave.", "كانت آخر شخص يغادر."]);
addOrd("next", "التالي", "nekst", "➡️", ["The next train leaves at noon.", "يغادر القطار التالي عند الظهر."]);

// ────────────────────────── تصدير المجالات ──────────────────────────
export const numberCategories = [
  {
    id: "numbers",
    ar: "الأرقام",
    en: "Numbers",
    icon: "🔢",
    image: "photo-1509228468518-180dd4864904",
    words: rows.join("\n"),
  },
  {
    id: "ordinals",
    ar: "الأرقام الترتيبية",
    en: "Ordinal Numbers",
    icon: "🥇",
    image: "photo-1509228468518-180dd4864904",
    words: ordRows.join("\n"),
  },
];
