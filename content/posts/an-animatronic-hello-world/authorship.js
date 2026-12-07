(function () {
  var b = document.getElementById('au-toggle');
  if (!b) return;
  function set(on) {
    document.body.classList.toggle('au-on', on);
    b.setAttribute('aria-pressed', on);
    b.textContent = on ? 'Hide highlights' : 'Highlight the AI parts';
  }
  b.addEventListener('click', function () { set(!document.body.classList.contains('au-on')); });
  if (location.hash === '#human-vs-ai' || location.hash === '#who-wrote-what') set(true);
})();
