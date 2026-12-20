// плашка cookie, выбор запоминаем в localStorage
export function initCookie() {
  const banner = document.querySelector('[data-cookie]');
  if (!banner) return;

  const button = banner.querySelector('[data-cookie-accept]');

  // localStorage может быть запрещён (например, в режиме инкогнито), поэтому try/catch
  try {
    if (localStorage.getItem('cookie-accepted')) return;
  } catch (error) {
    console.log('localStorage недоступен');
  }

  banner.hidden = false;

  button.addEventListener('click', () => {
    banner.hidden = true;

    try {
      localStorage.setItem('cookie-accepted', 'yes');
    } catch (error) {
      console.log('localStorage недоступен');
    }
  });
}
