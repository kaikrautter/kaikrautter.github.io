/*
 * Kai Krautter - site behaviour (no dependencies)
 * - header gets a background once the page scrolls
 * - menu button on phones
 * - highlights the section you are reading in the navigation
 */
(function () {
  'use strict';

  var header = document.querySelector('[data-header]');
  var toggle = document.querySelector('.nav-toggle');
  var label = toggle ? toggle.querySelector('.nav-toggle-label') : null;
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-list a'));

  /* Header background on scroll ------------------------------------------ */
  function updateHeader() {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* Phone menu ------------------------------------------------------------ */
  function setMenu(open) {
    if (!toggle) return;
    toggle.setAttribute('aria-expanded', String(open));
    header.classList.toggle('is-open', open);
    if (label) label.textContent = open ? 'Close' : 'Menu';
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    links.forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && header.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (header.classList.contains('is-open') && !header.contains(event.target)) {
        setMenu(false);
      }
    });

    var desktop = window.matchMedia('(min-width: 760px)');
    var closeOnDesktop = function (event) { if (event.matches) setMenu(false); };
    if (desktop.addEventListener) desktop.addEventListener('change', closeOnDesktop);
  }

  /* Current section in the navigation ------------------------------------ */
  if ('IntersectionObserver' in window) {
    var byId = {};
    links.forEach(function (link) { byId[link.hash.slice(1)] = link; });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) { link.removeAttribute('aria-current'); });
        var active = byId[entry.target.id];
        if (active) active.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    document.querySelectorAll('main > section[id]').forEach(function (section) {
      observer.observe(section);
    });
  }

  /* Current year in the footer ------------------------------------------- */
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
