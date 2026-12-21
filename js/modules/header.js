// шапка: тень при скролле, бургер, подменю "Услуги"
export function initHeader() {
  const header = document.querySelector('[data-header]');
  if (!header) return;

  const burger = header.querySelector('[data-burger]');
  const nav = header.querySelector('[data-nav]');
  const submenuButton = header.querySelector('[data-submenu-toggle]');
  const submenu = document.getElementById('submenu-services');

  // тень при скролле
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  });

  // бургер
  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', isOpen);
  });

  // подменю
  submenuButton.addEventListener('click', () => {
    const isOpen = submenu.classList.toggle('is-open');
    submenuButton.setAttribute('aria-expanded', isOpen);
  });

  function closeMenu() {
    nav.classList.remove('is-open');
    submenu.classList.remove('is-open');
    burger.setAttribute('aria-expanded', false);
    submenuButton.setAttribute('aria-expanded', false);
  }

  // после перехода по ссылке меню закрывается
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // закрытие по Esc
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });

  // закрытие по клику мимо шапки
  document.addEventListener('click', (event) => {
    if (!header.contains(event.target)) {
      closeMenu();
    }
  });
}
