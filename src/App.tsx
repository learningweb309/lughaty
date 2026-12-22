import { useState } from "react";
import zipUri from "./assets/zipData";
import shotHome from "./assets/shot-index.jpg";
import shotHomeDark from "./assets/shot-index-dark.jpg";
import shotWords from "./assets/shot-words.jpg";
import shotTranslate from "./assets/shot-translate.jpg";

const fixes = [
  {
    t: "صفحة الترجمة",
    d: "الهيرو كان مكسوراً (الإحصائيات فوق النص والـ kicker مقصوص) — أُعيد بناؤه بالكامل.",
  },
  {
    t: "صفحة القواعد",
    d: "رقم القاعدة كان يتداخل مع أزرار الصوت والمايك، والصيغ الإنجليزية تختلط بالعربية — تم فصلها بالاتجاه الصحيح.",
  },
  {
    t: "تبويب التنقل",
    d: "«الرئيسية» كانت تظهر نشطة في كل الصفحات (وصفحة الترجمة كذلك) — أصبح التبويب الصحيح هو النشط.",
  },
  {
    t: "السرعة والأداء",
    d: "كل السكربتات (≈ ٥ ميجا) كانت تُحمَّل بشكل حاجب للصفحة — أضفنا defer فتظهر الصفحة أسرع.",
  },
  {
    t: "SEO والمشاركة",
    d: "وسم theme-color مكرر، canonical خاطئ (./)، og:title ثابت لكل الصفحات، sitemap و robots يشيران لدومين example.com — صُحّحت كلها وأُضيفت صورة مشاركة og-image.",
  },
  {
    t: "اعتماد على الإنترنت",
    d: "صورة الهيرو كانت من Unsplash (قد تختفي) — استُبدلت بمشهد مرسوم بالـ CSS، وصور المجالات لها خلفية بديلة عند تعذّر التحميل.",
  },
  {
    t: "ملفات ناقصة",
    d: "لا يوجد 404.html ولا manifest ولا أيقونات تطبيق — أُضيفت جميعاً (الموقع صار قابلاً للتثبيت كتطبيق PWA).",
  },
];

const features = [
  ["🎨", "هوية «Emerald Night & Saffron»", "زمردي عميق مع ذهبي زعفراني، وشعار جديد بنفس فكرة الفقاعة والحرف «ل»."],
  ["✨", "أنيميشن سينمائي", "شفق متحرك بالخلفية، كلمات عائمة في الهيرو، شريط كلمات متحرك، ظهور تدريجي عند التمرير."],
  ["🖍️", "هايلايت بخط الماركر", "الكلمة المميزة في كل عنوان تُظلَّل بحركة ماركر ذهبية عند فتح الصفحة."],
  ["🧲", "تفاعل ذكي", "لمعة تتبّع الماوس في البطاقات، Ripple على الأزرار، زر «للأعلى» بحلقة تقدّم، رأس زجاجي."],
  ["🌙", "وضع ليلي متناسق", "كل الطبقة الجديدة تعمل مع الوضع الليلي وألوان الإعدادات الموجودة."],
  ["📱", "متجاوب بالكامل", "تم الفحص على شاشة سطح المكتب والجوال بدون أي تمرير أفقي أو أخطاء JavaScript."],
];

