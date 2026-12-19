export function initializePalette(trigger: HTMLButtonElement, dialog: HTMLDialogElement, onTheme: () => Promise<void>) {
  const search = dialog.querySelector<HTMLInputElement>('input')!;
  const close = dialog.querySelector<HTMLButtonElement>('[data-close-dialog]')!;
  const theme = dialog.querySelector<HTMLButtonElement>('[data-command-theme]')!;
  const results = [...dialog.querySelectorAll<HTMLElement>('[data-command-result]')];
  const feedback = dialog.querySelector<HTMLElement>('[data-command-status]')!;
  const hint = trigger.querySelector<HTMLElement>('kbd')!;
  if (typeof dialog.showModal !== 'function') return;

  hint.textContent = /Mac|iPhone|iPad|iPod/i.test(navigator.platform) ? '⌘K' : 'Ctrl+K';
  let opener: HTMLElement | null = null;

  function filter() {
    const query = search.value.trim().toLowerCase().split(/\s+/);
    for (const result of results) {
      const text = result.textContent?.toLowerCase() ?? '';
      result.hidden = !query.every(word => text.includes(word));
    }
    const count = visibleActions().length;
    feedback.textContent = count ? `${count} ${count === 1 ? 'command' : 'commands'}` : 'No matching commands.';
    feedback.classList.toggle('sr-only', count > 0);
  }

  function visibleActions() {
    return results.filter(result => !result.hidden).map(result => result.firstElementChild as HTMLElement);
  }

  function open() {
    if (dialog.open) {
      search.focus();
      return;
    }
    opener = document.activeElement instanceof HTMLElement ? document.activeElement : trigger;
    search.value = '';
    filter();
    dialog.showModal();
    search.focus();
  }

  trigger.addEventListener('click', open);
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    if (!dialog.open && opener) {
      const target = opener.isConnected && opener !== document.body ? opener : trigger;
      target.focus({ preventScroll: true });
    }
  });
  dialog.addEventListener('click', event => {
    if (event.target instanceof Element && event.target.closest('a[href]') &&
        !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      opener = null;
      dialog.close();
    }
  });
  theme.addEventListener('click', () => {
    dialog.close();
    void onTheme();
  });
  search.addEventListener('input', filter);

  document.addEventListener('keydown', event => {
    if (!event.isComposing && (event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (!event.repeat) open();
    }
  });

  dialog.addEventListener('keydown', event => {
    if (event.isComposing) return;
    if (event.key === 'Escape') {
      // Search inputs can consume Escape to clear their value.
      event.preventDefault();
      dialog.close();
      return;
    }
    const actions = visibleActions();
    const focused = document.activeElement as HTMLElement;
    const index = actions.indexOf(focused);
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (focused === close || actions.length === 0) return;
      event.preventDefault();
      const last = actions.length - 1;
      const next = event.key === 'ArrowDown' ? (index === last ? 0 : index + 1) : (index <= 0 ? last : index - 1);
      actions[next]?.focus();
    } else if (event.key === 'Enter' && focused === search && actions[0]) {
      event.preventDefault();
      actions[0].click();
    } else if (event.key === 'Tab') {
      const focusOrder = [search, close, ...actions];
      const position = focusOrder.indexOf(focused);
      const step = event.shiftKey ? -1 : 1;
      const next = (position + step + focusOrder.length) % focusOrder.length;
      event.preventDefault();
      focusOrder[next].focus();
    }
  });
  delete trigger.dataset.pending;
}
