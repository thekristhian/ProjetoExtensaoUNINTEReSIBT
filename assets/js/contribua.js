// Contribua page scripts: mobile menu functionality
(function () {
  'use strict';

  const onReady = (callback) => {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', callback, { once: true });
    } else {
      callback();
    }
  };

  const initMobileMenu = () => {
    const toggleBtn = document.querySelector('[data-menu-toggle]');
    const menuPanel = document.getElementById('mobile-menu');

    if (!toggleBtn || !menuPanel) return;

    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const focusableLinks = Array.from(menuPanel.querySelectorAll('a'));

    const handleKeydown = (event) => {
      if (event.key === 'Escape') {
        closeMenu(true);
      }
    };

    const isOpen = () => toggleBtn.getAttribute('aria-expanded') === 'true';

    const setMenuState = (shouldOpen) => {
      menuPanel.classList.toggle('hidden', !shouldOpen);
      toggleBtn.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');

      if (shouldOpen) {
        document.addEventListener('keydown', handleKeydown);
      } else {
        document.removeEventListener('keydown', handleKeydown);
      }
    };

    const closeMenu = (shouldFocusToggle = false) => {
      const wasOpen = isOpen();
      setMenuState(false);

      if (shouldFocusToggle && wasOpen) {
        toggleBtn.focus();
      }
    };

    const toggleMenu = () => {
      setMenuState(!isOpen());
    };

    toggleBtn.addEventListener('click', toggleMenu);
    focusableLinks.forEach((link) => link.addEventListener('click', () => closeMenu()));

    const handleDesktopChange = (event) => {
      if (event.matches) {
        closeMenu();
      }
    };

    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', handleDesktopChange);
    } else {
      desktopQuery.addListener(handleDesktopChange);
    }
  };

  onReady(initMobileMenu);
})();
