(() => {
  if (!CSS.supports('color', 'light-dark(white, black)')) return;

  const root = document.documentElement;
  const storageKey = 'portfolio-theme';

  try {
    const savedTheme = localStorage.getItem(storageKey);
    if (savedTheme === 'light' || savedTheme === 'dark') root.dataset.theme = savedTheme;
  } catch {
    // The system setting remains available when browser storage is blocked.
  }

  document.addEventListener('DOMContentLoaded', () => {
    const picker = document.querySelector('.theme-picker');
    const buttons = picker.querySelectorAll('button');

    function updatePressedState() {
      const theme = root.dataset.theme ?? 'system';
      for (const button of buttons) {
        button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme));
      }
    }

    updatePressedState();
    picker.hidden = false;

    for (const button of buttons) {
      button.addEventListener('click', () => {
        const theme = button.dataset.themeChoice;
        if (theme === 'system') delete root.dataset.theme;
        else root.dataset.theme = theme;
        updatePressedState();

        try {
          localStorage.setItem(storageKey, theme);
        } catch {
          // The selection still applies to this page.
        }
      });
    }
  });
})();
