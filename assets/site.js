// Theme toggle and language memory. The initial theme is set inline in <head> before first paint.
(function () {
  'use strict';
  var root = document.documentElement;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } }
  };

  // Theme
  var toggle = document.querySelector('[data-theme-toggle]');
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (toggle) toggle.setAttribute('aria-pressed', String(theme === 'dark'));
    if (themeMeta) themeMeta.setAttribute('content', theme === 'dark' ? '#0a0c10' : '#f6f7f9');
  }
  applyTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      store.set('theme', next);
    });
  }
  // Follow the OS setting until the visitor picks a theme.
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: light)');
    var onChange = function (e) { if (!store.get('theme')) applyTheme(e.matches ? 'light' : 'dark'); };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }

  // Language: remember the choice and keep the current section when switching.
  var links = document.querySelectorAll('[data-lang-link]');
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function () {
      store.set('lang', this.getAttribute('hreflang'));
      if (location.hash && location.hash !== '#top') {
        this.setAttribute('href', this.getAttribute('href').split('#')[0] + location.hash);
      }
    });
  }
})();
