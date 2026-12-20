// первый экран: кнопки каналов включаются и выключаются
export function initHero() {
  const buttons = document.querySelectorAll('.button--channel');
  const sign = document.querySelector('.hero__sign');
  const hint = document.querySelector('.hero__hint');
  if (!buttons.length) return;

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      button.classList.toggle('is-active');
      button.setAttribute('aria-pressed', button.classList.contains('is-active'));

      const active = document.querySelectorAll('.button--channel.is-active').length;

      if (active === buttons.length) {
        sign.textContent = 'Слон продан!';
        hint.textContent = 'Все каналы включены — покупатели пришли';
      } else {
        sign.textContent = 'Продаётся слон';
        hint.textContent = 'Включено каналов: ' + active + ' из ' + buttons.length;
      }
    });
  });
}
