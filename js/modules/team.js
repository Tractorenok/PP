// команда: клик по аватару меняет имя в карточке
export function initTeam() {
  const avatars = document.querySelectorAll('.team__avatar');
  const panel = document.getElementById('team-panel');
  if (!avatars.length || !panel) return;

  const name = panel.querySelector('.team__name b');

  avatars.forEach((avatar) => {
    avatar.addEventListener('click', () => {
      avatars.forEach((item) => {
        item.setAttribute('aria-selected', false);
        item.tabIndex = -1;
      });

      avatar.setAttribute('aria-selected', true);
      avatar.tabIndex = 0;
      panel.setAttribute('aria-labelledby', avatar.id);
      name.textContent = avatar.textContent;
    });
  });
}
