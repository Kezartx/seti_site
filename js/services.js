(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var filterBtns = document.querySelectorAll('[data-service-filter]');
    var searchInput = document.getElementById('service-search-input');
    var cards = document.querySelectorAll('#services-grid .service-card');
    var emptyMessage = document.getElementById('services-empty');
    var emptyBox = document.getElementById('services-empty-box');
    var resetBtn = document.getElementById('services-reset-btn');

    if (!searchInput || !emptyMessage) return;

    var params = new URLSearchParams(window.location.search);
    var initialCat = params.get('cat');
    var activeCategory = (initialCat === 'electro' || initialCat === 'build') ? initialCat : 'all';

    function syncFilterButtons() {
      filterBtns.forEach(function (button) {
        var active = (button.getAttribute('data-service-filter') || 'all') === activeCategory;
        button.classList.toggle('catalog__filter-btn--active', active);
        button.setAttribute('aria-pressed', String(active));
      });
    }

    function applyServiceFilter() {
      var query = searchInput.value.toLowerCase().trim().replace(/ё/g, 'е');
      var hasResults = false;
      cards.forEach(function (card) {
        var cat = card.getAttribute('data-category');
        var text = card.textContent.toLowerCase().replace(/ё/g, 'е');
        var matchesCat = activeCategory === 'all' || cat === activeCategory;
        var matches = matchesCat && text.includes(query);
        card.classList.toggle('service-card--hidden', !matches);
        if (matches) hasResults = true;
      });
      emptyMessage.textContent = hasResults ? '' : 'Услуги не найдены. Измените запрос или выберите другую категорию.';
      if (emptyBox) emptyBox.hidden = hasResults;
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        activeCategory = 'all';
        searchInput.value = '';
        syncFilterButtons();
        applyServiceFilter();
        searchInput.focus();
      });
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCategory = btn.getAttribute('data-service-filter') || 'all';
        syncFilterButtons();
        applyServiceFilter();
      });
    });

    searchInput.addEventListener('input', applyServiceFilter);
    syncFilterButtons();
    applyServiceFilter();
  });
})();
