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

      test('section navigation, typography and shell geometry', async ({ page }, info) => {
        const failures: string[] = [];
        page.on('requestfailed', request => failures.push(request.url()));
        const search = width === 390 ? '?source=portfolio-test' : '';
        await page.goto(`/${search}`);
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
        const started = await page.evaluate(() => performance.timeOrigin);
        const sectionOrder = ['home', 'experience', 'projects', 'technical-focus', 'education', 'contact'];
        expect(await page.locator('main > div > section[id]').evaluateAll(sections => sections.map(section => section.id)))
          .toEqual(sectionOrder);
        for (const { id, label } of navigation) {
          if (width < 768) await page.getByRole('button', { name: 'Menu', exact: true }).click();
          if (id === 'home') {
            expect(await nav.getByRole('link').evaluateAll(links => links.map(link => (link as HTMLAnchorElement).hash)))
              .toEqual(sectionOrder.map(section => `#${section}`));
          }
          await nav.getByRole('link', { name: label }).click();
          await expect(page).toHaveURL(url => url.pathname === '/' && url.search === search && url.hash === `#${id}`);
          await expect(page.locator('#primary-nav [aria-current="location"]')).toHaveText(label);
          await expect(page.locator(`#${id}-title`)).toBeInViewport();
          expect(await page.evaluate(() => performance.timeOrigin)).toBe(started);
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
            });
          }
        }
        await page.locator('#experience').evaluate(section => section.scrollIntoView());
        await expect(page.locator('#primary-nav [aria-current="location"]')).toHaveText('Experience');
        expect(failures).toEqual([]);
      });
    });
  }
}

test('Education and Contact keep their active links near the end of a tall viewport', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1080 });
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Primary' });

  for (const [label, id] of [['Education', 'education'], ['Contact', 'contact']]) {
    const link = nav.getByRole('link', { name: label, exact: true });
    await link.click();
    await expect(page.locator(`#${id}-title`)).toBeInViewport();
    await expect(link).toHaveAttribute('aria-current', 'location');
  }
});

test.describe('progressive enhancement', () => {
  test.use({ javaScriptEnabled: false });
  test('primary links work without scripts', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto('/');
    for (const { id, label } of navigation) {
      await page.getByRole('navigation').getByRole('link', { name: label }).click();
      await expect(page).toHaveURL(new RegExp(`/#${id}$`));
      await expect(page.locator(`#${id}-title`)).toBeInViewport();
    }
    await page.goto('/#projects');
    await expect(page.getByRole('group', { name: 'Filter projects' })).toHaveCount(0);
    await expect(page.locator('#project-showcase article:visible')).toHaveCount(5);
  });
});
