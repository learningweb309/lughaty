/* ============================================================
   لُغتي — أيقونات SVG حقيقية (تعمل بالضغط وبدون أي اعتماد خارجي)
   ============================================================ */

const ICON_SPRITE = `
<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false">
  <symbol id="ic-heart" viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/></symbol>
  <symbol id="ic-heart-fill" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/></symbol>
  <symbol id="ic-search" viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="7.2"/><path d="m16.2 16.2 5 5"/></symbol>
  <symbol id="ic-mic" viewBox="0 0 24 24"><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><path d="M12 18v3.5"/><path d="M8.5 21.5h7"/></symbol>
  <symbol id="ic-download" viewBox="0 0 24 24"><path d="M12 3.5v11"/><path d="m7.5 10 4.5 4.5 4.5-4.5"/><path d="M4.5 19.5h15"/></symbol>
  <symbol id="ic-word" viewBox="0 0 24 24"><path d="M14 3H7.5A2.5 2.5 0 0 0 5 5.5v13A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V8l-5-5Z"/><path d="M14 3v5h5"/><path d="m8.5 12 1.2 4 1.3-3 1.3 3 1.2-4"/></symbol>
  <symbol id="ic-text-file" viewBox="0 0 24 24"><path d="M14 3H7.5A2.5 2.5 0 0 0 5 5.5v13A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V8l-5-5Z"/><path d="M14 3v5h5"/><path d="M8.5 13h7"/><path d="M8.5 16.5h5"/></symbol>
  <symbol id="ic-file-up" viewBox="0 0 24 24"><path d="M14 3H7.5A2.5 2.5 0 0 0 5 5.5v13A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V8l-5-5Z"/><path d="M14 3v5h5"/><path d="M12 18v-6"/><path d="m9.5 14.5 2.5-2.5 2.5 2.5"/></symbol>
  <symbol id="ic-image" viewBox="0 0 24 24"><rect x="3" y="4.5" width="18" height="15" rx="2.6"/><circle cx="8.6" cy="9.6" r="1.6"/><path d="m4 17 4.8-4.6a2 2 0 0 1 2.7 0l3 2.9"/><path d="m14.6 14.3 1.6-1.5a2 2 0 0 1 2.7 0L21 15"/></symbol>
  <symbol id="ic-file" viewBox="0 0 24 24"><path d="M14 3H7.5A2.5 2.5 0 0 0 5 5.5v13A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V8l-5-5Z"/><path d="M14 3v5h5"/></symbol>
  <symbol id="ic-cloud" viewBox="0 0 24 24"><path d="M7 18.5a4.2 4.2 0 0 1-.6-8.4 5.6 5.6 0 0 1 10.8-1.3A4.1 4.1 0 0 1 17.6 18.5H7Z"/></symbol>
  <symbol id="ic-swap" viewBox="0 0 24 24"><path d="M7 8h11l-3-3"/><path d="M17 16H6l3 3"/></symbol>
  <symbol id="ic-copy" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2.4"/><path d="M15 6.5V5.6A2.6 2.6 0 0 0 12.4 3H6.6A2.6 2.6 0 0 0 4 5.6v5.8A2.6 2.6 0 0 0 6.6 14h.9"/></symbol>
  <symbol id="ic-paste" viewBox="0 0 24 24"><rect x="5" y="4.5" width="14" height="16" rx="2.5"/><path d="M9.5 4.5V3.6A1.6 1.6 0 0 1 11.1 2h1.8a1.6 1.6 0 0 1 1.6 1.6v.9"/><path d="M9 11h6"/><path d="M9 15h4"/></symbol>
  <symbol id="ic-check-done" viewBox="0 0 24 24"><path d="m4.5 12.5 5 5 10-11"/></symbol>
  <symbol id="ic-sparkles" viewBox="0 0 24 24"><path d="M11 3.5l1.6 4.1 4.1 1.6-4.1 1.6L11 15l-1.6-4.2L5.3 9.2l4.1-1.6L11 3.5Z"/><path d="M17.6 14.4l.9 2.2 2.2.9-2.2.9-.9 2.2-.9-2.2-2.2-.9 2.2-.9.9-2.2Z"/></symbol>
  <symbol id="ic-history" viewBox="0 0 24 24"><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1"/><path d="M3.2 4.4v4.2h4.2"/><path d="M12 7.8V12l3 1.9"/></symbol>
  <symbol id="ic-turtle" viewBox="0 0 24 24"><path d="M12 4.5c-4.2 0-7.6 3-7.6 6.7 0 1.6.7 3 1.9 4.1h11.4c1.2-1.1 1.9-2.5 1.9-4.1 0-3.7-3.4-6.7-7.6-6.7Z"/><path d="M4.4 11.2h15.2"/><path d="M8.6 15.3 7 19"/><path d="M15.4 15.3 17 19"/><circle cx="12" cy="8.6" r="1"/></symbol>
  <symbol id="ic-rabbit" viewBox="0 0 24 24"><path d="M9.2 4.2c.9 1.6 1.4 3.4 1.4 5.2"/><path d="M14.8 4.2c-.9 1.6-1.4 3.4-1.4 5.2"/><path d="M12 9.4a5.1 5.1 0 1 0 0 10.2 5.1 5.1 0 0 0 0-10.2Z"/><circle cx="10.3" cy="13.4" r=".7" fill="currentColor" stroke="none"/><circle cx="13.7" cy="13.4" r=".7" fill="currentColor" stroke="none"/></symbol>
  <symbol id="ic-speaker" viewBox="0 0 24 24"><path d="M11 5 6.5 8.7H3v6.6h3.5L11 19V5Z"/><path d="M15 9.2a4 4 0 0 1 0 5.6"/><path d="M18 6.4a8 8 0 0 1 0 11.2"/></symbol>
  <symbol id="ic-sparkle" viewBox="0 0 24 24"><path d="M12 3.2l1.9 4.9 4.9 1.9-4.9 1.9L12 16.8l-1.9-4.9L5.2 10l4.9-1.9L12 3.2Z"/><path d="M18.6 15.4l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z"/></symbol>
  <symbol id="ic-arrow-ur" viewBox="0 0 24 24"><path d="M7 17 17 7"/><path d="M8.5 7H17v8.5"/></symbol>
  <symbol id="ic-arrow-ul" viewBox="0 0 24 24"><path d="M17 17 7 7"/><path d="M15.5 7H7v8.5"/></symbol>
  <symbol id="ic-arrow-down" viewBox="0 0 24 24"><path d="M12 5v14"/><path d="m5.5 12.5 6.5 6.5 6.5-6.5"/></symbol>
  <symbol id="ic-arrow-left" viewBox="0 0 24 24"><path d="M19 12H5"/><path d="m11.5 5.5-6.5 6.5 6.5 6.5"/></symbol>
  <symbol id="ic-arrow-right" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12.5 5.5 6.5 6.5-6.5 6.5"/></symbol>
  <symbol id="ic-menu" viewBox="0 0 24 24"><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></symbol>
  <symbol id="ic-settings" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09A1.7 1.7 0 0 0 15 4.6a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.26.6.85 1 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1z"/></symbol>
  <symbol id="ic-close" viewBox="0 0 24 24"><path d="m6 6 12 12"/><path d="m18 6-12 12"/></symbol>
  <symbol id="ic-grid" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/></symbol>
  <symbol id="ic-target" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8" fill="currentColor"/></symbol>
  <symbol id="ic-book" viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5V5.5Z"/><path d="M19 18v3H6.5A2.5 2.5 0 0 1 4 18.5"/></symbol>
  <symbol id="ic-graduation" viewBox="0 0 24 24"><path d="M2.8 9 12 4.5 21.2 9 12 13.5 2.8 9Z"/><path d="M6.5 11v4.6c0 1.6 2.5 2.9 5.5 2.9s5.5-1.3 5.5-2.9V11"/><path d="M21.2 9v5.2"/></symbol>
  <symbol id="ic-scales" viewBox="0 0 24 24"><path d="M12 4v16"/><path d="M6 20h12"/><path d="M4 8h16"/><path d="M4 8 1.8 14a3 3 0 0 0 4.4 0L4 8Z"/><path d="M20 8l-2.2 6a3 3 0 0 0 4.4 0L20 8Z"/></symbol>
  <symbol id="ic-check" viewBox="0 0 24 24"><path d="m4.5 12.5 5 5 10-11"/></symbol>
  <symbol id="ic-chevron-up" viewBox="0 0 24 24"><path d="m6 14.5 6-6 6 6"/></symbol>
  <symbol id="ic-chevron-down" viewBox="0 0 24 24"><path d="m6 9.5 6 6 6-6"/></symbol>
  <symbol id="ic-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3.2 2"/></symbol>
  <symbol id="ic-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.4 2.4 3.6 5.4 3.6 8.5S14.4 18.1 12 20.5c-2.4-2.4-3.6-5.4-3.6-8.5S9.6 5.9 12 3.5Z"/></symbol>
  <symbol id="ic-shield" viewBox="0 0 24 24"><path d="M12 3.2 19 6v5.4c0 4.3-2.8 7.5-7 9.4-4.2-1.9-7-5.1-7-9.4V6l7-2.8Z"/><path d="m9 12 2.2 2.2L15.5 10"/></symbol>
  <symbol id="ic-leaf" viewBox="0 0 24 24"><path d="M5 19c0-7 5-12 14-12 0 8-5 12-10.5 12H5Z"/><path d="M5 19c2-4.5 5-7 9-8.5"/></symbol>
  <symbol id="ic-palette" viewBox="0 0 24 24"><path d="M12 3.5a8.5 8.5 0 0 0 0 17c1.3 0 2-.9 2-1.9 0-1.4-1.3-1.7-1.3-2.8 0-.8.7-1.4 1.6-1.4h1.9a4.3 4.3 0 0 0 4.3-4.3c0-3.6-3.7-6.6-8.5-6.6Z"/><circle cx="7.6" cy="10.4" r="1.1" fill="currentColor" stroke="none"/><circle cx="11" cy="7.4" r="1.1" fill="currentColor" stroke="none"/><circle cx="15.4" cy="8.4" r="1.1" fill="currentColor" stroke="none"/></symbol>
  <symbol id="ic-bolt" viewBox="0 0 24 24"><path d="M13.2 3 6 13.2h4.6L9.8 21 18 10.4h-4.9L13.2 3Z"/></symbol>
  <symbol id="ic-chart" viewBox="0 0 24 24"><path d="M4 20V4"/><path d="M4 20h16"/><path d="M8 20v-6"/><path d="M12.5 20V9"/><path d="M17 20v-9.5"/></symbol>
  <symbol id="ic-briefcase" viewBox="0 0 24 24"><rect x="3" y="7.5" width="18" height="12.5" rx="2.4"/><path d="M9 7.5V5.8A1.8 1.8 0 0 1 10.8 4h2.4A1.8 1.8 0 0 1 15 5.8v1.7"/><path d="M3 12.5h18"/></symbol>
  <symbol id="ic-cart" viewBox="0 0 24 24"><circle cx="9.5" cy="19" r="1.4"/><circle cx="17.5" cy="19" r="1.4"/><path d="M3 4h2.2l2.3 10.4h10L20 7H6"/></symbol>
  <symbol id="ic-plane" viewBox="0 0 24 24"><path d="M3 13.5 21 4.5l-4.3 8.2 1.6 8-3.3-5.6-6.2 3 .8-4.2L3 13.5Z"/></symbol>
  <symbol id="ic-wrench" viewBox="0 0 24 24"><path d="M14.5 3.5a5 5 0 0 0-4.9 8.2L3.8 17.5a2 2 0 0 0 2.8 2.8l5.8-5.8A5 5 0 0 0 20.5 9.4l-3.1 3.1-2.5-.6-.6-2.5 2.7-2.7a5 5 0 0 0-2.5-3.2Z"/></symbol>
  <symbol id="ic-camera" viewBox="0 0 24 24"><path d="M3.5 8.5h3l1.4-2h8.2l1.4 2h3v10.5h-17V8.5Z"/><circle cx="12" cy="13.3" r="3.2"/></symbol>
  <symbol id="ic-music" viewBox="0 0 24 24"><circle cx="7" cy="17.5" r="2.5"/><circle cx="18" cy="15.5" r="2.5"/><path d="M9.5 17.5V6.5l11-2v11"/></symbol>
  <symbol id="ic-film" viewBox="0 0 24 24"><rect x="3" y="4.5" width="18" height="15" rx="2.2"/><path d="M3 9.5h18"/><path d="M3 14.5h18"/><path d="M8 4.5v15"/><path d="M16 4.5v15"/></symbol>
  <symbol id="ic-brain" viewBox="0 0 24 24"><path d="M9.5 4.5A3 3 0 0 0 6.6 8 3.2 3.2 0 0 0 5 13.7a3 3 0 0 0 1.7 4.6A3 3 0 0 0 12 19.5V6.4a2 2 0 0 0-2.5-1.9Z"/><path d="M14.5 4.5A3 3 0 0 1 17.4 8a3.2 3.2 0 0 1 1.6 5.7 3 3 0 0 1-1.7 4.6A3 3 0 0 1 12 19.5"/></symbol>
  <symbol id="ic-gamepad" viewBox="0 0 24 24"><rect x="2.5" y="7.5" width="19" height="9.5" rx="4.5"/><path d="M7.5 10.5v3.5"/><path d="M5.8 12.2h3.4"/><circle cx="16" cy="11.4" r=".9" fill="currentColor" stroke="none"/><circle cx="18.2" cy="13.4" r=".9" fill="currentColor" stroke="none"/></symbol>
  <symbol id="ic-mug" viewBox="0 0 24 24"><path d="M4.5 8.5h11v6.5a4 4 0 0 1-4 4h-3a4 4 0 0 1-4-4V8.5Z"/><path d="M15.5 10h2a2.5 2.5 0 0 1 0 5h-2"/><path d="M8 3.5v2"/><path d="M11.5 3.5v2"/></symbol>
  <symbol id="ic-cloud" viewBox="0 0 24 24"><path d="M7 18.5h10.2a3.8 3.8 0 0 0 .4-7.6A5.6 5.6 0 0 0 7.3 9.4 4.5 4.5 0 0 0 7 18.5Z"/></symbol>
  <symbol id="ic-chip" viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3.5v3.5M14 3.5v3.5M10 17v3.5M14 17v3.5M3.5 10H7M3.5 14H7M17 10h3.5M17 14h3.5"/></symbol>
  <symbol id="ic-pin" viewBox="0 0 24 24"><path d="M12 21s6.5-6 6.5-11a6.5 6.5 0 0 0-13 0C5.5 15 12 21 12 21Z"/><circle cx="12" cy="10" r="2.4"/></symbol>
  <symbol id="ic-lock" viewBox="0 0 24 24"><rect x="4.5" y="10.5" width="15" height="9.5" rx="2.4"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></symbol>
  <symbol id="ic-mic" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="10.5" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><path d="M12 18v3"/></symbol>
  <symbol id="ic-translate" viewBox="0 0 24 24"><path d="M3.5 5.5h8"/><path d="M7.5 5.5v1.2c0 3.4-1.7 6-4 7.6"/><path d="M5 9.5c.9 2.2 2.8 3.9 5 4.6"/><path d="M12.5 20.5 17 9.5l4.5 11"/><path d="M14.2 17h5.6"/></symbol>
  <symbol id="ic-layers" viewBox="0 0 24 24"><path d="m12 3.5 8.5 4.6L12 12.7 3.5 8.1 12 3.5Z"/><path d="m4.6 12.4 7.4 4 7.4-4"/><path d="m4.6 16.6 7.4 4 7.4-4"/></symbol>
  <symbol id="ic-compass" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="m15.2 8.8-1.9 4.5-4.5 1.9 1.9-4.5 4.5-1.9Z"/></symbol>
  <symbol id="ic-users" viewBox="0 0 24 24"><circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5"/><path d="M16 5.8a3 3 0 0 1 0 5.9"/><path d="M17.5 14.8c2 .6 3.5 2.3 3.5 4.7"/></symbol>
  <symbol id="ic-flag" viewBox="0 0 24 24"><path d="M6 21V4"/><path d="M6 4.5h11l-1.6 3.6L17 11.7H6"/></symbol>
  <symbol id="ic-star-fill" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="m12 3.6 2.6 5.4 5.9.8-4.3 4.1 1.1 5.8L12 17l-5.3 2.7L7.8 14 3.5 9.8l5.9-.8L12 3.6Z"/></symbol>
  <symbol id="ic-plus" viewBox="0 0 24 24"><path d="M12 5v14"/><path d="M5 12h14"/></symbol>
  <symbol id="ic-shuffle" viewBox="0 0 24 24"><path d="M4 7h3.5l3 4.5"/><path d="M4 17h3.5l9-12H20"/><path d="M4 12h3"/><path d="m17 3 3 2-3 2"/><path d="m17 19 3-2-3-2"/><path d="M15 11.5l4.5 6H20"/></symbol>
  <symbol id="ic-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r=".9" fill="currentColor" stroke="none"/></symbol>
  <symbol id="ic-calendar" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M7.5 3v4M16.5 3v4M3.5 9.5h17M8 13h.01M12 13h.01M16 13h.01M8 16.5h.01M12 16.5h.01"/></symbol>
</svg>`;

