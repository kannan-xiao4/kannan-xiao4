(() => {
  const root = document.documentElement;
  const storageKey = 'portfolio-theme';

  const system = matchMedia('(prefers-color-scheme: dark)');

  function restoreTheme() {
    try {
      const savedTheme = localStorage.getItem(storageKey);
      if (savedTheme === 'light' || savedTheme === 'dark') root.dataset.theme = savedTheme;
      else delete root.dataset.theme;
    } catch {
      // A page can still use its current theme when storage is unavailable.
    }
  }

  function syncColorScheme() {
    root.dataset.colorScheme = root.dataset.theme ?? (system.matches ? 'dark' : 'light');
  }

  restoreTheme();
  syncColorScheme();

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.theme-cycle');
    if (!button) return;

    function nextTheme() {
      return root.dataset.colorScheme === 'dark' ? 'light' : 'dark';
    }

    function render() {
      syncColorScheme();
      const label = nextTheme() === 'dark' ? 'ダークに切り替える' : 'ライトに切り替える';
      button.title = label;
      button.setAttribute('aria-label', label);
    }

    button.addEventListener('click', () => {
      const theme = nextTheme();
      root.dataset.theme = theme;
      render();

      try {
        localStorage.setItem(storageKey, theme);
      } catch {
        // The selection still applies to this page.
      }
    });
    if (system.addEventListener) system.addEventListener('change', render);
    else system.addListener(render);
    window.addEventListener('pageshow', event => {
      if (event.persisted) {
        restoreTheme();
        render();
      }
    });

    render();
    button.hidden = false;
  });
})();
