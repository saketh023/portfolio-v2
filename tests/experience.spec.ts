import { expect, test } from '@playwright/test';

for (const [width, colorScheme] of [[390, 'dark'], [768, 'light'], [1440, 'dark']] as const) {
  test.describe(`${width}px ${colorScheme} experience`, () => {
    test.use({ viewport: { width, height: 800 }, colorScheme });

    test('organization logos stay clear of the car', async ({ page }, info) => {
      await page.goto('/');
      const section = page.getByRole('region', { name: 'Professional Experience' });
      const logos = section.locator('ol img');
      const car = section.locator('.timeline-rail svg');

      await expect(logos).toHaveCount(5);
      for (const logo of await logos.all()) {
        await logo.scrollIntoViewIfNeeded();
        await expect.poll(() => logo.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
        const image = (await logo.boundingBox())!;
        const track = (await car.boundingBox())!;
        const clearance = width < 768 ? image.x - (track.x + track.width) : track.x - (image.x + image.width);
        expect(clearance).toBeGreaterThanOrEqual(8);
      }
      if (info.project.name === 'chromium') {
        await logos.first().scrollIntoViewIfNeeded();
        await page.screenshot({ path: info.outputPath('organization-logos.png') });
      }
    });

    test('the car follows one timeline in both scroll directions', async ({ page }, info) => {
      await page.goto('/');
      const section = page.getByRole('region', { name: 'Professional Experience' });
      const timeline = section.locator('ol');
      await expect(timeline.getByRole('heading')).toHaveText([
        'Research Assistant',
        'Software Engineer Intern',
        'Software Engineer Intern',
        'Graduate Research Assistant',
        'Software Engineer',
      ]);
      await page.evaluate(() => document.fonts.ready);

      const rail = section.locator('.timeline-rail');
      const car = rail.locator('svg');
      const track = (await rail.boundingBox())!;
      const origin = track.y + await page.evaluate(() => scrollY);
      const travel = async (distance: number) => {
        await page.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), origin + distance - 400);
        const bounds = (await car.boundingBox())!;
        expect(Math.abs(bounds.x + bounds.width / 2 - (track.x + track.width / 2))).toBeLessThan(1);
        return bounds.y + bounds.height / 2 + await page.evaluate(() => scrollY) - origin;
      };

      const start = await travel(0);
      const middle = await travel(track.height / 2);
      expect(middle).toBeGreaterThan(start + 100);
      if (info.project.name === 'chromium') {
        await page.screenshot({ path: info.outputPath('experience-timeline.png') });
      }
      const end = await travel(track.height + 200);
      expect(end).toBeGreaterThan(middle + 100);
      expect(end).toBeLessThanOrEqual(track.height);
      expect(await travel(track.height / 2)).toBeCloseTo(middle);
      expect(await travel(0)).toBeCloseTo(start);

      await page.emulateMedia({ reducedMotion: 'reduce' });
      const reducedStart = await travel(0);
      expect(await travel(track.height / 2)).toBeCloseTo(reducedStart);
    });
  });
}
