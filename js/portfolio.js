(function () {
  'use strict';

  var PASSPORTS = {
    p1: {
      title: 'Сборка и монтаж ГРЩ 1250 А в логистическом комплексе',
      desc: 'Проектирование, сборка на медных шинах и пусконаладка главного распределительного щита с секционированием и АВР. Выполнена разработка рабочей документации ЭОМ, прокладка кабельных трасс в лотках и приёмо-сдаточные испытания электролабораторией.',
      meta: 'Категория: Промышленный электромонтаж • Сдан по акту КС-2/КС-3 • Гарантия: 5 лет',
      specs: [
        { label: 'Площадь', value: '4 800 м²' },
        { label: 'Мощность', value: '630 кВт' },
        { label: 'Срок работ', value: '24 дня' }
      ],
      details: [
        'Разработка рабочей документации ЭОМ',
        'Сборка ГРЩ 1250 А на медных шинах с АВР',
        'Монтаж кабельных трасс и лотков под ключ',
        'Протоколы испытаний электролаборатории'
      ],
      photos: [
        { src: 'images/project-grsh.jpg', alt: 'Распределительные шкафы с медными шинами' },
        { src: 'images/project-grsh-2.jpg', alt: 'Силовые автоматы и ошиновка внутри ГРЩ 1250 А' }
      ]
    },
    p2: {
      title: 'Возведение административно-офисного здания (3 200 м²)',
      desc: 'Полный строительный цикл: устройство монолитного железобетонного каркаса, монтаж структурного остекления, разводка магистральных электросетей, освещения и сдача приёмочной комиссии.',
      meta: 'Категория: Генподряд и строительство • Сдан по акту КС-2/КС-3 • Гарантия: 10 лет',
      specs: [
        { label: 'Площадь', value: '3 200 м²' },
        { label: 'Этажность', value: '5 этажей' },
        { label: 'Срок работ', value: '8 месяцев' }
      ],
      details: [
        'Монолитный железобетонный каркас',
        'Монтаж структурного фасадного остекления',
        'Магистральные и распределительные электросети',
        'Внутреннее освещение и ввод в эксплуатацию'
      ],
      photos: [
        { src: 'images/project-office.jpg', alt: 'Каркас административного здания на этапе строительства' },
        { src: 'images/project-office-2.jpg', alt: 'Готовое административно-офисное здание со структурным остеклением' }
      ]
    },
    p3: {
      title: 'Загородный коттедж 260 м² под ключ с инженерными сетями',
      desc: 'Устройство утеплённой шведской плиты (УШП), кладка стен из керамического блока с облицовкой камнем, монтаж фальцевой кровли, сборка щита на 48 модулей, скрытая разводка и архитектурная подсветка.',
      meta: 'Категория: Малоэтажное строительство и ЭОМ • Сдан по договору • Гарантия: 10 лет',
      specs: [
        { label: 'Площадь', value: '260 м²' },
        { label: 'Точек электрики', value: '185 шт.' },
        { label: 'Срок работ', value: '5 месяцев' }
      ],
      details: [
        'Монолитная плита УШП и стены из керамоблока',
        'Облицовка камнем и фальцевая кровля',
        'Скрытая разводка кабеля и щит на 48 модулей',
        'Архитектурная и ландшафтная подсветка'
      ],
      photos: [
        { src: 'images/project-cottage.jpg', alt: 'Строительство двухэтажного коттеджа с архитектурной подсветкой' },
        { src: 'images/project-cottage-2.jpg', alt: 'Готовый коттедж 260 м² с вечерней фасадной подсветкой' }
      ]
    },
    p4: {
      title: 'Реконструкция силовых электросетей машиностроительного цеха',
      desc: 'Демонтаж старой проводки без остановки производства, монтаж 1 400 п.м. металлических кабельных лотков, установка 6 силовых шкафов ШРС, подключение кран-балок и ЧПУ-станков.',
      meta: 'Категория: Промышленный электромонтаж • Сдан по акту КС-2/КС-3 • Гарантия: 5 лет',
      specs: [
        { label: 'Площадь', value: '2 900 м²' },
        { label: 'Мощность', value: '450 кВт' },
        { label: 'Срок работ', value: '30 дней' }
      ],
      details: [
        '1 400 п.м. металлических кабельных лотков',
        'Установка 6 силовых шкафов ШРС',
        'Подключение кран-балок и станков с ЧПУ',
        'Глубинный контур заземления и LED-освещение'
      ],
      photos: [
        { src: 'images/project-plant.jpg', alt: 'Силовые кабельные лотки и шкафы ШРС в производственном цехе' },
        { src: 'images/project-plant-2.jpg', alt: 'Подключение станка ЧПУ и кран-балки в цехе' }
      ]
    },
    p5: {
      title: 'Инженерная электрика и АВР с генератором для резиденции 410 м²',
      desc: 'Трёхфазный ввод 30 кВт, сборка силового распределительного щита с реле выбора фаз и стабилизацией, системой автоматического ввода резерва (ДГУ 25 кВ·А) и прокладка 3,8 км кабеля ППГнг(А)-HF.',
      meta: 'Категория: Частный электромонтаж • Исполнительная схема • Гарантия: 5 лет',
      specs: [
        { label: 'Площадь', value: '410 м²' },
        { label: 'Групп в щите', value: '64 линии' },
        { label: 'Срок работ', value: '18 дней' }
      ],
      details: [
        'Трёхфазный ввод 30 кВт и стабилизация фаз',
        'Щит на 64 группы с реле выбора фаз',
        'Автоматический запуск ДГУ 25 кВ·А (АВР)',
        'Неотключаемые линии и 3,8 км кабеля HF'
      ],
      photos: [
        { src: 'images/project-avr.jpg', alt: 'Щит автоматики и АВР загородной резиденции' },
        { src: 'images/project-avr-2.jpg', alt: 'Резервный дизель-генератор 25 кВ·А на бетонном основании' }
      ]
    },
    p6: {
      title: 'Складской терминал 1 850 м² с промышленными полами топпинг',
      desc: 'Устройство столбчатых фундаментов, монтаж стального каркаса и ограждающих сэндвич-панелей, заливка бетонного пола с упрочнённым верхним слоем (топпинг), монтаж докшеллеров и щитовой.',
      meta: 'Категория: Промышленное строительство • Сдан по акту КС-2/КС-3 • Гарантия: 10 лет',
      specs: [
        { label: 'Площадь', value: '1 850 м²' },
        { label: 'Высота потолка', value: '9,5 м' },
        { label: 'Срок работ', value: '4,5 месяца' }
      ],
      details: [
        'Столбчатые фундаменты и металлокаркас',
        'Сэндвич-панели и монтаж докшеллеров',
        'Промышленный бетонный пол с топпингом',
        'Щитовая и наружный контур освещения'
      ],
      photos: [
        { src: 'images/project-warehouse.jpg', alt: 'Фасад складского комплекса с докшеллерами' },
        { src: 'images/project-warehouse-2.jpg', alt: 'Внутреннее пространство склада с бетонными полами топпинг' }
      ]
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    var filterBtns = document.querySelectorAll('[data-portfolio-filter]');
    var cards = document.querySelectorAll('#portfolio-grid .project-card');
    var detailBtns = document.querySelectorAll('[data-project-detail]');

    var projectModal = document.getElementById('project-modal');
    var closeProjectModalBtn = document.getElementById('project-modal-close');
    var projectModalCta = document.getElementById('project-modal-cta');
    var pImg = document.getElementById('passport-img');
    var pPrev = document.getElementById('passport-prev');
    var pNext = document.getElementById('passport-next');
    var pCounter = document.getElementById('passport-counter');
    var pThumbs = document.getElementById('passport-thumbs');
    var pTitle = document.getElementById('passport-title');
    var pSpecs = document.getElementById('passport-specs');
    var pDesc = document.getElementById('passport-desc');
    var pDetails = document.getElementById('passport-details');
    var pMeta = document.getElementById('passport-meta');

    var currentPhotos = [];
    var currentPhotoIdx = 0;

    function renderPhoto(idx) {
      if (!currentPhotos.length || !pImg) return;
      currentPhotoIdx = (idx + currentPhotos.length) % currentPhotos.length;
      var item = currentPhotos[currentPhotoIdx];
      pImg.src = item.src;
      pImg.alt = item.alt;
      if (pCounter) {
        pCounter.textContent = (currentPhotoIdx + 1) + ' / ' + currentPhotos.length;
      }
      if (pThumbs) {
        pThumbs.querySelectorAll('.project-modal__thumb').forEach(function (thumb, i) {
          thumb.classList.toggle('project-modal__thumb--active', i === currentPhotoIdx);
        });
      }
    }

    function renderThumbs() {
      if (!pThumbs) return;
      pThumbs.innerHTML = '';
      currentPhotos.forEach(function (item, i) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'project-modal__thumb' + (i === 0 ? ' project-modal__thumb--active' : '');
        btn.setAttribute('aria-label', 'Фото ' + (i + 1) + ': ' + item.alt);
        var img = document.createElement('img');
        img.src = item.src;
        img.alt = '';
        btn.appendChild(img);
        btn.addEventListener('click', function () {
          renderPhoto(i);
        });
        pThumbs.appendChild(btn);
      });
    }

    function closeProjectModal() {
      if (projectModal && projectModal.open) {
        projectModal.close();
      }
    }

    if (pPrev) {
      pPrev.addEventListener('click', function () {
        renderPhoto(currentPhotoIdx - 1);
      });
    }

    if (pNext) {
      pNext.addEventListener('click', function () {
        renderPhoto(currentPhotoIdx + 1);
      });
    }

    if (closeProjectModalBtn) {
      closeProjectModalBtn.addEventListener('click', closeProjectModal);
    }

    if (projectModal) {
      var startedOnBackdrop = false;
      projectModal.addEventListener('pointerdown', function (e) {
        startedOnBackdrop = e.target === projectModal;
      });
      projectModal.addEventListener('click', function (e) {
        if (startedOnBackdrop && e.target === projectModal) {
          closeProjectModal();
        }
      });
      projectModal.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') renderPhoto(currentPhotoIdx - 1);
        if (e.key === 'ArrowRight') renderPhoto(currentPhotoIdx + 1);
      });
    }

    if (projectModalCta) {
      projectModalCta.addEventListener('click', closeProjectModal);
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-portfolio-filter') || 'all';
        filterBtns.forEach(function (button) {
          var active = button === btn;
          button.classList.toggle('portfolio__filter-btn--active', active);
          button.setAttribute('aria-pressed', String(active));
        });

        cards.forEach(function (card) {
          var cardCat = card.getAttribute('data-pcat');
          card.classList.toggle('project-card--hidden', cat !== 'all' && cardCat !== cat);
        });
      });
    });

    function openProjectPassport(id) {
      var info = PASSPORTS[id];
      if (!info || !pTitle || !pDesc || !pMeta || !projectModal) return;
      currentPhotos = info.photos || [];
      renderThumbs();
      renderPhoto(0);
      pTitle.textContent = info.title;
      if (pSpecs) {
        pSpecs.innerHTML = '';
        (info.specs || []).forEach(function (spec) {
          var item = document.createElement('div');
          item.className = 'project-modal__spec-item';
          var strong = document.createElement('strong');
          strong.textContent = spec.label;
          var val = document.createTextNode(spec.value);
          item.appendChild(strong);
          item.appendChild(val);
          pSpecs.appendChild(item);
        });
      }
      pDesc.textContent = info.desc;
      if (pDetails) {
        pDetails.innerHTML = '';
        (info.details || []).forEach(function (point) {
          var li = document.createElement('li');
          li.textContent = point;
          pDetails.appendChild(li);
        });
      }
      pMeta.textContent = info.meta;
      if (!projectModal.open) {
        projectModal.showModal();
      }
    }

    detailBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        openProjectPassport(btn.getAttribute('data-project-detail'));
      });
    });

    var initialProject = new URLSearchParams(window.location.search).get('project');
    if (initialProject && PASSPORTS[initialProject]) {
      openProjectPassport(initialProject);
    }
  });
})();
