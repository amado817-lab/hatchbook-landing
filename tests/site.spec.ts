import { execFileSync } from 'node:child_process';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { launchApproved } from '../src/config/site';

const pages = ['/', '/chicken-math-101', '/breeders'];
const live = 'https://www.gethatchbook.com';

for (const path of pages) {
  test(`${path} has its own search details`, async ({ page }) => {
    const problems: string[] = [];
    page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
    page.on('pageerror', (e) => problems.push(e.message));
    expect((await page.goto(path))!.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', new URL(path, live).href);
    expect((await page.title()).length).toBeLessThanOrEqual(70);
    expect((await page.locator('meta[name=description]').getAttribute('content'))!.length).toBeLessThanOrEqual(165);
    await expect(page.locator('meta[name=robots]')).toHaveCount(launchApproved ? 0 : 1);

    // Structured data only repeats questions that people can see
    const graph = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!)['@graph'];
    const questions = graph.find((n: { '@type': string }) => n['@type'] === 'FAQPage').mainEntity.map((q: { name: string }) => q.name);
    expect(questions).toEqual(await page.locator('.faqs h3').allTextContents());
    expect(problems).toEqual([]);
  });

  for (const width of [320, 390, 768, 1280]) {
    test(`${path} fits and is accessible at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
    });
  }
}

test('internal links and images all load', async ({ page, request }) => {
  const urls = new Set<string>();
  for (const path of pages) {
    await page.goto(path);
    for (const u of await page.locator('a[href^="/"], img, link[href^="/"]').evaluateAll((els) => els.map((e) => e.getAttribute('href') ?? e.getAttribute('src')!))) urls.add(u);
    for (const id of await page.locator('a[href^="#"]').evaluateAll((els) => els.map((e) => e.getAttribute('href')!))) await expect(page.locator(id)).toHaveCount(1);
  }
  urls.add('/og.jpg');
  for (const u of urls) expect((await request.get(u)).status(), u).toBe(200);
});

test('sign-up buttons go to the right app and are counted', async ({ page }) => {
  for (const path of pages) {
    await page.goto(path);
    const wrong = await page.locator('a[href$="/register"]').evaluateAll((els) => els.filter((e) => (e as HTMLElement).dataset.signup !== ((e as HTMLAnchorElement).host.startsWith('cm101') ? 'Chicken Math 101' : 'Hatchbook') || !(e as HTMLElement).dataset.place).length);
    expect(wrong).toBe(0);
  }
  await page.goto('/breeders');
  await page.evaluate(() => document.addEventListener('click', (e) => e.preventDefault()));
  await page.locator('main').getByRole('link', { name: 'Join the free beta' }).click();
  expect(await page.evaluate(() => (window as unknown as { vaq: unknown }).vaq)).toEqual([['event', { name: 'Sign-up click', data: { app: 'Hatchbook', button: 'page top' } }]]);
});

test('robots, sitemap, llms.txt and the 404 page are real', async ({ request }) => {
  expect(await (await request.get('/robots.txt')).text()).toContain(`Sitemap: ${live}/sitemap-index.xml`);
  const map = await (await request.get('/sitemap-0.xml')).text();
  expect([...map.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]).sort()).toEqual(pages.map((p) => new URL(p, live).href).sort());
  expect(await (await request.get('/llms.txt')).text()).toContain('# Hatchbook');
  const missing = await request.get('/no-such-page');
  expect(missing.status()).toBe(404);
  expect(await missing.text()).toContain('flown the coop');
});

test('a production build stops until launch is approved', () => {
  test.skip(launchApproved);
  expect(() => execFileSync('npx', ['astro', 'build', '--outDir', 'test-results/guard'], { env: { ...process.env, VERCEL_ENV: 'production' }, stdio: 'pipe' })).toThrow(/launchApproved is false/);
});
