(function () {
  'use strict';

  var OFFICES = {
    hq: {
      title: 'Центральный инженерный офис и отдел ПТО',
      address: 'г. Владимир, ул. Производственная, д. 14, корп. 2, офис 305',
      phone: '+7 999 777 66 55 (доб. 1 — расчёт смет)',
      email: 'pto@сети.tech',
      hours: 'Пн–Сб: 08:00–20:00, Вс — дежурный инженер по записи'
    },
    shop: {
      title: 'Сборочное производство щитового оборудования ВРУ/ГРЩ',
      address: 'г. Владимир, Промышленный проезд, д. 7, цех № 4',
      phone: '+7 999 777 66 55 (доб. 2 — цех сборки щитов)',
      email: 'shield@сети.tech',
      hours: 'Пн–Пт: 08:00–18:00 (экскурсия для заказчиков по записи)'
    },
    lab: {
      title: 'Передвижная электротехническая лаборатория «СЕТИ»',
      address: 'Выезд по всей Владимирской, Московской и соседним областям',
      phone: '+7 999 777 66 55 (доб. 3 — вызов электролаборатории)',
      email: 'lab@сети.tech',
      hours: 'Ежедневно: 08:00–21:00 (аварийные замеры 24/7)'
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    var officeBtns = document.querySelectorAll('[data-office]');
    var titleEl = document.getElementById('office-title');
    var addrEl = document.getElementById('office-address');
    var phoneEl = document.getElementById('office-phone');
    var emailEl = document.getElementById('office-email');
    var hoursEl = document.getElementById('office-hours');

    officeBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-office');
        var data = OFFICES[key];
        if (!data) return;

        officeBtns.forEach(function (button) {
          var active = button === btn;
          button.classList.toggle('contacts__office-btn--active', active);
          button.setAttribute('aria-pressed', String(active));
        });

        if (titleEl) titleEl.textContent = data.title;
        if (addrEl) addrEl.textContent = data.address;
        if (phoneEl) phoneEl.textContent = data.phone;
        if (emailEl) {
          emailEl.textContent = data.email;
          emailEl.href = 'mailto:' + data.email;
        }
        if (hoursEl) hoursEl.textContent = data.hours;
      });
    });

    var copyReqBtn = document.getElementById('copy-requisites-btn');
    var reqTextEl = document.getElementById('contacts-requisites-text');
    if (copyReqBtn && reqTextEl) {
      copyReqBtn.addEventListener('click', function () {
        var text = 'ООО «СЕТИ» — ' + reqTextEl.textContent.replace(/\s+/g, ' ').trim();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            window.showSetiToast('Реквизиты ООО «СЕТИ» скопированы.');
          });
        } else {
          window.showSetiToast(text);
        }
      });
    }
  });
})();