/* حقن الـsprite في الصفحة قبل أي شيء */
(function injectIcons(){
  const holder = document.createElement('div');
  holder.innerHTML = ICON_SPRITE.trim();
  document.body.insertBefore(holder.firstChild.cloneNode(true), document.body.firstChild);
})();

/* دالة إنشاء أيقونة قابلة للاستخدام داخل القوالب */
const icon = (name, cls = '') => `<svg class="ic ${cls}" aria-hidden="true" focusable="false"><use href="#ic-${name}"></use></svg>`;

/* خريطة أيقونات المجالات */
const CATEGORY_ICONS = {
  daily:'mug', business:'briefcase', technology:'chip', health:'shield', science:'brain',
  education:'graduation', travel:'plane', food:'mug', nature:'leaf', art:'palette',
  law:'scales', engineering:'wrench', sports:'target', finance:'chart', media:'mic',
  space:'compass', marketing:'bolt', hr:'users', realestate:'pin', cars:'wrench',
  defense:'shield', fashion:'sparkle', animals:'leaf', trades:'wrench', music:'music',
  cinema:'film', psychology:'brain', shopping:'cart', hospitality:'mug',
  agriculture:'leaf', electronics:'chip', basics:'book', government:'scales',
  oilgas:'bolt', military:'shield', aviation:'plane', umrah:'compass', social:'globe',
  gaming:'gamepad', photography:'camera', climate:'cloud'
};

/* خريطة أيقونات أبواب التعبيرات */
const PHRASE_ICONS = {
  greet:'users', smalltalk:'mug', shop:'cart', food:'mug', travel:'plane',
  directions:'compass', work:'briefcase', phone:'mic', emergency:'shield',
  feelings:'heart', opinion:'translate', time:'clock', polite:'sparkle',
  idioms:'sparkle', business:'chart', study:'book', interview:'briefcase',
  university:'graduation', service:'users', doctor:'shield', bank:'chart',
  umrah:'compass', occasions:'star-fill', compliments:'heart'
};

/* خريطة أيقونات أبواب القواعد */
const GRAMMAR_ICONS = {
  tenses:'clock', pos:'layers', nouns:'book', adjadv:'chart', modals:'lock',
  conditionals:'shuffle', prep:'pin', sentence:'layers', mistakes:'info',
  writing:'book', pronunciation:'mic'
};
const ruleIcon = id => icon(GRAMMAR_ICONS[id] || 'book');

const catIcon = id => icon(CATEGORY_ICONS[id] || 'book');
const phraseIcon = id => icon(PHRASE_ICONS[id] || 'sparkle');
