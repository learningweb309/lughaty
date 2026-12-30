/* لُغتي — طبقة الحساب والمزامنة السحابية (Firebase Auth + Firestore — مجاني بالكامل)
   تُستخدم في صفحة الدخول (index.html) وفي التطبيق (app.html).
   بنية البيانات:  users/{uid}  (وثيقة الملف الشخصي)
                   users/{uid}/kv/{lughaty-key}  ← { v: "قيمة localStorage كنص", t: وقت }  */
import { firebaseConfig, isConfigured } from "./firebase-config.js";

const FB = "https://www.gstatic.com/firebasejs/10.14.1/";
export const configured = isConfigured();

const SKIP = {
  "lughaty-session": 1,
  "lughaty-accounts": 1,
  "lughaty-text-tm-v1": 1,
  "lughaty-speed-scoped": 1,
};
export const eligible = (k) => typeof k === "string" && k.indexOf("lughaty-") === 0 && !SKIP[k];
export const localKeys = () => {
  const out = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (eligible(k)) out.push(k);
  }
  return out;
};
export const sessionKeyFor = (email) =>
  "Google:" + String(email || "user").trim().toLowerCase().replace(/\s+/g, "-");

let fb = null;
export async function init() {
  if (fb) return fb;
  if (!configured) {
    const e = new Error("not-configured");
    e.code = "app/not-configured";
    throw e;
  }
  const [app, auth, fs] = await Promise.all([
    import(FB + "firebase-app.js"),
    import(FB + "firebase-auth.js"),
    import(FB + "firebase-firestore.js"),
  ]);
  const a = app.initializeApp(firebaseConfig);
  fb = { A: auth, F: fs, auth: auth.getAuth(a), db: fs.getFirestore(a) };
  return fb;
}

/** ينتظر أول حالة دخول (مستخدم أو null) */
export async function currentUser() {
  const { A, auth } = await init();
  await auth.authStateReady?.();
  if (auth.authStateReady) return auth.currentUser;
  return new Promise((res) => {
    const un = A.onAuthStateChanged(auth, (u) => { un(); res(u); });
  });
}

export async function signInGoogle() {
  const { A, auth } = await init();
  const provider = new A.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  try {
    const r = await A.signInWithPopup(auth, provider);
    return r.user;
  } catch (e) {
    if (e && (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment")) {
      await A.signInWithRedirect(auth, provider);
      return null; // ستعود الصفحة بعد التحويل
    }
    throw e;
  }
}

const rd = (k, d) => {
  try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; }
};

/** يسجّل نسخة الحساب محلياً بالصيغة التي يفهمها التطبيق الأصلي */
function registerLocalAccount(user) {
  const key = sessionKeyFor(user.email);
  const email = user.email || "";
  const accounts = {};
  accounts[key] = {
    provider: "Google",
    name: user.displayName || email.split("@")[0] || "مستخدم",
    email,
    picture: user.photoURL || "",
    data: {
      saved: rd("lughaty-saved", []),
      phrases: rd("lughaty-saved-phrases", []),
      rules: rd("lughaty-saved-rules", []),
      mic: rd("lughaty-mic-attempts", {}),
      settings: rd("lughaty-settings", {}),
    },
    createdAt: Date.now(),
  };
  localStorage.setItem("lughaty-accounts", JSON.stringify(accounts));
  localStorage.setItem("lughaty-session", key);
}

