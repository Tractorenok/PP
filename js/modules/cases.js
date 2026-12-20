// Горизонтальный аккордеон проектов: открыта всегда одна карточка.
// JS меняет только aria-expanded и hidden, ширину карточки задаёт CSS через :has().
export function initCases() {
  const list = document.querySelector('[data-cases]');
  if (!list) return;

  const toggles = list.querySelectorAll('.cases__toggle');

  list.addEventListener('click', (event) => {
    const current = event.target.closest('.cases__toggle');
    if (!current) return;

    toggles.forEach((toggle) => {
      const open = toggle === current;
      toggle.setAttribute('aria-expanded', open);
      document.getElementById(toggle.getAttribute('aria-controls')).hidden = !open;
    });
  });
}
