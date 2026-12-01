// Apply the saved color scheme before first paint (prototype only).
(function () {
  var s = 'tungsten';
  try { s = localStorage.getItem('scheme') || s; } catch (e) {}
  document.documentElement.setAttribute('data-scheme', s);
})();
