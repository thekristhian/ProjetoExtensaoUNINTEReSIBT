// Ensino page scripts: tabs behavior with ARIA improvements
(function () {
  'use strict';

  const select = (q, ctx = document) => ctx.querySelector(q);
  const selectAll = (q, ctx = document) => Array.from(ctx.querySelectorAll(q));

  const setTabAccessibility = (buttons, contents, activeId) => {
    buttons.forEach((btn) => {
      const isActive = btn.dataset.tab === activeId;
      btn.setAttribute('aria-selected', String(isActive));
      btn.tabIndex = isActive ? 0 : -1;
      
      // Modern light theme: active = blue bg + white text + shadow, inactive = muted text
      if (isActive) {
        btn.classList.add('bg-blue-900', 'text-white', 'shadow-sm');
        btn.classList.remove('text-slate-600');
      } else {
        btn.classList.remove('bg-blue-900', 'text-white', 'shadow-sm');
        btn.classList.add('text-slate-600');
      }
    });

    contents.forEach((panel) => {
      const shouldShow = panel.id === activeId;
      panel.classList.toggle('hidden', !shouldShow);
    });
  };

  const initTabs = () => {
    const tabButtons = selectAll('.tab-button');
    const tabContents = selectAll('.tab-content');
    if (!tabButtons.length || !tabContents.length) return;

    // Ensure each button has role and controls set
    tabButtons.forEach((btn) => {
      btn.setAttribute('role', 'tab');
      const targetId = btn.dataset.tab;
      if (targetId) btn.setAttribute('aria-controls', targetId);
    });

    const activate = (id) => setTabAccessibility(tabButtons, tabContents, id);

    tabButtons.forEach((button) => {
      button.addEventListener('click', () => activate(button.dataset.tab));

      // Simple keyboard navigation between tabs
      button.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        const index = tabButtons.indexOf(button);
        const nextIndex = e.key === 'ArrowRight'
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

  const onReady = () => {
    initTabs();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady, { once: true });
  } else {
    onReady();
  }
})();
