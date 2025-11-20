/**
 * Contribua page scripts: mobile menu functionality
 */
(function () {
  "use strict";

  const initMobileMenu = () => {
    const toggleButton = document.querySelector("[data-menu-toggle]");
    const menuPanel = document.getElementById("mobile-menu");

    if (!toggleButton || !menuPanel) return;

    const menuLinks = Array.from(menuPanel.querySelectorAll("a"));
    const desktopMediaQuery = window.matchMedia("(min-width: 768px)");

    const handleEscapeKey = (event) => {
      if (event.key === "Escape") {
        closeMenu(true);
      }
    };

    const isMenuOpen = () => {
      return toggleButton.getAttribute("aria-expanded") === "true";
    };

    const setMenuState = (shouldOpen) => {
      menuPanel.classList.toggle("hidden", !shouldOpen);
      toggleButton.setAttribute("aria-expanded", String(shouldOpen));

      if (shouldOpen) {
        document.addEventListener("keydown", handleEscapeKey);
      } else {
        document.removeEventListener("keydown", handleEscapeKey);
      }
    };

    const closeMenu = (shouldFocusToggle = false) => {
      const wasOpen = isMenuOpen();
      setMenuState(false);

      if (shouldFocusToggle && wasOpen) {
        toggleButton.focus();
      }
    };

    const toggleMenu = () => {
      setMenuState(!isMenuOpen());
    };

    const handleDesktopResize = (event) => {
      if (event.matches) {
        closeMenu();
      }
    };

    toggleButton.addEventListener("click", toggleMenu);
    menuLinks.forEach((link) => {
      link.addEventListener("click", () => closeMenu());
    });

    if (desktopMediaQuery.addEventListener) {
      desktopMediaQuery.addEventListener("change", handleDesktopResize);
    } else {
      desktopMediaQuery.addListener(handleDesktopResize);
    }
  };

  const initialize = () => {
    initMobileMenu();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();
