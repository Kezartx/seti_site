(function () {
  'use strict';

  var toastTimer;

  window.showSetiToast = function (message) {
    var toast = document.getElementById('seti-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('toast--visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('toast--visible');
    }, 4000);
  };

  function setFieldError(input, message) {
    if (!input) return;
    var field = input.closest('.form-field');
    var errorEl = field ? field.querySelector('.form-field__error') : null;
    if (!errorEl && field) {
      errorEl = document.createElement('p');
      errorEl.className = 'form-field__error';
      if (input.id) {
        errorEl.id = input.id + '-error';
        input.setAttribute('aria-describedby', errorEl.id);
      }
      errorEl.hidden = true;
      field.appendChild(errorEl);
    }
    if (message) {
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.removeAttribute('aria-invalid');
    }
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.hidden = !message;
    }
  }

  window.toggleRequestModal = function (isOpen, presetTopic) {
    var modal = document.getElementById('request-modal');
    if (!modal) return;
    if (isOpen) {
      var topicInput = document.getElementById('modal-topic');
      if (topicInput) {
        topicInput.value = presetTopic || topicInput.defaultValue;
      }
      if (!modal.open) modal.showModal();
    } else if (modal.open) {
      modal.querySelectorAll('.form-field__input').forEach(function (input) {
        setFieldError(input, '');
      });
      modal.close();
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    var burgerBtn = document.getElementById('header-burger');
    var headerNav = document.getElementById('header-nav');
    if (burgerBtn && headerNav) {
      function setMenuOpen(isOpen) {
        headerNav.classList.toggle('header__nav--open', isOpen);
        burgerBtn.setAttribute('aria-expanded', String(isOpen));
      }

      burgerBtn.addEventListener('click', function () {
        setMenuOpen(burgerBtn.getAttribute('aria-expanded') === 'false');
      });
      document.addEventListener('click', function (e) {
        if (!e.target.closest('.header') || e.target.closest('.header__link, [data-open-modal]')) {
          setMenuOpen(false);
        }
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !e.defaultPrevented && headerNav.classList.contains('header__nav--open')) {
          setMenuOpen(false);
          burgerBtn.focus();
        }
      });
      window.addEventListener('resize', function () {
        if (headerNav.classList.contains('header__nav--open') && !burgerBtn.getClientRects().length) {
          setMenuOpen(false);
        }
      });
      window.addEventListener('hashchange', function () {
        setMenuOpen(false);
      });
    }

    var openModalBtns = document.querySelectorAll('[data-open-modal]');
    openModalBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var topic = btn.getAttribute('data-open-modal') || 'Консультация инженера';
        window.toggleRequestModal(true, topic);
      });
    });

    var closeModalBtn = document.getElementById('modal-close');
    var modal = document.getElementById('request-modal');
    if (closeModalBtn) {
      closeModalBtn.addEventListener('click', function () {
        window.toggleRequestModal(false);
      });
    }
    if (modal) {
      var startedOnBackdrop = false;
      modal.addEventListener('pointerdown', function (e) {
        startedOnBackdrop = e.target === modal;
      });
      modal.addEventListener('click', function (e) {
        if (startedOnBackdrop && e.target === modal) {
          window.toggleRequestModal(false);
        }
      });
    }

    function formatPhoneMask(raw) {
      var digits = raw.replace(/\D/g, '');
      if (!digits) return '';
      if (digits[0] === '8' || digits[0] === '7') {
        digits = '7' + digits.slice(1);
      } else {
        digits = '7' + digits;
      }
      digits = digits.slice(0, 11);
      var out = '+7';
      if (digits.length > 1) out += ' (' + digits.slice(1, 4);
      if (digits.length >= 4) out += ') ' + digits.slice(4, 7);
      if (digits.length >= 7) out += '-' + digits.slice(7, 9);
      if (digits.length >= 9) out += '-' + digits.slice(9, 11);
      return out;
    }

    document.querySelectorAll('input[type="tel"]').forEach(function (telInput) {
      telInput.addEventListener('input', function () {
        var formatted = formatPhoneMask(telInput.value);
        telInput.value = formatted;
      });
    });

    document.querySelectorAll('[data-demo-request]').forEach(function (form) {
      var nameInput = form.querySelector('[data-request-name]');
      var phoneInput = form.querySelector('input[type="tel"]');
      var consentInput = form.querySelector('[data-request-consent]');
      var status = form.querySelector('[role="status"]');

      form.setAttribute('novalidate', '');

      form.addEventListener('input', function (e) {
        if (e.target === nameInput || e.target === phoneInput) {
          e.target.setCustomValidity('');
          setFieldError(e.target, '');
        }
        if (e.target === consentInput && consentInput.closest('.form-consent')) {
          consentInput.closest('.form-consent').classList.remove('form-consent--invalid');
        }
        if (status) status.textContent = '';
      });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var phone = phoneInput ? phoneInput.value.trim() : '';
        var digitCount = phone.replace(/\D/g, '').length;
        var validName = Boolean(nameInput && nameInput.value.trim());
        var validPhone = /^\+?[\d\s().-]+$/.test(phone) && digitCount >= 7 && digitCount <= 15;
        var validConsent = !consentInput || consentInput.checked;

        var nameMsg = validName ? '' : 'Укажите имя или название организации.';
        var phoneMsg = validPhone ? '' : 'Укажите номер телефона из 7–15 цифр.';

        setFieldError(nameInput, nameMsg);
        setFieldError(phoneInput, phoneMsg);
        if (consentInput && consentInput.closest('.form-consent')) {
          consentInput.closest('.form-consent').classList.toggle('form-consent--invalid', !validConsent);
        }

        if (!validName || !validPhone || !validConsent) {
          if (!validName && nameInput) {
            nameInput.focus();
          } else if (!validPhone && phoneInput) {
            phoneInput.focus();
          } else if (!validConsent && consentInput) {
            consentInput.focus();
          }
          return;
        }

        var message = 'Заявка принята! Инженер свяжется с вами в ближайшее время.';
        form.reset();
        if (status) {
          status.textContent = message;
        } else {
          window.toggleRequestModal(false);
          window.showSetiToast(message);
        }
      });
    });
  });
})();
