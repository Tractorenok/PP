// команда: клик по аватару меняет имя в карточке
export function initTeam() {
  const avatars = document.querySelectorAll('.team__avatar');
  const panel = document.getElementById('team-panel');
  if (!avatars.length || !panel) return;

  const name = panel.querySelector('.team__name b');

  function selectAvatar(avatar) {
    avatars.forEach((item) => {
      item.setAttribute('aria-selected', false);
      item.tabIndex = -1;
    });

    avatar.setAttribute('aria-selected', true);
    avatar.tabIndex = 0;
    panel.setAttribute('aria-labelledby', avatar.id);
    name.textContent = avatar.querySelector('.visually-hidden').textContent;
  }

  avatars.forEach((avatar, index) => {
    avatar.addEventListener('click', () => {
      selectAvatar(avatar);
    });

    // стрелки влево/вправо
    avatar.addEventListener('keydown', (event) => {
      let next;

      if (event.key === 'ArrowRight') {
        next = avatars[index + 1] || avatars[0];
      } else if (event.key === 'ArrowLeft') {
        next = avatars[index - 1] || avatars[avatars.length - 1];
      } else {
        return;
      }

      next.focus();
      selectAvatar(next);
    });
  });
}
