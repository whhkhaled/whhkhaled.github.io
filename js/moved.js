// Redirect stubs (old addresses): go to the new URL in data-to, keeping the hash (filters such as #type=Villas).
(function () {
  var s = document.currentScript, to = s && s.getAttribute('data-to');
  if (to) location.replace(to + (to.indexOf('#') < 0 ? location.hash : ''));
})();
