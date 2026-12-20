// силомер "Дать рубль!": каждое нажатие поднимает шкалу, со временем она опускается
export function initStrength() {
  const button = document.querySelector('.fair__coin-button');
  if (!button) return;

  const levels = document.querySelectorAll('.fair__meter li');
  const status = document.querySelector('.fair__status');
  let power = 0;

  function update() {
    levels.forEach((level, index) => {
      // на одно деление шкалы — 2 нажатия
      if (power >= (index + 1) * 2) {
        level.classList.add('is-lit');
      } else {
        level.classList.remove('is-lit');
      }
    });

    if (power >= levels.length * 2) {
      status.textContent = 'Как надо! Спасибо за рубль!';
    }
  }

  button.addEventListener('click', () => {
    if (power < levels.length * 2) {
      power++;
    }
    update();
  });

  // каждые полсекунды шкала опускается на 1
  setInterval(() => {
    if (power > 0 && power < levels.length * 2) {
      power--;
      update();
    }
  }, 500);
}
