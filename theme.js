// Light/dark theme. A visit starts from the system setting; a click on the
// toggle applies to every page for the rest of the visit (session storage),
// and the next visit follows the system setting again.
(function () {
  var root = document.documentElement;
  var btn = document.querySelector('.theme-toggle');
  var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  // Remove a preference saved permanently by an earlier version of this site.
  try { localStorage.removeItem('theme'); } catch (e) {}

  function chosen() {
    try { var t = sessionStorage.getItem('theme'); return t === 'light' || t === 'dark' ? t : null; }
    catch (e) { return null; }
  }
  function apply(theme) {
    root.setAttribute('data-theme', theme);
    if (!btn) return;
    var dark = theme === 'dark';
    btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    btn.title = btn.getAttribute('aria-label');
  }

  apply(chosen() || (media && media.matches ? 'dark' : 'light'));

  if (media) {
    var onChange = function (e) { if (!chosen()) apply(e.matches ? 'dark' : 'light'); };
    if (media.addEventListener) media.addEventListener('change', onChange);
    else if (media.addListener) media.addListener(onChange);
  }

  if (btn) {
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { sessionStorage.setItem('theme', next); } catch (e) {}
      apply(next);
    });
  }
})();
