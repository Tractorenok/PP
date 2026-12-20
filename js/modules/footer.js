// Аккордеон подвала: на телефоне колонки ссылок сворачиваются.
// На широком экране кнопка-заголовок ничего не делает, списки видны всегда (это в CSS).
export function initFooterAccordion() {
  const toggles = document.querySelectorAll('[data-footer-toggle]');
  const mobile = window.matchMedia('(max-width: 767.98px)');

  toggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
      if (!mobile.matches) return;
      toggle.setAttribute('aria-expanded', toggle.getAttribute('aria-expanded') !== 'true');
    });
  });
}
