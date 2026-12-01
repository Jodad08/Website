// Live Bay Area clock in the sidebar.
(function () {
  var el = document.querySelector('[data-clock]');
  if (!el) return;
  var fmt = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'America/Los_Angeles' });
  var tick = function () { el.textContent = fmt.format(new Date()); };
  tick();
  setInterval(tick, 15000);
})();
