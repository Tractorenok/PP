// Плашка cookie: показываем, пока человек не нажал «Принять», и запоминаем выбор.
export function initCookie() {
  const banner = document.querySelector('[data-cookie]');
  if (!banner) return;
  const KEY = 'cookie-accepted';

  // localStorage может быть недоступен (приватный режим, запрет cookie) —
  // тогда браузер бросает ошибку, и без try/catch сломались бы все скрипты ниже
  try {
    if (localStorage.getItem(KEY)) return;
  } catch {
    // хранилища нет — просто показываем плашку
  }

  banner.hidden = false;

  banner.querySelector('[data-cookie-accept]').addEventListener('click', () => {
    banner.hidden = true;
    try {
      localStorage.setItem(KEY, '1');
    } catch {
      // не запомнили — покажем снова при следующем визите
    }
  });
}
