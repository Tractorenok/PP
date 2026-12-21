// калькулятор: 3 шага и примерная цена
export function initCalc() {
  const form = document.querySelector('.calc__form');
  if (!form) return;

  const steps = form.querySelectorAll('.calc__step');
  const progress = document.querySelectorAll('.calc__progress-item');

  // цены: сколько стоит "улучшить" и "сделать с нуля"
  const prices = {
    site: { improve: 30000, new: 80000 },
    brand: { improve: 15000, new: 40000 },
    seo: { improve: 20000, new: 35000 },
    context: { improve: 15000, new: 25000 },
    social: { improve: 15000, new: 30000 },
    crm: { improve: 20000, new: 50000 },
  };

  function showStep(number) {
    steps.forEach((step, index) => {
      step.hidden = index !== number;
    });

    progress.forEach((item, index) => {
      if (index === number) {
        item.setAttribute('aria-current', 'step');
      } else {
        item.removeAttribute('aria-current');
      }
    });
  }

  const error = form.querySelector('[data-calc-error]');

  form.querySelector('[data-calc-next]').addEventListener('click', () => {
    const niche = form.querySelector('input[name="niche"]:checked');
    const other = form.querySelector('#calc-niche-other').value.trim();

    // без выбора дальше не пускаем
    if (!niche && other === '') {
      error.textContent = 'Выберите вариант или напишите свой';
      return;
    }

    error.textContent = '';
    showStep(1);
  });

  // кнопки "Назад" есть на втором и третьем шаге
  form.querySelectorAll('[data-calc-back]').forEach((button, index) => {
    button.addEventListener('click', () => {
      showStep(index);
    });
  });

  form.querySelector('[data-calc-price]').addEventListener('click', () => {
    let total = 0;

    for (const name in prices) {
      const checked = form.querySelector(`input[name="${name}"]:checked`);
      if (checked.value !== 'no') {
        total = total + prices[name][checked.value];
      }
    }

    // если ничего не выбрали, показываем цену мозгового штурма
    if (total === 0) {
      total = 39000;
    }

    form.querySelector('.calc__price-value').textContent = total.toLocaleString('ru-RU');
    showStep(2);
  });
}
