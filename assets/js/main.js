/* Kalaread Consulting · True Verdict Interactive Logic (Pure Client-Side, Zero Tracking) */
(function () {
  'use strict';

  // 1. Dynamic copyright year
  var yearEl = document.querySelector('[data-year]');
  if (yearEl) {
    var y = new Date().getFullYear();
    if (y >= 2026) yearEl.textContent = String(y);
  }

  // 2. Mobile navigation drawer
  var toggle = document.querySelector('[data-nav-toggle]');
  var menu = document.querySelector('[data-nav-menu]');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Scroll-spy active indicator in Optical White nav
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('[data-nav-link]'));
  if (navLinks.length && 'IntersectionObserver' in window) {
    var linkMap = {};
    navLinks.forEach(function (a) { linkMap[a.getAttribute('data-nav-link')] = a; });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && linkMap[entry.target.id]) {
          navLinks.forEach(function (a) { a.classList.remove('is-active'); });
          linkMap[entry.target.id].classList.add('is-active');
        }
      });
    }, { rootMargin: '-25% 0px -60% 0px' });

    Object.keys(linkMap).forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) observer.observe(sec);
    });
  }

  // 4. Hero Interactive 48h Perimeter Telemetry Console (Tabs + Calm Auto-Cycle)
  var consoleRoot = document.querySelector('[data-console]');
  if (consoleRoot) {
    var cTabs = Array.prototype.slice.call(consoleRoot.querySelectorAll('[data-console-tab]'));
    var cPanels = Array.prototype.slice.call(consoleRoot.querySelectorAll('[data-console-panel]'));
    var cBar = consoleRoot.querySelector('[data-console-bar]');
    var activeIdx = 0;
    var userInteracted = false;

    function selectConsole(idx) {
      activeIdx = idx;
      var key = cTabs[idx].getAttribute('data-console-tab');
      cTabs.forEach(function (t, i) {
        var on = i === idx;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      cPanels.forEach(function (p) {
        var match = p.getAttribute('data-console-panel') === key;
        p.classList.toggle('is-active', match);
        p.hidden = !match;
      });
      if (cBar) cBar.style.transform = 'translateX(' + (idx * 100) + '%)';
    }

    cTabs.forEach(function (tab, idx) {
      tab.addEventListener('click', function () {
        userInteracted = true;
        selectConsole(idx);
      });
    });

    var reduceMotionPref = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotionPref && cTabs.length > 1) {
      window.setInterval(function () {
        if (!userInteracted) selectConsole((activeIdx + 1) % cTabs.length);
      }, 6000);
    }
  }

  // 5. Inline 3-Page Report Anatomy Inspector
  var riRoot = document.querySelector('[data-report-inspector]');
  if (riRoot) {
    var riTabs = Array.prototype.slice.call(riRoot.querySelectorAll('[data-report-tab]'));
    var riPanels = Array.prototype.slice.call(riRoot.querySelectorAll('[data-report-panel]'));
    riTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var key = tab.getAttribute('data-report-tab');
        riTabs.forEach(function (t) {
          var on = t === tab;
          t.classList.toggle('is-active', on);
          t.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        riPanels.forEach(function (p) {
          var match = p.getAttribute('data-report-panel') === key;
          p.classList.toggle('is-active', match);
          p.hidden = !match;
        });
      });
    });
  }

  // 6. Outside-In Architecture Interactive Progression Stepper
  var archRoot = document.querySelector('[data-arch-stepper]');
  if (archRoot) {
    var aSteps = Array.prototype.slice.call(archRoot.querySelectorAll('[data-arch-step]'));
    var aPanels = Array.prototype.slice.call(archRoot.querySelectorAll('[data-arch-panel]'));
    aSteps.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-arch-step');
        aSteps.forEach(function (s) {
          var on = s === btn;
          s.classList.toggle('is-active', on);
          s.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        aPanels.forEach(function (p) {
          var match = p.getAttribute('data-arch-panel') === key;
          p.classList.toggle('is-active', match);
          p.hidden = !match;
        });
      });
    });
  }

  // 7. Interactive 90-Second Perimeter Readiness Instrument + Copy Summary
  var checkRoot = document.querySelector('[data-self-check]');
  if (checkRoot) {
    var items = Array.prototype.slice.call(checkRoot.querySelectorAll('[data-check-item]'));
    var arc = checkRoot.querySelector('[data-gauge-arc]');
    var scoreEl = checkRoot.querySelector('[data-gauge-score]');
    var statusEl = checkRoot.querySelector('[data-gauge-status]');
    var noteEl = checkRoot.querySelector('[data-gauge-note]');
    var resetBtn = checkRoot.querySelector('[data-check-reset]');
    var copyBtn = checkRoot.querySelector('[data-copy-summary]');
    var circumference = 2 * Math.PI * 112; // r = 112

    function getCheckedItems() {
      return items.filter(function (el) { return el.getAttribute('aria-pressed') === 'true'; });
    }

    function renderScore() {
      var checked = getCheckedItems().length;
      var total = items.length;
      var gaps = total - checked;
      var offset = circumference * (1 - checked / total);

      if (arc) {
        arc.style.strokeDasharray = circumference.toFixed(2);
        arc.style.strokeDashoffset = offset.toFixed(2);
        arc.style.stroke = checked >= 8 ? '#34D399' : '#1D4BFD';
      }
      if (scoreEl) scoreEl.textContent = checked + ' / ' + total;
      if (statusEl) {
        if (checked === 0) {
          statusEl.textContent = 'Select verified controls';
          statusEl.setAttribute('fill', '#7CA0FF');
        } else if (checked >= 8) {
          statusEl.textContent = gaps === 0 ? 'All 10 Controls Self-Verified' : gaps + ' Remaining Blind Spot' + (gaps > 1 ? 's' : '');
          statusEl.setAttribute('fill', '#34D399');
        } else {
          statusEl.textContent = gaps + ' Unverified Blind Spots';
          statusEl.setAttribute('fill', '#7CA0FF');
        }
      }
      if (noteEl) {
        if (checked === 0) {
          noteEl.textContent = 'Tick only what you can prove today. Zero information leaves your browser.';
        } else if (checked <= 4) {
          noteEl.textContent = 'High external blind-spot exposure. A 48-hour independent perimeter test gives you an exact fix order before an audit or incident.';
        } else if (checked <= 7) {
          noteEl.textContent = 'Scores under 8/10 typically hide forgotten hosts, DMARC gaps, or questionnaire blockers that surface during enterprise deals.';
        } else {
          noteEl.textContent = 'Strong internal baseline. An external 48-hour test validates your assumptions and produces a 1-page External Attestation for buyers.';
        }
      }
    }

    items.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('aria-pressed') !== 'true';
        btn.setAttribute('aria-pressed', next ? 'true' : 'false');
        renderScore();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        items.forEach(function (btn) { btn.setAttribute('aria-pressed', 'false'); });
        renderScore();
      });
    }

    if (copyBtn && navigator.clipboard) {
      copyBtn.addEventListener('click', function () {
        var checked = getCheckedItems().length;
        var missing = items
          .filter(function (el) { return el.getAttribute('aria-pressed') !== 'true'; })
          .map(function (el) { return '- ' + el.querySelector('.ctile__text').textContent; });
        var lines = [
          'Kalaread 90-Second Perimeter Readiness Summary',
          'Score: ' + checked + ' / ' + items.length,
          missing.length ? '\nUnverified gaps:\n' + missing.join('\n') : '\nAll 10 controls self-verified.',
          '\nIndependent 48h External Verification (490 EUR): https://kalaread.com'
        ];
        navigator.clipboard.writeText(lines.join('\n')).then(function () {
          var prev = copyBtn.textContent;
          copyBtn.textContent = 'Summary Copied ✓';
          window.setTimeout(function () { copyBtn.textContent = prev; }, 2200);
        });
      });
    }

    renderScore();
  }

  // 8. Subtle damped desktop parallax on Hero Light K-Branch background
  var heroSection = document.querySelector('.hero');
  var heroBg = document.querySelector('[data-parallax-bg]');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  if (heroSection && heroBg && !reduceMotion && finePointer) {
    var tx = 0, ty = 0, cx = 0, cy = 0, rafId = 0;
    function step() {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      heroBg.style.setProperty('--px', cx.toFixed(2) + 'px');
      heroBg.style.setProperty('--py', cy.toFixed(2) + 'px');
      if (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) {
        rafId = window.requestAnimationFrame(step);
      } else {
        rafId = 0;
      }
    }
    heroSection.addEventListener('pointermove', function (e) {
      var rect = heroSection.getBoundingClientRect();
      var nx = (e.clientX - rect.left) / rect.width - 0.5;
      var ny = (e.clientY - rect.top) / rect.height - 0.5;
      tx = nx * -16;
      ty = ny * -10;
      if (!rafId) rafId = window.requestAnimationFrame(step);
    });
    heroSection.addEventListener('pointerleave', function () {
      tx = 0;
      ty = 0;
      if (!rafId) rafId = window.requestAnimationFrame(step);
    });
  }
})();
