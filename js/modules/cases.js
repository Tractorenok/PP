// аккордеон проектов: открыта одна карточка
export function initCases() {
  const items = document.querySelectorAll('.cases__item');
  if (!items.length) return;

  items.forEach((item) => {
    const button = item.querySelector('.cases__toggle');

    button.addEventListener('click', () => {
      // сначала закрываем все
      items.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.cases__toggle').setAttribute('aria-expanded', false);
        other.querySelector('.cases__content').hidden = true;
      });

      // потом открываем нажатую
      item.classList.add('is-open');
      button.setAttribute('aria-expanded', true);
      item.querySelector('.cases__content').hidden = false;
    });
  });
}
