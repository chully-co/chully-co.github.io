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

  function initStackDiagram() {
    var diagram = document.getElementById('stack-diagram');
    if (!diagram) return;

    var filters = Array.prototype.slice.call(diagram.querySelectorAll('.arch-filter'));
    var nodes = Array.prototype.slice.call(diagram.querySelectorAll('.platform-node'));
    var lanes = Array.prototype.slice.call(diagram.querySelectorAll('.ops-lane'));
    var readout = diagram.querySelector('.readout-text');

    var layers = {
      all: 'All six platforms: daily administration across the full stack, with development focused on SharePoint, Teams and ServiceNow',
      dev: 'Development on three platforms: SharePoint, Teams and ServiceNow site architecture, Flow Designer workflows, Service Catalog builds and Power Automate',
      admin: 'Admin and tickets on all six platforms: user support, permissions, governance and configuration',
      ai: 'Claude Code toolkit on all six platforms: scripts for cross-platform reporting, user offboarding and one-off admin tasks'
    };

    function rolesOf(el) {
      return (el.dataset.roles || '').split(' ');
    }

    function applyLayer(layer) {
      filters.forEach(function (btn) {
        var active = btn.dataset.layer === layer;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      nodes.forEach(function (node) {
        node.classList.remove('is-selected');
        node.classList.toggle('is-dimmed', rolesOf(node).indexOf(layer) === -1);
      });
      lanes.forEach(function (lane) {
        lane.classList.toggle('is-dimmed', rolesOf(lane).indexOf(layer) === -1);
      });
      if (readout && layers[layer]) readout.textContent = layers[layer];
    }

    function selectNode(node) {
      nodes.forEach(function (n) {
        n.classList.toggle('is-selected', n === node);
        n.classList.remove('is-dimmed');
      });
      var title = node.querySelector('strong');
      if (readout && node.dataset.desc) {
        readout.textContent = (title ? title.textContent + ': ' : '') + node.dataset.desc;
      }
    }

    filters.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.classList.contains('is-active')));
      btn.addEventListener('click', function () {
        applyLayer(btn.dataset.layer || 'all');
      });
    });

    nodes.forEach(function (node) {
      node.addEventListener('click', function () { selectNode(node); });
      node.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectNode(node);
        }
      });
    });
  }

  initTheme();
  initStackDiagram();
})();
