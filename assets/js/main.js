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
    initMobileMenu();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady, { once: true });
  } else {
    onReady();
  }
})();

// Mobile menu: accessible toggle for small screens (index header)
function initMobileMenu() {
  const toggleBtn = document.querySelector('[data-menu-toggle]');
  const panel = document.getElementById('mobile-menu');
  if (!toggleBtn || !panel) return;

  const links = Array.from(panel.querySelectorAll('a'));

  const onKeydown = (e) => {
    if (e.key === 'Escape') {
      closeMenu();
      toggleBtn.focus();
    }
  };

  const openMenu = () => {
    panel.classList.remove('hidden');
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.addEventListener('keydown', onKeydown);
  };

  const closeMenu = () => {
    panel.classList.add('hidden');
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.removeEventListener('keydown', onKeydown);
  };

  toggleBtn.addEventListener('click', () => {
    const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    if (expanded) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close on link click
  links.forEach((a) => a.addEventListener('click', closeMenu));

  // Close when switching to desktop layout
  window.addEventListener('resize', () => {
    if (window.matchMedia('(min-width: 768px)').matches) {
      closeMenu();
    }
  });
}
