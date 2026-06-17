/* ═══════════════════════════════════════════════════
   IDEAL8 Group — Language Toggle (TH/EN)
   ═══════════════════════════════════════════════════ */

(function() {
  'use strict';

  const STORAGE_KEY = 'ideal8-lang';
  const SUPPORTED = ['th', 'en'];

  function getLang() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (SUPPORTED.includes(stored)) return stored;
    // Detect browser language
    const browserLang = navigator.language.toLowerCase();
    if (browserLang.startsWith('th')) return 'th';
    return 'en';
  }

  function setLang(lang) {
    if (!SUPPORTED.includes(lang)) return;
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.setAttribute('data-lang', lang);
    updateButtons(lang);
  }

  function updateButtons(lang) {
    document.querySelectorAll('.lang-toggle button').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
  }

  // Initialize
  document.addEventListener('DOMContentLoaded', function() {
    const lang = getLang();
    document.documentElement.setAttribute('data-lang', lang);
    updateButtons(lang);

    // Bind toggle buttons
    document.querySelectorAll('.lang-toggle button').forEach(btn => {
      btn.addEventListener('click', function() {
        setLang(this.dataset.lang);
      });
    });
  });
})();
