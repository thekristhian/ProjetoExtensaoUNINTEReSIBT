// Ensino page scripts: tabs behavior with ARIA improvements
(function () {
  "use strict";

  const select = (q, ctx = document) => ctx.querySelector(q);
  const selectAll = (q, ctx = document) => Array.from(ctx.querySelectorAll(q));

  const setTabAccessibility = (buttons, contents, activeId) => {
    buttons.forEach((btn) => {
      const isActive = btn.dataset.tab === activeId;
      btn.setAttribute("aria-selected", String(isActive));
      btn.tabIndex = isActive ? 0 : -1;

      // Modern light theme: active = blue bg + white text + shadow, inactive = muted text
      btn.classList.toggle("tab-button-active", isActive);
    });

    contents.forEach((panel) => {
      const shouldShow = panel.id === activeId;
      panel.classList.toggle("hidden", !shouldShow);
    });
  };

  const initTabs = () => {
    const tabButtons = selectAll(".tab-button");
    const tabContents = selectAll(".tab-content");
    if (!tabButtons.length || !tabContents.length) return;

    // Ensure each button has role and controls set
    tabButtons.forEach((btn) => {
      btn.setAttribute("role", "tab");
      const targetId = btn.dataset.tab;
      if (targetId) btn.setAttribute("aria-controls", targetId);
    });

    const activate = (id) => setTabAccessibility(tabButtons, tabContents, id);

    tabButtons.forEach((button) => {
      button.addEventListener("click", () => activate(button.dataset.tab));

      // Simple keyboard navigation between tabs
      button.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        const index = tabButtons.indexOf(button);
        const nextIndex =
          e.key === "ArrowRight"
            ? (index + 1) % tabButtons.length
            : (index - 1 + tabButtons.length) % tabButtons.length;
        const nextBtn = tabButtons[nextIndex];
        nextBtn.focus();
        activate(nextBtn.dataset.tab);
      });
    });

    // Activate first tab by default
    activate(tabButtons[0].dataset.tab);
  };

  const initAnimations = () => {
    const elements = document.querySelectorAll("[data-animate]");
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -100px 0px",
        threshold: 0.1,
      }
    );

    elements.forEach((el) => observer.observe(el));
  };

  const initAccordionAnimations = () => {
    const accordions = document.querySelectorAll(".accordion-card");

    accordions.forEach((accordion) => {
      const summary = accordion.querySelector("summary");
      const content = accordion.querySelector(".accordion-content");

      if (!summary || !content) return;

      // Previne o comportamento padrão para controlar a animação
      summary.addEventListener("click", (e) => {
        e.preventDefault();

        const isOpen = accordion.hasAttribute("open");

        if (isOpen) {
          // Anima o fechamento
          const startHeight = content.offsetHeight;
          content.style.height = startHeight + "px";

          requestAnimationFrame(() => {
            content.style.opacity = "0";
            content.style.transform = "translateY(-8px)";
            content.style.height = "0px";
          });

          setTimeout(() => {
            accordion.removeAttribute("open");
            content.style.height = "";
            content.style.opacity = "";
            content.style.transform = "";
          }, 300);
        } else {
          // Abre o accordion primeiro
          accordion.setAttribute("open", "");

          // Pega a altura natural do conteúdo
          const startHeight = content.offsetHeight;

          // Define altura 0 e prepara para animação
          content.style.height = "0px";
          content.style.opacity = "0";
          content.style.transform = "translateY(-8px)";

          requestAnimationFrame(() => {
            content.style.height = startHeight + "px";
            content.style.opacity = "1";
            content.style.transform = "translateY(0)";
          });

          // Remove o height inline após a animação
          setTimeout(() => {
            content.style.height = "";
          }, 300);
        }
      });
    });
  };

  const onReady = () => {
    initTabs();
    initMobileMenu();
    initAnimations();
    initAccordionAnimations();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", onReady, { once: true });
  } else {
    onReady();
  }
})();

// Mobile menu: accessible toggle for small screens
function initMobileMenu() {
  const toggleBtn = document.querySelector("[data-menu-toggle]");
  const panel = document.getElementById("mobile-menu");
  if (!toggleBtn || !panel) return;

  const links = Array.from(panel.querySelectorAll("a"));

  const onKeydown = (e) => {
    if (e.key === "Escape") {
      closeMenu();
      toggleBtn.focus();
    }
  };

  const openMenu = () => {
    panel.classList.remove("hidden");
    toggleBtn.setAttribute("aria-expanded", "true");
    document.addEventListener("keydown", onKeydown);
  };

  const closeMenu = () => {
    panel.classList.add("hidden");
    toggleBtn.setAttribute("aria-expanded", "false");
    document.removeEventListener("keydown", onKeydown);
  };

  toggleBtn.addEventListener("click", () => {
    const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
    if (expanded) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close menu when a navigation link is activated
  links.forEach((a) => a.addEventListener("click", closeMenu));

  // Ensure menu is closed when switching to desktop layout
  window.addEventListener("resize", () => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      closeMenu();
    }
  });
}
