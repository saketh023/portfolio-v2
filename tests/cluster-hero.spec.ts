import { expect, test } from '@playwright/test';

test('the cluster visual follows the site theme without changing the hero layout', async ({ page }, info) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });

  for (const width of [390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const visual = page.getByRole('img', { name: /illustrative two-phase commit/i });
    const canvas = visual.locator('..');
    const card = page.locator('#home figure');
    const heading = page.getByRole('heading', { level: 1 });
    await expect(visual).toBeVisible();
    await expect(canvas).toHaveCSS('background-color', 'rgb(249, 249, 249)');
    await page.evaluate(() => document.fonts.ready);
    const before = (await visual.boundingBox())!;
    const title = (await heading.boundingBox())!;
    const experience = (await page.locator('#experience').boundingBox())!;
    if (width >= 1024) expect(before.x).toBeGreaterThan(title.x + title.width);
    else expect(before.y).toBeGreaterThan(title.y + title.height);
    expect(title.x).toBe(experience.x);
    expect(before.width).toBeGreaterThan(300);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    if (width >= 1280) expect((await card.boundingBox())!.width).toBeGreaterThanOrEqual(450);

    await page.getByRole('button', { name: 'Switch to dark theme' }).click();
    await expect(canvas).toHaveCSS('background-color', 'rgb(19, 19, 19)');
    await expect(visual.locator('text').filter({ hasText: /^L1$/ })).toHaveCSS('fill', 'rgb(255, 255, 255)');
    expect(await visual.boundingBox()).toEqual(before);
    if (info.project.name === 'chromium') {
      await card.screenshot({ path: info.outputPath(`hero-${width}-dark.png`) });
    }

    await page.getByRole('button', { name: 'Switch to light theme' }).click();
    await expect(canvas).toHaveCSS('background-color', 'rgb(249, 249, 249)');
    if (info.project.name === 'chromium') {
      await card.screenshot({ path: info.outputPath(`hero-${width}-light.png`) });
      if (width >= 1024) await page.locator('#home').screenshot({ path: info.outputPath(`hero-${width}-layout.png`) });
    }
  }
});

test('the animation can pause and follows reduced-motion changes', async ({ page }) => {
  await page.goto('/');
  const phase = page.locator('[data-cluster-phase]');
  const pause = page.getByRole('button', { name: 'Pause cluster animation' });
  await pause.click();
  const pausedPhase = await phase.textContent();
  await expect(page.getByRole('button', { name: 'Resume cluster animation' })).toBeVisible();
  await expect(phase).toHaveText(pausedPhase!);
  await page.getByRole('button', { name: 'Resume cluster animation' }).click();
  await expect(phase).not.toHaveText(pausedPhase!);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(pause).toBeHidden();
  await expect(phase).toBeVisible();
});
