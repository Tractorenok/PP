// Шапка: тень при прокрутке, бургер, выпадающее меню «Услуги».
// Закрытие по Esc и по клику мимо меню.
export function initHeader() {
  const header = document.querySelector('[data-header]');
  if (!header) return;

  const burger = header.querySelector('[data-burger]');
  const nav = header.querySelector('[data-nav]');
  const submenuButtons = header.querySelectorAll('[data-submenu-toggle]');

  // Тень и уменьшенная высота, как только страницу сдвинули вниз.
  // passive: true обещает браузеру, что мы не отменяем прокрутку, — так она плавнее.
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Открыть/закрыть: aria-expanded говорит скринридеру, открыто ли меню,
  // а класс is-open показывает его через CSS.
  const setOpen = (button, panel, open) => {
    button.setAttribute('aria-expanded', open);
    panel.classList.toggle('is-open', open);
  };

  const closeAll = () => {
    setOpen(burger, nav, false);
    submenuButtons.forEach((btn) => setOpen(btn, document.getElementById(btn.getAttribute('aria-controls')), false));
  };

  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    setOpen(burger, nav, open);
  });

  submenuButtons.forEach((btn) => {
    const submenu = document.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click', () => {
      setOpen(btn, submenu, btn.getAttribute('aria-expanded') !== 'true');
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeAll();
  });

  // Клик вне шапки закрывает всё; closest ищет шапку среди родителей цели клика.
  document.addEventListener('click', (event) => {
    if (!event.target.closest('[data-header]')) closeAll();
  });
}
