(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const revealAnimatedElements = () => {
    const animatedElements = document.querySelectorAll('[data-animate]');
    if (!animatedElements.length) return;

    if (prefersReducedMotion.matches) {
      animatedElements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    animatedElements.forEach((element, index) => {
      const delay = index * 120 + 80;
      window.setTimeout(() => element.classList.add('is-visible'), delay);
    });
  };

  const enableSmoothScroll = () => {
    if (prefersReducedMotion.matches) return;

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (event) => {
        const targetId = anchor.hash;
        if (!targetId || targetId === '#') return;

        const target = document.querySelector(targetId);
        if (!target) return;

        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      });
    });
  };

  const initMobileMenu = () => {
    const toggleBtn = document.querySelector('[data-menu-toggle]');
    const panel = document.getElementById('mobile-menu');
    if (!toggleBtn || !panel) return;

    const menuLinks = panel.querySelectorAll('a');
    const desktopQuery = window.matchMedia('(min-width: 768px)');
    panel.setAttribute('aria-hidden', 'true');

    const isExpanded = () => toggleBtn.getAttribute('aria-expanded') === 'true';

    const setMenuVisibility = (isOpen) => {
      panel.classList.toggle('hidden', !isOpen);
      panel.setAttribute('aria-hidden', String(!isOpen));
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        closeMenu();
        toggleBtn.focus();
      }
    };

    const openMenu = () => {
      if (isExpanded()) return;
      setMenuVisibility(true);
      document.addEventListener('keydown', handleEscape);
    };

    const closeMenu = () => {
      if (!isExpanded()) return;
      setMenuVisibility(false);
      document.removeEventListener('keydown', handleEscape);
    };

    const toggleMenu = () => {
      if (isExpanded()) {
        closeMenu();
        return;
      }
      openMenu();
    };

    const handleDesktopChange = (event) => {
      if (event.matches) {
        closeMenu();
      }
    };

    toggleBtn.addEventListener('click', toggleMenu);
    menuLinks.forEach((link) => link.addEventListener('click', closeMenu));

    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', handleDesktopChange);
    } else if (typeof desktopQuery.addListener === 'function') {
      desktopQuery.addListener(handleDesktopChange);
    }
  };

  const onReady = () => {
    revealAnimatedElements();
    enableSmoothScroll();
    initMobileMenu();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady, { once: true });
  } else {
    onReady();
  }
})();
