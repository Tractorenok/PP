// Кнопка «наверх»: появляется, когда первый экран ушёл из вида.
export function initScrollTop() {
  const button = document.querySelector('[data-scroll-top]');
  const hero = document.querySelector('.hero');
  if (!button || !hero) return;

  // IntersectionObserver сам сообщает, виден ли первый экран,
  // без подсчёта пикселей на каждом шаге прокрутки.
  const observer = new IntersectionObserver(([entry]) => {
    button.hidden = entry.isIntersecting;
  });
  observer.observe(hero);

  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
