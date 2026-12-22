'use strict';
(function () {
  var root = document.documentElement;
  try {
    var savedTheme = window.localStorage.getItem('zc_theme');
    if (savedTheme === 'dark' || savedTheme === 'light') {
      root.setAttribute('data-theme', savedTheme);
    }
    var savedLang = window.localStorage.getItem('zc_lang');
    if (savedLang === 'ru' || savedLang === 'en') {
      root.lang = savedLang;
    } else if (navigator.language && navigator.language.toLowerCase().indexOf('ru') !== 0) {
      root.lang = 'en';
    }
    var savedFestive = window.localStorage.getItem('zc_festive');
    if (savedFestive === 'off' || savedFestive === 'on') {
      root.setAttribute('data-festive', savedFestive);
    }
  } catch (e) {
    // Storage unavailable (private mode / strict browser settings) — use defaults
  }
})();
