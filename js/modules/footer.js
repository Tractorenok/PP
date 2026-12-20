// аккордеон подвала, работает только на телефоне
export function initFooterAccordion() {
  const buttons = document.querySelectorAll('[data-footer-toggle]');
  const mobile = window.matchMedia('(max-width: 767.98px)');

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      if (!mobile.matches) return;

      const column = button.closest('.footer__column');
      const isOpen = column.classList.toggle('is-open');
      button.setAttribute('aria-expanded', isOpen);
    });
  });
}
