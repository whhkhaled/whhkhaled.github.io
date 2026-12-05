// /project.html#<slug> (the old project address): look the slug up in /data/list.json and open its page.
// Unknown slugs go to the projects list (data-to).
(function () {
  var s = document.currentScript, list = (s && s.getAttribute('data-to')) || '/offplan-properties/';
  var slug = decodeURIComponent(location.hash.slice(1));
  if (!slug) { location.replace(list); return; }
  if (slug === 'bugatti-residences') { location.replace('/offplan-properties/business-bay/bugatti-residences/'); return; }
  fetch('/data/list.json').then(function (r) { return r.json(); }).then(function (L) {
    for (var i = 0; i < L.length; i++) if (L[i].s === slug && L[i].u) { location.replace('/offplan-properties/' + L[i].u + '/'); return; }
    location.replace(list);
  }).catch(function () { location.replace(list); });
})();
