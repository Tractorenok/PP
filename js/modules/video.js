// видео в модалке: кнопка с data-video открывает #modal-video
export function initVideo() {
  const dialog = document.getElementById('modal-video');
  if (!dialog) return;

  const box = dialog.querySelector('.modal__video');
  const buttons = document.querySelectorAll('[data-video]');

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const url = button.dataset.video;

      if (url) {
        // есть ссылка — вставляем плеер
        box.innerHTML = `<iframe src="${url}" allow="autoplay; fullscreen"></iframe>`;
      } else {
        // ссылки пока нет — пишем название ролика
        box.innerHTML = `<p class="modal__video-title">${button.innerText}</p>`;
      }

      dialog.showModal();
    });
  });

  // при закрытии убираем плеер, чтобы видео не играло дальше
  dialog.addEventListener('close', () => {
    box.innerHTML = '';
  });
}
