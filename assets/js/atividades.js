/**
 * Atividades page scripts: mobile menu and scroll animations
 */
(function () {
  "use strict";

  const initMobileMenu = () => {
    const toggleButton = document.querySelector("[data-menu-toggle]");
    const menuPanel = document.getElementById("mobile-menu");

    if (!toggleButton || !menuPanel) return;

    const handleToggleClick = () => {
      const isExpanded = toggleButton.getAttribute("aria-expanded") === "true";
      toggleButton.setAttribute("aria-expanded", String(!isExpanded));
      menuPanel.classList.toggle("hidden");
    };

    toggleButton.addEventListener("click", handleToggleClick);
  };

  const initScrollAnimations = () => {
    const observerOptions = {
      root: null,
      rootMargin: "0px 0px -100px 0px",
      threshold: 0.1,
    };

    const handleIntersection = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    };

    const observer = new IntersectionObserver(
      handleIntersection,
      observerOptions
    );
    const animatedElements = document.querySelectorAll("[data-animate]");

    animatedElements.forEach((element) => {
      observer.observe(element);
    });
  };

  const initialize = () => {
    initMobileMenu();
    initScrollAnimations();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();
