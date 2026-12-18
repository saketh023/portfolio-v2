// Optional local comparison. Raw Stitch references are intentionally gitignored.
import { chromium } from '@playwright/test';
import { readdir } from 'node:fs/promises';

const root = new URL('../design-reference/', import.meta.url);
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1.25,
    colorScheme: 'light',
  });
  page.on('requestfailed', req => console.warn('Failed asset', new URL(req.url()).hostname));
  for (const name of await readdir(root)) {
    if (!name.startsWith('portfolio_')) continue;
    await page.goto(new URL(name + '/code.html', root).href);
    await page.evaluate(() => document.fonts.ready);
    const bounds = await page.locator('header a svg').first().boundingBox();
    const shell = await page.locator('header > div').first().boundingBox();
    console.log(name, { bounds, shell });
    await page.screenshot({ path: 'test-results/reference/' + name + '.png' });
  }
} finally {
  await browser.close();
}
