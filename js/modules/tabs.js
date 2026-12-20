// Вкладки: услуги (у каждой вкладки своя панель) и команда (одна панель на всех).
// Переключение кликом и стрелками влево/вправо, как советует WAI-ARIA.
export function initTabs() {
  document.querySelectorAll('[data-tabs]').forEach((list) => {
    const tabs = [...list.querySelectorAll('[role="tab"]')];

    const select = (tab) => {
      tabs.forEach((t) => {
        const selected = t === tab;
        t.setAttribute('aria-selected', selected);
        // Tab-клавишей попадаем только в выбранную вкладку, остальные — стрелками
        t.tabIndex = selected ? 0 : -1;
      });

      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      const shared = tabs.every((t) => t.getAttribute('aria-controls') === panel.id);

      if (shared) {
        // Команда: панель одна, меняем в ней имя и связь с выбранной вкладкой
        panel.setAttribute('aria-labelledby', tab.id);
        const name = panel.querySelector('[data-tab-name]');
        if (name) name.textContent = tab.textContent.trim();
      } else {
        // Услуги: показываем панель выбранной вкладки, остальные прячем
        tabs.forEach((t) => {
          document.getElementById(t.getAttribute('aria-controls')).hidden = t !== tab;
        });
      }
    };

    list.addEventListener('click', (event) => {
      const tab = event.target.closest('[role="tab"]');
      if (tab) select(tab);
    });

    list.addEventListener('keydown', (event) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!step) return;
      const index = tabs.indexOf(document.activeElement);
      // % по кругу: после последней вкладки — первая
      const next = tabs[(index + step + tabs.length) % tabs.length];
      next.focus();
      select(next);
    });
  });
}
