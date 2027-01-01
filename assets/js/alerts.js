/* Monitoring picture: one small square for each of the 6,419 alerts, thinning out until
 * two large squares are left: the two addresses a person had to confirm.
 * Draws itself once when it comes into view, then stops. Still under prefers-reduced-motion.
 * With a mouse: squares clump into blocks along the path of the pointer, and pointing at a step lights up its part. */
(function () {
  'use strict';
  var canvas = document.querySelector('[data-alerts]');
  var ctx = canvas && canvas.getContext('2d');
  if (!ctx) return;

  var TOTAL = 6419, DURATION = 2200;
  var COLORS = ['#1D4BFD', '#3A67FF', '#94B1FF', '#D4DFF8'];
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var w = 0, h = 0, size = 0, squares = [], big = [], progress = still ? 1 : 0, started = still;
  var mouse = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var REACH = 19, LIFE = 650, path = [], last = null, grid = 6, step = -1, light = [1, 1, 1], ring = 0, running = false;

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
    grid = pitch;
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
      s.part = s.along < 0.45 ? 0 : 1;
      s.color = Math.max(0, Math.min(3, Math.floor(s.along * 3.4 + s.tint * 1.6 - 0.5)));
    });
    squares.sort(function (a, b) { return a.part - b.part || a.color - b.color; });

    var side = down ? 26 : 34;
    big = down
      ? [{ x: w * 0.36, y: h * 0.87 }, { x: w * 0.56, y: h * 0.87 }]
      : [{ x: w * 0.85, y: h * 0.30 }, { x: w * 0.85, y: h * 0.58 }];
    big.forEach(function (b) { b.side = side; });
    canvas.dataset.count = String(squares.length);
  }

  /* How recently the pointer passed here: 1 just now, 0 not within LIFE */
  function freshness(x, y) {
    for (var i = path.length - 1; i >= 0; i--) {
      var dx = x - path[i].x, dy = y - path[i].y;
      if (dx * dx + dy * dy < REACH * REACH) return path[i].left;
    }
    return 0;
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    var block = grid * 2, blocks = {};
    var front = progress * 1.25, color = -1, part = -1;
    for (var i = 0; i < squares.length; i++) {
      var s = squares[i];
      if (s.along * 0.9 + s.tint * 0.1 > front) continue;
      if (s.part !== part) { part = s.part; ctx.globalAlpha = light[part]; }
      if (s.color !== color) { color = s.color; ctx.fillStyle = COLORS[color]; }
      if (path.length) { // the first square of a block draws it, the others stay hidden
        var bx = Math.floor(s.x / block), by = Math.floor(s.y / block), key = bx + '_' + by;
        if (blocks[key]) continue;
        if (blocks[key] === undefined) {
          blocks[key] = random(bx * 13.7 + by * 7.9) < freshness((bx + 0.5) * block, (by + 0.5) * block) * 1.25;
          if (blocks[key]) { ctx.fillRect(bx * block, by * block, block - 1.5, block - 1.5); continue; }
        }
      }
      ctx.fillRect(s.x, s.y, size, size);
    }
    ctx.globalAlpha = 1;
    big.forEach(function (b, n) {
      var p = Math.max(0, Math.min(1, (progress - 0.78 - n * 0.08) / 0.14));
      if (!p) return;
      var side = b.side * (1 - Math.pow(1 - p, 3)), o = (b.side - side) / 2;
      var gap = 9.5 + ring * 5;
      ctx.strokeStyle = ring > 0.5 ? COLORS[0] : COLORS[2]; ctx.lineWidth = 1;
      ctx.globalAlpha = p * light[2];
      ctx.strokeRect(b.x - gap, b.y - gap, b.side + gap * 2, b.side + gap * 2);
      ctx.fillStyle = COLORS[0];
      ctx.fillRect(b.x + o, b.y + o, side, side);
      ctx.globalAlpha = 1;
    });
  }

  function play() {
    if (started) return;
    started = true;
    var start = performance.now();
    (function frame(now) {
      progress = Math.max(0, Math.min(1, (now - start) / DURATION));
      draw();
      if (progress < 1) window.requestAnimationFrame(frame);
    })(start);
  }

  /* Mouse: ease towards the target, and stop drawing once everything has settled */
  function react() {
    if (running) return;
    running = true;
    (function frame(now) {
      var ease = still ? 1 : 0.16, moving = false;
      function near(from, to) {
        var next = from + (to - from) * ease;
        if (Math.abs(to - next) < 0.005) return to;
        moving = true;
        return next;
      }
      path = path.filter(function (p) { p.left = 1 - (now - p.t) / LIFE; return p.left > 0; });
      if (path.length) moving = true;
      ring = near(ring, step === 2 ? 1 : 0);
      for (var i = 0; i < 3; i++) light[i] = near(light[i], step < 0 || step === i ? 1 : 0.2);
      draw();
      if (moving) window.requestAnimationFrame(frame);
      else running = false;
    })(performance.now());
  }

  if (mouse) {
    if (!still) {
      canvas.addEventListener('pointermove', function (e) {
        var rect = canvas.getBoundingClientRect();
        var x = e.clientX - rect.left, y = e.clientY - rect.top;
        var dx = last ? x - last.x : 0, dy = last ? y - last.y : 0, moved = Math.sqrt(dx * dx + dy * dy);
        if (last && moved < 8) return;
        var parts = Math.max(1, Math.min(16, Math.ceil(moved / 14))); // fill the gaps of a fast pointer
        for (var i = 1; i <= parts; i++) {
          path.push({ x: x - dx * (1 - i / parts), y: y - dy * (1 - i / parts), t: performance.now(), left: 1 });
        }
        last = { x: x, y: y };
        if (path.length > 80) path.splice(0, path.length - 80);
        react();
      });
      canvas.addEventListener('pointerleave', function () { last = null; });
    }
    Array.prototype.forEach.call(document.querySelectorAll('.sorting__steps li'), function (li, i) {
      li.addEventListener('pointerenter', function () { step = i; react(); });
      li.addEventListener('pointerleave', function () { step = -1; react(); });
    });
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
