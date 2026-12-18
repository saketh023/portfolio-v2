import { expect, test } from '@playwright/test';
import { initializeCopyEmail } from '../src/scripts/copy-email';

test('theme follows the system until an explicit choice and persists across history', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Switch to dark theme' })).toBeVisible();
  await page.emulateMedia({ colorScheme: 'dark' });
  const toggle = page.getByRole('button', { name: 'Switch to light theme' });
  await expect(toggle).toBeVisible();
  await toggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(249, 249, 249)');
  await expect(page.locator('html')).not.toHaveClass(/theme-revealing/);
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Projects' }).click();
  await page.goBack();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

for (const support of ['unsupported', 'rejected'] as const) {
  test(`theme handles ${support} transitions and denied storage`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'no-preference' });
    await page.addInitScript(mode => {
      Object.defineProperty(window, 'localStorage', { get: () => { throw new Error('Denied'); } });
      Object.defineProperty(document, 'startViewTransition', {
        value: mode === 'rejected' ? () => ({
          ready: Promise.reject(new Error('Skipped capture')),
          finished: Promise.reject(new Error('Skipped capture')),
        }) : undefined,
      });
    }, support);
    await page.goto('/');
    await page.getByRole('button', { name: 'Switch to dark theme' }).click();
    await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeVisible();
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(19, 19, 19)');
    await expect(page.locator('html')).not.toHaveClass(/theme-revealing/);
  });
}

test('native reveal covers the viewport from the toggle and guards against overlap', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'no-preference' });
  await page.goto('/');
  test.skip(!(await page.evaluate(() => typeof document.startViewTransition === 'function')), 'Browser lacks same-document View Transitions.');
  const metrics = await page.locator('#theme-toggle').evaluate((toggle: HTMLButtonElement) => {
    const root = document.documentElement;
    const bounds = toggle.getBoundingClientRect();
    const x = bounds.x + bounds.width / 2;
    const y = bounds.y + bounds.height / 2;
    toggle.click();
    toggle.click();
    return {
      origin: root.style.getPropertyValue('--reveal-origin'),
      radius: root.style.getPropertyValue('--reveal-radius'),
      expectedOrigin: `${x}px ${y}px`,
      expectedRadius: `${Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)))}px`,
    };
  });
  expect(metrics.origin).toBe(metrics.expectedOrigin);
  expect(metrics.radius).toBe(metrics.expectedRadius);
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('html')).not.toHaveClass(/theme-revealing/);
});

test('mobile menu expands, returns focus on Escape and works with touch', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, viewport: { width: 390, height: 800 }, hasTouch: true });
  try {
    const page = await context.newPage();
    await page.goto('/');
    const menu = page.getByRole('button', { name: 'Menu', exact: true });
    const nav = page.locator('#primary-nav');
    await expect(nav).toBeHidden();
    await menu.tap();
    await expect(menu).toHaveAttribute('aria-expanded', 'true');
    await nav.getByRole('link', { name: 'Projects' }).focus();
    await page.keyboard.press('Escape');
    await expect(nav).toBeHidden();
    await expect(menu).toBeFocused();
    await menu.tap();
    await nav.getByRole('link', { name: 'Projects' }).tap();
    await expect(page.getByRole('heading', { name: 'Selected projects' })).toBeVisible();
    await expect(nav).toBeHidden();
  } finally {
    await context.close();
  }
});

test('palette searches, contains focus, restores focus and accepts both shortcuts', async ({ page }, info) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  await page.goto('/');
  const trigger = page.getByRole('button', { name: 'Open command palette' });
  await expect(trigger.locator('kbd')).toHaveText(/^(Ctrl\+K|⌘K)$/);
  await trigger.focus();
  await page.keyboard.press('Control+k');
  const dialog = page.getByRole('dialog', { name: 'Command palette' });
  const search = dialog.getByRole('searchbox');
  await expect(search).toBeFocused();
  if (info.project.name === 'chromium') await page.screenshot({ path: info.outputPath('palette.png') });
  await search.fill('unknown');
  await expect(dialog.getByRole('status')).toHaveText('No matching commands.');
  await search.fill('projects');
  await search.press('Shift+Tab');
  await expect(dialog.getByRole('link', { name: 'Go to Projects' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(search).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await page.keyboard.press('Meta+k');
  await search.fill('switch to dark');
  await search.press('ArrowDown');
  await expect(dialog.getByRole('button', { name: 'Switch to dark theme' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(trigger).toBeFocused();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await trigger.click();
  await search.fill('projects');
  await search.press('Enter');
  await expect(page.getByRole('heading', { name: 'Selected projects' })).toBeVisible();
});

test('filters match all categories and preserve ordering and keyboard focus', async ({ page }) => {
  await page.goto('/projects');
  const group = page.getByRole('group', { name: 'Filter projects' });
  const all = group.getByRole('button', { name: /All work/ });
  const fullStack = group.getByRole('button', { name: 'Full stack' });
  const visible = page.locator('#project-showcase article:visible h2');
  await expect(visible).toHaveCount(5);
  const initial = await visible.allTextContents();
  await fullStack.focus();
  await page.keyboard.press('Enter');
  await expect(fullStack).toBeFocused();
  await expect(fullStack).toHaveAttribute('aria-pressed', 'true');
  await expect(all).toHaveAttribute('aria-pressed', 'false');
  await expect(visible).toHaveText(['Document Copilot', 'Event Ticketing Platform']);
  await expect(page.locator('[data-filter-status]')).toHaveText('Showing 2 of 5 projects.');
  await all.click();
  await expect(visible).toHaveText(initial);
});

test('copy email reports success and selects the address when clipboard access fails', async ({ page }) => {
  await page.setContent('<section><span data-email-address>example@example.test</span><button data-copy-email hidden>Copy address</button><p role="status" data-copy-status></p></section>');
  await page.locator('section').evaluate(initializeCopyEmail);
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (text: string) => {
      if (text !== 'example@example.test') throw new Error('Unexpected text');
    } } });
  });
  const copy = page.getByRole('button', { name: 'Copy address' });
  await copy.click();
  await expect(page.getByRole('status')).toHaveText('Email address copied.');
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => { throw new Error('Denied'); } } });
  });
  await copy.click();
  await expect(page.getByRole('status')).toHaveText('Could not copy automatically. Select and copy the email address.');
  expect(await page.evaluate(() => window.getSelection()?.toString())).toBe('example@example.test');
});
