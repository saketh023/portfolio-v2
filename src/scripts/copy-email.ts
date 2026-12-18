export function initializeCopyEmail(container: HTMLElement) {
  const address = container.querySelector<HTMLElement>('[data-email-address]')!;
  const button = container.querySelector<HTMLButtonElement>('[data-copy-email]')!;
  const status = container.querySelector<HTMLElement>('[data-copy-status]')!;

  button.addEventListener('click', async () => {
    status.textContent = '';
    try {
      await navigator.clipboard.writeText(address.textContent?.trim() ?? '');
      status.textContent = 'Email address copied.';
    } catch {
      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(address);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      status.textContent = 'Could not copy automatically. Select and copy the email address.';
    }
  });
  button.hidden = false;
}
