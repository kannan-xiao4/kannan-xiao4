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
    const button = document.querySelector('.theme-cycle');
    const icons = [...button.querySelectorAll('img')];
    let current = icons.findIndex(icon => icon.dataset.mode === (root.dataset.theme ?? 'system'));

    function render() {
      for (const [index, icon] of icons.entries()) icon.hidden = index !== current;
      const label = icons[current].dataset.label;
      const nextLabel = icons[(current + 1) % icons.length].dataset.label;
      button.title = `配色：${label}。次は${nextLabel}`;
      button.setAttribute('aria-label', button.title);
    }

    render();
    button.hidden = false;
    button.addEventListener('click', () => {
      current = (current + 1) % icons.length;
      const theme = icons[current].dataset.mode;
      if (theme === 'system') delete root.dataset.theme;
      else root.dataset.theme = theme;
      render();

      try {
        localStorage.setItem(storageKey, theme);
      } catch {
        // The selection still applies to this page.
      }
    });
  });
})();
