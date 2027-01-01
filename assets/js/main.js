/* Kalaread Consulting · menu, active section and footer year. No tracking. */
(function () {
  'use strict';

  var yearEl = document.querySelector('[data-year]');
  if (yearEl) {
    var year = new Date().getFullYear();
    if (year >= 2026) yearEl.textContent = String(year);
  }

  /* Navigation drawer */
  var toggle = document.querySelector('[data-nav-toggle]');
  var menu = document.querySelector('[data-nav-menu]');
  if (toggle && menu) {
    function setOpen(open, restoreFocus) {
      menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (!open && restoreFocus) toggle.focus();
    }

    toggle.addEventListener('click', function () {
      setOpen(!menu.classList.contains('is-open'), false);
    });

    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false, false);
      });
    });

    document.addEventListener('click', function (e) {
      if (menu.classList.contains('is-open') && !menu.contains(e.target) && !toggle.contains(e.target)) {
        setOpen(false, false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        setOpen(false, true);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 768 && menu.classList.contains('is-open')) {
        setOpen(false, false);
      }
    });
  }

  /* Scroll spy nav state */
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
      var section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }
})();
