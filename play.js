// Drag-and-drop playground: move shapes with mouse or touch; last-touched shape comes to the front.
(function () {
  var board = document.querySelector('.board');
  if (!board) return;
  var shapes = Array.prototype.slice.call(board.querySelectorAll('.shape'));
  var z = shapes.length;

  shapes.forEach(function (shape) {
    shape.dataset.start = shape.getAttribute('style');

    shape.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      shape.setPointerCapture(e.pointerId);
      shape.style.zIndex = ++z;
      shape.classList.add('is-dragging');
      var b = board.getBoundingClientRect();
      var offX = e.clientX - shape.offsetLeft - b.left;
      var offY = e.clientY - shape.offsetTop - b.top;

      function move(ev) {
        var x = ev.clientX - b.left - offX;
        var y = ev.clientY - b.top - offY;
        x = Math.max(-shape.offsetWidth / 2, Math.min(b.width - shape.offsetWidth / 2, x));
        y = Math.max(-shape.offsetHeight / 2, Math.min(b.height - shape.offsetHeight / 2, y));
        shape.style.left = x + 'px';
        shape.style.top = y + 'px';
      }
      function up() {
        shape.classList.remove('is-dragging');
        shape.removeEventListener('pointermove', move);
        shape.removeEventListener('pointerup', up);
        shape.removeEventListener('pointercancel', up);
      }
      shape.addEventListener('pointermove', move);
      shape.addEventListener('pointerup', up);
      shape.addEventListener('pointercancel', up);
    });
  });

  var reset = document.querySelector('.play-reset');
  if (reset) reset.addEventListener('click', function () {
    shapes.forEach(function (s) { s.setAttribute('style', s.dataset.start); });
  });
})();
