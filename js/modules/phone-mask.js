// маска телефона +7 (___) ___-__-__ для всех полей type="tel"
export function initPhoneMask() {
  const inputs = document.querySelectorAll('input[type="tel"]');

  inputs.forEach((input) => {
    input.addEventListener('input', () => {
      let digits = input.value.replace(/\D/g, ''); // оставляем только цифры

      if (digits === '') {
        input.value = '';
        return;
      }

      // 8 в начале меняем на 7, если 7 нет — добавляем
      if (digits[0] === '8') {
        digits = '7' + digits.slice(1);
      } else if (digits[0] !== '7') {
        digits = '7' + digits;
      }

      digits = digits.slice(0, 11); // не больше 11 цифр

      let result = '+7';
      if (digits.length > 1) result += ' (' + digits.slice(1, 4);
      if (digits.length >= 4) result += ')';
      if (digits.length > 4) result += ' ' + digits.slice(4, 7);
      if (digits.length > 7) result += '-' + digits.slice(7, 9);
      if (digits.length > 9) result += '-' + digits.slice(9, 11);

      input.value = result;
    });
  });
}
