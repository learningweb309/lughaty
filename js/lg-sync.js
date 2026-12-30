/* لُغتي — مزامنة تلقائية داخل التطبيق: كل تغيير في المحفوظات/الإعدادات يُرفع إلى حساب جوجل */
import { configured, init, eligible, localKeys, pushKeys, wipeLocal, signOutAll, sessionKeyFor } from "./lg-cloud.js";

const session = localStorage.getItem("lughaty-session") || "";
const isAccount = session.indexOf("Google:") === 0;

/* ---------- مؤشر صغير لحالة الحفظ ---------- */
let pill, pillTimer;
function status(text, kind) {
  if (!pill) {
    const st = document.createElement("style");
    st.textContent =
      ".lg-cloud{position:fixed;inset-inline-start:14px;bottom:14px;z-index:9999;display:inline-flex;align-items:center;gap:.45rem;" +
      "padding:.5rem .85rem;border-radius:999px;font:600 .8rem/1 'IBM Plex Sans Arabic',system-ui,sans-serif;" +
      "background:var(--surface,#fff);color:var(--text,#0f1a17);border:1px solid var(--line,#0f1a171a);box-shadow:0 8px 24px rgba(0,0,0,.14);" +
      "opacity:0;transform:translateY(8px);transition:opacity .3s,transform .3s;pointer-events:none}" +
      ".lg-cloud.on{opacity:1;transform:none}.lg-cloud.err{border-color:#d33;color:#d33}.lg-cloud i{font-style:normal}" +
      "@media (max-width:640px){.lg-cloud{bottom:78px}}";
    document.head.appendChild(st);
    pill = document.createElement("div");
    pill.className = "lg-cloud";
    pill.setAttribute("role", "status");
    document.body.appendChild(pill);
  }
  pill.className = "lg-cloud on" + (kind === "err" ? " err" : "");
  pill.innerHTML = "<i>" + (kind === "err" ? "⚠️" : kind === "ok" ? "☁️✓" : "☁️") + "</i><span></span>";
  pill.lastChild.textContent = text;
  clearTimeout(pillTimer);
  if (kind !== "busy") pillTimer = setTimeout(() => pill.classList.remove("on"), kind === "err" ? 6000 : 2200);
}

/* ---------- المزامنة ---------- */
let user = null, timer = 0, flushing = false, again = false;

async function flush(quiet) {
  if (!user) return;
  if (flushing) { again = true; return; }
  const keys = Object.keys(window.__lgDirty || {});
  if (!keys.length) return;
  window.__lgDirty = {};
  flushing = true;
  try {
    if (!quiet) status("جارٍ الحفظ في حسابك…", "busy");
    const failed = await pushKeys(user, keys);
    if (!quiet) status(failed ? "حُفظ معظم البيانات في حسابك" : "تم الحفظ في حسابك", "ok");
  } catch (e) {
    keys.forEach((k) => (window.__lgDirty[k] = 1)); // أعد المحاولة لاحقاً
    status(e && e.code === "permission-denied" ? "قواعد Firestore لم تُنشر — راجع SETUP-AR.md" : "تعذّر الحفظ — سنعيد المحاولة", "err");
    clearTimeout(timer);
    timer = setTimeout(() => flush(), 15000);
  } finally {
    flushing = false;
    if (again) { again = false; schedule(); }
  }
}
function schedule() {
  clearTimeout(timer);
  timer = setTimeout(() => flush(), 900);
}

window.lgSyncNow = async () => {
  localKeys().forEach((k) => (window.__lgDirty[k] = 1));
  await flush();
};

window.lgSignOut = async () => {
  try {
    status("جارٍ حفظ بياناتك وتسجيل الخروج…", "busy");
    localKeys().forEach((k) => (window.__lgDirty[k] = 1));
    await Promise.race([flush(true), new Promise((r) => setTimeout(r, 6000))]);
  } catch { /* نكمل الخروج */ }
  await signOutAll();
  wipeLocal(true);
  try { sessionStorage.removeItem("lg-ready"); } catch {}
  location.replace("index.html?login=1");
};

if (isAccount && configured) {
  window.__lgOnDirty = () => { if (user) schedule(); };
  init().then(({ A, auth }) => {
    A.onAuthStateChanged(auth, (u) => {
      if (u && sessionKeyFor(u.email) === session) {
        user = u;
        if (Object.keys(window.__lgDirty || {}).some(eligible)) schedule();
      } else {
        user = null;
      }
    });
  }).catch(() => {});
  const bye = () => { if (user && Object.keys(window.__lgDirty || {}).length) flush(true); };
  addEventListener("pagehide", bye);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") bye(); });
}
