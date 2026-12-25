// The build page's only script: the light and dark switch, and old links.
// Nothing on the page needs it to be read. Without scripts the page follows the system theme
// (assets/css/main.css) and the switch stays hidden.
(function () {
  var root = document.documentElement;
  var script = document.currentScript;

  // --- Theme. The visitor's pick is 'light' or 'dark' in localStorage, and on <html> as
  // data-theme (the script in _includes/head.html applies a stored pick before first paint).
  // With no pick, the system decides. The button names the theme it switches to.
  var button = document.getElementById('theme-toggle');
  var systemDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function theme() {
    var picked = root.getAttribute('data-theme');
    if (picked === 'light' || picked === 'dark') return picked;
    return systemDark && systemDark.matches ? 'dark' : 'light';
  }

  function label() {
    var next = theme() === 'dark' ? 'light' : 'dark';
    button.textContent = next === 'dark' ? 'Dark' : 'Light';
    button.setAttribute('aria-label', 'Switch to the ' + next + ' theme');
  }

  if (button) {
    button.hidden = false;
    label();
    button.addEventListener('click', function () {
      var next = theme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {
        // Storage blocked (private mode): the pick still holds for this page view.
      }
      label();
    });
    if (systemDark && systemDark.addEventListener) systemDark.addEventListener('change', label);
  }

  // --- Old links. Until 2026-12-25 this page had Skills, Certifications and Experience tabs and
  // the project stories. They live on the main site now, so a bookmark such as #experience is
  // sent to that section there (the list is `moved` in _data/page.yml).
  var main = script && script.getAttribute('data-main');
  var moved = {};
  try {
    moved = JSON.parse((script && script.getAttribute('data-moved')) || '{}');
  } catch (e) {
    moved = {};
  }

  function forward() {
    var to = moved[window.location.hash.slice(1)];
    if (main && to) window.location.replace(main + to);
  }

  forward();
  window.addEventListener('hashchange', forward);
})();
