// Keep the top of the post short: the authorship line joins the date, and the tags go to the end.
(function () {
  var head = document.querySelector('.post-header'), bar = document.getElementById('au-toolbar');
  if (head && bar) {
    var time = head.querySelector('time');
    if (time) time.after(bar); else head.appendChild(bar);
    var tags = head.querySelector('.tags'), article = head.closest('article');
    if (tags && article) article.appendChild(tags);
  }
  if (bar) bar.classList.add('au-placed');
})();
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
