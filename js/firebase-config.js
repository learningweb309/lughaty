/* ============================================================
   إعدادات Firebase — الملف الوحيد الذي تحتاج تعديله
   ------------------------------------------------------------
   1) افتح https://console.firebase.google.com وأنشئ مشروعاً مجانياً
   2) Project settings ⚙️ → Your apps → Web (</>) → انسخ قيم firebaseConfig
   3) الصق القيم هنا مكان كلمات PASTE_...
   (التفاصيل الكاملة في ملف الخطوات: SETUP-AR.md)
   ملاحظة: هذه القيم عامة (Public) وليست أسراراً، الحماية تتم عبر قواعد Firestore.
   ============================================================ */
export const firebaseConfig = {
  apiKey: "AIzaSyDeX0HAqfdj54seUUDif1GFrp6k2KlkQ38",
  authDomain: "lughaty-b620f.firebaseapp.com",
  projectId: "lughaty-b620f",
  storageBucket: "lughaty-b620f.firebasestorage.app",
  messagingSenderId: "186590284170",
  appId: "1:186590284170:web:cba4aa585e401750b0a073",
};

export const isConfigured = () =>
  !!firebaseConfig.apiKey && !String(firebaseConfig.apiKey).startsWith("PASTE") &&
  !String(firebaseConfig.projectId).startsWith("PASTE");
