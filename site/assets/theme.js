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
    const cycle = picker.querySelector('.theme-cycle');
    const choices = [...picker.querySelectorAll('[data-theme-choice]')];

    function nextChoice() {
      const current = choices.findIndex(choice => choice.dataset.themeChoice === (root.dataset.theme ?? 'system'));
      return choices[(current + 1) % choices.length];
    }

    function render() {
      const theme = root.dataset.theme ?? 'system';
      for (const choice of choices) {
        const selected = choice.dataset.themeChoice === theme;
        choice.setAttribute('aria-pressed', String(selected));
        if (selected) {
          cycle.replaceChildren(choice.querySelector('img').cloneNode());
          cycle.title = `配色：${choice.title}。次は${nextChoice().title}`;
          cycle.setAttribute('aria-label', cycle.title);
        }
      }
    }

    function apply(choice) {
      const theme = choice.dataset.themeChoice;
      if (theme === 'system') delete root.dataset.theme;
      else root.dataset.theme = theme;
      render();

      try {
        localStorage.setItem(storageKey, theme);
      } catch {
        // The selection still applies to this page.
      }
    }

    for (const choice of choices) choice.addEventListener('click', () => apply(choice));
    cycle.addEventListener('click', () => apply(nextChoice()));
    render();
    picker.hidden = false;
  });
})();
