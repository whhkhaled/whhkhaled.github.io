// small motion layer (loaded with defer on every page); nothing here changes content, all of it stops with
// reduced motion. Styles: "MOTION PASS" at the end of src/styles/site.css.
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var d = document;

  // 1. a project card's photo grows into the project page's main photo (cross-page view transition)
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.pc');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.target.closest('.fav,.ga,.dts')) return;
    var g = a.querySelector('.gal'), ims = a.querySelectorAll('.gal img'), im = ims[0];
    if (g && ims.length > 1) { var w = g.clientWidth || 1; im = ims[Math.min(ims.length - 1, Math.round(Math.abs(g.scrollLeft) / w))] || im; }
    var h = d.querySelector('.pjh>img');
    if (h) h.style.viewTransitionName = 'none';
    if (im) im.style.viewTransitionName = 'pj-photo';
  });
  addEventListener('pageshow', function () {
    var n = d.querySelectorAll('.pc img[style*="view-transition-name"], .pjh>img[style*="view-transition-name"]');
    for (var i = 0; i < n.length; i++) n[i].style.viewTransitionName = '';
  });

  // 4. photos on their way get a silver sweep, then fade in
  var ims = d.querySelectorAll('.ph img[src], .gal img[src], .pjh>img');
  for (var i = 0; i < ims.length; i++) (function (im) {
    // photos in the first screen never fade: fading the main photo from opacity 0 pushed the LCP back ~3 s on phones (perf audit 2026-12-18)
    if (im.complete || im.getAttribute('fetchpriority') === 'high' || im.getBoundingClientRect().top < innerHeight) return;
    im.classList.add('ldg');
    var done = function () { im.classList.remove('ldg'); im.classList.add('ldd'); };
    im.addEventListener('load', done, { once: true });
    im.addEventListener('error', function () { im.classList.remove('ldg'); }, { once: true });
  })(ims[i]);

  // 5. section titles: words rise one after another when the title comes into view
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { io.unobserve(x.target); x.target.classList.add('wdx'); } });
    }, { threshold: 0.4 });
    var hs = d.querySelectorAll('main .sec .sh h2');
    for (var j = 0; j < hs.length; j++) {
      var h2 = hs[j], t = h2.textContent.trim();
      if (h2.children.length || !t || t.indexOf(' ') < 0 || h2.getBoundingClientRect().top < innerHeight * 0.9) continue;
      // translated pages: a Latin word on its own could be looked up again by the translation script, so leave those titles whole
      if (d.documentElement.lang !== 'en' && /[A-Za-z]/.test(t)) continue;
      var ws = t.split(/\s+/), f = d.createDocumentFragment();
      ws.forEach(function (w, k) {
        var o = d.createElement('span'), n = d.createElement('span');
        o.className = 'wd'; n.textContent = w; n.style.setProperty('--i', k); o.appendChild(n); f.appendChild(o);
        if (k < ws.length - 1) f.appendChild(d.createTextNode(' '));
      });
      h2.setAttribute('aria-label', t);
      h2.textContent = ''; h2.appendChild(f);
      io.observe(h2);
    }
  }

  // 6. cards lean a little toward the mouse and the silver frame turns with it
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var cur = null, raf = 0, px = 0, py = 0;
    var off = function () { if (cur) { cur.classList.remove('tl'); cur.style.removeProperty('--rx'); cur.style.removeProperty('--ry'); cur = null; } };
    d.addEventListener('pointermove', function (e) {
      var c = e.target.closest && e.target.closest('.pc');
      if (c !== cur) { off(); cur = c; if (c) c.classList.add('tl'); }
      if (!c) return;
      px = e.clientX; py = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0; if (!cur) return;
        var r = cur.getBoundingClientRect(), x = (px - r.left) / r.width - 0.5, y = (py - r.top) / r.height - 0.5;
        cur.style.setProperty('--ry', (x * 3).toFixed(2) + 'deg');
        cur.style.setProperty('--rx', (-y * 3).toFixed(2) + 'deg');
        cur.style.setProperty('--ma', (135 + x * 90).toFixed(0) + 'deg');
      });
    }, { passive: true });
    d.addEventListener('pointerleave', off);
  }
})();
