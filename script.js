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

// Years in IT since 1990, kept current automatically (screen terminal Uptime row
// and the print-only note after Experience). The HTML keeps 36 as the no-JS fallback.
(function () {
  var yrs = String(new Date().getFullYear() - 1990);
  var els = document.querySelectorAll('[data-years]');
  Array.prototype.forEach.call(els, function (el) { el.textContent = yrs; });
})();

// Old-school hit counter (counts once per browser session)
(function () {
  var el = document.getElementById('hit-count');
  if (!el || !window.fetch) return;
  var base = 'https://abacus.jasoncameron.dev/';
  var counted = false;
  try { counted = sessionStorage.getItem('hitCounted') === '1'; } catch (e) {}
  var url = base + (counted ? 'get' : 'hit') + '/jflaker-resume/visits';
  function render(n) {
    var digits = String(n).padStart(6, '0');
    el.textContent = digits;
  }
  render(0);
  fetch(url).then(function (r) { return r.json(); }).then(function (d) {
    if (typeof d.value === 'number' && d.value >= 0) {
      render(d.value);
      try { sessionStorage.setItem('hitCounted', '1'); } catch (e) {}
    }
  }).catch(function () {});
})();