/** يربط المستخدم: يسحب بياناته من السحابة (أو يرفع بيانات الزائر لأول مرة) ثم يجهّز الجلسة */
export async function connectAccount(user) {
  const { F, db } = await init();
  const key = sessionKeyFor(user.email);
  const prev = localStorage.getItem("lughaty-session") || "";
  // حساب آخر كان مسجّلاً على نفس الجهاز: لا نخلط بياناته مع هذا الحساب
  if (prev.indexOf("Google:") === 0 && prev !== key) wipeLocal(false);

  const uref = F.doc(db, "users", user.uid);
  const snap = await F.getDoc(uref);
  let isNew = true;
  window.__lgMute = true;
  try {
    if (snap.exists() && snap.data().initialized) {
      isNew = false;
      const kv = await F.getDocs(F.collection(db, "users", user.uid, "kv"));
      const cloud = {};
      kv.forEach((d) => { const v = d.data().v; if (typeof v === "string") cloud[d.id] = v; });
      localKeys().forEach((k) => { if (!(k in cloud)) localStorage.removeItem(k); });
      Object.keys(cloud).forEach((k) => { if (eligible(k)) localStorage.setItem(k, cloud[k]); });
      F.setDoc(uref, {
        lastLogin: F.serverTimestamp(), name: user.displayName || "", photo: user.photoURL || "",
      }, { merge: true }).catch(() => {});
    } else {
      // أول دخول: ارفع ما لدى الزائر على هذا الجهاز (إن وجد) إلى الحساب
      await pushKeys(user, localKeys());
      await F.setDoc(uref, {
        initialized: true, email: user.email || "", name: user.displayName || "",
        photo: user.photoURL || "", createdAt: F.serverTimestamp(), lastLogin: F.serverTimestamp(),
      }, { merge: true });
    }
    registerLocalAccount(user);
  } finally {
    window.__lgMute = false;
  }
  return { isNew };
}

/** يرفع (أو يحذف) مفاتيح محددة إلى حساب المستخدم */
export async function pushKeys(user, keys) {
  const { F, db } = await init();
  let failed = 0;
  for (const k of keys) {
    if (!eligible(k)) continue;
    const v = localStorage.getItem(k);
    const ref = F.doc(db, "users", user.uid, "kv", k);
    try {
      if (v === null) await F.deleteDoc(ref);
      else if (v.length > 900000) failed++; // حد Firestore ~1MB للوثيقة
      else await F.setDoc(ref, { v, t: F.serverTimestamp() });
    } catch (e) {
      if (e && e.code === "permission-denied") throw e;
      failed++;
    }
  }
  return failed;
}

/** يمسح بيانات المستخدم المحلية (بعد حفظها في السحابة) */
export function wipeLocal(keepSettings = true) {
  window.__lgMute = true;
  try {
    localKeys().forEach((k) => { if (!(keepSettings && k === "lughaty-settings")) localStorage.removeItem(k); });
    localStorage.removeItem("lughaty-accounts");
    localStorage.setItem("lughaty-session", "guest");
  } finally {
    window.__lgMute = false;
  }
}

export async function signOutAll() {
  try {
    const { A, auth } = await init();
    await A.signOut(auth);
  } catch { /* غير مهيأ أو بلا اتصال */ }
}

export const errorMessage = (e) => {
  const c = (e && e.code) || "";
  if (c === "app/not-configured") return "لم يُربط الموقع بـ Firebase بعد. افتح js/firebase-config.js والصق إعدادات مشروعك (الخطوات في SETUP-AR.md).";
  if (c === "auth/unauthorized-domain") return "هذا النطاق غير مضاف في Firebase. أضف «" + location.hostname + "» في Authentication ← Settings ← Authorized domains.";
  if (c === "auth/operation-not-allowed") return "دخول جوجل غير مفعّل في Firebase. فعّله من Authentication ← Sign-in method ← Google.";
  if (c === "auth/network-request-failed") return "تعذّر الاتصال بالإنترنت. تحقّق من الشبكة وحاول مرة أخرى.";
  if (c === "permission-denied") return "قواعد Firestore لم تُنشر بعد. الصق محتوى firestore.rules في Firestore ← Rules ثم اضغط Publish.";
  if (c === "auth/internal-error" || c === "auth/invalid-api-key") return "إعدادات Firebase غير صحيحة. راجع القيم في js/firebase-config.js.";
  return "تعذّر تسجيل الدخول (" + (c || (e && e.message) || "خطأ غير معروف") + "). حاول مرة أخرى.";
};
