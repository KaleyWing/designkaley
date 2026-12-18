document.getElementById('year').textContent = new Date().getFullYear();

// Appear animation: items in the first screen stagger in on load.
// Project cards further down animate once when first scrolled into view;
// everything else below the fold is shown right away.
(function () {
  var items = document.querySelectorAll('[data-reveal]');
  var i = 0, lazy = [];
  requestAnimationFrame(function () {
    items.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) {
        el.style.setProperty('--reveal-delay', (i++ * 0.12) + 's');
        el.classList.add('is-visible');
      } else if (el.classList.contains('card') && 'IntersectionObserver' in window) {
        // Project cards below the fold play the same motion once, the first time they scroll in.
        lazy.push(el);
      } else {
        el.style.transition = 'none';
        el.classList.add('is-visible');
      }
    });
    if (!lazy.length) return;
    var io = new IntersectionObserver(function (entries) {
      var shown = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.style.setProperty('--reveal-delay', (shown++ * 0.12) + 's');
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.15 });
    lazy.forEach(function (el) { io.observe(el); });

    // Jumping to "My Work" plays the motion on every project card at once, not just the ones in view.
    function revealAllCards() {
      var n = 0;
      lazy.forEach(function (el) {
        if (el.classList.contains('is-visible')) return;
        io.unobserve(el);
        el.style.setProperty('--reveal-delay', (n++ * 0.12) + 's');
        el.classList.add('is-visible');
      });
    }
    if (location.hash === '#work') revealAllCards();
    document.querySelectorAll('a[href$="#work"]').forEach(function (a) {
      a.addEventListener('click', revealAllCards);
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

  var defaultText = pill.textContent;
  document.querySelectorAll('.card-media, [data-cursor]').forEach(function (media) {
    media.addEventListener('mouseenter', function (e) {
      pill.textContent = media.getAttribute('data-cursor') || defaultText;
      x = cx = e.clientX; y = cy = e.clientY;
      pill.style.left = cx + 'px';
      pill.style.top = cy + 'px';
      pill.classList.add('is-active');
    });
    media.addEventListener('mouseleave', function () { pill.classList.remove('is-active'); });
  });
})();

// Click-to-enlarge preview for images marked with data-zoom.
(function () {
  var imgs = document.querySelectorAll('img[data-zoom]');
  if (!imgs.length) return;

  var box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.innerHTML = '<div class="lightbox-inner"><img alt="" /><button class="lightbox-close" type="button" aria-label="Close preview">×</button></div>';
  document.body.appendChild(box);
  var big = box.querySelector('img');
  var closeBtn = box.querySelector('.lightbox-close');
  var lastFocus = null;

  function open(img) {
    lastFocus = img;
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    box.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }
  function close() {
    box.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  imgs.forEach(function (img) {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.addEventListener('click', function () { open(img); });
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(img); }
    });
  });
  closeBtn.addEventListener('click', close);
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && box.classList.contains('is-open')) close();
  });
})();
