document.getElementById('year').textContent = new Date().getFullYear();

// Appear animation: runs once on page load. Items in the first screen
// stagger in; everything else is shown right away (no scroll trigger).
(function () {
  var items = document.querySelectorAll('[data-reveal]');
  var i = 0;
  requestAnimationFrame(function () {
    items.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) {
        el.style.setProperty('--reveal-delay', (i++ * 0.12) + 's');
      } else {
        el.style.transition = 'none';
      }
      el.classList.add('is-visible');
    });
  });
})();

// "View project" pill that replaces the cursor over project media.
(function () {
  var pill = document.querySelector('.view-cursor');
  if (!pill || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  var x = 0, y = 0, cx = 0, cy = 0, raf = null;
  function tick() {
    cx += (x - cx) * 0.25;
    cy += (y - cy) * 0.25;
    pill.style.left = cx + 'px';
    pill.style.top = cy + 'px';
    raf = Math.abs(x - cx) > 0.5 || Math.abs(y - cy) > 0.5 ? requestAnimationFrame(tick) : null;
  }
  document.addEventListener('mousemove', function (e) {
    x = e.clientX; y = e.clientY;
    if (!raf) raf = requestAnimationFrame(tick);
  });

  document.querySelectorAll('.card-media').forEach(function (media) {
    media.addEventListener('mouseenter', function (e) {
      x = cx = e.clientX; y = cy = e.clientY;
      pill.style.left = cx + 'px';
      pill.style.top = cy + 'px';
      pill.classList.add('is-active');
    });
    media.addEventListener('mouseleave', function () { pill.classList.remove('is-active'); });
  });
})();
