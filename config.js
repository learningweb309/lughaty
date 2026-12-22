/* ============================================================================
   إعدادات لُغتي — عدّل هذا الملف فقط
   ----------------------------------------------------------------------------
   googleClientId: معرّف تطبيق جوجل (OAuth Client ID) لتفعيل تسجيل الدخول الحقيقي.
   طريقة الحصول عليه (دقيقتان):
     1) افتح https://console.cloud.google.com/apis/credentials
     2) Create Credentials ← OAuth client ID ← Web application
     3) في Authorized JavaScript origins أضف رابط موقعك، مثال:
        https://learningweb309.github.io
     4) انسخ الـ Client ID (ينتهي بـ .apps.googleusercontent.com) وضعه بالأسفل.
   لو تركته فارغاً يعمل الموقع بوضع تجريبي محلي (الحساب يُحفظ في المتصفح فقط).
   ========================================================================== */
window.LUGHATY_CONFIG = {
  googleClientId: ''
};
