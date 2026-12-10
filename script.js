(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------- Theme toggle (remembers choice in localStorage) ---------- */
  var toggle = document.getElementById('theme-toggle');
  function currentTheme() { return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
  function updateToggleLabel() {
    if (!toggle) return;
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    toggle.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    toggle.setAttribute('title', 'Switch to ' + next + ' theme');
    toggle.setAttribute('aria-pressed', currentTheme() === 'dark' ? 'true' : 'false');
  }
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('jf-theme', next); } catch (e) {}
      updateToggleLabel();
    });
  }
  updateToggleLabel();

  /* ---------- Download PDF = browser print dialog (Save as PDF) ---------- */
  var printBtn = document.getElementById('print-btn');
  if (printBtn) printBtn.addEventListener('click', function () { window.print(); });

  /* ---------- Terminal typing effect ---------- */
  var typed = document.getElementById('typed');
  var output = document.getElementById('term-output');
  var caret = document.getElementById('caret');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (typed && output && !reduce) {
    var full = typed.textContent;
    typed.textContent = '';
    output.classList.add('pending');
    var i = 0;
    var start = function () {
      var timer = setInterval(function () {
        i++;
        typed.textContent = full.slice(0, i);
        if (i >= full.length) {
          clearInterval(timer);
          setTimeout(function () {
            output.classList.remove('pending');
            if (caret) caret.classList.add('done');
          }, 250);
        }
      }, 38);
    };
    setTimeout(start, 350);
  }
})();

// Uptime: years in IT since 1990, kept current automatically
(function () {
  var el = document.getElementById('uptime');
  if (el) { el.textContent = (new Date().getFullYear() - 1990) + ' years'; }
})();
