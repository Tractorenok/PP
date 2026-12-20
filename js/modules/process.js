// процесс: кнопка "поджигает" шаги по очереди, в конце "Взрыв продаж!"
export function initProcess() {
  const section = document.querySelector('.process');
  if (!section) return;

  const button = section.querySelector('[data-process-start]');

  button.addEventListener('click', () => {
    section.classList.remove('is-burning', 'is-done');

    // небольшая пауза, чтобы анимация началась заново
    setTimeout(() => {
      section.classList.add('is-burning');
    }, 50);

    // 6 шагов по 0.4 секунды
    setTimeout(() => {
      section.classList.add('is-done');
      button.textContent = 'Поджечь ещё раз';
    }, 2600);
  });
}
