/* Kalaread Consulting · Verdict v1.2 Interactive Logic (Pure Client-Side, Zero Tracking) */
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

  // 3. Outside-In Architecture interactive track focus
  var archStage = document.querySelector('[data-arch-diagram]');
  var tracks = document.querySelectorAll('[data-track]');
  if (archStage && tracks.length) {
    tracks.forEach(function (card) {
      var key = card.getAttribute('data-track');
      var enter = function () { archStage.setAttribute('data-focus', key); };
      var leave = function () { archStage.removeAttribute('data-focus'); };
      card.addEventListener('mouseenter', enter);
      card.addEventListener('mouseleave', leave);
      card.addEventListener('focus', enter);
      card.addEventListener('blur', leave);
    });
  }

  // 4. Interactive 90-Second Perimeter Self-Check (Client-Side Radial Gauge)
  var checkRoot = document.querySelector('[data-self-check]');
  if (checkRoot) {
    var items = Array.prototype.slice.call(checkRoot.querySelectorAll('[data-check-item]'));
    var arc = checkRoot.querySelector('[data-gauge-arc]');
    var scoreEl = checkRoot.querySelector('[data-gauge-score]');
    var statusEl = checkRoot.querySelector('[data-gauge-status]');
    var noteEl = checkRoot.querySelector('[data-gauge-note]');
    var resetBtn = checkRoot.querySelector('[data-check-reset]');
    var circumference = 2 * Math.PI * 126; // r = 126

    function renderScore() {
      var checked = items.filter(function (el) {
        return el.getAttribute('aria-pressed') === 'true';
      }).length;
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
          statusEl.textContent = 'Click controls you can verify today';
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
          noteEl.textContent = 'Check every item you can verify right now without guessing. Zero data leaves your device.';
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

    renderScore();
  }

  // 5. Redacted 48h Report Structure Modal
  var modal = document.getElementById('sample-modal');
  if (modal) {
    var openBtns = document.querySelectorAll('[data-open-sample]');
    var closeBtns = modal.querySelectorAll('[data-close-sample]');
    var openModal = function () {
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
    };
    var closeModal = function () {
      modal.hidden = true;
      document.body.style.overflow = '';
    };
    openBtns.forEach(function (b) { b.addEventListener('click', openModal); });
    closeBtns.forEach(function (b) { b.addEventListener('click', closeModal); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
  }

  // 6. Subtle damped desktop parallax on Hero K-Branch background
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
