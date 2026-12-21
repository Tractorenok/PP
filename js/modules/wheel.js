// колесо скидок: крутится и выпадает случайный приз
export function initWheel() {
  const disk = document.querySelector('.wheel__disk');
  if (!disk) return;

  const button = document.querySelector('.wheel__spin');
  const prizeInput = document.querySelector('.wheel__form input[name="prize"]');
  const result = document.querySelector('.wheel__result');

  const prizes = [
    'Бесплатный сайт',
    'SEO-аудит сайта',
    'Месяц продвижения в подарок',
    'Скидка 55% на любую услугу',
    '10 часов работы программиста',
    'Мозговой штурм',
    'Часовая консультация Владимира Кривова',
    'SEO-аудит сайта',
    'Скидка 55% на любую услугу',
    'Мозговой штурм',
  ];

  button.addEventListener('click', () => {
    const index = Math.floor(Math.random() * prizes.length);
    // 5 полных оборотов, потом середина нужного сектора встаёт под стрелку (сектор = 36 градусов)
    const angle = 360 * 5 - (index * 36 + 18);

    button.disabled = true;
    disk.style.transform = `rotate(${angle}deg)`;

    // ждём, пока закончится вращение (transition 4s в css)
    setTimeout(() => {
      prizeInput.value = prizes[index];
      result.textContent = 'Ваш приз: ' + prizes[index] + '. Оставьте телефон, и мы расскажем, как его получить.';
      result.hidden = false;
    }, 4000);
  });
}
