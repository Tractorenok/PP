// все формы: проверка полей и отправка на php/send.php без перезагрузки
export function initForms() {
  const forms = document.querySelectorAll('form[action="php/send.php"]');

  forms.forEach((form) => {
    form.noValidate = true; // проверяем сами, чтобы показать свои сообщения

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      if (!checkForm(form)) return;

      const button = form.querySelector('[type="submit"]');
      button.disabled = true; // защита от двойной отправки

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
        });
        const result = await response.json();

        if (result.ok) {
          form.reset();
          showStatus(form, 'Спасибо! Мы скоро перезвоним.');
        } else {
          showStatus(form, 'Проверьте, правильно ли заполнены поля.');
        }
      } catch (error) {
        showStatus(form, 'Не получилось отправить. Позвоните нам или попробуйте позже.');
      }

      button.disabled = false;
    });
  });
}

function checkForm(form) {
  let isValid = true;
  const fields = form.querySelectorAll('.field');

  fields.forEach((field) => {
    // поля из скрытых шагов калькулятора не проверяем
    if (field.closest('[hidden]')) return;

    let error = '';
    const digits = field.value.replace(/\D/g, '');

    if (field.required && field.value.trim() === '') {
      error = 'Заполните это поле';
    } else if (field.type === 'tel' && field.value !== '' && digits.length !== 11) {
      error = 'Введите номер полностью';
    }

    showError(field, error);

    if (error) {
      isValid = false;
    }
  });

  return isValid;
}

// сообщение об ошибке под полем
function showError(field, text) {
  const id = field.id + '-error';
  let message = document.getElementById(id);

  if (!message) {
    message = document.createElement('p');
    message.className = 'field-error';
    message.id = id;
    field.after(message);
  }

  message.textContent = text;

  if (text) {
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', id);
  } else {
    field.removeAttribute('aria-invalid');
  }
}

// сообщение после отправки
function showStatus(form, text) {
  let status = form.querySelector('.form-status');

  if (!status) {
    status = document.createElement('p');
    status.className = 'form-status';
    status.setAttribute('role', 'status');
    form.append(status);
  }

  status.textContent = text;
}
