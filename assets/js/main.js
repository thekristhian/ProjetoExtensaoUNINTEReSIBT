/**
 * Main page scripts: animations, smooth scroll, and mobile menu
 */
(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const revealAnimatedElements = () => {
    const animatedElements = document.querySelectorAll("[data-animate]");

    if (!animatedElements.length) return;

    if (prefersReducedMotion.matches) {
      animatedElements.forEach((element) => {
        element.classList.add("is-visible");
      });
      return;
    }

    animatedElements.forEach((element, index) => {
      const delay = index * 120 + 80;
      setTimeout(() => {
        element.classList.add("is-visible");
      }, delay);
    });
  };

  const enableSmoothScroll = () => {
    if (prefersReducedMotion.matches) return;

    const internalLinks = document.querySelectorAll('a[href^="#"]');

    internalLinks.forEach((anchor) => {
      anchor.addEventListener("click", (event) => {
        const targetId = anchor.hash;

        if (!targetId || targetId === "#") return;

        const targetElement = document.querySelector(targetId);

        if (!targetElement) return;

        event.preventDefault();
        targetElement.scrollIntoView({ behavior: "smooth" });
      });
    });
  };

  const initMobileMenu = () => {
    const toggleButton = document.querySelector("[data-menu-toggle]");
    const menuPanel = document.getElementById("mobile-menu");

    if (!toggleButton || !menuPanel) return;

    const menuLinks = menuPanel.querySelectorAll("a");
    const desktopMediaQuery = window.matchMedia("(min-width: 768px)");

    menuPanel.setAttribute("aria-hidden", "true");

    const isMenuOpen = () => {
      return toggleButton.getAttribute("aria-expanded") === "true";
    };

    const setMenuVisibility = (shouldOpen) => {
      menuPanel.classList.toggle("hidden", !shouldOpen);
      menuPanel.setAttribute("aria-hidden", String(!shouldOpen));
      toggleButton.setAttribute("aria-expanded", String(shouldOpen));
    };

    const handleEscapeKey = (event) => {
      if (event.key === "Escape") {
        closeMenu();
        toggleButton.focus();
      }
    };

    const openMenu = () => {
      if (isMenuOpen()) return;

      setMenuVisibility(true);
      document.addEventListener("keydown", handleEscapeKey);
    };

    const closeMenu = () => {
      if (!isMenuOpen()) return;

      setMenuVisibility(false);
      document.removeEventListener("keydown", handleEscapeKey);
    };

    const toggleMenu = () => {
      if (isMenuOpen()) {
        closeMenu();
      } else {
        openMenu();
      }
    };

    const handleDesktopResize = (event) => {
      if (event.matches) {
        closeMenu();
      }
    };

    toggleButton.addEventListener("click", toggleMenu);
    menuLinks.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    if (desktopMediaQuery.addEventListener) {
      desktopMediaQuery.addEventListener("change", handleDesktopResize);
    } else {
      desktopMediaQuery.addListener(handleDesktopResize);
    }
  };

  const initialize = () => {
    revealAnimatedElements();
    enableSmoothScroll();
    initMobileMenu();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();
