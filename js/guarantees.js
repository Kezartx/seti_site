(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var faqBtns = document.querySelectorAll('[data-faq-btn]');
    faqBtns.forEach(function (btn) {
      var item = btn.closest('.faq__item');
      var icon = item.querySelector('.faq__icon');
      btn.addEventListener('click', function () {
        var isOpen = item.classList.toggle('faq__item--open');
        btn.setAttribute('aria-expanded', String(isOpen));
        if (icon) {
          icon.textContent = isOpen ? '−' : '+';
        }
      });
    });
  });
})();
