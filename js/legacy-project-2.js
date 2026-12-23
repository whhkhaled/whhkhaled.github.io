// /project.html#<slug> (the old project address): look the slug up in /data/list.json and open its page.
// Unknown slugs go to the projects list (data-to).
// Goes straight to the CURRENT project address (/<project-name>/, src/lib/urls.js projectUrl), never to the old
// /<area>/<slug>/ move stub (2026-12-23 link audit: that was a second hop). New file name: /js/ is cached for 1 year.
(function () {
  var s = document.currentScript, list = (s && s.getAttribute('data-to')) || '/projects/';
  var slug = decodeURIComponent(location.hash.slice(1));
  if (!slug) { location.replace(list); return; }
  if (slug === 'bugatti-residences') { location.replace('/bugatti-residences/'); return; }
  // same as pageSlug / SLUG_FIX / KEEP_OLD_URL in src/lib/urls.js
  var FIX = {
    'tonino-lamborghini-residences-al-marjan-island-uae': 'tonino-lamborghini-residences-al-marjan-island',
    'tonino-lamborghini-residences': 'tonino-lamborghini-residences-meydan',
    'address-residences-at-dubai-creek-harbour': 'address-residences-dubai-creek-harbour',
    'address-residences': 'address-residences-al-marjan-island'
  };
  var page = function (x) {
    if (x.s === 'dubai-islands') return '/' + x.u + '/';
    var p = FIX[x.s] || String(x.n || x.s || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/['\u2019]/g, '')
      .toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    return '/' + p + '/';
  };
  fetch('/data/list.json').then(function (r) { return r.json(); }).then(function (L) {
    for (var i = 0; i < L.length; i++) if (L[i].s === slug && L[i].u) { location.replace(page(L[i])); return; }
    location.replace(list);
  }).catch(function () { location.replace(list); });
})();
