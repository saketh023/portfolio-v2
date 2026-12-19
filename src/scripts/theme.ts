import { themeStorageKey } from '../data/theme';

export function initializeTheme(toggle: HTMLButtonElement, command: HTMLElement) {
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let switching = false;
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;

  function syncLabels() {
    const label = isDark() ? 'Switch to light theme' : 'Switch to dark theme';
    toggle.setAttribute('aria-label', label);
    command.textContent = label;
    toggle.dataset.currentTheme = isDark() ? 'dark' : 'light';
  }

  function restoreSavedTheme() {
    try {
      const saved = localStorage.getItem(themeStorageKey);
      if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
    } catch {
      // The preference is still usable for this page when storage is denied.
    }
    syncLabels();
  }

  async function changeTheme() {
    if (switching) return;
    switching = true;
    const theme = isDark() ? 'light' : 'dark';
    let applied = false;
    function applyTheme() {
      if (applied) return;
      applied = true;
      root.dataset.theme = theme;
      try {
        localStorage.setItem(themeStorageKey, theme);
      } catch {
        // A storage failure does not prevent the visual change.
      }
      syncLabels();
    }

    try {
      if (reducedMotion.matches || typeof document.startViewTransition !== 'function') {
        applyTheme();
        return;
      }

      const rect = toggle.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const radius = Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)));
      root.style.setProperty('--reveal-origin', `${x}px ${y}px`);
      root.style.setProperty('--reveal-radius', `${radius}px`);
      root.classList.add('theme-revealing');

      const transition = document.startViewTransition(applyTheme);
      // A skipped capture rejects ready even when finished resolves.
      void transition.ready.catch(() => {});
      await transition.finished;
    } catch {
      applyTheme();
    } finally {
      applyTheme();
      root.classList.remove('theme-revealing');
      root.style.removeProperty('--reveal-origin');
      root.style.removeProperty('--reveal-radius');
      switching = false;
    }
  }

  restoreSavedTheme();
  system.addEventListener('change', syncLabels);
  window.addEventListener('pageshow', event => {
    if (event.persisted) restoreSavedTheme();
  });
  window.addEventListener('storage', event => {
    if (event.key === themeStorageKey || event.key === null) {
      delete root.dataset.theme;
      restoreSavedTheme();
    }
  });
  toggle.addEventListener('click', () => void changeTheme());
  delete toggle.dataset.pending;
  return changeTheme;
}
