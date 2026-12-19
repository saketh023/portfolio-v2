import { expect, test } from '@playwright/test';
import { profile } from '../src/data/profile';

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
    await expect(page).toHaveURL(/\/#projects$/);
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
  await expect(page).toHaveURL(/\/#projects$/);
  await expect(page.getByRole('heading', { name: 'Selected projects' })).toBeInViewport();
  await expect(page.locator('#projects')).toBeFocused();
  await expect(dialog).toBeHidden();
});

test('mobile layout stays in place while the header loads', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  // Isolate the script-induced layout change from web font swaps.
  await page.route('**/*.woff2', route => route.abort());
  let releaseHeader!: () => void;
  const headerReady = new Promise<void>(resolve => { releaseHeader = resolve; });
  await page.route('**/_astro/Header*.js', async route => {
    await headerReady;
    await route.continue();
  });
  await page.goto('/#projects', { waitUntil: 'commit' });
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('#menu-toggle')).toBeHidden();
  const showcase = page.locator('#project-showcase');
  const documentTop = (element: Element) => element.getBoundingClientRect().top + scrollY;
  const initialShowcaseY = await showcase.evaluate(documentTop);
  const initialMainY = await main.evaluate(documentTop);
  releaseHeader();
  await expect(page.getByRole('button', { name: 'Menu', exact: true })).toBeVisible();
  await expect(page.getByRole('group', { name: 'Filter projects' })).toBeVisible();
  expect(await showcase.evaluate(documentTop)).toBeCloseTo(initialShowcaseY, 0);
  expect(await main.evaluate(documentTop)).toBeCloseTo(initialMainY, 0);
});

test('filters match all categories and preserve ordering and keyboard focus', async ({ page }) => {
  await page.goto('/#projects');
  const group = page.getByRole('group', { name: 'Filter projects' });
  const all = group.getByRole('button', { name: /All work/ });
  const fullStack = group.getByRole('button', { name: 'Full stack' });
  const visible = page.locator('#project-showcase article:visible h3');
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
  await page.goto('/#contact');
  await expect(page.getByRole('link', { name: 'Send email', exact: true })).toHaveAttribute('href', `mailto:${profile.email}`);
  await page.evaluate(email => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (text: string) => {
      if (text !== email) throw new Error('Unexpected text');
    } } });
  }, profile.email);
  const copy = page.getByRole('button', { name: 'Copy address' });
  const copyStatus = page.locator('#contact').getByRole('status');
  await copy.click();
  await expect(copyStatus).toHaveText('Email address copied.');
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => { throw new Error('Denied'); } } });
  });
  await copy.click();
  await expect(copyStatus).toHaveText('Could not copy automatically. Select and copy the email address.');
  expect(await page.evaluate(() => window.getSelection()?.toString())).toBe(profile.email);
});
