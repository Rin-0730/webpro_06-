const toggleButton = document.getElementById('recipeToggle');
const recipePanel = document.getElementById('recipeSteps');

if (toggleButton && recipePanel) {
  toggleButton.addEventListener('click', () => {
    const isExpanded = toggleButton.getAttribute('aria-expanded') === 'true';
    toggleButton.setAttribute('aria-expanded', String(!isExpanded));
    recipePanel.hidden = isExpanded;
    toggleButton.querySelector('span:first-child').textContent = isExpanded ? '作り方を見る' : '作り方を閉じる';
    toggleButton.querySelector('.toggle-mark').textContent = isExpanded ? '＋' : '－';
  });
}
