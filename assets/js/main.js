// Main site scripts: animations and smooth scrolling
(function () {
  'use strict';

  const initAnimations = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animatedElements = document.querySelectorAll('[data-animate]');
    if (!animatedElements.length) return;

    if (prefersReduced) {
      animatedElements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    animatedElements.forEach((el, index) => {
      const delay = index * 120 + 80;
      window.setTimeout(() => el.classList.add('is-visible'), delay);
    });
  };

  const initSmoothScroll = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (event) => {
        const targetId = anchor.getAttribute('href');
        if (!targetId || targetId === '#') return;
        const target = document.querySelector(targetId);
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      });
    });
  };

  const onReady = () => {
    initAnimations();
    initSmoothScroll();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady, { once: true });
  } else {
    onReady();
  }
})();
