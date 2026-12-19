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
    function flip() {
      if (l) r.setAttribute('data-theme', 'light'); else r.removeAttribute('data-theme');
      try { localStorage.setItem(k, l ? 'light' : 'dark'); } catch (e) {}
      paint();
    }
    // the new theme opens as a circle from the switch; without view transitions it fades
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var b = e.target.closest('.thm').getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
      var R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      r.classList.add('vtt');
      var t = document.startViewTransition(flip);
      t.ready.then(function () {
        r.animate({ clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + R + 'px at ' + x + 'px ' + y + 'px)'] },
          { duration: 700, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' });
      }).catch(function () {});
      t.finished.then(function () { r.classList.remove('vtt'); }, function () { r.classList.remove('vtt'); });
      return;
    }
    // no view transitions: switch at once with every transition held for one frame; a colour fade on every
    // element at the same time froze long pages (owner 2026-12-19)
    r.classList.add('tt');
    flip();
    void r.offsetWidth;
    requestAnimationFrame(function () { requestAnimationFrame(function () { r.classList.remove('tt'); }); });
  });
  // moving between pages: the header scrolls away with the page, so on a scrolled page it would fly in from far
  // above as its own layer; there it simply fades with the page (owner 2026-12-19)
  function hdOff(vt) {
    var h = document.getElementById('hd');
    if (!vt || !h || scrollY < 1) return;
    h.style.viewTransitionName = 'none';
    vt.finished.then(function () { h.style.viewTransitionName = ''; }, function () { h.style.viewTransitionName = ''; });
  }
  addEventListener('pageswap', function (e) { hdOff(e.viewTransition); });
  addEventListener('pagereveal', function (e) { hdOff(e.viewTransition); });
  addEventListener('pageshow', function () { var h = document.getElementById('hd'); if (h) h.style.viewTransitionName = ''; });
})();
// figures count up from zero when they come into view (keeps the exact final text: prefix, separators, decimals, suffix)
(function () {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  function run(el) {
    var txt = el.textContent, m = txt.match(/\d[\d,]*(?:\.\d+)?/);
    if (!m) return;
    // only a plain number (1,234 or 12.5) with no other digits around it: translated forms like "1,44 M" or
    // "11 000+" stay as they are
    if (!/^(\d{1,3}(,\d{3})+|\d+)(\.\d+)?$/.test(m[0]) || /\d/.test(txt.slice(0, m.index) + txt.slice(m.index + m[0].length))) return;
    var raw = m[0], end = parseFloat(raw.replace(/,/g, '')), dec = (raw.split('.')[1] || '').length, comma = raw.indexOf(',') > -1;
    var pre = txt.slice(0, m.index), post = txt.slice(m.index + raw.length), t0 = 0;
    function fmt(v) { var s = v.toFixed(dec); if (comma) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ','); return pre + s + post; }
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 3);
      el.textContent = p < 1 ? fmt(end * e) : txt;
      if (p < 1) requestAnimationFrame(step);
    }
    el.textContent = fmt(0);
    requestAnimationFrame(step);
  }
  function start() {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); run(e.target); } });
    }, { threshold: 0.6 });
    document.querySelectorAll('.st b, .gfig b, .kv2 .row b, .st3 b').forEach(function (el) { io.observe(el); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
