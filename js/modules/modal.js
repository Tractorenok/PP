// модалки: кнопка с data-modal="id" открывает <dialog> с этим id
export function initModals() {
  const buttons = document.querySelectorAll('[data-modal]');

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const dialog = document.getElementById(button.dataset.modal);
      dialog.showModal();
    });
  });

  const dialogs = document.querySelectorAll('dialog');

  dialogs.forEach((dialog) => {
    // крестик
    dialog.querySelector('[data-modal-close]').addEventListener('click', () => {
      dialog.close();
    });

    // клик по фону (всё содержимое лежит в .modal__body, значит мимо него — это фон)
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  });

  // выбор города: пишем название в шапку и закрываем окно
  const cityButton = document.querySelector('[data-city]');

  document.querySelectorAll('.modal__city').forEach((button) => {
    button.addEventListener('click', () => {
      cityButton.textContent = button.textContent;
      button.closest('dialog').close();
    });
  });
}
