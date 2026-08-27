/* GEMMA × SABA — interacciones mínimas.
   Sin dependencias externas. Todo degrada si JS falla. */

(function () {
  'use strict';

  /* ── Menú móvil ── */
  var burger = document.getElementById('navBurger');
  var links = document.getElementById('navLinks');

  if (burger && links) {
    burger.addEventListener('click', function () {
      var open = links.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    });

    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        links.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ── Sombra del nav al hacer scroll ── */
  var nav = document.getElementById('nav');
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle('is-stuck', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── FAQ: solo un acordeón abierto a la vez ── */
  var faqItems = document.querySelectorAll('.faq__item');
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });

  /* ── Reveal al entrar en viewport ── */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reduce && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll(
      '.sec .display, .sec .lead, .card, .prod, .cuatro__item, .paso, ' +
      '.regla, .estudio__item, .stat, .tabla, .aviso, .registro__main, .registro__qr, .kit__list, .kit__art, .tip'
    );
    targets.forEach(function (el) {
      el.classList.add('reveal');
      // escalonar elementos hermanos dentro de una misma cuadricula
      var sibs = el.parentElement ? el.parentElement.children : [];
      var idx = Array.prototype.indexOf.call(sibs, el);
      if (idx > 0) el.style.setProperty('--rd', Math.min(idx * 0.09, 0.45) + 's');
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });

    targets.forEach(function (el) { io.observe(el); });
  }

  /* ── Conteo de las cifras de mercado ── */
  if (!reduce && 'IntersectionObserver' in window) {
    var counters = document.querySelectorAll('[data-count]');

    var animate = function (el) {
      var end = parseFloat(el.getAttribute('data-count'));
      var prefix = el.getAttribute('data-prefix') || '';
      var suffix = el.getAttribute('data-suffix') || '';
      var start = performance.now();
      var dur = 1400;

      var step = function (now) {
        var t = Math.min((now - start) / dur, 1);
        var eased = 1 - Math.pow(1 - t, 3);
        var val = Math.round(end * eased);
        el.textContent = prefix + val.toLocaleString('es-MX') + suffix;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        animate(entry.target);
        co.unobserve(entry.target);
      });
    }, { threshold: 0.5 });

    counters.forEach(function (el) { co.observe(el); });
  }

})();
