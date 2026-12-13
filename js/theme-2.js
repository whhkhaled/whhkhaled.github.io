// light / dark: the saved choice is applied before the page paints; the sun/moon button in the header switches it
(function () {
  var r = document.documentElement, k = 'xp-theme';
  try { if (localStorage.getItem(k) === 'light') r.setAttribute('data-theme', 'light'); } catch (e) {}
  function paint() {
    var l = r.getAttribute('data-theme') === 'light', m = document.querySelector('meta[name=theme-color]');
    if (m) m.content = l ? '#f6f5f2' : '#000000';
    var b = document.querySelectorAll('.thm');
    for (var i = 0; i < b.length; i++) b[i].setAttribute('aria-pressed', l ? 'true' : 'false');
  }
  paint();
  document.addEventListener('DOMContentLoaded', paint);
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('.thm')) return;
    var l = r.getAttribute('data-theme') !== 'light';
    r.classList.add('thx');
    if (l) r.setAttribute('data-theme', 'light'); else r.removeAttribute('data-theme');
    try { localStorage.setItem(k, l ? 'light' : 'dark'); } catch (e) {}
    paint();
    setTimeout(function () { r.classList.remove('thx'); }, 450);
  });
})();
