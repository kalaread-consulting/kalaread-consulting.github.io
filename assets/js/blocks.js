/* Kalaread Cobalt Blocks Square-Matrix Shader (Zero Dependencies, Verdict Palette)
 * Pure 1:1 precision squares inspired by @nesdesign.co Cobalt Blocks.
 * Drives: hero, dark (showcase), flag (proof header), horizon (closing bar), close (right field).
 * Uses ResizeObserver + capped DPR + IntersectionObserver pause + static Frame 0 for reduced motion.
 */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

  function hash(ix, iy) {
    var n = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453123;
    return n - Math.floor(n);
  }
  function smoothstep(t) { return t * t * (3.0 - 2.0 * t); }
  function noise2(x, y) {
    var ix = Math.floor(x), iy = Math.floor(y);
    var fx = smoothstep(x - ix), fy = smoothstep(y - iy);
    var a = hash(ix, iy), b = hash(ix + 1, iy);
    var c = hash(ix, iy + 1), d = hash(ix + 1, iy + 1);
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  }
  function fbm(x, y) {
    var v = 0.0, amp = 0.54, freq = 1.0;
    for (var i = 0; i < 3; i++) {
      v += amp * noise2(x * freq, y * freq);
      freq *= 2.02;
      amp *= 0.48;
    }
    return v;
  }

  function colorLight(val) {
    if (val >= 0.76) return '#1D4BFD';
    if (val >= 0.66) return '#3A67FF';
    if (val >= 0.56) return '#94B1FF';
    if (val >= 0.46) return '#D4DFF8';
    return '#EEF2FA';
  }
  function colorDark(val) {
    if (val >= 0.84) return '#CFE0FF';
    if (val >= 0.75) return '#6F96FF';
    if (val >= 0.65) return '#2A5AFF';
    if (val >= 0.54) return '#1D4BFD';
    if (val >= 0.43) return '#143599';
    return '#0A1A4A';
  }

  function initOne(canvas) {
    var ctx = canvas.getContext('2d');
    if (!ctx) return null;
    var mode = canvas.getAttribute('data-blocks') || 'hero';
    var isDark = (mode === 'dark' || mode === 'flag');
    var w = 0, h = 0, dpr = 1, cols = 0, rows = 0;
    var cell = 12, gap = 2, sq = 10;
    var pointerX = 0.72, pointerY = 0.38, pointerStrength = 0, pointerInside = false;
    var visible = true, lastTime = 0.65;

    function configure() {
      var rect = canvas.getBoundingClientRect();
      var nw = Math.max(Math.round(rect.width), 1);
      var nh = Math.max(Math.round(rect.height), 1);
      var ndpr = Math.min(window.devicePixelRatio || 1, 2);
      if (nw === w && nh === h && ndpr === dpr) return;
      w = nw; h = nh; dpr = ndpr;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var mobile = window.innerWidth <= 640;
      if (mode === 'flag' || mode === 'horizon') {
        cell = mobile ? 9 : 11;
        gap = 2;
      } else {
        cell = mobile ? 10 : 12;
        gap = 2;
      }
      sq = cell - gap;
      cols = Math.ceil(w / cell);
      rows = Math.ceil(h / cell);
    }

    function draw(time) {
      if (w <= 1 || h <= 1) return;
      lastTime = time;
      if (isDark) {
        ctx.fillStyle = '#0B0E14';
        ctx.fillRect(0, 0, w, h);
      } else {
        ctx.clearRect(0, 0, w, h);
      }

      var t = time * 0.14;
      var mobile = window.innerWidth <= 640;
      var drawn = 0;
      var threshold = isDark ? 0.32 : 0.36;

      for (var r = 0; r < rows; r++) {
        var py = r * cell;
        var ny = (py + cell * 0.5) / h;
        for (var c = 0; c < cols; c++) {
          var px = c * cell;
          var nx = (px + cell * 0.5) / w;
          var val = 0.0;

          if (mode === 'hero') {
            var wx = fbm(nx * 2.1 + t * 0.28, ny * 2.0 - t * 0.18);
            var wy = fbm(nx * 1.9 - t * 0.20 + 4.3, ny * 2.1 + t * 0.22 + 1.7);
            var base = fbm(nx * 2.8 + wx * 1.35 + t * 0.15, ny * 2.5 + wy * 1.15);
            val = base * 1.12;
            val *= mobile ? (0.88 + 0.24 * Math.sin(nx * Math.PI)) : (0.52 + 0.62 * Math.pow(nx, 0.52));
            if (pointerStrength > 0.01) {
              var dx = (nx - pointerX) * (w / h);
              var dy = ny - pointerY;
              var dist = Math.sqrt(dx * dx + dy * dy);
              val += pointerStrength * Math.exp(-dist * dist * 14.0) * 0.30;
            }
          } else if (mode === 'dark') {
            var dwx = fbm(nx * 2.3 - t * 0.22 + 1.9, ny * 2.0 + t * 0.16);
            var dwy = fbm(nx * 2.0 + t * 0.18 + 5.1, ny * 2.4 - t * 0.14);
            var db = fbm(nx * 2.9 + dwx * 1.25, ny * 2.2 + dwy * 1.15);
            // Organic islands stronger on right and upper-right perimeter edge
            val = db * 1.14 * (0.62 + 0.48 * Math.pow(nx, 0.45));
          } else if (mode === 'flag') {
            var fb = fbm(nx * 4.4 + t * 0.26 + 2.7, ny * 1.4 - t * 0.15);
            val = fb * 1.22 * (0.76 + 0.32 * Math.sin(nx * Math.PI * 1.15));
          } else if (mode === 'horizon') {
            var hb = fbm(nx * 5.2 + t * 0.24 + 0.9, ny * 1.35 - t * 0.12);
            val = hb * 1.18 * (0.54 + 0.56 * Math.sin(ny * Math.PI));
          } else {
            var cb = fbm(nx * 2.5 + t * 0.20 + 6.2, ny * 2.2 - t * 0.16);
            val = cb * 1.12 * (0.48 + 0.62 * Math.pow(nx, 0.62));
          }

          if (val >= threshold) {
            ctx.fillStyle = isDark ? colorDark(val) : colorLight(val);
            ctx.fillRect(px, py, sq, sq);
            drawn++;
          }
          if (mode === 'dark' && pointerStrength > 0.01) { // blue light under the pointer
            var lx = (nx - pointerX) * (w / h), ly = ny - pointerY;
            var glow = pointerStrength * Math.exp(-(lx * lx + ly * ly) * 11.0);
            if (glow > 0.04) {
              ctx.globalAlpha = Math.min(1, glow * 1.15);
              ctx.fillStyle = '#1D4BFD';
              ctx.fillRect(px, py, sq, sq);
              ctx.globalAlpha = 1;
            }
          }
        }
      }
      canvas.dataset.rendered = '1';
      canvas.dataset.count = String(drawn);
    }

    configure();
    draw(0.65);

    if ('ResizeObserver' in window) {
      var ro = new ResizeObserver(function () { configure(); draw(lastTime); });
      ro.observe(canvas);
    }
    window.addEventListener('resize', function () { configure(); draw(lastTime); });

    if ((mode === 'hero' || mode === 'dark') && finePointer && !reduceMotion) {
      var heroEl = canvas.closest('.hero, .showcase');
      if (heroEl) {
        heroEl.addEventListener('pointermove', function (e) {
          var rect = canvas.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) return;
          pointerX = (e.clientX - rect.left) / rect.width;
          pointerY = (e.clientY - rect.top) / rect.height;
          pointerInside = true;
          if (mode === 'hero') pointerStrength = 1.0;
        });
        heroEl.addEventListener('pointerleave', function () {
          pointerInside = false;
          if (mode === 'hero') pointerStrength = 0.0;
        });
      }
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) { visible = entry.isIntersecting; });
      }, { threshold: 0.01 });
      io.observe(canvas);
    }

    return {
      tick: function (sec) {
        if (!visible) return;
        if (mode === 'dark') {
          pointerStrength += ((pointerInside ? 1 : 0) - pointerStrength) * 0.14;
          if (pointerStrength < 0.005) pointerStrength = 0;
          var panel = canvas.parentNode.style; // thins the scrim around the pointer, see .showcase__scrim
          panel.setProperty('--lit', pointerStrength.toFixed(3));
          panel.setProperty('--mx', (pointerX * 100).toFixed(2) + '%');
          panel.setProperty('--my', (pointerY * 100).toFixed(2) + '%');
        }
        else pointerStrength *= 0.96;
        draw(sec);
      }
    };
  }

  function boot() {
    var nodes = Array.prototype.slice.call(document.querySelectorAll('canvas[data-blocks]'));
    if (!nodes.length) return;
    var instances = nodes.map(initOne).filter(Boolean);
    if (!instances.length || reduceMotion) return;

    var start = performance.now();
    var running = true;
    var last = 0;
    function loop(now) {
      if (!running) return;
      window.requestAnimationFrame(loop);
      if (now - last < 32) return; // about 30 frames a second: enough for a slow drift, half the work
      last = now;
      var sec = 0.65 + (now - start) * 0.001;
      for (var i = 0; i < instances.length; i++) instances[i].tick(sec);
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { running = false; }
      else if (!running) { running = true; window.requestAnimationFrame(loop); }
    });
    window.requestAnimationFrame(loop);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
