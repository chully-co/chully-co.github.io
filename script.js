(function () {
  'use strict';

  var root = document.documentElement;
  var THEME_COLORS = { light: '#f7f4ee', dark: '#161513' };

  function initTheme() {
    var toggle = document.getElementById('theme-toggle');
    var themeColor = document.getElementById('theme-color');
    if (!toggle) return;

    function sync() {
      var isDark = root.dataset.theme === 'dark';
      var label = isDark ? 'Switch to light theme' : 'Switch to dark theme';
      toggle.setAttribute('aria-pressed', String(isDark));
      toggle.setAttribute('aria-label', label);
      toggle.title = label;
      if (themeColor) themeColor.content = THEME_COLORS[isDark ? 'dark' : 'light'];
    }

    toggle.addEventListener('click', function () {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('mj-theme', root.dataset.theme);
      } catch (error) {
        /* Storage is optional */
      }
      sync();
    });

    sync();
  }

  initTheme();
})();
