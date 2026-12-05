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
    const select = document.querySelector('#theme-choice');
    select.value = root.dataset.theme ?? 'system';
    select.closest('label').hidden = false;
    select.addEventListener('change', () => {
      if (select.value === 'system') delete root.dataset.theme;
      else root.dataset.theme = select.value;

      try {
        localStorage.setItem(storageKey, select.value);
      } catch {
        // The selection still applies to this page.
      }
    });
  });
})();
