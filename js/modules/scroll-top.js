// кнопка "наверх": видна, когда первый экран ушёл
export function initScrollTop() {
  const button = document.querySelector('[data-scroll-top]');
  const hero = document.querySelector('.hero');
  if (!button || !hero) return;

  const observer = new IntersectionObserver((entries) => {
    button.hidden = entries[0].isIntersecting;
  });
  observer.observe(hero);

  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
