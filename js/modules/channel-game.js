// игра "Какая реклама приведёт клиента?"
export function initChannelGame() {
  const game = document.querySelector('.channel-game');
  if (!game) return;

  const startScreen = game.querySelector('.channel-game__start');
  const playScreen = game.querySelector('.channel-game__play');
  const resultScreen = game.querySelector('.channel-game__result');
  const question = game.querySelector('.channel-game__question');
  const timerText = game.querySelector('.channel-game__timer b');
  const scoreText = game.querySelector('.channel-game__score b');
  const answers = game.querySelectorAll('.channel-game__answer');

  const questions = [
    { text: 'Пишу в поиске «как выбрать кухню» и читаю статьи', answer: 'SEO' },
    { text: 'Хочу купить сегодня и нажимаю на объявление вверху поиска', answer: 'Контекст' },
    { text: 'Ищу салон кухонь рядом с домом', answer: 'Карты' },
    { text: 'Листаю ленту и вижу кухню у блогера', answer: 'Соцсети' },
    { text: 'Верю тому, о чём рассказали по телевизору', answer: 'СМИ' },
    { text: 'Нашёл компанию, но сайт старый, и я ушёл к другим', answer: 'Новый сайт' },
  ];

  let current = 0;
  let score = 0;
  let seconds = 12;
  let timer;

  function showQuestion() {
    if (current >= questions.length) {
      finish();
      return;
    }

    question.textContent = questions[current].text;
    seconds = 12;
    timerText.textContent = seconds;

    clearInterval(timer);
    timer = setInterval(() => {
      seconds--;
      timerText.textContent = seconds;

      // время вышло — следующий покупатель
      if (seconds === 0) {
        current++;
        showQuestion();
      }
    }, 1000);
  }

  function finish() {
    clearInterval(timer);
    playScreen.hidden = true;
    resultScreen.hidden = false;
    resultScreen.querySelector('.channel-game__result-text').textContent =
      'Вы угадали ' + score + ' из ' + questions.length + '. Нужны все каналы сразу!';
  }

  game.querySelector('[data-game-start]').addEventListener('click', () => {
    current = 0;
    score = 0;
    scoreText.textContent = score;
    startScreen.hidden = true;
    playScreen.hidden = false;
    showQuestion();
  });

  answers.forEach((button) => {
    button.addEventListener('click', () => {
      if (button.textContent === questions[current].answer) {
        score++;
        scoreText.textContent = score;
      }

      current++;
      showQuestion();
    });
  });
}
