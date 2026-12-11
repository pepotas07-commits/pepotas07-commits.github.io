(function () {
  var STORAGE_KEY = 'pl_lang';

  function detectLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = (params.get('lang') || '').toLowerCase();
      if (q === 'es' || q === 'en') return q;
    } catch (e) {}

    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'es' || saved === 'en') return saved;
    } catch (e) {}

    var nav = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
    return nav.indexOf('es') === 0 ? 'es' : 'en';
  }

  function applyLang(lang, persist) {
    var safeLang = lang === 'es' ? 'es' : 'en';
    document.documentElement.lang = safeLang;

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, safeLang);
      } catch (e) {}
    }

    var body = document.body;
    if (body) {
      var title = body.getAttribute('data-title-' + safeLang);
      if (title) document.title = title;
    }

    var buttons = document.querySelectorAll('.lang-btn[data-set-lang]');
    for (var i = 0; i < buttons.length; i++) {
      var isActive = buttons[i].getAttribute('data-set-lang') === safeLang;
      buttons[i].classList.toggle('active', isActive);
      buttons[i].setAttribute('aria-pressed', isActive ? 'true' : 'false');
    }
  }

  // Apply immediately to avoid flash of wrong language
  var initialLang = detectLang();
  document.documentElement.lang = initialLang;

  document.addEventListener('DOMContentLoaded', function () {
    applyLang(initialLang, false);

    var buttons = document.querySelectorAll('.lang-btn[data-set-lang]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        applyLang(this.getAttribute('data-set-lang'), true);
      });
    }
  });
})();
