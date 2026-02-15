(function () {
  const STORAGE_LANG = 'eduorbit_lang';
  const defaultLang = 'ru';

  function getLang() {
    return localStorage.getItem(STORAGE_LANG) || defaultLang;
  }

  function setLang(lang) {
    localStorage.setItem(STORAGE_LANG, lang);
    document.documentElement.lang = lang === 'en' ? 'en' : 'ru';
    if (typeof EduOrbitTranslations !== 'undefined') {
      applyTranslations(lang);
    }
    try {
      if (typeof renderStudentsPreview === 'function') renderStudentsPreview(lang);
      if (typeof renderInstitutions === 'function') renderInstitutions(lang);
      if (typeof renderEvents === 'function') renderEvents(lang);
      if (typeof renderProfile === 'function') renderProfile(lang);
    } catch (e) {}
    updateLangSwitcher(lang);
  }

  function t(key) {
    const tr = typeof EduOrbitTranslations !== 'undefined' ? EduOrbitTranslations[getLang()] : null;
    return (tr && tr[key]) || key;
  }

  function applyTranslations(lang) {
    const tr = EduOrbitTranslations[lang];
    if (!tr) return;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (tr[key] !== undefined) el.textContent = tr[key];
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      const spec = el.getAttribute('data-i18n-attr');
      const [attr, key] = spec.split(':');
      if (tr[key] !== undefined) el.setAttribute(attr, tr[key]);
    });
  }

  function updateLangSwitcher(lang) {
    document.querySelectorAll('.lang-switcher [data-lang]').forEach(function (btn) {
      var isActive = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive);
    });
  }

  window.EduOrbitLang = {
    get: getLang,
    set: setLang,
    t: t,
    apply: applyTranslations
  };

  document.addEventListener('DOMContentLoaded', function () {
    const lang = getLang();
    document.documentElement.lang = lang === 'en' ? 'en' : 'ru';
    if (typeof EduOrbitTranslations !== 'undefined') applyTranslations(lang);
    updateLangSwitcher(lang);

    document.querySelectorAll('.lang-switcher [data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLang(btn.getAttribute('data-lang'));
      });
    });
  });
})();
