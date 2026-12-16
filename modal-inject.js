/* نوافذ التفاصيل المشتركة — تُحقن في كل صفحة حتى تعمل البطاقات في أي مكان */
(function(){
  if(document.getElementById('wordModal')) return;
  const html = `
  <div class="modal-backdrop" id="wordModal" hidden>
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
      <button class="modal-close" data-close="wordModal" aria-label="إغلاق"><svg class="ic" aria-hidden="true"><use href="#ic-close"></use></svg></button>
      <div id="modalContent"></div>
    </div>
  </div>
  <div class="modal-backdrop" id="phraseModal" hidden>
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="phraseTitle">
      <button class="modal-close" data-close="phraseModal" aria-label="إغلاق"><svg class="ic" aria-hidden="true"><use href="#ic-close"></use></svg></button>
      <div id="phraseModalContent"></div>
    </div>
  </div>
  <div class="modal-backdrop" id="grammarModal" hidden>
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="grammarTitle">
      <button class="modal-close" data-close="grammarModal" aria-label="إغلاق"><svg class="ic" aria-hidden="true"><use href="#ic-close"></use></svg></button>
      <div id="grammarModalContent"></div>
    </div>
  </div>`;
  const holder = document.createElement('div');
  holder.innerHTML = html;
  while(holder.firstElementChild){ document.body.appendChild(holder.firstElementChild); }
})();
