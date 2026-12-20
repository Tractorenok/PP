// вкладки услуг
export function initTabs() {
  const list = document.querySelector('.tabs__list');
  if (!list) return;

  const tabs = list.querySelectorAll('[role="tab"]');

  function selectTab(tab) {
    tabs.forEach((item) => {
      const panel = document.getElementById(item.getAttribute('aria-controls'));

      if (item === tab) {
        item.setAttribute('aria-selected', true);
        item.tabIndex = 0;
        panel.hidden = false;
      } else {
        item.setAttribute('aria-selected', false);
        item.tabIndex = -1;
        panel.hidden = true;
      }
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      selectTab(tab);
    });

    // стрелки влево/вправо
    tab.addEventListener('keydown', (event) => {
      let next;

      if (event.key === 'ArrowRight') {
        next = tabs[index + 1] || tabs[0];
      } else if (event.key === 'ArrowLeft') {
        next = tabs[index - 1] || tabs[tabs.length - 1];
      } else {
        return;
      }

      next.focus();
      selectTab(next);
    });
  });
}
