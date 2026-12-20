// Видео в модалке: любая кнопка с data-video открывает окно #modal-video.
// В data-video можно положить ссылку для встраивания (embed), тогда покажется плеер.
// Пока ссылок нет, в окне показывается название ролика.
export function initVideo() {
  const dialog = document.getElementById('modal-video');
  if (!dialog) return;
  const box = dialog.querySelector('.modal__video');

  document.querySelectorAll('[data-video]').forEach((button) => {
    button.addEventListener('click', () => {
      const url = button.dataset.video;
      if (url) {
        const iframe = document.createElement('iframe');
        iframe.src = url;
        iframe.title = button.textContent.replace(/\s+/g, ' ').trim();
        iframe.allow = 'autoplay; fullscreen';
        box.replaceChildren(iframe);
      } else {
        const text = document.createElement('p');
        text.className = 'modal__video-title';
        // replace сжимает переносы строк и отступы из разметки в один пробел
        text.textContent = button.textContent.replace(/\s+/g, ' ').trim();
        box.replaceChildren(text);
      }
      dialog.showModal();
    });
  });

  // Закрыли окно — убираем плеер, иначе ролик продолжит играть в фоне
  dialog.addEventListener('close', () => box.replaceChildren());
}
