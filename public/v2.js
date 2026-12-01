(function () {
  var root = document.documentElement;

  // Live Bay Area clock.
  var clock = document.querySelector('[data-clock]');
  if (clock) {
    var fmt = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'America/Los_Angeles' });
    var tick = function () { clock.textContent = fmt.format(new Date()); };
    tick(); setInterval(tick, 15000);
  }

  // Color scheme swatches (prototype only).
  var swatches = document.querySelectorAll('[data-scheme]');
  var mark = function () {
    swatches.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.scheme === root.dataset.scheme)); });
  };
  swatches.forEach(function (b) {
    b.addEventListener('click', function () {
      root.dataset.scheme = b.dataset.scheme;
      try { localStorage.setItem('scheme', b.dataset.scheme); } catch (e) {}
      mark();
    });
  });
  mark();

  // Stacking panel: picking a tile or link opens its page beside the sidebar.
  var shell = document.querySelector('[data-shell]');
  var panel = document.querySelector('[data-panel]');
  var current = null;
  var open = function (id, push) {
    var article = id && document.getElementById(id);
    if (!article || !panel.contains(article)) return close(push);
    if (current) current.hidden = true;
    article.hidden = false; current = article;
    panel.hidden = false; panel.scrollTop = 0;
    shell.classList.add('stacked');
    document.querySelectorAll('[data-open]').forEach(function (a) { a.classList.toggle('on', a.dataset.open === id); });
    if (push) history.pushState(null, '', '#' + id);
  };
  var close = function (push) {
    if (current) current.hidden = true;
    current = null; panel.hidden = true;
    shell.classList.remove('stacked');
    document.querySelectorAll('[data-open].on').forEach(function (a) { a.classList.remove('on'); });
    if (push) history.pushState(null, '', location.pathname);
  };
  document.querySelectorAll('[data-open]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      if (current && current.id === a.dataset.open) close(true); else open(a.dataset.open, true);
    });
  });
  document.querySelector('[data-close]').addEventListener('click', function () { close(true); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && current) close(true); });
  addEventListener('popstate', function () { open(location.hash.slice(1), false); });
  if (location.hash) open(location.hash.slice(1), false);

  // Respect reduced motion for the looping video.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('video[autoplay]').forEach(function (v) { v.removeAttribute('autoplay'); v.pause(); });
  }
})();
