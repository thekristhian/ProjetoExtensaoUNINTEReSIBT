// Contribua page scripts: mobile menu functionality
(function () {
  'use strict';

  const onReady = () => {
    initMobileMenu();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady, { once: true });
  } else {
    onReady();
  }
})();

// Mobile menu: accessible toggle for small screens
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

  // Close menu when a navigation link is activated
  links.forEach((a) => a.addEventListener('click', closeMenu));

  // Ensure menu is closed when switching to desktop layout
  window.addEventListener('resize', () => {
    if (window.matchMedia('(min-width: 768px)').matches) {
      closeMenu();
    }
  });
}
