/* لُغتي — حارس الدخول + مراقب التخزين (سكربت عادي، يعمل قبل تشغيل التطبيق)
   1) إن لم يمرّ المستخدم بصفحة الدخول في هذه الجلسة يُحوَّل إليها.
   2) يراقب تغييرات مفاتيح lughaty-* في localStorage لتُرفع لاحقاً إلى حساب المستخدم. */
(function () {
  "use strict";
  try {
    if (!sessionStorage.getItem("lg-ready")) {
      var to = location.hash && location.hash.length > 2 ? "?to=" + encodeURIComponent(location.hash) : "";
      location.replace("index.html" + to);
      try { window.stop(); } catch (e) {}
      return;
    }
  } catch (e) { /* التخزين محجوب: نكمل كزائر */ }

  var SKIP = {
    "lughaty-session": 1,
    "lughaty-accounts": 1,
    "lughaty-text-tm-v1": 1, // ذاكرة ترجمة مؤقتة (كبيرة) تبقى على الجهاز فقط
    "lughaty-speed-scoped": 1
  };
  function eligible(k) {
    return typeof k === "string" && k.indexOf("lughaty-") === 0 && !SKIP[k];
  }
  window.__lgEligible = eligible;
  window.__lgDirty = {};
  window.__lgMute = false;

  function mark(k) {
    if (window.__lgMute || !eligible(k)) return;
    window.__lgDirty[k] = 1;
    if (typeof window.__lgOnDirty === "function") window.__lgOnDirty();
  }

  var P = Storage.prototype, _set = P.setItem, _rem = P.removeItem;
  P.setItem = function (k, v) {
    if (this !== window.localStorage) return _set.apply(this, arguments);
    var old = null;
    try { old = this.getItem(k); } catch (e) {}
    var r = _set.apply(this, arguments);
    if (old !== String(v)) mark(k);
    return r;
  };
  P.removeItem = function (k) {
    if (this !== window.localStorage) return _rem.apply(this, arguments);
    var had = this.getItem(k) !== null;
    var r = _rem.apply(this, arguments);
    if (had) mark(k);
    return r;
  };
})();
