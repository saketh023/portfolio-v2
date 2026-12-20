import { expect, test } from '@playwright/test';
import { profile } from '../src/data/profile';

test('homepage exposes canonical metadata and profile structured data', async ({ page, request }) => {
  await page.goto('/?source=seo-test#experience');
  const title = await page.title();
  const description = await page.locator('meta[name="description"]').getAttribute('content');
  const canonical = 'https://sakeva.tech/';
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', canonical);
  await expect(page.locator('meta[name="author"]')).toHaveAttribute('content', profile.name);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', title);
  await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute('content', title);
  await expect(page.locator('meta[name="twitter:description"]')).toHaveAttribute('content', description!);
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', `${canonical}social.png`);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  await expect(page.locator('meta[name="google-site-verification"]')).toHaveCount(0);

  const schema = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(schema['@graph']).toEqual(expect.arrayContaining([
    expect.objectContaining({ '@type': 'WebSite', url: canonical }),
    expect.objectContaining({
      '@type': 'ProfilePage',
      mainEntity: expect.objectContaining({
        '@type': 'Person', name: profile.name, jobTitle: profile.role, sameAs: [profile.github, profile.linkedin],
      }),
    }),
  ]));
  expect(await (await request.get('/sitemap-0.xml')).text()).toContain(`<loc>${canonical}</loc>`);
});

test('the approved résumé is linked from Home and Contact', async ({ page }) => {
  await page.goto('/');
  for (const section of ['home', 'contact']) {
    const link = page.locator(`#${section}`).getByRole('link', { name: /r[eé]sum[eé]/i });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', profile.resumeUrl);
  }
});

test('legacy primary routes open the corresponding section', async ({ page, request }) => {
  const sitemap = await (await request.get('/sitemap-0.xml')).text();
  for (const section of ['experience', 'projects', 'contact']) {
    await page.goto(`/${section}`);
    await expect(page).toHaveURL(new RegExp(`/#${section}$`));
    await expect(page.locator(`#${section}-title`)).toBeInViewport();
    expect(sitemap).not.toContain(`<loc>https://sakeva.tech/${section}/</loc>`);
  }
});

const studies = [
  ['distributed-transaction-system', 'Distributed Transaction Processing System'],
  ['document-copilot', 'Document Copilot'],
  ['event-ticketing-platform', 'Event Ticketing Platform'],
];

for (const width of [390, 1280]) {
  test(`case studies are shareable and discoverable at ${width}px`, async ({ page, request }, info) => {
    await page.setViewportSize({ width, height: 800 });
    await page.emulateMedia({ colorScheme: width === 390 ? 'dark' : 'light' });
    const sitemap = await request.get('/sitemap-0.xml');
    expect(sitemap.ok()).toBe(true);
    const xml = await sitemap.text();
    await page.goto('/#projects');

    for (const [slug, title] of studies) {
      await page.getByRole('link', { name: `Read case study for ${title}`, exact: true }).click();
      const canonical = `https://sakeva.tech/projects/${slug}/`;
      await page.reload();
      await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', canonical);
      await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
      await expect(page.locator('#primary-nav a[href="/#projects"]')).toHaveAttribute('aria-current', 'location');
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      if (slug === 'event-ticketing-platform') {
        const screenshot = page.getByRole('img', { name: /Organizer landing page/ });
        await screenshot.scrollIntoViewIfNeeded();
        await expect.poll(() => screenshot.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
      }
      expect(xml).toContain(`<loc>${canonical}</loc>`);
      if (info.project.name === 'chromium') {
        await page.screenshot({ path: info.outputPath(`${slug}.png`), fullPage: true });
      }
      await page.getByRole('link', { name: 'All projects', exact: false }).click();
      await expect(page).toHaveURL(/\/#projects$/);
      await expect(page.locator('h2#projects-title')).toBeInViewport();
    }

    expect(xml).not.toContain('/projects/linear-pbft-ledger/');
    expect((await request.get('/projects/linear-pbft-ledger/')).status()).toBe(404);
    expect((await request.get('/social.png')).ok()).toBe(true);
    expect((await request.get('/favicon.svg')).ok()).toBe(true);
  });
}
