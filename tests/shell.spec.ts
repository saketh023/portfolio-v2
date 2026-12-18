import { expect, test } from '@playwright/test';
import { navigation } from '../src/data/navigation';

for (const width of [390, 768, 1280, 1440]) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test.describe(`${width}px ${colorScheme}`, () => {
      test.use({
        viewport: { width, height: 800 },
        deviceScaleFactor: width === 1280 ? 1.25 : 1,
        colorScheme,
      });

      test('static navigation, typography and shell geometry', async ({ page }, info) => {
        const failures: string[] = [];
        page.on('requestfailed', request => failures.push(request.url()));
        await page.goto('/');
        const skip = page.getByRole('link', { name: 'Skip to content' });
        // Windows WebKit skips anchors on Tab. Check its DOM order and activation separately.
        if (info.project.name === 'webkit' && process.platform === 'win32') {
          await expect(page.locator('a[href],button,input,[tabindex="0"]').first()).toHaveText('Skip to content');
          await skip.focus();
        } else {
          await page.keyboard.press('Tab');
        }
        await expect(skip).toBeFocused();
        await expect(skip).toBeInViewport();
        await page.keyboard.press('Enter');
        await expect(page.getByRole('main')).toBeFocused();
        const nav = page.getByRole('navigation');
        for (const { label } of navigation) {
          if (width < 768) await page.getByRole('button', { name: 'Menu', exact: true }).click();
          await nav.getByRole('link', { name: label }).click();
          await expect(page.locator('#primary-nav [aria-current="page"]')).toHaveText(label);
          await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
          await expect(page.locator('body')).toHaveCSS('background-color',
            colorScheme === 'dark' ? 'rgb(19, 19, 19)' : 'rgb(249, 249, 249)');
          const metrics = await page.evaluate(async () => {
            await document.fonts.ready;
            const mark = document.querySelector('header svg')!.getBoundingClientRect();
            return {
              overflow: document.documentElement.scrollWidth > innerWidth,
              fonts: [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/['"]/g, '')),
              x: mark.x, size: mark.width, y: mark.y,
            };
          });
          expect(metrics.overflow).toBe(false);
          expect(metrics.fonts).toEqual(expect.arrayContaining(['Mona Sans Variable', 'Commissioner Variable', 'Red Hat Mono Variable']));
          expect(metrics.size).toBe(28);
          expect(metrics.x).toBe(Math.max(0, (width - 1024) / 2) + (width < 640 ? 16 : 32));
          if (width >= 768) expect(metrics.y).toBe(18);
          if (info.project.name === 'chromium') {
            await page.screenshot({
              path: info.outputPath(`${label.toLowerCase()}.png`),
              fullPage: width !== 1280,
            });
          }
        }
        expect(failures).toEqual([]);
      });
    });
  }
}

test.describe('progressive enhancement', () => {
  test.use({ javaScriptEnabled: false });
  test('primary links work without scripts', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto('/');
    for (const { label } of navigation) {
      await page.getByRole('navigation').getByRole('link', { name: label }).click();
      await expect(page.locator('nav [aria-current="page"]')).toHaveText(label);
    }
    await page.goto('/projects');
    await expect(page.getByRole('group', { name: 'Filter projects' })).toHaveCount(0);
    await expect(page.locator('#project-showcase article:visible')).toHaveCount(5);
  });
});
