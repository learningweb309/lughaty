/* لُغتي — منطق صفحة البداية وتسجيل الدخول */
import {
  configured, currentUser, signInGoogle, connectAccount, wipeLocal, signOutAll, errorMessage,
} from "./lg-cloud.js";

const $ = (id) => document.getElementById(id);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const qs = new URLSearchParams(location.search);
const forceLogin = qs.has("login");
let to = qs.get("to") || location.hash || "";
if (!/^#\/\S*$/.test(to)) to = "";
let cancelled = false;

const views = { check: $("v-check"), login: $("v-login"), welcome: $("v-welcome") };
function show(name) {
  Object.entries(views).forEach(([k, el]) => el.classList.toggle("on", k === name));
}
function showErr(el, msg) {
  el.textContent = msg;
  el.classList.remove("show");
  void el.offsetWidth; // إعادة تشغيل الأنيميشن
  el.classList.add("show");
}
const hideErr = (el) => el.classList.remove("show");

function go() {
  try { sessionStorage.setItem("lg-ready", "1"); } catch {}
  location.replace("app.html" + to);
}

/* ---------- الوضع الليلي ---------- */
$("theme").addEventListener("click", () => {
  const dark = !document.documentElement.classList.contains("dark");
  document.documentElement.classList.toggle("dark", dark);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#0A1110" : "#F6F5F0");
  try {
    const s = JSON.parse(localStorage.getItem("lughaty-settings") || "null") || {};
    s.dark = dark;
    localStorage.setItem("lughaty-settings", JSON.stringify(s));
  } catch {}
});

/* ---------- الدخول كزائر ---------- */
$("btn-guest").addEventListener("click", async () => {
  const sess = localStorage.getItem("lughaty-session") || "";
  if (sess.indexOf("Google:") === 0) {
    // كان داخلاً بحساب: بياناته محفوظة في سحابته، نُخرجه ونُنظّف الجهاز
    $("btn-guest").disabled = true;
    await signOutAll();
    wipeLocal(true);
  }
  localStorage.setItem("lughaty-session", "guest");
  go();
});

/* ---------- الدخول بجوجل ---------- */
const gbtn = $("btn-google");
async function onGoogle() {
  hideErr($("err"));
  if (!configured) {
    $("warn").classList.add("show");
    showErr($("err"), errorMessage({ code: "app/not-configured" }));
    return;
  }
  gbtn.classList.add("busy");
  gbtn.disabled = true;
  $("google-label").textContent = "بانتظار جوجل…";
  try {
    const user = await signInGoogle();
    if (user) await welcome(user);
  } catch (e) {
    if (e && (e.code === "auth/popup-closed-by-user" || e.code === "auth/cancelled-popup-request")) { /* أغلق النافذة */ }
    else showErr($("err"), errorMessage(e));
  } finally {
    gbtn.classList.remove("busy");
    gbtn.disabled = false;
    $("google-label").textContent = "المتابعة باستخدام جوجل";
  }
}
gbtn.addEventListener("click", onGoogle);

/* ---------- شاشة الترحيب وتحميل البيانات ---------- */
let retryUser = null;
function fillWho(user) {
  const name = user.displayName || (user.email || "").split("@")[0] || "مستخدم";
  const av = $("w-avatar");
  av.textContent = "";
  if (user.photoURL) {
    const img = new Image();
    img.src = user.photoURL;
    img.alt = "";
    img.referrerPolicy = "no-referrer";
    img.onerror = () => { av.innerHTML = '<span class="ph"></span>'; av.firstChild.textContent = name.trim().charAt(0).toUpperCase(); };
    av.appendChild(img);
  } else {
    av.innerHTML = '<span class="ph"></span>';
    av.firstChild.textContent = name.trim().charAt(0).toUpperCase();
  }
  $("w-name").textContent = name;
  $("w-mail").textContent = user.email || "";
}

async function welcome(user) {
  cancelled = false;
  retryUser = user;
  fillWho(user);
  hideErr($("w-err"));
  $("btn-continue").style.display = "none";
  $("w-prog").classList.remove("done");
  $("w-title").textContent = "أهلاً بك 👋";
  $("w-sub").textContent = "نجهّز مكتبتك وإعداداتك…";
  $("w-stat").textContent = "جارٍ تحميل بياناتك من حسابك…";
  show("welcome");
  const t0 = Date.now();
  try {
    const { isNew } = await connectAccount(user);
    if (cancelled) return;
    $("w-title").textContent = isNew ? "أهلاً بك في لُغتي 🎉" : "أهلاً بعودتك 👋";
    $("w-sub").textContent = isNew ? "أنشأنا حسابك وحفظنا فيه ما لديك" : "كل محفوظاتك وإعداداتك جاهزة";
    $("w-stat").textContent = "تم ✓ نفتح لُغتي الآن…";
    $("w-prog").classList.add("done");
    await sleep(Math.max(0, 1300 - (Date.now() - t0)));
    if (!cancelled) go();
  } catch (e) {
    if (cancelled) return;
    $("w-prog").classList.add("done");
    $("w-stat").textContent = "";
    showErr($("w-err"), errorMessage(e));
    const b = $("btn-continue");
    b.textContent = "إعادة المحاولة";
    b.style.display = "flex";
  }
}
$("btn-continue").addEventListener("click", () => retryUser && welcome(retryUser));

$("btn-switch").addEventListener("click", async () => {
  cancelled = true;
  await signOutAll();
  if ((localStorage.getItem("lughaty-session") || "").indexOf("Google:") === 0) wipeLocal(true);
  hideErr($("err"));
  show("login");
});

/* ---------- البداية ---------- */
(async function boot() {
  if (!configured) {
    $("warn").classList.add("show");
    show("login");
    return;
  }
  let user = null;
  try {
    user = await Promise.race([currentUser(), sleep(7000).then(() => null)]);
  } catch { user = null; }
  if (user && !forceLogin) welcome(user);
  else show("login");
})();
