/* Monitoring picture: one small square for each of the 6,419 alerts, thinning out until
 * two large squares are left: the two addresses a person had to confirm.
 * Draws itself once when it comes into view, then stops. Still under prefers-reduced-motion. */
(function () {
  'use strict';
  var canvas = document.querySelector('[data-alerts]');
  var ctx = canvas && canvas.getContext('2d');
  if (!ctx) return;

  var TOTAL = 6419, DURATION = 2200;
  var COLORS = ['#1D4BFD', '#3A67FF', '#94B1FF', '#D4DFF8'];
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var w = 0, h = 0, size = 0, squares = [], big = [], progress = still ? 1 : 0, started = still;

  function random(i) {
    var n = Math.sin(i * 127.1 + 311.7) * 43758.5453123;
    return n - Math.floor(n);
  }

  function layout() {
    var rect = canvas.getBoundingClientRect();
    if (!rect.width || (Math.round(rect.width) === w && Math.round(rect.height) === h)) return;
    w = Math.round(rect.width); h = Math.round(rect.height);
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var down = h > w; // phones: the alerts thin out from top to bottom
    var field = 0.76, pitch = 8, cols, rows;
    do { // largest grid step that leaves room for every alert
      pitch -= 0.5;
      cols = Math.floor(w * (down ? 1 : field) / pitch);
      rows = Math.floor(h * (down ? field : 1) / pitch);
    } while (cols * rows < TOTAL * 1.45 && pitch > 2);
    size = pitch - (pitch > 4 ? 1.5 : 1);

    var cells = [];
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var along = down ? r / rows : c / cols, i = r * cols + c;
        var weight = Math.pow(1 - along, 2.1) + 0.004;
        cells.push({ x: c * pitch, y: r * pitch, along: along, rank: -Math.log(random(i) + 1e-9) / weight, tint: random(i + 0.5) });
      }
    }
    cells.sort(function (a, b) { return a.rank - b.rank; });
    squares = cells.slice(0, TOTAL);
    squares.forEach(function (s) {
      s.color = Math.max(0, Math.min(3, Math.floor(s.along * 3.4 + s.tint * 1.6 - 0.5)));
    });
    squares.sort(function (a, b) { return a.color - b.color; });

    var side = down ? 26 : 34;
    big = down
      ? [{ x: w * 0.36, y: h * 0.87 }, { x: w * 0.56, y: h * 0.87 }]
      : [{ x: w * 0.85, y: h * 0.30 }, { x: w * 0.85, y: h * 0.58 }];
    big.forEach(function (b) { b.side = side; });
    canvas.dataset.count = String(squares.length);
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    var front = progress * 1.25, color = -1;
    for (var i = 0; i < squares.length; i++) {
      var s = squares[i];
      if (s.along * 0.9 + s.tint * 0.1 > front) continue;
      if (s.color !== color) { color = s.color; ctx.fillStyle = COLORS[color]; }
      ctx.fillRect(s.x, s.y, size, size);
    }
    big.forEach(function (b, n) {
      var p = Math.max(0, Math.min(1, (progress - 0.78 - n * 0.08) / 0.14));
      if (!p) return;
      var side = b.side * (1 - Math.pow(1 - p, 3)), o = (b.side - side) / 2;
      ctx.strokeStyle = '#94B1FF'; ctx.lineWidth = 1;
      ctx.globalAlpha = p;
      ctx.strokeRect(b.x - 9.5, b.y - 9.5, b.side + 19, b.side + 19);
      ctx.globalAlpha = 1;
      ctx.fillStyle = COLORS[0];
      ctx.fillRect(b.x + o, b.y + o, side, side);
    });
  }

  function play() {
    if (started) return;
    started = true;
    var start = performance.now();
    (function step(now) {
      progress = Math.max(0, Math.min(1, (now - start) / DURATION));
      draw();
      if (progress < 1) window.requestAnimationFrame(step);
    })(start);
  }

  function refresh() { layout(); draw(); }
  refresh();
  if ('ResizeObserver' in window) new ResizeObserver(refresh).observe(canvas);
  else window.addEventListener('resize', refresh);

  if (still) return;
  if (!('IntersectionObserver' in window)) { play(); return; }
  var seen = new IntersectionObserver(function (entries) {
    if (entries.some(function (e) { return e.isIntersecting; })) { seen.disconnect(); play(); }
  }, { threshold: 0.35 });
  seen.observe(canvas);
})();
