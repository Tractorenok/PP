// Модалки на <dialog>: любая кнопка с data-modal="id" открывает окно с этим id.
// Esc браузер обрабатывает сам: showModal() даёт это бесплатно.
export function initModals() {
  document.querySelectorAll('[data-modal]').forEach((button) => {
    const dialog = document.getElementById(button.dataset.modal);
    if (!dialog) return;
    button.addEventListener('click', () => dialog.showModal());
  });

  document.querySelectorAll('dialog').forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      // Клик по фону: target — сам <dialog>, а точка клика вне его прямоугольника.
      // Клик по внутреннему отступу окна тоже даёт target === dialog,
      // поэтому без проверки прямоугольника окно закрывалось бы и от него.
      const rect = dialog.getBoundingClientRect();
      const outside = event.clientX < rect.left || event.clientX > rect.right
        || event.clientY < rect.top || event.clientY > rect.bottom;

      if (event.target.closest('[data-modal-close]') || (event.target === dialog && outside)) {
        dialog.close();
      }
    });
  });
}
