/**
 * Ensino page scripts: tabs behavior with ARIA improvements and mobile menu
 */
(function () {
  "use strict";

  const selectAll = (selector, context = document) => {
    return Array.from(context.querySelectorAll(selector));
  };

  const setTabAccessibility = (buttons, contents, activeId) => {
    buttons.forEach((button) => {
      const isActive = button.dataset.tab === activeId;
      button.setAttribute("aria-selected", String(isActive));
      button.tabIndex = isActive ? 0 : -1;
      button.classList.toggle("tab-button-active", isActive);
    });

    contents.forEach((panel) => {
      panel.classList.toggle("hidden", panel.id !== activeId);
    });
  };

  const initTabs = () => {
    const tabButtons = selectAll(".tab-button");
    const tabContents = selectAll(".tab-content");

    if (!tabButtons.length || !tabContents.length) return;

    tabButtons.forEach((button) => {
      const targetId = button.dataset.tab;
      if (targetId) {
        button.setAttribute("role", "tab");
        button.setAttribute("aria-controls", targetId);
      }
    });

    const activateTab = (tabId) => {
      setTabAccessibility(tabButtons, tabContents, tabId);
    };

    tabButtons.forEach((button, index) => {
      button.addEventListener("click", () => {
        activateTab(button.dataset.tab);
      });

      button.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

        event.preventDefault();
        const nextIndex =
          event.key === "ArrowRight"
            ? (index + 1) % tabButtons.length
            : (index - 1 + tabButtons.length) % tabButtons.length;

        const nextButton = tabButtons[nextIndex];
        nextButton.focus();
        activateTab(nextButton.dataset.tab);
      });
    });

    activateTab(tabButtons[0].dataset.tab);
  };

  const initMobileMenu = () => {
    const toggleButton = document.querySelector("[data-menu-toggle]");
    const menuPanel = document.getElementById("mobile-menu");

    if (!toggleButton || !menuPanel) return;

    const menuLinks = selectAll("a", menuPanel);
    const desktopMediaQuery = window.matchMedia("(min-width: 768px)");

    const handleEscapeKey = (event) => {
      if (event.key === "Escape") {
        closeMenu();
        toggleButton.focus();
      }
    };

    const isMenuOpen = () => {
      return toggleButton.getAttribute("aria-expanded") === "true";
    };

    const openMenu = () => {
      menuPanel.classList.remove("hidden");
      toggleButton.setAttribute("aria-expanded", "true");
      document.addEventListener("keydown", handleEscapeKey);
    };

    const closeMenu = () => {
      menuPanel.classList.add("hidden");
      toggleButton.setAttribute("aria-expanded", "false");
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
    initTabs();
    initMobileMenu();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();
