import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { launchApproved } from '../src/config/site';

const appPages = ['/', '/chicken-math-101', '/breeders'];
const pages = [...appPages, '/add-to-phone'];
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

    if (path === '/add-to-phone') return expect(problems).toEqual([]);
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
  const total = () => JSON.parse(execFileSync('npx', ['wrangler', 'd1', 'execute', 'CLICKS', '--local', '--json', '--command', "SELECT SUM(total) AS n FROM clicks WHERE app = 'Hatchbook' AND button = 'page top'"], { encoding: 'utf8' }))[0].results[0].n ?? 0;
  const before = total();
  await page.locator('main').getByRole('link', { name: 'Join the free beta' }).click();
  await expect.poll(total).toBe(before + 1);
});

test('the click counter ignores anything that is not a sign-up button', async ({ request }) => {
  for (const data of ['', 'null', '{"app":"Hatchbook","button":"other"}', '{"app":"other","button":"header"}']) expect((await request.post('/api/click', { data })).status(), data).toBe(400);
});

const iphone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) ';
const droid = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) ';
const visitors: [string, string, string][] = [
  ['Safari on iPhone', iphone + 'Version/26.0 Mobile/15E148 Safari/604.1', 'ios-safari'],
  ['Chrome on iPhone', iphone + 'CriOS/143.0.0.0 Mobile/15E148 Safari/604.1', 'ios-chrome'],
  ['Firefox on iPhone', iphone + 'FxiOS/146.0 Mobile/15E148 Safari/605.1.15', 'ios-other'],
  ['Edge on iPhone', iphone + 'Version/26.0 EdgiOS/143.0.0.0 Mobile/15E148 Safari/604.1', 'ios-other'],
  ['Chrome on Android', droid + 'Chrome/143.0.0.0 Mobile Safari/537.36', 'android-chrome'],
  ['Samsung Internet', droid + 'SamsungBrowser/29.0 Chrome/136.0.0.0 Mobile Safari/537.36', 'android-samsung'],
  ['Firefox on Android', 'Mozilla/5.0 (Android 16; Mobile; rv:146.0) Gecko/146.0 Firefox/146.0', 'android-firefox'],
  ['Edge on Android', droid + 'Chrome/143.0.0.0 Mobile Safari/537.36 EdgA/143.0.0.0', 'android-edge'],
  ['Facebook on iPhone', iphone + 'Mobile/15E148 [FBAN/FBIOS;FBAV/540.0]', 'in-app'],
  ['a computer', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36', 'computer'],
];
for (const [name, userAgent, expected] of visitors) {
  test(`add-to-phone steps match ${name}`, async ({ browser }) => {
    const page = await browser.newPage({ userAgent });
    await page.goto('/add-to-phone');
    const guides = page.locator('details');
    if (expected === 'computer' || expected === 'in-app') {
      await expect(page.locator('.notice:visible')).toHaveAttribute('data-notice', expected);
      await expect(page.locator('details[open]')).toHaveCount(0);
    } else {
      await expect(page.locator('details[open]')).toHaveAttribute('data-browser', expected);
      await expect(guides.first()).toHaveAttribute('data-browser', expected);
      await expect(guides.first().getByText('Your browser')).toBeVisible();
      await expect(page.locator('.notice:visible')).toHaveCount(0);
    }
    await page.close();
  });
}

test('security headers and clean addresses', async ({ request }) => {
  const { headers } = JSON.parse(readFileSync('vercel.json', 'utf8'));
  for (const path of ['/', '/no-such-page']) for (const h of headers[0].headers) expect((await request.get(path)).headers()[h.key.toLowerCase()], h.key).toBe(h.value);
  const css = (await (await request.get('/')).text()).match(/\/_astro\/[^"]+\.css/)![0];
  expect((await request.get(css)).headers()['cache-control']).toBe(headers[1].headers[0].value);
  for (const path of ['/breeders/', '/breeders.html']) expect((await request.get(path, { maxRedirects: 0 })).headers().location).toBe('/breeders');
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