export default function App() {
  const [busy, setBusy] = useState(false);

  async function download() {
    setBusy(true);
    try {
      const blob = await (await fetch(zipUri)).blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "lughaty-site.zip";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      dir="rtl"
      className="min-h-screen text-[#0A2724]"
      style={{
        fontFamily: "'IBM Plex Sans Arabic','Segoe UI',Tahoma,sans-serif",
        background:
          "radial-gradient(700px 400px at 90% 0%,rgba(240,166,58,.18),transparent 65%),radial-gradient(700px 500px at 0% 20%,rgba(20,160,130,.14),transparent 65%),#FAF6EC",
      }}
    >
      {/* Hero */}
      <header
        className="relative overflow-hidden text-white"
        style={{
          background:
            "radial-gradient(800px 420px at 90% -10%,rgba(240,166,58,.35),transparent 62%),linear-gradient(135deg,#052A27,#0A4540 55%,#0E7A65)",
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,.35) 1px,transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage: "linear-gradient(90deg,transparent,#000)",
            WebkitMaskImage: "linear-gradient(90deg,transparent,#000)",
          }}
        />
        <div className="relative mx-auto max-w-5xl px-6 py-16 md:py-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-semibold text-[#FFE2A3]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#F0A63A]" />
            موقعك جاهز — تمت المراجعة والتطوير
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.35] md:text-6xl">
            لُغتي بهوية{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(100deg,#FFE2A3,#F0A63A 50%,#FFE2A3)" }}
            >
              احترافية ومبهرة
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-9 text-[#CDE6DC]">
            راجعتُ كل صفحات الموقع (١٠ صفحات)، أصلحتُ الأخطاء، وأضفتُ طبقة تصميم وحركة جديدة بدون
            لمس منطق الموقع أو بيانات الكلمات. حمّلي الملف وارفعيه مكان القديم.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              onClick={download}
              disabled={busy}
              className="group inline-flex items-center gap-3 rounded-2xl px-8 py-4 text-lg font-extrabold text-[#2B1700] shadow-[0_18px_40px_-14px_rgba(224,130,43,.9)] transition hover:-translate-y-1 hover:scale-[1.02] active:scale-95 disabled:opacity-70"
              style={{ background: "linear-gradient(135deg,#FFD98E,#F0A63A 55%,#E0822B)" }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v12m0 0l-5-5m5 5l5-5M4 21h16" />
              </svg>
              {busy ? "جارٍ التجهيز…" : "تحميل ملفات الموقع (ZIP)"}
            </button>
            <span className="text-sm text-[#9FC4B6]">lughaty-site.zip · ≈ ٢٫٧ ميجا · ٥٨ ملفاً</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-20 px-6 py-16">
        {/* Previews */}
        <section>
          <SectionTitle kicker="قبل أن ترفعيه" title="معاينة التصميم الجديد" />
          <div className="grid gap-5 md:grid-cols-2">
            {[
              [shotHome, "الصفحة الرئيسية"],
              [shotHomeDark, "الوضع الليلي"],
              [shotWords, "صفحة الكلمات"],
              [shotTranslate, "صفحة الترجمة"],
            ].map(([src, label]) => (
              <figure
                key={label}
                className="group overflow-hidden rounded-3xl border border-black/5 bg-white shadow-[0_30px_60px_-30px_rgba(6,48,44,.45)] transition hover:-translate-y-1"
              >
                <img src={src} alt={label} className="w-full transition duration-500 group-hover:scale-[1.03]" loading="lazy" />
                <figcaption className="px-5 py-3 text-sm font-bold text-[#0A4540]">{label}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Features */}
        <section>
          <SectionTitle kicker="الجديد" title="ماذا تغيّر في التصميم؟" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(([i, t, d]) => (
              <div key={t} className="rounded-3xl border border-black/5 bg-white/80 p-6 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:border-[#F0A63A]/60 hover:shadow-xl">
                <div className="mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-[#FFF0D2] text-2xl">{i}</div>
                <h3 className="mb-1 text-lg font-extrabold text-[#06302C]">{t}</h3>
                <p className="text-sm leading-7 text-[#5A766E]">{d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Fixes */}
        <section>
          <SectionTitle kicker="المراجعة" title="الأخطاء التي تم إصلاحها" />
          <ul className="space-y-3">
            {fixes.map((f, n) => (
              <li key={f.t} className="flex gap-4 rounded-2xl border border-black/5 bg-white/85 p-5 shadow-sm">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#06302C] text-sm font-extrabold text-[#FFD98E]">
                  {n + 1}
                </span>
                <div>
                  <h3 className="font-extrabold text-[#06302C]">{f.t}</h3>
                  <p className="mt-1 text-sm leading-7 text-[#5A766E]">{f.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Deploy */}
        <section className="rounded-[2rem] bg-[#06302C] p-8 text-white md:p-12">
          <SectionTitle kicker="الخطوات" title="كيف أعيد نشر الموقع؟" dark />
          <ol className="space-y-4 text-[#CDE6DC]">
            {[
              "حمّلي ملف ZIP من الزر بالأعلى وفكّي الضغط.",
              "افتحي مستودع الموقع على GitHub (lughaty) ← Add file ← Upload files.",
              "اسحبي كل محتويات المجلد (وليس المجلد نفسه) واكتبي فوق الملفات القديمة.",
              "اضغطي Commit changes، وبعد دقيقة افتحي الموقع واعملي تحديث قوي (Ctrl + F5).",
            ].map((s, i) => (
              <li key={i} className="flex items-start gap-4 leading-8">
                <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#F0A63A] text-sm font-extrabold text-[#2B1700]">
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ol>
          <p className="mt-6 rounded-2xl bg-white/10 p-4 text-sm leading-7 text-[#FFE2A3]">
            ملاحظة: الخطوط (Readex Pro / IBM Plex Sans Arabic) تُحمَّل من Google Fonts، فإن لم يتوفر الإنترنت يعمل الموقع بخطوط الجهاز دون أي مشكلة.
          </p>
        </section>
      </main>

      <footer className="border-t border-black/5 py-8 text-center text-sm text-[#5A766E]">
        لُغتي · صُنع بحب للتعلّم · ٢٠٢٦
      </footer>
    </div>
  );
}

function SectionTitle({ kicker, title, dark }: { kicker: string; title: string; dark?: boolean }) {
  return (
    <div className="mb-8">
      <span className="inline-flex items-center gap-2 rounded-full border border-[#F0A63A]/40 bg-[#F0A63A]/15 px-4 py-1 text-xs font-bold text-[#9A5A0B]">
        <span className="h-[3px] w-4 rounded bg-[#F0A63A]" />
        <span className={dark ? "text-[#FFD98E]" : ""}>{kicker}</span>
      </span>
      <h2 className={"mt-3 text-3xl font-extrabold md:text-4xl " + (dark ? "text-white" : "text-[#06302C]")}>{title}</h2>
    </div>
  );
}
