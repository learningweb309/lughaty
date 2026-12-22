export default function Home() {
  return (
    <main dir="rtl" className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold">لُغتي — النسخة المحدّثة</h1>
            <p className="mt-2 max-w-2xl text-slate-300">
              تم إصلاح التباين والألوان في الوضعين العادي والمظلم، وإصلاح الإعدادات والمظهر، وإعادة تصميم مركز التعلّم
              (PTE)، وصفحة الدخول بجوجل أو كزائر.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="/lughaty.zip"
              download
              className="rounded-xl bg-emerald-400 px-5 py-3 font-bold text-slate-950 hover:bg-emerald-300"
            >
              تحميل ملفات الموقع (ZIP)
            </a>
            <a
              href="/lughaty/index.html"
              target="_blank"
              rel="noopener"
              className="rounded-xl border border-slate-500 px-5 py-3 font-bold hover:bg-slate-800"
            >
              فتح الموقع في صفحة كاملة
            </a>
            <a
              href="/lughaty/learning.html"
              target="_blank"
              rel="noopener"
              className="rounded-xl border border-slate-500 px-5 py-3 font-bold hover:bg-slate-800"
            >
              مركز التعلّم
            </a>
          </div>
        </header>
        <iframe
          title="معاينة لُغتي"
          src="/lughaty/index.html"
          className="h-[78vh] w-full rounded-2xl border border-slate-700 bg-white"
        />
        <p className="text-sm text-slate-400">
          لتفعيل دخول جوجل الحقيقي: عدّل الملف <code dir="ltr">config.js</code> داخل الـ ZIP وضع الـ Client ID (الخطوات
          مكتوبة داخله وفي README.txt).
        </p>
      </div>
    </main>
  );
}
